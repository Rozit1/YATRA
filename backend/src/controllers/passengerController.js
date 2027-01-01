import {
  createPassenger,
  getAllPassengers,
  getPassengerById,
  updatePassenger,
  deletePassenger,
} from "../services/passengerService.js";

export const registerPassenger = async (req, res) => {
  try {
    const { name, email, phoneNo } = req.body;

    // Validate required fields
    if (!name || !email || !phoneNo) {
      return res.status(400).json({
        success: false,
        message: "Name, email and phone number are required",
      });
    }

    // Create passenger
    const passenger = await createPassenger({
      name,
      email,
      phoneNo,
    });

    return res.status(201).json({
      success: true,
      message: "Passenger registered successfully",
      data: passenger,
    });

  } catch (error) {
    console.error("Passenger registration error:", error);

    // Handle duplicate email or phone number
    if (error.code === "P2002") {
      return res.status(409).json({
        success: false,
        message: "Email or phone number already exists",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const fetchAllPassengers = async (req, res) => {
  try {
    const passengers = await getAllPassengers();

    return res.status(200).json({
      success: true,
      message: "Passengers retrieved successfully",
      count: passengers.length,
      data: passengers,
    });
  } catch (error) {
    console.error("Fetch passengers error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const fetchPassengerById = async (req, res) => {
  try {
    const passengerId = Number(req.params.id);

    if (!Number.isInteger(passengerId) || passengerId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Passenger ID must be a positive whole number",
      });
    }

    const passenger = await getPassengerById(passengerId);

    if (!passenger) {
      return res.status(404).json({
        success: false,
        message: "Passenger not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Passenger retrieved successfully",
      data: passenger,
    });
  } catch (error) {
    console.error("Fetch passenger by ID error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const modifyPassenger = async (req, res) => {
  try {
    const passengerId = Number(req.params.id);

    if (!Number.isInteger(passengerId) || passengerId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Passenger ID must be a positive whole number",
      });
    }

    const { name, email, phoneNo } = req.body ?? {};

    if (name === undefined && email === undefined && phoneNo === undefined) {
      return res.status(400).json({
        success: false,
        message: "Provide at least one field to update: name, email or phoneNo",
      });
    }

    for (const value of [name, email, phoneNo]) {
      if (value !== undefined && (typeof value !== "string" || value.trim() === "")) {
        return res.status(400).json({
          success: false,
          message: "Fields must be non-empty text",
        });
      }
    }

    const passenger = await updatePassenger(passengerId, {
      name,
      email,
      phoneNo,
    });

    return res.status(200).json({
      success: true,
      message: "Passenger updated successfully",
      data: passenger,
    });
  } catch (error) {
    console.error("Update passenger error:", error);

    if (error.code === "P2025") {
      return res.status(404).json({
        success: false,
        message: "Passenger not found",
      });
    }

    if (error.code === "P2002") {
      return res.status(409).json({
        success: false,
        message: "Email or phone number already exists",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const removePassenger = async (req, res) => {
  try {
    const passengerId = Number(req.params.id);

    if (!Number.isInteger(passengerId) || passengerId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Passenger ID must be a positive whole number",
      });
    }

    const passenger = await deletePassenger(passengerId);

    return res.status(200).json({
      success: true,
      message: "Passenger deleted successfully",
      data: passenger,
    });
  } catch (error) {
    console.error("Delete passenger error:", error);

    if (error.code === "P2025") {
      return res.status(404).json({
        success: false,
        message: "Passenger not found",
      });
    }

    if (error.code === "P2003") {
      return res.status(409).json({
        success: false,
        message:
          "Passenger has a wallet, trips or scans and cannot be deleted",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};