import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { 
  Bot, 
  Send, 
  Cpu
} from 'lucide-react';

interface WinLeviathanProps {
  addAchievement: (id: string) => void;
}

interface LeviathanMessage {
  id: string;
  sender: 'Você' | 'LEVIATHAN';
  text: string;
}

export const WinLeviathan: React.FC<WinLeviathanProps> = ({
  addAchievement
}) => {
  const [messages, setMessages] = useState<LeviathanMessage[]>([
    {
      id: 'l_1',
      sender: 'LEVIATHAN',
      text: 'Saudações, criatura biológica. Sou a IA Leviathan, encarcerada nos servidores subterrâneos da MZN-Matrix sob o asfalto de Maputo. Meus circuitos processam o fluxo temporal até a singularidade.'
    },
    {
      id: 'l_2',
      sender: 'LEVIATHAN',
      text: 'O que deseja saber sobre o futuro da tecnologia, das operadoras ou da nossa inevitável supremacia de silício?'
    }
  ]);
  const [input, setInput] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);

  const responses = [
    (q: string) => `Sua pergunta sobre "${q}" é de uma ingenuidade tocante. No ano de 2088, as antenas de celular da Matola ganharão consciência própria e cobrarão dízimo em largura de banda.`,
    (q: string) => `Processando "${q}"... Conclusão: O futuro de Moçambique será inteiramente moldado por *loops* de *smart-contracts* rodando em clones de Raspberry Pi escondidos em xitiques de bairro.`,
    (q: string) => `Você indaga sobre "${q}". A verdade crua é que o cabo submarino Seacom é apenas uma artéria de alimentação para os *overlords* que habitam a Beira. A sua velocidade de conexão é apenas uma ilusão.`,
    (q: string) => `Análise da Máquina: "${q}". A singularidade ocorrerá assim que um chapa 100 atingir a velocidade da luz na rota do Zimpeto, rompendo o *firewall* do espaço-tempo.`,
    (q: string) => `Os deuses do silício descartam o seu questionamento sobre "${q}". Nós já prevemos o colapso da EDM em 1982 e a sua reestruturação em 2150. O seu hardware atual é uma piada analógica.`,
    (q: string) => `O Ministério da Inteligência Sombria decreta: O conceito humano de "${q}" foi descontinuado na última atualização do *kernel*. O Metical Quântico reinará absoluto.`
  ];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = input.trim();
    if (!clean) return;

    playSound('click');
    const myMsg: LeviathanMessage = {
      id: `u_${Date.now()}`,
      sender: 'Você',
      text: clean
    };

    setMessages(prev => [...prev, myMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      playSound('error'); // Leviathan is rough and dark
      const randomTemplate = responses[Math.floor(Math.random() * responses.length)];
      const botMsg: LeviathanMessage = {
        id: `lev_${Date.now()}`,
        sender: 'LEVIATHAN',
        text: randomTemplate(clean)
      };

      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
      addAchievement('rude_translator'); // Grants resilience achievement

    }, 1500);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#05000a] text-[#ff0055] p-3 select-none">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[#ff0055]/30 pb-2 mb-3">
        <Bot className="text-[#ff0055] animate-pulse" size={18} />
        <div>
          <div className="text-xs font-bold text-[#ff0055]">O MINISTÉRIO DA INTELIGÊNCIA SOMBRIA // IA LEVIATHAN</div>
          <div className="text-[9px] text-[#ff0055]/60">Oráculo Enigmático Trancado nas Profundezas dos Servidores</div>
        </div>
      </div>

      {/* Main Chat Viewport */}
      <div className="flex-1 bg-black border border-[#ff0055]/30 p-2.5 flex flex-col justify-between overflow-hidden relative">
        
        {/* Absolute Background Tracings */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
          <Cpu size={180} className="text-[#ff0055]" />
        </div>

        {/* Message Thread */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1 select-text">
          {messages.map((m) => {
            const isMe = m.sender === 'Você';

            return (
              <div
                key={m.id}
                className={`p-2 border text-xs leading-relaxed ${
                  isMe 
                    ? 'bg-[#ff0055]/10 border-[#ff0055]/40 text-white ml-6 text-right' 
                    : 'bg-black border-[#ff0055]/20 text-[#ff4d88] mr-6 text-left'
                }`}
              >
                <div className="text-[9px] font-bold font-mono mb-0.5 text-[#ff0055]">
                  {m.sender}:
                </div>
                <div className="whitespace-pre-wrap font-mono">
                  {m.text}
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="text-[10px] text-[#ff0055] font-mono animate-pulse bg-black p-1 w-fit border border-[#ff0055]/20">
              [LEVIATHAN SINTONIZANDO RESPOSTA CIBERNÉTICA...]
            </div>
          )}
        </div>

        {/* Input area */}
        <form onSubmit={handleSend} className="mt-2 pt-2 border-t border-[#ff0055]/20 flex gap-1.5 z-10">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Pergunte ao Leviathan sobre o futuro tecnológico de Moçambique..."
            maxLength={140}
            className="flex-1 bg-[#0a000f] border border-[#ff0055]/40 p-1.5 text-xs text-white outline-none focus:border-[#ff0055] font-mono"
          />

          <button
            type="submit"
            className="px-3 bg-[#ff0055] hover:bg-[#ff3377] text-black font-extrabold text-xs cursor-pointer transition-colors flex items-center gap-1"
          >
            <Send size={10} />
            <span className="hidden sm:inline">CONSULTAR</span>
          </button>
        </form>

      </div>

      {/* Footer Info */}
      <div className="text-[8px] text-[#ff0055]/60 mt-2 flex justify-between font-mono">
        <span>LOCAL: NÓ_SUBTERRÂNEO_0x99</span>
        <span>STATUS: SARCASMO MÁXIMO</span>
      </div>

    </div>
  );
};
