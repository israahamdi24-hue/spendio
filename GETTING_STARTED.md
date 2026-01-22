# 🚀 Guide de Démarrage - Spendioo

## ⚡ Avant de commencer

### 1. **Vérifier que MySQL est lancé**
```powershell
# Windows - Vérifier le service MySQL
Get-Service | Where-Object {$_.Name -like '*MySQL*'}

# Ou lancer MySQL
net start MySQL80
```

### 2. **Créer la base de données**
```sql
CREATE DATABASE IF NOT EXISTS spendio;
USE spendio;

-- Créer la table users
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Créer la table categories
CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  color VARCHAR(7) NOT NULL,
  budget DECIMAL(10, 2),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Créer la table budgets
CREATE TABLE budgets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  month VARCHAR(7) NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  spent DECIMAL(10, 2) DEFAULT 0,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Créer la table transactions
CREATE TABLE transactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  category_id INT NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  description VARCHAR(500),
  type ENUM('income', 'expense') NOT NULL,
  date DATE NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);
```

## 📱 Lancer l'Application

### **Terminal 1 - Lancer le Backend**
```powershell
cd backend
npm install  # première fois seulement
npm run dev
```
✅ Vous devriez voir:
```
🚀 Serveur lancé sur http://0.0.0.0:5000
📱 Accessible à: http://192.168.x.x:5000
✅ Connexion MySQL réussie
```

### **Terminal 2 - Lancer le Frontend (Expo)**
```powershell
cd frontend
npm install  # première fois seulement
npm start
```
✅ Vous devriez voir:
```
Expo Go - scan le QR code avec ton téléphone
ou appuie sur 'a' pour l'émulateur Android
ou appuie sur 'i' pour l'émulateur iOS
```

## 🔧 Configuration IP Locale

Si tu es sur un appareil physique:

1. **Récupère ton IP locale**:
```powershell
ipconfig
```
Cherche "IPv4 Address" (ex: 192.168.1.6)

2. **Mets à jour `frontend/src/config/api.ts`**:
```typescript
const getApiUrl = (): string => {
  if (__DEV__) {
    return "http://192.168.1.6:5000/api";  // ⬅️ Remplace par ton IP
  }
  return "https://api.spendioo.com/api";
};
```

3. **Redémarre l'app**

## ❌ Troubleshooting

### "Connection refused" / "Network Error"
- ✅ Vérifie que le backend est lancé (`npm run dev`)
- ✅ Vérifie l'IP locale dans `frontend/src/config/api.ts`
- ✅ Vérifie que tu es sur le même réseau WiFi

### "Cannot find module..."
```powershell
# Réinstalle les dépendances
cd backend
rm -r node_modules package-lock.json
npm install

cd ../frontend
rm -r node_modules package-lock.json
npm install
```

### Erreur MySQL
```powershell
# Vérifier que MySQL est lancé
net start MySQL80

# Vérifier les identifiants dans .env
# Par défaut: user=root, password=""
```

### "Invalid token" ou erreur 401
- Supprime l'ancien token: `AsyncStorage.removeItem('authToken')`
- Reconnecte-toi

## 📊 Vérifier que tout fonctionne

1. **Backend**:
   - Visite `http://localhost:5000/` - tu dois voir "Bienvenue sur l'API Spendio"

2. **Frontend**:
   - L'app affiche l'écran de login
   - Crée un compte de test
   - Connecte-toi

3. **Base de Données**:
   ```sql
   SELECT * FROM users;
   SELECT * FROM categories;
   ```

---

**Besoin d'aide?** Vérifie les logs dans les terminaux pour les messages d'erreur exactes.
