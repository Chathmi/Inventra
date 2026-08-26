const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Inventra API is running"
    });
});

app.get("/health", (req, res) => {
    res.json({
        status: "OK",
        service: "Inventra Backend"
    });
});

module.exports = app;