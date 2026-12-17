
import React from "react";
import { View, Text, StyleSheet } from "react-native";

type Props = {
  light?: boolean;
  showNepali?: boolean;
};

export default function YatraLogo({
  light = false,
  showNepali = true,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.iconBox}>
        <Text style={styles.bus}>🚌</Text>
      </View>

      <View>
        <Text
          style={[
            styles.english,
            { color: light ? "#FFFFFF" : "#102D4A" },
          ]}
        >
          YATRA
        </Text>

        {showNepali && (
          <Text style={styles.nepali}>यात्रा.</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },
  iconBox: {
    width: 38,
    height: 38,
    backgroundColor: "#FFFFFF",
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  bus: {
    fontSize: 23,
  },
  english: {
    fontSize: 20,
    fontWeight: "bold",
  },
  nepali: {
    fontSize: 15,
    color: "#F6A515",
    fontWeight: "bold",
  },
});
