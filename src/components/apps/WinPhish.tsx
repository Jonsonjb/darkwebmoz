import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { 
  Smartphone, 
  ShieldAlert, 
  CheckCircle, 
  AlertTriangle,
  RefreshCw
} from 'lucide-react';

interface WinPhishProps {
  setMeticais: React.Dispatch<React.SetStateAction<number>>;
  addAchievement: (id: string) => void;
}

interface PhishScenario {
  id: string;
  sender: string;
  content: string;
  time: string;
  isReal: boolean;
  explanation: string;
  indicators: string[];
}

export const WinPhish: React.FC<WinPhishProps> = ({
  setMeticais,
  addAchievement
}) => {
  const scenarios: PhishScenario[] = [
    {
      id: 'phish_1',
      sender: '+258 84*** 22***',
      content: 'Confirmado. Voce recebeu 5,000 MT de Joao Silva na sua conta M-Pesa. O seu novo saldo e confidencial.',
      time: '14:02',
      isReal: false,
      explanation: 'Mensagens oficiais do M-Pesa provêm sempre do remetente "MPESA" e nunca de um número de telemóvel comum. Além disso, o M-Pesa sempre exibe o seu saldo atualizado após a transação.',
      indicators: ['Remetente numérico comum', 'Omissão do saldo final', 'Falta de pontuação e acentuação correta']
    },
    {
      id: 'phish_2',
      sender: 'e-Mola',
      content: 'Transferência de 1,200 MZN recebida de Maria Santos. O seu saldo atual é de 1,450 MZN. Ref: EMOL-998822.',
      time: '11:15',
      isReal: true,
      explanation: 'Esta é uma notificação legítima. Provém do shortcode oficial da operadora, exibe os valores com clareza, apresenta o saldo final da conta e inclui a referência única da transação.',
      indicators: ['Remetente oficial da operadora', 'Exibição clara do saldo atualizado', 'Referência de transação válida']
    },
    {
      id: 'phish_3',
      sender: 'MPESA_ALERTA',
      content: 'A sua conta M-Pesa foi bloqueada por motivos de segurança! Ligue urgente para o 845***011 para fornecer o seu PIN e desbloquear.',
      time: '09:30',
      isReal: false,
      explanation: 'As operadoras nunca solicitam o seu PIN de 4 dígitos por telefone ou SMS. O PIN é pessoal e intransmissível. Trata-se de uma tentativa clássica de engenharia social.',
      indicators: ['Solicitação explícita do PIN de segurança', 'Senso de urgência artificial', 'Remetente não padrão']
    },
    {
      id: 'phish_4',
      sender: 'MPESA',
      content: 'Confirmado. Voce recebeu 15,000 MT de Empresa X. Para liberar o valor, envie 500 MT de taxa de processamento para a conta mestre.',
      time: 'Ontem',
      isReal: false,
      explanation: 'O M-Pesa não exige o pagamento de "taxas de liberação" para que você receba transferências. Se o dinheiro foi enviado, ele entra diretamente no seu saldo disponível.',
      indicators: ['Cobrança de taxa antecipada para liberar fundos', 'Mecânica financeira inexistente no protocolo']
    }
  ];

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const currentScenario = scenarios[currentIndex];

  const handleVerdict = (verdict: boolean) => {
    if (status !== 'idle') return;

    playSound('click');

    if (verdict === currentScenario.isReal) {
      playSound('success');
      setStatus('correct');
      setMeticais(m => m + 400); // Recompensa pelo treino
      addAchievement('academy_scholar');
    } else {
      playSound('error');
      setStatus('wrong');
    }
  };

  const handleNext = () => {
    playSound('click');
    setStatus('idle');
    setCurrentIndex(prev => (prev + 1) % scenarios.length);
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <Smartphone className="text-[#ff8800]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#ff8800]">TREINADOR ANTI-FRAUDE // M-PESA & E-MOLA</div>
          <div className="text-[9px] text-[var(--text-muted)]">Engenharia Reversa de SMS de Transferência Falsos e Phishing Local</div>
        </div>
      </div>

      {/* Info notice */}
      <div className="bg-[#1a0f00] border border-[#ff8800]/40 p-2 mb-3 text-[10px] text-[#ffcc99] flex items-center gap-2">
        <ShieldAlert size={20} className="text-[#ff8800] shrink-0" />
        <div>
          <span className="font-bold">Conscientização de Risco:</span> Analise os SMS simulados para treinar a sua perceção. Identifique se a notificação de pagamento é legítima ou um ataque de *phishing*.
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col justify-between max-w-md mx-auto w-full">
        
        {/* Simulated Phone Screen */}
        <div className="bg-[#090909] border-4 border-[#222] rounded-2xl p-3 flex flex-col relative shadow-xl">
          
          {/* Phone Top Bar */}
          <div className="flex justify-between items-center text-[9px] text-[#ff8800] border-b border-[#222] pb-1 mb-2 font-mono">
            <span>KUVONA_MOBILE // SIM_1</span>
            <span>{currentScenario.time}</span>
          </div>

          {/* SMS Notification Message */}
          <div className="bg-[#141414] border border-[#333] p-2.5 rounded">
            <div className="text-[10px] font-bold text-[#ff8800] mb-1 flex items-center justify-between">
              <span>Remetente: {currentScenario.sender}</span>
              <span className="text-[8px] bg-black px-1 text-gray-400 font-mono">SMS</span>
            </div>

            <div className="text-xs text-white leading-relaxed font-sans">
              {currentScenario.content}
            </div>
          </div>

          {/* Verdict Feedback Overlay inside phone */}
          {status !== 'idle' && (
            <div className={`mt-3 p-2 border rounded text-xs animate-in fade-in duration-150 ${
              status === 'correct' 
                ? 'bg-[#002611] border-[#00ff88] text-[#00ff88]' 
                : 'bg-[#330000] border-[#ff3333] text-[#ff3333]'
            }`}>
              <div className="font-bold flex items-center gap-1 mb-1">
                {status === 'correct' ? <CheckCircle size={14} /> : <AlertTriangle size={14} />}
                <span>{status === 'correct' ? 'ANÁLISE CORRETA!' : 'CAIU NA BURLA!'}</span>
              </div>

              <div className="text-[10px] text-white leading-relaxed font-sans">
                {currentScenario.explanation}
              </div>

              {/* Indicators list */}
              <div className="mt-2 pt-1 border-t border-current/20">
                <span className="text-[8px] font-mono block mb-0.5">INDICADORES IDENTIFICADOS:</span>
                <div className="flex flex-wrap gap-1">
                  {currentScenario.indicators.map((ind, i) => (
                    <span key={i} className="bg-black/60 px-1 py-0.2 text-[8px] font-mono border border-current/30">
                      • {ind}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Action Controls */}
        <div className="mt-4">
          {status === 'idle' ? (
            <div>
              <div className="text-[10px] text-[var(--text-muted)] text-center mb-2 font-bold">
                QUAL É O SEU VEREDITO SOBRE ESTA NOTIFICAÇÃO?
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleVerdict(true)}
                  className="py-2.5 bg-black hover:bg-[#00ff88]/20 border-2 border-[#00ff88] text-[#00ff88] font-bold text-xs transition-colors"
                >
                  É LEGÍTIMA (REAL)
                </button>

                <button
                  onClick={() => handleVerdict(false)}
                  className="py-2.5 bg-black hover:bg-[#ff3333]/20 border-2 border-[#ff3333] text-[#ff3333] font-bold text-xs transition-colors"
                >
                  É BURLA (PHISHING)
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={handleNext}
              className="w-full py-2.5 bg-[#ff8800] hover:bg-[#ffaa33] text-black font-extrabold text-xs tracking-wider transition-colors flex items-center justify-center gap-1"
            >
              <RefreshCw size={12} />
              <span>PRÓXIMA MENSAGEM DE TESTE</span>
            </button>
          )}
        </div>

      </div>

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 flex justify-between font-mono">
        <span>MÓDULO: PHISH_REVERSE_TRAINER</span>
        <span>RECOMPENSA: +400 cMZN</span>
      </div>

    </div>
  );
};
