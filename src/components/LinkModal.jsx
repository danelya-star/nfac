import React from 'react';
import { Copy, Check, Link2 } from 'lucide-react';

export default function LinkModal({ isOpen, onClose, roomUrl, isCopied, onCopy }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-stone-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white border border-[#e6dfd5] max-w-sm w-full p-6 rounded-2xl shadow-xl relative animate-in zoom-in-95 duration-200 text-[#2d2926]">
        <button onClick={onClose} className="absolute top-4 right-4 text-[#605a56] hover:text-[#2d2926] transition-colors text-lg">✕</button>
        
        <div className="flex items-center gap-2 mb-3 text-[#869f88] px-1 text-xs font-bold">
          <Link2 className="w-4 h-4" /> Создание комнаты дуэли
        </div>

        <h3 className="text-base font-bold mb-1 text-[#2d2926]">Пригласи соперника</h3>
        <p className="text-xs text-[#605a56] mb-4">Отправь эту ссылку другу. Как только он перейдет по ней, начнется PvP-матч.</p>

        <div className="flex gap-2 bg-[#faf6f0] p-2 rounded-xl border border-[#e6dfd5] items-center mb-4">
          <input 
            type="text" 
            readOnly 
            value={roomUrl} 
            className="bg-transparent text-xs text-[#2d2926] px-2 w-full outline-none font-mono truncate"
          />
          <button 
            onClick={onCopy}
            className={`p-2 rounded-lg shrink-0 transition-all ${
              isCopied 
                ? 'bg-[#869f88]/20 text-[#869f88]' 
                : 'bg-[#869f88] text-white hover:bg-[#738c75]'
            }`}
          >
            {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>

        {isCopied && (
          <p className="text-[11px] text-[#869f88] font-medium text-center animate-pulse">
            ✨ Ссылка скопирована в буфер обмена!
          </p>
        )}
      </div>
    </div>
  );
}