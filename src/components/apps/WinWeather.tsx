import React, { useState, useEffect } from 'react';
import { playSound } from '../../utils/sound';
import { notify } from '../../utils/notify';
import { 
  CloudRain, 
  Sun, 
  ShieldCheck, 
  AlertTriangle,
  Radio
} from 'lucide-react';

export const WinWeather: React.FC = () => {
  const [solarActivity, setSolarActivity] = useState<number>(35);
  const [solarWindSpeed, setSolarWindSpeed] = useState<number>(420); // km/s
  const [geomagneticStorm, setGeomagneticStorm] = useState<boolean>(false);
  const [history, setHistory] = useState<number[]>([30, 32, 35, 31, 35]);

  // Simulação das flutuações do clima espacial
  useEffect(() => {
    const interval = setInterval(() => {
      setSolarActivity(prev => {
        const change = (Math.random() - 0.45) * 15;
        const next = Math.max(10, Math.min(100, Math.floor(prev + change)));
        
        // Se a atividade solar passar os 80%, ativa a tempestade
        if (next > 80 && !geomagneticStorm) {
          setGeomagneticStorm(true);
          playSound('mamba');
          notify("ALERTA DE TEMPESTADE GEOMAGNÉTICA! Alta radiação solar está a degradar a eficiência das mineradoras e a corromper setores de formatação.", "error", "CLIMA ESPACIAL");
        } else if (next < 60 && geomagneticStorm) {
          setGeomagneticStorm(false);
        }

        setHistory(h => [...h.slice(-15), next]);
        return next;
      });

      setSolarWindSpeed(Math.floor(350 + Math.random() * 300));
    }, 4000);

    return () => clearInterval(interval);
  }, [geomagneticStorm]);

  const handleActivateShielding = () => {
    playSound('boot');
    setSolarActivity(20);
    setGeomagneticStorm(false);
    setHistory(h => [...h.slice(-15), 20]);
    notify("Blindagem Magnetosférica ativada com sucesso! As correntes eletromagnéticas foram desviadas da infraestrutura de Maputo.", "success", "BLINDAGEM ATIVA");

    setTimeout(() => {
      playSound('success');
    }, 600);
  };

  // SVG Path Generator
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
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none font-mono">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <CloudRain className="text-[#00ffff]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ffff]">CENTRO METEOROLÓGICO // WIN_WEATHER</div>
          <div className="text-[9px] text-[var(--text-muted)]">Monitorização de Tempestades Solares e Distorções Eletromagnéticas</div>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-between max-w-md mx-auto w-full">
        
        {/* Real-time Status */}
        <div className="grid grid-cols-2 gap-2 text-center">
          
          <div className="bg-[#001a1a] border border-[#00ffff]/30 p-2.5">
            <span className="text-[8px] text-[var(--text-muted)] block mb-1">ATIVIDADE SOLAR</span>
            <div className="text-xl font-extrabold text-white">
              {solarActivity}%
            </div>
            <span className="text-[8px] text-[#00ffff] block mt-1">ERUPÇÃO DE CLASSE M</span>
          </div>

          <div className="bg-[#001a1a] border border-[#00ffff]/30 p-2.5">
            <span className="text-[8px] text-[var(--text-muted)] block mb-1">VELOCIDADE DO VENTO</span>
            <div className="text-xl font-extrabold text-white">
              {solarWindSpeed} <span className="text-xs text-[var(--text-muted)]">km/s</span>
            </div>
            <span className="text-[8px] text-[#00ffff] block mt-1">FLUXO INTERPLANETÁRIO</span>
          </div>

        </div>

        {/* Storm Warning Banner */}
        <div className={`p-2.5 border my-3 flex items-center gap-2 ${
          geomagneticStorm 
            ? 'bg-[#330000] border-[#ff3333] text-[#ffcccc] animate-pulse' 
            : 'bg-[#010505] border-[#00ffff]/20 text-[var(--text-muted)]'
        }`}>
          {geomagneticStorm ? (
            <>
              <AlertTriangle size={24} className="text-[#ff3333] shrink-0" />
              <div className="text-[10px] leading-tight">
                <strong className="text-[#ff3333] block">ALERTA DE TEMPESTADE GEOMAGNÉTICA!</strong>
                A radiação está a causar perda de pacotes e a atrasar os ciclos de formatação de discos.
              </div>
            </>
          ) : (
            <>
              <Sun size={24} className="text-[#00ffff] shrink-0" />
              <div className="text-[10px] leading-tight">
                <strong className="text-[#00ffff] block">CLIMA ESPACIAL ESTÁVEL</strong>
                A magnetosfera terrestre protege os cabos de fibra submarina contra distorções.
              </div>
            </>
          )}
        </div>

        {/* Live Vector Feed */}
        <div className="bg-black border border-[#00ffff]/20 p-2">
          <div className="flex items-center justify-between text-[8px] text-[var(--text-muted)] mb-1 font-mono">
            <span>[ FLUXO DE RADIAÇÃO ELETROMAGNÉTICA ]</span>
            <span className="text-[#00ffff] animate-pulse flex items-center gap-0.5">
              <Radio size={8} /> LIVE_SAT
            </span>
          </div>

          <div className="w-full h-20 relative overflow-hidden border border-[#00ffff]/10">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 400 80" preserveAspectRatio="none">
              <path
                d={generateSvgPath(history)}
                fill="none"
                stroke={geomagneticStorm ? "#ff3333" : "#00ffff"}
                strokeWidth="2"
                className="transition-all duration-500"
              />
            </svg>
          </div>
        </div>

        {/* Shielding Button */}
        <div className="mt-3">
          <button
            onClick={handleActivateShielding}
            className={`w-full py-2.5 border font-extrabold text-xs tracking-wider transition-all flex items-center justify-center gap-1.5 ${
              geomagneticStorm 
                ? 'bg-[#ff3333] hover:bg-[#ff0000] border-white text-black shadow-[0_0_20px_rgba(255,51,51,0.8)]' 
                : 'bg-[#00ffff]/20 hover:bg-[#00ffff] border-[#00ffff] text-[#00ffff] hover:text-black'
            }`}
          >
            <ShieldCheck size={14} />
            <span>ATIVAR BLINDAGEM MAGNETOSFÉRICA</span>
          </button>
        </div>

      </div>

      {/* Footer Info */}
      <div className="mt-2 text-[8px] text-[var(--text-muted)] flex justify-between">
        <span>SENSOR: INCM_SPACE_WEATHER</span>
        <span>ATUALIZAÇÃO: 4s</span>
      </div>

    </div>
  );
};
