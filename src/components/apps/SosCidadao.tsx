import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { 
  LifeBuoy, 
  MessageCircle, 
  Share2, 
  ShieldCheck, 
  Copy, 
  Check, 
  ExternalLink,
  HelpCircle,
  AlertTriangle
} from 'lucide-react';

interface SosCidadaoProps {
  addAchievement: (id: string) => void;
}

export const SosCidadao: React.FC<SosCidadaoProps> = ({ addAchievement }) => {
  const [activeTab, setActiveTab] = useState<'whatsapp' | 'facebook' | 'blindagem'>('whatsapp');
  
  // WhatsApp email generation state
  const [phoneNumber, setPhoneNumber] = useState('');
  const [generatedEmail, setGeneratedEmail] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerateEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = phoneNumber.trim();
    if (!clean) return;

    playSound('success');
    const template = `Assunto: Perdido/Roubado: Por favor, desative a minha conta\n\nPara: support@whatsapp.com\n\nOlá Equipa de Suporte do WhatsApp,\n\nO meu telemóvel foi perdido/roubado e perdi todo o acesso ao meu SIM e à minha conta. Solicito a desativação imediata da minha conta de WhatsApp para evitar que os burladores a utilizem para extorquir os meus contactos.\n\nO meu número de telemóvel no formato internacional completo é:\n${clean}\n\nObrigado pela assistência urgente.`;

    setGeneratedEmail(template);
    addAchievement('sos_cidadan_helper');
  };

  const handleCopyEmail = () => {
    if (!generatedEmail) return;
    playSound('click');
    navigator.clipboard.writeText(generatedEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <LifeBuoy className="text-[#00ffff] animate-pulse" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ffff]">CENTRAL DE APOIO AO CIDADÃO // SOS REDES SOCIAIS</div>
          <div className="text-[9px] text-[var(--text-muted)]">Guias e Ferramentas Oficiais para Recuperar Contas Hackeadas ou Perdidas</div>
        </div>
      </div>

      {/* Cidadão Info Banner */}
      <div className="bg-[#001a1a] border border-[#00ffff]/40 p-2 mb-3 text-[10px] text-[#b3ffff] flex items-center gap-2">
        <ShieldCheck size={24} className="text-[#00ffff] shrink-0" />
        <div>
          <span className="font-bold">Serviço de Utilidade Pública:</span> Se perdeu todo o acesso ao seu WhatsApp, Facebook ou Instagram por burla ou roubo, siga as instruções legítimas abaixo para retomar o controlo ou bloquear o uso indevido.
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-3">
        <button
          onClick={() => { playSound('click'); setActiveTab('whatsapp'); }}
          className={`flex-1 py-1 text-xs font-bold border transition-colors cursor-pointer ${
            activeTab === 'whatsapp' 
              ? 'bg-[#00ffff] text-black border-[#00ffff]' 
              : 'bg-black text-[var(--text-muted)] border-[var(--border-color)]/30 hover:text-[var(--text-main)]'
          }`}
        >
          <span className="flex items-center justify-center gap-1">
            <MessageCircle size={12} /> Recuperar WhatsApp
          </span>
        </button>

        <button
          onClick={() => { playSound('click'); setActiveTab('facebook'); }}
          className={`flex-1 py-1 text-xs font-bold border transition-colors cursor-pointer ${
            activeTab === 'facebook' 
              ? 'bg-[#00ffff] text-black border-[#00ffff]' 
              : 'bg-black text-[var(--text-muted)] border-[var(--border-color)]/30 hover:text-[var(--text-main)]'
          }`}
        >
          <span className="flex items-center justify-center gap-1">
            <Share2 size={12} /> Facebook & Insta
          </span>
        </button>

        <button
          onClick={() => { playSound('click'); setActiveTab('blindagem'); }}
          className={`flex-1 py-1 text-xs font-bold border transition-colors cursor-pointer ${
            activeTab === 'blindagem' 
              ? 'bg-[#00ffff] text-black border-[#00ffff]' 
              : 'bg-black text-[var(--text-muted)] border-[var(--border-color)]/30 hover:text-[var(--text-main)]'
          }`}
        >
          <span className="flex items-center justify-center gap-1">
            <ShieldCheck size={12} /> Blindagem / 2FA
          </span>
        </button>
      </div>

      {/* TAB 1: WHATSAPP RECOVERY */}
      {activeTab === 'whatsapp' && (
        <div className="flex-1 flex flex-col justify-between overflow-y-auto pr-1">
          
          <div className="space-y-3">
            
            {/* Passo 1 */}
            <div className="bg-[#050505] border border-[var(--border-color)]/20 p-2.5">
              <div className="text-xs font-bold text-white mb-1 flex items-center gap-1">
                <span className="bg-[#00ffff] text-black px-1.5 py-0.2 rounded font-mono text-[10px]">PASSO 1</span>
                <span>Tentar Recuperar via SMS (Imediato)</span>
              </div>
              <p className="text-[10px] text-[var(--text-main)] leading-relaxed">
                Se ainda possui o seu cartão SIM físico, reinstale o WhatsApp, insira o seu número e introduza o código de 6 dígitos recebido por SMS. Isto ejetará automaticamente o burlador de qualquer outra sessão ativa.
              </p>
            </div>

            {/* Passo 2: Gerador de Email de Desativação */}
            <div className="bg-[#001a1a] border border-[#00ffff]/30 p-2.5">
              <div className="text-xs font-bold text-[#00ffff] mb-1 flex items-center gap-1">
                <span className="bg-[#00ffff] text-black px-1.5 py-0.2 rounded font-mono text-[10px]">PASSO 2</span>
                <span>Sem Acesso ao SIM? Gerar E-mail de Bloqueio</span>
              </div>
              <p className="text-[10px] text-[var(--text-muted)] mb-2">
                Se os burladores ativaram o PIN e não consegue entrar, ou se perdeu o SIM, deve enviar um e-mail urgente para o suporte oficial da Meta para desativar a conta. Insira o seu número abaixo para gerar o e-mail oficial:
              </p>

              <form onSubmit={handleGenerateEmail} className="flex gap-1.5 mb-2">
                <input
                  type="text"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="Ex: +258 84 111 2233"
                  className="flex-1 bg-black border border-[#00ffff]/40 p-1.5 text-xs text-white outline-none focus:border-[#00ffff] font-mono"
                />

                <button
                  type="submit"
                  className="px-3 bg-[#00ffff] hover:bg-[#33ffff] text-black font-extrabold text-xs cursor-pointer transition-colors"
                >
                  GERAR E-MAIL
                </button>
              </form>

              {generatedEmail && (
                <div className="bg-black p-2 border border-[#00ffff]/20 relative">
                  <div className="flex items-center justify-between mb-1 border-b border-[#00ffff]/10 pb-1">
                    <span className="text-[8px] text-[var(--text-muted)] font-bold">TEXTO OFICIAL PARA ENVIO:</span>
                    <button
                      onClick={handleCopyEmail}
                      className="text-[#00ffff] hover:text-white transition-colors flex items-center gap-0.5 text-[9px]"
                    >
                      {copied ? <Check size={10} /> : <Copy size={10} />}
                      <span>{copied ? 'Copiado!' : 'Copiar E-mail'}</span>
                    </button>
                  </div>

                  <div className="text-[10px] text-[#00ffff] font-mono whitespace-pre-wrap select-all max-h-32 overflow-y-auto">
                    {generatedEmail}
                  </div>
                </div>
              )}
            </div>

            {/* Passo 3 */}
            <div className="bg-[#050505] border border-[var(--border-color)]/20 p-2.5">
              <div className="text-xs font-bold text-white mb-1 flex items-center gap-1">
                <span className="bg-[#00ffff] text-black px-1.5 py-0.2 rounded font-mono text-[10px]">PASSO 3</span>
                <span>Recuperação do Cartão SIM</span>
              </div>
              <p className="text-[10px] text-[var(--text-main)] leading-relaxed">
                Dirija-se imediatamente a uma loja oficial da sua operadora (Vodacom, Mcel ou Movitel) com o seu B.I. para solicitar a segunda via do cartão SIM. Assim que o novo SIM for ativado, o cartão do burlador será desativado.
              </p>
            </div>

          </div>

          <div className="mt-3 pt-2 border-t border-[var(--border-color)]/20 flex items-center justify-between text-[8px] text-[var(--text-muted)]">
            <span>TEMPO DE RESPOSTA META: 24h a 48h</span>
            <span className="text-[#00ffff]">Suporte Gratuito</span>
          </div>

        </div>
      )}

      {/* TAB 2: FACEBOOK & INSTAGRAM RECOVERY */}
      {activeTab === 'facebook' && (
        <div className="flex-1 flex flex-col justify-between overflow-y-auto pr-1">
          
          <div className="space-y-3">
            
            <div className="bg-[#050505] border border-[var(--border-color)]/20 p-2.5">
              <div className="text-xs font-bold text-white mb-1">
                Conta de Facebook Hackeada?
              </div>
              <p className="text-[10px] text-[var(--text-muted)] leading-relaxed mb-2.5">
                Se os burladores alteraram a sua senha, e-mail ou número de telefone e não consegue iniciar sessão, deve utilizar a ferramenta de compromisso oficial da Meta:
              </p>

              <a
                href="https://www.facebook.com/hacked"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSound('success')}
                className="w-full py-2 bg-[#1a2b3c] hover:bg-[#2b4257] border border-[#00ffff]/40 text-[#00ffff] font-bold text-xs flex items-center justify-center gap-1 transition-colors"
              >
                <span>Acessar Portal: facebook.com/hacked</span>
                <ExternalLink size={12} />
              </a>
            </div>

            <div className="bg-[#050505] border border-[var(--border-color)]/20 p-2.5">
              <div className="text-xs font-bold text-white mb-1">
                Conta de Instagram Hackeada?
              </div>
              <p className="text-[10px] text-[var(--text-muted)] leading-relaxed mb-2.5">
                Para o Instagram, se perdeu o acesso, deve utilizar o portal de resgate próprio. Permite solicitar uma selfie de vídeo para confirmar a sua identidade facial:
              </p>

              <a
                href="https://www.instagram.com/hacked"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSound('success')}
                className="w-full py-2 bg-[#3c1a2b] hover:bg-[#572b42] border border-[#ff00ff]/40 text-[#ffb3ff] font-bold text-xs flex items-center justify-center gap-1 transition-colors"
              >
                <span>Acessar Portal: instagram.com/hacked</span>
                <ExternalLink size={12} />
              </a>
            </div>

            {/* Dicas de Resgate */}
            <div className="bg-black p-2 border border-[var(--border-color)]/10">
              <div className="text-[10px] text-[#00ffff] font-bold mb-1 flex items-center gap-1">
                <HelpCircle size={10} />
                <span>DICAS VITAIS DE RESGATE:</span>
              </div>
              <ul className="text-[9px] text-[var(--text-main)] space-y-1 list-disc list-inside">
                <li>Utilize um telemóvel ou computador onde <strong>já tenha iniciado sessão</strong> anteriormente (o sistema reconhece o IP e os cookies).</li>
                <li>Se solicitar envio de B.I., garanta que a foto está bem iluminada.</li>
                <li>Não pague a supostos "hackers do Instagram" para recuperar contas; utilize apenas os links oficiais acima.</li>
              </ul>
            </div>

          </div>

          <div className="mt-3 pt-2 border-t border-[var(--border-color)]/20 text-[8px] text-[var(--text-muted)] text-center">
            *Os links redirecionam para os servidores seguros e verificados da Meta Inc.
          </div>

        </div>
      )}

      {/* TAB 3: BLINDAGEM E PROTEÇÃO (2FA) */}
      {activeTab === 'blindagem' && (
        <div className="flex-1 flex flex-col justify-between overflow-y-auto pr-1">
          
          <div className="space-y-2.5">
            
            <div className="bg-[#001a0e] border border-[#00ff88]/30 p-2.5">
              <div className="text-xs font-bold text-[#00ff88] mb-1 flex items-center gap-1">
                <ShieldCheck size={14} />
                <span>Como Blindar o seu WhatsApp (Ativar 2FA)</span>
              </div>
              <p className="text-[10px] text-[var(--text-main)] leading-relaxed mb-2">
                A Autenticação de Dois Fatores cria um PIN de 6 dígitos que será exigido sempre que tentar registar o seu número num novo telemóvel, impedindo a clonagem.
              </p>
              
              <div className="bg-black p-1.5 border border-[#00ff88]/20 font-mono text-[9px] text-white space-y-0.5">
                <div>1. Abra o WhatsApp e vá a <strong>Configurações</strong>.</div>
                <div>2. Toque em <strong>Conta</strong> ➔ <strong>Verificação em duas etapas</strong>.</div>
                <div>3. Toque em <strong>Ativar</strong> e crie um PIN de 6 dígitos que não esqueça.</div>
                <div>4. Insira um endereço de e-mail válido para caso precise redefinir o PIN.</div>
              </div>
            </div>

            <div className="bg-[#1a0000] border border-[#ff3333]/30 p-2.5">
              <div className="text-xs font-bold text-[#ff3333] mb-1 flex items-center gap-1">
                <AlertTriangle size={14} />
                <span>Como Evitar Burlas de Engenharia Social</span>
              </div>
              
              <ul className="text-[9px] text-[#ffcccc] space-y-1 list-disc list-inside">
                <li><strong>Nunca partilhe códigos de 6 dígitos</strong> recebidos por SMS com ninguém, mesmo que a pessoa afirme ser da operadora ou familiar.</li>
                <li>O M-Pesa, e-Mola e os bancos <strong>nunca ligam</strong> a pedir a sua senha ou PIN para "atualizar o sistema".</li>
                <li>Desconfie de links recebidos no WhatsApp que prometem empregos fáceis ou prémios em dinheiro.</li>
              </ul>
            </div>

          </div>

          <div className="mt-3 pt-2 border-t border-[var(--border-color)]/20 text-[8px] text-[var(--text-muted)] text-center">
            A literacia digital é o seu firewall biológico mais forte.
          </div>

        </div>
      )}

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 flex justify-between font-mono">
        <span>MÓDULO: SOS_CIDADÃO_MZ</span>
        <span>ACESSO: LIVRE E GRATUITO</span>
      </div>

    </div>
  );
};
