import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { THEME } from "../styles/theme";

import HomeScreen from "../screens/HomeScreen";
import StatsScreen from "../screens/StatsScreen";
import ActivityScreen from "../screens/activity/ActivityScreen";
import AddTransactionScreen from "../screens/activity/AddTransactionScreen";
import CardsScreen from "../screens/CardsScreen";
import ProfileScreen from "../screens/ProfileScreen";
import BudgetScreen from "../screens/Budget/BudgetAndCategoryScreen";
import CategoryScreen from "../screens/CategoryScreen";

const Tab = createBottomTabNavigator();

export default function BottomTabNavigator() {
  return (
    <Tab.Navigator
      id="BottomTabNav"
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
      }}
    >
      <Tab.Screen
        name="Accueil"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="home-outline" label="Accueil" />
          ),
        }}
      />

      <Tab.Screen
        name="Activités"
        component={ActivityScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="list-outline" label="Activités" />
          ),
        }}
      />

      <Tab.Screen
        name="Ajouter"
        component={AddTransactionScreen}
        options={{
          tabBarIcon: () => <AddButton />,
        }}
      />

      <Tab.Screen
        name="Budgets"
        component={BudgetScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="wallet-outline" label="Budgets" />
          ),
        }}
      />

      <Tab.Screen
        name="Catégories"
        component={CategoryScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="folder-outline" label="Catégories" />
          ),
        }}
      />

      <Tab.Screen
        name="Statistiques"
        component={StatsScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="stats-chart-outline" label="Stats" />
          ),
        }}
      />

      <Tab.Screen
        name="Profil"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="person-outline" label="Profil" />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

function TabIcon({ focused, icon, label }: any) {
  return (
    <View style={{ alignItems: "center" }}>
      <Ionicons
        name={icon}
        size={24}
        color={focused ? THEME.COLORS.pinkMedium : THEME.COLORS.grayMedium}
      />
      {focused && <Text style={styles.label} numberOfLines={1}>{label}</Text>}
    </View>
  );
}

function AddButton() {
  return (
    <View style={styles.addButton}>
      <Ionicons name="add" size={30} color={THEME.COLORS.white} />
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 70,
    backgroundColor: THEME.COLORS.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  label: {
    fontSize: 10,
    color: THEME.COLORS.pinkMedium,
    marginTop: 2,
  },
  addButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: THEME.COLORS.pinkMedium,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 30,
  },
});
