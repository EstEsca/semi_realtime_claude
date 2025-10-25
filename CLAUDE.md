# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A web-based roguelike game with a semi-realtime action system built with TypeScript, React, and Vite. The game features an action-based time system where time only progresses when the player performs actions, with each action having a time cost (e.g., movement = 100ms).

## Commands

```bash
# Development
npm install          # Install dependencies
npm run dev          # Start dev server (http://localhost:3000)
npm run build        # Build for production
npm run preview      # Preview production build

# Linting
npm run lint         # Run ESLint
```

## Architecture

### Core Systems (`src/engine/`)

- **Game.ts** - Main game loop and state management. Coordinates all systems and processes player actions.
- **TimeManager.ts** - Semi-realtime time system. Advances game time based on action costs.
- **InputHandler.ts** - Keyboard input processing (WASD + Arrow keys).
- **Renderer.ts** - Canvas rendering system. Draws tiles and entities.

### Game Entities (`src/entities/`)

- **Entity.ts** - Base class for all game entities (player, enemies, etc.).
- **Player.ts** - Player entity with movement actions and time costs.

### World (`src/world/`)

- **Map.ts** - Dungeon map with collision detection and walkability checks.
- **Tile.ts** - Tile definitions (Floor, Wall).

### React Layer (`src/components/`)

- **GameCanvas.tsx** - Canvas component that renders the game.
- **GameUI.tsx** - Displays game state (HP, time, position).
- **App.tsx** - Main React component that integrates everything.

## Code Organization Guidelines

- **300-line rule**: If a file exceeds 300 lines, split it into separate modules
- **Type safety**: All types defined in `src/types/index.ts`
- **Action system**: All player actions must return an `Action` object with a `timeCost`

## Adding New Features

When adding enemies, combat, items, or other features:

1. Define types in `src/types/index.ts`
2. Create entity classes in `src/entities/` (extend Entity base class)
3. Add action types with time costs
4. Update Game.ts to process new actions
5. Update Renderer.ts for visual representation
6. Keep UI updates in React components

## Key Implementation Details

- **Semi-realtime system**: Time advances via `TimeManager.executeAction(action)`
- **Movement validation**: Check `Map.isWalkable(position)` before moving
- **Rendering**: 32px tiles on Canvas, colors defined in Renderer
- **Input**: Uses both WASD and arrow keys for accessibility
