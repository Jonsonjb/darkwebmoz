import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { notify } from '../../utils/notify';
import { 
  Cpu, 
  Play, 
  HelpCircle,
  RotateCcw,
  CheckCircle,
  FileCode
} from 'lucide-react';

interface WinAssemblyProps {
  setMeticais: React.Dispatch<React.SetStateAction<number>>;
  addAchievement: (id: string) => void;
}

export const WinAssembly: React.FC<WinAssemblyProps> = ({
  setMeticais,
  addAchievement
}) => {
  const [code, setCode] = useState<string>(
`; KUVONA ASM INTERPRETER v1.0
; Registradores disponíveis: A, B, C, D

MOV A 50
MOV B 25
ADD A B
MOV C A
`
  );

  // Registradores da CPU
  const [registers, setRegisters] = useState<{ A: number; B: number; C: number; D: number }>({
    A: 0,
    B: 0,
    C: 0,
    D: 0
  });

  const [pc, setPc] = useState<number>(0); // Program Counter
  const [executionLogs, setExecutionLogs] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const handleRunCode = () => {
    playSound('boot');
    setIsRunning(true);
    setPc(0);
    setExecutionLogs(['Compilando instruções ASM...', 'Inicializando barramento físico dos registradores...']);

    // Faz parsing das linhas
    const lines = code.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith(';'));

    if (lines.length === 0) {
      setExecutionLogs(prev => [...prev, 'Erro: Nenhuma instrução válida para execução.']);
      setIsRunning(false);
      return;
    }

    let currentPc = 0;
    const currentRegs = { A: 0, B: 0, C: 0, D: 0 };

    const execInterval = setInterval(() => {
      if (currentPc < lines.length) {
        playSound('click');
        const line = lines[currentPc];
        const parts = line.split(' ');
        const inst = parts[0]?.toUpperCase();
        const reg = parts[1]?.toUpperCase() as 'A' | 'B' | 'C' | 'D';
        const valOrReg = parts[2]?.toUpperCase();

        let logMsg = `[PC: ${currentPc}] Executando: ${line}`;

        if (inst === 'MOV') {
          if (reg in currentRegs) {
            // Verifica se o segundo valor é um registrador ou um número
            if (valOrReg in currentRegs) {
              currentRegs[reg] = currentRegs[valOrReg as 'A' | 'B' | 'C' | 'D'];
            } else {
              const num = parseInt(valOrReg || '0', 10);
              if (!isNaN(num)) currentRegs[reg] = num;
            }
          }
        } else if (inst === 'ADD') {
          if (reg in currentRegs) {
            if (valOrReg in currentRegs) {
              currentRegs[reg] += currentRegs[valOrReg as 'A' | 'B' | 'C' | 'D'];
            } else {
              const num = parseInt(valOrReg || '0', 10);
              if (!isNaN(num)) currentRegs[reg] += num;
            }
          }
        } else if (inst === 'SUB') {
          if (reg in currentRegs) {
            if (valOrReg in currentRegs) {
              currentRegs[reg] -= currentRegs[valOrReg as 'A' | 'B' | 'C' | 'D'];
            } else {
              const num = parseInt(valOrReg || '0', 10);
              if (!isNaN(num)) currentRegs[reg] -= num;
            }
          }
        } else {
          logMsg += ` -> [Instrução Ignorada / Não Suportada]`;
        }

        // Atualiza o estado visual instantaneamente
        setRegisters({ ...currentRegs });
        setPc(currentPc + 1);
        setExecutionLogs(l => [...l, logMsg]);

        currentPc++;
      } else {
        clearInterval(execInterval);
        
        setTimeout(() => {
          playSound('success');
          setIsRunning(false);
          setExecutionLogs(l => [...l, '', '✓ EXECUÇÃO FINALIZADA COM SUCESSO.']);
          
          // Recompensa baseada no valor final do registrador A
          if (currentRegs.A > 0) {
            const bonus = currentRegs.A * 10;
            setMeticais(m => m + bonus);
            notify(`O valor final do Registrador A (${currentRegs.A}) rendeu +${bonus} cMZN!`, 'success', 'EXECUÇÃO ASSEMBLY');
            addAchievement('virtual_pc_master');
          }

        }, 400);
      }
    }, 600);
  };

  const handleReset = () => {
    playSound('click');
    setRegisters({ A: 0, B: 0, C: 0, D: 0 });
    setPc(0);
    setExecutionLogs([]);
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none font-mono">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Cpu className="text-[#00ff88]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ff88]">COMPILADOR ASSEMBLY // WIN_ASSEMBLY</div>
          <div className="text-[9px] text-[var(--text-muted)]">Mini-Máquina Virtual e Manipulação de Registradores Físicos</div>
        </div>
      </div>

      {/* Info Notice */}
      <div className="bg-[#001a0e] border border-[#00ff88]/30 p-2 mb-3 text-[10px] text-[#b3ffcc] flex items-center gap-2">
        <HelpCircle size={20} className="text-[#00ff88] shrink-0" />
        <div>
          <span className="font-bold">Instruções Suportadas:</span> <code>MOV reg val</code>, <code>ADD reg val</code>, <code>SUB reg val</code>. O valor final do <strong>Registrador A</strong> é convertido em Cripto-Meticais no término!
        </div>
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-3 overflow-hidden">
        
        {/* Left Side: Code Editor */}
        <div className="flex-1 flex flex-col bg-[#030503] border border-[#00ff88]/30 relative">
          <div className="bg-[#080f08] px-2 py-1 border-b border-[#00ff88]/20 text-[10px] font-bold text-[#00ff88] flex items-center justify-between">
            <span className="flex items-center gap-1">
              <FileCode size={12} /> código_fonte.asm
            </span>
            <button
              onClick={handleReset}
              disabled={isRunning}
              className="text-[var(--text-muted)] hover:text-white transition-colors"
              title="Resetar Registradores"
            >
              <RotateCcw size={12} />
            </button>
          </div>

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            disabled={isRunning}
            spellCheck={false}
            className="flex-1 bg-transparent text-xs text-[#e1e5e8] font-mono p-2.5 outline-none resize-none leading-relaxed"
          />

          <button
            onClick={handleRunCode}
            disabled={isRunning}
            className="w-full py-2 bg-[#00ff88] hover:bg-[#33ff99] text-black font-extrabold text-xs tracking-wider transition-colors disabled:opacity-40 flex items-center justify-center gap-1"
          >
            <Play size={12} />
            <span>{isRunning ? 'PROCESSANDO INSTRUÇÕES...' : 'EXECUTAR CÓDIGO ASSEMBLY'}</span>
          </button>
        </div>

        {/* Right Side: Physical CPU Registers & Logs Viewport */}
        <div className="w-full md:w-64 flex flex-col gap-3">
          
          {/* Physical CPU Registers */}
          <div className="bg-[#020502] border-2 border-[#00ff88] p-2.5 shadow-[inset_0_0_15px_rgba(0,255,136,0.1)]">
            <div className="text-[9px] text-[var(--text-muted)] mb-1.5 font-bold flex items-center justify-between">
              <span>REGISTRADORES FÍSICOS</span>
              <span className="text-white">PC: {pc}</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {(['A', 'B', 'C', 'D'] as const).map((reg) => (
                <div key={reg} className="bg-black p-1.5 border border-[#00ff88]/20 flex items-center justify-between">
                  <span className="text-xs font-bold text-[var(--text-muted)]">{reg}:</span>
                  <span className="text-sm font-extrabold text-white font-mono">{registers[reg]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Execution Output Stream */}
          <div className="flex-1 flex flex-col overflow-hidden bg-black border border-[#00ff88]/20 p-2">
            <div className="text-[9px] text-[var(--text-muted)] mb-1 font-bold">
              // MONITOR DE EXECUÇÃO:
            </div>

            <div className="flex-1 overflow-y-auto space-y-1 text-[10px] text-[#00ff88] font-mono select-text pr-1">
              {executionLogs.map((log, idx) => (
                <div key={idx} className={log.includes('✓') ? 'text-white font-bold' : log.includes('Erro') ? 'text-[#ff3333]' : ''}>
                  {log}
                </div>
              ))}

              {executionLogs.length === 0 && (
                <div className="text-[var(--text-muted)]/50 italic text-center py-6">
                  Nenhum log de execução.
                </div>
              )}
            </div>
          </div>

        </div>

      </div>

      {/* Footer Info */}
      <div className="mt-2 text-[8px] text-[var(--text-muted)] flex justify-between">
        <span>ARCH: KUVONA_Z80_VIRTUAL</span>
        <span className="flex items-center gap-0.5">
          <CheckCircle size={8} className="text-[#00ff88]" /> EXEC_OK
        </span>
      </div>

    </div>
  );
};
