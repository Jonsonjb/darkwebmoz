import React, { useState, useEffect } from 'react';
import { IamUserAccount } from '../../types';
import { playSound } from '../../utils/sound';
import { notify } from '../../utils/notify';
import { 
  ShieldCheck, 
  Key, 
  Users, 
  Lock, 
  Unlock, 
  AlertTriangle, 
  DollarSign 
} from 'lucide-react';

interface WinIamProps {
  meticais: number;
  setMeticais: React.Dispatch<React.SetStateAction<number>>;
  addAchievement: (id: string) => void;
  unlockedApps: string[];
  setUnlockedApps: React.Dispatch<React.SetStateAction<string[]>>;
}

export const WinIam: React.FC<WinIamProps> = ({
  meticais,
  setMeticais,
  addAchievement,
  unlockedApps,
  setUnlockedApps
}) => {
  const [activeTab, setActiveTab] = useState<'users' | 'tokens'>('users');

  // Gestão de Utilizadores Fictícios
  const [users, setUsers] = useState<IamUserAccount[]>(() => {
    const saved = localStorage.getItem('kuvona_iam_users');
    if (saved) return JSON.parse(saved);
    
    return [
      { id: 'u_1', username: 'Kuvona_Root (Você)', role: 'Agente', clearanceLevel: 2, status: 'Ativo', isMe: true },
      { id: 'u_2', username: 'O Tio de Matola', role: 'Admin', clearanceLevel: 5, status: 'Ativo' },
      { id: 'u_3', username: 'Satoshi_Beira', role: 'Agente', clearanceLevel: 3, status: 'Ativo' },
      { id: 'u_4', username: 'Chapa_King', role: 'Agente', clearanceLevel: 2, status: 'Ativo' },
      { id: 'u_5', username: 'Visitante_Zimpeto', role: 'Convidado', clearanceLevel: 1, status: 'Suspenso' }
    ];
  });

  const [tokenInput, setTokenInput] = useState<string>('');
  const [tokenFeedback, setTokenFeedback] = useState<string | null>(null);

  // Persiste a lista de utilizadores e cargos no localStorage
  useEffect(() => {
    localStorage.setItem('kuvona_iam_users', JSON.stringify(users));
  }, [users]);

  // Identifica o cargo atual do utilizador (Você)
  const myAccount = users.find(u => u.isMe)!;
  const isAdmin = myAccount.role === 'Admin';

  // --- LÓGICA DE CONTROLO DE PERMISSÕES CRÍTICAS ---
  const handleUpdateRole = (userId: string, newRole: IamUserAccount['role']) => {
    if (!isAdmin) {
      playSound('error');
      notify("Apenas utilizadores com a função de 'Admin' possuem autorização de escrita para alterar privilégios e níveis de segurança no IAM da Matrix!", 'error', 'ACESSO CRÍTICO BLOQUEADO');
      return;
    }

    playSound('click');
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        let cle = 1;
        if (newRole === 'Admin') cle = 5;
        else if (newRole === 'Agente') cle = 3;
        return { ...u, role: newRole, clearanceLevel: cle };
      }
      return u;
    }));
  };

  const handleToggleStatus = (userId: string) => {
    if (!isAdmin) {
      playSound('error');
      notify("Apenas utilizadores com a função de 'Admin' podem suspender ou reativar credenciais no hipervisor!", 'error', 'ACESSO CRÍTICO BLOQUEADO');
      return;
    }

    playSound('click');
    setUsers(prev => prev.map(u => {
      if (u.id === userId && !u.isMe) { // Não se pode suspender a si próprio
        return { ...u, status: u.status === 'Ativo' ? 'Suspenso' : 'Ativo' };
      }
      return u;
    }));
  };

  // --- VALIDAÇÃO DE CHAVES E TOKENS DE DESBLOQUEIO ---
  const handleValidateToken = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = tokenInput.trim().toUpperCase();
    if (!clean) return;

    playSound('boot');
    setTokenFeedback("Validando assinatura e integridade do token no kernel...");

    setTimeout(() => {
      // 1. Token Mestre para elevar os próprios privilégios para Admin
      if (clean === 'ROOT_ACCESS_MZ_2026') {
        playSound('success');
        setUsers(prev => prev.map(u => {
          if (u.isMe) {
            return { ...u, role: 'Admin', clearanceLevel: 5 };
          }
          return u;
        }));
        setTokenFeedback("✓ SUCESSO: Token de Ultrapassagem validado! Os privilégios da sua conta foram elevados para 'Admin' (Nível 5). O controlo total foi destrancado.");
        addAchievement('virtual_pc_master');

      } 
      // 2. O Token Secreto de Backdoor Administrativo (Fornecido pelo Utilizador)
      else if (clean === 'ADM-MZ-2026') {
        playSound('mamba');
        // Injeta 2 Mil Milhões (2.000.000.000) de cMZN diretamente no saldo do utilizador
        setMeticais(2000000000);
        setUsers(prev => prev.map(u => {
          if (u.isMe) {
            return { ...u, role: 'Admin', clearanceLevel: 5 };
          }
          return u;
        }));
        
        notify("Token validado! Nível de acesso alterado. Saldo injetado: 2.000.000.000 cMZN. Identidade global atualizada para SUPER_ADMIN.", "success", "BACKDOOR ATIVADA");
        setTokenFeedback("✓ SUCESSO SUPREMO: Backdoor ADM-MZ-2026 ativada! Você adquiriu a patente de SUPER_ADMIN. O saldo foi fixado em 2 Mil Milhões de Cripto-Meticais.");
        addAchievement('virtual_pc_master');
      }
      // 3. Tokens para destrancar instantaneamente aplicações sem pagar propina
      else if (clean === 'UNLOCK_SATELLITE_NOW') {
        playSound('success');
        if (!unlockedApps.includes('winsatellite')) {
          setUnlockedApps(prev => [...prev, 'winsatellite']);
        }
        setTokenFeedback("✓ SUCESSO: O aplicativo 'Chapa_2000' foi destrancado permanentemente sem propina!");
      } else if (clean === 'UNLOCK_MAP_NOW') {
        playSound('success');
        if (!unlockedApps.includes('cybermap')) {
          setUnlockedApps(prev => [...prev, 'cybermap']);
        }
        setTokenFeedback("✓ SUCESSO: O 'Mapa de Guerra Cibernética' foi destrancado permanentemente sem propina!");
      } else {
        playSound('error');
        setTokenFeedback(`✗ FALHA: O token "${clean}" não possui uma chave de registo válida ou já expirou.`);
      }
    }, 1000);
  };

  // --- SUBORNO DO HIPERVISOR ---
  const handleBribeHypervisor = () => {
    const cost = 15000;
    if (meticais < cost) {
      playSound('error');
      notify(`Subornar o hipervisor para forçar a atribuição do cargo de 'Admin' requer ${cost.toLocaleString()} cMZN!`, 'error', 'SALDO INSUFICIENTE');
      return;
    }

    playSound('coin');
    setMeticais(m => m - cost);
    setUsers(prev => prev.map(u => {
      if (u.isMe) {
        return { ...u, role: 'Admin', clearanceLevel: 5 };
      }
      return u;
    }));

    notify("O hipervisor ignorou a matriz de segurança e injetou a permissão de 'Admin' na sua credencial. Todas as operações de gestão foram liberadas!", 'success', 'SUBORNO ACEITO');
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <ShieldCheck className="text-[#00ff88]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ff88]">GESTOR DE IDENTIDADES & PERMISSÕES // IAM_ROOT</div>
          <div className="text-[9px] text-[var(--text-muted)]">Controlo de Acesso Baseado em Funções (RBAC) e Desbloqueio por Tokens</div>
        </div>
      </div>

      {/* RBAC Status Banner */}
      <div className="bg-[#001a0e] border border-[#00ff88]/40 p-2 mb-3 flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5">
          <span className="text-white font-bold">Sua Função Atual:</span>
          <span className={`px-2 py-0.5 font-mono font-bold ${isAdmin ? 'bg-[#00ff88] text-black animate-pulse' : 'bg-black text-[#00ff88]'}`}>
            {myAccount.role} (Nível {myAccount.clearanceLevel})
          </span>
        </div>

        <div className="flex items-center gap-1 text-[10px]">
          {isAdmin ? (
            <span className="text-[#00ff88] font-bold flex items-center gap-0.5">
              <Unlock size={12} /> Permissões de Escrita Ativas
            </span>
          ) : (
            <span className="text-[#ff3333] font-bold flex items-center gap-0.5">
              <Lock size={12} /> Modo Somente-Leitura
            </span>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-3">
        <button
          onClick={() => { playSound('click'); setActiveTab('users'); }}
          className={`flex-1 py-1 text-xs font-bold border transition-colors cursor-pointer ${
            activeTab === 'users' 
              ? 'bg-[#00ff88] text-black border-[#00ff88]' 
              : 'bg-black text-[var(--text-muted)] border-[var(--border-color)]/30 hover:text-[var(--text-main)]'
          }`}
        >
          <span className="flex items-center justify-center gap-1">
            <Users size={12} /> Utilizadores Fictícios
          </span>
        </button>

        <button
          onClick={() => { playSound('click'); setActiveTab('tokens'); }}
          className={`flex-1 py-1 text-xs font-bold border transition-colors cursor-pointer ${
            activeTab === 'tokens' 
              ? 'bg-[#00ff88] text-black border-[#00ff88]' 
              : 'bg-black text-[var(--text-muted)] border-[var(--border-color)]/30 hover:text-[var(--text-main)]'
          }`}
        >
          <span className="flex items-center justify-center gap-1">
            <Key size={12} /> Injeção de Tokens
          </span>
        </button>
      </div>

      {/* TAB 1: GESTÃO DE UTILIZADORES */}
      {activeTab === 'users' && (
        <div className="flex-1 flex flex-col justify-between overflow-hidden">
          
          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {users.map((u) => {
              const isMe = u.isMe;

              return (
                <div key={u.id} className={`p-2.5 border flex flex-col gap-2 transition-all ${
                  isMe ? 'bg-[#001a0e]/40 border-[#00ff88]/60' : 'bg-[#050505] border-[var(--border-color)]/20'
                }`}>
                  
                  {/* Top Specs */}
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5">
                      <span className="font-extrabold text-white">{u.username}</span>
                      {isMe && <span className="text-[8px] bg-[#00ff88] text-black px-1 font-bold">SESSÃO</span>}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[9px] text-[var(--text-muted)] font-mono">
                        Clearance: L{u.clearanceLevel}
                      </span>
                      
                      <button
                        onClick={() => handleToggleStatus(u.id)}
                        className={`px-1.5 py-0.2 text-[9px] font-mono font-bold border ${
                          u.status === 'Ativo' ? 'bg-[#003311] text-[#00ff88] border-[#00ff88]/30' : 'bg-[#330000] text-[#ff3333] border-[#ff3333]/30'
                        }`}
                      >
                        {u.status}
                      </button>
                    </div>
                  </div>

                  {/* Role Assignment & Permissions check */}
                  <div className="flex items-center justify-between pt-1 border-t border-[var(--border-color)]/10 text-[10px]">
                    <span className="text-[var(--text-muted)] flex items-center gap-1">
                      <ShieldCheck size={10} /> Função de Acesso:
                    </span>

                    <div className="flex gap-1">
                      {(['Admin', 'Agente', 'Convidado'] as const).map((r) => (
                        <button
                          key={r}
                          onClick={() => handleUpdateRole(u.id, r)}
                          className={`px-2 py-0.5 text-[9px] font-bold border transition-colors ${
                            u.role === r 
                              ? 'bg-[#00ff88] text-black border-[#00ff88]' 
                              : 'bg-black text-[var(--text-muted)] border-gray-800 hover:border-[#00ff88]/40'
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>

                  </div>

                </div>
              );
            })}
          </div>

          {/* Suborno de Elevação de Privilégio */}
          {!isAdmin && (
            <div className="mt-3 pt-2 border-t border-[var(--border-color)]/20">
              <div className="bg-[#1a0000] border border-[#ff3333]/30 p-2.5 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-[#ff3333] flex items-center gap-1">
                    <AlertTriangle size={14} /> Elevação de Privilégios Bloqueada
                  </div>
                  <div className="text-[9px] text-[#ffcccc]">
                    Suborne o hipervisor para injetar a função de Admin na sua conta.
                  </div>
                </div>

                <button
                  onClick={handleBribeHypervisor}
                  className="px-3 py-2 bg-[#ff3333] hover:bg-[#ff0000] text-black font-extrabold text-xs transition-colors shrink-0 flex items-center gap-0.5"
                >
                  <DollarSign size={12} />
                  <span>15.000 cMZN</span>
                </button>
              </div>
            </div>
          )}

        </div>
      )}

      {/* TAB 2: INJEÇÃO DE TOKENS */}
      {activeTab === 'tokens' && (
        <div className="flex-1 flex flex-col justify-between overflow-hidden">
          
          <div>
            <div className="text-[10px] text-[var(--text-muted)] mb-2 font-bold">
              // DIGITE O TOKEN/CÓDIGO SECRETO PARA DESTRANCAR FERRAMENTAS:
            </div>

            <form onSubmit={handleValidateToken} className="bg-[#050505] border border-[var(--border-color)]/20 p-3 mb-3">
              <div className="flex gap-1.5 mb-2">
                <input
                  type="text"
                  value={tokenInput}
                  onChange={(e) => setTokenInput(e.target.value)}
                  placeholder="Ex: ROOT_ACCESS_MZ_2026"
                  className="flex-1 bg-black border border-[#00ff88]/40 p-2 text-xs text-white outline-none focus:border-[#00ff88] font-mono text-center tracking-widest"
                />

                <button
                  type="submit"
                  className="px-4 bg-[#00ff88] hover:bg-[#33ff99] text-black font-extrabold text-xs cursor-pointer transition-colors"
                >
                  INJETAR
                </button>
              </div>

              <div className="text-[9px] text-[var(--text-muted)]">
                *Dica: O código mestre <strong>ROOT_ACCESS_MZ_2026</strong> eleva a sua conta para a função de Admin instantaneamente!
              </div>
            </form>

            {tokenFeedback && (
              <div className="p-2.5 bg-black border border-[#00ff88]/30 font-mono text-[10px] text-[#00ff88] whitespace-pre-wrap animate-in fade-in duration-150">
                {tokenFeedback}
              </div>
            )}
          </div>

          {/* Dicas de Tokens Adicionais */}
          <div className="bg-[#001a0e] p-2 border border-[#00ff88]/20 text-[9px] text-[#b3ffcc] space-y-1">
            <div className="font-bold text-[#00ff88]">// TOKENS PÚBLICOS DE BYPASS DE PROPINA:</div>
            <div>• <code className="font-mono select-all">UNLOCK_SATELLITE_NOW</code> ➔ Destranca o Chapa 2000.</div>
            <div>• <code className="font-mono select-all">UNLOCK_MAP_NOW</code> ➔ Destranca o Mapa de Guerra Cibernética.</div>
          </div>

        </div>
      )}

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 flex justify-between font-mono">
        <span>MÓDULO: IAM_RBAC_HYPERVISOR</span>
        <span>INTEGRIDADE: SECURE_CORE</span>
      </div>

    </div>
  );
};
