
import express from "express";
import prisma from "./lib/prisma.js";

import passengerRoutes from "./routes/passenger.js";
import adminRoutes from "./routes/admin.js";
import busRoutes from "./routes/bus.js";
import routeRoutes from "./routes/route.js";
import stopRoutes from "./routes/stop.js";
import bookingRoutes from "./routes/booking.js";
import paymentRoutes from "./routes/payment.js";

const app = express();

app.use(express.json());

// API routes
app.use("/api/passengers", passengerRoutes);
app.use("/api/admins", adminRoutes);
app.use("/api/buses", busRoutes);
app.use("/api/routes", routeRoutes);
app.use("/api/stops", stopRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/payments", paymentRoutes);

// Test database connection
app.get("/test-db", async (req, res) => {
  try {
    await prisma.$connect();

    res.status(200).json({
      message: "Yatra database connected successfully!"
    });
  } catch (error) {
    res.status(500).json({
      message: "Database connection failed",
      error: error.message
    });
  }
});

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
