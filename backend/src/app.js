const express = require("express");

const app = express();
app.use(express.json());

app.get("/", (req, res) => res.json({ message: "Inventra API is running" }));
app.get("/health", (req, res) => res.json({ status: "OK", service: "Inventra Backend" }));
app.use("/api", require("./routes"));

app.use((err, req, res, next) => {
    if (err.code === "ER_DUP_ENTRY") return res.status(409).json({ error: "duplicate" });
    if (err.code === "ER_NO_REFERENCED_ROW_2") return res.status(400).json({ error: "invalid" });
    if (err.status) return res.status(err.status).json({ error: err.code || "invalid" });
    console.error(err);
    res.status(500).json({ error: "server" });
});

module.exports = app;
