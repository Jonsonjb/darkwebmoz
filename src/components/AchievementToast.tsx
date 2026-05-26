import React, { useEffect, useState } from 'react';
import { playSound } from '../utils/sound';
import { Award } from 'lucide-react';

interface AchievementToastProps {
  lastUnlockedId: string | null;
  achievementsData: Record<string, string>;
}

export const AchievementToast: React.FC<AchievementToastProps> = ({
  lastUnlockedId,
  achievementsData
}) => {
  const [visible, setVisible] = useState(false);
  const [title, setTitle] = useState('');

  useEffect(() => {
    if (lastUnlockedId && achievementsData[lastUnlockedId]) {
      setTitle(achievementsData[lastUnlockedId]);
      setVisible(true);
      playSound('success');

      const timer = setTimeout(() => {
        setVisible(false);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [lastUnlockedId, achievementsData]);

  if (!visible) return null;

  return (
    <div className="absolute top-16 left-1/2 -translate-x-1/2 z-[40000] pointer-events-none select-none animate-in zoom-in-90 slide-in-from-top-5 duration-200">
      
      {/* Outer Flashing Cyberpunk Container */}
      <div className="bg-[#050101] border-4 border-[#00ff41] px-5 py-3 shadow-[0_0_40px_rgba(0,255,65,0.9)] animate-pulse flex items-center gap-3">
        
        <div className="w-10 h-10 bg-[#00ff41] text-black font-extrabold flex items-center justify-center rounded-none animate-bounce">
          <Award size={24} />
        </div>

        <div className="flex flex-col">
          <div className="text-[10px] font-mono font-extrabold text-[#ffffff] tracking-widest bg-[#00ff41]/20 px-1 py-0.2 border border-[#00ff41]/40 w-fit">
            /// SUBVERSÃO DETECTADA ///
          </div>
          
          <div className="text-base sm:text-lg font-extrabold text-[#00ff41] tracking-wider neon-glow">
            [Conquista Desbloqueada: {title}]
          </div>

          <div className="text-[9px] text-[#00ff41]/70 font-mono">
            MZN-Matrix Ledger // Registrado na Blockchain
          </div>
        </div>

      </div>

    </div>
  );
};
