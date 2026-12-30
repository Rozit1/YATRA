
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
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  const [identifierError, setIdentifierError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setIdentifierError("");
    setPasswordError("");
    setLoginError("");

    const enteredIdentifier = identifier.trim();
    const normalizedIdentifier = enteredIdentifier.toLowerCase();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9]{10}$/;

    let valid = true;

    // Phone number or email validation
    if (!enteredIdentifier) {
      setIdentifierError(
        "Phone number or email address is required."
      );
      valid = false;
    } else if (
      !phonePattern.test(enteredIdentifier) &&
      !emailPattern.test(enteredIdentifier)
    ) {
      setIdentifierError(
        "Enter a valid 10-digit phone number or email address."
      );
      valid = false;
    }

    // Password validation
    if (!password) {
      setPasswordError("Password is required.");
      valid = false;
    } else if (password.length < 8) {
      setPasswordError(
        "Password must be at least 8 characters."
      );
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

      // Read registered account
      const userData = JSON.parse(savedUser);

      const registeredPhone = userData.phone?.trim();
      const registeredEmail = userData.email?.trim().toLowerCase();

      // Check whether the input is a phone number or email
      const isPhone = phonePattern.test(enteredIdentifier);

      const isCorrectIdentifier = isPhone
        ? enteredIdentifier === registeredPhone
        : normalizedIdentifier === registeredEmail;

      if (!isCorrectIdentifier) {
        setLoginError(
          "Phone number or email does not match your registered account."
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

            {/* PHONE NUMBER OR EMAIL */}
            <Text style={styles.label}>
              Phone Number or Email
            </Text>

            <TextInput
              style={[
                styles.input,
                identifierError ? styles.inputError : null,
              ]}
              placeholder="Email or mobile number"
              placeholderTextColor="#8996A3"
              value={identifier}
              onChangeText={(value) => {
                setIdentifier(value);
                setIdentifierError("");
                setLoginError("");
              }}
              keyboardType="default"
              autoCapitalize="none"
              autoCorrect={false}
              maxLength={254}
            />

            {identifierError ? (
              <Text style={styles.errorText}>
                {identifierError}
              </Text>
            ) : null}

            {/* PASSWORD */}
            <Text style={styles.label}>
              Password
            </Text>

            <TextInput
              style={[
                styles.input,
                passwordError ? styles.inputError : null,
              ]}
              placeholder="Password"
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
