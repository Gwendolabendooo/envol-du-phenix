import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Appearance, ColorSchemeName } from 'react-native';

/**
 * Theme types definition
 */
export type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeColors {
  // Background colors
  background: string;
  surface: string;
  card: string;
  
  // Text colors
  text: string;
  textSecondary: string;
  textInverse: string;
  
  // Phoenix brand colors (consistent across themes)
  phoenixPrimary: string;
  phoenixSecondary: string;
  phoenixAccent: string;
  
  // Theme-specific phoenix variations
  phoenixDark: string;
  phoenixLight: string;
  
  // UI element colors
  border: string;
  shadow: string;
  overlay: string;
}

/**
 * Light theme color palette
 */
const lightTheme: ThemeColors = {
  background: '#FFFFFF',
  surface: '#F8F9FA',
  card: '#FFFFFF',
  
  text: '#2D1B69',
  textSecondary: '#6C757D',
  textInverse: '#FFFFFF',
  
  phoenixPrimary: '#FF6B35',
  phoenixSecondary: '#F7931E',
  phoenixAccent: '#FFE66D',
  
  phoenixDark: '#2D1B69',
  phoenixLight: '#FFF5F0',
  
  border: '#E9ECEF',
  shadow: '#000000',
  overlay: 'rgba(0, 0, 0, 0.5)',
};

/**
 * Dark theme color palette
 */
const darkTheme: ThemeColors = {
  background: '#0D1117',
  surface: '#161B22',
  card: '#21262D',
  
  text: '#F0F6FC',
  textSecondary: '#8B949E',
  textInverse: '#0D1117',
  
  phoenixPrimary: '#FF8A65',
  phoenixSecondary: '#FFB74D',
  phoenixAccent: '#FFF176',
  
  phoenixDark: '#1F2937',
  phoenixLight: '#374151',
  
  border: '#30363D',
  shadow: '#000000',
  overlay: 'rgba(0, 0, 0, 0.7)',
};

/**
 * Theme context interface
 */
interface ThemeContextType {
  themeMode: ThemeMode;
  activeTheme: 'light' | 'dark';
  colors: ThemeColors;
  setThemeMode: (mode: ThemeMode) => void;
  isDark: boolean;
}

/**
 * Create theme context
 */
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/**
 * Theme provider component
 */
interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [themeMode, setThemeMode] = useState<ThemeMode>('system');
  const [systemColorScheme, setSystemColorScheme] = useState<ColorSchemeName>(
    Appearance.getColorScheme()
  );

  /**
   * Listen to system color scheme changes
   */
  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      setSystemColorScheme(colorScheme);
    });

    return () => subscription?.remove();
  }, []);

  /**
   * Determine active theme based on mode and system preference
   */
  const activeTheme: 'light' | 'dark' = 
    themeMode === 'system' 
      ? systemColorScheme === 'dark' ? 'dark' : 'light'
      : themeMode as 'light' | 'dark';

  /**
   * Get current theme colors
   */
  const colors = activeTheme === 'dark' ? darkTheme : lightTheme;
  
  /**
   * Check if current theme is dark
   */
  const isDark = activeTheme === 'dark';

  const value: ThemeContextType = {
    themeMode,
    activeTheme,
    colors,
    setThemeMode,
    isDark,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

/**
 * Custom hook to use theme context
 */
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

/**
 * Helper function to create theme-aware styles
 */
export const createThemedStyles = <T extends Record<string, any>>(
  styleCreator: (colors: ThemeColors, isDark: boolean) => T
) => {
  return (colors: ThemeColors, isDark: boolean): T => styleCreator(colors, isDark);
};
