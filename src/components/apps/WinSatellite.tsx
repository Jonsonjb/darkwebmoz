import React, { useState, useEffect } from 'react';
import { playSound } from '../../utils/sound';
import { 
  Radar, 
  Navigation, 
  DollarSign
} from 'lucide-react';

interface WinSatelliteProps {
  meticais: number;
  setMeticais: React.Dispatch<React.SetStateAction<number>>;
  addAchievement: (id: string) => void;
}

interface FlyingChapa {
  id: string;
  name: string;
  route: string;
  speed: string;
  altitude: string;
  angle: number; // 0 to 360
  distance: number; // 10 to 90
  loot: number;
  intercepted: boolean;
}

export const WinSatellite: React.FC<WinSatelliteProps> = ({
  setMeticais,
  addAchievement
}) => {
  const [radarAngle, setRadarAngle] = useState<number>(0);
  const [selectedTarget, setSelectedTarget] = useState<FlyingChapa | null>(null);
  const [interceptLogs, setInterceptLogs] = useState<string[]>([
    'SISTEMA DE INTERCEPTAÇÃO ESPACIAL // ANO: 2150',
    'Rastreando o espaço aéreo entre a Praça dos Combatentes e a Matola.'
  ]);

  // Alvos voadores
  const [targets, setTargets] = useState<FlyingChapa[]>([
    {
      id: 'sat_1',
      name: 'Chapa Voador 100-A',
      route: 'Combatentes ➔ Matola Espacial',
      speed: 'Mach 0.8',
      altitude: '12.000m',
      angle: 45,
      distance: 35,
      loot: 850,
      intercepted: false
    },
    {
      id: 'sat_2',
      name: 'Cruzador Xipamanine',
      route: 'Baixa ➔ Zimpeto Órbita',
      speed: 'Mach 1.2',
      altitude: '18.500m',
      angle: 135,
      distance: 65,
      loot: 1400,
      intercepted: false
    },
    {
      id: 'sat_3',
      name: 'Transportador Tio King',
      route: 'Matola ➔ Marte-Sul',
      speed: 'Mach 2.1',
      altitude: '28.000m',
      angle: 220,
      distance: 50,
      loot: 3200,
      intercepted: false
    },
    {
      id: 'sat_4',
      name: 'Cargueiro Clandestino 2M',
      route: 'Combatentes ➔ Cinturão de Asteroides',
      speed: 'Mach 1.5',
      altitude: '21.000m',
      angle: 310,
      distance: 80,
      loot: 2100,
      intercepted: false
    }
  ]);

  // Rotação da linha do radar
  useEffect(() => {
    const interval = setInterval(() => {
      setRadarAngle(prev => (prev + 3) % 360);
    }, 40);

    return () => clearInterval(interval);
  }, []);

  // Simulação de movimento contínuo dos alvos
  useEffect(() => {
    const moveInterval = setInterval(() => {
      setTargets(prev => prev.map(t => {
        if (t.intercepted) return t;
        
        // Movimento vetorial lento
        const newAngle = (t.angle + 0.5) % 360;
        // Ocasional flutuação de distância
        const distChange = (Math.random() - 0.48) * 2;
        const newDist = Math.max(15, Math.min(85, t.distance + distChange));

        return { ...t, angle: newAngle, distance: newDist };
      }));
    }, 2000);

    return () => clearInterval(moveInterval);
  }, []);

  const handleIntercept = (chapa: FlyingChapa) => {
    if (chapa.intercepted) return;

    playSound('mamba');
    
    // Atualiza para interceptado
    setTargets(prev => prev.map(t => {
      if (t.id === chapa.id) {
        return { ...t, intercepted: true };
      }
      return t;
    }));

    // Recompensa
    setMeticais(m => m + chapa.loot);
    addAchievement('chapa_hyperdrive_win');

    setInterceptLogs(prev => [
      `[+] 🚨 INTERCEPTAÇÃO CONCLUÍDA: Portagem digital cobrada ao ${chapa.name}!`,
      `[+] Transferindo +${chapa.loot.toLocaleString()} cMZN da carteira do piloto para os cofres do KUVONA.`,
      ...prev
    ]);

    setTimeout(() => {
      playSound('success');
    }, 600);
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Radar className="text-[#00ff88]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ff88]">INTERCEPTADOR DE SATÉLITE // CHAPA 2000</div>
          <div className="text-[9px] text-[var(--text-muted)]">Rastreamento de Transportes Voadores e Cobrança de Portagens - Ano 2150</div>
        </div>
      </div>

      {/* Main Container */}
      <div className="flex-1 flex flex-col md:flex-row gap-3 overflow-hidden">
        
        {/* Left Side: Radar Screen Viewport */}
        <div className="flex-1 bg-[#010803] border-2 border-[#00ff88]/40 relative overflow-hidden flex flex-col items-center justify-center min-h-[220px]">
          
          {/* Radar Sweep Grids */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {/* Círculos concêntricos */}
            <div className="absolute w-20 h-20 border border-[#00ff88]/20 rounded-full" />
            <div className="absolute w-40 h-40 border border-[#00ff88]/20 rounded-full" />
            <div className="absolute w-60 h-60 border border-[#00ff88]/20 rounded-full" />
            <div className="absolute w-80 h-80 border border-[#00ff88]/20 rounded-full" />

            {/* Linhas transversais */}
            <div className="absolute w-full h-px bg-[#00ff88]/20" />
            <div className="absolute h-full w-px bg-[#00ff88]/20" />
          </div>

          {/* Rotação da Linha de Varredura */}
          <div 
            className="absolute top-1/2 left-1/2 w-48 h-1 origin-left bg-gradient-to-r from-transparent via-[#00ff88]/80 to-[#00ff88] pointer-events-none z-10"
            style={{ transform: `rotate(${radarAngle}deg)` }}
          />

          {/* Efeito de Rastro do Radar */}
          <div 
            className="absolute top-1/2 left-1/2 w-48 h-48 origin-top-left bg-[conic-gradient(from_0deg,rgba(0,255,136,0.15)_0deg,transparent_60deg)] pointer-events-none z-0"
            style={{ transform: `rotate(${radarAngle}deg)` }}
          />

          {/* Alvos Renderizados no Radar */}
          {targets.map((t) => {
            // Conversão de coordenadas polares (angle, distance) para posições CSS absolutas
            const radians = (t.angle - 90) * (Math.PI / 180);
            // Multiplicador baseado na largura aproximada
            const r = (t.distance / 100) * 100; 
            const x = 50 + r * Math.cos(radians);
            const y = 50 + r * Math.sin(radians);

            const isSelected = selectedTarget?.id === t.id;

            let dotBg = "bg-[#00ff88] text-black";
            if (t.intercepted) dotBg = "bg-[#003311] text-[#00ff88] opacity-40";
            else if (isSelected) dotBg = "bg-[#ff3333] text-white animate-bounce";

            return (
              <button
                key={t.id}
                onClick={() => {
                  playSound('click');
                  setSelectedTarget(t);
                }}
                className={`absolute w-5 h-5 -ml-2.5 -mt-2.5 rounded-full flex items-center justify-center font-bold text-[8px] transition-all cursor-pointer z-20 ${dotBg} ${
                  !t.intercepted ? 'shadow-[0_0_10px_#00ff88]' : ''
                }`}
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                {t.intercepted ? '✓' : t.name.split(' ')[2] || '🛸'}
              </button>
            );
          })}

          {/* Telemetria do Espaço Aéreo */}
          <div className="absolute top-2 left-2 bg-black/80 border border-[#00ff88]/30 px-2 py-0.5 text-[8px] font-mono text-[#00ff88]">
            ESPACIAL_SEC: PRAÇA DOS COMBATENTES
          </div>

          <div className="absolute bottom-2 right-2 text-[8px] text-[var(--text-muted)] font-mono">
            COBRANÇA DIGITAL ATIVA // MACH_SCAN
          </div>

        </div>

        {/* Right Side: Dashboard de Interceptação */}
        <div className="w-full md:w-64 bg-[#030a05] border border-[#00ff88]/30 p-2.5 flex flex-col justify-between overflow-y-auto">
          
          {selectedTarget ? (
            <div className="space-y-2 animate-in fade-in duration-150">
              
              <div className="border-b border-[#00ff88]/20 pb-2">
                <div className="text-xs font-bold text-white flex items-center justify-between">
                  <span>{selectedTarget.name}</span>
                  <span className="text-[8px] bg-[#00ff88]/20 text-[#00ff88] px-1 font-mono">
                    {selectedTarget.speed}
                  </span>
                </div>
                <div className="text-[9px] text-[var(--text-muted)] mt-0.5">
                  Rota: <strong>{selectedTarget.route}</strong>
                </div>
              </div>

              {/* Specs */}
              <div className="grid grid-cols-2 gap-1 text-[9px]">
                <div className="bg-black p-1.5 border border-[#00ff88]/10">
                  <span className="text-[var(--text-muted)] block">ALTITUDE:</span>
                  <span className="font-bold text-white">{selectedTarget.altitude}</span>
                </div>

                <div className="bg-black p-1.5 border border-[#00ff88]/10">
                  <span className="text-[var(--text-muted)] block">PORTAGEM:</span>
                  <span className="font-bold text-[#ffcc00]">{selectedTarget.loot} cMZN</span>
                </div>
              </div>

              {/* Descrição do Alvo */}
              <div className="bg-black/60 p-2 border border-[#00ff88]/10 text-[9px] text-[var(--text-muted)] leading-relaxed">
                Este veículo cruza a estratosfera de Maputo utilizando propulsão baseada em *loops* de largura de banda. Interceptar a rota redireciona os impostos do piloto direto para a sua conta.
              </div>

              {/* Ação de Cobrança */}
              <div className="pt-2">
                {selectedTarget.intercepted ? (
                  <div className="w-full py-1.5 bg-[#00ff88]/10 border border-[#00ff88] text-center text-[10px] text-[#00ff88] font-bold">
                    PORTAGEM JÁ COBRADA
                  </div>
                ) : (
                  <button
                    onClick={() => handleIntercept(selectedTarget)}
                    className="w-full py-2 bg-[#00ff88] hover:bg-[#33ff99] text-black font-extrabold text-xs tracking-wider flex items-center justify-center gap-1 cursor-pointer transition-colors shadow-[0_0_15px_rgba(0,255,136,0.4)]"
                  >
                    <DollarSign size={12} />
                    <span>COBRAR PORTAGEM (+{selectedTarget.loot} cMZN)</span>
                  </button>
                )}
              </div>

            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center text-[var(--text-muted)] py-4">
              <Navigation size={24} className="opacity-20 mb-1 animate-pulse" />
              <div className="text-xs">Nenhum Transporte Selecionado</div>
              <div className="text-[9px] mt-0.5 max-w-[160px]">
                Clique nos pontos luminosos do ecrã de radar ao lado para inspecionar a rota e cobrar os fundos.
              </div>
            </div>
          )}

          {/* Log de Operações de Interceptação */}
          <div className="mt-3 pt-2 border-t border-[#00ff88]/20 flex flex-col overflow-hidden">
            <span className="text-[8px] text-[var(--text-muted)] font-mono block mb-1">
              // REGISTRO DE TRÁFEGO AÉREO:
            </span>
            <div className="bg-black border border-[#00ff88]/10 p-1.5 font-mono text-[9px] text-[#00ff88] max-h-24 overflow-y-auto space-y-0.5">
              {interceptLogs.map((log, i) => (
                <div key={i} className={log.includes('🚨') ? 'text-white font-bold' : ''}>
                  {log}
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 flex justify-between font-mono">
        <span>RADAR: CHAPA_HYPER_TRACKER</span>
        <span>LATÊNCIA INTERPLANETÁRIA: 8ms</span>
      </div>

    </div>
  );
};
