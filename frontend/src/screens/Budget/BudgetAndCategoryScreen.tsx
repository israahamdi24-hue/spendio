import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { LineChart, PieChart } from "react-native-chart-kit";
import { THEME } from "../../styles/theme";
import { api } from "../../services/api";

const screenWidth = Dimensions.get("window").width;

export default function BudgetAndCategoryScreen() {
  const [activeTab, setActiveTab] = useState<"budgets" | "categories">("budgets");
  const [budgets, setBudgets] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Charger budgets & catégories
  const fetchData = async () => {
    try {
      setLoading(true);
      const [budgetsRes, categoriesRes] = await Promise.all([
        api.get("/budgets"),
        api.get("/categories"),
      ]);
      setBudgets(budgetsRes.data || []);
      setCategories(categoriesRes.data || []);
    } catch (error) {
      console.error("❌ Erreur API:", error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, [])
  );

  /** ====== 🔹 Données graphiques ====== */
  const pieData = categories.map((cat) => ({
    name: cat.name,
    amount: cat.total || 1,
    color: cat.color || `#${Math.floor(Math.random() * 16777215).toString(16)}`,
    legendFontColor: THEME.COLORS.grayDark,
    legendFontSize: 12,
  }));

  const lineData = {
    labels: budgets.map((b) => b.month || ""),
    datasets: [
      {
        data: budgets.map((b) => b.spent || 0),
        color: (opacity = 1) => `rgba(247, 140, 160, ${opacity})`,
        strokeWidth: 3,
      },
    ],
  };

  /** ====== 🔹 Rendu principal ====== */
  return (
    <View style={styles.container}>
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === "budgets" && styles.activeTab]}
          onPress={() => setActiveTab("budgets")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "budgets" && styles.activeTabText,
            ]}
          >
            Budgets
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabButton, activeTab === "categories" && styles.activeTab]}
          onPress={() => setActiveTab("categories")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "categories" && styles.activeTabText,
            ]}
          >
            Catégories
          </Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator color={THEME.COLORS.pinkMedium} size="large" style={{ marginTop: 50 }} />
      ) : (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* === 🧾 Onglet Budgets === */}
          {activeTab === "budgets" ? (
            <>
              <Text style={styles.title}>Mes Budgets</Text>

              {/* 🔹 Graphique d’évolution */}
              {budgets.length > 0 && (
                <View style={styles.chartCard}>
                  <Text style={styles.sectionTitle}>Évolution mensuelle 📈</Text>
                  <LineChart
                    data={lineData}
                    width={screenWidth - 40}
                    height={220}
                    chartConfig={{
                      backgroundGradientFrom: "#fff",
                      backgroundGradientTo: "#fff",
                      color: (opacity = 1) =>
                        `rgba(247, 140, 160, ${opacity})`,
                      labelColor: () => THEME.COLORS.grayDark,
                    }}
                    bezier
                    style={{ borderRadius: 16 }}
                  />
                </View>
              )}

              {/* 🔹 Liste des budgets */}
              {budgets.length === 0 ? (
                <View style={styles.emptyState}>
                  <Text style={styles.emptyText}>Aucun budget trouvé</Text>
                </View>
              ) : (
                budgets.map((budget) => (
                  <View key={budget.id} style={styles.budgetCard}>
                    <View>
                      <Text style={styles.budgetMonth}>{budget.month}</Text>
                      <Text style={styles.budgetAmount}>
                        {budget.spent} / {budget.limit} TND
                      </Text>
                    </View>
                    <Text
                      style={[
                        styles.budgetPercent,
                        {
                          color:
                            budget.spent > budget.limit
                              ? "#E74C3C"
                              : THEME.COLORS.pinkDark,
                        },
                      ]}
                    >
                      {Math.round((budget.spent / budget.limit) * 100)}%
                    </Text>
                  </View>
                ))
              )}
            </>
          ) : (
            /* === 🏷️ Onglet Catégories === */
            <>
              <Text style={styles.title}>Catégories</Text>

              {/* 🔹 Graphique circulaire */}
              {categories.length > 0 && (
                <View style={styles.chartCard}>
                  <Text style={styles.sectionTitle}>Répartition des dépenses 🥧</Text>
                  <PieChart
                    data={pieData}
                    width={screenWidth - 40}
                    height={200}
                    accessor={"amount"}
                    backgroundColor={"transparent"}
                    chartConfig={{
                      color: (opacity = 1) =>
                        `rgba(247, 140, 160, ${opacity})`,
                    }}
                    paddingLeft={"15"}
                    absolute
                  />
                </View>
              )}

              {/* 🔹 Liste des catégories */}
              {categories.length === 0 ? (
                <View style={styles.emptyState}>
                  <Text style={styles.emptyText}>Aucune catégorie trouvée</Text>
                </View>
              ) : (
                categories.map((category) => (
                  <TouchableOpacity
                    key={category.id}
                    style={[styles.categoryCard, { backgroundColor: category.color || "#FFF5F8" }]}
                  >
                    <Text style={styles.categoryName}>{category.name}</Text>
                    <Text style={styles.categoryCount}>
                      {category.count || 0} transaction(s)
                    </Text>
                  </TouchableOpacity>
                ))
              )}
            </>
          )}
        </ScrollView>
      )}
    </View>
  );
}

/** ====== 💅 Styles ====== */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.COLORS.white },
  tabContainer: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  tabButton: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 14,
  },
  activeTab: {
    borderBottomWidth: 3,
    borderBottomColor: THEME.COLORS.pinkDark,
  },
  tabText: {
    fontSize: 15,
    fontWeight: "500",
    color: "#999",
  },
  activeTabText: {
    color: THEME.COLORS.pinkDark,
    fontWeight: "700",
  },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 100 },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: THEME.COLORS.pinkDark,
    textAlign: "center",
    marginVertical: 20,
  },
  chartCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,
    marginBottom: 20,
    elevation: 3,
  },
  sectionTitle: {
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
    color: THEME.COLORS.grayDark,
    marginBottom: 10,
  },
  budgetCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFF5F8",
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
  },
  budgetMonth: { fontSize: 16, fontWeight: "600", color: THEME.COLORS.grayDark },
  budgetAmount: { fontSize: 14, color: "#777" },
  budgetPercent: { fontSize: 16, fontWeight: "700" },
  categoryCard: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: "600",
    color: THEME.COLORS.pinkDark,
  },
  categoryCount: { fontSize: 13, color: "#777", marginTop: 4 },
  emptyState: {
    alignItems: "center",
    marginTop: 80,
  },
  emptyText: { color: "#aaa", fontSize: 16 },
});
