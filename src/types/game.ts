/**
 * Core game types for the Phoenix Rising application
 * These types define the structure for game state and grid management
 */

// Represents a 2D position on the game grid
export interface Position {
  x: number;
  y: number;
}

// Defines the direction of pawn movement
export type Direction = 'up' | 'down' | 'left' | 'right';

// Game configuration - easy to modify for different grid sizes
export interface GameConfig {
  gridWidth: number;
  gridHeight: number;
  initialPawnPosition: Position;
}

// Current state of the game
export interface GameState {
  pawnPosition: Position;
  config: GameConfig;
  revealedCells: Position[]; // Cases révélées (sans filtre)
  isGameWon: boolean; // Indique si le puzzle est complètement révélé
}

// Props for game-related components
export interface GameProps {
  gameState: GameState;
  onMove: () => void;
}

// Default game configuration - modify here to change grid size
export const DEFAULT_GAME_CONFIG: GameConfig = {
  gridWidth: 3,
  gridHeight: 3,
  initialPawnPosition: { x: 0, y: 0 }
};