import React, { useState } from 'react';
import { MapNode } from '../../types';
import { playSound } from '../../utils/sound';
import { 
  ShieldAlert, 
  MapPin, 
  Lock, 
  Unlock, 
  Crosshair, 
  Radio, 
  Server, 
  Building,
  Wifi, 
  DollarSign 
} from 'lucide-react';

interface CyberWarfareMapProps {
  meticais: number;
  setMeticais: React.Dispatch<React.SetStateAction<number>>;
  p2pInventory: string[];
  addAchievement: (id: string) => void;
}

export const CyberWarfareMap: React.FC<CyberWarfareMapProps> = ({
  setMeticais,
  p2pInventory,
  addAchievement
}) => {
  const [selectedRegion, setSelectedRegion] = useState<'All' | 'Maputo' | 'Matola' | 'Beira' | 'Nampula'>('All');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  // Tactical Penetration Targets across Mozambique with high-fidelity operator & cable lore
  const [nodes, setNodes] = useState<MapNode[]>([
    {
      id: 'node_1',
      name: 'Roteador Público do Museu',
      region: 'Maputo',
      type: 'public_wifi',
      x: 25,
      y: 40,
      difficulty: 1,
      requiredExploitType: 'senha',
      isBreached: false,
      reward: 800,
      lore: 'Sinal aberto e sem firewall. Utilizado por estudantes para baixar séries. Requer qualquer senha simples ou exploit coletado.'
    },
    {
      id: 'node_2',
      name: 'Central de Roteamento Vodacom',
      region: 'Maputo',
      type: 'cellular',
      x: 35,
      y: 55,
      difficulty: 3,
      requiredExploitType: 'exploit',
      isBreached: false,
      reward: 4100,
      lore: 'Controla o estrangulamento de pacotes e o faturamento surpresa. Requer um [EXPLOIT] corporativo para redirecionar as portas UDP.'
    },
    {
      id: 'node_3',
      name: 'Subestação Elétrica Principal (EDM)',
      region: 'Matola',
      type: 'industrial',
      x: 15,
      y: 70,
      difficulty: 4,
      requiredExploitType: 'acesso',
      isBreached: false,
      reward: 6000,
      lore: 'O coração da distribuição da EDM na zona industrial. Requer a "Conta Admin EDM" vendida no mercado underground para evitar o corte.'
    },
    {
      id: 'node_4',
      name: 'Servidores Core da Mcel 2G/3G',
      region: 'Maputo',
      type: 'cellular',
      x: 45,
      y: 30,
      difficulty: 4,
      requiredExploitType: 'acesso',
      isBreached: false,
      reward: 5200,
      lore: 'Nó central de comutação de pacotes móveis antigos. O acesso VIP ao Roteador Municipal facilita o desvio do tráfego.'
    },
    {
      id: 'node_5',
      name: 'Ponto de Aterrisagem Cabo Seacom',
      region: 'Beira',
      type: 'municipal',
      x: 75,
      y: 20,
      difficulty: 4,
      requiredExploitType: 'acesso',
      isBreached: false,
      reward: 7500,
      lore: 'Entrada de 10 Tbps de fibra óptica bruta. Comprometer este relé garante o desvio de centavos de cada transação que passa para o exterior.'
    },
    {
      id: 'node_6',
      name: 'Torres Camufladas da Movitel',
      region: 'Nampula',
      type: 'cellular',
      x: 85,
      y: 65,
      difficulty: 3,
      requiredExploitType: 'senha',
      isBreached: false,
      reward: 3200,
      lore: 'Antenas escondidas em cajueiros para roteamento rural de alta latência. Senhas administrativas comuns liberam o sinal 4G.'
    },
    {
      id: 'node_7',
      name: 'Gateway Central M-Pesa / e-Mola',
      region: 'Maputo',
      type: 'banking',
      x: 30,
      y: 80,
      difficulty: 5,
      requiredExploitType: 'email',
      isBreached: false,
      reward: 12500,
      lore: 'Processa as transações do Xitique e as transferências de mobile money. Protegido por encriptação quântica. Requer vazamentos bancários [EMAIL].'
    }
  ]);

  const filteredNodes = nodes.filter(n => selectedRegion === 'All' || n.region === selectedRegion);

  const selectedNode = nodes.find(n => n.id === selectedNodeId);

  const handleBreach = (node: MapNode) => {
    let hasValidExploit = false;

    if (node.requiredExploitType === 'senha') {
      hasValidExploit = p2pInventory.length > 0;
    } else if (node.requiredExploitType === 'exploit') {
      hasValidExploit = p2pInventory.some(p => p.includes('PAYLOAD') || p.includes('EXPLOIT') || p.includes('OFF') || p.includes('HOOK'));
    } else if (node.requiredExploitType === 'acesso') {
      hasValidExploit = p2pInventory.some(p => p.includes('ACCESS') || p.includes('ROOT') || p.includes('KEY') || p.includes('TAP'));
    } else if (node.requiredExploitType === 'email') {
      hasValidExploit = p2pInventory.some(p => p.includes('LEAK') || p.includes('HASH') || p.includes('BANCO'));
    }

    if (!hasValidExploit) {
      playSound('error');
      alert(`Falha na Invasão: O firewall do ${node.name} bloqueou seus pacotes. Você precisa adquirir um artefato do tipo [${node.requiredExploitType.toUpperCase()}] no P2P Syndicate para quebrar esta segurança!`);
      return;
    }

    playSound('mamba');
    setNodes(prev => prev.map(n => {
      if (n.id === node.id) {
        return { ...n, isBreached: true };
      }
      return n;
    }));

    setMeticais(m => m + node.reward);
    addAchievement('cyber_warfare_master');

    setTimeout(() => {
      playSound('success');
      alert(`/// INVASÃO BEM-SUCEDIDA /// Você comprometeu o ${node.name}! +${node.reward.toLocaleString()} MZN foram desviados para o seu saldo.`);
    }, 600);
  };

  const getNodeIcon = (type: MapNode['type']) => {
    switch (type) {
      case 'public_wifi': return <Wifi size={14} className="text-[#00ff88]" />;
      case 'municipal': return <Building size={14} className="text-[#ffcc00]" />;
      case 'cellular': return <Radio size={14} className="text-[#ff8800]" />;
      case 'industrial': return <Server size={14} className="text-[var(--alert-color)]" />;
      case 'banking': return <DollarSign size={14} className="text-[#ff00ff]" />;
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <ShieldAlert className="text-[var(--alert-color)] animate-pulse" size={18} />
        <div>
          <div className="text-xs font-bold text-[var(--alert-color)]">MAPA DE GUERRA CIBERNÉTICA</div>
          <div className="text-[9px] text-[var(--text-muted)]">Invasão Tática de Infraestrutura Pública e Municipal</div>
        </div>
      </div>

      {/* Region Filter Bar */}
      <div className="flex gap-1 mb-3">
        {(['All', 'Maputo', 'Matola', 'Beira', 'Nampula'] as const).map((reg) => (
          <button
            key={reg}
            onClick={() => { playSound('click'); setSelectedRegion(reg); setSelectedNodeId(null); }}
            className={`flex-1 py-1 text-[10px] font-bold border transition-colors cursor-pointer ${
              selectedRegion === reg 
                ? 'bg-[var(--alert-color)] text-black border-[var(--alert-color)]' 
                : 'bg-black text-[var(--text-muted)] border-[var(--border-color)]/30 hover:text-[var(--text-main)]'
            }`}
          >
            {reg === 'All' ? 'Todo o País' : reg}
          </button>
        ))}
      </div>

      {/* Primary Workspace: Split View (Map vs Target Details) */}
      <div className="flex-1 flex flex-col md:flex-row gap-3 overflow-hidden">
        
        {/* Left Side: Immersive Graphical Tactical Grid Canvas */}
        <div className="flex-1 bg-[#050101] border-2 border-[var(--alert-color)]/40 relative overflow-hidden flex flex-col justify-between">
          
          {/* Radar Sweep / Grid Background overlays */}
          <div className="absolute inset-0 opacity-15 pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(255,51,51,0.4)_80%)]" />
            
            <div className="absolute top-1/2 left-0 w-full h-px bg-[var(--alert-color)]" />
            <div className="absolute top-0 left-1/2 w-px h-full bg-[var(--alert-color)]" />
            
            <div className="absolute top-1/2 left-1/2 w-32 h-32 -mt-16 -ml-16 border border-[var(--alert-color)] rounded-full" />
            <div className="absolute top-1/2 left-1/2 w-64 h-64 -mt-32 -ml-32 border border-[var(--alert-color)] rounded-full" />
          </div>

          {/* Render Active Nodes as Pins on the Grid */}
          <div className="absolute inset-0">
            {filteredNodes.map((node) => {
              const isSelected = selectedNodeId === node.id;
              
              let pinBg = "bg-black border-[var(--border-color)] text-[var(--text-main)]";
              if (node.isBreached) pinBg = "bg-[#003311] border-[#00ff88] text-[#00ff88]";
              else if (isSelected) pinBg = "bg-[#330000] border-[var(--alert-color)] text-[var(--alert-color)] animate-bounce";

              return (
                <button
                  key={node.id}
                  onClick={() => {
                    playSound('click');
                    setSelectedNodeId(node.id);
                  }}
                  className={`absolute -ml-3 -mt-3 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer group ${pinBg} ${
                    node.isBreached ? 'shadow-[0_0_10px_rgba(0,255,136,0.5)]' : ''
                  }`}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                >
                  {node.isBreached ? <Unlock size={10} /> : <Lock size={10} />}

                  <span className="absolute top-7 bg-black/90 border border-[var(--border-color)]/40 px-1 py-0.5 text-[7px] font-mono whitespace-nowrap z-50 group-hover:block hidden">
                    {node.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Map Diagnostic Overlay */}
          <div className="absolute top-2 left-2 bg-black/80 border border-[var(--alert-color)]/30 p-1 text-[8px] font-mono text-[var(--alert-color)] select-none">
            <div>SISTEMA TÁTICO KUVONA</div>
            <div>ALVOS COMPROMETIDOS: {nodes.filter(n => n.isBreached).length}/{nodes.length}</div>
          </div>

          {/* Map Region Marker */}
          <div className="absolute bottom-2 right-2 text-[9px] font-extrabold text-[var(--alert-color)]/40 tracking-widest select-none">
            GRID_SEC: {selectedRegion.toUpperCase()}
          </div>

        </div>

        {/* Right Side: Selected Target Infiltration Telemetry */}
        <div className="w-full md:w-64 flex flex-col justify-between bg-[#0a0202] border border-[var(--alert-color)]/30 p-2.5 overflow-y-auto">
          
          {selectedNode ? (
            <div className="flex-1 flex flex-col justify-between">
              <div>
                
                <div className="flex items-center gap-1.5 border-b border-[var(--alert-color)]/20 pb-1.5 mb-2">
                  {getNodeIcon(selectedNode.type)}
                  <span className="text-xs font-extrabold text-[var(--text-main)] truncate">
                    {selectedNode.name}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-1 mb-2 text-[9px]">
                  <div className="bg-black p-1 border border-[var(--border-color)]/10">
                    <span className="text-[var(--text-muted)]">Região:</span>
                    <div className="font-bold text-[var(--text-main)]">{selectedNode.region}</div>
                  </div>

                  <div className="bg-black p-1 border border-[var(--border-color)]/10">
                    <span className="text-[var(--text-muted)]">Status:</span>
                    <div className={`font-bold ${selectedNode.isBreached ? 'text-[#00ff88]' : 'text-[var(--alert-color)]'}`}>
                      {selectedNode.isBreached ? 'INVASÃO OK' : 'SEGURO'}
                    </div>
                  </div>
                </div>

                <div className="mb-2">
                  <div className="text-[8px] text-[var(--text-muted)] mb-0.5">NÍVEL DE FIREWALL:</div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(star => (
                      <div 
                        key={star} 
                        className={`h-1.5 flex-1 border ${
                          star <= selectedNode.difficulty 
                            ? 'bg-[var(--alert-color)] border-[var(--alert-color)]' 
                            : 'bg-black border-[var(--border-color)]/20'
                        }`} 
                      />
                    ))}
                  </div>
                </div>

                <div className="bg-[#1a0000] border border-[var(--alert-color)]/40 p-1.5 mb-2.5 text-[9px]">
                  <span className="text-[var(--alert-color)] font-bold block mb-0.5">
                    // REQUISITO DE INVASÃO:
                  </span>
                  <span className="text-[var(--text-main)]">
                    Artefato P2P do tipo <strong className="underline uppercase text-[#ffcc00]">{selectedNode.requiredExploitType}</strong>
                  </span>
                </div>

                <div className="text-[9px] text-[var(--text-muted)] leading-relaxed mb-3">
                  {selectedNode.lore}
                </div>

              </div>

              <div className="pt-2 border-t border-[var(--alert-color)]/20">
                <div className="flex justify-between text-[9px] mb-1">
                  <span>Recompensa Fixa:</span>
                  <span className="text-[#00ff88] font-extrabold">+{selectedNode.reward.toLocaleString()} MZN</span>
                </div>

                {selectedNode.isBreached ? (
                  <div className="w-full py-1.5 bg-[#00ff88]/10 border border-[#00ff88] text-center text-[10px] text-[#00ff88] font-bold">
                    NÓ COMPROMETIDO
                  </div>
                ) : (
                  <button
                    onClick={() => handleBreach(selectedNode)}
                    className="w-full py-2 bg-[var(--alert-color)] hover:bg-[#ff0000] text-black font-extrabold text-xs tracking-wider flex items-center justify-center gap-1 cursor-pointer transition-all shadow-[0_0_10px_rgba(255,51,51,0.4)]"
                  >
                    <Crosshair size={12} /> INJETAR PAYLOAD NO ALVO
                  </button>
                )}
              </div>

            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center text-[var(--text-muted)] py-8">
              <MapPin size={28} className="opacity-20 mb-2 animate-pulse" />
              <div className="text-xs">Nenhum Alvo Selecionado</div>
              <div className="text-[9px] mt-1 max-w-[180px]">
                Clique nos nós de roteamento no mapa tático ao lado para analisar as vulnerabilidades e recompensas.
              </div>
            </div>
          )}

        </div>

      </div>

      <div className="text-[8px] text-[var(--text-muted)] mt-2 flex justify-between font-mono">
        <span>SISTEMA DE SATÉLITE: KUVONA_GRID_SAT</span>
        <span>LATÊNCIA DE INVASÃO: 14ms</span>
      </div>

    </div>
  );
};
