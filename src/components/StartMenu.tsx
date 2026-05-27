import React from 'react';
import { AppId, AppWindow } from '../types';
import { playSound } from '../utils/sound';
import { 
  Terminal, 
  Zap, 
  Eye, 
  Cpu, 
  Download, 
  Smartphone, 
  HardDrive, 
  History, 
  UserCheck, 
  Radio, 
  Award,
  Flame,
  Truck,
  ShoppingCart,
  Sparkles,
  Globe,
  Users,
  Server,
  ShieldAlert,
  Gamepad2,
  Binary,
  MessageSquare,
  Folder,
  Briefcase,
  Send,
  GraduationCap,
  Phone,
  CreditCard,
  LifeBuoy,
  Code,
  Monitor,
  Radar,
  Bot,
  Database,
  Activity,
  ShieldCheck,
  Brain,
  Network,
  Key
} from 'lucide-react';

interface StartMenuProps {
  isOpen: boolean;
  onClose: () => void;
  windows: Record<AppId, AppWindow>;
  openWindow: (id: AppId) => void;
  rank: string;
  meticais: number;
}

export const StartMenu: React.FC<StartMenuProps> = ({
  isOpen,
  onClose,
  windows,
  openWindow,
  rank,
  meticais
}) => {
  if (!isOpen) return null;

  const menuItems: { id: AppId; title: string; desc: string; icon: React.ReactNode; color: string }[] = [
    { 
      id: 'terminal', 
      title: 'Terminal_Root.sh', 
      desc: 'Console de Comandos e Xitique', 
      icon: <Terminal size={16} />, 
      color: 'text-[var(--text-main)]' 
    },
    { 
      id: 'edm', 
      title: 'EDM_Grid_Control', 
      desc: 'Simulador de Apagão Nacional', 
      icon: <Zap size={16} />, 
      color: 'text-[var(--alert-color)]' 
    },
    { 
      id: 'scan', 
      title: 'Scan_Feitiço', 
      desc: 'Detector de Mau Olhado de Banda', 
      icon: <Eye size={16} />, 
      color: 'text-[#00ffff]' 
    },
    { 
      id: 'tradutor', 
      title: 'Tradutor_Rude', 
      desc: 'Consciência Sarcástica de Silício', 
      icon: <Cpu size={16} />, 
      color: 'text-[#ff00ff]' 
    },
    { 
      id: 'downloads', 
      title: 'Central_Downloads', 
      desc: 'Repositório de Ferramentas Reais', 
      icon: <Download size={16} />, 
      color: 'text-[#ffff00]' 
    },
    { 
      id: 'mobile', 
      title: 'OS_Mobile_Hacker', 
      desc: 'Interceptador e Simulação de Celular', 
      icon: <Smartphone size={16} />, 
      color: 'text-[#ff8800]' 
    },
    { 
      id: 'pcbuilder', 
      title: 'PC_Builder_Idle', 
      desc: 'Mineração de Cripto-Meticais', 
      icon: <HardDrive size={16} />, 
      color: 'text-[#00ff88]' 
    },
    { 
      id: 'chapa', 
      title: 'Chapa_Hyperdrive', 
      desc: 'Roteamento Clandestino de Alta Velocidade', 
      icon: <Truck size={16} />, 
      color: 'text-[#ff5500]' 
    },
    { 
      id: 'mercado', 
      title: 'Mercado_Clandestino', 
      desc: 'Xipamanine Virtual // Modificadores', 
      icon: <ShoppingCart size={16} />, 
      color: 'text-[#ffcc00]' 
    },
    { 
      id: 'curandeiro_app', 
      title: 'Cyber_Curandeiro', 
      desc: 'Oráculo Divinatório de Placa-Mãe', 
      icon: <Sparkles size={16} />, 
      color: 'text-[#ff00ff]' 
    },
    { 
      id: 'darkwebmoz', 
      title: 'DarkWeBMoz', 
      desc: 'Navegador Oculto (30+ Serviços em Cebola)', 
      icon: <Globe size={16} />, 
      color: 'text-[#00ff88]' 
    },
    { 
      id: 'p2psales', 
      title: 'P2P_Syndicate', 
      desc: 'Venda de Contas 24h e Senhas Secretas', 
      icon: <Users size={16} />, 
      color: 'text-[#ff8800]' 
    },
    { 
      id: 'remoterig', 
      title: 'Remote_Rig_OS', 
      desc: 'Simulador de PC Zumbi para Tarefas Autônomas', 
      icon: <Server size={16} />, 
      color: 'text-[#00ff88]' 
    },
    { 
      id: 'cybermap', 
      title: 'Cyber_Warfare_Map', 
      desc: 'Mapa de Penetração em Redes Públicas e EDM', 
      icon: <ShieldAlert size={16} />, 
      color: 'text-[var(--alert-color)]' 
    },
    { 
      id: 'arcade', 
      title: 'Matrix_Arcade', 
      desc: 'Cassino Cibernético // Jogos que Rendem MZN', 
      icon: <Gamepad2 size={16} />, 
      color: 'text-[#00ff88]' 
    },
    { 
      id: 'binarydecoder', 
      title: 'Binary_Decoder', 
      desc: 'Conversão de Strings e Vouchers da Dark Web', 
      icon: <Binary size={16} />, 
      color: 'text-[#00ffff]' 
    },
    { 
      id: 'chat', 
      title: 'Underground_IRC', 
      desc: 'Chat Seguro de Canais com Compartilhamento', 
      icon: <MessageSquare size={16} />, 
      color: 'text-[#ff00ff]' 
    },
    { 
      id: 'explorer', 
      title: 'Kuvona_Explorer', 
      desc: 'Navegador Gráfico do Disco e Vazamentos', 
      icon: <Folder size={16} />, 
      color: 'text-[#00ff88]' 
    },
    { 
      id: 'exchange', 
      title: 'High_Roller_EX', 
      desc: 'Broker Elite de Venda de Portfólios de Dados', 
      icon: <Briefcase size={16} />, 
      color: 'text-[#ffcc00]' 
    },
    { 
      id: 'telegram', 
      title: 'Telegram_Syndicate', 
      desc: 'Canais, Mensagens Diretas e Downloads para Localhost', 
      icon: <Send size={16} />, 
      color: 'text-[#58a6ff]' 
    },
    { 
      id: 'academy', 
      title: 'Kaya_Moz_Academy', 
      desc: 'Cursos Cibernéticos e VM Defensiva', 
      icon: <GraduationCap size={16} />, 
      color: 'text-[#00ff88]' 
    },
    { 
      id: 'burlas', 
      title: 'Central_Burlas_BO', 
      desc: 'Base de Burladores // Confisco de Saldo', 
      icon: <Phone size={16} />, 
      color: 'text-[#ff3333]' 
    },
    { 
      id: 'radio', 
      title: 'Transceptor_Radio', 
      desc: 'Rádio PTT // Fala e Sintoniza Respostas', 
      icon: <Radio size={16} />, 
      color: 'text-[#00ff41]' 
    },
    { 
      id: 'virtualsim', 
      title: 'Gerador_SIM_Virtual', 
      desc: 'Criação de SIM Fantasma // Xitique e Compras', 
      icon: <CreditCard size={16} />, 
      color: 'text-[#00ff88]' 
    },
    { 
      id: 'sos_cidadan', 
      title: 'SOS_Cidadão', 
      desc: 'Apoio Público // Resgate de Redes Sociais', 
      icon: <LifeBuoy size={16} />, 
      color: 'text-[#00ffff]' 
    },
    { 
      id: 'codetester', 
      title: 'Code_Sandbox', 
      desc: 'Testador Live HTML/CSS/JS e Compilador Java', 
      icon: <Code size={16} />, 
      color: 'text-[#00ff88]' 
    },
    { 
      id: 'virtualpc', 
      title: 'Virtual_PC', 
      desc: 'Sub-OS Emulado com CMD, Bloco de Notas e Navegador', 
      icon: <Monitor size={16} />, 
      color: 'text-[#00ffcc]' 
    },
    { 
      id: 'winsatellite', 
      title: 'Chapa_2000', 
      desc: 'Radar de Alta Frequência // Cobrança de Portagens', 
      icon: <Radar size={16} />, 
      color: 'text-[#00ff88]' 
    },
    { 
      id: 'winleviathan', 
      title: 'IA_Leviathan', 
      desc: 'Inteligência Artificial Subterrânea Sarcástica', 
      icon: <Bot size={16} />, 
      color: 'text-[#ff0055]' 
    },
    { 
      id: 'winreverse', 
      title: 'Engenharia_Reversa', 
      desc: 'Cracker de Operadoras // Alinhamento de Paridade', 
      icon: <Binary size={16} />, 
      color: 'text-[#00ff88]' 
    },
    { 
      id: 'winpwned', 
      title: 'Scanner_Pwned_Real', 
      desc: 'Auditor de Vazamento Histórico Seguro de E-mails', 
      icon: <Database size={16} />, 
      color: 'text-[#ff3333]' 
    },
    { 
      id: 'winnetmon', 
      title: 'Monitor_Tráfego_ISP', 
      desc: 'Análise de Consumo de Cabos Submarinos', 
      icon: <Activity size={16} />, 
      color: 'text-[#00ff88]' 
    },
    { 
      id: 'winphish', 
      title: 'Injetor_Phishing', 
      desc: 'Treinador Anti-Fraude // SMS M-Pesa & e-Mola', 
      icon: <Smartphone size={16} />, 
      color: 'text-[#ff8800]' 
    },
    { 
      id: 'winidgen', 
      title: 'Gerador_Identidades', 
      desc: 'Criação de Perfis Secretos RPG e Chaves PGP', 
      icon: <UserCheck size={16} />, 
      color: 'text-[#00ffff]' 
    },
    { 
      id: 'wincrypto', 
      title: 'Bolsa_Subterrânea', 
      desc: 'Mercado de Ações Fictício de cMZN e MambaCoin', 
      icon: <Briefcase size={16} />, 
      color: 'text-[#ffcc00]' 
    },
    { 
      id: 'winiam', 
      title: 'IAM_Identidades_Permissões', 
      desc: 'Gestão de Funções e Destrancamento por Tokens', 
      icon: <ShieldCheck size={16} />, 
      color: 'text-[#00ff88]' 
    },
    { 
      id: 'winbrowser', 
      title: 'Navegador_Integrado', 
      desc: 'Navegador Web Funcional com iFrames Seguros', 
      icon: <Globe size={16} />, 
      color: 'text-[#00ffcc]' 
    },
    { 
      id: 'winsandbox', 
      title: 'Instalador_Sandbox', 
      desc: 'Instalação de Apps via Arrastar e Largar (.apk/.ipa)', 
      icon: <Smartphone size={16} />, 
      color: 'text-[#00ff88]' 
    },
    { 
      id: 'windatabase', 
      title: 'SGBD_SQL_Engine', 
      desc: 'SGBD em Memória com Comandos CREATE, INSERT e SELECT', 
      icon: <Database size={16} />, 
      color: 'text-[#00ff88]' 
    },
    { 
      id: 'winai', 
      title: 'Redes_Neuronais_IA', 
      desc: 'Ajuste de Perceptron Simples para Detetar Fraudes', 
      icon: <Brain size={16} />, 
      color: 'text-[#ff00ff]' 
    },
    { 
      id: 'winrouters', 
      title: 'Roteamento_Dijkstra', 
      desc: 'Cálculo Dijkstra do Caminho Mais Curto em Fibras', 
      icon: <Network size={16} />, 
      color: 'text-[#00ff88]' 
    },
    { 
      id: 'wincryptorsa', 
      title: 'Criptografia_RSA', 
      desc: 'Cifragem Assimétrica de Dados com Pares de Chaves', 
      icon: <Key size={16} />, 
      color: 'text-[#00ff88]' 
    },
    { 
      id: 'wincluster', 
      title: 'Load_Balancer_Nginx', 
      desc: 'Balanceamento Round Robin Ponderado em Servidores', 
      icon: <Server size={16} />, 
      color: 'text-[#00ff88]' 
    },
    { 
      id: 'winram', 
      title: 'Gestor_RAM_FIFO', 
      desc: 'Paginação e Substituição de Frames Virtuais via FIFO', 
      icon: <Cpu size={16} />, 
      color: 'text-[#00ff88]' 
    },
    { 
      id: 'wayback', 
      title: 'The_Wayback_Engine', 
      desc: 'Alterador de Espaço-Tempo CSS', 
      icon: <History size={16} />, 
      color: 'text-[#8800ff]' 
    },
  ];

  return (
    <div className="absolute bottom-11 left-1 w-80 bg-[var(--bg-window)] border-2 border-[var(--border-color)] shadow-[0_0_20px_rgba(0,255,65,0.4)] z-[10000] flex flex-col select-none animate-in fade-in slide-in-from-bottom-2 duration-150">
      {/* Menu Header */}
      <div className="bg-[var(--bg-header)] p-3 border-b border-[var(--border-color)] flex items-center gap-3">
        <div className="w-10 h-10 bg-black border border-[var(--border-color)] flex items-center justify-center text-[var(--text-main)] font-bold text-lg neon-glow">
          MZ
        </div>
        <div>
          <div className="text-xs text-[var(--text-muted)]">SISTEMA ATIVO</div>
          <div className="text-sm font-bold text-[var(--text-main)] tracking-wider">DarKwEbMoz MATRIX</div>
        </div>
      </div>

      {/* User Status Banner */}
      <div className="bg-black/80 px-3 py-2 border-b border-[var(--border-color)]/30 flex flex-col gap-1 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-[var(--text-muted)] flex items-center gap-1"><Award size={12} /> Rank:</span>
          <span className="text-[var(--text-main)] font-bold">{rank}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[var(--text-muted)] flex items-center gap-1"><Flame size={12} /> Saldo:</span>
          <span className="text-[#ffcc00] font-bold">{meticais.toLocaleString()} MZN</span>
        </div>
      </div>

      {/* Application List */}
      <div className="flex flex-col p-1 max-h-80 overflow-y-auto">
        <div className="px-2 py-1 text-[10px] text-[var(--text-muted)] tracking-wider font-bold">
          // APLICAÇÕES DISPONÍVEIS
        </div>
        {menuItems.map((item) => {
          const win = windows[item.id];
          return (
            <button
              key={item.id}
              onClick={() => {
                playSound('click');
                openWindow(item.id);
                onClose();
              }}
              className="flex items-start gap-3 p-2 hover:bg-[var(--text-main)]/10 text-left transition-colors cursor-pointer group"
            >
              <div className={`mt-0.5 p-1 bg-black border border-[var(--border-color)]/40 group-hover:border-[var(--text-main)] ${item.color}`}>
                {item.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-[var(--text-main)] flex items-center justify-between">
                  <span>{item.title}</span>
                  {win?.isOpen && (
                    <span className="text-[9px] bg-[var(--text-main)] text-black px-1 py-0.2 rounded-none">
                      ATIVO
                    </span>
                  )}
                </div>
                <div className="text-[10px] text-[var(--text-muted)] truncate">
                  {item.desc}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer Info */}
      <div className="bg-[var(--bg-header)] p-2 border-t border-[var(--border-color)]/40 flex items-center justify-between text-[9px] text-[var(--text-muted)]">
        <span className="flex items-center gap-1">
          <UserCheck size={10} className="text-[var(--text-main)]" /> ROOT_ACCESS
        </span>
        <span className="flex items-center gap-1">
          <Radio size={10} className="text-[var(--text-main)] animate-pulse" /> DEEP_METICAL_V6
        </span>
      </div>
    </div>
  );
};
