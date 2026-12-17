
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  StatusBar,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";

export default function HomeScreen() {
  return (
    <LinearGradient
      colors={["#087789", "#075B70", "#102D4A"]}
      locations={[0, 0.48, 1]}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>

          {/* YATRA LOGO SECTION */}
          <View style={styles.logoSection}>
            <View style={styles.busGraphic}>
              <View style={styles.busBody}>
                <View style={styles.busWindow}>
                  <View style={styles.windowLine} />
                </View>
                <View style={styles.busFront} />
                <View style={styles.busWheelLeft} />
                <View style={styles.busWheelRight} />
              </View>

              <View style={styles.road}>
                <View style={styles.roadLine} />
              </View>

              <Text style={styles.pinLeft}>●</Text>
              <Text style={styles.pinRight}>●</Text>
            </View>

            <Text style={styles.logo}>यात्रा.</Text>
            <Text style={styles.tagline}>Ride. Scan. Pay fairly.</Text>
            <Text style={styles.subtitle}>
              A better way around Nepal
            </Text>
          </View>

          {/* THREE JOURNEY STEPS */}
          <View style={styles.stepsSection}>
            <View style={styles.stepContainer}>
              <View style={styles.stepBox}>
                <Text style={styles.qrIcon}>▦</Text>
                <View style={styles.numberBadge}>
                  <Text style={styles.number}>1</Text>
                </View>
              </View>
              <Text style={styles.stepText}>Scan to board</Text>
            </View>

            <View style={styles.connector} />

            <View style={styles.stepContainer}>
              <View style={styles.stepBox}>
                <Text style={styles.busIcon}>▣</Text>
                <View style={styles.numberBadge}>
                  <Text style={styles.number}>2</Text>
                </View>
              </View>
              <Text style={styles.stepText}>Ride</Text>
            </View>

            <View style={styles.connector} />

            <View style={styles.stepContainer}>
              <View style={styles.stepBox}>
                <Text style={styles.qrIcon}>▦</Text>
                <View style={styles.numberBadge}>
                  <Text style={styles.number}>3</Text>
                </View>
              </View>
              <Text style={styles.stepText}>Scan to exit</Text>
            </View>
          </View>

          {/* FARE DESCRIPTION */}
          <View style={styles.descriptionSection}>
            <Text style={styles.description}>
              Pay only for the distance
            </Text>
            <Text style={styles.description}>
              you travelled.
            </Text>
          </View>

          {/* ONBOARDING INDICATORS */}
          <View style={styles.dotsSection}>
            <View style={styles.activeDot} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>

          {/* GET STARTED BUTTON */}
          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => router.push("/login")}
          >
            <Text style={styles.buttonText}>
              Get started
            </Text>
          </Pressable>

        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  safeArea: {
    flex: 1,
  },

  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 25,
    paddingBottom: 45,
    justifyContent: "space-between",
  },

  logoSection: {
    alignItems: "center",
    marginTop: 95,
  },

  busGraphic: {
    width: 115,
    height: 100,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },

  busBody: {
    width: 59,
    height: 57,
    borderWidth: 4,
    borderColor: "#FFFFFF",
    borderRadius: 12,
    backgroundColor: "#087789",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },

  busWindow: {
    width: 39,
    height: 23,
    borderWidth: 3,
    borderColor: "#FFFFFF",
    borderRadius: 5,
    backgroundColor: "#B9DCE1",
    marginTop: 4,
  },

  windowLine: {
    height: 3,
    backgroundColor: "#FFFFFF",
    marginTop: 8,
  },

  busFront: {
    width: 36,
    height: 5,
    backgroundColor: "#FFFFFF",
    marginTop: 5,
    borderRadius: 5,
  },

  busWheelLeft: {
    position: "absolute",
    left: -6,
    bottom: 8,
    width: 7,
    height: 15,
    borderRadius: 4,
    backgroundColor: "#FFFFFF",
  },

  busWheelRight: {
    position: "absolute",
    right: -6,
    bottom: 8,
    width: 7,
    height: 15,
    borderRadius: 4,
    backgroundColor: "#FFFFFF",
  },

  road: {
    position: "absolute",
    bottom: 5,
    width: 90,
    height: 18,
    borderWidth: 3,
    borderColor: "#FFFFFF",
    borderRadius: 50,
    transform: [{ rotate: "-15deg" }],
  },

  roadLine: {
    width: 35,
    borderTopWidth: 2,
    borderColor: "#FFFFFF",
    borderStyle: "dashed",
    alignSelf: "center",
    marginTop: 6,
  },

  pinLeft: {
    position: "absolute",
    bottom: 10,
    left: 2,
    color: "#FFFFFF",
    fontSize: 16,
  },

  pinRight: {
    position: "absolute",
    bottom: 25,
    right: 0,
    color: "#FFFFFF",
    fontSize: 16,
  },

  logo: {
    fontSize: 49,
    fontWeight: "bold",
    color: "#F6A515",
    marginTop: 5,
  },

  tagline: {
    fontSize: 16,
    color: "#FFFFFF",
    marginTop: 4,
  },

  subtitle: {
    fontSize: 12,
    color: "#C5DDE5",
    marginTop: 15,
  },

  stepsSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 5,
  },

  stepContainer: {
    alignItems: "center",
  },

  stepBox: {
    width: 52,
    height: 60,
    borderRadius: 15,
    backgroundColor: "rgba(255,255,255,0.10)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },

  qrIcon: {
    color: "#F6A515",
    fontSize: 31,
    fontWeight: "bold",
  },

  busIcon: {
    color: "#FFFFFF",
    fontSize: 27,
  },

  numberBadge: {
    position: "absolute",
    bottom: -7,
    right: -3,
    width: 17,
    height: 17,
    backgroundColor: "#F6A515",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },

  number: {
    color: "#102D4A",
    fontSize: 10,
    fontWeight: "bold",
  },

  stepText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 15,
  },

  connector: {
    width: 26,
    height: 1,
    backgroundColor: "#75A5AF",
    marginBottom: 28,
  },

  descriptionSection: {
    alignItems: "center",
  },

  description: {
    color: "#C5DDE5",
    fontSize: 14,
    lineHeight: 23,
    textAlign: "center",
  },

  dotsSection: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 7,
  },

  activeDot: {
    width: 14,
    height: 5,
    borderRadius: 5,
    backgroundColor: "#F6A515",
  },

  dot: {
    width: 5,
    height: 5,
    borderRadius: 5,
    backgroundColor: "#718F9B",
  },

  button: {
    width: "100%",
    height: 53,
    backgroundColor: "#F6A515",
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonPressed: {
    opacity: 0.8,
  },

  buttonText: {
    color: "#102D4A",
    fontSize: 15,
    fontWeight: "bold",
  },
});
