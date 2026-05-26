import React, { useState, useEffect } from 'react';
import { playSound } from '../../utils/sound';
import { 
  Eye, 
  Sparkles, 
  WifiOff, 
  ShieldAlert, 
  Phone, 
  Mail, 
  Search, 
  Key, 
  Server, 
  Radio, 
  CheckCircle 
} from 'lucide-react';

interface ScanFeiticoProps {
  addAchievement: (id: string) => void;
}

export const ScanFeitico: React.FC<ScanFeiticoProps> = ({ addAchievement }) => {
  const [activeTab, setActiveTab] = useState<'mistic' | 'phone' | 'email'>('mistic');

  // --- TAB 1: MISTIC SCANNER ---
  const [isScanning, setIsScanning] = useState(false);
  const [scanStage, setScanStage] = useState(0);
  const [report, setReport] = useState<{
    type: 'isp' | 'espiritual';
    title: string;
    desc: string;
    remedy: string;
  } | null>(null);

  const stages = [
    "Interceptando pacotes TCP/IP na rota da Av. 24 de Julho...",
    "Medindo a aura eletromagnética do modem...",
    "Consultando os ossos divinatórios no barramento da placa-mãe...",
    "Verificando a presença de inveja na largura de banda...",
  ];

  const outcomes: { type: 'isp' | 'espiritual'; title: string; desc: string; remedy: string }[] = [
    {
      type: 'espiritual',
      title: 'MAU OLHADO DE LARGURA DE BANDA',
      desc: 'Seu vizinho do 3º andar viu você baixando filmes em 4K e lançou um feitiço de latência no seu Wi-Fi. Os pacotes estão sendo desviados para o além.',
      remedy: 'Solução: Coloque um dente de alho sobre o roteador e reinicie o sistema 3 vezes à meia-noite.'
    },
    {
      type: 'isp',
      title: 'INCOMPETÊNCIA FIBRO-ÓPTICA',
      desc: 'Não há espíritos envolvidos. Um chapa 100 colidiu com o poste principal da operadora na Matola. Seus dados estão vazando no asfalto.',
      remedy: 'Solução: Tenha paciência ou mude para o sinal via satélite clandestino.'
    },
    {
      type: 'espiritual',
      title: 'BLOQUEIO ANCESTRAL NO DNS',
      desc: 'Os espíritos dos antigos programadores de Cobol desaprovam seu histórico de navegação. Eles impuseram um gargalo de 5kbps como penitência.',
      remedy: 'Solução: Digite o comando "curandeiro" no Terminal_Root.sh para apaziguar os deuses do silício.'
    },
    {
      type: 'isp',
      title: 'ESTRANGULAMENTO DE PACOTES (THROTTLING)',
      desc: 'A operadora detectou que você ainda tem 20 Meticais de saldo e decidiu consumir tudo em taxas de manutenção invisíveis.',
      remedy: 'Solução: Compre uma recarga física na rua e raspe com uma moeda de 5 Meticais para dar sorte.'
    },
    {
      type: 'espiritual',
      title: 'ENCOSTO NO CABO ETHERNET',
      desc: 'Uma entidade cibernética de baixo nível se alojou na sua porta RJ45. Ela se alimenta exclusivamente de pacotes UDP de jogos online.',
      remedy: 'Solução: Borrife água salgada virtual na tela (não faça isso na vida real).'
    }
  ];

  const startScan = () => {
    playSound('boot');
    setIsScanning(true);
    setScanStage(0);
    setReport(null);
  };

  useEffect(() => {
    if (!isScanning) return;

    const interval = setInterval(() => {
      setScanStage((prev) => {
        if (prev < stages.length - 1) {
          playSound('click');
          return prev + 1;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            const randomOutcome = outcomes[Math.floor(Math.random() * outcomes.length)];
            setReport(randomOutcome);
            setIsScanning(false);
            playSound(randomOutcome.type === 'espiritual' ? 'mamba' : 'error');
            addAchievement('mistic_scanner');
          }, 800);
          return prev;
        }
      });
    }, 1200);

    return () => clearInterval(interval);
  }, [isScanning, addAchievement]);

  // --- TAB 2: PHONE FORENSIC AUDITOR ---
  const [phoneInput, setPhoneInput] = useState('');
  const [phoneResult, setPhoneResult] = useState<{
    phone: string;
    isHacked: boolean;
    isBurlador: boolean;
    ownerAlias: string;
    prisonLoc?: string;
    passwords: string[];
    operator: string;
  } | null>(null);

  const handleAuditPhone = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = phoneInput.trim();
    if (!clean) return;

    playSound('boot');
    
    // Satirical algorithm based on hash of input
    setTimeout(() => {
      playSound('success');
      
      // Determine deterministic fake outcome
      const isBurlador = clean.includes('84') || clean.includes('82') || clean.endsWith('00');
      const isHacked = !isBurlador && (clean.length % 2 === 0);

      let alias = "Cidadão Anônimo";
      let prisonLoc = undefined;
      let passwords = ["1234", "0000"];
      let operator = "Mcel 2G";

      if (clean.includes('84')) operator = "Vodacom Moz";
      else if (clean.includes('82')) operator = "Mcel / Tmcel";
      else if (clean.includes('85') || clean.includes('83')) operator = "Movitel 4G";

      if (isBurlador) {
        alias = "Operador de Cela Clandestina";
        prisonLoc = clean.includes('84') ? "B.O. (Máxima Segurança) - Cela 3" : "Cadeia Central da Machava - Pavilhão 4";
        passwords = ["5555", "PIN_MPESA_EXPLOITED", "8888"];
      } else if (isHacked) {
        alias = "Terminal Comprometido";
        passwords = ["senha_antiga_123", "data_nascimento_99"];
      }

      setPhoneResult({
        phone: clean,
        isHacked,
        isBurlador,
        ownerAlias: alias,
        prisonLoc,
        passwords,
        operator
      });

    }, 1000);
  };

  // --- TAB 3: EMAIL & SERVER MAPPER ---
  const [emailInput, setEmailInput] = useState('');
  const [emailResult, setEmailResult] = useState<{
    email: string;
    provider: string;
    serverResponding: string;
    ips: string[];
    leakPasswords: string[];
    securityHash: string;
  } | null>(null);

  const handleAuditEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = emailInput.trim().toLowerCase();
    if (!clean || !clean.includes('@')) {
      playSound('error');
      alert("Por favor, insira um endereço de e-mail válido contendo '@'!");
      return;
    }

    playSound('boot');

    setTimeout(() => {
      playSound('success');
      
      const parts = clean.split('@');
      const domain = parts[1];

      let provider = "Servidor Privado / Desconhecido";
      let server = `mx01.${domain}.clandestino.mz`;
      let ips = ["192.168.1.45", "10.0.0.8", "172.16.4.99"];
      let leakPasswords = ["senha_fraca_2026", "qwerty_mz", "matola_admin"];

      if (domain.includes('gmail')) {
        provider = "Google Mail Infrastructure";
        server = "alt4.gmail-smtp-in.l.google.com";
        ips = ["142.250.102.26", "172.217.194.27", "108.177.127.27"];
        leakPasswords = ["GMAIL_DUMP_CREDS_MZ_2026", "senha_google_vazada"];
      } else if (domain.includes('yahoo')) {
        provider = "Yahoo Mail Relays";
        server = "mta7.am0.yahoodns.net";
        ips = ["98.137.246.8", "74.6.143.26"];
        leakPasswords = ["yahoo_old_hash_99"];
      } else if (domain.includes('hotmail') || domain.includes('outlook')) {
        provider = "Microsoft Outlook Exchange";
        server = "hotmail-com.olc.protection.outlook.com";
        ips = ["104.47.58.33", "40.92.65.78"];
        leakPasswords = ["outlook_bypass_mz"];
      } else if (domain.includes('gov.mz')) {
        provider = "Infraestrutura Governamental MZ";
        server = "mail.gov.mz (Roteado via TDM)";
        ips = ["196.28.224.15", "10.12.0.1"];
        leakPasswords = ["GOV_SITE_SOURCE_CODE_LEAK", "admin_12345"];
      }

      setEmailResult({
        email: clean,
        provider,
        serverResponding: server,
        ips,
        leakPasswords,
        securityHash: `MD5_0x${Math.floor(Math.random() * 1000000).toString(16).toUpperCase()}`
      });

    }, 1000);
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Eye className="text-[#00ffff] animate-pulse" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ffff]">AUDITOR FORENSE & MISTICISMO DIGITAL</div>
          <div className="text-[9px] text-[var(--text-muted)]">Inspeção de Conexões, Contactos Hackeados, E-mails e Servidores</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-1 mb-3">
        <button
          onClick={() => { playSound('click'); setActiveTab('mistic'); }}
          className={`flex-1 py-1 text-xs font-bold border transition-colors cursor-pointer ${
            activeTab === 'mistic' 
              ? 'bg-[#00ffff] text-black border-[#00ffff]' 
              : 'bg-black text-[var(--text-muted)] border-[var(--border-color)]/30 hover:text-[var(--text-main)]'
          }`}
        >
          <span className="flex items-center justify-center gap-1">
            <Sparkles size={12} /> Feitiço de Rede
          </span>
        </button>

        <button
          onClick={() => { playSound('click'); setActiveTab('phone'); }}
          className={`flex-1 py-1 text-xs font-bold border transition-colors cursor-pointer ${
            activeTab === 'phone' 
              ? 'bg-[#00ffff] text-black border-[#00ffff]' 
              : 'bg-black text-[var(--text-muted)] border-[var(--border-color)]/30 hover:text-[var(--text-main)]'
          }`}
        >
          <span className="flex items-center justify-center gap-1">
            <Phone size={12} /> Terminal Forense
          </span>
        </button>

        <button
          onClick={() => { playSound('click'); setActiveTab('email'); }}
          className={`flex-1 py-1 text-xs font-bold border transition-colors cursor-pointer ${
            activeTab === 'email' 
              ? 'bg-[#00ffff] text-black border-[#00ffff]' 
              : 'bg-black text-[var(--text-muted)] border-[var(--border-color)]/30 hover:text-[var(--text-main)]'
          }`}
        >
          <span className="flex items-center justify-center gap-1">
            <Mail size={12} /> MX/IP Mapper
          </span>
        </button>
      </div>

      {/* TAB 1: MISTIC SCANNER */}
      {activeTab === 'mistic' && (
        <div className="flex-1 flex flex-col justify-between">
          
          {!isScanning && !report && (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-2">
              <div className="text-xs text-[var(--text-muted)] mb-4 max-w-xs">
                Sua internet está rastejando? Descubra se a culpa é da infraestrutura da operadora ou se você foi alvo de feitiçaria de tráfego.
              </div>

              <button
                onClick={startScan}
                className="px-4 py-2.5 bg-black border-2 border-[#00ffff] text-[#00ffff] hover:bg-[#00ffff] hover:text-black font-bold text-xs tracking-wider transition-all cursor-pointer shadow-[0_0_15px_rgba(0,255,255,0.3)]"
              >
                INICIAR VARREDURA MÍSTICA
              </button>
            </div>
          )}

          {isScanning && (
            <div className="flex-1 flex flex-col items-center justify-center p-2">
              <div className="text-center font-mono text-[10px] text-[#00ffff] mb-4 select-none tracking-widest overflow-hidden h-12 flex flex-col justify-center">
                <div className="animate-pulse">
                  01001101 01011010 01001110 00101101 01001101
                </div>
                <div className="text-[var(--text-muted)]">
                  11010010 10100101 00111010 11110000 01010101
                </div>
              </div>

              <div className="text-xs font-bold text-[var(--text-main)] text-center h-8 flex items-center justify-center px-4 border-l-2 border-[#00ffff] bg-black/40 w-full">
                {stages[scanStage]}
              </div>

              <div className="w-full bg-[var(--bg-header)] h-1 mt-4 border border-[var(--border-color)]/20 overflow-hidden relative">
                <div 
                  className="absolute top-0 left-0 bottom-0 bg-[#00ffff] transition-all duration-300"
                  style={{ width: `${((scanStage + 1) / stages.length) * 100}%` }}
                />
              </div>
            </div>
          )}

          {report && (
            <div className="flex-1 flex flex-col justify-between animate-in fade-in duration-200">
              <div className="bg-black/80 border border-[#00ffff]/40 p-2.5">
                <div className="flex items-center gap-1.5 text-xs font-extrabold mb-1">
                  {report.type === 'espiritual' ? (
                    <Sparkles size={14} className="text-[#ff00ff]" />
                  ) : (
                    <WifiOff size={14} className="text-[var(--alert-color)]" />
                  )}
                  <span className={report.type === 'espiritual' ? 'text-[#ff00ff]' : 'text-[var(--alert-color)]'}>
                    {report.title}
                  </span>
                </div>

                <div className="text-[11px] text-[var(--text-main)] leading-relaxed mb-3">
                  {report.desc}
                </div>

                <div className="bg-[#00ffff]/10 border-l-2 border-[#00ffff] p-1.5 text-[10px] text-[#00ffff]">
                  {report.remedy}
                </div>
              </div>

              <button
                onClick={startScan}
                className="w-full mt-3 py-1.5 bg-black border border-[var(--border-color)] text-[10px] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--text-main)] transition-colors cursor-pointer"
              >
                Realizar Nova Consulta
              </button>
            </div>
          )}

        </div>
      )}

      {/* TAB 2: PHONE FORENSIC AUDITOR */}
      {activeTab === 'phone' && (
        <div className="flex-1 flex flex-col justify-between">
          
          <form onSubmit={handleAuditPhone} className="bg-[#001a1a] border border-[#00ffff]/30 p-2.5 mb-3">
            <div className="text-[10px] text-[#00ffff] font-bold mb-1 flex items-center gap-1">
              <Search size={12} />
              <span>INSPEÇÃO DE INTEGRIDADE DE TERMINAL:</span>
            </div>

            <div className="text-[9px] text-[var(--text-muted)] mb-2">
              Digite o número de telefone fictício para checar se o terminal foi comprometido, se atua como relé de burlas nas celas, e extrair senhas e PINs salvos no cache.
            </div>

            <div className="flex gap-1.5">
              <input
                type="text"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                placeholder="Ex: +258 84 111 2233"
                className="flex-1 bg-black border border-[#00ffff]/40 p-1.5 text-xs text-white outline-none focus:border-[#00ffff] font-mono"
              />

              <button
                type="submit"
                className="px-4 bg-[#00ffff] hover:bg-[#33ffff] text-black font-extrabold text-xs cursor-pointer transition-colors"
              >
                AUDITAR
              </button>
            </div>
          </form>

          {/* Results Viewport */}
          <div className="flex-1 bg-black border border-[var(--border-color)]/20 p-2.5 overflow-y-auto">
            {phoneResult ? (
              <div className="space-y-3 animate-in fade-in duration-150">
                
                {/* Header Profile */}
                <div className="border-b border-[var(--border-color)]/10 pb-2">
                  <div className="text-xs font-bold text-white flex items-center justify-between">
                    <span>ALVO: {phoneResult.phone}</span>
                    <span className="text-[9px] bg-[#001a1a] text-[#00ffff] px-1.5 py-0.5 font-mono">
                      {phoneResult.operator}
                    </span>
                  </div>
                  <div className="text-[10px] text-[var(--text-main)] mt-0.5">
                    Classificação: <strong>{phoneResult.ownerAlias}</strong>
                  </div>
                </div>

                {/* Threat Analysis */}
                <div className="grid grid-cols-2 gap-2">
                  <div className={`p-2 border ${phoneResult.isHacked ? 'bg-[#330000] border-[#ff3333]' : 'bg-[#001a0e] border-[#00ff88]'}`}>
                    <span className="text-[8px] text-[var(--text-muted)] block mb-0.5">ESTADO DO TERMINAL:</span>
                    <span className={`text-xs font-bold ${phoneResult.isHacked ? 'text-[#ff3333]' : 'text-[#00ff88]'}`}>
                      {phoneResult.isHacked ? 'HACKEADO / VAZADO' : 'INTEGRO'}
                    </span>
                  </div>

                  <div className={`p-2 border ${phoneResult.isBurlador ? 'bg-[#330000] border-[#ff3333]' : 'bg-[#001a0e] border-[#00ff88]'}`}>
                    <span className="text-[8px] text-[var(--text-muted)] block mb-0.5">ASSOCIAÇÃO A BURLAS:</span>
                    <span className={`text-xs font-bold ${phoneResult.isBurlador ? 'text-[#ff3333]' : 'text-[#00ff88]'}`}>
                      {phoneResult.isBurlador ? 'CONFIRMADO (B.O.)' : 'NENHUMA'}
                    </span>
                  </div>
                </div>

                {/* Prison Location if Applicable */}
                {phoneResult.prisonLoc && (
                  <div className="bg-[#1a0000] border border-[#ff3333]/30 p-2 text-[10px] text-[#ffcccc]">
                    <span className="text-[#ff3333] font-bold block mb-0.5">// LOCALIZAÇÃO DO SINAL TRIANGULADA:</span>
                    <span>{phoneResult.prisonLoc}</span>
                  </div>
                )}

                {/* Extracted Passwords */}
                <div>
                  <span className="text-[9px] text-[var(--text-muted)] block mb-1">
                    // SENHAS E PINS EXTRAÍDOS DO CACHE DO SIM:
                  </span>
                  
                  <div className="flex flex-wrap gap-1.5">
                    {phoneResult.passwords.map((pw, idx) => (
                      <div key={idx} className="bg-[#050505] border border-[#00ffff]/30 px-2 py-1 flex items-center gap-1 font-mono text-xs text-[#00ffff] select-all">
                        <Key size={10} />
                        <span>{pw}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-[var(--text-muted)]">
                <Radio size={24} className="opacity-20 mb-1" />
                <div className="text-xs">Nenhum Terminal Auditado</div>
                <div className="text-[9px] mt-0.5 max-w-xs">
                  Insira um número no painel acima para iniciar o rastreamento forense.
                </div>
              </div>
            )}
          </div>

        </div>
      )}

      {/* TAB 3: EMAIL & SERVER MAPPER */}
      {activeTab === 'email' && (
        <div className="flex-1 flex flex-col justify-between">
          
          <form onSubmit={handleAuditEmail} className="bg-[#001a1a] border border-[#00ffff]/30 p-2.5 mb-3">
            <div className="text-[10px] text-[#00ffff] font-bold mb-1 flex items-center gap-1">
              <Server size={12} />
              <span>MAPEAMENTO FORENSE DE SERVIDORES (MX/DNS):</span>
            </div>

            <div className="text-[9px] text-[var(--text-muted)] mb-2">
              Descubra qual provedor hospeda o e-Mola ou e-mail corporativo, identifique a rota de IPs de resposta e exponha as chaves de acesso.
            </div>

            <div className="flex gap-1.5">
              <input
                type="text"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="Ex: admin@gmail.com ou ceo@gov.mz"
                className="flex-1 bg-black border border-[#00ffff]/40 p-1.5 text-xs text-white outline-none focus:border-[#00ffff] font-mono"
              />

              <button
                type="submit"
                className="px-4 bg-[#00ffff] hover:bg-[#33ffff] text-black font-extrabold text-xs cursor-pointer transition-colors"
              >
                RASTREAR
              </button>
            </div>
          </form>

          {/* Results Viewport */}
          <div className="flex-1 bg-black border border-[var(--border-color)]/20 p-2.5 overflow-y-auto">
            {emailResult ? (
              <div className="space-y-3 animate-in fade-in duration-150">
                
                {/* Specs */}
                <div className="border-b border-[var(--border-color)]/10 pb-2">
                  <div className="text-xs font-bold text-white flex items-center justify-between">
                    <span>E-MAIL: {emailResult.email}</span>
                    <span className="text-[9px] text-[#00ff88] font-mono flex items-center gap-0.5">
                      <CheckCircle size={10} /> {emailResult.securityHash}
                    </span>
                  </div>
                  
                  <div className="text-[10px] text-[#00ffff] mt-1">
                    Provedor Identificado: <strong>{emailResult.provider}</strong>
                  </div>
                </div>

                {/* Responding Server */}
                <div className="bg-[#050505] p-2 border border-[#00ffff]/20">
                  <span className="text-[8px] text-[var(--text-muted)] block mb-0.5">
                    SERVIDOR MX/SMTP RESPONDENDO:
                  </span>
                  <code className="text-xs font-bold text-white font-mono select-all">
                    {emailResult.serverResponding}
                  </code>
                </div>

                {/* Traced IP Hops */}
                <div>
                  <span className="text-[9px] text-[var(--text-muted)] block mb-1">
                    // SALTOS DE ENDEREÇOS IP RASTREADOS:
                  </span>
                  
                  <div className="flex flex-wrap gap-1">
                    {emailResult.ips.map((ip, idx) => (
                      <div key={idx} className="bg-[#001a1a] border border-[#00ffff]/30 px-2 py-0.5 text-[10px] font-mono text-[#00ffff] select-all">
                        {ip}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Leaked Passwords */}
                <div>
                  <span className="text-[9px] text-[var(--text-muted)] block mb-1">
                    // SENHAS E CÓDIGOS VAZADOS ASSOCIADOS:
                  </span>
                  
                  <div className="flex flex-wrap gap-1.5">
                    {emailResult.leakPasswords.map((pw, idx) => (
                      <div key={idx} className="bg-[#1a001a] border border-[#ff00ff]/30 px-2 py-1 flex items-center gap-1 font-mono text-xs text-[#ffb3ff] select-all">
                        <Key size={10} />
                        <span>{pw}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-[var(--text-muted)]">
                <Radio size={24} className="opacity-20 mb-1" />
                <div className="text-xs">Nenhum Servidor Mapeado</div>
                <div className="text-[9px] mt-0.5 max-w-xs">
                  Insira um e-mail no painel acima para traçar a rota dos pacotes MX.
                </div>
              </div>
            )}
          </div>

        </div>
      )}

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 flex items-center justify-between">
        <span>ALGORITMO: Nhangau-Heuristic v3</span>
        <span className="flex items-center gap-0.5"><ShieldAlert size={8} /> IP Rastreável</span>
      </div>

    </div>
  );
};
