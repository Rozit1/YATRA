
import express from "express";
import prisma from "../lib/prisma.js";

const router = express.Router();

// Add a new stop
router.post("/add", async (req, res) => {
  try {
    const { stopName } = req.body;

    const stop = await prisma.stop.create({
      data: { stopName }
    });

    res.status(201).json({
      message: "Stop added successfully",
      stop
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all stops
router.get("/", async (req, res) => {
  try {
    const stops = await prisma.stop.findMany();

    res.status(200).json(stops);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
