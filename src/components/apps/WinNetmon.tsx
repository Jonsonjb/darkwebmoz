import React, { useState, useEffect } from 'react';
import { playSound } from '../../utils/sound';
import { 
  Activity, 
  Radio, 
  RefreshCw,
  Server
} from 'lucide-react';

export const WinNetmon: React.FC = () => {
  const [activeCable, setActiveCable] = useState<'seacom' | 'eassy'>('seacom');
  const [trafficData, setTrafficData] = useState<number[]>([40, 45, 30, 60, 80, 55, 70, 90, 85, 95]);
  const [packetLoss, setPacketLoss] = useState<number>(0.2);
  const [bandwidth, setBandwidth] = useState<string>('8.4 Tbps');

  // Simulação do gráfico de tráfego a mudar a cada poucos segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setTrafficData(prev => {
        const last = prev[prev.length - 1];
        const change = (Math.random() - 0.48) * 20;
        const next = Math.max(10, Math.min(100, Math.floor(last + change)));
        return [...prev.slice(1), next];
      });

      // Flutuação aleatória
      setPacketLoss(Number((Math.random() * 0.8).toFixed(2)));
      setBandwidth(`${(7 + Math.random() * 3).toFixed(2)} Tbps`);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleSwitchCable = (cable: 'seacom' | 'eassy') => {
    playSound('click');
    setActiveCable(cable);
    if (cable === 'seacom') {
      setTrafficData([50, 60, 40, 70, 85, 60, 75, 95, 90, 99]);
    } else {
      setTrafficData([20, 30, 25, 40, 60, 35, 50, 70, 65, 80]);
    }
  };

  // SVG Path Generator
  const generateSvgPath = (points: number[]) => {
    const width = 400;
    const height = 100;
    const maxVal = 100;

    return points.map((val, idx) => {
      const x = (idx / (points.length - 1)) * width;
      const y = height - (val / maxVal) * height;
      return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
  };

  const currentLoad = trafficData[trafficData.length - 1];

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Activity className="text-[#00ff88]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ff88]">MONITOR DE TRÁFEGO DE REDE // ISP_NETMON</div>
          <div className="text-[9px] text-[var(--text-muted)]">Análise Gráfica de Consumo de Largura de Banda Internacional</div>
        </div>
      </div>

      {/* Cable Selector */}
      <div className="flex gap-2 mb-3">
        <button
          onClick={() => handleSwitchCable('seacom')}
          className={`flex-1 p-2 border text-left transition-all cursor-pointer ${
            activeCable === 'seacom' 
              ? 'bg-[#00ff88]/20 border-[#00ff88]' 
              : 'bg-black border-gray-800 text-gray-600 hover:border-[#00ff88]/40'
          }`}
        >
          <div className="text-xs font-bold text-white flex items-center justify-between">
            <span>CABO SEACOM</span>
            <span className="text-[9px] text-[#00ff88]">● ATIVO</span>
          </div>
          <div className="text-[9px] text-[var(--text-muted)]">Aterrisagem: Praia de Macaneta</div>
        </button>

        <button
          onClick={() => handleSwitchCable('eassy')}
          className={`flex-1 p-2 border text-left transition-all cursor-pointer ${
            activeCable === 'eassy' 
              ? 'bg-[#00ff88]/20 border-[#00ff88]' 
              : 'bg-black border-gray-800 text-gray-600 hover:border-[#00ff88]/40'
          }`}
        >
          <div className="text-xs font-bold text-white flex items-center justify-between">
            <span>CABO EASSy</span>
            <span className="text-[9px] text-[#00ff88]">● ATIVO</span>
          </div>
          <div className="text-[9px] text-[var(--text-muted)]">Aterrisagem: Mtubatuba / Maputo</div>
        </button>
      </div>

      {/* Main Metrics Dashboard */}
      <div className="flex-1 flex flex-col justify-between bg-[#020502] border border-[#00ff88]/30 p-3">
        
        {/* Real-time Telemetry Stats */}
        <div>
          <div className="flex items-center justify-between border-b border-[#00ff88]/20 pb-2 mb-2">
            <div>
              <span className="text-[8px] text-[var(--text-muted)] block">CAPACIDADE DO BACKBONE</span>
              <span className="text-sm font-extrabold text-white font-mono">{bandwidth}</span>
            </div>

            <div>
              <span className="text-[8px] text-[var(--text-muted)] block">PERDA DE PACOTES</span>
              <span className="text-sm font-extrabold text-[#ff3333] font-mono">{packetLoss}%</span>
            </div>

            <div>
              <span className="text-[8px] text-[var(--text-muted)] block">CARGA DE ROTEAMENTO</span>
              <span className="text-sm font-extrabold text-[#00ff88] font-mono">{currentLoad}%</span>
            </div>
          </div>

          <div className="text-[9px] text-[var(--text-muted)] mb-2">
            Monitorizando os relés de tráfego que chegam a Maputo. O pico atual é influenciado por conexões clandestinas do Xitique e tráfego de mineração P2P.
          </div>
        </div>

        {/* Real-time Graph Viewport */}
        <div className="bg-black border border-[#00ff88]/20 p-2">
          <div className="flex items-center justify-between text-[8px] text-[var(--text-muted)] mb-1 font-mono">
            <span>[ GRÁFICO DE SATURAÇÃO VETORIAL ]</span>
            <span className="text-[#00ff88] animate-pulse flex items-center gap-0.5">
              <Radio size={8} /> LIVE_FLOW
            </span>
          </div>

          <div className="w-full h-24 relative overflow-hidden border border-[#00ff88]/10">
            
            {/* Grid lines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-10">
              <div className="border-b border-[#00ff88] w-full h-px" />
              <div className="border-b border-[#00ff88] w-full h-px" />
              <div className="border-b border-[#00ff88] w-full h-px" />
            </div>

            <svg className="w-full h-full overflow-visible" viewBox="0 0 400 100" preserveAspectRatio="none">
              {/* Fill area */}
              <path
                d={`${generateSvgPath(trafficData)} L 400 100 L 0 100 Z`}
                fill="rgba(0, 255, 136, 0.05)"
              />
              {/* Stroke line */}
              <path
                d={generateSvgPath(trafficData)}
                fill="none"
                stroke={currentLoad > 85 ? "#ff3333" : "#00ff88"}
                strokeWidth="2"
                className="transition-all duration-500"
              />
            </svg>

          </div>

          <div className="flex justify-between text-[7px] text-[var(--text-muted)] mt-1 font-mono">
            <span>-30s</span>
            <span>-15s</span>
            <span>AGORA</span>
          </div>
        </div>

        {/* Bottom Optimization Tools */}
        <div className="pt-2 border-t border-[#00ff88]/20 flex items-center justify-between text-[10px]">
          <span className="text-[var(--text-muted)] flex items-center gap-1">
            <Server size={10} /> Operadoras Sincronizadas
          </span>

          <button
            onClick={() => {
              playSound('success');
              alert("/// ROTAS OTIMIZADAS /// O tráfego P2P foi redistribuído para evitar os gargalos de latência nos relés da operadora.");
            }}
            className="px-3 py-1 bg-[#00ff88] text-black font-bold text-xs hover:bg-[#33ff99] transition-colors"
          >
            <RefreshCw size={10} className="inline mr-1" />
            Otimizar Roteamento
          </button>
        </div>

      </div>

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 flex justify-between font-mono">
        <span>GATEWAY: MOZ_SUBSEA_TAP</span>
        <span>CRIPTOGRAFIA: KUVONA_FLOW_V4</span>
      </div>

    </div>
  );
};
