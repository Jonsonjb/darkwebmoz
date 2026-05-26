import React, { useState } from 'react';
import { VirtualFile } from '../../types';
import { playSound } from '../../utils/sound';
import { 
  Folder, 
  FileText, 
  FileCode, 
  HardDrive, 
  CornerUpLeft, 
  Play, 
  Trash2,
  Terminal
} from 'lucide-react';

interface KuvonaExplorerProps {
  virtualFiles: VirtualFile[];
  deleteVirtualFile: (id: string) => void;
  addP2pItem: (payload: string) => void;
  addAchievement: (id: string) => void;
}

export const KuvonaExplorer: React.FC<KuvonaExplorerProps> = ({
  virtualFiles,
  deleteVirtualFile,
  addP2pItem,
  addAchievement
}) => {
  const [currentDrive, setCurrentDrive] = useState<'C' | 'D'>('C');
  const [currentPath, setCurrentPath] = useState<string>('C:/KUVONA_OS');
  const [selectedFile, setSelectedFile] = useState<VirtualFile | null>(null);

  // Built-in fixed files
  const builtInFiles: VirtualFile[] = [
    {
      id: 'sys_1',
      name: 'kernel_mzn.sys',
      path: 'C:/KUVONA_OS',
      type: 'file',
      size: '1.2 MB',
      content: 'BINÁRIO CRÍTICO DO SISTEMA // KUVONA_OS\n\nEste arquivo ofusca o barramento de memória da CPU Z80 para evitar leitura de registradores em tempo real. Não pode ser excluído.'
    },
    {
      id: 'sys_2',
      name: 'manifesto_do_tio.txt',
      path: 'C:/KUVONA_OS',
      type: 'file',
      size: '14 KB',
      content: 'O MANIFESTO DA LARGURA DE BANDA // POR TIO DE MATOLA\n\n"A internet não é um luxo, é um campo de batalha. Enquanto as corporações estrangulam nossos pacotes com taxas invisíveis, nós construímos nossa própria Matrix nas sombras das subestações..."'
    },
    {
      id: 'sys_3',
      name: 'root_bypass_script.sh',
      path: 'C:/KUVONA_OS',
      type: 'executable',
      size: '45 KB',
      content: '#!/bin/bash\n# Script de Injeção Direta\n\necho "Descriptografando chaves mestras..."\nexport KEY_KUVONA_ROOT_BYPASS=true',
      executableAction: 'KEY_KUVONA_ROOT_BYPASS'
    },
    {
      id: 'sys_4',
      name: 'senha_secreta_banco.txt',
      path: 'D:/P2P_VAULT',
      type: 'file',
      size: '2 KB',
      content: 'VAZAMENTO DE DADOS FINANCEIROS // CONFIDENCIAL\n\nO *hash* de acesso aos servidores de liquidação interbancária é: [BANCO_LEAK_SHADOW_HASH]. Copie e utilize no Mapa de Guerra ou anuncie no P2P Syndicate.'
    }
  ];

  const allFiles = [...builtInFiles, ...virtualFiles];

  // Filter files by current Path
  const currentDirectoryFiles = allFiles.filter(f => f.path === currentPath);

  const handleNavigateDrive = (drive: 'C' | 'D') => {
    playSound('click');
    setCurrentDrive(drive);
    if (drive === 'C') {
      setCurrentPath('C:/KUVONA_OS');
    } else {
      setCurrentPath('D:/P2P_VAULT');
    }
    setSelectedFile(null);
  };

  const handleExecuteFile = (file: VirtualFile) => {
    if (file.type !== 'executable' && !file.executableAction) return;

    playSound('mamba');
    addAchievement('explorer_executor');

    if (file.executableAction) {
      // Add key directly to P2P inventory
      addP2pItem(file.executableAction);
      alert(`/// EXECUÇÃO CONCLUÍDA /// O script "${file.name}" injetou com sucesso o payload [${file.executableAction}] no seu Cofre P2P!`);
    } else {
      alert(`/// EXECUÇÃO CONCLUÍDA /// O script "${file.name}" rodou com sucesso nos registradores locais.`);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Folder className="text-[#00ff88]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ff88]">KUVONA FILE EXPLORER // DISCO VIRTUAL</div>
          <div className="text-[9px] text-[var(--text-muted)]">Navegador de Arquivos, Vazamentos e Scripts Executáveis</div>
        </div>
      </div>

      {/* Drive Selector Bar */}
      <div className="flex gap-2 mb-3">
        <button
          onClick={() => handleNavigateDrive('C')}
          className={`flex-1 p-2 border flex items-center gap-2 transition-all cursor-pointer ${
            currentDrive === 'C' 
              ? 'bg-[#00ff88]/20 border-[#00ff88]' 
              : 'bg-black/60 border-[var(--border-color)]/20 hover:border-[#00ff88]'
          }`}
        >
          <HardDrive size={16} className="text-[#00ff88]" />
          <div className="text-left">
            <div className="text-xs font-bold text-[var(--text-main)]">C:\KUVONA_OS</div>
            <div className="text-[8px] text-[var(--text-muted)]">Disco de Sistema Principal</div>
          </div>
        </button>

        <button
          onClick={() => handleNavigateDrive('D')}
          className={`flex-1 p-2 border flex items-center gap-2 transition-all cursor-pointer ${
            currentDrive === 'D' 
              ? 'bg-[#ff8800]/20 border-[#ff8800]' 
              : 'bg-black/60 border-[var(--border-color)]/20 hover:border-[#ff8800]'
          }`}
        >
          <HardDrive size={16} className="text-[#ff8800]" />
          <div className="text-left">
            <div className="text-xs font-bold text-[var(--text-main)]">D:\P2P_VAULT</div>
            <div className="text-[8px] text-[var(--text-muted)]">Cofre de Arquivos e Downloads</div>
          </div>
        </button>
      </div>

      {/* Address / Path Telemetry */}
      <div className="bg-[#050505] border border-[var(--border-color)]/30 px-2 py-1 mb-3 flex items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-1 overflow-hidden">
          <span className="text-[var(--text-muted)] font-bold">Caminho:</span>
          <span className="text-[#00ff88] font-bold truncate">{currentPath}</span>
        </div>

        <button
          onClick={() => {
            playSound('click');
            // Go up to root if in subdirectory
            if (currentPath.includes('/')) {
              const parts = currentPath.split('/');
              parts.pop();
              setCurrentPath(parts.join('/') || `${currentDrive}:/`);
              setSelectedFile(null);
            }
          }}
          disabled={!currentPath.includes('/')}
          className="text-[var(--text-muted)] hover:text-[var(--text-main)] disabled:opacity-30 transition-colors"
        >
          <CornerUpLeft size={14} />
        </button>
      </div>

      {/* Primary Workspace: File List vs Preview Viewport */}
      <div className="flex-1 flex flex-col md:flex-row gap-3 overflow-hidden">
        
        {/* Left Side: Directory Grid / List */}
        <div className="flex-1 bg-[#050105] border border-[var(--border-color)]/20 p-2 overflow-y-auto">
          <div className="text-[9px] text-[var(--text-muted)] font-bold mb-2">
            // CONTEÚDO DO DIRETÓRIO:
          </div>

          <div className="grid grid-cols-1 gap-1 pr-1">
            {currentDirectoryFiles.map((file) => {
              const isSelected = selectedFile?.id === file.id;

              let icon = <FileText size={14} className="text-[var(--text-main)]" />;
              if (file.type === 'executable') icon = <FileCode size={14} className="text-[#ff00ff]" />;

              return (
                <button
                  key={file.id}
                  onClick={() => {
                    playSound('click');
                    setSelectedFile(file);
                  }}
                  className={`p-2 border text-left flex items-center justify-between transition-colors cursor-pointer ${
                    isSelected 
                      ? 'bg-[var(--text-main)]/20 border-[var(--text-main)] text-white' 
                      : 'bg-black border-[var(--border-color)]/10 hover:border-[var(--text-main)]/40 text-[var(--text-main)]'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    {icon}
                    <span className="text-xs font-bold truncate">{file.name}</span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[9px] text-[var(--text-muted)] font-mono">{file.size}</span>
                    
                    {file.type === 'executable' && (
                      <span className="text-[8px] bg-[#ff00ff]/20 text-[#ffb3ff] px-1 border border-[#ff00ff]/30 font-bold animate-pulse">
                        SH
                      </span>
                    )}
                  </div>
                </button>
              );
            })}

            {currentDirectoryFiles.length === 0 && (
              <div className="text-center py-8 text-[var(--text-muted)] text-xs italic">
                O diretório está vazio. Baixe arquivos de vazamento no Underground_IRC_Chat.
              </div>
            )}
          </div>
        </div>

        {/* Right Side: File Previewer */}
        <div className="w-full md:w-64 bg-[#080808] border border-[var(--border-color)]/30 p-2.5 flex flex-col justify-between overflow-y-auto">
          
          {selectedFile ? (
            <div className="flex-1 flex flex-col justify-between">
              <div>
                
                {/* Specs Header */}
                <div className="border-b border-[var(--border-color)]/20 pb-2 mb-2">
                  <div className="text-xs font-bold text-[var(--text-main)] truncate">
                    {selectedFile.name}
                  </div>
                  <div className="text-[9px] text-[var(--text-muted)] font-mono">
                    TIPO: {selectedFile.type.toUpperCase()} // TAMANHO: {selectedFile.size}
                  </div>
                </div>

                {/* Content Box */}
                <div className="bg-black p-2 border border-[var(--border-color)]/10 font-mono text-[10px] text-[#00ff88] whitespace-pre-wrap select-all max-h-48 overflow-y-auto">
                  {selectedFile.content || '// O arquivo não possui codificação de texto legível.'}
                </div>

              </div>

              {/* Toolbar Actions */}
              <div className="mt-4 pt-2 border-t border-[var(--border-color)]/20 flex flex-col gap-1.5">
                
                {selectedFile.type === 'executable' || selectedFile.executableAction ? (
                  <button
                    onClick={() => handleExecuteFile(selectedFile)}
                    className="w-full py-1.5 bg-[#ff00ff] hover:bg-[#ff33ff] text-black font-extrabold text-xs tracking-wider flex items-center justify-center gap-1 cursor-pointer transition-colors"
                  >
                    <Play size={12} /> EXECUTAR SCRIPT
                  </button>
                ) : null}

                {/* Delete button (Only for custom Virtual Files downloaded from Chat) */}
                {!builtInFiles.some(b => b.id === selectedFile.id) && (
                  <button
                    onClick={() => {
                      playSound('error');
                      deleteVirtualFile(selectedFile.id);
                      setSelectedFile(null);
                    }}
                    className="w-full py-1 bg-black border border-[var(--alert-color)] text-[var(--alert-color)] hover:bg-[var(--alert-color)] hover:text-black font-bold text-[10px] transition-colors flex items-center justify-center gap-1"
                  >
                    <Trash2 size={10} /> Excluir Arquivo
                  </button>
                )}

              </div>

            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center text-[var(--text-muted)] py-8">
              <Terminal size={28} className="opacity-20 mb-2" />
              <div className="text-xs">Nenhum Arquivo Inspecionado</div>
              <div className="text-[9px] mt-1 max-w-[180px]">
                Selecione um arquivo no painel ao lado para ler seu conteúdo e acionar rotinas de *shell*.
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 font-mono flex justify-between">
        <span>SISTEMA DE ARQUIVOS: KUVONA_FAT32</span>
        <span>CLUSTER_SIZE: 4KB</span>
      </div>

    </div>
  );
};
