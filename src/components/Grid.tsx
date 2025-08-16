import React from 'react';
import { View, Animated } from 'react-native';
import { Cell } from './Cell';
import { Pawn } from './Pawn';
import { GameState } from '../types/game';

interface GridProps {
  gameState: GameState;
  fusionProgress?: Animated.Value;
  convergenceProgress?: Animated.Value;
}

export const Grid: React.FC<GridProps> = ({ gameState, fusionProgress, convergenceProgress }) => {
  const { config, pawnPosition, revealedCells, isGameWon } = gameState;

  const isCellRevealed = (position: { x: number; y: number }): boolean => {
    return revealedCells.some(cell => cell.x === position.x && cell.y === position.y);
  };

  const animatedMargin = fusionProgress?.interpolate({
    inputRange: [0, 1],
    outputRange: [4, 0],
  }) || 0;

  const animatedBorderRadius = fusionProgress?.interpolate({
    inputRange: [0, 1],
    outputRange: [12, 0],
  }) || (isGameWon ? 0 : 12);

  const renderRow = (rowIndex: number) => {
    const cells = [];
    
    for (let colIndex = 0; colIndex < config.gridWidth; colIndex++) {
      const position = { x: colIndex, y: rowIndex };
      const isOccupied = pawnPosition.x === colIndex && pawnPosition.y === rowIndex;
      const isRevealed = isCellRevealed(position);
      
      cells.push(
        <Animated.View 
          key={`cell-${colIndex}-${rowIndex}`} 
          className="relative"
          style={{
            margin: isGameWon ? animatedMargin : 4,
          }}
        >
          <Animated.View
            className="w-20 h-20 items-center justify-center overflow-hidden"
            style={{
              borderRadius: isGameWon ? animatedBorderRadius : 12,
            }}
          >
            <Cell 
              isOccupied={isOccupied}
              position={position}
              isRevealed={isRevealed}
              isGameWon={isGameWon}
              animatedBorderRadius={animatedBorderRadius}
              convergenceProgress={convergenceProgress}
              cellSize={80}
            />
          </Animated.View>
          {isOccupied && !isGameWon && (
            <View className="absolute inset-0 items-center justify-center z-10">
              <Pawn position={pawnPosition} animated />
            </View>
          )}
        </Animated.View>
      );
    }
    
    return (
      <View key={`row-${rowIndex}`} className="flex-row">
        {cells}
      </View>
    );
  };

  const renderGrid = () => {
    const rows = [];
    
    for (let rowIndex = 0; rowIndex < config.gridHeight; rowIndex++) {
      rows.push(renderRow(rowIndex));
    }
    
    return rows;
  };

  return (
    <View 
      accessibilityLabel={`Game grid, ${config.gridWidth} by ${config.gridHeight} cells`}
    >
      {renderGrid()}
    </View>
  );
};
