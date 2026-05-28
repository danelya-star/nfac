import React from 'react';
import { Target, Zap, ShieldAlert, History } from 'lucide-react';

export default function ProfileModal({ isOpen, onClose, stats }) {
  if (!isOpen) return null;

  const matchHistory = [
    { id: 1, opponent: 'CyberBot (Lvl 3)', result: 'Победа', code: '+100 PTS', isWin: true },
    { id: 2, opponent: 'Almaty_King99', result: 'Поражение', code: '-50 PTS', isWin: false },
    { id: 3, opponent: 'CyberBot (Lvl 2)', result: 'Победа', code: '+100 PTS', isWin: true },
  ];

  return (
    <div className="fixed inset-0 bg-stone-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white border border-[#e6dfd5] max-w-md w-full p-6 rounded-2xl shadow-xl relative animate-in zoom-in-95 duration-200 text-[#2d2926]">
        <button onClick={onClose} className="absolute top-4 right-4 text-[#605a56] hover:text-[#2d2926] transition-colors text-lg">✕</button>

        <h3 className="text-lg font-bold text-[#2d2926] mb-1 flex items-center gap-2">
          Личный кабинет <span className="text-xs bg-[#d96e57]/10 text-[#d96e57] px-2 py-0.5 rounded border border-[#d96e57]/20">Danela_M</span>
        </h3>
        <p className="text-xs text-[#605a56] mb-5">Подробный трекинг твоей киберспортивной активности.</p>

        {/* Сводка достижений */}
        <div className="grid grid-cols-3 gap-2 mb-5">
          <div className="bg-[#faf6f0] p-3 rounded-xl border border-[#e6dfd5] text-center">
            <Target className="w-4 h-4 mx-auto text-[#d96e57] mb-1" />
            <div className="text-[9px] text-[#605a56] uppercase font-bold">Точность</div>
            <div className="text-xs font-bold text-[#2d2926]">84%</div>
          </div>
          <div className="bg-[#faf6f0] p-3 rounded-xl border border-[#e6dfd5] text-center">
            <Zap className="w-4 h-4 mx-auto text-[#cca052] mb-1" />
            <div className="text-[9px] text-[#605a56] uppercase font-bold">Ранг ИИ</div>
            <div className="text-xs font-bold text-[#2d2926]">A+ Tier</div>
          </div>
          <div className="bg-[#faf6f0] p-3 rounded-xl border border-[#e6dfd5] text-center">
            <ShieldAlert className="w-4 h-4 mx-auto text-[#869f88] mb-1" />
            <div className="text-[9px] text-[#605a56] uppercase font-bold">Ошибки</div>
            <div className="text-xs font-bold text-[#2d2926]">1.2 / игр</div>
          </div>
        </div>

        {/* История матчей */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#605a56] mb-3 flex items-center gap-1.5">
            <History className="w-3.5 h-3.5 text-[#605a56]" /> История последних дуэлей
          </h4>
          <div className="space-y-2">
            {matchHistory.map((match) => (
              <div key={match.id} className="bg-[#faf6f0]/60 border border-[#e6dfd5]/60 p-2.5 rounded-xl flex justify-between items-center text-xs">
                <div>
                  <span className="font-semibold text-[#2d2926]">{match.opponent}</span>
                  <div className="text-[10px] text-[#605a56]/80">28.05.2026, 19:15</div>
                </div>
                <div className="text-right">
                  <span className={`font-bold ${match.isWin ? 'text-[#869f88]' : 'text-[#d96e57]'}`}>{match.result}</span>
                  <div className="text-[10px] font-mono text-[#605a56]/80">{match.code}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}