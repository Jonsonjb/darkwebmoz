import React from 'react';
import { MercadoItem } from '../../types';
import { playSound } from '../../utils/sound';
import { ShoppingCart, Check, DollarSign, ShieldCheck, Sparkles } from 'lucide-react';

interface MercadoClandestinoProps {
  meticais: number;
  mercadoItems: MercadoItem[];
  buyMercadoItem: (id: string) => void;
}

export const MercadoClandestino: React.FC<MercadoClandestinoProps> = ({
  meticais,
  mercadoItems,
  buyMercadoItem
}) => {
  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <ShoppingCart className="text-[#ffcc00]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#ffcc00]">MERCADO CLANDESTINO // XIPAMANINE</div>
          <div className="text-[9px] text-[var(--text-muted)]">Utilitários, Licenças e Subversões Não-Físicas</div>
        </div>
      </div>

      {/* Info Notice */}
      <div className="bg-[#1a1a00] border border-[#ffcc00]/40 p-2 mb-3 text-[10px] text-[#ffffb3] flex items-center gap-2">
        <ShieldCheck size={20} className="text-[#ffcc00] shrink-0" />
        <div>
          <span className="font-bold">Vantagens Permanentes:</span> A compra destes itens injeta modificadores passivos reais em todo o ecossistema KUVONA.
        </div>
      </div>

      {/* Catalog List */}
      <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
        {mercadoItems.map((item) => {
          const canAfford = meticais >= item.cost && !item.purchased;
          return (
            <div
              key={item.id}
              className={`border p-2.5 flex flex-col justify-between transition-all ${
                item.purchased 
                  ? 'bg-[#001a00] border-[#00ff41]/40' 
                  : 'bg-black/60 border-[var(--border-color)]/20 hover:border-[#ffcc00]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="text-xs font-bold text-[var(--text-main)] flex items-center gap-1.5">
                    <span>{item.name}</span>
                    {item.purchased && (
                      <span className="text-[8px] bg-[#00ff41] text-black px-1 font-extrabold flex items-center gap-0.5">
                        <Check size={8} /> ATIVO
                      </span>
                    )}
                  </div>
                </div>

                <div className="text-[10px] text-[var(--text-muted)] leading-relaxed mb-2">
                  {item.description}
                </div>

                {/* Real Perk modifier notice */}
                <div className="bg-black/80 border-l-2 border-[#ffcc00] px-1.5 py-0.5 text-[9px] text-[#ffcc00] flex items-center gap-1 mb-2">
                  <Sparkles size={10} />
                  <span>{item.perk}</span>
                </div>
              </div>

              {/* Purchase Trigger */}
              <div className="flex items-center justify-between pt-1 border-t border-[var(--border-color)]/10 text-[9px]">
                <span className="text-[var(--text-muted)]">
                  {item.purchased ? 'Modificador injetado na Matrix' : 'Entrega imediata via Socket'}
                </span>

                {item.purchased ? (
                  <div className="text-[10px] text-[#00ff41] font-bold">
                    ADQUIRIDO
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      if (canAfford) {
                        playSound('coin');
                        buyMercadoItem(item.id);
                      } else {
                        playSound('error');
                      }
                    }}
                    disabled={!canAfford}
                    className={`px-3 py-1 border text-xs font-bold flex items-center gap-0.5 transition-all cursor-pointer ${
                      canAfford 
                        ? 'bg-[#ffcc00]/10 border-[#ffcc00] text-[#ffcc00] hover:bg-[#ffcc00] hover:text-black' 
                        : 'bg-black/40 border-gray-800 text-gray-600 cursor-not-allowed'
                    }`}
                  >
                    <span>{item.cost.toLocaleString()}</span>
                    <DollarSign size={10} className="inline" />
                    <span className="ml-0.5">Comprar</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 text-center">
        *O vendedor não aceita devoluções. Transações registradas no ledger clandestino.
      </div>
    </div>
  );
};
