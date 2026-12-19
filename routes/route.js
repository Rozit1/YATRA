
import express from "express";
import prisma from "../lib/prisma.js";

const router = express.Router();

// Add a new route
router.post("/add", async (req, res) => {
  try {
    const { startPoint, destination, fare } = req.body;

    const newRoute = await prisma.route.create({
      data: {
        startPoint,
        destination,
        fare: Number(fare)
      }
    });

    res.status(201).json({
      message: "Route added successfully",
      route: newRoute
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all routes
router.get("/", async (req, res) => {
  try {
    const routes = await prisma.route.findMany({
      include: { buses: true }
    });

    res.status(200).json(routes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
