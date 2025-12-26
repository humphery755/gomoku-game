// 棋子类型：0表示空，1表示黑棋，2表示白棋
type CellValue = 0 | 1 | 2;

// 游戏状态类型
type GameStatus = 'playing' | 'black-win' | 'white-win' | 'draw';

// 历史记录类型
interface MoveHistory {
  row: number;
  col: number;
  player: 1 | 2;
}

// 棋盘大小
const BOARD_SIZE = 15;

// 获胜所需连子数
const WIN_COUNT = 5;

/**
 * 五子棋游戏类
 */
export class GomokuGame {
  private board: CellValue[][];
  private currentPlayer: 1 | 2; // 1是黑棋，2是白棋
  private gameStatus: GameStatus;
  private moveCount: number;
  private history: MoveHistory[]; // 历史记录

  constructor() {
    this.board = this.createEmptyBoard();
    this.currentPlayer = 1; // 黑棋先手
    this.gameStatus = 'playing';
    this.moveCount = 0;
    this.history = []; // 初始化历史记录
  }

  /**
   * 创建空棋盘
   */
  private createEmptyBoard(): CellValue[][] {
    return Array.from({ length: BOARD_SIZE }, () =>
      Array(BOARD_SIZE).fill(0) as CellValue[]
    );
  }

  /**
   * 获取棋盘状态
   */
  public getBoard(): CellValue[][] {
    return this.board;
  }

  /**
   * 获取当前玩家
   */
  public getCurrentPlayer(): 1 | 2 {
    return this.currentPlayer;
  }

  /**
   * 获取游戏状态
   */
  public getGameStatus(): GameStatus {
    return this.gameStatus;
  }

  /**
   * 获取当前步数
   */
  public getMoveCount(): number {
    return this.moveCount;
  }

  /**
   * 是否可以悔棋
   */
  public canUndo(): boolean {
    return this.history.length > 0 && this.gameStatus === 'playing';
  }

  /**
   * 落子
   * @param row 行坐标
   * @param col 列坐标
   * @returns 是否成功落子
   */
  public makeMove(row: number, col: number): boolean {
    // 检查游戏是否结束
    if (this.gameStatus !== 'playing') {
      return false;
    }

    // 检查坐标是否有效
    if (row < 0 || row >= BOARD_SIZE || col < 0 || col >= BOARD_SIZE) {
      return false;
    }

    // 检查位置是否为空
    if (this.board[row][col] !== 0) {
      return false;
    }

    // 落子
    this.board[row][col] = this.currentPlayer;
    this.moveCount++;

    // 记录到历史
    this.history.push({ row, col, player: this.currentPlayer });

    // 检查是否获胜
    if (this.checkWin(row, col)) {
      this.gameStatus = this.currentPlayer === 1 ? 'black-win' : 'white-win';
      return true;
    }

    // 检查是否平局（棋盘满）
    if (this.moveCount === BOARD_SIZE * BOARD_SIZE) {
      this.gameStatus = 'draw';
      return true;
    }

    // 切换玩家
    this.currentPlayer = this.currentPlayer === 1 ? 2 : 1;
    return true;
  }

  /**
   * 检查指定位置是否形成五连
   * @param row 行坐标
   * @param col 列坐标
   */
  private checkWin(row: number, col: number): boolean {
    const { player } = { player: this.board[row][col] };

    // 四个方向：横、竖、主对角线、副对角线
    const directions = [
      [0, 1],   // 横向
      [1, 0],   // 竖向
      [1, 1],   // 主对角线
      [1, -1]   // 副对角线
    ];

    // 检查每个方向
    for (const [dx, dy] of directions) {
      let count = 1; // 包含当前落子位置

      // 向正方向计数
      count += this.countDirection(row, col, dx, dy, player);

      // 向反方向计数
      count += this.countDirection(row, col, -dx, -dy, player);

      // 如果达到五连，则获胜
      if (count >= WIN_COUNT) {
        return true;
      }
    }

    return false;
  }

  /**
   * 在指定方向上计算连续相同棋子的数量
   * @param row 起始行
   * @param col 起始列
   * @param dx 行方向增量
   * @param dy 列方向增量
   * @param player 玩家标识
   */
  private countDirection(
    row: number,
    col: number,
    dx: number,
    dy: number,
    player: CellValue
  ): number {
    let count = 0;
    let currentRow = row + dx;
    let currentCol = col + dy;

    while (
      currentRow >= 0 &&
      currentRow < BOARD_SIZE &&
      currentCol >= 0 &&
      currentCol < BOARD_SIZE &&
      this.board[currentRow][currentCol] === player
    ) {
      count++;
      currentRow += dx;
      currentCol += dy;
    }

    return count;
  }

  /**
   * 悔棋
   * @returns 是否成功悔棋
   */
  public undo(): boolean {
    // 检查是否可以悔棋
    if (!this.canUndo()) {
      return false;
    }

    // 取出最后一步
    const lastMove = this.history.pop()!;

    // 清除棋子
    this.board[lastMove.row][lastMove.col] = 0;
    this.moveCount--;

    // 恢复游戏状态为进行中
    this.gameStatus = 'playing';

    // 切换回上一个玩家
    this.currentPlayer = lastMove.player;

    return true;
  }

  /**
   * 重置游戏
   */
  public reset(): void {
    this.board = this.createEmptyBoard();
    this.currentPlayer = 1;
    this.gameStatus = 'playing';
    this.moveCount = 0;
    this.history = [];
  }
}
