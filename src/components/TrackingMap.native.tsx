
import React from "react";
import { View, StyleSheet } from "react-native";
import MapView, {
  Marker,
  Polyline,
  UrlTile,
} from "react-native-maps";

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
  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        mapType="none"
        initialRegion={{
          latitude,
          longitude,
          latitudeDelta: 0.025,
          longitudeDelta: 0.025,
        }}
        showsUserLocation
        showsMyLocationButton
      >
        <UrlTile
          urlTemplate="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          maximumZ={19}
          flipY={false}
        />

        {points.length > 0 && (
          <>
            <Polyline
              coordinates={points.map((point) => ({
                latitude: point.latitude,
                longitude: point.longitude,
              }))}
              strokeColor="#087789"
              strokeWidth={5}
            />

            <Marker
              coordinate={{
                latitude: points[0].latitude,
                longitude: points[0].longitude,
              }}
              title="Boarding location"
              pinColor="green"
            />
          </>
        )}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: "100%",
    height: "100%",
  },
});
