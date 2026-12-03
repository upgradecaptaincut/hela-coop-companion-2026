/**
 * Shared data shapes for the Hela co-op companion.
 * The shapes match the JSON served by the Python backend.
 */

export interface Puzzle {
  id: string;
  name: string;
  items_needed: string[];
  backpack_trick: string;
  solution_notes: string;
}

export interface Collectible {
  id: string;
  name: string;
  area: string;
  hint: string;
  found: boolean;
}

export interface Role {
  name: string;
  description: string;
  best_for: string;
}
