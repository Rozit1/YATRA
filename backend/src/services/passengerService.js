import prisma from "../config/prisma.js";

export const createPassenger = async (passengerData) => {
  const passenger = await prisma.passenger.create({
    data: {
      name: passengerData.name,
      email: passengerData.email,
      phoneNo: passengerData.phoneNo,
    },
  });

  return passenger;
};

export const getAllPassengers = async () => {
  const passengers = await prisma.passenger.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return passengers;
};

export const getPassengerById = async (passengerId) => {
  const passenger = await prisma.passenger.findUnique({
    where: {
      passengerId: passengerId,
    },
  });

  return passenger;
};