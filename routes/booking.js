
import express from "express";
import prisma from "../lib/prisma.js";

const router = express.Router();

// Create a booking
router.post("/add", async (req, res) => {
  try {
    const {
      passengerId,
      routeId,
      busId,
      adminId,
      status
    } = req.body;

    const booking = await prisma.booking.create({
      data: {
        passengerId: Number(passengerId),
        routeId: Number(routeId),
        busId: Number(busId),
        ...(adminId !== undefined && adminId !== null && adminId !== ""
          ? { adminId: Number(adminId) }
          : {}),
        ...(status ? { status } : {})
      },
      include: {
        passenger: true,
        route: true,
        bus: true,
        admin: true
      }
    });

    res.status(201).json({
      message: "Booking created successfully",
      booking
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all bookings
router.get("/", async (req, res) => {
  try {
    const bookings = await prisma.booking.findMany({
      include: {
        passenger: true,
        route: true,
        bus: true,
        admin: true,
        payments: true
      }
    });

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
