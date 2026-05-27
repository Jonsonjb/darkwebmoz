import React, { useState, useEffect } from 'react';
import { playSound } from '../../utils/sound';
import { notify } from '../../utils/notify';
import { 
  Server, 
  HelpCircle, 
  Zap,
  AlertTriangle,
  Activity,
  Layers
} from 'lucide-react';

interface ServerNode {
  id: string;
  name: string;
  weight: number; // 1 to 10
  currentLoad: number; // requests
  status: 'ONLINE' | 'DOWNTIME';
}

export const WinCluster: React.FC = () => {
  const [servers, setServers] = useState<ServerNode[]>([
    { id: 'srv_1', name: 'Nó Matola - Alpha', weight: 3, currentLoad: 0, status: 'ONLINE' },
    { id: 'srv_2', name: 'Nó Beira - Beta', weight: 5, currentLoad: 0, status: 'ONLINE' },
    { id: 'srv_3', name: 'Nó Nampula - Gamma', weight: 2, currentLoad: 0, status: 'ONLINE' }
  ]);

  const [trafficIntensity, setTrafficIntensity] = useState<number>(20); // req/s
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [totalRequests, setTotalRequests] = useState<number>(0);

  // Lógica do Load Balancer (Weighted Round Robin)
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTotalRequests(prev => prev + trafficIntensity);

      setServers(prevServers => {
        // Encontra os servidores online
        const onlineServers = prevServers.filter(s => s.status === 'ONLINE');
        if (onlineServers.length === 0) return prevServers; // Todos caíram

        // Calcula a soma dos pesos dos servidores online
        const totalWeight = onlineServers.reduce((acc, s) => acc + s.weight, 0);

        return prevServers.map(srv => {
          if (srv.status === 'DOWNTIME') return srv;

          // A carga atribuída é proporcional ao peso
          const assignedRequests = Math.floor((srv.weight / totalWeight) * trafficIntensity);
          const nextLoad = srv.currentLoad + assignedRequests;

          // A capacidade máxima antes da queda depende do seu peso
          const maxCapacity = srv.weight * 40;

          if (nextLoad > maxCapacity) {
            playSound('mamba');
            notify(`O ${srv.name} sofreu DOWNTIME por excesso de tráfego HTTP!`, 'error', 'QUEDA DE SERVIDOR');
            return { ...srv, currentLoad: maxCapacity, status: 'DOWNTIME' };
          }

          return { ...srv, currentLoad: nextLoad };
        });
      });

    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, trafficIntensity]);

  // Arrefecimento/Processamento gradual da carga
  useEffect(() => {
    const drainInterval = setInterval(() => {
      setServers(prev => prev.map(s => {
        if (s.status === 'DOWNTIME') return s;
        // Drena 5 requisições por segundo
        const next = Math.max(0, s.currentLoad - 5);
        return { ...s, currentLoad: next };
      }));
    }, 1000);

    return () => clearInterval(drainInterval);
  }, []);

  const handleUpdateWeight = (id: string, weight: number) => {
    playSound('click');
    setServers(prev => prev.map(s => {
      if (s.id === id) {
        return { ...s, weight };
      }
      return s;
    }));
  };

  const handleResetCluster = () => {
    playSound('boot');
    setServers([
      { id: 'srv_1', name: 'Nó Matola - Alpha', weight: 3, currentLoad: 0, status: 'ONLINE' },
      { id: 'srv_2', name: 'Nó Beira - Beta', weight: 5, currentLoad: 0, status: 'ONLINE' },
      { id: 'srv_3', name: 'Nó Nampula - Gamma', weight: 2, currentLoad: 0, status: 'ONLINE' }
    ]);
    setIsRunning(false);
    setTotalRequests(0);
    notify("Cluster Nginx reiniciado. Todos os nós estão operacionais.", "success", "CLUSTER ESTÁVEL");
  };

  const isAllDown = servers.every(s => s.status === 'DOWNTIME');

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none font-mono">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Server className="text-[#00ff88]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ff88]">BALANCEADOR DE CARGA WEB // WIN_CLUSTER</div>
          <div className="text-[9px] text-[var(--text-muted)]">Distribuição Nginx via Round Robin Ponderado (Weighted)</div>
        </div>
      </div>

      {/* Info Notice */}
      <div className="bg-[#001a0e] border border-[#00ff88]/30 p-2 mb-3 text-[10px] text-[#b3ffcc] flex items-center gap-2">
        <HelpCircle size={20} className="text-[#00ff88] shrink-0" />
        <div>
          <span className="font-bold">Gestão de Tráfego:</span> Ajuste o peso (capacidade) de cada servidor. Se injetar requisições HTTP em excesso sem escalar os pesos, os nós sofrem <strong>Downtime</strong>!
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-between max-w-md mx-auto w-full">
        
        {/* Cluster Servers Render */}
        <div className="space-y-2.5">
          {servers.map((srv) => {
            const maxCapacity = srv.weight * 40;
            const loadPercent = Math.min(100, Math.floor((srv.currentLoad / maxCapacity) * 100));

            let statusBg = "bg-[#002611] border-[#00ff88] text-[#00ff88]";
            if (srv.status === 'DOWNTIME') statusBg = "bg-[#330000] border-[#ff3333] text-[#ff3333] animate-pulse";

            return (
              <div key={srv.id} className={`p-2.5 border-2 ${statusBg} flex flex-col gap-1.5 transition-all`}>
                
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white">{srv.name}</span>
                  <span className="text-[9px] font-mono font-extrabold px-1.5 py-0.2 bg-black border border-current/30">
                    {srv.status}
                  </span>
                </div>

                {/* Weight Configuration */}
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-gray-400">Peso Atribuído (Capacidade):</span>
                  
                  <div className="flex items-center gap-1">
                    <input
                      type="range" min="1" max="10" value={srv.weight}
                      onChange={(e) => handleUpdateWeight(srv.id, parseInt(e.target.value) || 1)}
                      disabled={srv.status === 'DOWNTIME'}
                      className="w-20 accent-[#00ff88] cursor-pointer"
                    />
                    <span className="font-bold text-white w-4 text-right">{srv.weight}</span>
                  </div>
                </div>

                {/* Load Display Bar */}
                <div>
                  <div className="flex justify-between text-[8px] text-gray-400 mb-0.5">
                    <span>CARGA ATUAL: {srv.currentLoad} / {maxCapacity} REQ</span>
                    <span>{loadPercent}%</span>
                  </div>

                  <div className="w-full bg-black h-2 border border-current/30 overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-300 ${srv.status === 'DOWNTIME' ? 'bg-[#ff3333]' : 'bg-[#00ff88]'}`}
                      style={{ width: `${loadPercent}%` }}
                    />
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Traffic Injection Interface */}
        <div className="bg-[#020502] border border-[#00ff88]/20 p-3 mt-3">
          <div className="text-[10px] font-bold text-[#00ff88] mb-2 flex items-center justify-between">
            <span>CONTROLE DE INJEÇÃO HTTP</span>
            <span className="text-white font-mono">Total: {totalRequests} Req</span>
          </div>

          <div className="flex items-center justify-between mb-3 text-xs">
            <span className="text-gray-400">Intensidade de Tráfego:</span>
            
            <div className="flex gap-1">
              {[10, 20, 50, 100].map(val => (
                <button
                  key={val}
                  onClick={() => { playSound('click'); setTrafficIntensity(val); }}
                  className={`px-2 py-0.5 font-bold border ${
                    trafficIntensity === val ? 'bg-[#00ff88] text-black border-[#00ff88]' : 'bg-black text-[var(--text-muted)] border-gray-800'
                  }`}
                >
                  {val} r/s
                </button>
              ))}
            </div>
          </div>

          {/* Start/Stop Traffic Button */}
          {isAllDown ? (
            <button
              onClick={handleResetCluster}
              className="w-full py-2 bg-[#ff3333] hover:bg-[#ff0000] text-black font-extrabold text-xs tracking-wider transition-colors flex items-center justify-center gap-1"
            >
              <AlertTriangle size={12} />
              <span>CLUSTER CAIU! REINICIAR SERVIDORES</span>
            </button>
          ) : (
            <button
              onClick={() => {
                playSound('click');
                setIsRunning(prev => !prev);
              }}
              className={`w-full py-2 font-extrabold text-xs tracking-wider transition-all flex items-center justify-center gap-1 ${
                isRunning 
                  ? 'bg-[#ffcc00] hover:bg-[#ffdd33] text-black animate-pulse' 
                  : 'bg-[#00ff88] hover:bg-[#33ff99] text-black'
              }`}
            >
              <Zap size={12} />
              <span>{isRunning ? 'PAUSAR INJEÇÃO DE TRÁFEGO' : 'INICIAR INJEÇÃO HTTP'}</span>
            </button>
          )}

        </div>

      </div>

      {/* Footer Info */}
      <div className="mt-2 text-[8px] text-[var(--text-muted)] flex justify-between">
        <span className="flex items-center gap-1">
          <Layers size={8} /> ALGORITHM: WEIGHTED_ROUND_ROBIN
        </span>
        <span className="flex items-center gap-1">
          <Activity size={8} className="text-[#00ff88]" /> NGINX_UPSTREAM
        </span>
      </div>

    </div>
  );
};
