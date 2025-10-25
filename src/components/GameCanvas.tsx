import { useEffect, useRef } from 'react';
import { Game } from '../engine/Game';
import { Renderer } from '../engine/Renderer';

interface GameCanvasProps {
  game: Game;
  onRender?: () => void;
}

/**
 * 게임 Canvas를 렌더링하는 컴포넌트
 */
export function GameCanvas({ game, onRender }: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<Renderer | null>(null);

  // Canvas 초기화 및 렌더링
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Renderer 생성
    if (!rendererRef.current) {
      rendererRef.current = new Renderer(canvas, 32);
      const map = game.getMap();
      rendererRef.current.setCanvasSize(map.width, map.height);
    }

    // 렌더링
    const renderer = rendererRef.current;
    const map = game.getMap();
    const player = game.getPlayer();
    renderer.render(map, player);

    if (onRender) {
      onRender();
    }
  }, [game, onRender]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        border: '2px solid #666',
        display: 'block',
        margin: '0 auto',
      }}
    />
  );
}
