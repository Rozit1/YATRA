
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleLogin = () => {
    let valid = true;

    setEmailError("");
    setPasswordError("");

    // EMAIL VALIDATION
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      setEmailError("Email is required.");
      valid = false;
    } else if (!emailPattern.test(email.trim())) {
      setEmailError("Please enter a valid email address.");
      valid = false;
    }

    // PASSWORD VALIDATION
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
        "Use uppercase, lowercase and at least one number."
      );
      valid = false;
    }

    // STOP IF VALIDATION FAILS
    if (!valid) {
      return;
    }

    // DEMO LOGIN SUCCESS
    Alert.alert("Success", "Login validation successful!", [
      {
        text: "Continue",
        onPress: () => router.replace("/dashboard"),
      },
    ]);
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
            <Text style={styles.heading}>Welcome back!</Text>

            <Text style={styles.description}>
              Log in to continue your journey.
            </Text>

            {/* EMAIL */}
            <Text style={styles.label}>Email address</Text>

            <TextInput
              style={[
                styles.input,
                emailError ? styles.inputError : null,
              ]}
              placeholder="Enter your email"
              placeholderTextColor="#8996A3"
              value={email}
              onChangeText={(value) => {
                setEmail(value);
                setEmailError("");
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

            {/* PASSWORD */}
            <Text style={styles.label}>Password</Text>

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
              }}
              secureTextEntry
              autoCapitalize="none"
            />

            {passwordError ? (
              <Text style={styles.errorText}>
                {passwordError}
              </Text>
            ) : null}

            {/* PASSWORD INFORMATION */}
            <Text style={styles.passwordHint}>
              Password must contain at least 8 characters,
              including uppercase, lowercase and a number.
            </Text>

            {/* LOGIN BUTTON */}
            <TouchableOpacity
              style={styles.button}
              onPress={handleLogin}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>Log in</Text>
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
    marginTop: 6,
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
