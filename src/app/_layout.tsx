
import React from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />

      <Stack
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />

        <Stack.Screen name="dashboard" />
        <Stack.Screen name="scanner" />
        <Stack.Screen name="tracking" />

        <Stack.Screen name="explore" />
        <Stack.Screen name="feedback" />

        <Stack.Screen name="wallet" />
        <Stack.Screen name="history" />
        <Stack.Screen name="profile" />
      </Stack>
    </>
  );
}