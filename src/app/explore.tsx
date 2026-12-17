
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.logo}>यात्रा.</Text>
          <Text style={styles.heading}>Explore Nepal</Text>
          <Text style={styles.subtitle}>
            Discover a smarter way to travel.
          </Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Travel with YATRA</Text>

          <View style={styles.card}>
            <Text style={styles.icon}>🚌</Text>
            <Text style={styles.cardTitle}>Easy Bus Travel</Text>
            <Text style={styles.description}>
              Travel around cities like Kathmandu using QR-based bus entry
              and exit.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.icon}>📍</Text>
            <Text style={styles.cardTitle}>Distance-Based Fare</Text>
            <Text style={styles.description}>
              Your fare is calculated according to the distance you travel.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.icon}>💳</Text>
            <Text style={styles.cardTitle}>Digital Wallet</Text>
            <Text style={styles.description}>
              Manage your travel balance and make payments easily.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push("/dashboard")}
          >
            <Text style={styles.buttonText}>Go to Dashboard</Text>
          </TouchableOpacity>
        </View>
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
    padding: 25,
    paddingTop: 35,
    paddingBottom: 35,
  },
  logo: {
    color: "#F6A515",
    fontSize: 32,
    fontWeight: "bold",
  },
  heading: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "bold",
    marginTop: 20,
  },
  subtitle: {
    color: "#C5DDE5",
    marginTop: 8,
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    color: "#102D4A",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 18,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 13,
    padding: 20,
    marginBottom: 15,
  },
  icon: {
    fontSize: 30,
    marginBottom: 10,
  },
  cardTitle: {
    color: "#102D4A",
    fontSize: 17,
    fontWeight: "bold",
  },
  description: {
    color: "#62778C",
    fontSize: 13,
    marginTop: 8,
    lineHeight: 20,
  },
  button: {
    backgroundColor: "#F6A515",
    padding: 16,
    borderRadius: 11,
    alignItems: "center",
    marginTop: 15,
  },
  buttonText: {
    color: "#102D4A",
    fontWeight: "bold",
    fontSize: 16,
  },
});
