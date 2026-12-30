
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Platform,
  Alert,
} from "react-native";

import * as Location from "expo-location";
import MapView, {
  Marker,
  Polyline,
  UrlTile,
} from "react-native-maps";

import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

import {
  getActiveTrip,
  startTrip,
  addTripLocation,
  finishTrip,
  calculateDistance,
  type GPSPoint,
  type Trip,
} from "../lib/tripStorage";

const FARE_PER_KM = 5;

export default function TrackingScreen() {
  const [trip, setTrip] = useState<Trip | null>(null);
  const [location, setLocation] = useState<GPSPoint | null>(null);
  const [loading, setLoading] = useState(true);
  const [tracking, setTracking] = useState(false);
  const [distanceKm, setDistanceKm] = useState(0);
  const [error, setError] = useState("");

  const subscription = useRef<Location.LocationSubscription | null>(
    null
  );

  const mapRef = useRef<MapView | null>(null);

  const updateDistance = (points: GPSPoint[]) => {
    let total = 0;

    for (let i = 1; i < points.length; i++) {
      total += calculateDistance(points[i - 1], points[i]);
    }

    setDistanceKm(Number(total.toFixed(3)));
  };

  const stopGPS = () => {
    subscription.current?.remove();
    subscription.current = null;
    setTracking(false);
  };

  const startGPS = async () => {
    if (subscription.current) return;

    try {
      const permission =
        await Location.requestForegroundPermissionsAsync();

      if (permission.status !== "granted") {
        setError("Location permission is required for GPS tracking.");
        return;
      }

      const gpsSubscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 5000,
          distanceInterval: 5,
        },
        async (position) => {
          const point: GPSPoint = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            timestamp: position.timestamp,
          };

          setLocation(point);

          try {
            await addTripLocation(point);

            const updatedTrip = await getActiveTrip();

            if (updatedTrip) {
              setTrip(updatedTrip);
              updateDistance(updatedTrip.points);
            }
          } catch (err) {
            console.log("GPS save error:", err);
          }
        }
      );

      subscription.current = gpsSubscription;
      setTracking(true);
      setError("");
    } catch (err) {
      console.log("GPS error:", err);
      setError("Unable to start GPS tracking.");
    }
  };

  const loadTrip = useCallback(async () => {
    try {
      setLoading(true);

      const savedTrip = await getActiveTrip();

      setTrip(savedTrip);

      if (savedTrip) {
        updateDistance(savedTrip.points);
      }

      const permission =
        await Location.requestForegroundPermissionsAsync();

      if (permission.status === "granted") {
        const current = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });

        setLocation({
          latitude: current.coords.latitude,
          longitude: current.coords.longitude,
          timestamp: current.timestamp,
        });
      }

      if (savedTrip) {
        await startGPS();
      }
    } catch (err) {
      console.log("Loading tracking error:", err);
      setError("Unable to load your journey.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTrip();

    return () => {
      subscription.current?.remove();
    };
  }, [loadTrip]);

  const handleStartTrip = async () => {
    try {
      setError("");

      const permission =
        await Location.requestForegroundPermissionsAsync();

      if (permission.status !== "granted") {
        setError("Please allow location access to start your journey.");
        return;
      }

      const current = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const firstPoint: GPSPoint = {
        latitude: current.coords.latitude,
        longitude: current.coords.longitude,
        timestamp: current.timestamp,
      };

      const newTrip = await startTrip("YATRA-BUS-01", firstPoint);

      setTrip(newTrip);
      setLocation(firstPoint);
      setDistanceKm(0);

      await startGPS();
    } catch (err: any) {
      setError(err?.message || "Could not start the journey.");
    }
  };

  const handleFinishTrip = async () => {
    try {
      setError("");

      const permission =
        await Location.requestForegroundPermissionsAsync();

      if (permission.status !== "granted") {
        setError("Location permission is required to finish the trip.");
        return;
      }

      const current = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const finalPoint: GPSPoint = {
        latitude: current.coords.latitude,
        longitude: current.coords.longitude,
        timestamp: current.timestamp,
      };

      stopGPS();

      const completedTrip = await finishTrip(finalPoint);

      setTrip(null);
      setDistanceKm(0);

      Alert.alert(
        "Journey completed!",
        `Distance: ${completedTrip.distanceKm} km\nFare: Rs. ${completedTrip.fare}\n\nYour wallet has been updated.`,
        [
          {
            text: "View History",
            onPress: () => router.push("/history"),
          },
          {
            text: "Dashboard",
            onPress: () => router.replace("/dashboard"),
          },
        ]
      );
    } catch (err: any) {
      setError(err?.message || "Could not finish your journey.");

      // Keep the active trip so the user can retry.
      await startGPS();
    }
  };

  const estimatedFare = Number(
    (distanceKm * FARE_PER_KM).toFixed(2)
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#087789" />
        <Text style={styles.loadingText}>Loading your journey...</Text>
      </SafeAreaView>
    );
  }

  const mapRegion = {
    latitude: location?.latitude ?? 27.7172,
    longitude: location?.longitude ?? 85.324,
    latitudeDelta: 0.025,
    longitudeDelta: 0.025,
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.backText}>‹ Back</Text>
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Journey Tracking</Text>

          <Text style={styles.headerSubtitle}>
            Track your journey and calculate your fare.
          </Text>
        </View>

        {/* MAP */}
        <View style={styles.mapContainer}>
          {Platform.OS !== "web" ? (
            <MapView
              ref={mapRef}
              style={styles.map}
              initialRegion={mapRegion}
              region={location ? mapRegion : undefined}
              showsUserLocation
              showsMyLocationButton
            >
              <UrlTile
                urlTemplate="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                maximumZ={19}
                flipY={false}
              />

              {trip && trip.points.length > 0 && (
                <>
                  <Polyline
                    coordinates={trip.points.map((point) => ({
                      latitude: point.latitude,
                      longitude: point.longitude,
                    }))}
                    strokeColor="#087789"
                    strokeWidth={5}
                  />

                  <Marker
                    coordinate={{
                      latitude: trip.points[0].latitude,
                      longitude: trip.points[0].longitude,
                    }}
                    title="Boarding location"
                    pinColor="green"
                  />
                </>
              )}
            </MapView>
          ) : (
            <View style={styles.webMap}>
              <Text style={styles.webMapTitle}>YATRA GPS Map</Text>
              <Text style={styles.webMapText}>
                OpenStreetMap location preview
              </Text>

              {location ? (
                <Text style={styles.coordinateText}>
                  Latitude: {location.latitude.toFixed(5)}
                  {"\n"}
                  Longitude: {location.longitude.toFixed(5)}
                </Text>
              ) : (
                <Text style={styles.webMapText}>
                  Waiting for location permission...
                </Text>
              )}

              <TouchableOpacity
                style={styles.openMapButton}
                onPress={() =>
                  router.push("/explore")
                }
              >
                <Text style={styles.openMapText}>
                  Open Explore Map
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* TRIP STATUS */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Journey Status</Text>

          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>Status</Text>
            <Text
              style={[
                styles.statusValue,
                { color: trip ? "#16A34A" : "#8996A3" },
              ]}
            >
              {trip ? "Journey Active" : "Not Started"}
            </Text>
          </View>

          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>Bus ID</Text>
            <Text style={styles.statusValue}>
              {trip?.busId || "Not selected"}
            </Text>
          </View>

          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>GPS Tracking</Text>
            <Text style={styles.statusValue}>
              {tracking ? "Active" : "Inactive"}
            </Text>
          </View>
        </View>

        {/* FARE CALCULATION */}
        <View style={styles.fareCard}>
          <Text style={styles.fareTitle}>Fare Calculation</Text>

          <View style={styles.fareRow}>
            <Text style={styles.fareLabel}>Travelled Distance</Text>
            <Text style={styles.fareValue}>
              {distanceKm.toFixed(3)} km
            </Text>
          </View>

          <View style={styles.fareRow}>
            <Text style={styles.fareLabel}>Fare per kilometre</Text>
            <Text style={styles.fareValue}>Rs. 5</Text>
          </View>

          <View style={styles.fareDivider} />

          <View style={styles.fareRow}>
            <Text style={styles.totalLabel}>Estimated Fare</Text>
            <Text style={styles.totalValue}>
              Rs. {estimatedFare.toFixed(2)}
            </Text>
          </View>
        </View>

        {/* ERROR */}
        {error ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        {/* ACTION BUTTONS */}
        {!trip ? (
          <TouchableOpacity
            style={styles.startButton}
            onPress={handleStartTrip}
          >
            <Text style={styles.buttonText}>Start Journey</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.finishButton}
            onPress={handleFinishTrip}
          >
            <Text style={styles.buttonText}>Finish Journey & Pay Fare</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.dashboardButton}
          onPress={() => router.replace("/dashboard")}
        >
          <Text style={styles.dashboardText}>Back to Dashboard</Text>
        </TouchableOpacity>

        <Text style={styles.note}>
          GPS tracking requires location permission. Keep the app open
          during your journey. Fare is calculated using recorded GPS
          points at Rs. 5 per kilometre.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7F9",
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F4F7F9",
  },

  loadingText: {
    color: "#102D4A",
    marginTop: 12,
  },

  header: {
    backgroundColor: "#102D4A",
    padding: 24,
  },

  backText: {
    color: "#F6A515",
    fontSize: 16,
    marginBottom: 15,
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "bold",
  },

  headerSubtitle: {
    color: "#C5DDE5",
    marginTop: 8,
  },

  mapContainer: {
    height: 300,
    margin: 16,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#DCE8E9",
  },

  map: {
    width: "100%",
    height: "100%",
  },

  webMap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#E4EFF0",
  },

  webMapTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#102D4A",
  },

  webMapText: {
    color: "#62778C",
    textAlign: "center",
    marginTop: 10,
  },

  coordinateText: {
    color: "#102D4A",
    marginTop: 15,
    lineHeight: 24,
    textAlign: "center",
  },

  openMapButton: {
    backgroundColor: "#087789",
    padding: 12,
    borderRadius: 9,
    marginTop: 20,
  },

  openMapText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    padding: 18,
    borderRadius: 14,
    marginBottom: 15,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#102D4A",
    marginBottom: 15,
  },

  statusRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 7,
  },

  statusLabel: {
    color: "#62778C",
  },

  statusValue: {
    color: "#102D4A",
    fontWeight: "600",
  },

  fareCard: {
    backgroundColor: "#102D4A",
    marginHorizontal: 16,
    padding: 20,
    borderRadius: 14,
    marginBottom: 15,
  },

  fareTitle: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "bold",
    marginBottom: 18,
  },

  fareRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 8,
  },

  fareLabel: {
    color: "#C5DDE5",
  },

  fareValue: {
    color: "#FFFFFF",
    fontWeight: "600",
  },

  fareDivider: {
    height: 1,
    backgroundColor: "#496176",
    marginVertical: 12,
  },

  totalLabel: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },

  totalValue: {
    color: "#F6A515",
    fontSize: 21,
    fontWeight: "bold",
  },

  errorBox: {
    marginHorizontal: 16,
    padding: 12,
    borderRadius: 9,
    backgroundColor: "#FEE2E2",
    marginBottom: 12,
  },

  errorText: {
    color: "#B91C1C",
    fontSize: 13,
  },

  startButton: {
    backgroundColor: "#087789",
    marginHorizontal: 16,
    padding: 17,
    borderRadius: 11,
    alignItems: "center",
    marginTop: 5,
  },

  finishButton: {
    backgroundColor: "#F6A515",
    marginHorizontal: 16,
    padding: 17,
    borderRadius: 11,
    alignItems: "center",
    marginTop: 5,
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },

  dashboardButton: {
    marginHorizontal: 16,
    padding: 15,
    alignItems: "center",
  },

  dashboardText: {
    color: "#087789",
    fontWeight: "600",
  },

  note: {
    color: "#8996A3",
    fontSize: 11,
    textAlign: "center",
    marginHorizontal: 22,
    marginBottom: 25,
    lineHeight: 17,
  },
});
