
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

export default function RegisterScreen() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async () => {
    if (
      !name.trim() ||
      !phone.trim() ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      Alert.alert("Missing information", "Please fill in all fields.");
      return;
    }

    if (!/^[a-zA-Z\s]+$/.test(name.trim())) {
      Alert.alert("Invalid name", "Please enter a valid name.");
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      Alert.alert("Invalid phone number", "Please enter a 10-digit phone number.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      Alert.alert("Invalid email", "Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      Alert.alert("Weak password", "Password must have at least 8 characters.");
      return;
    }

    if (
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password) ||
      !/[0-9]/.test(password)
    ) {
      Alert.alert(
        "Weak password",
        "Use uppercase, lowercase and at least one number."
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(
        "Password mismatch",
        "Password and confirm password do not match."
      );
      return;
    }

    try {
      await AsyncStorage.setItem(
        "YATRA_USER",
        JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim().toLowerCase(),
        })
      );

      await AsyncStorage.setItem("YATRA_USER_NAME", name.trim());

      await AsyncStorage.setItem("YATRA_DEMO_PASSWORD", password);

      Alert.alert(
        "Registration successful",
        "Your details have been saved. You can now log in.",
        [
          {
            text: "OK",
            onPress: () => router.replace("/login"),
          },
        ]
      );
    } catch (error) {
      Alert.alert("Error", "Unable to save your registration details.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.logo}>यात्रा.</Text>

        <Text style={styles.heading}>Create an account</Text>

        <Text style={styles.subtitle}>
          Join YATRA and travel smarter.
        </Text>

        <Text style={styles.label}>Full name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your full name"
          placeholderTextColor="#8996A3"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
        />

        <Text style={styles.label}>Phone number</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter 10-digit phone number"
          placeholderTextColor="#8996A3"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          maxLength={10}
        />

        <Text style={styles.label}>Email address</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          placeholderTextColor="#8996A3"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Create a password"
          placeholderTextColor="#8996A3"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
        />

        <Text style={styles.hint}>
          At least 8 characters, including uppercase,
          lowercase and a number.
        </Text>

        <Text style={styles.label}>Confirm password</Text>
        <TextInput
          style={styles.input}
          placeholder="Re-enter your password"
          placeholderTextColor="#8996A3"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          autoCapitalize="none"
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleRegister}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>
            Create an account
          </Text>
        </TouchableOpacity>

        <View style={styles.loginRow}>
          <Text style={styles.normalText}>
            Already have an account?{" "}
          </Text>

          <TouchableOpacity
            onPress={() => router.replace("/login")}
          >
            <Text style={styles.link}>Log in</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.replace("/")}
        >
          <Text style={styles.backText}>
            Back to Welcome Page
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

  content: {
    padding: 24,
    paddingBottom: 40,
  },

  logo: {
    color: "#F6A515",
    fontSize: 36,
    fontWeight: "bold",
  },

  heading: {
    color: "#102D4A",
    fontSize: 27,
    fontWeight: "bold",
    marginTop: 28,
  },

  subtitle: {
    color: "#62778C",
    marginTop: 8,
    marginBottom: 20,
  },

  label: {
    color: "#102D4A",
    fontWeight: "600",
    marginTop: 16,
    marginBottom: 8,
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

  hint: {
    color: "#8996A3",
    fontSize: 11,
    marginTop: 7,
    lineHeight: 17,
  },

  button: {
    backgroundColor: "#F6A515",
    padding: 16,
    borderRadius: 11,
    alignItems: "center",
    marginTop: 28,
  },

  buttonText: {
    color: "#102D4A",
    fontWeight: "bold",
    fontSize: 16,
  },

  loginRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 25,
    flexWrap: "wrap",
  },

  normalText: {
    color: "#62778C",
  },

  link: {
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
