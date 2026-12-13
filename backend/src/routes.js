const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { pool } = require("./db");
const { authenticate, allow } = require("./auth");

const fail = (status, code) => Object.assign(new Error(code), { status, code });

router.post("/login", async (req, res) => {
    const { email, password } = req.body ?? {};
    const [[user]] = await pool.query("SELECT * FROM users WHERE email = ? AND active", [String(email)]);
    if (!user || !(await bcrypt.compare(String(password), user.password_hash))) throw fail(401, "badLogin");
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "8h" });
    res.json({ token, user: { id: user.id, name: user.name, role: user.role } });
});

router.use(authenticate);

// Location managers see and act on assigned locations only.
const scope = (user) => user.role === "LOCATION_MANAGER"
    ? ["l.id IN (SELECT location_id FROM assignments WHERE user_id = ?)", [user.id]]
    : ["TRUE", []];

router.get("/data", allow("ADMIN", "PRINCIPAL", "LOCATION_MANAGER"), async (req, res) => {
    const [where, params] = scope(req.user);
    const q = async (sql, p) => (await pool.query(sql, p))[0];
    res.json({
        buildings: await q("SELECT id, name FROM buildings ORDER BY name"),
        locations: await q("SELECT id, name FROM locations ORDER BY name"),
        myLocations: await q(`SELECT l.id, l.name FROM locations l WHERE ${where} ORDER BY l.name`, params),
        items: await q("SELECT id, name, unit FROM items ORDER BY name"),
        managers: req.user.role === "ADMIN"
            ? await q("SELECT id, name FROM users WHERE role = 'LOCATION_MANAGER' AND active ORDER BY name") : [],
        inventory: await q(`SELECT b.name building, l.name location, i.name item, i.unit, v.quantity
            FROM inventory v JOIN locations l ON l.id = v.location_id JOIN buildings b ON b.id = l.building_id
            JOIN items i ON i.id = v.item_id WHERE ${where} AND v.quantity > 0 ORDER BY b.name, l.name, i.name`, params),
    });
});

// Admin-managed records: [table, allowed columns]
const records = {
    buildings: ["buildings", ["name"]],
    locations: ["locations", ["building_id", "name", "type"]],
    items: ["items", ["name", "category", "unit"]],
    assignments: ["assignments", ["user_id", "location_id"]],
};
for (const [route, [table, columns]] of Object.entries(records)) {
    router.post(`/${route}`, allow("ADMIN"), async (req, res) => {
        const values = columns.map((c) => String(req.body?.[c] ?? "").trim());
        if (values.some((v) => !v)) throw fail(400, "invalid");
        await pool.query("INSERT INTO ?? (??) VALUES (?)", [table, columns, values]);
        res.status(201).json({ ok: true });
    });
}

router.post("/users", allow("ADMIN"), async (req, res) => {
    const { name, email, password, role } = req.body ?? {};
    const roles = ["ADMIN", "PRINCIPAL", "LOCATION_MANAGER", "STAFF"];
    if (!name?.trim() || !email?.includes("@") || !(password?.length >= 8) || !roles.includes(role)) throw fail(400, "invalid");
    await pool.query("INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)",
        [name.trim(), email.trim(), await bcrypt.hash(password, 12), role]);
    res.status(201).json({ ok: true });
});

async function canUse(db, user, locationId) {
    const [where, params] = scope(user);
    const [rows] = await db.query(`SELECT l.id FROM locations l WHERE l.id = ? AND ${where}`, [locationId, ...params]);
    if (!rows.length) throw fail(403, "forbidden");
}

async function inTransaction(work) {
    const db = await pool.getConnection();
    try {
        await db.beginTransaction();
        await work(db);
        await db.commit();
    } catch (err) {
        await db.rollback();
        throw err;
    } finally {
        db.release();
    }
}

async function addStock(db, locationId, itemId, qty) {
    await db.query(`INSERT INTO inventory (location_id, item_id, quantity) VALUES (?, ?, ?)
        ON DUPLICATE KEY UPDATE quantity = quantity + ?`, [locationId, itemId, qty, qty]);
}

function movement(body) {
    const m = {
        item: Number(body?.item_id), from: Number(body?.from_location_id),
        to: Number(body?.to_location_id), qty: Number(body?.quantity),
    };
    if (![m.item, m.to, m.qty].every((n) => Number.isInteger(n) && n > 0)) throw fail(400, "invalid");
    return m;
}

const log = (db, type, m, from, user) => db.query(
    "INSERT INTO transactions (type, item_id, from_location_id, to_location_id, quantity, user_id) VALUES (?, ?, ?, ?, ?, ?)",
    [type, m.item, from, m.to, m.qty, user.id]);

router.post("/receipts", allow("ADMIN", "LOCATION_MANAGER"), async (req, res) => {
    const m = movement(req.body);
    await inTransaction(async (db) => {
        await canUse(db, req.user, m.to);
        await addStock(db, m.to, m.item, m.qty);
        await log(db, "RECEIPT", m, null, req.user);
    });
    res.status(201).json({ ok: true });
});

router.post("/transfers", allow("ADMIN", "LOCATION_MANAGER"), async (req, res) => {
    const m = movement(req.body);
    if (!m.from || m.from === m.to) throw fail(400, "invalid");
    await inTransaction(async (db) => {
        await canUse(db, req.user, m.from);
        const [result] = await db.query(
            "UPDATE inventory SET quantity = quantity - ? WHERE location_id = ? AND item_id = ? AND quantity >= ?",
            [m.qty, m.from, m.item, m.qty]);
        if (!result.affectedRows) throw fail(409, "noStock");
        await addStock(db, m.to, m.item, m.qty);
        await log(db, "TRANSFER", m, m.from, req.user);
    });
    res.status(201).json({ ok: true });
});

module.exports = router;
