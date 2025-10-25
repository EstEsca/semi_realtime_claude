import { GameMap } from '../world/Map';
import { Player } from '../entities/Player';
import { TileType } from '../types';

/**
 * Canvas 렌더링을 담당하는 클래스
 */
export class Renderer {
  private ctx: CanvasRenderingContext2D;
  private tileSize: number;

  // 색상 정의
  private readonly colors = {
    floor: '#444444',
    wall: '#222222',
    player: '#4488ff',
    grid: '#333333',
  };

  constructor(canvas: HTMLCanvasElement, tileSize: number = 32) {
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D context를 얻을 수 없습니다');
    }
    this.ctx = ctx;
    this.tileSize = tileSize;
  }

  /**
   * Canvas 크기 설정
   */
  setCanvasSize(width: number, height: number): void {
    this.ctx.canvas.width = width * this.tileSize;
    this.ctx.canvas.height = height * this.tileSize;
  }

  /**
   * 전체 게임 렌더링
   */
  render(map: GameMap, player: Player): void {
    this.clear();
    this.renderMap(map);
    this.renderPlayer(player);
  }

  /**
   * 화면 클리어
   */
  private clear(): void {
    this.ctx.fillStyle = '#000000';
    this.ctx.fillRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
  }

  /**
   * 맵 렌더링
   */
  private renderMap(map: GameMap): void {
    const tiles = map.getAllTiles();

    for (let y = 0; y < tiles.length; y++) {
      for (let x = 0; x < tiles[y].length; x++) {
        const tile = tiles[y][x];
        this.renderTile(x, y, tile.type);
      }
    }
  }

  /**
   * 타일 렌더링
   */
  private renderTile(x: number, y: number, type: TileType): void {
    const px = x * this.tileSize;
    const py = y * this.tileSize;

    // 타일 배경
    switch (type) {
      case TileType.FLOOR:
        this.ctx.fillStyle = this.colors.floor;
        break;
      case TileType.WALL:
        this.ctx.fillStyle = this.colors.wall;
        break;
    }
    this.ctx.fillRect(px, py, this.tileSize, this.tileSize);

    // 그리드 라인
    this.ctx.strokeStyle = this.colors.grid;
    this.ctx.lineWidth = 1;
    this.ctx.strokeRect(px, py, this.tileSize, this.tileSize);
  }

  /**
   * 플레이어 렌더링
   */
  private renderPlayer(player: Player): void {
    const { x, y } = player.position;
    const px = x * this.tileSize;
    const py = y * this.tileSize;

    // 플레이어를 원으로 렌더링
    const centerX = px + this.tileSize / 2;
    const centerY = py + this.tileSize / 2;
    const radius = this.tileSize / 3;

    this.ctx.fillStyle = this.colors.player;
    this.ctx.beginPath();
    this.ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    this.ctx.fill();
  }
}
