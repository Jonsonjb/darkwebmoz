import React, { useState } from 'react';
import { AcademyLesson, LabTask } from '../../types';
import { playSound } from '../../utils/sound';
import { notify } from '../../utils/notify';
import { 
  GraduationCap, 
  Terminal, 
  HelpCircle, 
  CheckCircle, 
  AlertTriangle, 
  BookOpen, 
  Sparkles, 
  ShieldCheck, 
  Check,
  ExternalLink,
  Layers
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
  const [activeTab, setActiveTab] = useState<'lessons' | 'lab' | 'influencer' | 'partners'>('lessons');

  // --- ACADEMIA DarKwEbMoz: 30 CURSOS GRATUITOS ---
  // Divididos rigorosamente em 5 Categorias Estratégicas
  const lessons: AcademyLesson[] = [
    // --- CATEGORIA 1: Hacking Ético & Pentesting ---
    {
      id: 'c_1',
      title: 'Fundamentos de Pentesting',
      level: 'iniciante',
      category: 'Hacking Ético & Pentesting',
      content: 'O teste de intrusão (Pentest) é uma simulação autorizada de ataque cibernético contra um sistema informático, concebida para avaliar a sua segurança. O processo divide-se em 5 fases: Reconhecimento, Varredura, Obtenção de Acesso, Manutenção de Acesso e Limpeza de Rastros.',
      quiz: {
        question: 'Qual é a primeira fase de um teste de intrusão estruturado?',
        options: ['Obtenção de Acesso', 'Reconhecimento (Recon)', 'Injeção de Código', 'Limpeza de Rastros'],
        correctIndex: 1,
        explanation: 'O Reconhecimento consiste na recolha passiva ou ativa de informações sobre o alvo antes de enviar pacotes intrusivos.'
      }
    },
    {
      id: 'c_2',
      title: 'Quebra de Hashes e Senhas',
      level: 'iniciante',
      category: 'Hacking Ético & Pentesting',
      content: 'Sistemas operativos não armazenam senhas em texto puro, mas sim em "Hashes" (como MD5, SHA-256 ou NTLM). A quebra de hashes recorre a ataques de Dicionário, Força Bruta ou "Rainbow Tables", que comparam strings pré-computadas para reverter o valor original.',
      quiz: {
        question: 'O que é uma "Rainbow Table" no contexto da quebra de senhas?',
        options: [
          'Uma tabela de custos do roteamento OSPF.',
          'Uma base de dados pré-computada de hashes para reverter senhas rapidamente.',
          'Uma lista de IPs bloqueados pela EDM.',
          'Uma matriz de circuitos do processador Z80.'
        ],
        correctIndex: 1,
        explanation: 'As Rainbow Tables trocam a exigência de processamento em tempo real por armazenamento, permitindo consultar o texto original de um hash instantaneamente.'
      }
    },
    {
      id: 'c_3',
      title: 'Auditoria de Redes Wireless',
      level: 'iniciante',
      category: 'Hacking Ético & Pentesting',
      content: 'A segurança de redes sem fios depende de handshakes criptográficos. O protocolo WPA2/WPA3 utiliza o 4-Way Handshake. Se um atacante capturar estes pacotes trocados entre o cliente e o Access Point, pode executar um ataque offline contra a chave pré-compartilhada (PSK).',
      quiz: {
        question: 'O que o atacante precisa capturar para tentar quebrar a senha de uma rede WPA2?',
        options: ['O 4-Way Handshake', 'A fatura do M-Pesa do roteador', 'O código de barras do SIM', 'O cabo EASSy'],
        correctIndex: 0,
        explanation: 'O 4-Way Handshake contém as informações matemáticas (nonces) necessárias para testar senhas por força bruta offline.'
      }
    },
    {
      id: 'c_4',
      title: 'Exploração de Vulnerabilidades Web',
      level: 'avancado',
      category: 'Hacking Ético & Pentesting',
      content: 'As falhas web mais críticas, conforme o OWASP Top 10, incluem a Injeção de SQL, Cross-Site Scripting (XSS) e Quebra de Controlo de Acessos. O XSS, por exemplo, permite injetar scripts maliciosos diretamente nos navegadores de outros utilizadores.',
      quiz: {
        question: 'O que caracteriza a vulnerabilidade de Cross-Site Scripting (XSS)?',
        options: [
          'A injeção de comandos SQL no banco de dados.',
          'A injeção de código JavaScript malicioso executado no navegador da vítima.',
          'O sobreaquecimento dos servidores da Matola.',
          'O bloqueio de chaves PGP locais.'
        ],
        correctIndex: 1,
        explanation: 'O XSS explora a confiança que o utilizador tem num site, forçando a página legítima a entregar código malicioso ao navegador do cliente.'
      }
    },
    {
      id: 'c_5',
      title: 'Engenharia Social Ofensiva',
      level: 'iniciante',
      category: 'Hacking Ético & Pentesting',
      content: 'A engenharia social é o ato de manipular pessoas para que forneçam informações confidenciais. Técnicas como *Phishing*, *Vishing* (voz) e *Baiting* exploram a curiosidade, o medo ou a ganância humana, contornando mesmo as barreiras de hardware mais rígidas.',
      quiz: {
        question: 'Qual é o vetor primário explorado nos ataques de Engenharia Social?',
        options: ['O relógio da CPU', 'A falha humana e psicológica', 'O sistema de ficheiros DeepFS', 'O Nginx Cluster'],
        correctIndex: 1,
        explanation: 'A engenharia social foca-se na manipulação biológica, persuadindo o utilizador a cometer erros como entregar senhas ou abrir links maliciosos.'
      }
    },
    {
      id: 'c_6',
      title: 'Pós-Exploração e Pivotamento',
      level: 'avancado',
      category: 'Hacking Ético & Pentesting',
      content: 'Após comprometer uma máquina, o analista foca-se na Pós-Exploração: elevação de privilégios, recolha de credenciais locais e "Pivoting" (utilizar o sistema invadido como relé para atacar outras máquinas na mesma sub-rede fechada).',
      quiz: {
        question: 'O que significa o termo "Pivoting" num teste de intrusão?',
        options: [
          'Reiniciar o computador virtual.',
          'Utilizar uma máquina comprometida para atacar outras sub-redes isoladas.',
          'Formatar unidades USB em FAT32.',
          'Converter Meticais em MambaCoin.'
        ],
        correctIndex: 1,
        explanation: 'O Pivotamento permite que o atacante contorne firewalls perimetrais, roteando o seu tráfego através de uma máquina interna de confiança.'
      }
    },

    // --- CATEGORIA 2: Cibersegurança & Proteção ---
    {
      id: 'c_7',
      title: 'Defesa contra Phishing e SMS',
      level: 'iniciante',
      category: 'Cibersegurança & Proteção',
      content: 'A proteção contra fraudes locais exige inspecionar metadados. SMS legítimos de gateways como M-Pesa ou e-Mola provêm de shortcodes alfanuméricos protegidos. Desconfie sempre de mensagens que omitem o saldo atualizado ou exigem taxas prévias para liberar transferências.',
      quiz: {
        question: 'Qual é um indicador claro de burla num SMS que simula um pagamento móvel?',
        options: [
          'O SMS provém de um shortcode oficial.',
          'O SMS provém de um número de telemóvel comum e omite o saldo final da conta.',
          'A mensagem inclui a referência única da transação.',
          'O texto utiliza fontes monoespaçadas.'
        ],
        correctIndex: 1,
        explanation: 'Burladores não possuem acesso à infraestrutura para emitir shortcodes com o nome da operadora, recorrendo a números comuns e a textos incompletos.'
      }
    },
    {
      id: 'c_8',
      title: 'Segurança de Redes Corporativas',
      level: 'avancado',
      category: 'Cibersegurança & Proteção',
      content: 'Uma arquitetura de rede corporativa segura implementa o conceito de "Defesa em Profundidade": firewalls de próxima geração (NGFW), segmentação por VLANs, sistemas de deteção de intrusão (IDS) e controlo de acesso baseado em funções (RBAC).',
      quiz: {
        question: 'Qual é o princípio fundamental da "Defesa em Profundidade"?',
        options: [
          'Confiar apenas na encriptação do Wi-Fi.',
          'Implementar múltiplas camadas independentes de controlos de segurança.',
          'Desligar os servidores durante a noite.',
          'Utilizar o mesmo endereço IP para todos os nós.'
        ],
        correctIndex: 1,
        explanation: 'A Defesa em Profundidade assegura que se uma barreira de segurança falhar, outras camadas independentes estarão prontas para conter o avanço da ameaça.'
      }
    },
    {
      id: 'c_9',
      title: 'Fundamentos de Criptografia',
      level: 'iniciante',
      category: 'Cibersegurança & Proteção',
      content: 'A criptografia divide-se em Simétrica (uma única chave partilhada para cifrar e decifrar) e Assimétrica (um par de chaves: pública e privada). Algoritmos como o AES protegem os dados em repouso, enquanto o RSA ou ECC asseguram a troca de chaves na web.',
      quiz: {
        question: 'Qual é a principal diferença da Criptografia Assimétrica em relação à Simétrica?',
        options: [
          'É muito mais rápida e consome menos RAM.',
          'Utiliza um par de chaves distintas (Pública e Privada) em vez de uma única chave.',
          'Não pode ser utilizada na internet.',
          'Foi criada para o processador Zilog Z80.'
        ],
        correctIndex: 1,
        explanation: 'Na criptografia assimétrica, a chave pública pode ser distribuída livremente para cifrar dados, mas apenas a chave privada correspondente os pode decifrar.'
      }
    },
    {
      id: 'c_10',
      title: 'Gestão de Identidades e RBAC',
      level: 'avancado',
      category: 'Cibersegurança & Proteção',
      content: 'O Controlo de Acesso Baseado em Funções (RBAC) restringe o acesso ao sistema com base no cargo do utilizador. O princípio do "Menor Privilégio" dita que cada conta deve possuir apenas as permissões estritamente necessárias para executar as suas tarefas diárias.',
      quiz: {
        question: 'O que estabelece o Princípio do Menor Privilégio?',
        options: [
          'Todos os utilizadores devem ter acesso Root.',
          'Conceder aos utilizadores apenas as permissões mínimas necessárias para o seu trabalho.',
          'As senhas devem ter no máximo 4 caracteres.',
          'Os logs do sistema devem ser apagados a cada hora.'
        ],
        correctIndex: 1,
        explanation: 'Este princípio reduz a superfície de ataque, garantindo que se uma conta for comprometida, o dano potencial ao ecossistema será severamente limitado.'
      }
    },
    {
      id: 'c_11',
      title: 'Resposta a Incidentes e Forense',
      level: 'avancado',
      category: 'Cibersegurança & Proteção',
      content: 'A resposta a incidentes segue um plano rigoroso: Preparação, Identificação, Contenção, Erradicação, Recuperação e Lições Aprendidas. A análise forense digital recolhe evidências voláteis (RAM, conexões ativas) antes de desligar os sistemas para preservar a cadeia de custódia.',
      quiz: {
        question: 'Por que a memória RAM deve ser recolhida antes de desligar um servidor durante uma investigação forense?',
        options: [
          'Para evitar que o sistema de arrefecimento falhe.',
          'Porque a RAM é volátil e os seus dados (chaves, processos ocultos) perdem-se no desligamento.',
          'Para poupar largura de banda nos cabos submarinos.',
          'Para que a IA Leviathan não bloqueie o boot.'
        ],
        correctIndex: 1,
        explanation: 'A memória RAM contém evidências dinâmicas cruciais, como conexões de rede ativas e chaves de encriptação, que desaparecem assim que a energia é cortada.'
      }
    },
    {
      id: 'c_12',
      title: 'Segurança em Dispositivos Móveis',
      level: 'iniciante',
      category: 'Cibersegurança & Proteção',
      content: 'Smartphones enfrentam ameaças como *Malware* em lojas não oficiais e ataques de *SIM Swapping* (clonagem do número). Para se proteger, ative sempre a Autenticação de Dois Fatores (2FA) baseada em aplicações (como o Google Authenticator) em vez de SMS.',
      quiz: {
        question: 'Por que a Autenticação de Dois Fatores (2FA) por App é mais segura que por SMS?',
        options: [
          'Porque o SMS é imune a atrasos de satélite.',
          'Porque o SMS pode ser interceptado através de falhas na rede SS7 ou ataques de SIM Swapping.',
          'Porque as Apps consomem todo o saldo da operadora.',
          'Porque o WhatsApp proíbe o uso de SMS.'
        ],
        correctIndex: 1,
        explanation: 'Ataques de clonagem de SIM ou interceção de sinal rádio permitem que atacantes recebam os seus códigos de SMS, enquanto os tokens de App residem localmente no hardware cifrado.'
      }
    },

    // --- CATEGORIA 3: Programação & Bases de Dados ---
    {
      id: 'c_13',
      title: 'Lógica de Programação e Algoritmos',
      level: 'iniciante',
      category: 'Programação & Bases de Dados',
      content: 'Um algoritmo é uma sequência finita de instruções bem definidas para resolver um problema. A lógica de programação assenta em Estruturas Condicionais (IF/ELSE), Ciclos de Repetição (FOR/WHILE) e Variáveis para manipular os estados da máquina.',
      quiz: {
        question: 'O que faz uma estrutura de controlo condicional (IF/ELSE) num código?',
        options: [
          'Executa o código em loop infinito.',
          'Direciona o fluxo de execução com base no resultado de uma expressão lógica (Verdadeira ou Falsa).',
          'Formata o disco rígido em DeepFS.',
          'Conecta o terminal a um banco de dados SQL.'
        ],
        correctIndex: 1,
        explanation: 'As estruturas condicionais permitem que o programa tome decisões dinâmicas, executando blocos de código distintos conforme os dados que processa.'
      }
    },
    {
      id: 'c_14',
      title: 'Desenvolvimento Web: HTML5 & CSS3',
      level: 'iniciante',
      category: 'Programação & Bases de Dados',
      content: 'O HTML5 fornece a estrutura semântica da página (cabeçalhos, parágrafos, formulários), enquanto o CSS3 controla a apresentação visual (cores, grelhas flexíveis, animações). O design responsivo utiliza *Media Queries* para adaptar a interface a ecrãs móveis.',
      quiz: {
        question: 'Qual é a função da linguagem CSS3 no desenvolvimento de um site?',
        options: [
          'Gerir a base de dados do inventário.',
          'Controlar o aspeto visual, o layout e a apresentação dos elementos estruturais.',
          'Compilar o código em bytecodes da JVM.',
          'Enviar pacotes de ping ICMP.'
        ],
        correctIndex: 1,
        explanation: 'Enquanto o HTML define o que está na página, o CSS dita a forma como esses elementos são exibidos, embelezando e posicionando o conteúdo.'
      }
    },
    {
      id: 'c_15',
      title: 'JavaScript Moderno (ES6+)',
      level: 'avancado',
      category: 'Programação & Bases de Dados',
      content: 'O JavaScript dota as páginas web de comportamento dinâmico. O ES6 introduziu conceitos vitais como *Arrow Functions*, Desestruturação, *Promises* e a sintaxe *Async/Await* para lidar com operações assíncronas (como o consumo de APIs REST) sem bloquear a *thread* principal.',
      quiz: {
        question: 'Para que serve a sintaxe "async / await" no JavaScript moderno?',
        options: [
          'Para criar variáveis que não podem ser alteradas.',
          'Para escrever código assíncrono de forma mais limpa e legível, aguardando a resolução de Promises.',
          'Para ejetar o utilizador para o Google Docs.',
          'Para desenhar formas geométricas no Canvas.'
        ],
        correctIndex: 1,
        explanation: 'O async/await simplifica o fluxo de controlo assíncrono, permitindo que o código que depende de chamadas de rede pareça sequencial e limpo.'
      }
    },
    {
      id: 'c_16',
      title: 'Modelagem de Bases de Dados SQL',
      level: 'iniciante',
      category: 'Programação & Bases de Dados',
      content: 'Bases de dados relacionais utilizam tabelas para armazenar registos. A Chave Primária (Primary Key) identifica unicamente cada linha, enquanto as Chaves Estrangeiras (Foreign Keys) estabelecem as relações entre tabelas, assegurando a integridade referencial.',
      quiz: {
        question: 'Qual é o propósito de uma "Chave Primária" numa tabela SQL?',
        options: [
          'Esconder os dados dos utilizadores sem cargo de Admin.',
          'Garantir que cada registo na tabela seja unicamente identificável e não nulo.',
          'Permitir que a tabela seja lida nativamente pelo Wireshark.',
          'Multiplicar os valores da coluna de preços.'
        ],
        correctIndex: 1,
        explanation: 'A chave primária impede a duplicação de registos cruciais, servindo de âncora para relacionar a entidade com outras tabelas no sistema.'
      }
    },
    {
      id: 'c_17',
      title: 'Engenharia de Triggers e Transações',
      level: 'avancado',
      category: 'Programação & Bases de Dados',
      content: 'Um *Trigger* (Gatilho) é um procedimento SQL executado automaticamente quando ocorre um evento de INSERT, UPDATE ou DELETE. As Transações garantem as propriedades ACID (Atomicidade, Consistência, Isolamento e Durabilidade), revertendo as alterações se ocorrer um erro.',
      quiz: {
        question: 'O que garante a propriedade de "Atomicidade" numa transação SQL?',
        options: [
          'Que a base de dados funcione em processadores vintage.',
          'Que todas as operações da transação sejam executadas com sucesso, ou nenhuma seja aplicada (Tudo ou Nada).',
          'Que os dados sejam guardados em ficheiros de texto simples.',
          'Que o tráfego passe por Nampula sem atenuação.'
        ],
        correctIndex: 1,
        explanation: 'A atomicidade impede que falhas a meio de um processo financeiro deixem o banco de dados num estado inconsistente, revertendo tudo em caso de erro.'
      }
    },
    {
      id: 'c_18',
      title: 'Automação com Python',
      level: 'avancado',
      category: 'Programação & Bases de Dados',
      content: 'O Python é amplamente utilizado em segurança e automação devido à sua sintaxe limpa e vastas bibliotecas. Permite o *Web Scraping* (recolha de dados web com BeautifulSoup), desenvolvimento de *exploits* e interação com *sockets* de baixo nível para testar serviços.',
      quiz: {
        question: 'Qual é uma vantagem que torna o Python ideal para a automação de cibersegurança?',
        options: [
          'A sua execução é nativamente emulada em CSS3.',
          'A sua sintaxe de alto nível e o vasto ecossistema de bibliotecas para manipulação de redes e dados.',
          'Não necessita de sistema operativo para funcionar.',
          'Os seus scripts possuem tamanho fixo de 4 Kilobytes.'
        ],
        correctIndex: 1,
        explanation: 'O Python permite que engenheiros e analistas redijam scripts complexos de teste e automação com poucas linhas de código, acelerando o desenvolvimento.'
      }
    },

    // --- CATEGORIA 4: Informática Avançada & Infraestrutura ---
    {
      id: 'c_19',
      title: 'Redes Cisco e Roteamento OSPF',
      level: 'avancado',
      category: 'Informática Avançada & Infraestrutura',
      content: 'Roteadores utilizam protocolos dinâmicos para mapear a topologia de rede. O OSPF (Open Shortest Path First) é um protocolo de Estado de Link que utiliza o algoritmo de Dijkstra para calcular a rota de menor custo, reajustando o tráfego se um cabo de fibra ótica falhar.',
      quiz: {
        question: 'Qual algoritmo o protocolo OSPF utiliza para determinar a melhor rota para os pacotes?',
        options: ['Algoritmo Round Robin Ponderado', 'Algoritmo de Dijkstra (Caminho Mais Curto)', 'Substituição FIFO', 'Exponenciação Modular'],
        correctIndex: 1,
        explanation: 'O algoritmo de Dijkstra analisa os custos acumulados de cada link físico, construindo uma árvore de caminhos ótimos a partir do roteador de origem.'
      }
    },
    {
      id: 'c_20',
      title: 'Arquitetura Linux para Servidores',
      level: 'avancado',
      category: 'Informática Avançada & Infraestrutura',
      content: 'O Linux domina a infraestrutura de servidores. A sua arquitetura divide-se entre o Kernel (hipervisor de hardware) e o User Space. O sistema de permissões baseia-se nas trindades de Leitura, Escrita e Execução (rwx) atribuídas ao Proprietário, Grupo e Outros.',
      quiz: {
        question: 'O que representa a permissão "rwx" num ficheiro em servidores Linux?',
        options: [
          'Roteamento, Wi-Fi e Xitique.',
          'Leitura (Read), Escrita (Write) e Execução (Execute).',
          'Rede, Web e X-Frame-Options.',
          'Reinicialização, Win_Admin e Xipamanine.'
        ],
        correctIndex: 1,
        explanation: 'Estas três bandeiras definem nativamente as ações exatas que uma conta pode realizar sobre o ficheiro ou diretório no sistema de ficheiros.'
      }
    },
    {
      id: 'c_21',
      title: 'Administração de Servidores de E-mail',
      level: 'avancado',
      category: 'Informática Avançada & Infraestrutura',
      content: 'Servidores de e-mail operam através de relés SMTP (envio) e IMAP/POP3 (receção). Para mitigar o *Spoofing* (falsificação de remetente), os administradores configuram registos DNS vitais: SPF (lista de IPs autorizados), DKIM (assinatura criptográfica) e DMARC.',
      quiz: {
        question: 'Qual é o propósito da configuração do registo SPF no DNS de um domínio?',
        options: [
          'Aumentar o espaço de armazenamento da caixa de correio.',
          'Definir publicamente quais endereços IP têm autorização para enviar e-mails em nome daquele domínio.',
          'Cifrar o conteúdo dos e-mails com o algoritmo RSA.',
          'Bloquear o acesso de dispositivos móveis.'
        ],
        correctIndex: 1,
        explanation: 'O SPF permite que os servidores de receção verifiquem se a mensagem provém de um servidor legítimo do remetente, bloqueando e-mails falsificados.'
      }
    },
    {
      id: 'c_22',
      title: 'Virtualização e Hipervisores',
      level: 'avancado',
      category: 'Informática Avançada & Infraestrutura',
      content: 'A virtualização abstrai o hardware físico. Hipervisores do Tipo 1 (Bare-Metal) correm diretamente sobre o hardware para máxima performance em *Data Centers*, enquanto os do Tipo 2 (Hosted) correm sobre um sistema operativo convencional para testes e laboratórios.',
      quiz: {
        question: 'Qual é a principal característica de um Hipervisor do Tipo 1 (Bare-Metal)?',
        options: [
          'Requer a instalação prévia de um navegador web.',
          'Executa-se diretamente sobre o hardware físico do servidor, sem a intermediação de um sistema operativo hospedeiro.',
          'Funciona apenas em redes com topologia de anel.',
          'Não suporta a alocação de memória virtual.'
        ],
        correctIndex: 1,
        explanation: 'Ao eliminar a camada do sistema operativo hospedeiro, os hipervisores Tipo 1 garantem acesso direto aos recursos com latência mínima e segurança superior.'
      }
    },
    {
      id: 'c_23',
      title: 'Balanceamento de Carga e Alta Disponibilidade',
      level: 'avancado',
      category: 'Informática Avançada & Infraestrutura',
      content: 'Para evitar *Downtime*, arquiteturas de alta disponibilidade distribuem o tráfego através de *Load Balancers* (como Nginx ou HAProxy). Algoritmos como o *Least Connections* ou *Weighted Round Robin* asseguram que nenhum nó do cluster sofra saturação.',
      quiz: {
        question: 'O que acontece se um servidor num cluster de balanceamento de carga falhar as verificações de saúde (Health Checks)?',
        options: [
          'O balanceador de carga formata o disco da máquina danificada.',
          'O nó é temporariamente removido da rota de distribuição, e o tráfego é roteado para os servidores restantes.',
          'A velocidade da internet na região é estrangulada.',
          'O sistema exige a introdução do Token de Admin.'
        ],
        correctIndex: 1,
        explanation: 'O balanceador isola o servidor inoperante de forma transparente, garantindo que os clientes continuem a ser servidos pelas instâncias saudáveis.'
      }
    },
    {
      id: 'c_24',
      title: 'Sistemas de Monitorização e Telemetria',
      level: 'avancado',
      category: 'Informática Avançada & Infraestrutura',
      content: 'A telemetria de infraestrutura recolhe métricas de uso (CPU, RAM, I/O de disco) em tempo real. Ferramentas como o Prometheus e Grafana permitem criar alertas automatizados para que os engenheiros intervenham antes que ocorra exaustão de recursos.',
      quiz: {
        question: 'Qual é o objetivo primário da implementação de telemetria contínua num Data Center?',
        options: [
          'Aumentar o custo das recargas de internet.',
          'Providenciar visibilidade em tempo real sobre a saúde e saturação dos sistemas para prevenir falhas.',
          'Ofuscar as chaves de registo da máquina.',
          'Forçar o processador a operar em modo de arrefecimento.'
        ],
        correctIndex: 1,
        explanation: 'A monitorização permite detetar anomalias, fugas de memória ou sobreaquecimento, possibilitando a manutenção proativa dos bastidores.'
      }
    },

    // --- CATEGORIA 5: Informática Básica & Competências Digitais ---
    {
      id: 'c_25',
      title: 'Introdução ao Hardware de Computadores',
      level: 'iniciante',
      category: 'Informática Básica & Competências Digitais',
      content: 'Um computador é composto pela Unidade Central de Processamento (CPU - o cérebro), Memória RAM (armazenamento volátil de trabalho rápido) e o Disco Rígido/SSD (armazenamento permanente). A Placa-Mãe (Motherboard) interliga todos estes componentes.',
      quiz: {
        question: 'Qual é a função da Memória RAM num computador?',
        options: [
          'Guardar os ficheiros e fotos do utilizador para sempre.',
          'Armazenar temporariamente os dados e programas que estão a ser ativamente processados pela CPU.',
          'Gerar a energia elétrica para a placa-mãe.',
          'Impedir a entrada de vírus e malwares.'
        ],
        correctIndex: 1,
        explanation: 'A RAM providencia um espaço de leitura e escrita ultrarrápido para os processos ativos, esvaziando-se quando o computador é desligado.'
      }
    },
    {
      id: 'c_26',
      title: 'Operação do Ecossistema Windows',
      level: 'iniciante',
      category: 'Informática Básica & Competências Digitais',
      content: 'O Windows utiliza uma interface gráfica baseada em janelas, atalhos e uma barra de tarefas. O Sistema de Ficheiros organiza os dados em partições (como C: ou D:). O Gestor de Tarefas permite inspecionar e encerrar programas que deixaram de responder.',
      quiz: {
        question: 'Para que serve o "Gestor de Tarefas" (Task Manager) no Windows?',
        options: [
          'Para criar relatórios noticiosos fictícios.',
          'Para monitorizar o desempenho da máquina e encerrar processos ou aplicações bloqueadas.',
          'Para alterar a voltagem da fonte de alimentação.',
          'Para descarregar softwares da internet.'
        ],
        correctIndex: 1,
        explanation: 'O Gestor de Tarefas oferece controlo sobre os processos do sistema, permitindo forçar o encerramento de softwares que consomem recursos em excesso.'
      }
    },
    {
      id: 'c_27',
      title: 'Navegação Segura na Internet',
      level: 'iniciante',
      category: 'Informática Básica & Competências Digitais',
      content: 'Navegar com segurança exige verificar a presença do protocolo HTTPS (o cadeado verde), que cifra a comunicação. Evite descarregar ficheiros executáveis de fontes desconhecidas e mantenha o seu navegador e sistema operativo sempre atualizados.',
      quiz: {
        question: 'O que indica a presença do protocolo HTTPS na barra de endereços do navegador?',
        options: [
          'Que o site é gratuito e não consome dados móveis.',
          'Que a comunicação entre o seu navegador e o servidor do site está encriptada.',
          'Que o site pertence ao Governo de Moçambique.',
          'Que a página não possui anúncios.'
        ],
        correctIndex: 1,
        explanation: 'O HTTPS utiliza a camada SSL/TLS para embaralhar os dados trocados, protegendo senhas e informações pessoais contra interceção.'
      }
    },
    {
      id: 'c_28',
      title: 'Gestão de Ficheiros e Extensões',
      level: 'iniciante',
      category: 'Informática Básica & Competências Digitais',
      content: 'As extensões de ficheiro dizem ao sistema operativo que programa deve ser utilizado para os abrir. Ficheiros .exe são executáveis, .pdf são documentos portáteis, .zip ou .rar são pastas compactadas, e .txt são ficheiros de texto sem formatação.',
      quiz: {
        question: 'Que tipo de conteúdo o sistema operativo espera encontrar num ficheiro com a extensão ".zip"?',
        options: [
          'Uma folha de cálculo financeira.',
          'Um ou mais ficheiros e pastas compactados para reduzir o tamanho de armazenamento.',
          'Uma imagem vetorial de alta resolução.',
          'Um ficheiro de áudio sem perdas.'
        ],
        correctIndex: 1,
        explanation: 'A compactação agrupa e comprime dados, facilitando a transferência de múltiplos ficheiros pela internet e poupando espaço no disco.'
      }
    },
    {
      id: 'c_29',
      title: 'Segurança e Boas Práticas para o Utilizador',
      level: 'iniciante',
      category: 'Informática Básica & Competências Digitais',
      content: 'O utilizador final é frequentemente o elo mais fraco. Boas práticas incluem: utilizar frases-passe longas e únicas para cada serviço, desconfiar de ofertas demasiado boas para serem verdade, e realizar cópias de segurança (Backups) regulares dos seus dados cruciais.',
      quiz: {
        question: 'Qual é a melhor abordagem para a criação de senhas seguras?',
        options: [
          'Utilizar o seu nome seguido do ano de nascimento.',
          'Criar frases-passe longas, que misturam letras, números e símbolos, exclusivas para cada site.',
          'Anotar uma única senha curta num post-it colado no monitor.',
          'Utilizar sequências simples de teclado como "123456" ou "qwerty".'
        ],
        correctIndex: 1,
        explanation: 'Senhas longas e complexas resistem a ataques de força bruta, e a exclusividade garante que a quebra de um site não comprometa as suas outras contas.'
      }
    },
    {
      id: 'c_30',
      title: 'Manutenção Preventiva de Computadores',
      level: 'iniciante',
      category: 'Informática Básica & Competências Digitais',
      content: 'A manutenção preventiva prolonga a vida útil do hardware. Inclui a limpeza física das ventoinhas para evitar o sobreaquecimento, a desfragmentação de discos rígidos mecânicos e a remoção periódica de ficheiros temporários e cache acumulada.',
      quiz: {
        question: 'Qual é a consequência direta da acumulação excessiva de poeira nas ventoinhas de um computador?',
        options: [
          'O aumento da velocidade da conexão de internet.',
          'O sobreaquecimento dos componentes, o que pode causar lentidão (Thermal Throttling) ou desligamentos súbitos.',
          'A conversão automática do disco para FAT32.',
          'O bloqueio do teclado numérico.'
        ],
        correctIndex: 1,
        explanation: 'A poeira obstrui o fluxo de ar, impedindo a dissipação de calor. Para se proteger, o processador reduz a sua velocidade ou desliga a máquina.'
      }
    }
  ];

  const [selectedLessonId, setSelectedLessonId] = useState<string>('c_1');
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizStatus, setQuizStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  
  // School Progression Engine State
  const [isStudying, setIsStudying] = useState<boolean>(false);
  const [studyProgress, setStudyProgress] = useState<number>(0);

  const selectedLesson = lessons.find(l => l.id === selectedLessonId)!;

  // --- SIMULADOR DE PROGRESSO ESCOLAR ("Estudar para Ganhar") ---
  const handleStartStudy = () => {
    if (isStudying) return;

    playSound('boot');
    setIsStudying(true);
    setStudyProgress(0);

    const interval = setInterval(() => {
      setStudyProgress(prev => {
        const next = prev + 10;
        playSound('click');

        if (next >= 100) {
          clearInterval(interval);

          setTimeout(() => {
            setIsStudying(false);
            playSound('coin');

            // Bonifica a conta do utilizador em Meticais (MZN)
            const reward = 400;
            setMeticais(m => m + reward);
            
            // Marca a lição como lida/estudada
            if (!completedLessons.includes(selectedLesson.id)) {
              setCompletedLessons(list => [...list, selectedLesson.id]);
              addAchievement('academy_scholar');
            }

            notify(`Leitura da ementa concluída! Bonificação de +${reward} MZN creditada na sua sandbox.`, 'success', 'CONHECIMENTO É ATIVO');
          }, 400);

          return 100;
        }
        return next;
      });
    }, 300);
  };

  const handleAnswerQuiz = (index: number) => {
    if (quizStatus !== 'idle') return;
    playSound('click');
    setSelectedAnswer(index);

    if (index === selectedLesson.quiz.correctIndex) {
      playSound('success');
      setQuizStatus('correct');
      if (!completedLessons.includes(selectedLesson.id)) {
        setCompletedLessons(prev => [...prev, selectedLesson.id]);
        setMeticais(m => m + 300); // Bónus extra de quiz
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
      
      if (clean.toLowerCase().includes('vendedor') || clean.toLowerCase().includes('p2p') || clean.toLowerCase().includes('comprar')) {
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

  // Agrupamento de lições por categoria para o menu lateral
  const categories = [
    'Hacking Ético & Pentesting',
    'Cibersegurança & Proteção',
    'Programação & Bases de Dados',
    'Informática Avançada & Infraestrutura',
    'Informática Básica & Competências Digitais'
  ];

  return (
    <div className="flex-1 flex flex-col bg-black text-[var(--text-main)] p-3 select-none">
      
      {/* Academy Header */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)]/30 pb-2 mb-3">
        <GraduationCap className="text-[#00ff88]" size={18} />
        <div>
          <div className="text-xs font-bold text-[#00ff88]">ACADEMIA DarKwEbMoz // VERSÃO 13.0</div>
          <div className="text-[9px] text-[var(--text-muted)]">30 Cursos Gratuitos, Portais Parceiros e Laboratório Defensivo</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-1 mb-3 overflow-x-auto">
        <button
          onClick={() => { playSound('click'); setActiveTab('lessons'); }}
          className={`px-3 py-1 text-xs font-bold border transition-colors cursor-pointer shrink-0 ${
            activeTab === 'lessons' 
              ? 'bg-[#00ff88] text-black border-[#00ff88]' 
              : 'bg-black text-[var(--text-muted)] border-[var(--border-color)]/30 hover:text-[var(--text-main)]'
          }`}
        >
          <span className="flex items-center justify-center gap-1">
            <BookOpen size={12} /> Cursos ({completedLessons.length}/30)
          </span>
        </button>

        <button
          onClick={() => { playSound('click'); setActiveTab('partners'); }}
          className={`px-3 py-1 text-xs font-bold border transition-colors cursor-pointer shrink-0 ${
            activeTab === 'partners' 
              ? 'bg-[#00ff88] text-black border-[#00ff88]' 
              : 'bg-black text-[var(--text-muted)] border-[var(--border-color)]/30 hover:text-[var(--text-main)]'
          }`}
        >
          <span className="flex items-center justify-center gap-1">
            <Layers size={12} className="text-[#ffcc00]" /> Portais Parceiros
          </span>
        </button>

        <button
          onClick={() => { playSound('click'); setActiveTab('lab'); }}
          className={`px-3 py-1 text-xs font-bold border transition-colors cursor-pointer shrink-0 ${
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
          className={`px-3 py-1 text-xs font-bold border transition-colors cursor-pointer shrink-0 ${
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

      {/* TAB 1: CURSOS & EMENTAS (30 CURSOS) */}
      {activeTab === 'lessons' && (
        <div className="flex-1 flex flex-col md:flex-row gap-3 overflow-hidden">
          
          {/* Left Side: Category & Lesson Index */}
          <div className="w-full md:w-64 bg-[#050505] border border-[var(--border-color)]/20 flex flex-col overflow-y-auto pr-1">
            
            {categories.map(cat => {
              const catLessons = lessons.filter(l => l.category === cat);
              
              return (
                <div key={cat} className="mb-3">
                  <div className="px-2 py-1 bg-[#0a0a0a] text-[9px] text-[#00ff88] font-bold border-b border-[#00ff88]/20 sticky top-0 z-10">
                    {cat.toUpperCase()}
                  </div>

                  <div className="divide-y divide-[var(--border-color)]/10">
                    {catLessons.map(les => {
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
                            <span className={`text-xs font-bold truncate ${isSelected ? 'text-[#00ff88]' : 'text-[var(--text-main)]'}`}>
                              {les.title}
                            </span>
                            {isDone && <Check size={12} className="text-[#00ff88] shrink-0" />}
                          </div>

                          <div className="flex items-center justify-between text-[8px]">
                            <span className="text-[var(--text-muted)] truncate max-w-[120px]">{les.category}</span>
                            <span className={`uppercase px-1 font-mono ${les.level === 'iniciante' ? 'bg-[#001a0e] text-[#00ff88]' : 'bg-[#1a001a] text-[#ff00ff]'}`}>
                              {les.level}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}

          </div>

          {/* Right Side: Lesson Content, Progress Engine & Quiz */}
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

              {/* STUDY PROGRESSION ENGINE ("Estudar para Ganhar") */}
              <div className="bg-[#010502] border border-[#00ff88]/30 p-3 mb-4">
                <div className="flex items-center justify-between text-[10px] mb-1.5">
                  <span className="text-white font-bold">// SIMULADOR DE PROGRESSO ACADÉMICO</span>
                  <span className="text-[#00ff88] font-mono">Bónus: +400 MZN</span>
                </div>

                <p className="text-[9px] text-[var(--text-muted)] mb-2.5">
                  Inicie o estudo da ementa. O sistema processa os blocos de conhecimento e injeta os fundos diretamente na sua conta após a conclusão!
                </p>

                {isStudying ? (
                  <div>
                    <div className="flex justify-between text-[8px] text-[#00ff88] mb-0.5 font-mono">
                      <span>A LER EMENTA E ALOCAR CONHECIMENTO...</span>
                      <span>{studyProgress}%</span>
                    </div>
                    <div className="w-full bg-[#111] h-2 border border-[#00ff88]/30 overflow-hidden">
                      <div className="h-full bg-[#00ff88] transition-all duration-300" style={{ width: `${studyProgress}%` }} />
                    </div>
                  </div>
                ) : completedLessons.includes(selectedLesson.id) ? (
                  <div className="text-[10px] text-[#00ff88] font-bold flex items-center gap-1 bg-[#001a0e] p-1.5 border border-[#00ff88]/20">
                    <CheckCircle size={12} />
                    <span>Ementa Estudada! Bónus de +400 MZN já creditado.</span>
                  </div>
                ) : (
                  <button
                    onClick={handleStartStudy}
                    className="w-full py-2 bg-[#00ff88] hover:bg-[#33ff99] text-black font-extrabold text-xs tracking-wider transition-colors"
                  >
                    INICIAR CURSO E PROCESSAR EMENTA
                  </button>
                )}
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
                      <div className="text-xs font-bold text-white uppercase tracking-wider">CERTIFICADO DarKwEbMoz ACADEMY</div>
                      <div className="text-[9px] text-[#00ff88]">Graduação de Nível Supremo nos 30 Módulos Oficiais</div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      playSound('success');
                      alert("/// CERTIFICADO EMITIDO COM SUCESSO /// O seu diploma de graduação nos 30 cursos da DarKwEbMoz ACADEMY foi registrado na blockchain da Matrix local! O seu acesso foi classificado como 'Mestre de Cibersegurança e Infraestrutura'.");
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
                    ? 'Módulo Concluído (+400 MZN creditados)' 
                    : 'Estude a ementa para faturar ativos virtuais'}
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

      {/* TAB 2: INDEXADOR DE PORTAIS DE FORMAÇÃO PARCEIROS */}
      {activeTab === 'partners' && (
        <div className="flex-1 flex flex-col justify-between overflow-y-auto pr-1">
          
          <div className="space-y-3">
            
            <div className="bg-[#1a1300] border border-[#ffcc00]/40 p-2.5 text-xs text-[#ffcc99]">
              O ecossistema DarKwEbMoz apoia ativamente o desenvolvimento de programadores, técnicos e engenheiros moçambicanos. Explore abaixo os portais parceiros que oferecem formação, suporte e serviços de TI acessíveis para a nossa comunidade:
            </div>

            {/* Parceiro Oficial 1: NetekService */}
            <div className="bg-[#050505] border-2 border-[#ffcc00] p-3.5 relative shadow-[inset_0_0_15px_rgba(255,204,0,0.1)]">
              
              <div className="flex items-center justify-between border-b border-[#ffcc00]/20 pb-2 mb-2">
                <div>
                  <div className="text-sm font-extrabold text-white flex items-center gap-1.5">
                    <span>NetekService</span>
                    <span className="text-[8px] bg-[#ffcc00] text-black px-1.5 py-0.2 font-bold font-mono">
                      PARCEIRO OFICIAL
                    </span>
                  </div>
                  <div className="text-[10px] text-[#ffcc00] font-mono mt-0.5">
                    https://netekservice.vercel.com
                  </div>
                </div>

                <a
                  href="https://netekservice.vercel.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSound('success')}
                  className="px-3 py-1.5 bg-[#ffcc00] hover:bg-[#ffdd33] text-black font-extrabold text-xs transition-colors flex items-center gap-1"
                >
                  <span>Visitar Portal</span>
                  <ExternalLink size={12} />
                </a>
              </div>

              <p className="text-xs text-gray-300 leading-relaxed">
                A <strong>NetekService</strong> é uma plataforma de excelência dedicada a fornecer serviços de TI, suporte técnico especializado e soluções de desenvolvimento de software de ponta, impulsionando a transformação digital e a capacitação técnica em Moçambique.
              </p>

              <div className="mt-2 pt-1.5 border-t border-gray-800 flex items-center gap-3 text-[9px] text-gray-400 font-mono">
                <span>[ SERVIÇOS DE TI ]</span>
                <span>[ SUPORTE TÉCNICO ]</span>
                <span>[ CONSULTORIA ]</span>
              </div>

            </div>

            {/* Outros portais da comunidade */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              
              <div className="bg-black p-2.5 border border-gray-800 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-bold text-white mb-1">MozDevz Community</div>
                  <p className="text-[10px] text-gray-400 leading-relaxed">
                    Comunidade moçambicana de desenvolvedores de software, focada na partilha de conhecimento, mentoria e organização de hackathons locais.
                  </p>
                </div>
                <div className="mt-2 pt-1 border-t border-gray-900 text-[9px] text-[#00ff88] text-right">
                  Ecossistema Aberto
                </div>
              </div>

              <div className="bg-black p-2.5 border border-gray-800 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-bold text-white mb-1">Inpharma Tech Labs</div>
                  <p className="text-[10px] text-gray-400 leading-relaxed">
                    Iniciativa de capacitação em infraestrutura de redes e sistemas Linux, providenciando laboratórios práticos para estudantes do ensino superior.
                  </p>
                </div>
                <div className="mt-2 pt-1 border-t border-gray-900 text-[9px] text-[#00ff88] text-right">
                  Laboratórios Práticos
                </div>
              </div>

            </div>

          </div>

          <div className="mt-4 pt-2 border-t border-[var(--border-color)]/20 text-[8px] text-[var(--text-muted)] text-center">
            *O fortalecimento da malha técnica nacional depende da colaboração contínua entre todas as plataformas de Moçambique.
          </div>

        </div>
      )}

      {/* TAB 3: LABORATÓRIO DEFENSIVO VM */}
      {activeTab === 'lab' && (
        <div className="flex-1 flex flex-col md:flex-row gap-3 overflow-hidden">
          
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

          <div className="flex-1 flex flex-col bg-[#020502] border border-[#00ff88]/40 p-2.5 overflow-hidden relative justify-between">
            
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

                  <div className="mb-3">
                    <span className="text-[9px] text-[var(--text-muted)] block mb-1">INSTRUÇÃO INJETADA NA VM:</span>
                    <div className="bg-[#050505] p-2 border border-[#00ff88]/30 font-mono text-xs text-white select-all">
                      {currentTask.requiredCommand}
                    </div>
                  </div>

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

      {/* TAB 4: OMNISCIENT INFLUENCER AI */}
      {activeTab === 'influencer' && (
        <div className="flex-1 flex flex-col bg-[#0a000a] border border-[#ff00ff]/30 p-3 overflow-hidden relative justify-between">
          
          <div>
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
        <span>REPOSITÓRIO: ACADEMIA_DARKWEBMOZ_V13</span>
        <span>TERMOS DE USO: APRENDIZADO DEFENSIVO</span>
      </div>

    </div>
  );
};
