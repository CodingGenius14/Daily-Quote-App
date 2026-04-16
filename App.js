import React from "react";
import { Text, TouchableOpacity } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { ThemeProvider, useTheme } from "./src/utils/theme";
import HomeScreen from "./src/screens/HomeScreen";
import FavoritesScreen from "./src/screens/FavoritesScreen";
import AuthorQuotesScreen from "./src/screens/AuthorQuotesScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function FavoritesStackNavigator({ theme }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.surface,
          borderBottomWidth: 1,
          borderBottomColor: theme.colors.border,
        },
        headerTitleStyle: {
          fontSize: 18,
          fontWeight: "600",
          color: theme.colors.text,
        },
        headerTintColor: theme.colors.text,
      }}
    >
      <Stack.Screen
        name="FavoritesList"
        component={FavoritesScreen}
        options={{
          title: "Favorite Quotes",
        }}
      />
      <Stack.Screen
        name="AuthorQuotes"
        component={AuthorQuotesScreen}
        options={({ route }) => ({
          title: route.params.author,
        })}
      />
    </Stack.Navigator>
  );
}

function AppContent() {
  const { theme, isDark, toggleTheme } = useTheme();

  return (
    <>
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={theme.colors.background}
      />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ navigation }) => ({
            headerStyle: {
              backgroundColor: theme.colors.surface,
              borderBottomWidth: 1,
              borderBottomColor: theme.colors.border,
            },
            headerTitleStyle: {
              fontSize: 18,
              fontWeight: "600",
              color: theme.colors.text,
            },
            headerRight: () => (
              <TouchableOpacity
                onPress={toggleTheme}
                style={{ paddingRight: 16 }}
              >
                <Text style={{ fontSize: 20 }}>{isDark ? "☀️" : "🌙"}</Text>
              </TouchableOpacity>
            ),
            tabBarStyle: {
              backgroundColor: theme.colors.surface,
              borderTopWidth: 1,
              borderTopColor: theme.colors.border,
              paddingBottom: 8,
              paddingTop: 8,
              height: 60,
            },
            tabBarLabelStyle: {
              fontSize: 12,
              fontWeight: "500",
              marginTop: 4,
            },
            tabBarActiveTintColor: theme.colors.primary,
            tabBarInactiveTintColor: theme.colors.textSecondary,
          })}
        >
          <Tab.Screen
            name="Home"
            component={HomeScreen}
            options={{
              title: "Daily Quote",
              tabBarLabel: "Today",
              tabBarIcon: ({ color }) => (
                <Text style={{ fontSize: 24, color }}>✨</Text>
              ),
              headerShown: true,
            }}
          />
          <Tab.Screen
            name="Favorites"
            options={{
              tabBarLabel: "Favorites",
              tabBarIcon: ({ color }) => (
                <Text style={{ fontSize: 24, color }}>⭐</Text>
              ),
              headerShown: false,
            }}
          >
            {() => <FavoritesStackNavigator theme={theme} />}
          </Tab.Screen>
        </Tab.Navigator>
      </NavigationContainer>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
