import React from "react";
import {
  View,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { COLORS } from "../../styles/colors";
import { CustomAlert } from "../../components/CustomAlert";
import { AuthButton } from "../../components/AuthButton";
import { FormInput } from "../../components/FormInput";
import { FormLink } from "../../components/FormLink";
import { AnimatedLogo } from "../../components/AnimatedLogo";
import { AnimatedTagline } from "../../components/AnimatedTagline";
import { useLoginForm } from "../../hooks/useLoginForm";
import { api } from "../../services/api";

export default function LoginScreen({ navigation, setIsLoggedIn }: any) {
  const {
    alert,
    errors,
    formData,
    handleChange,
    loading,
    setAlert,
  } = useLoginForm({ navigation, setIsLoggedIn });

  /** 🌟 Connexion + enregistrement token & user **/
  const handleLogin = async () => {
    try {
      if (!formData.email || !formData.password) {
        setAlert({
          type: "error",
          title: "Champs manquants",
          message: "Veuillez remplir tous les champs.",
          visible: true,
        });
        return;
      }

      const response = await api.post("/auth/login", {
        email: formData.email,
        password: formData.password,
      });

      const { token, user } = response.data;

      // ✅ Sauvegarder les infos utilisateur
      await AsyncStorage.setItem("authToken", token);
      await AsyncStorage.setItem("user", JSON.stringify(user));

      // ✅ Connexion validée
      setIsLoggedIn(true);
      setAlert({
        type: "success",
        title: "Connexion réussie 🎉",
        message: `Bienvenue ${user.name}`,
        visible: true,
      });
    } catch (error: any) {
      console.error("Erreur de connexion :", error);
      setAlert({
        type: "error",
        title: "Erreur",
        message:
          error.response?.data?.message ||
          "Email ou mot de passe incorrect.",
        visible: true,
      });
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <CustomAlert
        type={alert.type}
        title={alert.title}
        message={alert.message}
        visible={alert.visible}
        onClose={() => setAlert({ ...alert, visible: false })}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        style={styles.scrollView}
      >
        {/* === LOGO & TAGLINE === */}
        <View style={styles.logoContainer}>
          <AnimatedLogo />
        </View>
        <View style={styles.taglineContainer}>
          <AnimatedTagline text="Spend smart, rise high 📈" />
        </View>

        {/* === FORMULAIRE === */}
        <View style={styles.formContainer}>
          <FormInput
            label="Email"
            value={formData.email}
            onChangeText={(value) => handleChange("email", value)}
            placeholder="Email"
            error={errors.email}
            keyboardType="email-address"
          />
          <FormInput
            label="Mot de passe"
            value={formData.password}
            onChangeText={(value) => handleChange("password", value)}
            placeholder="Mot de passe"
            error={errors.password}
            secureTextEntry
          />

          <AuthButton
            title="Se connecter"
            onPress={handleLogin}
            loading={loading}
          />

          <FormLink
            text="Pas encore de compte ?"
            linkText="Créer un compte"
            onPress={() => navigation.navigate("Register")}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.pinkLight,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 20,
  },
  logoContainer: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  formContainer: {
    width: "100%",
    maxWidth: 350,
    paddingHorizontal: 20,
  },
  taglineContainer: {
    marginBottom: 30,
    alignItems: "center",
  },
});
