import { useState } from "react";
import { useLoginMutation } from "./useLoginMutation";

export const useLoginForm = ({ navigation, setIsLoggedIn }: any) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });
  const [alert, setAlert] = useState({
    visible: false,
    type: "success" as "success" | "error" | "info",
    title: "",
    message: "",
  });

  const loginMutation = useLoginMutation();

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validate = () => {
    const newErrors = {
      email: "",
      password: "",
    };

    if (!formData.email.trim()) {
      newErrors.email = "L'email est obligatoire";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Email invalide";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Le mot de passe est obligatoire";
    } else if (formData.password.length < 6) {
      newErrors.password = "Minimum 6 caractères";
    }

    setErrors(newErrors);
    return newErrors.email === "" && newErrors.password === "";
  };

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
    // Clear error when user starts typing
    if (errors[field as keyof typeof errors]) {
      setErrors({ ...errors, [field]: "" });
    }
  };

  const handleLogin = () => {
    if (!validate()) {
      console.log("❌ Validation échouée");
      return;
    }

    const payload = {
      email: formData.email,
      password: formData.password,
    };

    loginMutation.mutate(payload, {
      onSuccess: (data) => {
        setAlert({
          visible: true,
          type: "success",
          title: "Bienvenue! 🎉",
          message: `Bienvenue dans Spendio ${data.user.name}! 👋`,
        });
        setTimeout(() => {
          setIsLoggedIn(true);
        }, 500);
      },
      onError: (error: any) => {
        setAlert({
          visible: true,
          type: "error",
          title: "Erreur de connexion",
          message: error.response?.data?.message || "Vérifiez vos identifiants",
        });
      },
    });
  };

  return {
    formData,
    errors,
    alert,
    loading: loginMutation.isPending,
    handleChange,
    handleLogin,
    setAlert,
  };
};
