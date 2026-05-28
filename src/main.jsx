import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

import GameBoard from './components/GameBoard';
import AICoachPanel from './components/AICoachPanel';
import Leaderboard from './components/Leaderboard';
import PremiumModal from './components/PremiumModal';
import UserProfile from './components/UserProfile';
import ProfileModal from './components/ProfileModal';
import LinkModal from './components/LinkModal'; // Импортируем окно PvP-ссылки
import { createEmptyBoard, getLowestEmptyRow, checkWinner, checkDraw } from './utils/gameLogic';

import { Trophy, Bot, Users, Sparkles, RefreshCw } from 'lucide-react';

function App() {
  const [board, setBoard] = useState(createEmptyBoard());
  const [currentPlayer, setCurrentPlayer] = useState(1);
  const [winner, setWinner] = useState(null);
  const [isDraw, setIsDraw] = useState(false);
  const [gameMode, setGameMode] = useState('bot');
  const [history, setHistory] = useState([]);

  const [aiAnalysis, setAiAnalysis] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Состояния для всплывающих окон
  const [isPremiumOpen, setIsPremiumOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLinkOpen, setIsLinkOpen] = useState(false); // Окно ссылки
  const [generatedUrl, setGeneratedUrl] = useState('');
  const [isCopied, setIsCopied] = useState(false);

  // Эффекты частиц и тряски
  const [particles, setParticles] = useState([]);
  const [isShaking, setIsShaking] = useState(false);

  // Динамическая статистика игрока
  const [userStats, setUserStats] = useState({ gamesPlayed: 12, wins: 7, points: 1450 });
  const [myRank, setMyRank] = useState(4);

  const createExplosion = (x, y, colorClass) => {
    const newParticles = [];
    const count = 16;
    for (let i = 0; i < count; i++) {
      const angle = (i * 2 * Math.PI) / count + (Math.random() - 0.5);
      const speed = 3 + Math.random() * 5;
      newParticles.push({
        id: Math.random(),
        x,
        y,
        dx: Math.cos(angle) * speed,
        dy: Math.sin(angle) * speed,
        color: colorClass,
        size: 4 + Math.random() * 4,
        alpha: 1
      });
    }
    setParticles((prev) => [...prev, ...newParticles]);
  };

  useEffect(() => {
    if (particles.length === 0) return;
    const interval = setInterval(() => {
      setParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.dx,
            y: p.y + p.dy,
            dy: p.dy + 0.1,
            alpha: p.alpha - 0.04
          }))
          .filter((p) => p.alpha > 0)
      );
    }, 16);
    return () => clearInterval(interval);
  }, [particles]);

  const handleGameEnd = (gameWinner) => {
    setWinner(gameWinner);
    simulateAiCoach(gameWinner);

    if (gameWinner === 1) {
      setUserStats(prev => ({
        gamesPlayed: prev.gamesPlayed + 1,
        wins: prev.wins + 1,
        points: prev.points + 100
      }));
      if (myRank > 3) setMyRank(3);
    } else if (gameWinner === 2) {
      setUserStats(prev => ({
        ...prev,
        gamesPlayed: prev.gamesPlayed + 1,
        points: Math.max(0, prev.points - 50)
      }));
    }
  };

  const handleMove = (colIndex) => {
    if (winner || isDraw || (gameMode === 'bot' && currentPlayer === 2)) return;

    const rowIndex = getLowestEmptyRow(board, colIndex);
    if (rowIndex === -1) return;

    const boardEl = document.getElementById('game-board-container');
    if (boardEl) {
      const rect = boardEl.getBoundingClientRect();
      const cellWidth = rect.width / 7;
      const cellHeight = rect.height / 6;
      const targetX = rect.left + colIndex * cellWidth + cellWidth / 2 + window.scrollX;
      const targetY = rect.top + rowIndex * cellHeight + cellHeight / 2 + window.scrollY;

      setTimeout(() => {
        createExplosion(targetX, targetY, currentPlayer === 1 ? 'bg-cyan-400 shadow-cyan-400' : 'bg-amber-400 shadow-amber-400');
        setIsShaking(true);
        setTimeout(() => setIsShaking(false), 200);
      }, 300);
    }

    const newBoard = board.map(row => [...row]);
    newBoard[rowIndex][colIndex] = currentPlayer;

    const newHistory = [...history, { player: currentPlayer, row: rowIndex, col: colIndex }];
    setHistory(newHistory);
    setBoard(newBoard);

    const gameWinner = checkWinner(newBoard);
    if (gameWinner) {
      handleGameEnd(gameWinner);
      return;
    }

    if (checkDraw(newBoard)) {
      setIsDraw(true);
      setUserStats(prev => ({ ...prev, gamesPlayed: prev.gamesPlayed + 1 }));
      return;
    }

    setCurrentPlayer(currentPlayer === 1 ? 2 : 1);
  };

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

          const boardEl = document.getElementById('game-board-container');
          if (boardEl) {
            const rect = boardEl.getBoundingClientRect();
            const cellWidth = rect.width / 7;
            const cellHeight = rect.height / 6;
            const targetX = rect.left + randomCol * cellWidth + cellWidth / 2 + window.scrollX;
            const targetY = rect.top + rowIndex * cellHeight + cellHeight / 2 + window.scrollY;

            setTimeout(() => {
              createExplosion(targetX, targetY, 'bg-amber-400 shadow-amber-400');
              setIsShaking(true);
              setTimeout(() => setIsShaking(false), 200);
            }, 300);
          }

          const newBoard = board.map(row => [...row]);
          newBoard[rowIndex][randomCol] = 2;

          setHistory([...history, { player: 2, row: rowIndex, col: randomCol }]);
          setBoard(newBoard);

          const gameWinner = checkWinner(newBoard);
          if (gameWinner) {
            handleGameEnd(gameWinner);
            return;
          }
          if (checkDraw(newBoard)) {
            setIsDraw(true);
            setUserStats(prev => ({ ...prev, gamesPlayed: prev.gamesPlayed + 1 }));
            return;
          }
          setCurrentPlayer(1);
        }
      }, 800);
      return () => clearTimeout(botTimer);
    }
  }, [currentPlayer, gameMode, board, winner, isDraw]);

  const simulateAiCoach = (gameWinner) => {
    setIsAnalyzing(true);
    setTimeout(() => {
      if (gameWinner === 1) {
        setAiAnalysis("🔥 Роскошная тактика! Твоя горизонтальная ловушка заставила ИИ тратить ходы на флангах. Партия уровня Гроссмейстера.");
      } else {
        setAiAnalysis("💡 Анализ тренера: Бот переиграл тебя на вертикальном стеке. Совет: перехватывай инициативу в 4-й колонке раньше.");
      }
      setIsAnalyzing(false);
    }, 1200);
  };

  const handlePvPMode = () => {
    setGameMode('friend');
    resetGame();

    // Генерация уникальной комнаты дуэли
    const roomId = Math.random().toString(36).substring(2, 8).toUpperCase();
    const pvpUrl = `${window.location.origin}/room/${roomId}`;

    setGeneratedUrl(pvpUrl);
    setIsCopied(false);
    setIsLinkOpen(true);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(generatedUrl);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  const resetGame = () => {
    setBoard(createEmptyBoard());
    setCurrentPlayer(1);
    setWinner(null);
    setIsDraw(false);
    setHistory([]);
    setAiAnalysis('');
  };

  return (
    <div className="min-h-screen bg-[#faf6f0] text-[#2d2926] p-6 flex flex-col justify-between overflow-x-hidden relative font-sans">

      {particles.map((p) => (
        <div
          key={p.id}
          className={`absolute rounded-full pointer-events-none z-50 ${p.color}`}
          style={{ left: p.x, top: p.y, width: p.size, height: p.size, opacity: p.alpha, transform: 'translate(-50%, -50%)' }}
        />
      ))}

      <header className="w-full max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-[#e6dfd5] pb-5">
        <div className="flex items-center gap-3">
          <div className="bg-[#d96e57] p-2.5 rounded-xl shadow-sm text-white">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-serif font-bold tracking-wide text-[#2d2926]">
              NEON CLASH
            </h1>
            <p className="text-[10px] text-[#605a56] uppercase tracking-widest font-semibold">Minimalist Sand Edition</p>
          </div>
        </div>
        <button onClick={() => setIsPremiumOpen(true)} className="flex items-center gap-2 bg-[#2d2926] hover:bg-[#453f3a] px-4 py-2 rounded-xl text-sm font-semibold text-white hover:scale-102 transition-all shadow-sm">
          <Sparkles className="w-4 h-4 text-amber-200 fill-amber-200" /> Upgrade to Pro
        </button>
      </header>

      <main className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 py-8 my-auto">
        <div className="space-y-4">
          <UserProfile stats={userStats} rankPosition={myRank} onOpenModal={() => setIsProfileOpen(true)} />

          <div className="bg-white/90 backdrop-blur-md p-5 rounded-2xl border border-[#e6dfd5] shadow-sm">
            <h2 className="text-xs font-bold text-[#605a56] uppercase mb-3 tracking-wider">Режим игры</h2>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => { setGameMode('bot'); resetGame(); }} className={`p-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition-all ${gameMode === 'bot' ? 'border-[#d96e57] bg-[#d96e57]/5 text-[#d96e57]' : 'border-[#e6dfd5] text-[#605a56] hover:bg-[#faf6f0]'}`}>
                <Bot className="w-4 h-4" /> CyberBot
              </button>
              <button onClick={handlePvPMode} className={`p-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition-all ${gameMode === 'friend' ? 'border-[#869f88] bg-[#869f88]/5 text-[#869f88]' : 'border-[#e6dfd5] text-[#605a56] hover:bg-[#faf6f0]'}`}>
                <Users className="w-4 h-4" /> PvP Ссылка
              </button>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-md p-5 rounded-2xl border border-[#e6dfd5] text-center shadow-sm">
            <h2 className="text-xs font-bold text-[#605a56] uppercase mb-3 tracking-wider">Статус игры</h2>
            {winner ? (
              <div>
                <p className="text-xl font-bold text-[#869f88] animate-bounce">
                  {winner === 1 ? 'Ты победила!' : 'Бот выиграл'}
                </p>
                <p className="text-[10px] text-[#605a56] mt-1">{winner === 1 ? '+100 PTS Начислено' : '-50 PTS Утеряно'}</p>
              </div>
            ) : isDraw ? (
              <p className="text-xl font-bold text-[#cca052]">Ничья</p>
            ) : (
              <p className="text-sm font-semibold text-[#2d2926]">
                Ход: {currentPlayer === 1 ? <span className="text-[#d96e57] font-bold">Твой</span> : <span className="text-[#869f88] font-bold">Бота</span>}
              </p>
            )}
            <button onClick={resetGame} className="mt-4 mx-auto flex items-center gap-2 text-xs text-[#605a56] border border-[#e6dfd5] px-3 py-2 rounded-xl hover:text-[#2d2926] hover:border-[#605a56] transition-colors bg-white/50">
              <RefreshCw className="w-3.5 h-3.5" /> Сбросить
            </button>
          </div>
        </div>

        <div className={`transition-transform duration-75 ${isShaking ? 'animate-shake' : ''}`}>
          <GameBoard board={board} onMove={handleMove} currentPlayer={currentPlayer} winner={winner} />
        </div>

        <div className="space-y-4">
          <AICoachPanel isAnalyzing={isAnalyzing} aiAnalysis={aiAnalysis} />
          <Leaderboard />
        </div>
      </main>

      {/* Окна рендеринга модалок */}
      <PremiumModal isOpen={isPremiumOpen} onClose={() => setIsPremiumOpen(false)} />
      <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} stats={userStats} />
      <LinkModal
        isOpen={isLinkOpen}
        onClose={() => setIsLinkOpen(false)}
        roomUrl={generatedUrl}
        isCopied={isCopied}
        onCopy={handleCopyLink}
      />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);