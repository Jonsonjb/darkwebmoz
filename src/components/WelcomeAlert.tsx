import React, { useState, useEffect } from 'react';
import { playSound } from '../utils/sound';
import { 
  ShieldAlert, 
  AlertOctagon, 
  UserCheck, 
  Key, 
  HelpCircle, 
  Check, 
  Copy, 
  Lock 
} from 'lucide-react';

export const WelcomeAlert: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [stage, setStage] = useState<number>(1);
  
  // Stage 1 State: +18 Confirmation
  const [isAdult, setIsAdult] = useState<boolean | null>(null);

  // Stage 2 State: Objective & Origin
  const [objective, setObjective] = useState<string>('');
  const [origin, setOrigin] = useState<string>('');

  // Stage 3 State: Dynamic Login Security Code
  const [secretCode, setSecretCode] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  // Stage 4 State: Code Verification & Terms Consent
  const [inputCode, setInputCode] = useState<string>('');
  const [acceptedTerms, setAcceptedTerms] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    // Show alert once per browser session using sessionStorage
    const hasSeen = sessionStorage.getItem('kuvona_has_seen_welcome');
    if (!hasSeen) {
      const timer = setTimeout(() => {
        playSound('mamba');
        // Generate a highly distinct, uppercase access code for the session
        const randPart = Math.floor(1000 + Math.random() * 9000);
        setSecretCode(`MZ-ENTRY-${randPart}`);
        setIsOpen(true);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleCopyCode = () => {
    if (!secretCode) return;
    playSound('click');
    navigator.clipboard.writeText(secretCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleNextStage = () => {
    playSound('click');
    setErrorMsg(null);

    if (stage === 1) {
      if (isAdult === null) {
        playSound('error');
        setErrorMsg('Você deve declarar se possui ou não maioridade penal para prosseguir.');
        return;
      }
      if (isAdult === false) {
        playSound('error');
        alert('Acesso Bloqueado: O KUVONA UNDERGROUND contém simuladores de altíssimo nível restritos para maiores de 18 anos. Conexão rejeitada.');
        window.location.href = "https://en.wikipedia.org/wiki/Kitten";
        return;
      }
      setStage(2);
    } else if (stage === 2) {
      if (!objective || !origin) {
        playSound('error');
        setErrorMsg('Por favor, selecione seu objetivo na Matrix e sua origem para calibração dos relés.');
        return;
      }
      setStage(3);
    } else if (stage === 3) {
      setStage(4);
    } else if (stage === 4) {
      if (inputCode.trim() !== secretCode) {
        playSound('error');
        setErrorMsg('Código de segurança incorreto. Insira a senha exata que foi gerada na etapa anterior.');
        return;
      }
      if (!acceptedTerms) {
        playSound('error');
        setErrorMsg('Você deve aceitar expressamente que concorda com os Termos de Uso e Privacidade para destrancar a interface.');
        return;
      }

      // Success! Grant Access
      playSound('success');
      sessionStorage.setItem('kuvona_has_seen_welcome', 'true');
      setIsOpen(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 bg-black/95 z-[30000] flex flex-col items-center justify-center p-4 select-none animate-in fade-in duration-200">
      
      {/* Immersive Cybernetic Frame */}
      <div className="w-full max-w-md bg-[#050101] border-2 border-[#ff3333] p-5 flex flex-col relative shadow-[0_0_50px_rgba(255,51,51,0.5)]">
        
        {/* Animated Warning Headers */}
        <div className="absolute top-0 left-0 right-0 -mt-3 flex justify-center">
          <span className="bg-[#ff3333] text-black font-extrabold text-[10px] px-3 py-0.5 tracking-widest animate-pulse border border-white">
            /// PORTAL DE SEGURANÇA: ETAPA {stage} DE 4 ///
          </span>
        </div>

        {/* STAGE 1: Age Verification & Initial Warning */}
        {stage === 1 && (
          <div className="flex flex-col items-center text-center animate-in fade-in duration-150">
            <ShieldAlert size={48} className="text-[#ff3333] mb-2 animate-bounce" />

            <h1 className="text-base font-extrabold text-white tracking-wider mb-1">
              AVISO DE SISTEMA: O OUTRO MUNDO
            </h1>

            <div className="text-[10px] text-[#ff3333] font-mono mb-3">
              CONEXÃO CRIPTOGRAFADA // KUVONA_ENTRY_NODE
            </div>

            <p className="text-xs text-[var(--text-main)] leading-relaxed mb-4 text-left border-l-2 border-[#ff3333] pl-3 py-1 bg-black/40">
              Você está a entrar num outro mundo. A partir deste ponto, a infraestrutura opera nas sombras das subestações e relés de satélite. A sua segurança cibernética deve ser absolutamente redobrada.
            </p>

            {/* Age Verification Form */}
            <div className="w-full bg-[#1a0000] border border-[#ff3333]/40 p-3 mb-4 text-left">
              <span className="text-[10px] text-[#ff3333] font-bold block mb-2 flex items-center gap-1">
                <UserCheck size={12} />
                CONFIRMAÇÃO DE MAIORIDADE PENAL:
              </span>

              <p className="text-[10px] text-[#ffcccc] mb-3">
                Para explorar o ecossistema e auditar os simuladores, você deve confirmar sob juramento digital se possui idade legal (+18 anos):
              </p>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setIsAdult(true)}
                  className={`p-2 border text-xs font-bold transition-all ${
                    isAdult === true 
                      ? 'bg-[#330000] border-[#ff3333] text-[#ff3333]' 
                      : 'bg-black border-[var(--border-color)]/20 text-[var(--text-muted)] hover:border-[#ff3333]/40'
                  }`}
                >
                  SIM, SOU MAIOR DE 18
                </button>

                <button
                  onClick={() => setIsAdult(false)}
                  className={`p-2 border text-xs font-bold transition-all ${
                    isAdult === false 
                      ? 'bg-[#330000] border-[#ff3333] text-[#ff3333]' 
                      : 'bg-black border-[var(--border-color)]/20 text-[var(--text-muted)] hover:border-[#ff3333]/40'
                  }`}
                >
                  NÃO, SOU MENOR
                </button>
              </div>
            </div>

            {errorMsg && (
              <div className="text-[10px] text-[#ff3333] font-bold mb-3 animate-pulse">
                {errorMsg}
              </div>
            )}

            <button
              onClick={handleNextStage}
              className="w-full py-2.5 bg-[#ff3333] hover:bg-[#ff0000] text-black font-extrabold text-xs tracking-widest flex items-center justify-center gap-1 cursor-pointer transition-all"
            >
              PROSSEGUIR PARA O INQUÉRITO ➔
            </button>
          </div>
        )}

        {/* STAGE 2: Objective & Origin Survey */}
        {stage === 2 && (
          <div className="flex flex-col animate-in fade-in duration-150">
            <div className="text-xs font-bold text-[#ff3333] mb-1 flex items-center gap-1">
              <HelpCircle size={14} />
              <span>AUDITORIA RIGOROSA DE PERFIL:</span>
            </div>

            <p className="text-[10px] text-[var(--text-muted)] mb-3">
              O ecossistema requer calibração estrita para alocar largura de banda nos relés P2P. Selecione a sua intenção de acesso:
            </p>

            {/* Objective selection */}
            <div className="mb-3">
              <label className="text-[9px] text-white font-bold block mb-1">
                // QUAL É O SEU OBJETIVO PRINCIPAL NO SITE?
              </label>

              <div className="space-y-1">
                {[
                  'Aprender a me proteger e auditar cibersegurança',
                  'Simular invasões e faturar Cripto-Meticais',
                  'Acessar as ferramentas do Repositório Kaya Moz',
                  'Investigar contactos vazados de Burlas na B.O.'
                ].map((obj) => (
                  <button
                    key={obj}
                    onClick={() => { playSound('click'); setObjective(obj); }}
                    className={`w-full p-2 text-left text-[11px] border transition-colors ${
                      objective === obj 
                        ? 'bg-[#330000] border-[#ff3333] text-[#ffcccc]' 
                        : 'bg-black border-[var(--border-color)]/20 text-[var(--text-muted)] hover:border-[#ff3333]/40'
                    }`}
                  >
                    {obj}
                  </button>
                ))}
              </div>
            </div>

            {/* Origin selection */}
            <div className="mb-4">
              <label className="text-[9px] text-white font-bold block mb-1">
                // DE ONDE OUVIU FALAR DO KUVONA UNDERGROUND?
              </label>

              <div className="grid grid-cols-2 gap-1.5">
                {[
                  'Boca a boca na Matola',
                  'Fofocas de Redes Sociais',
                  'Grupos de Telegram',
                  'Relatório de Operadoras'
                ].map((orig) => (
                  <button
                    key={orig}
                    onClick={() => { playSound('click'); setOrigin(orig); }}
                    className={`p-1.5 text-center text-[10px] border transition-colors ${
                      origin === orig 
                        ? 'bg-[#330000] border-[#ff3333] text-[#ffcccc]' 
                        : 'bg-black border-[var(--border-color)]/20 text-[var(--text-muted)] hover:border-[#ff3333]/40'
                    }`}
                  >
                    {orig}
                  </button>
                ))}
              </div>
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
              CALIBRAR E GERAR SENHA DE ACESSO ➔
            </button>
          </div>
        )}

        {/* STAGE 3: Dynamic Security Login Code Generation */}
        {stage === 3 && (
          <div className="flex flex-col items-center text-center animate-in fade-in duration-150">
            <Key size={40} className="text-[#00ff88] mb-2 animate-pulse" />

            <div className="text-xs font-bold text-[#00ff88] mb-1">
              SENHA DE ACESSO DINÂMICA GERADA
            </div>

            <p className="text-[10px] text-[var(--text-main)] leading-relaxed mb-4 max-w-sm">
              O sistema cunhou uma senha única para validar a sua sessão. Você deve memorizá-la ou copiá-la, pois ela será exigida na última etapa para destrancar o *kernel*.
            </p>

            {/* Code Box */}
            <div className="w-full bg-black border-2 border-[#00ff88] p-3 mb-4 relative shadow-[inset_0_0_15px_rgba(0,255,136,0.15)]">
              <div className="text-[9px] text-[var(--text-muted)] font-mono mb-1">
                STRING DE AUTENTICAÇÃO:
              </div>

              <div className="text-2xl font-extrabold font-mono text-[#00ff88] tracking-widest select-all">
                {secretCode}
              </div>

              <button
                onClick={handleCopyCode}
                className="mt-2 text-[10px] text-[#00ff88] hover:underline flex items-center justify-center gap-1 mx-auto"
              >
                {copied ? <Check size={10} /> : <Copy size={10} />}
                <span>{copied ? 'Senha Copiada!' : 'Copiar Senha para a Área de Transferência'}</span>
              </button>
            </div>

            <button
              onClick={handleNextStage}
              className="w-full py-2.5 bg-[#00ff88] hover:bg-[#33ff99] text-black font-extrabold text-xs tracking-widest flex items-center justify-center gap-1 cursor-pointer transition-all"
            >
              JÁ COPIEI A SENHA, PROSSEGUIR ➔
            </button>
          </div>
        )}

        {/* STAGE 4: Password Input, Terms Agreement & Final Release */}
        {stage === 4 && (
          <div className="flex flex-col animate-in fade-in duration-150">
            <div className="text-xs font-bold text-white mb-2 flex items-center gap-1">
              <Lock size={14} className="text-[#ff3333]" />
              <span>VALIDAÇÃO DE SENHA E TERMOS DE USO:</span>
            </div>

            <p className="text-[10px] text-[var(--text-muted)] mb-3">
              Insira a senha exata que foi exibida no ecrã de calibração para provar que é o titular desta requisição de *socket*:
            </p>

            {/* Password input */}
            <div className="mb-4">
              <label className="text-[9px] text-[#ff3333] font-bold block mb-1">
                SENHA DE ACESSO:
              </label>
              <input
                type="text"
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
                placeholder="EX: MZ-ENTRY-1234"
                className="w-full bg-black border-2 border-[#ff3333] p-2 text-xs text-white outline-none focus:border-white font-mono text-center tracking-widest"
              />
            </div>

            {/* Terms Consent Box */}
            <div className="bg-[#1a0000] border border-[#ff3333]/40 p-3 mb-4">
              <label className="flex items-start gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="mt-0.5 accent-[#ff3333] cursor-pointer"
                />
                <span className="text-[10px] text-[#ffcccc] leading-relaxed">
                  Sim, aceito que quero entrar na Matrix e concordo integralmente com os Termos de Uso e Privacidade do site. Declaro estar ciente de que a infraestrutura opera sob sigilo, mas que a segurança... <strong className="text-[#ff3333] underline">eshii, ninguém está seguro!</strong>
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
              className="w-full py-3 bg-[#ff3333] hover:bg-[#ff0000] text-black font-extrabold text-xs tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-all shadow-[0_0_15px_rgba(255,51,51,0.4)]"
            >
              <AlertOctagon size={14} />
              CONFIRMAR E DESTRANCAR O KERNEL
            </button>

            {/* Stage back option */}
            <button
              onClick={() => setStage(3)}
              className="mt-2 text-[9px] text-[var(--text-muted)] hover:underline text-center block w-full"
            >
              Esqueceu a senha? Voltar e gerar outro código
            </button>
          </div>
        )}

        {/* Minimalist Footnote */}
        <div className="text-[8px] text-[var(--text-muted)] mt-4 font-mono text-center">
          *O KUVONA não se responsabiliza por perda de pacotes ou feitiçaria no roteador.
        </div>

      </div>

    </div>
  );
};
