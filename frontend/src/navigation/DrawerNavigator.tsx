import React, { useEffect, useState } from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { THEME } from "../styles/theme";

// Navigation principale
import TopTabNavigator from "./TopTabNavigator";

// Écrans secondaires
import ProfileScreen from "../screens/ProfileScreen";
import SettingsScreen from "../screens/SettingsScreen";
import LoginScreen from "../screens/auth/LoginScreen";

const Drawer = createDrawerNavigator();

/** ====== Custom Drawer ====== */
function CustomDrawerContent(props: any) {
  const [user, setUser] = useState<{ name?: string; email?: string }>({});

  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem("user");
        if (storedUser) setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Erreur lors du chargement de l'utilisateur :", error);
      }
    };
    loadUser();
  }, []);

  const handleLogout = async () => {
    await AsyncStorage.multiRemove(["authToken", "user"]);
    props.setIsLoggedIn(false);
    props.navigation.replace("Login");
  };

  return (
    <ScrollView style={styles.drawerContent}>
      {/* === HEADER UTILISATEUR === */}
      <View style={styles.drawerHeader}>
        <Text style={styles.avatar}>👤</Text>
        <Text style={styles.userNameText}>{user.name || "Utilisateur"}</Text>
        <Text style={styles.userEmailText}>{user.email || "email@exemple.com"}</Text>
      </View>

      <View style={styles.divider} />

      {/* === LIENS DE NAVIGATION === */}
      <View style={styles.drawerBody}>
        <TouchableOpacity
          style={styles.drawerItem}
          onPress={() => props.navigation.navigate("Profile")}
        >
          <Text style={styles.drawerItemText}>Mon Profil</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.drawerItem}
          onPress={() => props.navigation.navigate("Settings")}
        >
          <Text style={styles.drawerItemText}>Paramètres</Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity
          style={[styles.drawerItem, styles.logoutItem]}
          onPress={handleLogout}
        >
          <Text style={[styles.drawerItemText, styles.logoutText]}>
            Déconnexion
          </Text>
        </TouchableOpacity>
      </View>

      {/* === PIED DE PAGE === */}
      <View style={styles.footer}>
        <Text style={styles.signature}>Spendio © 2026</Text>
      </View>
    </ScrollView>
  );
}

/** ====== Drawer Principal ====== */
export default function DrawerNavigator({
  setIsLoggedIn,
}: {
  setIsLoggedIn: (value: boolean) => void;
}) {
  return (
    <Drawer.Navigator
      id="DrawerNav"
      drawerContent={(props) => (
        <CustomDrawerContent {...props} setIsLoggedIn={setIsLoggedIn} />
      )}
      screenOptions={{
        headerShown: false,
        drawerStyle: styles.drawer,
        drawerType: "slide",
        swipeEdgeWidth: 80,
      }}
    >
      {/* ====== PAGE PRINCIPALE ====== */}
      <Drawer.Screen
        name="Spendio"
        component={TopTabNavigator}
        options={{ drawerLabel: "Accueil" }}
      />

      {/* ====== PAGES SECONDAIRES ====== */}
      <Drawer.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ drawerLabel: "Profil" }}
      />

      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ drawerLabel: "Paramètres" }}
      />

      <Drawer.Screen
        name="Login"
        component={LoginScreen}
        options={{ drawerLabel: "Connexion" }}
      />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  drawerContent: {
    flex: 1,
    backgroundColor: THEME.COLORS.white,
  },
  drawerHeader: {
    alignItems: "center",
    paddingVertical: 40,
    backgroundColor: "#FFF5F8",
    borderBottomWidth: 1,
    borderBottomColor: "#f1d9e1",
  },
  avatar: {
    fontSize: 50,
    marginBottom: 8,
  },
  userNameText: {
    fontSize: 18,
    fontWeight: "700",
    color: THEME.COLORS.pinkDark,
  },
  userEmailText: {
    fontSize: 13,
    color: "#777",
  },
  divider: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 10,
  },
  drawerBody: {
    flex: 1,
    paddingTop: 10,
  },
  drawerItem: {
    paddingVertical: 14,
    paddingHorizontal: 25,
  },
  drawerItemText: {
    fontSize: 16,
    color: THEME.COLORS.pinkDark,
    fontWeight: "500",
  },
  logoutItem: {
    marginTop: 10,
  },
  logoutText: {
    color: "#E74C3C",
    fontWeight: "700",
  },
  drawer: {
    width: 260,
    backgroundColor: THEME.COLORS.white,
    borderTopRightRadius: 40,
    borderBottomRightRadius: 40,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: "#eee",
    padding: 15,
    alignItems: "center",
  },
  signature: {
    color: "#aaa",
    fontSize: 12,
  },
});
