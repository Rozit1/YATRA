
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
import { Ionicons } from "@expo/vector-icons";

export default function ExploreScreen() {
  const openFeedback = () => {
    router.push("/feedback");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.logo}>यात्रा.</Text>
          <Text style={styles.heading}>Explore Nepal</Text>
          <Text style={styles.subtitle}>
            Discover a smarter and fairer way to travel.
          </Text>
        </View>

        <View style={styles.content}>
          {/* INTRODUCTION */}
          <View style={styles.introCard}>
            <View style={styles.introIcon}>
              <Ionicons name="bus" size={34} color="#FFFFFF" />
            </View>

            <Text style={styles.introTitle}>
              Welcome to YATRA!
            </Text>

            <Text style={styles.introDescription}>
              YATRA makes public bus travel easier with QR scanning,
              distance-based fares and a digital wallet.
            </Text>
          </View>

          {/* FEATURES */}
          <Text style={styles.sectionTitle}>
            What You Can Do
          </Text>

          <View style={styles.featureCard}>
            <View style={[styles.iconBox, { backgroundColor: "#E1F1F3" }]}>
              <Ionicons name="qr-code-outline" size={27} color="#087789" />
            </View>

            <View style={styles.featureText}>
              <Text style={styles.cardTitle}>QR Code Boarding</Text>
              <Text style={styles.description}>
                Scan the bus QR code when you board and scan again
                when you leave.
              </Text>
            </View>
          </View>

          <View style={styles.featureCard}>
            <View style={[styles.iconBox, { backgroundColor: "#FFF1D9" }]}>
              <Ionicons name="navigate-outline" size={27} color="#D88A08" />
            </View>

            <View style={styles.featureText}>
              <Text style={styles.cardTitle}>Distance-Based Fare</Text>
              <Text style={styles.description}>
                Your fare is calculated based on the distance you travel,
                instead of paying for a longer journey than you need.
              </Text>
            </View>
          </View>

          <View style={styles.featureCard}>
            <View style={[styles.iconBox, { backgroundColor: "#E5EDFA" }]}>
              <Ionicons name="wallet-outline" size={27} color="#176A9B" />
            </View>

            <View style={styles.featureText}>
              <Text style={styles.cardTitle}>Digital Wallet</Text>
              <Text style={styles.description}>
                Add money to your YATRA wallet and manage your
                travel payments.
              </Text>
            </View>
          </View>

          <View style={styles.featureCard}>
            <View style={[styles.iconBox, { backgroundColor: "#FCE8E5" }]}>
              <Ionicons name="time-outline" size={27} color="#D96A55" />
            </View>

            <View style={styles.featureText}>
              <Text style={styles.cardTitle}>Journey History</Text>
              <Text style={styles.description}>
                Check your completed trips, travel distance and
                calculated fares.
              </Text>
            </View>
          </View>

          {/* HOW IT WORKS */}
          <Text style={styles.sectionTitle}>
            How YATRA Works
          </Text>

          <View style={styles.stepsCard}>
            {[
              {
                number: "01",
                title: "Scan to Board",
                description: "Scan the QR code when entering the bus.",
                icon: "qr-code-outline" as const,
              },
              {
                number: "02",
                title: "Enjoy Your Ride",
                description: "Your journey distance is tracked.",
                icon: "bus-outline" as const,
              },
              {
                number: "03",
                title: "Scan to Exit",
                description: "Scan the QR code when leaving the bus.",
                icon: "scan-outline" as const,
              },
              {
                number: "04",
                title: "Pay Your Fare",
                description: "Your fare is calculated from your journey.",
                icon: "card-outline" as const,
              },
            ].map((step, index) => (
              <View style={styles.stepRow} key={step.number}>
                <View style={styles.stepIcon}>
                  <Ionicons
                    name={step.icon}
                    size={23}
                    color="#087789"
                  />
                </View>

                <View style={styles.stepDetails}>
                  <Text style={styles.stepTitle}>
                    {step.number}. {step.title}
                  </Text>
                  <Text style={styles.stepDescription}>
                    {step.description}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          {/* TRAVEL TIPS */}
          <Text style={styles.sectionTitle}>
            Smart Travel Tips
          </Text>

          <View style={styles.tipsCard}>
            <View style={styles.tipRow}>
              <Ionicons name="checkmark-circle" size={20} color="#087789" />
              <Text style={styles.tipText}>
                Keep your phone ready before boarding.
              </Text>
            </View>

            <View style={styles.tipRow}>
              <Ionicons name="checkmark-circle" size={20} color="#087789" />
              <Text style={styles.tipText}>
                Make sure the QR code is clearly visible before scanning.
              </Text>
            </View>

            <View style={styles.tipRow}>
              <Ionicons name="checkmark-circle" size={20} color="#087789" />
              <Text style={styles.tipText}>
                Check your wallet balance before starting a trip.
              </Text>
            </View>

            <View style={styles.tipRow}>
              <Ionicons name="checkmark-circle" size={20} color="#087789" />
              <Text style={styles.tipText}>
                Always scan again when you leave the bus.
              </Text>
            </View>
          </View>

          {/* HELP AND SUPPORT */}
          <View style={styles.supportCard}>
            <View style={styles.supportIcon}>
              <Ionicons
                name="chatbubbles-outline"
                size={30}
                color="#FFFFFF"
              />
            </View>

            <Text style={styles.supportTitle}>
              We Value Your Feedback!
            </Text>

            <Text style={styles.supportDescription}>
              Facing a problem with a bus, driver, fare, QR scanning
              or payment? Tell us about your experience.
            </Text>

            <TouchableOpacity
              style={styles.feedbackButton}
              onPress={openFeedback}
              activeOpacity={0.8}
            >
              <Ionicons
                name="create-outline"
                size={19}
                color="#102D4A"
              />
              <Text style={styles.feedbackButtonText}>
                Complaints & Feedback
              </Text>
              <Ionicons
                name="arrow-forward"
                size={18}
                color="#102D4A"
              />
            </TouchableOpacity>
          </View>

          {/* DASHBOARD BUTTON */}
          <TouchableOpacity
            style={styles.dashboardButton}
            onPress={() => router.replace("/dashboard")}
            activeOpacity={0.8}
          >
            <Ionicons name="home-outline" size={19} color="#FFFFFF" />
            <Text style={styles.dashboardButtonText}>
              Back to Dashboard
            </Text>
          </TouchableOpacity>

          <Text style={styles.footer}>
            YATRA • Ride. Scan. Pay fairly.
          </Text>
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

  scrollContent: {
    flexGrow: 1,
    paddingBottom: 25,
  },

  header: {
    backgroundColor: "#102D4A",
    paddingHorizontal: 24,
    paddingTop: 25,
    paddingBottom: 35,
  },

  logo: {
    color: "#F6A515",
    fontSize: 32,
    fontWeight: "bold",
  },

  heading: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "bold",
    marginTop: 18,
  },

  subtitle: {
    color: "#C5DDE5",
    fontSize: 13,
    marginTop: 8,
    lineHeight: 20,
  },

  content: {
    padding: 20,
  },

  introCard: {
    backgroundColor: "#087789",
    borderRadius: 16,
    padding: 20,
    marginBottom: 27,
  },

  introIcon: {
    width: 55,
    height: 55,
    borderRadius: 15,
    backgroundColor: "rgba(255,255,255,0.16)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 13,
  },

  introTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
  },

  introDescription: {
    color: "#E2F2F4",
    fontSize: 13,
    lineHeight: 21,
    marginTop: 8,
  },

  sectionTitle: {
    color: "#102D4A",
    fontSize: 19,
    fontWeight: "bold",
    marginBottom: 15,
    marginTop: 5,
  },

  featureCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 13,
    padding: 15,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5EBEF",
  },

  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 13,
  },

  featureText: {
    flex: 1,
  },

  cardTitle: {
    color: "#102D4A",
    fontSize: 15,
    fontWeight: "bold",
  },

  description: {
    color: "#62778C",
    fontSize: 12,
    marginTop: 5,
    lineHeight: 18,
  },

  stepsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 17,
    marginBottom: 25,
  },

  stepRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 19,
  },

  stepIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#E1F1F3",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },

  stepDetails: {
    flex: 1,
  },

  stepTitle: {
    color: "#102D4A",
    fontSize: 14,
    fontWeight: "bold",
  },

  stepDescription: {
    color: "#62778C",
    fontSize: 12,
    marginTop: 4,
    lineHeight: 18,
  },

  tipsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 17,
    marginBottom: 25,
  },

  tipRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 14,
    gap: 10,
  },

  tipText: {
    flex: 1,
    color: "#526779",
    fontSize: 13,
    lineHeight: 19,
  },

  supportCard: {
    backgroundColor: "#102D4A",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    marginBottom: 20,
  },

  supportIcon: {
    width: 57,
    height: 57,
    borderRadius: 16,
    backgroundColor: "#087789",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 13,
  },

  supportTitle: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "bold",
    textAlign: "center",
  },

  supportDescription: {
    color: "#C5DDE5",
    fontSize: 12,
    textAlign: "center",
    lineHeight: 20,
    marginTop: 9,
  },

  feedbackButton: {
    backgroundColor: "#F6A515",
    padding: 14,
    borderRadius: 11,
    width: "100%",
    marginTop: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
  },

  feedbackButtonText: {
    color: "#102D4A",
    fontWeight: "bold",
    fontSize: 13,
  },

  dashboardButton: {
    backgroundColor: "#087789",
    padding: 16,
    borderRadius: 11,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
  },

  dashboardButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 14,
  },

  footer: {
    textAlign: "center",
    color: "#94A3B8",
    fontSize: 11,
    marginTop: 22,
  },
});
