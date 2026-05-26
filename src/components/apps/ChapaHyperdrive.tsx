import React, { useState, useEffect } from 'react';
import { playSound } from '../../utils/sound';
import { Navigation, ShieldAlert, Zap, Truck, CheckCircle, RefreshCw } from 'lucide-react';

interface ChapaHyperdriveProps {
  meticais: number;
  setMeticais: React.Dispatch<React.SetStateAction<number>>;
  addAchievement: (id: string) => void;
  hasIncmLicense: boolean;
}

export const ChapaHyperdrive: React.FC<ChapaHyperdriveProps> = ({
  setMeticais,
  addAchievement,
  hasIncmLicense
}) => {
  const [driver, setDriver] = useState<'mestre' | 'king' | 'piloto'>('mestre');
  const [route, setRoute] = useState<'junta' | 'zimpeto' | 'matola'>('junta');
  
  // Simulation State
  const [isDriving, setIsDriving] = useState(false);
  const [progress, setProgress] = useState(0);
  const [log, setLog] = useState<string[]>([]);
  const [outcome, setOutcome] = useState<'success' | 'fail_police' | 'fail_pothole' | null>(null);

  const drivers = {
    mestre: { name: 'Mestre Zé', speed: 1.2, risk: 0.2, desc: 'Conhece todos os atalhos de terra. Risco moderado, velocidade estável.' },
    king: { name: 'King of Matola', speed: 1.8, risk: 0.45, desc: 'O chapa dele tem neon e som estourado. Muito rápido, mas atrai a polícia.' },
    piloto: { name: 'Piloto de Caça', speed: 2.5, risk: 0.7, desc: 'Ignora semáforos, valetas e leis da física. Altíssima chance de desastre.' }
  };

  const routes = {
    junta: { name: 'Rota da Junta', reward: 400, hazard: 'Polícia de Trânsito', baseRisk: 0.2 },
    zimpeto: { name: 'Rota do Zimpeto', reward: 750, hazard: 'Engarrafamento & Buracos', baseRisk: 0.35 },
    matola: { name: 'Rota Expressa da Matola', reward: 1300, hazard: 'Fiscalização & Portagem', baseRisk: 0.55 }
  };

  const startHyperdrive = () => {
    playSound('boot');
    setIsDriving(true);
    setProgress(0);
    setOutcome(null);
    setLog([
      `[${new Date().toLocaleTimeString()}] Carregando pacotes de dados no Chapa 100...`,
      `[${new Date().toLocaleTimeString()}] Motorista selecionado: ${drivers[driver].name}`,
      `[${new Date().toLocaleTimeString()}] Destino: ${routes[route].name}`
    ]);
  };

  useEffect(() => {
    if (!isDriving) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + (10 * drivers[driver].speed);
        
        // Random events along the way
        if (next > 30 && prev <= 30) {
          playSound('click');
          setLog(l => [...l, `[${new Date().toLocaleTimeString()}] Desviando de buracos na via principal...`]);
        }
        if (next > 60 && prev <= 60) {
          playSound('click');
          setLog(l => [...l, `[${new Date().toLocaleTimeString()}] Cobrador gritando para arranjar trocos...`]);
        }

        if (next >= 100) {
          clearInterval(interval);
          
          // Calculate final success
          let totalRisk = drivers[driver].risk + routes[route].baseRisk;
          // INCM License from Mercado reduces police risk by 30%!
          if (hasIncmLicense) {
            totalRisk *= 0.7;
          }

          const roll = Math.random();
          setTimeout(() => {
            setIsDriving(false);
            if (roll > totalRisk) {
              playSound('success');
              setOutcome('success');
              setMeticais(m => m + routes[route].reward);
              addAchievement('chapa_hyperdrive_win');
              setLog(l => [...l, `[${new Date().toLocaleTimeString()}] 🎉 SUCESSO! Pacote entregue. +${routes[route].reward} MZN creditados!`]);
            } else {
              playSound('error');
              const failType = Math.random() > 0.5 ? 'fail_police' : 'fail_pothole';
              setOutcome(failType);
              if (failType === 'fail_police') {
                setLog(l => [...l, `[${new Date().toLocaleTimeString()}] 🚨 INTERCEPTADO! A polícia parou o chapa por excesso de lotação de bits.`]);
              } else {
                setLog(l => [...l, `[${new Date().toLocaleTimeString()}] 💥 DESASTRE! O chapa quebrou a suspensão num buraco em Xipamanine. Pacote perdido.`]);
              }
            }
          }, 500);

          return 100;
        }

        return next;
      });
    }, 400);

    return () => clearInterval(interval);
  }, [isDriving, driver, route, hasIncmLicense, setMeticais, addAchievement]);

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Truck className="text-[#ff5500]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#ff5500]">ROTEAMENTO FÍSICO CHAPA_100</div>
          <div className="text-[9px] text-[var(--text-muted)]">Transporte Clandestino de Pacotes de Alta Latência</div>
        </div>
      </div>

      {/* Config Panel */}
      {!isDriving && outcome === null && (
        <div className="flex-1 flex flex-col gap-3 overflow-y-auto pr-1">
          {/* Driver Selection */}
          <div>
            <div className="text-[10px] text-[var(--text-muted)] mb-1 font-bold">
              // 1. ESCOLHA O PILOTO DO CHAPA
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(drivers) as Array<keyof typeof drivers>).map((dKey) => (
                <button
                  key={dKey}
                  onClick={() => {
                    playSound('click');
                    setDriver(dKey);
                  }}
                  className={`p-2 border text-left flex flex-col justify-between transition-all cursor-pointer ${
                    driver === dKey 
                      ? 'bg-[#ff5500]/20 border-[#ff5500]' 
                      : 'bg-black/60 border-[var(--border-color)]/20 hover:border-[#ff5500]'
                  }`}
                >
                  <div className="text-xs font-bold text-[#ff5500]">{drivers[dKey].name}</div>
                  <div className="text-[8px] text-[var(--text-muted)] mt-1 leading-tight">
                    {drivers[dKey].desc}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Route Selection */}
          <div>
            <div className="text-[10px] text-[var(--text-muted)] mb-1 font-bold">
              // 2. ESCOLHA A ROTA DE ROTEAMENTO
            </div>
            <div className="space-y-1.5">
              {(Object.keys(routes) as Array<keyof typeof routes>).map((rKey) => (
                <button
                  key={rKey}
                  onClick={() => {
                    playSound('click');
                    setRoute(rKey);
                  }}
                  className={`w-full p-2 border text-left flex items-center justify-between transition-all cursor-pointer ${
                    route === rKey 
                      ? 'bg-[#ff5500]/20 border-[#ff5500]' 
                      : 'bg-black/60 border-[var(--border-color)]/20 hover:border-[#ff5500]'
                  }`}
                >
                  <div>
                    <div className="text-xs font-bold text-[var(--text-main)]">{routes[rKey].name}</div>
                    <div className="text-[9px] text-[var(--text-muted)]">Perigo Principal: {routes[rKey].hazard}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-extrabold text-[#00ff88]">+{routes[rKey].reward} MZN</div>
                    <div className="text-[8px] text-[var(--alert-color)]">Risco Base: {routes[rKey].baseRisk * 100}%</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* INCM License Notice */}
          {hasIncmLicense && (
            <div className="bg-[#001a1a] border border-[#00ffff]/40 p-1.5 text-[9px] text-[#00ffff] flex items-center gap-1.5">
              <Zap size={12} className="shrink-0" />
              <span>Sua <strong>Licença do INCM</strong> (Mercado) reduz o risco da polícia em 30%!</span>
            </div>
          )}

          {/* Launch Button */}
          <button
            onClick={startHyperdrive}
            className="w-full mt-auto py-2.5 bg-[#ff5500] hover:bg-[#ff7733] text-black font-extrabold text-xs tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all shadow-[0_0_15px_rgba(255,85,0,0.4)]"
          >
            <Navigation size={14} className="animate-spin" style={{ animationDuration: '3s' }} />
            DISPARAR CHAPA_HYPERDRIVE
          </button>
        </div>
      )}

      {/* Active Driving Interface */}
      {isDriving && (
        <div className="flex-1 flex flex-col justify-between p-2">
          {/* Animated Chapa Tracker */}
          <div className="bg-black/80 border border-[#ff5500]/40 p-4 relative overflow-hidden">
            <div className="absolute inset-0 flex items-center px-4 pointer-events-none">
              <div className="w-full border-b-2 border-dashed border-[var(--border-color)]/30" />
            </div>

            {/* Chapa Icon driving across */}
            <div 
              className="relative transition-all duration-300 flex flex-col items-center"
              style={{ left: `${progress}%`, transform: 'translateX(-50%)' }}
            >
              <div className="bg-[#ff5500] text-black text-[8px] font-extrabold px-1 rounded-sm mb-0.5 animate-pulse">
                CHAPA 100
              </div>
              <Truck size={28} className="text-[#ff5500]" />
            </div>

            <div className="flex justify-between text-[8px] text-[var(--text-muted)] mt-2">
              <span>ORIGEM</span>
              <span>DESTINO</span>
            </div>
          </div>

          {/* Log Output */}
          <div className="flex-1 bg-[#050100] border border-[#ff5500]/20 p-2 my-2 font-mono text-[10px] text-[#ffaa80] overflow-y-auto space-y-1">
            {log.map((line, idx) => (
              <div key={idx}>{line}</div>
            ))}
          </div>

          {/* Progress Bar */}
          <div>
            <div className="flex justify-between text-[9px] mb-1">
              <span>Velocidade de Roteamento</span>
              <span>{Math.floor(progress)}%</span>
            </div>
            <div className="w-full bg-[var(--bg-header)] h-2 border border-[var(--border-color)]/20 overflow-hidden">
              <div className="h-full bg-[#ff5500] transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>
      )}

      {/* Outcome Report */}
      {outcome !== null && (
        <div className="flex-1 flex flex-col justify-between animate-in fade-in duration-200">
          <div className="bg-black/80 border border-[#ff5500]/40 p-3">
            {outcome === 'success' ? (
              <div className="flex flex-col items-center text-center">
                <CheckCircle size={36} className="text-[#00ff88] mb-2 animate-bounce" />
                <div className="text-sm font-extrabold text-[#00ff88]">PACOTE ENTREGUE COM SUCESSO!</div>
                <div className="text-xs text-[var(--text-main)] mt-1">
                  O {drivers[driver].name} driblou o trânsito perfeitamente.
                </div>
                <div className="mt-3 px-3 py-1 bg-[#00ff88]/10 border border-[#00ff88] text-[#00ff88] font-bold text-xs">
                  Recompensa: +{routes[route].reward} MZN
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center text-center">
                <ShieldAlert size={36} className="text-[var(--alert-color)] mb-2" />
                <div className="text-sm font-extrabold text-[var(--alert-color)]">FALHA NO ROTEAMENTO!</div>
                <div className="text-xs text-[var(--text-muted)] mt-1">
                  {outcome === 'fail_police' 
                    ? 'O chapa foi apreendido na paragem. Os bits foram confiscados pelas autoridades.' 
                    : 'Pneu estourado na valeta. Os dados se espalharam pela estrada.'}
                </div>
              </div>
            )}

            {/* Final log context */}
            <div className="mt-4 bg-[#050100] border border-[#ff5500]/20 p-2 font-mono text-[9px] text-[#ffaa80] max-h-24 overflow-y-auto">
              {log.map((line, idx) => (
                <div key={idx}>{line}</div>
              ))}
            </div>
          </div>

          <button
            onClick={() => setOutcome(null)}
            className="w-full mt-3 py-2 bg-black border border-[var(--border-color)] text-xs text-[var(--text-main)] hover:bg-[var(--text-main)] hover:text-black transition-colors cursor-pointer flex items-center justify-center gap-1"
          >
            <RefreshCw size={12} /> Configurar Nova Remessa
          </button>
        </div>
      )}

      {/* Footer */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 text-center">
        *Atrasos causados por chuva ou engarrafamentos não são reembolsáveis.
      </div>
    </div>
  );
};
