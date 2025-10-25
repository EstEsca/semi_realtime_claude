import { useEffect, useState, useCallback, useRef } from 'react';
import { Game } from './engine/Game';
import { GameCanvas } from './components/GameCanvas';
import { GameUI } from './components/GameUI';
import { Direction } from './types';

function App() {
  const [game] = useState(() => new Game(20, 15));
  const [, setUpdateTrigger] = useState(0);
  const animationFrameRef = useRef<number>();

  // 게임 업데이트 트리거
  const triggerUpdate = useCallback(() => {
    setUpdateTrigger((prev) => prev + 1);
  }, []);

  // 게임 초기화
  useEffect(() => {
    game.initialize();
    game.setUpdateCallback(triggerUpdate);

    return () => {
      game.cleanup();
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [game, triggerUpdate]);

  // 키보드 입력 처리
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // 방향키 매핑
      const keyToDirection: Record<string, Direction> = {
        ArrowUp: Direction.UP,
        ArrowDown: Direction.DOWN,
        ArrowLeft: Direction.LEFT,
        ArrowRight: Direction.RIGHT,
        w: Direction.UP,
        s: Direction.DOWN,
        a: Direction.LEFT,
        d: Direction.RIGHT,
        W: Direction.UP,
        S: Direction.DOWN,
        A: Direction.LEFT,
        D: Direction.RIGHT,
      };

      const direction = keyToDirection[event.key];
      if (direction) {
        event.preventDefault();
        game.processPlayerAction(direction);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [game]);

  const player = game.getPlayer();
  const formattedTime = game.getFormattedTime();

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#1a1a1a',
      padding: '20px',
    }}>
      <h1 style={{
        textAlign: 'center',
        color: '#fff',
        fontFamily: 'monospace',
        marginBottom: '20px',
      }}>
        Semi-Realtime Roguelike
      </h1>

      <GameUI player={player} gameTime={formattedTime} />
      <GameCanvas game={game} onRender={triggerUpdate} />
    </div>
  );
}

export default App;
