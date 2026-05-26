import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { 
  CreditCard, 
  Plus, 
  Trash2, 
  DollarSign, 
  ShoppingBag, 
  Radio 
} from 'lucide-react';

interface VirtualSimProps {
  meticais: number;
  setMeticais: React.Dispatch<React.SetStateAction<number>>;
  addAchievement: (id: string) => void;
}

interface SimAccount {
  id: string;
  phoneNumber: string;
  operator: 'Vodacom Moz' | 'Mcel / Tmcel' | 'Movitel 4G';
  balance: number;
  riskLevel: number; // 0 to 100
  createdAt: string;
}

export const VirtualSim: React.FC<VirtualSimProps> = ({
  setMeticais,
  addAchievement
}) => {
  const [activeSim, setActiveSim] = useState<SimAccount | null>(() => {
    // Carregar do localStorage se existir
    const saved = localStorage.getItem('kuvona_virtual_sim');
    return saved ? JSON.parse(saved) : null;
  });

  const [selectedOperator, setSelectedOperator] = useState<SimAccount['operator']>('Vodacom Moz');
  const [activeTab, setActiveTab] = useState<'status' | 'shop' | 'ussd'>('status');

  // USSD Interactive Keypad state
  const [ussdInput, setUssdInput] = useState<string>('');
  const [ussdResponse, setUssdResponse] = useState<string | null>(null);

  // Guardar estado no localStorage
  const saveSimState = (sim: SimAccount | null) => {
    setActiveSim(sim);
    if (sim) {
      localStorage.setItem('kuvona_virtual_sim', JSON.stringify(sim));
    } else {
      localStorage.removeItem('kuvona_virtual_sim');
    }
  };

  // --- GERAR NOVO SIM VIRTUAL ---
  const handleGenerateSim = () => {
    playSound('boot');
    
    let prefix = '84';
    if (selectedOperator === 'Mcel / Tmcel') prefix = '82';
    else if (selectedOperator === 'Movitel 4G') prefix = '85';

    // Gerar número satírico e censurado/limpo
    const randomPart1 = Math.floor(100 + Math.random() * 900);
    const randomPart2 = Math.floor(1000 + Math.random() * 9000);
    const fakeNumber = `+258 ${prefix} ${randomPart1} ${randomPart2}`;

    const newSim: SimAccount = {
      id: `sim_${Date.now()}`,
      phoneNumber: fakeNumber,
      operator: selectedOperator,
      balance: 500, // Saldo inicial de boas-vindas
      riskLevel: 0,
      createdAt: new Date().toLocaleTimeString('pt-MZ', { hour: '2-digit', minute: '2-digit' })
    };

    setTimeout(() => {
      playSound('success');
      saveSimState(newSim);
      addAchievement('virtual_sim_creator');
    }, 600);
  };

  // --- QUEIMAR O SIM (BURN) ---
  const handleBurnSim = () => {
    if (!activeSim) return;
    playSound('error');
    
    // O saldo restante é perdido na queima para evitar o rastreamento
    saveSimState(null);
    addAchievement('virtual_sim_burner');
  };

  // --- PROCESSAR CÓDIGOS USSD ---
  const handleDialUssd = (code: string) => {
    if (!activeSim) return;
    playSound('boot');
    setUssdResponse("Discand... processando requisição USSD nos relés da operadora...");

    setTimeout(() => {
      playSound('success');
      const clean = code.trim();

      if (clean === '*111#') {
        setUssdResponse("MENU GERAL DA OPERADORA:\n1. Consultar Saldo Fantasma\n2. Comprar Mega Bundles\n3. Roteamento Clandestino\n\n*Digite outro código para prosseguir.");
      } else if (clean === '*150#') {
        setUssdResponse(`M-PESA GHOST GATEWAY:\nO saldo ofuscado na sua carteira móvel é de ${activeSim.balance} MZN. As taxas invisíveis foram ejetadas.`);
      } else if (clean === '*151#') {
        setUssdResponse(`E-MOLA VIRTUAL LEDGER:\nA sua conta está imune à auditoria do Banco Central. Transações ativas: 100% sob sigilo.`);
      } else if (clean.startsWith('*') && clean.endsWith('#')) {
        setUssdResponse(`CÓDIGO USSD ACEITE: ${clean}\nA instrução foi enviada para as antenas da ${activeSim.operator}. Resposta: "Operação efetuada com sucesso".`);
      } else {
        playSound('error');
        setUssdResponse(`ERRO DE CONEXÃO:\nO código "${clean}" é inválido ou não possui o formato USSD correto (deve começar com * e terminar com #).`);
      }
    }, 1000);
  };

  // --- PUXAR O XITIQUE PARA O SIM VIRTUAL ---
  const handlePullXitique = () => {
    if (!activeSim) return;

    if (activeSim.riskLevel > 80) {
      playSound('error');
      alert("Operação Bloqueada: O risco de rastreamento deste SIM está muito alto! A polícia está a monitorizar o gateway. Queime este SIM e gere outro.");
      return;
    }

    playSound('coin');
    const pot = 1500 + Math.floor(Math.random() * 2500);

    const updated: SimAccount = {
      ...activeSim,
      balance: activeSim.balance + pot,
      // Aumenta o risco de rastreamento
      riskLevel: Math.min(100, activeSim.riskLevel + 25)
    };

    saveSimState(updated);
    addAchievement('virtual_sim_xitique');

    alert(`🎉 XITIQUE DE EMERGÊNCIA PUXADO! O bolo acumulado de +${pot.toLocaleString()} MZN foi depositado diretamente na conta do seu SIM Virtual!`);
  };

  // --- TRANSFERIR PARA A CARTEIRA PRINCIPAL ---
  const handleTransferToMain = () => {
    if (!activeSim || activeSim.balance <= 0) return;

    playSound('coin');
    const amount = activeSim.balance;

    // Transfere o saldo para a carteira KUVONA principal
    setMeticais(m => m + amount);

    const updated: SimAccount = {
      ...activeSim,
      balance: 0,
      riskLevel: Math.min(100, activeSim.riskLevel + 10)
    };

    saveSimState(updated);
    alert(`Sucesso: +${amount.toLocaleString()} MZN foram lavados e transferidos do SIM Virtual para a sua carteira principal KUVONA!`);
  };

  // --- FAZER COMPRAS NA MATRIX COM O SALDO DO SIM ---
  const shopItems = [
    { id: 'item_1', name: 'Recarga Física Raspada (100MZN)', cost: 100, desc: 'Aumenta a moral e reduz o risco do SIM em 15%.' },
    { id: 'item_2', name: 'Pacote de Dados Clandestino (10GB)', cost: 350, desc: 'Injeta pacotes de alta velocidade na sua sessão atual.' },
    { id: 'item_3', name: 'Licença de Roteamento Anônimo', cost: 1200, desc: 'Zera completamente o risco de rastreamento do SIM Virtual.' }
  ];

  const handleBuyShopItem = (itemId: string, cost: number) => {
    if (!activeSim) return;

    if (activeSim.balance < cost) {
      playSound('error');
      alert("Saldo insuficiente na carteira do SIM Virtual para realizar esta transação!");
      return;
    }

    playSound('success');

    let newRisk = activeSim.riskLevel + 15;
    if (itemId === 'item_1') newRisk = Math.max(0, activeSim.riskLevel - 15);
    if (itemId === 'item_3') newRisk = 0;

    const updated: SimAccount = {
      ...activeSim,
      balance: activeSim.balance - cost,
      riskLevel: newRisk
    };

    saveSimState(updated);
    alert("Transação aprovada! O item foi adquirido anonimamente utilizando os fundos do seu SIM Virtual.");
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <CreditCard className="text-[#00ff88]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ff88]">GERADOR DE SIM VIRTUAL // GHOST_LEDGER</div>
          <div className="text-[9px] text-[var(--text-muted)]">Criação de Números Descartáveis para Xitique e Pagamentos</div>
        </div>
      </div>

      {/* Se não houver SIM ativo, mostra o ecrã de Geração */}
      {!activeSim ? (
        <div className="flex-1 flex flex-col items-center justify-center max-w-md mx-auto text-center p-2">
          
          <div className="w-16 h-16 bg-[#001a0e] border-2 border-[#00ff88] rounded-xl flex items-center justify-center text-[#00ff88] mb-4 shadow-[0_0_20px_rgba(0,255,136,0.2)]">
            <CreditCard size={36} />
          </div>

          <div className="text-xs font-bold text-white mb-2">
            NENHUM TERMINAL VIRTUAL DETECTADO
          </div>

          <p className="text-[10px] text-[var(--text-muted)] leading-relaxed mb-6">
            Gere um número de telefone virtual descartável para atuar como uma conta fantasma. Permite receber pagamentos de *Xitique*, realizar compras na Matrix e queimar o terminal quando o risco de rastreamento subir.
          </p>

          {/* Seleção de Operadora */}
          <div className="w-full mb-6 text-left">
            <label className="text-[9px] text-[var(--text-muted)] font-bold block mb-1">
              // SELECIONE A OPERADORA DO SIM VIRTUAL:
            </label>
            
            <div className="grid grid-cols-3 gap-2">
              {(['Vodacom Moz', 'Mcel / Tmcel', 'Movitel 4G'] as const).map((op) => (
                <button
                  key={op}
                  onClick={() => { playSound('click'); setSelectedOperator(op); }}
                  className={`p-2 border text-center text-xs font-bold transition-all cursor-pointer ${
                    selectedOperator === op 
                      ? 'bg-[#00ff88]/20 border-[#00ff88] text-white' 
                      : 'bg-black border-[var(--border-color)]/20 text-[var(--text-muted)] hover:border-[#00ff88]/40'
                  }`}
                >
                  {op.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerateSim}
            className="w-full py-3 bg-[#00ff88] hover:bg-[#33ff99] text-black font-extrabold text-xs tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all shadow-[0_0_15px_rgba(0,255,136,0.4)]"
          >
            <Plus size={16} /> GERAR NÚMERO VIRTUAL AGORA
          </button>

        </div>
      ) : (
        /* Se houver um SIM ativo, mostra o Dashboard de Gestão */
        <div className="flex-1 flex flex-col justify-between">
          
          <div>
            {/* Tabs */}
            <div className="flex gap-1 mb-3">
              <button
                onClick={() => { playSound('click'); setActiveTab('status'); }}
                className={`flex-1 py-1 text-xs font-bold border transition-colors cursor-pointer ${
                  activeTab === 'status' 
                    ? 'bg-[#00ff88] text-black border-[#00ff88]' 
                    : 'bg-black text-[var(--text-muted)] border-[var(--border-color)]/30 hover:text-[var(--text-main)]'
                }`}
              >
                Status do SIM
              </button>

              <button
                onClick={() => { playSound('click'); setActiveTab('shop'); }}
                className={`flex-1 py-1 text-xs font-bold border transition-colors cursor-pointer ${
                  activeTab === 'shop' 
                    ? 'bg-[#00ff88] text-black border-[#00ff88]' 
                    : 'bg-black text-[var(--text-muted)] border-[var(--border-color)]/30 hover:text-[var(--text-main)]'
                }`}
              >
                Fazer Compras
              </button>

              <button
                onClick={() => { playSound('click'); setActiveTab('ussd'); }}
                className={`flex-1 py-1 text-xs font-bold border transition-colors cursor-pointer ${
                  activeTab === 'ussd' 
                    ? 'bg-[#00ff88] text-black border-[#00ff88]' 
                    : 'bg-black text-[var(--text-muted)] border-[var(--border-color)]/30 hover:text-[var(--text-main)]'
                }`}
              >
                Códigos USSD
              </button>
            </div>

            {/* TAB 1: STATUS & GESTÃO */}
            {activeTab === 'status' && (
              <div className="space-y-3 animate-in fade-in duration-150">
                
                {/* Cartão de Identidade do SIM */}
                <div className="bg-[#020502] border-2 border-[#00ff88] p-3 relative shadow-[inset_0_0_15px_rgba(0,255,136,0.1)]">
                  <div className="flex items-center justify-between text-[9px] text-[var(--text-muted)] font-mono mb-1">
                    <span>OPERADORA: {activeSim.operator.toUpperCase()}</span>
                    <span className="text-[#00ff88] animate-pulse">● ATIVO</span>
                  </div>

                  <div className="text-xl sm:text-2xl font-extrabold font-mono text-white tracking-wider mb-2">
                    {activeSim.phoneNumber}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#00ff88]/20 text-[10px]">
                    <div className="flex items-center gap-1 text-[#ffcc00]">
                      <DollarSign size={12} />
                      <span className="font-bold">Saldo: {activeSim.balance.toLocaleString()} MZN</span>
                    </div>

                    <span className="text-[8px] text-[var(--text-muted)]">
                      Criado às {activeSim.createdAt}
                    </span>
                  </div>
                </div>

                {/* Medidor de Risco de Rastreamento */}
                <div className="bg-black p-2.5 border border-[var(--border-color)]/20">
                  <div className="flex justify-between text-[9px] mb-1 font-mono">
                    <span className="text-[var(--text-muted)]">RISCO DE RASTREAMENTO:</span>
                    <span className={activeSim.riskLevel > 70 ? 'text-[#ff3333] font-bold' : 'text-[#00ff88]'}>
                      {activeSim.riskLevel}%
                    </span>
                  </div>

                  <div className="w-full bg-[#111] h-2 border border-[var(--border-color)]/30 overflow-hidden mb-1">
                    <div 
                      className={`h-full transition-all duration-300 ${
                        activeSim.riskLevel > 70 ? 'bg-[#ff3333]' : 'bg-[#00ff88]'
                      }`}
                      style={{ width: `${activeSim.riskLevel}%` }}
                    />
                  </div>

                  <span className="text-[8px] text-[var(--text-muted)] block">
                    *Cada transação aumenta o risco. Se atingir 100%, o terminal é bloqueado pela operadora.
                  </span>
                </div>

                {/* Ações de Entrada de Dinheiro */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  
                  <button
                    onClick={handlePullXitique}
                    className="p-2.5 bg-[#001a0e] border border-[#00ff88]/40 hover:border-[#00ff88] text-left flex flex-col justify-between transition-all cursor-pointer group"
                  >
                    <span className="text-xs font-bold text-[#00ff88] group-hover:underline flex items-center gap-1">
                      <Radio size={12} /> Puxar Xitique
                    </span>
                    <span className="text-[9px] text-[var(--text-main)] mt-1">
                      Recebe o bolo acumulado diretamente neste SIM Virtual.
                    </span>
                  </button>

                  <button
                    onClick={handleTransferToMain}
                    className="p-2.5 bg-[#1a1300] border border-[#ffcc00]/40 hover:border-[#ffcc00] text-left flex flex-col justify-between transition-all cursor-pointer group"
                  >
                    <span className="text-xs font-bold text-[#ffcc00] group-hover:underline flex items-center gap-1">
                      <DollarSign size={12} /> Lavar para Carteira
                    </span>
                    <span className="text-[9px] text-[var(--text-main)] mt-1">
                      Transfere todo o saldo do SIM para a sua carteira principal.
                    </span>
                  </button>

                </div>

              </div>
            )}

            {/* TAB 2: LOJA DE PAGAMENTOS */}
            {activeTab === 'shop' && (
              <div className="space-y-2 animate-in fade-in duration-150">
                <div className="text-[10px] text-[var(--text-muted)] mb-1">
                  // UTILIZE O SALDO DO SIM VIRTUAL PARA ADQUIRIR PACOTES:
                </div>

                {shopItems.map((item) => {
                  const canAfford = activeSim.balance >= item.cost;

                  return (
                    <div key={item.id} className="bg-[#050505] border border-[var(--border-color)]/20 p-2.5 flex items-center justify-between">
                      <div className="flex-1 pr-2">
                        <div className="text-xs font-bold text-white mb-0.5">
                          {item.name}
                        </div>
                        <div className="text-[9px] text-[var(--text-muted)]">
                          {item.desc}
                        </div>
                      </div>

                      <button
                        onClick={() => handleBuyShopItem(item.id, item.cost)}
                        disabled={!canAfford}
                        className={`px-3 py-1.5 border text-xs font-bold transition-all cursor-pointer shrink-0 flex items-center gap-1 ${
                          canAfford 
                            ? 'bg-[#00ff88]/10 border-[#00ff88] text-[#00ff88] hover:bg-[#00ff88] hover:text-black' 
                            : 'bg-black border-gray-800 text-gray-600 cursor-not-allowed'
                        }`}
                      >
                        <ShoppingBag size={10} />
                        <span>{item.cost} MZN</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {/* TAB 3: CÓDIGOS USSD INTERATIVOS */}
            {activeTab === 'ussd' && (
              <div className="space-y-3 animate-in fade-in duration-150">
                
                {/* Input Display */}
                <div className="bg-black p-2 border border-[#00ff88]/30">
                  <div className="text-[9px] text-[var(--text-muted)] mb-1">DIALER USSD (Ex: *111#, *150#, *151#):</div>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={ussdInput}
                      onChange={(e) => setUssdInput(e.target.value)}
                      placeholder="*111#"
                      className="flex-1 bg-[#050505] border border-[#00ff88]/40 p-1.5 text-xs text-white outline-none focus:border-[#00ff88] font-mono text-center tracking-widest"
                    />

                    <button
                      onClick={() => handleDialUssd(ussdInput)}
                      className="px-4 bg-[#00ff88] hover:bg-[#33ff99] text-black font-extrabold text-xs cursor-pointer transition-colors"
                    >
                      DISCAR
                    </button>
                  </div>
                </div>

                {/* Keypad Nativo em HTML */}
                <div className="grid grid-cols-3 gap-1.5 max-w-[200px] mx-auto">
                  {(['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'] as const).map((key) => (
                    <button
                      key={key}
                      onClick={() => {
                        playSound('click');
                        setUssdInput(prev => prev + key);
                      }}
                      className="p-2 bg-[#050505] hover:bg-[#00ff88]/20 border border-[var(--border-color)]/20 text-white font-mono text-sm font-bold transition-colors cursor-pointer"
                    >
                      {key}
                    </button>
                  ))}
                </div>

                {/* Response Log */}
                {ussdResponse && (
                  <div className="bg-[#001a0e] border border-[#00ff88]/30 p-2.5 font-mono text-[10px] text-[#00ff88] whitespace-pre-wrap">
                    {ussdResponse}
                  </div>
                )}

              </div>
            )}

          </div>

          {/* Zona de Queima do SIM (Burn) */}
          <div className="pt-3 border-t border-[var(--border-color)]/20 mt-4">
            <button
              onClick={handleBurnSim}
              className="w-full py-2 bg-[#1a0000] hover:bg-[#ff3333] border border-[#ff3333]/40 hover:border-[#ff3333] text-[#ff3333] hover:text-black font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Trash2 size={14} />
              <span>QUEIMAR ESTE SIM VIRTUAL (BURN)</span>
            </button>

            <div className="text-[8px] text-[var(--text-muted)] text-center mt-1">
              *A queima destrói o terminal e apaga o rastro. O saldo restante será perdido.
            </div>
          </div>

        </div>
      )}

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 flex justify-between font-mono">
        <span>GATEWAY: KUVONA_SIM_POOL</span>
        <span>ANONIMATO: GARANTIDO</span>
      </div>

    </div>
  );
};
