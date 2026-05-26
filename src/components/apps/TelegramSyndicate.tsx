import React, { useState, useEffect, useRef } from 'react';
import { TelegramChat, TelegramMessage } from '../../types';
import { playSound } from '../../utils/sound';
import { 
  Send, 
  FileText, 
  Download, 
  Hash, 
  User, 
  CheckCheck,
  HardDrive
} from 'lucide-react';

interface TelegramSyndicateProps {
  addVirtualFile: (fileName: string, content: string, executableAction?: string) => void;
  addAchievement: (id: string) => void;
}

export const TelegramSyndicate: React.FC<TelegramSyndicateProps> = ({
  addVirtualFile,
  addAchievement
}) => {
  // Built-in Telegram Chats
  const [chats, setChats] = useState<TelegramChat[]>([
    {
      id: 'chan_kuvona',
      name: 'Canal Oficial KUVONA',
      type: 'channel',
      avatar: 'MZ',
      unreadCount: 0,
      lastMessage: 'Vazamento massivo de chaves da Mcel 2G...',
      lastTime: '12:05'
    },
    {
      id: 'chan_mercado',
      name: 'Mercado Negro Maputo',
      type: 'channel',
      avatar: '🛒',
      unreadCount: 2,
      lastMessage: 'Arquivo de bypass municipal liberado para download',
      lastTime: '11:58'
    },
    {
      id: 'dm_tio',
      name: 'O Tio de Matola',
      type: 'direct',
      avatar: '👨‍🦳',
      unreadCount: 1,
      lastMessage: 'Sobrinho, baixa esse log antes que a polícia delete.',
      lastTime: '10:42'
    },
    {
      id: 'dm_satoshi',
      name: 'Satoshi de Beira',
      type: 'direct',
      avatar: '⚡',
      unreadCount: 0,
      lastMessage: 'Minhas rigs de mineração Idle estão no talo.',
      lastTime: 'Ontem'
    }
  ]);

  const [activeChatId, setActiveChatId] = useState<string>('chan_kuvona');
  const [inputMsg, setInputMsg] = useState<string>('');

  // Initial Message Database
  const [messages, setMessages] = useState<TelegramMessage[]>([
    // Canal Oficial KUVONA
    {
      id: 'm_1',
      chatId: 'chan_kuvona',
      sender: 'KUVONA_ADM',
      content: 'Bem-vindos ao KuvonaGram. O tráfego deste cliente passa por múltiplas camadas de encriptação descentralizada na Beira e Maputo.',
      time: '10:00',
      isMe: false
    },
    {
      id: 'm_2',
      chatId: 'chan_kuvona',
      sender: 'KUVONA_ADM',
      content: 'Disponibilizamos abaixo o manifesto original do nosso ecossistema. Salve no seu disco virtual ou baixe diretamente para o seu localhost real!',
      time: '10:05',
      isMe: false,
      hasFile: true,
      file: {
        name: 'manifesto_darkwebmoz.txt',
        size: '18 KB',
        content: 'MANIFESTO DarKwEbMoz // DEEPMETICAL PROTOCOL\n\n"A lentidão da nossa internet não é uma falha técnica, é um projeto de controle. Enquanto as corporações limitam nossa largura de banda com barreiras artificiais, nós erguemos o MZN-Matrix nas sombras. A fibra da EDM pertence ao povo. O silício do Z80 viverá para sempre!"'
      }
    },

    // Mercado Negro Maputo
    {
      id: 'm_3',
      chatId: 'chan_mercado',
      sender: 'Chapa_King',
      content: 'Alguém procurando o script de evasão de portagens da Matola? Tenho o código limpo.',
      time: '11:30',
      isMe: false
    },
    {
      id: 'm_4',
      chatId: 'chan_mercado',
      sender: 'Ghost_Coder',
      content: 'Vazado: Chave de Infiltração em Redes Públicas. Baixe e injete no seu File Explorer.',
      time: '11:58',
      isMe: false,
      hasFile: true,
      file: {
        name: 'exploit_redes_publicas.sh',
        size: '42 KB',
        content: '#!/bin/bash\n# Script de Injeção em Redes Públicas\necho "Quebrando handshakes WPA2..."\nexport KEY_PUBLIC_WIFI_BREACH=true',
        executableAction: 'KEY_PUBLIC_WIFI_BREACH'
      }
    },

    // O Tio de Matola
    {
      id: 'm_5',
      chatId: 'dm_tio',
      sender: 'O Tio de Matola',
      content: 'Sobrinho, a polícia montou um cerco na Av. 24 de Julho. Baixe o arquivo contendo as rotas seguras e execute imediatamente.',
      time: '10:42',
      isMe: false,
      hasFile: true,
      file: {
        name: 'rotas_evasao_policial.txt',
        size: '5 KB',
        content: 'ROTAS DE EVASÃO DA POLÍCIA // MATOLA-MAPUTO\n\n1. Evitar paragem do Museu.\n2. Utilizar atalho de terra batida por trás da fábrica da Texlom.\n3. Roteamento de pacotes: Ativar VPN MatapaCrypt com urgência.'
      }
    },

    // Satoshi de Beira
    {
      id: 'm_6',
      chatId: 'dm_satoshi',
      sender: 'Satoshi de Beira',
      content: 'Mano, o Zilog Z80 tá derretendo. Se você arranjar o Roteador Abençoado no Mercado, o hashrate dobra!',
      time: 'Ontem',
      isMe: false
    }
  ]);

  const msgEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    msgEndRef.current?.scrollIntoView({ behavior: 'auto' });
  }, [messages, activeChatId]);

  // Handle clearing unread count when clicking a chat
  const handleSelectChat = (chatId: string) => {
    playSound('click');
    setActiveChatId(chatId);
    setChats(prev => prev.map(c => {
      if (c.id === chatId) {
        return { ...c, unreadCount: 0 };
      }
      return c;
    }));
  };

  // Live incoming files simulation
  useEffect(() => {
    const interval = setInterval(() => {
      // Periodically inject a fresh leaked file attachment into the active chat
      if (Math.random() > 0.6) {
        playSound('click');
        
        const files = [
          {
            name: 'vazamento_banco_central.json',
            size: '120 KB',
            content: '{\n  "status": "COMPROMETIDO",\n  "hash_mestre": "BC_SHADOW_LEDGER_MZ_99",\n  "contas_ativas": 4512,\n  "ofuscação": "ATIVA"\n}'
          },
          {
            name: 'bypass_portagens_sul.sh',
            size: '34 KB',
            content: '#!/bin/bash\necho "Desviando tráfego dos pórticos..."\nexport KEY_SUL_PORTAGEM_BYPASS=true',
            executableAction: 'KEY_SUL_PORTAGEM_BYPASS'
          },
          {
            name: 'chaves_acesso_movitel.txt',
            size: '12 KB',
            content: 'CREDENCIAIS DE ACESSO // TORRES MOVITEL\n\nUser: admin_norte\nPass: movitel_rural_4g_fast\nPermissões: Roteamento de pacotes de mineração em alta prioridade.'
          }
        ];

        const randomFile = files[Math.floor(Math.random() * files.length)];

        const newMsg: TelegramMessage = {
          id: `tg_${Date.now()}`,
          chatId: activeChatId,
          sender: activeChatId.includes('kuvona') ? 'KUVONA_ADM' : 'Agente_Secreto',
          content: `Arquivo interceptado nos relés da operadora. Disponível para download imediato.`,
          time: new Date().toLocaleTimeString('pt-MZ', { hour: '2-digit', minute: '2-digit' }),
          isMe: false,
          hasFile: true,
          file: randomFile
        };

        setMessages(prev => [...prev, newMsg]);

        // Update last message in chat list
        setChats(prev => prev.map(c => {
          if (c.id === activeChatId) {
            return {
              ...c,
              lastMessage: `Arquivo: ${randomFile.name}`,
              lastTime: new Date().toLocaleTimeString('pt-MZ', { hour: '2-digit', minute: '2-digit' })
            };
          }
          return c;
        }));
      }
    }, 25000);

    return () => clearInterval(interval);
  }, [activeChatId]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    playSound('click');
    const myMsg: TelegramMessage = {
      id: `my_tg_${Date.now()}`,
      chatId: activeChatId,
      sender: 'Você',
      content: inputMsg.trim(),
      time: new Date().toLocaleTimeString('pt-MZ', { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };

    setMessages(prev => [...prev, myMsg]);
    
    // Update chats
    setChats(prev => prev.map(c => {
      if (c.id === activeChatId) {
        return {
          ...c,
          lastMessage: inputMsg.trim(),
          lastTime: new Date().toLocaleTimeString('pt-MZ', { hour: '2-digit', minute: '2-digit' })
        };
      }
      return c;
    }));

    setInputMsg('');
    addAchievement('telegram_leaker');

    // Simulate instant reply if in DM
    if (activeChatId.includes('dm')) {
      setTimeout(() => {
        playSound('click');
        const replyMsg: TelegramMessage = {
          id: `reply_tg_${Date.now()}`,
          chatId: activeChatId,
          sender: activeChatId === 'dm_tio' ? 'O Tio de Matola' : 'Satoshi de Beira',
          content: 'Mensagem encriptada recebida. Seus arquivos estão seguros no nosso servidor descentralizado.',
          time: new Date().toLocaleTimeString('pt-MZ', { hour: '2-digit', minute: '2-digit' }),
          isMe: false
        };

        setMessages(prev => [...prev, replyMsg]);
        
        setChats(prev => prev.map(c => {
          if (c.id === activeChatId) {
            return {
              ...c,
              lastMessage: 'Mensagem encriptada recebida...',
              lastTime: new Date().toLocaleTimeString('pt-MZ', { hour: '2-digit', minute: '2-digit' })
            };
          }
          return c;
        }));
      }, 1500);
    }
  };

  // --- TRIGGER 1: SAVE TO VIRTUAL DISK ---
  const handleSaveToVirtualDisk = (file: NonNullable<TelegramMessage['file']>) => {
    playSound('success');
    addVirtualFile(file.name, file.content, file.executableAction);
    alert(`Sucesso: O arquivo "${file.name}" foi importado para o seu Kuvona_File_Explorer (D:/P2P_VAULT)!`);
  };

  // --- TRIGGER 2: REAL PHYSICAL DOWNLOAD TO LOCALHOST ---
  const handleRealDownload = (file: NonNullable<TelegramMessage['file']>) => {
    playSound('success');
    addAchievement('localhost_downloader');

    // Generate standard client-side Blob stream
    const blob = new Blob([file.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = file.name;
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    URL.revokeObjectURL(url);
  };

  const activeChat = chats.find(c => c.id === activeChatId);
  const currentMessages = messages.filter(m => m.chatId === activeChatId);

  return (
    <div className="flex-1 flex flex-col bg-[#070e14] text-white select-none">
      
      {/* Telegram Syndicate Client Header */}
      <div className="bg-[#17212b] px-3 py-2 border-b border-[#101921] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-[#2b5278] flex items-center justify-center font-bold text-xs text-[#58a6ff]">
            TG
          </div>
          <div>
            <div className="text-xs font-bold text-white tracking-wide">
              Telegram Syndicate // KuvonaGram
            </div>
            <div className="text-[9px] text-[#7e97ad]">
              Canais Clandestinos e Downloads Diretos para o Localhost
            </div>
          </div>
        </div>

        <div className="text-[9px] bg-[#2b5278]/40 text-[#58a6ff] px-2 py-0.5 rounded font-mono">
          MTPROTO_v3_SECURE
        </div>
      </div>

      {/* Primary Interface: Split Sidebar vs Messages Viewport */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        
        {/* Left Side: Chat/Channel List */}
        <div className="w-full md:w-56 bg-[#17212b] border-r border-[#101921] flex flex-col overflow-y-auto">
          
          <div className="px-3 py-1.5 bg-[#101921] text-[9px] text-[#7e97ad] font-bold uppercase tracking-wider">
            Canais e Contatos
          </div>

          <div className="flex-1 divide-y divide-[#101921]/60">
            {chats.map((chat) => {
              const isActive = activeChatId === chat.id;

              return (
                <button
                  key={chat.id}
                  onClick={() => handleSelectChat(chat.id)}
                  className={`w-full p-2.5 text-left flex items-start gap-2.5 transition-colors cursor-pointer ${
                    isActive ? 'bg-[#2b5278]' : 'hover:bg-[#202b36]'
                  }`}
                >
                  {/* Avatar */}
                  <div className="w-9 h-9 rounded-full bg-[#386a99] flex items-center justify-center font-extrabold text-sm text-white shrink-0">
                    {chat.type === 'channel' ? <Hash size={16} /> : chat.avatar}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-xs font-bold text-white truncate">
                        {chat.name}
                      </span>
                      <span className="text-[8px] text-[#7e97ad] shrink-0">
                        {chat.lastTime}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] text-[#7e97ad] truncate">
                        {chat.lastMessage}
                      </span>

                      {chat.unreadCount > 0 && (
                        <span className="w-4 h-4 rounded-full bg-[#58a6ff] flex items-center justify-center text-[9px] font-bold text-black shrink-0">
                          {chat.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

        </div>

        {/* Right Side: Active Chat Viewport */}
        <div className="flex-1 flex flex-col bg-[#0e1621] relative overflow-hidden">
          
          {/* Active Chat Header */}
          <div className="bg-[#17212b] px-4 py-2 border-b border-[#101921] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#386a99] flex items-center justify-center font-bold text-xs text-white">
                {activeChat?.type === 'channel' ? <Hash size={14} /> : <User size={14} />}
              </div>
              <div>
                <div className="text-xs font-bold text-white">
                  {activeClientName(activeChat)}
                </div>
                <div className="text-[9px] text-[#7e97ad]">
                  {activeChat?.type === 'channel' ? 'Canal de Transmissão Contínua' : 'Mensagens Diretas Criptografadas'}
                </div>
              </div>
            </div>

            <span className="text-[9px] text-[#58a6ff] font-mono">
              ● ONLINE
            </span>
          </div>

          {/* Messages List */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2.5 select-text">
            {currentMessages.map((msg) => {
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col max-w-md ${
                    msg.isMe ? 'ml-auto items-end' : 'mr-auto items-start'
                  }`}
                >
                  {/* Message Bubble */}
                  <div
                    className={`p-2.5 rounded-lg text-xs leading-relaxed relative ${
                      msg.isMe 
                        ? 'bg-[#2b5278] text-white rounded-br-none' 
                        : 'bg-[#182533] text-[#e1e5e8] rounded-bl-none'
                    }`}
                  >
                    {!msg.isMe && (
                      <div className="text-[10px] font-bold text-[#58a6ff] mb-0.5">
                        {msg.sender}
                      </div>
                    )}

                    <div className="whitespace-pre-wrap break-words">
                      {msg.content}
                    </div>

                    {/* File Attachment Integration */}
                    {msg.hasFile && msg.file && (
                      <div className="mt-2.5 bg-[#101921] border border-[#2b5278] p-2 rounded flex flex-col gap-2">
                        
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 bg-[#2b5278] text-[#58a6ff] rounded">
                            <FileText size={16} />
                          </div>
                          
                          <div className="flex flex-col min-w-0">
                            <span className="text-xs font-bold text-white truncate">
                              {msg.file.name}
                            </span>
                            <span className="text-[9px] text-[#7e97ad]">
                              {msg.file.size} // ARQUIVO PRONTO
                            </span>
                          </div>
                        </div>

                        {/* Dual Trigger Actions */}
                        <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-[#17212b]">
                          
                          {/* Save to Virtual Explorer */}
                          <button
                            onClick={() => handleSaveToVirtualDisk(msg.file!)}
                            className="px-2 py-1 bg-[#2b5278] hover:bg-[#386a99] text-[9px] font-bold text-white rounded transition-colors flex items-center justify-center gap-1"
                          >
                            <HardDrive size={10} />
                            <span>Disco Virtual</span>
                          </button>

                          {/* Real HTML5 Physical Blob Download */}
                          <button
                            onClick={() => handleRealDownload(msg.file!)}
                            className="px-2 py-1 bg-[#58a6ff] hover:bg-[#7bc0ff] text-[9px] font-bold text-black rounded transition-colors flex items-center justify-center gap-1"
                          >
                            <Download size={10} />
                            <span>Baixar Localhost</span>
                          </button>

                        </div>

                      </div>
                    )}

                    {/* Meta Time & Check */}
                    <div className="flex items-center justify-end gap-1 mt-1 text-[8px] text-[#7e97ad]">
                      <span>{msg.time}</span>
                      {msg.isMe && <CheckCheck size={10} className="text-[#58a6ff]" />}
                    </div>
                  </div>
                </div>
              );
            })}
            <div ref={msgEndRef} />
          </div>

          {/* Chat Input Line */}
          <form onSubmit={handleSend} className="bg-[#17212b] p-2 border-t border-[#101921] flex items-center gap-2">
            <input
              type="text"
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              placeholder="Escreva uma mensagem..."
              maxLength={200}
              className="flex-1 bg-[#0e1621] border border-[#101921] rounded px-3 py-1.5 text-xs text-white outline-none focus:border-[#58a6ff]"
            />

            <button
              type="submit"
              className="w-8 h-8 rounded-full bg-[#58a6ff] hover:bg-[#7bc0ff] text-black flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              <Send size={12} />
            </button>
          </form>

        </div>

      </div>

    </div>
  );
};

function activeClientName(chat: TelegramChat | undefined): string {
  if (!chat) return 'Selecione um Chat';
  return chat.name;
}
