import React, { useState, useEffect } from 'react';
import { playSound } from '../../utils/sound';
import { notify } from '../../utils/notify';
import { 
  Cpu, 
  Play, 
  RotateCcw, 
  Layers, 
  HelpCircle,
  HardDrive,
  ShieldCheck,
  CheckCircle,
  Activity
} from 'lucide-react';

interface CpuBiosSandboxProps {
  setMeticais: React.Dispatch<React.SetStateAction<number>>;
  addAchievement: (id: string) => void;
}

export const CpuBiosSandbox: React.FC<CpuBiosSandboxProps> = ({
  setMeticais,
  addAchievement
}) => {
  const [activeTab, setActiveTab] = useState<'cpu' | 'bios'>('cpu');

  // --- TAB 1: CPU FETCH-DECODE-EXECUTE CYCLE ---
  const [cycleStage, setCycleStage] = useState<'IDLE' | 'FETCH' | 'DECODE' | 'EXECUTE'>('IDLE');
  
  // Registers
  const [pc, setPc] = useState<number>(0x0040); // Program Counter
  const [mar, setMar] = useState<string>('0x0000'); // Memory Address Register
  const [mdr, setMarData] = useState<string>('0x0000'); // Memory Data Register
  const [cir, setCir] = useState<string>('NOP'); // Current Instruction Register
  const [acc, setAcc] = useState<number>(0); // Accumulator

  const [cpuLogs, setCpuLogs] = useState<string[]>([
    'KUVONA_CPU_CORE v1.0',
    'Ciclo de instrução ocioso. Pressione "Avançar Ciclo de Instrução" para processar.'
  ]);

  const rawInstructions = [
    { asm: 'LOAD 0x00A1', bin: '0001 0000 1010 0001', desc: 'Carrega o valor da memória para o Acumulador.' },
    { asm: 'ADD 0x00B2', bin: '0010 0000 1011 0010', desc: 'Soma o valor do endereço ao Acumulador.' },
    { asm: 'STORE 0x00C3', bin: '0011 0000 1100 0011', desc: 'Guarda o valor do Acumulador na RAM.' },
    { asm: 'JUMP 0x0040', bin: '0100 0000 0100 0000', desc: 'Altera o Program Counter para criar um loop.' }
  ];

  const handleNextCycle = () => {
    playSound('click');

    if (cycleStage === 'IDLE') {
      setCycleStage('FETCH');
      setMar(`0x${pc.toString(16).toUpperCase().padStart(4, '0')}`);
      setCpuLogs(l => [...l, `[FETCH]: Movendo PC (${pc.toString(16).toUpperCase()}) para o MAR.`]);
    } else if (cycleStage === 'FETCH') {
      setCycleStage('DECODE');
      // Pega instrução baseada no PC
      const instIdx = ((pc - 0x0040) / 2) % rawInstructions.length;
      const targetInst = rawInstructions[instIdx] || rawInstructions[0];
      
      setMarData(targetInst.bin);
      setCir(targetInst.asm);
      setCpuLogs(l => [...l, `[DECODE]: Lendo barramento. MDR carregado com "${targetInst.bin}". CIR configurado para "${targetInst.asm}".`]);
    } else if (cycleStage === 'DECODE') {
      setCycleStage('EXECUTE');
      const instIdx = ((pc - 0x0040) / 2) % rawInstructions.length;
      const targetInst = rawInstructions[instIdx] || rawInstructions[0];

      let nextAcc = acc;
      if (targetInst.asm.startsWith('LOAD')) nextAcc = 25;
      if (targetInst.asm.startsWith('ADD')) nextAcc += 50;

      setAcc(nextAcc);
      setCpuLogs(l => [...l, `[EXECUTE]: Sinais de controle ativados na ULA. Acumulador atualizado para ${nextAcc}.`]);
    } else {
      // Retorna ao Idle e avança PC
      setCycleStage('IDLE');
      setPc(prev => prev + 2);
      setCpuLogs(l => [...l, `[CYCLE_END]: Incrementando PC. Prontidão para próxima instrução.`]);

      // Recompensa
      playSound('coin');
      setMeticais(m => m + 150);
      notify("Ciclo de processamento de baixo nível concluído! +150 cMZN creditados.", 'success', 'CPU SANDBOX');
    }
  };

  const handleResetCpu = () => {
    playSound('boot');
    setCycleStage('IDLE');
    setPc(0x0040);
    setMar('0x0000');
    setMarData('0x0000');
    setCir('NOP');
    setAcc(0);
    setCpuLogs(['CPU Core reiniciado. Barramentos zerados.']);
  };

  // --- TAB 2: POST / BIOS BOOT SANDBOX ---
  const [biosStage, setBiosStage] = useState<number>(0);
  const [isBooting, setIsBooting] = useState<boolean>(false);
  const [biosLogs, setBiosLogs] = useState<string[]>([
    'KUVONA_UEFI_BIOS v2.4-MZ',
    'Pressione "Iniciar Sequência de Boot (POST)" para simular o arranque físico.'
  ]);

  const bootStages = [
    "Testando integridade da RAM de vídeo (VRAM)...",
    "Identificando barramentos PCI e controladores SATA...",
    "Verificando a presença de teclado e mouse analógicos...",
    "Lendo a tabela de partições GUID (GPT) no disco primário...",
    "Passando o controle para o carregador de inicialização (Bootloader)..."
  ];

  useEffect(() => {
    if (!isBooting) return;

    const interval = setInterval(() => {
      setBiosStage(prev => {
        const next = prev + 1;
        playSound('click');

        if (next <= bootStages.length) {
          setBiosLogs(l => [...l, `[POST]: ${bootStages[next - 1]}`]);
        }

        if (next >= bootStages.length + 1) {
          clearInterval(interval);
          
          setTimeout(() => {
            playSound('success');
            setIsBooting(false);
            setBiosLogs(l => [
              ...l,
              '',
              '✓ POST CONCLUÍDO COM SUCESSO. NENHUM ERRO DE HARDWARE DETECTADO.',
              'O sistema operacional foi inicializado perfeitamente.'
            ]);

            // Recompensa
            setMeticais(m => m + 1200);
            addAchievement('virtual_pc_master');
            notify("Sequência POST finalizada! O kernel assumiu o controle. +1.200 cMZN.", 'success', 'UEFI BIOS');

          }, 500);
          return bootStages.length + 1;
        }

        return next;
      });
    }, 900);

    return () => clearInterval(interval);
  }, [isBooting, setMeticais, addAchievement]);

  const handleStartBoot = () => {
    playSound('boot');
    setIsBooting(true);
    setBiosStage(0);
    setBiosLogs([
      'KUVONA_UEFI_BIOS v2.4-MZ',
      'Executando rotina Power-On Self-Test (POST)...'
    ]);
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none font-mono">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Cpu className="text-[#00ff88]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ff88]">LABORATÓRIO DE ARQUITETURA // CPU & BIOS SANDBOX</div>
          <div className="text-[9px] text-[var(--text-muted)]">Inspeção de Baixo Nível: Ciclo Fetch-Decode-Execute e Sequência POST</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-3">
        <button
          onClick={() => { playSound('click'); setActiveTab('cpu'); }}
          className={`flex-1 py-1 text-xs font-bold border transition-colors cursor-pointer ${
            activeTab === 'cpu' 
              ? 'bg-[#00ff88] text-black border-[#00ff88]' 
              : 'bg-black text-[var(--text-muted)] border-gray-800 hover:text-[var(--text-main)]'
          }`}
        >
          Ciclo da CPU (Von Neumann)
        </button>

        <button
          onClick={() => { playSound('click'); setActiveTab('bios'); }}
          className={`flex-1 py-1 text-xs font-bold border transition-colors cursor-pointer ${
            activeTab === 'bios' 
              ? 'bg-[#00ff88] text-black border-[#00ff88]' 
              : 'bg-black text-[var(--text-muted)] border-gray-800 hover:text-[var(--text-main)]'
          }`}
        >
          Inicialização do Sistema (BIOS)
        </button>
      </div>

      {/* TAB 1: CPU CYCLE */}
      {activeTab === 'cpu' && (
        <div className="flex-1 flex flex-col justify-between max-w-2xl mx-auto w-full overflow-hidden">
          
          {/* Info Banner */}
          <div className="bg-[#001a0e] border border-[#00ff88]/30 p-2 mb-2 text-[10px] text-[#b3ffcc] flex items-center gap-2">
            <HelpCircle size={20} className="text-[#00ff88] shrink-0" />
            <div>
              <span className="font-bold">Arquitetura de Von Neumann:</span> Acompanhe o tráfego dos registradores. O <strong>Program Counter (PC)</strong> aponta a instrução, que é buscada para o <strong>MDR/CIR</strong> e executada na ULA!
            </div>
          </div>

          {/* Core Registers Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-center my-1">
            
            <div className="bg-[#020502] border border-[#00ff88]/30 p-2">
              <span className="text-[8px] text-[var(--text-muted)] block">PROGRAM COUNTER (PC)</span>
              <span className="text-sm font-extrabold text-white font-mono">0x{pc.toString(16).toUpperCase()}</span>
            </div>

            <div className="bg-[#020502] border border-[#00ff88]/30 p-2">
              <span className="text-[8px] text-[var(--text-muted)] block">MEM. ADDRESS (MAR)</span>
              <span className="text-sm font-extrabold text-[#00ff88] font-mono">{mar}</span>
            </div>

            <div className="bg-[#020502] border border-[#00ff88]/30 p-2">
              <span className="text-[8px] text-[var(--text-muted)] block">MEM. DATA (MDR)</span>
              <span className="text-xs font-extrabold text-[#ffcc00] font-mono truncate block">{mdr}</span>
            </div>

            <div className="bg-[#020502] border border-[#00ff88]/30 p-2">
              <span className="text-[8px] text-[var(--text-muted)] block">INSTRUÇÃO (CIR)</span>
              <span className="text-xs font-extrabold text-[#00ffff] font-mono truncate block">{cir}</span>
            </div>

            <div className="bg-[#020502] border border-[#00ff88]/30 p-2">
              <span className="text-[8px] text-[var(--text-muted)] block">ACUMULADOR (ACC)</span>
              <span className="text-sm font-extrabold text-[#ff00ff] font-mono">{acc}</span>
            </div>

            <div className="bg-[#002611] border border-[#00ff88] p-2 flex flex-col justify-center">
              <span className="text-[8px] text-[#00ff88] block font-bold">FASE DO CICLO:</span>
              <span className="text-xs font-extrabold text-white tracking-wider animate-pulse">
                {cycleStage}
              </span>
            </div>

          </div>

          {/* Output Logs */}
          <div className="flex-1 my-2 bg-black border border-[#00ff88]/20 p-2 font-mono text-[10px] text-[#00ff88] overflow-y-auto space-y-0.5 select-text">
            {cpuLogs.map((log, idx) => (
              <div key={idx} className={log.includes('EXECUTE') || log.includes('END') ? 'text-white font-bold' : ''}>
                {log}
              </div>
            ))}
          </div>

          {/* Action Controls */}
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={handleResetCpu}
              className="p-2 bg-black hover:bg-white/5 border border-gray-700 text-gray-400 hover:text-white text-xs font-bold transition-colors flex items-center justify-center gap-1"
            >
              <RotateCcw size={12} />
              <span>Reset</span>
            </button>

            <button
              onClick={handleNextCycle}
              className="col-span-2 p-2 bg-[#00ff88] hover:bg-[#33ff99] text-black font-extrabold text-xs tracking-wider transition-colors flex items-center justify-center gap-1 shadow-[0_0_15px_rgba(0,255,136,0.3)]"
            >
              <Play size={12} />
              <span>AVANÇAR CICLO DE INSTRUÇÃO</span>
            </button>
          </div>

        </div>
      )}

      {/* TAB 2: BIOS BOOT SANDBOX */}
      {activeTab === 'bios' && (
        <div className="flex-1 flex flex-col justify-between max-w-md mx-auto w-full overflow-hidden">
          
          <div className="bg-[#050101] border border-[#ff3333]/30 p-2.5 text-[10px] text-[#ffcccc]">
            O <strong>Power-On Self-Test (POST)</strong> verifica os componentes críticos antes de carregar o sistema operativo. A falha em qualquer barramento impede o arranque.
          </div>

          {/* Visual Boot Screen */}
          <div className="flex-1 my-3 bg-black border-2 border-gray-800 p-3 font-mono flex flex-col justify-between relative">
            
            <div>
              <div className="flex items-center gap-2 text-xs text-gray-400 border-b border-gray-900 pb-2 mb-2">
                <HardDrive size={14} className="text-[#00ff88]" />
                <span>PRIMARY_IDE_CHANNEL: KUVONA_VIRTUAL_DISK</span>
              </div>

              <div className="space-y-1 text-[10px] text-[#00ff88] overflow-y-auto max-h-40 select-text">
                {biosLogs.map((log, i) => (
                  <div key={i} className={log.includes('✓') ? 'text-white font-bold' : ''}>
                    {log}
                  </div>
                ))}

                {isBooting && (
                  <div className="text-[#ffcc00] animate-pulse mt-1 flex items-center gap-1">
                    <Activity size={10} />
                    <span>A PROCESSAR INTERRUPÇÕES DA BIOS...</span>
                  </div>
                )}
              </div>
            </div>

            {/* Boot Diagnostic Dials */}
            <div className="pt-2 border-t border-gray-900 flex items-center justify-between text-[9px] text-gray-500">
              <span>CONFIG: ACPI_2.0</span>
              <span>STAGE: 0x{biosStage.toString(16).toUpperCase()}</span>
              <span>SECURE_BOOT: DISABLED</span>
            </div>

          </div>

          {/* Trigger Button */}
          <div>
            <button
              onClick={handleStartBoot}
              disabled={isBooting}
              className="w-full py-2.5 bg-[#ffcc00] hover:bg-[#ffdd33] text-black font-extrabold text-xs tracking-wider transition-all shadow-[0_0_15px_rgba(255,204,0,0.4)] disabled:opacity-40 flex items-center justify-center gap-1"
            >
              <ShieldCheck size={14} />
              <span>{isBooting ? 'AUDITANDO HARDWARE...' : 'INICIAR SEQUÊNCIA DE BOOT (POST)'}</span>
            </button>
          </div>

        </div>
      )}

      {/* Footer Specs */}
      <div className="mt-2 text-[8px] text-[var(--text-muted)] flex justify-between">
        <span className="flex items-center gap-1">
          <Layers size={8} /> CLOCK: 4.0MHz
        </span>
        <span className="flex items-center gap-1">
          <CheckCircle size={8} className="text-[#00ff88]" /> BUS_WIDTH: 16-BIT
        </span>
      </div>

    </div>
  );
};
