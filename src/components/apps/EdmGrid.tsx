import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { AlertTriangle, Power, RefreshCw } from 'lucide-react';

interface EdmGridProps {
  triggerBlackout: () => void;
  addAchievement: (id: string) => void;
}

export const EdmGrid: React.FC<EdmGridProps> = ({ triggerBlackout, addAchievement }) => {
  const [gridLoads, setGridLoads] = useState({
    maputo: 88,
    beira: 62,
    nampula: 95,
    tete: 40,
  });

  const handleRandomize = () => {
    playSound('click');
    setGridLoads({
      maputo: 70 + Math.floor(Math.random() * 25),
      beira: 50 + Math.floor(Math.random() * 40),
      nampula: 80 + Math.floor(Math.random() * 20),
      tete: 30 + Math.floor(Math.random() * 30),
    });
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      {/* Header telemetry */}
      <div className="border-b border-[var(--border-color)]/40 pb-2 mb-3 flex items-center justify-between">
        <div>
          <div className="text-xs font-bold text-[var(--alert-color)] flex items-center gap-1">
            <AlertTriangle size={14} /> REDE ELÉTRICA NACIONAL (EDM)
          </div>
          <div className="text-[9px] text-[var(--text-muted)]">
            Controle de Carga de Cahora Bassa // Distribuição Subversiva
          </div>
        </div>

        <button
          onClick={handleRandomize}
          title="Recalibrar Cargas"
          className="p-1 bg-black border border-[var(--border-color)] text-[var(--text-main)] hover:bg-[var(--text-main)] hover:text-black transition-colors cursor-pointer"
        >
          <RefreshCw size={12} />
        </button>
      </div>

      {/* Regional Grid Status */}
      <div className="grid grid-cols-2 gap-2.5 mb-4">
        {Object.entries(gridLoads).map(([region, load]) => {
          let statusColor = 'text-[var(--text-main)]';
          let barColor = 'bg-[var(--text-main)]';
          if (load > 85) {
            statusColor = 'text-[var(--alert-color)]';
            barColor = 'bg-[var(--alert-color)]';
          } else if (load > 70) {
            statusColor = 'text-[#ffcc00]';
            barColor = 'bg-[#ffcc00]';
          }

          return (
            <div key={region} className="bg-black/60 border border-[var(--border-color)]/30 p-2">
              <div className="flex items-center justify-between text-xs mb-1 font-bold">
                <span className="uppercase">{region}</span>
                <span className={statusColor}>{load}%</span>
              </div>
              {/* Load Bar */}
              <div className="w-full bg-[var(--bg-header)] h-1.5 border border-[var(--border-color)]/20 overflow-hidden">
                <div 
                  className={`h-full ${barColor} transition-all duration-500`} 
                  style={{ width: `${load}%` }}
                />
              </div>
              <div className="text-[8px] text-[var(--text-muted)] mt-1 flex justify-between">
                <span>Status:</span>
                <span className={load > 85 ? 'text-[var(--alert-color)] font-bold animate-pulse' : 'text-[var(--text-muted)]'}>
                  {load > 85 ? 'SOBRECARGA' : 'ESTÁVEL'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Primary Action: Total Power Cut */}
      <div className="mt-auto border-2 border-[var(--alert-color)] bg-[#1a0000] p-3 flex flex-col items-center text-center">
        <div className="text-xs font-bold text-[var(--alert-color)] mb-1 uppercase tracking-wider">
          Ação de Nível de Estado Maior
        </div>
        <div className="text-[10px] text-[var(--text-muted)] mb-3 max-w-xs">
          Atenção: Ativar o corte derrubará as subestações de todo o país. O site entrará em blecaute total até que o gerador a diesel seja acionado manually.
        </div>

        <button
          onClick={() => {
            playSound('blackout');
            addAchievement('blackout_master');
            triggerBlackout();
          }}
          className="w-full py-2.5 bg-[var(--alert-color)] hover:bg-[#ff0000] text-black font-extrabold text-xs tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-all animate-pulse shadow-[0_0_15px_rgba(255,51,51,0.6)]"
        >
          <Power size={16} />
          CORTE TOTAL DE ENERGIA
        </button>
      </div>

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 text-center">
        *Aviso legal: O KUVONA não se responsabiliza por peixe estragado no congelador.
      </div>
    </div>
  );
};
