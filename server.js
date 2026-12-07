require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./src/config/db");
const authRoutes = require("./src/routes/authRoutes");
const userRoutes = require("./src/routes/userRoutes");
const app = express();
app.use(cors());
app.use(express.json());
app.get("/", (req, res) => res.json({message:"Week 3 User Management API is running."}));
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use((req,res) => res.status(404).json({message:"Route not found."}));
async function startServer() {
  try {
    await connectDB();
    const port = process.env.PORT || 5000;
    app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
  } catch (err) { console.error("Unable to start server:", err.message); process.exit(1); }
}
startServer();
