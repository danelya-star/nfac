import React, { useState } from 'react';
import { Trophy, Medal, Eye, Target, Zap, History } from 'lucide-react';

export default function Leaderboard() {
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  // Фейковые данные топ-игроков Алматы для питча
  const topPlayers = [
    {
      id: 1, rank: 1, name: 'Almaty_King99', points: 2450, winRate: '89%', tier: 'Clay Master', games: 142, history: [
        { opponent: 'NeonRider', result: 'Победа', score: '+100 PTS', isWin: true },
        { opponent: 'Danelya_M', result: 'Победа', score: '+100 PTS', isWin: true },
        { opponent: 'Quantum_Bot', result: 'Поражение', score: '-50 PTS', isWin: false }
      ]
    },
    {
      id: 2, rank: 2, name: 'Sulu_Sultan', points: 2100, winRate: '81%', tier: 'Clay Master', games: 98, history: [
        { opponent: 'CyberBot (Lvl 3)', result: 'Победа', score: '+100 PTS', isWin: true },
        { opponent: 'ZeroCool', result: 'Победа', score: '+100 PTS', isWin: true },
        { opponent: 'Almaty_King99', result: 'Поражение', score: '-50 PTS', isWin: false }
      ]
    },
    {
      id: 3, rank: 3, name: 'Zhantore_Serik', points: 1850, winRate: '76%', tier: 'Elite Strategist', games: 110, history: [
        { opponent: 'Danela_M', result: 'Поражение', score: '-50 PTS', isWin: false },
        { opponent: 'CyberBot (Lvl 2)', result: 'Победа', score: '+100 PTS', isWin: true },
        { opponent: 'Sulu_Sultan', result: 'Победа', score: '+100 PTS', isWin: true }
      ]
    }
  ];

  const getRankIcon = (rank) => {
    if (rank === 1) return <Trophy className="w-4 h-4 text-amber-500" />;
    if (rank === 2) return <Medal className="w-4 h-4 text-slate-400" />;
    return <Medal className="w-4 h-4 text-amber-700" />;
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-[#e6dfd5] shadow-sm relative text-[#2d2926]">
      <h2 className="text-xs font-bold text-[#605a56] uppercase tracking-wider mb-4 flex items-center gap-2">
        🏆 Топ игроков недели <span className="text-[10px] text-[#869f88] bg-[#869f88]/10 px-2 py-0.5 rounded border border-[#869f88]/20 font-mono">Алматы</span>
      </h2>

      <div className="space-y-2">
        {topPlayers.map((player) => (
          <div
            key={player.id}
            onClick={() => setSelectedPlayer(player)}
            className="flex items-center justify-between p-3 rounded-xl bg-[#faf6f0] border border-[#e6dfd5]/60 cursor-pointer hover:border-[#d96e57]/40 hover:bg-white transition-all group"
          >
            <div className="flex items-center gap-3">
              <span className="w-5 flex justify-center text-xs font-bold text-[#605a56]">
                {getRankIcon(player.rank)}
              </span>
              <div>
                <div className="text-xs font-bold text-[#2d2926] group-hover:text-[#d96e57] flex items-center gap-1.5 transition-colors">
                  {player.name}
                  <span className="text-[9px] text-[#869f88] opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5 font-normal">
                    <Eye className="w-2.5 h-2.5" /> инфо
                  </span>
                </div>
                <div className="text-[9px] text-[#605a56] font-mono">{player.tier}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs font-bold text-[#d96e57]">{player.points} <span className="text-[9px] text-[#605a56] font-normal font-mono">PTS</span></div>
              <div className="text-[9px] text-[#869f88] font-semibold">WR {player.winRate}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Всплывающее окно просмотра чужого профиля */}
      {selectedPlayer && (
        <div className="fixed inset-0 bg-stone-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-white border border-[#e6dfd5] max-w-sm w-full p-6 rounded-2xl shadow-xl relative animate-in zoom-in-95 duration-200 text-[#2d2926]">
            <button
              onClick={() => setSelectedPlayer(null)}
              className="absolute top-4 right-4 text-[#605a56] hover:text-[#2d2926] transition-colors text-lg"
            >
              ✕
            </button>

            <h3 className="text-base font-bold text-[#2d2926] mb-1 flex items-center gap-2">
              Профиль игрока <span className="text-xs bg-[#d96e57]/10 text-[#d96e57] px-2 py-0.5 rounded border border-[#d96e57]/20 font-mono">{selectedPlayer.name}</span>
            </h3>
            <p className="text-xs text-[#605a56] mb-5">Публичная игровая статистика киберспортсмена.</p>

            {/* Карточки аналитики */}
            <div className="grid grid-cols-3 gap-2 mb-5">
              <div className="bg-[#faf6f0] p-2.5 rounded-xl border border-[#e6dfd5] text-center">
                <Target className="w-3.5 h-3.5 mx-auto text-[#d96e57] mb-1" />
                <div className="text-[8px] text-[#605a56] uppercase font-bold">Винрейт</div>
                <div className="text-xs font-bold text-[#2d2926]">{selectedPlayer.winRate}</div>
              </div>
              <div className="bg-[#faf6f0] p-2.5 rounded-xl border border-[#e6dfd5] text-center">
                <Zap className="w-3.5 h-3.5 mx-auto text-[#cca052] mb-1" />
                <div className="text-[8px] text-[#605a56] uppercase font-bold">Ранг</div>
                <div className="text-[9px] font-bold text-[#2d2926] truncate px-0.5">{selectedPlayer.tier}</div>
              </div>
              <div className="bg-[#faf6f0] p-2.5 rounded-xl border border-[#e6dfd5] text-center">
                <Trophy className="w-3.5 h-3.5 mx-auto text-[#869f88] mb-1" />
                <div className="text-[8px] text-[#605a56] uppercase font-bold">Матчи</div>
                <div className="text-xs font-bold text-[#2d2926]">{selectedPlayer.games}</div>
              </div>
            </div>

            {/* История матчей */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#605a56] mb-3 flex items-center gap-1.5">
                <History className="w-3.5 h-3.5 text-[#605a56]" /> Последние дуэли
              </h4>
              <div className="space-y-2">
                {selectedPlayer.history.map((match, idx) => (
                  <div key={idx} className="bg-[#faf6f0]/60 border border-[#e6dfd5]/60 p-2.5 rounded-xl flex justify-between items-center text-xs">
                    <div>
                      <span className="font-semibold text-[#2d2926]">vs {match.opponent}</span>
                      <div className="text-[9px] text-[#605a56]/80">Недельный турнир</div>
                    </div>
                    <div className="text-right">
                      <span className={`font-bold ${match.isWin ? 'text-[#869f88]' : 'text-[#d96e57]'}`}>{match.result}</span>
                      <div className="text-[10px] font-mono text-[#605a56]/80">{match.score}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}