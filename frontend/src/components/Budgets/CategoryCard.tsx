// components/CategoryCard.tsx
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { COLORS } from "../../styles/colors";

type Props = {
  name: string;
  color?: string;
  spent: number;
  limit?: number;
  count?: number;
  onPress?: () => void;
};

export const CategoryCard = ({ name, color = "#FADBD8", spent = 0, limit = 0, count = 0, onPress }: Props) => {
  const percent = limit > 0 ? Math.round((spent / limit) * 100) : 0;
  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: "#fff" }]} onPress={onPress}>
      <View style={styles.row}>
        <View style={[styles.pill, { backgroundColor: color }]} />
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{name}</Text>
          <Text style={styles.subtitle}>{count} transaction(s)</Text>
        </View>
        <View style={{ alignItems: "flex-end" }}>
          <Text style={styles.amount}>{limit ? `${limit - spent} TND left` : `${spent} TND`}</Text>
          <Text style={[styles.percent, percent > 100 ? { color: "#E74C3C" } : {}]}>{percent}%</Text>
        </View>
      </View>

      {/* progress bar */}
      <View style={styles.progressBg}>
        <View style={[styles.progressFill, { width: `${Math.min(percent, 100)}%`, backgroundColor: color }]} />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  pill: { width: 14, height: 14, borderRadius: 7, marginRight: 12 },
  title: { fontSize: 16, fontWeight: "700", color: COLORS.pinkDark },
  subtitle: { fontSize: 12, color: COLORS.grayDark },
  amount: { fontWeight: "700", color: COLORS.pinkDark },
  percent: { fontSize: 12, color: COLORS.grayDark, marginTop: 4 },
  progressBg: { height: 8, borderRadius: 8, backgroundColor: "#F3F3F5", overflow: "hidden" },
  progressFill: { height: 8, borderRadius: 8 },
});
