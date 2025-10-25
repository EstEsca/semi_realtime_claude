import { Action } from '../types';

/**
 * 게임 내 시간을 관리하는 클래스
 * 액션이 실행될 때마다 시간이 진행됨
 */
export class TimeManager {
  private gameTime: number = 0;

  /**
   * 액션을 실행하고 게임 시간을 진행시킴
   * @param action 실행할 액션
   * @returns 업데이트된 게임 시간
   */
  executeAction(action: Action): number {
    this.gameTime += action.timeCost;
    return this.gameTime;
  }

  /**
   * 현재 게임 시간 반환
   */
  getGameTime(): number {
    return this.gameTime;
  }

  /**
   * 게임 시간을 포맷팅하여 반환 (mm:ss.SSS)
   */
  getFormattedTime(): string {
    const totalSeconds = Math.floor(this.gameTime / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const milliseconds = this.gameTime % 1000;

    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(3, '0')}`;
  }

  /**
   * 시간을 리셋
   */
  reset(): void {
    this.gameTime = 0;
  }
}
