import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { History, Compass, Sparkles, RefreshCw } from 'lucide-react';

interface WaybackEngineProps {
  currentTheme: string;
  setThemeYear: (year: string) => void;
  addAchievement: (id: string) => void;
}

export const WaybackEngine: React.FC<WaybackEngineProps> = ({
  currentTheme,
  setThemeYear,
  addAchievement
}) => {
  const [inputYear, setInputYear] = useState('');
  const [statusMessage, setStatusMessage] = useState<string>('Motor Temporal em marcha lenta. Digite o ano de destino.');

  const handleTravel = (year: string) => {
    const trimmed = year.trim();
    if (!trimmed) return;

    playSound('boot');

    if (trimmed === '1982') {
      setThemeYear('1982');
      setStatusMessage('⇶ Destino: 1982. Carregando fita cassete. Fósforo verde e monitores CRT ativados. O futuro é analógico.');
      addAchievement('time_travel_1982');
    } else if (trimmed === '2088') {
      setThemeYear('2088');
      setStatusMessage('⇶ Destino: 2088. Aviso: IA de Controle Central em falha severa. Céu cor de televisão sintonizada em canal morto.');
      addAchievement('time_travel_2088');
    } else if (trimmed === '2026') {
      setThemeYear('2026');
      setStatusMessage('⇶ Destino: 2026. Retornando ao presente da DarKwEbMoz. Protocolo DeepMetical restabelecido.');
    } else {
      // Satirical fallback for any other year
      const yearNum = parseInt(trimmed, 10);
      if (isNaN(yearNum)) {
        playSound('error');
        setStatusMessage('Erro: Coordenadas temporais inválidas. Digite um ano numérico.');
      } else if (yearNum < 1975) {
        setStatusMessage(`⇶ Destino: ${yearNum}. Erro 404: Moçambique ainda não possui cabos submarinos nesta época. Conexão perdida no tempo.`);
      } else if (yearNum > 2100) {
        setStatusMessage(`⇶ Destino: ${yearNum}. Alerta: A humanidade foi substituída por capivaras cibernéticas. O Metical agora vale mais que o Bitcoin.`);
      } else {
        setStatusMessage(`⇶ Destino: ${yearNum}. Deslocamento temporal efetuado. O tema visual permanece estável nesta dimensão.`);
      }
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleTravel(inputYear);
    setInputYear('');
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <History className="text-[#8800ff]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#8800ff]">SIMULADOR DE VIAGEM NO TEMPO</div>
          <div className="text-[9px] text-[var(--text-muted)]">The Wayback Engine // Alterador de Tecido CSS</div>
        </div>
      </div>

      {/* Main console input */}
      <div className="bg-[#0b0014] border border-[#8800ff]/30 p-3 mb-3">
        <div className="text-[10px] text-[var(--text-muted)] mb-2 font-bold flex items-center gap-1">
          <Compass size={12} className="text-[#8800ff]" /> COORDENADAS DO ESPAÇO-TEMPO
        </div>

        <form onSubmit={handleFormSubmit} className="flex gap-2">
          <input
            type="text"
            value={inputYear}
            onChange={(e) => setInputYear(e.target.value.replace(/\D/g, ''))}
            maxLength={4}
            placeholder="Ex: 1982, 2088, 2026"
            className="flex-1 bg-black border-2 border-[#8800ff] text-center text-[#8800ff] font-bold text-xs px-2 py-1.5 outline-none focus:shadow-[0_0_10px_rgba(136,0,255,0.4)]"
          />
          <button
            type="submit"
            className="px-4 bg-[#8800ff] hover:bg-[#9933ff] text-black font-extrabold text-xs cursor-pointer transition-colors"
          >
            VIAJAR
          </button>
        </form>

        <div className="text-[9px] text-[#8800ff]/70 mt-1">
          *Anos-chave que alteram o CSS global: <span className="font-bold underline">1982</span>, <span className="font-bold underline">2088</span>, <span className="font-bold underline">2026</span>
        </div>
      </div>

      {/* Quick Destination Presets */}
      <div className="mb-4">
        <div className="text-[9px] text-[var(--text-muted)] mb-1 font-bold">
          // PRESETS TEMPORAIS RECOMENDADOS
        </div>
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => handleTravel('1982')}
            className={`p-2 border text-left flex flex-col justify-between transition-all cursor-pointer ${
              currentTheme === '1982' 
                ? 'bg-[#8800ff]/20 border-[#8800ff]' 
                : 'bg-black/60 border-[var(--border-color)]/20 hover:border-[#8800ff]'
            }`}
          >
            <span className="text-xs font-bold text-[#ffb000]">1982</span>
            <span className="text-[8px] text-[var(--text-muted)] mt-1">Fósforo Verde & Ruído</span>
          </button>

          <button
            onClick={() => handleTravel('2026')}
            className={`p-2 border text-left flex flex-col justify-between transition-all cursor-pointer ${
              currentTheme === '2026' 
                ? 'bg-[#8800ff]/20 border-[#8800ff]' 
                : 'bg-black/60 border-[var(--border-color)]/20 hover:border-[#8800ff]'
            }`}
          >
            <span className="text-xs font-bold text-[var(--text-main)]">2026</span>
            <span className="text-[8px] text-[var(--text-muted)] mt-1">Presente da KUVONA</span>
          </button>

          <button
            onClick={() => handleTravel('2088')}
            className={`p-2 border text-left flex flex-col justify-between transition-all cursor-pointer ${
              currentTheme === '2088' 
                ? 'bg-[#8800ff]/20 border-[#8800ff]' 
                : 'bg-black/60 border-[var(--border-color)]/20 hover:border-[#8800ff]'
            }`}
          >
            <span className="text-xs font-bold text-[#ff0055]">2088</span>
            <span className="text-[8px] text-[var(--text-muted)] mt-1">Distopia & Falha de IA</span>
          </button>
        </div>
      </div>

      {/* Temporal Status Diagnostics */}
      <div className="flex-1 flex flex-col justify-end">
        <div className="bg-black/90 border border-[#8800ff]/40 p-2 text-[10px] text-[var(--text-main)] min-h-[50px] flex items-center">
          <div className="flex items-start gap-1.5">
            <Sparkles size={12} className="text-[#8800ff] shrink-0 mt-0.5 animate-spin" style={{ animationDuration: '6s' }} />
            <span className="leading-tight">{statusMessage}</span>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 flex items-center justify-between">
        <span>MOTOR: Flux-Capacitor MZN-X</span>
        <button
          onClick={() => handleTravel('2026')}
          className="text-[#8800ff] hover:underline flex items-center gap-0.5"
        >
          <RefreshCw size={8} /> Resetar Linha do Tempo
        </button>
      </div>
    </div>
  );
};
