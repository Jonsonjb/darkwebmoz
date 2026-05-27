import React, { useState, useEffect, useRef } from 'react';
import { playSound } from '../../utils/sound';

interface TerminalProps {
  meticais: number;
  setMeticais: React.Dispatch<React.SetStateAction<number>>;
  addAchievement: (id: string) => void;
}

interface HistoryItem {
  type: 'input' | 'output' | 'error' | 'success';
  text: string;
}

export const Terminal: React.FC<TerminalProps> = ({ meticais, setMeticais, addAchievement }) => {
  const [history, setHistory] = useState<HistoryItem[]>([
    { type: 'output', text: 'KUVONA_OS Terminal v6.0-MZ' },
    { type: 'output', text: 'Túnel VPN-Matapa estabelecido via relés descentralizados da Movitel e cabos Seacom.' },
    { type: 'output', text: 'Digite "help" para inspecionar os barramentos de telecomunicações e feitiçaria.' },
  ]);
  const [input, setInput] = useState('');
  const [cmdIndex, setCmdIndex] = useState(-1);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [isMambaActive, setIsMambaActive] = useState(false);
  const [isMatrixStreamActive, setIsMatrixStreamActive] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'auto' });
  }, [history, isMambaActive]);

  // Consola de Saída Centralizada: Escuta as ações em tempo real do sistema
  useEffect(() => {
    const handleSystemLog = (e: CustomEvent<{ message: string; type?: string; title?: string }>) => {
      const msg = e.detail.message;
      const type = e.detail.type === 'error' ? 'error' : e.detail.type === 'success' ? 'success' : 'output';
      
      setHistory(prev => [
        ...prev,
        { type, text: `[SYS_MONITOR] ${e.detail.title || 'LOG'}: ${msg}` }
      ]);
    };

    window.addEventListener('kuvona_notify' as unknown as keyof WindowEventMap, handleSystemLog as EventListener);
    return () => {
      window.removeEventListener('kuvona_notify' as unknown as keyof WindowEventMap, handleSystemLog as EventListener);
    };
  }, []);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    // Add to history
    setHistory((prev) => [...prev, { type: 'input', text: `$ ${trimmed}` }]);
    setCmdHistory((prev) => [...prev, trimmed]);
    setCmdIndex(-1);

    const parts = trimmed.split(' ');
    const mainCmd = parts[0].toLowerCase();

    switch (mainCmd) {
      case 'help':
        setHistory((prev) => [
          ...prev,
          { type: 'output', text: 'COMANDOS SUBVERSIVOS DISPONÍVEIS:' },
          { type: 'output', text: '  help       - Mostra este manual de salvação' },
          { type: 'output', text: '  clear      - Limpa o rastro visual do terminal' },
          { type: 'output', text: '  ifconfig   - Mostra a configuração de interface IP simulada da rede local' },
          { type: 'output', text: '  nmap       - Simula um varrimento de portas abertas num servidor vulnerável' },
          { type: 'output', text: '  status     - Diagnóstico de túneis e cabos submarinos (Seacom/EASSy)' },
          { type: 'output', text: '  vpn        - Injeta ofuscação com aroma de especiarias no tráfego' },
          { type: 'output', text: '  operadoras - Relatório de estrangulamento (Mcel, Vodacom, Movitel, Starlink)' },
          { type: 'output', text: '  mpesa      - Intercepta APIs de Mobile Money e audita taxas invisíveis' },
          { type: 'output', text: '  emola      - Desvia frações de centavos das pools de liquidez' },
          { type: 'output', text: '  matrix     - Inunda o console com a clássica chuva digital' },
          { type: 'output', text: '  mamba      - Simulação do vírus letal Mamba Negra' },
          { type: 'output', text: '  xitique    - Sistema de economia e rotação underground' },
          { type: 'output', text: '  curandeiro - Invoca proteção de banda larga via feitiço' },
          { type: 'output', text: '  sudo       - Tenta obter privilégios de Administrador' },
        ]);
        break;

      case 'clear':
        setHistory([]);
        break;

      case 'status':
        setHistory((prev) => [
          ...prev,
          { type: 'output', text: '=== STATUS DOS TÚNEIS DE ROTEAMENTO E CABOS SUBMARINOS ===' },
          { type: 'success', text: '● CABO SEACOM: ONLINE | Entrada: Praia de Macaneta | Banda: 10 Tbps' },
          { type: 'success', text: '● CABO EASSy:  ONLINE | Entrada: Mtubatuba/Maputo  | Latência: 8ms' },
          { type: 'output', text: '● NÓ_MAPUTO: ESTÁVEL | Rota: Fibras cedidas pela EDM (Clandestino)' },
          { type: 'output', text: '● NÓ_BEIRA:  ATIVO   | Rota: Conexão via Starlink montada no teto do chapa' },
          { type: 'error', text: '● NÓ_NAMPULA: INTERMITENTE | Causa: Roubo de cabos para derreter cobre' },
          { type: 'output', text: '● CRIPTOGRAFIA: DeepMetical-MatapaCrypt-512 (Impenetrável)' },
        ]);
        break;

      case 'ifconfig':
        playSound('click');
        setHistory((prev) => [
          ...prev,
          { type: 'output', text: 'eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500' },
          { type: 'output', text: '        inet 10.12.0.45  netmask 255.255.255.0  broadcast 10.12.0.255' },
          { type: 'output', text: '        inet6 fe80::a00:27ff:fe1e:8329  prefixlen 64  scopeid 0x20<link>' },
          { type: 'output', text: '        ether 00:a0:27:1e:83:29  txqueuelen 1000  (Ethernet)' },
          { type: 'success', text: '        [ VÍNCULO CORPORATIVO ]: Rede Interna da EDM (Matola Subestação)' },
          { type: 'output', text: '' },
          { type: 'output', text: 'lo: flags=73<UP,LOOPBACK,RUNNING>  mtu 65536' },
          { type: 'output', text: '        inet 127.0.0.1  netmask 255.0.0.0' },
          { type: 'success', text: '        [ VÍNCULO CORPORATIVO ]: Gateway Local da Rede SIMO' }
        ]);
        break;

      case 'nmap':
        playSound('boot');
        setHistory((prev) => [
          ...prev,
          { type: 'output', text: 'Iniciando Nmap 7.93 ( https://nmap.org ) contra 192.168.1.99 (Servidor Vulnerável)...' },
          { type: 'output', text: 'Descobrindo portas abertas via sondagem SYN stealth...' },
          { type: 'success', text: 'PORT     STATE SERVICE' },
          { type: 'success', text: '21/tcp   open  ftp' },
          { type: 'success', text: '22/tcp   open  ssh' },
          { type: 'success', text: '23/tcp   open  telnet (Inseguro - Senha em texto puro)' },
          { type: 'success', text: '80/tcp   open  http' },
          { type: 'success', text: '445/tcp  open  microsoft-ds' },
          { type: 'error', text: '3389/tcp open  ms-wbt-server (Vulnerável ao exploit MS17-010 BlueKeep)' },
          { type: 'output', text: 'Nmap done: 1 IP address (1 host up) scanned in 1.42 seconds' }
        ]);
        break;

      case 'vpn':
        playSound('success');
        setHistory((prev) => [
          ...prev,
          { type: 'output', text: 'Inicializando ofuscação de pacotes via VPN clandestina...' },
          { type: 'success', text: '✓ Protocolo MatapaCrypt ativado! Seus pacotes estão sendo mascarados com forte aroma de amendoim e caril.' },
          { type: 'output', text: 'A operadora não consegue mais distinguir se você está baixando ISOs de Linux ou encomendando xima.' }
        ]);
        break;

      case 'operadoras':
        playSound('click');
        setHistory((prev) => [
          ...prev,
          { type: 'output', text: '=== AUDITORIA DE ESTRANGULAMENTO DE PROVEDORES (ISP) ===' },
          { type: 'success', text: '● MCEL (Moçambique Telecom): Sinal 2G/3G nostálgico. Sem estrangulamento (o hardware não suporta a função).' },
          { type: 'error', text: '● VODACOM MOZ: Estrangulamento ATIVO em pacotes de streaming. Cobrando 5 Meticais por megabyte não planejado.' },
          { type: 'output', text: '● MOVITEL: Cobertura rural excelente. Roteando pacotes de dados através de antenas camufladas em cajueiros.' },
          { type: 'success', text: '● STARLINK CLANDESTINA: Antena pintada com tinta camuflada para evitar taxas alfandegárias. Ping: 25ms.' }
        ]);
        break;

      case 'mpesa':
        playSound('coin');
        setHistory((prev) => [
          ...prev,
          { type: 'output', text: 'Interceptando requisições USSD do M-Pesa na porta 8080...' },
          { type: 'success', text: '✓ Sucesso: Você desviou 15 Meticais em taxas de manutenção esquecidas nos relés da Vodacom!' },
          { type: 'output', text: 'O sistema de mobile money tentou aplicar uma taxa fantasma, mas o KUVONA_OS bloqueou a transação.' }
        ]);
        setMeticais(m => m + 15);
        break;

      case 'emola':
        playSound('coin');
        setHistory((prev) => [
          ...prev,
          { type: 'output', text: 'Injetando *hooks* no barramento da API do e-Mola...' },
          { type: 'success', text: '✓ Sucesso: Sincronização quântica concluída. Arredondamento de centavos rendeu +20 MZN para o seu saldo!' }
        ]);
        setMeticais(m => m + 20);
        break;

      case 'matrix':
        playSound('boot');
        setIsMatrixStreamActive(true);
        setHistory((prev) => [
          ...prev,
          { type: 'success', text: 'Inundando o buffer visual com cadeias binárias...' }
        ]);
        setTimeout(() => {
          setIsMatrixStreamActive(false);
          setHistory((prev) => [
            ...prev,
            { type: 'output', text: 'Buffer limpo. Retornando ao prompt de shell normal.' }
          ]);
        }, 5000);
        break;

      case 'mamba':
        playSound('mamba');
        setIsMambaActive(true);
        addAchievement('mamba_virus');
        setHistory((prev) => [
          ...prev,
          { type: 'error', text: '!!! ALERTA DE SEGURANÇA CRÍTICA !!!' },
          { type: 'error', text: 'CARREGANDO PAYLOAD: MAMBA_NEGRA_V2.exe' },
          { type: 'error', text: 'SISTEMA COMPROMETIDO. CÓDIGO DO VÍRUS ATIVADO.' },
        ]);

        // Auto disable simulation after 6 seconds
        setTimeout(() => {
          setIsMambaActive(false);
          setHistory((prev) => [
            ...prev,
            { type: 'success', text: 'Antivírus KUVONA neutralizou a Mamba Negra. O sistema sobreviveu.' },
          ]);
        }, 6000);
        break;

      case 'xitique': {
        const subCmd = parts[1]?.toLowerCase();
        if (!subCmd || subCmd === 'help' || subCmd === 'status') {
          setHistory((prev) => [
            ...prev,
            { type: 'output', text: '=== XITIQUE UNDERGROUND (Economia Rotativa) ===' },
            { type: 'output', text: 'O Xitique é o sistema de poupança sagrado de Moçambique.' },
            { type: 'output', text: 'Você está na posição #3 da rotação desta semana.' },
            { type: 'output', text: 'Use: "xitique depositar" (Paga 100 MZN para a roda)' },
            { type: 'output', text: 'Use: "xitique receber"   (Tenta puxar o bolo acumulado)' },
          ]);
        } else if (subCmd === 'depositar') {
          if (meticais < 100) {
            playSound('error');
            setHistory((prev) => [
              ...prev,
              { type: 'error', text: 'Erro: Saldo de Cripto-Meticais insuficiente para a cota do Xitique.' },
            ]);
          } else {
            playSound('coin');
            setMeticais((m) => m - 100);
            addAchievement('xitique_member');
            setHistory((prev) => [
              ...prev,
              { type: 'success', text: 'Você contribuiu com 100 MZN para a roda do Xitique!' },
              { type: 'output', text: 'Sua moral no underground aumentou. Continue participando.' },
            ]);
          }
        } else if (subCmd === 'receber') {
          // 40% chance of receiving the big pot
          const chance = Math.random();
          if (chance < 0.4) {
            const pot = 400 + Math.floor(Math.random() * 300);
            playSound('success');
            setMeticais((m) => m + pot);
            addAchievement('xitique_jackpot');
            setHistory((prev) => [
              ...prev,
              { type: 'success', text: `🎉 SUCESSO! É a sua vez na rotação! Você recebeu o bolo de ${pot} MZN!` },
            ]);
          } else {
            playSound('error');
            setHistory((prev) => [
              ...prev,
              { type: 'error', text: 'Ainda não é a sua vez de receber! O Tio de Matola fugiu com a caixa desta semana. Tente mais tarde.' },
            ]);
          }
        } else {
          setHistory((prev) => [...prev, { type: 'error', text: 'Subcomando do xitique desconhecido.' }]);
        }
        break;
      }

      case 'curandeiro':
        playSound('success');
        setHistory((prev) => [
          ...prev,
          { type: 'output', text: 'Invocando espíritos ancestrais da largura de banda...' },
          { type: 'success', text: '✨ Mau olhado no seu roteador foi desfeito! Os pacotes que estavam presos na Movitel foram liberados! +15% de velocidade.' },
        ]);
        break;

      case 'sudo':
        playSound('error');
        setHistory((prev) => [
          ...prev,
          { type: 'error', text: 'Acesso Negado: O Administrador Supremo (O Tio) não autoriza este comando.' },
          { type: 'output', text: 'Este incidente será reportado às autoridades do Xitique.' },
        ]);
        break;

      default:
        playSound('error');
        setHistory((prev) => [
          ...prev,
          { type: 'error', text: `Comando não reconhecido: "${trimmed}". Digite "help".` },
        ]);
        break;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      playSound('click');
      handleCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIndex = cmdIndex + 1 < cmdHistory.length ? cmdIndex + 1 : cmdIndex;
      setCmdIndex(nextIndex);
      setInput(cmdHistory[cmdHistory.length - 1 - nextIndex] || '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cmdIndex <= 0) {
        setCmdIndex(-1);
        setInput('');
      } else {
        const nextIndex = cmdIndex - 1;
        setCmdIndex(nextIndex);
        setInput(cmdHistory[cmdHistory.length - 1 - nextIndex] || '');
      }
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] font-mono text-xs p-2 overflow-hidden relative">
      
      {/* Matrix Stream Animation inside Terminal */}
      {isMatrixStreamActive && (
        <div className="absolute inset-0 bg-black z-40 flex flex-col items-center justify-center p-4 select-none overflow-hidden">
          <div className="text-xs text-[#00ff41] font-bold animate-pulse tracking-widest mb-2">
            [ FLUXO DIRETO DA MZN-MATRIX ATIVADO ]
          </div>
          <div className="w-full space-y-1 text-center font-mono text-[10px] text-[#00ff41] select-none opacity-80">
            <div>01001101 01011010 01001110 00101101 01001101</div>
            <div>11010010 10100101 00111010 11110000 01010101</div>
            <div>01001011 01010101 01010110 01001111 01001110</div>
            <div>01000001 00100000 01010101 01001110 01000001</div>
            <div>11110000 01010101 01001101 01011010 01001110</div>
            <div>01001111 01001110 01000001 00100000 01010101</div>
          </div>
          <div className="absolute bottom-2 text-[8px] text-[var(--text-muted)]">
            A descarregar os registradores... (5s)
          </div>
        </div>
      )}

      {/* Virus Overlay Simulation */}
      {isMambaActive && (
        <div className="absolute inset-0 bg-black/95 z-50 flex flex-col items-center justify-center p-4 text-center border-4 border-[var(--alert-color)] animate-pulse select-none">
          <pre className="text-[var(--alert-color)] text-[8px] sm:text-xs font-bold leading-none">
{`
   ____
  / . .\\
  \\  ---<  MAMBA NEGRA ATIVADA
   \\  /
 ___________/  /
<_____________/
`}
          </pre>
          <div className="text-base sm:text-lg font-extrabold text-[var(--alert-color)] mt-2 tracking-widest glitch-effect">
            SISTEMA INFECTADO PELO VÍRUS MAMBA
          </div>
          <div className="text-[10px] text-white mt-1 max-w-xs">
            Seus Cripto-Meticais estão sendo criptografados! Injetando veneno nos registradores da CPU...
          </div>
          <div className="mt-4 w-full max-w-xs bg-black border border-[var(--alert-color)] h-3 relative overflow-hidden">
            <div className="absolute top-0 left-0 bottom-0 bg-[var(--alert-color)] animate-[loadingGlitch_0.5s_infinite]" style={{ width: '75%' }}></div>
          </div>
          <div className="text-[9px] text-[var(--alert-color)] mt-2">
            Sobrecarga nos transistores em 88%...
          </div>
        </div>
      )}

      {/* Terminal Output */}
      <div className="flex-1 overflow-y-auto space-y-1 pr-1 select-text">
        {history.map((item, idx) => {
          let color = 'text-[var(--text-main)]';
          if (item.type === 'error') color = 'text-[var(--alert-color)] font-bold';
          if (item.type === 'success') color = 'text-[#00ff88] font-bold';
          if (item.type === 'input') color = 'text-[#ffffff] font-bold';

          return (
            <div key={idx} className={`${color} break-words whitespace-pre-wrap`}>
              {item.text}
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input Line */}
      <div className="flex items-center gap-1.5 border-t border-[var(--border-color)]/30 pt-1.5 mt-1">
        <span className="text-[var(--text-main)] font-bold animate-pulse">{'>'}</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoFocus
          className="flex-1 bg-transparent text-[var(--text-main)] outline-none border-none font-mono text-xs focus:ring-0 p-0"
          placeholder="Digite um comando (ex: help, vpn, operadoras, mpesa)..."
        />
      </div>
    </div>
  );
};
