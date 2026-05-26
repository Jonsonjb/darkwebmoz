import React from 'react';

export const MozambiqueMapBg: React.FC = () => {
  // Major nodes matching Mozambican infrastructure
  const nodes = [
    { id: 'maputo', name: 'MAPUTO_CORE', cx: 120, cy: 360 },
    { id: 'beira', name: 'BEIRA_RELAY', cx: 210, cy: 220 },
    { id: 'nampula', name: 'NAMPULA_HUB', cx: 310, cy: 110 },
    { id: 'tete', name: 'TETE_SCADA', cx: 110, cy: 160 },
    { id: 'pemba', name: 'PEMBA_LINK', cx: 350, cy: 60 },
    { id: 'quelimane', name: 'QUELIMANE_TAP', cx: 240, cy: 180 }
  ];

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center opacity-20">
      
      {/* Container keeping the aspect ratio mapped nicely to the center/right */}
      <div className="w-[500px] h-[500px] relative scale-90 sm:scale-100 md:scale-125 lg:scale-150">
        
        <svg 
          className="w-full h-full" 
          viewBox="0 0 400 400" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Cybernetic boundary outline of Mozambique */}
          <path
            d="M 120 380 L 100 350 L 90 310 L 110 270 L 100 230 L 70 190 L 80 150 L 130 140 L 160 110 L 190 120 L 220 80 L 280 60 L 340 40 L 370 50 L 360 90 L 330 120 L 290 140 L 270 180 L 230 220 L 200 260 L 160 310 L 140 360 Z"
            fill="rgba(0, 255, 65, 0.02)"
            stroke="#00ff41"
            strokeWidth="1"
            strokeDasharray="4 2"
            className="animate-pulse"
          />

          {/* Secondary inner contour for matrix/3D feel */}
          <path
            d="M 120 380 L 100 350 L 90 310 L 110 270 L 100 230 L 70 190 L 80 150 L 130 140 L 160 110 L 190 120 L 220 80 L 280 60 L 340 40 L 370 50 L 360 90 L 330 120 L 290 140 L 270 180 L 230 220 L 200 260 L 160 310 L 140 360 Z"
            fill="none"
            stroke="rgba(0, 255, 65, 0.3)"
            strokeWidth="3"
            className="blur-[2px]"
          />

          {/* Dynamic connections routing data between major national nodes */}
          <line x1="120" y1="360" x2="210" y2="220" stroke="#00ff41" strokeWidth="0.5" strokeDasharray="2 2" />
          <line x1="210" y1="220" x2="310" y2="110" stroke="#00ff41" strokeWidth="0.5" strokeDasharray="2 2" />
          <line x1="210" y1="220" x2="110" y2="160" stroke="#ff00ff" strokeWidth="0.5" strokeDasharray="2 2" />
          <line x1="310" y1="110" x2="350" y2="60" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="2 2" />
          <line x1="210" y1="220" x2="240" y2="180" stroke="#ff8800" strokeWidth="0.5" strokeDasharray="2 2" />

          {/* Render digital points for major cities */}
          {nodes.map((n) => (
            <g key={n.id}>
              {/* Outer Glow */}
              <circle 
                cx={n.cx} 
                cy={n.cy} 
                r="6" 
                fill="none" 
                stroke="#00ff41" 
                strokeWidth="1" 
                className="animate-ping" 
              />
              
              {/* Inner Solid Node */}
              <circle 
                cx={n.cx} 
                cy={n.cy} 
                r="2.5" 
                fill="#ffffff" 
              />

              {/* Minimalist node telemetry tag */}
              <text 
                x={n.cx + 8} 
                y={n.cy + 3} 
                fill="#00ff41" 
                fontSize="8" 
                fontFamily="monospace" 
                fontWeight="bold"
                className="select-none"
              >
                {n.name}
              </text>
            </g>
          ))}
        </svg>

        {/* HUD coordinates overlay */}
        <div className="absolute bottom-4 left-4 text-[7px] text-[#00ff41] font-mono select-none">
          <div>MZ_MATRIX_GRID // SEC_01</div>
          <div>ROUTING: EASSy / SEACOM SECURE</div>
        </div>

      </div>

    </div>
  );
};
