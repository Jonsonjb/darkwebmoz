import React, { useState, useEffect } from 'react';
import { playSound } from '../../utils/sound';
import { Binary, ArrowDown, Key, Copy, Check } from 'lucide-react';

interface BinaryDecoderProps {
  addP2pItem: (payload: string) => void;
  addAchievement: (id: string) => void;
}

export const BinaryDecoder: React.FC<BinaryDecoderProps> = ({
  addP2pItem,
  addAchievement
}) => {
  const [inputText, setInputText] = useState<string>('KUVONA DEEP METICAL MATRIX');
  const [binaryOutput, setBinaryOutput] = useState<string>('');
  const [hexOutput, setHexOutput] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  // Hidden Voucher Code deciphering
  const [voucherInput, setVoucherInput] = useState<string>('');
  const [decipherStatus, setDecipherStatus] = useState<string | null>(null);

  // Matrix falling rain state simulation inside the app
  const [rainStreams, setRainStreams] = useState<string[]>([
    "01001011 01010101 01010110",
    "01001111 01001110 01000001",
    "01011010 00111000 00110000",
    "01001101 01000001 01010000"
  ]);

  // Convert Text to Binary & Hex
  useEffect(() => {
    if (!inputText) {
      setBinaryOutput('');
      setHexOutput('');
      return;
    }

    // Binary
    const bin = inputText
      .split('')
      .map(char => char.charCodeAt(0).toString(2).padStart(8, '0'))
      .join(' ');
    setBinaryOutput(bin);

    // Hex
    const hex = inputText
      .split('')
      .map(char => char.charCodeAt(0).toString(16).toUpperCase().padStart(2, '0'))
      .join(' ');
    setHexOutput(hex);
  }, [inputText]);

  // Rain fall simulator
  useEffect(() => {
    const interval = setInterval(() => {
      setRainStreams(prev => {
        // Shift rain and inject a fresh random string
        const randomBin = Array.from({ length: 24 }, () => (Math.random() > 0.5 ? '1' : '0')).join('');
        // Format with spaces
        const formatted = randomBin.match(/.{1,8}/g)?.join(' ') || randomBin;
        return [formatted, ...prev.slice(0, 3)];
      });
    }, 800);

    return () => clearInterval(interval);
  }, []);

  const handleCopy = () => {
    if (!binaryOutput) return;
    playSound('click');
    navigator.clipboard.writeText(binaryOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDecipherVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = voucherInput.trim().toUpperCase();
    if (!clean) return;

    playSound('boot');
    setDecipherStatus("Analisando paridade e decodificando sequências...");

    setTimeout(() => {
      // Satirical and real triggers
      if (clean === '4B55564F4E41' || clean === 'KUVONA') {
        playSound('success');
        setDecipherStatus("✓ SUCESSO: O voucher escondido revelou o payload [KEY_KUVONA_ROOT_BYPASS]!");
        addP2pItem('KEY_KUVONA_ROOT_BYPASS');
        addAchievement('binary_decoder_master');
      } else if (clean === '584950414D414E494E45' || clean === 'XIPAMANINE') {
        playSound('success');
        setDecipherStatus("✓ SUCESSO: Descriptografia concluída! Chave [MARKET_FREE_PASS_MZ] injetada no Cofre.");
        addP2pItem('MARKET_FREE_PASS_MZ');
        addAchievement('binary_decoder_master');
      } else {
        playSound('error');
        setDecipherStatus("✗ FALHA: A sequência hexadecimal informada não possui um *hash* compatível com a Matrix local.");
      }
    }, 1000);
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Binary className="text-[#00ffff]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ffff]">BINARY MATRIX DECODER // MZN-TRANSLATOR</div>
          <div className="text-[9px] text-[var(--text-muted)]">Conversão Instantânea de Strings, Hexadecimal e Vouchers</div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="flex-1 flex flex-col gap-3 overflow-y-auto pr-1">
        
        {/* Real-time Translator Box */}
        <div className="bg-[#001a1a] border border-[#00ffff]/30 p-2.5">
          <div className="text-[10px] text-[#00ffff] font-bold mb-1">
            // 1. INSIRA A STRING ASCII PARA OFUSCAR
          </div>

          <input
            type="text"
            value={inputText}
            onChange={(e) => {
              playSound('click');
              setInputText(e.target.value);
            }}
            placeholder="Digite algo aqui..."
            className="w-full bg-black border border-[#00ffff]/40 p-1.5 text-xs text-[var(--text-main)] outline-none focus:border-[#00ffff] font-mono mb-2"
          />

          {/* Outputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            
            {/* Binary */}
            <div className="bg-black p-2 border border-[var(--border-color)]/20 relative">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[8px] text-[var(--text-muted)] font-bold">SAÍDA BINÁRIA:</span>
                <button
                  onClick={handleCopy}
                  title="Copiar Binário"
                  className="text-[#00ffff] hover:text-white transition-colors"
                >
                  {copied ? <Check size={10} /> : <Copy size={10} />}
                </button>
              </div>

              <div className="text-[10px] text-[#00ffff] font-mono break-all max-h-16 overflow-y-auto select-all">
                {binaryOutput || '...'}
              </div>
            </div>

            {/* Hexadecimal */}
            <div className="bg-black p-2 border border-[var(--border-color)]/20">
              <div className="text-[8px] text-[var(--text-muted)] font-bold mb-1">SAÍDA HEXADECIMAL:</div>
              <div className="text-[10px] text-[#ff8800] font-mono break-all max-h-16 overflow-y-auto select-all">
                {hexOutput || '...'}
              </div>
            </div>

          </div>
        </div>

        {/* Voucher Decryption Box */}
        <div className="bg-[#050505] border border-[var(--border-color)]/20 p-2.5">
          <div className="text-[10px] text-[var(--text-main)] font-bold mb-1 flex items-center gap-1">
            <Key size={12} className="text-[#00ff88]" />
            // 2. DECODIFICAR VOUCHERS DA DARK WEB
          </div>

          <div className="text-[9px] text-[var(--text-muted)] mb-2">
            Encontrou uma sequência hexadecimal suspeita nos vazamentos? Insira-a abaixo para tentar extrair chaves de *bypass* exclusivas.
          </div>

          <form onSubmit={handleDecipherVoucher} className="flex gap-1.5">
            <input
              type="text"
              value={voucherInput}
              onChange={(e) => setVoucherInput(e.target.value)}
              placeholder="Ex: 4B55564F4E41"
              className="flex-1 bg-black border border-[var(--border-color)]/40 p-1.5 text-xs text-[#00ff88] font-mono outline-none focus:border-[#00ff88]"
            />

            <button
              type="submit"
              className="px-3 bg-[#00ffff] hover:bg-[#33ffff] text-black font-extrabold text-xs cursor-pointer transition-colors"
            >
              DECIFRAR
            </button>
          </form>

          {decipherStatus && (
            <div className="mt-2 p-1.5 bg-black border border-[#00ffff]/20 text-[9px] font-mono text-[#00ffff] animate-in fade-in duration-200">
              {decipherStatus}
            </div>
          )}
        </div>

        {/* Dynamic Visual Falling Matrix Streams */}
        <div className="bg-[#010a0a] border border-[#00ffff]/20 p-2.5 flex flex-col items-center overflow-hidden">
          <div className="text-[8px] text-[var(--text-muted)] mb-1 w-full text-left font-mono">
            [TELEMETRIA DO BARRAMENTO DE DADOS]
          </div>

          <div className="w-full space-y-0.5 text-center font-mono text-[9px] select-none">
            {rainStreams.map((stream, idx) => (
              <div 
                key={idx} 
                className={`transition-all duration-300 ${
                  idx === 0 ? 'text-[#00ffff] font-extrabold animate-pulse' : 'text-[#00ffff]/40'
                }`}
              >
                {stream}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-1 text-[7px] text-[var(--text-muted)] mt-1">
            <ArrowDown size={8} /> Padrões de chuva calculados na CPU Z80
          </div>
        </div>

      </div>

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 text-center font-mono">
        ALGORITMO: KUVONA_BINARY_STREAM_V2 // PARIDADE: IMPAR
      </div>
    </div>
  );
};
