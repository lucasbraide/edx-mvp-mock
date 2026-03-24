export const mockStudent = {
  name: "Miguel",
  grade: "5º ano",
  school: "Escola Particular",
  streak: 5,
  totalMinutes: 87,
  sessionsThisWeek: 4,
  skillsAdvanced: 3,
};

export const mockCurrentContent = {
  subject: "Matemática",
  subjectColor: "#2D6A4F",
  grade: "5º ano",
  title: "Frações: somando com denominadores diferentes",
  status: "in_progress" as const,
  videoProgress: 0.62,
  estimatedMinutes: 8,
  youtubeId: "U9t-slLl30E",
};

export interface RecommendedContent {
  id: number;
  subject: string;
  subjectColor: string;
  title: string;
  type: "video" | "text" | "audio";
  duration: string;
  status: "available" | "locked";
  progress: number;
}

export const recommendedContent: RecommendedContent[] = [
  {
    id: 1,
    subject: "Português",
    subjectColor: "#185FA5",
    title: "Leitura inferencial",
    type: "video",
    duration: "6 min",
    status: "available",
    progress: 0,
  },
  {
    id: 2,
    subject: "Matemática",
    subjectColor: "#2D6A4F",
    title: "Geometria básica",
    type: "text",
    duration: "5 min",
    status: "available",
    progress: 30,
  },
  {
    id: 3,
    subject: "Português",
    subjectColor: "#185FA5",
    title: "Produção textual",
    type: "video",
    duration: "7 min",
    status: "locked",
    progress: 0,
  },
  {
    id: 4,
    subject: "Matemática",
    subjectColor: "#2D6A4F",
    title: "Álgebra básica",
    type: "audio",
    duration: "4 min",
    status: "available",
    progress: 0,
  },
];

export interface SkillItem {
  title: string;
  isCurrent?: boolean;
}

export interface SubjectProgress {
  subject: string;
  color: string;
  total: number;
  mastered: number;
  inProgress: SkillItem[];
  gap: SkillItem[];
  done: SkillItem[];
}

export const mockProgress: SubjectProgress[] = [
  {
    subject: "Matemática",
    color: "#2D6A4F",
    total: 18,
    mastered: 6,
    inProgress: [
      { title: "Frações compostas", isCurrent: true },
      { title: "Álgebra básica" },
    ],
    gap: [{ title: "Equações simples" }],
    done: [
      { title: "Divisão com resto" },
      { title: "Multiplicação" },
      { title: "Frações básicas" },
    ],
  },
  {
    subject: "Português",
    color: "#185FA5",
    total: 18,
    mastered: 9,
    inProgress: [{ title: "Leitura inferencial" }],
    gap: [{ title: "Produção textual" }],
    done: [
      { title: "Compreensão literal" },
      { title: "Vocabulário" },
      { title: "Ortografia" },
      { title: "Pontuação" },
    ],
  },
];

export type NodeStatus = "mastered" | "in_progress" | "gap" | "locked";

export interface MapNode {
  id: string;
  label: string;
  status: NodeStatus;
  isCurrent?: boolean;
}

export interface MapCluster {
  name: string;
  nodes: MapNode[];
  connections: [string, string][];
}

export interface MapData {
  clusters: MapCluster[];
}

export interface LevelContent {
  currentContent: typeof mockCurrentContent;
  recommended: RecommendedContent[];
}

export const contentByLevel: Record<"basic" | "intermediate" | "advanced", LevelContent> = {
  basic: {
    currentContent: {
      subject: "Matemática",
      subjectColor: "#2D6A4F",
      grade: "4º ano",
      title: "Frações: o que são partes de um todo",
      status: "in_progress" as const,
      videoProgress: 0,
      estimatedMinutes: 6,
      youtubeId: "mOGKEIDyBKU",
    },
    recommended: [
      { id: 1, subject: "Matemática", subjectColor: "#2D6A4F", title: "Frações básicas", type: "video", duration: "5 min", status: "available", progress: 0 },
      { id: 2, subject: "Português", subjectColor: "#185FA5", title: "Compreensão literal", type: "text", duration: "4 min", status: "available", progress: 0 },
      { id: 3, subject: "Matemática", subjectColor: "#2D6A4F", title: "Multiplicação e divisão", type: "video", duration: "7 min", status: "available", progress: 0 },
      { id: 4, subject: "Português", subjectColor: "#185FA5", title: "Vocabulário contextual", type: "audio", duration: "4 min", status: "available", progress: 0 },
    ],
  },
  intermediate: {
    currentContent: mockCurrentContent,
    recommended: recommendedContent,
  },
  advanced: {
    currentContent: {
      subject: "Matemática",
      subjectColor: "#2D6A4F",
      grade: "6º ano",
      title: "Porcentagem e desconto no dia a dia",
      status: "in_progress" as const,
      videoProgress: 0,
      estimatedMinutes: 10,
      youtubeId: "bHmvLVNsxQ0",
    },
    recommended: [
      { id: 1, subject: "Matemática", subjectColor: "#2D6A4F", title: "Razão e proporção", type: "video", duration: "9 min", status: "available", progress: 0 },
      { id: 2, subject: "Português", subjectColor: "#185FA5", title: "Produção textual avançada", type: "text", duration: "8 min", status: "available", progress: 0 },
      { id: 3, subject: "Matemática", subjectColor: "#2D6A4F", title: "Equações do 1º grau", type: "video", duration: "10 min", status: "available", progress: 0 },
      { id: 4, subject: "Português", subjectColor: "#185FA5", title: "Análise sintática", type: "audio", duration: "7 min", status: "locked", progress: 0 },
    ],
  },
};

// ─── Quiz questions ───────────────────────────────────────────────────────────

export interface ContentQuizQuestion {
  id: string;
  subject: "Matemática" | "Português";
  skillLabel: string;
  emoji: string;
  intro: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  difficulty: "easy" | "medium" | "hard";
  isExtra?: boolean;
}

export const quizByContent: Record<string, ContentQuizQuestion[]> = {
  basic_main: [
    {
      id: "b1",
      subject: "Matemática",
      skillLabel: "Frações",
      emoji: "🍕",
      intro: "Imagina uma pizza dividida em partes iguais...",
      question: "Uma pizza foi cortada em 4 pedaços iguais. João comeu 1 pedaço. Que fração ele comeu?",
      options: ["1/4", "1/2", "2/4", "4/1"],
      correct: 0,
      explanation: "João comeu 1 de 4 pedaços, então comeu 1/4 da pizza! 🍕",
      difficulty: "easy",
    },
    {
      id: "b2",
      subject: "Matemática",
      skillLabel: "Frações",
      emoji: "🎂",
      intro: "Pensa num bolo de aniversário...",
      question: "Um bolo foi dividido em 8 partes. Ana comeu 2 partes. Que fração do bolo ela comeu?",
      options: ["2/8", "8/2", "1/8", "6/8"],
      correct: 0,
      explanation: "Ana comeu 2 de 8 partes, ou seja, 2/8 (que também é 1/4). 🎂",
      difficulty: "easy",
    },
    {
      id: "b3",
      subject: "Matemática",
      skillLabel: "Frações",
      emoji: "🍫",
      intro: "Dividindo chocolate com amigos...",
      question: "Pedro tem 1/2 de uma barra de chocolate. Isso é mais ou menos que 1/4?",
      options: ["Mais que 1/4", "Menos que 1/4", "Igual a 1/4", "Não dá pra saber"],
      correct: 0,
      explanation: "1/2 é MAIOR que 1/4! Quanto menor o denominador, maior a fração! 🍫",
      difficulty: "medium",
    },
    {
      id: "b4",
      subject: "Matemática",
      skillLabel: "Frações",
      emoji: "📏",
      intro: "Medindo uma régua...",
      question: "Uma régua tem 10 cm. Marcos marcou o ponto na metade. Em que fração está o ponto?",
      options: ["1/2", "1/10", "5/1", "2/10"],
      correct: 0,
      explanation: "A metade é sempre 1/2! O ponto está a 5 cm, que é 1/2 de 10 cm. 📏",
      difficulty: "easy",
    },
    {
      id: "b5",
      subject: "Português",
      skillLabel: "Compreensão",
      emoji: "📖",
      intro: "Vamos ler com atenção...",
      question: "\"O gato subiu no telhado e ficou olhando as estrelas.\" O que o gato estava fazendo?",
      options: ["Olhando as estrelas", "Dormindo no telhado", "Caçando pássaros", "Descendo do telhado"],
      correct: 0,
      explanation: "O texto diz claramente que ele ficou \"olhando as estrelas\"! 📖",
      difficulty: "easy",
    },
  ],
  basic_extra: [
    {
      id: "be1",
      subject: "Matemática",
      skillLabel: "Frações",
      emoji: "🍊",
      intro: "Dividindo laranja com a turma...",
      question: "Uma laranja foi dividida em 6 gomos. Lucas comeu 3 gomos. Que fração ele comeu?",
      options: ["3/6 = 1/2", "6/3", "1/6", "2/6"],
      correct: 0,
      explanation: "Lucas comeu 3 de 6 gomos, ou seja, 3/6 que é igual a 1/2! 🍊",
      difficulty: "easy",
      isExtra: true,
    },
    {
      id: "be2",
      subject: "Matemática",
      skillLabel: "Frações",
      emoji: "🥧",
      intro: "Compartilhando torta na festa...",
      question: "Uma torta foi dividida em 8 pedaços. Sofia comeu 1 pedaço. Que fração sobrou?",
      options: ["7/8", "1/8", "6/8", "8/7"],
      correct: 0,
      explanation: "Se Sofia comeu 1/8, sobraram 7/8 da torta! 🥧",
      difficulty: "medium",
      isExtra: true,
    },
    {
      id: "be3",
      subject: "Matemática",
      skillLabel: "Frações",
      emoji: "🎯",
      intro: "Comparando frações...",
      question: "Qual fração é MAIOR: 1/3 ou 1/5?",
      options: ["1/3", "1/5", "São iguais", "Não dá pra comparar"],
      correct: 0,
      explanation: "1/3 é maior! Quanto menor o denominador, maior é a fração. 🎯",
      difficulty: "medium",
      isExtra: true,
    },
    {
      id: "be4",
      subject: "Matemática",
      skillLabel: "Frações",
      emoji: "🍰",
      intro: "Dividindo bolo igualmente...",
      question: "Cinco amigos dividiram um bolo em partes iguais. Que fração cada um ganhou?",
      options: ["1/5", "5/1", "1/4", "2/5"],
      correct: 0,
      explanation: "Dividindo em 5 partes iguais, cada um recebe 1/5 do bolo! 🍰",
      difficulty: "easy",
      isExtra: true,
    },
    {
      id: "be5",
      subject: "Matemática",
      skillLabel: "Frações",
      emoji: "🔵",
      intro: "Círculo dividido em partes...",
      question: "Um círculo está dividido em 4 partes. 2 partes são azuis. Que fração é azul?",
      options: ["2/4 = 1/2", "4/2", "1/4", "3/4"],
      correct: 0,
      explanation: "2 de 4 partes são azuis, ou seja, 2/4 = 1/2! 🔵",
      difficulty: "easy",
      isExtra: true,
    },
    {
      id: "be6",
      subject: "Português",
      skillLabel: "Compreensão",
      emoji: "🐕",
      intro: "Uma história curta sobre animais...",
      question: "\"O cachorro correu pelo parque e voltou com um graveto.\" O que o cachorro trouxe?",
      options: ["Um graveto", "Uma bola", "Uma flor", "Nada"],
      correct: 0,
      explanation: "O texto diz claramente que ele \"voltou com um graveto\"! 🐕",
      difficulty: "easy",
      isExtra: true,
    },
    {
      id: "be7",
      subject: "Português",
      skillLabel: "Compreensão",
      emoji: "🌧️",
      intro: "Descrevendo o dia...",
      question: "\"O céu ficou escuro e ventou muito antes da chuva.\" O que aconteceu ANTES da chuva?",
      options: ["O céu ficou escuro e ventou", "Choveu muito", "O sol apareceu", "Ficou quente"],
      correct: 0,
      explanation: "O texto diz que o céu ficou escuro e ventou ANTES da chuva! 🌧️",
      difficulty: "medium",
      isExtra: true,
    },
    {
      id: "be8",
      subject: "Matemática",
      skillLabel: "Frações",
      emoji: "🍎",
      intro: "Repartindo maçãs...",
      question: "Mariana tem 1/4 de uma maçã. Isso é mais ou menos que a metade?",
      options: ["Menos que a metade", "Mais que a metade", "Igual à metade", "Não dá pra saber"],
      correct: 0,
      explanation: "1/4 é MENOS que 1/2! A metade é 2/4, que é o dobro de 1/4. 🍎",
      difficulty: "medium",
      isExtra: true,
    },
    {
      id: "be9",
      subject: "Português",
      skillLabel: "Compreensão",
      emoji: "📝",
      intro: "Lendo com atenção...",
      question: "\"Beatriz estudou toda a tarde e ainda assim não terminou a lição.\" Ela terminou a lição?",
      options: ["Não terminou", "Sim, terminou", "Talvez tenha terminado", "Ela não estudou"],
      correct: 0,
      explanation: "O texto diz claramente \"não terminou a lição\"! 📝",
      difficulty: "easy",
      isExtra: true,
    },
    {
      id: "be10",
      subject: "Matemática",
      skillLabel: "Frações",
      emoji: "🍉",
      intro: "Melancia na festa junina...",
      question: "Uma melancia foi cortada em 10 fatias. Foram comidas 5. Que fração sobrou?",
      options: ["1/2", "5/10", "1/5", "2/5"],
      correct: 0,
      explanation: "Sobrou 5 de 10 fatias = 5/10 = 1/2! Metade ainda está lá! 🍉",
      difficulty: "medium",
      isExtra: true,
    },
  ],
  intermediate_main: [
    {
      id: "i1",
      subject: "Matemática",
      skillLabel: "Frações compostas",
      emoji: "➕",
      intro: "Hora de somar frações diferentes...",
      question: "Qual é o resultado de 1/2 + 1/4?",
      options: ["3/4", "2/6", "1/6", "2/4"],
      correct: 0,
      explanation: "1/2 = 2/4, então 2/4 + 1/4 = 3/4! Sempre encontre o mesmo denominador! ➕",
      difficulty: "easy",
    },
    {
      id: "i2",
      subject: "Matemática",
      skillLabel: "Frações compostas",
      emoji: "🔢",
      intro: "Calculando com frações...",
      question: "1/3 + 1/6 = ?",
      options: ["3/6 = 1/2", "2/9", "1/9", "2/6"],
      correct: 0,
      explanation: "1/3 = 2/6, então 2/6 + 1/6 = 3/6 = 1/2! 🔢",
      difficulty: "medium",
    },
    {
      id: "i3",
      subject: "Matemática",
      skillLabel: "Frações compostas",
      emoji: "🧮",
      intro: "Desafio de frações!",
      question: "Qual é o MMC de 4 e 6?",
      options: ["12", "24", "6", "4"],
      correct: 0,
      explanation: "O MMC de 4 e 6 é 12! É o menor número divisível por 4 e por 6. 🧮",
      difficulty: "hard",
    },
    {
      id: "i4",
      subject: "Matemática",
      skillLabel: "Frações compostas",
      emoji: "⚡",
      intro: "Fração equivalente em ação...",
      question: "3/4 é equivalente a qual fração?",
      options: ["6/8", "3/8", "4/3", "9/4"],
      correct: 0,
      explanation: "3/4 = 6/8! Multiplicamos numerador e denominador por 2. ⚡",
      difficulty: "medium",
    },
    {
      id: "i5",
      subject: "Português",
      skillLabel: "Leitura inferencial",
      emoji: "🔍",
      intro: "Leitura de nas entrelinhas...",
      question: "\"Maria chegou encharcada e com o guarda-chuva na mão.\" O que podemos concluir?",
      options: ["Estava chovendo lá fora", "Maria tomou banho", "Ela esqueceu o casaco", "Estava muito quente"],
      correct: 0,
      explanation: "Mesmo sem dizer \"choveu\", conseguimos inferir isso pelas pistas do texto! 🔍",
      difficulty: "medium",
    },
  ],
  intermediate_extra: [
    {
      id: "ie1",
      subject: "Matemática",
      skillLabel: "Frações compostas",
      emoji: "🍕",
      intro: "Somando pedaços de pizza...",
      question: "Carlos comeu 1/4 e sua irmã comeu 2/4. Juntos, que fração comeram?",
      options: ["3/4", "3/8", "1/2", "2/4"],
      correct: 0,
      explanation: "1/4 + 2/4 = 3/4! Mesmos denominadores, basta somar os numeradores! 🍕",
      difficulty: "easy",
      isExtra: true,
    },
    {
      id: "ie2",
      subject: "Matemática",
      skillLabel: "Frações compostas",
      emoji: "📐",
      intro: "Trabalhando com frações equivalentes...",
      question: "1/2 é equivalente a qual das frações abaixo?",
      options: ["4/8", "2/8", "1/4", "3/4"],
      correct: 0,
      explanation: "1/2 = 4/8! Multiplicando numerador e denominador por 4. 📐",
      difficulty: "easy",
      isExtra: true,
    },
    {
      id: "ie3",
      subject: "Matemática",
      skillLabel: "Frações compostas",
      emoji: "🔢",
      intro: "Subtraindo frações...",
      question: "3/4 - 1/4 = ?",
      options: ["2/4 = 1/2", "2/8", "4/4", "1/4"],
      correct: 0,
      explanation: "3/4 - 1/4 = 2/4 = 1/2! Mesmos denominadores, subtraia os numeradores. 🔢",
      difficulty: "easy",
      isExtra: true,
    },
    {
      id: "ie4",
      subject: "Matemática",
      skillLabel: "Frações compostas",
      emoji: "🧩",
      intro: "Desafio com MMC...",
      question: "Para somar 1/4 + 1/6, qual é o MMC de 4 e 6?",
      options: ["12", "24", "10", "8"],
      correct: 0,
      explanation: "O MMC de 4 e 6 é 12! Então 3/12 + 2/12 = 5/12. 🧩",
      difficulty: "hard",
      isExtra: true,
    },
    {
      id: "ie5",
      subject: "Matemática",
      skillLabel: "Frações compostas",
      emoji: "⚖️",
      intro: "Comparando somas de frações...",
      question: "1/2 + 1/4 é maior ou menor que 1?",
      options: ["Menor que 1", "Maior que 1", "Igual a 1", "Não dá pra saber"],
      correct: 0,
      explanation: "1/2 + 1/4 = 3/4, que é menor que 1 (= 4/4)! ⚖️",
      difficulty: "medium",
      isExtra: true,
    },
    {
      id: "ie6",
      subject: "Português",
      skillLabel: "Leitura inferencial",
      emoji: "🌟",
      intro: "Interpretando um texto...",
      question: "\"Carlos não tomou café e foi para a escola com sono.\" Por que Carlos foi com sono?",
      options: ["Porque não tomou café", "Porque acordou cedo", "Porque não dormiu", "Porque a escola é longe"],
      correct: 0,
      explanation: "O texto sugere que a falta de café causou o sono — inferência de causa e efeito! 🌟",
      difficulty: "medium",
      isExtra: true,
    },
    {
      id: "ie7",
      subject: "Português",
      skillLabel: "Leitura inferencial",
      emoji: "🎭",
      intro: "Lendo as emoções...",
      question: "\"Ela sorriu quando viu o presente.\" Como a personagem estava se sentindo?",
      options: ["Feliz", "Triste", "Brava", "Com medo"],
      correct: 0,
      explanation: "Sorrir é sinal de felicidade! Inferimos o sentimento pela ação. 🎭",
      difficulty: "easy",
      isExtra: true,
    },
    {
      id: "ie8",
      subject: "Matemática",
      skillLabel: "Frações compostas",
      emoji: "🎲",
      intro: "Frações no jogo de tabuleiro...",
      question: "Um jogador percorreu 2/6 do tabuleiro. Que fração ainda falta?",
      options: ["4/6 = 2/3", "2/6", "1/6", "3/6"],
      correct: 0,
      explanation: "Se percorreu 2/6, falta 4/6 = 2/3 do tabuleiro! 🎲",
      difficulty: "medium",
      isExtra: true,
    },
    {
      id: "ie9",
      subject: "Português",
      skillLabel: "Leitura inferencial",
      emoji: "🏠",
      intro: "Deduzindo o ambiente...",
      question: "\"Havia fumaça saindo da chaminé e cheiro de bolo no ar.\" Onde provavelmente estava a personagem?",
      options: ["Perto de uma casa", "Na praia", "No parque", "No shopping"],
      correct: 0,
      explanation: "Chaminé e cheiro de bolo indicam que havia uma casa com fogão aceso por perto! 🏠",
      difficulty: "medium",
      isExtra: true,
    },
    {
      id: "ie10",
      subject: "Matemática",
      skillLabel: "Frações compostas",
      emoji: "📏",
      intro: "Medindo com frações...",
      question: "Uma fita tem 1/2 m. Júlia usou 1/4 m. Quanto sobrou?",
      options: ["1/4 m", "1/2 m", "3/4 m", "2/4 m"],
      correct: 0,
      explanation: "1/2 - 1/4 = 2/4 - 1/4 = 1/4 m! Encontre o denominador comum primeiro. 📏",
      difficulty: "hard",
      isExtra: true,
    },
  ],
  advanced_main: [
    {
      id: "a1",
      subject: "Matemática",
      skillLabel: "Porcentagem",
      emoji: "%",
      intro: "Calculando desconto na loja...",
      question: "Uma camisa custa R$80 e está com 25% de desconto. Quanto custa com desconto?",
      options: ["R$60", "R$55", "R$65", "R$70"],
      correct: 0,
      explanation: "25% de R$80 = R$20 de desconto. R$80 - R$20 = R$60! 🛍️",
      difficulty: "medium",
    },
    {
      id: "a2",
      subject: "Matemática",
      skillLabel: "Porcentagem",
      emoji: "📊",
      intro: "Estatísticas do dia a dia...",
      question: "Em uma turma de 40 alunos, 30% tiraram nota 10. Quantos alunos são?",
      options: ["12", "10", "15", "8"],
      correct: 0,
      explanation: "30% de 40 = 0,3 × 40 = 12 alunos! 📊",
      difficulty: "medium",
    },
    {
      id: "a3",
      subject: "Matemática",
      skillLabel: "Porcentagem",
      emoji: "💰",
      intro: "Calculando aumento de salário...",
      question: "Um produto custava R$50 e teve aumento de 10%. Qual o novo preço?",
      options: ["R$55", "R$60", "R$45", "R$51"],
      correct: 0,
      explanation: "10% de R$50 = R$5. R$50 + R$5 = R$55! 💰",
      difficulty: "easy",
    },
    {
      id: "a4",
      subject: "Matemática",
      skillLabel: "Porcentagem",
      emoji: "🏆",
      intro: "Desafio de porcentagem!",
      question: "15 é qual porcentagem de 60?",
      options: ["25%", "20%", "15%", "30%"],
      correct: 0,
      explanation: "15 ÷ 60 = 0,25 = 25%! Divida a parte pelo total e multiplique por 100. 🏆",
      difficulty: "hard",
    },
    {
      id: "a5",
      subject: "Português",
      skillLabel: "Produção textual",
      emoji: "✍️",
      intro: "Sobre estrutura de texto...",
      question: "Qual parte do texto apresenta o tema e atrai a atenção do leitor?",
      options: ["Introdução", "Desenvolvimento", "Conclusão", "Parágrafo"],
      correct: 0,
      explanation: "A introdução é onde apresentamos o tema e convidamos o leitor a continuar! ✍️",
      difficulty: "easy",
    },
  ],
  advanced_extra: [
    {
      id: "ae1",
      subject: "Matemática",
      skillLabel: "Porcentagem",
      emoji: "🛒",
      intro: "Comprando com desconto...",
      question: "Um tênis de R$200 tem 15% de desconto. Qual o valor do desconto?",
      options: ["R$30", "R$20", "R$15", "R$25"],
      correct: 0,
      explanation: "15% de R$200 = 0,15 × 200 = R$30 de desconto! 🛒",
      difficulty: "medium",
      isExtra: true,
    },
    {
      id: "ae2",
      subject: "Matemática",
      skillLabel: "Porcentagem",
      emoji: "📈",
      intro: "Calculando aumento...",
      question: "Uma mochila custava R$120 e teve 20% de aumento. Qual o novo preço?",
      options: ["R$144", "R$140", "R$136", "R$148"],
      correct: 0,
      explanation: "20% de R$120 = R$24. R$120 + R$24 = R$144! 📈",
      difficulty: "medium",
      isExtra: true,
    },
    {
      id: "ae3",
      subject: "Matemática",
      skillLabel: "Porcentagem",
      emoji: "🎮",
      intro: "Estatísticas de um jogo...",
      question: "Num jogo, Pedro acertou 18 de 24 tiros. Qual a porcentagem de acerto?",
      options: ["75%", "70%", "80%", "65%"],
      correct: 0,
      explanation: "18 ÷ 24 = 0,75 = 75%! Divida acertos pelo total e multiplique por 100. 🎮",
      difficulty: "hard",
      isExtra: true,
    },
    {
      id: "ae4",
      subject: "Matemática",
      skillLabel: "Porcentagem",
      emoji: "🏪",
      intro: "Calculando lucro...",
      question: "Uma loja vendeu 50 produtos e 10 foram devolvidos. Que % foi devolvida?",
      options: ["20%", "10%", "15%", "25%"],
      correct: 0,
      explanation: "10 ÷ 50 = 0,2 = 20%! 🏪",
      difficulty: "medium",
      isExtra: true,
    },
    {
      id: "ae5",
      subject: "Matemática",
      skillLabel: "Porcentagem",
      emoji: "💡",
      intro: "Economizando energia...",
      question: "Uma lâmpada usava 100W e economizou 30% com LED. Quanto usa agora?",
      options: ["70W", "30W", "80W", "60W"],
      correct: 0,
      explanation: "100W - 30% = 100 - 30 = 70W! 💡",
      difficulty: "easy",
      isExtra: true,
    },
    {
      id: "ae6",
      subject: "Português",
      skillLabel: "Produção textual",
      emoji: "📜",
      intro: "Estrutura do texto...",
      question: "Em qual parte do texto o escritor desenvolve os argumentos principais?",
      options: ["Desenvolvimento", "Introdução", "Conclusão", "Título"],
      correct: 0,
      explanation: "No desenvolvimento os argumentos são apresentados e explicados em detalhes! 📜",
      difficulty: "easy",
      isExtra: true,
    },
    {
      id: "ae7",
      subject: "Português",
      skillLabel: "Produção textual",
      emoji: "🖊️",
      intro: "Escrevendo bem...",
      question: "Qual elemento NÃO faz parte da estrutura básica de uma redação?",
      options: ["Sumário", "Introdução", "Desenvolvimento", "Conclusão"],
      correct: 0,
      explanation: "O sumário é elemento de livros e relatórios, não de redações básicas! 🖊️",
      difficulty: "medium",
      isExtra: true,
    },
    {
      id: "ae8",
      subject: "Matemática",
      skillLabel: "Porcentagem",
      emoji: "⚽",
      intro: "Futebol e estatísticas...",
      question: "Um goleiro defendeu 8 de 10 chutes a gol. Qual sua porcentagem de defesas?",
      options: ["80%", "75%", "85%", "70%"],
      correct: 0,
      explanation: "8 ÷ 10 = 0,8 = 80% de defesas! Excelente goleiro! ⚽",
      difficulty: "easy",
      isExtra: true,
    },
    {
      id: "ae9",
      subject: "Português",
      skillLabel: "Produção textual",
      emoji: "🔚",
      intro: "Finalizando um texto...",
      question: "A conclusão de um texto deve fazer o quê?",
      options: ["Retomar a ideia central e fechar o raciocínio", "Apresentar novos argumentos", "Listar todos os tópicos", "Contradizer a introdução"],
      correct: 0,
      explanation: "A conclusão retoma a ideia central e fecha o raciocínio de forma coerente! 🔚",
      difficulty: "medium",
      isExtra: true,
    },
    {
      id: "ae10",
      subject: "Matemática",
      skillLabel: "Porcentagem",
      emoji: "📉",
      intro: "Calculando desconto total...",
      question: "Um celular de R$1000 ganhou 10% de desconto e depois mais 10%. Qual o preço final?",
      options: ["R$810", "R$800", "R$820", "R$790"],
      correct: 0,
      explanation: "1000 × 0,9 = R$900, depois 900 × 0,9 = R$810! Desconto sobre desconto! 📉",
      difficulty: "hard",
      isExtra: true,
    },
  ],
};

// ─── Helpers de progressão ────────────────────────────────────────────────────

export type QuizLevel = "basic" | "intermediate" | "advanced";

export function getNextLevel(current: QuizLevel): QuizLevel | null {
  const order: QuizLevel[] = ["basic", "intermediate", "advanced"];
  const idx = order.indexOf(current);
  return idx < order.length - 1 ? order[idx + 1] : null;
}

export function buildRetryQuestions(
  wrongQuestionIds: string[],
  level: QuizLevel,
  seenIds: string[]
): ContentQuizQuestion[] {
  const mainQuestions = quizByContent[`${level}_main`] ?? [];
  const extraQuestions = quizByContent[`${level}_extra`] ?? [];

  const wrongQuestions = mainQuestions.filter((q) => wrongQuestionIds.includes(q.id));

  const unseen = extraQuestions.filter((q) => !seenIds.includes(q.id));
  const newQuestions = unseen.slice(0, 2);

  // Fallback: if not enough unseen extras, take from all extras
  if (newQuestions.length < 2) {
    const fallback = extraQuestions.filter((q) => !wrongQuestions.find((w) => w.id === q.id)).slice(0, 2 - newQuestions.length);
    return [...wrongQuestions, ...newQuestions, ...fallback];
  }

  return [...wrongQuestions, ...newQuestions];
}

// ─── Adaptive content (por interesse) ────────────────────────────────────────

export interface ContentVariant {
  interests: string[];
  title: string;
  emoji: string;
  thumbnailColor: string;
}

export interface AdaptiveContent extends RecommendedContent {
  baseTitle: string;
  variants: ContentVariant[];
}

export function resolveContentTitle(
  content: AdaptiveContent,
  interests: string[]
): { title: string; emoji: string; thumbnailColor: string } {
  for (const variant of content.variants) {
    if (variant.interests.some((i) => interests.includes(i))) {
      return { title: variant.title, emoji: variant.emoji, thumbnailColor: variant.thumbnailColor };
    }
  }
  return { title: content.baseTitle, emoji: "📚", thumbnailColor: content.subjectColor + "22" };
}

export const adaptiveRecommended: AdaptiveContent[] = [
  {
    id: 10,
    subject: "Português",
    subjectColor: "#185FA5",
    title: "Leitura inferencial",
    type: "video",
    duration: "6 min",
    status: "available",
    progress: 0,
    baseTitle: "Leitura inferencial",
    variants: [
      { interests: ["Futebol", "Esportes"], title: "Leitura com stats da Copa 2026 ⚽", emoji: "⚽", thumbnailColor: "#185FA522" },
      { interests: ["Games", "Tecnologia"], title: "Leitura nas histórias de Minecraft 🎮", emoji: "🎮", thumbnailColor: "#7C3AED22" },
      { interests: ["Música", "Artes"], title: "Leitura em letras de músicas 🎵", emoji: "🎵", thumbnailColor: "#DB277722" },
    ],
  },
  {
    id: 11,
    subject: "Matemática",
    subjectColor: "#2D6A4F",
    title: "Frações básicas",
    type: "text",
    duration: "5 min",
    status: "available",
    progress: 0,
    baseTitle: "Frações básicas",
    variants: [
      { interests: ["Futebol", "Esportes"], title: "Frações com gols e partidas ⚽", emoji: "⚽", thumbnailColor: "#2D6A4F22" },
      { interests: ["Games", "Tecnologia"], title: "Frações na vida de um gamer 🎮", emoji: "🎮", thumbnailColor: "#2D6A4F22" },
      { interests: ["Música", "Artes"], title: "Frações no ritmo musical 🎵", emoji: "🎵", thumbnailColor: "#2D6A4F22" },
    ],
  },
  {
    id: 12,
    subject: "Matemática",
    subjectColor: "#2D6A4F",
    title: "Porcentagem simples",
    type: "video",
    duration: "7 min",
    status: "available",
    progress: 0,
    baseTitle: "Porcentagem simples",
    variants: [
      { interests: ["Futebol", "Esportes"], title: "% de posse de bola no campeonato 🏆", emoji: "🏆", thumbnailColor: "#2D6A4F22" },
      { interests: ["Games", "Tecnologia"], title: "Porcentagem de XP e level up 🎮", emoji: "🎮", thumbnailColor: "#2D6A4F22" },
      { interests: ["Música", "Artes"], title: "% de músicas tocadas no show 🎸", emoji: "🎸", thumbnailColor: "#2D6A4F22" },
    ],
  },
  {
    id: 13,
    subject: "Português",
    subjectColor: "#185FA5",
    title: "Produção textual",
    type: "audio",
    duration: "4 min",
    status: "available",
    progress: 0,
    baseTitle: "Produção textual",
    variants: [
      { interests: ["Futebol", "Esportes"], title: "Escreva sobre seu time favorito ✍️⚽", emoji: "✍️", thumbnailColor: "#185FA522" },
      { interests: ["Games", "Tecnologia"], title: "Escreva um roteiro de gameplay 🎮", emoji: "🎮", thumbnailColor: "#185FA522" },
      { interests: ["Música", "Artes"], title: "Escreva a letra de uma música 🎵", emoji: "🎵", thumbnailColor: "#185FA522" },
    ],
  },
];

export const mockMapData: Record<"math" | "portuguese", MapData> = {
  math: {
    clusters: [
      {
        name: "Números e operações",
        nodes: [
          { id: "mult", label: "Multiplicação", status: "mastered" },
          { id: "div", label: "Divisão", status: "mastered" },
          { id: "frac", label: "Frações básicas", status: "mastered" },
          { id: "frac2", label: "Frações compostas", status: "in_progress", isCurrent: true },
        ],
        connections: [["mult", "div"], ["div", "frac"], ["frac", "frac2"]],
      },
      {
        name: "Álgebra",
        nodes: [
          { id: "alg1", label: "Álgebra básica", status: "in_progress" },
          { id: "eq", label: "Equações simples", status: "gap" },
        ],
        connections: [["alg1", "eq"]],
      },
      {
        name: "Geometria",
        nodes: [
          { id: "geo1", label: "Figuras planas", status: "mastered" },
          { id: "geo2", label: "Área", status: "locked" },
          { id: "geo3", label: "Volume", status: "locked" },
        ],
        connections: [["geo1", "geo2"], ["geo2", "geo3"]],
      },
    ],
  },
  portuguese: {
    clusters: [
      {
        name: "Leitura e compreensão",
        nodes: [
          { id: "comp", label: "Compreensão literal", status: "mastered" },
          { id: "vocab", label: "Vocabulário", status: "mastered" },
          { id: "inf", label: "Leitura inferencial", status: "in_progress" },
        ],
        connections: [["comp", "inf"], ["vocab", "inf"]],
      },
      {
        name: "Escrita",
        nodes: [
          { id: "ort", label: "Ortografia", status: "mastered" },
          { id: "pont", label: "Pontuação", status: "mastered" },
          { id: "prod", label: "Produção textual", status: "gap" },
        ],
        connections: [["ort", "prod"], ["pont", "prod"]],
      },
    ],
  },
};
