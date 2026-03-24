export interface QuizVariant {
  triggers: string[];
  emoji: string;
  intro: string;
  question: string;
  options: string[];
  explanation: string;
}

export interface QuizQuestion {
  id: string;
  subject: "Matemática" | "Português";
  bncc: string;
  skillLabel: string;
  emoji: string;
  intro: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  variants: QuizVariant[];
}

export interface ResolvedQuestion extends Omit<QuizQuestion, "variants"> {
  variants: QuizVariant[];
}

export function selectVariant(q: QuizQuestion, interests: string[]): ResolvedQuestion {
  const match = q.variants.find((v) =>
    v.triggers.some((t) => interests.includes(t))
  );
  if (match) {
    return {
      ...q,
      emoji: match.emoji,
      intro: match.intro,
      question: match.question,
      options: match.options,
      explanation: match.explanation,
    };
  }
  return q;
}

export const quizQuestions: QuizQuestion[] = [
  // ── Matemática ──────────────────────────────────────────────────────────────
  {
    id: "m1",
    subject: "Matemática",
    bncc: "EF05MA07",
    skillLabel: "Frações básicas",
    emoji: "🍕",
    intro: "🍕 Hora de dividir!",
    question: "Uma pizza foi cortada em 8 pedaços iguais. Você e seus amigos comeram 3 pedaços. Que fração da pizza ainda sobrou?",
    options: ["3/8", "5/8", "3/5", "8/3"],
    correct: 1,
    explanation: "Sobraram 8 − 3 = 5 pedaços. A fração é 5/8 da pizza!",
    variants: [
      {
        triggers: ["Futebol", "Esportes"],
        emoji: "⚽",
        intro: "⚽ Copa do Mundo chegando!",
        question: "Na Copa do Mundo de 2026, o Brasil jogou 8 partidas. O Vini Jr. marcou gol em 3 delas. Em que fração dos jogos ele balançou a rede?",
        options: ["3/8", "5/8", "3/5", "8/3"],
        explanation: "Ele marcou em 3 de 8 jogos. A fração é 3/8 — ele foi artilheiro mesmo assim!",
      },
      {
        triggers: ["Games", "Tecnologia"],
        emoji: "🎮",
        intro: "🎮 Missão no Minecraft!",
        question: "Você está construindo uma mansão no Minecraft com 8 andares. Terminou 3 andares hoje. Que fração da construção ainda falta?",
        options: ["3/8", "5/8", "3/5", "8/3"],
        explanation: "Faltam 8 − 3 = 5 andares. A fração que ainda falta é 5/8. Continua construindo!",
      },
      {
        triggers: ["Música", "Artes"],
        emoji: "🎵",
        intro: "🎵 Playlist no clima!",
        question: "Sua playlist tem 8 músicas. Você já ouviu 3 durante o treino. Que fração das músicas ainda falta?",
        options: ["3/8", "5/8", "3/5", "8/3"],
        explanation: "Ouviu 3, faltam 5. A fração que sobrou é 5/8 da playlist!",
      },
    ],
  },
  {
    id: "m2",
    subject: "Matemática",
    bncc: "EF05MA07",
    skillLabel: "Adição de frações",
    emoji: "🍰",
    intro: "🍰 Hora do lanche!",
    question: "Você comeu 1/4 de um bolo de aniversário no café da manhã e mais 2/4 depois do almoço. Quanto do bolo você comeu no total?",
    options: ["3/4", "3/8", "2/8", "1/2"],
    correct: 0,
    explanation: "Mesmos denominadores: 1 + 2 = 3. Total: 3/4 do bolo. Apetite bom!",
    variants: [
      {
        triggers: ["Futebol", "Esportes"],
        emoji: "⚽",
        intro: "⚽ Endrick em campo!",
        question: "O Endrick cobrou 1/4 dos pênaltis do Brasil no 1º tempo e mais 2/4 no 2º tempo. Que fração do total ele cobrou?",
        options: ["3/4", "3/8", "2/8", "1/2"],
        explanation: "1/4 + 2/4 = 3/4. O Endrick cobrou 3/4 de todos os pênaltis — craque!",
      },
      {
        triggers: ["Games", "Tecnologia"],
        emoji: "💎",
        intro: "💎 Minerando no Minecraft!",
        question: "Você minerou 1/4 dos diamantes necessários no dia 1 e mais 2/4 no dia 2. Quanto do total você já tem?",
        options: ["3/4", "3/8", "2/8", "1/2"],
        explanation: "1/4 + 2/4 = 3/4. Você já tem 3/4 dos diamantes. Quase lá!",
      },
      {
        triggers: ["Música", "Artes"],
        emoji: "🎸",
        intro: "🎸 Ensaiando para o show!",
        question: "Você aprendeu 1/4 de uma música no ensaio de manhã e mais 2/4 à tarde. Quanto da música você já sabe?",
        options: ["3/4", "3/8", "2/8", "1/2"],
        explanation: "1/4 + 2/4 = 3/4. Você sabe 3/4 da música — falta só o final!",
      },
    ],
  },
  {
    id: "m3",
    subject: "Matemática",
    bncc: "EF05MA08",
    skillLabel: "Porcentagem simples",
    emoji: "🧃",
    intro: "🧃 Hora da hidratação!",
    question: "Uma garrafinha tem 200 ml de suco de laranja. Você bebeu 75% no intervalo. Quantos ml você bebeu?",
    options: ["125 ml", "150 ml", "175 ml", "100 ml"],
    correct: 1,
    explanation: "75% de 200 = 200 × 0,75 = 150 ml. Bebeu bastante!",
    variants: [
      {
        triggers: ["Futebol", "Esportes"],
        emoji: "🏆",
        intro: "🏆 Final da Copa do Mundo 2026!",
        question: "O estádio MetLife (EUA) cabe 50.000 pessoas para a final Brasil x Argentina. 75% dos ingressos foram vendidos. Quantas pessoas compraram ingresso?",
        options: ["35.000", "37.500", "40.000", "25.000"],
        explanation: "75% de 50.000 = 37.500 pessoas. Vai ser uma final épica!",
      },
      {
        triggers: ["Games", "Tecnologia"],
        emoji: "⚡",
        intro: "⚡ Clash Royale: hora de jogar!",
        question: "Sua barra de elixir tem 200 pontos. Você usou 75% jogando a carta do PEKKA. Quantos pontos gastou?",
        options: ["125", "150", "175", "100"],
        explanation: "75% de 200 = 150 pontos de elixir. Valeu a pena — o PEKKA é imbatível!",
      },
      {
        triggers: ["Música", "Artes"],
        emoji: "🎤",
        intro: "🎤 Show ao vivo!",
        question: "Um show tem 200 ingressos. 75% foram vendidos pela internet. Quantos ingressos foram vendidos?",
        options: ["125", "150", "175", "100"],
        explanation: "75% de 200 = 150 ingressos. O show vai lotar!",
      },
    ],
  },
  {
    id: "m4",
    subject: "Matemática",
    bncc: "EF06MA07",
    skillLabel: "Frações com denominadores diferentes",
    emoji: "🍫",
    intro: "🍫 Dividindo o chocolate!",
    question: "Você tem 1/2 de uma barra de chocolate e seu amigo te dá mais 1/3. Quanto você tem no total?",
    options: ["2/5", "5/6", "3/5", "2/6"],
    correct: 1,
    explanation: "MMC(2,3)=6. Vira 3/6 + 2/6 = 5/6. Boa sorte resistindo!",
    variants: [
      {
        triggers: ["Futebol", "Esportes"],
        emoji: "⚽",
        intro: "⚽ Neymar em campo!",
        question: "O Neymar correu 1/2 do campo no 1º tempo e mais 1/3 no 2º. Quanto do campo ele percorreu no total?",
        options: ["2/5", "5/6", "3/5", "2/6"],
        explanation: "MMC(2,3)=6. Fica 3/6 + 2/6 = 5/6. O Neymar não para nunca!",
      },
      {
        triggers: ["Games", "Tecnologia"],
        emoji: "🗺️",
        intro: "🗺️ Explorando o Minecraft!",
        question: "Você explorou 1/2 do bioma de selva no 1º dia e mais 1/3 no 2º. Quanto do bioma você já viu?",
        options: ["2/5", "5/6", "3/5", "2/6"],
        explanation: "MMC(2,3)=6. 3/6 + 2/6 = 5/6. Quase explorou tudo!",
      },
      {
        triggers: ["Música", "Artes"],
        emoji: "🎼",
        intro: "🎼 Compondo uma música!",
        question: "Você compôs 1/2 da letra de uma música no fim de semana e mais 1/3 na segunda. Quanto da letra você já tem?",
        options: ["2/5", "5/6", "3/5", "2/6"],
        explanation: "MMC(2,3)=6. 3/6 + 2/6 = 5/6 da letra. Quase pronto!",
      },
    ],
  },
  {
    id: "m5",
    subject: "Matemática",
    bncc: "EF06MA12",
    skillLabel: "Desconto percentual",
    emoji: "🛒",
    intro: "🛒 Black Friday chegou!",
    question: "Uma mochila estilosa custa R$ 150. A loja deu 20% de desconto. Quanto você paga agora?",
    options: ["R$ 130", "R$ 120", "R$ 140", "R$ 110"],
    correct: 1,
    explanation: "20% de 150 = 30. 150 − 30 = R$ 120. Economia boa!",
    variants: [
      {
        triggers: ["Futebol", "Esportes"],
        emoji: "👟",
        intro: "👟 Chuteira do Mbappé em promoção!",
        question: "A chuteira oficial do Mbappé custa R$ 150. Na promoção do clube está com 20% de desconto. Qual o preço final?",
        options: ["R$ 130", "R$ 120", "R$ 140", "R$ 110"],
        explanation: "20% de 150 = R$ 30 de desconto. 150 − 30 = R$ 120. Vale cada centavo!",
      },
      {
        triggers: ["Games", "Tecnologia"],
        emoji: "🎮",
        intro: "🎮 Skin do Fortnite na loja!",
        question: "O outfit do Ninja no Fortnite custa R$ 150 na loja. Essa semana tem 20% de desconto. Qual o preço final?",
        options: ["R$ 130", "R$ 120", "R$ 140", "R$ 110"],
        explanation: "20% de 150 = R$ 30. 150 − 30 = R$ 120. Boa compra!",
      },
      {
        triggers: ["Música", "Artes"],
        emoji: "🎧",
        intro: "🎧 Fone de ouvido em oferta!",
        question: "Um fone de ouvido para ouvir suas músicas custa R$ 150. Com 20% de desconto, quanto você paga?",
        options: ["R$ 130", "R$ 120", "R$ 140", "R$ 110"],
        explanation: "20% de 150 = R$ 30. 150 − 30 = R$ 120. Aproveita!",
      },
    ],
  },

  // ── Português ───────────────────────────────────────────────────────────────
  {
    id: "p1",
    subject: "Português",
    bncc: "EF05LP01",
    skillLabel: "Classe gramatical (advérbio)",
    emoji: "🐱",
    intro: "🐱 Presta atenção na frase!",
    question: '"O gato pulou o muro silenciosamente." Qual palavra diz COMO o gato pulou?',
    options: ["gato", "muro", "pulou", "silenciosamente"],
    correct: 3,
    explanation: '"Silenciosamente" é um advérbio de modo — diz COMO a ação foi feita!',
    variants: [
      {
        triggers: ["Futebol", "Esportes"],
        emoji: "⚽",
        intro: "⚽ Que golaço do Vini Jr.!",
        question: '"O Vini Jr. driblou o zagueiro facilmente e marcou." Qual palavra diz COMO ele driblou?',
        options: ["Vini Jr.", "zagueiro", "driblou", "facilmente"],
        explanation: '"Facilmente" é o advérbio de modo — mostra COMO o drible foi feito. Vini demais!',
      },
      {
        triggers: ["Games", "Tecnologia"],
        emoji: "🧱",
        intro: "🧱 Steve construindo!",
        question: '"O Steve construiu a torre rapidamente antes do Creeper explodir." Qual palavra diz COMO ele construiu?',
        options: ["Steve", "torre", "construiu", "rapidamente"],
        explanation: '"Rapidamente" é advérbio de modo — diz COMO a construção foi feita. Correu do Creeper!',
      },
      {
        triggers: ["Música", "Artes"],
        emoji: "🎵",
        intro: "🎵 No palco!",
        question: '"A cantora subiu no palco elegantemente e começou a música." Qual palavra diz COMO ela subiu?',
        options: ["cantora", "palco", "subiu", "elegantemente"],
        explanation: '"Elegantemente" é advérbio de modo — diz COMO ela subiu no palco!',
      },
    ],
  },
  {
    id: "p2",
    subject: "Português",
    bncc: "EF05LP04",
    skillLabel: "Relação de causa",
    emoji: "🚌",
    intro: "🚌 Isso acontece com todo mundo!",
    question: '"Ela chegou atrasada para a aula porque o ônibus quebrou." A parte em destaque indica:',
    options: ["Tempo", "Causa", "Consequência", "Condição"],
    correct: 1,
    explanation: '"Porque o ônibus quebrou" é a CAUSA — o motivo pelo qual ela se atrasou!',
    variants: [
      {
        triggers: ["Futebol", "Esportes"],
        emoji: "🥅",
        intro: "🥅 Que situação difícil!",
        question: '"O Brasil perdeu a semifinal porque o goleiro falhou no último minuto." A parte em destaque indica:',
        options: ["Tempo", "Causa", "Consequência", "Condição"],
        explanation: '"Porque o goleiro falhou" é a CAUSA da derrota. A causa explica o motivo!',
      },
      {
        triggers: ["Games", "Tecnologia"],
        emoji: "💀",
        intro: "💀 Game over!",
        question: '"O personagem morreu na fase 7 porque não tinha armadura suficiente." A parte em destaque indica:',
        options: ["Tempo", "Causa", "Consequência", "Condição"],
        explanation: '"Porque não tinha armadura" é a CAUSA da morte. Próxima vez prepara o personagem!',
      },
      {
        triggers: ["Música", "Artes"],
        emoji: "🎤",
        intro: "🎤 Nos bastidores!",
        question: '"O show foi cancelado porque o cantor perdeu a voz." A parte em destaque indica:',
        options: ["Tempo", "Causa", "Consequência", "Condição"],
        explanation: '"Porque o cantor perdeu a voz" é a CAUSA do cancelamento!',
      },
    ],
  },
  {
    id: "p3",
    subject: "Português",
    bncc: "EF05LP01",
    skillLabel: "Leitura inferencial",
    emoji: "🏃",
    intro: "🏃 Lê com atenção!",
    question: '"O menino correu 5 km no sol quente e, quando chegou em casa, mal conseguia falar." Como ele estava?',
    options: ["Com fome", "Animado", "Muito cansado", "Com pressa"],
    correct: 2,
    explanation: '"Mal conseguia falar" = sem fôlego. Isso é sinal de cansaço extremo depois de correr!',
    variants: [
      {
        triggers: ["Futebol", "Esportes"],
        emoji: "🌡️",
        intro: "🌡️ 90 minutos em campo!",
        question: '"Depois de 90 minutos correndo no calor de 40°C, o Endrick mal conseguia ficar em pé." Como ele estava?',
        options: ["Com fome", "Animado", "Exausto", "Com raiva"],
        explanation: '"Mal conseguia ficar em pé" indica exaustão total. Mesmo craque cansa!',
      },
      {
        triggers: ["Games", "Tecnologia"],
        emoji: "😴",
        intro: "😴 Noite jogando Minecraft!",
        question: '"Depois de 8 horas construindo seu castelo no Minecraft sem jantar, ele mal conseguia manter os olhos abertos." Como ele estava?',
        options: ["Animado", "Irritado", "Exausto e com fome", "Com medo"],
        explanation: '"Mal conseguia manter os olhos abertos" + "sem jantar" = exausto e com fome. Hora de dormir!',
      },
      {
        triggers: ["Música", "Artes"],
        emoji: "🎶",
        intro: "🎶 Depois do show!",
        question: '"Depois de 3 horas de show sem parar, a cantora mal conseguia erguer o microfone." Como ela estava?',
        options: ["Feliz e descansada", "Com fome", "Extremamente cansada", "Animada"],
        explanation: '"Mal conseguia erguer o microfone" = cansaço extremo. Show pesado!',
      },
    ],
  },
  {
    id: "p4",
    subject: "Português",
    bncc: "EF06LP01",
    skillLabel: "Substantivo vs. verbo",
    emoji: "🍽️",
    intro: "🍽️ Qual é o substantivo?",
    question: 'Em qual frase a palavra destacada é um SUBSTANTIVO (nome de coisa ou pessoa)?\nA) "Ele jantou cedo."\nB) "O jantar estava delicioso."',
    options: ["A — jantou (verbo)", "B — jantar (substantivo)", "As duas", "Nenhuma"],
    correct: 1,
    explanation: 'Em B, "o jantar" tem artigo "o" = é substantivo (nome da refeição). Em A, "jantou" é uma ação = verbo!',
    variants: [
      {
        triggers: ["Futebol", "Esportes"],
        emoji: "⚽",
        intro: "⚽ Neymar treinou hoje?",
        question: 'Em qual frase a palavra destacada é um SUBSTANTIVO?\nA) "O Neymar treinou forte hoje."\nB) "O treino do Neymar foi puxado."',
        options: ["A — treinou (verbo)", "B — treino (substantivo)", "As duas", "Nenhuma"],
        explanation: 'Em B, "o treino" com artigo "o" = substantivo. Em A, "treinou" = ação, é verbo!',
      },
      {
        triggers: ["Games", "Tecnologia"],
        emoji: "🏗️",
        intro: "🏗️ Construindo no Minecraft!",
        question: 'Em qual frase a palavra destacada é um SUBSTANTIVO?\nA) "Ela construiu uma casa enorme."\nB) "A construção ficou linda."',
        options: ["A — construiu (verbo)", "B — construção (substantivo)", "As duas", "Nenhuma"],
        explanation: 'Em B, "a construção" com artigo "a" = substantivo. Em A, "construiu" é a ação = verbo!',
      },
      {
        triggers: ["Música", "Artes"],
        emoji: "🎸",
        intro: "🎸 Ensaiando!",
        question: 'Em qual frase a palavra destacada é um SUBSTANTIVO?\nA) "A banda ensaiou a noite toda."\nB) "O ensaio durou 3 horas."',
        options: ["A — ensaiou (verbo)", "B — ensaio (substantivo)", "As duas", "Nenhuma"],
        explanation: 'Em B, "o ensaio" com artigo "o" = substantivo. Em A, "ensaiou" = ação, é verbo!',
      },
    ],
  },
  {
    id: "p5",
    subject: "Português",
    bncc: "EF06LP02",
    skillLabel: "Sujeito da oração",
    emoji: "🌳",
    intro: "🌳 Quem faz a ação?",
    question: '"As crianças brincavam de pega-pega no parque à tarde." Quem está brincando nessa frase?',
    options: ["brincavam de pega-pega", "As crianças", "no parque", "à tarde"],
    correct: 1,
    explanation: 'O sujeito é quem pratica a ação. "As crianças" são quem brincava — são o sujeito!',
    variants: [
      {
        triggers: ["Futebol", "Esportes"],
        emoji: "🏅",
        intro: "🏅 Quem fez o gol?",
        question: '"Vini Jr. e Endrick marcaram dois gols incríveis na final da Copa." Quem marcou os gols?',
        options: ["dois gols incríveis", "Vini Jr. e Endrick", "na final da Copa", "marcaram"],
        explanation: '"Vini Jr. e Endrick" são o sujeito — eles praticaram a ação de marcar!',
      },
      {
        triggers: ["Games", "Tecnologia"],
        emoji: "💥",
        intro: "💥 Cuidado com o Creeper!",
        question: '"O Creeper destruiu toda a base do Steve durante a noite." Quem destruiu a base?',
        options: ["toda a base", "O Creeper", "do Steve", "durante a noite"],
        explanation: '"O Creeper" é o sujeito — ele praticou a ação de destruir. Steve precisa de proteção!',
      },
      {
        triggers: ["Música", "Artes"],
        emoji: "🎤",
        intro: "🎤 Show dos sonhos!",
        question: '"Beyoncé e Taylor Swift cantaram juntas no maior show do ano." Quem cantou?',
        options: ["juntas no show", "Beyoncé e Taylor Swift", "no maior show", "cantaram"],
        explanation: '"Beyoncé e Taylor Swift" são o sujeito — elas praticaram a ação de cantar!',
      },
    ],
  },
];
