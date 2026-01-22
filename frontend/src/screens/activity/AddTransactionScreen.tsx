import { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
// @ts-ignore
import AsyncStorage from "@react-native-async-storage/async-storage";
import { jwtDecode } from "jwt-decode";
import { THEME } from "../../styles/theme";
import { FormInput } from "../../components/FormInput";
import { DatePicker } from "../../components/DatePicker";
import { api } from "../../services/api";
import RNPickerSelect from "react-native-picker-select";

export default function AddTransactionScreen({ navigation }: any) {
  const [formData, setFormData] = useState({
    amount: "",
    category: "",
    date: "",
    description: "",
    type: "expense",
  });
  const [userId, setUserId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getUserId = async () => {
      const token = await AsyncStorage.getItem("authToken");
      if (token) {
        const decoded: any = jwtDecode(token);
        setUserId(decoded.id);
      }
    };
    getUserId();
  }, []);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!formData.amount || !formData.category || !formData.date) {
      Alert.alert("Erreur", "Tous les champs sont obligatoires.");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        user_id: userId,
        category_id: parseInt(formData.category),
        type: formData.type,
        amount: parseFloat(formData.amount),
        date: formData.date,
        description: formData.description,
      };

      await api.post("/transactions", payload);

      Alert.alert("🎉 Succès", "Transaction ajoutée avec succès !");
      navigation.goBack();
    } catch (error: any) {
      console.error("Erreur :", error);
      Alert.alert("Erreur", "Impossible d’ajouter la transaction");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <LinearGradient
        colors={[THEME.COLORS.pinkLight, THEME.COLORS.pinkLight]}
        style={styles.container}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={THEME.COLORS.pinkMedium} />
        </TouchableOpacity>

        <ScrollView contentContainerStyle={styles.scroll}>
          <Text style={styles.title}>Ajouter une transaction</Text>

          <View style={styles.card}>
            <FormInput
              label="Montant"
              value={formData.amount}
              onChangeText={(v) => handleChange("amount", v)}
              placeholder="Ex: 100"
              keyboardType="numeric"
            />

            <Text style={styles.label}>Catégorie</Text>
            <RNPickerSelect
              onValueChange={(v: any) => handleChange("category", v)}
              items={[
                { label: "Alimentation", value: "1" },
                { label: "Transport", value: "2" },
                { label: "Loisirs", value: "3" },
                { label: "Santé", value: "4" },
                { label: "Logement", value: "5" },
                { label: "Autres", value: "6" },
              ]}
              style={pickerStyle}
              value={formData.category}
              placeholder={{ label: "Choisissez une catégorie", value: "" }}
            />

            <DatePicker
              label="Date"
              value={formData.date}
              onChange={(v) => handleChange("date", v)}
            />

            <FormInput
              label="Description"
              value={formData.description}
              onChangeText={(v) => handleChange("description", v)}
              placeholder="Entrez une description"
            />

            <View style={styles.typeContainer}>
              <TouchableOpacity
                style={[
                  styles.typeBtn,
                  formData.type === "income" && styles.typeSelected,
                ]}
                onPress={() => handleChange("type", "income")}
              >
                <Text
                  style={[
                    styles.typeText,
                    formData.type === "income" && styles.typeTextActive,
                  ]}
                >
                  Revenu 💰
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.typeBtn,
                  formData.type === "expense" && styles.typeSelected,
                ]}
                onPress={() => handleChange("type", "expense")}
              >
                <Text
                  style={[
                    styles.typeText,
                    formData.type === "expense" && styles.typeTextActive,
                  ]}
                >
                  Dépense 💸
                </Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[styles.button, loading && styles.disabled]}
              onPress={handleSubmit}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Enregistrer</Text>
              )}
            </TouchableOpacity>
          </View>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  scroll: { paddingBottom: 60 },
  backButton: { position: "absolute", top: 30, left: 20, zIndex: 10 },
  title: {
    fontSize: 26,
    fontFamily: THEME.FONT.bold,
    color: THEME.COLORS.pinkDark,
    textAlign: "center",
    marginBottom: 25,
  },
  card: {
    backgroundColor: THEME.COLORS.white,
    borderRadius: 24,
    padding: 24,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  label: {
    color: THEME.COLORS.pinkDark,
    fontWeight: "600",
    marginBottom: 8,
  },
  typeContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 15,
  },
  typeBtn: {
    borderWidth: 1,
    borderColor: THEME.COLORS.pinkMedium,
    borderRadius: 12,
    padding: 10,
    width: "40%",
    alignItems: "center",
  },
  typeSelected: { backgroundColor: THEME.COLORS.pinkMedium },
  typeText: { color: THEME.COLORS.pinkMedium, fontWeight: "600" },
  typeTextActive: { color: THEME.COLORS.white },
  button: {
    backgroundColor: THEME.COLORS.pinkMedium,
    borderRadius: 14,
    padding: 16,
    marginTop: 20,
    alignItems: "center",
  },
  disabled: { opacity: 0.6 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});

const pickerStyle = {
  inputIOS: {
    backgroundColor: "#FFF",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: THEME.COLORS.pinkMedium,
    color: THEME.COLORS.pinkDark,
  },
  inputAndroid: {
    backgroundColor: "#FFF",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: THEME.COLORS.pinkMedium,
    color: THEME.COLORS.pinkDark,
  },
};
