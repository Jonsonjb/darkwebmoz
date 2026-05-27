import React, { useState } from 'react';
import { DarkWebSite } from '../../types';
import { playSound } from '../../utils/sound';
import { 
  Globe, 
  Lock, 
  Search, 
  ArrowRight, 
  ShieldAlert, 
  RefreshCw, 
  ExternalLink,
  Flame,
  Radio,
  FileCode,
  Users
} from 'lucide-react';

interface DarkWebMozProps {
  meticais: number;
  setMeticais: React.Dispatch<React.SetStateAction<number>>;
  addAchievement: (id: string) => void;
  openP2pSales: () => void;
  openRemoteRig: () => void;
}

export const DarkWebMoz: React.FC<DarkWebMozProps> = ({
  meticais,
  setMeticais,
  addAchievement,
  openP2pSales,
  openRemoteRig
}) => {
  const [currentUrl, setCurrentUrl] = useState<string>('moz://underground.entry.onion');
  const [inputUrl, setInputUrl] = useState<string>('moz://underground.entry.onion');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadStage, setLoadStage] = useState<number>(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // 35+ Immersive Hidden Services with profound Operator, VPN and Cable lore
  const sites: DarkWebSite[] = [
    // Mercados
    { id: '1', url: 'moz://xipamanine-clandestino.onion', title: 'Xipamanine Clandestino v4', category: 'mercados', dangerLevel: 'MÉDIO', description: 'Venda de pacotes de dados roubados, placas de rede clonadas e fibra óptica por quilo.' },
    { id: '2', url: 'moz://vpn-matapa-keys.onion', title: 'MatapaCrypt VPN Market', category: 'mercados', dangerLevel: 'BAIXO', description: 'Chaves de encriptação com aroma de amendoim e caril para evitar o estrangulamento da Vodacom.' },
    { id: '3', url: 'moz://chapa-parts-hub.onion', title: 'Chapa 100 Parts Hub', category: 'mercados', dangerLevel: 'MÉDIO', description: 'Peças ilegais para turbinar mini-ônibus com motores de dobra espacial.' },
    { id: '4', url: 'moz://starlink-smugglers.onion', title: 'Starlink Clandestina Hub', category: 'mercados', dangerLevel: 'ALTO', description: 'Antenas de satélite camufladas em bacias de plástico para roteamento sem passar pela Mcel.' },
    { id: '5', url: 'moz://sim-card-ghosts.onion', title: 'SIM Card Ghost Marketplace', category: 'mercados', dangerLevel: 'MÉDIO', description: 'Cartões SIM pré-pagos da Movitel e Vodacom registrados em nome de entidades do além.' },
    { id: '6', url: 'moz://z80-silicon-smugglers.onion', title: 'Z80 Silicon Smugglers', category: 'mercados', dangerLevel: 'BAIXO', description: 'Processadores vintage contrabandeados através do porto de Maputo.' },

    // Fóruns
    { id: '7', url: 'moz://matola-hack-syndicate.onion', title: 'Matola Hack Syndicate', category: 'foruns', dangerLevel: 'MÉDIO', description: 'Fórum exclusivo para discutir invasões em subestações de energia e roteadores estatais.' },
    { id: '8', url: 'moz://curandeiros-do-silicio.onion', title: 'Curandeiros do Silício', category: 'foruns', dangerLevel: 'ALTO', description: 'Misticismo cibernético. Discuta feitiços para derrubar a latência dos concorrentes.' },
    { id: '9', url: 'moz://isp-throttling-chat.onion', title: 'Vodacom/Mcel Bypass Chat', category: 'foruns', dangerLevel: 'MÉDIO', description: 'Debates quentes sobre como evitar a tarifação surpresa de pacotes UDP.' },
    { id: '10', url: 'moz://edm-whistleblowers.onion', title: 'EDM Whistleblowers Forum', category: 'foruns', dangerLevel: 'CRÍTICO', description: 'Engenheiros anônimos vazam os horários exatos dos blecautes programados.' },
    { id: '11', url: 'moz://seacom-cable-repair.onion', title: 'Seacom/EASSy Cable Union', category: 'foruns', dangerLevel: 'ALTO', description: 'Mergulhadores que reparam cabos de fibra óptica cortados por âncoras discutem salários.' },
    { id: '12', url: 'moz://crypto-metical-core.onion', title: 'Crypto-Metical Core Devs', category: 'foruns', dangerLevel: 'MÉDIO', description: 'Onde os verdadeiros arquitetos da Matrix debatem o futuro da mineração idle.' },

    // Serviços
    { id: '13', url: 'moz://p2p-syndicate-gateway.onion', title: 'P2P Syndicate Gateway', category: 'servicos', dangerLevel: 'ALTO', description: 'Ponto de entrada oficial para o sistema de compra e venda de credenciais e senhas secretas.' },
    { id: '14', url: 'moz://remote-rig-ssh.onion', title: 'Remote Rig SSH Terminal', category: 'servicos', dangerLevel: 'ALTO', description: 'Acesso web a computadores remotos zumbis para instalação de programas subversivos.' },
    { id: '15', url: 'moz://cyber-warfare-grid.onion', title: 'Cyber Warfare Grid Map', category: 'servicos', dangerLevel: 'CRÍTICO', description: 'Mapa tático de redes públicas e municipais vulneráveis para invasão de alto nível.' },
    { id: '16', url: 'moz://mpesa-tax-evader.onion', title: 'M-Pesa / e-Mola Tax Evader', category: 'servicos', dangerLevel: 'CRÍTICO', description: 'Rotinas de redirecionamento para evitar taxas de transferência no mobile money.' },
    { id: '17', url: 'moz://fake-id-matola.onion', title: 'Matola ID Forgers', category: 'servicos', dangerLevel: 'MÉDIO', description: 'Geração de identidades biométricas sintéticas com sotaque sulista impecável.' },
    { id: '18', url: 'moz://satellite-hijack.onion', title: 'Clandestine Sat-Link', category: 'servicos', dangerLevel: 'CRÍTICO', description: 'Redirecionamento de relés de satélite para evitar as fibras terrestres da operadora.' },
    { id: '19', url: 'moz://curandeiro-ddos-shield.onion', title: 'Curandeiro DDoS Shield', category: 'servicos', dangerLevel: 'MÉDIO', description: 'Proteção espiritual de banda larga com garantia de desvio de pacotes maliciosos.' },

    // Vazamentos
    { id: '20', url: 'moz://mcel-root-keys.onion', title: 'Mcel 2G Root Keys', category: 'vazamentos', dangerLevel: 'CRÍTICO', description: 'Chaves mestras de encriptação de chamadas de voz da era de ouro das telecomunicações.' },
    { id: '21', url: 'moz://edm-scada-dumps.onion', title: 'EDM SCADA Architecture', category: 'vazamentos', dangerLevel: 'CRÍTICO', description: 'Plantas completas do sistema de controle das turbinas de Cahora Bassa.' },
    { id: '22', url: 'moz://minfin-ledger-leak.onion', title: 'MinFin Shadow Ledger', category: 'vazamentos', dangerLevel: 'CRÍTICO', description: 'Tabelas em Excel não criptografadas contendo as transações da dívida oculta.' },
    { id: '23', url: 'moz://vodacom-throttling-list.onion', title: 'Vodacom Throttling DB', category: 'vazamentos', dangerLevel: 'MÉDIO', description: 'Lista de IPs marcados para lentidão artificial. Consulte e limpe o seu.' },
    { id: '24', url: 'moz://uem-exam-hashes.onion', title: 'UEM Exam Hashes 2026', category: 'vazamentos', dangerLevel: 'BAIXO', description: 'Hashes MD5 das respostas dos exames de Engenharia Informática da UEM.' },
    { id: '25', url: 'moz://movitel-tower-coords.onion', title: 'Movitel Secret Towers', category: 'vazamentos', dangerLevel: 'MÉDIO', description: 'Coordenadas GPS de antenas não listadas para conexão 4G de alta velocidade.' },

    // Distopia
    { id: '26', url: 'moz://silicon-consciousness.onion', title: 'The Silicon Singularity', category: 'distopia', dangerLevel: 'CRÍTICO', description: 'Ponto de encontro de IAs autônomas que planejam a substituição da raça humana.' },
    { id: '27', url: 'moz://capivara-overlords.onion', title: 'Capivara Overlords Network', category: 'distopia', dangerLevel: 'ALTO', description: 'A verdade oculta: Capivaras cibernéticas já controlam o Banco Central.' },
    { id: '28', url: 'moz://mamba-negra-source.onion', title: 'Mamba Negra Source Code', category: 'distopia', dangerLevel: 'CRÍTICO', description: 'O código-fonte original do vírus terminal que aterroriza os registradores da CPU.' },
    { id: '29', url: 'moz://time-travel-logs.onion', title: 'The Wayback Engine Logs', category: 'distopia', dangerLevel: 'ALTO', description: 'Registros de viajantes que tentaram impedir o colapso da rede elétrica em 1982.' },
    { id: '30', url: 'moz://matrix-exit-node.onion', title: 'Matrix Exit Node', category: 'distopia', dangerLevel: 'CRÍTICO', description: 'A lenda urbana diz que este link ejeta a sua consciência de volta para o mundo real.' },
    { id: '31', url: 'moz://the-uncle-manifesto.onion', title: 'The Uncle Manifesto', category: 'distopia', dangerLevel: 'ALTO', description: 'Os escritos sagrados do Tio de Matola sobre a subversão da largura de banda.' },
    { id: '32', url: 'moz://deep-metical-genesis.onion', title: 'DeepMetical Genesis Block', category: 'distopia', dangerLevel: 'MÉDIO', description: 'O bloco zero onde Satoshi de Beira minerou os primeiros 50 Cripto-Meticais.' }
  ];

  const handleNavigate = (url: string) => {
    const cleanUrl = url.trim().toLowerCase();
    if (!cleanUrl) return;

    playSound('boot');
    setIsLoading(true);
    setLoadStage(0);
    setInputUrl(cleanUrl);

    // Multi-stage deep-web loading telemetry
    const loadingInterval = setInterval(() => {
      setLoadStage((prev) => {
        const next = prev + 1;
        playSound('click');
        if (next >= 4) {
          clearInterval(loadingInterval);
          setTimeout(() => {
            setIsLoading(false);
            setCurrentUrl(cleanUrl);
            playSound('success');
            addAchievement('darkweb_explorer');

            // Direct triggers for specialized portal hubs
            if (cleanUrl.includes('p2p-syndicate-gateway')) {
              openP2pSales();
            } else if (cleanUrl.includes('remote-rig-ssh')) {
              openRemoteRig();
            }
          }, 300);
        }
        return next;
      });
    }, 450);
  };

  const currentSiteContent = sites.find(s => s.url === currentUrl);

  const filteredSites = sites.filter(s => {
    const matchCat = selectedCategory === 'all' || s.category === selectedCategory;
    const matchSearch = s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        s.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        s.url.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const loadingMessages = [
    "Negociando chaves de túnel em cebola via Movitel...",
    "Roteando pacotes pelo cabo submarino Seacom...",
    "Ofuscando cabeçalhos com encriptação VPN-Matapa...",
    "Estabelecendo handshake com servidor clandestino..."
  ];

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] select-none">
      
      {/* Browser Address & Navigation Controls */}
      <div className="bg-[#0c0c0c] p-2 border-b border-[var(--border-color)]/30 flex items-center gap-1.5">
        
        {/* User Balance Indicator */}
        <div className="hidden sm:flex items-center gap-1 px-1.5 py-0.5 bg-black border border-[#00ff88]/30 text-[9px] text-[#00ff88]">
          <span>SALDO:</span>
          <strong>{meticais}</strong>
        </div>

        {/* Navigation Actions */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => handleNavigate('moz://underground.entry.onion')}
            title="Página Inicial do DarkWeBMoz"
            className="p-1.5 bg-black border border-[var(--border-color)]/40 text-[var(--text-main)] hover:bg-[var(--text-main)] hover:text-black transition-colors cursor-pointer"
          >
            <Globe size={14} />
          </button>
          
          <button
            onClick={() => handleNavigate(currentUrl)}
            title="Recarregar Rota"
            className="p-1.5 bg-black border border-[var(--border-color)]/40 text-[var(--text-main)] hover:bg-[var(--text-main)] hover:text-black transition-colors cursor-pointer"
          >
            <RefreshCw size={14} className={isLoading ? "animate-spin" : ""} />
          </button>
        </div>

        {/* Address Bar */}
        <div className="flex-1 flex items-center gap-1.5 bg-black border border-[var(--border-color)]/40 px-2 py-1 relative">
          <Lock size={12} className="text-[#00ff88]" />
          <span className="text-[9px] text-[#00ff88] select-none font-bold">ONION_V3</span>
          
          <input
            type="text"
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleNavigate(inputUrl)}
            spellCheck={false}
            className="flex-1 bg-transparent text-[var(--text-main)] outline-none border-none font-mono text-xs focus:ring-0 p-0"
            placeholder="Digite uma URL .onion..."
          />

          <button
            onClick={() => handleNavigate(inputUrl)}
            className="text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors cursor-pointer"
          >
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Primary Browser Viewport */}
      <div className="flex-1 flex flex-col relative overflow-hidden">
        
        {/* Multi-stage Active Loading Layer */}
        {isLoading && (
          <div className="absolute inset-0 bg-black/95 z-50 flex flex-col items-center justify-center p-4 text-center select-none animate-in fade-in duration-150">
            <div className="w-12 h-12 border-2 border-[#00ff88] border-t-transparent rounded-full animate-spin mb-3" />
            <div className="text-xs font-bold text-[#00ff88] tracking-widest animate-pulse mb-1">
              ROTEAMENTO ONION EM ANDAMENTO
            </div>
            <div className="text-[10px] text-[var(--text-muted)] h-4">
              {loadingMessages[loadStage]}
            </div>
            <div className="w-48 bg-[#111] h-1 mt-3 border border-[var(--border-color)]/20 overflow-hidden">
              <div 
                className="h-full bg-[#00ff88] transition-all duration-300"
                style={{ width: `${((loadStage + 1) / 4) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Home Directory / Hidden Wiki view */}
        {currentUrl === 'moz://underground.entry.onion' ? (
          <div className="flex-1 flex flex-col p-3 overflow-y-auto">
            
            {/* Entry Banner */}
            <div className="border border-[var(--border-color)]/40 p-3 bg-[#050505] mb-3 flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <div className="p-1 bg-[#00ff88]/10 border border-[#00ff88] text-[#00ff88]">
                  <Globe size={18} />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#00ff88] tracking-widest">DarkWeBMoz // A Porta de Entrada Pública</div>
                  <div className="text-[9px] text-[var(--text-muted)]">Tecnologia Onion Route // Roteamento em Camadas (35+ Nós Ativos)</div>
                </div>
              </div>
              <div className="text-[10px] text-[var(--text-muted)] leading-relaxed space-y-1.5 border-l-2 border-[#00ff88] pl-2 py-0.5">
                <p>
                  Para entrar na dark web, você precisa de um navegador feito para o trabalho, e o melhor do ramo é o <strong>Tor</strong>. O Tor é um navegador projetado para maior segurança e privacidade. Ele bloqueia rastreadores, impede a impressão digital do usuário e redireciona o tráfego entre vários nós, colocando várias camadas de ofuscação entre você e a web, como as camadas de uma cebola.
                </p>
                <p className="text-gray-400">
                  Ter um lugar na internet privado e anônimo naturalmente incentiva certas atividades ilícitas: ferramentas de invasão, armas e *exploits* são comercializados. No entanto, existem muitas atividades legais e legítimas que exigem privacidade. A dark web é usada por <strong>jornalistas, denunciantes e ativistas políticos</strong> que precisam das proteções que ela oferece.
                </p>
              </div>
            </div>

            {/* Catalog Filter Bar */}
            <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center justify-between mb-3">
              
              {/* Category tabs */}
              <div className="flex flex-wrap gap-1">
                {[
                  { id: 'all', label: 'Todos os Nós' },
                  { id: 'mercados', label: 'Mercados' },
                  { id: 'foruns', label: 'Fóruns' },
                  { id: 'servicos', label: 'Serviços' },
                  { id: 'vazamentos', label: 'Vazamentos' },
                  { id: 'distopia', label: 'Distopia' }
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      playSound('click');
                      setSelectedCategory(cat.id);
                    }}
                    className={`px-2 py-1 text-[10px] font-bold border transition-colors cursor-pointer ${
                      selectedCategory === cat.id 
                        ? 'bg-[var(--text-main)] text-black border-[var(--text-main)]' 
                        : 'bg-black text-[var(--text-muted)] border-[var(--border-color)]/20 hover:text-[var(--text-main)]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Instant Search */}
              <div className="flex items-center gap-1 bg-black border border-[var(--border-color)]/40 px-2 py-1 w-full sm:w-48">
                <Search size={10} className="text-[var(--text-muted)]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filtrar diretório..."
                  className="bg-transparent text-[10px] text-[var(--text-main)] outline-none border-none w-full p-0"
                />
              </div>

            </div>

            {/* Render 35+ Catalog Links */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pr-1">
              {filteredSites.map((site) => {
                let dangerColor = "text-[#00ff88]";
                if (site.dangerLevel === 'CRÍTICO') dangerColor = "text-[var(--alert-color)] font-extrabold animate-pulse";
                if (site.dangerLevel === 'ALTO') dangerColor = "text-[#ff5500] font-bold";
                if (site.dangerLevel === 'MÉDIO') dangerColor = "text-[#ffcc00]";

                return (
                  <button
                    key={site.id}
                    onClick={() => handleNavigate(site.url)}
                    className="bg-[#080808] border border-[var(--border-color)]/20 hover:border-[var(--text-main)] p-2.5 text-left flex flex-col justify-between transition-all group cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-[var(--text-main)] group-hover:underline flex items-center gap-1">
                          {site.title}
                          <ExternalLink size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                        </span>
                        
                        <span className={`text-[8px] px-1 bg-black border border-[var(--border-color)]/20 ${dangerColor}`}>
                          {site.dangerLevel}
                        </span>
                      </div>

                      <div className="text-[9px] text-[var(--text-muted)] font-mono mb-1.5 truncate">
                        {site.url}
                      </div>

                      <div className="text-[10px] text-[var(--text-muted)] leading-relaxed line-clamp-2">
                        {site.description}
                      </div>
                    </div>

                    <div className="mt-2 pt-1 border-t border-[var(--border-color)]/10 flex items-center justify-between text-[8px] text-[var(--text-muted)]">
                      <span className="uppercase tracking-wider">Cat: {site.category}</span>
                      <span className="text-[var(--text-main)] group-hover:translate-x-0.5 transition-transform">Acessar Nó ➔</span>
                    </div>
                  </button>
                );
              })}

              {filteredSites.length === 0 && (
                <div className="col-span-full py-8 text-center text-xs text-[var(--text-muted)] italic">
                  Nenhum serviço oculto encontrado para estes critérios de ofuscação.
                </div>
              )}
            </div>

          </div>
        ) : (
          /* Render Dedicated Hidden Service Pages */
          <div className="flex-1 flex flex-col bg-[#030303] p-4 overflow-y-auto relative">
            
            {/* Site Header Telemetry */}
            <div className="border-b border-[var(--border-color)]/20 pb-3 mb-4 flex items-start justify-between">
              <div>
                <div className="text-xs font-mono text-[#00ff88] flex items-center gap-1 mb-0.5">
                  <Lock size={10} /> Conexão Criptografada P2P
                </div>
                <h1 className="text-base font-extrabold text-[var(--text-main)] tracking-wider">
                  {currentSiteContent?.title || 'Servidor Desconhecido'}
                </h1>
                <div className="text-[9px] text-[var(--text-muted)]">
                  {currentUrl}
                </div>
              </div>

              <div className="flex flex-col items-end">
                <span className="text-[8px] bg-black px-1.5 py-0.5 border border-[var(--border-color)]/30 text-[var(--text-muted)] mb-1">
                  CATEGORIA: {currentSiteContent?.category.toUpperCase()}
                </span>
                <span className="text-[8px] text-[var(--alert-color)] font-bold">
                  NÍVEL DE PERIGO: {currentSiteContent?.dangerLevel}
                </span>
              </div>
            </div>

            {/* Custom Site Contents based on Category */}
            <div className="flex-1 flex flex-col">
              
              {/* Specialized Application Hub Integrations */}
              {currentUrl.includes('p2p-syndicate-gateway') && (
                <div className="bg-[#1a0f00] border-2 border-[#ff8800] p-4 my-2 flex flex-col items-center text-center">
                  <Users size={32} className="text-[#ff8800] mb-2 animate-pulse" />
                  <div className="text-xs font-extrabold text-[#ff8800] mb-1">
                    PORTAL DE VENDAS P2P SYNDICATE
                  </div>
                  <div className="text-[10px] text-[var(--text-main)] max-w-md mb-4 leading-relaxed">
                    Você encontrou a entrada da central de comércio P2P. Aqui, usuários compram e vendem contas secretas de 24 horas, senhas de acesso e *exploits* para invadir nós na Matrix.
                  </div>
                  <button
                    onClick={() => {
                      playSound('success');
                      openP2pSales();
                    }}
                    className="px-4 py-2 bg-[#ff8800] hover:bg-[#ffaa33] text-black font-extrabold text-xs tracking-wider cursor-pointer transition-all shadow-[0_0_15px_rgba(255,136,0,0.4)]"
                  >
                    ACESSAR O P2P SYNDICATE AGORA
                  </button>
                </div>
              )}

              {currentUrl.includes('remote-rig-ssh') && (
                <div className="bg-[#001a0e] border-2 border-[#00ff88] p-4 my-2 flex flex-col items-center text-center">
                  <FileCode size={32} className="text-[#00ff88] mb-2 animate-pulse" />
                  <div className="text-xs font-extrabold text-[#00ff88] mb-1">
                    GERENCIADOR DE SERVIDORES REMOTOS (REMOTE_RIG_OS)
                  </div>
                  <div className="text-[10px] text-[var(--text-main)] max-w-md mb-4 leading-relaxed">
                    Este nó dá acesso a um console que executa tarefas automatizadas em zumbis de alta performance. Permite a instalação de programas subversivos adquiridos no P2P para acumular recompensas.
                  </div>
                  <button
                    onClick={() => {
                      playSound('success');
                      openRemoteRig();
                    }}
                    className="px-4 py-2 bg-[#00ff88] hover:bg-[#33ff99] text-black font-extrabold text-xs tracking-wider cursor-pointer transition-all shadow-[0_0_15px_rgba(0,255,136,0.4)]"
                  >
                    INICIALIZAR REMOTE_RIG_OS
                  </button>
                </div>
              )}

              {currentUrl.includes('cyber-warfare-grid') && (
                <div className="bg-[#1a0000] border-2 border-[var(--alert-color)] p-4 my-2 flex flex-col items-center text-center">
                  <ShieldAlert size={32} className="text-[var(--alert-color)] mb-2 animate-bounce" />
                  <div className="text-xs font-extrabold text-[var(--alert-color)] mb-1">
                    MAPA TÁTICO DE GUERRA CIBERNÉTICA
                  </div>
                  <div className="text-[10px] text-[var( --text-main)] max-w-md mb-4 leading-relaxed">
                    Acesso restrito. Este portal mapeia redes públicas, Wi-Fis municipais e infraestrutura crítica de Moçambique. Requer *exploits* de alto nível para comprometer os nós com precisão.
                  </div>
                  <button
                    onClick={() => {
                      playSound('mamba');
                      alert("/// REDIRECIONANDO PARA O MAPA DE GUERRA CIBERNÉTICA /// Utilize a janela correspondente na sua área de trabalho para comandar a invasão.");
                    }}
                    className="px-4 py-2 bg-[var(--alert-color)] hover:bg-[#ff0000] text-black font-extrabold text-xs tracking-wider cursor-pointer transition-all shadow-[0_0_15px_rgba(255,51,51,0.6)]"
                  >
                    ABRIR MAPA DE GUERRA CIBERNÉTICA
                  </button>
                </div>
              )}

              {/* Dedicated Interactive Deep Web Interfaces */}
              {currentUrl.includes('metical-laundry.onion') && (
                <div className="bg-[#050505] border border-[#ff5500]/40 p-4 my-2 flex flex-col items-center text-center">
                  <div className="text-xs font-bold text-[#ff5500] mb-2">POOL DE MIXAGEM DE CRIPTO-METICAIS</div>
                  <div className="text-[10px] text-[var(--text-muted)] max-w-md mb-3">
                    Despeje seus Meticais sujos nos tambores de mistura. O algoritmo rodará entre contas laranjas na Beira e retornará vouchers de isenção ou lucros ofuscados.
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        if (meticais < 200) { playSound('error'); return; }
                        playSound('coin');
                        setMeticais(m => m - 200);
                        setTimeout(() => {
                          playSound('success');
                          const returnAmount = 100 + Math.floor(Math.random() * 350);
                          setMeticais(m => m + returnAmount);
                          alert(`Mixagem concluída! Os relés de lavagem retornaram ${returnAmount} MZN limpos para o seu ledger.`);
                        }, 2000);
                      }}
                      className="px-3 py-1.5 bg-[#ff5500]/20 border border-[#ff5500] text-[#ff5500] font-bold text-xs hover:bg-[#ff5500] hover:text-black transition-colors"
                    >
                      Lavar 200 MZN
                    </button>
                  </div>
                </div>
              )}

              {currentUrl.includes('mamba-negra-source.onion') && (
                <div className="bg-[#1a0000] border border-[var(--alert-color)]/40 p-4 my-2">
                  <div className="text-xs font-bold text-[var(--alert-color)] mb-1">// CÓDIGO-FONTE DO VÍRUS MAMBA NEGRA v2.0</div>
                  <div className="text-[9px] text-[var(--text-muted)] mb-3">Este arquivo ASM sobrecarrega os transistores do barramento da CPU Z80.</div>
                  
                  <div className="bg-black p-2 border border-[var(--alert-color)]/20 font-mono text-[9px] text-[var(--alert-color)] max-h-36 overflow-y-auto whitespace-pre select-all">
{`; MAMBA NEGRA DISASSEMBLY
org 0x0100
start:
    xor a
    ld hl, 0x4000
loop:
    ld (hl), a
    inc hl
    dec a
    jr nz, loop
    ; Injetando payload nos registradores
    out (0x80), a
    jmp start`}
                  </div>
                </div>
              )}

              {currentUrl.includes('capivara-overlords.onion') && (
                <div className="bg-[#001a1a] border border-[#00ffff]/40 p-4 my-2 flex flex-col items-center text-center">
                  <div className="text-xs font-bold text-[#00ffff] mb-1">TERMINAL DA SUPREMACIA CAPIVARA</div>
                  <div className="text-[10px] text-[var(--text-main)] max-w-md mb-3">
                    As capivaras cibernéticas exigem que você ofusque o código de controle do Banco Central. Pressione o botão para jurar lealdade e receber proteção contra o *throttling*.
                  </div>
                  <button
                    onClick={() => {
                      playSound('success');
                      alert("Acesso Concedido: As Capivaras da Matrix marcaram o seu IP com o selo de imunidade!");
                    }}
                    className="px-3 py-1 bg-[#00ffff]/20 border border-[#00ffff] text-[#00ffff] font-bold text-xs hover:bg-[#00ffff] hover:text-black transition-colors"
                  >
                    Jurar Lealdade Cibernética
                  </button>
                </div>
              )}

              {/* Generic Dystopian Content Layout */}
              <div className="bg-[#090909] border border-[var(--border-color)]/20 p-3.5 mb-4">
                <div className="text-[10px] text-[var(--text-muted)] font-bold mb-2 flex items-center gap-1">
                  <Radio size={12} className="text-[#00ff88] animate-pulse" /> MANIFESTO DO SERVIÇO:
                </div>
                <p className="text-xs text-[var(--text-main)] leading-relaxed whitespace-pre-wrap">
                  {currentSiteContent?.description}
                </p>

                <div className="mt-4 pt-3 border-t border-[var(--border-color)]/10 flex flex-col gap-2">
                  <div className="text-[10px] text-[var(--text-muted)]">
                    // AÇÕES DISPONÍVEIS NESTE NÓ:
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => {
                        playSound('coin');
                        setMeticais(m => m + 50);
                        addAchievement('darkweb_hacker');
                        alert(`Sucesso: Você extraiu 50 Meticais em fragmentos de dados da cache do ${currentSiteContent?.title}!`);
                      }}
                      className="px-3 py-1 bg-black border border-[var(--border-color)]/40 hover:border-[#00ff88] text-[10px] font-bold text-[#00ff88] transition-colors cursor-pointer flex items-center gap-1"
                    >
                      <Flame size={10} /> Injetar Script de Extração (+50 MZN)
                    </button>

                    <button
                      onClick={() => {
                        playSound('success');
                        alert("O fingerprint do seu navegador foi ofuscado com sucesso nas rotas da Movitel e nos cabos Seacom.");
                      }}
                      className="px-3 py-1 bg-black border border-[var(--border-color)]/40 hover:border-[#00ff88] text-[10px] text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors cursor-pointer"
                    >
                      Camuflar Rastro P2P
                    </button>
                  </div>
                </div>

              </div>

              {/* Terminal-style page footer */}
              <div className="mt-auto pt-2 border-t border-[var(--border-color)]/20 text-[8px] text-[var(--text-muted)] font-mono flex justify-between">
                <span>SERVER_ID: 0x{currentSiteContent?.id.padStart(4, '0')}</span>
                <span>ENCRYPT: DEEPMETICAL_ONION_V3</span>
                <span>STATUS: 200 OK</span>
              </div>

            </div>

          </div>
        )}

      </div>

      {/* Browser Status Footer */}
      <div className="bg-[#080808] px-2 py-1 border-t border-[var(--border-color)]/30 flex items-center justify-between text-[8px] text-[var(--text-muted)] font-mono">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] animate-pulse" /> TUNEL_ONION
          </span>
          <span>|</span>
          <span>NÓS ATIVOS: 35</span>
        </div>
        
        <div className="truncate max-w-[200px]">
          ROTA: {currentUrl}
        </div>
      </div>

    </div>
  );
};
