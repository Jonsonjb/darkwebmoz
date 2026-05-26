import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage } from '../../types';
import { playSound } from '../../utils/sound';
import { 
  MessageSquare, 
  Send, 
  Hash, 
  FileText, 
  Download, 
  Users,
  Bot
} from 'lucide-react';

interface UndergroundChatProps {
  meticais: number;
  setMeticais: React.Dispatch<React.SetStateAction<number>>;
  addVirtualFile: (fileName: string, content: string, executableAction?: string) => void;
  addAchievement: (id: string) => void;
}

export const UndergroundChat: React.FC<UndergroundChatProps> = ({
  meticais,
  setMeticais,
  addVirtualFile,
  addAchievement
}) => {
  const [activeChannel, setActiveChannel] = useState<string>('#maputo-core');
  const [inputMessage, setInputMessage] = useState<string>('');
  
  // Initial Chat Messages loaded with real leaked attachment files & custom operator lore
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg_1',
      sender: 'Tio_de_Matola',
      channel: '#maputo-core',
      content: 'Bem-vindos ao IRC clandestino. Não enviem IPs reais no chat. A Vodacom e a Mcel estão sob auditoria cerrada dos relés de tráfego.',
      timestamp: '10:02',
      isBot: true
    },
    {
      id: 'msg_2',
      sender: 'Satoshi_Beira',
      channel: '#maputo-core',
      content: 'Alguém tem o dump das chaves da EDM? Minha rig com Zilog Z80 tá derretendo e preciso recalibrar a tensão.',
      timestamp: '10:05',
      isBot: true
    },
    {
      id: 'msg_3',
      sender: 'SysAdmin_Z80',
      channel: '#maputo-core',
      content: 'Acabei de vazar o script de bypass do Roteador Municipal. Dá acesso limpo sem estrangulamento da operadora.',
      timestamp: '10:12',
      isBot: true,
      hasFile: true,
      fileName: 'bypass_municipal.sh',
      fileCost: 800
    },
    {
      id: 'msg_4',
      sender: 'Curandeiro_Bot',
      channel: '#beira-miners',
      content: 'As energias indicam que a cotação da DeepMetical Coin vai disparar. O cabo Seacom foi reparado na Macaneta.',
      timestamp: '09:45',
      isBot: true
    },
    {
      id: 'msg_5',
      sender: 'Chapa_King',
      channel: '#xipamanine-trade',
      content: 'Vazamento fresco: Lista de radares de velocidade da Matola. Quem pagar leva o arquivo para escapar das multas.',
      timestamp: '11:20',
      isBot: true,
      hasFile: true,
      fileName: 'radares_matola_2026.txt',
      fileCost: 1500
    },
    {
      id: 'msg_6',
      sender: 'Ghost_of_Mcel',
      channel: '#telecom-leaks',
      content: 'A Vodacom ativou o estrangulamento de pacotes UDP! Para evitar as taxas de streaming, ativem a VPN com cheiro de caril no Mercado.',
      timestamp: '12:01',
      isBot: true
    },
    {
      id: 'msg_7',
      sender: 'Mpesa_Hacker',
      channel: '#telecom-leaks',
      content: 'Criei um *hook* para interceptar requisições USSD do M-Pesa e do e-Mola. Desvia as taxas de manutenção direto para a nossa pool.',
      timestamp: '12:15',
      isBot: true,
      hasFile: true,
      fileName: 'mobile_money_evasion.sh',
      fileCost: 2200
    }
  ]);

  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'auto' });
  }, [messages, activeChannel]);

  // Bot response simulator
  useEffect(() => {
    const botInterval = setInterval(() => {
      if (Math.random() > 0.5) {
        playSound('click');
        const bots = ['Tio_de_Matola', 'Satoshi_Beira', 'Ghost_of_Mcel', 'Mpesa_Hacker', 'Movitel_Agent'];
        const randomBot = bots[Math.floor(Math.random() * bots.length)];
        
        const contents = [
          "A latência no túnel da Movitel em Nampula caiu para 12ms. Rota totalmente limpa.",
          "Atenção: O cabo submarino EASSy está sofrendo interferência de tubarões cibernéticos.",
          "Alguém testou o novo VPN MatapaCrypt? Ele camufla os pacotes como se fossem receitas de xima!",
          "Vazamento detectado nos relés da Vodacom. Troquem os endereços MAC imediatamente.",
          "O e-Mola está com atraso de 4 horas nas notificações. O *feitiço* de largura de banda do vizinho pegou no servidor central.",
          "Starlink clandestina montada no teto do chapa 100 já atinge 150 Mbps na rota da Matola."
        ];
        const randomContent = contents[Math.floor(Math.random() * contents.length)];

        const newMsg: ChatMessage = {
          id: `bot_${Date.now()}`,
          sender: randomBot,
          channel: activeChannel,
          content: randomContent,
          timestamp: new Date().toLocaleTimeString('pt-MZ', { hour: '2-digit', minute: '2-digit' }),
          isBot: true
        };

        setMessages(prev => [...prev, newMsg]);
      }
    }, 16000);

    return () => clearInterval(botInterval);
  }, [activeChannel]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    playSound('click');
    const newMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      sender: 'Você (Kuvona_Root)',
      channel: activeChannel,
      content: inputMessage.trim(),
      timestamp: new Date().toLocaleTimeString('pt-MZ', { hour: '2-digit', minute: '2-digit' }),
      isBot: false
    };

    setMessages(prev => [...prev, newMsg]);
    setInputMessage('');
    addAchievement('underground_chatter');

    // Simulate bot replying to the user
    setTimeout(() => {
      playSound('click');
      const replyMsg: ChatMessage = {
        id: `reply_${Date.now()}`,
        sender: 'Tio_de_Matola',
        channel: activeChannel,
        content: `Recebido, Root. Seus pacotes foram ofuscados e roteados via túnel VPN independente.`,
        timestamp: new Date().toLocaleTimeString('pt-MZ', { hour: '2-digit', minute: '2-digit' }),
        isBot: true
      };
      setMessages(prev => [...prev, replyMsg]);
    }, 1500);
  };

  const handleBuyFile = (msg: ChatMessage) => {
    if (!msg.hasFile || !msg.fileName || !msg.fileCost) return;

    if (meticais < msg.fileCost) {
      playSound('error');
      return;
    }

    playSound('coin');
    setMeticais(m => m - msg.fileCost!);

    // Define content based on file
    let fileContent = "CONTEÚDO CRIPTOGRAFADO DO ARQUIVO // KUVONA_OS\n\n";
    let action: string | undefined = undefined;

    if (msg.fileName.includes('bypass_municipal')) {
      fileContent += "Script de injeção direta. Executar este arquivo concederá acesso Root instantâneo às subestações e nós municipais, burlando o estrangulamento da operadora.\n\n# echo 'Injetando chaves...'\n# export MUNICIPAL_ROOT_KEY_MZ=true";
      action = "MUNICIPAL_ROOT_KEY_MZ";
    } else if (msg.fileName.includes('radares_matola')) {
      fileContent += "Lista de coordenadas de radares:\n- Av. da Namaacha: KM 4\n- Paragem da Texlom: Ativo\n- Portagem de Maputo: Evasão possível via atalho de terra.";
    } else if (msg.fileName.includes('mobile_money')) {
      fileContent += "Código-fonte de interceptação de Gateway:\nEste script monitora portas USSD da Vodacom e da Mcel para redirecionar micro-taxas do M-Pesa e e-Mola direto para o seu *ledger* clandestino.\n\n# Ativando *hooks* na API financeira...";
      action = "MOBILE_MONEY_HOOK_ACTIVE";
    } else {
      fileContent += "Dados brutos extraídos de servidores remotos. Nenhuma chave executável identificada.";
    }

    // Add file directly to the Kuvona File Explorer
    addVirtualFile(msg.fileName, fileContent, action);

    // Update message to show it was purchased
    setMessages(prev => prev.map(m => {
      if (m.id === msg.id) {
        return { ...m, content: `${m.content} [ARQUIVO ADQUIRIDO PELO USUÁRIO]` };
      }
      return m;
    }));

    alert(`Sucesso: O arquivo "${msg.fileName}" foi baixado e salvo no seu Kuvona_File_Explorer! Abra o explorador de arquivos para inspecionar ou executar.`);
  };

  const channels = ['#maputo-core', '#beira-miners', '#xipamanine-trade', '#telecom-leaks'];

  const currentMessages = messages.filter(m => m.channel === activeChannel);

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <MessageSquare className="text-[#ff00ff]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#ff00ff]">UNDERGROUND IRC CHAT // SYNDICATE RELAY</div>
          <div className="text-[9px] text-[var(--text-muted)]">Comunicação Criptografada e Compartilhamento de Arquivos</div>
        </div>
      </div>

      {/* Main Container */}
      <div className="flex-1 flex flex-col md:flex-row gap-3 overflow-hidden">
        
        {/* Left Side: Channel List */}
        <div className="w-full md:w-40 flex flex-col gap-1">
          <div className="text-[10px] text-[var(--text-muted)] font-bold mb-1">
            // CANAIS DISPONÍVEIS:
          </div>

          {channels.map((chan) => {
            const isActive = activeChannel === chan;
            const count = messages.filter(m => m.channel === chan).length;

            return (
              <button
                key={chan}
                onClick={() => {
                  playSound('click');
                  setActiveChannel(chan);
                }}
                className={`p-2 border text-left flex items-center justify-between transition-colors cursor-pointer ${
                  isActive 
                    ? 'bg-[#ff00ff]/20 border-[#ff00ff] text-[#ffb3ff]' 
                    : 'bg-black border-[var(--border-color)]/20 text-[var(--text-muted)] hover:border-[#ff00ff]/40'
                }`}
              >
                <div className="flex items-center gap-1 text-xs font-bold truncate">
                  <Hash size={12} className={isActive ? "text-[#ff00ff]" : ""} />
                  <span>{chan}</span>
                </div>
                
                <span className="text-[8px] font-mono bg-black px-1 border border-[var(--border-color)]/10">
                  {count}
                </span>
              </button>
            );
          })}

          {/* Active Users Box */}
          <div className="mt-auto bg-[#050005] border border-[#ff00ff]/20 p-2 hidden md:block">
            <div className="text-[9px] text-[#ff00ff] font-bold mb-1 flex items-center gap-1">
              <Users size={10} /> NÓS CONECTADOS:
            </div>
            <div className="text-[8px] text-[var(--text-muted)] space-y-0.5 font-mono">
              <div>@Tio_de_Matola</div>
              <div>+Satoshi_Beira</div>
              <div>+Ghost_of_Mcel</div>
              <div>+Mpesa_Hacker</div>
              <div>Kuvona_Root (Você)</div>
            </div>
          </div>
        </div>

        {/* Right Side: Chat Messages & Input */}
        <div className="flex-1 flex flex-col bg-[#050105] border border-[#ff00ff]/30 relative overflow-hidden">
          
          {/* Channel Banner */}
          <div className="bg-[#0a000a] p-2 border-b border-[#ff00ff]/20 flex items-center justify-between text-[10px]">
            <span className="font-bold text-[#ffb3ff] flex items-center gap-1">
              <Hash size={12} className="text-[#ff00ff]" /> {activeChannel}
            </span>
            <span className="text-[8px] text-[var(--text-muted)] font-mono">
              ENCRYPT: PGP_RSA_4096
            </span>
          </div>

          {/* Messages Viewport */}
          <div className="flex-1 overflow-y-auto p-2 space-y-2 select-text pr-1">
            {currentMessages.map((msg) => {
              const isMe = !msg.isBot;

              return (
                <div 
                  key={msg.id} 
                  className={`p-2 border text-xs flex flex-col gap-1 ${
                    isMe 
                      ? 'bg-black/90 border-[#00ff88]/40 ml-4' 
                      : 'bg-black/60 border-[#ff00ff]/20 mr-4'
                  }`}
                >
                  {/* Sender Header */}
                  <div className="flex items-center justify-between text-[9px] border-b border-[var(--border-color)]/10 pb-0.5">
                    <span className={`font-bold flex items-center gap-1 ${isMe ? 'text-[#00ff88]' : 'text-[#ff00ff]'}`}>
                      {msg.isBot && <Bot size={9} />}
                      {msg.sender}
                    </span>
                    <span className="text-[8px] text-[var(--text-muted)] font-mono">
                      {msg.timestamp}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="text-[11px] text-[var(--text-main)] leading-relaxed whitespace-pre-wrap">
                    {msg.content}
                  </div>

                  {/* Shared File Attachment Box */}
                  {msg.hasFile && msg.fileName && (
                    <div className="mt-1 bg-black border border-[#ff8800]/40 p-1.5 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 truncate">
                        <FileText size={12} className="text-[#ff8800] shrink-0" />
                        <div className="flex flex-col truncate">
                          <span className="text-[9px] font-bold text-[#ff8800] truncate">
                            {msg.fileName}
                          </span>
                          <span className="text-[7px] text-[var(--text-muted)]">
                            ARQUIVO DE VAZAMENTO // COMPARTILHADO
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => handleBuyFile(msg)}
                        className="px-2 py-1 bg-[#ff8800]/10 hover:bg-[#ff8800] border border-[#ff8800] text-[#ff8800] hover:text-black font-bold text-[9px] transition-colors shrink-0 flex items-center gap-0.5"
                      >
                        <Download size={8} />
                        <span>{msg.fileCost} MZN</span>
                      </button>
                    </div>
                  )}

                </div>
              );
            })}
            <div ref={chatBottomRef} />
          </div>

          {/* Input Form */}
          <form onSubmit={handleSendMessage} className="bg-black p-1.5 border-t border-[#ff00ff]/20 flex gap-1">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={`Conversar em ${activeChannel}...`}
              maxLength={150}
              className="flex-1 bg-transparent text-xs text-[var(--text-main)] px-2 py-1 outline-none border-none font-mono"
            />

            <button
              type="submit"
              className="px-3 bg-[#ff00ff] hover:bg-[#ff33ff] text-black font-extrabold text-xs cursor-pointer transition-colors flex items-center gap-1"
            >
              <Send size={10} />
              <span className="hidden sm:inline">ENVIAR</span>
            </button>
          </form>

        </div>

      </div>

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 text-center font-mono">
        *Os relés de chat não guardam logs permanentes. O histórico é volátil.
      </div>
    </div>
  );
};
