import { GomokuGame } from './game.js';

// 游戏实例
let game: GomokuGame;

// DOM元素
let boardElement: HTMLElement;
let statusElement: HTMLElement;
let moveCountElement: HTMLElement;
let resetButton: HTMLButtonElement;
let undoButton: HTMLButtonElement;

/**
 * 初始化游戏
 */
function initGame(): void {
  game = new GomokuGame();

  // 获取DOM元素
  boardElement = document.getElementById('board')!;
  statusElement = document.getElementById('status')!;
  moveCountElement = document.getElementById('move-count')!;
  resetButton = document.getElementById('reset-btn') as HTMLButtonElement;
  undoButton = document.getElementById('undo-btn') as HTMLButtonElement;

  // 绑定按钮事件
  resetButton.addEventListener('click', handleReset);
  undoButton.addEventListener('click', handleUndo);

  // 渲染棋盘
  renderBoard();
  updateStatus();
}

/**
 * 渲染棋盘
 */
function renderBoard(): void {
  // 清空棋盘
  boardElement.innerHTML = '';

  const board = game.getBoard();

  // 创建棋盘格子
  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board[row].length; col++) {
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.dataset.row = String(row);
      cell.dataset.col = String(col);

      // 根据棋子状态添加样式
      const cellValue = board[row][col];
      if (cellValue === 1) {
        cell.classList.add('black');
      } else if (cellValue === 2) {
        cell.classList.add('white');
      }

      // 绑定点击事件
      cell.addEventListener('click', handleCellClick);

      boardElement.appendChild(cell);
    }
  }
}

/**
 * 处理格子点击事件
 */
function handleCellClick(event: Event): void {
  const target = event.target as HTMLElement;
  const row = Number(target.dataset.row);
  const col = Number(target.dataset.col);

  // 尝试落子
  const success = game.makeMove(row, col);

  if (success) {
    // 重新渲染棋盘
    renderBoard();
    updateStatus();
  }
}

/**
 * 更新游戏状态显示
 */
function updateStatus(): void {
  const status = game.getGameStatus();
  const currentPlayer = game.getCurrentPlayer();
  const moveCount = game.getMoveCount();

  let statusText = '';

  if (status === 'playing') {
    statusText = currentPlayer === 1 ? '当前回合：黑棋' : '当前回合：白棋';
  } else if (status === 'black-win') {
    statusText = '游戏结束：黑棋获胜！';
  } else if (status === 'white-win') {
    statusText = '游戏结束：白棋获胜！';
  } else if (status === 'draw') {
    statusText = '游戏结束：平局！';
  }

  statusElement.textContent = statusText;
  moveCountElement.textContent = `已下步数：${moveCount}`;

  // 更新悔棋按钮状态
  undoButton.disabled = !game.canUndo();
}

/**
 * 处理重置按钮点击
 */
function handleReset(): void {
  game.reset();
  renderBoard();
  updateStatus();
}

/**
 * 处理悔棋按钮点击
 */
function handleUndo(): void {
  const success = game.undo();
  if (success) {
    renderBoard();
    updateStatus();
  }
}

// 页面加载完成后初始化游戏
document.addEventListener('DOMContentLoaded', initGame);
