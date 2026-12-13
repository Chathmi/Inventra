const jwt = require("jsonwebtoken");
const { pool } = require("./db");

// The user is reloaded on each request so deactivation and role changes apply at once.
async function authenticate(req, res, next) {
    let payload;
    try {
        payload = jwt.verify((req.headers.authorization || "").replace("Bearer ", ""), process.env.JWT_SECRET);
    } catch {
        return res.status(401).json({ error: "unauthorized" });
    }
    const [[user]] = await pool.query("SELECT id, name, role FROM users WHERE id = ? AND active", [payload.id]);
    if (!user) return res.status(401).json({ error: "unauthorized" });
    req.user = user;
    next();
}

const allow = (...roles) => (req, res, next) =>
    roles.includes(req.user.role) ? next() : res.status(403).json({ error: "forbidden" });

module.exports = { authenticate, allow };
