import express from "express";
import {
  registerPassenger,
  fetchAllPassengers,
  fetchPassengerById,
} from "../controllers/passengerController.js";

const router = express.Router();

router.post("/", registerPassenger);
router.get("/", fetchAllPassengers);
router.get("/:id", fetchPassengerById);

export default router;
