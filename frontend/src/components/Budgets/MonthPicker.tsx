import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import RNPickerSelect from "react-native-picker-select";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../styles/colors";

interface Props {
  month: string;
  setMonth: (value: string) => void;
}

export const MonthPicker = ({ month, setMonth }: Props) => {
  const [year, setYear] = useState(new Date().getFullYear());

  const months = [
    { label: "Janvier", value: "01" },
    { label: "Février", value: "02" },
    { label: "Mars", value: "03" },
    { label: "Avril", value: "04" },
    { label: "Mai", value: "05" },
    { label: "Juin", value: "06" },
    { label: "Juillet", value: "07" },
    { label: "Août", value: "08" },
    { label: "Septembre", value: "09" },
    { label: "Octobre", value: "10" },
    { label: "Novembre", value: "11" },
    { label: "Décembre", value: "12" },
  ];

  const currentMonth = month.split("-")[1];

  const handlePrevYear = () => setYear((prev) => prev - 1);
  const handleNextYear = () => setYear((prev) => prev + 1);

  const handleMonthChange = (value: string) => {
    setMonth(`${year}-${value}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📅 Sélection du mois</Text>

      <View style={styles.yearRow}>
        <TouchableOpacity onPress={handlePrevYear} style={styles.arrow}>
          <Ionicons name="chevron-back" size={22} color={COLORS.pinkMedium} />
        </TouchableOpacity>

        <Text style={styles.yearText}>{year}</Text>

        <TouchableOpacity onPress={handleNextYear} style={styles.arrow}>
          <Ionicons name="chevron-forward" size={22} color={COLORS.pinkMedium} />
        </TouchableOpacity>
      </View>

      <View style={styles.pickerContainer}>
        <RNPickerSelect
          onValueChange={handleMonthChange}
          items={months}
          value={currentMonth}
          style={pickerStyles}
          placeholder={{ label: "Choisis un mois", value: "" }}
        />
      </View>

      <Text style={styles.selectedText}>
        📆 Mois sélectionné :{" "}
        <Text style={{ color: COLORS.pinkDark, fontWeight: "bold" }}>
          {months.find((m) => m.value === currentMonth)?.label} {year}
        </Text>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#F78CA0",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  title: {
    color: COLORS.pinkDark,
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  yearRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  arrow: {
    backgroundColor: COLORS.pinkLight,
    borderRadius: 20,
    padding: 6,
    marginHorizontal: 15,
  },
  yearText: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.pinkDark,
  },
  pickerContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.pinkMedium,
    marginHorizontal: 20,
    overflow: "hidden",
  },
  selectedText: {
    textAlign: "center",
    color: COLORS.grayDark,
    marginTop: 12,
    fontStyle: "italic",
  },
});

const pickerStyles = {
  inputIOS: {
    backgroundColor: COLORS.white,
    padding: 12,
    borderRadius: 12,
    color: COLORS.pinkDark,
    fontWeight: "600" as const,
    textAlign: "center" as const,
  },
  inputAndroid: {
    backgroundColor: COLORS.white,
    padding: 12,
    borderRadius: 12,
    color: COLORS.pinkDark,
    fontWeight: "600" as const,
    textAlign: "center" as const,
  },
};
