
import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  StatusBar,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useFocusEffect } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function DashboardScreen() {
  const [userName, setUserName] = useState("YATRA User");
  const [walletBalance, setWalletBalance] = useState(0);

  // Load user information and wallet balance
  useFocusEffect(
    useCallback(() => {
      let active = true;

      const loadDashboardData = async () => {
        try {
          const savedUser = await AsyncStorage.getItem("YATRA_USER");
          const savedBalance = await AsyncStorage.getItem(
            "YATRA_WALLET_BALANCE"
          );

          if (!active) return;

          if (savedUser) {
            let name = savedUser;

            try {
              const parsedUser = JSON.parse(savedUser);

              if (typeof parsedUser === "object" && parsedUser !== null) {
                name =
                  parsedUser.name ||
                  parsedUser.fullName ||
                  parsedUser.username ||
                  "YATRA User";
              }
            } catch {
              // Saved value is a plain name
            }

            setUserName(name);
          }

          // Initialize wallet with zero if no balance exists
          if (savedBalance === null) {
            await AsyncStorage.setItem("YATRA_WALLET_BALANCE", "0");

            if (active) {
              setWalletBalance(0);
            }
          } else {
            const balance = Number(savedBalance);

            if (active) {
              setWalletBalance(
                Number.isFinite(balance) && balance >= 0 ? balance : 0
              );
            }
          }
        } catch (error) {
          console.log("Dashboard loading error:", error);
        }
      };

      loadDashboardData();

      return () => {
        active = false;
      };
    }, [])
  );

  // Navigation functions
  const handleScan = () => {
    router.push("/scanner");
  };

  const handleTopUp = () => {
    router.push("/wallet");
  };

  const handleHistory = () => {
    router.push("/history");
  };

  const handleExplore = () => {
    router.push("/explore");
  };

  const handleProfile = () => {
    router.push("/profile");
  };

  // Logout confirmation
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
          style: "destructive",
          onPress: async () => {
            try {
              await AsyncStorage.removeItem("YATRA_USER");
              router.replace("/login");
            } catch (error) {
              console.log("Logout error:", error);
              Alert.alert("Error", "Unable to logout. Please try again.");
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER */}
        <LinearGradient
          colors={["#087F9E", "#079CB5", "#D5F3F5"]}
          style={styles.header}
        >
          <View style={styles.topHeader}>
            <Text style={styles.logo}>यात्रा.</Text>

            <TouchableOpacity
              style={styles.profileButton}
              onPress={handleProfile}
            >
              <Ionicons name="person" size={23} color="#08718B" />
            </TouchableOpacity>
          </View>

          <Text style={styles.welcome}>
            Welcome, {userName}!
          </Text>

          <Text style={styles.subtitle}>
            Your journey starts here.
          </Text>

          {/* SCENIC BUS DESIGN */}
          <View style={styles.scenery}>
            <Text style={styles.mountain}>⛰️</Text>
            <Text style={styles.temple}>🏯</Text>

            <View style={styles.busContainer}>
              <Ionicons name="bus" size={105} color="#087DB8" />
            </View>

            <View style={styles.sceneryBottom}>
              <Text style={styles.sceneryText}>🏘️</Text>
              <Text style={styles.sceneryText}>🌳</Text>
              <Text style={styles.sceneryText}>🏡</Text>
              <Text style={styles.sceneryText}>🌲</Text>
            </View>
          </View>
        </LinearGradient>

        {/* WALLET BALANCE */}
        <View style={styles.walletCard}>
          <View style={styles.walletLeft}>
            <View style={styles.walletIcon}>
              <Ionicons name="wallet" size={24} color="#FFFFFF" />
            </View>

            <View>
              <Text style={styles.walletLabel}>Wallet Balance</Text>
              <Text style={styles.balance}>
                Rs. {walletBalance.toFixed(2)}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.topUpButton}
            onPress={handleTopUp}
            activeOpacity={0.8}
          >
            <Ionicons name="add" size={18} color="#263A39" />
            <Text style={styles.topUpText}>Top Up</Text>
          </TouchableOpacity>
        </View>

        {/* START YOUR JOURNEY */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Start Your Journey
          </Text>

          <TouchableOpacity
            style={styles.scanCard}
            onPress={handleScan}
            activeOpacity={0.85}
          >
            <View style={styles.scanIcon}>
              <Ionicons
                name="qr-code-outline"
                size={43}
                color="#FFFFFF"
              />
            </View>

            <View style={styles.scanTextContainer}>
              <Text style={styles.scanTitle}>Scan to Board</Text>
              <Text style={styles.scanSubtitle}>
                Scan the bus QR code to start your trip.
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={25}
              color="#FFFFFF"
            />
          </TouchableOpacity>
        </View>

        {/* QUICK ACCESS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Access</Text>

          <View style={styles.quickAccess}>
            <TouchableOpacity
              style={styles.quickItem}
              onPress={handleTopUp}
            >
              <View style={[styles.quickIcon, styles.walletQuickIcon]}>
                <Ionicons name="wallet" size={26} color="#087B91" />
              </View>
              <Text style={styles.quickText}>Wallet</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickItem}
              onPress={handleHistory}
            >
              <View style={[styles.quickIcon, styles.historyQuickIcon]}>
                <Ionicons name="time" size={27} color="#176A9B" />
              </View>
              <Text style={styles.quickText}>Trip History</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickItem}
              onPress={handleExplore}
            >
              <View style={[styles.quickIcon, styles.exploreQuickIcon]}>
                <Ionicons name="location" size={27} color="#E56A55" />
              </View>
              <Text style={styles.quickText}>Explore</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* COMPLAINTS AND REVIEWS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Help & Support</Text>

          <TouchableOpacity
            style={styles.serviceCard}
            onPress={() => router.push("/feedback")}
            activeOpacity={0.8}
          >
            <Text style={styles.serviceIcon}>💬</Text>

            <Text style={styles.serviceTitle}>
              Complaints & Reviews
            </Text>

            <Text style={styles.serviceDescription}>
              Share your experience or report a problem.
            </Text>
          </TouchableOpacity>
        </View>

        {/* HOW YATRA WORKS */}
        <View style={styles.howCard}>
          <View style={styles.howHeader}>
            <Text style={styles.bulb}>💡</Text>
            <Text style={styles.howTitle}>How YATRA Works</Text>
          </View>

          <View style={styles.steps}>
            <View style={styles.step}>
              <Text style={styles.stepNumber}>1</Text>
              <Text style={styles.stepText}>
                Scan the bus QR code when boarding.
              </Text>
            </View>

            <View style={styles.step}>
              <Text style={styles.stepNumber}>2</Text>
              <Text style={styles.stepText}>
                Enjoy your bus journey.
              </Text>
            </View>

            <View style={styles.step}>
              <Text style={styles.stepNumber}>3</Text>
              <Text style={styles.stepText}>
                Scan again when leaving the bus.
              </Text>
            </View>

            <View style={styles.step}>
              <Text style={styles.stepNumber}>4</Text>
              <Text style={styles.stepText}>
                View your calculated bus fare.
              </Text>
            </View>
          </View>

          <View style={styles.decorativeRoad}>
            <Ionicons name="bus" size={28} color="#8DBBC7" />
            <Text style={styles.roadText}>YATRA</Text>
          </View>
        </View>

        {/* LOGOUT */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Ionicons
            name="log-out-outline"
            size={19}
            color="#D9534F"
          />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* BOTTOM NAVIGATION */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.replace("/dashboard")}
        >
          <Ionicons name="home" size={22} color="#087F91" />
          <Text style={styles.activeNavText}>Home</Text>
          <View style={styles.activeLine} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={handleExplore}
        >
          <Ionicons name="compass-outline" size={22} color="#53616B" />
          <Text style={styles.navText}>Explore</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={handleHistory}
        >
          <Ionicons name="time-outline" size={22} color="#53616B" />
          <Text style={styles.navText}>History</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={handleProfile}
        >
          <Ionicons name="person-outline" size={22} color="#53616B" />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F4F8FA",
  },

  scrollContent: {
    paddingBottom: 15,
  },

  header: {
    height: 245,
    paddingHorizontal: 17,
    paddingTop: 8,
    borderBottomLeftRadius: 23,
    borderBottomRightRadius: 23,
    overflow: "hidden",
  },

  topHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logo: {
    fontSize: 29,
    fontWeight: "900",
    color: "#073D5B",
  },

  profileButton: {
    width: 39,
    height: 39,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },

  welcome: {
    fontSize: 19,
    fontWeight: "800",
    color: "#123D56",
    marginTop: 4,
  },

  subtitle: {
    fontSize: 12,
    color: "#244D60",
    marginTop: 2,
  },

  scenery: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    marginTop: 3,
  },

  mountain: {
    position: "absolute",
    left: 5,
    top: 0,
    fontSize: 49,
    opacity: 0.55,
  },

  temple: {
    position: "absolute",
    right: 4,
    top: 3,
    fontSize: 39,
  },

  busContainer: {
    position: "absolute",
    bottom: 1,
    right: 28,
  },

  sceneryBottom: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },

  sceneryText: {
    fontSize: 27,
  },

  walletCard: {
    marginHorizontal: 13,
    marginTop: -4,
    backgroundColor: "#073F60",
    borderRadius: 18,
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 5,
  },

  walletLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  walletIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: "#16899B",
    justifyContent: "center",
    alignItems: "center",
  },

  walletLabel: {
    fontSize: 11,
    color: "#D8EAF0",
  },

  balance: {
    fontSize: 20,
    fontWeight: "900",
    color: "#FFFFFF",
    marginTop: 1,
  },

  topUpButton: {
    backgroundColor: "#FFB735",
    borderRadius: 20,
    paddingHorizontal: 11,
    paddingVertical: 9,
    flexDirection: "row",
    alignItems: "center",
  },

  topUpText: {
    fontSize: 11,
    fontWeight: "800",
    color: "#3E3827",
  },

  section: {
    marginHorizontal: 14,
    marginTop: 14,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: "#173D53",
    marginBottom: 8,
  },

  scanCard: {
    minHeight: 83,
    borderRadius: 17,
    backgroundColor: "#078C9E",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 13,
    paddingVertical: 12,
    elevation: 3,
  },

  scanIcon: {
    width: 48,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 11,
  },

  scanTextContainer: {
    flex: 1,
  },

  scanTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#FFFFFF",
  },

  scanSubtitle: {
    fontSize: 10,
    color: "#E0F8FA",
    marginTop: 4,
  },

  quickAccess: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },

  quickItem: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    paddingVertical: 11,
    alignItems: "center",
    elevation: 2,
  },

  quickIcon: {
    width: 47,
    height: 47,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 6,
  },

  walletQuickIcon: {
    backgroundColor: "#D9F2F5",
  },

  historyQuickIcon: {
    backgroundColor: "#E3F0FF",
  },

  exploreQuickIcon: {
    backgroundColor: "#FDE9E4",
  },

  quickText: {
    fontSize: 11,
    fontWeight: "800",
    color: "#244256",
  },

  // COMPLAINTS AND REVIEWS CARD
  serviceCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 13,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E3EAF0",
  },

  serviceIcon: {
    fontSize: 27,
    marginBottom: 9,
  },

  serviceTitle: {
    color: "#102D4A",
    fontSize: 16,
    fontWeight: "bold",
  },

  serviceDescription: {
    color: "#62778C",
    fontSize: 12,
    marginTop: 6,
    lineHeight: 18,
  },

  howCard: {
    marginHorizontal: 14,
    marginTop: 15,
    padding: 13,
    backgroundColor: "#E8F4F5",
    borderRadius: 17,
    overflow: "hidden",
    minHeight: 130,
  },

  howHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 7,
  },

  bulb: {
    fontSize: 24,
  },

  howTitle: {
    fontSize: 15,
    fontWeight: "900",
    color: "#173D53",
  },

  steps: {
    gap: 5,
    paddingLeft: 29,
  },

  step: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  stepNumber: {
    width: 17,
    height: 17,
    borderRadius: 10,
    backgroundColor: "#087D91",
    color: "#FFFFFF",
    textAlign: "center",
    textAlignVertical: "center",
    fontSize: 10,
    fontWeight: "900",
    overflow: "hidden",
  },

  stepText: {
    fontSize: 10,
    color: "#294B5C",
  },

  decorativeRoad: {
    position: "absolute",
    right: 14,
    bottom: 5,
    flexDirection: "row",
    alignItems: "center",
    opacity: 0.35,
  },

  roadText: {
    fontSize: 10,
    fontWeight: "900",
    color: "#397B8A",
  },

  logoutButton: {
    marginHorizontal: 14,
    marginTop: 14,
    marginBottom: 5,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 7,
  },

  logoutText: {
    color: "#D9534F",
    fontSize: 13,
    fontWeight: "800",
  },

  bottomNav: {
    height: 58,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E2E9EC",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingBottom: 3,
  },

  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },

  navText: {
    fontSize: 10,
    color: "#53616B",
  },

  activeNavText: {
    fontSize: 10,
    color: "#087F91",
    fontWeight: "900",
  },

  activeLine: {
    height: 2,
    width: 29,
    backgroundColor: "#087F91",
    borderRadius: 3,
    marginTop: 1,
  },
});
