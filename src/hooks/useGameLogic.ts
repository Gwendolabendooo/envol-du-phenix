import { useState, useCallback, useEffect } from 'react';
import { GameState, GameConfig, Position, Direction, DEFAULT_GAME_CONFIG } from '../types/game';

/**
 * Custom hook for managing Phoenix game logic
 * Handles pawn movement, cell revelation, and win condition checking
 */
export const useGameLogic = (config: GameConfig = DEFAULT_GAME_CONFIG) => {
  // Initialize game state with starting configuration
  const [gameState, setGameState] = useState<GameState>({
    pawnPosition: { ...config.initialPawnPosition },
    config,
    revealedCells: [],
    isGameWon: false,
  });

  // Check if all cells have been revealed (win condition)
  const checkWinCondition = useCallback((revealedCells: Position[], config: GameConfig): boolean => {
    const totalCells = config.gridWidth * config.gridHeight;
    return revealedCells.length === totalCells;
  }, []);

  // Monitor win condition whenever revealed cells change
  useEffect(() => {
    const isWon = checkWinCondition(gameState.revealedCells, gameState.config);
    if (isWon && !gameState.isGameWon) {
      setGameState(prevState => ({
        ...prevState,
        isGameWon: true,
      }));
    }
  }, [gameState.revealedCells, gameState.config, gameState.isGameWon, checkWinCondition]);

  // Calculate new position based on directional movement with grid wrapping
  const calculateDirectionalPosition = useCallback((currentPos: Position, direction: Direction): Position => {
    const { x, y } = currentPos;
    const { gridWidth, gridHeight } = gameState.config;

    switch (direction) {
      case 'up':
        return { x, y: y === 0 ? gridHeight - 1 : y - 1 }; // Wrap to bottom edge
      case 'down':
        return { x, y: y === gridHeight - 1 ? 0 : y + 1 }; // Wrap to top edge
      case 'left':
        return { x: x === 0 ? gridWidth - 1 : x - 1, y }; // Wrap to right edge
      case 'right':
        return { x: x === gridWidth - 1 ? 0 : x + 1, y }; // Wrap to left edge
      default:
        return currentPos;
    }
  }, [gameState.config]);

  // Move pawn either directionally or sequentially (legacy mode)
  const movePawn = useCallback((direction?: Direction) => {
    setGameState(prevState => {
      let newPosition: Position;
      
      if (direction) {
        // Directional movement with grid wrapping
        newPosition = calculateDirectionalPosition(prevState.pawnPosition, direction);
        
        return {
          ...prevState,
          pawnPosition: newPosition,
        };
      } else {
        // Sequential movement (left-to-right, top-to-bottom pattern)
        const { x, y } = prevState.pawnPosition;
        const { gridWidth, gridHeight } = prevState.config;
        
        if (x < gridWidth - 1) {
          newPosition = { x: x + 1, y }; // Move right
        } else if (y < gridHeight - 1) {
          newPosition = { x: 0, y: y + 1 }; // Next row, first column
        } else {
          newPosition = { x: 0, y: 0 }; // Wrap to start
        }
        
        return {
          ...prevState,
          pawnPosition: newPosition,
        };
      }
    });
  }, [calculateDirectionalPosition]);

  // Reset game to initial state
  const resetGame = useCallback(() => {
    setGameState({
      pawnPosition: { ...config.initialPawnPosition },
      config,
      revealedCells: [],
      isGameWon: false,
    });
  }, [config]);

  // Reveal the cell at current pawn position
  const revealCurrentCell = useCallback(() => {
    setGameState(prevState => {
      const currentPos = prevState.pawnPosition;
      
      // Check if current cell is already revealed to avoid duplicates
      const isAlreadyRevealed = prevState.revealedCells.some(
        cell => cell.x === currentPos.x && cell.y === currentPos.y
      );
      
      if (isAlreadyRevealed) {
        return prevState; // No change if already revealed
      }
      
      // Add current position to revealed cells
      return {
        ...prevState,
        revealedCells: [...prevState.revealedCells, { ...currentPos }],
      };
    });
  }, []);

  // Return game state and control functions
  return {
    gameState,
    movePawn,
    resetGame,
    revealCurrentCell,
  };
};
