import { useState, useEffect } from 'react';
import { AppId, AppWindow, HardwareItem, MercadoItem, VirtualFile } from './types';
import { playSound } from './utils/sound';

// Components
import { Desktop } from './components/Desktop';
import { Taskbar } from './components/Taskbar';
import { StartMenu } from './components/StartMenu';
import { Window } from './components/Window';
import { BlackoutOverlay } from './components/BlackoutOverlay';
import { Achievements } from './components/Achievements';

// Apps
import { Terminal } from './components/apps/Terminal';
import { EdmGrid } from './components/apps/EdmGrid';
import { ScanFeitico } from './components/apps/ScanFeitico';
import { TradutorRude } from './components/apps/TradutorRude';
import { CentralDownloads } from './components/apps/CentralDownloads';
import { MobileHacker } from './components/apps/MobileHacker';
import { PcBuilder } from './components/apps/PcBuilder';
import { WaybackEngine } from './components/apps/WaybackEngine';
import { ChapaHyperdrive } from './components/apps/ChapaHyperdrive';
import { MercadoClandestino } from './components/apps/MercadoClandestino';
import { CyberCurandeiro } from './components/apps/CyberCurandeiro';
import { DarkWebMoz } from './components/apps/DarkWebMoz';
import { P2pSales } from './components/apps/P2pSales';
import { RemoteRig } from './components/apps/RemoteRig';
import { CyberWarfareMap } from './components/apps/CyberWarfareMap';

import { MatrixArcade } from './components/apps/MatrixArcade';
import { BinaryDecoder } from './components/apps/BinaryDecoder';
import { UndergroundChat } from './components/apps/UndergroundChat';
import { KuvonaExplorer } from './components/apps/KuvonaExplorer';
import { HighRollerExchange } from './components/apps/HighRollerExchange';
import { TelegramSyndicate } from './components/apps/TelegramSyndicate';
import { KayaMozAcademy } from './components/apps/KayaMozAcademy';
import { CentralBurlas } from './components/apps/CentralBurlas';
import { RadioTransceiver } from './components/apps/RadioTransceiver';
import { VirtualSim } from './components/apps/VirtualSim';
import { SosCidadao } from './components/apps/SosCidadao';
import { CodeTester } from './components/apps/CodeTester';
import { VirtualPc } from './components/apps/VirtualPc';
import { WinSatellite } from './components/apps/WinSatellite';
import { WinLeviathan } from './components/apps/WinLeviathan';
import { WinReverse } from './components/apps/WinReverse';
import { WinPwned } from './components/apps/WinPwned';
import { WinNetmon } from './components/apps/WinNetmon';
import { WinPhish } from './components/apps/WinPhish';
import { WinIdgen } from './components/apps/WinIdgen';
import { WinCrypto } from './components/apps/WinCrypto';
import { WinIam } from './components/apps/WinIam';
import { DataSavings } from './components/apps/DataSavings';
import { WinAdmin } from './components/apps/WinAdmin';
import { WinCircuits } from './components/apps/WinCircuits';
import { WinDisks } from './components/apps/WinDisks';
import { WinChemistry } from './components/apps/WinChemistry';
import { WinHardware } from './components/apps/WinHardware';
import { WinNetworks } from './components/apps/WinNetworks';
import { WinAssembly } from './components/apps/WinAssembly';
import { WinWeather } from './components/apps/WinWeather';

import { WinBrowser } from './components/apps/WinBrowser';
import { WinSandbox } from './components/apps/WinSandbox';
import { WinDatabase } from './components/apps/WinDatabase';
import { WinAi } from './components/apps/WinAi';
import { WinRouters } from './components/apps/WinRouters';
import { WinCryptoRsa } from './components/apps/WinCryptoRsa';
import { WinCluster } from './components/apps/WinCluster';
import { WinRam } from './components/apps/WinRam';

import { MozambiqueMapBg } from './components/MozambiqueMapBg';
import { WelcomeAlert } from './components/WelcomeAlert';
import { MatrixSidebar } from './components/MatrixSidebar';
import { NotifyOverlay } from './components/NotifyOverlay';
import { CyberThreatFeed } from './components/CyberThreatFeed';
import { notify, customConfirm } from './utils/notify';

// Icons
import { 
  Terminal as TermIcon, 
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

export default function App() {
  // --- STATE PERSISTENCE ---

  // Crypto-Meticais Balance
  const [meticais, setMeticais] = useState<number>(() => {
    const saved = localStorage.getItem('kuvona_meticais');
    return saved ? parseInt(saved, 10) : 0;
  });

  // Global System Multiplier
  const [systemMultiplier, setSystemMultiplier] = useState<number>(() => {
    const saved = localStorage.getItem('kuvona_system_multiplier');
    return saved ? parseInt(saved, 10) : 1;
  });

  // Bribed / Permanently Unlocked Apps
  const [unlockedApps, setUnlockedApps] = useState<string[]>(() => {
    const saved = localStorage.getItem('kuvona_unlocked_apps');
    return saved ? JSON.parse(saved) : [];
  });

  // Achievements
  const [achievements, setAchievements] = useState<string[]>(() => {
    const saved = localStorage.getItem('kuvona_achievements');
    return saved ? JSON.parse(saved) : [];
  });

  // CSS Theme Year
  const [themeYear, setThemeYear] = useState<string>(() => {
    return localStorage.getItem('kuvona_theme') || '2026';
  });

  // Hardware Upgrades
  const [hardware, setHardware] = useState<HardwareItem[]>(() => {
    const saved = localStorage.getItem('kuvona_hardware');
    if (saved) return JSON.parse(saved);
    return [
      { id: 'z80', name: 'Zilog Z80 @ 3.5MHz', cost: 50, hashrate: 1, count: 0, description: 'Processador vintage refrigerado a cerveja 2M.' },
      { id: 'mmx', name: 'Pentium MMX Modificado', cost: 250, hashrate: 6, count: 0, description: 'Encontrado no ferro-velho de Xipamanine. Roda liso.' },
      { id: 'voodoo', name: 'Placa Voodoo 3DFX', cost: 1200, hashrate: 35, count: 0, description: 'Gráficos 3D puros. Consome a energia de um quarteirão.' },
      { id: 'rasp', name: 'Rig 8x Raspberry Clones', cost: 5000, hashrate: 150, count: 0, description: 'Aglomerado de placas soldadas com arame farpado.' },
      { id: 'super', name: 'Supercomputador da UEM', cost: 25000, hashrate: 800, count: 0, description: 'Desviado do laboratório central durante as férias.' },
      { id: 'cahora', name: 'Reator Quântico de Cahora', cost: 100000, hashrate: 4000, count: 0, description: 'Conectado diretamente às turbinas da barragem.' },
    ];
  });

  // Mercado Clandestino Store items
  const [mercadoItems, setMercadoItems] = useState<MercadoItem[]>(() => {
    const saved = localStorage.getItem('kuvona_mercado');
    if (saved) return JSON.parse(saved);
    return [
      { id: 'vpn_caril', name: 'VPN com Cheiro de Caril', cost: 1500, purchased: false, description: 'Ofusca seus pacotes com aroma digital intenso de especiarias.', perk: '+15% de Rendimento de Mineração Global' },
      { id: 'incm_lic', name: 'Licença Fictícia do INCM', cost: 3000, purchased: false, description: 'Documento assinado pelo próprio Tio que autoriza frequências piratas.', perk: 'Reduz o risco da Polícia no Chapa_Hyperdrive em 30%' },
      { id: 'router_bless', name: 'Roteador Abençoado', cost: 7500, purchased: false, description: 'Antena Wi-Fi mergulhada em água sagrada ancestral.', perk: 'Garante o dobro de hashrate nas Rigs Clones e no Z80' }
    ];
  });

  // P2P Syndicate Keys / Payloads inventory
  const [p2pInventory, setP2pInventory] = useState<string[]>(() => {
    const saved = localStorage.getItem('kuvona_p2p_keys');
    return saved ? JSON.parse(saved) : [];
  });

  // Virtual Files for Kuvona Explorer (shared with Underground Chat)
  const [virtualFiles, setVirtualFiles] = useState<VirtualFile[]>(() => {
    const saved = localStorage.getItem('kuvona_virtual_files');
    return saved ? JSON.parse(saved) : [];
  });

  // --- LOCAL OS STATE ---

  const [windows, setWindows] = useState<Record<AppId, AppWindow>>({
    terminal: { id: 'terminal', title: 'Terminal_Root.sh', isOpen: true, isMinimized: false, zIndex: 100, defaultX: 30, defaultY: 30, defaultWidth: 520, defaultHeight: 340 },
    edm: { id: 'edm', title: 'EDM_Grid_Control', isOpen: false, isMinimized: false, zIndex: 90, defaultX: 60, defaultY: 60, defaultWidth: 440, defaultHeight: 380 },
    scan: { id: 'scan', title: 'Scan_Feitiço', isOpen: false, isMinimized: false, zIndex: 80, defaultX: 90, defaultY: 90, defaultWidth: 420, defaultHeight: 330, isLocked: true, bribeCost: 300 },
    tradutor: { id: 'tradutor', title: 'Tradutor_Rude', isOpen: false, isMinimized: false, zIndex: 70, defaultX: 120, defaultY: 120, defaultWidth: 460, defaultHeight: 310 },
    downloads: { id: 'downloads', title: 'Central_Downloads', isOpen: false, isMinimized: false, zIndex: 60, defaultX: 150, defaultY: 50, defaultWidth: 480, defaultHeight: 360 },
    mobile: { id: 'mobile', title: 'OS_Mobile_Hacker', isOpen: false, isMinimized: false, zIndex: 50, defaultX: 180, defaultY: 40, defaultWidth: 330, defaultHeight: 450 },
    pcbuilder: { id: 'pcbuilder', title: 'PC_Builder_Idle', isOpen: false, isMinimized: false, zIndex: 40, defaultX: 210, defaultY: 70, defaultWidth: 500, defaultHeight: 400 },
    chapa: { id: 'chapa', title: 'Chapa_Hyperdrive', isOpen: false, isMinimized: false, zIndex: 35, defaultX: 230, defaultY: 80, defaultWidth: 480, defaultHeight: 390, isLocked: true, bribeCost: 500 },
    mercado: { id: 'mercado', title: 'Mercado_Clandestino', isOpen: false, isMinimized: false, zIndex: 32, defaultX: 250, defaultY: 90, defaultWidth: 440, defaultHeight: 350 },
    curandeiro_app: { id: 'curandeiro_app', title: 'Cyber_Curandeiro', isOpen: false, isMinimized: false, zIndex: 28, defaultX: 270, defaultY: 100, defaultWidth: 450, defaultHeight: 370, isLocked: true, bribeCost: 800 },
    darkwebmoz: { id: 'darkwebmoz', title: 'DarkWeBMoz', isOpen: false, isMinimized: false, zIndex: 25, defaultX: 40, defaultY: 40, defaultWidth: 600, defaultHeight: 440, isLocked: true, bribeCost: 1200 },
    p2psales: { id: 'p2psales', title: 'P2P_Syndicate', isOpen: false, isMinimized: false, zIndex: 22, defaultX: 80, defaultY: 50, defaultWidth: 540, defaultHeight: 400, isLocked: true, bribeCost: 1500 },
    remoterig: { id: 'remoterig', title: 'Remote_Rig_OS', isOpen: false, isMinimized: false, zIndex: 18, defaultX: 110, defaultY: 60, defaultWidth: 560, defaultHeight: 420, isLocked: true, bribeCost: 2000 },
    cybermap: { id: 'cybermap', title: 'Cyber_Warfare_Map', isOpen: false, isMinimized: false, zIndex: 15, defaultX: 50, defaultY: 70, defaultWidth: 650, defaultHeight: 450, isLocked: true, bribeCost: 3000 },
    arcade: { id: 'arcade', title: 'Matrix_Arcade', isOpen: false, isMinimized: false, zIndex: 14, defaultX: 130, defaultY: 80, defaultWidth: 460, defaultHeight: 440 },
    binarydecoder: { id: 'binarydecoder', title: 'Binary_Decoder', isOpen: false, isMinimized: false, zIndex: 13, defaultX: 150, defaultY: 90, defaultWidth: 500, defaultHeight: 400 },
    chat: { id: 'chat', title: 'Underground_IRC', isOpen: false, isMinimized: false, zIndex: 11, defaultX: 170, defaultY: 100, defaultWidth: 550, defaultHeight: 380 },
    explorer: { id: 'explorer', title: 'Kuvona_Explorer', isOpen: false, isMinimized: false, zIndex: 10, defaultX: 190, defaultY: 110, defaultWidth: 520, defaultHeight: 390 },
    exchange: { id: 'exchange', title: 'High_Roller_EX', isOpen: false, isMinimized: false, zIndex: 9, defaultX: 210, defaultY: 120, defaultWidth: 580, defaultHeight: 430, isLocked: true, bribeCost: 5000 },
    telegram: { id: 'telegram', title: 'Telegram_Syndicate', isOpen: false, isMinimized: false, zIndex: 8, defaultX: 100, defaultY: 60, defaultWidth: 620, defaultHeight: 450 },
    academy: { id: 'academy', title: 'Kaya_Moz_Academy', isOpen: false, isMinimized: false, zIndex: 7, defaultX: 120, defaultY: 70, defaultWidth: 640, defaultHeight: 460 },
    burlas: { id: 'burlas', title: 'Central_Burlas_BO', isOpen: false, isMinimized: false, zIndex: 6, defaultX: 140, defaultY: 80, defaultWidth: 620, defaultHeight: 440 },
    radio: { id: 'radio', title: 'Transceptor_Radio', isOpen: false, isMinimized: false, zIndex: 5, defaultX: 160, defaultY: 90, defaultWidth: 500, defaultHeight: 420 },
    virtualsim: { id: 'virtualsim', title: 'Gerador_SIM_Virtual', isOpen: false, isMinimized: false, zIndex: 4, defaultX: 180, defaultY: 100, defaultWidth: 480, defaultHeight: 450 },
    sos_cidadan: { id: 'sos_cidadan', title: 'SOS_Cidadão', isOpen: false, isMinimized: false, zIndex: 3, defaultX: 200, defaultY: 110, defaultWidth: 550, defaultHeight: 420 },
    codetester: { id: 'codetester', title: 'Code_Sandbox_IDE', isOpen: false, isMinimized: false, zIndex: 2, defaultX: 60, defaultY: 60, defaultWidth: 680, defaultHeight: 450 },
    virtualpc: { id: 'virtualpc', title: 'Virtual_PC_SubOS', isOpen: false, isMinimized: false, zIndex: 1, defaultX: 100, defaultY: 80, defaultWidth: 620, defaultHeight: 460, isLocked: true, bribeCost: 4000 },
    winsatellite: { id: 'winsatellite', title: 'Chapa_2000_Radar', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 50, defaultY: 50, defaultWidth: 680, defaultHeight: 450, isLocked: true, bribeCost: 2000 },
    winleviathan: { id: 'winleviathan', title: 'IA_Leviathan_Chat', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 120, defaultY: 100, defaultWidth: 500, defaultHeight: 400, isLocked: true, bribeCost: 2500 },
    winreverse: { id: 'winreverse', title: 'Engenharia_Reversa', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 150, defaultY: 80, defaultWidth: 520, defaultHeight: 420, isLocked: true, bribeCost: 1500 },
    winpwned: { id: 'winpwned', title: 'Scanner_Pwned_Real', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 200, defaultY: 60, defaultWidth: 580, defaultHeight: 400 },
    winnetmon: { id: 'winnetmon', title: 'Monitor_Tráfego_ISP', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 70, defaultY: 70, defaultWidth: 500, defaultHeight: 400 },
    winphish: { id: 'winphish', title: 'Injetor_Phishing', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 130, defaultY: 50, defaultWidth: 480, defaultHeight: 450 },
    winidgen: { id: 'winidgen', title: 'Gerador_Identidade', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 160, defaultY: 90, defaultWidth: 460, defaultHeight: 420 },
    wincrypto: { id: 'wincrypto', title: 'Bolsa_Subterrânea', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 210, defaultY: 60, defaultWidth: 540, defaultHeight: 430 },
    winiam: { id: 'winiam', title: 'IAM_Identidades_Permissões', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 130, defaultY: 80, defaultWidth: 550, defaultHeight: 450 },
    datasavings: { id: 'datasavings', title: 'MZN_DataPool_Saver', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 100, defaultY: 90, defaultWidth: 560, defaultHeight: 440 },
    winadmin: { id: 'winadmin', title: 'Admin_Central_Panel', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 120, defaultY: 60, defaultWidth: 480, defaultHeight: 400 },
    wincircuits: { id: 'wincircuits', title: 'Hardware_Logic_Gates', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 140, defaultY: 70, defaultWidth: 500, defaultHeight: 430 },
    windisks: { id: 'windisks', title: 'Media_Formatter_FS', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 160, defaultY: 80, defaultWidth: 480, defaultHeight: 410 },
    winchemistry: { id: 'winchemistry', title: 'Alquimia_Fusão_Lab', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 180, defaultY: 50, defaultWidth: 500, defaultHeight: 450 },
    winhardware: { id: 'winhardware', title: 'Performance_Hardware', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 200, defaultY: 90, defaultWidth: 480, defaultHeight: 400 },
    winnetworks: { id: 'winnetworks', title: 'Simulador_Redes_Pings', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 220, defaultY: 60, defaultWidth: 500, defaultHeight: 420 },
    winassembly: { id: 'winassembly', title: 'Compilador_Assembly', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 240, defaultY: 50, defaultWidth: 640, defaultHeight: 440 },
    winweather: { id: 'winweather', title: 'Clima_Espacial_INCM', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 260, defaultY: 70, defaultWidth: 460, defaultHeight: 410 },
    winbrowser: { id: 'winbrowser', title: 'Navegador_Integrado', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 40, defaultY: 40, defaultWidth: 620, defaultHeight: 440 },
    winsandbox: { id: 'winsandbox', title: 'Instalador_Sandbox', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 80, defaultY: 60, defaultWidth: 540, defaultHeight: 420 },
    windatabase: { id: 'windatabase', title: 'SGBD_SQL_Engine', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 100, defaultY: 80, defaultWidth: 600, defaultHeight: 430 },
    winai: { id: 'winai', title: 'Redes_Neuronais_IA', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 130, defaultY: 50, defaultWidth: 640, defaultHeight: 460, isLocked: true, bribeCost: 3500 },
    winrouters: { id: 'winrouters', title: 'Roteamento_Dijkstra', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 160, defaultY: 90, defaultWidth: 580, defaultHeight: 440, isLocked: true, bribeCost: 2800 },
    wincryptorsa: { id: 'wincryptorsa', title: 'Criptografia_RSA', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 190, defaultY: 70, defaultWidth: 560, defaultHeight: 410 },
    wincluster: { id: 'wincluster', title: 'Load_Balancer_Nginx', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 210, defaultY: 60, defaultWidth: 500, defaultHeight: 450, isLocked: true, bribeCost: 4500 },
    winram: { id: 'winram', title: 'Gestor_RAM_FIFO', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 230, defaultY: 100, defaultWidth: 480, defaultHeight: 400 },
    wayback: { id: 'wayback', title: 'The_Wayback_Engine', isOpen: false, isMinimized: false, zIndex: 0, defaultX: 290, defaultY: 110, defaultWidth: 460, defaultHeight: 330 },
  });

  const [activeWindowId, setActiveWindowId] = useState<AppId | null>('terminal');
  const [, setMaxZIndex] = useState<number>(100);

  // System Menus & Overlays
  const [openMenu, setOpenMenu] = useState<boolean>(false);
  const [isBlackout, setIsBlackout] = useState<boolean>(false);
  const [showAchievements, setShowAchievements] = useState<boolean>(false);

  // Transient Blessing multiplier
  const [blessingActive, setBlessingActive] = useState<boolean>(false);

  // --- SIDE EFFECTS FOR PERSISTENCE & THEMES ---

  useEffect(() => {
    localStorage.setItem('kuvona_meticais', meticais.toString());
  }, [meticais]);

  useEffect(() => {
    localStorage.setItem('kuvona_unlocked_apps', JSON.stringify(unlockedApps));
  }, [unlockedApps]);

  useEffect(() => {
    localStorage.setItem('kuvona_achievements', JSON.stringify(achievements));
  }, [achievements]);

  useEffect(() => {
    localStorage.setItem('kuvona_theme', themeYear);
    if (themeYear === '1982' || themeYear === '2088') {
      document.documentElement.setAttribute('data-theme', themeYear);
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [themeYear]);

  useEffect(() => {
    localStorage.setItem('kuvona_hardware', JSON.stringify(hardware));
  }, [hardware]);

  useEffect(() => {
    localStorage.setItem('kuvona_mercado', JSON.stringify(mercadoItems));
  }, [mercadoItems]);

  useEffect(() => {
    localStorage.setItem('kuvona_p2p_keys', JSON.stringify(p2pInventory));
  }, [p2pInventory]);

  useEffect(() => {
    localStorage.setItem('kuvona_virtual_files', JSON.stringify(virtualFiles));
  }, [virtualFiles]);

  useEffect(() => {
    localStorage.setItem('kuvona_system_multiplier', systemMultiplier.toString());
  }, [systemMultiplier]);

  // --- AUTOMATED PASSIVE MINING ACCRUAL LOOP ---

  useEffect(() => {
    const hasVpn = mercadoItems.find(m => m.id === 'vpn_caril')?.purchased || false;
    const hasRouterBless = mercadoItems.find(m => m.id === 'router_bless')?.purchased || false;

    let totalHash = hardware.reduce((acc, item) => {
      let base = item.hashrate;
      if (hasRouterBless && (item.id === 'z80' || item.id === 'rasp')) {
        base *= 2;
      }
      return acc + (base * item.count);
    }, 0);

    if (totalHash <= 0) return;

    if (hasVpn) { totalHash *= 1.15; }
    if (blessingActive) { totalHash *= 2; }
    
    // Aplica o Multiplicador do Sistema (ex: Modo Engenheiro x100)
    totalHash *= systemMultiplier;

    const finalAccrual = Math.floor(totalHash);

    const interval = setInterval(() => {
      setMeticais(prev => prev + finalAccrual);
    }, 1000);

    return () => clearInterval(interval);
  }, [hardware, mercadoItems, blessingActive, systemMultiplier]);

  // --- HACKER RANK COMPUTATION ---

  const getHackerRank = () => {
    if (meticais >= 2000000000) return "Administrador Supremo";
    if (meticais >= 500000 || achievements.length >= 18) return "Arquiteto da MZN-Matrix";
    if (meticais >= 100000 || achievements.length >= 14) return "Ciborgue da Matola";
    if (meticais >= 40000 || achievements.length >= 10) return "Comandante de Botnets";
    if (meticais >= 10000 || achievements.length >= 6) return "Cyber-Curandeiro";
    return "Curioso";
  };

  // --- WINDOW MANAGEMENT HANDLERS ---

  const focusWindow = (id: AppId) => {
    setMaxZIndex(prev => {
      const next = prev + 1;
      setWindows(wins => ({
        ...wins,
        [id]: { ...wins[id], zIndex: next, isMinimized: false }
      }));
      return next;
    });
    setActiveWindowId(id);
  };

  const openWindow = (id: AppId) => {
    const target = windows[id];
    if (target?.isLocked && !unlockedApps.includes(id)) {
      playSound('error');
      const cost = target.bribeCost || 500;
      
      customConfirm(
        `/// APLICAÇÃO BLOQUEADA ///\n\nO aplicativo "${target.title.split(' ')[0]}" requer propina de liberação.\nCusto para subornar o sistema: ${cost} cMZN.\n\nDeseja pagar o suborno e desbloquear este utilitário para sempre?`
      ).then(confirmBribe => {
        if (confirmBribe) {
          if (meticais >= cost) {
            playSound('coin');
            setMeticais(m => m - cost);
            setUnlockedApps(prev => [...prev, id]);
            notify(`Suborno aceito! O aplicativo "${target.title.split(' ')[0]}" foi destrancado no kernel.`, 'success', 'SISTEMA LIBERADO');
            
            // Abre a janela logo a seguir
            setWindows(wins => ({
              ...wins,
              [id]: { ...wins[id], isOpen: true, isMinimized: false }
            }));
            focusWindow(id);
          } else {
            playSound('error');
            notify(`Você possui apenas ${meticais} cMZN. O suborno requer ${cost} Cripto-Meticais! Cumpra missões no Terminal ou OS_Mobile_Hacker para acumular moedas.`, 'error', 'SALDO INSUFICIENTE');
          }
        }
      });
      return;
    }

    setWindows(wins => ({
      ...wins,
      [id]: { ...wins[id], isOpen: true, isMinimized: false }
    }));
    focusWindow(id);
  };

  const closeWindow = (id: AppId) => {
    setWindows(wins => ({
      ...wins,
      [id]: { ...wins[id], isOpen: false }
    }));
    if (activeWindowId === id) {
      setActiveWindowId(null);
    }
  };

  const toggleMinimizeWindow = (id: AppId) => {
    setWindows(wins => {
      const target = wins[id];
      const nextState = !target.isMinimized;
      return {
        ...wins,
        [id]: { ...target, isMinimized: nextState }
      };
    });
  };

  // --- ECONOMY & UTILITIES ---

  const addAchievement = (id: string) => {
    setAchievements(prev => {
      if (!prev.includes(id)) {
        playSound('success');
        return [...prev, id];
      }
      return prev;
    });
  };

  const buyHardware = (id: string) => {
    const item = hardware.find(h => h.id === id);
    if (!item) return;

    if (meticais >= item.cost) {
      setMeticais(m => m - item.cost);
      setHardware(prev => prev.map(h => {
        if (h.id === id) {
          return { 
            ...h, 
            count: h.count + 1,
            cost: Math.floor(h.cost * 1.3) 
          };
        }
        return h;
      }));
    }
  };

  const buyMercadoItem = (id: string) => {
    const item = mercadoItems.find(m => m.id === id);
    if (!item || item.purchased) return;

    if (meticais >= item.cost) {
      setMeticais(m => m - item.cost);
      setMercadoItems(prev => prev.map(m => {
        if (m.id === id) {
          return { ...m, purchased: true };
        }
        return m;
      }));
      addAchievement('mercado_buyer');
    }
  };

  const addP2pItem = (payload: string) => {
    setP2pInventory(prev => {
      if (!prev.includes(payload)) {
        return [...prev, payload];
      }
      return prev;
    });
  };

  const addVirtualFile = (fileName: string, content: string, executableAction?: string) => {
    const newFile: VirtualFile = {
      id: `file_${Date.now()}`,
      name: fileName,
      path: 'D:/P2P_VAULT',
      type: executableAction || fileName.endsWith('.sh') ? 'executable' : 'file',
      size: `${Math.floor(2 + Math.random() * 80)} KB`,
      content: content,
      executableAction: executableAction
    };

    setVirtualFiles(prev => [...prev, newFile]);
  };

  const deleteVirtualFile = (id: string) => {
    setVirtualFiles(prev => prev.filter(f => f.id !== id));
  };

  const triggerOracleBlessing = () => {
    setBlessingActive(true);
    setTimeout(() => {
      setBlessingActive(false);
    }, 25000);
  };

  const triggerPanic = () => {
    // Adiciona a conquista para que fique registrada se o utilizador retornar ou presenciar
    addAchievement('panic_button_pic');

    // Esvazia as chaves perigosas da sessão local
    localStorage.removeItem('kuvona_meticais');
    localStorage.removeItem('kuvona_theme');
    localStorage.removeItem('kuvona_hardware');
    localStorage.removeItem('kuvona_mercado');
    localStorage.removeItem('kuvona_p2p_keys');
    localStorage.removeItem('kuvona_virtual_files');

    // Instantly ejetar
    window.location.href = "https://en.wikipedia.org/wiki/Cat";
  };

  const hasIncmLicense = mercadoItems.find(m => m.id === 'incm_lic')?.purchased || false;

  // --- RENDER ---

  return (
    <div className="w-screen h-screen overflow-hidden relative bg-[var(--bg-base)] select-none crt-screen">
      
      {/* Real-time Cyber Threat Intelligence Ticker */}
      <CyberThreatFeed />

      {/* Global Scanline Overlay */}
      <div className="crt-overlay" />

      {/* Advanced Cybernetic Matrix Outline Map of Mozambique */}
      <MozambiqueMapBg />

      {/* Primary Desktop Interface */}
      <Desktop 
        windows={windows} 
        openWindow={openWindow} 
      />

      {/* Floating Application Windows */}

      {/* 1. Terminal */}
      <Window
        id="terminal"
        title={windows.terminal.title}
        icon={<TermIcon size={14} />}
        defaultX={windows.terminal.defaultX}
        defaultY={windows.terminal.defaultY}
        defaultWidth={windows.terminal.defaultWidth}
        defaultHeight={windows.terminal.defaultHeight}
        isOpen={windows.terminal.isOpen}
        isMinimized={windows.terminal.isMinimized}
        zIndex={windows.terminal.zIndex}
        onClose={() => closeWindow('terminal')}
        onMinimize={() => toggleMinimizeWindow('terminal')}
        onFocus={() => focusWindow('terminal')}
        headerClassName="bg-[#0e0e0e]"
      >
        <Terminal 
          meticais={meticais} 
          setMeticais={setMeticais} 
          addAchievement={addAchievement} 
        />
      </Window>

      {/* 2. EDM Grid Control */}
      <Window
        id="edm"
        title={windows.edm.title}
        icon={<Zap size={14} className="text-[var(--alert-color)]" />}
        defaultX={windows.edm.defaultX}
        defaultY={windows.edm.defaultY}
        defaultWidth={windows.edm.defaultWidth}
        defaultHeight={windows.edm.defaultHeight}
        isOpen={windows.edm.isOpen}
        isMinimized={windows.edm.isMinimized}
        zIndex={windows.edm.zIndex}
        onClose={() => closeWindow('edm')}
        onMinimize={() => toggleMinimizeWindow('edm')}
        onFocus={() => focusWindow('edm')}
        headerClassName="bg-[#1a0000]"
      >
        <EdmGrid 
          triggerBlackout={() => setIsBlackout(true)} 
          addAchievement={addAchievement} 
        />
      </Window>

      {/* 3. Scan Feitiço */}
      <Window
        id="scan"
        title={windows.scan.title}
        icon={<Eye size={14} className="text-[#00ffff]" />}
        defaultX={windows.scan.defaultX}
        defaultY={windows.scan.defaultY}
        defaultWidth={windows.scan.defaultWidth}
        defaultHeight={windows.scan.defaultHeight}
        isOpen={windows.scan.isOpen}
        isMinimized={windows.scan.isMinimized}
        zIndex={windows.scan.zIndex}
        onClose={() => closeWindow('scan')}
        onMinimize={() => toggleMinimizeWindow('scan')}
        onFocus={() => focusWindow('scan')}
        headerClassName="bg-[#001a1a]"
      >
        <ScanFeitico 
          addAchievement={addAchievement} 
        />
      </Window>

      {/* 4. Tradutor Rude */}
      <Window
        id="tradutor"
        title={windows.tradutor.title}
        icon={<Cpu size={14} className="text-[#ff00ff]" />}
        defaultX={windows.tradutor.defaultX}
        defaultY={windows.tradutor.defaultY}
        defaultWidth={windows.tradutor.defaultWidth}
        defaultHeight={windows.tradutor.defaultHeight}
        isOpen={windows.tradutor.isOpen}
        isMinimized={windows.tradutor.isMinimized}
        zIndex={windows.tradutor.zIndex}
        onClose={() => closeWindow('tradutor')}
        onMinimize={() => toggleMinimizeWindow('tradutor')}
        onFocus={() => focusWindow('tradutor')}
        headerClassName="bg-[#1a001a]"
      >
        <TradutorRude 
          addAchievement={addAchievement} 
        />
      </Window>

      {/* 5. Central Downloads */}
      <Window
        id="downloads"
        title={windows.downloads.title}
        icon={<Download size={14} className="text-[#ffff00]" />}
        defaultX={windows.downloads.defaultX}
        defaultY={windows.downloads.defaultY}
        defaultWidth={windows.downloads.defaultWidth}
        defaultHeight={windows.downloads.defaultHeight}
        isOpen={windows.downloads.isOpen}
        isMinimized={windows.downloads.isMinimized}
        zIndex={windows.downloads.zIndex}
        onClose={() => closeWindow('downloads')}
        onMinimize={() => toggleMinimizeWindow('downloads')}
        onFocus={() => focusWindow('downloads')}
        headerClassName="bg-[#1a1a00]"
      >
        <CentralDownloads 
          addAchievement={addAchievement} 
        />
      </Window>

      {/* 6. OS Mobile Hacker */}
      <Window
        id="mobile"
        title={windows.mobile.title}
        icon={<Smartphone size={14} className="text-[#ff8800]" />}
        defaultX={windows.mobile.defaultX}
        defaultY={windows.mobile.defaultY}
        defaultWidth={windows.mobile.defaultWidth}
        defaultHeight={windows.mobile.defaultHeight}
        isOpen={windows.mobile.isOpen}
        isMinimized={windows.mobile.isMinimized}
        zIndex={windows.mobile.zIndex}
        onClose={() => closeWindow('mobile')}
        onMinimize={() => toggleMinimizeWindow('mobile')}
        onFocus={() => focusWindow('mobile')}
        headerClassName="bg-[#1a0f00]"
      >
        <MobileHacker 
          meticais={meticais} 
          setMeticais={setMeticais} 
          addAchievement={addAchievement} 
        />
      </Window>

      {/* 7. PC Builder Idle */}
      <Window
        id="pcbuilder"
        title={windows.pcbuilder.title}
        icon={<HardDrive size={14} className="text-[#00ff88]" />}
        defaultX={windows.pcbuilder.defaultX}
        defaultY={windows.pcbuilder.defaultY}
        defaultWidth={windows.pcbuilder.defaultWidth}
        defaultHeight={windows.pcbuilder.defaultHeight}
        isOpen={windows.pcbuilder.isOpen}
        isMinimized={windows.pcbuilder.isMinimized}
        zIndex={windows.pcbuilder.zIndex}
        onClose={() => closeWindow('pcbuilder')}
        onMinimize={() => toggleMinimizeWindow('pcbuilder')}
        onFocus={() => focusWindow('pcbuilder')}
        headerClassName="bg-[#001a0e]"
      >
        <PcBuilder 
          meticais={meticais} 
          setMeticais={setMeticais} 
          hardware={hardware} 
          buyHardware={buyHardware} 
          addAchievement={addAchievement}
        />
      </Window>

      {/* 8. Chapa 100 Hyperdrive */}
      <Window
        id="chapa"
        title={windows.chapa.title}
        icon={<Truck size={14} className="text-[#ff5500]" />}
        defaultX={windows.chapa.defaultX}
        defaultY={windows.chapa.defaultY}
        defaultWidth={windows.chapa.defaultWidth}
        defaultHeight={windows.chapa.defaultHeight}
        isOpen={windows.chapa.isOpen}
        isMinimized={windows.chapa.isMinimized}
        zIndex={windows.chapa.zIndex}
        onClose={() => closeWindow('chapa')}
        onMinimize={() => toggleMinimizeWindow('chapa')}
        onFocus={() => focusWindow('chapa')}
        headerClassName="bg-[#1a0800]"
      >
        <ChapaHyperdrive
          meticais={meticais}
          setMeticais={setMeticais}
          addAchievement={addAchievement}
          hasIncmLicense={hasIncmLicense}
        />
      </Window>

      {/* 9. Mercado Clandestino */}
      <Window
        id="mercado"
        title={windows.mercado.title}
        icon={<ShoppingCart size={14} className="text-[#ffcc00]" />}
        defaultX={windows.mercado.defaultX}
        defaultY={windows.mercado.defaultY}
        defaultWidth={windows.mercado.defaultWidth}
        defaultHeight={windows.mercado.defaultHeight}
        isOpen={windows.mercado.isOpen}
        isMinimized={windows.mercado.isMinimized}
        zIndex={windows.mercado.zIndex}
        onClose={() => closeWindow('mercado')}
        onMinimize={() => toggleMinimizeWindow('mercado')}
        onFocus={() => focusWindow('mercado')}
        headerClassName="bg-[#1a1300]"
      >
        <MercadoClandestino
          meticais={meticais}
          mercadoItems={mercadoItems}
          buyMercadoItem={buyMercadoItem}
        />
      </Window>

      {/* 10. Cyber Curandeiro AI */}
      <Window
        id="curandeiro_app"
        title={windows.curandeiro_app.title}
        icon={<Sparkles size={14} className="text-[#ff00ff]" />}
        defaultX={windows.curandeiro_app.defaultX}
        defaultY={windows.curandeiro_app.defaultY}
        defaultWidth={windows.curandeiro_app.defaultWidth}
        defaultHeight={windows.curandeiro_app.defaultHeight}
        isOpen={windows.curandeiro_app.isOpen}
        isMinimized={windows.curandeiro_app.isMinimized}
        zIndex={windows.curandeiro_app.zIndex}
        onClose={() => closeWindow('curandeiro_app')}
        onMinimize={() => toggleMinimizeWindow('curandeiro_app')}
        onFocus={() => focusWindow('curandeiro_app')}
        headerClassName="bg-[#1a001a]"
      >
        <CyberCurandeiro
          addAchievement={addAchievement}
          triggerBlessing={triggerOracleBlessing}
        />
      </Window>

      {/* 11. DarkWeBMoz */}
      <Window
        id="darkwebmoz"
        title={windows.darkwebmoz.title}
        icon={<Globe size={14} className="text-[#00ff88]" />}
        defaultX={windows.darkwebmoz.defaultX}
        defaultY={windows.darkwebmoz.defaultY}
        defaultWidth={windows.darkwebmoz.defaultWidth}
        defaultHeight={windows.darkwebmoz.defaultHeight}
        isOpen={windows.darkwebmoz.isOpen}
        isMinimized={windows.darkwebmoz.isMinimized}
        zIndex={windows.darkwebmoz.zIndex}
        onClose={() => closeWindow('darkwebmoz')}
        onMinimize={() => toggleMinimizeWindow('darkwebmoz')}
        onFocus={() => focusWindow('darkwebmoz')}
        headerClassName="bg-[#031a0e]"
      >
        <DarkWebMoz
          meticais={meticais}
          setMeticais={setMeticais}
          addAchievement={addAchievement}
          openP2pSales={() => openWindow('p2psales')}
          openRemoteRig={() => openWindow('remoterig')}
        />
      </Window>

      {/* 12. P2P Syndicate */}
      <Window
        id="p2psales"
        title={windows.p2psales.title}
        icon={<Users size={14} className="text-[#ff8800]" />}
        defaultX={windows.p2psales.defaultX}
        defaultY={windows.p2psales.defaultY}
        defaultWidth={windows.p2psales.defaultWidth}
        defaultHeight={windows.p2psales.defaultHeight}
        isOpen={windows.p2psales.isOpen}
        isMinimized={windows.p2psales.isMinimized}
        zIndex={windows.p2psales.zIndex}
        onClose={() => closeWindow('p2psales')}
        onMinimize={() => toggleMinimizeWindow('p2psales')}
        onFocus={() => focusWindow('p2psales')}
        headerClassName="bg-[#1a0d00]"
      >
        <P2pSales
          meticais={meticais}
          setMeticais={setMeticais}
          p2pInventory={p2pInventory}
          addP2pItem={addP2pItem}
          addAchievement={addAchievement}
        />
      </Window>

      {/* 13. Remote Rig OS */}
      <Window
        id="remoterig"
        title={windows.remoterig.title}
        icon={<Server size={14} className="text-[#00ff88]" />}
        defaultX={windows.remoterig.defaultX}
        defaultY={windows.remoterig.defaultY}
        defaultWidth={windows.remoterig.defaultWidth}
        defaultHeight={windows.remoterig.defaultHeight}
        isOpen={windows.remoterig.isOpen}
        isMinimized={windows.remoterig.isMinimized}
        zIndex={windows.remoterig.zIndex}
        onClose={() => closeWindow('remoterig')}
        onMinimize={() => toggleMinimizeWindow('remoterig')}
        onFocus={() => focusWindow('remoterig')}
        headerClassName="bg-[#001a0e]"
      >
        <RemoteRig
          meticais={meticais}
          setMeticais={setMeticais}
          p2pInventory={p2pInventory}
          addP2pItem={addP2pItem}
          addAchievement={addAchievement}
        />
      </Window>

      {/* 14. Cyber Warfare Map */}
      <Window
        id="cybermap"
        title={windows.cybermap.title}
        icon={<ShieldAlert size={14} className="text-[var(--alert-color)]" />}
        defaultX={windows.cybermap.defaultX}
        defaultY={windows.cybermap.defaultY}
        defaultWidth={windows.cybermap.defaultWidth}
        defaultHeight={windows.cybermap.defaultHeight}
        isOpen={windows.cybermap.isOpen}
        isMinimized={windows.cybermap.isMinimized}
        zIndex={windows.cybermap.zIndex}
        onClose={() => closeWindow('cybermap')}
        onMinimize={() => toggleMinimizeWindow('cybermap')}
        onFocus={() => focusWindow('cybermap')}
        headerClassName="bg-[#1a0000]"
      >
        <CyberWarfareMap
          meticais={meticais}
          setMeticais={setMeticais}
          p2pInventory={p2pInventory}
          addAchievement={addAchievement}
        />
      </Window>

      {/* 15. Matrix Retro Arcade (NEW) */}
      <Window
        id="arcade"
        title={windows.arcade.title}
        icon={<Gamepad2 size={14} className="text-[#00ff88]" />}
        defaultX={windows.arcade.defaultX}
        defaultY={windows.arcade.defaultY}
        defaultWidth={windows.arcade.defaultWidth}
        defaultHeight={windows.arcade.defaultHeight}
        isOpen={windows.arcade.isOpen}
        isMinimized={windows.arcade.isMinimized}
        zIndex={windows.arcade.zIndex}
        onClose={() => closeWindow('arcade')}
        onMinimize={() => toggleMinimizeWindow('arcade')}
        onFocus={() => focusWindow('arcade')}
        headerClassName="bg-[#001a0e]"
      >
        <MatrixArcade
          setMeticais={setMeticais}
          addAchievement={addAchievement}
        />
      </Window>

      {/* 16. Binary Matrix Decoder (NEW) */}
      <Window
        id="binarydecoder"
        title={windows.binarydecoder.title}
        icon={<Binary size={14} className="text-[#00ffff]" />}
        defaultX={windows.binarydecoder.defaultX}
        defaultY={windows.binarydecoder.defaultY}
        defaultWidth={windows.binarydecoder.defaultWidth}
        defaultHeight={windows.binarydecoder.defaultHeight}
        isOpen={windows.binarydecoder.isOpen}
        isMinimized={windows.binarydecoder.isMinimized}
        zIndex={windows.binarydecoder.zIndex}
        onClose={() => closeWindow('binarydecoder')}
        onMinimize={() => toggleMinimizeWindow('binarydecoder')}
        onFocus={() => focusWindow('binarydecoder')}
        headerClassName="bg-[#001a1a]"
      >
        <BinaryDecoder
          addP2pItem={addP2pItem}
          addAchievement={addAchievement}
        />
      </Window>

      {/* 17. Underground IRC Chat (NEW) */}
      <Window
        id="chat"
        title={windows.chat.title}
        icon={<MessageSquare size={14} className="text-[#ff00ff]" />}
        defaultX={windows.chat.defaultX}
        defaultY={windows.chat.defaultY}
        defaultWidth={windows.chat.defaultWidth}
        defaultHeight={windows.chat.defaultHeight}
        isOpen={windows.chat.isOpen}
        isMinimized={windows.chat.isMinimized}
        zIndex={windows.chat.zIndex}
        onClose={() => closeWindow('chat')}
        onMinimize={() => toggleMinimizeWindow('chat')}
        onFocus={() => focusWindow('chat')}
        headerClassName="bg-[#1a001a]"
      >
        <UndergroundChat
          meticais={meticais}
          setMeticais={setMeticais}
          addVirtualFile={addVirtualFile}
          addAchievement={addAchievement}
        />
      </Window>

      {/* 18. Kuvona File Explorer (NEW) */}
      <Window
        id="explorer"
        title={windows.explorer.title}
        icon={<Folder size={14} className="text-[#00ff88]" />}
        defaultX={windows.explorer.defaultX}
        defaultY={windows.explorer.defaultY}
        defaultWidth={windows.explorer.defaultWidth}
        defaultHeight={windows.explorer.defaultHeight}
        isOpen={windows.explorer.isOpen}
        isMinimized={windows.explorer.isMinimized}
        zIndex={windows.explorer.zIndex}
        onClose={() => closeWindow('explorer')}
        onMinimize={() => toggleMinimizeWindow('explorer')}
        onFocus={() => focusWindow('explorer')}
        headerClassName="bg-[#001a0e]"
      >
        <KuvonaExplorer
          virtualFiles={virtualFiles}
          deleteVirtualFile={deleteVirtualFile}
          addP2pItem={addP2pItem}
          addAchievement={addAchievement}
        />
      </Window>

      {/* 19. High Roller Exchange (NEW) */}
      <Window
        id="exchange"
        title={windows.exchange.title}
        icon={<Briefcase size={14} className="text-[#ffcc00]" />}
        defaultX={windows.exchange.defaultX}
        defaultY={windows.exchange.defaultY}
        defaultWidth={windows.exchange.defaultWidth}
        defaultHeight={windows.exchange.defaultHeight}
        isOpen={windows.exchange.isOpen}
        isMinimized={windows.exchange.isMinimized}
        zIndex={windows.exchange.zIndex}
        onClose={() => closeWindow('exchange')}
        onMinimize={() => toggleMinimizeWindow('exchange')}
        onFocus={() => focusWindow('exchange')}
        headerClassName="bg-[#1a1a00]"
      >
        <HighRollerExchange
          meticais={meticais}
          setMeticais={setMeticais}
          p2pInventory={p2pInventory}
          addAchievement={addAchievement}
        />
      </Window>

      {/* 20. Telegram Syndicate (NEW) */}
      <Window
        id="telegram"
        title={windows.telegram.title}
        icon={<Send size={14} className="text-[#58a6ff]" />}
        defaultX={windows.telegram.defaultX}
        defaultY={windows.telegram.defaultY}
        defaultWidth={windows.telegram.defaultWidth}
        defaultHeight={windows.telegram.defaultHeight}
        isOpen={windows.telegram.isOpen}
        isMinimized={windows.telegram.isMinimized}
        zIndex={windows.telegram.zIndex}
        onClose={() => closeWindow('telegram')}
        onMinimize={() => toggleMinimizeWindow('telegram')}
        onFocus={() => focusWindow('telegram')}
        headerClassName="bg-[#17212b]"
      >
        <TelegramSyndicate
          addVirtualFile={addVirtualFile}
          addAchievement={addAchievement}
        />
      </Window>

      {/* 21. Kaya Moz Academy (NEW) */}
      <Window
        id="academy"
        title={windows.academy.title}
        icon={<GraduationCap size={14} className="text-[#00ff88]" />}
        defaultX={windows.academy.defaultX}
        defaultY={windows.academy.defaultY}
        defaultWidth={windows.academy.defaultWidth}
        defaultHeight={windows.academy.defaultHeight}
        isOpen={windows.academy.isOpen}
        isMinimized={windows.academy.isMinimized}
        zIndex={windows.academy.zIndex}
        onClose={() => closeWindow('academy')}
        onMinimize={() => toggleMinimizeWindow('academy')}
        onFocus={() => focusWindow('academy')}
        headerClassName="bg-[#001a0e]"
      >
        <KayaMozAcademy
          meticais={meticais}
          setMeticais={setMeticais}
          p2pListings={[]}
          addAchievement={addAchievement}
        />
      </Window>

      {/* 22. Central de Burlas (NEW) */}
      <Window
        id="burlas"
        title={windows.burlas.title}
        icon={<Phone size={14} className="text-[#ff3333]" />}
        defaultX={windows.burlas.defaultX}
        defaultY={windows.burlas.defaultY}
        defaultWidth={windows.burlas.defaultWidth}
        defaultHeight={windows.burlas.defaultHeight}
        isOpen={windows.burlas.isOpen}
        isMinimized={windows.burlas.isMinimized}
        zIndex={windows.burlas.zIndex}
        onClose={() => closeWindow('burlas')}
        onMinimize={() => toggleMinimizeWindow('burlas')}
        onFocus={() => focusWindow('burlas')}
        headerClassName="bg-[#1a0000]"
      >
        <CentralBurlas
          meticais={meticais}
          setMeticais={setMeticais}
          addAchievement={addAchievement}
        />
      </Window>

      {/* 23. Transceptor Rádio PTT (NEW) */}
      <Window
        id="radio"
        title={windows.radio.title}
        icon={<Radio size={14} className="text-[#00ff41]" />}
        defaultX={windows.radio.defaultX}
        defaultY={windows.radio.defaultY}
        defaultWidth={windows.radio.defaultWidth}
        defaultHeight={windows.radio.defaultHeight}
        isOpen={windows.radio.isOpen}
        isMinimized={windows.radio.isMinimized}
        zIndex={windows.radio.zIndex}
        onClose={() => closeWindow('radio')}
        onMinimize={() => toggleMinimizeWindow('radio')}
        onFocus={() => focusWindow('radio')}
        headerClassName="bg-[#001a0e]"
      >
        <RadioTransceiver
          addAchievement={addAchievement}
        />
      </Window>

      {/* 24. Gerador de SIM Virtual (NEW) */}
      <Window
        id="virtualsim"
        title={windows.virtualsim.title}
        icon={<CreditCard size={14} className="text-[#00ff88]" />}
        defaultX={windows.virtualsim.defaultX}
        defaultY={windows.virtualsim.defaultY}
        defaultWidth={windows.virtualsim.defaultWidth}
        defaultHeight={windows.virtualsim.defaultHeight}
        isOpen={windows.virtualsim.isOpen}
        isMinimized={windows.virtualsim.isMinimized}
        zIndex={windows.virtualsim.zIndex}
        onClose={() => closeWindow('virtualsim')}
        onMinimize={() => toggleMinimizeWindow('virtualsim')}
        onFocus={() => focusWindow('virtualsim')}
        headerClassName="bg-[#001a0e]"
      >
        <VirtualSim
          meticais={meticais}
          setMeticais={setMeticais}
          addAchievement={addAchievement}
        />
      </Window>

      {/* 25. SOS Cidadão (NEW) */}
      <Window
        id="sos_cidadan"
        title={windows.sos_cidadan.title}
        icon={<LifeBuoy size={14} className="text-[#00ffff]" />}
        defaultX={windows.sos_cidadan.defaultX}
        defaultY={windows.sos_cidadan.defaultY}
        defaultWidth={windows.sos_cidadan.defaultWidth}
        defaultHeight={windows.sos_cidadan.defaultHeight}
        isOpen={windows.sos_cidadan.isOpen}
        isMinimized={windows.sos_cidadan.isMinimized}
        zIndex={windows.sos_cidadan.zIndex}
        onClose={() => closeWindow('sos_cidadan')}
        onMinimize={() => toggleMinimizeWindow('sos_cidadan')}
        onFocus={() => focusWindow('sos_cidadan')}
        headerClassName="bg-[#001a1a]"
      >
        <SosCidadao
          addAchievement={addAchievement}
        />
      </Window>

      {/* 26. Kuvona Code Sandbox (NEW) */}
      <Window
        id="codetester"
        title={windows.codetester.title}
        icon={<Code size={14} className="text-[#00ff88]" />}
        defaultX={windows.codetester.defaultX}
        defaultY={windows.codetester.defaultY}
        defaultWidth={windows.codetester.defaultWidth}
        defaultHeight={windows.codetester.defaultHeight}
        isOpen={windows.codetester.isOpen}
        isMinimized={windows.codetester.isMinimized}
        zIndex={windows.codetester.zIndex}
        onClose={() => closeWindow('codetester')}
        onMinimize={() => toggleMinimizeWindow('codetester')}
        onFocus={() => focusWindow('codetester')}
        headerClassName="bg-[#030503]"
      >
        <CodeTester
          addAchievement={addAchievement}
        />
      </Window>

      {/* 27. Kuvona Virtual PC (NEW) */}
      <Window
        id="virtualpc"
        title={windows.virtualpc.title}
        icon={<Monitor size={14} className="text-[#00ffcc]" />}
        defaultX={windows.virtualpc.defaultX}
        defaultY={windows.virtualpc.defaultY}
        defaultWidth={windows.virtualpc.defaultWidth}
        defaultHeight={windows.virtualpc.defaultHeight}
        isOpen={windows.virtualpc.isOpen}
        isMinimized={windows.virtualpc.isMinimized}
        zIndex={windows.virtualpc.zIndex}
        onClose={() => closeWindow('virtualpc')}
        onMinimize={() => toggleMinimizeWindow('virtualpc')}
        onFocus={() => focusWindow('virtualpc')}
        headerClassName="bg-[#37474f]"
      >
        <VirtualPc
          addAchievement={addAchievement}
        />
      </Window>

      {/* 28. Chapa 2000 Satellite Tracker (NEW) */}
      <Window
        id="winsatellite"
        title={windows.winsatellite.title}
        icon={<Radar size={14} className="text-[#00ff88]" />}
        defaultX={windows.winsatellite.defaultX}
        defaultY={windows.winsatellite.defaultY}
        defaultWidth={windows.winsatellite.defaultWidth}
        defaultHeight={windows.winsatellite.defaultHeight}
        isOpen={windows.winsatellite.isOpen}
        isMinimized={windows.winsatellite.isMinimized}
        zIndex={windows.winsatellite.zIndex}
        onClose={() => closeWindow('winsatellite')}
        onMinimize={() => toggleMinimizeWindow('winsatellite')}
        onFocus={() => focusWindow('winsatellite')}
        headerClassName="bg-[#010803]"
      >
        <WinSatellite
          meticais={meticais}
          setMeticais={setMeticais}
          addAchievement={addAchievement}
        />
      </Window>

      {/* 29. IA Leviathan Chat (NEW) */}
      <Window
        id="winleviathan"
        title={windows.winleviathan.title}
        icon={<Bot size={14} className="text-[#ff0055]" />}
        defaultX={windows.winleviathan.defaultX}
        defaultY={windows.winleviathan.defaultY}
        defaultWidth={windows.winleviathan.defaultWidth}
        defaultHeight={windows.winleviathan.defaultHeight}
        isOpen={windows.winleviathan.isOpen}
        isMinimized={windows.winleviathan.isMinimized}
        zIndex={windows.winleviathan.zIndex}
        onClose={() => closeWindow('winleviathan')}
        onMinimize={() => toggleMinimizeWindow('winleviathan')}
        onFocus={() => focusWindow('winleviathan')}
        headerClassName="bg-[#05000a]"
      >
        <WinLeviathan
          addAchievement={addAchievement}
        />
      </Window>

      {/* 30. Engenharia Reversa (NEW) */}
      <Window
        id="winreverse"
        title={windows.winreverse.title}
        icon={<Binary size={14} className="text-[#00ff88]" />}
        defaultX={windows.winreverse.defaultX}
        defaultY={windows.winreverse.defaultY}
        defaultWidth={windows.winreverse.defaultWidth}
        defaultHeight={windows.winreverse.defaultHeight}
        isOpen={windows.winreverse.isOpen}
        isMinimized={windows.winreverse.isMinimized}
        zIndex={windows.winreverse.zIndex}
        onClose={() => closeWindow('winreverse')}
        onMinimize={() => toggleMinimizeWindow('winreverse')}
        onFocus={() => focusWindow('winreverse')}
        headerClassName="bg-[#001a0e]"
      >
        <WinReverse
          setMeticais={setMeticais}
          addAchievement={addAchievement}
        />
      </Window>

      {/* 31. Scanner Pwned Real (NEW) */}
      <Window
        id="winpwned"
        title={windows.winpwned.title}
        icon={<Database size={14} className="text-[#ff3333]" />}
        defaultX={windows.winpwned.defaultX}
        defaultY={windows.winpwned.defaultY}
        defaultWidth={windows.winpwned.defaultWidth}
        defaultHeight={windows.winpwned.defaultHeight}
        isOpen={windows.winpwned.isOpen}
        isMinimized={windows.winpwned.isMinimized}
        zIndex={windows.winpwned.zIndex}
        onClose={() => closeWindow('winpwned')}
        onMinimize={() => toggleMinimizeWindow('winpwned')}
        onFocus={() => focusWindow('winpwned')}
        headerClassName="bg-[#1a0000]"
      >
        <WinPwned
          addAchievement={addAchievement}
        />
      </Window>

      {/* 32. Monitor Tráfego ISP (NEW) */}
      <Window
        id="winnetmon"
        title={windows.winnetmon.title}
        icon={<Activity size={14} className="text-[#00ff88]" />}
        defaultX={windows.winnetmon.defaultX}
        defaultY={windows.winnetmon.defaultY}
        defaultWidth={windows.winnetmon.defaultWidth}
        defaultHeight={windows.winnetmon.defaultHeight}
        isOpen={windows.winnetmon.isOpen}
        isMinimized={windows.winnetmon.isMinimized}
        zIndex={windows.winnetmon.zIndex}
        onClose={() => closeWindow('winnetmon')}
        onMinimize={() => toggleMinimizeWindow('winnetmon')}
        onFocus={() => focusWindow('winnetmon')}
        headerClassName="bg-[#020502]"
      >
        <WinNetmon />
      </Window>

      {/* 33. Treinador Anti-Fraude (NEW) */}
      <Window
        id="winphish"
        title={windows.winphish.title}
        icon={<Smartphone size={14} className="text-[#ff8800]" />}
        defaultX={windows.winphish.defaultX}
        defaultY={windows.winphish.defaultY}
        defaultWidth={windows.winphish.defaultWidth}
        defaultHeight={windows.winphish.defaultHeight}
        isOpen={windows.winphish.isOpen}
        isMinimized={windows.winphish.isMinimized}
        zIndex={windows.winphish.zIndex}
        onClose={() => closeWindow('winphish')}
        onMinimize={() => toggleMinimizeWindow('winphish')}
        onFocus={() => focusWindow('winphish')}
        headerClassName="bg-[#090909]"
      >
        <WinPhish
          setMeticais={setMeticais}
          addAchievement={addAchievement}
        />
      </Window>

      {/* 34. Gerador Identidade Secreta (NEW) */}
      <Window
        id="winidgen"
        title={windows.winidgen.title}
        icon={<UserCheck size={14} className="text-[#00ffff]" />}
        defaultX={windows.winidgen.defaultX}
        defaultY={windows.winidgen.defaultY}
        defaultWidth={windows.winidgen.defaultWidth}
        defaultHeight={windows.winidgen.defaultHeight}
        isOpen={windows.winidgen.isOpen}
        isMinimized={windows.winidgen.isMinimized}
        zIndex={windows.winidgen.zIndex}
        onClose={() => closeWindow('winidgen')}
        onMinimize={() => toggleMinimizeWindow('winidgen')}
        onFocus={() => focusWindow('winidgen')}
        headerClassName="bg-[#001a1a]"
      >
        <WinIdgen />
      </Window>

      {/* 35. Bolsa de Valores Subterrânea (NEW) */}
      <Window
        id="wincrypto"
        title={windows.wincrypto.title}
        icon={<Briefcase size={14} className="text-[#ffcc00]" />}
        defaultX={windows.wincrypto.defaultX}
        defaultY={windows.wincrypto.defaultY}
        defaultWidth={windows.wincrypto.defaultWidth}
        defaultHeight={windows.wincrypto.defaultHeight}
        isOpen={windows.wincrypto.isOpen}
        isMinimized={windows.wincrypto.isMinimized}
        zIndex={windows.wincrypto.zIndex}
        onClose={() => closeWindow('wincrypto')}
        onMinimize={() => toggleMinimizeWindow('wincrypto')}
        onFocus={() => focusWindow('wincrypto')}
        headerClassName="bg-[#1a1300]"
      >
        <WinCrypto
          meticais={meticais}
          setMeticais={setMeticais}
        />
      </Window>

      {/* 36. Gestor de Identidades & Permissões (NEW) */}
      <Window
        id="winiam"
        title={windows.winiam.title}
        icon={<ShieldCheck size={14} className="text-[#00ff88]" />}
        defaultX={windows.winiam.defaultX}
        defaultY={windows.winiam.defaultY}
        defaultWidth={windows.winiam.defaultWidth}
        defaultHeight={windows.winiam.defaultHeight}
        isOpen={windows.winiam.isOpen}
        isMinimized={windows.winiam.isMinimized}
        zIndex={windows.winiam.zIndex}
        onClose={() => closeWindow('winiam')}
        onMinimize={() => toggleMinimizeWindow('winiam')}
        onFocus={() => focusWindow('winiam')}
        headerClassName="bg-[#001a0e]"
      >
        <WinIam
          meticais={meticais}
          setMeticais={setMeticais}
          addAchievement={addAchievement}
          unlockedApps={unlockedApps}
          setUnlockedApps={setUnlockedApps}
        />
      </Window>

      {/* 37. Sistema de Poupança de Dados (NEW) */}
      <Window
        id="datasavings"
        title={windows.datasavings.title}
        icon={<Database size={14} className="text-[#00ff88]" />}
        defaultX={windows.datasavings.defaultX}
        defaultY={windows.datasavings.defaultY}
        defaultWidth={windows.datasavings.defaultWidth}
        defaultHeight={windows.datasavings.defaultHeight}
        isOpen={windows.datasavings.isOpen}
        isMinimized={windows.datasavings.isMinimized}
        zIndex={windows.datasavings.zIndex}
        onClose={() => closeWindow('datasavings')}
        onMinimize={() => toggleMinimizeWindow('datasavings')}
        onFocus={() => focusWindow('datasavings')}
        headerClassName="bg-[#001a0e]"
      >
        <DataSavings
          addAchievement={addAchievement}
        />
      </Window>

      {/* 38. Painel de Administração Central (NEW) */}
      <Window
        id="winadmin"
        title={windows.winadmin.title}
        icon={<Sliders size={14} className="text-[#00ff88]" />}
        defaultX={windows.winadmin.defaultX}
        defaultY={windows.winadmin.defaultY}
        defaultWidth={windows.winadmin.defaultWidth}
        defaultHeight={windows.winadmin.defaultHeight}
        isOpen={windows.winadmin.isOpen}
        isMinimized={windows.winadmin.isMinimized}
        zIndex={windows.winadmin.zIndex}
        onClose={() => closeWindow('winadmin')}
        onMinimize={() => toggleMinimizeWindow('winadmin')}
        onFocus={() => focusWindow('winadmin')}
        headerClassName="bg-[#050101]"
      >
        <WinAdmin
          setMeticais={setMeticais}
          systemMultiplier={systemMultiplier}
          setSystemMultiplier={setSystemMultiplier}
          addAchievement={addAchievement}
        />
      </Window>

      {/* 39. Portas Lógicas de Hardware (NEW) */}
      <Window
        id="wincircuits"
        title={windows.wincircuits.title}
        icon={<Cpu size={14} className="text-[#00ffff]" />}
        defaultX={windows.wincircuits.defaultX}
        defaultY={windows.wincircuits.defaultY}
        defaultWidth={windows.wincircuits.defaultWidth}
        defaultHeight={windows.wincircuits.defaultHeight}
        isOpen={windows.wincircuits.isOpen}
        isMinimized={windows.wincircuits.isMinimized}
        zIndex={windows.wincircuits.zIndex}
        onClose={() => closeWindow('wincircuits')}
        onMinimize={() => toggleMinimizeWindow('wincircuits')}
        onFocus={() => focusWindow('wincircuits')}
        headerClassName="bg-[#001a1a]"
      >
        <WinCircuits
          setMeticais={setMeticais}
          systemMultiplier={systemMultiplier}
        />
      </Window>

      {/* 40. Formatador de Mídias (NEW) */}
      <Window
        id="windisks"
        title={windows.windisks.title}
        icon={<HardDrive size={14} className="text-[#ffcc00]" />}
        defaultX={windows.windisks.defaultX}
        defaultY={windows.windisks.defaultY}
        defaultWidth={windows.windisks.defaultWidth}
        defaultHeight={windows.windisks.defaultHeight}
        isOpen={windows.windisks.isOpen}
        isMinimized={windows.windisks.isMinimized}
        zIndex={windows.windisks.zIndex}
        onClose={() => closeWindow('windisks')}
        onMinimize={() => toggleMinimizeWindow('windisks')}
        onFocus={() => focusWindow('windisks')}
        headerClassName="bg-[#1a1300]"
      >
        <WinDisks
          setMeticais={setMeticais}
          addAchievement={addAchievement}
        />
      </Window>

      {/* 41. Laboratório de Alquimia (NEW) */}
      <Window
        id="winchemistry"
        title={windows.winchemistry.title}
        icon={<FlaskConical size={14} className="text-[#ff00ff]" />}
        defaultX={windows.winchemistry.defaultX}
        defaultY={windows.winchemistry.defaultY}
        defaultWidth={windows.winchemistry.defaultWidth}
        defaultHeight={windows.winchemistry.defaultHeight}
        isOpen={windows.winchemistry.isOpen}
        isMinimized={windows.winchemistry.isMinimized}
        zIndex={windows.winchemistry.zIndex}
        onClose={() => closeWindow('winchemistry')}
        onMinimize={() => toggleMinimizeWindow('winchemistry')}
        onFocus={() => focusWindow('winchemistry')}
        headerClassName="bg-[#1a001a]"
      >
        <WinChemistry
          setMeticais={setMeticais}
          setSystemMultiplier={setSystemMultiplier}
          addAchievement={addAchievement}
        />
      </Window>

      {/* 42. Monitor de Hardware (NEW) */}
      <Window
        id="winhardware"
        title={windows.winhardware.title}
        icon={<Thermometer size={14} className="text-[#00ffcc]" />}
        defaultX={windows.winhardware.defaultX}
        defaultY={windows.winhardware.defaultY}
        defaultWidth={windows.winhardware.defaultWidth}
        defaultHeight={windows.winhardware.defaultHeight}
        isOpen={windows.winhardware.isOpen}
        isMinimized={windows.winhardware.isMinimized}
        zIndex={windows.winhardware.zIndex}
        onClose={() => closeWindow('winhardware')}
        onMinimize={() => toggleMinimizeWindow('winhardware')}
        onFocus={() => focusWindow('winhardware')}
        headerClassName="bg-[#010505]"
      >
        <WinHardware
          addAchievement={addAchievement}
        />
      </Window>

      {/* 43. Simulador de Redes e Pings (NEW) */}
      <Window
        id="winnetworks"
        title={windows.winnetworks.title}
        icon={<Radio size={14} className="text-[#ff8800]" />}
        defaultX={windows.winnetworks.defaultX}
        defaultY={windows.winnetworks.defaultY}
        defaultWidth={windows.winnetworks.defaultWidth}
        defaultHeight={windows.winnetworks.defaultHeight}
        isOpen={windows.winnetworks.isOpen}
        isMinimized={windows.winnetworks.isMinimized}
        zIndex={windows.winnetworks.zIndex}
        onClose={() => closeWindow('winnetworks')}
        onMinimize={() => toggleMinimizeWindow('winnetworks')}
        onFocus={() => focusWindow('winnetworks')}
        headerClassName="bg-[#050200]"
      >
        <WinNetworks />
      </Window>

      {/* 44. Compilador Assembly (NEW) */}
      <Window
        id="winassembly"
        title={windows.winassembly.title}
        icon={<Cpu size={14} className="text-[#00ff88]" />}
        defaultX={windows.winassembly.defaultX}
        defaultY={windows.winassembly.defaultY}
        defaultWidth={windows.winassembly.defaultWidth}
        defaultHeight={windows.winassembly.defaultHeight}
        isOpen={windows.winassembly.isOpen}
        isMinimized={windows.winassembly.isMinimized}
        zIndex={windows.winassembly.zIndex}
        onClose={() => closeWindow('winassembly')}
        onMinimize={() => toggleMinimizeWindow('winassembly')}
        onFocus={() => focusWindow('winassembly')}
        headerClassName="bg-[#030503]"
      >
        <WinAssembly
          setMeticais={setMeticais}
          addAchievement={addAchievement}
        />
      </Window>

      {/* 45. Centro Meteorológico (NEW) */}
      <Window
        id="winweather"
        title={windows.winweather.title}
        icon={<CloudRain size={14} className="text-[#00ffff]" />}
        defaultX={windows.winweather.defaultX}
        defaultY={windows.winweather.defaultY}
        defaultWidth={windows.winweather.defaultWidth}
        defaultHeight={windows.winweather.defaultHeight}
        isOpen={windows.winweather.isOpen}
        isMinimized={windows.winweather.isMinimized}
        zIndex={windows.winweather.zIndex}
        onClose={() => closeWindow('winweather')}
        onMinimize={() => toggleMinimizeWindow('winweather')}
        onFocus={() => focusWindow('winweather')}
        headerClassName="bg-[#001a1a]"
      >
        <WinWeather />
      </Window>

      {/* 46. Mini-Navegador Funcional (NEW) */}
      <Window
        id="winbrowser"
        title={windows.winbrowser.title}
        icon={<Globe size={14} className="text-[#00ffcc]" />}
        defaultX={windows.winbrowser.defaultX}
        defaultY={windows.winbrowser.defaultY}
        defaultWidth={windows.winbrowser.defaultWidth}
        defaultHeight={windows.winbrowser.defaultHeight}
        isOpen={windows.winbrowser.isOpen}
        isMinimized={windows.winbrowser.isMinimized}
        zIndex={windows.winbrowser.zIndex}
        onClose={() => closeWindow('winbrowser')}
        onMinimize={() => toggleMinimizeWindow('winbrowser')}
        onFocus={() => focusWindow('winbrowser')}
        headerClassName="bg-[#37474f]"
      >
        <WinBrowser />
      </Window>

      {/* 47. Instalador Sandbox (NEW) */}
      <Window
        id="winsandbox"
        title={windows.winsandbox.title}
        icon={<Smartphone size={14} className="text-[#00ff88]" />}
        defaultX={windows.winsandbox.defaultX}
        defaultY={windows.winsandbox.defaultY}
        defaultWidth={windows.winsandbox.defaultWidth}
        defaultHeight={windows.winsandbox.defaultHeight}
        isOpen={windows.winsandbox.isOpen}
        isMinimized={windows.winsandbox.isMinimized}
        zIndex={windows.winsandbox.zIndex}
        onClose={() => closeWindow('winsandbox')}
        onMinimize={() => toggleMinimizeWindow('winsandbox')}
        onFocus={() => focusWindow('winsandbox')}
        headerClassName="bg-[#020502]"
      >
        <WinSandbox
          setMeticais={setMeticais}
          addAchievement={addAchievement}
        />
      </Window>

      {/* 48. Interpretador SQL (NEW) */}
      <Window
        id="windatabase"
        title={windows.windatabase.title}
        icon={<Database size={14} className="text-[#00ff88]" />}
        defaultX={windows.windatabase.defaultX}
        defaultY={windows.windatabase.defaultY}
        defaultWidth={windows.windatabase.defaultWidth}
        defaultHeight={windows.windatabase.defaultHeight}
        isOpen={windows.windatabase.isOpen}
        isMinimized={windows.windatabase.isMinimized}
        zIndex={windows.windatabase.zIndex}
        onClose={() => closeWindow('windatabase')}
        onMinimize={() => toggleMinimizeWindow('windatabase')}
        onFocus={() => focusWindow('windatabase')}
        headerClassName="bg-[#001a0e]"
      >
        <WinDatabase />
      </Window>

      {/* 49. Redes Neuronais IA (NEW) */}
      <Window
        id="winai"
        title={windows.winai.title}
        icon={<Brain size={14} className="text-[#ff00ff]" />}
        defaultX={windows.winai.defaultX}
        defaultY={windows.winai.defaultY}
        defaultWidth={windows.winai.defaultWidth}
        defaultHeight={windows.winai.defaultHeight}
        isOpen={windows.winai.isOpen}
        isMinimized={windows.winai.isMinimized}
        zIndex={windows.winai.zIndex}
        onClose={() => closeWindow('winai')}
        onMinimize={() => toggleMinimizeWindow('winai')}
        onFocus={() => focusWindow('winai')}
        headerClassName="bg-[#1a001a]"
      >
        <WinAi />
      </Window>

      {/* 50. Roteamento Dijkstra (NEW) */}
      <Window
        id="winrouters"
        title={windows.winrouters.title}
        icon={<Network size={14} className="text-[#00ff88]" />}
        defaultX={windows.winrouters.defaultX}
        defaultY={windows.winrouters.defaultY}
        defaultWidth={windows.winrouters.defaultWidth}
        defaultHeight={windows.winrouters.defaultHeight}
        isOpen={windows.winrouters.isOpen}
        isMinimized={windows.winrouters.isMinimized}
        zIndex={windows.winrouters.zIndex}
        onClose={() => closeWindow('winrouters')}
        onMinimize={() => toggleMinimizeWindow('winrouters')}
        onFocus={() => focusWindow('winrouters')}
        headerClassName="bg-[#020502]"
      >
        <WinRouters />
      </Window>

      {/* 51. Criptografia RSA (NEW) */}
      <Window
        id="wincryptorsa"
        title={windows.wincryptorsa.title}
        icon={<Key size={14} className="text-[#00ff88]" />}
        defaultX={windows.wincryptorsa.defaultX}
        defaultY={windows.wincryptorsa.defaultY}
        defaultWidth={windows.wincryptorsa.defaultWidth}
        defaultHeight={windows.wincryptorsa.defaultHeight}
        isOpen={windows.wincryptorsa.isOpen}
        isMinimized={windows.wincryptorsa.isMinimized}
        zIndex={windows.wincryptorsa.zIndex}
        onClose={() => closeWindow('wincryptorsa')}
        onMinimize={() => toggleMinimizeWindow('wincryptorsa')}
        onFocus={() => focusWindow('wincryptorsa')}
        headerClassName="bg-[#001a0e]"
      >
        <WinCryptoRsa />
      </Window>

      {/* 52. Load Balancer Nginx (NEW) */}
      <Window
        id="wincluster"
        title={windows.wincluster.title}
        icon={<Server size={14} className="text-[#00ff88]" />}
        defaultX={windows.wincluster.defaultX}
        defaultY={windows.wincluster.defaultY}
        defaultWidth={windows.wincluster.defaultWidth}
        defaultHeight={windows.wincluster.defaultHeight}
        isOpen={windows.wincluster.isOpen}
        isMinimized={windows.wincluster.isMinimized}
        zIndex={windows.wincluster.zIndex}
        onClose={() => closeWindow('wincluster')}
        onMinimize={() => toggleMinimizeWindow('wincluster')}
        onFocus={() => focusWindow('wincluster')}
        headerClassName="bg-[#001a0e]"
      >
        <WinCluster />
      </Window>

      {/* 53. Gestor RAM FIFO (NEW) */}
      <Window
        id="winram"
        title={windows.winram.title}
        icon={<Cpu size={14} className="text-[#00ff88]" />}
        defaultX={windows.winram.defaultX}
        defaultY={windows.winram.defaultY}
        defaultWidth={windows.winram.defaultWidth}
        defaultHeight={windows.winram.defaultHeight}
        isOpen={windows.winram.isOpen}
        isMinimized={windows.winram.isMinimized}
        zIndex={windows.winram.zIndex}
        onClose={() => closeWindow('winram')}
        onMinimize={() => toggleMinimizeWindow('winram')}
        onFocus={() => focusWindow('winram')}
        headerClassName="bg-[#020502]"
      >
        <WinRam />
      </Window>

      {/* 54. Wayback Engine */}
      <Window
        id="wayback"
        title={windows.wayback.title}
        icon={<History size={14} className="text-[#8800ff]" />}
        defaultX={windows.wayback.defaultX}
        defaultY={windows.wayback.defaultY}
        defaultWidth={windows.wayback.defaultWidth}
        defaultHeight={windows.wayback.defaultHeight}
        isOpen={windows.wayback.isOpen}
        isMinimized={windows.wayback.isMinimized}
        zIndex={windows.wayback.zIndex}
        onClose={() => closeWindow('wayback')}
        onMinimize={() => toggleMinimizeWindow('wayback')}
        onFocus={() => focusWindow('wayback')}
        headerClassName="bg-[#0b0014]"
      >
        <WaybackEngine 
          currentTheme={themeYear} 
          setThemeYear={setThemeYear} 
          addAchievement={addAchievement} 
        />
      </Window>

      {/* Start Menu Overlay */}
      <StartMenu
        isOpen={openMenu}
        onClose={() => setOpenMenu(false)}
        windows={windows}
        openWindow={openWindow}
        rank={getHackerRank()}
        meticais={meticais}
      />

      {/* Bottom Taskbar */}
      <Taskbar
        windows={windows}
        activeWindowId={activeWindowId}
        toggleWindow={toggleMinimizeWindow}
        focusWindow={focusWindow}
        meticais={meticais}
        triggerPanic={triggerPanic}
        openMenu={openMenu}
        setOpenMenu={setOpenMenu}
      />

      {/* Persistent Right-Side Matrix Stream Box & Integrated Live User Chat */}
      <MatrixSidebar
        meticais={meticais}
        blessingActive={blessingActive}
        achievementsCount={achievements.length}
        onOpenAchievements={() => setShowAchievements(true)}
      />

      {/* National EDM Power Outage Overlay */}
      {isBlackout && (
        <BlackoutOverlay 
          onRestore={() => setIsBlackout(false)} 
        />
      )}

      {/* Achievements Modal Dashboard */}
      {showAchievements && (
        <Achievements 
          unlockedIds={achievements} 
          onClose={() => setShowAchievements(false)} 
        />
      )}

      {/* Mandatory Welcome System Security Notice */}
      <WelcomeAlert />

      {/* Embedded non-blocking smart notifications & custom confirm modal */}
      <NotifyOverlay />

    </div>
  );
}
