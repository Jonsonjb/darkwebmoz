import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { notify } from '../../utils/notify';
import { 
  Download, 
  ExternalLink, 
  ShieldCheck, 
  Terminal, 
  Layers,
  Search
} from 'lucide-react';

interface CentralDownloadsProps {
  addAchievement: (id: string) => void;
}

interface SoftwareItem {
  name: string;
  url: string;
  desc: string;
  tag: string;
  dangerLevel: 'BAIXO' | 'MÉDIO' | 'ALTO';
  platforms: ('windows' | 'linux' | 'ios')[];
  fileType: string; // e.g. .exe, .deb, .dmg, .pdf, .txt
  directContent: string;
}

export const CentralDownloads: React.FC<CentralDownloadsProps> = ({ addAchievement }) => {
  const [activePlatform, setActivePlatform] = useState<'all' | 'windows' | 'linux' | 'ios'>('all');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const tools: SoftwareItem[] = [
    {
      name: 'Kali Linux Core',
      url: 'https://www.kali.org/',
      desc: 'O canivete suíço definitivo para testes de penetração e auditoria de segurança. Imagem nativa mínima para processadores de alta frequência.',
      tag: 'OS / PENTEST',
      dangerLevel: 'ALTO',
      platforms: ['linux', 'windows'],
      fileType: '.iso',
      directContent: 'IMAGEM DE INICIALIZAÇÃO KALI LINUX // KUVONA COMPACT\n\n# Arquivo de imagem emulado contendo scripts Nmap, Metasploit e ferramentas de varredura wireless adaptadas para a rede de Moçambique.'
    },
    {
      name: 'Wireshark Sniffer',
      url: 'https://www.wireshark.org/',
      desc: 'Analisador de pacotes de rede onisciente. Permite inspecionar cada bit que trafega nos cabos submarinos Seacom e EASSy.',
      tag: 'SNIFFER',
      dangerLevel: 'MÉDIO',
      platforms: ['windows', 'linux', 'ios'],
      fileType: '.exe',
      directContent: 'INSTALADOR WIRESHARK PACKET CAPTURE v4.2\n\n# Binário executável emulado para interceptação de tráfego Ethernet e wireless local.'
    },
    {
      name: 'Tor Browser Client',
      url: 'https://www.torproject.org/',
      desc: 'O roteamento em cebola que ofusca a sua identidade através de múltiplos relés globais. A porta de entrada para a verdadeira Deep Web.',
      tag: 'PRIVACIDADE',
      dangerLevel: 'MÉDIO',
      platforms: ['windows', 'linux', 'ios'],
      fileType: '.dmg',
      directContent: 'PACOTE DE INSTALAÇÃO TOR BROWSER // macOS & iOS\n\n# App encapsulado contendo pontes configuráveis para burlar o bloqueio de provedores locais.'
    },
    {
      name: 'Nmap Network Mapper',
      url: 'https://nmap.org/',
      desc: 'O mapeador de redes lendário. Descubra portas abertas, sistemas operacionais e vulnerabilidades em qualquer servidor remoto.',
      tag: 'SCANNER',
      dangerLevel: 'MÉDIO',
      platforms: ['linux', 'windows'],
      fileType: '.deb',
      directContent: 'PACOTE DEBIAN NMAP SCANNER // LINUX ROOT\n\n# Binário de varredura avançada com otimização de pacotes SYN stealth e sondagem UDP.'
    },
    {
      name: 'Angry IP Scanner',
      url: 'https://angryip.org/',
      desc: 'Varredor de endereços IP e portas ultrarrápido. Ideal para mapear rapidamente os dispositivos conectados à rede da sua rua.',
      tag: 'REDE',
      dangerLevel: 'BAIXO',
      platforms: ['windows', 'linux', 'ios'],
      fileType: '.exe',
      directContent: 'EXECUTÁVEL ANGRY IP SCANNER v3.9\n\n# Ferramenta leve emulada que utiliza threads múltiplas para varrer o intervalo de IPs locais.'
    },
    {
      name: 'Rufus Bootmaker',
      url: 'https://rufus.ie/',
      desc: 'Utilitário levíssimo para criar unidades USB inicializáveis. Essencial para instalar sistemas operacionais customizados nos bastidores.',
      tag: 'UTILITÁRIO',
      dangerLevel: 'BAIXO',
      platforms: ['windows'],
      fileType: '.exe',
      directContent: 'RUFUS USB FORMATTER & BOOTABLE CREATOR\n\n# O utilitário definitivo para preparar pen-drives e formatar mídias para arquiteturas Z80.'
    },
    {
      name: 'Guia de Defesa Cibernética',
      url: 'https://xposedornot.com',
      desc: 'Manual completo em PDF redigido pelos arquitetos da MZN-Matrix, detalhando a mecânica de evasão e proteção contra sniffers.',
      tag: 'LITERACIA',
      dangerLevel: 'BAIXO',
      platforms: ['windows', 'linux', 'ios'],
      fileType: '.pdf',
      directContent: '%PDF-1.4\n%KUVONA DOCUMENTATION CORE\n\n1. INTRODUÇÃO À LARGURA DE BANDA: A latência não é natural, é artificial.\n2. PROTEÇÃO DE ROTAS: Use sempre o terminal para ofuscar os relés.\n3. TERMOS: O conhecimento é a chave da liberdade cibernética.'
    },
    {
      name: 'Lista de Chaves PGP Públicas',
      url: 'https://github.com',
      desc: 'Compilação em texto simples das chaves de encriptação autorizadas para negociação no Mercado Negro e P2P Syndicate.',
      tag: 'SEGREDO',
      dangerLevel: 'BAIXO',
      platforms: ['windows', 'linux', 'ios'],
      fileType: '.txt',
      directContent: 'CHAVES PGP DO UNDERGROUND DE MOÇAMBIQUE:\n\n• O Tio de Matola: -----BEGIN PGP PUBLIC KEY BLOCK-----\n• Satoshi de Beira: -----BEGIN PGP PUBLIC KEY BLOCK-----\n• Chapa King: -----BEGIN PGP PUBLIC KEY BLOCK-----'
    },
    {
      name: 'Termux Syndicate App',
      url: 'https://termux.dev',
      desc: 'Emulador de terminal avançado para dispositivos móveis. Permite rodar pacotes Linux puros e scripts Python no bolso.',
      tag: 'MOBILE',
      dangerLevel: 'MÉDIO',
      platforms: ['ios', 'linux'],
      fileType: '.app',
      directContent: 'PACOTE DE APLICAÇÃO TERMUX MOD // iOS & ANDROID\n\n# Binário de terminal embutido que interage nativamente com o hipervisor local.'
    },
    {
      name: 'VLC Media Player',
      url: 'https://www.videolan.org/vlc/',
      desc: 'O reprodutor multimídia livre e de código aberto definitivo. Lê virtualmente qualquer formato de áudio ou vídeo sem precisar de codecs externos.',
      tag: 'MÍDIA / LIVRE',
      dangerLevel: 'BAIXO',
      platforms: ['windows', 'linux', 'ios'],
      fileType: '.exe',
      directContent: 'INSTALADOR VLC MEDIA PLAYER v3.0 // MULTIPLATAFORMA\n\n# Reprodutor de mídia ultra-leve capaz de decodificar fluxos de vídeo analógicos e streams de segurança.'
    },
    {
      name: 'Google Chrome / Chromium',
      url: 'https://www.chromium.org/',
      desc: 'O navegador web de código aberto mais rápido do mundo. Baseado na engine V8 para carregar aplicações cibernéticas pesadas de forma fluida.',
      tag: 'BROWSER',
      dangerLevel: 'BAIXO',
      platforms: ['windows', 'linux', 'ios'],
      fileType: '.exe',
      directContent: 'INSTALADOR CHROMIUM BROWSER // WEB ENGINE\n\n# Navegador de alta performance sem telemetria corporativa, ideal para rodar os simuladores do KUVONA.'
    }
  ];

  const filteredTools = tools.filter(t => {
    const matchesPlatform = activePlatform === 'all' || t.platforms.includes(activePlatform);
    const matchesQuery = t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         t.desc.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         t.tag.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesPlatform && matchesQuery;
  });

  // --- TRIGGER DIRECT PHYSICAL DOWNLOAD ---
  const handleDirectDownload = (tool: SoftwareItem) => {
    playSound('boot'); setDownloadingId(tool.name);

    setTimeout(() => {
      playSound('success'); setDownloadingId(null);
      addAchievement('localhost_downloader');

      // Generate Native HTML5 Client-Side Blob to output physical local files cleanly
      const blob = new Blob([tool.directContent], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url; link.download = `${tool.name.toLowerCase().replace(/\s+/g, '_')}${tool.fileType}`;
      
      document.body.appendChild(link); link.click(); document.body.removeChild(link);
      URL.revokeObjectURL(url);

      notify(`Download direto de "${tool.name}${tool.fileType}" concluído com sucesso! O ficheiro foi exportado para o seu computador.`, 'success', 'DOWNLOAD FINALIZADO');
    }, 1000);
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Download className="text-[#ffff00]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#ffff00]">REPOSITÓRIO DE SOFTWARE // KUVONA_HUB</div>
          <div className="text-[9px] text-[var(--text-muted)]">Download Direto de Softwares Livres para Windows, Linux e iOS/macOS</div>
        </div>
      </div>

      {/* Info notice */}
      <div className="bg-[#1a1a00] border border-[#ffff00]/40 p-2 mb-3 text-[10px] text-[#ffffb3] flex items-center gap-2">
        <ShieldCheck size={20} className="text-[#ffff00] shrink-0" />
        <div>
          <span className="font-bold">Acesso Nativo e Direto:</span> Os ficheiros listados podem ser obtidos visitando o repositório oficial ou descarregados instantaneamente para a sua máquina através do nosso gerador de pacotes local.
        </div>
      </div>

      {/* Real-time Search Input */}
      <div className="flex items-center gap-1.5 bg-black border border-[#ffff00]/40 px-2 py-1 mb-3">
        <Search size={12} className="text-[var(--text-muted)] shrink-0" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Pesquise por nome, como VLC, BROWSER, CHROME..."
          className="bg-transparent text-xs text-white outline-none border-none w-full p-0 font-mono"
        />
      </div>

      {/* Platform Filter Tabs */}
      <div className="flex gap-1 mb-3">
        {[
          { id: 'all', label: 'Todas as Plataformas' },
          { id: 'windows', label: 'Windows (.exe)' },
          { id: 'linux', label: 'Linux (.deb / .iso)' },
          { id: 'ios', label: 'macOS & iOS (.dmg / .app)' }
        ].map((p) => (
          <button
            key={p.id}
            onClick={() => { playSound('click'); setActivePlatform(p.id as 'all' | 'windows' | 'linux' | 'ios'); }}
            className={`flex-1 py-1 text-xs font-bold border transition-colors cursor-pointer ${
              activePlatform === p.id 
                ? 'bg-[#ffff00] text-black border-[#ffff00]' 
                : 'bg-black text-[var(--text-muted)] border-[var(--border-color)]/30 hover:text-[var(--text-main)]'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Tool List */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-1">
        {filteredTools.map((tool) => {
          const isDownloading = downloadingId === tool.name;

          let fileTypeBg = "bg-gray-800 text-gray-300";
          if (tool.fileType === '.exe') fileTypeBg = "bg-[#004e98] text-white";
          if (tool.fileType === '.deb' || tool.fileType === '.iso') fileTypeBg = "bg-[#ff8800] text-black";
          if (tool.fileType === '.dmg' || tool.fileType === '.app') fileTypeBg = "bg-[#ff00ff] text-black";
          if (tool.fileType === '.pdf' || tool.fileType === '.txt') fileTypeBg = "bg-[#00ff88] text-black";

          return (
            <div 
              key={tool.name}
              className="bg-black/60 border border-[var(--border-color)]/30 p-2.5 hover:border-[#ffff00]/60 transition-all group flex flex-col justify-between"
            >
              <div>
                
                {/* Header Specs */}
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5 truncate">
                    <Terminal size={12} className="text-[#ffff00] shrink-0" />
                    <span className="text-xs font-extrabold text-[var(--text-main)] group-hover:text-[#ffff00] transition-colors truncate">
                      {tool.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <span className="text-[8px] bg-black px-1 py-0.2 border border-[var(--border-color)]/30 text-[var(--text-muted)]">
                      {tool.tag}
                    </span>

                    <span className={`text-[9px] font-mono font-bold px-1.5 py-0.2 ${fileTypeBg}`}>
                      {tool.fileType}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <div className="text-[10px] text-[var(--text-muted)] leading-relaxed mb-2.5 line-clamp-2">
                  {tool.desc}
                </div>

              </div>

              {/* Download & Upstream Links */}
              <div className="flex items-center justify-between pt-1 border-t border-[var(--border-color)]/10 text-[9px]">
                
                <div className="flex items-center gap-1 text-[8px] text-[var(--text-muted)]">
                  <Layers size={8} />
                  <span>Plataformas: {tool.platforms.join(', ').toUpperCase()}</span>
                </div>

                <div className="flex items-center gap-2">
                  
                  {/* Upstream Official URL Link */}
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      playSound('success');
                      addAchievement('real_downloads');
                    }}
                    className="text-gray-400 hover:text-white font-bold flex items-center gap-0.5"
                    title="Visitar Site do Desenvolvedor"
                  >
                    <span>Repositório</span>
                    <ExternalLink size={8} />
                  </a>

                  <span>|</span>

                  {/* Direct Export Command */}
                  <button
                    onClick={() => handleDirectDownload(tool)}
                    disabled={isDownloading}
                    className={`px-2 py-0.5 font-bold transition-all flex items-center gap-1 ${
                      isDownloading 
                        ? 'bg-[#ffff00] text-black animate-pulse' 
                        : 'bg-black border border-[#ffff00] text-[#ffff00] hover:bg-[#ffff00] hover:text-black'
                    }`}
                  >
                    <Download size={8} />
                    <span>{isDownloading ? 'A PROCESSAR...' : 'BAIXAR DIRETO'}</span>
                  </button>

                </div>

              </div>

            </div>
          );
        })}
      </div>

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 text-center font-mono">
        *O KUVONA apoia o software livre e a disseminação de conhecimento cibernético ético.
      </div>

    </div>
  );
};
