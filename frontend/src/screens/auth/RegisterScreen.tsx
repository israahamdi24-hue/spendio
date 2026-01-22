import React from "react";
import { View, KeyboardAvoidingView, Platform, ScrollView, Text, StyleSheet } from "react-native";
import { COLORS } from "../../styles/colors";
import { CustomAlert } from "../../components/CustomAlert";
import { AuthButton } from "../../components/AuthButton";
import { FormInput } from "../../components/FormInput";
import { FormInputHalf } from "../../components/FormInputHalf";
import { FormLink } from "../../components/FormLink";
import { AnimatedLogo } from "../../components/AnimatedLogo";
import { useRegisterForm } from "../../hooks/useRegisterForm";

export default function RegisterScreen({ navigation }: any) {
  const { alert, errors, formData, handleChange, handleRegister, setAlert, loading } = useRegisterForm({ navigation });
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
        <View style={styles.logoContainer}>
          <AnimatedLogo />
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.title}>Créer un compte</Text>

          <View style={styles.rowInputs}>
            <FormInputHalf
              label="Prénom"
              value={formData.firstName}
              onChangeText={(value) => handleChange("firstName", value)}
              placeholder="Prénom"
              error={errors.firstName}
              autoCapitalize="words"
            />
            <FormInputHalf
              label="Nom"
              value={formData.lastName}
              onChangeText={(value) => handleChange("lastName", value)}
              placeholder="Nom"
              error={errors.lastName}
              autoCapitalize="words"
            />
          </View>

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
            title="S'inscrire"
            onPress={handleRegister}
            loading={loading}
          />

          <FormLink
            text="Déjà un compte ?"
            linkText="Se connecter"
            onPress={() => navigation.navigate("Login")}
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
  rowInputs: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: COLORS.pinkDark,
    marginBottom: 20,
    textAlign: "center",
  },
  taglineContainer: {
    marginBottom: 30,
    alignItems: "center",
  },
});