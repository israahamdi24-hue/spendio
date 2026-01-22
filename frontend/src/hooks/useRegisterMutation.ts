import { useMutation } from '@tanstack/react-query';
import { api } from '../services/api';
import { AuthResponse } from '../types/api';

interface RegisterFormPayload {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export const useRegisterMutation = () => {
  return useMutation<AuthResponse, Error, RegisterFormPayload>({
    mutationFn: async (payload: RegisterFormPayload) => {
      // Combiner firstName et lastName en un seul champ name
      const registrationData = {
        name: `${payload.firstName} ${payload.lastName}`,
        email: payload.email,
        password: payload.password,
      };
      console.log('📝 Données d\'inscription envoyées:', { name: registrationData.name, email: registrationData.email, password: '***' });
      const response = await api.post('/auth/register', registrationData);
      console.log('✅ Réponse du serveur:', response.data);
      return response.data;
    },
    onError: (error: any) => {
      console.error('❌ Erreur d\'inscription:', error.response?.data?.message || error.message);
    },
  });
};
