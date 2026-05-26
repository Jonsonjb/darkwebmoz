import React, { useState, useEffect } from 'react';
import { HardwareItem } from '../../types';
import { playSound } from '../../utils/sound';
import { HardDrive, Cpu, Plus, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

interface PcBuilderProps {
  meticais: number;
  setMeticais: React.Dispatch<React.SetStateAction<number>>;
  hardware: HardwareItem[];
  buyHardware: (id: string) => void;
  addAchievement: (id: string) => void;
}

export const PcBuilder: React.FC<PcBuilderProps> = ({
  meticais,
  hardware,
  buyHardware
}) => {
  // Chaotic Chart state
  const [chartPoints, setChartPoints] = useState<number[]>([40, 45, 30, 50, 80, 20, 60, 90, 75, 110]);
  const [coinPrice, setCoinPrice] = useState<number>(110);
  const [priceTrend, setPriceTrend] = useState<'up' | 'down'>('up');

  useEffect(() => {
    const chartInterval = setInterval(() => {
      setChartPoints((prev) => {
        const last = prev[prev.length - 1];
        // Fluctuate wildly
        const change = (Math.random() - 0.48) * 30; 
        const next = Math.max(10, Math.min(200, Math.floor(last + change)));
        
        setCoinPrice(next);
        setPriceTrend(next >= last ? 'up' : 'down');

        const updated = [...prev.slice(1), next];
        return updated;
      });
    }, 2500);

    return () => clearInterval(chartInterval);
  }, []);

  const totalHashrate = hardware.reduce((acc, item) => acc + (item.hashrate * item.count), 0);

  // Generate an SVG path from chartPoints
  const generateSvgPath = () => {
    const width = 500;
    const height = 100;
    const maxVal = 210;

    return chartPoints.map((val, idx) => {
      const x = (idx / (chartPoints.length - 1)) * width;
      const y = height - (val / maxVal) * height;
      return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <div className="flex items-center gap-2">
          <HardDrive className="text-[#00ff88]" size={18} />
          <div>
            <div className="text-xs font-bold text-[#00ff88]">SIMULADOR DE MINERAÇÃO E HARDWARE</div>
            <div className="text-[9px] text-[var(--text-muted)]">Monte Rigs Caóticas // Renda Passiva em MZN</div>
          </div>
        </div>

        {/* Global Output */}
        <div className="bg-[#001a0e] px-2.5 py-1 border border-[#00ff88]/40 text-right">
          <div className="text-[8px] text-[var(--text-muted)]">PODER DE MINERAÇÃO</div>
          <div className="text-xs font-extrabold text-[#00ff88]">
            +{totalHashrate.toLocaleString()} <span className="text-[9px] font-normal">MZN/s</span>
          </div>
        </div>
      </div>

      {/* Chaotic Crypto Chart Section */}
      <div className="bg-black/80 border border-[var(--border-color)]/20 p-2 mb-3">
        <div className="flex items-center justify-between text-[10px] mb-1">
          <span className="text-[var(--text-muted)] font-bold">// COTAÇÃO DEEP_METICAL_COIN (DMC)</span>
          <div className="flex items-center gap-1">
            {priceTrend === 'up' ? (
              <TrendingUp size={12} className="text-[#00ff88]" />
            ) : (
              <TrendingDown size={12} className="text-[var(--alert-color)]" />
            )}
            <span className={priceTrend === 'up' ? 'text-[#00ff88] font-bold' : 'text-[var(--alert-color)] font-bold'}>
              {coinPrice} MZN
            </span>
          </div>
        </div>

        {/* Dynamic SVG Graph */}
        <div className="w-full h-16 bg-[#030303] relative overflow-hidden border border-[var(--border-color)]/10">
          {/* Background grid lines */}
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-10">
            <div className="border-b border-[var(--text-main)] w-full h-px" />
            <div className="border-b border-[var(--text-main)] w-full h-px" />
            <div className="border-b border-[var(--text-main)] w-full h-px" />
          </div>

          <svg className="w-full h-full overflow-visible" viewBox="0 0 500 100" preserveAspectRatio="none">
            <path
              d={generateSvgPath()}
              fill="none"
              stroke={priceTrend === 'up' ? '#00ff88' : '#ff3333'}
              strokeWidth="2"
              className="transition-all duration-300"
            />
          </svg>

          <div className="absolute bottom-0 right-1 text-[7px] text-[var(--text-muted)]">
            Gráfico de flutuação altamente irracional
          </div>
        </div>
      </div>

      {/* Hardware Upgrades Catalog */}
      <div className="flex-1 flex flex-col">
        <div className="text-[10px] text-[var(--text-muted)] mb-1 font-bold">
          // PEÇAS DE COMPUTADOR DISPONÍVEIS
        </div>

        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {hardware.map((item) => {
            const canAfford = meticais >= item.cost;
            return (
              <div
                key={item.id}
                className={`flex items-center justify-between p-2 border transition-all ${
                  item.count > 0 
                    ? 'bg-black/80 border-[#00ff88]/40' 
                    : 'bg-black/40 border-[var(--border-color)]/10'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5 p-1 bg-black border border-[var(--border-color)]/30 text-[#00ff88]">
                    <Cpu size={14} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[var(--text-main)] flex items-center gap-1.5">
                      <span>{item.name}</span>
                      {item.count > 0 && (
                        <span className="text-[9px] bg-[#00ff88]/20 text-[#00ff88] px-1 font-mono">
                          x{item.count}
                        </span>
                      )}
                    </div>
                    <div className="text-[9px] text-[var(--text-muted)] max-w-xs">
                      {item.description}
                    </div>
                    <div className="text-[9px] text-[#00ff88] mt-0.5 font-bold">
                      Rende: +{item.hashrate} MZN/s
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (canAfford) {
                      playSound('coin');
                      buyHardware(item.id);
                    } else {
                      playSound('error');
                    }
                  }}
                  disabled={!canAfford}
                  className={`px-3 py-1.5 border text-xs font-bold flex items-center gap-1 transition-all cursor-pointer ${
                    canAfford 
                      ? 'bg-[#00ff88]/10 border-[#00ff88] text-[#00ff88] hover:bg-[#00ff88] hover:text-black' 
                      : 'bg-black/40 border-gray-800 text-gray-600 cursor-not-allowed'
                  }`}
                >
                  <Plus size={12} />
                  <span>{item.cost.toLocaleString()}</span>
                  <DollarSign size={10} className="inline" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 text-center">
        *Rendimento creditado automaticamente a cada 1 segundo no seu saldo de Cripto-Meticais.
      </div>
    </div>
  );
};
