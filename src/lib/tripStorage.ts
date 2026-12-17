
import AsyncStorage from "@react-native-async-storage/async-storage";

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

// Demo fare rate: Rs. 5 per kilometre
export const FARE_PER_KM = 5;

// Calculate distance between two GPS locations
export function calculateDistance(
  point1: GPSPoint,
  point2: GPSPoint
): number {
  const earthRadius = 6371;

  const lat1 = (point1.latitude * Math.PI) / 180;
  const lat2 = (point2.latitude * Math.PI) / 180;

  const latDifference =
    ((point2.latitude - point1.latitude) * Math.PI) / 180;

  const lonDifference =
    ((point2.longitude - point1.longitude) * Math.PI) / 180;

  const a =
    Math.sin(latDifference / 2) ** 2 +
    Math.cos(lat1) *
      Math.cos(lat2) *
      Math.sin(lonDifference / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return earthRadius * c;
}

// Get the currently active trip
export async function getActiveTrip(): Promise<Trip | null> {
  const data = await AsyncStorage.getItem(ACTIVE_TRIP_KEY);

  return data ? JSON.parse(data) : null;
}

// Start a new trip
export async function startTrip(
  busId: string,
  location: GPSPoint
): Promise<Trip> {
  const existingTrip = await getActiveTrip();

  if (existingTrip) {
    throw new Error("A trip is already active.");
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

// Add a new GPS location
export async function addTripLocation(
  location: GPSPoint
): Promise<Trip | null> {
  const trip = await getActiveTrip();

  if (!trip) return null;

  const lastPoint = trip.points[trip.points.length - 1];

  if (lastPoint) {
    const distance = calculateDistance(lastPoint, location);

    // Ignore very small GPS movements
    if (distance < 0.005) return trip;
  }

  trip.points.push(location);

  await AsyncStorage.setItem(
    ACTIVE_TRIP_KEY,
    JSON.stringify(trip)
  );

  return trip;
}

// Finish the trip and save it in history
export async function finishTrip(
  location: GPSPoint
): Promise<Trip | null> {
  const trip = await getActiveTrip();

  if (!trip) return null;

  const lastPoint = trip.points[trip.points.length - 1];

  if (lastPoint) {
    const finalDistance = calculateDistance(lastPoint, location);

    if (finalDistance >= 0.005) {
      trip.points.push(location);
    }
  }

  let totalDistance = 0;

  for (let i = 1; i < trip.points.length; i++) {
    totalDistance += calculateDistance(
      trip.points[i - 1],
      trip.points[i]
    );
  }

  trip.endTime = Date.now();
  trip.distanceKm = totalDistance;
  trip.fare =
    Math.round(totalDistance * FARE_PER_KM * 100) / 100;

  const savedData = await AsyncStorage.getItem(
    COMPLETED_TRIPS_KEY
  );

  const completedTrips: Trip[] = savedData
    ? JSON.parse(savedData)
    : [];

  completedTrips.unshift(trip);

  await AsyncStorage.setItem(
    COMPLETED_TRIPS_KEY,
    JSON.stringify(completedTrips)
  );

  await AsyncStorage.removeItem(ACTIVE_TRIP_KEY);

  return trip;
}

// Get all completed journeys
export async function getCompletedTrips(): Promise<Trip[]> {
  const data = await AsyncStorage.getItem(COMPLETED_TRIPS_KEY);

  return data ? JSON.parse(data) : [];
}
