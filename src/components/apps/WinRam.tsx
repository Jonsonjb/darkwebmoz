import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { notify } from '../../utils/notify';
import { 
  Cpu, 
  HelpCircle, 
  RotateCcw, 
  Layers, 
  AlertTriangle,
  CheckCircle 
} from 'lucide-react';

interface FrameSlot {
  frameId: number;
  pageNumber: number | null;
  loadedAt: number | null;
}

export const WinRam: React.FC = () => {
  // Memória Física com capacidade para 4 Frames
  const [frames, setFrames] = useState<FrameSlot[]>([
    { frameId: 0, pageNumber: null, loadedAt: null },
    { frameId: 1, pageNumber: null, loadedAt: null },
    { frameId: 2, pageNumber: null, loadedAt: null },
    { frameId: 3, pageNumber: null, loadedAt: null }
  ]);

  const [pageFaults, setPageFaults] = useState<number>(0);
  const [totalAccesses, setTotalAccesses] = useState<number>(0);
  const [lastAction, setLastAction] = useState<string>('Memória limpa. Envie requisições de páginas.');

  // Algoritmo FIFO (First-In, First-Out)
  const handleRequestPage = (page: number) => {
    setTotalAccesses(prev => prev + 1);

    // 1. Verifica se a página já está carregada em algum Frame físico
    const isHit = frames.some(f => f.pageNumber === page);

    if (isHit) {
      playSound('click');
      setLastAction(`Page Hit: A Página ${page} já se encontra alocada na RAM física.`);
      return;
    }

    // 2. Page Fault! A página não está na RAM.
    playSound('error');
    setPageFaults(prev => prev + 1);

    setFrames(prevFrames => {
      // Procura se há algum Frame vazio
      const emptySlotIndex = prevFrames.findIndex(f => f.pageNumber === null);

      if (emptySlotIndex !== -1) {
        // Aloca no primeiro Frame vazio
        const next = [...prevFrames];
        next[emptySlotIndex] = {
          frameId: emptySlotIndex,
          pageNumber: page,
          loadedAt: Date.now()
        };
        setLastAction(`Page Fault: Página ${page} carregada no Frame livre ${emptySlotIndex}.`);
        return next;
      }

      // Se a RAM estiver cheia, aplica FIFO: encontra a página carregada há mais tempo
      let oldestIndex = 0;
      let oldestTime = prevFrames[0].loadedAt || Date.now();

      for (let i = 1; i < prevFrames.length; i++) {
        const t = prevFrames[i].loadedAt || Date.now();
        if (t < oldestTime) {
          oldestTime = t;
          oldestIndex = i;
        }
      }

      const evictedPage = prevFrames[oldestIndex].pageNumber;
      const next = [...prevFrames];
      next[oldestIndex] = {
        frameId: oldestIndex,
        pageNumber: page,
        loadedAt: Date.now()
      };

      setLastAction(`Page Fault (FIFO): RAM cheia. A Página ${evictedPage} foi ejetada do Frame ${oldestIndex} para alocar a Página ${page}.`);
      
      // Se a taxa de Page Faults for muito alta, avisa
      const faultRate = ((pageFaults + 1) / (totalAccesses + 1)) * 100;
      if (faultRate > 70 && totalAccesses > 4) {
        notify("Alta taxa de Page Faults! O sistema está a sofrer de *Thrashing* e a consumir armazenamento virtual em excesso.", "warning", "SOBRECARGA DE PAGINAÇÃO");
      }

      return next;
    });
  };

  const handleReset = () => {
    playSound('click');
    setFrames([
      { frameId: 0, pageNumber: null, loadedAt: null },
      { frameId: 1, pageNumber: null, loadedAt: null },
      { frameId: 2, pageNumber: null, loadedAt: null },
      { frameId: 3, pageNumber: null, loadedAt: null }
    ]);
    setPageFaults(0);
    setTotalAccesses(0);
    setLastAction('Memória física reiniciada.');
    notify("Tabelas de paginação da RAM redefinidas com sucesso.", "success", "RAM LIMPA");
  };

  const faultRate = totalAccesses > 0 ? Math.floor((pageFaults / totalAccesses) * 100) : 0;

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none font-mono">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Cpu className="text-[#00ff88]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ff88]">GESTOR DE MEMÓRIA VIRTUAL // WIN_RAM</div>
          <div className="text-[9px] text-[var(--text-muted)]">Alocação de Frames Físicos na RAM e Algoritmo de Substituição FIFO</div>
        </div>
      </div>

      {/* Info Notice */}
      <div className="bg-[#001a0e] border border-[#00ff88]/30 p-2 mb-3 text-[10px] text-[#b3ffcc] flex items-center gap-2">
        <HelpCircle size={20} className="text-[#00ff88] shrink-0" />
        <div>
          <span className="font-bold">Mecânica do Kernel:</span> Envie requisições de páginas. Se a RAM física estiver cheia, o algoritmo <strong>FIFO</strong> ejeta a página mais antiga, gerando um <em>Page Fault</em>!
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-between max-w-md mx-auto w-full">
        
        {/* Memory Telemetry Dials */}
        <div className="grid grid-cols-3 gap-2 text-center">
          
          <div className="bg-[#020502] border border-[#00ff88]/20 p-2">
            <span className="text-[8px] text-[var(--text-muted)] block mb-0.5">ACESSOS TOTAIS</span>
            <span className="text-lg font-extrabold text-white font-mono">{totalAccesses}</span>
          </div>

          <div className="bg-[#020502] border border-[#00ff88]/20 p-2">
            <span className="text-[8px] text-[var(--text-muted)] block mb-0.5">PAGE FAULTS</span>
            <span className="text-lg font-extrabold text-[#ff3333] font-mono animate-pulse">{pageFaults}</span>
          </div>

          <div className={`p-2 border ${faultRate > 60 ? 'bg-[#330000] border-[#ff3333]' : 'bg-[#020502] border-[#00ff88]/20'}`}>
            <span className="text-[8px] text-[var(--text-muted)] block mb-0.5">TAXA DE FALHAS</span>
            <span className={`text-lg font-extrabold font-mono ${faultRate > 60 ? 'text-[#ff3333]' : 'text-[#00ff88]'}`}>
              {faultRate}%
            </span>
          </div>

        </div>

        {/* Physical RAM Frames Grid */}
        <div className="my-3">
          <span className="text-[9px] text-[var(--text-muted)] block mb-1 font-bold">
            // GRELHA DE FRAMES FÍSICOS DA RAM (CAPACIDADE: 4):
          </span>

          <div className="grid grid-cols-2 gap-2.5">
            {frames.map((f) => {
              const isOccupied = f.pageNumber !== null;

              return (
                <div key={f.frameId} className={`p-2.5 border-2 flex flex-col justify-between ${
                  isOccupied ? 'bg-[#002611] border-[#00ff88]' : 'bg-[#050505] border-gray-800'
                }`}>
                  <div className="flex items-center justify-between text-[9px] text-gray-400 mb-1">
                    <span>FRAME {f.frameId}</span>
                    <span>{isOccupied ? 'ALOCADO' : 'LIVRE'}</span>
                  </div>

                  <div className="text-center my-1">
                    {isOccupied ? (
                      <span className="text-sm font-extrabold text-white font-mono">
                        PÁGINA {f.pageNumber}
                      </span>
                    ) : (
                      <span className="text-xs text-gray-600 font-mono">
                        [ VAZIO ]
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Page Request Interface */}
        <div className="bg-[#020502] border border-[#00ff88]/20 p-2.5">
          <span className="text-[9px] text-[#00ff88] font-bold block mb-1.5">
            // SIMULAR REQUISIÇÃO DE PÁGINA VIRTUAL:
          </span>

          <div className="grid grid-cols-5 gap-1.5 mb-2.5">
            {[1, 2, 3, 4, 5].map(p => (
              <button
                key={p}
                onClick={() => handleRequestPage(p)}
                className="py-1.5 bg-black hover:bg-[#00ff88]/20 border border-[#00ff88]/40 text-white hover:text-[#00ff88] font-bold text-xs font-mono transition-colors"
              >
                P{p}
              </button>
            ))}
          </div>

          {/* Last Action Output Display */}
          <div className="bg-black p-1.5 border border-gray-900 text-[9px] text-[#00ff88] min-h-[28px] flex items-center">
            {lastAction}
          </div>
        </div>

        {/* Reset & Status check */}
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-1 text-[9px] text-[var(--text-muted)]">
            {faultRate > 60 ? (
              <span className="text-[#ff3333] flex items-center gap-0.5 font-bold">
                <AlertTriangle size={10} /> THRASHING DETECTADO
              </span>
            ) : (
              <span className="text-[#00ff88] flex items-center gap-0.5">
                <CheckCircle size={10} /> PAGINAÇÃO ESTÁVEL
              </span>
            )}
          </div>

          <button
            onClick={handleReset}
            className="px-3 py-1 bg-black hover:bg-white/5 border border-gray-700 text-gray-400 hover:text-white text-xs font-bold transition-colors flex items-center gap-1"
          >
            <RotateCcw size={10} />
            <span>Limpar RAM</span>
          </button>
        </div>

      </div>

      {/* Footer Info */}
      <div className="mt-2 text-[8px] text-[var(--text-muted)] flex justify-between">
        <span className="flex items-center gap-1">
          <Layers size={8} /> REPLACEMENT: FIFO_QUEUE
        </span>
        <span>PAGE_SIZE: 4KB</span>
      </div>

    </div>
  );
};
