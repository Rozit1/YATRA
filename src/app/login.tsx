
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

export default function LoginScreen() {
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [phoneError, setPhoneError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setPhoneError("");
    setEmailError("");
    setPasswordError("");
    setLoginError("");

    const enteredPhone = phone.trim();
    const enteredEmail = email.trim().toLowerCase();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9]{10}$/;

    let valid = true;

    // At least one field is required
    if (!enteredPhone && !enteredEmail) {
      setPhoneError("Enter your phone number or email address.");
      valid = false;
    }

    // Validate phone if entered
    if (enteredPhone && !phonePattern.test(enteredPhone)) {
      setPhoneError("Enter a valid 10-digit phone number.");
      valid = false;
    }

    // Validate email if entered
    if (enteredEmail && !emailPattern.test(enteredEmail)) {
      setEmailError("Enter a valid email address.");
      valid = false;
    }

    // Password validation
    if (!password) {
      setPasswordError("Password is required.");
      valid = false;
    } else if (password.length < 8) {
      setPasswordError("Password must be at least 8 characters.");
      valid = false;
    } else if (
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password) ||
      !/[0-9]/.test(password)
    ) {
      setPasswordError(
        "Password must contain uppercase, lowercase and at least one number."
      );
      valid = false;
    }

    if (!valid) return;

    try {
      setLoading(true);

      // Get registered user information
      const savedUser = await AsyncStorage.getItem("YATRA_USER");

      const savedPassword = await AsyncStorage.getItem(
        "YATRA_DEMO_PASSWORD"
      );

      if (!savedUser || !savedPassword) {
        setLoginError(
          "No registered account found. Please create an account first."
        );
        return;
      }

      // Convert saved user data into an object
      const userData = JSON.parse(savedUser);

      const registeredPhone = userData.phone?.trim();
      const registeredEmail = userData.email?.trim().toLowerCase();

      // Check entered phone and email
      const phoneMatches =
        !enteredPhone || enteredPhone === registeredPhone;

      const emailMatches =
        !enteredEmail || enteredEmail === registeredEmail;

      if (!phoneMatches || !emailMatches) {
        setLoginError(
          "Phone number or email address does not match your registered account."
        );
        return;
      }

      // Check password
      if (password !== savedPassword) {
        setLoginError("Incorrect password.");
        return;
      }

      // Save user name
      await AsyncStorage.setItem(
        "YATRA_USER_NAME",
        userData.name || "YATRA User"
      );

      // Login successful
      router.replace("/dashboard");

    } catch (error) {
      console.log("Login error:", error);

      setLoginError(
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* HEADER */}
          <View style={styles.header}>
            <Text style={styles.logo}>यात्रा.</Text>

            <Text style={styles.tagline}>
              Ride. Scan. Pay fairly.
            </Text>

            <Text style={styles.subtitle}>
              A better way around Nepal
            </Text>
          </View>

          {/* LOGIN FORM */}
          <View style={styles.content}>
            <Text style={styles.heading}>
              Welcome back!
            </Text>

            <Text style={styles.description}>
              Log in to continue your journey.
            </Text>

            {/* PHONE NUMBER */}
            <Text style={styles.label}>
              Phone Number
            </Text>

            <TextInput
              style={[
                styles.input,
                phoneError ? styles.inputError : null,
              ]}
              placeholder="Enter your 10-digit phone number"
              placeholderTextColor="#8996A3"
              value={phone}
              onChangeText={(value) => {
                setPhone(value);
                setPhoneError("");
                setLoginError("");
              }}
              keyboardType="phone-pad"
              maxLength={10}
            />

            {phoneError ? (
              <Text style={styles.errorText}>
                {phoneError}
              </Text>
            ) : null}

            {/* OR DIVIDER */}
            <View style={styles.orContainer}>
              <View style={styles.orLine} />
              <Text style={styles.orText}>OR</Text>
              <View style={styles.orLine} />
            </View>

            {/* EMAIL ADDRESS */}
            <Text style={styles.label}>
              Email Address
            </Text>

            <TextInput
              style={[
                styles.input,
                emailError ? styles.inputError : null,
              ]}
              placeholder="Enter your email address"
              placeholderTextColor="#8996A3"
              value={email}
              onChangeText={(value) => {
                setEmail(value);
                setEmailError("");
                setLoginError("");
              }}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />

            {emailError ? (
              <Text style={styles.errorText}>
                {emailError}
              </Text>
            ) : null}

            <Text style={styles.helperText}>
              You can use either your phone number or email address.
              Both are not required.
            </Text>

            {/* PASSWORD */}
            <Text style={styles.label}>
              Password
            </Text>

            <TextInput
              style={[
                styles.input,
                passwordError ? styles.inputError : null,
              ]}
              placeholder="Enter your password"
              placeholderTextColor="#8996A3"
              value={password}
              onChangeText={(value) => {
                setPassword(value);
                setPasswordError("");
                setLoginError("");
              }}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
            />

            {passwordError ? (
              <Text style={styles.errorText}>
                {passwordError}
              </Text>
            ) : null}

            <Text style={styles.passwordHint}>
              Password must contain at least 8 characters,
              including uppercase, lowercase and a number.
            </Text>

            {/* LOGIN ERROR */}
            {loginError ? (
              <Text style={styles.errorText}>
                {loginError}
              </Text>
            ) : null}

            {/* LOGIN BUTTON */}
            <TouchableOpacity
              style={[
                styles.button,
                loading && styles.buttonDisabled,
              ]}
              onPress={handleLogin}
              activeOpacity={0.8}
              disabled={loading}
            >
              <Text style={styles.buttonText}>
                {loading ? "Logging in..." : "Log in"}
              </Text>
            </TouchableOpacity>

            {/* REGISTER LINK */}
            <View style={styles.registerRow}>
              <Text style={styles.normalText}>
                Don't have an account?{" "}
              </Text>

              <TouchableOpacity
                onPress={() => router.push("/register")}
              >
                <Text style={styles.registerText}>
                  Create account
                </Text>
              </TouchableOpacity>
            </View>

            {/* BACK TO WELCOME */}
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.replace("/")}
            >
              <Text style={styles.backText}>
                Back to Welcome Page
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// STYLES
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7F9",
  },

  scrollContent: {
    flexGrow: 1,
  },

  header: {
    backgroundColor: "#102D4A",
    padding: 28,
    paddingTop: 45,
    paddingBottom: 35,
  },

  logo: {
    color: "#F6A515",
    fontSize: 38,
    fontWeight: "bold",
  },

  tagline: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 15,
  },

  subtitle: {
    color: "#C5DDE5",
    fontSize: 14,
    marginTop: 7,
  },

  content: {
    padding: 25,
    paddingTop: 35,
    paddingBottom: 35,
  },

  heading: {
    color: "#102D4A",
    fontSize: 27,
    fontWeight: "bold",
  },

  description: {
    color: "#62778C",
    marginTop: 8,
    marginBottom: 28,
  },

  label: {
    color: "#102D4A",
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 15,
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DCE4EA",
    borderRadius: 10,
    padding: 15,
    fontSize: 15,
    color: "#102D4A",
  },

  inputError: {
    borderColor: "#DC2626",
  },

  errorText: {
    color: "#DC2626",
    fontSize: 12,
    marginTop: 8,
    lineHeight: 18,
  },

  helperText: {
    color: "#8996A3",
    fontSize: 11,
    marginTop: 9,
    lineHeight: 17,
  },

  orContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    marginBottom: 5,
  },

  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#DCE4EA",
  },

  orText: {
    color: "#8996A3",
    fontSize: 12,
    fontWeight: "600",
    marginHorizontal: 12,
  },

  passwordHint: {
    color: "#8996A3",
    fontSize: 11,
    marginTop: 8,
    lineHeight: 17,
  },

  button: {
    backgroundColor: "#F6A515",
    padding: 16,
    borderRadius: 11,
    alignItems: "center",
    marginTop: 30,
  },

  buttonDisabled: {
    opacity: 0.6,
  },

  buttonText: {
    color: "#102D4A",
    fontSize: 16,
    fontWeight: "bold",
  },

  registerRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 25,
    flexWrap: "wrap",
  },

  normalText: {
    color: "#62778C",
  },

  registerText: {
    color: "#087789",
    fontWeight: "bold",
  },

  backButton: {
    alignItems: "center",
    marginTop: 25,
  },

  backText: {
    color: "#087789",
    fontWeight: "600",
  },
});
