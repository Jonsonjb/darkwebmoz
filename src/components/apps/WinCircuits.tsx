import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { 
  Cpu, 
  ToggleLeft, 
  ToggleRight, 
  Zap,
  HelpCircle 
} from 'lucide-react';

interface WinCircuitsProps {
  setMeticais: React.Dispatch<React.SetStateAction<number>>;
  systemMultiplier: number;
}

export const WinCircuits: React.FC<WinCircuitsProps> = ({
  setMeticais,
  systemMultiplier
}) => {
  const [inputA, setInputA] = useState<number>(0);
  const [inputB, setInputB] = useState<number>(0);
  const [selectedGate, setSelectedGate] = useState<'AND' | 'OR' | 'XOR'>('AND');

  // Lógica da Comporta Binária
  let output = 0;
  if (selectedGate === 'AND') {
    output = (inputA === 1 && inputB === 1) ? 1 : 0;
  } else if (selectedGate === 'OR') {
    output = (inputA === 1 || inputB === 1) ? 1 : 0;
  } else if (selectedGate === 'XOR') {
    output = (inputA !== inputB) ? 1 : 0;
  }

  const handleToggleA = () => {
    playSound('click');
    setInputA(prev => prev === 0 ? 1 : 0);
  };

  const handleToggleB = () => {
    playSound('click');
    setInputB(prev => prev === 0 ? 1 : 0);
  };

  const handleSelectGate = (gate: 'AND' | 'OR' | 'XOR') => {
    playSound('click');
    setSelectedGate(gate);
  };

  const handleManualClock = () => {
    playSound('click');
    // Pulso de clock manual recompensa o utilizador com créditos adicionais
    const baseCredits = 50;
    const finalCredits = baseCredits * systemMultiplier;
    setMeticais(prev => prev + finalCredits);
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none font-mono">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Cpu className="text-[#00ffff]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ffff]">PORTAS LÓGICAS DE HARDWARE // WIN_CIRCUITS</div>
          <div className="text-[9px] text-[var(--text-muted)]">Processador de Entradas Binárias e Pulsos de Clock Manuais</div>
        </div>
      </div>

      {/* Info Notice */}
      <div className="bg-[#001a1a] border border-[#00ffff]/30 p-2 mb-3 text-[10px] text-[#b3ffff] flex items-center gap-2">
        <HelpCircle size={20} className="text-[#00ffff] shrink-0" />
        <div>
          <span className="font-bold">Mecânica:</span> Altere os bits físicos de entrada e teste a comporta binária. Cada clique no <strong>Pulso de Clock Manual</strong> gera processamento que credita o saldo!
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-between max-w-md mx-auto w-full">
        
        {/* Section 1: Physical Bit Toggles */}
        <div className="bg-[#020505] border border-[#00ffff]/20 p-3">
          <div className="text-[10px] text-[#00ffff] font-bold mb-2">
            // ALTERADORES DE BITS FÍSICOS:
          </div>

          <div className="grid grid-cols-2 gap-3 text-center">
            
            <div className="bg-black p-2 border border-gray-800 flex flex-col items-center">
              <span className="text-[9px] text-[var(--text-muted)] block mb-1">ENTRADA A</span>
              <button
                onClick={handleToggleA}
                className="text-white hover:text-[#00ffff] transition-colors flex flex-col items-center gap-1 cursor-pointer"
              >
                {inputA === 1 ? (
                  <>
                    <ToggleRight size={32} className="text-[#00ff88]" />
                    <span className="text-xs font-bold text-[#00ff88]">1 (LIGADO)</span>
                  </>
                ) : (
                  <>
                    <ToggleLeft size={32} className="text-[#ff3333]" />
                    <span className="text-xs font-bold text-[#ff3333]">0 (DESLIGADO)</span>
                  </>
                )}
              </button>
            </div>

            <div className="bg-black p-2 border border-gray-800 flex flex-col items-center">
              <span className="text-[9px] text-[var(--text-muted)] block mb-1">ENTRADA B</span>
              <button
                onClick={handleToggleB}
                className="text-white hover:text-[#00ffff] transition-colors flex flex-col items-center gap-1 cursor-pointer"
              >
                {inputB === 1 ? (
                  <>
                    <ToggleRight size={32} className="text-[#00ff88]" />
                    <span className="text-xs font-bold text-[#00ff88]">1 (LIGADO)</span>
                  </>
                ) : (
                  <>
                    <ToggleLeft size={32} className="text-[#ff3333]" />
                    <span className="text-xs font-bold text-[#ff3333]">0 (DESLIGADO)</span>
                  </>
                )}
              </button>
            </div>

          </div>
        </div>

        {/* Section 2: Gate Selector */}
        <div className="bg-[#020505] border border-[#00ffff]/20 p-3 mt-2">
          <div className="text-[10px] text-[#00ffff] font-bold mb-1.5">
            // SELETOR DE COMPORTAS (GATES):
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {(['AND', 'OR', 'XOR'] as const).map((gate) => (
              <button
                key={gate}
                onClick={() => handleSelectGate(gate)}
                className={`py-1.5 text-xs font-bold border transition-all ${
                  selectedGate === gate 
                    ? 'bg-[#00ffff] text-black border-[#00ffff]' 
                    : 'bg-black text-[var(--text-muted)] border-gray-800 hover:border-[#00ffff]/40'
                }`}
              >
                {gate}
              </button>
            ))}
          </div>

          <div className="text-[8px] text-[var(--text-muted)] mt-1.5 text-center">
            {selectedGate === 'AND' && 'AND: Liga apenas se ambos os bits forem 1.'}
            {selectedGate === 'OR' && 'OR: Liga se pelo menos um bit for 1.'}
            {selectedGate === 'XOR' && 'XOR: Liga apenas se os bits forem diferentes.'}
          </div>
        </div>

        {/* Section 3: Output Processor LED */}
        <div className="bg-black border-2 border-gray-800 p-3 mt-2 flex items-center justify-between">
          <div>
            <span className="text-[8px] text-[var(--text-muted)] block">PROCESSADOR DE SAÍDA</span>
            <span className="text-xs font-bold text-white">RESULTADO LÓGICO:</span>
          </div>

          <div className="flex items-center gap-2">
            <div className={`w-4 h-4 rounded-full border border-white/20 ${
              output === 1 ? 'bg-[#00ff88] shadow-[0_0_15px_#00ff88]' : 'bg-[#ff3333] shadow-[0_0_15px_#ff3333]'
            }`} />
            
            <span className={`text-xs font-extrabold ${output === 1 ? 'text-[#00ff88]' : 'text-[#ff3333]'}`}>
              {output === 1 ? '1 - LIGADO' : '0 - DESLIGADO'}
            </span>
          </div>
        </div>

        {/* Section 4: Manual Clock Pulse */}
        <div className="mt-3">
          <button
            onClick={handleManualClock}
            className="w-full py-2.5 bg-[#00ff88]/20 hover:bg-[#00ff88] border border-[#00ff88] text-[#00ff88] hover:text-black font-extrabold text-xs transition-colors flex items-center justify-center gap-1"
          >
            <Zap size={12} />
            <span>PULSO DE CLOCK MANUAL (+{50 * systemMultiplier} cMZN)</span>
          </button>
        </div>

      </div>

      {/* Footer Info */}
      <div className="mt-2 text-[8px] text-[var(--text-muted)] flex justify-between">
        <span>IC: SN74LS00_SIM</span>
        <span>LATÊNCIA: 1ms</span>
      </div>

    </div>
  );
};
