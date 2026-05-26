import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { 
  Monitor, 
  Terminal, 
  FileText, 
  Globe, 
  Folder, 
  X, 
  Play 
} from 'lucide-react';

interface VirtualPcProps {
  addAchievement: (id: string) => void;
}

export const VirtualPc: React.FC<VirtualPcProps> = ({ addAchievement }) => {
  // Sub-OS Apps
  const [openSubApp, setOpenSubApp] = useState<'none' | 'browser' | 'notepad' | 'cmd' | 'explorer'>('none');
  
  // Browser state
  const [subUrl, setSubUrl] = useState<string>('http://noticias.mz');
  const [iframeMode, setIframeMode] = useState<boolean>(false);
  
  const newsDatabase: Record<string, { title: string; date: string; category: string; content: string }[]> = {
    'noticias.mz': [
      {
        title: 'EDM Anuncia Novo Roteamento de Subestações para Evitar "Mau Olhado" nas Linhas de Transmissão',
        date: 'Hoje, 11:30',
        category: 'Infraestrutura',
        content: 'Maputo — A Eletricidade de Moçambique (EDM) confirmou esta manhã que os recentes blecautes na zona sul não foram causados por falhas mecânicas, mas sim por intensas descargas de feitiçaria digital direcionadas aos cabos de alta tensão. Engenheiros da empresa, em coordenação com curandeiros de silício, estão a instalar relés de proteção espiritual em toda a rede da Matola.'
      },
      {
        title: 'Cotação do Cripto-Metical Atinge Máximos Históricos com a Saturação dos Cabos Seacom e EASSy',
        date: 'Hoje, 09:15',
        category: 'Economia',
        content: 'Beira — O mercado financeiro informal foi sacudido com a valorização meteórica do Cripto-Metical (cMZN). Analistas da praça apontam que o desvio de tráfego dos cabos submarinos para relés de satélite clandestinos gerou uma escassez artificial de pacotes, alavancando os ganhos das mineradoras baseadas no processador Z80.'
      },
      {
        title: 'INCM Alerta para o Uso Não Autorizado de Frequências de Micro-Ondas por Chapeiros',
        date: 'Ontem',
        category: 'Regulação',
        content: 'Nampula — O Instituto Nacional das Comunicações de Moçambique (INCM) emitiu um comunicado a advertir os motoristas de transportes públicos que o uso de amplificadores de rádio para furar os bloqueios de tráfego constitui uma infração grave. Foram confiscadas dezenas de antenas direcionais instaladas no teto das viaturas.'
      }
    ],
    'opais.co.mz': [
      {
        title: 'Banco de Moçambique Esclarece Integração de Gateways de Mobile Money com Redes P2P',
        date: 'Hoje, 10:20',
        category: 'Finanças',
        content: 'Maputo — O regulador financeiro central emitiu um laudo a clarificar que as transferências de saldos via M-Pesa e e-Mola que passam pela rede "Kuvona_SIM" estão sob encriptação de ponta a ponta. O objetivo é mitigar as duplas tarifações que têm afetado os cidadãos moçambicanos nas transações interprovinciais.'
      },
      {
        title: 'Cabo Submarino EASSy Sofre Intervenção de Mergulhadores Clandestinos na Costa de Xai-Xai',
        date: 'Ontem',
        category: 'Tecnologia',
        content: 'Inhambane — Pescadores avistaram embarcações não registadas a operar cabos de fibra óptica ao largo da costa de Xai-Xai. As autoridades desconfiam que o sinal esteja a ser retransmitido ilegalmente para bastidores de mineração montados em embarcações de alto-mar.'
      }
    ],
    'canalmoz.co.mz': [
      {
        title: 'Exclusivo: As Tabelas Ocultas do Orçamento e a Manutenção das Torres da Movitel no Norte',
        date: 'Hoje, 08:00',
        category: 'Política',
        content: 'Maputo — Documentos não encriptados obtidos a partir dos bastidores governamentais revelam que grande parte da dotação para a expansão digital foi investida na criação de redes secundárias auto-sustentáveis, imunes aos cortes gerais decretados pelo comando central.'
      }
    ],
    'verdade.co.mz': [
      {
        title: 'Cidadãos na Matola Criam "Xitique de Megabytes" para Combater o Estrangulamento das Operadoras',
        date: 'Hoje, 07:30',
        category: 'Sociedade',
        content: 'Matola — Perante o rápido esgotamento dos pacotes de internet móvel, jovens da zona industrial organizaram uma economia rotativa de largura de banda. Utilizando roteadores modificados, partilham acessos de alta velocidade com quem tem o saldo de dados zerado.'
      }
    ],
    'cartamozambique.com': [
      {
        title: 'Análise: A Ascensão das "Capivaras de Silício" e o Controlo dos Terminais de Pagamento',
        date: 'Ontem',
        category: 'Opinião',
        content: 'Maputo — O folclore digital moçambicano ganha contornos reais à medida que algoritmos baseados em IA assumem a gestão autónoma de redes públicas de Wi-Fi. O cidadão comum vê-se obrigado a jurar lealdade aos novos protocolos para evitar restrições de tráfego.'
      }
    ],
    'integritymagazine.co.mz': [
      {
        title: 'Investigação: Os Bastidores da Cadeia Central e as Burlas de Falsos Prémios de Viaturas',
        date: 'Hoje, 12:00',
        category: 'Justiça',
        content: 'Machava — Um rastreamento avançado de frequências de rádio permitiu identificar que as chamadas que simulam prémios de viaturas e falsas atualizações do M-Pesa têm origem no pavilhão principal. O Ministério Público promete uma varredura nas celas.'
      }
    ],
    'evidencia.co.mz': [
      {
        title: 'Tensão na Av. 24 de Julho: O Tráfego dos Chapas 2000 e a Cobrança Digital de Portagens',
        date: 'Ontem',
        category: 'Transportes',
        content: 'Maputo — O espaço aéreo da capital regista um fluxo intenso de transportes levitando acima da velocidade do som. A autoridade de viação instalou pórticos a laser que ejetam automaticamente as multas para os dispositivos móveis dos pilotos.'
      }
    ],
    'jornaldomingo.mz': [
      {
        title: 'Cultura: O Renascimento do Processador Zilog Z80 nas Rigs de Mineração Caseiras',
        date: 'Domingo',
        category: 'Cultura',
        content: 'Maputo — Enquanto o mundo persegue a computação quântica, a juventude moçambicana redescobre a robustez dos processadores vintage. Arrefecidos com ventoinhas industriais e cerveja 2M, estes chips provam ser a espinha dorsal da resistência digital.'
      }
    ],
    'clubedemocambique.com': [
      {
        title: 'Investimento Estrangeiro Flui para a Criação de Data Centers Subterrâneos em Maputo',
        date: 'Hoje, 13:45',
        category: 'Negócios',
        content: 'Maputo — A estabilidade conferida pelo "DeepMetical Protocol" tem atraído fundos de capital de risco focados em infraestrutura imune a intempéries espaciais. As novas instalações prometem latência inferior a 4 milissegundos para o tráfego P2P.'
      }
    ]
  };

  const [browserContent, setBrowserContent] = useState<{ title: string; date: string; category: string; content: string }[]>(
    newsDatabase['noticias.mz']
  );

  // Notepad state
  const [notepadText, setNotepadText] = useState<string>(
    'ANOTAÇÕES DA MÁQUINA VIRTUAL\n\n1. O IP do servidor de testes é 127.0.0.1\n2. Para quebrar a senha do banco, use o código do P2P Syndicate.\n3. Não esquecer de pagar o Xitique.'
  );

  // CMD state
  const [cmdHistory, setCmdHistory] = useState<string[]>([
    'Microsoft(R) Windows DOS [Versão Clandestina 98]',
    'C:\\KUVONA_VPC> Digite "help" para ver as rotinas emuladas.'
  ]);
  const [cmdInput, setCmdInput] = useState<string>('');

  const handleSubNavigate = (url: string) => {
    playSound('click');
    const cleanUrl = url.trim().toLowerCase();
    setSubUrl(cleanUrl);

    // Identifica se o URL corresponde a algum dos nossos portais mapeados
    let matchedDomain = null;
    for (const domain of Object.keys(newsDatabase)) {
      if (cleanUrl.includes(domain)) {
        matchedDomain = domain;
        break;
      }
    }

    if (matchedDomain) {
      setIframeMode(false);
      setBrowserContent(newsDatabase[matchedDomain]);
    } else {
      // Se for um URL externo não mapeado, ativa o modo de navegação física direta via iframe
      setIframeMode(true);
    }
  };

  const handleCmdSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = cmdInput.trim();
    if (!clean) return;

    playSound('click');
    setCmdHistory(prev => [...prev, `C:\\KUVONA_VPC> ${clean}`]);
    setCmdInput('');

    const parts = clean.split(' ');
    const cmd = parts[0].toLowerCase();

    if (cmd === 'help') {
      setCmdHistory(prev => [
        ...prev,
        'Comandos Internos do Virtual PC:',
        '  dir      - Lista os arquivos do disco rígido virtual',
        '  ver      - Exibe a versão do kernel emulado',
        '  format   - Tenta formatar a unidade C:',
        '  install  - Instala pacotes do repositório (ex: install mamba)'
      ]);
    } else if (cmd === 'dir') {
      setCmdHistory(prev => [
        ...prev,
        ' O volume na unidade C é KUVONA_VPC',
        ' O Número de Série do Volume é 0x4B55-564F',
        '',
        ' Pasta de C:\\KUVONA_VPC',
        '',
        ' 12/05/2026  10:00    <DIR>          .',
        ' 12/05/2026  10:00    <DIR>          ..',
        ' 12/05/2026  10:05             1.024 CONFIG.SYS',
        ' 12/05/2026  10:12               512 AUTOEXEC.BAT',
        ' 12/05/2026  11:00            15.400 MAMBA_SCANNER.EXE',
        '               3 arquivo(s)         16.936 bytes',
        '               2 pasta(s)   1.024.000.000 bytes livres'
      ]);
    } else if (cmd === 'ver') {
      setCmdHistory(prev => [...prev, 'Kuvona Virtual DOS v1.0.4 - Compilação Limpa']);
    } else if (cmd === 'format') {
      playSound('error');
      setCmdHistory(prev => [
        ...prev,
        'AVISO: Todos os dados na unidade C: serão perdidos!',
        'Formatando cilindros...',
        'Acesso Negado: O hipervisor bloqueou a destruição da imagem base.'
      ]);
    } else if (cmd === 'install') {
      const pkg = parts[1];
      if (!pkg) {
        setCmdHistory(prev => [...prev, 'Erro: Especifique o pacote. Exemplo: install mamba']);
      } else {
        playSound('success');
        addAchievement('virtual_pc_master');
        setCmdHistory(prev => [
          ...prev,
          `Baixando o pacote "${pkg}" dos relés locais...`,
          `Descompactando binários...`,
          `✓ Sucesso: O pacote "${pkg}" foi instalado no Virtual PC com perfeição!`
        ]);
      }
    } else {
      playSound('error');
      setCmdHistory(prev => [...prev, `Comando ou nome de arquivo não reconhecido: "${clean}".`]);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-[#004e98] text-white select-none relative overflow-hidden font-sans">
      
      {/* Sub-OS Desktop Area */}
      <div className="flex-1 p-4 flex flex-col gap-4 items-start relative z-0">
        
        {/* Shortcut 1 */}
        <button
          onClick={() => { playSound('click'); setOpenSubApp('browser'); }}
          className="flex flex-col items-center gap-1 p-2 rounded hover:bg-white/10 transition-colors cursor-pointer w-20 text-center"
        >
          <Globe size={32} className="text-[#00ffcc]" />
          <span className="text-[10px] font-bold leading-tight text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]">
            Navegador Moz
          </span>
        </button>

        {/* Shortcut 2 */}
        <button
          onClick={() => { playSound('click'); setOpenSubApp('notepad'); }}
          className="flex flex-col items-center gap-1 p-2 rounded hover:bg-white/10 transition-colors cursor-pointer w-20 text-center"
        >
          <FileText size={32} className="text-[#ffcc00]" />
          <span className="text-[10px] font-bold leading-tight text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]">
            Bloco de Notas
          </span>
        </button>

        {/* Shortcut 3 */}
        <button
          onClick={() => { playSound('click'); setOpenSubApp('cmd'); }}
          className="flex flex-col items-center gap-1 p-2 rounded hover:bg-white/10 transition-colors cursor-pointer w-20 text-center"
        >
          <Terminal size={32} className="text-[#ff00ff]" />
          <span className="text-[10px] font-bold leading-tight text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]">
            Prompt DOS
          </span>
        </button>

        {/* Shortcut 4 */}
        <button
          onClick={() => { playSound('click'); setOpenSubApp('explorer'); }}
          className="flex flex-col items-center gap-1 p-2 rounded hover:bg-white/10 transition-colors cursor-pointer w-20 text-center"
        >
          <Folder size={32} className="text-[#ffcc00]" />
          <span className="text-[10px] font-bold leading-tight text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]">
            Explorador
          </span>
        </button>

        {/* Background Watermark inside Virtual PC */}
        <div className="absolute right-4 bottom-4 text-right opacity-20 pointer-events-none">
          <Monitor size={72} className="ml-auto mb-1 text-white" />
          <div className="text-xs font-bold tracking-widest font-mono">KUVONA_VIRTUAL_PC</div>
          <div className="text-[9px]">Sub-OS Clandestino v1.0</div>
        </div>

      </div>

      {/* SUB-OS WINDOWS */}

      {/* 1. Sub Browser */}
      {openSubApp === 'browser' && (
        <div className="absolute inset-4 bg-[#eceff1] text-black border-2 border-[#37474f] flex flex-col z-10 shadow-2xl">
          <div className="bg-[#37474f] text-white px-2 py-1 flex items-center justify-between text-xs font-bold">
            <span className="flex items-center gap-1">
              <Globe size={12} className="text-[#00ffcc]" /> Navegador de Internet do Virtual PC
            </span>
            <button onClick={() => setOpenSubApp('none')} className="hover:bg-red-500 px-1 rounded">
              <X size={12} />
            </button>
          </div>

          <div className="bg-[#cfd8dc] p-1 border-b border-[#b0bec5] flex items-center gap-1">
            <input
              type="text"
              value={subUrl}
              onChange={(e) => setSubUrl(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubNavigate(subUrl)}
              className="flex-1 bg-white border border-[#90a4ae] px-2 py-0.5 text-xs outline-none font-mono text-[#004e98]"
            />
            <button
              onClick={() => handleSubNavigate(subUrl)}
              className="px-2 py-0.5 bg-[#37474f] hover:bg-[#263238] text-white text-xs font-bold rounded transition-colors"
            >
              Ir
            </button>
          </div>

          {/* Bookmarks Bar */}
          <div className="bg-[#eceff1] px-2 py-1 border-b border-[#cfd8dc] flex items-center gap-2 overflow-x-auto text-[10px] text-gray-700 select-none">
            <span className="font-bold text-[#37474f] shrink-0">Favoritos:</span>
            {[
              { label: 'Notícias', url: 'http://noticias.mz' },
              { label: 'O País', url: 'http://opais.co.mz' },
              { label: 'Canal Moz', url: 'http://canalmoz.co.mz' },
              { label: 'A Verdade', url: 'http://verdade.co.mz' },
              { label: 'Carta Moz', url: 'http://cartamozambique.com' },
              { label: 'Integrity', url: 'http://integritymagazine.co.mz' },
              { label: 'Evidência', url: 'http://evidencia.co.mz' }
            ].map((fav) => (
              <button
                key={fav.label}
                onClick={() => handleSubNavigate(fav.url)}
                className="hover:underline hover:text-[#004e98] shrink-0 cursor-pointer"
              >
                {fav.label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-hidden relative bg-white flex flex-col">
            {iframeMode ? (
              /* Physical web gateway iframe */
              <div className="flex-1 w-full h-full relative">
                <div className="bg-[#fff9c4] text-[#f57f17] p-1 text-[9px] text-center border-b border-[#fff59d]">
                  Navegação Externa Ativa. Alguns sites proíbem a exibição embutida por segurança de cabeçalho.
                </div>
                <iframe
                  title="external-view"
                  src={subUrl.startsWith('http') ? subUrl : `https://${subUrl}`}
                  sandbox="allow-scripts allow-same-origin"
                  className="w-full h-full border-none"
                />
              </div>
            ) : (
              /* Rich Curated News Reports Renderer */
              <div className="flex-1 p-3 overflow-y-auto space-y-4">
                <div className="border-b border-gray-200 pb-1 flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[#004e98] uppercase tracking-wide">
                    {subUrl.replace('http://', '').replace('https://', '')}
                  </span>
                  <span className="text-[9px] text-gray-500 font-mono">
                    Sintonizado via Relé Local
                  </span>
                </div>

                {browserContent.map((news, idx) => (
                  <div key={idx} className="bg-gray-50 p-2.5 rounded border-l-2 border-[#004e98]">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[9px] bg-[#004e98] text-white px-1.5 py-0.2 rounded font-bold uppercase">
                        {news.category}
                      </span>
                      <span className="text-[8px] text-gray-500 font-mono">
                        {news.date}
                      </span>
                    </div>

                    <h2 className="text-xs font-bold text-gray-900 mb-1.5 leading-snug">
                      {news.title}
                    </h2>

                    <p className="text-[11px] text-gray-700 leading-relaxed font-sans">
                      {news.content}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. Sub Notepad */}
      {openSubApp === 'notepad' && (
        <div className="absolute inset-4 bg-white text-black border-2 border-[#37474f] flex flex-col z-10 shadow-2xl">
          <div className="bg-[#37474f] text-white px-2 py-1 flex items-center justify-between text-xs font-bold">
            <span className="flex items-center gap-1">
              <FileText size={12} className="text-[#ffcc00]" /> Bloco de Notas - Sem Título
            </span>
            <button onClick={() => setOpenSubApp('none')} className="hover:bg-red-500 px-1 rounded">
              <X size={12} />
            </button>
          </div>

          <div className="bg-[#eceff1] px-2 py-0.5 border-b border-[#cfd8dc] text-[10px] text-gray-600 flex gap-2">
            <span className="cursor-pointer hover:text-black">Arquivo</span>
            <span className="cursor-pointer hover:text-black">Editar</span>
            <span className="cursor-pointer hover:text-black">Formatar</span>
          </div>

          <textarea
            value={notepadText}
            onChange={(e) => setNotepadText(e.target.value)}
            spellCheck={false}
            className="flex-1 p-2 text-xs font-mono outline-none resize-none bg-white text-black"
          />
        </div>
      )}

      {/* 3. Sub CMD */}
      {openSubApp === 'cmd' && (
        <div className="absolute inset-4 bg-black text-[#00ff41] border-2 border-[#37474f] flex flex-col z-10 shadow-2xl font-mono">
          <div className="bg-[#37474f] text-white px-2 py-1 flex items-center justify-between text-xs font-bold font-sans">
            <span className="flex items-center gap-1">
              <Terminal size={12} className="text-[#ff00ff]" /> Prompt de Comando do Virtual PC
            </span>
            <button onClick={() => setOpenSubApp('none')} className="hover:bg-red-500 px-1 rounded">
              <X size={12} />
            </button>
          </div>

          <div className="flex-1 p-2 overflow-y-auto text-xs space-y-1 select-text">
            {cmdHistory.map((line, idx) => (
              <div key={idx} className="whitespace-pre-wrap">{line}</div>
            ))}
          </div>

          <form onSubmit={handleCmdSubmit} className="border-t border-gray-800 p-1 flex items-center gap-1">
            <span className="text-xs text-[#00ff41]">C:\KUVONA_VPC&gt;</span>
            <input
              type="text"
              value={cmdInput}
              onChange={(e) => setCmdInput(e.target.value)}
              autoFocus
              className="flex-1 bg-transparent text-[#00ff41] outline-none border-none text-xs p-0"
            />
          </form>
        </div>
      )}

      {/* 4. Sub Explorer */}
      {openSubApp === 'explorer' && (
        <div className="absolute inset-4 bg-[#eceff1] text-black border-2 border-[#37474f] flex flex-col z-10 shadow-2xl">
          <div className="bg-[#37474f] text-white px-2 py-1 flex items-center justify-between text-xs font-bold">
            <span className="flex items-center gap-1">
              <Folder size={12} className="text-[#ffcc00]" /> Explorador de Arquivos do Virtual PC
            </span>
            <button onClick={() => setOpenSubApp('none')} className="hover:bg-red-500 px-1 rounded">
              <X size={12} />
            </button>
          </div>

          <div className="bg-[#cfd8dc] px-2 py-1 text-xs font-bold text-gray-700">
            C:\KUVONA_VPC\Sistema
          </div>

          <div className="flex-1 p-2 bg-white overflow-y-auto grid grid-cols-3 gap-2 content-start">
            
            <div className="p-2 border rounded hover:bg-gray-100 flex flex-col items-center text-center cursor-pointer">
              <Folder size={24} className="text-[#ffcc00]" />
              <span className="text-[10px] mt-1 font-bold">Drivers</span>
            </div>

            <div className="p-2 border rounded hover:bg-gray-100 flex flex-col items-center text-center cursor-pointer">
              <Folder size={24} className="text-[#ffcc00]" />
              <span className="text-[10px] mt-1 font-bold">Spool</span>
            </div>

            <div className="p-2 border rounded hover:bg-gray-100 flex flex-col items-center text-center cursor-pointer">
              <FileText size={24} className="text-gray-500" />
              <span className="text-[10px] mt-1 truncate max-w-full">boot.ini</span>
            </div>

            <div className="p-2 border rounded hover:bg-gray-100 flex flex-col items-center text-center cursor-pointer">
              <Play size={24} className="text-green-600" />
              <span className="text-[10px] mt-1 truncate max-w-full font-bold">MAMBA.EXE</span>
            </div>

          </div>
        </div>
      )}

      {/* Sub-OS Taskbar */}
      <div className="h-8 bg-[#cfd8dc] border-t-2 border-white flex items-center justify-between px-1.5 z-20 text-black">
        
        <div className="flex items-center gap-1">
          {/* Internal Start Button */}
          <button
            onClick={() => {
              playSound('click');
              alert("Menu Iniciar Interno: Todas as sub-rotinas estão ativas no desktop!");
            }}
            className="px-2.5 h-6 bg-[#37474f] text-white font-bold text-xs rounded-sm flex items-center gap-1 hover:bg-[#263238] transition-colors shadow"
          >
            <Monitor size={12} className="text-[#00ffcc]" />
            <span>Iniciar</span>
          </button>

          {/* Active Sub-App Tab */}
          {openSubApp !== 'none' && (
            <div className="px-2 h-6 bg-white border border-gray-400 text-[10px] font-bold flex items-center gap-1 rounded-sm shadow-inner">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="uppercase">{openSubApp}</span>
            </div>
          )}
        </div>

        {/* Sub System Clock */}
        <div className="px-2 h-6 bg-[#b0bec5] border border-gray-400 text-[10px] font-bold font-mono flex items-center shadow-inner">
          12:00 PM
        </div>

      </div>

    </div>
  );
};
