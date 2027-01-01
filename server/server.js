const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.json({ success: true, message: "API is running!" }));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/items", require("./middleware/auth"), require("./routes/items"));

const PORT = process.env.PORT || 5000;
const startServer = async () => {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is missing in .env");
  await connectDB();
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
};
startServer();
