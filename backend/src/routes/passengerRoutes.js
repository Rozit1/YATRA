import express from "express";
import {
  registerPassenger,
  fetchAllPassengers,
  fetchPassengerById,
  modifyPassenger,
  removePassenger,
} from "../controllers/passengerController.js";

const router = express.Router();

router.post("/", registerPassenger);
router.get("/", fetchAllPassengers);
router.get("/:id", fetchPassengerById);
router.put("/:id", modifyPassenger);
router.delete("/:id", removePassenger);

export default router;