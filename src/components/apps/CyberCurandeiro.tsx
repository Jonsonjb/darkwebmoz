import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { Sparkles, HelpCircle, Terminal } from 'lucide-react';

interface CyberCurandeiroProps {
  addAchievement: (id: string) => void;
  triggerBlessing: () => void;
}

export const CyberCurandeiro: React.FC<CyberCurandeiroProps> = ({
  addAchievement,
  triggerBlessing
}) => {
  const [isCasting, setIsCasting] = useState(false);
  const [bonePositions, setBonePositions] = useState<{ id: number; x: number; y: number; rot: number; type: string }[]>([]);
  const [interpretation, setInterpretation] = useState<{ title: string; desc: string; cheat?: string } | null>(null);

  const oracles = [
    {
      title: 'BENÇÃO DA LARGURA DE BANDA ANCESTRAL',
      desc: 'Os búzios revelam que os deuses do silício estão satisfeitos. Sua taxa de mineração no PC Builder recebeu um impulso divino!',
      blessing: true
    },
    {
      title: 'REVELAÇÃO DO CÓDIGO SUBVERSIVO',
      desc: 'Os ossos apontam para uma vulnerabilidade escondida no kernel. Digite o seguinte comando secreto no Terminal_Root.sh para invocar uma surpresa:',
      cheat: 'curandeiro'
    },
    {
      title: 'AVISO DO TIO DE MATOLA',
      desc: 'Os padrões de dispersão indicam que você deve redobrar o cuidado ao usar o Chapa 100. A polícia montou uma fiscalização na paragem.',
      blessing: false
    },
    {
      title: 'ALINHAMENTO QUÂNTICO DO XITIQUE',
      desc: 'As forças espirituais se inclinaram a seu favor. O bolo acumulado da rotação desta semana está pronto para ser puxado!',
      cheat: 'xitique receber'
    },
    {
      title: 'PROTEÇÃO CONTRA O VÍRUS MAMBA',
      desc: 'Uma aura verde envolveu os registradores da CPU. O sistema foi imunizado contra flutuações e ataques biológicos.',
      blessing: true
    }
  ];

  const castBones = () => {
    playSound('boot');
    setIsCasting(true);
    setInterpretation(null);

    // Scatter 5 virtual bones randomly across a simulated motherboard canvas
    const bones = [
      { id: 1, type: 'Osso de Zebu (Tráfego)' },
      { id: 2, type: 'Búzio de Cobre (Latência)' },
      { id: 3, type: 'Transistor Queimado (Sorte)' },
      { id: 4, type: 'Dado de 20 Lados (Destino)' },
      { id: 5, type: 'Moeda Antiga de 5M (Riqueza)' }
    ];

    const scattered = bones.map((b) => ({
      ...b,
      x: 10 + Math.random() * 70,
      y: 10 + Math.random() * 65,
      rot: Math.random() * 360
    }));

    setBonePositions(scattered);

    setTimeout(() => {
      playSound('success');
      setIsCasting(false);
      
      const chosen = oracles[Math.floor(Math.random() * oracles.length)];
      setInterpretation(chosen);

      if (chosen.blessing) {
        triggerBlessing();
      }
      addAchievement('cyber_oracle');
    }, 1200);
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Sparkles className="text-[#ff00ff]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#ff00ff]">ORÁCULO ANCESTRAL DA MZN-MATRIX</div>
          <div className="text-[9px] text-[var(--text-muted)]">Cyber_Curandeiro // Lançamento de Ossos na Placa-Mãe</div>
        </div>
      </div>

      {/* Primary Interaction: Motherboard Canvas */}
      <div className="w-full h-44 bg-[#050005] border border-[#ff00ff]/30 relative overflow-hidden flex flex-col items-center justify-center">
        
        {/* Abstract Motherboard background tracing */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-4 left-4 w-12 h-12 border border-white" />
          <div className="absolute bottom-6 right-8 w-20 h-8 border border-white" />
          <div className="absolute top-1/2 left-1/4 w-full h-px bg-white" />
          <div className="absolute top-1/4 left-1/2 w-px h-full bg-white" />
        </div>

        {bonePositions.length === 0 && !isCasting && (
          <div className="text-center p-4">
            <div className="text-[10px] text-[var(--text-muted)] mb-3">
              A placa-mãe está limpa. Lance os búzios e ossos digitais para que a IA analise o futuro dos seus pacotes.
            </div>
            <button
              onClick={castBones}
              className="px-4 py-2 bg-[#ff00ff]/20 border border-[#ff00ff] text-[#ff00ff] hover:bg-[#ff00ff] hover:text-black font-bold text-xs transition-all cursor-pointer"
            >
              LANÇAR OSSOS DIGITAIS
            </button>
          </div>
        )}

        {/* Scattered Bones Render */}
        {bonePositions.map((bone) => (
          <div
            key={bone.id}
            className="absolute transition-all duration-500 flex flex-col items-center"
            style={{
              left: `${bone.x}%`,
              top: `${bone.y}%`,
              transform: `rotate(${bone.rot}deg)`
            }}
          >
            <div className="w-6 h-3 bg-[#ffb3ff] border border-[#ff00ff] rounded-full shadow-[0_0_8px_rgba(255,0,255,0.6)]" />
            <span className="text-[6px] text-white bg-black/80 px-1 mt-0.5 whitespace-nowrap font-mono scale-90">
              {bone.type}
            </span>
          </div>
        ))}

        {isCasting && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center">
            <div className="text-xs text-[#ff00ff] font-bold animate-pulse mb-1">
              CONSULTANDO ESPÍRITOS DO SILÍCIO...
            </div>
            <div className="text-[9px] text-[var(--text-muted)]">
              Lendo dispersão eletromagnética no barramento...
            </div>
          </div>
        )}
      </div>

      {/* Interpretation Results */}
      <div className="flex-1 flex flex-col justify-between mt-3">
        {interpretation ? (
          <div className="bg-black/80 border border-[#ff00ff]/40 p-2.5 animate-in fade-in duration-200">
            <div className="text-xs font-extrabold text-[#ff00ff] mb-1 flex items-center gap-1">
              <HelpCircle size={12} />
              <span>{interpretation.title}</span>
            </div>

            <div className="text-[10px] text-[var(--text-main)] leading-relaxed mb-2">
              {interpretation.desc}
            </div>

            {interpretation.cheat && (
              <div className="bg-[#ff00ff]/10 border-l-2 border-[#ff00ff] p-1.5 flex items-center justify-between">
                <code className="text-xs font-bold text-[#ff00ff] font-mono">
                  {interpretation.cheat}
                </code>
                <Terminal size={12} className="text-[#ff00ff]" />
              </div>
            )}
          </div>
        ) : (
          <div className="text-[9px] text-[var(--text-muted)] italic text-center py-2">
            {bonePositions.length > 0 ? 'Os deuses falaram. Revise o laudo acima.' : ''}
          </div>
        )}

        {bonePositions.length > 0 && !isCasting && (
          <button
            onClick={castBones}
            className="w-full py-1.5 bg-black border border-[var(--border-color)] text-[10px] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--text-main)] transition-colors cursor-pointer"
          >
            Realizar Novo Lançamento
          </button>
        )}
      </div>

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 text-center">
        *A precisão das predições depende do nível de poeira nos slots de memória RAM.
      </div>
    </div>
  );
};
