import React, { useState } from 'react';
import { playSound } from '../../utils/sound';
import { 
  UserCheck, 
  Key, 
  MapPin, 
  Copy, 
  Check, 
  RefreshCw,
  FileText
} from 'lucide-react';

interface SecretIdentity {
  alias: string;
  fullName: string;
  birthDate: string;
  address: string;
  pgpKey: string;
  clearance: string;
}

export const WinIdgen: React.FC = () => {
  const [identity, setIdentity] = useState<SecretIdentity | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const firstNames = ['Zaqueu', 'Mondlane', 'Josina', 'Samora', 'Graça', 'Filipe', 'Eduardo', 'Paulina'];
  const lastNames = ['Sithole', 'Machel', 'Chissano', 'Zandamela', 'Khangela', 'Nhangau', 'Tembe', 'Langa'];
  const aliases = ['O Mamba_Z80', 'Sombra da Matola', 'O Tio do EASSy', 'King_Xipamanine', 'Operador_Seacom', 'Capivara_Root'];
  const addresses = [
    'Bairro Matola A, Rua da Texlom, Quarteirão 12',
    'Maxixe, Av. da Liberdade, Próximo ao Cais',
    'Beira, Bairro do Macuti, Rua 4',
    'Nampula, Av. das FPLM, Prédio dos CFM',
    'Maputo, Bairro do Museu, Av. Patrice Lumumba'
  ];

  const handleGenerate = () => {
    playSound('boot');
    setIsGenerating(true);

    setTimeout(() => {
      playSound('success');
      setIsGenerating(false);

      const fName = firstNames[Math.floor(Math.random() * firstNames.length)];
      const lName = lastNames[Math.floor(Math.random() * lastNames.length)];
      const alias = aliases[Math.floor(Math.random() * aliases.length)];
      const addr = addresses[Math.floor(Math.random() * addresses.length)];

      // Random birthday
      const year = Math.floor(1975 + Math.random() * 30);
      const month = String(Math.floor(1 + Math.random() * 12)).padStart(2, '0');
      const day = String(Math.floor(1 + Math.random() * 28)).padStart(2, '0');

      // PGP Key generation
      const randHex1 = Math.floor(Math.random() * 100000000).toString(16).toUpperCase();
      const randHex2 = Math.floor(Math.random() * 100000000).toString(16).toUpperCase();
      const pgp = `-----BEGIN PGP PUBLIC KEY BLOCK-----\nVersion: KuvonaPGP v2.0-MZ\n\nmQENBFzX...[MZ_SHADOW_KEY_0x${randHex1}_${randHex2}]...==\n-----END PGP PUBLIC KEY BLOCK-----`;

      setIdentity({
        alias,
        fullName: `${fName} ${lName}`,
        birthDate: `${day}/${month}/${year}`,
        address: addr,
        pgpKey: pgp,
        clearance: 'NÍVEL_ELITE // COBERTURA TOTAL'
      });
    }, 800);
  };

  const handleCopyPGP = () => {
    if (!identity) return;
    playSound('click');
    navigator.clipboard.writeText(identity.pgpKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <UserCheck className="text-[#00ffff]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ffff]">GERADOR DE IDENTIDADE FALSA // RPG_IDGEN</div>
          <div className="text-[9px] text-[var(--text-muted)]">Criação de Perfis Subversivos de Agentes com Chaves PGP para o Mercado Negro</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col justify-between max-w-md mx-auto w-full">
        
        {!identity ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-2">
            <FileText size={48} className="text-[#00ffff] mb-3 animate-pulse" />
            <div className="text-xs font-bold text-white mb-2">
              NENHUM PERFIL DE AGENTE ATIVO
            </div>
            <p className="text-[10px] text-[var(--text-muted)] leading-relaxed mb-6 max-w-xs">
              Gere um perfil sintético de espionagem para atuar no mercado negro da MZN-Matrix. O motor atribui nomes encriptados, moradas na Matola ou Maxixe e chaves PGP nativas.
            </p>

            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full py-3 bg-[#00ffff] hover:bg-[#33ffff] text-black font-extrabold text-xs tracking-wider transition-colors shadow-[0_0_15px_rgba(0,255,255,0.4)] disabled:opacity-40"
            >
              {isGenerating ? 'SINTETIZANDO DADOS...' : 'SINTETIZAR IDENTIDADE SECRETA'}
            </button>
          </div>
        ) : (
          <div className="space-y-3 animate-in fade-in duration-150">
            
            {/* ID Card */}
            <div className="bg-[#001a1a] border-2 border-[#00ffff] p-3 relative shadow-[inset_0_0_15px_rgba(0,255,255,0.15)]">
              
              <div className="flex justify-between items-center text-[9px] text-[#00ffff] font-mono mb-2">
                <span>IDENTIDADE SINTÉTICA // KUVONA_ID</span>
                <span className="bg-black px-1.5 py-0.5 border border-[#00ffff]/40 font-bold">
                  {identity.clearance}
                </span>
              </div>

              {/* Core fields */}
              <div className="space-y-1.5">
                <div>
                  <span className="text-[8px] text-[var(--text-muted)] block">CODENOME / ALIAS:</span>
                  <span className="text-sm font-extrabold text-white">{identity.alias}</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-[8px] text-[var(--text-muted)] block">NOME COMPLETO:</span>
                    <span className="text-xs font-bold text-[var(--text-main)]">{identity.fullName}</span>
                  </div>

                  <div>
                    <span className="text-[8px] text-[var(--text-muted)] block">DATA DE NASCIMENTO:</span>
                    <span className="text-xs font-bold text-[var(--text-main)]">{identity.birthDate}</span>
                  </div>
                </div>

                <div>
                  <span className="text-[8px] text-[var(--text-muted)] block">MORADA FICTÍCIA:</span>
                  <span className="text-xs font-bold text-white flex items-center gap-1">
                    <MapPin size={10} className="text-[#00ffff]" />
                    <span>{identity.address}</span>
                  </span>
                </div>
              </div>

              {/* Subtle visual chip decal */}
              <div className="absolute top-12 right-3 w-8 h-6 border-2 border-[#00ffff]/30 rounded-sm flex items-center justify-center opacity-40">
                <div className="w-4 h-3 bg-[#00ffff]" />
              </div>

            </div>

            {/* PGP Box */}
            <div className="bg-black p-2.5 border border-[#00ffff]/30">
              <div className="flex items-center justify-between text-[9px] mb-1">
                <span className="text-[var(--text-muted)] font-bold flex items-center gap-1">
                  <Key size={10} className="text-[#00ffff]" />
                  CHAVE PGP PÚBLICA ATRIBUÍDA:
                </span>

                <button
                  onClick={handleCopyPGP}
                  className="text-[#00ffff] hover:underline flex items-center gap-0.5"
                >
                  {copied ? <Check size={8} /> : <Copy size={8} />}
                  <span>{copied ? 'Copiada!' : 'Copiar PGP'}</span>
                </button>
              </div>

              <div className="bg-[#020505] p-2 border border-[#00ffff]/10 font-mono text-[9px] text-[#00ffff] select-all whitespace-pre-wrap">
                {identity.pgpKey}
              </div>
            </div>

            {/* Reset Button */}
            <button
              onClick={handleGenerate}
              className="w-full py-2 bg-black hover:bg-[#00ffff]/20 border border-[#00ffff] text-[#00ffff] font-bold text-xs transition-colors flex items-center justify-center gap-1"
            >
              <RefreshCw size={10} />
              <span>GERAR NOVA IDENTIDADE</span>
            </button>

          </div>
        )}

      </div>

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 flex justify-between font-mono">
        <span>SISTEMA: KUVONA_IDENTITY_FORGER</span>
        <span>VALIDAÇÃO: ASSINATURA LOCAL</span>
      </div>

    </div>
  );
};
