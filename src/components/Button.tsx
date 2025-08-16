import React, { useState } from 'react';
import { TouchableOpacity, Text, View, TouchableOpacityProps, Animated, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { useTheme } from '../contexts/ThemeContext';
import { Play, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Eye, RotateCcw, ArrowLeft as BackIcon } from 'lucide-react-native';

interface ButtonProps extends TouchableOpacityProps {
  title?: string;
  icon?: 'play' | 'up' | 'down' | 'left' | 'right' | 'eye' | 'rotate' | 'back';
  variant?: 'primary' | 'secondary' | 'playButton' | 'directional' | 'reveal';
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  icon,
  variant = 'primary',
  size = 'medium',
  className = '',
  style,
  onPress,
  ...props
}) => {
  const { colors, isDark } = useTheme();
  const [buttonScale] = useState(new Animated.Value(1));
  const [isPressed, setIsPressed] = useState(false);

  const renderIcon = () => {
    const iconSize = variant === 'reveal' ? 30 : variant === 'directional' ? 24 : size === 'small' ? 18 : size === 'large' ? 22 : 20;
    const iconColor = getIconColor();
    const strokeWidth = variant === 'directional' || variant === 'reveal' || icon === 'back' || icon === 'rotate' ? 3 : 2;

    switch (icon) {
      case 'play':
        return <Play size={iconSize} color={iconColor} fill={iconColor} strokeWidth={strokeWidth} />;
      case 'up':
        return <ArrowUp size={iconSize} color={iconColor} strokeWidth={strokeWidth} />;
      case 'down':
        return <ArrowDown size={iconSize} color={iconColor} strokeWidth={strokeWidth} />;
      case 'left':
        return <ArrowLeft size={iconSize} color={iconColor} strokeWidth={strokeWidth} />;
      case 'right':
        return <ArrowRight size={iconSize} color={iconColor} strokeWidth={strokeWidth} />;
      case 'eye':
        return <Eye size={iconSize} color={iconColor} strokeWidth={strokeWidth} />;
      case 'rotate':
        return <RotateCcw size={iconSize} color={iconColor} strokeWidth={strokeWidth} />;
      case 'back':
        return <BackIcon size={iconSize} color={iconColor} strokeWidth={strokeWidth} />;
      default:
        return null;
    }
  };

  const getIconColor = () => {
    if (variant === 'playButton') return '#FFFFFF';
    if (variant === 'secondary') return isDark ? '#FFFFFF' : '#000000';
    if (variant === 'directional') return '#FFFFFF';
    if (variant === 'reveal') return isDark ? '#FFE66D' : '#F57C00';
    return '#FFFFFF';
  };

  const handlePress = (event: any) => {
    if (variant === 'playButton') {
      Animated.sequence([
        Animated.timing(buttonScale, {
          toValue: 0.95,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(buttonScale, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start();

      setTimeout(() => {
        onPress?.(event);
      }, 150);
    } else {
      onPress?.(event);
    }
  };

  const createButtonStyle = () => {
    if (variant === 'playButton') {
      return {
        backgroundColor: '#FF8C42',
        borderWidth: 4,
        borderTopColor: '#FFB366',
        borderLeftColor: '#FFB366',
        borderRightColor: '#E6732A',
        borderBottomColor: '#E6732A',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      };
    }

    const themeStyles = {
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: isDark ? 0.3 : 0.15,
      shadowRadius: 6,
      elevation: 4,
    };

    if (variant === 'secondary') {
      return {
        ...themeStyles,
        backgroundColor: isDark ? 'rgba(0, 0, 0, 0.8)' : 'rgba(255, 255, 255, 0.95)',
        borderColor: isDark ? 'rgba(0, 0, 0, 0.8)' : 'rgba(255, 255, 255, 0.95)',
        borderWidth: isDark ? 0 : 2,
      };
    }

    if (variant === 'directional') {
      const borderColor = !isDark 
        ? (isPressed ? 'rgba(255, 255, 255, 0.8)' : 'rgba(255, 255, 255, 0.6)')
        : (isPressed ? 'rgba(255, 255, 255, 0.5)' : 'rgba(255, 255, 255, 0.3)');
      
      const fallbackBg = Platform.OS === 'android' 
        ? (isDark ? 'rgba(0, 0, 0, 0.5)' : 'rgba(255, 255, 255, 0.3)')
        : 'transparent';
      
      return {
        ...themeStyles,
        width: 50,
        height: 50,
        backgroundColor: Platform.OS === 'ios' ? 'transparent' : fallbackBg,
        borderRadius: 12,
        borderWidth: 1,
        borderColor,
        shadowOffset: { width: 0, height: isPressed ? 2 : 4 },
        shadowOpacity: isPressed ? 0.1 : 0.15,
        shadowRadius: isPressed ? 4 : 8,
        elevation: isPressed ? 3 : 6,
        transform: isPressed ? [{ scale: 0.95 }] : [{ scale: 1 }],
      };
    }

    if (variant === 'reveal') {
      const borderColor = isDark
        ? (isPressed ? 'rgba(255, 230, 109, 0.9)' : 'rgba(255, 230, 109, 0.7)')
        : (isPressed ? 'rgba(255, 193, 7, 1.0)' : 'rgba(255, 193, 7, 0.8)');
      
      const fallbackBg = Platform.OS === 'android'
        ? (isDark ? 'rgba(255, 230, 109, 0.2)' : 'rgba(255, 193, 7, 0.3)')
        : 'transparent';
      
      return {
        ...themeStyles,
        width: 60,
        height: 60,
        backgroundColor: Platform.OS === 'ios' ? 'transparent' : fallbackBg,
        borderRadius: 16,
        borderWidth: 2,
        borderColor,
        shadowColor: '#FFE66D',
        shadowOffset: { width: 0, height: isPressed ? 3 : 6 },
        shadowOpacity: isPressed ? 0.2 : 0.3,
        shadowRadius: isPressed ? 8 : 12,
        elevation: isPressed ? 6 : 8,
        transform: isPressed ? [{ scale: 0.95 }] : [{ scale: 1 }],
      };
    }

    const variantColors = {
      primary: colors.phoenixPrimary,
    };

    return {
      ...themeStyles,
      backgroundColor: variantColors.primary,
      borderColor: variantColors.primary,
    };
  };

  const createTextStyle = () => {
    if (variant === 'playButton') {
      return {
        color: 'white',
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
      };
    }

    if (variant === 'secondary') {
      return {
        color: isDark ? '#FFFFFF' : '#000000',
        fontWeight: 'bold' as const,
      };
    }

    if (variant === 'directional') {
      return {
        color: !isDark ? '#FFFFFF' : '#a7a7a7ff',
        fontWeight: 'bold' as const,
        fontSize: 20,
        textShadowColor: 'rgba(0, 0, 0, 0.5)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
      };
    }

    if (variant === 'reveal') {
      return {
        color: isDark ? '#FFE66D' : '#F57C00',
        fontWeight: 'bold' as const,
        fontSize: 24,
        textShadowColor: 'rgba(0, 0, 0, 0.7)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
      };
    }

    return {
      color: '#FFFFFF',
      fontWeight: 'bold' as const,
    };
  };

  if (variant === 'playButton') {
    return (
      <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
        <TouchableOpacity
          className="rounded-full px-6 py-4 flex-row items-center min-w-[200px] relative"
          style={createButtonStyle()}
          activeOpacity={0.9}
          onPress={handlePress}
          {...props}
        >
          <View className="absolute left-2 w-10 h-10 rounded-full bg-white items-center justify-center border-2" 
                style={{ borderColor: '#FFB366' }}>
            <Play size={22} color="#FF8C42" fill="#FF8C42" strokeWidth={2} />
          </View>
          
          <View className="flex-1 items-center pl-12">
            <Text className="text-lg font-black text-white text-center ml-[-20px]" 
                  style={createTextStyle()}>
              {title}
            </Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  }

  return (
    <View className="relative">
      {(variant === 'directional' || variant === 'reveal') && Platform.OS === 'ios' && (
        <BlurView
          intensity={15}
          tint={isDark ? 'dark' : 'light'}
          style={[
            {
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              borderRadius: 12,
            },
            variant === 'directional' && { width: 50, height: 50, borderRadius: 12 },
            variant === 'reveal' && { width: 60, height: 60, borderRadius: 16 },
          ]}
        />
      )}
      
      <TouchableOpacity
        style={[
          {
            borderRadius: 12,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 2,
          },
          createButtonStyle(),
          size === 'small' && { paddingHorizontal: 16, paddingVertical: 8, minHeight: 36 },
          size === 'medium' && { paddingHorizontal: 24, paddingVertical: 12, minHeight: 44 },
          size === 'large' && { paddingHorizontal: 32, paddingVertical: 16, minHeight: 52 },
          (variant === 'directional' || variant === 'reveal') && { 
            paddingHorizontal: 0, 
            paddingVertical: 0, 
            minHeight: 'auto' 
          },
          style
        ]}
        activeOpacity={0.8}
        onPress={handlePress}
        onPressIn={() => (variant === 'directional' || variant === 'reveal') && setIsPressed(true)}
        onPressOut={() => (variant === 'directional' || variant === 'reveal') && setIsPressed(false)}
        {...props}
      >
        {icon ? renderIcon() : (
          <Text style={[
            createTextStyle(),
            { textAlign: 'center', fontWeight: 'bold' },
            size === 'small' && { fontSize: 14 },
            size === 'medium' && { fontSize: 16 },
            size === 'large' && { fontSize: 18 },
          ]}>
            {title}
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
};
