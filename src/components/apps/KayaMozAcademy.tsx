import React, { useState } from 'react';
import { AcademyLesson, LabTask } from '../../types';
import { playSound } from '../../utils/sound';
import { 
  GraduationCap, 
  Terminal, 
  HelpCircle, 
  CheckCircle, 
  AlertTriangle, 
  BookOpen, 
  Sparkles, 
  ShieldCheck, 
  Check
} from 'lucide-react';

interface KayaMozAcademyProps {
  meticais: number;
  setMeticais: React.Dispatch<React.SetStateAction<number>>;
  p2pListings: { seller: string; title: string; cost: number }[];
  addAchievement: (id: string) => void;
}

export const KayaMozAcademy: React.FC<KayaMozAcademyProps> = ({
  setMeticais,
  p2pListings,
  addAchievement
}) => {
  const [activeTab, setActiveTab] = useState<'lessons' | 'lab' | 'influencer'>('lessons');

  // --- LESSONS & QUIZ STATE ---
  const lessons: AcademyLesson[] = [
    {
      id: 'les_1',
      title: 'Conceito Básico de Hacker',
      level: 'iniciante',
      category: 'Fundamentos',
      content: 'Um "Hacker" não é um criminoso por definição. É um explorador criativo de sistemas que entende o funcionamento de tecnologias a fundo para modificá-las ou otimizá-las. Em cibersegurança, dividimos em "White Hats" (Defensores Éticos), "Black Hats" (Invasores Maliciosos) e "Grey Hats" (Mercenários Neutros).',
      quiz: {
        question: 'Qual é o principal objetivo de um Hacker Ético (White Hat)?',
        options: [
          'Roubar Cripto-Meticais e derrubar a rede da EDM.',
          'Identificar e corrigir vulnerabilidades antes que sejam exploradas.',
          'Vender pacotes de dados no Xipamanine Clandestino.',
          'Ofuscar o rastro de conexões Wi-Fi sem pagar a operadora.'
        ],
        correctIndex: 1,
        explanation: 'Os White Hats atuam com autorização para auditar sistemas, reportando falhas e ajudando organizações a fecharem suas brechas de segurança.'
      }
    },
    {
      id: 'les_2',
      title: 'Esquiva e Defesa de Redes',
      level: 'iniciante',
      category: 'Cibersegurança',
      content: 'Para se esquivar de ataques (como *Sniffing* em Wi-Fis públicos ou *DDoS*), é vital ofuscar sua identidade. Utilize protocolos como a encriptação de ponta a ponta, altere seu endereço MAC periodicamente e evite o roteamento por relés de tráfego que praticam estrangulamento de pacotes.',
      quiz: {
        question: 'Qual técnica básica ajuda a proteger seus dados em uma rede Wi-Fi pública?',
        options: [
          'Desativar o antivírus para economizar bateria e CPU.',
          'Utilizar túneis VPN com encriptação forte (como o MatapaCrypt).',
          'Enviar chaves mestras em texto puro nos canais de Telegram.',
          'Aumentar o brilho da tela para afastar curiosos biológicos.'
        ],
        correctIndex: 1,
        explanation: 'A VPN cria um túnel cifrado que impede que atacantes na mesma rede local interceptem e leiam seus pacotes de dados.'
      }
    },
    {
      id: 'les_3',
      title: 'Engenharia de Payloads & Bots',
      level: 'avancado',
      category: 'Ofensiva & Automação',
      content: 'A automação cibernética permite criar "Bots" que escutam requisições de clientes, como em relés do Telegram ou WebSockets. Um *Payload* é o fragmento de código que executa a ação final (seja abrir um *shell* reverso ou injetar chaves no registro da máquina).',
      quiz: {
        question: 'O que é um "Payload" no contexto de uma invasão ou automação?',
        options: [
          'A taxa que a operadora cobra por pacotes de streaming.',
          'O cabo de fibra óptica submarino que liga Maputo à Beira.',
          'A carga útil ou código executável encarregado de realizar a ação final.',
          'O saldo acumulado na roda semanal do Xitique.'
        ],
        correctIndex: 2,
        explanation: 'O Payload é a parte do código de um exploit que realiza a atividade maliciosa ou utilitária no sistema alvo após a quebra da segurança.'
      }
    },
    {
      id: 'les_4',
      title: 'Termos de Uso & Ética Hacker',
      level: 'avancado',
      category: 'Legislação',
      content: 'O acesso a sistemas alheios sem consentimento explícito viola os Termos de Uso e as leis cibernéticas. O objetivo da KAYA MOZ ACADEMY é capacitar os cadetes a entenderem a mecânica dos ataques para que possam arquitetar defensivas impenetráveis e proteger a Matrix Moçambicana.',
      quiz: {
        question: 'Por que o consentimento é o pilar da Ética Hacker moderna?',
        options: [
          'Porque sem consentimento, o processador Z80 trava em loop infinito.',
          'Porque separa a auditoria de segurança legítima do crime cibernético.',
          'Para garantir que os vouchers da Dark Web tenham paridade ímpar.',
          'Para que a Inteligência Artificial não revele o nome dos usuários.'
        ],
        correctIndex: 1,
        explanation: 'A autorização formal (contratos e escopo) é o que legaliza o teste de intrusão, protegendo tanto o profissional quanto a infraestrutura auditada.'
      }
    },
    {
      id: 'les_5',
      title: 'Growth Hacking & Algoritmos',
      level: 'avancado',
      category: 'Monetização & Redes',
      content: 'Para "burlar" organicamente motores de recomendação (TikTok, Reels) e viralizar, deve-se explorar seus pontos cegos: o algoritmo foca primariamente no "Watch Time" (Retenção) e "Looping". \n\n• Truques: Utilize *hooks* visuais nos primeiros 1.5s e crie *loops* sem final óbvio.\n• Hashtags (#): Mescle 2 de nicho amplo (#Foryou, #Viral) com 3 hiper-segmentadas (#MozMatrix, #MaputoTech) para forçar a indexação inicial em *clusters* de teste de alta propensão de clique.',
      quiz: {
        question: 'Qual é a métrica primária que força o algoritmo a impulsionar um vídeo para a aba "For You"?',
        options: [
          'A quantidade de Cripto-Meticais na carteira do criador.',
          'A taxa de retenção (Watch Time) e a completude em loop.',
          'O uso exclusivo de fontes monoespaçadas verdes.',
          'A ausência completa de descrições e legendas.'
        ],
        correctIndex: 1,
        explanation: 'Motores de recomendação modernos priorizam o tempo que o usuário passa assistindo à peça. Vídeos com alta retenção e que rodam em loop são classificados como de altíssimo interesse.'
      }
    },
    {
      id: 'les_6',
      title: 'Engenharia Reversa & Disassembly',
      level: 'avancado',
      category: 'Ofensiva & Análise',
      content: 'A Engenharia Reversa consiste em descompilar um binário compilado (como um .exe ou .sys) para seu código Assembly original. Isso permite entender a lógica interna sem ter acesso ao código-fonte, descobrindo rotinas ocultas, *backdoors* ou chaves de *hardcoding* de comunicação P2P.',
      quiz: {
        question: 'O que um analista busca primariamente ao realizar Engenharia Reversa em um malware?',
        options: [
          'Aumentar o clock do processador para 4 GHz.',
          'Compreender a lógica interna, vetores de infecção e servidores de C2.',
          'Garantir que a operadora de celular não aplique taxas extras.',
          'Fazer o vídeo do TikTok rodar na velocidade 2x.'
        ],
        correctIndex: 1,
        explanation: 'A descompilação permite mapear o comportamento do software hostil, permitindo criar vacinas ou regras de bloqueio no firewall.'
      }
    },
    {
      id: 'les_7',
      title: 'Criptografia Pós-Quântica',
      level: 'avancado',
      category: 'Cibersegurança',
      content: 'Com a iminência de computadores quânticos capazes de quebrar o algoritmo RSA e curvas elípticas tradicionais através do Algoritmo de Shor, a segurança moderna migra para a "Criptografia Pós-Quântica", baseada em problemas matemáticos complexos como *Lattices* (Reticulados) que resistem ao processamento multidimensional.',
      quiz: {
        question: 'Por que a criptografia RSA tradicional é considerada vulnerável a futuros computadores quânticos?',
        options: [
          'Porque o RSA consome muita energia da rede da EDM.',
          'Devido à capacidade quântica de fatorar números primos gigantescos quase instantaneamente.',
          'Porque os *hashes* MD5 são mais curtos e rápidos.',
          'Porque os cabos submarinos Seacom não suportam pacotes cifrados.'
        ],
        correctIndex: 1,
        explanation: 'O Algoritmo de Shor rodando em hardware quântico resolve o problema da fatoração de inteiros em tempo polinomial, quebrando a base de segurança do RSA.'
      }
    }
  ];

  const [selectedLessonId, setSelectedLessonId] = useState<string>('les_1');
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizStatus, setQuizStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);

  const selectedLesson = lessons.find(l => l.id === selectedLessonId)!;

  const handleAnswerQuiz = (index: number) => {
    if (quizStatus !== 'idle') return;
    playSound('click');
    setSelectedAnswer(index);

    if (index === selectedLesson.quiz.correctIndex) {
      playSound('success');
      setQuizStatus('correct');
      if (!completedLessons.includes(selectedLesson.id)) {
        setCompletedLessons(prev => [...prev, selectedLesson.id]);
        setMeticais(m => m + 300); // Reward for learning
        addAchievement('academy_scholar');
      }
    } else {
      playSound('error');
      setQuizStatus('wrong');
    }
  };

  const handleNextLesson = () => {
    playSound('click');
    setSelectedAnswer(null);
    setQuizStatus('idle');
    const currentIndex = lessons.findIndex(l => l.id === selectedLessonId);
    const nextIndex = (currentIndex + 1) % lessons.length;
    setSelectedLessonId(lessons[nextIndex].id);
  };

  // --- LAB MACHINE STATE ---
  const labTasks: LabTask[] = [
    {
      id: 'task_1',
      title: 'Auditoria de Portas Abertas',
      objective: 'Faça uma varredura nas portas da máquina virtual para descobrir serviços vulneráveis.',
      requiredCommand: 'nmap -sS localhost',
      codeExplanation: 'O comando "nmap -sS" realiza um *SYN Stealth Scan*. Ele envia pacotes SYN e aguarda a resposta para determinar se a porta está aberta, sem completar o *handshake* TCP, tornando a varredura mais furtiva.',
      rewardMzn: 500
    },
    {
      id: 'task_2',
      title: 'Injeção de Hook no Telegram',
      objective: 'Ative um bot local para escutar mensagens e abrir o terminal via *webhook*.',
      requiredCommand: './kuvonagram_bot.py --listen',
      codeExplanation: 'Este script inicializa um *socket* que aguarda requisições na porta local. Ao receber o *payload* correto via Telegram, ele invoca a biblioteca "os.system()" para instanciar o terminal de comandos.',
      rewardMzn: 800
    },
    {
      id: 'task_3',
      title: 'Ofuscação de Rota ISP',
      objective: 'Ative o modo de camuflagem para que a operadora não aplique *throttling*.',
      requiredCommand: 'export KUVONA_BYPASS=true',
      codeExplanation: 'A injeção da variável de ambiente "KUVONA_BYPASS" sinaliza ao kernel virtual para encapsular todos os cabeçalhos HTTP com o certificado MatapaCrypt, ofuscando a origem dos pacotes.',
      rewardMzn: 1200
    },
    {
      id: 'task_4',
      title: 'Isolamento de Rootkit em Memória',
      objective: 'Inspecione os processos ocultos do kernel e isole a ameaça para preservar a estabilidade.',
      requiredCommand: 'chkrootkit --isolate',
      codeExplanation: 'A ferramenta "chkrootkit" audita binários do sistema em busca de assinaturas de rootkits. O argumento "--isolate" move o segmento de memória infectado para um *cluster* sem permissão de execução, neutralizando a ameaça sem reiniciar o servidor.',
      rewardMzn: 1500
    }
  ];

  const [selectedTaskId, setSelectedTaskId] = useState<string>('task_1');
  const [labInput, setLabInput] = useState<string>('');
  const [labConsoleLogs, setLabConsoleLogs] = useState<string[]>([
    'KAYA_MOZ_LAB_VM [Instância Isolada]',
    'Pronto para execução de comandos defensivos. Digite a instrução exata solicitada ao lado.'
  ]);
  const [showLabPopup, setShowLabPopup] = useState<boolean>(false);
  const [completedLabTasks, setCompletedLabTasks] = useState<string[]>([]);

  const currentTask = labTasks.find(t => t.id === selectedTaskId)!;

  const handleExecuteLabCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = labInput.trim();
    if (!clean) return;

    playSound('click');
    setLabConsoleLogs(prev => [...prev, `$ ${clean}`]);
    setLabInput('');

    if (clean === currentTask.requiredCommand) {
      playSound('mamba');
      setLabConsoleLogs(prev => [
        ...prev,
        'Executando rotina em modo *sandboxed*...',
        '✓ SUCESSO: O comando foi validado com êxito pelo hipervisor!'
      ]);

      if (!completedLabTasks.includes(currentTask.id)) {
        setCompletedLabTasks(prev => [...prev, currentTask.id]);
        setMeticais(m => m + currentTask.rewardMzn);
        addAchievement('academy_lab_master');
      }

      // Pop up the complete execution and code breakdown
      setTimeout(() => {
        playSound('success');
        setShowLabPopup(true);
      }, 800);
    } else {
      playSound('error');
      setLabConsoleLogs(prev => [
        ...prev,
        '✗ ERRO: Comando incorreto ou sintaxe inválida. Revise os requisitos da tarefa!'
      ]);
    }
  };

  // --- OMNISCIENT INFLUENCER AI STATE ---
  const [influencerQuery, setInfluencerQuery] = useState<string>('');
  const [influencerResponse, setInfluencerResponse] = useState<string | null>(null);

  const handleAskInfluencer = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = influencerQuery.trim();
    if (!clean) return;

    playSound('boot');
    setInfluencerResponse("Isa está processando seu código e os fofocas da Matrix...");

    setTimeout(() => {
      playSound('success');
      
      // Satirical responses based on context
      if (clean.toLowerCase().includes('vendedor') || clean.toLowerCase().includes('p2p') || clean.toLowerCase().includes('comprar')) {
        // Highlight active sellers without exposing real usernames
        const sellersList = p2pListings.map(l => `[${l.title} por ${l.cost} MZN]`).join(', ');
        setInfluencerResponse(`✨ Oii, *hacker influencer* aqui! Não posso te dar o @ exato dos meus seguidores por sigilo, mas as tendências do mercado P2P hoje mostram que estão vendendo: ${sellersList || 'Nenhum artefato ativo no momento'}. Arrasta pra cima e compra lá na aba do Syndicate! 🚀`);
      } else if (clean.toLowerCase().includes('código') || clean.toLowerCase().includes('script')) {
        setInfluencerResponse(`💻 Amore, esse código é puro *hype*! Ele pega a biblioteca de *sockets* e faz uma requisição assíncrona. O segredo é que ele injeta os cabeçalhos antes da operadora aplicar a taxa. Se você rodar no terminal, vai ver os Meticais caindo na hora! Deixa seu like no repositório! ❤️`);
      } else if (clean.toLowerCase().includes('proteg') || clean.toLowerCase().includes('defes') || clean.toLowerCase().includes('seguran')) {
        setInfluencerResponse(`🛡️ Dica de Ouro da Isa: Pra se esquivar dos *ataques*, nunca use a mesma senha do Instagram no terminal! Ativa a VPN com cheiro de caril no Mercado e limpa seus cookies. Assim o *firewall* te blinda e você navega tranquilamente! 💅`);
      } else if (clean.toLowerCase().includes('dinheiro') || clean.toLowerCase().includes('viral') || clean.toLowerCase().includes('algoritmo') || clean.toLowerCase().includes('#') || clean.toLowerCase().includes('hashtag')) {
        setInfluencerResponse(`📈 Segredo de Ouro da Isa pra *viralizar* e faturar: O algoritmo das redes (TikTok/Reels) tem um *ponto cego* na métrica de retenção! \n\n1. *Hook*: Nos primeiros 1.5s, use uma quebra de padrão visual (ex: tela piscando ou texto glitch).\n2. *Loop*: Faça o final do vídeo colar com o início sem que o usuário perceba.\n3. *Hashtags (#)*: A regra é 2 amplas pra indexar (#ForYou, #Viral) e 3 de nicho implacável (#KuvonaMatrix, #MaputoTech, #GrowthHacks). Roda essa tática na conta do TikTok do Remote_Rig e os Cripto-Meticais vão chover! 💸✨`);
      } else {
        setInfluencerResponse(`💁‍♀️ *Amore*, a Matrix é um luxo! Eu sei tudo sobre as subestações da EDM e os relés de Nampula, mas o sigilo é a alma do negócio. Se precisar de ajuda com os laboratórios, foca na sintaxe do Nmap e arrasa nos relatórios! ✨`);
      }
    }, 1200);
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      
      {/* Academy Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <GraduationCap className="text-[#00ff88]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ff88]">KAYA MOZ ACADEMY // CURSOS & LABORATÓRIO</div>
          <div className="text-[9px] text-[var(--text-muted)]">Aulas Interativas, Cibersegurança e Máquina Virtual Defensiva</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-1 mb-3">
        <button
          onClick={() => { playSound('click'); setActiveTab('lessons'); }}
          className={`flex-1 py-1 text-xs font-bold border transition-colors cursor-pointer ${
            activeTab === 'lessons' 
              ? 'bg-[#00ff88] text-black border-[#00ff88]' 
              : 'bg-black text-[var(--text-muted)] border-[var(--border-color)]/30 hover:text-[var(--text-main)]'
          }`}
        >
          <span className="flex items-center justify-center gap-1">
            <BookOpen size={12} /> Cursos ({completedLessons.length}/{lessons.length})
          </span>
        </button>

        <button
          onClick={() => { playSound('click'); setActiveTab('lab'); }}
          className={`flex-1 py-1 text-xs font-bold border transition-colors cursor-pointer ${
            activeTab === 'lab' 
              ? 'bg-[#00ff88] text-black border-[#00ff88]' 
              : 'bg-black text-[var(--text-muted)] border-[var(--border-color)]/30 hover:text-[var(--text-main)]'
          }`}
        >
          <span className="flex items-center justify-center gap-1">
            <Terminal size={12} /> Lab VM ({completedLabTasks.length}/{labTasks.length})
          </span>
        </button>

        <button
          onClick={() => { playSound('click'); setActiveTab('influencer'); }}
          className={`flex-1 py-1 text-xs font-bold border transition-colors cursor-pointer ${
            activeTab === 'influencer' 
              ? 'bg-[#00ff88] text-black border-[#00ff88]' 
              : 'bg-black text-[var(--text-muted)] border-[var(--border-color)]/30 hover:text-[var(--text-main)]'
          }`}
        >
          <span className="flex items-center justify-center gap-1">
            <Sparkles size={12} className="text-[#ff00ff]" /> Isa_AI (Influencer)
          </span>
        </button>
      </div>

      {/* TAB 1: LESSONS & QUIZ */}
      {activeTab === 'lessons' && (
        <div className="flex-1 flex flex-col md:flex-row gap-3 overflow-hidden">
          
          {/* Left Side: Lesson Index */}
          <div className="w-full md:w-48 bg-[#050505] border border-[var(--border-color)]/20 flex flex-col overflow-y-auto">
            <div className="px-2 py-1 bg-[#0a0a0a] text-[9px] text-[var(--text-muted)] font-bold">
              // MÓDULOS DISPONÍVEIS
            </div>

            <div className="flex-1 divide-y divide-[var(--border-color)]/10">
              {lessons.map((les) => {
                const isSelected = selectedLessonId === les.id;
                const isDone = completedLessons.includes(les.id);

                return (
                  <button
                    key={les.id}
                    onClick={() => {
                      playSound('click');
                      setSelectedLessonId(les.id);
                      setSelectedAnswer(null);
                      setQuizStatus('idle');
                    }}
                    className={`w-full p-2 text-left flex flex-col gap-1 transition-colors cursor-pointer ${
                      isSelected ? 'bg-[#00ff88]/10 border-l-2 border-[#00ff88]' : 'hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-bold ${isSelected ? 'text-[#00ff88]' : 'text-[var(--text-main)]'}`}>
                        {les.title}
                      </span>
                      {isDone && <Check size={12} className="text-[#00ff88]" />}
                    </div>

                    <div className="flex items-center justify-between text-[8px]">
                      <span className="text-[var(--text-muted)]">{les.category}</span>
                      <span className={`uppercase px-1 ${les.level === 'iniciante' ? 'bg-[#001a0e] text-[#00ff88]' : 'bg-[#1a001a] text-[#ff00ff]'}`}>
                        {les.level}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Side: Lesson Content & Interactive Quiz */}
          <div className="flex-1 flex flex-col bg-[#050101] border border-[var(--border-color)]/30 p-3 overflow-y-auto justify-between">
            
            <div>
              {/* Content Header */}
              <div className="border-b border-[var(--border-color)]/20 pb-2 mb-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[#00ff88]">
                    {selectedLesson.title}
                  </span>
                  <span className="text-[9px] text-[var(--text-muted)] font-mono">
                    MÓDULO: {selectedLesson.category.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Lesson Theory */}
              <div className="bg-black p-2.5 border border-[var(--border-color)]/10 text-xs text-[var(--text-main)] leading-relaxed mb-4 whitespace-pre-wrap">
                {selectedLesson.content}
              </div>

              {/* Quiz Section */}
              <div className="bg-[#0a0202] border border-[#00ff88]/30 p-2.5">
                <div className="text-[10px] text-[#00ff88] font-bold mb-2 flex items-center gap-1">
                  <HelpCircle size={12} />
                  <span>QUIZ DE VERIFICAÇÃO DE APRENDIZADO:</span>
                </div>

                <div className="text-xs text-white font-bold mb-3">
                  {selectedLesson.quiz.question}
                </div>

                {/* Options */}
                <div className="space-y-1.5">
                  {selectedLesson.quiz.options.map((opt, idx) => {
                    let btnStyle = "bg-black border-[var(--border-color)]/20 text-[var(--text-muted)] hover:border-[#00ff88]";
                    
                    if (selectedAnswer === idx) {
                      if (quizStatus === 'correct') {
                        btnStyle = "bg-[#003311] border-[#00ff88] text-[#00ff88] font-bold";
                      } else if (quizStatus === 'wrong') {
                        btnStyle = "bg-[#330000] border-[var(--alert-color)] text-[var(--alert-color)] font-bold";
                      } else {
                        btnStyle = "bg-white/10 border-white text-white";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleAnswerQuiz(idx)}
                        disabled={quizStatus !== 'idle'}
                        className={`w-full p-2 text-left text-xs border transition-all cursor-pointer flex items-center justify-between ${btnStyle}`}
                      >
                        <span>{opt}</span>
                        {selectedAnswer === idx && quizStatus === 'correct' && <CheckCircle size={14} />}
                        {selectedAnswer === idx && quizStatus === 'wrong' && <AlertTriangle size={14} />}
                      </button>
                    );
                  })}
                </div>

                {/* Quiz Feedback */}
                {quizStatus !== 'idle' && (
                  <div className={`mt-3 p-2 border text-[10px] leading-relaxed animate-in fade-in duration-200 ${
                    quizStatus === 'correct' 
                      ? 'bg-[#001a0e] border-[#00ff88] text-[#00ff88]' 
                      : 'bg-[#1a0000] border-[var(--alert-color)] text-[var(--alert-color)]'
                  }`}>
                    <div className="font-bold mb-0.5">
                      {quizStatus === 'correct' ? '✓ RESPOSTA CORRETA!' : '✗ RESPOSTA INCORRETA!'}
                    </div>
                    <div>{selectedLesson.quiz.explanation}</div>
                  </div>
                )}

              </div>
            </div>

            {/* Bottom Actions and Graduation Certificate Trigger */}
            <div className="mt-4 pt-2 border-t border-[var(--border-color)]/20 flex flex-col gap-2">
              
              {completedLessons.length === lessons.length && (
                <div className="bg-[#001a0e] border-2 border-[#00ff88] p-2 flex items-center justify-between animate-in zoom-in-95 duration-200">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-[#00ff88] text-black font-bold flex items-center justify-center rounded">
                      MZ
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white uppercase tracking-wider">CERTIFICADO KAYA MOZ ACADEMY</div>
                      <div className="text-[9px] text-[#00ff88]">Graduação de Nível Elite em Defesa e Ofuscação</div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      playSound('success');
                      alert("/// CERTIFICADO EMITIDO COM SUCESSO /// O seu diploma de graduação na KAYA MOZ ACADEMY foi registrado na blockchain da Matrix local! O seu acesso foi classificado como 'Especialista em Cibersegurança'.");
                    }}
                    className="px-3 py-1 bg-[#00ff88] hover:bg-[#33ff99] text-black font-extrabold text-xs tracking-wider transition-colors shrink-0"
                  >
                    EMITIR DIPLOMA
                  </button>
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="text-[9px] text-[var(--text-muted)]">
                  {completedLessons.includes(selectedLesson.id) 
                    ? 'Módulo Concluído (+300 MZN creditados)' 
                    : 'Responda corretamente para faturar Cripto-Meticais'}
                </div>

                <button
                  onClick={handleNextLesson}
                  className="px-3 py-1 bg-[#00ff88] text-black font-extrabold text-xs hover:bg-[#33ff99] transition-colors cursor-pointer"
                >
                  Próxima Aula ➔
                </button>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* TAB 2: DEFENSIVE VIRTUAL MACHINE LAB */}
      {activeTab === 'lab' && (
        <div className="flex-1 flex flex-col md:flex-row gap-3 overflow-hidden">
          
          {/* Left Side: Tasks List */}
          <div className="w-full md:w-56 bg-[#050505] border border-[var(--border-color)]/20 flex flex-col overflow-y-auto">
            <div className="px-2 py-1 bg-[#0a0a0a] text-[9px] text-[var(--text-muted)] font-bold">
              // TAREFAS DE LABORATÓRIO
            </div>

            <div className="flex-1 divide-y divide-[var(--border-color)]/10">
              {labTasks.map((task) => {
                const isSelected = selectedTaskId === task.id;
                const isDone = completedLabTasks.includes(task.id);

                return (
                  <button
                    key={task.id}
                    onClick={() => {
                      playSound('click');
                      setSelectedTaskId(task.id);
                      setLabInput('');
                    }}
                    className={`w-full p-2.5 text-left flex flex-col gap-1 transition-colors cursor-pointer ${
                      isSelected ? 'bg-[#00ff88]/10 border-l-2 border-[#00ff88]' : 'hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-bold ${isSelected ? 'text-[#00ff88]' : 'text-[var(--text-main)]'}`}>
                        {task.title}
                      </span>
                      {isDone && <Check size={12} className="text-[#00ff88]" />}
                    </div>

                    <div className="text-[9px] text-[var(--text-muted)] line-clamp-2 leading-tight">
                      {task.objective}
                    </div>

                    <div className="text-[9px] text-[#00ff88] font-bold text-right mt-0.5">
                      +{task.rewardMzn} MZN
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Side: Lab Console Execution Workspace */}
          <div className="flex-1 flex flex-col bg-[#020502] border border-[#00ff88]/40 p-2.5 overflow-hidden relative justify-between">
            
            {/* Top Specs */}
            <div className="border-b border-[#00ff88]/20 pb-2 mb-2 flex flex-col gap-1">
              <div className="text-xs font-bold text-white flex items-center justify-between">
                <span>ALVO: {currentTask.title}</span>
                <span className="text-[9px] bg-[#00ff88]/20 text-[#00ff88] px-2 py-0.5 font-mono">
                  RECOMPENSA: +{currentTask.rewardMzn} MZN
                </span>
              </div>
              <div className="text-[10px] text-[#00ff88]">
                <strong>Objetivo:</strong> {currentTask.objective}
              </div>
            </div>

            {/* Simulated Live VM Shell Console */}
            <div className="flex-1 bg-black border border-[#00ff88]/20 p-2 font-mono text-[11px] text-[#00ff88] overflow-y-auto space-y-1 select-text">
              {labConsoleLogs.map((log, idx) => (
                <div 
                  key={idx} 
                  className={log.startsWith('✗') ? 'text-[var(--alert-color)] font-bold' : log.startsWith('✓') ? 'text-white font-bold' : ''}
                >
                  {log}
                </div>
              ))}
            </div>

            {/* Command Input Box */}
            <form onSubmit={handleExecuteLabCommand} className="mt-2 flex gap-1.5">
              <div className="flex-1 bg-black border border-[#00ff88]/40 px-2 py-1 flex items-center gap-1.5">
                <span className="text-[#00ff88] font-bold">{'>'}</span>
                <input
                  type="text"
                  value={labInput}
                  onChange={(e) => setLabInput(e.target.value)}
                  placeholder={`Digite o comando (ex: ${currentTask.requiredCommand.substring(0, 8)}...)`}
                  spellCheck={false}
                  className="flex-1 bg-transparent text-xs text-white outline-none border-none font-mono p-0"
                />
              </div>

              <button
                type="submit"
                className="px-4 bg-[#00ff88] hover:bg-[#33ff99] text-black font-extrabold text-xs cursor-pointer transition-colors"
              >
                EXECUTAR
              </button>
            </form>

            {/* POPUP: Complete Code Breakdown after execution */}
            {showLabPopup && (
              <div className="absolute inset-0 bg-black/95 z-50 flex flex-col p-4 border-2 border-[#00ff88] animate-in zoom-in-95 duration-150 justify-between">
                
                <div>
                  <div className="flex items-center justify-between border-b border-[#00ff88]/30 pb-2 mb-3">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#00ff88]">
                      <ShieldCheck size={16} />
                      <span>ANÁLISE DE EXECUÇÃO & CÓDIGO-FONTE</span>
                    </div>

                    <span className="text-[9px] bg-[#00ff88] text-black font-bold px-1">
                      VALIDADO
                    </span>
                  </div>

                  {/* Code Used */}
                  <div className="mb-3">
                    <span className="text-[9px] text-[var(--text-muted)] block mb-1">INSTRUÇÃO INJETADA NA VM:</span>
                    <div className="bg-[#050505] p-2 border border-[#00ff88]/30 font-mono text-xs text-white select-all">
                      {currentTask.requiredCommand}
                    </div>
                  </div>

                  {/* Explanation */}
                  <div>
                    <span className="text-[9px] text-[var(--text-muted)] block mb-1">MECÂNICA DE FUNCIONAMENTO (COMO SE PROTEGER):</span>
                    <div className="text-xs text-[var(--text-main)] leading-relaxed whitespace-pre-wrap bg-[#001a0e] p-2.5 border border-[#00ff88]/20">
                      {currentTask.codeExplanation}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setShowLabPopup(false)}
                  className="w-full py-2 bg-[#00ff88] text-black font-extrabold text-xs hover:bg-[#33ff99] transition-colors cursor-pointer"
                >
                  FECHAR POPUP E RETORNAR AO LABORATÓRIO
                </button>

              </div>
            )}

          </div>

        </div>
      )}

      {/* TAB 3: OMNISCIENT INFLUENCER AI */}
      {activeTab === 'influencer' && (
        <div className="flex-1 flex flex-col bg-[#0a000a] border border-[#ff00ff]/30 p-3 overflow-hidden relative justify-between">
          
          <div>
            {/* Banner */}
            <div className="flex items-center gap-3 border-b border-[#ff00ff]/20 pb-3 mb-3">
              <div className="w-12 h-12 rounded-full bg-[#ff00ff]/20 border-2 border-[#ff00ff] flex items-center justify-center text-[#ff00ff] font-extrabold text-lg shrink-0">
                💁‍♀️
              </div>
              <div>
                <div className="text-xs font-bold text-[#ffb3ff] flex items-center gap-1">
                  <span>Isa_AI // A Hacker Influencer</span>
                  <Sparkles size={12} className="text-[#ff00ff]" />
                </div>
                <div className="text-[9px] text-[var(--text-muted)]">
                  Sabe tudo de código, fofocas de rede e cibersegurança (Sigilo Absoluto de PII)
                </div>
              </div>
            </div>

            {/* Chat Viewport */}
            <div className="bg-black border border-[#ff00ff]/20 p-3 text-xs leading-relaxed space-y-3 max-h-56 overflow-y-auto">
              
              <div className="bg-[#1a001a] border-l-2 border-[#ff00ff] p-2 text-[#ffb3ff]">
                <strong>Isa_AI:</strong> Oii cadetes! 💖 Podem me perguntar qualquer coisa sobre os laboratórios, como configurar *bots* no Telegram, ou como faturar muito no site! Só não me peçam pra vazar o @ dos meus seguidores, porque a lei de proteção de dados aqui é fortíssima! Mandem as dúvidas! 👇
              </div>

              {influencerQuery && influencerResponse && (
                <div className="space-y-2 animate-in fade-in duration-200">
                  <div className="text-right">
                    <span className="bg-[#2b5278] text-white px-2 py-1 rounded text-[11px] inline-block">
                      {influencerQuery}
                    </span>
                  </div>

                  <div className="bg-[#1a001a] border-l-2 border-[#ff00ff] p-2 text-[#ffb3ff]">
                    <strong>Isa_AI:</strong> {influencerResponse}
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Ask Form */}
          <form onSubmit={handleAskInfluencer} className="mt-3 flex gap-1.5">
            <input
              type="text"
              value={influencerQuery}
              onChange={(e) => setInfluencerQuery(e.target.value)}
              placeholder="Pergunte à Isa sobre códigos, defesa ou vendedores do P2P..."
              maxLength={150}
              className="flex-1 bg-black border border-[#ff00ff]/40 p-2 text-xs text-white outline-none focus:border-[#ff00ff]"
            />

            <button
              type="submit"
              className="px-4 bg-[#ff00ff] hover:bg-[#ff33ff] text-black font-extrabold text-xs cursor-pointer transition-colors"
            >
              PERGUNTAR
            </button>
          </form>

        </div>
      )}

      {/* Footer Info */}
      <div className="text-[8px] text-[var(--text-muted)] mt-2 font-mono flex justify-between">
        <span>REPOSITÓRIO: KAYA_MOZ_ACADEMY_V1</span>
        <span>TERMOS DE USO: APRENDIZADO DEFENSIVO</span>
      </div>

    </div>
  );
};
