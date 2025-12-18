
import React, { useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import AiAssistant from './AiAssistant';

const AiFloatingButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className={`fixed bottom-6 right-24 z-[90] transition-all duration-500 ${isOpen ? 'translate-y-20 opacity-0' : 'translate-y-0 opacity-100'}`}>
        <button
          onClick={() => setIsOpen(true)}
          className="relative w-[55px] h-[55px] bg-brand dark:bg-white text-gold dark:text-brand rounded-full shadow-2xl border border-gold/40 flex items-center justify-center hover:scale-110 active:scale-95 transition-all group"
          aria-label="مستشار ريفانس الذكي"
        >
          <Sparkles size={24} className="group-hover:rotate-12 transition-transform" />
          
          {/* Tooltip */}
          <span className="absolute -top-12 left-1/2 -translate-x-1/2 bg-brand text-gold text-[10px] font-bold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl border border-gold/30">
            استشر ذكاء ريفانس
          </span>

          {/* Glow Effect */}
          <span className="absolute inset-0 rounded-full bg-gold/20 animate-ping"></span>
        </button>
      </div>

      {/* Floating Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 left-6 md:left-auto md:w-[400px] md:right-6 z-[100] h-[600px] max-h-[85vh] animate-in slide-in-from-bottom-6 fade-in duration-300">
           <div className="w-full h-full rounded-[24px] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.3)] border border-gold/40">
              <AiAssistant floating onClose={() => setIsOpen(false)} />
           </div>
        </div>
      )}
    </>
  );
};

export default AiFloatingButton;
