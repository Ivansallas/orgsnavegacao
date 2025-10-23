import React from "react";

import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { MaterialIcons } from "@expo/vector-icons";

import Produtores from "../telas/Produtores";
import Cesta from "../telas/Cesta";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#2A9F85",
        tabBarInactiveTintColor: "#A3A3A3",
        tabBarIcon: ({ color, size, focused }) => {
          const iconName = route.name === "Home" ? "home" : "star";
          return <MaterialIcons name={iconName} size={size ?? 24} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={Produtores} />
      <Tab.Screen
        name="Melhores Produtores"
        component={Produtores}
        initialParams={{ melhoresProdutores: true }}
      />
    </Tab.Navigator>
  );
}

export default function AppRotas() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Principal" component={Tabs} options={{ headerShown: false }} />
        <Stack.Screen name="Cesta" component={Cesta} options={{ headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
