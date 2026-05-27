import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { notify } from '../../utils/notify';
import { 
  Key, 
  Lock, 
  HelpCircle, 
  RefreshCw, 
  Layers, 
  ShieldCheck,
  ArrowRight
} from 'lucide-react';

export const WinCryptoRsa: React.FC = () => {
  // Primos pequenos seguros para evitar overflow no JS: p=61, q=53
  const [p, setP] = useState<number>(61);
  const [q, setQ] = useState<number>(53);
  
  const [message, setMessage] = useState<string>('METICAL DIGITAL');
  const [cipherText, setCipherText] = useState<number[]>([]);

  // --- MATEMÁTICA RSA ---
  // n = p * q
  const n = p * q; // 3233
  // phi = (p-1)*(q-1)
  const phi = (p - 1) * (q - 1); // 3120
  
  // Escolher e coprimo com phi. 17 é um bom padrão
  const eKey = 17; 

  // Função para calcular o inverso modular d: d*e = 1 (mod phi)
  const modInverse = (e: number, phi: number) => {
    let m0 = phi;
    let y = 0;
    let x = 1;

    if (phi === 1) return 0;

    let eTemp = e;

    while (eTemp > 1) {
      const qVal = Math.floor(eTemp / m0);
      let t = m0;

      m0 = eTemp % m0;
      eTemp = t;
      t = y;

      y = x - qVal * y;
      x = t;
    }

    if (x < 0) x += phi;

    return x;
  };

  const dKey = modInverse(eKey, phi);

  // Exponenciação Modular: (base^exp) % mod
  const powerMod = (base: number, exp: number, mod: number) => {
    let res = 1;
    let b = base % mod;
    let e = exp;

    while (e > 0) {
      if (e % 2 === 1) res = (res * b) % mod;
      b = (b * b) % mod;
      e = Math.floor(e / 2);
    }
    return res;
  };

  const handleEncrypt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message) return;

    playSound('boot');

    // Cifragem real: c = m^e mod n
    const cipherArray = message.split('').map(char => {
      const m = char.charCodeAt(0);
      return powerMod(m, eKey, n);
    });

    setCipherText(cipherArray);
    notify("Mensagem cifrada com sucesso utilizando o algoritmo de exponenciação modular RSA!", "success", "CIFRAGEM RSA");
  };

  const handleResetPrimes = () => {
    playSound('click');
    setP(61);
    setQ(53);
    setCipherText([]);
    notify("Números primos repostos para a configuração padrão segura (p=61, q=53).", "info", "CHAVES RSA");
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none font-mono">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Key className="text-[#00ff88]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ff88]">CRIPTOGRAFIA ASSIMÉTRICA RSA // WIN_CRYPTORSA</div>
          <div className="text-[9px] text-[var(--text-muted)]">Geração de Chaves Públicas/Privadas e Exponenciação Modular</div>
        </div>
      </div>

      {/* Info Notice */}
      <div className="bg-[#001a0e] border border-[#00ff88]/30 p-2 mb-3 text-[10px] text-[#b3ffcc] flex items-center gap-2">
        <HelpCircle size={20} className="text-[#00ff88] shrink-0" />
        <div>
          <span className="font-bold">Segurança de Dados:</span> O algoritmo abaixo ilustra como as transações bancárias e o <em>Metical Digital</em> são blindados. A chave pública cifra os pacotes; apenas a chave privada os pode decifrar.
        </div>
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-3 overflow-hidden max-w-2xl mx-auto w-full">
        
        {/* Left Side: Keys Configuration */}
        <div className="w-full md:w-72 bg-[#020502] border border-[#00ff88]/20 p-2.5 flex flex-col justify-between overflow-y-auto">
          
          <div>
            <div className="text-[10px] text-[#00ff88] font-bold mb-2">
              // 1. GERAÇÃO DE CHAVES (PRIMOS)
            </div>

            <div className="space-y-2 mb-3">
              
              <div className="bg-black p-1.5 border border-gray-900 flex items-center justify-between">
                <span className="text-[10px] text-white">Primo p:</span>
                <select
                  value={p}
                  onChange={(e) => { playSound('click'); setP(Number(e.target.value)); setCipherText([]); }}
                  className="bg-[#111] border border-[#00ff88]/40 p-1 text-xs text-[#00ff88] font-bold outline-none"
                >
                  <option value={47}>47</option>
                  <option value={53}>53</option>
                  <option value={61}>61</option>
                  <option value={71}>71</option>
                </select>
              </div>

              <div className="bg-black p-1.5 border border-gray-900 flex items-center justify-between">
                <span className="text-[10px] text-white">Primo q:</span>
                <select
                  value={q}
                  onChange={(e) => { playSound('click'); setQ(Number(e.target.value)); setCipherText([]); }}
                  className="bg-[#111] border border-[#00ff88]/40 p-1 text-xs text-[#00ff88] font-bold outline-none"
                >
                  <option value={41}>41</option>
                  <option value={53}>53</option>
                  <option value={59}>59</option>
                  <option value={67}>67</option>
                </select>
              </div>

            </div>

            {/* Calculated Key Specs */}
            <div className="bg-black p-2 border border-gray-900 space-y-1 text-[10px]">
              <div className="flex justify-between">
                <span className="text-gray-500">Módulo n (p*q):</span>
                <span className="text-white font-bold">{n}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Totiente φ(n):</span>
                <span className="text-white">{phi}</span>
              </div>

              <div className="pt-1 border-t border-gray-900 flex justify-between text-[#00ff88]">
                <span>Chave Pública (e):</span>
                <span className="font-bold">{eKey}</span>
              </div>

              <div className="flex justify-between text-[#ff00ff]">
                <span>Chave Privada (d):</span>
                <span className="font-bold">{dKey}</span>
              </div>
            </div>

          </div>

          <button
            onClick={handleResetPrimes}
            className="w-full mt-3 py-1 bg-black hover:bg-[#00ff88]/20 border border-[#00ff88] text-[#00ff88] font-bold text-xs transition-colors flex items-center justify-center gap-1"
          >
            <RefreshCw size={10} />
            <span>Repor Primos Iniciais</span>
          </button>

        </div>

        {/* Right Side: Message Input and Ciphertext Output */}
        <div className="flex-1 flex flex-col justify-between bg-black border border-[#00ff88]/20 p-2.5">
          
          <div>
            <div className="text-[10px] text-white font-bold mb-1">
              // 2. CIFRAGEM DE PACOTES DE DADOS
            </div>

            <p className="text-[9px] text-[var(--text-muted)] mb-2">
              Insira a mensagem a ser cifrada. O sistema aplica a fórmula $c = m^e \pmod n$ a cada caractere.
            </p>

            <form onSubmit={handleEncrypt} className="flex gap-1.5 mb-3">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Mensagem..."
                maxLength={40}
                className="flex-1 bg-[#050505] border border-[#00ff88]/40 p-1.5 text-xs text-white outline-none focus:border-[#00ff88] font-mono"
              />

              <button
                type="submit"
                className="px-3 bg-[#00ff88] hover:bg-[#33ff99] text-black font-extrabold text-xs transition-colors flex items-center gap-1"
              >
                <span>CIFRAR</span>
                <ArrowRight size={10} />
              </button>
            </form>

            {/* Ciphertext Output Viewport */}
            <div className="bg-[#020502] p-2 border border-[#00ff88]/30">
              <span className="text-[8px] text-[var(--text-muted)] block mb-1">
                SAÍDA MATEMÁTICA REAL (CIPHERTEXT):
              </span>

              {cipherText.length > 0 ? (
                <div className="flex flex-wrap gap-1.5 animate-in fade-in duration-150">
                  {cipherText.map((cipher, idx) => (
                    <span key={idx} className="bg-black px-2 py-1 border border-[#00ff88]/40 text-xs font-bold text-[#00ff88] select-all">
                      {cipher}
                    </span>
                  ))}
                </div>
              ) : (
                <div className="text-gray-600 italic text-[10px] py-4 text-center">
                  A aguardar a injeção da mensagem para calcular a cifra.
                </div>
              )}
            </div>

            {/* Proof Context */}
            {cipherText.length > 0 && (
              <div className="mt-2 text-[9px] text-[#ffb3ff] bg-[#1a001a] p-1.5 border border-[#ff00ff]/30 leading-tight">
                <Lock size={10} className="inline mr-1 text-[#ff00ff]" />
                <strong>Cifragem Inquebrável:</strong> Para reverter estes blocos para texto legível, o recetor terá obrigatoriamente de aplicar a chave privada <strong>d={dKey}</strong>.
              </div>
            )}

          </div>

          {/* Footer inside layout */}
          <div className="mt-2 text-[8px] text-[var(--text-muted)] flex justify-between">
            <span className="flex items-center gap-1">
              <Layers size={8} /> ASYMMETRIC: RSA_KEY_PAIR
            </span>
            <span className="flex items-center gap-1">
              <ShieldCheck size={8} className="text-[#00ff88]" /> VERIFIED
            </span>
          </div>

        </div>

      </div>

    </div>
  );
};
