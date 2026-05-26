import React, { useState } from 'react';
import { playSound } from '../utils/sound';
import { Power, Zap, Wrench, AlertOctagon } from 'lucide-react';

interface BlackoutOverlayProps {
  onRestore: () => void;
}

export const BlackoutOverlay: React.FC<BlackoutOverlayProps> = ({ onRestore }) => {
  const [cranks, setCranks] = useState(0);
  const requiredCranks = 4;

  const handleCrank = () => {
    playSound('generator');
    setCranks((prev) => {
      const next = prev + 1;
      if (next >= requiredCranks) {
        // Power restored!
        setTimeout(() => {
          playSound('success');
          onRestore();
        }, 800);
      }
      return next;
    });
  };

  return (
    <div className="absolute inset-0 bg-[#020202] z-[20000] flex flex-col items-center justify-center p-4 select-none animate-in fade-in duration-300">
      {/* Absolute top warning banner */}
      <div className="absolute top-4 left-0 right-0 text-center">
        <span className="bg-[#ff0000] text-black font-extrabold text-xs px-4 py-1 tracking-widest animate-pulse border-2 border-white">
          /// BLECAUTE TOTAL: SUBESTAÇÕES DESARMADAS ///
        </span>
      </div>

      {/* Main Generator Interface */}
      <div className="w-full max-w-md bg-[#0a0a0a] border-4 border-[#333] p-6 flex flex-col items-center text-center relative shadow-[0_0_50px_rgba(0,0,0,0.9)]">
        
        {/* Generator Decals */}
        <div className="absolute top-2 left-2 text-[8px] text-gray-500 font-mono">
          MOD: MZ-GEN-750KVA
        </div>
        <div className="absolute top-2 right-2 text-[8px] text-yellow-600 font-mono flex items-center gap-0.5">
          <Wrench size={8} /> DIESEL INDUSTRIAL
        </div>

        {/* Industrial Icon */}
        <div className="w-16 h-16 bg-[#1a1a1a] border-2 border-[#444] rounded-full flex items-center justify-center text-gray-600 mb-3">
          <Power size={32} className={cranks > 0 ? 'text-yellow-500 animate-spin' : ''} style={{ animationDuration: cranks > 0 ? '0.5s' : '0s' }} />
        </div>

        <h2 className="text-base font-extrabold text-white tracking-wider mb-1">
          GERADOR A DIESEL DE EMERGÊNCIA
        </h2>
        
        <p className="text-xs text-gray-400 max-w-sm mb-6 leading-relaxed">
          A rede interligada nacional sofreu colapso total. Para restaurar o fornecimento de energia ao ecossistema KUVONA, é necessário puxar a corda de ignição manualmente para gerar compressão nos pistões.
        </p>

        {/* Compression Meter */}
        <div className="w-full bg-black border-2 border-[#333] h-4 p-0.5 mb-6 relative">
          <div 
            className="h-full bg-yellow-500 transition-all duration-300" 
            style={{ width: `${(cranks / requiredCranks) * 100}%` }}
          />
          <div className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-white mix-blend-difference">
            COMPRESSÃO DO MOTOR: {cranks}/{requiredCranks}
          </div>
        </div>

        {/* Pull Cord Button */}
        <button
          onClick={handleCrank}
          disabled={cranks >= requiredCranks}
          className="w-full py-4 bg-yellow-500 hover:bg-yellow-400 active:scale-95 text-black font-extrabold text-sm tracking-widest cursor-pointer transition-all disabled:opacity-50 disabled:cursor-default border-b-4 border-yellow-700 active:border-b-0"
        >
          {cranks >= requiredCranks ? (
            <span className="flex items-center justify-center gap-2">
              <Zap size={16} className="animate-bounce" /> MOTOR LIGADO! RESTAURANDO...
            </span>
          ) : (
            "PUXAR CORDA DE IGNIÇÃO"
          )}
        </button>

        {/* Auxiliary instructions */}
        <div className="text-[9px] text-gray-500 mt-4 flex items-center gap-1">
          <AlertOctagon size={10} /> Dica: Clique com firmeza para vencer a inércia mecânica.
        </div>
      </div>

      {/* Subtle ambient lighting simulation */}
      <div className="absolute bottom-4 text-[9px] text-gray-700 font-mono">
        SISTEMA DE SUPORTE À VIDA // MZN-MATRIX BATERIA: 0%
      </div>
    </div>
  );
};
