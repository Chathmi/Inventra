const app = require("./app");

if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is not set");
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`Inventra Backend is running on http://localhost:${PORT}`));
