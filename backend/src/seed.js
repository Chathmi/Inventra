const fs = require("fs");
const path = require("path");
const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");
const { config, database } = require("./db");

(async () => {
    const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
    if (!ADMIN_EMAIL || !ADMIN_PASSWORD) throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD in .env");
    const db = await mysql.createConnection({ ...config, multipleStatements: true });
    await db.query("CREATE DATABASE IF NOT EXISTS ?? CHARACTER SET utf8mb4", [database]);
    await db.changeUser({ database });
    await db.query(fs.readFileSync(path.join(__dirname, "../db/schema.sql"), "utf8"));
    await db.query("INSERT IGNORE INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'ADMIN')",
        ["Administrator", ADMIN_EMAIL, await bcrypt.hash(ADMIN_PASSWORD, 12)]);
    await db.end();
    console.log("Database ready");
})().catch((err) => { console.error(err.message); process.exit(1); });
