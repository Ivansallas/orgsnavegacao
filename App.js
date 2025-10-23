import React from "react";
import { StatusBar } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import AppRotas from "./src/Rotas/AppRotas";

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar />
      <AppRotas />
    </SafeAreaProvider>
  );
}
