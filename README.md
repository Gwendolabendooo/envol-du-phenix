# L'Envol du Phénix 🔥

Une mini-application React Native développée avec Expo et Tailwind CSS (nativewind). Guidez le phénix dans sa renaissance à travers une grille interactive.

## 📱 Fonctionnalités

- **Écran d'accueil** avec titre et bouton "Commencer"
- **Jeu de grille 3×3** avec un pion phénix mobile
- **Système de points** : +1 point par déplacement
- **Interface hors ligne** : fonctionne sans connexion internet
- **Design responsive** optimisé pour smartphones entrée/milieu de gamme

## 🚀 Installation et Lancement

### Prérequis

- Node.js (version 18 ou supérieure)
- npm ou yarn
- Expo CLI
- Un émulateur Android/iOS ou l'app Expo Go sur votre téléphone

### Installation

```bash
# Cloner le projet
cd envol-du-phenix

# Installer les dépendances
npm install

# Lancer l'application
npm start
```

### Lancement sur Appareil

```bash
# Android
npm run android

# iOS (nécessite macOS)
npm run ios

# Web (pour tests)
npm run web
```

## 🏗️ Architecture du Projet

```
src/
├── components/          # Composants réutilisables
│   ├── Button.tsx      # Bouton stylisé avec variants
│   ├── Grid.tsx        # Grille de jeu principale
│   ├── Cell.tsx        # Cellule individuelle de la grille
│   └── Pawn.tsx        # Pion du joueur (phénix)
├── screens/            # Écrans de l'application
│   ├── HomeScreen.tsx  # Écran d'accueil
│   └── GameScreen.tsx  # Écran de jeu principal
├── navigation/         # Configuration de navigation
│   └── AppNavigator.tsx
├── hooks/              # Logique métier
│   └── useGameLogic.ts # Hook de gestion du jeu
├── types/              # Définitions TypeScript
│   └── game.ts         # Types du jeu
└── assets/             # Ressources statiques
    └── images/
        └── background.png # Image de décor (placeholder)
```

## 🎮 Logique de Jeu

### Mouvement du Pion

Le phénix se déplace selon un pattern de lecture :
- **Horizontalement** : de gauche à droite
- **Verticalement** : de haut en bas
- **Bouclage** : retour en (0,0) après la dernière case

### Calcul de Position

```typescript
// Exemple pour grille 3×3
Position actuelle (2,1) → Prochaine position (0,2)
Position actuelle (2,2) → Prochaine position (0,0) // Bouclage
```

## ⚙️ Configuration et Extensions

### Changer la Taille de la Grille

Modifiez `DEFAULT_GAME_CONFIG` dans `/src/types/game.ts` :

```typescript
export const DEFAULT_GAME_CONFIG: GameConfig = {
  gridWidth: 5,    // Changez ici pour une grille 5×5
  gridHeight: 5,   // Changez ici pour une grille 5×5
  initialPawnPosition: { x: 2, y: 2 }
};
```

### Ajouter des Mouvements Diagonaux

Étendez la fonction `calculateNextPosition` dans `useGameLogic.ts` :

```typescript
// Exemple pour mouvement diagonal
const calculateDiagonalMovement = (pos: Position): Position => {
  // Implémentation du mouvement diagonal
  return { x: (pos.x + 1) % gridWidth, y: (pos.y + 1) % gridHeight };
};
```

## 🎨 Thème Phoenix

Le design utilise une palette de couleurs inspirée du phénix :

- **Primary** : `#FF6B35` (Orange vif)
- **Secondary** : `#F7931E` (Orange doré)
- **Accent** : `#FFE66D` (Jaune lumineux)
- **Dark** : `#2D1B69` (Violet sombre)
- **Light** : `#FFEAA7` (Crème)

## 🛠️ Technologies Utilisées

- **React Native** avec Expo SDK 53
- **TypeScript** pour la robustesse du code
- **nativewind** pour Tailwind CSS natif
- **React Navigation** pour la navigation
- **React Hooks** pour la gestion d'état

## 📈 Optimisations Performances

- **Bundle léger** : dépendances minimales
- **Rendu optimisé** : composants purs avec memoization
- **Images locales** : fonctionnement hors ligne
- **Animations fluides** : 60 FPS sur appareils moyens

## 🔮 Évolutions Possibles

### Extensions Prêtes à Implémenter

1. **Grille Variable** : Support natif pour n×n grilles
2. **Mouvements Avancés** : Diagonales, spirale, aléatoire
3. **Multi-joueur** : Architecture prête pour plusieurs pions
4. **Effets Sonores** : Hooks audio intégrables
5. **Animations** : Transitions de mouvement fluides
6. **Mode Défi** : Timer, objectifs, power-ups

### Exemple d'Extension : Grille 5×5

```typescript
// Dans game.ts
export const LARGE_GAME_CONFIG: GameConfig = {
  gridWidth: 5,
  gridHeight: 5,
  initialPawnPosition: { x: 2, y: 2 } // Centre de la grille
};

// Dans GameScreen.tsx
const { gameState, movePawn } = useGameLogic(LARGE_GAME_CONFIG);
```

## 🧪 Tests et Débogage

### Informations de Debug

L'écran de jeu affiche la position actuelle du pion en bas de l'écran pour faciliter le développement.

### Mode Développement

```bash
# Lancer avec logs détaillés
npm start -- --clear

# Reset cache en cas de problème
npm start -- --reset-cache
```

## 📄 Licence

Projet éducatif - Utilisation libre pour apprentissage et démonstration.

---

**Créé avec ❤️ et 🔥 par l'équipe Phoenix**
