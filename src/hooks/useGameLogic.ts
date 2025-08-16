import { useState, useCallback, useEffect } from 'react';
import { GameState, GameConfig, Position, Direction, DEFAULT_GAME_CONFIG } from '../types/game';

export const useGameLogic = (config: GameConfig = DEFAULT_GAME_CONFIG) => {
  const [gameState, setGameState] = useState<GameState>({
    pawnPosition: { ...config.initialPawnPosition },
    config,
    revealedCells: [],
    isGameWon: false,
  });

  const checkWinCondition = useCallback((revealedCells: Position[], config: GameConfig): boolean => {
    const totalCells = config.gridWidth * config.gridHeight;
    return revealedCells.length === totalCells;
  }, []);

  useEffect(() => {
    const isWon = checkWinCondition(gameState.revealedCells, gameState.config);
    if (isWon && !gameState.isGameWon) {
      setGameState(prevState => ({
        ...prevState,
        isGameWon: true,
      }));
    }
  }, [gameState.revealedCells, gameState.config, gameState.isGameWon, checkWinCondition]);

  const calculateDirectionalPosition = useCallback((currentPos: Position, direction: Direction): Position => {
    const { x, y } = currentPos;
    const { gridWidth, gridHeight } = gameState.config;

    switch (direction) {
      case 'up':
        return { x, y: y === 0 ? gridHeight - 1 : y - 1 };
      case 'down':
        return { x, y: y === gridHeight - 1 ? 0 : y + 1 };
      case 'left':
        return { x: x === 0 ? gridWidth - 1 : x - 1, y };
      case 'right':
        return { x: x === gridWidth - 1 ? 0 : x + 1, y };
      default:
        return currentPos;
    }
  }, [gameState.config]);

  const movePawn = useCallback((direction?: Direction) => {
    setGameState(prevState => {
      let newPosition: Position;
      
      if (direction) {
        newPosition = calculateDirectionalPosition(prevState.pawnPosition, direction);
        
        return {
          ...prevState,
          pawnPosition: newPosition,
        };
      } else {
        const { x, y } = prevState.pawnPosition;
        const { gridWidth, gridHeight } = prevState.config;
        
        if (x < gridWidth - 1) {
          newPosition = { x: x + 1, y };
        } else if (y < gridHeight - 1) {
          newPosition = { x: 0, y: y + 1 };
        } else {
          newPosition = { x: 0, y: 0 };
        }
        
        return {
          ...prevState,
          pawnPosition: newPosition,
        };
      }
    });
  }, [calculateDirectionalPosition]);

  const resetGame = useCallback(() => {
    setGameState({
      pawnPosition: { ...config.initialPawnPosition },
      config,
      revealedCells: [],
      isGameWon: false,
    });
  }, [config]);

  const revealCurrentCell = useCallback(() => {
    setGameState(prevState => {
      const currentPos = prevState.pawnPosition;
      
      const isAlreadyRevealed = prevState.revealedCells.some(
        cell => cell.x === currentPos.x && cell.y === currentPos.y
      );
      
      if (isAlreadyRevealed) {
        return prevState;
      }
      
      return {
        ...prevState,
        revealedCells: [...prevState.revealedCells, { ...currentPos }],
      };
    });
  }, []);

  return {
    gameState,
    movePawn,
    resetGame,
    revealCurrentCell,
  };
};
