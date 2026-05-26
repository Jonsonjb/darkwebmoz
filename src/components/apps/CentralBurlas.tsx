import React, { useState } from 'react';
import { LeakedContact } from '../../types';
import { playSound } from '../../utils/sound';
import { 
  Phone, 
  Radio, 
  ShieldAlert, 
  DollarSign, 
  Search, 
  CornerDownRight, 
  Check,
  Building
} from 'lucide-react';

interface CentralBurlasProps {
  meticais: number;
  setMeticais: React.Dispatch<React.SetStateAction<number>>;
  addAchievement: (id: string) => void;
}

export const CentralBurlas: React.FC<CentralBurlasProps> = ({
  setMeticais,
  addAchievement
}) => {
  // Database of Fake/Satirical leaked contacts operating inside prison cells
  const [contacts, setContacts] = useState<LeakedContact[]>([
    {
      id: 'bur_1',
      phone: '+258 84 0** 1***',
      alias: 'O Engenheiro de Voz',
      prison: 'Cadeia Central (Machava)',
      cell: 'Cela 4B - Pavilhão Principal',
      modusOperandi: 'Falsa atualização do M-Pesa. Solicita o PIN de 4 dígitos alegando bloqueio do Banco Central.',
      estimatedLoot: 14500,
      status: 'ATIVO'
    },
    {
      id: 'bur_2',
      phone: '+258 82 9** 4***',
      alias: 'Comandante da B.O.',
      prison: 'B.O. (Máxima Segurança)',
      cell: 'Cela de Isolamento 1',
      modusOperandi: 'Falso prémio da operadora. Pede que a vítima envie 500 Meticais de taxa de ativação para receber um carro.',
      estimatedLoot: 32000,
      status: 'ATIVO'
    },
    {
      id: 'bur_3',
      phone: '+258 85 5** 7***',
      alias: 'O Tio da Fronteira',
      prison: 'Cadeia Central (Machava)',
      cell: 'Cela 12A',
      modusOperandi: 'Falso sequestro de familiares. Utiliza ruídos de fundo gravados em fita cassete para pressionar a vítima.',
      estimatedLoot: 8900,
      status: 'ATIVO'
    },
    {
      id: 'bur_4',
      phone: '+258 83 1** 0***',
      alias: 'Rei do e-Mola',
      prison: 'Cadeia de Nampula',
      cell: 'Pavilhão Norte',
      modusOperandi: 'Simula ser da contabilidade da EDM, oferecendo contadores pré-pagos pela metade do preço via transferência direta.',
      estimatedLoot: 21000,
      status: 'ATIVO'
    },
    {
      id: 'bur_5',
      phone: '+258 84 7** 3***',
      alias: 'O Falso Curandeiro',
      prison: 'B.O. (Máxima Segurança)',
      cell: 'Cela 3',
      modusOperandi: 'Envia SMS em massa prometendo multiplicar saldos de mobile money através de "sincronização de espíritos digitais".',
      estimatedLoot: 45000,
      status: 'ATIVO'
    }
  ]);

  const [selectedContactId, setSelectedContactId] = useState<string>('bur_1');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Tracing minigame state
  const [isTracing, setIsTracing] = useState<boolean>(false);
  const [traceProgress, setTraceProgress] = useState<number>(0);
  const [traceLog, setTraceLog] = useState<string[]>([]);

  const selectedContact = contacts.find(c => c.id === selectedContactId)!;

  const filteredContacts = contacts.filter(c => {
    const q = searchQuery.toLowerCase();
    return c.alias.toLowerCase().includes(q) || 
           c.phone.includes(q) || 
           c.prison.toLowerCase().includes(q);
  });

  const handleStartTrace = () => {
    if (selectedContact.status !== 'ATIVO') return;

    playSound('boot');
    setIsTracing(true);
    setTraceProgress(0);
    setTraceLog([
      `[+] Inicializando varredura de sinal em ${selectedContact.prison}...`,
      `[+] Alvo: ${selectedContact.phone} (${selectedContact.alias})`,
      `[+] Triangulando torre de celular mais próxima ao pavilhão...`
    ]);

    const interval = setInterval(() => {
      setTraceProgress(prev => {
        const next = prev + 15;
        playSound('click');

        if (next === 45) {
          setTraceLog(l => [...l, `[+] Injetando *hooks* no barramento da operadora...`]);
        } else if (next === 75) {
          setTraceLog(l => [...l, `[+] Quebrando o *handshake* da carteira de Mobile Money da cela...`]);
        }

        if (next >= 100) {
          clearInterval(interval);

          setTimeout(() => {
            playSound('success');
            setIsTracing(false);
            
            // Success! Confiscate their loot
            const loot = selectedContact.estimatedLoot;
            setMeticais(m => m + loot);
            
            setContacts(prevContacts => prevContacts.map(c => {
              if (c.id === selectedContact.id) {
                return { ...c, status: 'INTERCEPTADO', estimatedLoot: 0 };
              }
              return c;
            }));

            addAchievement('burlas_interceptor');

            alert(`/// CONTRA-OFENSIVA CONCLUÍDA /// Você rastreou a cela de "${selectedContact.alias}" na ${selectedContact.prison}! O saldo ilícito de +${loot.toLocaleString()} MZN foi confiscado e adicionado à sua carteira KUVONA.`);
          }, 600);

          return 100;
        }

        return next;
      });
    }, 400);
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Phone className="text-[#ff3333] animate-pulse" size={18} />
        <div>
          <div className="text-xs font-bold text-[#ff3333]">BASE DE DADOS DE BURLAS // B.O. & CADEIA CENTRAL</div>
          <div className="text-[9px] text-[var(--text-muted)]">Rastreamento de Contactos Vazados e Confisco de Saldos Ilícitos</div>
        </div>
      </div>

      {/* Info Warning */}
      <div className="bg-[#1a0000] border border-[#ff3333]/40 p-2 mb-3 text-[10px] text-[#ffb3b3] flex items-center gap-2">
        <ShieldAlert size={20} className="text-[#ff3333] shrink-0" />
        <div>
          <span className="font-bold">Aviso de Segurança:</span> Todos os números listados são satíricos. O KUVONA permite que você rastreie o sinal das celas para devolver o golpe e confiscar os saldos acumulados pelos burladores.
        </div>
      </div>

      {/* Search Bar */}
      <div className="flex items-center gap-1.5 bg-black border border-[var(--border-color)]/40 px-2 py-1 mb-3">
        <Search size={12} className="text-[var(--text-muted)]" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Filtrar por nome, número fictício ou prisão..."
          className="bg-transparent text-xs text-white outline-none border-none w-full p-0 font-mono"
        />
      </div>

      {/* Primary Workspace: Split view (List vs Detail/Trace Viewport) */}
      <div className="flex-1 flex flex-col md:flex-row gap-3 overflow-hidden">
        
        {/* Left Side: Contact List */}
        <div className="w-full md:w-56 bg-[#050101] border border-[#ff3333]/20 flex flex-col overflow-y-auto">
          <div className="px-2 py-1 bg-[#0a0202] text-[9px] text-[#ff3333] font-bold">
            // TERMINAIS DETECTADOS NAS CELAS
          </div>

          <div className="flex-1 divide-y divide-[#ff3333]/10">
            {filteredContacts.map((contact) => {
              const isSelected = selectedContactId === contact.id;

              return (
                <button
                  key={contact.id}
                  onClick={() => {
                    playSound('click');
                    setSelectedContactId(contact.id);
                  }}
                  className={`w-full p-2 text-left flex flex-col gap-1 transition-colors cursor-pointer ${
                    isSelected ? 'bg-[#ff3333]/10 border-l-2 border-[#ff3333]' : 'hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-bold ${isSelected ? 'text-[#ff3333]' : 'text-white'}`}>
                      {contact.alias}
                    </span>

                    <span className={`text-[8px] px-1 font-bold ${
                      contact.status === 'ATIVO' ? 'bg-[#330000] text-[#ff3333]' : 'bg-[#003311] text-[#00ff88]'
                    }`}>
                      {contact.status}
                    </span>
                  </div>

                  <div className="text-[10px] text-[var(--text-main)] font-mono">
                    {contact.phone}
                  </div>

                  <div className="flex items-center justify-between text-[8px] text-[var(--text-muted)]">
                    <span className="truncate">{contact.prison}</span>
                    <span className="text-[#ffcc00] font-bold">+{contact.estimatedLoot}MZN</span>
                  </div>
                </button>
              );
            })}

            {filteredContacts.length === 0 && (
              <div className="text-center py-8 text-[var(--text-muted)] text-xs italic">
                Nenhum burlador encontrado com estes filtros.
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Active Trace Dashboard */}
        <div className="flex-1 bg-[#080101] border border-[#ff3333]/30 p-3 flex flex-col justify-between overflow-y-auto relative">
          
          {/* Active Tracing Telemetry Overlay */}
          {isTracing && (
            <div className="absolute inset-0 bg-black/95 z-50 flex flex-col p-4 justify-between animate-in fade-in duration-150">
              
              <div>
                <div className="text-xs font-bold text-[#ff3333] animate-pulse flex items-center gap-1 mb-2">
                  <Radio size={14} />
                  <span>RASTREAMENTO DE SINAL EM ANDAMENTO...</span>
                </div>

                <div className="bg-[#050000] border border-[#ff3333]/30 p-2.5 font-mono text-[10px] text-[#ff8888] space-y-1">
                  {traceLog.map((log, idx) => (
                    <div key={idx}>{log}</div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[9px] text-[#ff3333] mb-1 font-mono">
                  <span>POTÊNCIA DO SINAL DA CELA</span>
                  <span>{traceProgress}%</span>
                </div>
                <div className="w-full bg-[#111] h-2 border border-[#ff3333]/40 overflow-hidden">
                  <div className="h-full bg-[#ff3333] transition-all duration-300" style={{ width: `${traceProgress}%` }} />
                </div>
              </div>

            </div>
          )}

          <div>
            {/* Target Header */}
            <div className="border-b border-[#ff3333]/20 pb-2 mb-3">
              <div className="flex items-center justify-between">
                <div className="text-sm font-extrabold text-white">
                  {selectedContact.alias}
                </div>
                
                <span className="text-xs font-mono text-[#ff3333] font-bold bg-black px-2 py-0.5 border border-[#ff3333]/20">
                  {selectedContact.phone}
                </span>
              </div>

              <div className="flex items-center gap-1 text-[10px] text-[var(--text-muted)] mt-1">
                <Building size={10} />
                <span>Localização Fina: {selectedContact.prison} // {selectedContact.cell}</span>
              </div>
            </div>

            {/* Transcrição / Modus Operandi */}
            <div className="mb-4">
              <span className="text-[9px] text-[#ff3333] font-bold block mb-1">
                // TRANSCRICÃO DO MODUS OPERANDI (COMO ATUA):
              </span>
              <div className="bg-black p-2.5 border border-[#ff3333]/20 text-xs text-[#ffcccc] leading-relaxed italic">
                "{selectedContact.modusOperandi}"
              </div>
            </div>

            {/* Rastreamento Specs */}
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="bg-black p-2 border border-[var(--border-color)]/10">
                <span className="text-[8px] text-[var(--text-muted)] block mb-0.5">STATUS DA ESCUTA:</span>
                <span className={`text-xs font-bold ${selectedContact.status === 'ATIVO' ? 'text-[#ff3333]' : 'text-[#00ff88]'}`}>
                  {selectedContact.status === 'ATIVO' ? 'TRANSMITINDO' : 'SINAL DERRUBADO'}
                </span>
              </div>

              <div className="bg-black p-2 border border-[var(--border-color)]/10">
                <span className="text-[8px] text-[var(--text-muted)] block mb-0.5">SALDO ESTIMADO NA CELA:</span>
                <span className="text-xs font-bold text-[#ffcc00] flex items-center gap-0.5">
                  <DollarSign size={12} />
                  <span>{selectedContact.estimatedLoot.toLocaleString()} MZN</span>
                </span>
              </div>
            </div>

          </div>

          {/* Execution Trigger */}
          <div className="pt-3 border-t border-[#ff3333]/20">
            {selectedContact.status === 'ATIVO' ? (
              <button
                onClick={handleStartTrace}
                className="w-full py-2.5 bg-[#ff3333] hover:bg-[#ff0000] text-black font-extrabold text-xs tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-all shadow-[0_0_15px_rgba(255,51,51,0.4)]"
              >
                <CornerDownRight size={14} /> INTERCEPTAR SALDO DA CELA
              </button>
            ) : (
              <div className="w-full py-2 bg-[#00ff88]/10 border border-[#00ff88] text-center text-xs font-bold text-[#00ff88] flex items-center justify-center gap-1">
                <Check size={14} /> SALDO CONFISCADO COM SUCESSO
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 font-mono flex justify-between">
        <span>SISTEMA DE ESCUTA: KUVONA_BO_RELAY</span>
        <span>CRIPTOGRAFIA: GSM_A5/1_CRACKED</span>
      </div>

    </div>
  );
};
