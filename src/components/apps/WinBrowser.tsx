import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { notify } from '../../utils/notify';
import { 
  Globe, 
  ArrowLeft, 
  ArrowRight, 
  RotateCw, 
  ShieldAlert, 
  ExternalLink,
  Layers
} from 'lucide-react';

export const WinBrowser: React.FC = () => {
  const [inputUrl, setInputUrl] = useState<string>('https://example.com');
  const [activeUrl, setActiveUrl] = useState<string>('https://example.com');
  const [history, setHistory] = useState<string[]>(['https://example.com']);
  const [historyIdx, setHistoryIdx] = useState<number>(0);
  const [isBlocked, setIsBlocked] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Lista de sites conhecidos que aplicam cabeçalhos X-Frame-Options ou CSP restritos
  const strictlyBlockedDomains = [
    'google.com',
    'facebook.com',
    'instagram.com',
    'twitter.com',
    'x.com',
    'linkedin.com',
    'github.com',
    'tiktok.com',
    'whatsapp.com',
    'youtube.com'
  ];

  const handleNavigate = (urlToLoad: string) => {
    playSound('click');
    let cleanUrl = urlToLoad.trim();
    
    if (!cleanUrl) return;
    if (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://')) {
      cleanUrl = `https://${cleanUrl}`;
    }

    setInputUrl(cleanUrl);
    setIsLoading(true);

    // Valida se o domínio pertence a plataformas que proíbem iframes
    const isDomainBlocked = strictlyBlockedDomains.some(domain => cleanUrl.toLowerCase().includes(domain));

    setTimeout(() => {
      setIsLoading(false);
      if (isDomainBlocked) {
        playSound('error');
        setIsBlocked(true);
        notify(`O servidor "${cleanUrl}" recusou a ligação embutida por razões de segurança (X-Frame-Options).`, 'error', 'CONEXÃO REJEITADA');
      } else {
        playSound('success');
        setIsBlocked(false);
        setActiveUrl(cleanUrl);
        
        // Atualiza histórico
        const nextHistory = history.slice(0, historyIdx + 1);
        nextHistory.push(cleanUrl);
        setHistory(nextHistory);
        setHistoryIdx(nextHistory.length - 1);
      }
    }, 600);
  };

  const handleBack = () => {
    if (historyIdx > 0) {
      playSound('click');
      const prevIdx = historyIdx - 1;
      setHistoryIdx(prevIdx);
      const prevUrl = history[prevIdx];
      setInputUrl(prevUrl);
      setActiveUrl(prevUrl);
      setIsBlocked(false);
    }
  };

  const handleForward = () => {
    if (historyIdx < history.length - 1) {
      playSound('click');
      const nextIdx = historyIdx + 1;
      setHistoryIdx(nextIdx);
      const nextUrl = history[nextIdx];
      setInputUrl(nextUrl);
      setActiveUrl(nextUrl);
      setIsBlocked(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-[#eceff1] text-black select-none font-sans relative">
      
      {/* Browser Chrome Toolbar */}
      <div className="bg-[#37474f] text-white p-2 flex flex-col gap-1.5 border-b border-[#263238]">
        
        {/* Top Info Header */}
        <div className="flex items-center justify-between text-xs font-bold px-1">
          <span className="flex items-center gap-1.5 text-[#00ffcc]">
            <Globe size={14} />
            <span>KUVONA INTERNET BROWSER v4.1</span>
          </span>
          <span className="text-[9px] text-[#b0bec5] font-mono">
            ENGINE: SECURE_IFRAME_SANDBOX
          </span>
        </div>

        {/* Address Bar Row */}
        <div className="flex items-center gap-1">
          
          <button 
            onClick={handleBack}
            disabled={historyIdx <= 0}
            className="p-1 rounded bg-[#263238] hover:bg-[#1a232e] text-white disabled:opacity-30 transition-colors"
            title="Recuar"
          >
            <ArrowLeft size={14} />
          </button>

          <button 
            onClick={handleForward}
            disabled={historyIdx >= history.length - 1}
            className="p-1 rounded bg-[#263238] hover:bg-[#1a232e] text-white disabled:opacity-30 transition-colors"
            title="Avançar"
          >
            <ArrowRight size={14} />
          </button>

          <button 
            onClick={() => handleNavigate(inputUrl)}
            className="p-1 rounded bg-[#263238] hover:bg-[#1a232e] text-white transition-colors"
            title="Recarregar"
          >
            <RotateCw size={14} className={isLoading ? "animate-spin" : ""} />
          </button>

          <input
            type="text"
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleNavigate(inputUrl)}
            placeholder="Digite uma URL para navegar..."
            spellCheck={false}
            className="flex-1 bg-white text-black text-xs px-2 py-1 outline-none border border-[#263238] rounded-sm font-mono"
          />

          <button
            onClick={() => handleNavigate(inputUrl)}
            className="px-3 py-1 bg-[#00ffcc] hover:bg-[#33ffdb] text-black font-extrabold text-xs rounded-sm transition-colors"
          >
            Navegar
          </button>

        </div>

      </div>

      {/* Suggested Bookmarks / Compatible Documentation shortcuts */}
      <div className="bg-[#cfd8dc] px-3 py-1 border-b border-[#b0bec5] flex items-center gap-3 overflow-x-auto text-[10px] text-gray-800">
        <span className="font-bold text-[#263238] shrink-0">Rotas Compatíveis:</span>
        {[
          { label: 'Example.com', url: 'https://example.com' },
          { label: 'Documentação da API', url: 'https://xposedornot.com' },
          { label: 'Portal Open-Source', url: 'https://kali.org' },
          { label: 'Wireshark Info', url: 'https://wireshark.org' }
        ].map(link => (
          <button
            key={link.label}
            onClick={() => handleNavigate(link.url)}
            className="hover:underline hover:text-[#004e98] shrink-0 font-medium"
          >
            {link.label}
          </button>
        ))}
      </div>

      {/* Main Render Viewport */}
      <div className="flex-1 bg-white relative overflow-hidden flex flex-col">
        
        {isBlocked ? (
          /* Custom System Safety Error Page simulating X-Frame-Options constraints */
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-[#1a0000] text-white animate-in fade-in duration-150">
            <div className="w-16 h-16 bg-[#ff3333]/10 border-2 border-[#ff3333] rounded-full flex items-center justify-center text-[#ff3333] mb-4 animate-pulse">
              <ShieldAlert size={36} />
            </div>

            <h2 className="text-sm font-extrabold text-[#ff3333] tracking-wide mb-1">
              CONEXÃO REJEITADA PELO SERVIDOR DE DESTINO
            </h2>
            
            <div className="text-xs font-mono text-gray-400 mb-4">
              CABEÇALHO DE SEGURANÇA DETECTADO: <strong className="text-white">X-Frame-Options / CSP</strong>
            </div>

            <p className="text-xs text-gray-300 max-w-md leading-relaxed mb-6">
              Muitos sites modernos, como o <strong>Google, Facebook ou Instagram</strong>, impedem a emulação nativa embutida para mitigar o risco de sequestro de cliques (<em>Clickjacking</em>). A infraestrutura de destino recusou o encapsulamento.
            </p>

            <div className="flex flex-col gap-2 w-full max-w-xs">
              <a
                href={inputUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSound('success')}
                className="py-2 px-4 bg-[#ff3333] hover:bg-[#ff0000] text-black font-extrabold text-xs tracking-wider transition-colors inline-flex items-center justify-center gap-1.5"
              >
                <span>ABRIR ESTA ROTA NUMA NOVA ABA</span>
                <ExternalLink size={12} />
              </a>

              <button
                onClick={() => handleNavigate('https://example.com')}
                className="py-1.5 px-4 bg-transparent hover:bg-white/5 border border-gray-600 text-gray-400 hover:text-white text-xs font-bold transition-colors"
              >
                Voltar à Rota Inicial Segura
              </button>
            </div>
          </div>
        ) : (
          /* Real Embedded HTML5 Iframe */
          <iframe
            title="internal-web-view"
            src={activeUrl}
            sandbox="allow-scripts allow-same-origin"
            className="w-full h-full border-none flex-1"
          />
        )}

      </div>

      {/* Footer Status Bar */}
      <div className="h-5 bg-[#37474f] border-t border-[#263238] px-2 flex items-center justify-between text-[9px] text-white">
        <span className="flex items-center gap-1 text-[#00ffcc]">
          <Layers size={9} />
          <span>ESTADO DA PÁGINA: {isBlocked ? 'BLOQUEADA' : 'EMULADA COM SUCESSO'}</span>
        </span>
        <span className="truncate max-w-[200px] text-gray-400">
          ALVO: {activeUrl}
        </span>
      </div>

    </div>
  );
};
