import React, { useState } from 'react';
import { Sparkles, CreditCard, CheckCircle2 } from 'lucide-react';

export default function PremiumModal({ isOpen, onClose }) {
  const [selectedPlan, setSelectedPlan] = useState('esports'); // 'analytic' или 'esports'

  if (!isOpen) return null;

  const handlePayment = () => {
    const planName = selectedPlan === 'esports' ? '«Киберспорт» ($4.99 / навсегда)' : '«Аналитик» ($2.99 / мес)';
    alert(`💳 Интеграция Stripe Test:\n\nВы успешно оплатили тариф ${planName}.\nВаш аккаунт обновлен до статуса CyberPro! 🔥`);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-stone-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white border border-[#e6dfd5] max-w-md w-full p-6 rounded-2xl shadow-xl relative animate-in zoom-in-95 duration-200 text-[#2d2926]">
        <button onClick={onClose} className="absolute top-4 right-4 text-[#605a56] hover:text-[#2d2926] transition-colors text-lg">✕</button>
        
        <div className="flex items-center gap-2 mb-4 bg-[#cca052]/10 text-[#cca052] px-3 py-1 rounded-lg w-max text-xs font-bold border border-[#cca052]/20">
          <Sparkles className="w-3.5 h-3.5 fill-[#cca052]" /> Premium Доступ
        </div>

        <h3 className="text-xl font-bold mb-2 text-[#2d2926]">Разблокируй CyberPro</h3>
        <p className="text-xs text-[#605a56] mb-6">Получи неограниченный разбор партий от ИИ-тренера и эксклюзивные анимированные неоновые скины для фишек.</p>

        <div className="space-y-3 mb-6">
          {/* План "Аналитик" */}
          <div 
            onClick={() => setSelectedPlan('analytic')}
            className={`p-3 rounded-xl border cursor-pointer transition-all flex justify-between items-center ${
              selectedPlan === 'analytic' 
                ? 'border-[#869f88] bg-[#869f88]/5 shadow-sm' 
                : 'border-[#e6dfd5] bg-[#faf6f0] hover:border-[#c4b9a9]'
            }`}
          >
            <div className="flex items-center gap-3">
              {selectedPlan === 'analytic' && <CheckCircle2 className="w-4 h-4 text-[#869f88] shrink-0" />}
              <div>
                <div className="text-xs font-bold text-[#2d2926]">План "Аналитик"</div>
                <div className="text-[10px] text-[#605a56]">Глубокий ИИ-разбор всех вилок</div>
              </div>
            </div>
            <div className="text-sm font-bold text-[#869f88]">$2.99 / мес</div>
          </div>

          {/* План "Киберспорт" */}
          <div 
            onClick={() => setSelectedPlan('esports')}
            className={`p-3 rounded-xl border cursor-pointer transition-all flex justify-between items-center relative overflow-hidden ${
              selectedPlan === 'esports' 
                ? 'border-[#d96e57] bg-[#d96e57]/5 shadow-sm' 
                : 'border-[#e6dfd5] bg-[#faf6f0] hover:border-[#c4b9a9]'
            }`}
          >
            <div className="absolute right-0 top-0 bg-[#d96e57] text-white text-[8px] font-bold px-2 py-0.5 uppercase tracking-wide">
              Популярно
            </div>
            <div className="flex items-center gap-3">
              {selectedPlan === 'esports' && <CheckCircle2 className="w-4 h-4 text-[#d96e57] shrink-0" />}
              <div>
                <div className="text-xs font-bold text-[#2d2926]">План "Киберспорт"</div>
                <div className="text-[10px] text-[#605a56]">Доступ к скинам + Coach PRO</div>
              </div>
            </div>
            <div className="text-sm font-bold text-[#d96e57]">$4.99 / навсегда</div>
          </div>
        </div>

        <button 
          onClick={handlePayment}
          className={`w-full text-white font-bold py-3 px-4 rounded-xl text-sm flex items-center justify-center gap-2 hover:opacity-95 transition-all shadow-sm ${
            selectedPlan === 'esports' 
              ? 'bg-[#d96e57] hover:bg-[#c75e47]' 
              : 'bg-[#869f88] hover:bg-[#738c75]'
          }`}
        >
          <CreditCard className="w-4 h-4" /> 
          Оплатить {selectedPlan === 'esports' ? '$4.99' : '$2.99'} через Stripe
        </button>
      </div>
    </div>
  );
}