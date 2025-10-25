import { Position, EntityStats } from '../types';

/**
 * 기본 엔티티 클래스 (플레이어, 적 등의 부모 클래스)
 */
export abstract class Entity {
  constructor(
    public position: Position,
    public stats: EntityStats
  ) {}

  /**
   * 위치 설정
   */
  setPosition(pos: Position): void {
    this.position = { ...pos };
  }

  /**
   * 데미지 받기
   */
  takeDamage(amount: number): void {
    this.stats.hp = Math.max(0, this.stats.hp - amount);
  }

  /**
   * 체력 회복
   */
  heal(amount: number): void {
    this.stats.hp = Math.min(this.stats.maxHp, this.stats.hp + amount);
  }

  /**
   * 살아있는지 확인
   */
  isAlive(): boolean {
    return this.stats.hp > 0;
  }
}
