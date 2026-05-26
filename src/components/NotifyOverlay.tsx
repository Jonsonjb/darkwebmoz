import React, { useEffect, useState } from 'react';
import { NotifyPayload } from '../utils/notify';
import { playSound } from '../utils/sound';
import { ShieldCheck, AlertTriangle, ShieldAlert, Info } from 'lucide-react';

interface NotificationState extends NotifyPayload {
  id: string;
}

interface ConfirmState {
  id: string;
  message: string;
  callback: (result: boolean) => void;
}

export const NotifyOverlay: React.FC = () => {
  const [notifications, setNotifications] = useState<NotificationState[]>([]);
  const [confirmDialog, setConfirmDialog] = useState<ConfirmState | null>(null);

  useEffect(() => {
    const handleNotify = (e: CustomEvent<NotifyPayload>) => {
      const id = `not_${Date.now()}_${Math.random()}`;
      setNotifications(prev => [...prev, { ...e.detail, id }]);

      // Remove after 5 seconds
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== id));
      }, 5000);
    };

    const handleConfirm = (e: CustomEvent<{ message: string; callback: (result: boolean) => void }>) => {
      setConfirmDialog({
        id: `conf_${Date.now()}`,
        message: e.detail.message,
        callback: e.detail.callback
      });
    };

    window.addEventListener('kuvona_notify' as unknown as keyof WindowEventMap, handleNotify as EventListener);
    window.addEventListener('kuvona_confirm' as unknown as keyof WindowEventMap, handleConfirm as EventListener);

    return () => {
      window.removeEventListener('kuvona_notify' as unknown as keyof WindowEventMap, handleNotify as EventListener);
      window.removeEventListener('kuvona_confirm' as unknown as keyof WindowEventMap, handleConfirm as EventListener);
    };
  }, []);

  const getIcon = (type?: string) => {
    switch (type) {
      case 'success': return <ShieldCheck size={16} className="text-[#00ff88]" />;
      case 'warning': return <AlertTriangle size={16} className="text-[#ffcc00]" />;
      case 'error': return <ShieldAlert size={16} className="text-[#ff3333]" />;
      default: return <Info size={16} className="text-[#00ffff]" />;
    }
  };

  return (
    <>
      {/* Non-blocking embedded notification stack */}
      <div className="absolute top-12 right-4 z-[45000] flex flex-col gap-2 max-w-sm pointer-events-none select-none">
        {notifications.map((n) => {
          let borderColor = "border-[#00ffff]/40";
          if (n.type === 'success') borderColor = "border-[#00ff88]/60";
          if (n.type === 'warning') borderColor = "border-[#ffcc00]/60";
          if (n.type === 'error') borderColor = "border-[#ff3333]/60";

          return (
            <div
              key={n.id}
              className={`bg-[#050101] border-2 ${borderColor} p-3 shadow-xl pointer-events-auto animate-in fade-in slide-in-from-right-5 duration-150 flex items-start gap-2.5`}
            >
              <div className="mt-0.5 shrink-0">
                {getIcon(n.type)}
              </div>
              <div className="flex-1 min-w-0">
                {n.title && (
                  <div className="text-[10px] font-bold text-white mb-0.5 tracking-wider truncate">
                    {n.title}
                  </div>
                )}
                <div className="text-xs text-[var(--text-main)] leading-relaxed whitespace-pre-wrap">
                  {n.message}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Custom Clean Confirmation Overlay (Replaces blocking window.confirm) */}
      {confirmDialog && (
        <div className="absolute inset-0 bg-black/80 z-[50000] flex items-center justify-center p-4 select-none animate-in fade-in duration-100">
          <div className="w-full max-w-md bg-[#050202] border-2 border-[#00ff88] p-5 shadow-[0_0_30px_rgba(0,255,136,0.3)] flex flex-col">
            <div className="text-xs font-bold text-[#00ff88] mb-3 flex items-center gap-1.5 border-b border-[#00ff88]/20 pb-2">
              <ShieldCheck size={16} />
              <span>AUTORIZAÇÃO DO SISTEMA</span>
            </div>

            <div className="text-xs text-white leading-relaxed whitespace-pre-wrap mb-6 font-mono">
              {confirmDialog.message}
            </div>

            <div className="grid grid-cols-2 gap-2 mt-auto pt-2">
              <button
                onClick={() => {
                  playSound('click');
                  confirmDialog.callback(true);
                  setConfirmDialog(null);
                }}
                className="py-2 bg-[#00ff88] hover:bg-[#33ff99] text-black font-extrabold text-xs tracking-wider transition-colors"
              >
                SIM / CONFIRMAR
              </button>

              <button
                onClick={() => {
                  playSound('click');
                  confirmDialog.callback(false);
                  setConfirmDialog(null);
                }}
                className="py-2 bg-black hover:bg-white/5 border border-gray-700 text-gray-400 hover:text-white font-bold text-xs transition-colors"
              >
                CANCELAR
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
