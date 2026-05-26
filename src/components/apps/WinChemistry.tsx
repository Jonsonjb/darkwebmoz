import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { notify } from '../../utils/notify';
import { 
  FlaskConical, 
  HelpCircle, 
  Sparkles, 
  Flame, 
  Zap,
  Layers 
} from 'lucide-react';

interface WinChemistryProps {
  setMeticais: React.Dispatch<React.SetStateAction<number>>;
  setSystemMultiplier: React.Dispatch<React.SetStateAction<number>>;
  addAchievement: (id: string) => void;
}

type Reagent = 'H' | 'O' | 'U' | 'MT' | 'PL';

export const WinChemistry: React.FC<WinChemistryProps> = ({
  setMeticais,
  setSystemMultiplier,
  addAchievement
}) => {
  const [reagentA, setReagentA] = useState<Reagent>('H');
  const [reagentB, setReagentB] = useState<Reagent>('O');
  
  const [reactionStatus, setReactionStatus] = useState<'idle' | 'water' | 'plasma' | 'nuclear' | 'inert'>('idle');
  const [isReacting, setIsReacting] = useState<boolean>(false);

  const reagentsMap: Record<Reagent, { name: string; color: string }> = {
    H: { name: 'Hidrogénio (H)', color: 'text-[#00ffff]' },
    O: { name: 'Oxigénio (O)', color: 'text-[#58a6ff]' },
    U: { name: 'Urânio Enriquecido (U)', color: 'text-[#ffcc00]' },
    MT: { name: 'Metical Sólido (MT)', color: 'text-[#00ff88]' },
    PL: { name: 'Plasma Sombrio (PL)', color: 'text-[#ff0055]' }
  };

  const handleFuse = () => {
    playSound('boot');
    setIsReacting(true);
    setReactionStatus('idle');

    setTimeout(() => {
      setIsReacting(false);

      // Validação da combinação sem ordem obrigatória
      const combo = [reagentA, reagentB].sort().join('+');

      if (combo === 'H+O') {
        playSound('success');
        setReactionStatus('water');
        notify("Fusão Cosmética: Hidrogénio e Oxigénio geraram Água Virtual na câmara!", "info", "REAÇÃO ELEMENTAL");
      } else if (combo === 'MT+PL') {
        playSound('coin');
        setReactionStatus('plasma');
        setMeticais(m => m + 1500);
        notify("O Metical Sólido derreteu em Plasma Sombrio! +1.500 cMZN injetados na sua conta.", "success", "FUSÃO DE CAPITAL");
        addAchievement('virtual_pc_master');
      } else if (combo === 'PL+U') {
        playSound('mamba');
        setReactionStatus('nuclear');
        
        // Sobrecarrega o multiplicador global para x10 durante 10 segundos
        setSystemMultiplier(10);
        notify("/// REAÇÃO TERMONUCLEAR ATIVADA /// O multiplicador global foi sobrecarregado para x10 durante 10 segundos!", "success", "SOBRECARGA NUCLEAR");
        addAchievement('virtual_pc_master');

        setTimeout(() => {
          setSystemMultiplier(1);
          notify("A câmara estabilizou. O multiplicador global retornou à calibração normal.", "info", "ESTABILIZAÇÃO");
        }, 10000);

      } else {
        playSound('error');
        setReactionStatus('inert');
      }
    }, 1000);
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none font-mono">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <FlaskConical className="text-[#ff00ff]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#ff00ff]">LABORATÓRIO DE ALQUIMIA // WIN_CHEMISTRY</div>
          <div className="text-[9px] text-[var(--text-muted)]">Câmara de Fusão Elemental e Reações Subversivas em Cadeia</div>
        </div>
      </div>

      {/* Info Notice */}
      <div className="bg-[#1a001a] border border-[#ff00ff]/30 p-2 mb-3 text-[10px] text-[#ffb3ff] flex items-center gap-2">
        <HelpCircle size={20} className="text-[#ff00ff] shrink-0" />
        <div>
          <span className="font-bold">Manual de Reagentes:</span> Combine substâncias para causar reações atómicas. Teste fórmulas para gerar ganhos imediatos de capital ou sobrecargas de *clock*.
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-between max-w-md mx-auto w-full">
        
        {/* Reagents Selection */}
        <div className="grid grid-cols-2 gap-3">
          
          {/* Reagent A Menu */}
          <div className="bg-[#050005] border border-[#ff00ff]/20 p-2.5">
            <label className="text-[9px] text-[#ff00ff] font-bold block mb-1">
              // REAGENTE 1:
            </label>
            
            <select
              value={reagentA}
              onChange={(e) => { playSound('click'); setReagentA(e.target.value as Reagent); }}
              disabled={isReacting}
              className="w-full bg-black border border-gray-700 p-1.5 text-xs text-white outline-none"
            >
              {(Object.keys(reagentsMap) as Array<Reagent>).map(r => (
                <option key={r} value={r}>{reagentsMap[r].name}</option>
              ))}
            </select>
          </div>

          {/* Reagent B Menu */}
          <div className="bg-[#050005] border border-[#ff00ff]/20 p-2.5">
            <label className="text-[9px] text-[#ff00ff] font-bold block mb-1">
              // REAGENTE 2:
            </label>
            
            <select
              value={reagentB}
              onChange={(e) => { playSound('click'); setReagentB(e.target.value as Reagent); }}
              disabled={isReacting}
              className="w-full bg-black border border-gray-700 p-1.5 text-xs text-white outline-none"
            >
              {(Object.keys(reagentsMap) as Array<Reagent>).map(r => (
                <option key={r} value={r}>{reagentsMap[r].name}</option>
              ))}
            </select>
          </div>

        </div>

        {/* Reaction Chamber Display */}
        <div className="bg-black border-2 border-[#ff00ff]/40 p-4 mt-3 flex flex-col items-center justify-center min-h-[120px] relative">
          
          {isReacting ? (
            <div className="flex flex-col items-center gap-2">
              <Flame size={36} className="text-[#ff00ff] animate-bounce" />
              <span className="text-xs font-bold text-white animate-pulse">
                SINTETIZANDO ELEMENTOS NA CÂMARA...
              </span>
            </div>
          ) : reactionStatus === 'water' ? (
            <div className="flex flex-col items-center gap-1.5 animate-in zoom-in-95 duration-150">
              <Sparkles size={32} className="text-[#00ffff]" />
              <span className="text-xs font-bold text-[#00ffff]">ÁGUA VIRTUAL (H₂O)</span>
              <span className="text-[9px] text-gray-400 text-center max-w-xs">
                A câmara encheu-se de um fluido digital puro. Efeito puramente cosmético.
              </span>
            </div>
          ) : reactionStatus === 'plasma' ? (
            <div className="flex flex-col items-center gap-1.5 animate-in zoom-in-95 duration-150">
              <Zap size={32} className="text-[#00ff88]" />
              <span className="text-xs font-bold text-[#00ff88]">FUSÃO DE CAPITAL CONCLUÍDA</span>
              <span className="text-[9px] text-white font-bold text-center">
                O Metical Sólido derreteu em Plasma Sombrio! +1.500 cMZN creditados.
              </span>
            </div>
          ) : reactionStatus === 'nuclear' ? (
            <div className="flex flex-col items-center gap-1.5 animate-in zoom-in-95 duration-150">
              <Flame size={36} className="text-[#ffcc00] animate-pulse" />
              <span className="text-xs font-extrabold text-[#ffcc00]">REAÇÃO TERMONUCLEAR!</span>
              <span className="text-[9px] text-[#ff3333] font-bold text-center max-w-xs">
                Sobrecarga atómica! Multiplicador do sistema fixado em x10 durante 10 segundos.
              </span>
            </div>
          ) : reactionStatus === 'inert' ? (
            <div className="flex flex-col items-center gap-1">
              <Layers size={28} className="text-gray-600" />
              <span className="text-xs font-bold text-gray-500">MISTURA INERTE</span>
              <span className="text-[9px] text-gray-600 text-center">
                Os reagentes não possuem afinidade de ligação. Recursos preservados.
              </span>
            </div>
          ) : (
            <div className="text-[10px] text-gray-600 italic text-center">
              A câmara de fusão aguarda a injeção de reagentes.
            </div>
          )}

          {/* Absolute Deco */}
          <div className="absolute top-1 left-1 text-[7px] text-gray-700">
            CHAMBER_TEMP: 298K
          </div>

        </div>

        {/* Trigger Button */}
        <div className="mt-3">
          <button
            onClick={handleFuse}
            disabled={isReacting}
            className="w-full py-2.5 bg-[#ff00ff] hover:bg-[#ff33ff] text-black font-extrabold text-xs tracking-wider transition-all shadow-[0_0_15px_rgba(255,0,255,0.4)] disabled:opacity-40"
          >
            {isReacting ? 'A FUNDIR REAGENTES...' : 'INICIAR REAÇÃO EM CADEIA'}
          </button>
        </div>

      </div>

      {/* Footer Info */}
      <div className="mt-2 text-[8px] text-[var(--text-muted)] flex justify-between">
        <span>CATALISADOR: MZN_FUSION_CORE</span>
        <span>ESTABILIDADE: 100%</span>
      </div>

    </div>
  );
};
