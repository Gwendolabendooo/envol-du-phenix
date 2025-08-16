import React from 'react';
import { ImageSourcePropType, Animated } from 'react-native';

const puzzleImages: ImageSourcePropType[] = [
  require('../../assets/puzzle/1.jpg'),
  require('../../assets/puzzle/2.jpg'),
  require('../../assets/puzzle/3.jpg'),
  require('../../assets/puzzle/4.jpg'),
  require('../../assets/puzzle/5.jpg'),
  require('../../assets/puzzle/6.jpg'),
  require('../../assets/puzzle/7.jpg'),
  require('../../assets/puzzle/8.jpg'),
  require('../../assets/puzzle/9.jpg'),
];

interface CellProps {
  isOccupied: boolean;
  position: { x: number; y: number };
  isRevealed: boolean;
  isGameWon: boolean;
  animatedBorderRadius?: any;
  convergenceProgress?: Animated.Value;
  cellSize?: number;
}

export const Cell: React.FC<CellProps> = ({ 
  isOccupied, 
  position, 
  isRevealed, 
  isGameWon, 
  animatedBorderRadius,
  convergenceProgress,
  cellSize = 80
}) => {
  const getImageIndex = (pos: { x: number; y: number }): number => {
    return pos.y * 3 + pos.x;
  };

  const imageIndex = getImageIndex(position);
  const puzzleImage = puzzleImages[imageIndex];
  const shouldShowImage = isRevealed || isGameWon;

  const centerPosition = { x: 1, y: 1 };
  const deltaX = (centerPosition.x - position.x) * cellSize;
  const deltaY = (centerPosition.y - position.y) * cellSize;
  
  const distanceFromCenter = Math.sqrt(Math.pow(position.x - 1, 2) + Math.pow(position.y - 1, 2));
  const delay = distanceFromCenter * 0.05;
  
  const translateX = convergenceProgress ? convergenceProgress.interpolate({
    inputRange: [0, 0.2 + delay, 0.6 + delay, 1],
    outputRange: [0, deltaX * 1.1, deltaX * 0.9, 0],
    extrapolate: 'clamp',
  }) : 0;

  const translateY = convergenceProgress ? convergenceProgress.interpolate({
    inputRange: [0, 0.2 + delay, 0.6 + delay, 1],
    outputRange: [0, deltaY * 1.1, deltaY * 0.9, 0],
    extrapolate: 'clamp',
  }) : 0;

  const rotation = convergenceProgress ? convergenceProgress.interpolate({
    inputRange: [0, 0.3 + delay, 0.7 + delay, 1],
    outputRange: ['0deg', '120deg', '240deg', '360deg'],
    extrapolate: 'clamp',
  }) : '0deg';

  const scale = convergenceProgress ? convergenceProgress.interpolate({
    inputRange: [0, 0.15 + delay, 0.4 + delay, 0.7 + delay, 1],
    outputRange: [1, 1.2, 0.6, 1.05, 1],
    extrapolate: 'clamp',
  }) : 1;
  
  const opacity = convergenceProgress ? convergenceProgress.interpolate({
    inputRange: [0, 0.2 + delay, 0.4 + delay, 0.6 + delay, 1],
    outputRange: [1, 0.9, 0.5, 0.95, 1],
    extrapolate: 'clamp',
  }) : 1;
  
  const skewX = convergenceProgress ? convergenceProgress.interpolate({
    inputRange: [0, 0.3 + delay, 0.7 + delay, 1],
    outputRange: ['0deg', '8deg', '-5deg', '0deg'],
    extrapolate: 'clamp',
  }) : '0deg';

  return (
    <Animated.View 
      className="flex-1 w-full h-full"
      style={{ 
        opacity,
        transform: [
          { translateX },
          { translateY },
          { scale },
          { rotate: rotation },
          { skewX },
        ]
      }}
      accessibilityLabel={`Grid cell at position ${position.x}, ${position.y}${isOccupied ? ', contains phoenix' : ', puzzle piece'}${shouldShowImage ? ', revealed' : ', hidden'}`}
      accessibilityRole="button"
      accessibilityHint={isOccupied ? "This cell contains the phoenix" : "Puzzle piece"}
    >
      <Animated.Image 
        source={puzzleImage}
        className="w-full h-full"
        style={{
          borderRadius: isGameWon ? animatedBorderRadius : 12,
        }}
        resizeMode="cover"
      />
      
      {!shouldShowImage && (
        <Animated.View 
          className="absolute inset-0"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            borderRadius: isGameWon ? animatedBorderRadius : 12,
          }}
        />
      )}
      
      {isOccupied && !isGameWon && (
        <Animated.View 
          className="absolute inset-0 rounded-xl"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
          }}
        />
      )}
    </Animated.View>
  );
};
