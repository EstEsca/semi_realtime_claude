# Semi-Realtime Roguelike

A web-based roguelike game with a semi-realtime action system. Each player action costs time, creating a unique turn-based mechanic where time flows only when you act.

## Features

- Semi-realtime action system: Time progresses based on action costs
- Grid-based dungeon with Canvas rendering
- Keyboard controls (WASD or Arrow keys)
- TypeScript for type safety
- React for UI management

## Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Usage

1. Start the development server with `npm run dev`
2. Open http://localhost:3000 in your browser
3. Use WASD or Arrow keys to move your character
4. Each movement costs 100ms of game time

## Architecture

- `src/engine/` - Core game systems (Game, TimeManager, InputHandler, Renderer)
- `src/entities/` - Game entities (Player, Entity base class)
- `src/world/` - Map and Tile systems
- `src/components/` - React components (GameCanvas, GameUI)
- `src/types/` - TypeScript type definitions
