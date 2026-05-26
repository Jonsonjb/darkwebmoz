import React, { useState, useEffect, useRef } from 'react';
import { playSound } from '../utils/sound';
import { Minus, X } from 'lucide-react';

interface WindowProps {
  id: string;
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  defaultX?: number;
  defaultY?: number;
  defaultWidth?: number | string;
  defaultHeight?: number | string;
  isOpen: boolean;
  isMinimized: boolean;
  zIndex: number;
  onClose: () => void;
  onMinimize: () => void;
  onFocus: () => void;
  headerClassName?: string;
}

export const Window: React.FC<WindowProps> = ({
  id,
  title,
  icon,
  children,
  defaultX = 40,
  defaultY = 40,
  defaultWidth = 550,
  defaultHeight = 400,
  isOpen,
  isMinimized,
  zIndex,
  onClose,
  onMinimize,
  onFocus,
  headerClassName = "bg-[#0e0e0e]"
}) => {
  const [pos, setPos] = useState({ x: defaultX, y: defaultY });
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number; posX: number; posY: number }>({
    startX: 0,
    startY: 0,
    posX: defaultX,
    posY: defaultY
  });

  // Handle dragging
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    // Only drag from header
    onFocus();
    setIsDragging(true);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      posX: pos.x,
      posY: pos.y
    };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      
      // Clamp coordinates to stay generally visible
      const newX = Math.max(0, Math.min(window.innerWidth - 100, dragRef.current.posX + dx));
      const newY = Math.max(0, Math.min(window.innerHeight - 80, dragRef.current.posY + dy));

      setPos({ x: newX, y: newY });
    };

    const handleMouseUp = () => {
      if (isDragging) {
        setIsDragging(false);
      }
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onFocus}
      style={{
        left: `${pos.x}px`,
        top: `${pos.y}px`,
        width: typeof defaultWidth === 'number' ? `${defaultWidth}px` : defaultWidth,
        height: isMinimized ? 'auto' : (typeof defaultHeight === 'number' ? `${defaultHeight}px` : defaultHeight),
        zIndex: zIndex,
        display: isMinimized ? 'none' : 'flex'
      }}
      className={`absolute flex-col border border-[var(--border-color)] bg-[var(--bg-window)] shadow-2xl backdrop-blur-md transition-shadow duration-200 neon-border`}
    >
      {/* Header Bar */}
      <div
        onMouseDown={handleMouseDown}
        className={`flex items-center justify-between px-3 py-1.5 cursor-move select-none border-b border-[var(--border-color)] ${headerClassName}`}
      >
        <div className="flex items-center gap-2 overflow-hidden">
          <span className="text-[var(--text-main)] animate-pulse">{icon}</span>
          <span className="text-xs font-bold tracking-wider text-[var(--text-main)] truncate">
            {title}
          </span>
        </div>

        {/* Window Controls */}
        <div className="flex items-center gap-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              playSound('click');
              onMinimize();
            }}
            title="Minimizar"
            className="p-1 text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-black/40 transition-colors"
          >
            <Minus size={14} />
          </button>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              playSound('click');
              onClose();
            }}
            title="Fechar"
            className="p-1 text-[var(--alert-color)] hover:bg-[var(--alert-color)] hover:text-black transition-colors"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Window Content */}
      <div className="flex-1 flex flex-col overflow-auto relative">
        {children}
      </div>

      {/* Tiny Status Bar / Decorative footer */}
      <div className="h-4 bg-[var(--bg-header)] border-t border-[var(--border-color)]/30 flex items-center justify-between px-2 text-[9px] text-[var(--text-muted)] select-none">
        <span>PID: {id.toUpperCase()}_0x{(pos.x + pos.y).toString(16)}</span>
        <span className="animate-pulse">● SEC_OK</span>
      </div>
    </div>
  );
};
