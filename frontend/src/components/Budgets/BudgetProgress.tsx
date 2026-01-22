import React from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import * as Progress from "react-native-progress";
import { COLORS } from "../../styles/colors";

const screenWidth = Dimensions.get("window").width;

interface Props {
  percentage: number;
}

export const BudgetProgress = ({ percentage }: Props) => {
  const getColor = () => {
    if (percentage < 50) return COLORS.pinkMedium;
    if (percentage < 90) return "#FFD166";
    return "#FF6B6B";
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{percentage.toFixed(0)} % du budget utilisé</Text>
      <Progress.Bar
        progress={percentage / 100}
        width={screenWidth - 60}
        height={15}
        color={getColor()}
        borderRadius={10}
        unfilledColor="#F8C1CD"
        animationType="spring"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: "center", marginVertical: 15 },
  text: { color: COLORS.grayDark, fontWeight: "600", marginBottom: 8 },
});
