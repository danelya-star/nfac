import { useState, useEffect } from 'react';
import { createEmptyBoard, getLowestEmptyRow, checkWinner, checkDraw } from '../utils/gameLogic';

export function useConnectFour(gameMode, simulateAiCoach) {
  const [board, setBoard] = useState(createEmptyBoard());
  const [currentPlayer, setCurrentPlayer] = useState(1);
  const [winner, setWinner] = useState(null);
  const [isDraw, setIsDraw] = useState(false);
  const [history, setHistory] = useState([]);

  const makeMove = (colIndex) => {
    if (winner || isDraw || (gameMode === 'bot' && currentPlayer === 2)) return;

    const rowIndex = getLowestEmptyRow(board, colIndex);
    if (rowIndex === -1) return;

    const newBoard = board.map(row => [...row]);
    newBoard[rowIndex][colIndex] = currentPlayer;
    
    const newHistory = [...history, { player: currentPlayer, row: rowIndex, col: colIndex }];
    setHistory(newHistory);
    setBoard(newBoard);

    const gameWinner = checkWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
      simulateAiCoach(gameWinner);
      return;
    }

    if (checkDraw(newBoard)) {
      setIsDraw(true);
      return;
    }

    setCurrentPlayer(currentPlayer === 1 ? 2 : 1);
  };

  // Эмуляция Бота-соперника
  useEffect(() => {
    if (gameMode === 'bot' && currentPlayer === 2 && !winner && !isDraw) {
      const botTimer = setTimeout(() => {
        const availableCols = [];
        for (let c = 0; c < 7; c++) {
          if (board[0][c] === 0) availableCols.push(c);
        }
        if (availableCols.length > 0) {
          const randomCol = availableCols[Math.floor(Math.random() * availableCols.length)];
          const rowIndex = getLowestEmptyRow(board, randomCol);
          
          const newBoard = board.map(row => [...row]);
          newBoard[rowIndex][randomCol] = 2;
          
          setHistory([...history, { player: 2, row: rowIndex, col: randomCol }]);
          setBoard(newBoard);

          const gameWinner = checkWinner(newBoard);
          if (gameWinner) {
            setWinner(gameWinner);
            simulateAiCoach(gameWinner);
            return;
          }
          if (checkDraw(newBoard)) {
            setIsDraw(true);
            return;
          }
          setCurrentPlayer(1);
        }
      }, 700);
      return () => clearTimeout(botTimer);
    }
  }, [currentPlayer, gameMode, board, winner, isDraw]);

  const resetGame = () => {
    setBoard(createEmptyBoard());
    setCurrentPlayer(1);
    setWinner(null);
    setIsDraw(false);
    setHistory([]);
  };

  return { board, currentPlayer, winner, isDraw, makeMove, resetGame, setBoard, setCurrentPlayer };
}