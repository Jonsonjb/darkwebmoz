import React, { useState, useEffect } from 'react';
import { ShieldAlert, Radio } from 'lucide-react';

export const CyberThreatFeed: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const feeds = [
    {
      type: 'BANCÁRIO',
      text: 'Novo vetor de Phishing detectado simulando o SIMO rede. Evite links enviados via SMS alegando bloqueio de cartões.',
      color: 'text-[#ff3333]'
    },
    {
      type: 'INCM PREVENÇÃO',
      text: 'Campanha de recadastramento de cartões SIM ativada. Terminais não sincronizados serão isolados do relé.',
      color: 'text-[#00ff88]'
    },
    {
      type: 'INFRAESTRUTURA',
      text: 'Otimização de rotas na subestação da Matola concluída. Risco de interrupção reduzido a 2.4%.',
      color: 'text-[#00ffff]'
    },
    {
      type: 'M-PESA / E-MOLA',
      text: 'Ataques de engenharia social focados na reversão de transferências crescem 14%. As operadoras não exigem PINs.',
      color: 'text-[#ffcc00]'
    },
    {
      type: 'ALERTA DE SEGURANÇA',
      text: 'Cuidado com e-mails provenientes de domínios com erro de digitação. O certificado SSL nativo garante a integridade.',
      color: 'text-[#ff0055]'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % feeds.length);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const activeFeed = feeds[currentIndex];

  return (
    <div className="absolute top-0 left-0 right-0 h-6 bg-[#090101] border-b border-[#ff3333]/30 flex items-center justify-between px-3 z-[35000] select-none">
      <div className="flex items-center gap-2 overflow-hidden w-full">
        
        {/* Animated Badge */}
        <div className="flex items-center gap-1 shrink-0 bg-[#ff3333] text-black px-1.5 py-0.2 text-[8px] font-extrabold tracking-widest animate-pulse">
          <ShieldAlert size={10} />
          <span>CYBER_THREAT_FEED</span>
        </div>

        {/* Category Indicator */}
        <span className={`text-[8px] font-mono font-bold px-1 border border-current/30 shrink-0 ${activeFeed.color}`}>
          [{activeFeed.type}]
        </span>

        {/* Ticker Text */}
        <div className="text-[10px] text-gray-300 font-mono tracking-tight truncate animate-in fade-in duration-300">
          {activeFeed.text}
        </div>

      </div>

      <div className="hidden md:flex items-center gap-1 shrink-0 text-[8px] text-[#00ff88] font-mono ml-2">
        <Radio size={8} className="animate-ping" />
        <span>SEC_GRID: STABLE</span>
      </div>
    </div>
  );
};
