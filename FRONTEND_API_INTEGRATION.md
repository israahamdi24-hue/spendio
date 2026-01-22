# Frontend-Backend API Integration Guide

## Architecture

### Types Partagés (`src/types/api.ts`)
Tous les types TypeScript sont centralisés pour assurer la cohérence entre le frontend et le backend:
- `User` / `AuthResponse` - Authentification
- `Budget` / `BudgetPayload` - Budgets
- `Category` / `CategoryPayload` - Catégories
- `Transaction` / `TransactionPayload` - Transactions
- `ApiError` - Gestion d'erreurs standardisée

### Configuration API (`src/config/api.ts`)
Configuration centralisée de l'URL de base:
- **Développement**: `http://192.168.1.6:5000/api` (à adapter selon ton IP locale)
- **Production**: URL du serveur en production
- Détection automatique de l'environnement via `__DEV__`

### Service API (`src/services/api.ts`)
Instance Axios configurée avec:
- Intercepteur JWT automatique - le token est envoyé dans `Authorization: Bearer <token>`
- Gestion des erreurs 401 (token expiré)
- Timeout de 15 secondes

### Hooks Personnalisés

#### `useBudgetCategory()`
```typescript
const { budgets, categories, loading, error, fetchAll, addCategory, deleteCategory, saveBudget } = useBudgetCategory();
```
- Récupère et manage budgets et catégories
- Auto-refresh après opération
- Gestion d'erreurs intégrée

#### `useTransactions()`
```typescript
const { transactions, loading, error, addTransaction, updateTransaction, deleteTransaction } = useTransactions();
```
- Récupère et manage les transactions
- Support du filtrage par catégorie
- Synchronisation automatique

#### `useLoginMutation()` & `useRegisterMutation()`
- Utilise React Query pour les mutations
- Stockage automatique du token JWT
- Gestion d'erreurs

## Endpoints Backend

### Authentication
- `POST /api/auth/login` - Connexion
- `POST /api/auth/register` - Inscription

### Budgets
- `GET /api/budgets` - Récupère les budgets de l'utilisateur
- `GET /api/budgets/:userId/:month` - Récupère un budget spécifique
- `POST /api/budgets` - Crée/met à jour un budget
- `GET /api/budgets/history/:userId` - Historique des budgets

### Categories
- `GET /api/categories` - Liste des catégories
- `POST /api/categories` - Ajoute une catégorie
- `DELETE /api/categories/:id` - Supprime une catégorie

### Transactions
- `GET /api/transactions` - Liste des transactions
- `GET /api/transactions?category=:id` - Transactions d'une catégorie
- `POST /api/transactions` - Ajoute une transaction
- `PUT /api/transactions/:id` - Met à jour une transaction
- `DELETE /api/transactions/:id` - Supprime une transaction

## Configuration de l'IP Locale

Pour que l'app fonctionne sur ton appareil:

1. **Récupère l'IP locale de ta machine**:
   ```bash
   ipconfig  # Windows
   ifconfig  # macOS/Linux
   ```
   Cherche l'adresse IPv4 (ex: 192.168.x.x)

2. **Mets à jour le fichier `src/config/api.ts`**:
   ```typescript
   return "http://YOUR_IP:5000/api";
   ```

3. **S'assure que le backend écoute sur tous les interfaces**:
   ```typescript
   // Dans backend/src/app.ts
   app.listen(5000, "0.0.0.0", () => {
     console.log("Server running on 0.0.0.0:5000");
   });
   ```

## Debugging

### Logs de Connexion
L'application log:
- L'URL de base utilisée au démarrage
- Chaque requête avec sa méthode et endpoint
- L'ajout automatique du token JWT
- Les erreurs de réseau ou serveur

### Test de Santé
Pour vérifier la connexion:
```typescript
import { TEST_API_HEALTH } from '../config/api';

const isHealthy = await TEST_API_HEALTH();
console.log('API Health:', isHealthy ? '✅' : '❌');
```

## Bonnes Pratiques

✅ **À faire:**
- Utiliser les types importés de `types/api.ts`
- Utiliser les hooks pour l'API
- Gérer les erreurs avec les messages du serveur
- Vérifier la connexion réseau avant requête

❌ **À éviter:**
- Coder en dur les URLs API
- Utiliser `any` pour les types de données
- Oublier d'ajouter le token JWT
- Ne pas gérer les erreurs de timeout

## Troubleshooting

### "Connection refused" ou Timeout
- Vérifier que le backend tourne: `npm run dev` dans le dossier backend
- Vérifier l'IP locale dans `src/config/api.ts`
- S'assurer que le firewall n'est pas activé

### 401 Unauthorized
- Le token est expiré ou invalide
- L'app affichera une alerte et supprimera le token
- L'utilisateur doit se reconnecter

### CORS Errors
- Vérifier que `cors()` est activé dans `backend/src/app.ts`
- Vérifier que l'URL de base est correcte

---

**Dernière mise à jour**: 22 janvier 2026
