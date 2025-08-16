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
  const rotationAnimation = React.useRef(new Animated.Value(0)).current;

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
            toValue: 1.15,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnimation, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      );
      
      const rotation = Animated.loop(
        Animated.timing(rotationAnimation, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: true,
        })
      );

      pulse.start();
      rotation.start();
      
      return () => {
        pulse.stop();
        rotation.stop();
      };
    } else {
      Animated.timing(pulseAnimation, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
      
      rotationAnimation.setValue(0);
    }
  }, [animated, pulseAnimation, rotationAnimation]);

  return (
    <View className="relative">
      <Animated.View 
        style={[
          {
            position: 'absolute',
            width: 55,
            height: 55,
            borderRadius: 27.5,
            borderWidth: 2,
            borderColor: '#FF8C42',
            opacity: 0.6,
            backgroundColor: 'transparent',
          },
          {
            transform: [
              { scale: pulseAnimation },
              { 
                rotate: rotationAnimation.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0deg', '360deg'],
                })
              },
            ],
            opacity: animated ? 0.6 : 0.3,
          },
        ]}
      />

      <Animated.View 
        className="w-12 h-12 rounded-full items-center justify-center"
        style={[
          {
            backgroundColor: '#FF6B35',
            borderWidth: 3,
            borderTopColor: '#FFE66D',
            borderLeftColor: '#FFE66D',
            borderRightColor: '#E6732A',
            borderBottomColor: '#E6732A',
            shadowColor: '#FF6B35',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.4,
            shadowRadius: 8,
            elevation: 8,
          },
          {
            transform: [
              { scale: scaleAnimation },
              { scale: pulseAnimation },
            ],
          },
        ]}
        accessibilityLabel={`Phoenix at position ${position.x}, ${position.y}`}
        accessibilityRole="image"
        accessibilityHint="Game piece representing the phoenix"
      >
        <View className="absolute w-8 h-8 rounded-full opacity-30" 
              style={{ backgroundColor: '#FFE66D' }} />
        
        <Text className="text-white text-2xl font-bold"
              style={{
                textShadowColor: 'rgba(0, 0, 0, 0.5)',
                textShadowOffset: { width: 1, height: 2 },
                textShadowRadius: 3,
              }}>
          🦅
        </Text>
      </Animated.View>

      {animated && (
        <>
          <Animated.View
            className="absolute top-[-5px] left-[-5px] w-3 h-3 rounded-full"
            style={{
              backgroundColor: '#FFE66D',
              opacity: pulseAnimation,
            }}
          />
          <Animated.View
            className="absolute bottom-[-5px] right-[-5px] w-2 h-2 rounded-full"
            style={{
              backgroundColor: '#FF8C42',
              opacity: pulseAnimation,
            }}
          />
        </>
      )}
    </View>
  );
};
