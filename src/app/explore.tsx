
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";

import * as Location from "expo-location";
import ExploreMap from "../components/ExploreMap.web";

import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

export default function ExploreScreen() {
  const [location, setLocation] =
    useState<Location.LocationObject | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadLocation = async () => {
    try {
      setLoading(true);
      setError("");

      const permission =
        await Location.requestForegroundPermissionsAsync();

      if (permission.status !== "granted") {
        setError(
          "Please allow location access to show your location."
        );
        return;
      }

      const current =
        await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });

      setLocation(current);
    } catch (err) {
      console.log("Location error:", err);
      setError("Unable to get your current location.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLocation();
  }, []);

  const latitude = location?.coords.latitude ?? 27.7172;
  const longitude = location?.coords.longitude ?? 85.324;

  const openTracking = () => {
    router.push("/tracking");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.backText}>‹ Back</Text>
          </TouchableOpacity>

          <Text style={styles.logo}>यात्रा.</Text>

          <Text style={styles.heading}>
            Explore Your Journey
          </Text>

          <Text style={styles.subtitle}>
            Discover places and travel smarter with YATRA.
          </Text>
        </View>

        {/* MAP SECTION */}
        <View style={styles.mapCard}>
          <View style={styles.mapHeader}>
            <Text style={styles.sectionTitle}>
              Your Location
            </Text>

            <TouchableOpacity onPress={loadLocation}>
              <Text style={styles.refreshText}>Refresh</Text>
            </TouchableOpacity>
          </View>

          {loading ? (
            <View style={styles.loadingBox}>
              <ActivityIndicator
                size="large"
                color="#087789"
              />
              <Text style={styles.loadingText}>
                Finding your location...
              </Text>
            </View>
          ) : (
            <ExploreMap
              latitude={latitude}
              longitude={longitude}
              hasLocation={location !== null}
            />
          )}

          {error ? (
            <Text style={styles.errorText}>{error}</Text>
          ) : null}

          <Text style={styles.attribution}>
            Map data © OpenStreetMap contributors
          </Text>
        </View>

        {/* LOCATION INFORMATION */}
        <View style={styles.locationCard}>
          <Text style={styles.sectionTitle}>
            Current Coordinates
          </Text>

          <View style={styles.coordinateRow}>
            <Text style={styles.coordinateLabel}>
              Latitude
            </Text>

            <Text style={styles.coordinateValue}>
              {latitude.toFixed(6)}
            </Text>
          </View>

          <View style={styles.coordinateRow}>
            <Text style={styles.coordinateLabel}>
              Longitude
            </Text>

            <Text style={styles.coordinateValue}>
              {longitude.toFixed(6)}
            </Text>
          </View>
        </View>

        {/* FARE INFORMATION */}
        <View style={styles.fareCard}>
          <Text style={styles.fareTitle}>
            Distance-Based Fare
          </Text>

          <Text style={styles.fareAmount}>
            Rs. 5 / km
          </Text>

          <Text style={styles.fareDescription}>
            YATRA calculates your fare according to the
            distance travelled during your bus journey.
          </Text>

          <TouchableOpacity
            style={styles.trackButton}
            onPress={openTracking}
          >
            <Text style={styles.trackButtonText}>
              Start Journey Tracking
            </Text>
          </TouchableOpacity>
        </View>

        {/* FEATURES */}
        <Text style={styles.featuresHeading}>
          Explore YATRA Features
        </Text>

        <View style={styles.featureCard}>
          <Text style={styles.featureIcon}>📍</Text>

          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>
              GPS Location
            </Text>

            <Text style={styles.featureDescription}>
              Find your current location using GPS.
            </Text>
          </View>
        </View>

        <View style={styles.featureCard}>
          <Text style={styles.featureIcon}>🚌</Text>

          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>
              Journey Tracking
            </Text>

            <Text style={styles.featureDescription}>
              Record your actual bus journey distance.
            </Text>
          </View>
        </View>

        <View style={styles.featureCard}>
          <Text style={styles.featureIcon}>💰</Text>

          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>
              Fair Bus Fare
            </Text>

            <Text style={styles.featureDescription}>
              Pay according to the distance you travel.
            </Text>
          </View>
        </View>

        {/* DASHBOARD BUTTON */}
        <TouchableOpacity
          style={styles.dashboardButton}
          onPress={() => router.replace("/dashboard")}
        >
          <Text style={styles.dashboardButtonText}>
            Back to Dashboard
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7F9",
  },

  header: {
    backgroundColor: "#102D4A",
    padding: 24,
    paddingTop: 30,
    paddingBottom: 30,
  },

  backText: {
    color: "#F6A515",
    fontSize: 16,
    marginBottom: 18,
  },

  logo: {
    color: "#F6A515",
    fontSize: 30,
    fontWeight: "bold",
  },

  heading: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 15,
  },

  subtitle: {
    color: "#C5DDE5",
    marginTop: 8,
    lineHeight: 21,
  },

  mapCard: {
    backgroundColor: "#FFFFFF",
    margin: 16,
    padding: 14,
    borderRadius: 15,
  },

  mapHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 13,
  },

  sectionTitle: {
    color: "#102D4A",
    fontSize: 17,
    fontWeight: "bold",
  },

  refreshText: {
    color: "#087789",
    fontWeight: "bold",
  },

  loadingBox: {
    height: 250,
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    marginTop: 10,
    color: "#62778C",
  },

  attribution: {
    fontSize: 10,
    color: "#8996A3",
    marginTop: 8,
  },

  errorText: {
    color: "#DC2626",
    fontSize: 12,
    marginTop: 10,
  },

  locationCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    padding: 18,
    borderRadius: 14,
  },

  coordinateRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },

  coordinateLabel: {
    color: "#62778C",
  },

  coordinateValue: {
    color: "#102D4A",
    fontWeight: "600",
  },

  fareCard: {
    backgroundColor: "#102D4A",
    margin: 16,
    padding: 20,
    borderRadius: 15,
  },

  fareTitle: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "bold",
  },

  fareAmount: {
    color: "#F6A515",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 12,
  },

  fareDescription: {
    color: "#C5DDE5",
    lineHeight: 21,
    marginTop: 10,
  },

  trackButton: {
    backgroundColor: "#F6A515",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },

  trackButtonText: {
    color: "#102D4A",
    fontWeight: "bold",
  },

  featuresHeading: {
    color: "#102D4A",
    fontSize: 19,
    fontWeight: "bold",
    marginHorizontal: 18,
    marginBottom: 12,
  },

  featureCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    marginBottom: 10,
    padding: 15,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
  },

  featureIcon: {
    fontSize: 27,
    marginRight: 15,
  },

  featureContent: {
    flex: 1,
  },

  featureTitle: {
    color: "#102D4A",
    fontWeight: "bold",
    fontSize: 15,
  },

  featureDescription: {
    color: "#62778C",
    fontSize: 12,
    marginTop: 5,
  },

  dashboardButton: {
    backgroundColor: "#087789",
    margin: 16,
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
  },

  dashboardButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});
