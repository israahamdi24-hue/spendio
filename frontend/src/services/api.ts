import axios from "axios";
import AsyncStorage from '@react-native-async-storage/async-storage';
import API_CONFIG from "../config/api";

console.log('🔗 API Base URL:', API_CONFIG.BASE_URL);

export const api = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
});

// Interceptor pour ajouter le token JWT à chaque requête
api.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem('authToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
        console.log('🔑 Token ajouté au header Authorization');
      }
    } catch (error) {
      console.error('❌ Erreur lors de la récupération du token:', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor pour gérer les erreurs (token expiré, etc.)
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    if (error.response?.status === 401) {
      console.warn('⚠️ Token expiré ou invalide');
      await AsyncStorage.removeItem('authToken');
      // Vous pouvez ajouter une redirection vers l'écran de connexion ici
    }
    return Promise.reject(error);
  }
);
