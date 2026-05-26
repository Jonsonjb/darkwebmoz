import React, { useState } from 'react';
import { P2pListing } from '../../types';
import { playSound } from '../../utils/sound';
import { Users, Key, DollarSign, Plus, Clock, ShieldCheck, FileText, Check } from 'lucide-react';

interface P2pSalesProps {
  meticais: number;
  setMeticais: React.Dispatch<React.SetStateAction<number>>;
  p2pInventory: string[];
  addP2pItem: (payload: string) => void;
  addAchievement: (id: string) => void;
}

export const P2pSales: React.FC<P2pSalesProps> = ({
  meticais,
  setMeticais,
  p2pInventory,
  addP2pItem,
  addAchievement
}) => {
  const [activeTab, setActiveTab] = useState<'market' | 'inventory' | 'sell'>('market');
  
  // Custom Seller State
  const [sellTitle, setSellTitle] = useState('');
  const [sellType, setSellType] = useState<'senha' | 'exploit' | 'email' | 'acesso'>('senha');
  const [sellTarget, setSellTarget] = useState('');
  const [sellCost, setSellCost] = useState(500);
  const [sellPayload, setSellPayload] = useState('');

  // Built-in marketplace listings (Accounts with 24h expiration & secret passwords)
  const defaultListings: P2pListing[] = [
    {
      id: 'p2p_1',
      seller: 'Anon_Matola_99',
      title: 'Conta Admin EDM (Expira em 24h)',
      type: 'acesso',
      target: 'Subestação Matola',
      cost: 1200,
      secretPayload: 'EDM_ROOT_ACCESS_2026',
      expiresInHours: 24
    },
    {
      id: 'p2p_2',
      seller: 'Satoshi_Beira',
      title: 'Senha do Wi-Fi da UEM',
      type: 'senha',
      target: 'Rede Pública UEM',
      cost: 450,
      secretPayload: 'uem_livre_2026',
      expiresInHours: 12
    },
    {
      id: 'p2p_3',
      seller: 'Chapa_Hacker',
      title: 'Exploit Câmeras de Trânsito',
      type: 'exploit',
      target: 'Câmeras da Av. 24 de Julho',
      cost: 2500,
      secretPayload: 'PAYLOAD_CHAPA_CAM_OFF',
      expiresInHours: 24
    },
    {
      id: 'p2p_4',
      seller: 'Ghost_of_Mcel',
      title: 'Acesso VIP Roteador Municipal',
      type: 'acesso',
      target: 'Wi-Fi Municipal Maputo',
      cost: 3800,
      secretPayload: 'MUNICIPAL_ROOT_KEY_MZ',
      expiresInHours: 24
    },
    {
      id: 'p2p_5',
      seller: 'Cobol_Reaper',
      title: 'Email Criptografado do Banco',
      type: 'email',
      target: 'Servidores Financeiros',
      cost: 5000,
      secretPayload: 'BANCO_LEAK_SHADOW_HASH',
      expiresInHours: 48
    },
    {
      id: 'p2p_6',
      seller: 'Vodacom_Ghost',
      title: 'Bypass API M-Pesa / e-Mola',
      type: 'exploit',
      target: 'Gateways de Pagamento',
      cost: 4100,
      secretPayload: 'MOBILE_MONEY_HOOK_ACTIVE',
      expiresInHours: 24
    },
    {
      id: 'p2p_7',
      seller: 'Seacom_Diver',
      title: 'Acesso Direto Cabo Seacom',
      type: 'acesso',
      target: 'Backbone de Fibra Óptica',
      cost: 7200,
      secretPayload: 'SEACOM_ROOT_TAP_ACCESS',
      expiresInHours: 24
    },
    {
      id: 'p2p_8',
      seller: 'Movitel_Smuggler',
      title: 'Credencial Roteador Movitel 4G',
      type: 'senha',
      target: 'Torres Rurais Norte',
      cost: 1800,
      secretPayload: 'movitel_rural_admin',
      expiresInHours: 12
    },
    {
      id: 'p2p_9',
      seller: 'Social_Reaper',
      title: 'Sessão de WhatsApp Clonado',
      type: 'acesso',
      target: 'Grupos de Sindicatos e DMs',
      cost: 3500,
      secretPayload: 'WHATSAPP_CLONE_SESSION_OK',
      expiresInHours: 24
    },
    {
      id: 'p2p_10',
      seller: 'Mail_Ghost',
      title: 'Logins e E-mails (Gmail/Webmail)',
      type: 'email',
      target: 'Contas Corporativas e Pessoais',
      cost: 2100,
      secretPayload: 'GMAIL_DUMP_CREDS_MZ_2026',
      expiresInHours: 48
    },
    {
      id: 'p2p_11',
      seller: 'Meta_Hacker',
      title: 'Tokens de Admin Facebook/Insta',
      type: 'acesso',
      target: 'Páginas de Influencers Locais',
      cost: 4800,
      secretPayload: 'FACEBOOK_INSTA_ADMIN_TOKEN',
      expiresInHours: 24
    },
    {
      id: 'p2p_12',
      seller: 'TikTok_Smuggler',
      title: 'Conta Verificada TikTok (1M Subs)',
      type: 'acesso',
      target: 'Monetização de Streams Idle',
      cost: 6000,
      secretPayload: 'TIKTOK_VERIFIED_1M_ACCESS',
      expiresInHours: 24
    },
    {
      id: 'p2p_13',
      seller: 'Source_Leech',
      title: 'Código-Fonte de Sites Estatais',
      type: 'exploit',
      target: 'Portais Governamentais Fictícios',
      cost: 8500,
      secretPayload: 'GOV_SITE_SOURCE_CODE_LEAK',
      expiresInHours: 24
    }
  ];

  const [customListings, setCustomListings] = useState<P2pListing[]>([]);

  const allListings = [...defaultListings, ...customListings];

  const handleBuy = (listing: P2pListing) => {
    if (meticais < listing.cost) {
      playSound('error');
      return;
    }

    // Check if already in inventory
    if (p2pInventory.includes(listing.secretPayload)) {
      playSound('error');
      alert("Você já possui esta credencial ou payload no seu inventário!");
      return;
    }

    playSound('coin');
    setMeticais(m => m - listing.cost);
    addP2pItem(listing.secretPayload);
    addAchievement('p2p_syndicate_buyer');

    // If it's a custom user listing, remove it from the market
    if (listing.isCustom) {
      setCustomListings(prev => prev.filter(l => l.id !== listing.id));
    }
  };

  const handleCreateListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sellTitle.trim() || !sellTarget.trim() || !sellPayload.trim() || sellCost <= 0) {
      playSound('error');
      return;
    }

    playSound('success');
    const newListing: P2pListing = {
      id: `custom_${Date.now()}`,
      seller: 'Você (Kuvona_Root)',
      title: sellTitle.trim(),
      type: sellType,
      target: sellTarget.trim(),
      cost: Number(sellCost),
      secretPayload: sellPayload.trim(),
      expiresInHours: 24,
      isCustom: true
    };

    setCustomListings(prev => [newListing, ...prev]);
    addAchievement('p2p_syndicate_seller');

    // Reset form
    setSellTitle('');
    setSellTarget('');
    setSellPayload('');
    setSellCost(500);

    // Switch back to market tab
    setActiveTab('market');
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Users className="text-[#ff8800]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#ff8800]">P2P SYNDICATE // VENDAS ENTRE USUÁRIOS</div>
          <div className="text-[9px] text-[var(--text-muted)]">Contas Temporárias de 24h, Senhas Secretas e Exploits</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-1 mb-3">
        <button
          onClick={() => { playSound('click'); setActiveTab('market'); }}
          className={`flex-1 py-1 text-xs font-bold border transition-colors cursor-pointer ${
            activeTab === 'market' 
              ? 'bg-[#ff8800] text-black border-[#ff8800]' 
              : 'bg-black text-[var(--text-muted)] border-[var(--border-color)]/30 hover:text-[var(--text-main)]'
          }`}
        >
          Mercado P2P
        </button>

        <button
          onClick={() => { playSound('click'); setActiveTab('inventory'); }}
          className={`flex-1 py-1 text-xs font-bold border transition-colors cursor-pointer relative ${
            activeTab === 'inventory' 
              ? 'bg-[#ff8800] text-black border-[#ff8800]' 
              : 'bg-black text-[var(--text-muted)] border-[var(--border-color)]/30 hover:text-[var(--text-main)]'
          }`}
        >
          Seu Cofre ({p2pInventory.length})
        </button>

        <button
          onClick={() => { playSound('click'); setActiveTab('sell'); }}
          className={`flex-1 py-1 text-xs font-bold border transition-colors cursor-pointer ${
            activeTab === 'sell' 
              ? 'bg-[#ff8800] text-black border-[#ff8800]' 
              : 'bg-black text-[var(--text-muted)] border-[var(--border-color)]/30 hover:text-[var(--text-main)]'
          }`}
        >
          + Anunciar Venda
        </button>
      </div>

      {/* Tab 1: Marketplace */}
      {activeTab === 'market' && (
        <div className="flex-1 flex flex-col overflow-hidden">
          
          <div className="bg-[#1a0f00] border border-[#ff8800]/40 p-2 mb-2 text-[10px] text-[#ffb380] flex items-center gap-2">
            <ShieldCheck size={16} className="text-[#ff8800] shrink-0" />
            <div>
              <strong>Contas com Exibição de 24h:</strong> As chaves adquiridas aqui desbloqueiam ações no <em>Remote_Rig_OS</em>, <em>Gateways Financeiros</em> e no <em>Mapa de Guerra Cibernética</em>.
            </div>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {allListings.map((list) => {
              const isOwned = p2pInventory.includes(list.secretPayload);
              const canAfford = meticais >= list.cost;

              let typeBadgeColor = "text-[#00ff88]";
              if (list.type === 'exploit') typeBadgeColor = "text-[var(--alert-color)] font-bold";
              if (list.type === 'acesso') typeBadgeColor = "text-[#ff8800] font-bold";
              if (list.type === 'email') typeBadgeColor = "text-[#ffcc00]";

              return (
                <div 
                  key={list.id} 
                  className={`border p-2.5 flex flex-col justify-between transition-all ${
                    isOwned 
                      ? 'bg-black/30 border-gray-800 opacity-60' 
                      : 'bg-black/70 border-[var(--border-color)]/20 hover:border-[#ff8800]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <div className="text-xs font-bold text-[var(--text-main)] flex items-center gap-1.5 truncate">
                        <Key size={12} className="text-[#ff8800]" />
                        <span>{list.title}</span>
                      </div>
                      
                      <span className={`text-[8px] px-1 bg-black border border-[var(--border-color)]/30 uppercase ${typeBadgeColor}`}>
                        {list.type}
                      </span>
                    </div>

                    <div className="text-[10px] text-[var(--text-muted)] mb-1">
                      Vendedor: <span className="text-[#ff8800]">{list.seller}</span> // Alvo: {list.target}
                    </div>

                    <div className="flex items-center gap-1 text-[8px] text-[#ff8800]/80 bg-[#111] px-1 py-0.5 border border-[#ff8800]/20 w-fit mb-2 font-mono">
                      <Clock size={8} />
                      <span>Código de Login Único (Válido por {list.expiresInHours}h)</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-[var(--border-color)]/10 text-[9px]">
                    <span className="text-[var(--text-muted)]">
                      {isOwned ? 'Já no seu cofre' : 'Transação P2P direta'}
                    </span>

                    {isOwned ? (
                      <div className="text-[10px] text-[#00ff88] font-bold flex items-center gap-0.5">
                        <Check size={10} /> ADQUIRIDO
                      </div>
                    ) : (
                      <button
                        onClick={() => handleBuy(list)}
                        disabled={!canAfford}
                        className={`px-3 py-1 border text-xs font-bold flex items-center gap-0.5 transition-all cursor-pointer ${
                          canAfford 
                            ? 'bg-[#ff8800]/10 border-[#ff8800] text-[#ff8800] hover:bg-[#ff8800] hover:text-black' 
                            : 'bg-black/40 border-gray-800 text-gray-600 cursor-not-allowed'
                        }`}
                      >
                        <span>{list.cost.toLocaleString()}</span>
                        <DollarSign size={10} className="inline" />
                        <span className="ml-0.5">Comprar</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 2: User Inventory Vault */}
      {activeTab === 'inventory' && (
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="text-[10px] text-[var(--text-muted)] mb-2">
            // SUAS SENHAS E EXPLOITS CRIPTOGRAFADOS:
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {p2pInventory.map((payload, idx) => {
              // Try to find full metadata if it corresponds to a built-in listing
              const matched = allListings.find(l => l.secretPayload === payload);

              return (
                <div key={idx} className="bg-[#080808] border border-[#ff8800]/40 p-2.5">
                  <div className="text-xs font-bold text-[var(--text-main)] mb-1 flex items-center gap-1">
                    <FileText size={12} className="text-[#00ff88]" />
                    <span>{matched?.title || 'Credencial Clandestina Coletada'}</span>
                  </div>

                  <div className="text-[10px] text-[var(--text-muted)] mb-2">
                    Alvo de Invasão: {matched?.target || 'Geral / Múltiplos Nós'}
                  </div>

                  <div className="bg-black border border-[#00ff88]/30 p-1.5 flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[7px] text-[var(--text-muted)]">SENHA SECRETA / PAYLOAD:</span>
                      <code className="text-xs font-bold text-[#00ff88] font-mono select-all">
                        {payload}
                      </code>
                    </div>

                    <span className="text-[8px] bg-[#00ff88]/20 text-[#00ff88] px-1 font-bold">
                      PRONTO PARA USO
                    </span>
                  </div>
                </div>
              );
            })}

            {p2pInventory.length === 0 && (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-12 text-[var(--text-muted)]">
                <Key size={32} className="opacity-20 mb-2" />
                <div className="text-xs">Seu cofre está vazio.</div>
                <div className="text-[10px] mt-1 max-w-xs">
                  Adquira contas de 24 horas e *exploits* no Mercado P2P para injetar nos sistemas KUVONA.
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 3: Create custom listing */}
      {activeTab === 'sell' && (
        <form onSubmit={handleCreateListing} className="flex-1 flex flex-col gap-2.5 overflow-y-auto pr-1">
          <div className="text-[10px] text-[var(--text-muted)] mb-1">
            Venda suas próprias chaves ou senhas coletadas na Matrix e fature Cripto-Meticais no P2P.
          </div>

          {/* Title */}
          <div className="flex flex-col gap-1">
            <label className="text-[9px] text-[var(--text-muted)] font-bold">TÍTULO DO ANÚNCIO:</label>
            <input
              type="text"
              value={sellTitle}
              onChange={(e) => setSellTitle(e.target.value)}
              placeholder="Ex: Senha Root do Roteador da EDM"
              maxLength={40}
              className="bg-black border border-[var(--border-color)]/40 p-1.5 text-xs text-[var(--text-main)] outline-none focus:border-[#ff8800]"
            />
          </div>

          {/* Type & Cost */}
          <div className="grid grid-cols-2 gap-2">
            <div className="flex flex-col gap-1">
              <label className="text-[9px] text-[var(--text-muted)] font-bold">TIPO DE ARTEFATO:</label>
              <select
                value={sellType}
                onChange={(e) => setSellType(e.target.value as P2pListing['type'])}
                className="bg-black border border-[var(--border-color)]/40 p-1.5 text-xs text-[var(--text-main)] outline-none focus:border-[#ff8800] cursor-pointer"
              >
                <option value="senha">Senha Secreta</option>
                <option value="exploit">Script Exploit</option>
                <option value="acesso">Conta de Acesso</option>
                <option value="email">Email / Vazamento</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[9px] text-[var(--text-muted)] font-bold">PREÇO DE VENDA (MZN):</label>
              <input
                type="number"
                value={sellCost}
                onChange={(e) => setSellCost(Math.max(1, parseInt(e.target.value) || 0))}
                min={1}
                max={50000}
                className="bg-black border border-[var(--border-color)]/40 p-1.5 text-xs text-[var(--text-main)] outline-none focus:border-[#ff8800]"
              />
            </div>
          </div>

          {/* Target */}
          <div className="flex flex-col gap-1">
            <label className="text-[9px] text-[var(--text-muted)] font-bold">ALVO DE INVASÃO:</label>
            <input
              type="text"
              value={sellTarget}
              onChange={(e) => setSellTarget(e.target.value)}
              placeholder="Ex: Rede Pública, Subestação, Câmeras"
              maxLength={30}
              className="bg-black border border-[var(--border-color)]/40 p-1.5 text-xs text-[var(--text-main)] outline-none focus:border-[#ff8800]"
            />
          </div>

          {/* Secret Payload */}
          <div className="flex flex-col gap-1">
            <label className="text-[9px] text-[var(--text-muted)] font-bold">SENHA SECRETA / PAYLOAD REAL:</label>
            <input
              type="text"
              value={sellPayload}
              onChange={(e) => setSellPayload(e.target.value)}
              placeholder="Ex: ROOT_KEY_XYZ_2026"
              maxLength={30}
              className="bg-black border border-[#00ff88]/40 p-1.5 text-xs text-[#00ff88] font-mono outline-none focus:border-[#00ff88]"
            />
            <span className="text-[8px] text-[var(--text-muted)]">Esta é a string exata que o comprador receberá no cofre.</span>
          </div>

          {/* Submit Trigger */}
          <button
            type="submit"
            className="w-full mt-auto py-2 bg-[#ff8800] hover:bg-[#ffaa33] text-black font-extrabold text-xs tracking-wider flex items-center justify-center gap-1 cursor-pointer transition-all"
          >
            <Plus size={14} /> PUBLICAR ANÚNCIO NO LEDGER P2P
          </button>
        </form>
      )}

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 text-center">
        *A rede P2P Syndicate opera com contratos inteligentes sem custódia.
      </div>

    </div>
  );
};
