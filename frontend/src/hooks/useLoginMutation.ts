import { useMutation } from '@tanstack/react-query';
// @ts-ignore
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '../services/api';

interface LoginPayload {
  email: string;
  password: string;
}

interface LoginResponse {
  message: string;
  token: string;
  user: {
    id: number;
    name: string;
    role: string;
  };
}

export const useLoginMutation = () => {
  return useMutation<LoginResponse, Error, LoginPayload>({
    mutationFn: async (payload: LoginPayload) => {
      console.log('📝 Données de connexion envoyées:', { email: payload.email, password: '***' });
      try {
        const response = await api.post('/auth/login', payload);
        console.log('📥 Réponse reçue:', response.status, response.data);
        
        if (response.status !== 200) {
          throw new Error(response.data?.message || 'Erreur lors de la connexion');
        }
        
        console.log('✅ Connexion réussie:', response.data.user.name);
        
        // Stocker le token dans AsyncStorage
        if (response.data.token) {
          await AsyncStorage.setItem('authToken', response.data.token);
          console.log('🔒 Token stocké avec succès');
        }
        
        return response.data;
      } catch (error: any) {
        console.error('❌ Erreur complète:', {
          message: error.message,
          code: error.code,
          config: error.config?.url,
          response: error.response?.data
        });
        throw error;
      }
    },
    onError: (error: any) => {
      console.error('❌ Erreur de connexion:', error.response?.data?.message || error.message);
    },
  });
};
