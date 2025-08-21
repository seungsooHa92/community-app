import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StatusBar } from "expo-status-bar";
import { Text, View, ActivityIndicator } from "react-native";
import "./firebaseConfig";

// Context
import { AuthProvider, useAuth } from "./contexts/AuthContext";

// 화면 컴포넌트들 import
import HomeScreen from "./screens/HomeScreen";
import ProfileScreen from "./screens/ProfileScreen";
import LoginScreen from "./screens/LoginScreen";

const Tab = createBottomTabNavigator();

interface TabIconProps {
  emoji: string;
}

function TabIcon({ emoji }: TabIconProps) {
  return <Text style={{ fontSize: 20 }}>{emoji}</Text>;
}

function AuthenticatedApp() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: "#667eea",
        tabBarInactiveTintColor: "gray",
        headerStyle: {
          backgroundColor: "#667eea",
        },
        headerTintColor: "#fff",
        headerTitleStyle: {
          fontWeight: "bold",
        },
      }}
    >
      <Tab.Screen
        name="홈"
        component={HomeScreen}
        options={{
          tabBarIcon: () => <TabIcon emoji="🏠" />,
        }}
      />
      <Tab.Screen
        name="프로필"
        component={ProfileScreen}
        options={{
          tabBarIcon: () => <TabIcon emoji="👤" />,
        }}
      />
    </Tab.Navigator>
  );
}

function AppContent() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#667eea" />
        <Text style={{ marginTop: 10, color: "#666" }}>로딩 중...</Text>
      </View>
    );
  }

  return user ? <AuthenticatedApp /> : <LoginScreen />;
}

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <AppContent />
        <StatusBar style="light" />
      </NavigationContainer>
    </AuthProvider>
  );
}
