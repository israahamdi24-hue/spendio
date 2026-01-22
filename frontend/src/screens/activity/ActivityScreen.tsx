import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { THEME } from "../../styles/theme";
import TypeSwitch from "../../components/activity/TypeSwitch";
import TransactionItem from "../../components/activity/TransactionItem";
import { api } from "../../services/api";
import { SwipeListView } from "react-native-swipe-list-view";
import { Ionicons } from "@expo/vector-icons";

export default function ActivityScreen() {
  const [type, setType] = useState<"expense" | "income">("expense");
  const [transactions, setTransactions] = useState<any[]>([]);

  const fetchTransactions = async () => {
    try {
      console.log('📥 Récupération des transactions...');
      const response = await api.get("/transactions");
      console.log('✅ Réponse reçue:', response.data);
      setTransactions(response.data || []);
    } catch (error) {
      console.error("❌ Erreur de récupération :", error);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  // Recharger les transactions quand on revient à l'écran
  useFocusEffect(
    React.useCallback(() => {
      fetchTransactions();
    }, [])
  );

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/transactions/${id}`);
      setTransactions((prev) => prev.filter((t) => t.id !== id));
      Alert.alert("✅ Supprimé", "Transaction supprimée avec succès !");
    } catch (error) {
      Alert.alert("Erreur", "Impossible de supprimer la transaction");
      console.error(error);
    }
  };

  const filteredData = transactions.filter((t) => t.type === type);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mes Activités</Text>

      <TypeSwitch selected={type} onChange={setType} />

      <SwipeListView
        data={filteredData}
        keyExtractor={(item: any) => item.id.toString()}
        renderItem={({ item }: { item: any }) => (
          <TransactionItem
            title={item.category_name}
            amount={item.amount}
            date={item.date}
            type={item.type}
          />
        )}
        renderHiddenItem={({ item }: { item: any }) => (
          <View style={styles.hiddenRow}>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => handleDelete(item.id)}
            >
              <Ionicons name="trash-outline" size={24} color="#fff" />
            </TouchableOpacity>
          </View>
        )}
        rightOpenValue={-75}
        disableRightSwipe
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.COLORS.white,
    padding: 20,
  },
  title: {
    fontFamily: THEME.FONT.bold,
    fontSize: 22,
    color: THEME.COLORS.pinkDark,
    textAlign: "center",
    marginBottom: 20,
  },
  hiddenRow: {
    alignItems: "flex-end",
    justifyContent: "center",
    flex: 1,
    marginVertical: 8,
  },
  deleteButton: {
    backgroundColor: "#FF6B6B",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    width: 70,
    height: "80%",
    marginRight: 10,
  },
});
