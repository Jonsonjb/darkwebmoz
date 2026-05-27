export type AppId = 
  | 'terminal'
  | 'edm'
  | 'scan'
  | 'tradutor'
  | 'downloads'
  | 'mobile'
  | 'pcbuilder'
  | 'wayback'
  | 'chapa'
  | 'mercado'
  | 'curandeiro_app'
  | 'darkwebmoz'
  | 'p2psales'
  | 'remoterig'
  | 'cybermap'
  | 'arcade'
  | 'binarydecoder'
  | 'chat'
  | 'explorer'
  | 'exchange'
  | 'telegram'
  | 'academy'
  | 'burlas'
  | 'radio'
  | 'virtualsim'
  | 'sos_cidadan'
  | 'codetester'
  | 'virtualpc'
  | 'winsatellite'
  | 'winleviathan'
  | 'winreverse'
  | 'winpwned'
  | 'winnetmon'
  | 'winphish'
  | 'winidgen'
  | 'wincrypto'
  | 'winiam'
  | 'datasavings'
  | 'winadmin'
  | 'wincircuits'
  | 'windisks'
  | 'winchemistry'
  | 'winhardware'
  | 'winnetworks'
  | 'winassembly'
  | 'winweather'
  | 'winbrowser'
  | 'winsandbox'
  | 'windatabase'
  | 'winai'
  | 'winrouters'
  | 'wincryptorsa'
  | 'wincluster'
  | 'winram';

export interface AppWindow {
  id: AppId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  zIndex: number;
  defaultX: number;
  defaultY: number;
  defaultWidth: number | string;
  defaultHeight: number | string;
  isLocked?: boolean;
  bribeCost?: number;
}

export interface HardwareItem {
  id: string;
  name: string;
  cost: number;
  hashrate: number; // MZN per second
  count: number;
  description: string;
}

export interface MercadoItem {
  id: string;
  name: string;
  cost: number;
  purchased: boolean;
  description: string;
  perk: string;
}

export interface DarkWebSite {
  id: string;
  url: string;
  title: string;
  category: 'mercados' | 'foruns' | 'servicos' | 'vazamentos' | 'distopia';
  description: string;
  dangerLevel: 'BAIXO' | 'MÉDIO' | 'ALTO' | 'CRÍTICO';
}

export interface P2pListing {
  id: string;
  seller: string;
  title: string;
  type: 'senha' | 'exploit' | 'email' | 'acesso';
  target: string;
  cost: number;
  secretPayload: string;
  expiresInHours: number;
  isCustom?: boolean;
}

export interface RemoteTask {
  id: string;
  name: string;
  programRequired: string;
  durationSeconds: number;
  rewardMzn: number;
  rewardItem?: string;
  description: string;
}

export interface InstalledProgram {
  id: string;
  name: string;
  installedAt: number;
  icon: string;
}

export interface MapNode {
  id: string;
  name: string;
  region: 'Maputo' | 'Matola' | 'Beira' | 'Nampula' | 'Tete';
  type: 'public_wifi' | 'municipal' | 'cellular' | 'industrial' | 'banking';
  x: number;
  y: number;
  difficulty: number; // 1 to 5
  requiredExploitType: 'senha' | 'exploit' | 'email' | 'acesso';
  isBreached: boolean;
  reward: number;
  lore: string;
}

export interface ChatMessage {
  id: string;
  sender: string;
  channel: string;
  content: string;
  timestamp: string;
  isBot: boolean;
  hasFile?: boolean;
  fileName?: string;
  fileCost?: number;
}

export interface TelegramChat {
  id: string;
  name: string;
  type: 'channel' | 'direct';
  avatar: string;
  unreadCount: number;
  lastMessage: string;
  lastTime: string;
}

export interface TelegramMessage {
  id: string;
  chatId: string;
  sender: string;
  content: string;
  time: string;
  isMe: boolean;
  hasFile?: boolean;
  file?: {
    name: string;
    size: string;
    content: string;
    executableAction?: string;
  };
}

export interface VirtualFile {
  id: string;
  name: string;
  path: string;
  type: 'file' | 'folder' | 'executable';
  size: string;
  content?: string;
  executableAction?: string;
}

export interface CorporateClient {
  id: string;
  name: string;
  sector: string;
  netWorth: number;
  demandType: 'acesso' | 'vazamentos' | 'zero-day';
  demandIntensity: number;
  historyPoints: number[];
}

export interface AcademyLesson {
  id: string;
  title: string;
  level: 'iniciante' | 'avancado';
  category: string;
  content: string;
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface LabTask {
  id: string;
  title: string;
  objective: string;
  requiredCommand: string;
  codeExplanation: string;
  rewardMzn: number;
}

export interface LeakedContact {
  id: string;
  phone: string; // Fake 
  alias: string;
  prison: 'Cadeia Central (Machava)' | 'B.O. (Máxima Segurança)' | 'Cadeia de Nampula';
  cell: string;
  modusOperandi: string;
  estimatedLoot: number;
  status: 'ATIVO' | 'INTERCEPTADO' | 'ISOLADO';
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlockedAt?: string;
}

export interface IamUserAccount {
  id: string;
  username: string;
  role: 'Admin' | 'Agente' | 'Convidado';
  clearanceLevel: number; // 1 to 5
  status: 'Ativo' | 'Suspenso';
  isMe?: boolean;
}
