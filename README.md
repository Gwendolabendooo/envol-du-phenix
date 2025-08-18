# L'Envol du Phénix 🔥

Une mini-application React Native développée avec Expo et Tailwind CSS (nativewind). Guidez le phénix dans sa renaissance à travers une grille interactive.

## 📱 Fonctionnalités

- **Écran d'accueil** avec titre et bouton "Commencer"
- **Jeu de grille 3×3** avec un pion phénix mobile
- **Contrôles directionnels** : déplacement libre dans les 4 directions avec bouclage
- **Système de révélation** : révélez les cases visitées avec le bouton œil central
- **Condition de victoire** : révélez toutes les cases pour remporter le jeu
- **Animations fluides** : effets visuels lors des interactions et de la victoire
- **Mode sombre/clair** : basculement de thème avec persistance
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
├── components/              # Composants réutilisables
│   ├── Button.tsx          # Bouton stylisé avec variants et icônes Expo
│   ├── Grid.tsx            # Grille de jeu principale avec animations
│   ├── Cell.tsx            # Cellule individuelle avec états révélés
│   ├── Pawn.tsx            # Pion du joueur (phénix) avec design amélioré
│   └── ThemeSwitch.tsx     # Commutateur thème sombre/clair
├── screens/                # Écrans de l'application
│   ├── HomeScreen.tsx      # Écran d'accueil avec thème adaptatif
│   └── GameScreen.tsx      # Écran de jeu avec contrôles directionnels
├── navigation/             # Configuration de navigation
│   └── AppNavigator.tsx    # Navigation stack typée
├── contexts/               # Contextes React
│   └── ThemeContext.tsx    # Gestion globale du thème
├── hooks/                  # Logique métier
│   └── useGameLogic.ts     # Hook de gestion du jeu avec révélation
├── types/                  # Définitions TypeScript
│   └── game.ts             # Types du jeu et configuration
```

## 🎮 Logique de Jeu

### Nouveau Système de Contrôle

Le jeu propose maintenant un contrôle directionnel complet :

- **Contrôles directionnels** : 4 boutons (haut, bas, gauche, droite)
- **Bouclage des bords** : le phénix traverse les bords de la grille
- **Bouton révélation** : bouton œil central pour marquer les cases visitées

### Mécaniques de Jeu

1. **Déplacement libre** : Naviguez dans toute la grille avec les flèches directionnelles
2. **Révélation interactive** : Appuyez sur le bouton œil pour révéler la case actuelle
3. **Condition de victoire** : Révélez les 9 cases de la grille pour gagner
4. **Animations de victoire** : Effet de convergence et fusion lors de la réussite

### Exemple de Partie

```
Départ : Position (0,0) - 0 cases révélées
Action : Révéler → 1 case révélée
Action : Déplacement droite → Position (0,1)  
Action : Révéler → 2 cases révélées
...
Action : Révéler la 9ème case → Victoire avec animations
```

## ⚙️ Configuration et Extensions

### Changer la Taille de la Grille

La taille de la grille peut être facilement modifiée en éditant le fichier `src/types/game.ts`. 
Modifiez les valeurs dans `DEFAULT_GAME_CONFIG` :

```typescript
export const DEFAULT_GAME_CONFIG: GameConfig = {
  gridWidth: 4,    // Largeur de la grille (nombre de colonnes)
  gridHeight: 4,   // Hauteur de la grille (nombre de lignes)
  initialPawnPosition: { x: 1, y: 1 } // Position de départ du phénix
};
```

**Exemples de configurations** :
- `3x3` : Grille classique (par défaut)
- `4x4` : Grille intermédiaire (16 cases à révéler)
- `5x5` : Grille avancée (25 cases à révéler)

**Note importante** : Ajustez `initialPawnPosition` selon la taille de votre grille pour positionner le phénix au démarrage.

### Ajouter de Nouvelles Animations

Étendez les animations dans `GameScreen.tsx` :

```typescript
// Exemple d'animation personnalisée pour les boutons
const buttonScale = useRef(new Animated.Value(1)).current;

const animateButton = () => {
  Animated.sequence([
    Animated.timing(buttonScale, {
      toValue: 0.9,
      duration: 100,
      useNativeDriver: true,
    }),
    Animated.timing(buttonScale, {
      toValue: 1.1,
      duration: 150,
      useNativeDriver: true,
    }),
    Animated.timing(buttonScale, {
      toValue: 1,
      duration: 100,
      useNativeDriver: true,
    }),
  ]).start();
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
- **Expo Vector Icons** pour les icônes vectorielles stables
- **Expo BlurView** pour les effets de flou iOS/Android
- **React Context** pour la gestion du thème global

## 📈 Optimisations Performances

- **Bundle léger** : dépendances minimales
- **Rendu optimisé** : composants purs avec memoization
- **Images locales** : fonctionnement hors ligne
- **Animations fluides** : 60 FPS sur appareils moyens

## 🔮 Évolutions Possibles

### Extensions Prêtes à Implémenter

1. **Grille Variable** : Support natif pour n×n grilles
2. **Modes de Jeu** : Chronométré, nombre de mouvements limité
4. **Effets Sonores** : Hooks audio intégrables
5. **Animations Avancées** : Particules, transitions complexes
6. **Sauvegarde** : Persistance des parties en cours
7. **Niveaux** : Grilles de tailles différentes avec objectifs variés

### Exemple d'Extension : Mode Chronométré

```typescript
// Dans useGameLogic.ts
const [timer, setTimer] = useState<number>(60);
const [isTimerActive, setIsTimerActive] = useState<boolean>(false);

useEffect(() => {
  if (isTimerActive && timer > 0) {
    const interval = setInterval(() => {
      setTimer(timer - 1);
    }, 1000);
    return () => clearInterval(interval);
  }
}, [isTimerActive, timer]);
```

### Exemple d'Extension : Grille 5×5 avec Thème

```typescript
// Dans game.ts
export const LARGE_GAME_CONFIG: GameConfig = {
  gridWidth: 5,
  gridHeight: 5,
  initialPawnPosition: { x: 2, y: 2 } // Centre de la grille
};

// Dans GameScreen.tsx avec thème
const { gameState, revealCurrentCell } = useGameLogic(LARGE_GAME_CONFIG);
const { colors, isDark } = useTheme();
```

## 🧪 Tests et Débogage

### Informations de Debug

L'écran de jeu offre plusieurs outils pour le développement :
- Position actuelle du pion visible en temps réel
- État des cases révélées dans la console
- Animations avec retour visuel pour les interactions
- Mode développement avec logs détaillés

### Mode Développement

```bash
# Lancer avec logs détaillés
npm start -- --clear

# Reset cache en cas de problème
npm start -- --reset-cache
```

## 📄 Licence

Projet éducatif - Utilisation libre pour apprentissage et démonstration.
