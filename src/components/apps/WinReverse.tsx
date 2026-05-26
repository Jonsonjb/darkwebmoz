import React, { useState, useEffect } from 'react';
import { playSound } from '../../utils/sound';
import { 
  Binary, 
  Cpu, 
  Clock, 
  CheckCircle, 
  ShieldAlert,
  RefreshCw
} from 'lucide-react';

interface WinReverseProps {
  setMeticais: React.Dispatch<React.SetStateAction<number>>;
  addAchievement: (id: string) => void;
}

interface KeyRow {
  id: number;
  bits: number[];
  targetParity: number; // 0 for even, 1 for odd
}

export const WinReverse: React.FC<WinReverseProps> = ({
  setMeticais,
  addAchievement
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState<number>(30);
  const [gameStatus, setGameStatus] = useState<'idle' | 'won' | 'lost'>('idle');

  // Três linhas de chaves binárias de 6 bits
  const [keyRows, setKeyRows] = useState<KeyRow[]>([]);

  // Inicializar o jogo
  const startGame = () => {
    playSound('boot');
    setIsPlaying(true);
    setTimeLeft(30);
    setGameStatus('idle');

    // Gerar 3 linhas com bits aleatórios e paridades-alvo
    const rows: KeyRow[] = [1, 2, 3].map(id => {
      const bits = Array.from({ length: 6 }, () => (Math.random() > 0.5 ? 1 : 0));
      return {
        id,
        bits,
        targetParity: Math.random() > 0.5 ? 1 : 0
      };
    });

    setKeyRows(rows);
  };

  // Temporizador
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          playSound('error');
          setIsPlaying(false);
          setGameStatus('lost');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying]);

  // Alternar um bit
  const handleToggleBit = (rowId: number, bitIdx: number) => {
    if (!isPlaying) return;
    playSound('click');

    setKeyRows(prev => prev.map(row => {
      if (row.id === rowId) {
        const nextBits = [...row.bits];
        nextBits[bitIdx] = nextBits[bitIdx] === 1 ? 0 : 1;
        return { ...row, bits: nextBits };
      }
      return row;
    }));
  };

  // Verificar se todas as linhas cumprem a paridade-alvo
  useEffect(() => {
    if (!isPlaying) return;

    let allCorrect = true;

    keyRows.forEach(row => {
      const sum = row.bits.reduce((a, b) => a + b, 0);
      const currentParity = sum % 2;
      if (currentParity !== row.targetParity) {
        allCorrect = false;
      }
    });

    if (allCorrect && keyRows.length > 0) {
      // Sucesso!
      playSound('success');
      setIsPlaying(false);
      setGameStatus('won');

      // Recompensa
      const prize = 2500 + Math.floor(Math.random() * 1500);
      setMeticais(m => m + prize);
      addAchievement('code_tester_expert');
    }
  }, [keyRows, isPlaying, setMeticais, addAchievement]);

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Binary className="text-[#00ff88]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ff88]">ENGENHARIA REVERSA DE SALDOS // GIGAS INFINITOS</div>
          <div className="text-[9px] text-[var(--text-muted)]">Alinhamento de Chaves Binárias para Injeção de Recargas Móveis</div>
        </div>
      </div>

      {/* Ecrã de Boas-vindas */}
      {gameStatus === 'idle' && !isPlaying && (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-2 max-w-sm mx-auto">
          <Cpu size={48} className="text-[#00ff88] mb-3 animate-pulse" />
          <div className="text-xs font-bold text-white mb-2">
            CRACKER DE PACOTES DA OPERADORA
          </div>
          <p className="text-[10px] text-[var(--text-muted)] leading-relaxed mb-6">
            O hipervisor da operadora utiliza uma matriz de paridade para validar recargas. Alinhe os bits das três linhas para que a soma de cada linha corresponda à paridade-alvo (PAR ou ÍMPAR) antes que os 30 segundos se esgotem!
          </p>

          <button
            onClick={startGame}
            className="w-full py-3 bg-[#00ff88] hover:bg-[#33ff99] text-black font-extrabold text-xs tracking-wider transition-all shadow-[0_0_15px_rgba(0,255,136,0.4)]"
          >
            INICIAR ENGENHARIA REVERSA
          </button>
        </div>
      )}

      {/* Ecrã de Jogo Ativo */}
      {isPlaying && (
        <div className="flex-1 flex flex-col justify-between max-w-md mx-auto w-full">
          
          {/* Top Status: Temporizador */}
          <div className="flex items-center justify-between bg-[#001a0e] border border-[#00ff88]/30 px-3 py-2">
            <span className="text-[10px] text-[#00ff88] font-bold flex items-center gap-1">
              <Clock size={12} className="animate-spin" style={{ animationDuration: '4s' }} />
              TEMPO RESTANTE:
            </span>
            <span className={`text-sm font-extrabold font-mono ${timeLeft < 10 ? 'text-[#ff3333] animate-pulse' : 'text-white'}`}>
              {timeLeft}s
            </span>
          </div>

          {/* Matriz de Chaves Binárias */}
          <div className="space-y-4 my-auto">
            {keyRows.map(row => {
              const sum = row.bits.reduce((a, b) => a + b, 0);
              const currentParity = sum % 2;
              const isRowCorrect = currentParity === row.targetParity;

              return (
                <div key={row.id} className="bg-[#050505] border border-[var(--border-color)]/20 p-2.5">
                  <div className="flex items-center justify-between text-[9px] mb-2 font-mono">
                    <span className="text-white font-bold">LINHA {row.id}:</span>
                    <span className={`px-1.5 py-0.5 font-bold ${
                      isRowCorrect ? 'bg-[#003311] text-[#00ff88]' : 'bg-[#330000] text-[#ff3333]'
                    }`}>
                      ALVO: {row.targetParity === 0 ? 'PAR' : 'ÍMPAR'}
                    </span>
                  </div>

                  {/* Render Bits */}
                  <div className="grid grid-cols-6 gap-2">
                    {row.bits.map((bit, bIdx) => (
                      <button
                        key={bIdx}
                        onClick={() => handleToggleBit(row.id, bIdx)}
                        className={`py-2 text-sm font-extrabold font-mono border transition-all cursor-pointer ${
                          bit === 1 
                            ? 'bg-[#00ff88]/20 border-[#00ff88] text-[#00ff88]' 
                            : 'bg-black border-gray-800 text-gray-600 hover:border-gray-600'
                        }`}
                      >
                        {bit}
                      </button>
                    ))}
                  </div>

                  <div className="flex justify-between text-[8px] text-[var(--text-muted)] mt-1.5 font-mono">
                    <span>Soma: {sum}</span>
                    <span>{isRowCorrect ? '✓ Alinhado' : '✗ Incorreto'}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-[9px] text-[var(--text-muted)] text-center">
            *Dica: Clique nos números para alternar entre 0 e 1.
          </div>

        </div>
      )}

      {/* Ecrãs de Resultado */}
      {gameStatus !== 'idle' && (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-4 max-w-sm mx-auto animate-in zoom-in-95 duration-150">
          {gameStatus === 'won' ? (
            <>
              <CheckCircle size={48} className="text-[#00ff88] mb-2 animate-bounce" />
              <div className="text-xs font-extrabold text-[#00ff88] mb-1">
                SISTEMA CRACKEADO COM SUCESSO!
              </div>
              <p className="text-[10px] text-white mb-4">
                As três chaves de paridade foram alinhadas com o hipervisor! +3.500 cMZN e gigas ilimitados foram injetados no seu terminal.
              </p>
            </>
          ) : (
            <>
              <ShieldAlert size={48} className="text-[#ff3333] mb-2" />
              <div className="text-xs font-extrabold text-[#ff3333] mb-1">
                TEMPO ESGOTADO!
              </div>
              <p className="text-[10px] text-[var(--text-muted)] mb-4">
                O *firewall* da operadora detectou a anomalia e resetou as chaves de alocação antes que você alcançasse a paridade.
              </p>
            </>
          )}

          <button
            onClick={startGame}
            className="px-4 py-2 bg-black border border-[#00ff88] text-[#00ff88] font-bold text-xs hover:bg-[#00ff88] hover:text-black transition-colors flex items-center gap-1"
          >
            <RefreshCw size={10} />
            <span>TENTAR NOVA INJEÇÃO</span>
          </button>
        </div>
      )}

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 flex justify-between font-mono">
        <span>ALGORITMO: PARITY_CRACK_V1</span>
        <span>MODO: EXECUÇÃO LOCAL</span>
      </div>

    </div>
  );
};
