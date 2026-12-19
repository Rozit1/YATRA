
import express from "express";
import prisma from "../lib/prisma.js";

const router = express.Router();

// Add a new bus
router.post("/add", async (req, res) => {
  try {
    const { busName, busNo, routeId } = req.body;

    const bus = await prisma.bus.create({
      data: {
        busName,
        busNo,
        ...(routeId !== undefined && routeId !== null && routeId !== ""
          ? { routeId: Number(routeId) }
          : {})
      }
    });

    res.status(201).json({
      message: "Bus added successfully",
      bus
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all buses
router.get("/", async (req, res) => {
  try {
    const buses = await prisma.bus.findMany({
      include: { route: true }
    });

    res.status(200).json(buses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
