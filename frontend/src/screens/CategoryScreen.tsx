import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { THEME } from "../styles/theme";
import { api } from "../services/api";

export default function CategoryScreen() {
  const [categories, setCategories] = useState<any[]>([]);

  const fetchCategories = async () => {
    try {
      console.log("📥 Récupération des catégories...");
      const response = await api.get("/categories");
      console.log("✅ Catégories reçues:", response.data);
      setCategories(response.data || []);
    } catch (error) {
      console.error("❌ Erreur de récupération des catégories:", error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const getCategoryIcon = (name: string) => {
    const icons: { [key: string]: string } = {
      alimentation: "🍔",
      transport: "🚗",
      loisirs: "🎮",
      santé: "🏥",
      logement: "🏠",
      autres: "📦",
    };
    return icons[name.toLowerCase()] || "📁";
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Catégories</Text>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {categories.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="folder-outline" size={64} color={THEME.COLORS.pinkLight} />
            <Text style={styles.emptyText}>Aucune catégorie</Text>
          </View>
        ) : (
          categories.map((category) => (
            <TouchableOpacity key={category.id} style={styles.categoryCard}>
              <Text style={styles.icon}>{getCategoryIcon(category.name)}</Text>
              <View style={styles.categoryInfo}>
                <Text style={styles.categoryName}>{category.name}</Text>
                <Text style={styles.categoryCount}>
                  {category.count || 0} transaction(s)
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={24} color={THEME.COLORS.pinkMedium} />
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.COLORS.white,
    paddingTop: 20,
  },
  title: {
    fontFamily: THEME.FONT.bold,
    fontSize: 24,
    color: THEME.COLORS.pinkDark,
    textAlign: "center",
    marginBottom: 20,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  categoryCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(247, 141, 166, 0.1)",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  icon: {
    fontSize: 32,
    marginRight: 12,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: "600",
    color: THEME.COLORS.pinkDark,
    marginBottom: 4,
  },
  categoryCount: {
    fontSize: 12,
    color: "#999",
  },
  emptyState: {
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 100,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "600",
    color: THEME.COLORS.pinkDark,
    marginTop: 16,
  },
});
