const app = require("./app");

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Inventra Backend is running on http://localhost:${PORT}`);
});