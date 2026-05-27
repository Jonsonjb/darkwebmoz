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
  Radio,
  CreditCard,
  LifeBuoy,
  Code,
  Monitor,
  Radar,
  Bot,
  Database,
  Activity,
  UserCheck,
  ShieldCheck,
  Sliders,
  FlaskConical,
  Thermometer,
  CloudRain,
  Brain,
  Network,
  Key
} from 'lucide-react';

interface DesktopProps {
  windows: Record<AppId, AppWindow>;
  openWindow: (id: AppId) => void;
}

export const Desktop: React.FC<DesktopProps> = ({ windows, openWindow }) => {
  const desktopIcons: { id: AppId; title: string; icon: React.ReactNode; colorClass: string; customTag?: string }[] = [
    { 
      id: 'terminal', 
      title: 'Terminal_Root.sh', 
      icon: <Terminal size={28} />, 
      colorClass: 'text-[var(--text-main)]',
      customTag: 'SYS_CORE'
    },
    { 
      id: 'edm', 
      title: 'EDM_Grid_Control', 
      icon: <Zap size={28} />, 
      colorClass: 'text-[var(--alert-color)]',
      customTag: 'CRITICAL'
    },
    { 
      id: 'scan', 
      title: 'Scan_Feitiço', 
      icon: <Eye size={28} />, 
      colorClass: 'text-[#00ffff]',
      customTag: 'MYSTIC'
    },
    { 
      id: 'tradutor', 
      title: 'Tradutor_Rude', 
      icon: <Cpu size={28} />, 
      colorClass: 'text-[#ff00ff]',
      customTag: 'AI_SILICON'
    },
    { 
      id: 'downloads', 
      title: 'Central_Downloads', 
      icon: <Download size={28} />, 
      colorClass: 'text-[#ffff00]',
      customTag: 'SECURE'
    },
    { 
      id: 'mobile', 
      title: 'OS_Mobile_Hacker', 
      icon: <Smartphone size={28} />, 
      colorClass: 'text-[#ff8800]',
      customTag: 'INTERCEPT'
    },
    { 
      id: 'pcbuilder', 
      title: 'PC_Builder_Idle', 
      icon: <HardDrive size={28} />, 
      colorClass: 'text-[#00ff88]',
      customTag: 'MZN_RIG'
    },
    { 
      id: 'chapa', 
      title: 'Chapa_Hyperdrive', 
      icon: <Truck size={28} />, 
      colorClass: 'text-[#ff5500]',
      customTag: 'ROUTING'
    },
    { 
      id: 'mercado', 
      title: 'Mercado_Clandestino', 
      icon: <ShoppingCart size={28} />, 
      colorClass: 'text-[#ffcc00]',
      customTag: 'DARKNET'
    },
    { 
      id: 'curandeiro_app', 
      title: 'Cyber_Curandeiro', 
      icon: <Sparkles size={28} />, 
      colorClass: 'text-[#ff00ff]',
      customTag: 'ORACLE'
    },
    { 
      id: 'darkwebmoz', 
      title: 'DarkWeBMoz', 
      icon: <Globe size={28} />, 
      colorClass: 'text-[#00ff88]',
      customTag: 'ONION_V3'
    },
    { 
      id: 'p2psales', 
      title: 'P2P_Syndicate', 
      icon: <Users size={28} />, 
      colorClass: 'text-[#ff8800]',
      customTag: 'MARKET'
    },
    { 
      id: 'remoterig', 
      title: 'Remote_Rig_OS', 
      icon: <Server size={28} />, 
      colorClass: 'text-[#00ff88]',
      customTag: 'ZOMBIE'
    },
    { 
      id: 'cybermap', 
      title: 'Cyber_Warfare_Map', 
      icon: <ShieldAlert size={28} />, 
      colorClass: 'text-[var(--alert-color)]',
      customTag: 'TACTICAL'
    },
    { 
      id: 'arcade', 
      title: 'Matrix_Arcade', 
      icon: <Gamepad2 size={28} />, 
      colorClass: 'text-[#00ff88]',
      customTag: 'CASINO'
    },
    { 
      id: 'binarydecoder', 
      title: 'Binary_Decoder', 
      icon: <Binary size={28} />, 
      colorClass: 'text-[#00ffff]',
      customTag: 'HEX_CODE'
    },
    { 
      id: 'chat', 
      title: 'Underground_IRC', 
      icon: <MessageSquare size={28} />, 
      colorClass: 'text-[#ff00ff]',
      customTag: 'RELAY'
    },
    { 
      id: 'explorer', 
      title: 'Kuvona_Explorer', 
      icon: <Folder size={28} />, 
      colorClass: 'text-[#00ff88]',
      customTag: 'FAT32'
    },
    { 
      id: 'exchange', 
      title: 'High_Roller_EX', 
      icon: <Briefcase size={28} />, 
      colorClass: 'text-[#ffcc00]',
      customTag: 'BROKER'
    },
    { 
      id: 'telegram', 
      title: 'Telegram_Syndicate', 
      icon: <Send size={28} />, 
      colorClass: 'text-[#58a6ff]',
      customTag: 'MTPROTO'
    },
    { 
      id: 'academy', 
      title: 'Kaya_Moz_Academy', 
      icon: <GraduationCap size={28} />, 
      colorClass: 'text-[#00ff88]',
      customTag: 'ACADEMY'
    },
    { 
      id: 'burlas', 
      title: 'Central_Burlas_BO', 
      icon: <Phone size={28} />, 
      colorClass: 'text-[#ff3333]',
      customTag: 'PRISON'
    },
    { 
      id: 'radio', 
      title: 'Kuvona_Walkie', 
      icon: <Radio size={28} />, 
      colorClass: 'text-[#00ff41]',
      customTag: 'PTT_VOICE'
    },
    { 
      id: 'virtualsim', 
      title: 'Gerador_SIM_Virtual', 
      icon: <CreditCard size={28} />, 
      colorClass: 'text-[#00ff88]',
      customTag: 'GHOST_SIM'
    },
    { 
      id: 'sos_cidadan', 
      title: 'SOS_Cidadão', 
      icon: <LifeBuoy size={28} />, 
      colorClass: 'text-[#00ffff]',
      customTag: 'CITIZEN'
    },
    { 
      id: 'codetester', 
      title: 'Code_Sandbox', 
      icon: <Code size={28} />, 
      colorClass: 'text-[#00ff88]',
      customTag: 'IDE'
    },
    { 
      id: 'virtualpc', 
      title: 'Virtual_PC', 
      icon: <Monitor size={28} />, 
      colorClass: 'text-[#00ffcc]',
      customTag: 'SUB_OS'
    },
    { 
      id: 'winsatellite', 
      title: 'Chapa_2000', 
      icon: <Radar size={28} />, 
      colorClass: 'text-[#00ff88]',
      customTag: 'RADAR'
    },
    { 
      id: 'winleviathan', 
      title: 'IA_Leviathan', 
      icon: <Bot size={28} />, 
      colorClass: 'text-[#ff0055]',
      customTag: 'ORACLE'
    },
    { 
      id: 'winreverse', 
      title: 'Engenharia_Rev', 
      icon: <Binary size={28} />, 
      colorClass: 'text-[#00ff88]',
      customTag: 'CRACK'
    },
    { 
      id: 'winpwned', 
      title: 'Scanner_Pwned', 
      icon: <Database size={28} />, 
      colorClass: 'text-[#ff3333]',
      customTag: 'REAL_LEAK'
    },
    { 
      id: 'winnetmon', 
      title: 'Monitor_Tráfego', 
      icon: <Activity size={28} />, 
      colorClass: 'text-[#00ff88]',
      customTag: 'ISP_FLOW'
    },
    { 
      id: 'winphish', 
      title: 'Treinador_SMS', 
      icon: <Smartphone size={28} />, 
      colorClass: 'text-[#ff8800]',
      customTag: 'PHISHING'
    },
    { 
      id: 'winidgen', 
      title: 'Gerador_ID_Secreta', 
      icon: <UserCheck size={28} />, 
      colorClass: 'text-[#00ffff]',
      customTag: 'RPG_AGENT'
    },
    { 
      id: 'wincrypto', 
      title: 'Bolsa_Ações', 
      icon: <Briefcase size={28} />, 
      colorClass: 'text-[#ffcc00]',
      customTag: 'STOCKS'
    },
    { 
      id: 'winiam', 
      title: 'IAM_Identidades', 
      icon: <ShieldCheck size={28} />, 
      colorClass: 'text-[#00ff88]',
      customTag: 'RBAC_ROOT'
    },
    { 
      id: 'winadmin', 
      title: 'Admin_Central', 
      icon: <Sliders size={28} />, 
      colorClass: 'text-[#00ff88]',
      customTag: 'ROOT_ADM'
    },
    { 
      id: 'wincircuits', 
      title: 'Portas_Lógicas', 
      icon: <Cpu size={28} />, 
      colorClass: 'text-[#00ffff]',
      customTag: 'GATES'
    },
    { 
      id: 'windisks', 
      title: 'Formatador_FS', 
      icon: <HardDrive size={28} />, 
      colorClass: 'text-[#ffcc00]',
      customTag: 'DEEP_FS'
    },
    { 
      id: 'winchemistry', 
      title: 'Alquimia_Lab', 
      icon: <FlaskConical size={28} />, 
      colorClass: 'text-[#ff00ff]',
      customTag: 'FUSION'
    },
    { 
      id: 'winhardware', 
      title: 'Monitor_Térmico', 
      icon: <Thermometer size={28} />, 
      colorClass: 'text-[#00ffcc]',
      customTag: 'HEAT_MON'
    },
    { 
      id: 'winnetworks', 
      title: 'Pinger_Regional', 
      icon: <Radio size={28} />, 
      colorClass: 'text-[#ff8800]',
      customTag: 'ICMP'
    },
    { 
      id: 'winassembly', 
      title: 'Máquina_Assembly', 
      icon: <Cpu size={28} />, 
      colorClass: 'text-[#00ff88]',
      customTag: 'ASM_VM'
    },
    { 
      id: 'winweather', 
      title: 'Clima_Espacial', 
      icon: <CloudRain size={28} />, 
      colorClass: 'text-[#00ffff]',
      customTag: 'INCM_SAT'
    },
    { 
      id: 'winbrowser', 
      title: 'Navegador_Web', 
      icon: <Globe size={28} />, 
      colorClass: 'text-[#00ffcc]',
      customTag: 'IFRAME'
    },
    { 
      id: 'winsandbox', 
      title: 'Sandbox_Móvel', 
      icon: <Smartphone size={28} />, 
      colorClass: 'text-[#00ff88]',
      customTag: 'APK_IPA'
    },
    { 
      id: 'windatabase', 
      title: 'SGBD_SQL_RAM', 
      icon: <Database size={28} />, 
      colorClass: 'text-[#00ff88]',
      customTag: 'IN_MEM'
    },
    { 
      id: 'winai', 
      title: 'Redes_Neuronais', 
      icon: <Brain size={28} />, 
      colorClass: 'text-[#ff00ff]',
      customTag: 'AI_PERC'
    },
    { 
      id: 'winrouters', 
      title: 'Roteadores_OSPF', 
      icon: <Network size={28} />, 
      colorClass: 'text-[#00ff88]',
      customTag: 'DIJKSTRA'
    },
    { 
      id: 'wincryptorsa', 
      title: 'Cifrador_RSA', 
      icon: <Key size={28} />, 
      colorClass: 'text-[#00ff88]',
      customTag: 'ASYM_KEY'
    },
    { 
      id: 'wincluster', 
      title: 'Nginx_Cluster', 
      icon: <Server size={28} />, 
      colorClass: 'text-[#00ff88]',
      customTag: 'ROUND_RB'
    },
    { 
      id: 'winram', 
      title: 'Memória_FIFO', 
      icon: <Cpu size={28} />, 
      colorClass: 'text-[#00ff88]',
      customTag: 'PAGING'
    },
    { 
      id: 'wayback', 
      title: 'The_Wayback_Engine', 
      icon: <History size={28} />, 
      colorClass: 'text-[#8800ff]',
      customTag: 'CHRONO'
    },
  ];

  return (
    <div className="absolute inset-0 p-4 flex flex-col flex-wrap gap-6 select-none content-start z-10 overflow-hidden">
      {/* Background Matrix/Cyberpunk Watermark Art */}
      <div className="absolute right-8 bottom-16 opacity-10 pointer-events-none flex flex-col items-end text-[var(--text-main)]">
        <pre className="text-[8px] sm:text-xs leading-none font-bold text-right">
{`
 ██████╗██╗   ██╗██████╗ ███████╗██████╗ 
██╔════╝╚██╗ ██╔╝██╔══██╗██╔════╝██╔══██╗
██║      ╚████╔╝ ██████╔╝█████╗  ██████╔╝
██║       ╚██╔╝  ██╔══██╗██╔══╝  ██╔══██╗
╚██████╗   ██║   ██████╔╝███████╗██║  ██║
 ╚═════╝   ╚═╝   ╚═════╝ ╚══════╝╚═╝  ╚═╝
`}
        </pre>
        <div className="text-sm sm:text-xl font-extrabold tracking-widest mt-2 border-t border-[var(--text-main)]/30 pt-1">
          DarKwEbMoz // THE MZN-MATRIX
        </div>
        <div className="text-xs text-[var(--text-muted)] tracking-wider">
          DEEPMETICAL PROTOCOL v6.0 // MAPUTO-BEIRA SECURE GRID
        </div>
      </div>

      {/* Render Desktop Icons */}
      {desktopIcons.map((item) => {
        const isOpen = windows[item.id]?.isOpen;
        return (
          <button
            key={item.id}
            onClick={() => {
              playSound('click');
              openWindow(item.id);
            }}
            className="w-24 flex flex-col items-center gap-1.5 p-2 rounded hover:bg-[var(--text-main)]/10 transition-colors cursor-pointer group text-center relative"
          >
            {/* Custom Icon Badge */}
            {item.customTag && (
              <span className="absolute -top-1 font-mono text-[8px] px-1 bg-black border border-[var(--border-color)]/40 text-[var(--text-muted)] group-hover:border-[var(--text-main)] group-hover:text-[var(--text-main)] scale-90">
                {item.customTag}
              </span>
            )}

            <div className={`w-12 h-12 bg-black/60 border-2 border-[var(--border-color)]/60 group-hover:border-[var(--text-main)] group-hover:scale-105 transition-all flex items-center justify-center ${item.colorClass} ${isOpen ? 'shadow-[0_0_15px_rgba(0,255,65,0.3)]' : ''}`}>
              {item.icon}
            </div>

            <div className="w-full">
              <div className="text-xs font-bold text-[var(--text-main)] leading-tight break-words group-hover:underline">
                {item.title}
              </div>
              {isOpen && (
                <div className="text-[8px] text-[var(--text-muted)] animate-pulse">
                  [ ATIVO ]
                </div>
              )}
            </div>
          </button>
        );
      })}

      {/* Satirical System Specs Notice */}
      <div className="absolute left-4 bottom-12 text-[9px] text-[var(--text-muted)] max-w-xs pointer-events-none hidden sm:block">
        <div className="font-bold text-[var(--text-main)]">// TELEMETRIA DO SISTEMA</div>
        <div>MEM: 640K (Suficiente para qualquer moçambicano)</div>
        <div>CPU: Zilog Z80 @ 3.5MHz (Refrigerado a 2M)</div>
        <div>REDE: Mcel 2G / Wi-Fi do Vizinho (Sinal Fraco)</div>
      </div>
    </div>
  );
};
