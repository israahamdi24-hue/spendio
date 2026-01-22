import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Modal } from "react-native";
import { Calendar } from "react-native-calendars";
import { COLORS } from "../styles/colors";
import { THEME } from "../styles/theme";

interface DatePickerProps {
  label: string;
  value: string;
  onChange: (date: string) => void;
}

export const DatePicker = ({ label, value, onChange }: DatePickerProps) => {
  const [showCalendar, setShowCalendar] = useState(false);

  const handleDateSelect = (day: any) => {
    const selectedDate = day.dateString;
    // Envoyer la date en format ISO (YYYY-MM-DD) au parent
    onChange(selectedDate);
    setShowCalendar(false);
    console.log('📅 Date sélectionnée:', selectedDate);
  };

  const displayDate = () => {
    if (!value) return "Sélectionner une date";
    // Si c'est au format ISO (YYYY-MM-DD), le formatter en français pour l'affichage
    if (value.match(/^\d{4}-\d{2}-\d{2}$/)) {
      const date = new Date(value + 'T00:00:00');
      return date.toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    }
    return value;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity
        style={styles.input}
        onPress={() => setShowCalendar(true)}
      >
        <Text style={[styles.inputText, !value && { color: COLORS.grayMedium }]}>
          {displayDate()}
        </Text>
      </TouchableOpacity>

      <Modal visible={showCalendar} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.calendarContainer}>
            <Calendar
              onDayPress={handleDateSelect}
              markedDates={value ? { [value]: { selected: true, selectedColor: THEME.COLORS.pinkMedium } } : {}}
              theme={{
                backgroundColor: COLORS.white,
                calendarBackground: COLORS.white,
                textSectionTitleColor: COLORS.black,
                selectedDayBackgroundColor: THEME.COLORS.pinkMedium,
                selectedDayTextColor: COLORS.white,
                todayTextColor: THEME.COLORS.pinkMedium,
                dayTextColor: COLORS.black,
                textDisabledColor: COLORS.grayMedium,
              }}
            />
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowCalendar(false)}
            >
              <Text style={styles.closeText}>Fermer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.pinkDark,
    marginBottom: 8,
    marginLeft: 4,
  },
  input: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    width: "100%",
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.pinkMedium,
    justifyContent: "center",
  },
  inputText: {
    color: COLORS.black,
    fontSize: 14,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  calendarContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    overflow: "hidden",
    width: "90%",
  },
  closeButton: {
    backgroundColor: THEME.COLORS.pinkMedium,
    padding: 14,
    alignItems: "center",
  },
  closeText: {
    color: COLORS.white,
    fontWeight: "bold",
    fontSize: 14,
  },
});
