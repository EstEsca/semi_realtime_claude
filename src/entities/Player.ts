import { Position, EntityStats, Direction, Action, ActionType } from '../types';
import { Entity } from './Entity';

/**
 * 플레이어 클래스
 */
export class Player extends Entity {
  // 이동에 걸리는 시간 (ms)
  private readonly moveTimeCost: number = 100;

  constructor(position: Position) {
    const stats: EntityStats = {
      hp: 100,
      maxHp: 100,
    };
    super(position, stats);
  }

  /**
   * 방향으로 이동 시도
   * @param direction 이동할 방향
   * @returns 이동 액션
   */
  createMoveAction(direction: Direction): Action {
    return {
      type: ActionType.MOVE,
      timeCost: this.moveTimeCost,
      data: { direction },
    };
  }

  /**
   * 방향에 따른 다음 위치 계산
   */
  getNextPosition(direction: Direction): Position {
    const { x, y } = this.position;

    switch (direction) {
      case Direction.UP:
        return { x, y: y - 1 };
      case Direction.DOWN:
        return { x, y: y + 1 };
      case Direction.LEFT:
        return { x: x - 1, y };
      case Direction.RIGHT:
        return { x: x + 1, y };
      default:
        return { x, y };
    }
  }

  /**
   * 실제로 이동 실행
   */
  move(direction: Direction): void {
    const nextPos = this.getNextPosition(direction);
    this.setPosition(nextPos);
  }
}
