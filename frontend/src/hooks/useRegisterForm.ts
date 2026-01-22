import { useState } from "react";
import { useRegisterMutation } from "./useRegisterMutation";

export const useRegisterForm = ({ navigation }: any) => {


  const [formData,setFormData]=useState({
    firstName: "",
    lastName: "",
    email: "",
    password: ""
  });
  const [errors, setErrors] = useState({ 
    firstName: "", 
    lastName: "", 
    email: "", 
    password: "" 
  });
  const [alert, setAlert] = useState({ visible: false, type: "success" as "success" | "error" | "info", title: "", message: "" });

  const registerMutation = useRegisterMutation();

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validate = () => {
    const newErrors = { 
      firstName: "", 
      lastName: "", 
      email: "", 
      password: "" 
    };
    
    if (!formData.firstName.trim()) {
      newErrors.firstName = "Le prénom est obligatoire";
    } else if (formData.firstName.length < 2) {
      newErrors.firstName = "Minimum 2 caractères";
    }
    
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Le nom est obligatoire";
    } else if (formData.lastName.length < 2) {
      newErrors.lastName = "Minimum 2 caractères";
    }
    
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
    return Object.values(newErrors).every(error => error === "");
  };

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
    // Clear error when user starts typing
    if (errors[field as keyof typeof errors]) {
      setErrors({ ...errors, [field]: "" });
    }
  };

  const handleRegister = () => {
    if (!validate()) {
      console.log("❌ Validation échouée");
      return;
    }
    
    const fullName = `${formData.firstName} ${formData.lastName}`;
    const payload = {
      name: fullName,
      email: formData.email,
      password: formData.password
    };

    registerMutation.mutate(payload, {
      onSuccess: (data) => {
        setAlert({
          visible: true,
          type: "success",
          title: "Succès! 🎉",
          message: "Compte créé avec succès!",
        });
        setTimeout(() => {
          navigation.navigate("Login");
        }, 2000);
      },
      onError: (error: any) => {
        setAlert({
          visible: true,
          type: "error",
          title: "Erreur d'inscription",
          message: error.response?.data?.message || "Veuillez réessayer",
        });
      }
    });
  };
  return {
    formData,
    errors,
    alert,
    loading: registerMutation.isPending,
    handleChange,
    handleRegister,
    setAlert
  }

}