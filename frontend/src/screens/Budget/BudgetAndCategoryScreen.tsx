// screens/BudgetCategoryScreen.tsx
import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { LineChart, PieChart } from "react-native-chart-kit";
import { THEME } from "../../styles/theme";
import { useBudgetCategory } from "../../hooks/useBudgetCategory";
import { CategoryCard } from "../../components/Budgets/CategoryCard";

const screenWidth = Dimensions.get("window").width;

export default function BudgetCategoryScreen() {
  const { budgets, categories, loading, fetchAll, addCategory } = useBudgetCategory();
  const [activeTab, setActiveTab] = useState<"overview" | "categories">("overview");

  // modal state
  const [modalVisible, setModalVisible] = useState(false);
  const [catName, setCatName] = useState("");
  const [catColor, setCatColor] = useState("#F9C0D3");
  const [catBudget, setCatBudget] = useState<string>("");

  useFocusEffect(() => {
    fetchAll();
  });

  // pie data from categories (use spent totals)
  const pieData = categories.map((c: any) => ({
    name: c.name,
    amount: c.total || 0,
    color: c.color || `#${Math.floor(Math.random()*16777215).toString(16)}`,
    legendFontColor: THEME.COLORS.grayDark,
    legendFontSize: 12,
  }));

  // line for budgets
  const lineData = {
    labels: budgets.map((b: any) => b.month),
    datasets: [{ data: budgets.map((b: any) => b.spent || 0), strokeWidth: 2 }],
  };

  const handleAddCategory = async () => {
    if (!catName.trim()) return;
    await addCategory({ name: catName.trim(), color: catColor, budget: catBudget ? Number(catBudget) : undefined });
    setCatName("");
    setCatColor("#F9C0D3");
    setCatBudget("");
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      {/* Tabs */}
      <View style={styles.tabRow}>
        <TouchableOpacity style={[styles.tabBtn, activeTab === "overview" && styles.tabActive]} onPress={() => setActiveTab("overview")}>
          <Text style={[styles.tabText, activeTab === "overview" && styles.tabTextActive]}>Vue</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tabBtn, activeTab === "categories" && styles.tabActive]} onPress={() => setActiveTab("categories")}>
          <Text style={[styles.tabText, activeTab === "categories" && styles.tabTextActive]}>Catégories</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator color={THEME.COLORS.pinkMedium} style={{ marginTop: 40 }} />
      ) : (
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          {/* OVERVIEW */}
          {activeTab === "overview" ? (
            <>
              <Text style={styles.headerTitle}>Budget Management</Text>

              {/* Doughnut / Pie */}
              <View style={styles.chartCard}>
                <Text style={styles.sectionTitle}>Répartition par catégorie</Text>
                {pieData.length > 0 ? (
                  <PieChart
                    data={pieData}
                    width={screenWidth - 40}
                    height={200}
                    chartConfig={{ color: () => THEME.COLORS.pinkDark }}
                    accessor="amount"
                    backgroundColor="transparent"
                    paddingLeft="15"
                    absolute
                  />
                ) : (
                  <Text style={styles.emptyText}>Aucune dépense enregistrée</Text>
                )}
              </View>

              {/* budgets line */}
              <View style={styles.chartCard}>
                <Text style={styles.sectionTitle}>Évolution mensuelle</Text>
                {budgets.length > 0 ? (
                  <LineChart
                    data={lineData}
                    width={screenWidth - 40}
                    height={200}
                    chartConfig={{
                      backgroundGradientFrom: "#fff",
                      backgroundGradientTo: "#fff",
                      color: (opacity = 1) => `rgba(247,140,160,${opacity})`,
                      labelColor: () => THEME.COLORS.grayDark,
                    }}
                    bezier
                    style={{ borderRadius: 12 }}
                  />
                ) : (
                  <Text style={styles.emptyText}>Pas encore de budgets</Text>
                )}
              </View>

              {/* Categories preview cards (2-column style) */}
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>Categories</Text>
                  <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.addBtn}><Text style={styles.addBtnText}>Add</Text></TouchableOpacity>
                </View>

                <View style={styles.grid}>
                  {categories.map((c: any) => (
                    <View key={c.id} style={{ width: "48%" }}>
                      <CategoryCard name={c.name} color={c.color} spent={c.total || 0} limit={c.budget || 0} count={c.count || 0} />
                    </View>
                  ))}
                </View>
              </View>
            </>
          ) : (
            /* CATEGORIES tab */
            <>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Catégories</Text>
                <TouchableOpacity style={styles.addBtn} onPress={() => setModalVisible(true)}><Text style={styles.addBtnText}>Ajouter catégorie</Text></TouchableOpacity>
              </View>

              {categories.length === 0 ? (
                <Text style={styles.emptyText}>Aucune catégorie</Text>
              ) : (
                categories.map((c: any) => <CategoryCard key={c.id} name={c.name} color={c.color} spent={c.total || 0} limit={c.budget || 0} count={c.count || 0} />)
              )}
            </>
          )}
        </ScrollView>
      )}

      {/* Modal add category */}
      <Modal visible={modalVisible} transparent animationType="slide" onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Ajouter une catégorie</Text>

            <TextInput placeholder="Nom" value={catName} onChangeText={setCatName} style={styles.input} />
            <TextInput placeholder="Couleur hex (ex: #F9C0D3)" value={catColor} onChangeText={setCatColor} style={styles.input} />
            <TextInput placeholder="Budget pour cette catégorie (optionnel)" value={catBudget} onChangeText={setCatBudget} keyboardType="numeric" style={styles.input} />

            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
              <TouchableOpacity style={styles.modalBtn} onPress={() => setModalVisible(false)}><Text>Annuler</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.modalBtn, { backgroundColor: THEME.COLORS.pinkMedium }]} onPress={handleAddCategory}><Text style={{ color: "#fff" }}>Enregistrer</Text></TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF9FB" },
  tabRow: { flexDirection: "row", paddingTop: 10, backgroundColor: "#fff" },
  tabBtn: { flex: 1, paddingVertical: 12, alignItems: "center" },
  tabActive: { borderBottomWidth: 3, borderBottomColor: THEME.COLORS.pinkDark },
  tabText: { color: "#999", fontWeight: "600" },
  tabTextActive: { color: THEME.COLORS.pinkDark, fontWeight: "700" },

  scroll: { padding: 16, paddingBottom: 100 },
  headerTitle: { fontSize: 22, fontWeight: "800", color: THEME.COLORS.pinkDark, marginBottom: 12, textAlign: "center" },

  chartCard: { backgroundColor: "#fff", borderRadius: 14, padding: 12, marginBottom: 12, elevation: 2 },
  sectionTitle: { textAlign: "center", fontWeight: "700", color: THEME.COLORS.grayDark, marginBottom: 8 },

  section: { marginTop: 10 },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  addBtn: { backgroundColor: THEME.COLORS.pinkDark, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10 },
  addBtnText: { color: "#fff", fontWeight: "700" },

  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },

  emptyText: { textAlign: "center", color: "#999", marginVertical: 30 },

  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.35)", justifyContent: "center", padding: 20 },
  modalBox: { backgroundColor: "#fff", borderRadius: 12, padding: 16 },
  modalTitle: { fontSize: 16, fontWeight: "700", marginBottom: 12, color: THEME.COLORS.pinkDark },
  input: { borderWidth: 1, borderColor: "#f0e7ea", borderRadius: 10, padding: 10, marginBottom: 10 },

  modalBtn: { padding: 12, borderRadius: 8, alignItems: "center", minWidth: 120, backgroundColor: "#fff", borderWidth: 1, borderColor: "#eee" },
});
