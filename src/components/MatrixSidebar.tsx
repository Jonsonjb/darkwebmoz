import React, { useState, useEffect, useRef } from 'react';
import { playSound } from '../utils/sound';
import { 
  Send, 
  Sparkles, 
  Award, 
  ChevronRight, 
  ChevronLeft,
  Radio,
  Users
} from 'lucide-react';

interface MatrixSidebarProps {
  meticais: number;
  blessingActive: boolean;
  achievementsCount: number;
  onOpenAchievements: () => void;
}

interface GlobalMessage {
  id: string;
  sender: string;
  text: string;
  time: string;
  color: string;
  isMe: boolean;
}

export const MatrixSidebar: React.FC<MatrixSidebarProps> = ({
  blessingActive,
  achievementsCount,
  onOpenAchievements
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(() => {
    return window.innerWidth >= 1024;
  });

  // --- MATRIX RAIN CANVAS ---
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    canvas.width = canvas.parentElement?.clientWidth || 280;
    canvas.height = 140;

    const matrixChars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ$+-*/=%#&_(),.;:?!\\|{}<>[]^~MZ';
    const characters = matrixChars.split('');

    const fontSize = 10;
    const columns = canvas.width / fontSize;
    const drops: number[] = [];

    for (let x = 0; x < columns; x++) {
      drops[x] = Math.floor(Math.random() * canvas.height);
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(5, 5, 5, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = characters[Math.floor(Math.random() * characters.length)];
        
        if (Math.random() > 0.92) {
          ctx.fillStyle = '#ffffff';
        } else {
          ctx.fillStyle = '#00ff41';
        }

        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.96) {
          drops[i] = 0;
        }
        drops[i]++;
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = 140;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isOpen]);

  // --- GLOBAL REAL-TIME CHAT ---
  const [messages, setMessages] = useState<GlobalMessage[]>([
    {
      id: 'g_1',
      sender: 'SYSTEM_RELAY',
      text: 'Túnel P2P global ofuscado. Rota limpa via cabos Seacom e EASSy.',
      time: 'Agora',
      color: '#00ff41',
      isMe: false
    },
    {
      id: 'g_2',
      sender: 'Anon_Matola',
      text: 'A Vodacom tá aplicando taxas na calada da noite, ativem os *hooks* no M-Pesa!',
      time: 'Agora',
      color: '#ff8800',
      isMe: false
    },
    {
      id: 'g_3',
      sender: 'Satoshi_Beira',
      text: 'O sinal da Movitel em Nampula tá voando, consegui 100 Mbps de mineração.',
      time: 'Agora',
      color: '#00ffff',
      isMe: false
    }
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'auto' });
  }, [messages, isOpen]);

  // Simulated live web socket user activity
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isOpen) return;

      const senders = [
        { name: 'Chapa_King', color: '#ff5500' },
        { name: 'Root_MZN', color: '#ff00ff' },
        { name: 'Curandeiro_Web', color: '#ffff00' },
        { name: 'Ghost_of_Mcel', color: '#00ff88' },
        { name: 'Anon_Matola', color: '#ff8800' }
      ];

      const texts = [
        "Injetando chaves no DarkWeBMoz... Rota blindada via fibra da EDM.",
        "Alguém testou o VPN MatapaCrypt? Ele ofusca o tráfego e despista a Vodacom!",
        "A polícia tá monitorando as antenas da Mcel. Usem relés de satélite.",
        "Comprando senhas do e-Mola no P2P Syndicate. Pago bem em Cripto-Meticais.",
        "O sistema do Xitique tá quase acumulando o jackpot da semana! Puxem logo.",
        "O cabo Seacom sofreu um corte perto de Macaneta. Roteando por satélite clandestino.",
        "A Movitel ativou torres 4G camufladas na Matola. Ping: 12ms."
      ];

      const randomSender = senders[Math.floor(Math.random() * senders.length)];
      const randomText = texts[Math.floor(Math.random() * texts.length)];

      playSound('click');
      setMessages(prev => [
        ...prev,
        {
          id: `live_${Date.now()}`,
          sender: randomSender.name,
          text: randomText,
          time: new Date().toLocaleTimeString('pt-MZ', { hour: '2-digit', minute: '2-digit' }),
          color: randomSender.color,
          isMe: false
        }
      ]);
    }, 14000);

    return () => clearInterval(interval);
  }, [isOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    playSound('click');
    const myMsg: GlobalMessage = {
      id: `my_${Date.now()}`,
      sender: 'Você',
      text: inputMsg.trim(),
      time: new Date().toLocaleTimeString('pt-MZ', { hour: '2-digit', minute: '2-digit' }),
      color: '#ffffff',
      isMe: true
    };

    setMessages(prev => [...prev, myMsg]);
    const userText = inputMsg.trim();
    setInputMsg('');

    // Trigger instant real-time bot echo response
    setTimeout(() => {
      playSound('click');
      
      let replyText = `Retransmitindo seus pacotes, Root. Nenhuma operadora detectou seu rastro.`;
      if (userText.toLowerCase().includes('xitique')) {
        replyText = "O Xitique é a nossa salvação! Contribua com a roda no Terminal_Root.sh.";
      } else if (userText.toLowerCase().includes('mamba')) {
        replyText = "O vírus Mamba Negra é letal para os registradores da CPU. Use com cautela.";
      } else if (userText.toLowerCase().includes('licença') || userText.toLowerCase().includes('mercado')) {
        replyText = "A Licença do INCM e o VPN com cheiro de caril são os melhores *perks* do Mercado!";
      } else if (userText.toLowerCase().includes('vodacom') || userText.toLowerCase().includes('mcel') || userText.toLowerCase().includes('movitel')) {
        replyText = "As operadoras estão com *throttling* ativo. O KUVONA_OS burla todas as limitações.";
      } else if (userText.toLowerCase().includes('mpesa') || userText.toLowerCase().includes('emola')) {
        replyText = "Dibre as taxas invisíveis de mobile money com os comandos do nosso terminal.";
      }

      setMessages(prev => [
        ...prev,
        {
          id: `echo_${Date.now()}`,
          sender: 'SYSTEM_RELAY',
          text: replyText,
          time: new Date().toLocaleTimeString('pt-MZ', { hour: '2-digit', minute: '2-digit' }),
          color: '#00ff41',
          isMe: false
        }
      ]);
    }, 1200);
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => {
            playSound('click');
            setIsOpen(true);
          }}
          className="absolute right-0 top-1/3 bg-[#0e0e0e] border-l-2 border-y-2 border-[var(--border-color)] px-2 py-3 z-[9500] text-[var(--text-main)] hover:bg-[var(--text-main)] hover:text-black transition-all cursor-pointer flex flex-col items-center gap-1"
        >
          <ChevronLeft size={16} />
          <span className="font-mono text-[9px] font-bold tracking-widest style-vertical" style={{ writingMode: 'vertical-rl' }}>
            MATRIX_CHAT
          </span>
        </button>
      )}

      <div 
        className={`absolute top-0 right-0 bottom-10 w-72 bg-[#080808] border-l border-[var(--border-color)]/40 flex flex-col z-[9500] transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="bg-[#0e0e0e] p-2 border-b border-[var(--border-color)]/30 flex items-center justify-between">
          <div className="flex items-center gap-1.5 overflow-hidden">
            <Radio size={12} className="text-[#00ff41] animate-pulse shrink-0" />
            <span className="text-xs font-bold text-[#00ff41] truncate">
              DarKwEbMoz_FEED
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => {
                playSound('click');
                onOpenAchievements();
              }}
              title="Ver Conquistas"
              className="px-2 py-0.5 bg-black border border-[var(--border-color)]/40 hover:border-[#ffcc00] text-[9px] text-[#ffcc00] flex items-center gap-1"
            >
              <Award size={10} />
              <strong>{achievementsCount}</strong>
            </button>

            <button
              onClick={() => {
                playSound('click');
                setIsOpen(false);
              }}
              className="p-0.5 text-[var(--text-muted)] hover:text-[var(--text-main)]"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {blessingActive && (
          <div className="bg-[#ff00ff]/20 border-b border-[#ff00ff]/40 px-2 py-1 text-[9px] text-[#ff00ff] font-bold animate-pulse flex items-center gap-1 justify-center">
            <Sparkles size={10} />
            <span>ORÁCULO: 2x MINERAÇÃO ATIVA</span>
          </div>
        )}

        {/* TOP SECTION: The Open Matrix Box */}
        <div className="border-b border-[var(--border-color)]/30 bg-[#020202] flex flex-col">
          <div className="px-2 py-1 bg-[#050505] border-b border-[var(--border-color)]/10 text-[9px] text-[var(--text-muted)] font-mono flex items-center justify-between">
            <span>// MATRIX_STREAM</span>
            <span className="text-[#00ff41] animate-pulse">● LIVE</span>
          </div>

          <div className="w-full h-[140px] relative overflow-hidden">
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
            <div className="absolute inset-0 border border-[#00ff41]/20 pointer-events-none" />
          </div>
        </div>

        {/* BOTTOM SECTION: Real-Time Integrated User Chat */}
        <div className="flex-1 flex flex-col overflow-hidden bg-[#050505]">
          
          <div className="px-2 py-1 bg-[#0a0a0a] border-b border-[var(--border-color)]/10 text-[9px] text-[var(--text-muted)] font-mono flex items-center justify-between">
            <span className="flex items-center gap-1">
              <Users size={10} className="text-[#00ffff]" /> CHAT_GLOBAL
            </span>
            <span>RELAY: MOZ_P2P</span>
          </div>

          <div className="flex-1 overflow-y-auto p-2 space-y-2 font-mono text-[11px] select-text pr-1">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex flex-col leading-tight ${
                  msg.isMe ? 'bg-black/80 border-l-2 border-[#ffffff] pl-1.5 py-0.5' : ''
                }`}
              >
                <div className="flex items-center justify-between text-[9px] mb-0.5">
                  <span className="font-bold" style={{ color: msg.color }}>
                    {msg.sender}
                  </span>
                  <span className="text-[7px] text-[var(--text-muted)]">
                    {msg.time}
                  </span>
                </div>

                <div className="text-[var(--text-main)] break-words">
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={handleSend} className="p-1.5 bg-black border-t border-[var(--border-color)]/20 flex gap-1">
            <input
              type="text"
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              placeholder="Mensagem global..."
              maxLength={120}
              className="flex-1 bg-transparent text-xs text-[var(--text-main)] px-1.5 py-1 outline-none border-none font-mono"
            />

            <button
              type="submit"
              className="px-2.5 bg-[var(--text-main)] hover:bg-[var(--text-muted)] text-black font-extrabold text-xs transition-colors shrink-0 flex items-center justify-center"
            >
              <Send size={10} />
            </button>
          </form>

        </div>

      </div>
    </>
  );
};
