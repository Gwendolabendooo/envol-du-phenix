import React from 'react';
import { StatusBar } from 'expo-status-bar';
import './global.css';
import { AppNavigator } from './src/navigation/AppNavigator';
import { ThemeProvider } from './src/contexts/ThemeContext';

/**
 * Main App component for L'Envol du Phénix
 * Initializes theme system and navigation
 */
export default function App() {
  return (
    <ThemeProvider>
      {/* Main navigation component handles all screen routing */}
      <AppNavigator />
      
    </ThemeProvider>
  );
}
