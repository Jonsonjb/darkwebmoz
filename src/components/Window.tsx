import React, { useState, useEffect, useRef } from 'react';
import { playSound } from '../utils/sound';
import { Minus, X, Square } from 'lucide-react';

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

type ResizeHandle = 'n' | 's' | 'e' | 'w' | 'nw' | 'ne' | 'se' | 'sw';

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
  // Positional and dimensional states
  const [pos, setPos] = useState({ x: defaultX, y: defaultY });
  
  // Resolve string values into numeric defaults for math tracking
  const initialW = typeof defaultWidth === 'number' ? defaultWidth : 550;
  const initialH = typeof defaultHeight === 'number' ? defaultHeight : 400;
  
  const [size, setSize] = useState({ width: initialW, height: initialH });
  const [isMaximized, setIsMaximized] = useState(false);

  // Dragging State
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number; posX: number; posY: number }>({
    startX: 0, startY: 0, posX: defaultX, posY: defaultY
  });

  // Resizing State
  const [resizingHandle, setResizingHandle] = useState<ResizeHandle | null>(null);
  const resizeRef = useRef<{ 
    startX: number; startY: number; 
    startW: number; startH: number; 
    startXPos: number; startYPos: number;
  }>({
    startX: 0, startY: 0, startW: initialW, startH: initialH, startXPos: defaultX, startYPos: defaultY
  });

  // Save/Restore geometry prior to maximizing
  const preMaxRef = useRef<{ x: number; y: number; w: number; h: number }>({
    x: defaultX, y: defaultY, w: initialW, h: initialH
  });

  // --- 1. DRAG LOGIC ---
  const handleMouseDownDrag = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMaximized) return; // Disallow moving when maximized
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
    const handleMouseMoveDrag = (e: MouseEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      
      const newX = Math.max(0, Math.min(window.innerWidth - 100, dragRef.current.posX + dx));
      const newY = Math.max(0, Math.min(window.innerHeight - 80, dragRef.current.posY + dy));

      setPos({ x: newX, y: newY });
    };

    const handleMouseUpDrag = () => {
      if (isDragging) setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMoveDrag);
      window.addEventListener('mouseup', handleMouseUpDrag);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMoveDrag);
      window.removeEventListener('mouseup', handleMouseUpDrag);
    };
  }, [isDragging]);

  // --- 2. MULTI-DIRECTIONAL RESIZE LOGIC ---
  const handleMouseDownResize = (e: React.MouseEvent<HTMLDivElement>, handle: ResizeHandle) => {
    e.stopPropagation();
    if (isMaximized) return; // Disallow resizing when maximized
    onFocus();
    setResizingHandle(handle);
    resizeRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      startW: size.width,
      startH: size.height,
      startXPos: pos.x,
      startYPos: pos.y
    };
  };

  useEffect(() => {
    const handleMouseMoveResize = (e: MouseEvent) => {
      if (!resizingHandle) return;

      const dx = e.clientX - resizeRef.current.startX;
      const dy = e.clientY - resizeRef.current.startY;

      let newW = resizeRef.current.startW;
      let newH = resizeRef.current.startH;
      let newX = resizeRef.current.startXPos;
      let newY = resizeRef.current.startYPos;

      const minW = 280;
      const minH = 200;

      // Calculate border adjustments based on active handler
      if (resizingHandle.includes('e')) {
        newW = Math.max(minW, resizeRef.current.startW + dx);
      }
      if (resizingHandle.includes('s')) {
        newH = Math.max(minH, resizeRef.current.startH + dy);
      }
      if (resizingHandle.includes('w')) {
        const potentialW = resizeRef.current.startW - dx;
        if (potentialW >= minW) {
          newW = potentialW;
          newX = resizeRef.current.startXPos + dx;
        }
      }
      if (resizingHandle.includes('n')) {
        const potentialH = resizeRef.current.startH - dy;
        if (potentialH >= minH) {
          newH = potentialH;
          newY = resizeRef.current.startYPos + dy;
        }
      }

      setSize({ width: newW, height: newH });
      setPos({ x: newX, y: newY });
    };

    const handleMouseUpResize = () => {
      if (resizingHandle) setResizingHandle(null);
    };

    if (resizingHandle) {
      window.addEventListener('mousemove', handleMouseMoveResize);
      window.addEventListener('mouseup', handleMouseUpResize);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMoveResize);
      window.removeEventListener('mouseup', handleMouseUpResize);
    };
  }, [resizingHandle]);

  // --- 3. MAXIMIZE / RESTORE LOGIC ---
  const handleToggleMaximize = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    playSound('click');

    if (!isMaximized) {
      // Store current float state before filling the screen
      preMaxRef.current = { x: pos.x, y: pos.y, w: size.width, h: size.height };
      setIsMaximized(true);
    } else {
      // Restore previous geometry
      setPos({ x: preMaxRef.current.x, y: preMaxRef.current.y });
      setSize({ width: preMaxRef.current.w, height: preMaxRef.current.h });
      setIsMaximized(false);
    }
  };

  if (!isOpen) return null;

  // Derive inline styles based on float vs maximized state
  const windowStyles: React.CSSProperties = isMaximized ? {
    top: '0px',
    left: '0px',
    width: '100vw',
    height: 'calc(100vh - 40px)', // Leave space for bottom taskbar
    zIndex: zIndex,
    display: isMinimized ? 'none' : 'flex'
  } : {
    left: `${pos.x}px`,
    top: `${pos.y}px`,
    width: `${size.width}px`,
    height: isMinimized ? 'auto' : `${size.height}px`,
    zIndex: zIndex,
    display: isMinimized ? 'none' : 'flex'
  };

  return (
    <div
      onClick={onFocus}
      style={windowStyles}
      className={`absolute flex-col border border-[var(--border-color)] bg-[var(--bg-window)] shadow-2xl backdrop-blur-md transition-shadow duration-200 neon-border`}
    >
      {/* Header Bar */}
      <div
        onMouseDown={handleMouseDownDrag}
        className={`flex items-center justify-between px-3 py-1.5 select-none border-b border-[var(--border-color)] ${headerClassName} ${isMaximized ? '' : 'cursor-move'}`}
      >
        <div className="flex items-center gap-2 overflow-hidden">
          <span className="text-[var(--text-main)] animate-pulse">{icon}</span>
          <span className="text-xs font-bold tracking-wider text-[var(--text-main)] truncate">
            {title}
          </span>
        </div>

        {/* Complete OS Window Controls (Minimize, Maximize/Restore, Close) */}
        <div className="flex items-center gap-1">
          
          {/* Minimize */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              playSound('click');
              onMinimize();
            }}
            title="Minimizar"
            className="p-1 text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-black/40 transition-colors cursor-pointer"
          >
            <Minus size={14} />
          </button>

          {/* Maximize / Restore */}
          <button
            onClick={handleToggleMaximize}
            title={isMaximized ? "Restaurar Janela" : "Maximizar"}
            className="p-1 text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-black/40 transition-colors cursor-pointer"
          >
            <Square size={12} className={isMaximized ? "scale-90" : ""} />
          </button>
          
          {/* Close */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              playSound('click');
              onClose();
            }}
            title="Fechar"
            className="p-1 text-[var(--alert-color)] hover:bg-[var(--alert-color)] hover:text-black transition-colors cursor-pointer"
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

      {/* Physical Resize Borders and Corner Handlers (Active only when floating) */}
      {!isMaximized && !isMinimized && (
        <>
          {/* 4 Outer Borders */}
          <div 
            className="absolute top-0 left-2 right-2 h-1.5 cursor-n-resize z-50" 
            onMouseDown={(e) => handleMouseDownResize(e, 'n')} 
          />
          <div 
            className="absolute bottom-0 left-2 right-2 h-1.5 cursor-s-resize z-50" 
            onMouseDown={(e) => handleMouseDownResize(e, 's')} 
          />
          <div 
            className="absolute top-2 bottom-2 left-0 w-1.5 cursor-w-resize z-50" 
            onMouseDown={(e) => handleMouseDownResize(e, 'w')} 
          />
          <div 
            className="absolute top-2 bottom-2 right-0 w-1.5 cursor-e-resize z-50" 
            onMouseDown={(e) => handleMouseDownResize(e, 'e')} 
          />

          {/* 4 Outer Corners */}
          <div 
            className="absolute top-0 left-0 w-3 h-3 cursor-nw-resize z-50" 
            onMouseDown={(e) => handleMouseDownResize(e, 'nw')} 
          />
          <div 
            className="absolute top-0 right-0 w-3 h-3 cursor-ne-resize z-50" 
            onMouseDown={(e) => handleMouseDownResize(e, 'ne')} 
          />
          <div 
            className="absolute bottom-0 left-0 w-3 h-3 cursor-sw-resize z-50" 
            onMouseDown={(e) => handleMouseDownResize(e, 'sw')} 
          />
          <div 
            className="absolute bottom-0 right-0 w-3 h-3 cursor-se-resize z-50" 
            onMouseDown={(e) => handleMouseDownResize(e, 'se')} 
          />
        </>
      )}

    </div>
  );
};
