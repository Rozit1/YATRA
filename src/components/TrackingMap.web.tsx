
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Linking,
} from "react-native";

import type { GPSPoint } from "../lib/tripStorage";

type Props = {
  latitude: number;
  longitude: number;
  points: GPSPoint[];
};

export default function TrackingMap({
  latitude,
  longitude,
  points,
}: Props) {
  const openMap = () => {
    const url = `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=16/${latitude}/${longitude}`;

    Linking.openURL(url).catch((error) => {
      console.log("Unable to open map:", error);
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>📍</Text>

      <Text style={styles.title}>YATRA GPS Tracking</Text>

      <Text style={styles.description}>
        Your journey location preview
      </Text>

      <View style={styles.info}>
        <Text style={styles.coordinates}>
          Latitude: {latitude.toFixed(6)}
        </Text>

        <Text style={styles.coordinates}>
          Longitude: {longitude.toFixed(6)}
        </Text>

        <Text style={styles.points}>
          Recorded GPS points: {points.length}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={openMap}
      >
        <Text style={styles.buttonText}>
          View Location on Map
        </Text>
      </TouchableOpacity>

      <Text style={styles.note}>
        GPS coordinates are recorded by YATRA while
        the tracking screen is active.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E4EFF0",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  icon: {
    fontSize: 40,
    marginBottom: 12,
  },
  title: {
    color: "#102D4A",
    fontSize: 21,
    fontWeight: "bold",
  },
  description: {
    color: "#62778C",
    marginTop: 8,
  },
  info: {
    marginTop: 20,
    alignItems: "center",
  },
  coordinates: {
    color: "#102D4A",
    marginVertical: 4,
  },
  points: {
    color: "#087789",
    fontWeight: "bold",
    marginTop: 10,
  },
  button: {
    backgroundColor: "#087789",
    paddingHorizontal: 20,
    paddingVertical: 13,
    borderRadius: 10,
    marginTop: 20,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  note: {
    color: "#62778C",
    fontSize: 11,
    textAlign: "center",
    marginTop: 18,
    lineHeight: 17,
  },
});
