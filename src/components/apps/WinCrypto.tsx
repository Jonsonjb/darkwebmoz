import React, { useState, useEffect } from 'react';
import { playSound } from '../../utils/sound';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Briefcase, 
  RefreshCw 
} from 'lucide-react';

interface WinCryptoProps {
  meticais: number;
  setMeticais: React.Dispatch<React.SetStateAction<number>>;
}

interface StockAsset {
  id: 'cmzn' | 'mbc';
  name: string;
  symbol: string;
  price: number;
  history: number[];
  owned: number;
}

export const WinCrypto: React.FC<WinCryptoProps> = ({
  meticais,
  setMeticais
}) => {
  const [stocks, setStocks] = useState<StockAsset[]>([
    {
      id: 'cmzn',
      name: 'Cripto-Metical',
      symbol: 'cMZN',
      price: 100,
      history: [90, 95, 105, 100],
      owned: 0
    },
    {
      id: 'mbc',
      name: 'MambaCoin',
      symbol: 'MBC',
      price: 450,
      history: [400, 480, 420, 450],
      owned: 0
    }
  ]);

  // Simulação de flutuação de preços a cada 4 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setStocks(prev => prev.map(s => {
        const last = s.price;
        // cMZN flutua suavemente, MBC é altamente volátil
        const volatility = s.id === 'mbc' ? 80 : 25;
        const change = (Math.random() - 0.48) * volatility;
        const next = Math.max(10, Math.floor(last + change));

        return {
          ...s,
          price: next,
          history: [...s.history.slice(-5), next]
        };
      }));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const handleBuy = (id: 'cmzn' | 'mbc') => {
    const target = stocks.find(s => s.id === id);
    if (!target) return;

    if (meticais < target.price) {
      playSound('error');
      return;
    }

    playSound('coin');
    setMeticais(m => m - target.price);
    setStocks(prev => prev.map(s => {
      if (s.id === id) {
        return { ...s, owned: s.owned + 1 };
      }
      return s;
    }));
  };

  const handleSell = (id: 'cmzn' | 'mbc') => {
    const target = stocks.find(s => s.id === id);
    if (!target || target.owned <= 0) {
      playSound('error');
      return;
    }

    playSound('coin');
    setMeticais(m => m + target.price);
    setStocks(prev => prev.map(s => {
      if (s.id === id) {
        return { ...s, owned: s.owned - 1 };
      }
      return s;
    }));
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Briefcase className="text-[#ffcc00]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#ffcc00]">BOLSA DE VALORES SUBTERRÂNEA // SHADOW_EXCHANGE</div>
          <div className="text-[9px] text-[var(--text-muted)]">Mercado de Ações de Cripto-Metical e MambaCoin - Multiplique o seu Saldo</div>
        </div>
      </div>

      {/* Wallet Status Banner */}
      <div className="bg-[#1a1300] border border-[#ffcc00]/40 p-2 mb-3 flex items-center justify-between text-xs">
        <span className="text-[#ffcc99]">SALDO DISPONÍVEL PARA INVESTIMENTO:</span>
        <span className="font-extrabold text-[#ffcc00] font-mono">{meticais.toLocaleString()} cMZN</span>
      </div>

      {/* Main Stock List */}
      <div className="flex-1 flex flex-col gap-3 overflow-y-auto pr-1">
        {stocks.map((stock) => {
          const last = stock.price;
          const prev = stock.history[stock.history.length - 2] || last;
          const isUp = last >= prev;

          const canAfford = meticais >= stock.price;
          const hasShares = stock.owned > 0;

          return (
            <div key={stock.id} className="bg-[#050505] border border-[var(--border-color)]/20 p-3 flex flex-col justify-between">
              
              {/* Asset Title & Live Price */}
              <div className="flex items-center justify-between border-b border-[var(--border-color)]/10 pb-2 mb-2">
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    <span>{stock.name}</span>
                    <span className="text-[8px] bg-black px-1 border border-gray-700 text-[var(--text-muted)] font-mono">
                      {stock.symbol}
                    </span>
                  </div>
                  <div className="text-[9px] text-[var(--text-muted)] mt-0.5">
                    Ações na sua carteira: <strong className="text-white">{stock.owned}</strong>
                  </div>
                </div>

                {/* Price Display */}
                <div className="text-right">
                  <div className="text-xs font-extrabold font-mono flex items-center gap-0.5 justify-end" style={{ color: isUp ? '#00ff88' : '#ff3333' }}>
                    {isUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                    <span>{stock.price} cMZN</span>
                  </div>
                  <span className="text-[8px] text-[var(--text-muted)] block">Preço Atual por Ação</span>
                </div>
              </div>

              {/* Price trend mini-graph representation */}
              <div className="flex items-center gap-1 mb-3">
                <span className="text-[8px] text-[var(--text-muted)] font-mono mr-1">TENDÊNCIA:</span>
                {stock.history.map((h, i) => (
                  <span key={i} className="text-[9px] font-mono bg-black px-1 border border-gray-800 text-gray-400">
                    {h}
                  </span>
                ))}
              </div>

              {/* Trading Actions */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                
                {/* Buy Button */}
                <button
                  onClick={() => handleBuy(stock.id)}
                  disabled={!canAfford}
                  className={`py-1.5 text-xs font-bold transition-colors flex items-center justify-center gap-1 ${
                    canAfford 
                      ? 'bg-[#00ff88]/10 border border-[#00ff88] text-[#00ff88] hover:bg-[#00ff88] hover:text-black' 
                      : 'bg-black border border-gray-800 text-gray-600 cursor-not-allowed'
                  }`}
                >
                  <DollarSign size={10} />
                  <span>COMPRAR</span>
                </button>

                {/* Sell Button */}
                <button
                  onClick={() => handleSell(stock.id)}
                  disabled={!hasShares}
                  className={`py-1.5 text-xs font-bold transition-colors flex items-center justify-center gap-1 ${
                    hasShares 
                      ? 'bg-[#ffcc00]/10 border border-[#ffcc00] text-[#ffcc00] hover:bg-[#ffcc00] hover:text-black' 
                      : 'bg-black border border-gray-800 text-gray-600 cursor-not-allowed'
                  }`}
                >
                  <RefreshCw size={10} />
                  <span>VENDER</span>
                </button>

              </div>

            </div>
          );
        })}
      </div>

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 flex justify-between font-mono">
        <span>MERCADO: KUVONA_STOCK_LEDGER</span>
        <span>ATUALIZAÇÃO: 4s</span>
      </div>

    </div>
  );
};
