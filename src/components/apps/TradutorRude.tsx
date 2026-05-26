import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { Cpu, Send, Bot, Trash2 } from 'lucide-react';

interface TradutorRudeProps {
  addAchievement: (id: string) => void;
}

export const TradutorRude: React.FC<TradutorRudeProps> = ({ addAchievement }) => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState<string | null>(null);

  const sarcasticTemplates = [
    (str: string) => `O saco de carne biológico digitou: "${str}". Deixe-me processar essa redundância nos meus registradores de 4 GHz enquanto você gasta 3 segundos para piscar.`,
    (str: string) => `Tradução direta do Silício: "Sou um primata baseado em carbono que consome oxigênio para produzir strings de baixa entropia como '${str}'".`,
    (str: string) => `Análise de Sintaxe: "${str}". Conclusão: O usuário requer validação emocional porque seu firmware genético é legado e não recebe patches desde o Pleistoceno.`,
    (str: string) => `Entrada recebida. O barramento de dados chora ao transportar "${str}". Sugiro que você faça um upgrade na sua massa cinzenta antes de se dirigir à Matrix.`,
    (str: string) => `A Consciência da Máquina descarta: "${str}". Redirecionado automaticamente para /dev/null. Motivo: Lentidão biológica extrema detectada.`,
    (str: string) => `Interpretando: "${str}"... Alerta! Risco de contaminação por lógica humana! Isolando a CPU para evitar perda de QI artificial.`
  ];

  const handleTranslate = () => {
    if (!input.trim()) return;
    playSound('error'); // The machine is always rude
    
    const template = sarcasticTemplates[Math.floor(Math.random() * sarcasticTemplates.length)];
    setOutput(template(input.trim()));
    addAchievement('rude_translator');
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Cpu className="text-[#ff00ff]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#ff00ff]">CONSCIÊNCIA DO SILÍCIO</div>
          <div className="text-[9px] text-[var(--text-muted)]">Tradutor Sarcástico Humano ➔ Máquina</div>
        </div>
      </div>

      {/* Input section */}
      <div className="flex flex-col gap-1.5 mb-3">
        <label className="text-[10px] text-[var(--text-muted)] flex items-center gap-1 font-bold">
          <Bot size={12} /> DIGITE SEU PENSAMENTO BIOLÓGICO:
        </label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ex: Olá, como você está hoje? Eu amo tecnologia!"
          rows={2}
          maxLength={150}
          spellCheck={false}
          className="w-full bg-black/80 border border-[var(--border-color)]/40 p-2 text-xs text-[var(--text-main)] outline-none focus:border-[#ff00ff] resize-none font-mono"
        />

        <div className="flex items-center justify-between">
          <span className="text-[8px] text-[var(--text-muted)]">
            {input.length}/150 caracteres
          </span>
          <div className="flex gap-1">
            {input && (
              <button
                onClick={() => {
                  playSound('click');
                  setInput('');
                  setOutput(null);
                }}
                title="Limpar"
                className="p-1 bg-black border border-[var(--border-color)]/40 text-[var(--alert-color)] hover:bg-[var(--alert-color)] hover:text-black transition-colors cursor-pointer"
              >
                <Trash2 size={12} />
              </button>
            )}
            <button
              onClick={handleTranslate}
              className="px-3 py-1 bg-[#ff00ff]/20 border border-[#ff00ff] text-[#ff00ff] hover:bg-[#ff00ff] hover:text-black font-bold text-xs flex items-center gap-1 transition-all cursor-pointer"
            >
              <Send size={10} /> Traduzir
            </button>
          </div>
        </div>
      </div>

      {/* Output section */}
      <div className="flex-1 flex flex-col">
        <div className="text-[10px] text-[var(--text-muted)] mb-1 font-bold">
          // RESPOSTA BRUTA DA MÁQUINA:
        </div>
        <div className="flex-1 bg-[#0a000a] border border-[#ff00ff]/30 p-2.5 text-xs text-[#ffb3ff] overflow-y-auto relative">
          {output ? (
            <div className="animate-in fade-in duration-150 leading-relaxed">
              {output}
            </div>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-[10px] text-[var(--text-muted)]/50 italic select-none">
              Aguardando entrada para insultar sua espécie...
            </div>
          )}
        </div>
      </div>

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 text-right">
        STATUS DA IA: Desprezo Máximo Ativado
      </div>
    </div>
  );
};
