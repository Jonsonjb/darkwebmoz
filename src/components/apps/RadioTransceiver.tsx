import React, { useState, useEffect, useRef } from 'react';
import { playSound } from '../../utils/sound';
import { 
  Radio, 
  Mic, 
  MicOff, 
  Volume2, 
  Sliders, 
  ShieldCheck, 
  Layers 
} from 'lucide-react';

interface RadioTransceiverProps {
  addAchievement: (id: string) => void;
}

export const RadioTransceiver: React.FC<RadioTransceiverProps> = ({ addAchievement }) => {
  const [frequency, setFrequency] = useState<string>('144.800');
  const [channelName, setChannelName] = useState<string>('CANAL 1 // MAPUTO_SECURE');
  const [isTransmitting, setIsTransmitting] = useState<boolean>(false);
  const [isReceiving, setIsReceiving] = useState<boolean>(false);
  const [statusLog, setStatusLog] = useState<string>('Rádio em modo de escuta silenciosa. Pressione e mantenha o botão PTT para modular sua voz.');
  const [audioMeter, setAudioMeter] = useState<number>(0);

  // Microfone e Contexto de Audio
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Canais disponíveis
  const channels = [
    { freq: '144.800', name: 'CANAL 1 // MAPUTO_SECURE' },
    { freq: '433.500', name: 'CANAL 2 // BEIRA_MINERS_LINK' },
    { freq: '156.000', name: 'CANAL 3 // NAMPULA_GHOST' },
    { freq: '27.125', name: 'CANAL 4 // XIPAMANINE_CB' }
  ];

  const handleSelectChannel = (freq: string, name: string) => {
    playSound('click');
    setFrequency(freq);
    setChannelName(name);
    setStatusLog(`Sintonizado em ${freq} MHz. Rota de relé ativa.`);
  };

  // --- INICIAR TRANSMISSÃO (PUSH) ---
  const handleStartPTT = async () => {
    if (isReceiving) return;
    playSound('click');
    setIsTransmitting(true);
    setStatusLog('TRANSMITINDO... Modulando voz humana em pacotes analógicos criptografados.');

    try {
      // Pedir acesso ao microfone para modular em tempo real
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      mediaStreamRef.current = stream;

      // Configurar o Analisador de Áudio para o medidor visual (Sem Gravar Nada)
      const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      audioContextRef.current = audioCtx;

      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      analyserRef.current = analyser;

      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      const updateMeter = () => {
        if (!analyserRef.current) return;
        analyserRef.current.getByteFrequencyData(dataArray);
        
        // Calcular média para a barra visual
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          sum += dataArray[i];
        }
        const avg = sum / dataArray.length;
        setAudioMeter(Math.min(100, Math.floor((avg / 128) * 100)));

        animationFrameRef.current = requestAnimationFrame(updateMeter);
      };

      updateMeter();

    } catch {
      // Se o utilizador recusar o microfone, simulamos o medidor de PTT nativo
      setStatusLog('TRANSMITINDO (Modo Simulado)... O microfone não foi autorizado, mas os pulsos estão a ser cifrados.');
      const updateSimulatedMeter = () => {
        setAudioMeter(30 + Math.floor(Math.random() * 60));
        animationFrameRef.current = requestAnimationFrame(updateSimulatedMeter);
      };
      updateSimulatedMeter();
    }
  };

  // --- SOLTAR TRANSMISSÃO (RELEASE) ---
  const handleStopPTT = () => {
    if (!isTransmitting) return;

    // Parar animações
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    setAudioMeter(0);

    // Fechar e libertar completamente o microfone (Sem deixar rastos)
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }

    if (audioContextRef.current) {
      audioContextRef.current.close().catch(() => {});
      audioContextRef.current = null;
    }

    setIsTransmitting(false);
    playSound('click');
    addAchievement('radio_ptt_agent');

    // Emite o clássico som de "Câmbio"
    setTimeout(() => {
      playSound('error');
    }, 100);

    // Iniciar a Resposta em Tempo Real de outro agente
    setTimeout(() => {
      setIsReceiving(true);
      setStatusLog('RECEBENDO RESPOSTA... Sintonizando retransmissão de outro agente da Matrix.');

      // Respostas satíricas baseadas na frequência
      const replies = [
        "Câmbio, Root. O sinal está cristalino. As operadoras não conseguiram grampear os pulsos. Prossiga.",
        "Na escuta! O Tio de Matola mandou avisar que o carregamento de relés 4G chega à meia-noite. Câmbio.",
        "Câmbio. O canal está sob proteção espiritual pesada. Nenhum rastro de IP foi gravado.",
        "Atenção, o chapa 100 com o servidor da Wayback Engine acabou de passar pela portagem. Mantendo sigilo."
      ];
      
      const randomReply = replies[Math.floor(Math.random() * replies.length)];

      // Simulamos a fala do outro agente mexendo o medidor de áudio
      const duration = 4000;
      const startTime = Date.now();

      const rxInterval = setInterval(() => {
        setAudioMeter(20 + Math.floor(Math.random() * 70));
        playSound('click');

        if (Date.now() - startTime > duration) {
          clearInterval(rxInterval);
          setIsReceiving(false);
          setAudioMeter(0);
          setStatusLog(`[RESPOSTA RECEBIDA]: "${randomReply}"`);
          playSound('success');
        }
      }, 300);

    }, 800);
  };

  // Prevenir que o microfone fique aberto se a janela fechar
  useEffect(() => {
    return () => {
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach(track => track.stop());
      }
      if (audioContextRef.current) {
        audioContextRef.current.close().catch(() => {});
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <div className="flex-1 flex flex-col bg-[#050505] text-[#00ff41] p-3 select-none">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[#00ff41]/30 pb-2 mb-3">
        <Radio className="text-[#00ff41] animate-pulse" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ff41]">TRANSCEPTOR RÁDIO PTT // DarKwEbMoz_WALKIE</div>
          <div className="text-[9px] text-[var(--text-muted)]">Comunicação Push-To-Talk em Tempo Real Sem Gravação ou Rastros</div>
        </div>
      </div>

      {/* Info notice */}
      <div className="bg-[#001a0e] border border-[#00ff41]/40 p-2 mb-3 text-[10px] text-[#b3ffcc] flex items-center gap-2">
        <ShieldCheck size={20} className="text-[#00ff41] shrink-0" />
        <div>
          <span className="font-bold">Privacidade Absoluta:</span> O rádio processa as frequências de áudio nativamente de forma volátil. Nenhum *buffer* ou ficheiro de voz é retido no cliente ou servidor.
        </div>
      </div>

      {/* Primary Workspace */}
      <div className="flex-1 flex flex-col gap-3">
        
        {/* Top Segment: Display & Channels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          
          {/* Main LCD Display */}
          <div className="bg-[#020502] border-2 border-[#00ff41] p-3 flex flex-col justify-between relative shadow-[inset_0_0_15px_rgba(0,255,65,0.15)]">
            
            <div className="flex items-center justify-between text-[9px] text-[#00ff41]/60 font-mono">
              <span>FREQUÊNCIA DE ESCUTA</span>
              <span className="animate-pulse">● RX/TX</span>
            </div>

            <div className="my-2">
              <div className="text-3xl sm:text-4xl font-extrabold font-mono text-[#00ff41] tracking-widest flex items-center gap-2">
                <span>{frequency}</span>
                <span className="text-xs font-bold font-sans text-[#00ff41]/60">MHz</span>
              </div>
              <div className="text-[10px] text-white font-bold mt-0.5 truncate">
                {channelName}
              </div>
            </div>

            {/* Modulation Audio Meter */}
            <div>
              <div className="flex justify-between text-[8px] text-[#00ff41]/70 mb-0.5 font-mono">
                <span>MODULAÇÃO DE ONDAS</span>
                <span>{audioMeter}%</span>
              </div>
              <div className="w-full bg-[#051a05] h-2 border border-[#00ff41]/30 overflow-hidden flex">
                <div 
                  className={`h-full transition-all duration-75 ${
                    isTransmitting ? 'bg-[#ff3333]' : 'bg-[#00ff41]'
                  }`} 
                  style={{ width: `${audioMeter}%` }} 
                />
              </div>
            </div>

            {/* Status indicators */}
            <div className="absolute top-2 right-2 flex gap-1">
              <span className={`px-1 text-[8px] font-bold ${isTransmitting ? 'bg-[#ff3333] text-black animate-pulse' : 'bg-black text-[#ff3333]'}`}>
                TX
              </span>
              <span className={`px-1 text-[8px] font-bold ${isReceiving ? 'bg-[#00ff41] text-black animate-pulse' : 'bg-black text-[#00ff41]'}`}>
                RX
              </span>
            </div>

          </div>

          {/* Channels Selection */}
          <div className="bg-black border border-[#00ff41]/20 p-2 flex flex-col justify-between">
            <div className="text-[10px] text-[var(--text-muted)] font-bold mb-1 flex items-center gap-1">
              <Sliders size={12} />
              <span>SINTONIZADOR DE BANDAS:</span>
            </div>

            <div className="space-y-1.5">
              {channels.map((chan) => {
                const isSelected = frequency === chan.freq;
                return (
                  <button
                    key={chan.freq}
                    onClick={() => handleSelectChannel(chan.freq, chan.name)}
                    className={`w-full p-1.5 text-left text-xs font-mono border transition-colors cursor-pointer flex items-center justify-between ${
                      isSelected 
                        ? 'bg-[#00ff41]/20 border-[#00ff41] text-white font-bold' 
                        : 'bg-black border-[#00ff41]/10 text-[var(--text-muted)] hover:border-[#00ff41]/40'
                    }`}
                  >
                    <span>{chan.freq} MHz</span>
                    <span className="text-[9px] text-[var(--text-muted)]">{chan.name.split('//')[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Real-time Status Log */}
        <div className="bg-[#020202] border border-[#00ff41]/20 p-2 text-xs font-mono">
          <span className="text-[9px] text-[var(--text-muted)] block mb-0.5">// STATUS DO TRANSCEPTOR:</span>
          <div className={`p-1 border ${
            isTransmitting ? 'bg-[#330000] border-[#ff3333] text-[#ffcccc]' :
            isReceiving ? 'bg-[#001a0e] border-[#00ff41] text-[#ccffcc]' :
            'bg-black border-gray-800 text-[var(--text-main)]'
          }`}>
            {statusLog}
          </div>
        </div>

        {/* Big PTT Button */}
        <div className="mt-auto flex flex-col items-center">
          
          <button
            onMouseDown={handleStartPTT}
            onMouseUp={handleStopPTT}
            onTouchStart={handleStartPTT}
            onTouchEnd={handleStopPTT}
            className={`w-full py-6 border-4 flex flex-col items-center justify-center gap-1 cursor-pointer select-none transition-all ${
              isTransmitting 
                ? 'bg-[#ff3333] border-white text-black shadow-[0_0_30px_rgba(255,51,51,0.8)] scale-95' 
                : isReceiving
                ? 'bg-[#001a0e] border-[#00ff41] text-[#00ff41] opacity-60 cursor-not-allowed'
                : 'bg-[#00ff41] hover:bg-[#33ff99] border-[#008f11] text-black shadow-[0_0_15px_rgba(0,255,65,0.4)]'
            }`}
          >
            {isTransmitting ? (
              <>
                <Mic size={28} className="animate-bounce" />
                <span className="font-extrabold text-sm tracking-widest">SOLTE PARA ESCUTAR A RESPOSTA</span>
              </>
            ) : isReceiving ? (
              <>
                <Volume2 size={28} className="animate-pulse" />
                <span className="font-extrabold text-sm tracking-widest">RECEBENDO RETRANSMISSÃO...</span>
              </>
            ) : (
              <>
                <MicOff size={28} />
                <span className="font-extrabold text-sm tracking-widest">PRESSIONE E MANTENHA PARA FALAR (PTT)</span>
              </>
            )}
          </button>

          <div className="text-[9px] text-[var(--text-muted)] mt-1.5 flex items-center gap-1">
            <Layers size={10} />
            <span>Mecânica *Walkie-Talkie*: Fale enquanto pressiona. Solte para acionar a resposta em tempo real.</span>
          </div>

        </div>

      </div>

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 flex justify-between font-mono">
        <span>HARDWARE: KUVONA_PTT_MODEM</span>
        <span>LATÊNCIA DE VOZ: 4ms</span>
      </div>

    </div>
  );
};
