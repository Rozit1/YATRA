
import AsyncStorage from "@react-native-async-storage/async-storage";
import { payFare } from "./storage";

export type GPSPoint = {
  latitude: number;
  longitude: number;
  timestamp: number;
};

export type Trip = {
  id: string;
  busId: string;
  startTime: number;
  endTime?: number;
  points: GPSPoint[];
  distanceKm?: number;
  fare?: number;
};

const ACTIVE_TRIP_KEY = "YATRA_ACTIVE_TRIP";
const COMPLETED_TRIPS_KEY = "YATRA_COMPLETED_TRIPS";

const FARE_PER_KM = 5;

export function calculateDistance(
  point1: GPSPoint,
  point2: GPSPoint
): number {
  const earthRadius = 6371;

  const lat1 = (point1.latitude * Math.PI) / 180;
  const lat2 = (point2.latitude * Math.PI) / 180;

  const differenceLat =
    ((point2.latitude - point1.latitude) * Math.PI) / 180;

  const differenceLon =
    ((point2.longitude - point1.longitude) * Math.PI) / 180;

  const a =
    Math.sin(differenceLat / 2) ** 2 +
    Math.cos(lat1) *
      Math.cos(lat2) *
      Math.sin(differenceLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return earthRadius * c;
}

export async function getActiveTrip(): Promise<Trip | null> {
  const data = await AsyncStorage.getItem(ACTIVE_TRIP_KEY);
  return data ? JSON.parse(data) : null;
}

export async function startTrip(
  busId: string,
  location: GPSPoint
): Promise<Trip> {
  const existingTrip = await getActiveTrip();

  if (existingTrip) {
    throw new Error("You already have an active trip.");
  }

  const trip: Trip = {
    id: Date.now().toString(),
    busId,
    startTime: Date.now(),
    points: [location],
  };

  await AsyncStorage.setItem(
    ACTIVE_TRIP_KEY,
    JSON.stringify(trip)
  );

  return trip;
}

export async function addTripLocation(
  location: GPSPoint
): Promise<void> {
  const trip = await getActiveTrip();

  if (!trip) return;

  const lastPoint = trip.points[trip.points.length - 1];

  if (lastPoint) {
    const distance = calculateDistance(lastPoint, location);

    // Ignore GPS movements smaller than 5 metres.
    if (distance < 0.005) return;
  }

  trip.points.push(location);

  await AsyncStorage.setItem(
    ACTIVE_TRIP_KEY,
    JSON.stringify(trip)
  );
}

export async function finishTrip(
  finalLocation: GPSPoint
): Promise<Trip> {
  const trip = await getActiveTrip();

  if (!trip) {
    throw new Error("No active trip found.");
  }

  const lastPoint = trip.points[trip.points.length - 1];

  const points = [...trip.points];

  if (
    !lastPoint ||
    calculateDistance(lastPoint, finalLocation) >= 0.005
  ) {
    points.push(finalLocation);
  }

  let totalDistance = 0;

  for (let i = 1; i < points.length; i++) {
    totalDistance += calculateDistance(
      points[i - 1],
      points[i]
    );
  }

  const distanceKm = Number(totalDistance.toFixed(3));
  const fare = Number((distanceKm * FARE_PER_KM).toFixed(2));

  // Deduct the fare. If the wallet has insufficient balance,
  // payFare should throw an error and the active trip stays saved.
  await payFare(fare);

  const completedTrip: Trip = {
    ...trip,
    points,
    endTime: Date.now(),
    distanceKm,
    fare,
  };

  const savedTrips = await getCompletedTrips();

  savedTrips.unshift(completedTrip);

  await AsyncStorage.setItem(
    COMPLETED_TRIPS_KEY,
    JSON.stringify(savedTrips)
  );

  await AsyncStorage.removeItem(ACTIVE_TRIP_KEY);

  return completedTrip;
}

export async function getCompletedTrips(): Promise<Trip[]> {
  const data = await AsyncStorage.getItem(COMPLETED_TRIPS_KEY);

  return data ? JSON.parse(data) : [];
}
