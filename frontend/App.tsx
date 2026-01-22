import { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import AsyncStorage from '@react-native-async-storage/async-storage';
import AuthNavigator from "./src/navigation/AuthNavigator";
import DrawerNavigator from "./src/navigation/DrawerNavigator";

const Stack = createNativeStackNavigator();

// Créer une instance QueryClient
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      cacheTime: 1000 * 60 * 5, // 5 minutes
    },
  },
});

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // ✅ Vérifier le token au démarrage
  useEffect(() => {
    const checkToken = async () => {
      try {
        const token = await AsyncStorage.getItem('authToken');
        console.log('🔍 Token trouvé au démarrage:', token ? '✅ Oui' : '❌ Non');
        if (token) {
          setIsLoggedIn(true);
        }
      } catch (error) {
        console.error('❌ Erreur lors de la vérification du token:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkToken();
  }, []);

  if (isLoading) {
    // Retourner une vue de chargement pendant la vérification du token
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {!isLoggedIn ? (
            <Stack.Screen
              name="Auth"
              options={{ animation: 'none' }}
            >
              {(props: any) => <AuthNavigator {...props} setIsLoggedIn={setIsLoggedIn} />}
            </Stack.Screen>
          ) : (
            <Stack.Screen
              name="Home"
              options={{ animation: 'none' }}
            >
              {(props: any) => (
                <DrawerNavigator {...props} setIsLoggedIn={setIsLoggedIn} />
              )}
            </Stack.Screen>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </QueryClientProvider>
  );
}
