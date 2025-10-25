import { TileType } from '../types';

/**
 * 타일 클래스
 */
export class Tile {
  constructor(
    public type: TileType,
    public walkable: boolean
  ) {}

  /**
   * 바닥 타일 생성
   */
  static createFloor(): Tile {
    return new Tile(TileType.FLOOR, true);
  }

  /**
   * 벽 타일 생성
   */
  static createWall(): Tile {
    return new Tile(TileType.WALL, false);
  }
}
