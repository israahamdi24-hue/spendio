import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { THEME } from "../styles/theme";

import HomeScreen from "../screens/HomeScreen";
import StatsScreen from "../screens/StatsScreen";
import ActivityScreen from "../screens/activity/ActivityScreen";
import AddTransactionScreen from "../screens/activity/AddTransactionScreen";
import BudgetScreen from "../screens/Budget/BudgetAndCategoryScreen";

const Tab = createMaterialTopTabNavigator();

export default function TopTabNavigator() {
  return (
    <Tab.Navigator
      id="TopTabNav"
      screenOptions={{
        tabBarScrollEnabled: true,
        tabBarStyle: styles.tabBar,
        tabBarIndicatorStyle: styles.indicator,
        tabBarLabelStyle: styles.label,
        tabBarActiveTintColor: THEME.COLORS.pinkDark,
        tabBarInactiveTintColor: "#999",
      }}
    >
      <Tab.Screen
        name="Accueil"
        component={HomeScreen}
        options={{
          tabBarLabel: "Accueil",
          tabBarIcon: ({ color }) => (
            <Ionicons name="home-outline" size={20} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Activités"
        component={ActivityScreen}
        options={{
          tabBarLabel: "Activités",
          tabBarIcon: ({ color }) => (
            <Ionicons name="list-outline" size={20} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Ajouter"
        component={AddTransactionScreen}
        options={{
          tabBarLabel: "Ajouter",
          tabBarIcon: ({ color }) => (
            <View style={[styles.addButton, { borderColor: color }]}>
              <Ionicons name="add" size={24} color={color} />
            </View>
          ),
        }}
      />

      <Tab.Screen
        name="Budgets"
        component={BudgetScreen}
        options={{
          tabBarLabel: "Budgets",
          tabBarIcon: ({ color }) => (
            <Ionicons name="wallet-outline" size={20} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Statistiques"
        component={StatsScreen}
        options={{
          tabBarLabel: "Stats",
          tabBarIcon: ({ color }) => (
            <Ionicons name="stats-chart-outline" size={20} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: THEME.COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  indicator: {
    backgroundColor: THEME.COLORS.pinkDark,
    height: 3,
  },
  label: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "none",
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
  },
});
