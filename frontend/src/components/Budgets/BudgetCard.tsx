import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { THEME } from "../../styles/theme";

interface Props {
  budget: any;
  onDelete: () => void;
}

export const BudgetCard = ({ budget, onDelete }: Props) => {
  const percentage = budget.limit > 0 ? (budget.spent / budget.limit) * 100 : 0;
  const remaining = budget.limit - budget.spent;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{budget.name || "Budget"}</Text>
        <TouchableOpacity onPress={onDelete}>
          <Ionicons name="trash-outline" size={20} color="#FF6B6B" />
        </TouchableOpacity>
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${Math.min(percentage, 100)}%`,
                backgroundColor: percentage > 100 ? "#FF6B6B" : THEME.COLORS.pinkMedium,
              },
            ]}
          />
        </View>
        <Text style={styles.percentage}>{percentage.toFixed(0)}%</Text>
      </View>

      <View style={styles.details}>
        <View style={styles.detailItem}>
          <Text style={styles.label}>Dépensé</Text>
          <Text style={styles.amount}>{budget.spent || 0} TND</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.label}>Limite</Text>
          <Text style={styles.amount}>{budget.limit || 0} TND</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={[styles.label, remaining < 0 && { color: "#FF6B6B" }]}>
            Restant
          </Text>
          <Text
            style={[
              styles.amount,
              remaining < 0 && { color: "#FF6B6B" },
            ]}
          >
            {remaining} TND
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "rgba(247, 141, 166, 0.1)",
    borderRadius: 16,
    padding: 16,
    marginVertical: 8,
    borderLeftWidth: 4,
    borderLeftColor: THEME.COLORS.pinkMedium,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: THEME.COLORS.pinkDark,
  },
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 8,
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: "#E0E0E0",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 4,
  },
  percentage: {
    fontSize: 12,
    fontWeight: "600",
    color: THEME.COLORS.pinkDark,
    minWidth: 40,
  },
  details: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  detailItem: {
    alignItems: "center",
  },
  label: {
    fontSize: 12,
    color: "#999",
    marginBottom: 4,
  },
  amount: {
    fontSize: 14,
    fontWeight: "600",
    color: THEME.COLORS.pinkDark,
  },
});
