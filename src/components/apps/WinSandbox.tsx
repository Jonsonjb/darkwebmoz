import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { notify } from '../../utils/notify';
import { 
  Smartphone, 
  UploadCloud, 
  ShieldCheck, 
  Layers, 
  CheckCircle,
  FileCode
} from 'lucide-react';

interface WinSandboxProps {
  setMeticais: React.Dispatch<React.SetStateAction<number>>;
  addAchievement: (id: string) => void;
}

interface EmulatedApp {
  id: string;
  name: string;
  type: 'android' | 'ios';
  size: string;
  installedAt: string;
}

export const WinSandbox: React.FC<WinSandboxProps> = ({
  setMeticais,
  addAchievement
}) => {
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isInstalling, setIsInstalling] = useState<boolean>(false);
  const [installProgress, setInstallProgress] = useState<number>(0);
  const [installLogs, setInstallLogs] = useState<string[]>([]);
  
  // Lista de apps emuladas
  const [installedApps, setInstalledApps] = useState<EmulatedApp[]>([
    {
      id: 'app_1',
      name: 'Kuvona_Mamba_Scanner.apk',
      type: 'android',
      size: '14.2 MB',
      installedAt: '10:15'
    },
    {
      id: 'app_2',
      name: 'MatapaCrypt_Relay.ipa',
      type: 'ios',
      size: '28.4 MB',
      installedAt: '11:30'
    }
  ]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDragging) setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (isInstalling) return;

    const files = e.dataTransfer.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const fileName = file.name;
    const extension = fileName.substring(fileName.lastIndexOf('.')).toLowerCase();

    // Triagem rigorosa de formato
    if (extension === '.apk') {
      startAndroidInstallation(file);
    } else if (extension === '.ipa') {
      startIosInstallation(file);
    } else {
      playSound('error');
      notify(`O formato "${extension}" é inválido. Arraste apenas pacotes .apk (Android) ou .ipa (iOS).`, 'error', 'FORMATO NÃO SUPORTADO');
    }
  };

  const startAndroidInstallation = (file: File) => {
    playSound('boot');
    setIsInstalling(true);
    setInstallProgress(0);

    const sizeStr = `${(file.size / (1024 * 1024)).toFixed(1)} MB`;

    setInstallLogs([
      `[+] Emulando ambiente Android para o pacote: ${file.name}`,
      `[+] Tamanho do ficheiro: ${sizeStr}`,
      `[+] Inicializando varredura de segurança contra malware na máquina...`
    ]);

    const interval = setInterval(() => {
      setInstallProgress(prev => {
        const next = prev + 20;
        playSound('click');

        if (next === 40) {
          setInstallLogs(l => [...l, `[+] Analisando o manifesto: AndroidManifest.xml...`]);
        } else if (next === 60) {
          setInstallLogs(l => [...l, `[+] Otimizando a alocação de memória na Dalvik/ART...`]);
        } else if (next === 80) {
          setInstallLogs(l => [...l, `[+] Varredura concluída: 0 ameaças de malware detectadas.`]);
        }

        if (next >= 100) {
          clearInterval(interval);
          
          setTimeout(() => {
            playSound('success');
            setIsInstalling(false);

            // Recompensa
            setMeticais(m => m + 3500);
            addAchievement('virtual_pc_master');

            setInstalledApps(prevApps => [
              {
                id: `apk_${Date.now()}`,
                name: file.name,
                type: 'android',
                size: sizeStr,
                installedAt: new Date().toLocaleTimeString('pt-MZ', { hour: '2-digit', minute: '2-digit' })
              },
              ...prevApps
            ]);

            notify(`A aplicação Android "${file.name}" foi emulada e instalada com sucesso no ecossistema!`, 'success', 'INSTALAÇÃO CONCLUÍDA');
          }, 500);

          return 100;
        }

        return next;
      });
    }, 600);
  };

  const startIosInstallation = (file: File) => {
    playSound('boot');
    setIsInstalling(true);
    setInstallProgress(0);

    const sizeStr = `${(file.size / (1024 * 1024)).toFixed(1)} MB`;

    setInstallLogs([
      `[+] Emulando hipervisor iOS da Apple para o pacote: ${file.name}`,
      `[+] Tamanho do ficheiro: ${sizeStr}`,
      `[+] Validando a assinatura digital e os certificados de provisionamento...`
    ]);

    const interval = setInterval(() => {
      setInstallProgress(prev => {
        const next = prev + 20;
        playSound('click');

        if (next === 40) {
          setInstallLogs(l => [...l, `[+] Decodificando o binário Mach-O com as chaves locais...`]);
        } else if (next === 60) {
          setInstallLogs(l => [...l, `[+] Assinatura verificada: Certificado KUVONA_ENTERPRISE_ROOT.`]);
        } else if (next === 80) {
          setInstallLogs(l => [...l, `[+] Injetando as permissões de sandbox no ecossistema...`]);
        }

        if (next >= 100) {
          clearInterval(interval);
          
          setTimeout(() => {
            playSound('success');
            setIsInstalling(false);

            // Recompensa
            setMeticais(m => m + 4500);
            addAchievement('virtual_pc_master');

            setInstalledApps(prevApps => [
              {
                id: `ipa_${Date.now()}`,
                name: file.name,
                type: 'ios',
                size: sizeStr,
                installedAt: new Date().toLocaleTimeString('pt-MZ', { hour: '2-digit', minute: '2-digit' })
              },
              ...prevApps
            ]);

            notify(`O pacote iOS "${file.name}" teve a sua assinatura validada e foi acoplado com perfeição!`, 'success', 'ASSINATURA APROVADA');
          }, 500);

          return 100;
        }

        return next;
      });
    }, 600);
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none font-mono">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Smartphone className="text-[#00ff88]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ff88]">SANDBOX DE EMULAÇÃO MÓVEL // WIN_SANDBOX</div>
          <div className="text-[9px] text-[var(--text-muted)]">Instalação de Apps via Drag-and-Drop: Suporte a .apk (Android) e .ipa (iOS)</div>
        </div>
      </div>

      {/* Main Split Content */}
      <div className="flex-1 flex flex-col md:flex-row gap-3 overflow-hidden">
        
        {/* Left Side: Physical Drag-and-Drop Dropzone */}
        <div 
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`flex-1 border-2 border-dashed rounded-lg p-4 flex flex-col items-center justify-center text-center transition-all relative ${
            isDragging 
              ? 'bg-[#00ff88]/20 border-[#00ff88] scale-105' 
              : 'bg-[#020502] border-[#00ff88]/40 hover:border-[#00ff88]'
          }`}
        >
          
          <div className="w-16 h-16 bg-[#001a0e] border border-[#00ff88] rounded-full flex items-center justify-center text-[#00ff88] mb-3 animate-bounce">
            <UploadCloud size={32} />
          </div>

          <div className="text-xs font-bold text-white mb-1">
            ARRASTE E SOLTE O FICHEIRO AQUI
          </div>

          <p className="text-[10px] text-[var(--text-muted)] max-w-xs leading-relaxed mb-4">
            Pegue um arquivo do seu <strong>computador real</strong> (.apk ou .ipa) e solte-o nesta área para emular o ambiente móvel no ecossistema.
          </p>

          <div className="flex items-center gap-2">
            <span className="text-[9px] bg-[#004e98] text-white px-2 py-0.5 rounded font-sans font-bold">
              .APK (Android)
            </span>
            <span className="text-[9px] bg-[#ff00ff] text-black px-2 py-0.5 rounded font-sans font-bold">
              .IPA (iOS Apple)
            </span>
          </div>

          {/* Drag Overlay visual indicator */}
          {isDragging && (
            <div className="absolute inset-0 bg-[#00ff88]/10 flex items-center justify-center text-xs font-bold text-[#00ff88] pointer-events-none">
              SOLTE PARA INICIAR A TRIAGEM...
            </div>
          )}

        </div>

        {/* Right Side: Installation Console & Installed Inventory */}
        <div className="w-full md:w-64 flex flex-col justify-between gap-3">
          
          {/* Active Installation Telemetry Display */}
          <div className="bg-[#010502] border border-[#00ff88]/30 p-2.5 flex flex-col justify-between relative min-h-[140px]">
            
            <div className="text-[9px] text-[var(--text-muted)] font-bold mb-1 flex items-center justify-between">
              <span>ESTADO DO HIPERVISOR</span>
              <span className={isInstalling ? "text-[#00ff88] animate-pulse" : "text-gray-500"}>
                {isInstalling ? 'EMULANDO' : 'OCIOSO'}
              </span>
            </div>

            {/* Console Log Area */}
            <div className="flex-1 bg-black border border-[#00ff88]/10 p-1.5 font-mono text-[9px] text-[#00ff88] overflow-y-auto space-y-0.5">
              {installLogs.map((log, idx) => (
                <div key={idx} className={log.includes('concluída') || log.includes('verificada') ? 'text-white font-bold' : ''}>
                  {log}
                </div>
              ))}

              {installLogs.length === 0 && (
                <div className="text-gray-600 italic text-center py-6">
                  A aguardar o envio de ficheiros.
                </div>
              )}
            </div>

            {/* Progress bar */}
            {isInstalling && (
              <div className="mt-2">
                <div className="flex justify-between text-[8px] text-[#00ff88] mb-0.5 font-mono">
                  <span>PROGRESSO DA INSTALAÇÃO</span>
                  <span>{installProgress}%</span>
                </div>
                <div className="w-full bg-[#111] h-1.5 border border-[#00ff88]/20 overflow-hidden">
                  <div className="h-full bg-[#00ff88] transition-all duration-300" style={{ width: `${installProgress}%` }} />
                </div>
              </div>
            )}

          </div>

          {/* Installed Apps Inventory */}
          <div className="flex-1 flex flex-col overflow-hidden bg-black border border-[#00ff88]/20 p-2">
            <span className="text-[9px] text-[var(--text-muted)] font-bold block mb-1.5">
              // APLICAÇÕES EMULADAS ATIVAS:
            </span>

            <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
              {installedApps.map((app) => (
                <div key={app.id} className="bg-[#050505] p-2 border border-gray-900 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 truncate">
                    <FileCode size={12} className={app.type === 'android' ? 'text-[#00ff88]' : 'text-[#ff00ff]'} />
                    <div className="flex flex-col truncate">
                      <span className="text-xs font-bold text-white truncate">{app.name}</span>
                      <span className="text-[8px] text-[var(--text-muted)]">Tamanho: {app.size}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <span className={`px-1 py-0.2 text-[8px] font-bold uppercase rounded-sm ${
                      app.type === 'android' ? 'bg-[#001a0e] text-[#00ff88]' : 'bg-[#1a001a] text-[#ff00ff]'
                    }`}>
                      {app.type}
                    </span>
                    <CheckCircle size={10} className="text-[#00ff88]" />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Footer Info */}
      <div className="mt-2 text-[8px] text-[var(--text-muted)] flex justify-between">
        <span className="flex items-center gap-1">
          <Layers size={8} /> KUVONA_MOBILE_HYPERVISOR
        </span>
        <span className="flex items-center gap-1">
          <ShieldCheck size={8} className="text-[#00ff88]" /> SANDBOX: ISOLATED
        </span>
      </div>

    </div>
  );
};
