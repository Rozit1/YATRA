
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

type FeedbackType = "Complaint" | "Review";

type FeedbackItem = {
  id: string;
  type: FeedbackType;
  category: string;
  busNumber: string;
  rating: number;
  message: string;
  date: string;
};

const FEEDBACK_KEY = "YATRA_FEEDBACK";

const categories = [
  "Bus Delay",
  "Driver Behaviour",
  "Conductor Behaviour",
  "Incorrect Fare",
  "QR Scanning",
  "Payment Problem",
  "Other",
];

export default function FeedbackScreen() {
  const [type, setType] = useState<FeedbackType>("Complaint");
  const [category, setCategory] = useState("Bus Delay");
  const [busNumber, setBusNumber] = useState("");
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");

  const [feedbackList, setFeedbackList] = useState<FeedbackItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadFeedback();
  }, []);

  // LOAD PREVIOUS FEEDBACK
  const loadFeedback = async () => {
    try {
      const savedFeedback = await AsyncStorage.getItem(FEEDBACK_KEY);

      if (savedFeedback) {
        const parsed: FeedbackItem[] = JSON.parse(savedFeedback);

        if (Array.isArray(parsed)) {
          setFeedbackList(parsed);
        }
      }
    } catch (err) {
      console.log("Feedback loading error:", err);
      setError("Could not load your previous feedback.");
    } finally {
      setLoading(false);
    }
  };

  // SUBMIT COMPLAINT OR REVIEW
  const submitFeedback = async () => {
    setError("");
    setSuccess("");

    if (!message.trim()) {
      setError("Please describe your complaint or review.");
      return;
    }

    if (message.trim().length < 5) {
      setError("Please write at least 5 characters.");
      return;
    }

    if (type === "Complaint" && !category) {
      setError("Please select a complaint category.");
      return;
    }

    const newFeedback: FeedbackItem = {
      id: Date.now().toString(),
      type,
      category: type === "Complaint" ? category : "General Review",
      busNumber: busNumber.trim(),
      rating: type === "Review" ? rating : 0,
      message: message.trim(),
      date: new Date().toLocaleString(),
    };

    try {
      setSubmitting(true);

      const updatedFeedback = [newFeedback, ...feedbackList];

      await AsyncStorage.setItem(
        FEEDBACK_KEY,
        JSON.stringify(updatedFeedback)
      );

      setFeedbackList(updatedFeedback);

      setMessage("");
      setBusNumber("");
      setRating(5);
      setCategory("Bus Delay");

      setSuccess(
        `Your ${type.toLowerCase()} has been saved successfully.`
      );
    } catch (err) {
      console.log("Feedback submission error:", err);
      setError("Unable to save your feedback. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>

          <Text style={styles.logo}>यात्रा.</Text>

          <Text style={styles.heading}>
            Complaints & Feedback
          </Text>

          <Text style={styles.subtitle}>
            Your voice matters. Help us make every journey better.
          </Text>
        </View>

        <View style={styles.content}>
          {/* INTRO CARD */}
          <View style={styles.introCard}>
            <Ionicons
              name="chatbubbles-outline"
              size={30}
              color="#087789"
            />

            <View style={styles.introText}>
              <Text style={styles.introTitle}>
                We are listening!
              </Text>

              <Text style={styles.introDescription}>
                Tell us about any problem you faced or share
                your experience with YATRA.
              </Text>
            </View>
          </View>

          {/* SELECT TYPE */}
          <Text style={styles.sectionTitle}>
            What would you like to submit?
          </Text>

          <View style={styles.typeContainer}>
            <TouchableOpacity
              style={[
                styles.typeButton,
                type === "Complaint" && styles.activeType,
              ]}
              onPress={() => {
                setType("Complaint");
                setError("");
                setSuccess("");
              }}
              activeOpacity={0.8}
            >
              <Ionicons
                name="alert-circle-outline"
                size={20}
                color={type === "Complaint" ? "#FFFFFF" : "#526779"}
              />

              <Text
                style={[
                  styles.typeText,
                  type === "Complaint" && styles.activeTypeText,
                ]}
              >
                Complaint
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.typeButton,
                type === "Review" && styles.activeType,
              ]}
              onPress={() => {
                setType("Review");
                setError("");
                setSuccess("");
              }}
              activeOpacity={0.8}
            >
              <Ionicons
                name="star-outline"
                size={20}
                color={type === "Review" ? "#FFFFFF" : "#526779"}
              />

              <Text
                style={[
                  styles.typeText,
                  type === "Review" && styles.activeTypeText,
                ]}
              >
                Review
              </Text>
            </TouchableOpacity>
          </View>

          {/* COMPLAINT CATEGORY */}
          {type === "Complaint" ? (
            <>
              <Text style={styles.label}>
                Select Complaint Category
              </Text>

              <View style={styles.categoryContainer}>
                {categories.map((item) => (
                  <TouchableOpacity
                    key={item}
                    style={[
                      styles.categoryButton,
                      category === item && styles.selectedCategory,
                    ]}
                    onPress={() => setCategory(item)}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.categoryText,
                        category === item && styles.selectedCategoryText,
                      ]}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </>
          ) : (
            <>
              {/* STAR RATING */}
              <Text style={styles.label}>
                Rate Your Experience
              </Text>

              <View style={styles.ratingContainer}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <TouchableOpacity
                    key={star}
                    onPress={() => setRating(star)}
                    activeOpacity={0.7}
                  >
                    <Ionicons
                      name={star <= rating ? "star" : "star-outline"}
                      size={37}
                      color={star <= rating ? "#F6A515" : "#C9D2DA"}
                    />
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.ratingText}>
                {rating} out of 5 stars
              </Text>
            </>
          )}

          {/* BUS NUMBER */}
          <Text style={styles.label}>
            Bus Number (Optional)
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter bus number if available"
            placeholderTextColor="#8A9AAA"
            value={busNumber}
            onChangeText={setBusNumber}
            maxLength={30}
          />

          {/* MESSAGE */}
          <Text style={styles.label}>
            {type === "Complaint"
              ? "Describe Your Complaint"
              : "Write Your Review"}
          </Text>

          <TextInput
            style={[styles.input, styles.messageInput]}
            placeholder={
              type === "Complaint"
                ? "Explain the problem you faced..."
                : "Share your experience with YATRA..."
            }
            placeholderTextColor="#8A9AAA"
            value={message}
            onChangeText={setMessage}
            multiline
            textAlignVertical="top"
            maxLength={1000}
          />

          <Text style={styles.characterCount}>
            {message.length}/1000 characters
          </Text>

          {/* ERROR AND SUCCESS */}
          {error ? (
            <View style={styles.errorBox}>
              <Ionicons
                name="alert-circle-outline"
                size={19}
                color="#C62828"
              />
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          {success ? (
            <View style={styles.successBox}>
              <Ionicons
                name="checkmark-circle-outline"
                size={20}
                color="#16834A"
              />
              <Text style={styles.successText}>{success}</Text>
            </View>
          ) : null}

          {/* SUBMIT BUTTON */}
          <TouchableOpacity
            style={[
              styles.submitButton,
              submitting && styles.disabledButton,
            ]}
            onPress={submitFeedback}
            disabled={submitting}
            activeOpacity={0.8}
          >
            {submitting ? (
              <ActivityIndicator color="#102D4A" />
            ) : (
              <>
                <Ionicons
                  name="send-outline"
                  size={19}
                  color="#102D4A"
                />

                <Text style={styles.submitButtonText}>
                  Submit {type}
                </Text>
              </>
            )}
          </TouchableOpacity>

          <Text style={styles.notice}>
            Your submission is saved on this device in the current
            demo version of YATRA.
          </Text>

          {/* PREVIOUS FEEDBACK */}
          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>
            My Previous Submissions
          </Text>

          {loading ? (
            <View style={styles.loadingBox}>
              <ActivityIndicator size="small" color="#087789" />
              <Text style={styles.emptyText}>
                Loading your submissions...
              </Text>
            </View>
          ) : feedbackList.length === 0 ? (
            <View style={styles.emptyCard}>
              <Ionicons
                name="document-text-outline"
                size={35}
                color="#8A9AAA"
              />

              <Text style={styles.emptyTitle}>
                No submissions yet
              </Text>

              <Text style={styles.emptyText}>
                Your complaints and reviews will appear here
                after you submit them.
              </Text>
            </View>
          ) : (
            feedbackList.map((item) => (
              <View key={item.id} style={styles.feedbackCard}>
                <View style={styles.feedbackTop}>
                  <View
                    style={[
                      styles.typeBadge,
                      item.type === "Complaint"
                        ? styles.complaintBadge
                        : styles.reviewBadge,
                    ]}
                  >
                    <Text style={styles.typeBadgeText}>
                      {item.type}
                    </Text>
                  </View>

                  <Text style={styles.feedbackDate}>
                    {item.date}
                  </Text>
                </View>

                <Text style={styles.feedbackCategory}>
                  {item.category}
                </Text>

                {item.busNumber ? (
                  <Text style={styles.feedbackDetail}>
                    Bus Number: {item.busNumber}
                  </Text>
                ) : null}

                {item.type === "Review" ? (
                  <Text style={styles.feedbackRating}>
                    {"★".repeat(item.rating)}
                    {"☆".repeat(5 - item.rating)}
                  </Text>
                ) : null}

                <Text style={styles.feedbackMessage}>
                  {item.message}
                </Text>

                <View style={styles.savedRow}>
                  <Ionicons
                    name="checkmark-circle-outline"
                    size={14}
                    color="#087789"
                  />
                  <Text style={styles.savedNote}>
                    Saved on this device
                  </Text>
                </View>
              </View>
            ))
          )}

          {/* BACK TO DASHBOARD */}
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
    paddingHorizontal: 23,
    paddingTop: 18,
    paddingBottom: 28,
  },

  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    gap: 7,
  },

  backText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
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
    marginTop: 14,
  },

  subtitle: {
    color: "#C5DDE5",
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },

  content: {
    padding: 20,
  },

  introCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 13,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
    borderWidth: 1,
    borderColor: "#E3EAF0",
  },

  introText: {
    flex: 1,
    marginLeft: 13,
  },

  introTitle: {
    color: "#102D4A",
    fontSize: 15,
    fontWeight: "bold",
  },

  introDescription: {
    color: "#62778C",
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },

  sectionTitle: {
    color: "#102D4A",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },

  typeContainer: {
    flexDirection: "row",
    backgroundColor: "#E4EBEF",
    padding: 5,
    borderRadius: 12,
    marginBottom: 20,
  },

  typeButton: {
    flex: 1,
    padding: 13,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 7,
  },

  activeType: {
    backgroundColor: "#087789",
  },

  typeText: {
    color: "#526779",
    fontWeight: "600",
    fontSize: 13,
  },

  activeTypeText: {
    color: "#FFFFFF",
  },

  label: {
    color: "#102D4A",
    fontWeight: "bold",
    fontSize: 14,
    marginBottom: 10,
    marginTop: 15,
  },

  categoryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 10,
  },

  categoryButton: {
    borderWidth: 1,
    borderColor: "#D5DEE5",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 13,
  },

  selectedCategory: {
    backgroundColor: "#087789",
    borderColor: "#087789",
  },

  categoryText: {
    color: "#526779",
    fontSize: 12,
  },

  selectedCategoryText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  ratingContainer: {
    flexDirection: "row",
    gap: 12,
    marginTop: 5,
  },

  ratingText: {
    color: "#62778C",
    fontSize: 13,
    marginTop: 8,
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D5DEE5",
    borderRadius: 10,
    padding: 14,
    fontSize: 14,
    color: "#102D4A",
  },

  messageInput: {
    height: 125,
    paddingTop: 14,
  },

  characterCount: {
    color: "#8A9AAA",
    fontSize: 11,
    textAlign: "right",
    marginTop: 6,
  },

  errorBox: {
    backgroundColor: "#FDECEC",
    borderRadius: 9,
    padding: 12,
    marginTop: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  errorText: {
    color: "#C62828",
    fontSize: 12,
    flex: 1,
    lineHeight: 18,
  },

  successBox: {
    backgroundColor: "#E8F6ED",
    borderRadius: 9,
    padding: 12,
    marginTop: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  successText: {
    color: "#16834A",
    fontSize: 12,
    flex: 1,
    fontWeight: "600",
  },

  submitButton: {
    backgroundColor: "#F6A515",
    padding: 16,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 9,
    marginTop: 20,
  },

  disabledButton: {
    opacity: 0.6,
  },

  submitButtonText: {
    color: "#102D4A",
    fontWeight: "bold",
    fontSize: 15,
  },

  notice: {
    color: "#8A9AAA",
    fontSize: 11,
    textAlign: "center",
    lineHeight: 17,
    marginTop: 12,
  },

  divider: {
    height: 1,
    backgroundColor: "#DCE4E9",
    marginVertical: 28,
  },

  loadingBox: {
    alignItems: "center",
    padding: 20,
    gap: 10,
  },

  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 23,
    alignItems: "center",
  },

  emptyTitle: {
    color: "#102D4A",
    fontSize: 15,
    fontWeight: "bold",
    marginTop: 10,
  },

  emptyText: {
    color: "#62778C",
    textAlign: "center",
    fontSize: 12,
    lineHeight: 19,
    marginTop: 8,
  },

  feedbackCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: "#E3EAF0",
  },

  feedbackTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
  },

  typeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },

  complaintBadge: {
    backgroundColor: "#FCE8E5",
  },

  reviewBadge: {
    backgroundColor: "#FFF1D9",
  },

  typeBadgeText: {
    color: "#102D4A",
    fontSize: 11,
    fontWeight: "bold",
  },

  feedbackDate: {
    color: "#8A9AAA",
    fontSize: 10,
  },

  feedbackCategory: {
    color: "#102D4A",
    fontWeight: "600",
    marginTop: 12,
    fontSize: 14,
  },

  feedbackDetail: {
    color: "#62778C",
    fontSize: 12,
    marginTop: 6,
  },

  feedbackRating: {
    color: "#F6A515",
    fontSize: 21,
    marginTop: 7,
  },

  feedbackMessage: {
    color: "#526779",
    lineHeight: 21,
    marginTop: 10,
    fontSize: 13,
  },

  savedRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 12,
  },

  savedNote: {
    color: "#087789",
    fontSize: 11,
  },

  dashboardButton: {
    backgroundColor: "#087789",
    padding: 16,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 9,
    marginTop: 22,
  },

  dashboardButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 14,
  },

  footer: {
    color: "#94A3B8",
    fontSize: 11,
    textAlign: "center",
    marginTop: 22,
  },
});
