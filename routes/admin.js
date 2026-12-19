
import express from "express";
import prisma from "../lib/prisma.js";

const router = express.Router();

// Register admin
router.post("/register", async (req, res) => {
  try {
    const { adminName, email, password } = req.body;

    const admin = await prisma.admin.create({
      data: {
        adminName,
        email,
        password
      },
      select: {
        adminId: true,
        adminName: true,
        email: true,
        createdAt: true
      }
    });

    res.status(201).json({
      message: "Admin registered successfully",
      admin
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all admins
router.get("/", async (req, res) => {
  try {
    const admins = await prisma.admin.findMany({
      select: {
        adminId: true,
        adminName: true,
        email: true,
        createdAt: true
      }
    });

    res.status(200).json(admins);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
