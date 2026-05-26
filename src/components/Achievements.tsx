import React from 'react';
import { Achievement } from '../types';
import { Award, Lock, CheckCircle } from 'lucide-react';

interface AchievementsProps {
  unlockedIds: string[];
  onClose: () => void;
}

export const Achievements: React.FC<AchievementsProps> = ({ unlockedIds, onClose }) => {
  const allAchievements: Achievement[] = [
    {
      id: 'mamba_virus',
      title: 'Sobrevivente da Mamba',
      description: 'Disparou a simulação visual do vírus letal Mamba Negra no Terminal_Root.sh.'
    },
    {
      id: 'blackout_master',
      title: 'Sobrevivente do Apagão',
      description: 'Ativou o gerador a diesel após um corte de energia da EDM para restaurar a rede.'
    },
    {
      id: 'xitique_member',
      title: 'Cadete do Xitique',
      description: 'Contribuiu com seus Cripto-Meticais para a sagrada roda do Xitique.'
    },
    {
      id: 'xitique_jackpot',
      title: 'O Rei da Rotação',
      description: 'Puxou o bolo acumulado do Xitique com extrema destreza e sorte.'
    },
    {
      id: 'mistic_scanner',
      title: 'Alvo de Inveja',
      description: 'O Scan_Feitico detectou que o vizinho do 3º andar amarrou a sua conexão de internet.'
    },
    {
      id: 'rude_translator',
      title: 'Saco de Carne Resiliente',
      description: 'Suportou os insultos da Consciência do Silício no Tradutor Rude.'
    },
    {
      id: 'real_downloads',
      title: 'Entusiasta Open-Source',
      description: 'Acessou o repositório oculto de utilitários reais para profissionais de TI.'
    },
    {
      id: 'wifi_interceptor',
      title: 'Ladrão de Sinal',
      description: 'Quebrou a segurança e interceptou pacotes no Wi-Fi do vizinho.'
    },
    {
      id: 'time_travel_1982',
      title: 'Viajante Fósforo Verde',
      description: 'Voltou no tempo para o ano de 1982 usando a Wayback Engine.'
    },
    {
      id: 'time_travel_2088',
      title: 'Testemunha da Queda',
      description: 'Avançou para 2088 e presenciou o colapso da IA de Controle Central.'
    },
    {
      id: 'chapa_hyperdrive_win',
      title: 'Mestre da Estrada',
      description: 'Entregou com sucesso um pacote de alta latência usando o Chapa 100 Hyperdrive.'
    },
    {
      id: 'mercado_buyer',
      title: 'Cliente do Xipamanine',
      description: 'Adquiriu modificadores permanentes e licenças obscuras no Mercado Clandestino.'
    },
    {
      id: 'cyber_oracle',
      title: 'Iniciado nos Ossos',
      description: 'Lançou os búzios divinatórios na placa-mãe e obteve conselhos ancestrais.'
    },
    {
      id: 'darkweb_explorer',
      title: 'Navegador Clandestino',
      description: 'Conectou-se a serviços ocultos da Dark Web através dos túneis do DarkWeBMoz.'
    },
    {
      id: 'darkweb_hacker',
      title: 'Extrator de Fragmentos',
      description: 'Injetou scripts de ofuscação e extraiu Meticais diretamente de nós em cebola.'
    },
    {
      id: 'p2p_syndicate_buyer',
      title: 'Agente Duplo 24h',
      description: 'Adquiriu contas descartáveis com senhas secretas no P2P Syndicate.'
    },
    {
      id: 'p2p_syndicate_seller',
      title: 'Fornecedor de Chaves',
      description: 'Publicou seus próprios exploits e senhas coletadas no mercado P2P.'
    },
    {
      id: 'remote_rig_installer',
      title: 'Administrador Zumbi',
      description: 'Instalou programas e payloads de alto nível nos discos do Remote_Rig_OS.'
    },
    {
      id: 'remote_rig_task_done',
      title: 'Automação Subversiva',
      description: 'Concluiu tarefas autônomas de longo prazo nos zumbis do sistema.'
    },
    {
      id: 'cyber_warfare_master',
      title: 'General da Matrix',
      description: 'Comprometeu a infraestrutura de nós no Mapa Tático de Guerra Cibernética.'
    },
    {
      id: 'arcade_snake_master',
      title: 'Encantador de Mambas',
      description: 'Dominou a direção e alimentou o vírus Snake Mamba Negra no fliperama.'
    },
    {
      id: 'arcade_sapper_master',
      title: 'Especialista em Minas',
      description: 'Realizou uma varredura de memória perfeita no Sapper Clandestino.'
    },
    {
      id: 'binary_decoder_master',
      title: 'O Tradutor de Silício',
      description: 'Decodificou sequências em hexadecimal para extrair vouchers de acesso.'
    },
    {
      id: 'underground_chatter',
      title: 'Agente do IRC',
      description: 'Comunicou-se ativamente com bots e agentes nos canais do Syndicate Chat.'
    },
    {
      id: 'explorer_executor',
      title: 'Injetor de Shell',
      description: 'Inspecionou e executou scripts com sucesso diretamente no disco virtual.'
    },
    {
      id: 'exchange_high_roller',
      title: 'Broker Corporativo',
      description: 'Fechou contratos de dados de alto valor no High Roller Exchange.'
    },
    {
      id: 'telegram_leaker',
      title: 'Vazador do KuvonaGram',
      description: 'Interagiu e ejetou pacotes confidenciais nas conversas do Telegram.'
    },
    {
      id: 'localhost_downloader',
      title: 'Engenheiro do Localhost',
      description: 'Efetuou downloads de blobs e arquivos físicos reais direto para a máquina.'
    },
    {
      id: 'academy_scholar',
      title: 'Cadete da KAYA MOZ',
      description: 'Concluiu módulos de cibersegurança e gabaritou os quizzes com êxito.'
    },
    {
      id: 'academy_lab_master',
      title: 'Auditor de Sandbox',
      description: 'Injetou e analisou comandos de defesa na máquina virtual isolada.'
    },
    {
      id: 'burlas_interceptor',
      title: 'O Flagelo da Cela',
      description: 'Rastreou o sinal e confiscou com sucesso o saldo ilícito de burladores.'
    },
    {
      id: 'radio_ptt_agent',
      title: 'Operador de PTT',
      description: 'Modulou a voz de forma volátil no Walkie-Talkie e acionou relés satíricos.'
    },
    {
      id: 'virtual_sim_burner',
      title: 'Fantasma do M-Pesa',
      description: 'Criou um SIM Virtual, utilizou para receber Xitique ou pagamentos e o queimou.'
    },
    {
      id: 'sos_cidadan_helper',
      title: 'Cidadão Resiliente',
      description: 'Gerou e-mails e utilizou os canais oficiais para blindar e resgatar contas.'
    },
    {
      id: 'code_tester_expert',
      title: 'Engenheiro de JIT',
      description: 'Testou e compilou código JIT na máquina virtual de desenvolvimento.'
    },
    {
      id: 'virtual_pc_master',
      title: 'Hipervisor de Bolso',
      description: 'Instalou pacotes e controlou o Sub-Sistema Operacional emulado do Virtual PC.'
    },
    {
      id: 'blackout_master',
      title: 'Sobrevivente do Apagão',
      description: 'Ativou o gerador a diesel de emergência para retomar a energia após um blecaute total.'
    },
    {
      id: 'mistic_scanner',
      title: 'Alvo de Inveja',
      description: 'O Scan_Feitico detectou que o vizinho do 3º andar amarrou a sua conexão de internet.'
    },
    {
      id: 'panic_button_pic',
      title: 'Fugitivo da PIC',
      description: 'Pressionou o Botão de Pânico pela primeira vez para ejetar todas as variáveis e fugir do rastreamento.'
    }
  ];

  return (
    <div className="absolute inset-0 bg-black/90 z-[15000] flex flex-col items-center justify-center p-4 select-none animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-[var(--bg-window)] border-2 border-[var(--border-color)] p-4 flex flex-col max-h-[85vh] shadow-[0_0_30px_rgba(0,255,65,0.3)]">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--border-color)]/40 pb-2 mb-3">
          <div className="flex items-center gap-2">
            <Award className="text-[var(--text-main)] animate-pulse" size={20} />
            <div>
              <div className="text-sm font-bold text-[var(--text-main)] tracking-wider">
                CONQUISTAS DO UNDERGROUND
              </div>
              <div className="text-[9px] text-[var(--text-muted)]">
                Registro de Subversão e Mérito Hacker
              </div>
            </div>
          </div>

          <div className="text-xs font-mono text-[var(--text-main)] bg-black px-2 py-1 border border-[var(--border-color)]/30">
            {unlockedIds.length} / {allAchievements.length}
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {allAchievements.map((ach) => {
            const isUnlocked = unlockedIds.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={`p-2.5 border flex items-start gap-3 transition-all ${
                  isUnlocked 
                    ? 'bg-black/80 border-[var(--border-color)]/60' 
                    : 'bg-black/30 border-[var(--border-color)]/10 opacity-50'
                }`}
              >
                <div className={`mt-0.5 p-1 bg-black border ${isUnlocked ? 'border-[var(--text-main)] text-[var(--text-main)]' : 'border-gray-800 text-gray-700'}`}>
                  {isUnlocked ? <CheckCircle size={16} /> : <Lock size={16} />}
                </div>

                <div className="flex-1">
                  <div className={`text-xs font-bold ${isUnlocked ? 'text-[var(--text-main)]' : 'text-gray-500'}`}>
                    {ach.title}
                  </div>
                  <div className="text-[10px] text-[var(--text-muted)] mt-0.5 leading-relaxed">
                    {isUnlocked ? ach.description : '/// CONQUISTA BLOQUEADA /// Continue explorando o ecossistema.'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-3 pt-2 border-t border-[var(--border-color)]/30 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[var(--text-main)] text-black font-extrabold text-xs hover:bg-[var(--text-muted)] transition-colors cursor-pointer"
          >
            VOLTAR AO MATRIX
          </button>
        </div>

      </div>
    </div>
  );
};
