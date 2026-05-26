import React, { useState, useEffect, useRef } from 'react';
import { playSound } from '../../utils/sound';
import { Gamepad2, Play, Trophy, RefreshCw, ArrowLeft } from 'lucide-react';

interface MatrixArcadeProps {
  setMeticais: React.Dispatch<React.SetStateAction<number>>;
  addAchievement: (id: string) => void;
}

export const MatrixArcade: React.FC<MatrixArcadeProps> = ({
  setMeticais,
  addAchievement
}) => {
  const [activeGame, setActiveGame] = useState<'menu' | 'snake' | 'sapper'>('menu');

  // --- SNAKE GAME STATE ---
  const [snake, setSnake] = useState<{ x: number; y: number }[]>([
    { x: 10, y: 10 },
    { x: 10, y: 11 },
    { x: 10, y: 12 }
  ]);
  const [food, setFood] = useState<{ x: number; y: number }>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<'UP' | 'DOWN' | 'LEFT' | 'RIGHT'>('UP');
  const [isSnakePlaying, setIsSnakePlaying] = useState<boolean>(false);
  const [snakeScore, setSnakeScore] = useState<number>(0);
  const [snakeGameOver, setSnakeGameOver] = useState<boolean>(false);

  // Use a ref to keep the current direction synchronized in the loop
  const dirRef = useRef(direction);
  dirRef.current = direction;

  // --- SAPPER GAME STATE ---
  const [sapperGrid, setSapperGrid] = useState<{
    x: number;
    y: number;
    isMine: boolean;
    isRevealed: boolean;
    neighborMines: number;
  }[][]>([]);
  const [sapperPlaying, setSapperPlaying] = useState<boolean>(false);
  const [sapperScore, setSapperScore] = useState<number>(0);
  const [sapperGameOver, setSapperGameOver] = useState<'won' | 'lost' | null>(null);

  // --- SNAKE GAME LOOP ---
  useEffect(() => {
    if (!isSnakePlaying) return;

    const interval = setInterval(() => {
      setSnake((prev) => {
        const head = { ...prev[0] };

        switch (dirRef.current) {
          case 'UP': head.y -= 1; break;
          case 'DOWN': head.y += 1; break;
          case 'LEFT': head.x -= 1; break;
          case 'RIGHT': head.x += 1; break;
        }

        // Check wall collision (20x20 grid)
        if (head.x < 0 || head.x >= 20 || head.y < 0 || head.y >= 20) {
          playSound('error');
          setIsSnakePlaying(false);
          setSnakeGameOver(true);
          return prev;
        }

        // Check self collision
        if (prev.some((seg) => seg.x === head.x && seg.y === head.y)) {
          playSound('error');
          setIsSnakePlaying(false);
          setSnakeGameOver(true);
          return prev;
        }

        const nextSnake = [head, ...prev];

        // Check food collision
        if (head.x === food.x && head.y === food.y) {
          playSound('coin');
          setSnakeScore((s) => {
            const newScore = s + 50;
            // Reward directly
            setMeticais((m) => m + 50);
            return newScore;
          });

          addAchievement('arcade_snake_master');

          // Generate new food
          setFood({
            x: Math.floor(Math.random() * 20),
            y: Math.floor(Math.random() * 20)
          });
        } else {
          nextSnake.pop();
        }

        return nextSnake;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [isSnakePlaying, food, setMeticais, addAchievement]);

  const handleSnakeKeyDown = (e: React.KeyboardEvent) => {
    if (!isSnakePlaying) return;
    switch (e.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        if (dirRef.current !== 'DOWN') setDirection('UP');
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        if (dirRef.current !== 'UP') setDirection('DOWN');
        break;
      case 'ArrowLeft':
      case 'a':
      case 'A':
        if (dirRef.current !== 'RIGHT') setDirection('LEFT');
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        if (dirRef.current !== 'LEFT') setDirection('RIGHT');
        break;
    }
  };

  const startSnake = () => {
    playSound('boot');
    setSnake([
      { x: 10, y: 10 },
      { x: 10, y: 11 },
      { x: 10, y: 12 }
    ]);
    setFood({ x: 5, y: 5 });
    setDirection('UP');
    setSnakeScore(0);
    setSnakeGameOver(false);
    setIsSnakePlaying(true);
  };

  // --- SAPPER GAME INITIALIZER ---
  const startSapper = () => {
    playSound('boot');
    const size = 8;
    const totalMines = 10;
    const newGrid: typeof sapperGrid = [];

    // Create Base Grid
    for (let y = 0; y < size; y++) {
      const row: typeof sapperGrid[0] = [];
      for (let x = 0; x < size; x++) {
        row.push({
          x,
          y,
          isMine: false,
          isRevealed: false,
          neighborMines: 0
        });
      }
      newGrid.push(row);
    }

    // Place Mines
    let minesPlaced = 0;
    while (minesPlaced < totalMines) {
      const rx = Math.floor(Math.random() * size);
      const ry = Math.floor(Math.random() * size);
      if (!newGrid[ry][rx].isMine) {
        newGrid[ry][rx].isMine = true;
        minesPlaced++;
      }
    }

    // Calculate Neighbors
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (!newGrid[y][x].isMine) {
          let count = 0;
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              const ny = y + dy;
              const nx = x + dx;
              if (ny >= 0 && ny < size && nx >= 0 && nx < size) {
                if (newGrid[ny][nx].isMine) count++;
              }
            }
          }
          newGrid[y][x].neighborMines = count;
        }
      }
    }

    setSapperGrid(newGrid);
    setSapperScore(0);
    setSapperGameOver(null);
    setSapperPlaying(true);
  };

  const handleSapperClick = (x: number, y: number) => {
    if (!sapperPlaying || sapperGameOver) return;

    const target = sapperGrid[y][x];
    if (target.isRevealed) return;

    if (target.isMine) {
      // Hit a mine!
      playSound('error');
      setSapperGameOver('lost');
      setSapperPlaying(false);

      // Reveal all mines
      setSapperGrid((prev) =>
        prev.map((row) =>
          row.map((cell) => ({
            ...cell,
            isRevealed: cell.isMine ? true : cell.isRevealed
          }))
        )
      );
    } else {
      playSound('click');
      // Reveal cell
      const updated = sapperGrid.map((row) =>
        row.map((cell) => {
          if (cell.x === x && cell.y === y) {
            return { ...cell, isRevealed: true };
          }
          return cell;
        })
      );

      setSapperGrid(updated);

      // Give reward
      const points = 25;
      setSapperScore((s) => s + points);
      setMeticais((m) => m + points);

      // Check win condition (all non-mines revealed)
      let allRevealed = true;
      updated.forEach((row) =>
        row.forEach((cell) => {
          if (!cell.isMine && !cell.isRevealed) allRevealed = false;
        })
      );

      if (allRevealed) {
        playSound('success');
        setSapperGameOver('won');
        setSapperPlaying(false);
        setMeticais((m) => m + 500); // Jackpot
        addAchievement('arcade_sapper_master');
      }
    }
  };

  return (
    <div 
      className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none outline-none"
      tabIndex={0}
      onKeyDown={handleSnakeKeyDown}
    >
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Gamepad2 className="text-[#00ff88]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ff88]">MATRIX RETRO ARCADE // CASINO CIBERNÉTICO</div>
          <div className="text-[9px] text-[var(--text-muted)]">Minijogos Imersivos que Rendem Cripto-Meticais Reais</div>
        </div>
      </div>

      {/* Main Container */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {activeGame === 'menu' && (
          <div className="flex-1 flex flex-col items-center justify-center p-4 text-center">
            <div className="text-xs text-[var(--text-muted)] max-w-sm mb-6 leading-relaxed">
              O ecossistema precisa de entropia biológica para recalibrar seus túneis P2P. Jogue os fliperamas customizados abaixo para injetar sua destreza e faturar prêmios no seu saldo.
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-md">
              
              {/* Game 1 */}
              <button
                onClick={() => {
                  playSound('click');
                  setActiveGame('snake');
                  startSnake();
                }}
                className="bg-[#050505] border-2 border-[#00ff88]/40 hover:border-[#00ff88] p-4 flex flex-col items-center gap-2 transition-all cursor-pointer group"
              >
                <div className="w-12 h-12 bg-[#00ff88]/10 rounded-full flex items-center justify-center text-[#00ff88] group-hover:scale-110 transition-transform">
                  <Play size={24} />
                </div>
                <div className="text-xs font-extrabold text-[#00ff88]">SNAKE MAMBA NEGRA</div>
                <div className="text-[9px] text-[var(--text-muted)]">
                  Guie o vírus voraz consumindo pacotes para faturar 50 MZN por bit.
                </div>
              </button>

              {/* Game 2 */}
              <button
                onClick={() => {
                  playSound('click');
                  setActiveGame('sapper');
                  startSapper();
                }}
                className="bg-[#050505] border-2 border-[#ff8800]/40 hover:border-[#ff8800] p-4 flex flex-col items-center gap-2 transition-all cursor-pointer group"
              >
                <div className="w-12 h-12 bg-[#ff8800]/10 rounded-full flex items-center justify-center text-[#ff8800] group-hover:scale-110 transition-transform">
                  <Trophy size={24} />
                </div>
                <div className="text-xs font-extrabold text-[#ff8800]">SAPPER CLANDESTINO</div>
                <div className="text-[9px] text-[var(--text-muted)]">
                  Varredura de endereços de memória. Evite nós corrompidos e ganhe prêmios.
                </div>
              </button>

            </div>
          </div>
        )}

        {/* Snake Interface */}
        {activeGame === 'snake' && (
          <div className="flex-1 flex flex-col items-center justify-center relative">
            
            {/* Top Toolbar */}
            <div className="w-full max-w-[280px] flex items-center justify-between mb-2 text-xs">
              <button
                onClick={() => {
                  playSound('click');
                  setIsSnakePlaying(false);
                  setActiveGame('menu');
                }}
                className="flex items-center gap-1 text-[var(--text-muted)] hover:text-[var(--text-main)]"
              >
                <ArrowLeft size={12} /> Menu
              </button>
              
              <div className="font-bold text-[#00ff88]">
                PONTOS: {snakeScore} MZN
              </div>

              <button
                onClick={startSnake}
                title="Reiniciar"
                className="text-[#00ff88] hover:rotate-90 transition-transform"
              >
                <RefreshCw size={12} />
              </button>
            </div>

            {/* Snake Grid Canvas */}
            <div className="w-[280px] h-[280px] bg-[#050205] border-2 border-[#00ff88] relative overflow-hidden">
              
              {/* Snake Segments */}
              {snake.map((seg, idx) => (
                <div
                  key={idx}
                  className={`absolute w-[14px] h-[14px] ${
                    idx === 0 ? 'bg-[#00ff88]' : 'bg-[#00ff88]/60 border border-black'
                  }`}
                  style={{
                    left: `${seg.x * 14}px`,
                    top: `${seg.y * 14}px`
                  }}
                />
              ))}

              {/* Food Packet */}
              <div
                className="absolute w-[14px] h-[14px] bg-[var(--alert-color)] animate-pulse border border-white"
                style={{
                  left: `${food.x * 14}px`,
                  top: `${food.y * 14}px`
                }}
              />

              {/* Game Over Screen */}
              {snakeGameOver && (
                <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center p-4 text-center animate-in zoom-in-95 duration-150">
                  <div className="text-xs font-extrabold text-[var(--alert-color)] mb-1">
                    FALHA DE COMUNICAÇÃO
                  </div>
                  <div className="text-[10px] text-[var(--text-main)] mb-3">
                    A Mamba colidiu com o *firewall*. Fim do *loop*.
                  </div>
                  <div className="text-xs text-[#00ff88] font-bold mb-4">
                    Ganhos Salvos: +{snakeScore} MZN
                  </div>
                  <button
                    onClick={startSnake}
                    className="px-4 py-1.5 bg-[#00ff88] text-black font-extrabold text-xs"
                  >
                    TENTAR NOVAMENTE
                  </button>
                </div>
              )}

              {/* Pause/Click to start overlay */}
              {!isSnakePlaying && !snakeGameOver && (
                <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center">
                  <button
                    onClick={() => setIsSnakePlaying(true)}
                    className="px-4 py-2 bg-[#00ff88] text-black font-bold text-xs animate-pulse"
                  >
                    CLIQUE PARA INJETAR A MAMBA
                  </button>
                  <div className="text-[8px] text-[var(--text-muted)] mt-2">
                    Use as setas do teclado ou W,A,S,D para controlar
                  </div>
                </div>
              )}

            </div>

          </div>
        )}

        {/* Sapper Interface */}
        {activeGame === 'sapper' && (
          <div className="flex-1 flex flex-col items-center justify-center">
            
            {/* Top Toolbar */}
            <div className="w-full max-w-[280px] flex items-center justify-between mb-2 text-xs">
              <button
                onClick={() => {
                  playSound('click');
                  setSapperPlaying(false);
                  setActiveGame('menu');
                }}
                className="flex items-center gap-1 text-[var(--text-muted)] hover:text-[var(--text-main)]"
              >
                <ArrowLeft size={12} /> Menu
              </button>

              <div className="font-bold text-[#ff8800]">
                GANHOS: {sapperScore} MZN
              </div>

              <button
                onClick={startSapper}
                title="Reiniciar"
                className="text-[#ff8800] hover:rotate-90 transition-transform"
              >
                <RefreshCw size={12} />
              </button>
            </div>

            {/* Grid Map */}
            <div className="w-[280px] h-[280px] bg-[#090500] border-2 border-[#ff8800] grid grid-cols-8 gap-0.5 p-1">
              {sapperGrid.map((row, ry) =>
                row.map((cell, rx) => {
                  let cellContent = "";
                  let cellBg = "bg-black hover:bg-[#ff8800]/20 border border-[#ff8800]/20";

                  if (cell.isRevealed) {
                    if (cell.isMine) {
                      cellBg = "bg-[var(--alert-color)] text-black font-bold animate-pulse";
                      cellContent = "💥";
                    } else {
                      cellBg = "bg-[#1a0f00] text-[#00ff88] font-extrabold border border-[#ff8800]/10";
                      cellContent = cell.neighborMines > 0 ? cell.neighborMines.toString() : "";
                    }
                  }

                  return (
                    <button
                      key={`${rx}-${ry}`}
                      onClick={() => handleSapperClick(rx, ry)}
                      className={`w-full h-full flex items-center justify-center text-xs font-mono transition-colors ${cellBg}`}
                    >
                      {cellContent}
                    </button>
                  );
                })
              )}
            </div>

            {/* Game Over Screen */}
            {sapperGameOver && (
              <div className="mt-3 p-2 bg-black border border-[#ff8800] text-center w-full max-w-[280px] animate-in fade-in duration-200">
                {sapperGameOver === 'won' ? (
                  <div>
                    <div className="text-xs font-extrabold text-[#00ff88]">
                      🎉 VARREDURA PERFEITA!
                    </div>
                    <div className="text-[9px] text-[var(--text-main)] mt-0.5">
                      Bônus de +500 MZN injetado.
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="text-xs font-extrabold text-[var(--alert-color)]">
                      NÓ CORROMPIDO ATIVADO
                    </div>
                    <div className="text-[9px] text-[var(--text-muted)] mt-0.5">
                      Você detonou uma armadilha em Xipamanine.
                    </div>
                  </div>
                )}

                <button
                  onClick={startSapper}
                  className="mt-2 px-3 py-1 bg-[#ff8800] text-black font-bold text-[10px]"
                >
                  NOVA VARREDURA
                </button>
              </div>
            )}

          </div>
        )}

      </div>

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 text-center font-mono">
        *Rendimento creditado via smart-contract direto na sua carteira KUVONA.
      </div>
    </div>
  );
};
