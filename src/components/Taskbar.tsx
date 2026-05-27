import React, { useState, useEffect } from 'react';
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
  AlertOctagon, 
  Menu,
  ShieldCheck,
  Coins,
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
  Brain,
  Network,
  Key
} from 'lucide-react';

interface TaskbarProps {
  windows: Record<AppId, AppWindow>;
  activeWindowId: AppId | null;
  toggleWindow: (id: AppId) => void;
  focusWindow: (id: AppId) => void;
  meticais: number;
  triggerPanic: () => void;
  openMenu: boolean;
  setOpenMenu: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Taskbar: React.FC<TaskbarProps> = ({
  windows,
  activeWindowId,
  toggleWindow,
  focusWindow,
  meticais,
  triggerPanic,
  openMenu,
  setOpenMenu
}) => {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('pt-MZ', { hour12: false }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const getAppIcon = (id: AppId) => {
    switch (id) {
      case 'terminal': return <Terminal size={14} className="text-[var(--text-main)]" />;
      case 'edm': return <Zap size={14} className="text-[var(--alert-color)]" />;
      case 'scan': return <Eye size={14} className="text-[#00ffff]" />;
      case 'tradutor': return <Cpu size={14} className="text-[#ff00ff]" />;
      case 'downloads': return <Download size={14} className="text-[#ffff00]" />;
      case 'mobile': return <Smartphone size={14} className="text-[#ff8800]" />;
      case 'pcbuilder': return <HardDrive size={14} className="text-[#00ff88]" />;
      case 'chapa': return <Truck size={14} className="text-[#ff5500]" />;
      case 'mercado': return <ShoppingCart size={14} className="text-[#ffcc00]" />;
      case 'curandeiro_app': return <Sparkles size={14} className="text-[#ff00ff]" />;
      case 'darkwebmoz': return <Globe size={14} className="text-[#00ff88]" />;
      case 'p2psales': return <Users size={14} className="text-[#ff8800]" />;
      case 'remoterig': return <Server size={14} className="text-[#00ff88]" />;
      case 'cybermap': return <ShieldAlert size={14} className="text-[var(--alert-color)]" />;
      case 'arcade': return <Gamepad2 size={14} className="text-[#00ff88]" />;
      case 'binarydecoder': return <Binary size={14} className="text-[#00ffff]" />;
      case 'chat': return <MessageSquare size={14} className="text-[#ff00ff]" />;
      case 'explorer': return <Folder size={14} className="text-[#00ff88]" />;
      case 'exchange': return <Briefcase size={14} className="text-[#ffcc00]" />;
      case 'telegram': return <Send size={14} className="text-[#58a6ff]" />;
      case 'academy': return <GraduationCap size={14} className="text-[#00ff88]" />;
      case 'burlas': return <Phone size={14} className="text-[#ff3333]" />;
      case 'radio': return <Radio size={14} className="text-[#00ff41]" />;
      case 'virtualsim': return <CreditCard size={14} className="text-[#00ff88]" />;
      case 'sos_cidadan': return <LifeBuoy size={14} className="text-[#00ffff]" />;
      case 'codetester': return <Code size={14} className="text-[#00ff88]" />;
      case 'virtualpc': return <Monitor size={14} className="text-[#00ffcc]" />;
      case 'winsatellite': return <Radar size={14} className="text-[#00ff88]" />;
      case 'winleviathan': return <Bot size={14} className="text-[#ff0055]" />;
      case 'winreverse': return <Binary size={14} className="text-[#00ff88]" />;
      case 'winpwned': return <Database size={14} className="text-[#ff3333]" />;
      case 'winnetmon': return <Activity size={14} className="text-[#00ff88]" />;
      case 'winphish': return <Smartphone size={14} className="text-[#ff8800]" />;
      case 'winidgen': return <UserCheck size={14} className="text-[#00ffff]" />;
      case 'wincrypto': return <Briefcase size={14} className="text-[#ffcc00]" />;
      case 'winiam': return <ShieldCheck size={14} className="text-[#00ff88]" />;
      case 'winbrowser': return <Globe size={14} className="text-[#00ffcc]" />;
      case 'winsandbox': return <Smartphone size={14} className="text-[#00ff88]" />;
      case 'windatabase': return <Database size={14} className="text-[#00ff88]" />;
      case 'winai': return <Brain size={14} className="text-[#ff00ff]" />;
      case 'winrouters': return <Network size={14} className="text-[#00ff88]" />;
      case 'wincryptorsa': return <Key size={14} className="text-[#00ff88]" />;
      case 'wincluster': return <Server size={14} className="text-[#00ff88]" />;
      case 'winram': return <Cpu size={14} className="text-[#00ff88]" />;
      case 'wayback': return <History size={14} className="text-[#8800ff]" />;
    }
  };

  return (
    <div className="absolute bottom-0 left-0 right-0 h-10 bg-[var(--bg-header)] border-t border-[var(--border-color)] flex items-center justify-between px-2 z-[9999] select-none">
      {/* Left side: Menu & Active Tasks */}
      <div className="flex items-center gap-1 h-full">
        {/* Start Button */}
        <button
          onClick={() => {
            playSound('click');
            setOpenMenu(prev => !prev);
          }}
          className={`flex items-center gap-1.5 px-3 h-8 border border-[var(--border-color)] bg-black text-[var(--text-main)] hover:bg-[var(--text-main)] hover:text-black transition-all font-bold text-xs cursor-pointer ${openMenu ? 'bg-[var(--text-main)] text-black' : ''}`}
        >
          <Menu size={16} />
          <span className="hidden sm:inline">DarKwEbMoz_OS</span>
        </button>

        <div className="w-[1px] h-6 bg-[var(--border-color)]/30 mx-1" />

        {/* Task Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto max-w-[40vw] scrollbar-none">
          {Object.values(windows).map((win) => {
            if (!win.isOpen) return null;
            const isActive = activeWindowId === win.id && !win.isMinimized;
            return (
              <button
                key={win.id}
                onClick={() => {
                  playSound('click');
                  if (isActive) {
                    toggleWindow(win.id);
                  } else {
                    if (win.isMinimized) toggleWindow(win.id);
                    focusWindow(win.id);
                  }
                }}
                className={`flex items-center gap-1.5 px-2.5 h-8 border text-xs truncate max-w-[120px] transition-all cursor-pointer ${
                  isActive 
                    ? 'border-[var(--text-main)] bg-[var(--text-main)]/10 text-[var(--text-main)] font-bold shadow-[inset_0_1px_3px_rgba(0,255,65,0.3)]' 
                    : 'border-[var(--border-color)]/40 bg-black/50 text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--border-color)]'
                }`}
              >
                {getAppIcon(win.id)}
                <span className="truncate">{win.title.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right side: Telemetry, Economy & Panic */}
      <div className="flex items-center gap-2.5 h-full">
        {/* Crypto-Meticais Balance */}
        <div className="hidden md:flex items-center gap-1 px-2 h-7 bg-black/60 border border-[var(--border-color)]/40 text-xs text-[var(--text-main)]">
          <Coins size={13} className="animate-spin text-[#ffcc00]" style={{ animationDuration: '4s' }} />
          <span className="font-bold">{meticais.toLocaleString('pt-MZ')}</span>
          <span className="text-[9px] text-[var(--text-muted)]">MZN</span>
        </div>

        {/* Proxies status */}
        <div className="hidden lg:flex flex-col text-[8px] leading-tight text-[var(--text-muted)] tracking-tighter bg-black/40 px-1.5 py-0.5 border border-[var(--border-color)]/20">
          <div><span className="text-[var(--text-main)] animate-pulse">●</span> PROXY_MPT: <span className="text-[var(--text-main)] font-bold">SECURE</span></div>
          <div><span className="text-[var(--text-main)] animate-pulse">●</span> PROXY_BRA: <span className="text-[var(--text-main)] font-bold">ONLINE</span></div>
        </div>

        {/* System Time */}
        <div className="flex items-center gap-1 px-2 h-7 bg-black border border-[var(--border-color)]/40 text-xs font-bold text-[var(--text-main)]">
          <ShieldCheck size={12} className="text-[var(--text-main)]" />
          <span>{time}</span>
        </div>

        {/* Panic Button */}
        <button
          onClick={() => {
            playSound('mamba');
            triggerPanic();
          }}
          title="A POLÍCIA TÁ VINDO! Limpar rastros e ejetar!"
          className="flex items-center gap-1 px-3 h-8 bg-[var(--alert-color)] hover:bg-[#ff0000] text-black font-extrabold text-xs tracking-wider animate-pulse cursor-pointer border-2 border-white shadow-[0_0_10px_rgba(255,51,51,0.8)]"
        >
          <AlertOctagon size={16} className="animate-bounce" />
          <span className="hidden sm:inline">A POLÍCIA TÁ VINDO!</span>
          <span className="inline sm:hidden">PÂNICO!</span>
        </button>
      </div>
    </div>
  );
};
