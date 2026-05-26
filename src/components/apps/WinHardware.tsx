import React, { useState, useEffect } from 'react';
import { playSound } from '../../utils/sound';
import { notify } from '../../utils/notify';
import { 
  Cpu, 
  Thermometer, 
  Wind, 
  AlertTriangle,
  Layers,
  Activity
} from 'lucide-react';

interface WinHardwareProps {
  addAchievement: (id: string) => void;
}

export const WinHardware: React.FC<WinHardwareProps> = ({ addAchievement }) => {
  const [activeTab, setActiveTab] = useState<'thermal' | 'hydraulics'>('thermal');

  // --- TAB 1: THERMAL MONITOR STATE ---
  const [cpuUsage, setCpuUsage] = useState<number>(45);
  const [ramUsage, setRamUsage] = useState<number>(62);
  const [temperature, setTemperature] = useState<number>(65); // em °C
  const [history, setHistory] = useState<number[]>([60, 62, 65, 63, 65]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuUsage(Math.floor(30 + Math.random() * 65));
      setRamUsage(Math.floor(50 + Math.random() * 45));
      
      setTemperature(prev => {
        const next = Math.min(100, prev + Math.floor(Math.random() * 4));
        if (next > 85 && prev <= 85) {
          playSound('mamba');
          notify("A temperatura dos servidores da Matola atingiu níveis críticos! Ative o Ar Condicionado para evitar falha no hipervisor.", "warning", "SOBREAQUECIMENTO");
        }
        setHistory(h => [...h.slice(-10), next]);
        return next;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleActivateAC = () => {
    playSound('boot');
    setTemperature(40);
    setHistory(h => [...h.slice(-10), 40]);
    notify("Ar Condicionado ativado! A temperatura dos bastidores foi reduzida para 40°C.", "success", "ARREFECIMENTO CONCLUÍDO");
    addAchievement('virtual_pc_master');

    setTimeout(() => {
      playSound('success');
    }, 500);
  };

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

  const isOverheated = temperature > 85;

  // --- TAB 2: FLUID MECHANICS & HYDRAULICS (BERNOULLI) ---
  const [valveOpening, setValveOpening] = useState<number>(50); // percentage 0-100
  const [pipeDiameterMm, setPipeDiameterMm] = useState<number>(25); // mm
  
  // Calculations
  // Flow Rate Q = A * v. Let's make Q driven by valve opening directly: Q = valveOpening * 0.1 (L/s)
  // Area A proportional to pipeDiameterMm^2
  // Velocity v = Q / A
  // Static Pressure drops if v increases (Bernoulli's principle)
  
  const Q = Number(valveOpening) * 0.08; // L/s
  const radius = Number(pipeDiameterMm) / 2;
  const Area = Math.PI * Math.pow(radius, 2) / 100; // cm^2
  const velocity = Area > 0 ? Q / (Area * 0.01) : 0; // cm/s
  
  // Base pressure 100 kPa. Drops by velocity^2 * factor
  const staticPressure = Math.max(0, 100 - (Math.pow(velocity, 2) * 0.015));

  // Cavitation threshold
  const cavitationThreshold = 30; // kPa
  const isCavitation = staticPressure < cavitationThreshold && valveOpening > 0;

  const handleResetHydraulics = () => {
    playSound('click');
    setValveOpening(50);
    setPipeDiameterMm(25);
    notify("Parâmetros de fluxo e diâmetro reconfigurados para os padrões de fábrica.", "info", "SISTEMA ESTABILIZADO");
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none font-mono">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Cpu className="text-[#00ffcc]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ffcc]">MONITOR DE PERFORMANCE // WIN_HARDWARE</div>
          <div className="text-[9px] text-[var(--text-muted)]">Telemetria Térmica e Hidráulica dos Bastidores da Matola</div>
        </div>
      </div>

      {/* Tabs Selection */}
      <div className="flex gap-1 mb-3">
        <button
          onClick={() => { playSound('click'); setActiveTab('thermal'); }}
          className={`flex-1 py-1 text-xs font-bold border transition-colors cursor-pointer ${
            activeTab === 'thermal' 
              ? 'bg-[#00ffcc] text-black border-[#00ffcc]' 
              : 'bg-black text-[var(--text-muted)] border-gray-800 hover:text-[var(--text-main)]'
          }`}
        >
          Monitor Térmico (AC)
        </button>

        <button
          onClick={() => { playSound('click'); setActiveTab('hydraulics'); }}
          className={`flex-1 py-1 text-xs font-bold border transition-colors cursor-pointer ${
            activeTab === 'hydraulics' 
              ? 'bg-[#00ffcc] text-black border-[#00ffcc]' 
              : 'bg-black text-[var(--text-muted)] border-gray-800 hover:text-[var(--text-main)]'
          }`}
        >
          Refrigeração Líquida (Bernoulli)
        </button>
      </div>

      {/* TAB 1: THERMAL MONITOR */}
      {activeTab === 'thermal' && (
        <div className="flex-1 flex flex-col justify-between max-w-md mx-auto w-full">
          
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-[#010505] border border-[#00ffcc]/20 p-2">
              <span className="text-[8px] text-[var(--text-muted)] block mb-1">USO DA CPU</span>
              <div className="text-lg font-extrabold text-white">
                {cpuUsage}%
              </div>
              <div className="w-full bg-[#111] h-1 mt-1 border border-[#00ffcc]/10">
                <div className="h-full bg-[#00ffcc]" style={{ width: `${cpuUsage}%` }} />
              </div>
            </div>

            <div className="bg-[#010505] border border-[#00ffcc]/20 p-2">
              <span className="text-[8px] text-[var(--text-muted)] block mb-1">USO DE RAM</span>
              <div className="text-lg font-extrabold text-white">
                {ramUsage}%
              </div>
              <div className="w-full bg-[#111] h-1 mt-1 border border-[#00ffcc]/10">
                <div className="h-full bg-[#00ffcc]" style={{ width: `${ramUsage}%` }} />
              </div>
            </div>

            <div className={`p-2 border ${isOverheated ? 'bg-[#330000] border-[#ff3333]' : 'bg-[#010505] border-[#00ffcc]/20'}`}>
              <span className="text-[8px] text-[var(--text-muted)] block mb-1">TEMP. MATOLA</span>
              <div className={`text-lg font-extrabold ${isOverheated ? 'text-[#ff3333] animate-pulse' : 'text-[#ffcc00]'}`}>
                {temperature}°C
              </div>
              <div className="w-full bg-[#111] h-1 mt-1 border border-[#ffcc00]/10">
                <div className={`h-full ${isOverheated ? 'bg-[#ff3333]' : 'bg-[#ffcc00]'}`} style={{ width: `${temperature}%` }} />
              </div>
            </div>
          </div>

          <div className="bg-[#010202] border border-[#00ffcc]/20 p-2 mt-3">
            <div className="flex items-center justify-between text-[8px] text-[var(--text-muted)] mb-1">
              <span className="flex items-center gap-1">
                <Thermometer size={10} className="text-[#ffcc00]" />
                CURVA DE AQUECIMENTO TÉRMICO
              </span>

              {isOverheated ? (
                <span className="text-[#ff3333] font-bold animate-pulse flex items-center gap-0.5">
                  <AlertTriangle size={8} /> SOBREAQUECIMENTO
                </span>
              ) : (
                <span className="text-[#00ff88]">● NORMAL</span>
              )}
            </div>

            <div className="w-full h-20 relative overflow-hidden border border-[#00ffcc]/10">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 400 80" preserveAspectRatio="none">
                <path
                  d={generateSvgPath(history)}
                  fill="none"
                  stroke={isOverheated ? "#ff3333" : "#ffcc00"}
                  strokeWidth="2"
                  className="transition-all duration-500"
                />
              </svg>
            </div>

            <div className="text-[8px] text-gray-500 mt-1 text-right">
              *O processador Z80 entra em modo de segurança aos 90°C.
            </div>
          </div>

          <div className="mt-3">
            <button
              onClick={handleActivateAC}
              className={`w-full py-3 border font-extrabold text-xs tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                isOverheated 
                  ? 'bg-[#ff3333] hover:bg-[#ff0000] border-white text-black animate-pulse shadow-[0_0_20px_rgba(255,51,51,0.8)]' 
                  : 'bg-[#00ffcc]/20 hover:bg-[#00ffcc] border-[#00ffcc] text-[#00ffcc] hover:text-black'
              }`}
            >
              <Wind size={14} className={isOverheated ? 'animate-spin' : ''} />
              <span>ATIVAR AR CONDICIONADO DOS SERVIDORES</span>
            </button>
          </div>

          <div className="mt-3 text-[8px] text-[var(--text-muted)] flex justify-between">
            <span className="flex items-center gap-1">
              <Layers size={8} /> COOLING: INDUSTRIAL_FAN
            </span>
            <span>ESTADO: {isOverheated ? 'CRITICAL' : 'STABLE'}</span>
          </div>

        </div>
      )}

      {/* TAB 2: HYDRAULICS & FLUID MECHANICS */}
      {activeTab === 'hydraulics' && (
        <div className="flex-1 flex flex-col justify-between max-w-md mx-auto w-full overflow-y-auto pr-1">
          
          <div className="bg-[#010505] border border-[#00ffcc]/20 p-2.5 text-[10px] text-[#b3ffff] mb-3">
            Controle a refrigeração líquida através do <strong>Princípio de Bernoulli</strong> ($Q = A \cdot v$). Se o diâmetro for estreito e a vazão muito alta, a velocidade aumenta e a pressão estática cai, gerando <em>Cavitação</em> nas bombas!
          </div>

          {/* Válvulas */}
          <div className="space-y-3">
            
            <div className="bg-black p-2 border border-gray-800">
              <div className="flex justify-between text-[10px] mb-1">
                <span className="text-white font-bold">Abertura da Válvula de Vazão:</span>
                <span className="text-[#00ffcc] font-mono">{valveOpening}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={valveOpening}
                onChange={(e) => {
                  playSound('click');
                  setValveOpening(Number(e.target.value));
                }}
                className="w-full accent-[#00ffcc] cursor-pointer"
              />
              <span className="text-[8px] text-[var(--text-muted)] block mt-0.5">Controla o volume de fluido injetado no sistema</span>
            </div>

            <div className="bg-black p-2 border border-gray-800">
              <div className="flex justify-between text-[10px] mb-1">
                <span className="text-white font-bold">Diâmetro da Tubulação Interna:</span>
                <span className="text-[#00ffcc] font-mono">{pipeDiameterMm} mm</span>
              </div>
              <input
                type="range"
                min="10"
                max="50"
                value={pipeDiameterMm}
                onChange={(e) => {
                  playSound('click');
                  setPipeDiameterMm(Number(e.target.value));
                }}
                className="w-full accent-[#00ffcc] cursor-pointer"
              />
              <span className="text-[8px] text-[var(--text-muted)] block mt-0.5">Estreitar o cano eleva exponencialmente a velocidade do fluido</span>
            </div>

          </div>

          {/* Telemetria Hidráulica */}
          <div className="mt-3 bg-[#010202] border-2 border-[#00ffcc]/30 p-2.5 space-y-2">
            
            <div className="grid grid-cols-3 gap-1 text-center">
              <div className="bg-black p-1 border border-gray-800">
                <span className="text-[7px] text-[var(--text-muted)] block">VAZÃO (Q)</span>
                <span className="text-xs font-bold font-mono text-white">{Q.toFixed(2)} L/s</span>
              </div>

              <div className="bg-black p-1 border border-gray-800">
                <span className="text-[7px] text-[var(--text-muted)] block">VELOCIDADE (v)</span>
                <span className="text-xs font-bold font-mono text-[#00ff88]">{velocity.toFixed(1)} cm/s</span>
              </div>

              <div className="bg-black p-1 border border-gray-800">
                <span className="text-[7px] text-[var(--text-muted)] block">PRESSÃO ESTÁTICA</span>
                <span className={`text-xs font-bold font-mono ${isCavitation ? 'text-[#ff3333]' : 'text-[#00ffff]'}`}>
                  {staticPressure.toFixed(1)} kPa
                </span>
              </div>
            </div>

            {/* Alerta de Cavitação */}
            <div className={`p-2 border text-center text-xs font-bold ${
              isCavitation ? 'bg-[#330000] border-[#ff3333] text-[#ff3333] animate-pulse' : 'bg-[#00261a] border-[#00ffcc] text-[#00ffcc]'
            }`}>
              {isCavitation ? (
                <span className="flex items-center justify-center gap-1">
                  <AlertTriangle size={14} /> CAVITAÇÃO: BOMBAS DESLIGADAS!
                </span>
              ) : (
                <span className="flex items-center justify-center gap-1">
                  <Activity size={14} /> FLUXO LAMINAR ESTÁVEL
                </span>
              )}
            </div>

            {isCavitation && (
              <div className="text-[9px] text-[#ffcc99] leading-tight bg-black p-1.5 border-l-2 border-[#ff3333]">
                <strong>Risco de Danos:</strong> A queda de pressão formou bolhas de vapor que implodem nas hélices. Para estabilizar, reduza a abertura da válvula ou alargue a tubulação.
              </div>
            )}

          </div>

          <button
            onClick={handleResetHydraulics}
            className="w-full mt-3 py-2 bg-black hover:bg-[#00ffcc]/20 border border-[#00ffcc] text-[#00ffcc] font-bold text-xs transition-colors"
          >
            ESTABILIZAR BOMBAS E REINICIAR FLUXO
          </button>

        </div>
      )}

    </div>
  );
};
