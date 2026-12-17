
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

const PROFILE_KEY = "YATRA_USER_PROFILE";

type UserProfile = {
  name: string;
  phone: string;
  email: string;
};

const defaultProfile: UserProfile = {
  name: "YATRA User",
  phone: "",
  email: "user@example.com",
};

export default function ProfileScreen() {
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const savedProfile = await AsyncStorage.getItem(PROFILE_KEY);

      if (savedProfile) {
        const parsedProfile: UserProfile = JSON.parse(savedProfile);
        setProfile(parsedProfile);
        setName(parsedProfile.name);
        setPhone(parsedProfile.phone);
        setEmail(parsedProfile.email);
      } else {
        setName(defaultProfile.name);
        setPhone(defaultProfile.phone);
        setEmail(defaultProfile.email);
      }
    } catch (error) {
      console.log("Profile loading error:", error);
      Alert.alert("Error", "Could not load profile.");
    } finally {
      setLoading(false);
    }
  };

  const startEditing = () => {
    setName(profile.name);
    setPhone(profile.phone);
    setEmail(profile.email);
    setEditing(true);
  };

  const cancelEditing = () => {
    setName(profile.name);
    setPhone(profile.phone);
    setEmail(profile.email);
    setEditing(false);
  };

  const saveProfile = async () => {
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName || !cleanPhone || !cleanEmail) {
      Alert.alert("Missing Information", "Please fill in all fields.");
      return;
    }

    if (!/^[0-9]{10}$/.test(cleanPhone)) {
      Alert.alert(
        "Invalid Phone Number",
        "Please enter a valid 10-digit phone number."
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      Alert.alert("Invalid Email", "Please enter a valid email address.");
      return;
    }

    const updatedProfile: UserProfile = {
      name: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
    };

    try {
      await AsyncStorage.setItem(
        PROFILE_KEY,
        JSON.stringify(updatedProfile)
      );

      setProfile(updatedProfile);
      setEditing(false);

      Alert.alert("Success", "Your profile has been updated.");
    } catch (error) {
      console.log("Profile saving error:", error);
      Alert.alert("Error", "Could not save your profile.");
    }
  };

  const handleLogout = () => {
    Alert.alert(
      "Log Out",
      "Are you sure you want to log out?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Log Out",
          style: "destructive",
          onPress: () => router.replace("/login"),
        },
      ]
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#087789" />
        <Text style={styles.loadingText}>Loading profile...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.logo}>यात्रा.</Text>
          <Text style={styles.heading}>My Profile</Text>
        </View>

        <View style={styles.content}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {profile.name.charAt(0).toUpperCase()}
            </Text>
          </View>

          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.email}>{profile.email}</Text>

          <View style={styles.infoCard}>
            {editing ? (
              <>
                <Text style={styles.label}>Full name</Text>
                <TextInput
                  style={styles.input}
                  value={name}
                  onChangeText={setName}
                  placeholder="Enter your full name"
                  placeholderTextColor="#94A3B8"
                />

                <View style={styles.divider} />

                <Text style={styles.label}>Phone number</Text>
                <TextInput
                  style={styles.input}
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="Enter your phone number"
                  placeholderTextColor="#94A3B8"
                  keyboardType="phone-pad"
                  maxLength={10}
                />

                <View style={styles.divider} />

                <Text style={styles.label}>Email address</Text>
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Enter your email"
                  placeholderTextColor="#94A3B8"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </>
            ) : (
              <>
                <Text style={styles.label}>Full name</Text>
                <Text style={styles.value}>{profile.name}</Text>

                <View style={styles.divider} />

                <Text style={styles.label}>Phone number</Text>
                <Text style={styles.value}>
                  {profile.phone || "Not added yet"}
                </Text>

                <View style={styles.divider} />

                <Text style={styles.label}>Email address</Text>
                <Text style={styles.value}>{profile.email}</Text>
              </>
            )}
          </View>

          {editing ? (
            <>
              <TouchableOpacity
                style={styles.editButton}
                onPress={saveProfile}
              >
                <Text style={styles.editText}>Save Changes</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.cancelButton}
                onPress={cancelEditing}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
            </>
          ) : (
            <TouchableOpacity
              style={styles.editButton}
              onPress={startEditing}
            >
              <Text style={styles.editText}>Edit Profile</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={styles.logoutButton}
            onPress={handleLogout}
          >
            <Text style={styles.logoutText}>Log out</Text>
          </TouchableOpacity>

          <Text style={styles.footer}>YATRA • Ride. Scan. Pay fairly.</Text>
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
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F4F7F9",
  },
  loadingText: {
    marginTop: 12,
    color: "#102D4A",
  },
  header: {
    backgroundColor: "#102D4A",
    padding: 22,
  },
  logo: {
    color: "#F6A515",
    fontSize: 28,
    fontWeight: "bold",
  },
  heading: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "bold",
    marginTop: 12,
  },
  content: {
    padding: 22,
    alignItems: "center",
  },
  avatar: {
    width: 85,
    height: 85,
    backgroundColor: "#087789",
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 35,
    fontWeight: "bold",
  },
  name: {
    color: "#102D4A",
    fontSize: 21,
    fontWeight: "bold",
    marginTop: 15,
  },
  email: {
    color: "#62778C",
    marginTop: 5,
  },
  infoCard: {
    backgroundColor: "#FFFFFF",
    width: "100%",
    borderRadius: 14,
    padding: 18,
    marginTop: 28,
  },
  label: {
    color: "#62778C",
    fontSize: 12,
  },
  value: {
    color: "#102D4A",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 6,
  },
  input: {
    color: "#102D4A",
    fontSize: 14,
    backgroundColor: "#F4F7F9",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 11,
    marginTop: 8,
    borderWidth: 1,
    borderColor: "#D9E2E8",
  },
  divider: {
    height: 1,
    backgroundColor: "#E5EAF0",
    marginVertical: 15,
  },
  editButton: {
    backgroundColor: "#087789",
    width: "100%",
    padding: 15,
    borderRadius: 11,
    alignItems: "center",
    marginTop: 22,
  },
  editText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  cancelButton: {
    width: "100%",
    padding: 15,
    borderRadius: 11,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#087789",
    marginTop: 12,
  },
  cancelText: {
    color: "#087789",
    fontWeight: "bold",
  },
  logoutButton: {
    width: "100%",
    padding: 15,
    borderRadius: 11,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#D65A5A",
    marginTop: 12,
  },
  logoutText: {
    color: "#D65A5A",
    fontWeight: "bold",
  },
  footer: {
    color: "#94A3B8",
    fontSize: 12,
    marginTop: 25,
    marginBottom: 15,
  },
});
