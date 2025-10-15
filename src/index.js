import express from "express";
import dotenv from "dotenv";
import connectDB from "./db/index.js";
import authRoutes from "./routes/auth.routes.js";

dotenv.config();
const app = express();

app.use(express.json());

app.use("/api/v1/auth", authRoutes);

// Healthcheck route
app.get("/api/v1/healthcheck", (req, res) => {
  res.status(200).json({ success: true, message: "Server is running" });
});

connectDB()
  .then(() => {
    app.listen(process.env.PORT || 3000, () => {
      console.log(`✅ Server running: http://localhost:${process.env.PORT || 3000}`);
    });
  })
  .catch((err) => console.error("❌ MongoDB connection failed", err));
