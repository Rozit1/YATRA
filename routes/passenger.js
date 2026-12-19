
import express from "express";
import prisma from "../lib/prisma.js";

const router = express.Router();

// Register passenger
router.post("/register", async (req, res) => {
  try {
    const { name, email, phoneNo } = req.body;

    const passenger = await prisma.passenger.create({
      data: {
        name,
        email,
        phoneNo
      }
    });

    res.status(201).json({
      message: "Passenger registered successfully",
      passenger
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Get all passengers
router.get("/", async (req, res) => {
  try {
    const passengers = await prisma.passenger.findMany();

    res.json(passengers);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

export default router;
