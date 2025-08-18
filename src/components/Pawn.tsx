import React, { useEffect } from 'react';
import { View, Text, ViewStyle, TextStyle, Animated } from 'react-native';
import { Position } from '../types/game';

interface PawnProps {
  position: Position;
  animated?: boolean;
}

export const Pawn: React.FC<PawnProps> = ({ position, animated = false }) => {
  const scaleAnimation = React.useRef(new Animated.Value(0)).current;
  const pulseAnimation = React.useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.spring(scaleAnimation, {
      toValue: 1,
      tension: 150,
      friction: 8,
      useNativeDriver: true,
    }).start();
  }, [scaleAnimation]);

  useEffect(() => {
    if (animated) {
      const pulse = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnimation, {
            toValue: 1.1,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnimation, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
        ])
      );
      
      pulse.start();
      return () => pulse.stop();
    }
  }, [animated, pulseAnimation]);

  return (
    <Animated.View 
      className="w-12 h-12 rounded-full items-center justify-center"
      style={[
        {
          backgroundColor: '#FF6B35',
          borderWidth: 2,
          borderColor: '#FFE66D',
          shadowColor: '#FF6B35',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.3,
          shadowRadius: 4,
          elevation: 4,
        },
        {
          transform: [
            { scale: scaleAnimation },
            { scale: animated ? pulseAnimation : 1 },
          ],
        },
      ]}
      accessibilityLabel={`Phoenix at position ${position.x}, ${position.y}`}
      accessibilityRole="image"
      accessibilityHint="Game piece representing the phoenix"
    >
      <Text className="text-white text-2xl"
            style={{
              textShadowColor: 'rgba(0, 0, 0, 0.5)',
              textShadowOffset: { width: 1, height: 1 },
              textShadowRadius: 2,
            }}>
        🦅
      </Text>
    </Animated.View>
  );
};
