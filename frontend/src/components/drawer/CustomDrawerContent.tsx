import React from "react";
import { DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { THEME } from "../../styles/theme";

export default function CustomDrawerContent(props: any) {
  const handleLogout = async () => {
    await AsyncStorage.removeItem("authToken");
    props.navigation.replace("Login");
  };

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Image
          source={{ uri: "https://i.pravatar.cc/100?img=5" }}
          style={styles.avatar}
        />
        <Text style={styles.name}>Israa Hamdi</Text>
        <Text style={styles.email}>israa@spendio.tn</Text>
      </View>

      <View style={styles.menu}>
        <DrawerItemList {...props} />
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>Se déconnecter</Text>
        </TouchableOpacity>
        <Text style={styles.signature}>Spendio © 2026</Text>
      </View>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    alignItems: "center",
    paddingVertical: 40,
    backgroundColor: "#FFF5F8",
    borderBottomWidth: 1,
    borderBottomColor: "#f1d9e1",
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: THEME.COLORS.pinkMedium,
    marginBottom: 10,
  },
  name: { fontSize: 18, fontWeight: "700", color: THEME.COLORS.pinkDark },
  email: { fontSize: 13, color: "#888" },
  menu: { flex: 1, paddingHorizontal: 15, paddingVertical: 20 },
  footer: {
    borderTopWidth: 1,
    borderTopColor: "#eee",
    padding: 20,
  },
  logoutBtn: {
    backgroundColor: THEME.COLORS.pinkMedium,
    paddingVertical: 12,
    borderRadius: 10,
  },
  logoutText: { color: "#fff", textAlign: "center", fontWeight: "700" },
  signature: {
    textAlign: "center",
    fontSize: 12,
    color: "#aaa",
    marginTop: 10,
  },
});
