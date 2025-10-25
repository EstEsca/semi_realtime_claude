import { Position } from '../types';
import { Tile } from './Tile';

/**
 * 던전 맵 클래스
 */
export class GameMap {
  private tiles: Tile[][];
  public readonly width: number;
  public readonly height: number;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.tiles = [];
    this.generateMap();
  }

  /**
   * 간단한 맵 생성 (테두리는 벽, 내부는 바닥)
   */
  private generateMap(): void {
    for (let y = 0; y < this.height; y++) {
      this.tiles[y] = [];
      for (let x = 0; x < this.width; x++) {
        // 테두리는 벽
        if (x === 0 || x === this.width - 1 || y === 0 || y === this.height - 1) {
          this.tiles[y][x] = Tile.createWall();
        } else {
          this.tiles[y][x] = Tile.createFloor();
        }
      }
    }
  }

  /**
   * 특정 위치의 타일 반환
   */
  getTile(pos: Position): Tile | null {
    if (!this.isInBounds(pos)) {
      return null;
    }
    return this.tiles[pos.y][pos.x];
  }

  /**
   * 위치가 맵 범위 내에 있는지 확인
   */
  isInBounds(pos: Position): boolean {
    return pos.x >= 0 && pos.x < this.width && pos.y >= 0 && pos.y < this.height;
  }

  /**
   * 해당 위치로 이동 가능한지 확인
   */
  isWalkable(pos: Position): boolean {
    const tile = this.getTile(pos);
    return tile !== null && tile.walkable;
  }

  /**
   * 모든 타일 반환 (렌더링용)
   */
  getAllTiles(): Tile[][] {
    return this.tiles;
  }
}
