import React from 'react';
import { Sparkles } from 'lucide-react';

export default function AICoachPanel({ isAnalyzing, aiAnalysis }) {
  return (
    <div className="bg-white border border-[#e6dfd5] p-5 rounded-2xl min-h-[250px] flex flex-col justify-between shadow-sm">
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-5 h-5 text-[#d96e57]" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#d96e57]">AI Coach Аналитика</h3>
        </div>
        <p className="text-xs text-[#605a56] leading-relaxed mb-4">
          Сыграй партию до конца, и тактический ИИ-наставник разберет твои ошибки и сильные ходы.
        </p>
        
        <div className="border-t border-[#e6dfd5] pt-4">
          {isAnalyzing && (
            <div className="flex flex-col items-center gap-2 py-6">
              <div className="w-6 h-6 border-2 border-[#d96e57] border-t-transparent rounded-full animate-spin" />
              <span className="text-xs text-[#605a56] animate-pulse">ИИ изучает тепловую карту ходов...</span>
            </div>
          )}

          {!isAnalyzing && aiAnalysis && (
            <div className="bg-[#d96e57]/5 border border-[#d96e57]/20 p-3 rounded-xl text-xs text-[#2d2926] leading-relaxed animate-in fade-in duration-300">
              {aiAnalysis}
            </div>
          )}

          {!isAnalyzing && !aiAnalysis && (
            <div className="text-center py-8 text-xs text-[#605a56]/50 italic">
              Ожидание завершения поединка...
            </div>
          )}
        </div>
      </div>

      <div className="text-[10px] text-[#605a56]/60 text-center border-t border-[#e6dfd5] pt-3 mt-4">
        Платформа на базе нейросети тактического анализа v2.4
      </div>
    </div>
  );
}