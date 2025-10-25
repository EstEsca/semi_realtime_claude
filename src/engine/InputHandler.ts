import { Direction } from '../types';

/**
 * 키보드 입력을 처리하는 클래스
 */
export class InputHandler {
  private keyPressed: Set<string> = new Set();
  private keyBindings: Map<string, Direction> = new Map([
    // 화살표 키
    ['ArrowUp', Direction.UP],
    ['ArrowDown', Direction.DOWN],
    ['ArrowLeft', Direction.LEFT],
    ['ArrowRight', Direction.RIGHT],
    // WASD
    ['w', Direction.UP],
    ['s', Direction.DOWN],
    ['a', Direction.LEFT],
    ['d', Direction.RIGHT],
    ['W', Direction.UP],
    ['S', Direction.DOWN],
    ['A', Direction.LEFT],
    ['D', Direction.RIGHT],
  ]);

  /**
   * 키보드 이벤트 리스너 등록
   */
  attachListeners(): void {
    window.addEventListener('keydown', this.handleKeyDown.bind(this));
    window.addEventListener('keyup', this.handleKeyUp.bind(this));
  }

  /**
   * 키보드 이벤트 리스너 제거
   */
  detachListeners(): void {
    window.removeEventListener('keydown', this.handleKeyDown.bind(this));
    window.removeEventListener('keyup', this.handleKeyUp.bind(this));
  }

  /**
   * 키 다운 이벤트 처리
   */
  private handleKeyDown(event: KeyboardEvent): void {
    this.keyPressed.add(event.key);
  }

  /**
   * 키 업 이벤트 처리
   */
  private handleKeyUp(event: KeyboardEvent): void {
    this.keyPressed.delete(event.key);
  }

  /**
   * 현재 눌린 키에서 방향 추출
   * @returns 방향 또는 null
   */
  getDirection(): Direction | null {
    for (const key of this.keyPressed) {
      const direction = this.keyBindings.get(key);
      if (direction) {
        return direction;
      }
    }
    return null;
  }

  /**
   * 눌린 키 초기화
   */
  clearKeys(): void {
    this.keyPressed.clear();
  }
}
