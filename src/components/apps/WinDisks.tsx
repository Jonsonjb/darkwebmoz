import React, { useState, useEffect } from 'react';
import { playSound } from '../../utils/sound';
import { notify } from '../../utils/notify';
import { 
  HardDrive, 
  Trash2, 
  RefreshCw, 
  CheckCircle, 
  HelpCircle 
} from 'lucide-react';

interface WinDisksProps {
  setMeticais: React.Dispatch<React.SetStateAction<number>>;
  addAchievement: (id: string) => void;
}

export const WinDisks: React.FC<WinDisksProps> = ({
  setMeticais,
  addAchievement
}) => {
  const [targetDevice, setTargetDevice] = useState<'/dev/sda' | '/dev/sdb'>('/dev/sda');
  const [fileSystem, setFileSystem] = useState<'FAT32' | 'DeepFS'>('DeepFS');
  
  // Formatter State
  const [isFormatting, setIsFormatting] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [statusLog, setStatusLog] = useState<string>('Dispositivo montado e pronto para formatação de baixo nível.');

  // Progression Logs
  const formatLogs = [
    "A reescrever setores de inicialização (MBR)...",
    "Limpando tabelas de alocação de arquivos...",
    "Verificando blocos defeituosos na trilha 0...",
    "Injetando metadados do sistema de ficheiros DeepFS...",
    "Sincronizando buffers de cache de gravação..."
  ];

  useEffect(() => {
    if (!isFormatting) return;

    const interval = setInterval(() => {
      setProgress(prev => {
        const next = prev + 10;
        playSound('click');

        // Altera o status log com base no progresso
        const stageIdx = Math.min(formatLogs.length - 1, Math.floor((next / 100) * formatLogs.length));
        setStatusLog(formatLogs[stageIdx]);

        if (next >= 100) {
          clearInterval(interval);
          
          setTimeout(() => {
            setIsFormatting(false);
            playSound('success');
            
            // Recompensa e Limpeza
            const bonus = targetDevice === '/dev/sda' ? 5000 : 2500;
            setMeticais(m => m + bonus);
            
            // Simula persistência básica gravando a limpeza no localStorage
            localStorage.setItem(`kuvona_disk_clean_${targetDevice}`, Date.now().toString());

            notify(`Formatação de ${targetDevice} concluída! Bónus de +${bonus.toLocaleString()} cMZN creditado.`, 'success', 'LIMPEZA DO SISTEMA');
            addAchievement('virtual_pc_master');

          }, 400);
          return 100;
        }

        return next;
      });
    }, 500);

    return () => clearInterval(interval);
  }, [isFormatting, targetDevice, setMeticais, addAchievement]);

  const handleStartFormat = () => {
    playSound('boot');
    setIsFormatting(true);
    setProgress(0);
    setStatusLog('Iniciando formatação de baixo nível. Desmontando partições...');
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none font-mono">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <HardDrive className="text-[#ffcc00]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#ffcc00]">FORMATADOR DE MÍDIAS // WIN_DISKS</div>
          <div className="text-[9px] text-[var(--text-muted)]">Limpeza de Baixo Nível e Reconfiguração de Sistemas de Ficheiros</div>
        </div>
      </div>

      {/* Info Notice */}
      <div className="bg-[#1a1300] border border-[#ffcc00]/30 p-2 mb-3 text-[10px] text-[#ffcc99] flex items-center gap-2">
        <HelpCircle size={20} className="text-[#ffcc00] shrink-0" />
        <div>
          <span className="font-bold">Aviso de Risco:</span> A formatação de baixo nível zera a alocação de ficheiros e injeta bónus ao saldo através do <strong>localStorage</strong>.
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-between max-w-md mx-auto w-full">
        
        {/* Section 1: Device Mounting */}
        <div className="bg-[#050501] border border-[#ffcc00]/20 p-2.5">
          <label className="text-[9px] text-[#ffcc00] font-bold block mb-1">
            // MONTAGEM DE DISPOSITIVOS:
          </label>

          <select
            value={targetDevice}
            onChange={(e) => {
              playSound('click');
              setTargetDevice(e.target.value as '/dev/sda' | '/dev/sdb');
            }}
            disabled={isFormatting}
            className="w-full bg-black border border-gray-700 p-1.5 text-xs text-white outline-none focus:border-[#ffcc00]"
          >
            <option value="/dev/sda">Disco Rígido Interno (/dev/sda) - 1.0 TB</option>
            <option value="/dev/sdb">Flash Drive Removível USB (/dev/sdb) - 64 GB</option>
          </select>
        </div>

        {/* Section 2: File System Selection */}
        <div className="bg-[#050501] border border-[#ffcc00]/20 p-2.5 mt-2">
          <label className="text-[9px] text-[#ffcc00] font-bold block mb-1">
            // SELEÇÃO DE SISTEMA DE FICHEIROS:
          </label>

          <div className="grid grid-cols-2 gap-2">
            {(['FAT32', 'DeepFS'] as const).map((fs) => (
              <button
                key={fs}
                onClick={() => { playSound('click'); setFileSystem(fs); }}
                disabled={isFormatting}
                className={`py-1 text-xs font-bold border transition-all ${
                  fileSystem === fs 
                    ? 'bg-[#ffcc00] text-black border-[#ffcc00]' 
                    : 'bg-black text-[var(--text-muted)] border-gray-800 hover:border-[#ffcc00]/40'
                }`}
              >
                {fs}
              </button>
            ))}
          </div>

          <span className="text-[8px] text-[var(--text-muted)] mt-1 block">
            {fileSystem === 'FAT32' ? 'FAT32: Compatibilidade retro máxima para leitores analógicos.' : 'DeepFS: Sistema de ficheiros otimizado que maximiza ganhos na Matrix.'}
          </span>
        </div>

        {/* Section 3: Formatting Engine Display */}
        <div className="bg-black border-2 border-gray-800 p-3 mt-2 flex flex-col justify-between relative">
          
          <div className="flex items-center justify-between text-[9px] mb-1 text-[var(--text-muted)]">
            <span>STATUS DE ALOCAÇÃO</span>
            <span>{progress}%</span>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-[#111] h-3 border border-[#ffcc00]/30 overflow-hidden mb-2">
            <div 
              className={`h-full transition-all duration-300 ${
                progress === 100 ? 'bg-[#00ff88]' : 'bg-[#ffcc00] animate-pulse'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Mutable Status Logs */}
          <div className="text-[10px] text-white font-mono bg-[#050505] p-1.5 border border-gray-900 min-h-[28px] flex items-center">
            {statusLog}
          </div>

        </div>

        {/* Start Button */}
        <div className="mt-3">
          {progress === 100 ? (
            <div className="w-full py-2 bg-[#00ff88]/10 border border-[#00ff88] text-center text-xs font-bold text-[#00ff88] flex items-center justify-center gap-1">
              <CheckCircle size={14} /> MÍDIA FORMATADA COM SUCESSO
            </div>
          ) : (
            <button
              onClick={handleStartFormat}
              disabled={isFormatting}
              className="w-full py-2.5 bg-[#ffcc00] hover:bg-[#ffdd33] text-black font-extrabold text-xs tracking-wider transition-colors disabled:opacity-40 flex items-center justify-center gap-1.5"
            >
              {isFormatting ? (
                <>
                  <RefreshCw size={12} className="animate-spin" />
                  <span>PROCESSANDO SETORES...</span>
                </>
              ) : (
                <>
                  <Trash2 size={12} />
                  <span>INICIAR FORMATAÇÃO DE BAIXO NÍVEL</span>
                </>
              )}
            </button>
          )}
        </div>

      </div>

      {/* Footer Info */}
      <div className="mt-2 text-[8px] text-[var(--text-muted)] flex justify-between">
        <span>DEV: {targetDevice.toUpperCase()}</span>
        <span>FS: {fileSystem}</span>
      </div>

    </div>
  );
};
