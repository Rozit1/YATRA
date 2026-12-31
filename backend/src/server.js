
import express from "express";
import cors from "cors";
import "dotenv/config";
import passengerRoutes from "./routes/passengerRoutes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/passengers", passengerRoutes);

// Health check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "yatra backend is running",
    project: "yatra",
    timestamp: new Date().toISOString(),
  });
});

// Server configuration
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`YATRA server is running on port ${PORT}`);
});
