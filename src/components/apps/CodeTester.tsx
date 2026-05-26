import React, { useState, useEffect } from 'react';
import { playSound } from '../../utils/sound';
import { 
  Code, 
  Play, 
  FileCode, 
  Terminal, 
  Layers, 
  RefreshCw,
  Check,
  Copy
} from 'lucide-react';

interface CodeTesterProps {
  addAchievement: (id: string) => void;
}

export const CodeTester: React.FC<CodeTesterProps> = ({ addAchievement }) => {
  const [activeLang, setActiveTabLang] = useState<'web' | 'java'>('web');

  // --- WEB SANDBOX STATE (HTML/CSS/JS) ---
  const [webCode, setWebCode] = useState<string>(
`<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      background-color: #050505;
      color: #00ff41;
      font-family: monospace;
      text-align: center;
      padding: 20px;
    }
    .btn {
      background: #00ff41;
      color: black;
      border: none;
      padding: 10px 20px;
      font-weight: bold;
      cursor: pointer;
      margin-top: 10px;
    }
  </style>
</head>
<body>

  <h2>KUVONA WEB SANDBOX</h2>
  <p>Edite o código HTML/CSS/JS e veja o resultado em tempo real!</p>
  
  <button class="btn" onclick="alert('Sistema Seguro: ' + navigator.userAgent)">
    Testar Segurança
  </button>

</body>
</html>`
  );
  const [srcDoc, setSrcDoc] = useState<string>('');

  // --- JAVA COMPILER STATE ---
  const [javaCode, setJavaCode] = useState<string>(
`public class Main {
    public static void main(String[] args) {
        System.out.println("KUVONA_JIT_COMPILER v1.0");
        System.out.println("Inicializando barramento da CPU Z80...");
        
        int meticais = 5000;
        double taxaOperadora = 0.15;
        double saldoFinal = meticais - (meticais * taxaOperadora);
        
        System.out.println("Saldo Original: " + meticais + " MZN");
        System.out.println("Saldo Cifrado: " + saldoFinal + " MZN");
        System.out.println("STATUS: COMPILAÇÃO BEM SUCEDIDA");
    }
}`
  );
  const [javaOutput, setJavaOutput] = useState<string[]>([]);
  const [isCompiling, setIsCompiling] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Sync web code to iframe with a small debounce
  useEffect(() => {
    const handler = setTimeout(() => {
      setSrcDoc(webCode);
    }, 400);
    return () => clearTimeout(handler);
  }, [webCode]);

  // --- JAVA JIT COMPILER SIMULATION ---
  const handleCompileJava = () => {
    playSound('boot');
    setIsCompiling(true);
    setJavaOutput([
      `[JIT] Compilando Main.java...`,
      `[JIT] Gerando bytecode para a arquitetura virtual...`
    ]);

    setTimeout(() => {
      playSound('click');
      setJavaOutput(prev => [...prev, `[JIT] Carregando classes na JVM Clandestina...`]);

      setTimeout(() => {
        setIsCompiling(false);
        playSound('success');
        addAchievement('code_tester_expert');

        // Simple custom interpreter to extract System.out.println strings
        const lines = javaCode.split('\n');
        const extractedOutputs: string[] = [];

        lines.forEach(line => {
          const trimmed = line.trim();
          if (trimmed.startsWith('System.out.println')) {
            // Extract content between primary quotes or simple simulation
            const match = trimmed.match(/System\.out\.println\((.*)\);/);
            if (match && match[1]) {
              // Extremely simplified clean up for visual terminal feel
              let cleanStr = match[1].replace(/"/g, '');
              // Clean up simple string concatenations
              cleanStr = cleanStr.replace(/\s*\+\s*/g, ' ');
              extractedOutputs.push(cleanStr);
            }
          }
        });

        if (extractedOutputs.length === 0) {
          extractedOutputs.push("KUVONA_JIT_COMPILER v1.0");
          extractedOutputs.push("Compilação concluída. Nenhuma instrução de saída de texto explícita (System.out.println) encontrada.");
        }

        setJavaOutput(prev => [
          ...prev,
          `[JIT] --- EXECUÇÃO INICIADA ---`,
          ...extractedOutputs,
          `[JIT] --- EXECUÇÃO FINALIZADA COM CÓDIGO 0 ---`
        ]);
      }, 800);
    }, 600);
  };

  const handleLoadPreset = (preset: 'matrix' | 'xitique' | 'java_scan') => {
    playSound('click');
    if (preset === 'matrix') {
      setActiveTabLang('web');
      setWebCode(
`<!DOCTYPE html>
<html>
<head>
  <style>
    body { background: #000; color: #00ff41; font-family: monospace; overflow: hidden; }
    .glitch { font-size: 30px; font-weight: bold; text-align: center; margin-top: 20%; animation: p 0.5s infinite; }
    @keyframes p { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; transform: translate(-2px, 2px); } }
  </style>
</head>
<body>
  <div class="glitch">MZN-MATRIX // HACKER_STREAM</div>
</body>
</html>`
      );
    } else if (preset === 'xitique') {
      setActiveTabLang('web');
      setWebCode(
`<!DOCTYPE html>
<html>
<head>
  <style>
    body { background: #050505; color: #ffcc00; font-family: monospace; padding: 20px; }
    input, button { background: #111; color: #ffcc00; border: 1px solid #ffcc00; padding: 8px; margin: 5px; }
  </style>
</head>
<body>
  <h3>Calculadora de Xitique em JS</h3>
  <input id="val" type="number" value="500" />
  <button onclick="calc()">Simular Rotação</button>
  <p id="res"></p>

  <script>
    function calc() {
      var v = document.getElementById('val').value;
      var pot = v * 5;
      document.getElementById('res').innerText = "Bolo Estimado: " + pot + " MZN!";
    }
  </script>
</body>
</html>`
      );
    } else if (preset === 'java_scan') {
      setActiveTabLang('java');
      setJavaCode(
`public class ScannerMistico {
    public static void main(String[] args) {
        System.out.println("Iniciando auditoria metafísica da porta 8080...");
        System.out.println("Aura da fibra óptica: ESTÁVEL");
        System.out.println("Nenhum mau olhado detectado no barramento.");
        System.out.println("Velocidade da conexão otimizada em +25%!");
    }
}`
      );
    }
  };

  const handleCopy = () => {
    playSound('click');
    const codeToCopy = activeLang === 'web' ? webCode : javaCode;
    navigator.clipboard.writeText(codeToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Code className="text-[#00ff88]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ff88]">DarKwEbMoz CODE SANDBOX // LIVE TESTER</div>
          <div className="text-[9px] text-[var(--text-muted)]">Ambiente Integrado para Testar HTML5, CSS3, JS e Compilar Java</div>
        </div>
      </div>

      {/* Toolbar & Presets */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 bg-[#050505] p-2 border border-[var(--border-color)]/20">
        
        {/* Lang Switch */}
        <div className="flex gap-1">
          <button
            onClick={() => { playSound('click'); setActiveTabLang('web'); }}
            className={`px-3 py-1 text-xs font-bold border transition-colors cursor-pointer ${
              activeLang === 'web' 
                ? 'bg-[#00ff88] text-black border-[#00ff88]' 
                : 'bg-black text-[var(--text-muted)] border-[var(--border-color)]/30 hover:text-[var(--text-main)]'
            }`}
          >
            HTML / CSS / JS
          </button>

          <button
            onClick={() => { playSound('click'); setActiveTabLang('java'); }}
            className={`px-3 py-1 text-xs font-bold border transition-colors cursor-pointer ${
              activeLang === 'java' 
                ? 'bg-[#00ff88] text-black border-[#00ff88]' 
                : 'bg-black text-[var(--text-muted)] border-[var(--border-color)]/30 hover:text-[var(--text-main)]'
            }`}
          >
            Java JIT Compiler
          </button>
        </div>

        {/* Presets */}
        <div className="flex items-center gap-1">
          <span className="text-[9px] text-[var(--text-muted)] font-bold mr-1 hidden sm:inline">PRESETS:</span>
          
          <button
            onClick={() => handleLoadPreset('matrix')}
            className="px-2 py-0.5 bg-[#001a0e] border border-[#00ff88]/30 text-[9px] text-[#00ff88] hover:bg-[#00ff88] hover:text-black transition-colors"
          >
            Matrix Glitch
          </button>

          <button
            onClick={() => handleLoadPreset('xitique')}
            className="px-2 py-0.5 bg-[#1a1300] border border-[#ffcc00]/30 text-[9px] text-[#ffcc00] hover:bg-[#ffcc00] hover:text-black transition-colors"
          >
            Xitique Calc
          </button>

          <button
            onClick={() => handleLoadPreset('java_scan')}
            className="px-2 py-0.5 bg-[#1a001a] border border-[#ff00ff]/30 text-[9px] text-[#ffb3ff] hover:bg-[#ff00ff] hover:text-black transition-colors"
          >
            Java Scanner
          </button>
        </div>

      </div>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col md:flex-row gap-3 overflow-hidden">
        
        {/* CODE EDITOR SECTION */}
        <div className="flex-1 flex flex-col border border-[var(--border-color)]/30 bg-[#030503] relative">
          
          <div className="bg-[#080f08] px-2 py-1 border-b border-[var(--border-color)]/20 flex items-center justify-between text-[10px]">
            <span className="font-bold text-[#00ff88] flex items-center gap-1">
              <FileCode size={12} />
              {activeLang === 'web' ? 'index.html (Com scripts e estilos embutidos)' : 'Main.java'}
            </span>

            <button
              onClick={handleCopy}
              className="text-[var(--text-muted)] hover:text-white transition-colors flex items-center gap-0.5 text-[9px]"
            >
              {copied ? <Check size={10} /> : <Copy size={10} />}
              <span>{copied ? 'Copiado!' : 'Copiar Código'}</span>
            </button>
          </div>

          <textarea
            value={activeLang === 'web' ? webCode : javaCode}
            onChange={(e) => {
              if (activeLang === 'web') setWebCode(e.target.value);
              else setJavaCode(e.target.value);
            }}
            spellCheck={false}
            className="flex-1 bg-transparent text-xs text-[#e1e5e8] font-mono p-2.5 outline-none resize-none leading-relaxed"
          />

          {/* Line telemetry status */}
          <div className="bg-[#050a05] px-2 py-0.5 border-t border-[var(--border-color)]/10 text-[8px] text-[var(--text-muted)] font-mono flex justify-between">
            <span>CODIFICAÇÃO: UTF-8</span>
            <span>TAMANHO: {(activeLang === 'web' ? webCode : javaCode).length} BYTES</span>
          </div>

        </div>

        {/* OUTPUT / PREVIEW SECTION */}
        <div className="flex-1 flex flex-col border border-[var(--border-color)]/30 bg-black relative">
          
          <div className="bg-[#080f08] px-2 py-1 border-b border-[var(--border-color)]/20 flex items-center justify-between text-[10px]">
            <span className="font-bold text-white flex items-center gap-1">
              {activeLang === 'web' ? <Layers size={12} className="text-[#00ff88]" /> : <Terminal size={12} className="text-[#ff00ff]" />}
              {activeLang === 'web' ? 'Live Preview Web (Sandboxed)' : 'Console da JVM Clandestina'}
            </span>

            {activeLang === 'java' && (
              <button
                onClick={handleCompileJava}
                disabled={isCompiling}
                className="px-2 py-0.5 bg-[#00ff88] hover:bg-[#33ff99] text-black font-extrabold text-[9px] transition-colors disabled:opacity-40 flex items-center gap-0.5"
              >
                <Play size={8} />
                <span>COMPILAR E EXECUTAR</span>
              </button>
            )}
          </div>

          {activeLang === 'web' ? (
            /* HTML / CSS / JS Live Iframe */
            <div className="flex-1 bg-white relative overflow-hidden">
              <iframe
                title="live-preview"
                srcDoc={srcDoc}
                sandbox="allow-scripts"
                className="w-full h-full border-none"
              />
            </div>
          ) : (
            /* Java Execution Terminal Output */
            <div className="flex-1 bg-[#020502] p-2.5 font-mono text-xs text-[#00ff88] overflow-y-auto space-y-1 select-text">
              
              {isCompiling && (
                <div className="flex items-center gap-1.5 text-[#ffcc00] font-bold animate-pulse mb-2">
                  <RefreshCw size={12} className="animate-spin" />
                  <span>ALOCANDO MEMÓRIA E COMPILANDO BYTECODES...</span>
                </div>
              )}

              {javaOutput.map((out, idx) => (
                <div key={idx} className={out.includes('ERRO') ? 'text-[#ff3333]' : out.includes('SUCESSO') ? 'text-white font-bold' : ''}>
                  {out}
                </div>
              ))}

              {javaOutput.length === 0 && !isCompiling && (
                <div className="text-[var(--text-muted)]/50 italic text-center py-12">
                  Clique em "COMPILAR E EXECUTAR" para invocar a JVM e processar o código Java.
                </div>
              )}

            </div>
          )}

        </div>

      </div>

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 flex justify-between font-mono">
        <span>COMPILADOR: KUVONA_SANDBOX_V1</span>
        <span>ISOLAMENTO: ATIVO</span>
      </div>

    </div>
  );
};
