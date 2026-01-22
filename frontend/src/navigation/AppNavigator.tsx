import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
// @ts-ignore
import AsyncStorage from "@react-native-async-storage/async-storage";
import AuthNavigator from "./AuthNavigator";
import DrawerNavigator from "./DrawerNavigator";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const token = await AsyncStorage.getItem("authToken");
        if (token) {
          setIsLoggedIn(true);
          console.log("✅ Utilisateur déjà connecté");
        } else {
          setIsLoggedIn(false);
          console.log("❌ Pas de token trouvé");
        }
      } catch (error) {
        console.error("Erreur lors de la vérification du token:", error);
        setIsLoggedIn(false);
      } finally {
        setIsLoading(false);
      }
    };
    checkLoginStatus();
  }, []);

  if (isLoading) {
    return null; // Ou un splash screen
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isLoggedIn ? (
          <Stack.Screen
            name="Auth"
            children={(props) => <AuthNavigator {...props} setIsLoggedIn={setIsLoggedIn} />}
          />
        ) : (
          <Stack.Screen 
            name="MainApp" 
            children={(props) => <DrawerNavigator {...props} setIsLoggedIn={setIsLoggedIn} />}
          />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
