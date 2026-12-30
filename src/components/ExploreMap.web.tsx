
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Linking,
} from "react-native";

type Props = {
  latitude: number;
  longitude: number;
  hasLocation: boolean;
};

export default function ExploreMap({
  latitude,
  longitude,
  hasLocation,
}: Props) {
  const openMap = () => {
    const url = `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=16/${latitude}/${longitude}`;

    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <View style={styles.mapContent}>
        <Text style={styles.mapIcon}>📍</Text>

        <Text style={styles.mapTitle}>
          {hasLocation
            ? "Your Location Found"
            : "Location Preview"}
        </Text>

        <Text style={styles.mapDescription}>
          {hasLocation
            ? "Your current GPS coordinates are available."
            : "Kathmandu is displayed as the default location."}
        </Text>

        <Text style={styles.coordinates}>
          {latitude.toFixed(6)}, {longitude.toFixed(6)}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={openMap}
        >
          <Text style={styles.buttonText}>
            Open Live Map
          </Text>
        </TouchableOpacity>

        <Text style={styles.mapProvider}>
          OpenStreetMap
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 280,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#E4F0F2",
  },

  mapContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  mapIcon: {
    fontSize: 40,
    marginBottom: 10,
  },

  mapTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#102D4A",
  },

  mapDescription: {
    color: "#62778C",
    textAlign: "center",
    marginTop: 8,
    lineHeight: 20,
  },

  coordinates: {
    color: "#087789",
    fontWeight: "bold",
    marginTop: 12,
  },

  button: {
    backgroundColor: "#087789",
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 9,
    marginTop: 16,
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  mapProvider: {
    color: "#62778C",
    fontSize: 11,
    marginTop: 12,
  },
});
