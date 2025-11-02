import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import healthRouter from "./routes/healthcheck.routes.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();

// CORS - allow env override
app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(",") || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// body parsing
// cookie parsing
app.use(cookieParser());
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true }));

// auth routes
app.use("/api/v1/auth", authRoutes);

// routes
app.use("/api/v1/healthcheck", healthRouter);

// 404 for unknown routes
app.use((req, res) => res.status(404).json({ success: false, message: "Not Found" }));

// centralized error handler
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.statusCode || 500;
  res.status(status).json({
    success: false,
    message: err.message || "Internal Server Error",
    errors: err.errors || [],
  });
});

export default app;
