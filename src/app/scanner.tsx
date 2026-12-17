
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import {
  CameraView,
  useCameraPermissions,
} from "expo-camera";
import { router } from "expo-router";

export default function ScannerScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  const handleBarcodeScanned = ({ data }: { data: string }) => {
    if (scanned) return;

    setScanned(true);

    Alert.alert(
      "QR Code Scanned Successfully!",
      `Scanned data: ${data}`,
      [
        {
          text: "Scan Again",
          onPress: () => setScanned(false),
        },
        {
          text: "Dashboard",
          onPress: () => router.replace("/dashboard"),
        },
      ]
    );
  };

  if (!permission) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.heading}>
          Checking camera permission...
        </Text>
      </SafeAreaView>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.heading}>
          Camera Permission Required
        </Text>

        <Text style={styles.subtitle}>
          YATRA needs camera access to scan bus QR codes.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={requestPermission}
        >
          <Text style={styles.buttonText}>
            Allow Camera
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.cancelText}>
            Go Back
          </Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.logo}>यात्रा.</Text>

      <Text style={styles.heading}>
        YATRA QR Scanner
      </Text>

      <Text style={styles.subtitle}>
        Point your camera at the bus QR code.
      </Text>

      <View style={styles.cameraContainer}>
        <CameraView
          style={styles.camera}
          facing="back"
          barcodeScannerSettings={{
            barcodeTypes: ["qr"],
          }}
          onBarcodeScanned={
            scanned ? undefined : handleBarcodeScanned
          }
        />
      </View>

      <Text style={styles.instruction}>
        Place the QR code inside the camera view.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => setScanned(false)}
      >
        <Text style={styles.buttonText}>
          Scan Again
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.cancelText}>
          Back to Dashboard
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7F9",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  logo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#087789",
    marginBottom: 10,
  },

  heading: {
    color: "#102D4A",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },

  subtitle: {
    color: "#62778C",
    textAlign: "center",
    marginBottom: 25,
  },

  cameraContainer: {
    width: "100%",
    height: 350,
    overflow: "hidden",
    borderRadius: 16,
    borderWidth: 3,
    borderColor: "#087789",
  },

  camera: {
    flex: 1,
  },

  instruction: {
    color: "#62778C",
    marginTop: 20,
    textAlign: "center",
  },

  button: {
    backgroundColor: "#F6A515",
    padding: 15,
    borderRadius: 10,
    marginTop: 25,
    width: "100%",
    alignItems: "center",
  },

  buttonText: {
    color: "#102D4A",
    fontWeight: "bold",
    fontSize: 16,
  },

  cancelText: {
    color: "#087789",
    fontWeight: "bold",
    marginTop: 20,
  },
});
