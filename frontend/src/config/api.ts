/**
 * Configuration centralisée de l'application
 */

// Détection automatique de l'URL de l'API selon l'environnement
const getApiUrl = (): string => {
  // En développement Expo, utiliser localhost avec le port de ton backend
  // Sur physique: utiliser l'IP locale
  
  // Pour Expo Go (mobile en dev): utilise l'IP de la machine hôte
  const isDevelopment = __DEV__;
  
  if (isDevelopment) {
    // Option 1: Pour émulateur ou localhost
    // return "http://localhost:5000/api";
    
    // Option 2: Pour appareil physique (remplace par ton IP locale)
    return "http://192.168.1.6:5000/api";
  }
  
  // Production: mettre l'URL du serveur backend en production
  return "https://api.spendioo.com/api";
};

export const API_CONFIG = {
  BASE_URL: getApiUrl(),
  TIMEOUT: 15000,
  RETRY_ATTEMPTS: 3,
};

// Pour tester la connectivité
export const TEST_API_HEALTH = async (): Promise<boolean> => {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    const response = await fetch(`${API_CONFIG.BASE_URL.replace('/api', '')}`, {
      method: 'GET',
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    return response.ok || response.status === 200;
  } catch {
    return false;
  }
};

export default API_CONFIG;
