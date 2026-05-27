import React, { useState, useEffect, useRef } from 'react';
import { playSound } from '../utils/sound';
import { 
  ShieldAlert, 
  ShieldCheck, 
  CheckCircle,
  Terminal
} from 'lucide-react';

export const WelcomeAlert: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [stage, setStage] = useState<number>(1);
  
  // Consentimentos da Etapa 1
  const [acceptedManifesto, setAcceptedManifesto] = useState<boolean>(false);
  const [isAdult, setIsAdult] = useState<boolean | null>(null);

  // Consentimentos da Etapa 2
  const [rule1, setRule1] = useState<boolean>(false);
  const [rule2, setRule2] = useState<boolean>(false);
  const [rule3, setRule3] = useState<boolean>(false);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Efeito Interdimensional (Canvas 3D Rain)
  const [isDiving, setIsDiving] = useState<boolean>(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const hasSeen = sessionStorage.getItem('kuvona_has_seen_welcome');
    if (!hasSeen) {
      const timer = setTimeout(() => {
        playSound('mamba');
        setIsOpen(true);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, []);

  // Controla a chuva tridimensional de binários com aceleração extrema
  useEffect(() => {
    if (!isDiving) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Criar um array de pontos 3D
    const numPoints = 600;
    const points: { x: number; y: number; z: number; speed: number; char: string }[] = [];

    for (let i = 0; i < numPoints; i++) {
      points.push({
        x: (Math.random() - 0.5) * canvas.width * 2,
        y: (Math.random() - 0.5) * canvas.height * 2,
        z: Math.random() * 1000,
        speed: 15 + Math.random() * 25,
        char: Math.random() > 0.5 ? '1' : '0'
      });
    }

    let acceleration = 1.0;

    const draw = () => {
      // Efeito de desvanecimento para deixar um rastro de hipervelocidade
      ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Acelera gradualmente para criar o efeito de quebra da barreira
      acceleration *= 1.03;

      const fov = 350;

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        
        // Desloca os pontos no eixo Z em direção à câmera
        p.z -= p.speed * acceleration;

        // Se passar da câmera, recicla o ponto para longe
        if (p.z <= 1) {
          p.z = 1000;
          p.x = (Math.random() - 0.5) * canvas.width * 2;
          p.y = (Math.random() - 0.5) * canvas.height * 2;
          p.speed = 15 + Math.random() * 25;
          p.char = Math.random() > 0.5 ? '1' : '0';
        }

        // Projeção em perspectiva tridimensional
        const scale = fov / p.z;
        const x2d = p.x * scale + canvas.width / 2;
        const y2d = p.y * scale + canvas.height / 2;

        // Se o ponto estiver visível na tela, desenha-o
        if (x2d >= 0 && x2d <= canvas.width && y2d >= 0 && y2d <= canvas.height) {
          // A opacidade e o tamanho dependem da distância Z
          const alpha = Math.min(1, Math.max(0.1, 1 - p.z / 1000));
          const size = Math.max(1, Math.min(36, 12 * scale));

          ctx.font = `bold ${size}px monospace`;
          
          // Ocasionalmente destaca uns bits a verde mais brilhante ou branco
          if (Math.random() > 0.95) {
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
          } else {
            ctx.fillStyle = `rgba(0, 255, 65, ${alpha})`;
          }

          ctx.fillText(p.char, x2d, y2d);
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isDiving]);

  const handleNextStage = () => {
    playSound('click');
    setErrorMsg(null);

    if (stage === 1) {
      if (isAdult === null) {
        playSound('error');
        setErrorMsg('Você deve declarar se possui maioridade penal para prosseguir.');
        return;
      }
      if (isAdult === false) {
        playSound('error');
        alert('Acesso Bloqueado: O DarKwEbMoz contém simuladores avançados restritos para maiores de 18 anos.');
        window.location.href = "https://en.wikipedia.org/wiki/Kitten";
        return;
      }
      if (!acceptedManifesto) {
        playSound('error');
        setErrorMsg('Você deve confirmar que leu o Manifesto Hacker Ético e aceita as responsabilidades.');
        return;
      }
      setStage(2);
    } else if (stage === 2) {
      if (!rule1 || !rule2 || !rule3) {
        playSound('error');
        setErrorMsg('Você deve atestar a compreensão de todas as 3 Regras de Ouro de Proteção Nacional para destrancar a transição.');
        return;
      }

      // Inicia a transição interdimensional ("Diving into the Matrix")
      playSound('boot');
      setIsDiving(true);

      // Reproduz o som do vírus/glitch durante a aceleração tridimensional
      setTimeout(() => {
        playSound('mamba');
      }, 800);

      // Desbloqueia e remove a tela ao fim do mergulho
      setTimeout(() => {
        playSound('success');
        sessionStorage.setItem('kuvona_has_seen_welcome', 'true');
        setIsOpen(false);
      }, 3500);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 bg-black/95 z-[30000] flex flex-col items-center justify-center p-4 select-none animate-in fade-in duration-200 overflow-hidden">
      
      {/* Se o mergulho na Matrix foi ativado, mostra apenas o Canvas 3D e a mensagem de velocidade */}
      {isDiving ? (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center pointer-events-none">
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block z-0" />
          
          <div className="relative z-10 flex flex-col items-center gap-2 bg-black/80 border-2 border-[#00ff88] p-6 text-center animate-pulse max-w-md shadow-[0_0_50px_rgba(0,255,136,0.6)]">
            <Terminal size={48} className="text-[#00ff88] animate-bounce" />
            <div className="text-sm font-extrabold text-[#00ff88] tracking-widest">
              QUEBRANDO A BARREIRA SUPERFICIAL DA INTERNET...
            </div>
            <div className="text-xs text-white font-mono">
              Descendo para a camada não indexada. Protocolos éticos estabelecidos.
            </div>
            <div className="text-[10px] text-gray-400 font-mono">
              Sintonizando os relés de alta frequência da MZN-Matrix...
            </div>
          </div>
        </div>
      ) : (
        /* Ecrãs Didáticos de Validação */
        <div className="w-full max-w-lg bg-[#050101] border-2 border-[#ff3333] p-5 flex flex-col relative shadow-[0_0_50px_rgba(255,51,51,0.5)] max-h-[90vh] overflow-y-auto pr-2">
          
          {/* Cabeçalho */}
          <div className="absolute top-0 left-0 right-0 -mt-3 flex justify-center">
            <span className="bg-[#ff3333] text-black font-extrabold text-[10px] px-3 py-0.5 tracking-widest animate-pulse border border-white">
              /// PORTAL DE EDUCAÇÃO CIBERNÉTICA // V12.5 ///
            </span>
          </div>

          {/* ETAPA 1: O Termo de Responsabilidade e Manifesto Hacker Ético */}
          {stage === 1 && (
            <div className="flex flex-col animate-in fade-in duration-150">
              
              <div className="flex items-center gap-2 border-b border-[#ff3333]/30 pb-2 mb-3">
                <ShieldAlert className="text-[#ff3333] shrink-0 animate-bounce" size={24} />
                <div>
                  <div className="text-xs font-bold text-[#ff3333]">MANIFESTO HACKER ÉTICO // SEGURANÇA NACIONAL</div>
                  <div className="text-[9px] text-gray-400 font-mono">Barreira de Triagem e Termo de Responsabilidade Primária</div>
                </div>
              </div>

              {/* Manifesto Hacker Ético */}
              <div className="bg-black p-3 border-l-2 border-[#ff3333] mb-4 text-xs leading-relaxed space-y-2 text-gray-200">
                <p>
                  O conhecimento em segurança ofensiva e engenharia de *software* serve de pilar para a soberania digital. <strong>Ser Hacker não significa ser um criminoso.</strong> Um verdadeiro arquiteto explora as tecnologias para blindar infraestruturas críticas contra ataques, separando de forma implacável os profissionais e engenheiros éticos dos burladores e extorsionários convencionais.
                </p>
                <p className="text-[#ffcccc] font-bold text-[11px]">
                  As ferramentas e simuladores deste portal têm como objetivo capacitar os cidadãos na compreensão teórica e prática dos vetores de ataque para que possam auditar e proteger as infraestruturas estratégicas de Moçambique, tais como a <strong>EDM</strong>, a <strong>Autoridade Tributária (AT)</strong> e a <strong>Rede SIMO</strong>.
                </p>
              </div>

              {/* Confirmação de Maioridade */}
              <div className="bg-[#1a0000] border border-[#ff3333]/30 p-2.5 mb-3 text-left">
                <span className="text-[10px] text-[#ff3333] font-bold block mb-1.5">
                  1. CONFIRMAÇÃO DE MAIORIDADE PENAL (+18):
                </span>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setIsAdult(true)}
                    className={`p-2 border text-xs font-bold transition-all ${
                      isAdult === true 
                        ? 'bg-[#330000] border-[#ff3333] text-[#ff3333]' 
                        : 'bg-black border-gray-800 text-gray-400 hover:border-[#ff3333]/40'
                    }`}
                  >
                    SIM, SOU MAIOR DE 18
                  </button>

                  <button
                    onClick={() => setIsAdult(false)}
                    className={`p-2 border text-xs font-bold transition-all ${
                      isAdult === false 
                        ? 'bg-[#330000] border-[#ff3333] text-[#ff3333]' 
                        : 'bg-black border-gray-800 text-gray-400 hover:border-[#ff3333]/40'
                    }`}
                  >
                    NÃO, SOU MENOR
                  </button>
                </div>
              </div>

              {/* Acordo do Manifesto */}
              <div className="bg-black border border-gray-800 p-2.5 mb-4">
                <label className="flex items-start gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={acceptedManifesto}
                    onChange={(e) => setAcceptedManifesto(e.target.checked)}
                    className="mt-0.5 accent-[#ff3333] cursor-pointer"
                  />
                  <span className="text-[10px] text-gray-300 leading-tight">
                    Compreendo e aceito o <strong>Manifesto Hacker Ético</strong>. Juro utilizar os conhecimentos apenas para fins defensivos, proteção de infraestruturas locais e literacia cibernética.
                  </span>
                </label>
              </div>

              {errorMsg && (
                <div className="text-[10px] text-[#ff3333] font-bold mb-3 text-center animate-pulse">
                  {errorMsg}
                </div>
              )}

              <button
                onClick={handleNextStage}
                className="w-full py-2.5 bg-[#ff3333] hover:bg-[#ff0000] text-black font-extrabold text-xs tracking-widest flex items-center justify-center gap-1 cursor-pointer transition-all"
              >
                PROSSEGUIR PARA O MÓDULO ANTI-BURLA ➔
              </button>

            </div>
          )}

          {/* ETAPA 2: O Módulo Didático Anti-Burla Moçambique */}
          {stage === 2 && (
            <div className="flex flex-col animate-in fade-in duration-150">
              
              <div className="flex items-center gap-2 border-b border-[#ff8800]/30 pb-2 mb-3">
                <ShieldCheck className="text-[#ff8800] shrink-0" size={24} />
                <div>
                  <div className="text-xs font-bold text-[#ff8800]">MÓDULO DIDÁTICO ANTI-BURLA // MOÇAMBIQUE</div>
                  <div className="text-[9px] text-gray-400 font-mono">Consciencialização Obrigatória: As 3 Regras de Ouro de Proteção Nacional</div>
                </div>
              </div>

              <p className="text-xs text-gray-300 mb-3 leading-relaxed">
                Antes de destrancar a transição interdimensional para o ambiente operativo, você deve confirmar que compreende as táticas utilizadas por fraudadores e burladores nas redes de Moçambique:
              </p>

              {/* As 3 Regras de Ouro */}
              <div className="space-y-2.5 mb-4">
                
                {/* Regra 1 */}
                <div className="bg-black p-2.5 border border-gray-800 hover:border-[#ff8800]/40 transition-colors">
                  <label className="flex items-start gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rule1}
                      onChange={(e) => setRule1(e.target.checked)}
                      className="mt-0.5 accent-[#ff8800] cursor-pointer"
                    />
                    <div className="text-xs leading-tight">
                      <strong className="text-[#ff8800] block mb-0.5">1. M-Pesa / e-Mola:</strong>
                      <span className="text-gray-300 text-[11px]">
                        A Vodacom ou a Movitel <strong>nunca ligam</strong> a pedir o PIN para "ativar códigos de indemnização" ou "reverter transferências erradas". O seu PIN é pessoal e intransmissível.
                      </span>
                    </div>
                  </label>
                </div>

                {/* Regra 2 */}
                <div className="bg-black p-2.5 border border-gray-800 hover:border-[#ff8800]/40 transition-colors">
                  <label className="flex items-start gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rule2}
                      onChange={(e) => setRule2(e.target.checked)}
                      className="mt-0.5 accent-[#ff8800] cursor-pointer"
                    />
                    <div className="text-xs leading-tight">
                      <strong className="text-[#ff8800] block mb-0.5">2. Banca / SIMO:</strong>
                      <span className="text-gray-300 text-[11px]">
                        Nenhum banco comercial liga para pedir posições do cartão de coordenadas, tokens ou senhas da app mobile. Se receber uma chamada com este teor, desligue de imediato.
                      </span>
                    </div>
                  </label>
                </div>

                {/* Regra 3 */}
                <div className="bg-black p-2.5 border border-gray-800 hover:border-[#ff8800]/40 transition-colors">
                  <label className="flex items-start gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rule3}
                      onChange={(e) => setRule3(e.target.checked)}
                      className="mt-0.5 accent-[#ff8800] cursor-pointer"
                    />
                    <div className="text-xs leading-tight">
                      <strong className="text-[#ff8800] block mb-0.5">3. Credelec:</strong>
                      <span className="text-gray-300 text-[11px]">
                        Os tokens válidos de energia são gerados apenas nos canais oficiais e nunca por SMS suspeitos de terceiros que oferecem contadores pré-pagos com desconto.
                      </span>
                    </div>
                  </label>
                </div>

              </div>

              {errorMsg && (
                <div className="text-[10px] text-[#ff3333] font-bold mb-3 text-center animate-pulse">
                  {errorMsg}
                </div>
              )}

              <button
                onClick={handleNextStage}
                className="w-full py-3 bg-[#ff8800] hover:bg-[#ffaa33] text-black font-extrabold text-xs tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-all shadow-[0_0_15px_rgba(255,136,0,0.4)]"
              >
                <CheckCircle size={14} />
                <span>CONFIRMAR COMPREENSÃO E MERGULHAR NA MATRIX</span>
              </button>

              <button
                onClick={() => setStage(1)}
                className="mt-2.5 text-[9px] text-gray-500 hover:underline text-center block w-full"
              >
                Voltar e rever o Manifesto Hacker Ético
              </button>

            </div>
          )}

          {/* Minimalist Footnote */}
          <div className="text-[8px] text-gray-600 mt-4 font-mono text-center">
            *A literacia digital é o seu firewall biológico mais forte. Ninguém está seguro sem o conhecimento.
          </div>

        </div>
      )}

    </div>
  );
};
