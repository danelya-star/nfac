import React from 'react';
import { User, Award, Percent, Flame } from 'lucide-react';

export default function UserProfile({ stats, rankPosition, onOpenModal }) {
  const winRate = stats.gamesPlayed > 0 
    ? Math.round((stats.wins / stats.gamesPlayed) * 100) 
    : 0;

  const getRankTier = (pts) => {
    if (pts >= 2000) return { name: 'Clay Master', color: 'text-[#d96e57] border-[#d96e57]/30 bg-[#d96e57]/5' };
    if (pts >= 1500) return { name: 'Elite Strategist', color: 'text-[#869f88] border-[#869f88]/30 bg-[#869f88]/5' };
    return { name: 'Sand Novice', color: 'text-[#605a56] border-[#e6dfd5] bg-white' };
  };

  const tier = getRankTier(stats.points);

  return (
    <div 
      onClick={onOpenModal}
      className="bg-white p-5 rounded-2xl border border-[#e6dfd5] shadow-sm relative overflow-hidden cursor-pointer hover:border-[#d96e57]/40 hover:shadow-md transition-all group"
    >
      <div className="absolute -right-10 -top-10 w-24 h-24 bg-[#d96e57]/5 rounded-full blur-2xl group-hover:bg-[#d96e57]/10 transition-colors" />

      <div className="flex items-center gap-3 border-b border-[#e6dfd5] pb-4 mb-4">
        <div className="w-10 h-10 rounded-xl bg-[#faf6f0] border border-[#e6dfd5] flex items-center justify-center text-[#d96e57] shadow-inner group-hover:border-[#d96e57]/30 transition-colors">
          <User className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-sm font-bold tracking-wide text-[#2d2926] group-hover:text-[#d96e57] transition-colors">Danela_M ↗</h3>
          <p className="text-[10px] text-[#605a56]">ID: #40224</p>
        </div>
        <div className={`ml-auto text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg border ${tier.color}`}>
          {tier.name}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-[#faf6f0] border border-[#e6dfd5]/60 p-3 rounded-xl flex items-center gap-2.5">
          <Award className="w-4 h-4 text-amber-500 shrink-0" />
          <div>
            <p className="text-[10px] uppercase font-bold text-[#605a56]">Ранкинг</p>
            <p className="text-sm font-bold text-[#2d2926]">#{rankPosition} <span className="text-[10px] text-[#605a56] font-medium">в Алматы</span></p>
          </div>
        </div>

        <div className="bg-[#faf6f0] border border-[#e6dfd5]/60 p-3 rounded-xl flex items-center gap-2.5">
          <Flame className="w-4 h-4 text-[#d96e57] shrink-0" />
          <div>
            <p className="text-[10px] uppercase font-bold text-[#605a56]">Счет</p>
            <p className="text-sm font-bold text-[#d96e57]">{stats.points} <span className="text-[9px] text-[#605a56] font-mono">PTS</span></p>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-[#e6dfd5]">
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-[10px] uppercase font-bold text-[#605a56] flex items-center gap-1">
            <Percent className="w-3 h-3 text-[#869f88]" /> Доля побед
          </span>
          <span className="text-xs font-mono font-bold text-[#869f88]">{winRate}%</span>
        </div>
        <div className="w-full h-2 bg-[#faf6f0] rounded-full border border-[#e6dfd5] overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-[#869f88] to-[#acc7ad] rounded-full transition-all duration-500"
            style={{ width: `${winRate}%` }}
          />
        </div>
        <div className="flex justify-between text-[9px] text-[#605a56] mt-1 font-medium">
          <span>Винстрик: {stats.wins} W</span>
          <span>Всего игр: {stats.gamesPlayed}</span>
        </div>
      </div>
    </div>
  );
}