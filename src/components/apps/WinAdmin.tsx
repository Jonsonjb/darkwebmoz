import React from 'react';
import { playSound } from '../../utils/sound';
import { notify } from '../../utils/notify';
import { 
  ShieldCheck, 
  DollarSign, 
  Sliders, 
  Zap, 
  CheckSquare 
} from 'lucide-react';

interface WinAdminProps {
  setMeticais: React.Dispatch<React.SetStateAction<number>>;
  systemMultiplier: number;
  setSystemMultiplier: React.Dispatch<React.SetStateAction<number>>;
  addAchievement: (id: string) => void;
}

export const WinAdmin: React.FC<WinAdminProps> = ({
  setMeticais,
  systemMultiplier,
  setSystemMultiplier,
  addAchievement
}) => {
  const handleInjectCapital = () => {
    playSound('mamba');
    // Injeta imediatamente 2 Mil Milhões (2.000.000.000) de cMZN
    setMeticais(prev => prev + 2000000000);
    notify("2 Bilhões de Cripto-Meticais foram injetados instantaneamente na sua carteira de sessão!", "success", "INJEÇÃO DE CAPITAL");
    addAchievement('virtual_pc_master');
  };

  const handleSetMultiplier = (val: number) => {
    playSound('click');
    setSystemMultiplier(val);
    notify(`Multiplicador do Sistema configurado para x${val}.`, 'info', 'CALIBRAÇÃO DO KERNEL');
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none font-mono">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <ShieldCheck className="text-[#00ff88]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ff88]">PAINEL DE ADMINISTRAÇÃO CENTRAL // WIN_ADMIN</div>
          <div className="text-[9px] text-[var(--text-muted)]">Injeção de Capital em Massa e Multiplicadores do Sistema</div>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-between max-w-md mx-auto w-full">
        
        {/* Section 1: Capital Injection */}
        <div className="bg-[#050101] border-2 border-[#00ff88]/40 p-3 flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-[#00ff88]/10 rounded-full flex items-center justify-center text-[#00ff88] mb-2">
            <DollarSign size={24} />
          </div>

          <div className="text-xs font-bold text-white mb-1">
            INJEÇÃO INSTANTÂNEA DE CAPITAL
          </div>
          
          <p className="text-[10px] text-[var(--text-muted)] leading-relaxed mb-4">
            Ativa os protocolos do Tesouro Central para injetar diretamente <strong>2 Bilhões de cMZN</strong> na sua conta de sessão, saltando todas as barreiras da economia oculta.
          </p>

          <button
            onClick={handleInjectCapital}
            className="w-full py-3 bg-[#00ff88] hover:bg-[#33ff99] text-black font-extrabold text-xs tracking-wider transition-all shadow-[0_0_20px_rgba(0,255,136,0.4)] flex items-center justify-center gap-1"
          >
            <Zap size={14} />
            <span>INJETAR 2.000.000.000 cMZN</span>
          </button>
        </div>

        {/* Section 2: Multiplier Mode Selector */}
        <div className="bg-[#010502] border border-[#00ff88]/30 p-3 mt-3">
          <div className="text-[10px] text-[#00ff88] font-bold mb-2 flex items-center gap-1">
            <Sliders size={12} />
            <span>SELETOR DE MULTIPLICADOR DO SISTEMA:</span>
          </div>

          <p className="text-[9px] text-[var(--text-muted)] mb-3">
            O Modo Engenheiro (x100) aplica-se instantaneamente sobre os rendimentos de todas as mineradoras, tarefas de laboratório e fliperamas.
          </p>

          <div className="grid grid-cols-2 gap-2">
            
            <button
              onClick={() => handleSetMultiplier(1)}
              className={`py-2 text-xs font-bold border transition-all flex items-center justify-center gap-1 ${
                systemMultiplier === 1 
                  ? 'bg-[#00ff88] text-black border-[#00ff88]' 
                  : 'bg-black text-[var(--text-muted)] border-gray-800 hover:border-[#00ff88]/40'
              }`}
            >
              {systemMultiplier === 1 && <CheckSquare size={12} />}
              <span>Ganho Normal (x1)</span>
            </button>

            <button
              onClick={() => handleSetMultiplier(100)}
              className={`py-2 text-xs font-bold border transition-all flex items-center justify-center gap-1 ${
                systemMultiplier === 100 
                  ? 'bg-[#ffcc00] text-black border-[#ffcc00]' 
                  : 'bg-black text-[var(--text-muted)] border-gray-800 hover:border-[#ffcc00]/40'
              }`}
            >
              {systemMultiplier === 100 && <CheckSquare size={12} />}
              <span>Modo Engenheiro (x100)</span>
            </button>

          </div>
        </div>

        {/* Diagnostic Status Footer */}
        <div className="mt-4 pt-2 border-t border-[var(--border-color)]/20 text-[8px] text-[var(--text-muted)] flex justify-between">
          <span>KERNEL_MODE: UNRESTRICTED</span>
          <span>MULTIPLICADOR ATUAL: x{systemMultiplier}</span>
        </div>

      </div>

    </div>
  );
};
