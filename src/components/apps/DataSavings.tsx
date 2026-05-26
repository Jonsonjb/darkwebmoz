import React, { useState, useEffect } from 'react';
import { playSound } from '../../utils/sound';
import { 
  Database, 
  Sliders, 
  ShieldCheck, 
  Activity, 
  RefreshCw, 
  Zap,
  CheckCircle
} from 'lucide-react';

interface DataSavingsProps {
  addAchievement: (id: string) => void;
}

interface ProcessItem {
  id: string;
  name: string;
  consumption: number; // KB/s
  isThrottled: boolean;
  category: string;
}

export const DataSavings: React.FC<DataSavingsProps> = ({ addAchievement }) => {
  const [compressionEnabled, setCompressionEnabled] = useState<boolean>(() => {
    return localStorage.getItem('kuvona_data_compression') === 'true';
  });

  const [zeroCostMode, setZeroCostMode] = useState<boolean>(() => {
    return localStorage.getItem('kuvona_zero_cost') === 'true';
  });

  // Lista de processos que consomem os preciosos megas
  const [processes, setProcesses] = useState<ProcessItem[]>([
    { id: 'p_1', name: 'Sincronização P2P Syndicate', consumption: 45, isThrottled: false, category: 'Fundo' },
    { id: 'p_2', name: 'Streaming da Wayback Engine', consumption: 120, isThrottled: false, category: 'Mídia' },
    { id: 'p_3', name: 'Telemetria do Chapa 2000', consumption: 85, isThrottled: false, category: 'Radar' },
    { id: 'p_4', name: 'Atualização da Bolsa de Ações', consumption: 30, isThrottled: false, category: 'Finanças' },
    { id: 'p_5', name: 'Anúncios em Loop da Operadora', consumption: 210, isThrottled: false, category: 'Intrusivo' }
  ]);

  const [savedMegabytes, setSavedMegabytes] = useState<number>(() => {
    const saved = localStorage.getItem('kuvona_saved_mb');
    return saved ? parseFloat(saved) : 12.5;
  });

  // Salvar configurações
  useEffect(() => {
    localStorage.setItem('kuvona_data_compression', compressionEnabled.toString());
  }, [compressionEnabled]);

  useEffect(() => {
    localStorage.setItem('kuvona_zero_cost', zeroCostMode.toString());
  }, [zeroCostMode]);

  useEffect(() => {
    localStorage.setItem('kuvona_saved_mb', savedMegabytes.toString());
  }, [savedMegabytes]);

  // Simulação de acumulação de megas poupados
  useEffect(() => {
    const interval = setInterval(() => {
      let savingRate = 0;
      if (compressionEnabled) savingRate += 0.05;
      if (zeroCostMode) savingRate += 0.12;

      // Adiciona poupança por cada processo estrangulado
      const throttledCount = processes.filter(p => p.isThrottled).length;
      savingRate += throttledCount * 0.02;

      if (savingRate > 0) {
        setSavedMegabytes(prev => Number((prev + savingRate).toFixed(2)));
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [compressionEnabled, zeroCostMode, processes]);

  const handleToggleCompression = () => {
    playSound('click');
    const next = !compressionEnabled;
    setCompressionEnabled(next);
    if (next) {
      playSound('success');
      addAchievement('academy_scholar');
    }
  };

  const handleToggleZeroCost = () => {
    playSound('click');
    const next = !zeroCostMode;
    setZeroCostMode(next);
    if (next) {
      playSound('mamba');
      addAchievement('virtual_pc_master');
      alert("/// MODO CUSTO-ZERO ATIVADO ///\n\nO tráfego do sistema foi redirecionado para túneis de pacotes USSD não tarifados. O consumo da sua franquia de dados foi reduzido ao mínimo absoluto!");
    }
  };

  const handleThrottleProcess = (id: string) => {
    playSound('click');
    setProcesses(prev => prev.map(p => {
      if (p.id === id) {
        return { ...p, isThrottled: !p.isThrottled };
      }
      return p;
    }));
  };

  // Cálculo do consumo atual
  const totalConsumption = processes.reduce((acc, p) => {
    return acc + (p.isThrottled ? Math.floor(p.consumption * 0.1) : p.consumption);
  }, 0);

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Database className="text-[#00ff88]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ff88]">SISTEMA DE POUPANÇA DE DADOS // MZN_DATAPOOL</div>
          <div className="text-[9px] text-[var(--text-muted)]">Otimização de Largura de Banda, Compressão de Pacotes e Modo Custo-Zero</div>
        </div>
      </div>

      {/* Info Perks Banner */}
      <div className="bg-[#001a0e] border border-[#00ff88]/40 p-2 mb-3 text-[10px] text-[#b3ffcc] flex items-center gap-2">
        <ShieldCheck size={24} className="text-[#00ff88] shrink-0" />
        <div>
          <span className="font-bold">Preservação de Saldo:</span> Em Moçambique, cada megabyte conta. Utilize este painel para estrangular processos secundários e ativar a compressão GZip, evitando que a operadora consuma o seu saldo principal.
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col gap-3 overflow-y-auto pr-1">
        
        {/* Top Dashboard: Savings Telemetry */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          
          <div className="bg-[#050505] border border-[var(--border-color)]/20 p-2.5">
            <span className="text-[8px] text-[var(--text-muted)] block mb-0.5 font-mono">MEGAS POUPADOS:</span>
            <div className="text-lg font-extrabold text-white font-mono">
              {savedMegabytes} <span className="text-xs text-[#00ff88]">MB</span>
            </div>
          </div>

          <div className="bg-[#050505] border border-[var(--border-color)]/20 p-2.5">
            <span className="text-[8px] text-[var(--text-muted)] block mb-0.5 font-mono">CONSUMO ATUAL:</span>
            <div className="text-lg font-extrabold text-[#ffcc00] font-mono">
              {totalConsumption} <span className="text-xs">KB/s</span>
            </div>
          </div>

          <div className="bg-[#050505] border border-[var(--border-color)]/20 p-2.5">
            <span className="text-[8px] text-[var(--text-muted)] block mb-0.5 font-mono">ESTADO DA POUPANÇA:</span>
            <div className="text-xs font-bold mt-1">
              {compressionEnabled || zeroCostMode ? (
                <span className="text-[#00ff88] flex items-center gap-1">
                  <CheckCircle size={12} /> OTIMIZADO
                </span>
              ) : (
                <span className="text-[#ff3333] animate-pulse">
                  CONSUMO MÁXIMO
                </span>
              )}
            </div>
          </div>

        </div>

        {/* Primary Toggles: Compression & Zero Cost */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          
          {/* Toggle Compression */}
          <button
            onClick={handleToggleCompression}
            className={`p-3 border text-left flex flex-col justify-between transition-all cursor-pointer ${
              compressionEnabled 
                ? 'bg-[#001a0e] border-[#00ff88]' 
                : 'bg-black border-gray-800 text-gray-600 hover:border-[#00ff88]/40'
            }`}
          >
            <div className="flex items-center justify-between w-full">
              <span className="text-xs font-bold text-white flex items-center gap-1">
                <Sliders size={14} className="text-[#00ff88]" />
                Compressão Extrema (GZip)
              </span>
              <span className={`text-[8px] px-1 font-mono ${compressionEnabled ? 'bg-[#00ff88] text-black font-bold' : 'bg-gray-800 text-gray-400'}`}>
                {compressionEnabled ? 'ATIVO' : 'INATIVO'}
              </span>
            </div>
            <div className="text-[9px] text-[var(--text-muted)] mt-1">
              Reduz a qualidade de imagens de fundo e compacta *strings* JS antes da renderização.
            </div>
          </button>

          {/* Toggle Zero Cost Mode */}
          <button
            onClick={handleToggleZeroCost}
            className={`p-3 border text-left flex flex-col justify-between transition-all cursor-pointer ${
              zeroCostMode 
                ? 'bg-[#1a000e] border-[#00ff88]' 
                : 'bg-black border-gray-800 text-gray-600 hover:border-[#00ff88]/40'
            }`}
          >
            <div className="flex items-center justify-between w-full">
              <span className="text-xs font-bold text-white flex items-center gap-1">
                <Zap size={14} className="text-[#ffcc00]" />
                Modo "Custo-Zero"
              </span>
              <span className={`text-[8px] px-1 font-mono ${zeroCostMode ? 'bg-[#ffcc00] text-black font-bold animate-pulse' : 'bg-gray-800 text-gray-400'}`}>
                {zeroCostMode ? 'ATIVO' : 'INATIVO'}
              </span>
            </div>
            <div className="text-[9px] text-[var(--text-muted)] mt-1">
              Encapsula a telemetria em túneis USSD gratuitos da operadora.
            </div>
          </button>

        </div>

        {/* Process Bandwidth Throttling Section */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="text-[10px] text-[var(--text-muted)] mb-1 font-bold flex items-center gap-1">
            <Activity size={12} />
            <span>AUDITORIA DE PROCESSOS E LARGURA DE BANDA:</span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
            {processes.map((proc) => {
              const currentConsumption = proc.isThrottled ? Math.floor(proc.consumption * 0.1) : proc.consumption;

              return (
                <div key={proc.id} className="bg-[#050505] border border-[var(--border-color)]/10 p-2 flex items-center justify-between">
                  <div className="flex-1 pr-2">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-white">{proc.name}</span>
                      <span className="text-[8px] bg-black px-1 border border-gray-800 text-gray-400 font-mono">
                        {proc.category}
                      </span>
                    </div>

                    <div className="text-[9px] text-[var(--text-muted)] font-mono mt-0.5">
                      Consumo: <strong className={proc.isThrottled ? 'text-[#00ff88]' : 'text-[#ffcc00]'}>{currentConsumption} KB/s</strong>
                    </div>
                  </div>

                  <button
                    onClick={() => handleThrottleProcess(proc.id)}
                    className={`px-2.5 py-1 text-[9px] font-bold font-mono border transition-colors cursor-pointer shrink-0 ${
                      proc.isThrottled 
                        ? 'bg-[#003311] text-[#00ff88] border-[#00ff88]' 
                        : 'bg-[#330000] text-[#ff3333] border-[#ff3333] hover:bg-[#ff3333] hover:text-black'
                    }`}
                  >
                    {proc.isThrottled ? '✓ Estrangulado' : 'Estrangular'}
                  </button>
                </div>
              );
            })}
          </div>

        </div>

      </div>

      {/* Bottom Optimization Trigger */}
      <div className="pt-2 border-t border-[var(--border-color)]/20 mt-2 flex items-center justify-between text-[9px] text-[var(--text-muted)]">
        <span>MOTOR: KUVONA_COMPRESSOR_V2</span>
        
        <button
          onClick={() => {
            playSound('success');
            setProcesses(prev => prev.map(p => ({ ...p, isThrottled: true })));
            alert("/// LARGURA DE BANDA PRESERVADA ///\n\nTodos os processos secundários foram estrangulados com sucesso!");
          }}
          className="text-[#00ff88] hover:underline flex items-center gap-0.5"
        >
          <RefreshCw size={8} /> Estrangular Todos os Processos
        </button>
      </div>

    </div>
  );
};
