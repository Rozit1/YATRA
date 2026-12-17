
import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useFocusEffect } from "expo-router";

export default function DashboardScreen() {
  const [userName, setUserName] = useState("YATRA User");
  const [walletBalance, setWalletBalance] = useState(0);

  useFocusEffect(
    useCallback(() => {
      const loadDashboardData = async () => {
        try {
          // Load registered user name
          const user = await AsyncStorage.getItem("YATRA_USER");

          if (user) {
            const userData = JSON.parse(user);
            setUserName(userData.name || "YATRA User");
          }

          // Load wallet balance
          let savedBalance = await AsyncStorage.getItem(
            "YATRA_WALLET_BALANCE"
          );

          // Set initial wallet balance to zero
          if (savedBalance === null) {
            await AsyncStorage.setItem(
              "YATRA_WALLET_BALANCE",
              "0"
            );
            savedBalance = "0";
          }

          setWalletBalance(Number(savedBalance));
        } catch (error) {
          console.log("Error loading dashboard data:", error);
        }
      };

      loadDashboardData();
    }, [])
  );

  const handleQRScan = () => {
    router.push("/scanner");
  };

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Logout",
          onPress: () => router.replace("/login"),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>यात्रा.</Text>

            <Text style={styles.welcome}>
              Welcome, {userName}!
            </Text>

            <Text style={styles.subtitle}>
              Your journey starts here.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.profileButton}
            onPress={() => router.push("/profile")}
          >
            <Text style={styles.profileIcon}>👤</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>
            Wallet Balance
          </Text>

          <Text style={styles.balance}>
            Rs. {walletBalance.toFixed(2)}
          </Text>

          <TouchableOpacity
            style={styles.topUpButton}
            onPress={() => router.push("/wallet")}
          >
            <Text style={styles.topUpText}>
              + Top Up Wallet
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>
          Start Your Journey
        </Text>

        <TouchableOpacity
          style={styles.scanButton}
          onPress={handleQRScan}
        >
          <Text style={styles.scanIcon}>▦</Text>

          <Text style={styles.scanTitle}>
            Scan to Board
          </Text>

          <Text style={styles.scanSubtitle}>
            Scan the bus QR code to start your trip.
          </Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>
          Quick Access
        </Text>

        <View style={styles.quickAccess}>
          <TouchableOpacity
            style={styles.quickCard}
            onPress={() => router.push("/wallet")}
          >
            <Text style={styles.quickIcon}>💳</Text>
            <Text style={styles.quickTitle}>Wallet</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickCard}
            onPress={() => router.push("/history")}
          >
            <Text style={styles.quickIcon}>🚌</Text>
            <Text style={styles.quickTitle}>Trip History</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickCard}
            onPress={() => router.push("/explore")}
          >
            <Text style={styles.quickIcon}>📍</Text>
            <Text style={styles.quickTitle}>Explore</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>
            How YATRA Works
          </Text>

          <Text style={styles.infoText}>
            1. Scan the bus QR code when boarding.
          </Text>

          <Text style={styles.infoText}>
            2. Enjoy your bus journey.
          </Text>

          <Text style={styles.infoText}>
            3. Scan again when leaving the bus.
          </Text>

          <Text style={styles.infoText}>
            4. View your calculated fare.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Text style={styles.logoutText}>
            Logout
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
  },

  logo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#087789",
  },

  welcome: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#102D4A",
    marginTop: 8,
  },

  subtitle: {
    color: "#62778C",
    marginTop: 5,
  },

  profileButton: {
    width: 48,
    height: 48,
    backgroundColor: "#DCEEF0",
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
  },

  profileIcon: {
    fontSize: 24,
  },

  balanceCard: {
    backgroundColor: "#102D4A",
    marginHorizontal: 20,
    padding: 22,
    borderRadius: 18,
  },

  balanceLabel: {
    color: "#C5DDE5",
    fontSize: 15,
  },

  balance: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "bold",
    marginTop: 8,
  },

  topUpButton: {
    backgroundColor: "#F6A515",
    padding: 12,
    borderRadius: 10,
    alignSelf: "flex-start",
    marginTop: 18,
  },

  topUpText: {
    color: "#102D4A",
    fontWeight: "bold",
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#102D4A",
    marginHorizontal: 20,
    marginTop: 25,
    marginBottom: 15,
  },

  scanButton: {
    backgroundColor: "#087789",
    marginHorizontal: 20,
    padding: 25,
    borderRadius: 18,
    alignItems: "center",
  },

  scanIcon: {
    fontSize: 42,
    color: "#FFFFFF",
  },

  scanTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginTop: 10,
  },

  scanSubtitle: {
    color: "#DCEEF0",
    marginTop: 8,
    textAlign: "center",
  },

  quickAccess: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 20,
  },

  quickCard: {
    backgroundColor: "#FFFFFF",
    width: "31%",
    paddingVertical: 20,
    borderRadius: 14,
    alignItems: "center",
    elevation: 2,
  },

  quickIcon: {
    fontSize: 25,
  },

  quickTitle: {
    color: "#102D4A",
    fontWeight: "bold",
    marginTop: 8,
    fontSize: 12,
  },

  infoCard: {
    backgroundColor: "#FFFFFF",
    margin: 20,
    padding: 20,
    borderRadius: 16,
  },

  infoTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#102D4A",
    marginBottom: 12,
  },

  infoText: {
    color: "#62778C",
    marginTop: 9,
    fontSize: 14,
  },

  logoutButton: {
    backgroundColor: "#FCE8E6",
    marginHorizontal: 20,
    marginBottom: 30,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  logoutText: {
    color: "#C0392B",
    fontWeight: "bold",
  },
});
