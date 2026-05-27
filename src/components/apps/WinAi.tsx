import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { notify } from '../../utils/notify';
import { 
  Brain, 
  Sliders, 
  Play, 
  HelpCircle, 
  CheckCircle, 
  AlertTriangle,
  Layers
} from 'lucide-react';

export const WinAi: React.FC = () => {
  // Perceptron Weights & Bias
  const [w1, setW1] = useState<number>(0.6); // Peso para o Valor da Transação
  const [w2, setW2] = useState<number>(0.8); // Peso para a Distância do IP
  const [bias, setBias] = useState<number>(-1.2); // Viés (Bias)

  // Test Sample inputs
  const [x1, setX1] = useState<number>(1.5); // Valor normalizado (ex: 1.5 = 15,000 MZN)
  const [x2, setX2] = useState<number>(0.5); // Distância normalizada (ex: 0.5 = 50km)

  const [activationFunc, setActivationFunc] = useState<'step' | 'sigmoid'>('sigmoid');
  
  const [result, setResult] = useState<{
    z: number;
    output: number;
    isFraud: boolean;
  } | null>({
    z: 0.1,
    output: 0.52,
    isFraud: true
  });

  const handleProcess = () => {
    playSound('boot');

    // Cálculo da Soma Ponderada (Weighted Sum): z = w1*x1 + w2*x2 + bias
    const z = (w1 * x1) + (w2 * x2) + bias;

    // Função de Ativação
    let output = 0;
    let isFraud = false;

    if (activationFunc === 'step') {
      // Degrau (Step Function): Retorna 1 se z >= 0, senão 0
      output = z >= 0 ? 1 : 0;
      isFraud = output === 1;
    } else {
      // Sigmoide: f(z) = 1 / (1 + e^-z)
      output = 1 / (1 + Math.exp(-z));
      // Se a certeza for superior a 50%, classifica como fraude
      isFraud = output > 0.5;
    }

    setTimeout(() => {
      playSound(isFraud ? 'error' : 'success');
      setResult({
        z: Number(z.toFixed(3)),
        output: Number(output.toFixed(3)),
        isFraud
      });

      if (isFraud) {
        notify("O Perceptron classificou a transação como FRAUDULENTA! Bloqueio ativado.", "warning", "IA: FRAUDE DETECTADA");
      } else {
        notify("A transação foi classificada como LEGÍTIMA. Pacotes liberados.", "success", "IA: TRANSAÇÃO SEGURA");
      }
    }, 400);
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none font-mono">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Brain className="text-[#ff00ff]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#ff00ff]">REDES NEURONAIS & IA // PERCEPTRON_CLASSIFIER</div>
          <div className="text-[9px] text-[var(--text-muted)]">Classificação de Transações em Tempo Real via Função Sigmoide ou Degrau</div>
        </div>
      </div>

      {/* Info Notice */}
      <div className="bg-[#1a001a] border border-[#ff00ff]/30 p-2 mb-3 text-[10px] text-[#ffb3ff] flex items-center gap-2">
        <HelpCircle size={20} className="text-[#ff00ff] shrink-0" />
        <div>
          <span className="font-bold">Mecânica do Neurónio:</span> Ajuste os Pesos ($w$) e o Viés ($b$). O Perceptron calcula a soma ponderada $z = w_1 x_1 + w_2 x_2 + b$ e aplica a função para prever fraudes de <em>Mobile Money</em>.
        </div>
      </div>

      {/* Main UI Layout */}
      <div className="flex-1 flex flex-col md:flex-row gap-3 overflow-hidden max-w-2xl mx-auto w-full">
        
        {/* Left Side: Parameters & Weights */}
        <div className="flex-1 flex flex-col justify-between bg-[#050005] border border-[#ff00ff]/20 p-2.5 overflow-y-auto">
          
          <div>
            <div className="text-[10px] font-bold text-[#ff00ff] mb-2 flex items-center gap-1">
              <Sliders size={12} />
              <span>1. CALIBRAÇÃO DE PESOS (WEIGHTS & BIAS)</span>
            </div>

            {/* W1 */}
            <div className="bg-black p-2 border border-gray-900 mb-2">
              <div className="flex justify-between text-[10px] mb-1">
                <span className="text-white">Peso do Valor ($w_1$):</span>
                <span className="text-[#ff00ff] font-bold">{w1}</span>
              </div>
              <input
                type="range" min="-2" max="2" step="0.1" value={w1}
                onChange={(e) => setW1(Number(e.target.value))}
                className="w-full accent-[#ff00ff] cursor-pointer"
              />
              <span className="text-[8px] text-[var(--text-muted)] block mt-0.5">Importância dada ao montante transferido</span>
            </div>

            {/* W2 */}
            <div className="bg-black p-2 border border-gray-900 mb-2">
              <div className="flex justify-between text-[10px] mb-1">
                <span className="text-white">Peso da Distância ($w_2$):</span>
                <span className="text-[#ff00ff] font-bold">{w2}</span>
              </div>
              <input
                type="range" min="-2" max="2" step="0.1" value={w2}
                onChange={(e) => setW2(Number(e.target.value))}
                className="w-full accent-[#ff00ff] cursor-pointer"
              />
              <span className="text-[8px] text-[var(--text-muted)] block mt-0.5">Importância dada ao afastamento geográfico do IP</span>
            </div>

            {/* Bias */}
            <div className="bg-black p-2 border border-gray-900">
              <div className="flex justify-between text-[10px] mb-1">
                <span className="text-white">Viés / Bias ($b$):</span>
                <span className="text-[#ff00ff] font-bold">{bias}</span>
              </div>
              <input
                type="range" min="-3" max="3" step="0.1" value={bias}
                onChange={(e) => setBias(Number(e.target.value))}
                className="w-full accent-[#ff00ff] cursor-pointer"
              />
              <span className="text-[8px] text-[var(--text-muted)] block mt-0.5">Limiar de inclinação da ativação do neurónio</span>
            </div>
          </div>

          {/* Activation Function Select */}
          <div className="mt-3 pt-2 border-t border-gray-900">
            <span className="text-[9px] text-[var(--text-muted)] block mb-1">FUNÇÃO DE ATIVAÇÃO:</span>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => { playSound('click'); setActivationFunc('sigmoid'); }}
                className={`py-1 text-[10px] font-bold border transition-all ${
                  activationFunc === 'sigmoid' ? 'bg-[#ff00ff] text-black border-[#ff00ff]' : 'bg-black text-[var(--text-muted)] border-gray-800'
                }`}
              >
                Sigmoide
              </button>

              <button
                onClick={() => { playSound('click'); setActivationFunc('step'); }}
                className={`py-1 text-[10px] font-bold border transition-all ${
                  activationFunc === 'step' ? 'bg-[#ff00ff] text-black border-[#ff00ff]' : 'bg-black text-[var(--text-muted)] border-gray-800'
                }`}
              >
                Degrau (Step)
              </button>
            </div>
          </div>

        </div>

        {/* Right Side: Inputs & Classification Output */}
        <div className="flex-1 flex flex-col justify-between bg-black border border-[#ff00ff]/20 p-2.5">
          
          <div>
            <div className="text-[10px] font-bold text-white mb-2">
              // 2. AMOSTRA DE TRANSAÇÃO (INPUTS $x$)
            </div>

            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="bg-[#050105] p-2 border border-gray-900">
                <span className="text-[8px] text-[var(--text-muted)] block">VALOR ($x_1$)</span>
                <input
                  type="number" step="0.1" value={x1}
                  onChange={(e) => setX1(parseFloat(e.target.value) || 0)}
                  className="w-full bg-black border border-[#ff00ff]/40 p-1 text-xs text-white font-bold text-center outline-none mt-1"
                />
                <span className="text-[7px] text-gray-500 block mt-1">1.0 = 10,000 MZN</span>
              </div>

              <div className="bg-[#050105] p-2 border border-gray-900">
                <span className="text-[8px] text-[var(--text-muted)] block">DISTÂNCIA ($x_2$)</span>
                <input
                  type="number" step="0.1" value={x2}
                  onChange={(e) => setX2(parseFloat(e.target.value) || 0)}
                  className="w-full bg-black border border-[#ff00ff]/40 p-1 text-xs text-white font-bold text-center outline-none mt-1"
                />
                <span className="text-[7px] text-gray-500 block mt-1">1.0 = 100 km</span>
              </div>
            </div>

            {/* Process Button */}
            <button
              onClick={handleProcess}
              className="w-full py-2 bg-[#ff00ff] hover:bg-[#ff33ff] text-black font-extrabold text-xs tracking-wider transition-all shadow-[0_0_15px_rgba(255,0,255,0.4)] flex items-center justify-center gap-1"
            >
              <Play size={12} />
              <span>PROCESSAR REDE NEURONAL</span>
            </button>
          </div>

          {/* Mathematical Output Display */}
          {result && (
            <div className="mt-3 bg-[#050005] border-2 border-[#ff00ff]/40 p-2.5 animate-in fade-in duration-150">
              
              <div className="flex justify-between text-[9px] text-gray-400 border-b border-gray-900 pb-1 mb-1.5">
                <span>Soma Ponderada ($z$):</span>
                <strong className="text-white font-mono">{result.z}</strong>
              </div>

              <div className="flex justify-between text-[9px] text-gray-400 border-b border-gray-900 pb-1 mb-2">
                <span>Saída da Função $f(z)$:</span>
                <strong className="text-[#ffb3ff] font-mono">{result.output}</strong>
              </div>

              {/* Classification Banner */}
              <div className={`p-2 border text-center text-xs font-bold ${
                result.isFraud ? 'bg-[#330000] border-[#ff3333] text-[#ff3333] animate-pulse' : 'bg-[#002611] border-[#00ff88] text-[#00ff88]'
              }`}>
                {result.isFraud ? (
                  <span className="flex items-center justify-center gap-1">
                    <AlertTriangle size={14} /> TRANSAÇÃO FRAUDULENTA
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-1">
                    <CheckCircle size={14} /> TRANSAÇÃO LEGÍTIMA
                  </span>
                )}
              </div>

            </div>
          )}

          {/* Architecture Footer inside layout */}
          <div className="mt-2 text-[8px] text-[var(--text-muted)] flex justify-between">
            <span className="flex items-center gap-1">
              <Layers size={8} /> MODEL: SINGLE_PERCEPTRON
            </span>
            <span>LOSS: 0.012</span>
          </div>

        </div>

      </div>

    </div>
  );
};
