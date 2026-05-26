import React, { useState, useEffect } from 'react';
import { RemoteTask, InstalledProgram } from '../../types';
import { playSound } from '../../utils/sound';
import { 
  FileCode, 
  Cpu, 
  Play, 
  Clock, 
  FolderPlus,
  Terminal,
  Server
} from 'lucide-react';

interface RemoteRigProps {
  meticais: number;
  setMeticais: React.Dispatch<React.SetStateAction<number>>;
  p2pInventory: string[];
  addP2pItem: (payload: string) => void;
  addAchievement: (id: string) => void;
}

export const RemoteRig: React.FC<RemoteRigProps> = ({
  setMeticais,
  p2pInventory,
  addP2pItem,
  addAchievement
}) => {
  const [activeTab, setActiveTab] = useState<'tasks' | 'install'>('tasks');
  
  // Programs Installed on the Simulated Rig
  const [installedPrograms, setInstalledPrograms] = useState<InstalledProgram[]>([
    { id: 'base_shell', name: 'Kuvona_Core_Shell', installedAt: Date.now(), icon: 'Terminal' }
  ]);

  // Tasks catalog
  const tasksCatalog: RemoteTask[] = [
    {
      id: 'task_1',
      name: 'Auditoria de Rede Pública',
      programRequired: 'base_shell',
      durationSeconds: 12,
      rewardMzn: 450,
      description: 'Varre os relés da operadora procurando pacotes TCP soltos.'
    },
    {
      id: 'task_2',
      name: 'Descriptografar SCADA EDM',
      programRequired: 'EDM_ROOT_ACCESS_2026',
      durationSeconds: 25,
      rewardMzn: 1500,
      description: 'Requer a Conta Admin da EDM vendida no P2P para processar as plantas.'
    },
    {
      id: 'task_3',
      name: 'Injeção de Exploit em Câmeras',
      programRequired: 'PAYLOAD_CHAPA_CAM_OFF',
      durationSeconds: 18,
      rewardMzn: 2800,
      description: 'Injeta rotinas de loop infinito nos feeds das câmeras de Maputo.'
    },
    {
      id: 'task_4',
      name: 'Mineração Sincronizada UEM',
      programRequired: 'uem_livre_2026',
      durationSeconds: 40,
      rewardMzn: 5000,
      description: 'Utiliza os laboratórios da UEM como zumbis para processar hashes.'
    },
    {
      id: 'task_5',
      name: 'Roteamento Clandestino de Chaves',
      programRequired: 'MUNICIPAL_ROOT_KEY_MZ',
      durationSeconds: 30,
      rewardMzn: 4200,
      rewardItem: 'KEY_MUNICIPAL_BYPASS',
      description: 'Gera uma nova chave mestre que pode ser usada no Mapa de Guerra.'
    },
    {
      id: 'task_6',
      name: 'Mineração Idle via TikTok Streams',
      programRequired: 'TIKTOK_VERIFIED_1M_ACCESS',
      durationSeconds: 35,
      rewardMzn: 6500,
      description: 'Utiliza a conta verificada de 1M no TikTok para rodar streams de NPCs minerando MZN.'
    },
    {
      id: 'task_7',
      name: 'Auditoria de Código-Fonte Estatal',
      programRequired: 'GOV_SITE_SOURCE_CODE_LEAK',
      durationSeconds: 45,
      rewardMzn: 9200,
      description: 'Analisa o código-fonte de portais estatais buscando brechas de injeção de pacotes.'
    },
    {
      id: 'task_8',
      name: 'Interceptação de Sinal de WhatsApp',
      programRequired: 'WHATSAPP_CLONE_SESSION_OK',
      durationSeconds: 20,
      rewardMzn: 3800,
      description: 'Monitora os grupos de WhatsApp clonado em busca de chaves mestras e relés P2P.'
    }
  ];

  // Active Task Execution tracking
  const [activeTasks, setActiveTasks] = useState<{
    [taskId: string]: {
      startTime: number;
      duration: number;
      progress: number; // 0 to 100
      completed: boolean;
    };
  }>({});

  const [installInput, setInstallInput] = useState('');

  // Execution Loop
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      setActiveTasks(prev => {
        let updated = false;
        const next = { ...prev };

        Object.keys(next).forEach(taskId => {
          const t = next[taskId];
          if (!t.completed) {
            updated = true;
            const elapsed = (now - t.startTime) / 1000;
            const prog = Math.min(100, (elapsed / t.duration) * 100);

            if (prog >= 100) {
              // Task finished!
              t.progress = 100;
              t.completed = true;

              // Give rewards
              const catalogItem = tasksCatalog.find(c => c.id === taskId);
              if (catalogItem) {
                playSound('success');
                setMeticais(m => m + catalogItem.rewardMzn);
                if (catalogItem.rewardItem) {
                  addP2pItem(catalogItem.rewardItem);
                }
                addAchievement('remote_rig_task_done');
              }
            } else {
              t.progress = prog;
            }
          }
        });

        return updated ? next : prev;
      });
    }, 500);

    return () => clearInterval(interval);
  }, [setMeticais, addP2pItem, addAchievement]);

  const startTask = (task: RemoteTask) => {
    // Verify if required program is installed
    const hasProgram = installedPrograms.some(p => p.id === task.programRequired);
    if (!hasProgram) {
      playSound('error');
      alert(`Erro: Esta tarefa requer a instalação prévia do programa/payload "${task.programRequired}" no seu Remote_Rig_OS.`);
      return;
    }

    playSound('boot');
    setActiveTasks(prev => ({
      ...prev,
      [task.id]: {
        startTime: Date.now(),
        duration: task.durationSeconds,
        progress: 0,
        completed: false
      }
    }));
  };

  const handleInstallProgram = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = installInput.trim();
    if (!payload) return;

    // Check if the user owns this payload in their P2P inventory
    if (!p2pInventory.includes(payload)) {
      playSound('error');
      alert("Acesso Negado: Você não possui esta credencial ou programa no seu Cofre P2P. Adquira no P2P Syndicate primeiro!");
      return;
    }

    // Check if already installed
    if (installedPrograms.some(p => p.id === payload)) {
      playSound('error');
      alert("Este programa/payload já está instalado no seu Remote_Rig_OS!");
      return;
    }

    playSound('success');
    setInstalledPrograms(prev => [
      ...prev,
      {
        id: payload,
        name: `Payload_${payload.substring(0, 12)}`,
        installedAt: Date.now(),
        icon: 'FileCode'
      }
    ]);
    addAchievement('remote_rig_installer');
    setInstallInput('');
    setActiveTab('tasks');
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Server className="text-[#00ff88]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ff88]">SIMULADOR DE COMPUTADOR // REMOTE_RIG_OS</div>
          <div className="text-[9px] text-[var(--text-muted)]">Instalação de Programas P2P e Execução de Tarefas Autônomas</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-3">
        <button
          onClick={() => { playSound('click'); setActiveTab('tasks'); }}
          className={`flex-1 py-1 text-xs font-bold border transition-colors cursor-pointer ${
            activeTab === 'tasks' 
              ? 'bg-[#00ff88] text-black border-[#00ff88]' 
              : 'bg-black text-[var(--text-muted)] border-[var(--border-color)]/30 hover:text-[var(--text-main)]'
          }`}
        >
          Central de Tarefas
        </button>

        <button
          onClick={() => { playSound('click'); setActiveTab('install'); }}
          className={`flex-1 py-1 text-xs font-bold border transition-colors cursor-pointer ${
            activeTab === 'install' 
              ? 'bg-[#00ff88] text-black border-[#00ff88]' 
              : 'bg-black text-[var(--text-muted)] border-[var(--border-color)]/30 hover:text-[var(--text-main)]'
          }`}
        >
          Instalar Programas P2P ({installedPrograms.length})
        </button>
      </div>

      {/* Tab 1: Tasks Central */}
      {activeTab === 'tasks' && (
        <div className="flex-1 flex flex-col overflow-hidden">
          
          <div className="flex items-center gap-2 bg-[#001a0e] border border-[#00ff88]/40 p-1.5 mb-2.5 text-[9px] text-[#00ff88]">
            <Cpu size={14} className="shrink-0" />
            <span>As tarefas rodam em segundo plano nos zumbis do sistema. Permite ganhos passivos estendidos.</span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {tasksCatalog.map((task) => {
              const activeState = activeTasks[task.id];
              const isInstalled = installedPrograms.some(p => p.id === task.programRequired);

              return (
                <div 
                  key={task.id}
                  className={`border p-2.5 flex flex-col justify-between transition-all ${
                    activeState && !activeState.completed
                      ? 'bg-[#001a0e] border-[#00ff88]' 
                      : 'bg-black/60 border-[var(--border-color)]/20 hover:border-[#00ff88]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <div className="text-xs font-bold text-[var(--text-main)] flex items-center gap-1.5">
                        <span>{task.name}</span>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-extrabold text-[#00ff88]">
                          +{task.rewardMzn.toLocaleString()} MZN
                        </span>
                      </div>
                    </div>

                    <div className="text-[10px] text-[var(--text-muted)] mb-2">
                      {task.description}
                    </div>

                    {/* Program/Payload Required notice */}
                    <div className="flex items-center justify-between text-[9px] bg-[#050505] p-1 border border-[var(--border-color)]/10 mb-2">
                      <span className="text-[var(--text-muted)]">Requer Programa:</span>
                      <code className={`font-mono font-bold ${isInstalled ? 'text-[#00ff88]' : 'text-[var(--alert-color)]'}`}>
                        {task.programRequired} {isInstalled ? '✓' : '✗'}
                      </code>
                    </div>

                    {/* Execution tracking bar */}
                    {activeState && (
                      <div className="mb-2">
                        <div className="flex justify-between text-[8px] text-[var(--text-muted)] mb-0.5 font-mono">
                          <span>{activeState.completed ? 'TAREFA CONCLUÍDA' : 'PROCESSANDO...'}</span>
                          <span>{Math.floor(activeState.progress)}%</span>
                        </div>
                        <div className="w-full bg-[#111] h-1.5 border border-[#00ff88]/30 overflow-hidden">
                          <div 
                            className={`h-full ${activeState.completed ? 'bg-[#00ff88]' : 'bg-[#00ff88] animate-pulse'} transition-all duration-300`} 
                            style={{ width: `${activeState.progress}%` }} 
                          />
                        </div>
                      </div>
                    )}

                  </div>

                  {/* Trigger Actions */}
                  <div className="flex items-center justify-between pt-1 border-t border-[var(--border-color)]/10 text-[9px]">
                    <span className="text-[var(--text-muted)] flex items-center gap-1">
                      <Clock size={9} /> Duração: {task.durationSeconds}s
                    </span>

                    {activeState?.completed ? (
                      <button
                        onClick={() => startTask(task)}
                        className="px-2 py-0.5 bg-black border border-[#00ff88] text-[9px] text-[#00ff88] hover:bg-[#00ff88] hover:text-black transition-colors"
                      >
                        Repetir Tarefa
                      </button>
                    ) : activeState ? (
                      <span className="text-[9px] text-[#00ff88] font-bold animate-pulse flex items-center gap-0.5">
                        <Play size={8} /> EXECUTANDO
                      </span>
                    ) : (
                      <button
                        onClick={() => startTask(task)}
                        className="px-3 py-1 bg-[#00ff88]/20 border border-[#00ff88] text-[#00ff88] hover:bg-[#00ff88] hover:text-black font-bold text-xs transition-colors"
                      >
                        Iniciar Tarefa
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* Tab 2: Install programs sold in P2P */}
      {activeTab === 'install' && (
        <div className="flex-1 flex flex-col overflow-hidden">
          
          <form onSubmit={handleInstallProgram} className="bg-[#080808] border border-[#00ff88]/30 p-3 mb-3">
            <div className="text-[10px] text-[var(--text-muted)] mb-2 font-bold flex items-center gap-1">
              <FolderPlus size={12} className="text-[#00ff88]" />
              INSTALADOR DE PACOTES P2P
            </div>

            <div className="flex gap-1.5">
              <input
                type="text"
                value={installInput}
                onChange={(e) => setInstallInput(e.target.value)}
                placeholder="Cole a Senha ou Payload exato do Cofre P2P..."
                className="flex-1 bg-black border border-[#00ff88]/40 px-2 py-1.5 text-xs text-[#00ff88] font-mono outline-none focus:border-[#00ff88]"
              />
              
              <button
                type="submit"
                className="px-3 bg-[#00ff88] hover:bg-[#33ff99] text-black font-extrabold text-xs cursor-pointer transition-colors"
              >
                INSTALAR
              </button>
            </div>

            <div className="text-[8px] text-[var(--text-muted)] mt-1">
              *A instalação injeta os binários no disco virtual, habilitando novas tarefas de automação.
            </div>
          </form>

          {/* Installed List */}
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="text-[10px] text-[var(--text-muted)] mb-1.5 font-bold">
              // PROGRAMAS ATUALMENTE INSTALADOS NO RIG:
            </div>

            <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
              {installedPrograms.map((prog) => (
                <div key={prog.id} className="bg-black/80 border border-[var(--border-color)]/20 p-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-1 bg-[#001a0e] border border-[#00ff88]/30 text-[#00ff88]">
                      {prog.icon === 'Terminal' ? <Terminal size={14} /> : <FileCode size={14} />}
                    </div>

                    <div>
                      <div className="text-xs font-bold text-[var(--text-main)]">
                        {prog.name}
                      </div>
                      <div className="text-[8px] text-[var(--text-muted)] font-mono">
                        ID: {prog.id}
                      </div>
                    </div>
                  </div>

                  <span className="text-[8px] bg-[#00ff88]/10 border border-[#00ff88] text-[#00ff88] px-1 py-0.5">
                    SISTEMA ATIVO
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 text-center font-mono">
        KERNEL: KUVONA_RIG_HYPERVISOR_V1 // MEM: 100% DISPONÍVEL
      </div>

    </div>
  );
};
