import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { notify } from '../../utils/notify';
import { 
  Network, 
  HelpCircle, 
  RefreshCw, 
  Layers, 
  MapPin,
  Check
} from 'lucide-react';

interface LinkCosts {
  maputo_beira: number;
  maputo_tete: number;
  beira_nampula: number;
  beira_quelimane: number;
  tete_nampula: number;
  quelimane_nampula: number;
}

export const WinRouters: React.FC = () => {
  const [costs, setCosts] = useState<LinkCosts>({
    maputo_beira: 10,
    maputo_tete: 25,
    beira_nampula: 30,
    beira_quelimane: 8,
    tete_nampula: 15,
    quelimane_nampula: 12
  });

  const [targetNode, setTargetNode] = useState<'Nampula' | 'Beira' | 'Quelimane' | 'Tete'>('Nampula');

  // --- ALGORITMO DE DIJKSTRA ---
  // Topologia:
  // Maputo -> Beira, Tete
  // Beira -> Nampula, Quelimane
  // Tete -> Nampula
  // Quelimane -> Nampula

  const computeShortestPath = () => {
    const graph: Record<string, Record<string, number>> = {
      Maputo: { Beira: Number(costs.maputo_beira), Tete: Number(costs.maputo_tete) },
      Beira: { Nampula: Number(costs.beira_nampula), Quelimane: Number(costs.beira_quelimane) },
      Tete: { Nampula: Number(costs.tete_nampula) },
      Quelimane: { Nampula: Number(costs.quelimane_nampula) },
      Nampula: {}
    };

    const distances: Record<string, number> = {};
    const previous: Record<string, string | null> = {};
    const nodes: string[] = [];

    // Inicialização
    for (const vertex in graph) {
      if (vertex === 'Maputo') {
        distances[vertex] = 0;
      } else {
        distances[vertex] = Infinity;
      }
      previous[vertex] = null;
      nodes.push(vertex);
    }

    while (nodes.length > 0) {
      // Pega o nó com menor distância
      nodes.sort((a, b) => distances[a] - distances[b]);
      const smallest = nodes.shift();

      if (!smallest || distances[smallest] === Infinity) break;

      if (smallest === targetNode) break; // Chegou ao destino

      for (const neighbor in graph[smallest]) {
        const alt = distances[smallest] + graph[smallest][neighbor];
        if (alt < distances[neighbor]) {
          distances[neighbor] = alt;
          previous[neighbor] = smallest;
        }
      }
    }

    // Reconstrói o caminho
    const path: string[] = [];
    let u: string | null = targetNode;
    while (u) {
      path.unshift(u);
      u = previous[u];
    }

    return {
      path,
      cost: distances[targetNode]
    };
  };

  const handleUpdateCost = (key: keyof LinkCosts, val: number) => {
    playSound('click');
    setCosts(prev => ({ ...prev, [key]: Math.max(1, val) }));
  };

  const handleResetCosts = () => {
    playSound('click');
    setCosts({
      maputo_beira: 10,
      maputo_tete: 25,
      beira_nampula: 30,
      beira_quelimane: 8,
      tete_nampula: 15,
      quelimane_nampula: 12
    });
    notify("Custos das fibras repostos para os padrões do Backbone da TDM.", "info", "MÉTRICAS OSPF");
  };

  const result = computeShortestPath();

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none font-mono">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Network className="text-[#00ff88]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ff88]">ROTEAMENTO OSPF & DIJKSTRA // WIN_ROUTERS</div>
          <div className="text-[9px] text-[var(--text-muted)]">Cálculo em Tempo Real do Caminho Mais Curto no Backbone de Fibra Óptica</div>
        </div>
      </div>

      {/* Info Notice */}
      <div className="bg-[#001a0e] border border-[#00ff88]/30 p-2 mb-3 text-[10px] text-[#b3ffcc] flex items-center gap-2">
        <HelpCircle size={20} className="text-[#00ff88] shrink-0" />
        <div>
          <span className="font-bold">Mecânica de Roteamento:</span> Altere os custos (métricas OSPF) dos cabos virtuais. O algoritmo de <strong>Dijkstra</strong> determina o caminho ótimo para os pacotes fluírem sem latência a partir do Hub de Maputo.
        </div>
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-3 overflow-hidden max-w-2xl mx-auto w-full">
        
        {/* Left Side: Custom Fiber Costs Form */}
        <div className="w-full md:w-72 bg-[#020502] border border-[#00ff88]/20 p-2.5 flex flex-col justify-between overflow-y-auto">
          
          <div>
            <div className="text-[10px] text-[#00ff88] font-bold mb-2">
              // AJUSTE DE CUSTOS DOS CABOS (MÉTRICAS)
            </div>

            <div className="space-y-2">
              
              <div className="bg-black p-1.5 border border-gray-900 flex items-center justify-between">
                <span className="text-[10px] text-white">Maputo ➔ Beira:</span>
                <input
                  type="number" value={costs.maputo_beira}
                  onChange={(e) => handleUpdateCost('maputo_beira', parseInt(e.target.value) || 1)}
                  className="w-16 bg-[#111] border border-[#00ff88]/40 p-1 text-xs text-[#00ff88] font-bold text-center outline-none"
                />
              </div>

              <div className="bg-black p-1.5 border border-gray-900 flex items-center justify-between">
                <span className="text-[10px] text-white">Maputo ➔ Tete:</span>
                <input
                  type="number" value={costs.maputo_tete}
                  onChange={(e) => handleUpdateCost('maputo_tete', parseInt(e.target.value) || 1)}
                  className="w-16 bg-[#111] border border-[#00ff88]/40 p-1 text-xs text-[#00ff88] font-bold text-center outline-none"
                />
              </div>

              <div className="bg-black p-1.5 border border-gray-900 flex items-center justify-between">
                <span className="text-[10px] text-white">Beira ➔ Nampula:</span>
                <input
                  type="number" value={costs.beira_nampula}
                  onChange={(e) => handleUpdateCost('beira_nampula', parseInt(e.target.value) || 1)}
                  className="w-16 bg-[#111] border border-[#00ff88]/40 p-1 text-xs text-[#00ff88] font-bold text-center outline-none"
                />
              </div>

              <div className="bg-black p-1.5 border border-gray-900 flex items-center justify-between">
                <span className="text-[10px] text-white">Beira ➔ Quelimane:</span>
                <input
                  type="number" value={costs.beira_quelimane}
                  onChange={(e) => handleUpdateCost('beira_quelimane', parseInt(e.target.value) || 1)}
                  className="w-16 bg-[#111] border border-[#00ff88]/40 p-1 text-xs text-[#00ff88] font-bold text-center outline-none"
                />
              </div>

              <div className="bg-black p-1.5 border border-gray-900 flex items-center justify-between">
                <span className="text-[10px] text-white">Tete ➔ Nampula:</span>
                <input
                  type="number" value={costs.tete_nampula}
                  onChange={(e) => handleUpdateCost('tete_nampula', parseInt(e.target.value) || 1)}
                  className="w-16 bg-[#111] border border-[#00ff88]/40 p-1 text-xs text-[#00ff88] font-bold text-center outline-none"
                />
              </div>

              <div className="bg-black p-1.5 border border-gray-900 flex items-center justify-between">
                <span className="text-[10px] text-white">Quelimane ➔ Nampula:</span>
                <input
                  type="number" value={costs.quelimane_nampula}
                  onChange={(e) => handleUpdateCost('quelimane_nampula', parseInt(e.target.value) || 1)}
                  className="w-16 bg-[#111] border border-[#00ff88]/40 p-1 text-xs text-[#00ff88] font-bold text-center outline-none"
                />
              </div>

            </div>
          </div>

          <button
            onClick={handleResetCosts}
            className="w-full mt-3 py-1.5 bg-black hover:bg-[#00ff88]/20 border border-[#00ff88] text-[#00ff88] font-bold text-xs transition-colors flex items-center justify-center gap-1"
          >
            <RefreshCw size={10} />
            <span>Repor Métricas Iniciais</span>
          </button>

        </div>

        {/* Right Side: Visual Graph Path & Shortest Path Output */}
        <div className="flex-1 flex flex-col justify-between bg-black border border-[#00ff88]/20 p-2.5">
          
          <div>
            {/* Target Select Row */}
            <div className="flex items-center justify-between border-b border-gray-900 pb-2 mb-2 text-xs">
              <span className="text-gray-400 font-bold">Destino dos Pacotes:</span>
              <select
                value={targetNode}
                onChange={(e) => { playSound('click'); setTargetNode(e.target.value as 'Nampula' | 'Beira' | 'Quelimane' | 'Tete'); }}
                className="bg-[#111] border border-[#00ff88]/40 p-1 text-white font-bold outline-none"
              >
                <option value="Nampula">Nampula</option>
                <option value="Beira">Beira</option>
                <option value="Quelimane">Quelimane</option>
                <option value="Tete">Tete</option>
              </select>
            </div>

            {/* Visual Textual Node Tracing */}
            <div className="bg-[#020502] p-3 border border-[#00ff88]/10 mb-3">
              <span className="text-[8px] text-[var(--text-muted)] block mb-1">ROTEAMENTO RECALCULADO (DIJKSTRA):</span>
              
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-white">
                {result.path.map((node, i) => (
                  <React.Fragment key={node}>
                    <span className="bg-[#001a0e] text-[#00ff88] px-2 py-0.5 border border-[#00ff88]/30 flex items-center gap-1">
                      <MapPin size={10} /> {node}
                    </span>
                    {i < result.path.length - 1 && (
                      <span className="text-gray-600 font-sans">➔</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Path Metrics Output */}
            <div className="bg-black p-2 border border-gray-900 space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-gray-400">Custo Total Acumulado:</span>
                <span className="text-[#00ff88] font-extrabold font-mono">{result.cost} Métricas</span>
              </div>

              <div className="flex justify-between text-[10px]">
                <span className="text-gray-500">Saltos (Hops):</span>
                <span className="text-white font-mono">{result.path.length - 1} Saltos</span>
              </div>
            </div>
          </div>

          {/* Validation Status inside layout */}
          <div className="mt-3 p-2 bg-[#001a0e] border border-[#00ff88]/30 text-[10px] text-[#00ff88] flex items-center gap-1.5">
            <Check size={14} className="shrink-0" />
            <span>Tabela OSPF sincronizada. Os pacotes contornam as perturbações das operadoras instantaneamente.</span>
          </div>

          {/* Architecture Specs */}
          <div className="mt-2 text-[8px] text-[var(--text-muted)] flex justify-between">
            <span className="flex items-center gap-1">
              <Layers size={8} /> ALGORITMO: DIJKSTRA_SHORTEST_PATH
            </span>
            <span>BACKBONE: 100Gbps</span>
          </div>

        </div>

      </div>

    </div>
  );
};
