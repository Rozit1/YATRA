
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

import {
  getCompletedTrips,
  type Trip,
} from "../lib/tripStorage";


export default function HistoryScreen() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTrips = async () => {
      try {
        const savedTrips = await getCompletedTrips();
        setTrips(savedTrips);
      } catch (error) {
        console.log("Could not load journey history:", error);
      } finally {
        setLoading(false);
      }
    };

    loadTrips();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>यात्रा.</Text>
        <Text style={styles.heading}>Journey History</Text>
        <Text style={styles.subtitle}>
          Your completed bus journeys
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {loading ? (
          <Text style={styles.empty}>
            Loading journeys...
          </Text>
        ) : trips.length === 0 ? (
          <Text style={styles.empty}>
            No completed journeys yet. Your trips will appear here.
          </Text>
        ) : (
          trips.map((trip) => (
            <View style={styles.card} key={trip.id}>
              <View style={styles.iconBox}>
                <Text style={styles.icon}>🚌</Text>
              </View>

              <View style={styles.details}>
                <Text style={styles.route}>
                  Bus: {trip.busId}
                </Text>

                <Text style={styles.date}>
                  {new Date(trip.startTime).toLocaleString()}
                </Text>

                <View style={styles.bottomRow}>
                  <Text style={styles.distance}>
                    {trip.distanceKm?.toFixed(2)} km
                  </Text>

                  <Text style={styles.fare}>
                    Rs. {trip.fare?.toFixed(2)}
                  </Text>
                </View>
              </View>
            </View>
          ))
        )}

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.replace("/dashboard")}
        >
          <Text style={styles.buttonText}>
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
    padding: 22,
  },
  logo: {
    color: "#F6A515",
    fontSize: 28,
    fontWeight: "bold",
  },
  heading: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "bold",
    marginTop: 12,
  },
  subtitle: {
    color: "#D5E1EB",
    marginTop: 6,
  },
  content: {
    padding: 18,
    flexGrow: 1,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 13,
    padding: 15,
    marginBottom: 13,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconBox: {
    width: 45,
    height: 45,
    backgroundColor: "#E6F4F5",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  icon: {
    fontSize: 24,
  },
  details: {
    flex: 1,
  },
  route: {
    color: "#102D4A",
    fontSize: 14,
    fontWeight: "bold",
  },
  date: {
    color: "#62778C",
    fontSize: 11,
    marginTop: 5,
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 9,
  },
  distance: {
    color: "#62778C",
    fontSize: 12,
  },
  fare: {
    color: "#087789",
    fontWeight: "bold",
    fontSize: 13,
  },
  empty: {
    color: "#62778C",
    textAlign: "center",
    marginTop: 35,
    lineHeight: 22,
  },
  button: {
    backgroundColor: "#087789",
    padding: 15,
    borderRadius: 11,
    alignItems: "center",
    marginTop: 22,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});
