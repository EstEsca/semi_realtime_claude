// 좌표 타입
export interface Position {
  x: number;
  y: number;
}

// 타일 타입
export enum TileType {
  FLOOR = 'floor',
  WALL = 'wall',
}

// 액션 타입 - 각 액션은 시간 비용을 가짐
export enum ActionType {
  MOVE = 'move',
  WAIT = 'wait',
}

// 액션 인터페이스
export interface Action {
  type: ActionType;
  timeCost: number; // 밀리초 단위
  data?: unknown;
}

// 방향
export enum Direction {
  UP = 'up',
  DOWN = 'down',
  LEFT = 'left',
  RIGHT = 'right',
}

// 엔티티 기본 속성
export interface EntityStats {
  hp: number;
  maxHp: number;
}

// 게임 상태
export interface GameState {
  gameTime: number; // 게임 내 경과 시간 (ms)
  isPaused: boolean;
}
