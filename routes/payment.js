
import express from "express";
import prisma from "../lib/prisma.js";

const router = express.Router();

// Add a payment record
router.post("/add", async (req, res) => {
  try {
    const {
      amount,
      method,
      status,
      transactionRef,
      passengerId,
      bookingId
    } = req.body;

    const payment = await prisma.payment.create({
      data: {
        amount: Number(amount),
        method,
        passengerId: Number(passengerId),
        bookingId: Number(bookingId),
        ...(status ? { status } : {}),
        ...(transactionRef ? { transactionRef } : {})
      },
      include: {
        passenger: true,
        booking: true
      }
    });

    res.status(201).json({
      message: "Payment record added successfully",
      payment
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all payments
router.get("/", async (req, res) => {
  try {
    const payments = await prisma.payment.findMany({
      include: {
        passenger: true,
        booking: true
      }
    });

    res.status(200).json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
