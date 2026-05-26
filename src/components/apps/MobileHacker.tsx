import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { Smartphone, MessageSquare, Wifi, ShieldAlert, CheckCircle, ArrowLeft } from 'lucide-react';

interface MobileHackerProps {
  meticais: number;
  setMeticais: React.Dispatch<React.SetStateAction<number>>;
  addAchievement: (id: string) => void;
}

export const MobileHacker: React.FC<MobileHackerProps> = ({ setMeticais, addAchievement }) => {
  const [activeTab, setActiveTab] = useState<'home' | 'sms' | 'wifi'>('home');
  const [selectedSms, setSelectedSms] = useState<number | null>(null);

  // Logic Mini-game state
  const [targetCode, setTargetCode] = useState<string>('');
  const [userGuess, setUserGuess] = useState<string>('');
  const [attemptsLeft, setAttemptsLeft] = useState<number>(4);
  const [gameStatus, setGameStatus] = useState<'idle' | 'playing' | 'won' | 'lost'>('idle');
  const [wifiTargetName, setWifiTargetName] = useState<string>('');

  const smsList = [
    {
      id: 1,
      sender: 'O Tio de Matola',
      time: '14:22',
      preview: 'A remessa de cabos de fibra chegou...',
      content: 'Sobrinho, a remessa de cabos de fibra óptica que pegamos da EDM já está no armazém. Não use seu IP real para anunciar. O xitique de sexta-feira vai ser gordo.'
    },
    {
      id: 2,
      sender: 'Agente Secreto 2M',
      time: '11:05',
      preview: 'Cuidado com os nós de Nampula...',
      content: 'Atenção: Os nós de roteamento em Nampula estão sofrendo interferência de feitiçaria digital pesada. Use o comando "curandeiro" antes de transferir os Meticais.'
    },
    {
      id: 3,
      sender: 'Satoshi de Beira',
      time: 'Ontem',
      preview: 'Mineração rendendo muito...',
      content: 'Mano, as rigs de mineração com Zilog Z80 estão derretendo de tanto calor, mas já rendem 50 MZN/s. Compre mais peças no PC Builder antes que o preço suba!'
    },
    {
      id: 4,
      sender: 'Mestre do Chapa 100',
      time: 'Ontem',
      preview: 'Rota limpa até a fronteira...',
      content: 'O sinal do Wi-Fi na paragem do Museu está totalmente desprotegido. Intercepte os pacotes para ganhar uns Meticais extras na aba de Wi-Fi.'
    }
  ];

  const wifiTargets = [
    "Wi-Fi do Vizinho Riquinho",
    "Roteador da EDM - Matola",
    "Sinal Clandestino do Chapa",
    "Rede da Lanchonete Central",
    "Subestação de Transmissão"
  ];

  const startWifiGame = () => {
    playSound('boot');
    // Generate a random 3-digit code
    const code = Math.floor(100 + Math.random() * 900).toString();
    setTargetCode(code);
    setUserGuess('');
    setAttemptsLeft(4);
    setGameStatus('playing');
    setWifiTargetName(wifiTargets[Math.floor(Math.random() * wifiTargets.length)]);
  };

  const handleGuess = () => {
    if (userGuess.length !== 3) return;

    if (userGuess === targetCode) {
      playSound('success');
      setGameStatus('won');
      const reward = 150 + Math.floor(Math.random() * 200);
      setMeticais((prev) => prev + reward);
      addAchievement('wifi_interceptor');
    } else {
      playSound('error');
      setAttemptsLeft((prev) => {
        const next = prev - 1;
        if (next <= 0) {
          setGameStatus('lost');
        }
        return next;
      });
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center bg-black/90 p-2 select-none">
      {/* Outer Phone Shell */}
      <div className="w-72 h-[380px] bg-[#090909] border-4 border-[#333] rounded-3xl p-2 flex flex-col relative shadow-[0_0_30px_rgba(255,136,0,0.15)]">
        {/* Phone Speaker & Camera Notch */}
        <div className="w-full flex justify-center items-center h-4 mb-1">
          <div className="w-16 h-2 bg-black rounded-full border border-[#222]" />
        </div>

        {/* Phone Screen */}
        <div className="flex-1 bg-black border border-[#ff8800]/40 rounded-xl overflow-hidden flex flex-col text-[var(--text-main)] font-mono relative">
          
          {/* Phone Status Bar */}
          <div className="bg-[#111] px-2 py-1 flex items-center justify-between text-[9px] border-b border-[#ff8800]/20 text-[#ff8800]">
            <span className="font-bold">KUVONA_MOBILE</span>
            <div className="flex items-center gap-1">
              <span className="animate-pulse">● REC</span>
              <Wifi size={9} />
              <span>100%</span>
            </div>
          </div>

          {/* Screen Content */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {activeTab === 'home' && (
              <div className="flex-1 flex flex-col items-center justify-center p-3 text-center">
                <div className="w-12 h-12 bg-[#ff8800]/10 border border-[#ff8800] rounded-full flex items-center justify-center text-[#ff8800] mb-2 animate-pulse">
                  <Smartphone size={24} />
                </div>
                <div className="text-xs font-bold text-[#ff8800] mb-1">OS_HACKER v1.1</div>
                <div className="text-[9px] text-[var(--text-muted)] mb-6">
                  Dispositivo não rastreável
                </div>

                <div className="w-full grid grid-cols-2 gap-2 max-w-[200px]">
                  <button
                    onClick={() => {
                      playSound('click');
                      setActiveTab('sms');
                      setSelectedSms(null);
                    }}
                    className="p-2.5 bg-black border border-[#ff8800]/40 hover:border-[#ff8800] rounded flex flex-col items-center gap-1 cursor-pointer group"
                  >
                    <MessageSquare size={16} className="text-[#ff8800]" />
                    <span className="text-[9px] group-hover:text-[#ff8800]">SMS Cripto</span>
                  </button>

                  <button
                    onClick={() => {
                      playSound('click');
                      setActiveTab('wifi');
                      startWifiGame();
                    }}
                    className="p-2.5 bg-black border border-[#ff8800]/40 hover:border-[#ff8800] rounded flex flex-col items-center gap-1 cursor-pointer group"
                  >
                    <Wifi size={16} className="text-[#00ffff]" />
                    <span className="text-[9px] group-hover:text-[#00ffff]">Interceptar</span>
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'sms' && (
              <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <div className="bg-[#1a0f00] p-1.5 border-b border-[#ff8800]/20 flex items-center gap-1 text-[10px] text-[#ff8800]">
                  <button 
                    onClick={() => {
                      playSound('click');
                      if (selectedSms !== null) {
                        setSelectedSms(null);
                      } else {
                        setActiveTab('home');
                      }
                    }}
                    className="p-0.5 hover:bg-[#ff8800]/20"
                  >
                    <ArrowLeft size={12} />
                  </button>
                  <span className="font-bold">
                    {selectedSms !== null ? 'MENSAGEM SECRETA' : 'INBOX CRIPTOGRAFADO'}
                  </span>
                </div>

                {selectedSms === null ? (
                  /* SMS List */
                  <div className="flex-1 overflow-y-auto divide-y divide-[#ff8800]/10">
                    {smsList.map((sms) => (
                      <button
                        key={sms.id}
                        onClick={() => {
                          playSound('click');
                          setSelectedSms(sms.id);
                        }}
                        className="w-full p-2 text-left hover:bg-[#ff8800]/10 transition-colors flex flex-col gap-0.5 cursor-pointer"
                      >
                        <div className="flex items-center justify-between text-[10px] font-bold text-[#ff8800]">
                          <span>{sms.sender}</span>
                          <span className="text-[8px] text-[var(--text-muted)]">{sms.time}</span>
                        </div>
                        <div className="text-[9px] text-[var(--text-main)] truncate">
                          {sms.preview}
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  /* SMS Detail */
                  <div className="flex-1 p-2 overflow-y-auto text-xs flex flex-col justify-between">
                    {(() => {
                      const sms = smsList.find(s => s.id === selectedSms);
                      if (!sms) return null;
                      return (
                        <div>
                          <div className="text-[10px] text-[#ff8800] border-b border-[#ff8800]/20 pb-1 mb-2 font-bold">
                            De: {sms.sender}
                          </div>
                          <div className="text-[11px] text-[var(--text-main)] leading-relaxed whitespace-pre-wrap">
                            {sms.content}
                          </div>
                        </div>
                      );
                    })()}

                    <div className="text-[8px] text-[var(--text-muted)] mt-4 bg-[#111] p-1 border border-[#ff8800]/20 text-center">
                      🔒 Criptografia Curva Elíptica MZ-521
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'wifi' && (
              <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <div className="bg-[#001a1a] p-1.5 border-b border-[#00ffff]/20 flex items-center gap-1 text-[10px] text-[#00ffff]">
                  <button 
                    onClick={() => {
                      playSound('click');
                      setActiveTab('home');
                    }}
                    className="p-0.5 hover:bg-[#00ffff]/20"
                  >
                    <ArrowLeft size={12} />
                  </button>
                  <span className="font-bold">INTERCEPTAÇÃO WI-FI</span>
                </div>

                <div className="flex-1 p-2 flex flex-col items-center justify-center text-center">
                  {gameStatus === 'idle' && (
                    <button
                      onClick={startWifiGame}
                      className="px-3 py-1.5 bg-black border border-[#00ffff] text-[#00ffff] text-xs font-bold"
                    >
                      Procurar Alvos
                    </button>
                  )}

                  {gameStatus === 'playing' && (
                    <div className="w-full flex flex-col items-center">
                      <div className="text-[10px] text-[#00ffff] font-bold mb-1 truncate max-w-[180px]">
                        ALVO: {wifiTargetName}
                      </div>

                      <div className="text-[9px] text-[var(--text-muted)] mb-2">
                        Adivinhe o PIN de 3 dígitos do roteador
                      </div>

                      {/* Display attempt slots */}
                      <div className="flex gap-1.5 mb-3">
                        <input
                          type="text"
                          maxLength={3}
                          value={userGuess}
                          onChange={(e) => setUserGuess(e.target.value.replace(/\D/g, ''))}
                          placeholder="000"
                          className="w-16 h-8 bg-black border-2 border-[#00ffff] text-center text-[#00ffff] font-bold text-sm outline-none"
                          autoFocus
                        />
                      </div>

                      <button
                        onClick={handleGuess}
                        disabled={userGuess.length !== 3}
                        className="px-3 py-1 bg-[#00ffff]/20 border border-[#00ffff] text-[#00ffff] text-xs font-bold hover:bg-[#00ffff] hover:text-black transition-colors disabled:opacity-40"
                      >
                        Injetar Payload
                      </button>

                      <div className="text-[9px] text-[var(--alert-color)] mt-3">
                        Tentativas restantes: {attemptsLeft}
                      </div>
                    </div>
                  )}

                  {gameStatus === 'won' && (
                    <div className="flex flex-col items-center animate-in zoom-in-95 duration-150">
                      <CheckCircle size={28} className="text-[#00ff88] mb-1 animate-bounce" />
                      <div className="text-xs font-bold text-[#00ff88]">ACESSO CONCEDIDO!</div>
                      <div className="text-[9px] text-[var(--text-main)] mt-1 max-w-[180px]">
                        Pacotes interceptados com sucesso! Meticais transferidos para sua conta.
                      </div>
                      <button
                        onClick={startWifiGame}
                        className="mt-3 px-3 py-1 bg-black border border-[#00ff88] text-[#00ff88] text-[10px] font-bold"
                      >
                        Hackear Outro Alvo
                      </button>
                    </div>
                  )}

                  {gameStatus === 'lost' && (
                    <div className="flex flex-col items-center animate-in zoom-in-95 duration-150">
                      <ShieldAlert size={28} className="text-[var(--alert-color)] mb-1" />
                      <div className="text-xs font-bold text-[var(--alert-color)]">ALARME DISPARADO!</div>
                      <div className="text-[9px] text-[var(--text-muted)] mt-1 max-w-[180px]">
                        O firewall do vizinho bloqueou seu endereço MAC temporariamente.
                      </div>
                      <button
                        onClick={startWifiGame}
                        className="mt-3 px-3 py-1 bg-black border border-[var(--alert-color)] text-[var(--alert-color)] text-[10px] font-bold"
                      >
                        Tentar Novamente
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Phone Navigation Bar */}
          <div className="h-6 bg-[#0e0e0e] border-t border-[#ff8800]/20 flex items-center justify-around text-[#ff8800]/60">
            <button 
              onClick={() => {
                playSound('click');
                setActiveTab('home');
              }}
              className="w-full h-full flex items-center justify-center hover:bg-white/5 hover:text-[#ff8800]"
            >
              <div className="w-2.5 h-2.5 border border-current rounded-sm" />
            </button>
            <button 
              onClick={() => {
                playSound('click');
                setActiveTab('home');
              }}
              className="w-full h-full flex items-center justify-center hover:bg-white/5 hover:text-[#ff8800]"
            >
              <div className="w-2.5 h-2.5 rounded-full border border-current" />
            </button>
            <button 
              onClick={() => {
                playSound('click');
                setActiveTab('home');
              }}
              className="w-full h-full flex items-center justify-center hover:bg-white/5 hover:text-[#ff8800]"
            >
              <div className="w-2 h-2 border-l border-b border-current rotate-45" />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
