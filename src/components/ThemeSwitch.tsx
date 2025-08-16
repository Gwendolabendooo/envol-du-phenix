import React, { useEffect } from 'react';
import { View, TouchableOpacity, Animated } from 'react-native';
import { Sun, Moon } from 'lucide-react-native';
import { useTheme } from '../contexts/ThemeContext';

interface ThemeSwitchProps {
  className?: string;
}

export const ThemeSwitch: React.FC<ThemeSwitchProps> = () => {
  const { setThemeMode, isDark, colors } = useTheme();
  
  const [switchAnimation] = React.useState(new Animated.Value(isDark ? 1 : 0));
  const [scaleAnimation] = React.useState(new Animated.Value(1));

  useEffect(() => {
    Animated.timing(switchAnimation, {
      toValue: isDark ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isDark, switchAnimation]);

  const handleToggle = () => {
    Animated.sequence([
      Animated.timing(scaleAnimation, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnimation, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    setThemeMode(isDark ? 'light' : 'dark');
  };

  const thumbTranslateX = switchAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 32],
  });

  return (
    <View className="items-center">
      <TouchableOpacity
        onPress={handleToggle}
        activeOpacity={0.8}
        style={{
          shadowColor: colors.shadow,
          shadowOffset: { width: 0, height: 3 },
          shadowOpacity: 0.2,
          shadowRadius: 6,
          elevation: 6,
        }}
      >
        <Animated.View
          className="w-16 h-8 rounded-2xl p-0.5 justify-center relative border"
          style={[
            {
              backgroundColor: isDark ? '#4A5568' : '#E2E8F0',
              borderColor: isDark ? '#2D3748' : '#CBD5E0',
              transform: [{ scale: scaleAnimation }],
            }
          ]}
        >
          <View className="absolute left-1.5 top-1.5 w-5 h-5 items-center justify-center">
            <Sun
              size={14}
              color={isDark ? '#94A3B8' : '#FFA500'}
              fill={isDark ? 'transparent' : '#FFA500'}
            />
          </View>

          <View className="absolute right-1.5 top-1.5 w-5 h-5 items-center justify-center">
            <Moon
              size={14}
              color={isDark ? '#60A5FA' : '#94A3B8'}
              fill={isDark ? '#60A5FA' : 'transparent'}
            />
          </View>

          <Animated.View
            className="w-6 h-6 rounded-full border"
            style={{
              backgroundColor: isDark ? '#2D3748' : '#FFFFFF',
              borderColor: isDark ? '#4A5568' : '#E2E8F0',
              shadowColor: colors.shadow,
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.3,
              shadowRadius: 3,
              elevation: 4,
              transform: [{ translateX: thumbTranslateX }],
            }}
          />
        </Animated.View>
      </TouchableOpacity>
    </View>
  );
};
