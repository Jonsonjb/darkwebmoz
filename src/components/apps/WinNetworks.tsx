import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { notify } from '../../utils/notify';
import { 
  Radio, 
  Send, 
  RefreshCw, 
  Layers, 
  ShieldCheck,
  Activity,
  AlertTriangle
} from 'lucide-react';

export const WinNetworks: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'icmp' | 'fspl'>('icmp');

  // --- TAB 1: ICMP PINGER STATE ---
  const [targetRegion, setTargetRegion] = useState<'maputo' | 'beira' | 'nampula'>('maputo');
  const [pingCount, setPingCount] = useState<number>(4);
  const [isPinging, setIsPinging] = useState<boolean>(false);
  
  const [pingLogs, setPingLogs] = useState<string[]>([
    'KUVONA_ICMP_PINGER v2.0',
    'Selecione a região e a quantidade de pacotes para iniciar o diagnóstico de latência.'
  ]);

  const regionsMap = {
    maputo: { name: 'Servidor Central - Maputo', basePing: 12, lossChance: 0.05 },
    beira: { name: 'Relé de Fibra - Beira', basePing: 45, lossChance: 0.15 },
    nampula: { name: 'Nó de Satélite - Nampula', basePing: 120, lossChance: 0.35 }
  };

  const handleStartPing = () => {
    playSound('boot');
    setIsPinging(true);
    const target = regionsMap[targetRegion];

    setPingLogs([
      `Disparando ICMP Ping para [${target.name}] com ${pingCount} pacotes de 32 bytes:`,
      ''
    ]);

    let current = 0;
    let sent = 0;
    let received = 0;
    let totalTime = 0;

    const interval = setInterval(() => {
      if (current < pingCount) {
        sent++;
        const isLost = Math.random() < target.lossChance;

        if (isLost) {
          playSound('error');
          setPingLogs(l => [...l, `Esgotado o tempo limite do pedido para os pacotes da ${targetRegion.toUpperCase()}.`]);
        } else {
          playSound('click');
          received++;
          const time = Math.floor(target.basePing + (Math.random() - 0.3) * (target.basePing * 0.4));
          totalTime += time;
          setPingLogs(l => [...l, `Resposta de ${targetRegion.toUpperCase()}_NODE: bytes=32 tempo=${time}ms TTL=64`]);
        }

        current++;
      } else {
        clearInterval(interval);
        
        setTimeout(() => {
          playSound('success');
          setIsPinging(false);
          
          const lossPercent = Math.floor(((sent - received) / sent) * 100);
          const avgTime = received > 0 ? Math.floor(totalTime / received) : 0;

          setPingLogs(l => [
            ...l,
            '',
            `Estatísticas do Ping para a rota de ${targetRegion.toUpperCase()}:`,
            `    Pacotes: Enviados = ${sent}, Recebidos = ${received}, Perdidos = ${sent - received} (${lossPercent}% de perda),`,
            received > 0 ? `Aproximadamente o tempo de ida e volta em milissegundos:` : 'Nenhum pacote retornou do relé.',
            received > 0 ? `    Mínimo = ${Math.floor(target.basePing * 0.8)}ms, Máximo = ${Math.floor(target.basePing * 1.3)}ms, Média = ${avgTime}ms` : '',
            '',
            lossPercent > 20 ? '/// ALERTA DE ROTA INSTÁVEL /// Recomenda-se a ativação da VPN com cheiro de caril.' : 'Rota estável. Latência dentro dos padrões aceitáveis.'
          ]);

          if (lossPercent === 0) {
            notify(`Ping para ${target.name} concluído com 0% de perda!`, 'success', 'CONECTIVIDADE PERFEITA');
          } else {
            notify(`Ping concluído com ${lossPercent}% de perda de pacotes na rota.`, 'warning', 'DIAGNÓSTICO DE REDE');
          }

        }, 600);
      }
    }, 800);
  };

  // --- TAB 2: TELECOMUNICACÕES E PROPAGAÇÃO DE ONDAS (FSPL) ---
  const [distanceKm, setDistanceKm] = useState<number>(50); // d in km
  const [frequencyMhz, setFrequencyMhz] = useState<number>(2400); // f in MHz
  const [txPowerDbm, setTxPowerDbm] = useState<number>(30); // Ptx in dBm
  const [antennasGainDbi, setAntennasGainDbi] = useState<number>(24); // Gtx + Grx in dBi
  
  const [fsplResult, setFsplResult] = useState<{
    fsplDb: number;
    receivedPowerDbm: number;
    packetDrop: boolean;
    sensitivityThreshold: number;
  } | null>(null);

  const handleCalculateFSPL = (e: React.FormEvent) => {
    e.preventDefault();
    playSound('click');

    // Free Space Path Loss Formula:
    // FSPL (dB) = 32.44 + 20*log10(d_km) + 20*log10(f_MHz)
    const d = Number(distanceKm) || 1;
    const f = Number(frequencyMhz) || 1;
    
    const fspl = 32.44 + (20 * Math.log10(d)) + (20 * Math.log10(f));
    
    // Link Budget: Prx = Ptx + Gtx + Grx - FSPL
    const receivedPower = Number(txPowerDbm) + Number(antennasGainDbi) - fspl;
    
    // Sensitivity Threshold for microwave links (e.g. -85 dBm)
    const threshold = -85; 
    const isDropped = receivedPower < threshold;

    setFsplResult({
      fsplDb: Number(fspl.toFixed(2)),
      receivedPowerDbm: Number(receivedPower.toFixed(2)),
      packetDrop: isDropped,
      sensitivityThreshold: threshold
    });

    if (isDropped) {
      playSound('error');
      notify("Atenuação severa! O sinal caiu abaixo do limiar de receção. Ocorreu Packet Drop.", "error", "FALHA DE PROPAGAÇÃO");
    } else {
      playSound('success');
      notify("Orçamento de link viável! O sinal alcançou o recetor com potência satisfatória.", "success", "LINK ESTÁVEL");
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none font-mono">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Radio className="text-[#ff8800]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#ff8800]">SIMULADOR DE REDES E PROPAGAÇÃO // WIN_NETWORKS</div>
          <div className="text-[9px] text-[var(--text-muted)]">Envio de Pacotes ICMP e Cálculo de Atenuação de Ondas (FSPL)</div>
        </div>
      </div>

      {/* Tabs Selection */}
      <div className="flex gap-1 mb-3">
        <button
          onClick={() => { playSound('click'); setActiveTab('icmp'); }}
          className={`flex-1 py-1 text-xs font-bold border transition-colors cursor-pointer ${
            activeTab === 'icmp' 
              ? 'bg-[#ff8800] text-black border-[#ff8800]' 
              : 'bg-black text-[var(--text-muted)] border-gray-800 hover:text-[var(--text-main)]'
          }`}
        >
          ICMP Pinger
        </button>

        <button
          onClick={() => { playSound('click'); setActiveTab('fspl'); }}
          className={`flex-1 py-1 text-xs font-bold border transition-colors cursor-pointer ${
            activeTab === 'fspl' 
              ? 'bg-[#ff8800] text-black border-[#ff8800]' 
              : 'bg-black text-[var(--text-muted)] border-gray-800 hover:text-[var(--text-main)]'
          }`}
        >
          Propagação de Ondas (FSPL)
        </button>
      </div>

      {/* TAB 1: ICMP PINGER */}
      {activeTab === 'icmp' && (
        <div className="flex-1 flex flex-col justify-between max-w-md mx-auto w-full">
          
          <div className="bg-[#050200] border border-[#ff8800]/30 p-2.5">
            <div className="mb-2">
              <label className="text-[9px] text-[#ff8800] font-bold block mb-1">
                // SELECIONE O SERVIDOR DE DESTINO:
              </label>
              
              <select
                value={targetRegion}
                onChange={(e) => { playSound('click'); setTargetRegion(e.target.value as 'maputo' | 'beira' | 'nampula'); }}
                disabled={isPinging}
                className="w-full bg-black border border-gray-700 p-1.5 text-xs text-white outline-none"
              >
                <option value="maputo">Maputo - Servidor Central (Fibra EDM)</option>
                <option value="beira">Beira - Relé de Fibra Clandestino</option>
                <option value="nampula">Nampula - Nó de Satélite (Alta Latência)</option>
              </select>
            </div>

            <div className="flex items-center justify-between">
              <label className="text-[9px] text-[var(--text-muted)] font-bold">
                CONTAGEM DE PACOTES:
              </label>

              <div className="flex gap-1">
                {[4, 8, 16].map(count => (
                  <button
                    key={count}
                    onClick={() => { playSound('click'); setPingCount(count); }}
                    disabled={isPinging}
                    className={`px-2 py-0.5 text-xs font-bold border ${
                      pingCount === count 
                        ? 'bg-[#ff8800] text-black border-[#ff8800]' 
                        : 'bg-black text-[var(--text-muted)] border-gray-800'
                    }`}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex-1 my-3 bg-black border border-[#ff8800]/20 p-2 font-mono text-xs text-[#ffaa33] overflow-y-auto space-y-1 select-text">
            {pingLogs.map((log, idx) => (
              <div key={idx} className={log.includes('Esgotado') || log.includes('ALERTA') ? 'text-[#ff3333] font-bold' : log.includes('Estatísticas') ? 'text-white font-bold' : ''}>
                {log}
              </div>
            ))}

            {isPinging && (
              <div className="text-[10px] text-[#ff8800] animate-pulse mt-1 flex items-center gap-1">
                <RefreshCw size={10} className="animate-spin" />
                <span>A AGUARDAR O RETORNO DOS PACOTES ICMP...</span>
              </div>
            )}
          </div>

          <div>
            <button
              onClick={handleStartPing}
              disabled={isPinging}
              className="w-full py-2.5 bg-[#ff8800] hover:bg-[#ffaa33] text-black font-extrabold text-xs tracking-wider transition-all shadow-[0_0_15px_rgba(255,136,0,0.4)] disabled:opacity-40 flex items-center justify-center gap-1"
            >
              <Send size={12} />
              <span>{isPinging ? 'TESTANDO ROTA...' : 'DISPARAR ICMP PING'}</span>
            </button>
          </div>

          <div className="mt-2 text-[8px] text-[var(--text-muted)] flex justify-between">
            <span className="flex items-center gap-1">
              <Layers size={8} /> PROTOCOL: ICMP_ECHO
            </span>
            <span className="flex items-center gap-1">
              <ShieldCheck size={8} className="text-[#00ff88]" /> TIMEOUT: 2000ms
            </span>
          </div>

        </div>
      )}

      {/* TAB 2: PROPAGAÇÃO DE ONDAS (FSPL) */}
      {activeTab === 'fspl' && (
        <div className="flex-1 flex flex-col justify-between max-w-md mx-auto w-full overflow-y-auto pr-1">
          
          <form onSubmit={handleCalculateFSPL} className="space-y-2.5">
            
            <div className="bg-[#050200] border border-[#ff8800]/20 p-2 text-[10px] text-[#ffcc99]">
              Calcule a atenuação de micro-ondas entre o Hub de Maputo e as províncias através da <strong>Fórmula de Atenuação em Espaço Livre (FSPL)</strong>. Se a perda for severa, ocorre <em>Packet Drop</em>.
            </div>

            {/* Distância */}
            <div className="bg-black p-2 border border-gray-800 flex items-center justify-between">
              <div>
                <label className="text-[10px] text-white font-bold block">Distância do Link (d):</label>
                <span className="text-[8px] text-[var(--text-muted)]">Afastamento linear em quilómetros</span>
              </div>
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  value={distanceKm}
                  onChange={(e) => setDistanceKm(Math.max(1, parseInt(e.target.value) || 0))}
                  className="w-20 bg-[#111] border border-[#ff8800]/40 p-1 text-xs text-[#ff8800] font-bold text-center outline-none"
                />
                <span className="text-xs text-[var(--text-muted)]">km</span>
              </div>
            </div>

            {/* Frequência */}
            <div className="bg-black p-2 border border-gray-800 flex items-center justify-between">
              <div>
                <label className="text-[10px] text-white font-bold block">Frequência do Canal (f):</label>
                <span className="text-[8px] text-[var(--text-muted)]">Espectro eletromagnético (ex: 2400 MHz)</span>
              </div>
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  value={frequencyMhz}
                  onChange={(e) => setFrequencyMhz(Math.max(1, parseInt(e.target.value) || 0))}
                  className="w-20 bg-[#111] border border-[#ff8800]/40 p-1 text-xs text-[#ff8800] font-bold text-center outline-none"
                />
                <span className="text-xs text-[var(--text-muted)]">MHz</span>
              </div>
            </div>

            {/* Potência TX */}
            <div className="bg-black p-2 border border-gray-800 flex items-center justify-between">
              <div>
                <label className="text-[10px] text-white font-bold block">Potência de Transmissão (Ptx):</label>
                <span className="text-[8px] text-[var(--text-muted)]">Força de injeção na antena</span>
              </div>
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  value={txPowerDbm}
                  onChange={(e) => setTxPowerDbm(parseInt(e.target.value) || 0)}
                  className="w-20 bg-[#111] border border-[#ff8800]/40 p-1 text-xs text-[#ff8800] font-bold text-center outline-none"
                />
                <span className="text-xs text-[var(--text-muted)]">dBm</span>
              </div>
            </div>

            {/* Ganho das Antenas */}
            <div className="bg-black p-2 border border-gray-800 flex items-center justify-between">
              <div>
                <label className="text-[10px] text-white font-bold block">Ganho das Antenas (Gtx + Grx):</label>
                <span className="text-[8px] text-[var(--text-muted)]">Soma diretiva dos pratos de rádio</span>
              </div>
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  value={antennasGainDbi}
                  onChange={(e) => setAntennasGainDbi(parseInt(e.target.value) || 0)}
                  className="w-20 bg-[#111] border border-[#ff8800]/40 p-1 text-xs text-[#ff8800] font-bold text-center outline-none"
                />
                <span className="text-xs text-[var(--text-muted)]">dBi</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2 bg-[#ff8800] hover:bg-[#ffaa33] text-black font-extrabold text-xs tracking-wider transition-colors cursor-pointer"
            >
              CALCULAR ATENUAÇÃO DO LINK
            </button>

          </form>

          {/* Results Display */}
          {fsplResult && (
            <div className="mt-3 bg-[#050200] border-2 border-[#ff8800]/40 p-2.5 space-y-2 animate-in fade-in duration-150">
              
              <div className="flex items-center justify-between text-xs border-b border-gray-800 pb-1">
                <span className="text-white font-bold">Fórmula de Perda de Espaço Livre:</span>
                <span className="text-[#ff3333] font-mono font-bold">-{fsplResult.fsplDb} dB</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-center pt-1">
                <div className="bg-black p-1.5 border border-gray-800">
                  <span className="text-[8px] text-[var(--text-muted)] block">POTÊNCIA RECEBIDA</span>
                  <span className={`text-xs font-bold font-mono ${fsplResult.packetDrop ? 'text-[#ff3333]' : 'text-[#00ff88]'}`}>
                    {fsplResult.receivedPowerDbm} dBm
                  </span>
                </div>

                <div className="bg-black p-1.5 border border-gray-800">
                  <span className="text-[8px] text-[var(--text-muted)] block">LIMIAR DO RECETOR</span>
                  <span className="text-xs font-bold font-mono text-white">
                    {fsplResult.sensitivityThreshold} dBm
                  </span>
                </div>
              </div>

              {/* Verdict Indicator */}
              <div className={`p-2 border text-center text-xs font-bold ${
                fsplResult.packetDrop ? 'bg-[#330000] border-[#ff3333] text-[#ff3333] animate-pulse' : 'bg-[#002611] border-[#00ff88] text-[#00ff88]'
              }`}>
                {fsplResult.packetDrop ? (
                  <span className="flex items-center justify-center gap-1">
                    <AlertTriangle size={14} /> PACKET DROP: PERDA TOTAL DE SINAL
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-1">
                    <Activity size={14} /> ORÇAMENTO DE LINK VIÁVEL
                  </span>
                )}
              </div>

              {/* Diagnostic remediation context */}
              {fsplResult.packetDrop && (
                <div className="text-[9px] text-[#ffcc99] leading-tight mt-1 bg-black p-1.5 border-l-2 border-[#ff3333]">
                  <strong>Dica de Engenharia:</strong> Para compensar a perda no espaço livre, aumente a potência de transmissão (Ptx), adicione pratos direcionais com maior ganho (dBi) ou reduza a frequência da portadora.
                </div>
              )}

            </div>
          )}

          <div className="mt-2 text-[8px] text-[var(--text-muted)] text-center">
            $$FSPL (dB) = 32.44 + 20\log_{10}(d) + 20\log_{10}(f)$$
          </div>

        </div>
      )}

    </div>
  );
};
