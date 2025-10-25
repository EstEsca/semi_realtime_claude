import { Player } from '../entities/Player';

interface GameUIProps {
  player: Player;
  gameTime: string;
}

/**
 * 게임 상태 UI를 표시하는 컴포넌트
 */
export function GameUI({ player, gameTime }: GameUIProps) {
  return (
    <div style={{
      maxWidth: '640px',
      margin: '20px auto',
      padding: '20px',
      backgroundColor: '#2a2a2a',
      borderRadius: '8px',
      color: '#fff',
      fontFamily: 'monospace',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
        <div>
          <strong>HP:</strong> {player.stats.hp} / {player.stats.maxHp}
        </div>
        <div>
          <strong>Game Time:</strong> {gameTime}
        </div>
      </div>
      <div style={{ marginBottom: '10px' }}>
        <strong>Position:</strong> ({player.position.x}, {player.position.y})
      </div>
      <div style={{ fontSize: '12px', color: '#aaa' }}>
        <div>Controls: WASD or Arrow Keys to move</div>
        <div>Each movement costs 100ms of game time</div>
      </div>
    </div>
  );
}
