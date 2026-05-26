import React, { useState, useEffect } from 'react';
import { CorporateClient } from '../../types';
import { playSound } from '../../utils/sound';
import { 
  TrendingUp, 
  TrendingDown, 
  Briefcase, 
  Send, 
  ShieldCheck, 
  Sparkles 
} from 'lucide-react';

interface HighRollerExchangeProps {
  meticais: number;
  setMeticais: React.Dispatch<React.SetStateAction<number>>;
  p2pInventory: string[];
  addAchievement: (id: string) => void;
}

export const HighRollerExchange: React.FC<HighRollerExchangeProps> = ({
  setMeticais,
  p2pInventory,
  addAchievement
}) => {
  const [selectedClientId, setSelectedClientId] = useState<string>('client_1');

  // Elite Corporate Clients
  const [clients, setClients] = useState<CorporateClient[]>([
    {
      id: 'client_1',
      name: 'MZN Capital Partners',
      sector: 'Bancário e Fundos',
      netWorth: 14.5,
      demandType: 'vazamentos',
      demandIntensity: 78,
      historyPoints: [60, 65, 55, 70, 78]
    },
    {
      id: 'client_2',
      name: 'Sindicato do Cobre & Alumínio',
      sector: 'Mineração / Exportação',
      netWorth: 8.2,
      demandType: 'acesso',
      demandIntensity: 45,
      historyPoints: [40, 42, 50, 35, 45]
    },
    {
      id: 'client_3',
      name: 'Matola Cybernetics Corp',
      sector: 'Defesa e Roteamento',
      netWorth: 22.0,
      demandType: 'zero-day',
      demandIntensity: 92,
      historyPoints: [80, 85, 90, 88, 92]
    },
    {
      id: 'client_4',
      name: 'Consórcio Chapa 100 Express',
      sector: 'Logística de Alta Frequência',
      netWorth: 5.1,
      demandType: 'acesso',
      demandIntensity: 62,
      historyPoints: [50, 55, 60, 58, 62]
    }
  ]);

  // Dynamic Fluctuation of Client Demand
  useEffect(() => {
    const interval = setInterval(() => {
      setClients(prev => prev.map(c => {
        const last = c.historyPoints[c.historyPoints.length - 1];
        const change = (Math.random() - 0.48) * 15;
        const next = Math.max(10, Math.min(100, Math.floor(last + change)));

        return {
          ...c,
          demandIntensity: next,
          historyPoints: [...c.historyPoints.slice(1), next]
        };
      }));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const selectedClient = clients.find(c => c.id === selectedClientId) || clients[0];

  const handleFulfillOrder = () => {
    // Check if the user has an artifact capable of fulfilling this elite order
    // High Roller Exchange demands elite inventory!
    let hasValidArtifact = false;

    if (selectedClient.demandType === 'vazamentos') {
      hasValidArtifact = p2pInventory.some(p => p.includes('LEAK') || p.includes('HASH') || p.includes('BANCO'));
    } else if (selectedClient.demandType === 'acesso') {
      hasValidArtifact = p2pInventory.some(p => p.includes('ACCESS') || p.includes('ROOT') || p.includes('KEY'));
    } else if (selectedClient.demandType === 'zero-day') {
      hasValidArtifact = p2pInventory.some(p => p.includes('EXPLOIT') || p.includes('PAYLOAD') || p.includes('OFF'));
    }

    if (!hasValidArtifact) {
      playSound('error');
      alert(`Falha na Negociação: O cliente ${selectedClient.name} recusou sua oferta. Você precisa de um artefato de nível corporativo do tipo [${selectedClient.demandType.toUpperCase()}] no seu Cofre P2P para fechar este contrato!`);
      return;
    }

    // Calculate massive windfall based on Client Net Worth and current Demand Intensity
    // Payout Formula: Base (Net Worth * 1,000) * (Demand / 50)
    const baseReward = Math.floor(selectedClient.netWorth * 1200);
    const multiplier = selectedClient.demandIntensity / 50;
    const finalReward = Math.floor(baseReward * multiplier);

    playSound('mamba');
    setMeticais(m => m + finalReward);
    addAchievement('exchange_high_roller');

    // Force client demand to drop heavily after a fulfilled order
    setClients(prev => prev.map(c => {
      if (c.id === selectedClient.id) {
        return {
          ...c,
          demandIntensity: 20,
          historyPoints: [...c.historyPoints.slice(0, -1), 20]
        };
      }
      return c;
    }));

    setTimeout(() => {
      playSound('success');
      alert(`/// CONTRATO CORPORATIVO FECHADO /// O cliente ${selectedClient.name} adquiriu seu pacote de dados! Um pagamento monstruoso de +${finalReward.toLocaleString()} MZN foi liquidado na sua conta.`);
    }, 600);
  };

  // Generate SVG path for demand line
  const generateSvgPath = (points: number[]) => {
    const width = 400;
    const height = 80;
    const maxVal = 100;

    return points.map((val, idx) => {
      const x = (idx / (points.length - 1)) * width;
      const y = height - (val / maxVal) * height;
      return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Briefcase className="text-[#ffcc00]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#ffcc00]">HIGH ROLLER EXCHANGE // BROKER DE ELITE</div>
          <div className="text-[9px] text-[var(--text-muted)]">Negociação de Portfólios de Dados para Clientes Corporativos</div>
        </div>
      </div>

      {/* Info notice */}
      <div className="bg-[#1a1a00] border border-[#ffcc00]/40 p-2 mb-3 text-[10px] text-[#ffffb3] flex items-center gap-2">
        <ShieldCheck size={20} className="text-[#ffcc00] shrink-0" />
        <div>
          <span className="font-bold">Contratos de Alto Risco:</span> Feche acordos com corporações avaliadas em milhões de Meticais. O lucro escala com os picos de intensidade de demanda.
        </div>
      </div>

      {/* Workspace: Client list vs Selected Client live vector demand chart */}
      <div className="flex-1 flex flex-col md:flex-row gap-3 overflow-hidden">
        
        {/* Left Side: Client Selector */}
        <div className="w-full md:w-56 flex flex-col gap-1.5 overflow-y-auto pr-1">
          <div className="text-[10px] text-[var(--text-muted)] font-bold mb-1">
            // CLIENTES CREDENCIADOS:
          </div>

          {clients.map((client) => {
            const isSelected = selectedClientId === client.id;
            
            const last = client.historyPoints[client.historyPoints.length - 1];
            const prev = client.historyPoints[client.historyPoints.length - 2] || last;
            const isUp = last >= prev;

            return (
              <button
                key={client.id}
                onClick={() => {
                  playSound('click');
                  setSelectedClientId(client.id);
                }}
                className={`p-2.5 border text-left flex flex-col justify-between transition-all cursor-pointer ${
                  isSelected 
                    ? 'bg-[#ffcc00]/20 border-[#ffcc00]' 
                    : 'bg-black/60 border-[var(--border-color)]/20 hover:border-[#ffcc00]/60'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-[var(--text-main)] truncate">
                    {client.name}
                  </span>
                  
                  <div className="flex items-center gap-0.5 text-[10px]">
                    {isUp ? (
                      <TrendingUp size={12} className="text-[#00ff88]" />
                    ) : (
                      <TrendingDown size={12} className="text-[var(--alert-color)]" />
                    )}
                    <span className={isUp ? 'text-[#00ff88]' : 'text-[var(--alert-color)]'}>
                      {client.demandIntensity}%
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[9px]">
                  <span className="text-[var(--text-muted)] truncate">{client.sector}</span>
                  <span className="text-[#ffcc00] font-bold">VAL: {client.netWorth}M MZN</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Side: Selected Client Dashboard & Live Vector Trading Chart */}
        <div className="flex-1 bg-[#050500] border border-[#ffcc00]/30 p-3 flex flex-col justify-between overflow-y-auto">
          
          <div>
            {/* Specs Header */}
            <div className="border-b border-[#ffcc00]/20 pb-2 mb-3">
              <div className="flex items-center justify-between">
                <div className="text-sm font-extrabold text-[#ffcc00]">
                  {selectedClient.name}
                </div>
                
                <span className="text-[9px] bg-black px-2 py-0.5 border border-[#ffcc00]/30 text-[#ffcc00] font-mono">
                  VALUATION: {selectedClient.netWorth} MILHÕES MZN
                </span>
              </div>

              <div className="text-[10px] text-[var(--text-muted)] mt-1">
                Setor de Atuação: {selectedClient.sector}
              </div>
            </div>

            {/* Demand Metrics */}
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="bg-black p-2 border border-[var(--border-color)]/10">
                <span className="text-[8px] text-[var(--text-muted)] block mb-0.5 font-bold">
                  TIPO DE DEMANDA REQUERIDA:
                </span>
                <span className="text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">
                  {selectedClient.demandType}
                </span>
              </div>

              <div className="bg-black p-2 border border-[var(--border-color)]/10">
                <span className="text-[8px] text-[var(--text-muted)] block mb-0.5 font-bold">
                  INTENSIDADE DO INTERESSE:
                </span>
                <span className="text-xs font-bold text-[#ffcc00] flex items-center gap-1">
                  <Sparkles size={10} /> {selectedClient.demandIntensity}%
                </span>
              </div>
            </div>

            {/* Live Vector SVG Chart */}
            <div className="bg-[#020200] border border-[#ffcc00]/20 p-2 mb-3">
              <div className="flex items-center justify-between text-[9px] text-[var(--text-muted)] mb-1 font-mono">
                <span>[GRÁFICO DE INTENSIDADE DE DEMANDA]</span>
                <span className="text-[#00ff88] animate-pulse">● LIVE_FEED</span>
              </div>

              <div className="w-full h-20 relative overflow-hidden border border-[#ffcc00]/10">
                
                {/* Grid guidelines */}
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-10">
                  <div className="border-b border-[#ffcc00] w-full h-px" />
                  <div className="border-b border-[#ffcc00] w-full h-px" />
                  <div className="border-b border-[#ffcc00] w-full h-px" />
                </div>

                <svg className="w-full h-full overflow-visible" viewBox="0 0 400 80" preserveAspectRatio="none">
                  <path
                    d={generateSvgPath(selectedClient.historyPoints)}
                    fill="none"
                    stroke="#ffcc00"
                    strokeWidth="2.5"
                    className="transition-all duration-500"
                  />
                </svg>

              </div>
              
              <div className="text-[8px] text-[var(--text-muted)] mt-1 text-right">
                Picos acima de 75% geram prêmios multiplicados.
              </div>
            </div>

          </div>

          {/* Action Execution Trigger */}
          <div className="pt-3 border-t border-[#ffcc00]/20">
            <div className="flex items-center justify-between text-[10px] mb-2">
              <span className="text-[var(--text-muted)]">Retorno Estimado:</span>
              <span className="text-[#00ff88] font-extrabold text-xs">
                +{(Math.floor(selectedClient.netWorth * 1200) * (selectedClient.demandIntensity / 50)).toLocaleString()} MZN
              </span>
            </div>

            <button
              onClick={handleFulfillOrder}
              className="w-full py-2.5 bg-[#ffcc00] hover:bg-[#ffdd33] text-black font-extrabold text-xs tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-all shadow-[0_0_15px_rgba(255,204,0,0.4)]"
            >
              <Send size={14} /> LIQUIDAR PORTFÓLIO DE DADOS
            </button>
          </div>

        </div>

      </div>

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 font-mono flex justify-between">
        <span>BROKER_ID: KUVONA_EXCHANGE_V1</span>
        <span>LIQUIDEZ: IMEDIATA</span>
      </div>

    </div>
  );
};
