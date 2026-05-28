export const ROWS = 6;
export const COLS = 7;

// Инициализация пустого поля
export const createEmptyBoard = () => 
  Array(ROWS).fill(null).map(() => Array(COLS).fill(0));

// Поиск первой свободной строчки снизу в выбранной колонке
export const getLowestEmptyRow = (board, col) => {
  for (let r = ROWS - 1; r >= 0; r--) {
    if (board[r][col] === 0) return r;
  }
  return -1;
};

// Проверка на победу (возвращает 1, 2 или null)
export const checkWinner = (board) => {
  // Горизонтали
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS - 3; c++) {
      if (board[r][c] && board[r][c] === board[r][c+1] && board[r][c] === board[r][c+2] && board[r][c] === board[r][c+3]) {
        return board[r][c];
      }
    }
  }
  // Вертикали
  for (let r = 0; r < ROWS - 3; r++) {
    for (let c = 0; c < COLS; c++) {
      if (board[r][c] && board[r][c] === board[r+1][c] && board[r][c] === board[r+2][c] && board[r][c] === board[r+3][c]) {
        return board[r][c];
      }
    }
  }
  // Диагонали (вправо-вниз)
  for (let r = 0; r < ROWS - 3; r++) {
    for (let c = 0; c < COLS - 3; c++) {
      if (board[r][c] && board[r][c] === board[r+1][c+1] && board[r][c] === board[r+2][c+2] && board[r][c] === board[r+3][c+3]) {
        return board[r][c];
      }
    }
  }
  // Диагонали (влево-вниз)
  for (let r = 3; r < ROWS; r++) {
    for (let c = 0; c < COLS - 3; c++) {
      if (board[r][c] && board[r][c] === board[r-1][c+1] && board[r][c] === board[r-2][c+2] && board[r][c] === board[r-3][c+3]) {
        return board[r][c];
      }
    }
  }
  return null;
};

// Проверка на ничью
export const checkDraw = (board) => {
  return board[0].every(cell => cell !== 0);
};