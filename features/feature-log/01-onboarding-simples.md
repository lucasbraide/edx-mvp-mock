# Génio — V1: Onboarding e Diagnóstico (Frontend Only, sem backend)

## Objetivo

Construir um fluxo de onboarding e diagnóstico completo em **uma única página React/Next.js**, sem qualquer integração com backend ou API. Todos os dados ficam em estado local. O objetivo é uma tela de altíssima qualidade visual que comunique o nível premium do produto.

---

## Stack

- **Next.js 14** com App Router e TypeScript
- **Tailwind CSS** para estilização
- **Framer Motion** para animações e transições
- **React Hook Form + Zod** para validação dos formulários
- **Zustand** para estado local entre etapas
- Fontes: **Playfair Display** (títulos) + **DM Sans** (corpo) via Google Fonts

Instalar dependências:
```bash
npm install framer-motion react-hook-form @hookform/resolvers zod zustand lucide-react
```

---

## Design System

```css
/* Paleta */
--paper: #F5F1EB        /* fundo geral */
--ink: #0E0E0E           /* texto principal */
--accent: #2D6A4F        /* verde escuro — cor de marca */
--accent-light: #74C69D  /* verde claro — hover, selecionado */
--cream: #EDE8DF         /* superfícies secundárias */
--muted: #6B6560         /* texto secundário */
--border: rgba(14,14,14,0.1)

/* Tipografia */
font-display: 'Playfair Display', serif  /* títulos de etapa */
font-body: 'DM Sans', sans-serif         /* todo o resto */

/* Cartões de seleção — estado padrão */
background: white
border: 1px solid var(--border)
border-radius: 8px

/* Cartões de seleção — estado selecionado */
border: 2px solid var(--accent)
background: #F0F7F4
```

---

## Arquitetura do arquivo

Criar em `app/onboarding/page.tsx` (ou uma única rota). Todo o fluxo é controlado por um state machine simples com `currentStep: number`.

```
Etapas (steps 0 a 12):

BLOCO A — PAIS (steps 0–3)
  0: Tela de boas-vindas
  1: Nome + número de filhos
  2: Dados de cada filho (nome + série)
  3: Principal preocupação

BLOCO B — ALUNO (steps 4–7)
  4: Transição / apresentação do tutor
  5: Interesses do aluno
  6: Sentimento por matéria
  7: Como aprende melhor

BLOCO C — DIAGNÓSTICO (steps 8–11)
  8: Explicação do diagnóstico
  9–11: 3 questões mockadas (uma por tela)

BLOCO D — CONCLUSÃO (step 12)
  12: Tela de conclusão + loading fake → redirect para /dashboard
```

---

## Componente de Layout Global

```tsx
// Estrutura de cada step:
<div className="min-h-screen bg-[#F5F1EB] flex flex-col">
  
  {/* Barra de progresso no topo — fixa */}
  <ProgressBar currentStep={step} totalSteps={12} />

  {/* Conteúdo central — animado */}
  <AnimatePresence mode="wait">
    <motion.div
      key={step}
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="flex-1 flex items-center justify-center px-6 py-12"
    >
      {renderStep(step)}
    </motion.div>
  </AnimatePresence>

  {/* Navegação — fixa no rodapé */}
  <StepNavigation
    onBack={() => setStep(s => s - 1)}
    onNext={handleNext}
    canGoBack={step > 0}
    nextLabel={step === 11 ? "Ver meu resultado" : "Continuar"}
  />

</div>
```

---

## Componente: ProgressBar

Barra no topo da tela, sempre visível.

```tsx
// Dois elementos visuais:
// 1. Barra linear preenchida proporcionalmente
// 2. Label de bloco atual (ex: "Conhecendo você · 2 de 4")

interface ProgressBarProps {
  currentStep: number  // 0–12
  totalSteps: number   // 12
}

// Blocos para o label:
const blocks = [
  { label: "Sobre a família", range: [0, 3] },
  { label: "Conhecendo o aluno", range: [4, 7] },
  { label: "Diagnóstico inicial", range: [8, 11] },
  { label: "Quase lá!", range: [12, 12] }
]

// Visual:
// Fundo branco, borda-bottom: 1px solid var(--border)
// Padding: 16px 24px
// Esquerda: logo "Génio" pequeno
// Centro: label do bloco atual em 12px muted
// Direita: "Passo X de 12" em 12px muted
// Abaixo: barra verde preenchida (height: 3px, transition: width 0.4s ease)
```

---

## BLOCO A — PAIS

### Step 0: Tela de boas-vindas

```
Layout: centralizado vertical e horizontal

[Logo Génio — Playfair Display 32px]

[Título — Playfair Display 52px, letter-spacing -1px]
"Bem-vindo ao novo mundo para impulsionar o
aprendizado
do seu filho."

[Subtítulo — DM Sans 18px, cor muted, max-width 440px]
"Em poucos minutos, vamos conhecer seu filho e criar
uma trilha de aprendizado personalizada só para ele."

[Botão primário grande]
"Começar →"
background: #2D6A4F, color: white, padding: 16px 40px, border-radius: 4px

[Nota abaixo do botão — 13px muted]
"Leva menos de 5 minutos"
```

### Step 1: Dados dos pais + filhos

```
[Título — Playfair Display 36px]
"Vamos começar."

[Subtítulo — 16px muted]
"Primeiro, nos diga um pouco sobre a família."

[Campos do formulário:]

Label: "Seu nome"
Input: text, placeholder "Como você se chama?"

Label: "Quantos filhos vão usar o Génio?"
Seletor visual: 3 cards inline [1] [2] [3+]
Cards com número em Playfair Display 28px, texto abaixo "filho(s)"
Selecionado: borda verde + fundo verde claro

[Se selecionou 1:]
Label: "Nome do seu filho"
Input: text, placeholder "Como ele/ela se chama?"

Label: "Em qual ano escolar ele/ela está?"
Select dropdown: 1º ao 9º ano do Ensino Fundamental
Helper text abaixo: "Usamos a série para alinhar com o currículo da escola"

[Se selecionou 2 ou 3:]
Repetir bloco Nome + Série para cada filho
Separados por linha divisória sutil
```

### Step 2: Tipo de escola

```
[Título — Playfair Display 36px]
"Qual é o tipo de escola de [nome do filho]?"

[3 cards de seleção — empilhados verticalmente, largura total]

Card 1:
  Ícone: edificio simples (Lucide: School)
  Título: "Escola particular"
  Subtítulo: "Rede privada de ensino"

Card 2:
  Ícone: Lucide: Building2
  Título: "Escola pública"
  Subtítulo: "Rede estadual ou municipal"

Card 3:
  Ícone: Lucide: Home
  Título: "Educação domiciliar"
  Subtítulo: "Homeschool ou unschooling"

[Comportamento:]
Clicar no card já o seleciona visualmente (sem botão separado)
Borda verde 2px + fundo #F0F7F4 + checkmark no canto superior direito
Avançar automaticamente após 400ms da seleção
```

### Step 3: Principal preocupação

```
[Título — Playfair Display 36px]
"O que te trouxe ao Génio?"

[Subtítulo — 16px muted]
"Sua resposta nos ajuda a personalizar a experiência."

[3 cards de seleção]

Card 1:
  Ícone: Lucide: TrendingDown (cor âmbar)
  Título: "Meu filho está com dificuldades"
  Subtítulo: "Está travado em algumas matérias ou ficando para trás"

Card 2:
  Ícone: Lucide: Rocket (cor verde)
  Título: "Quero que ele vá mais longe"
  Subtítulo: "Ele aprende rápido e poderia ser mais desafiado"

Card 3:
  Ícone: Lucide: BarChart2 (cor azul)
  Título: "Quero acompanhar o aprendizado"
  Subtítulo: "Quero entender melhor como ele está evoluindo"

[Mesmo comportamento de auto-avançar após seleção]
```

---

## BLOCO B — ALUNO

### Step 4: Transição para o aluno

```
[Layout diferente — fundo escuro #0E0E0E, texto branco]
[Animação de entrada: fade-in suave 600ms]

[Ícone animado — círculo verde pulsando]

[Título — Playfair Display 44px, cor white]
"Agora é a vez de [nome do filho, pode fazer o questionário com ele, ou deixar que ele faça sozinho."

[Subtítulo — 18px, cor rgba(255,255,255,0.6)]
"Vou fazer algumas perguntas rápidas para conhecer
como ele aprende melhor."

[Botão — borda branca, fundo transparente]
"Estou pronto! →"

[Nota — 13px, cor rgba(255,255,255,0.4)]
"Pode deixar seu filho responder a partir daqui"
```

### Step 5: Interesses do aluno

```
[Fundo volta para #F5F1EB]

[Chip/avatar do tutor no topo — círculo verde com inicial "G"]
[Balão de fala do tutor:]
"Oi, [nome]! Eu sou o Génio, seu tutor. O que você mais curte fazer?"

[Grid de chips de seleção múltipla — 3 colunas, espaçamento 8px]

Chips (selecionar múltiplos):
⚽ Futebol / Esportes
🎮 Games
🎵 Música
🎨 Desenho
📚 Leitura
🍕 Culinária
💻 Tecnologia
🎭 Teatro / Dança
🐾 Animais

[Chip padrão:]
border: 1px solid var(--border), border-radius: 40px, padding: 10px 18px
ícone emoji + texto 14px

[Chip selecionado:]
background: #2D6A4F, color: white, border: none

[Mínimo 1 seleção para avançar]
```

### Step 6: Sentimento por matéria

```
[Balão do tutor:]
"Tem alguma matéria que você curte? E alguma que dá aquele frio na barriga?"

[Dois blocos:]

Bloco 1 — "Qual você mais curte?"
[Row de cards horizontais, scroll se necessário]
Cards: Matemática · Português · Ciências · História · Geografia · Inglês · Todas!

Bloco 2 — "Qual é mais difícil?"
[Mesmos cards]
Cards: Matemática · Português · Ciências · História · Geografia · Nenhuma

[Cards pequenos — 120x60px, texto 14px centralizado]
[Selecionado: fundo verde claro, borda verde]
[Cards dos dois blocos são independentes]
```

### Step 7: Como aprende melhor

```
[Balão do tutor:]
"Quando você não entende uma coisa, o que ajuda mais?"

[3 cards grandes de seleção única]

Card 1:
  Ilustração simples: ícone de olho + play (Lucide: Play)
  Título: "Ver um exemplo"
  Subtítulo: "Gosto de assistir antes de tentar"

Card 2:
  Ícone: Lucide: PenLine
  Título: "Tentar sozinho primeiro"
  Subtítulo: "Prefiro testar antes de ver a resposta"

Card 3:
  Ícone: Lucide: MessageCircle
  Título: "Ouvir uma explicação diferente"
  Subtítulo: "Ajuda quando alguém explica de outro jeito"

[Auto-avançar após seleção com 400ms de delay]
```

---

## BLOCO C — DIAGNÓSTICO

### Step 8: Explicação do diagnóstico

```
[Layout centralizado com fundo cream #EDE8DF]

[Ícone animado: Lucide: Compass rotacionando suavemente]

[Título — Playfair Display 40px]
"Agora vem a parte divertida."

[Corpo — 18px, muted, line-height 1.8]
"Vou te fazer 3 perguntas rápidas para descobrir
onde você está em Matemática e Português.

Não tem nota. Não tem certo e errado que te reprova.
É só pra eu te conhecer melhor."

[Botão:]
"Bora! →"

[Indicador visual de 3 etapas:]
○ ○ ○   "3 questões · ~2 minutos"
```

### Steps 9, 10, 11: Questões mockadas

Três questões, uma por tela. Usar questões fixas no código.

```
[Layout de questão:]

Topo:
  "Questão 2 de 3" + mini progress dots (● ● ○)
  Badge da matéria: [Matemática] ou [Português]
  Chip da série: "5º ano"

Corpo:
  [Texto da questão — DM Sans 20px, font-weight 500, line-height 1.6]

  [4 cards de alternativa — empilhados verticalmente]
  Cada card: letra (A/B/C/D) em círculo cinza + texto 15px

  [Estados dos cards:]
  Padrão: fundo branco, borda sutil
  Hover: fundo cream
  Selecionado (antes do feedback): borda escura 2px
  Correto: fundo #F0F7F4, borda verde, ícone ✓ à direita
  Errado: fundo #FEF2F2, borda vermelha, ícone ✗ à direita

[Após selecionar:]
  Aplicar cores de feedback imediatamente (sem esperar botão)
  Mostrar painel de explicação deslizando de baixo (Framer Motion: y: 100 → 0)
  
  Painel de explicação:
    Ícone + "Correto! / Quase lá!"
    Texto curto explicando
    Botão: "Próxima →"
```

**Questões fixas para usar no mock:**

```typescript
const mockQuestions = [
  {
    id: 1,
    subject: "Matemática",
    grade: "5º ano",
    question: "Uma pizzaria vendeu 3/8 de uma pizza para um cliente e 2/8 para outro. Que fração da pizza foi vendida no total?",
    options: ["A) 1/8", "B) 5/8", "C) 5/16", "D) 6/16"],
    correct: 1, // índice da resposta correta (B)
    explanation: "Basta somar os numeradores: 3 + 2 = 5. O denominador continua 8. Logo, 5/8 da pizza foi vendida."
  },
  {
    id: 2,
    subject: "Português",
    grade: "5º ano",
    question: "Leia: \"O menino correu tanto que, ao chegar em casa, mal conseguia falar.\" O trecho indica que o menino estava:",
    options: ["A) Com fome", "B) Assustado", "C) Muito cansado", "D) Com pressa"],
    correct: 2, // C
    explanation: "A expressão \"mal conseguia falar\" indica falta de fôlego por cansaço intenso, causado por ter corrido muito."
  },
  {
    id: 3,
    subject: "Matemática",
    grade: "5º ano",
    question: "Um estádio tem capacidade para 48.000 pessoas. Se 75% dos ingressos foram vendidos, quantas pessoas foram ao jogo?",
    options: ["A) 36.000", "B) 38.000", "C) 34.000", "D) 40.000"],
    correct: 0, // A
    explanation: "75% de 48.000 = 48.000 × 0,75 = 36.000. Você pode calcular assim: metade de 48.000 é 24.000, mais um quarto (12.000) = 36.000."
  }
]
```

---

## BLOCO D — CONCLUSÃO

### Step 12: Resultado e redirect

```
[Primeira fase — loading animado 2.5s]

  [Fundo escuro #0E0E0E]
  [Círculo de loading verde girando]
  
  Textos que vão trocando em sequência (500ms cada):
  "Analisando suas respostas..."
  "Mapeando suas habilidades..."
  "Criando sua trilha personalizada..."
  "Quase pronto..."

[Segunda fase — resultado (após loading)]

  [Fundo volta para #F5F1EB]
  [Animação de entrada: scale 0.8 → 1.0 com fade-in]

  [Ícone de checkmark verde animado — desenhar o check com stroke animation]

  [Título — Playfair Display 44px]
  "Pronto, [nome]!
  Sua trilha está pronta."

  [Cards de resultado — 2 colunas]
  Card 1: "Matemática" + barra de progresso mockada em 62%
  Card 2: "Português" + barra de progresso mockada em 78%

  [Texto abaixo dos cards]
  "Encontrei onde você pode melhorar e onde
  já está indo muito bem. Vamos começar?"

  [Botão grande]
  "Ver minha trilha de aprendizado →"
  [Ao clicar: router.push('/dashboard')]
```

---

## Estado Global (Zustand)

```typescript
// store/onboarding.ts
interface OnboardingStore {
  step: number
  // Dados dos pais
  parentName: string
  students: { name: string; grade: number; schoolType: string }[]
  mainConcern: string
  // Dados do aluno (primeiro filho)
  interests: string[]
  favSubject: string
  hardSubject: string
  learningStyle: string
  // Diagnóstico
  answers: { questionId: number; selectedIndex: number }[]
  // Ações
  nextStep: () => void
  prevStep: () => void
  setField: (key: string, value: any) => void
}
```

---

## Checklist

- [ ] Rota `/onboarding` criada com todos os 13 steps (0–12)
- [ ] ProgressBar fixa no topo com preenchimento animado
- [ ] Transição suave entre steps (Framer Motion AnimatePresence)
- [ ] Step 0: tela de boas-vindas com tipografia impactante
- [ ] Step 1: seletor de número de filhos + campos de nome e série
- [ ] Step 2: cards de tipo de escola com auto-avançar
- [ ] Step 3: cards de preocupação principal com auto-avançar
- [ ] Step 4: tela de transição com fundo escuro
- [ ] Step 5: chips de interesses com seleção múltipla
- [ ] Step 6: seleção de matéria favorita e difícil
- [ ] Step 7: cards de estilo de aprendizado com auto-avançar
- [ ] Step 8: tela de explicação do diagnóstico
- [ ] Steps 9–11: 3 questões com feedback visual imediato
- [ ] Step 12: loading animado → tela de resultado → botão para /dashboard
- [ ] Estado Zustand persistindo dados entre steps
- [ ] Mobile-responsive em todas as telas
- [ ] Navegação: botão Voltar funcional em todos os steps (exceto 0)