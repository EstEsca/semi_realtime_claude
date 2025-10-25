import { GameMap } from '../world/Map';
import { Player } from '../entities/Player';
import { TimeManager } from './TimeManager';
import { InputHandler } from './InputHandler';
import { Direction, GameState } from '../types';

/**
 * 메인 게임 엔진
 */
export class Game {
  private map: GameMap;
  private player: Player;
  private timeManager: TimeManager;
  private inputHandler: InputHandler;
  private state: GameState;
  private updateCallback?: () => void;

  constructor(mapWidth: number = 20, mapHeight: number = 15) {
    // 맵 생성
    this.map = new GameMap(mapWidth, mapHeight);

    // 플레이어 생성 (중앙에 배치)
    const startX = Math.floor(mapWidth / 2);
    const startY = Math.floor(mapHeight / 2);
    this.player = new Player({ x: startX, y: startY });

    // 시스템 초기화
    this.timeManager = new TimeManager();
    this.inputHandler = new InputHandler();

    // 게임 상태
    this.state = {
      gameTime: 0,
      isPaused: false,
    };
  }

  /**
   * 게임 초기화
   */
  initialize(): void {
    this.inputHandler.attachListeners();
  }

  /**
   * 게임 정리
   */
  cleanup(): void {
    this.inputHandler.detachListeners();
  }

  /**
   * 업데이트 콜백 설정 (React 상태 업데이트용)
   */
  setUpdateCallback(callback: () => void): void {
    this.updateCallback = callback;
  }

  /**
   * 플레이어 액션 처리 (외부에서 호출)
   */
  processPlayerAction(direction: Direction): boolean {
    if (this.state.isPaused) {
      return false;
    }

    // 다음 위치 계산
    const nextPos = this.player.getNextPosition(direction);

    // 이동 가능한지 확인
    if (!this.map.isWalkable(nextPos)) {
      return false;
    }

    // 이동 액션 생성 및 실행
    const moveAction = this.player.createMoveAction(direction);
    this.player.move(direction);

    // 시간 진행
    this.timeManager.executeAction(moveAction);
    this.state.gameTime = this.timeManager.getGameTime();

    // UI 업데이트 트리거
    if (this.updateCallback) {
      this.updateCallback();
    }

    return true;
  }

  /**
   * 게임 상태 반환
   */
  getState(): GameState {
    return { ...this.state };
  }

  /**
   * 플레이어 반환
   */
  getPlayer(): Player {
    return this.player;
  }

  /**
   * 맵 반환
   */
  getMap(): GameMap {
    return this.map;
  }

  /**
   * 포맷팅된 게임 시간 반환
   */
  getFormattedTime(): string {
    return this.timeManager.getFormattedTime();
  }

  /**
   * 일시정지 토글
   */
  togglePause(): void {
    this.state.isPaused = !this.state.isPaused;
  }
}
