# Génio — V2: Dashboard do Aluno (Mock, sem backend)

## Objetivo

Construir a tela principal do aluno em `/dashboard` com dados completamente mockados. Layout de três zonas: conteúdo principal em destaque, conteúdos recomendados abaixo, e sidebar com progresso geral e mapa de conhecimento. Alta qualidade visual — esta tela é o coração do produto.

---

## Stack

Mesmo setup da V1. Adicionar se necessário:
```bash
npm install @mux/mux-player-react  # ou usar iframe do YouTube para mock
```

---

## Layout Geral da Página

```
┌──────────────────────────────────────────────────────────────────┐
│ TOPBAR (fixo, altura 64px)                                       │
│ Logo · "Olá, Miguel!" · Streak · Avatar                         │
├──────────────────────────┬───────────────────────────────────────┤
│                          │                                       │
│   ÁREA PRINCIPAL         │   SIDEBAR (largura 320px, fixo)      │
│   (flex-1, scroll)       │   Tabs: [Progresso] [Mapa]           │
│                          │                                       │
│   ┌──────────────────┐   │   [Conteúdo das tabs]                │
│   │ CARD PRINCIPAL   │   │                                       │
│   │ (conteúdo ativo) │   │                                       │
│   └──────────────────┘   │                                       │
│                          │                                       │
│   RECOMENDADOS           │                                       │
│   [card] [card] [card]   │                                       │
│                          │                                       │
└──────────────────────────┴───────────────────────────────────────┘
```

Breakpoints:
- Desktop (≥1024px): layout com sidebar visível
- Tablet/Mobile (<1024px): sidebar vira bottom sheet acessível via botão "Ver progresso"

---

## Topbar

```tsx
// Altura: 64px, fundo branco, border-bottom: 1px solid var(--border)
// position: sticky, top: 0, z-index: 50

<nav className="h-16 bg-white border-b flex items-center justify-between px-6">

  {/* Logo */}
  <span className="font-serif text-2xl font-black">
    Gén<span className="text-[#2D6A4F]">io</span>
  </span>

  {/* Centro: saudação */}
  <div className="text-sm text-[#6B6560]">
    Olá, <span className="font-medium text-[#0E0E0E]">Miguel</span>!
  </div>

  {/* Direita: streak + avatar */}
  <div className="flex items-center gap-4">
    {/* Streak */}
    <div className="flex items-center gap-1.5 bg-[#FAEEDA] px-3 py-1.5 rounded-full">
      <span className="text-amber-600 text-sm">🔥</span>
      <span className="text-sm font-medium text-amber-800">5 dias seguidos</span>
    </div>
    {/* Avatar */}
    <div className="w-9 h-9 rounded-full bg-[#2D6A4F] flex items-center justify-center
                    text-white font-serif font-bold text-sm">
      M
    </div>
  </div>

</nav>
```

---

## Área Principal (coluna da esquerda)

### Card de Conteúdo Principal

Este card ocupa toda a largura da coluna principal. É o conteúdo que o aluno está estudando agora.

```
┌─────────────────────────────────────────────────────────────┐
│ Badge: [Matemática] [5º ano]   Badge direita: [Em andamento]│
│                                                             │
│ Título: "Frações: somando com denominadores diferentes"     │
│ (Playfair Display 28px, font-weight 700)                    │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │                                                         │ │
│ │           PLAYER DE VÍDEO MOCKADO                       │ │
│ │           (aspect-ratio 16/9)                           │ │
│ │           Thumbnail + botão play centralizado           │ │
│ │           Duração: "8 min"                              │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ Tabs de formato:                                            │
│ [▶ Vídeo ✓ ativo] [📖 Texto] [🎧 Áudio]                   │
│                                                             │
│ Barra de progresso do conteúdo:                            │
│ ████████████░░░░░░  62% assistido                          │
│                                                             │
│ [Botão primário: "Ir para as questões →"]                  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Implementação do player mockado:**

```tsx
// Usar um iframe do YouTube OU um div simulando o player
// Opção simples: div com thumbnail e botão play que ao clicar
// troca para um iframe de vídeo educativo do YouTube (público)

const MOCK_VIDEO = {
  youtubeId: "U9t-slLl30E",  // vídeo educativo de frações (exemplo)
  thumbnail: "https://img.youtube.com/vi/U9t-slLl30E/maxresdefault.jpg",
  duration: "8:24"
}

// Estado local: isPlaying (false por padrão)
// Quando isPlaying === false: mostrar thumbnail + overlay escuro + ícone play
// Quando isPlaying === true: mostrar iframe do YouTube
```

**Tabs de formato:**

```tsx
// Tab ativa muda o conteúdo exibido abaixo do player
// Conteúdo é mockado em cada tab

// Tab "Texto": exibir um parágrafo mockado de 150 palavras
// sobre o tema, com tipografia cuidadosa (DM Sans 16px, line-height 1.8)

// Tab "Áudio": mostrar um player de áudio simples mockado
// com controles de play/pause, barra de progresso e botão de velocidade
```

---

### Seção: Conteúdos Recomendados

Abaixo do card principal, título "Continue aprendendo" e grid horizontal de cards.

```
"Continue aprendendo"  [Ver todos →]

┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐
│ [thumbnail/icon] │ │ [thumbnail/icon] │ │ [thumbnail/icon] │
│                  │ │                  │ │                  │
│ Português        │ │ Matemática       │ │ Português        │
│ Leitura          │ │ Geometria        │ │ Produção         │
│ inferencial      │ │ básica           │ │ textual          │
│                  │ │                  │ │                  │
│ ▶ Vídeo · 6 min  │ │ 📖 Texto · 5 min │ │ ▶ Vídeo · 7 min  │
│                  │ │                  │ │                  │
│ [Começar]        │ │ [Começar]        │ │ [Bloqueado 🔒]   │
└──────────────────┘ └──────────────────┘ └──────────────────┘
```

**Dados mockados dos cards:**

```typescript
const recommendedContent = [
  {
    id: 1,
    subject: "Português",
    subjectColor: "#185FA5",
    title: "Leitura inferencial",
    type: "video",
    duration: "6 min",
    status: "available",
    progress: 0
  },
  {
    id: 2,
    subject: "Matemática",
    subjectColor: "#2D6A4F",
    title: "Geometria básica",
    type: "text",
    duration: "5 min",
    status: "available",
    progress: 30
  },
  {
    id: 3,
    subject: "Português",
    subjectColor: "#185FA5",
    title: "Produção textual",
    type: "video",
    duration: "7 min",
    status: "locked",
    progress: 0
  },
  {
    id: 4,
    subject: "Matemática",
    subjectColor: "#2D6A4F",
    title: "Álgebra básica",
    type: "audio",
    duration: "4 min",
    status: "available",
    progress: 0
  }
]
```

**Visual dos cards:**
```tsx
// Card: width 220px, height auto, border-radius 10px
// Fundo branco, borda sutil, hover: shadow-sm + translateY(-2px)

// Topo do card: retângulo colorido 220x110px (cor da disciplina, suave)
// com ícone de formato centralizado (▶ ou 📖 ou 🎧) em branco

// Rodapé: padding 14px 16px
// Badge disciplina (azul ou verde, pill pequena)
// Título: 14px font-medium, 2 linhas max
// Tipo + duração: 12px muted
// Barra de progresso se progress > 0
// Botão "Começar" ou cadeado se locked

// Status "locked": card com opacity: 0.5, cursor: not-allowed
// Tooltip ao hover: "Complete os anteriores para desbloquear"
```

---

## Sidebar (coluna da direita, 320px)

Duas tabs: **Progresso** e **Mapa de Conhecimento**.

```tsx
<div className="w-80 h-[calc(100vh-64px)] sticky top-16 border-l border-[rgba(14,14,14,0.1)]
                bg-white overflow-y-auto flex flex-col">

  {/* Tabs */}
  <div className="flex border-b">
    <TabButton active={tab === "progress"} onClick={() => setTab("progress")}>
      Progresso
    </TabButton>
    <TabButton active={tab === "map"} onClick={() => setTab("map")}>
      Mapa
    </TabButton>
  </div>

  {/* Conteúdo da tab ativa */}
  {tab === "progress" ? <ProgressTab /> : <MapTab />}

</div>
```

---

### Sidebar Tab 1: Progresso

```
┌─────────────────────────────────────┐
│ [Tabs: Progresso | Mapa]            │
├─────────────────────────────────────┤
│                                     │
│  Esta semana                        │
│  ┌────────┐ ┌────────┐ ┌────────┐  │
│  │  4     │ │ 87     │ │  3     │  │
│  │sessões │ │minutos │ │habilid.│  │
│  └────────┘ └────────┘ └────────┘  │
│                                     │
│  ─────────────────────────────────  │
│                                     │
│  MATEMÁTICA                         │
│  [Badge: 6 de 18 habilidades]       │
│  ████████░░░░░░░░  34%              │
│                                     │
│  Dominadas ✓                        │
│  · Divisão com resto                │
│  · Multiplicação                    │
│  · Frações básicas                  │
│                                     │
│  Em progresso ◐                     │
│  · Frações compostas    ← atual     │
│  · Álgebra básica                   │
│                                     │
│  Com atenção ⚠                      │
│  · Equações simples                 │
│                                     │
│  ─────────────────────────────────  │
│                                     │
│  PORTUGUÊS                          │
│  [Badge: 9 de 18 habilidades]       │
│  ████████████░░░░  50%              │
│                                     │
│  Dominadas ✓                        │
│  · Compreensão literal              │
│  · Vocabulário                      │
│  · Ortografia                       │
│  · Pontuação                        │
│                                     │
│  Em progresso ◐                     │
│  · Leitura inferencial              │
│                                     │
│  Com atenção ⚠                      │
│  · Produção textual                 │
│                                     │
└─────────────────────────────────────┘
```

**Implementação das barras de progresso por disciplina:**

```tsx
interface SubjectProgress {
  subject: string
  color: string
  total: number
  mastered: number
  inProgress: { title: string; isCurrent?: boolean }[]
  gap: { title: string }[]
  done: { title: string }[]
}

const mockProgress: SubjectProgress[] = [
  {
    subject: "Matemática",
    color: "#2D6A4F",
    total: 18,
    mastered: 6,
    inProgress: [
      { title: "Frações compostas", isCurrent: true },
      { title: "Álgebra básica" }
    ],
    gap: [{ title: "Equações simples" }],
    done: [
      { title: "Divisão com resto" },
      { title: "Multiplicação" },
      { title: "Frações básicas" }
    ]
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
      { title: "Pontuação" }
    ]
  }
]
```

**Visual das listas de habilidades:**
```tsx
// Seção "Dominadas": ícone ✓ verde, texto 13px, cor muted
// Seção "Em progresso": ícone ◐ azul, texto 13px
//   Se isCurrent: badge "atual" em verde-claro ao lado
// Seção "Com atenção": ícone ⚠ âmbar, texto 13px

// Limitar a 4 itens por seção; se houver mais, exibir "e mais X..."
```

---

### Sidebar Tab 2: Mapa de Conhecimento

Mapa visual estilo grafo/árvore mostrando os nós de habilidades conectados por linha, por disciplina e cluster.

```
┌─────────────────────────────────────┐
│ [Tabs: Progresso | Mapa]            │
├─────────────────────────────────────┤
│                                     │
│  Selector: [Matemática] [Português] │
│                                     │
│  MAPA — MATEMÁTICA                  │
│                                     │
│  Série esperada: 5º ano             │
│                                     │
│  [SVG — 280px largura]              │
│                                     │
│  NÚMEROS E OPERAÇÕES                │
│  (✓)Mult.──(✓)Divisão──(◐)Fração   │
│                    │                │
│  FRAÇÕES           └──(◐)Fr.comp.  │
│                         │           │
│  ÁLGEBRA           (🔒)Equações     │
│                                     │
│  GEOMETRIA                          │
│  (✓)Figuras──(🔒)Área──(🔒)Volume  │
│                                     │
│  Legenda:                           │
│  (✓) Dominado  (◐) Em progresso    │
│  (⚠) Atenção   (🔒) Bloqueado      │
│                                     │
└─────────────────────────────────────┘
```

**Dados mockados do mapa:**

```typescript
// Clusters de habilidades por disciplina
const mockMapData = {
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
        connections: [["mult","div"],["div","frac"],["frac","frac2"]]
      },
      {
        name: "Álgebra",
        nodes: [
          { id: "alg1", label: "Álgebra básica", status: "in_progress" },
          { id: "eq", label: "Equações simples", status: "gap" },
        ],
        connections: [["alg1","eq"]]
      },
      {
        name: "Geometria",
        nodes: [
          { id: "geo1", label: "Figuras planas", status: "mastered" },
          { id: "geo2", label: "Área", status: "locked" },
          { id: "geo3", label: "Volume", status: "locked" },
        ],
        connections: [["geo1","geo2"],["geo2","geo3"]]
      }
    ]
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
        connections: [["comp","inf"],["vocab","inf"]]
      },
      {
        name: "Escrita",
        nodes: [
          { id: "ort", label: "Ortografia", status: "mastered" },
          { id: "pont", label: "Pontuação", status: "mastered" },
          { id: "prod", label: "Produção textual", status: "gap" },
        ],
        connections: [["ort","prod"],["pont","prod"]]
      }
    ]
  }
}
```

**Renderização do mapa (SVG):**

```tsx
// Renderizar em SVG dentro de um container 280px de largura
// Cada cluster = seção vertical com label acima
// Nós = círculos de 36px de diâmetro
// Conexões = linhas SVG entre nós
// Layout: nós em linha horizontal por cluster, clusters empilhados verticalmente

// Cores dos nós por status:
// mastered:    fill="#2D6A4F" (verde escuro)  + check branco interno
// in_progress: fill="#E1F5EE" stroke="#2D6A4F" (borda verde, fundo claro)
// gap:         fill="#FAEEDA" stroke="#EF9F27" (âmbar)
// locked:      fill="#F1EFE8" stroke="#D3D1C7" (cinza claro) + cadeado
// isCurrent:   adicionar anel pulsando ao redor (CSS animation keyframes)

// Linhas de conexão:
// stroke: "#D3D1C7", strokeWidth: 1.5, strokeDasharray para locked→locked

// Tooltip ao hover no nó:
// título da habilidade + status em português
// implementar com estado e div posicionado absolutamente
```

---

## Dados Mockados Globais

Criar `app/dashboard/mock-data.ts`:

```typescript
export const mockStudent = {
  name: "Miguel",
  grade: "5º ano",
  school: "Escola Particular",
  streak: 5,
  totalMinutes: 87,
  sessionsThisWeek: 4,
  skillsAdvanced: 3
}

export const mockCurrentContent = {
  subject: "Matemática",
  subjectColor: "#2D6A4F",
  grade: "5º ano",
  title: "Frações: somando com denominadores diferentes",
  status: "in_progress",
  videoProgress: 0.62,
  estimatedMinutes: 8,
  youtubeId: "U9t-slLl30E"
}
```

---

## Estados Interativos (estado local, sem backend)

```typescript
// useState dentro do componente Dashboard:

const [activeTab, setActiveTab] = useState<"video"|"text"|"audio">("video")
const [mapSubject, setMapSubject] = useState<"math"|"portuguese">("math")
const [isVideoPlaying, setIsVideoPlaying] = useState(false)
const [sidebarOpen, setSidebarOpen] = useState(false) // mobile only
const [hoveredNode, setHoveredNode] = useState<string | null>(null) // mapa
```

---

## Checklist

- [ ] Rota `/dashboard` criada
- [ ] Topbar com logo, saudação, streak badge e avatar
- [ ] Card de conteúdo principal com player mockado (thumbnail + iframe YouTube)
- [ ] Tabs de formato (Vídeo/Texto/Áudio) com conteúdo mockado em cada uma
- [ ] Barra de progresso do conteúdo atual (62% mockado)
- [ ] Botão "Ir para as questões" (pode ser não-funcional no mock)
- [ ] Grid de conteúdos recomendados (4 cards) com estados different (disponível/bloqueado)
- [ ] Sidebar com tab "Progresso" mostrando KPIs da semana
- [ ] Barras de progresso de Matemática e Português com listas de habilidades
- [ ] Sidebar com tab "Mapa" com seletor de disciplina
- [ ] SVG do mapa de conhecimento com nós coloridos por status e conexões
- [ ] Nó atual pulsando no mapa
- [ ] Tooltip ao hover nos nós do mapa
- [ ] Layout responsivo: sidebar vira bottom sheet em mobile
- [ ] Animação suave ao trocar tabs da sidebar (Framer Motion)
