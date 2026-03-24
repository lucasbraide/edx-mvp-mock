# Domain Context

## Overview

Génio é uma plataforma de aprendizado adaptativo com IA voltada para alunos do Ensino Fundamental brasileiro (1º ao 9º ano). Resolve o problema de educação personalizada em escala: diagnostica o nível do aluno, coleta preferências de aprendizado e estilo de estudo no onboarding, e entrega conteúdo adaptado no dashboard. O produto é direcionado inicialmente aos pais, que configuram perfis para seus filhos.

## Domain

### Core Entities

| Entity | Responsibility |
|--------|----------------|
| `Student` | Aluno com nome, ano escolar, tipo de escola |
| `DiagnosticAnswer` | Resposta a uma questão do diagnóstico inicial |
| `OnboardingStore` | Estado global do fluxo de onboarding (Zustand) |
| `RecommendedContent` | Item de conteúdo recomendado (vídeo, texto, áudio) |
| `SubjectProgress` | Progresso do aluno por disciplina |
| `NodeStatus` | Status de um nó no mapa de aprendizado (available, locked, completed) |

### Modules/Packages

```
app/
├── onboarding/        # Fluxo multi-etapas: dados do responsável → perfil do aluno → diagnóstico
└── dashboard/         # Dashboard de aprendizado: conteúdo atual, recomendações, mapa de habilidades

store/
└── onboarding.ts      # Zustand store: estado do onboarding, ações, dados do formulário

features/
└── feature-log/       # Documentos de planejamento de features
```

## Architecture

### System Overview

Génio é um SPA monolítico construído com Next.js 16 App Router. Toda a lógica de UI roda no cliente (componentes com `"use client"`); não há backend nem banco de dados — os dados são mockados. O estado cross-página é gerenciado com Zustand; formulários multi-etapa usam React Hook Form + Zod para validação.

### Directory Structure

```
edx-app/
├── app/                  # Next.js App Router — páginas e layout raiz
│   ├── layout.tsx        # Root layout: fontes Google, metadados, bg global
│   ├── page.tsx          # Rota raiz → redirect para /onboarding
│   ├── globals.css       # Design tokens CSS vars + Tailwind v4
│   ├── onboarding/       # Fluxo de onboarding multi-etapas
│   └── dashboard/        # Dashboard principal do aluno
├── store/                # Zustand stores globais
├── features/             # Documentação de features e planejamento
├── public/               # Assets estáticos
└── .context/             # Contexto para assistentes de IA
```

### Key Dependencies

| Category | Dependency | Purpose |
|----------|-----------|---------|
| Framework | Next.js 16.2.1 | App Router, SSR/SSG, routing |
| UI | React 19 | Component model |
| Styling | Tailwind CSS v4 | Utility-first CSS |
| Animation | Framer Motion 12 | Animações e transições de UI |
| State | Zustand 5 | Global state management |
| Forms | React Hook Form 7 | Form state sem re-renders |
| Validation | Zod 4 | Schema validation para forms |
| Icons | Lucide React | Icon set consistente |
| Fonts | next/font/google | Playfair Display + DM Sans |

### Data Flow

```
User Action → Client Component (useState / React Hook Form)
    → Zustand Store (onboarding state across steps)
    → Next.js Router (useRouter → redirect to /dashboard)
    → Dashboard reads mock-data.ts (static fixtures)
```

No API calls yet — all data is local/mocked.

## Conventions

### Naming Patterns

- **Components:** PascalCase functions exported inline within page files (e.g., `function Topbar()`, `function ContentCard()`)
- **Files:** kebab-case for directories, camelCase for `.ts` files, PascalCase convention not enforced at file level
- **Variables/props:** camelCase
- **CSS vars:** kebab-case (`--accent`, `--font-serif`)
- **Zustand store fields:** camelCase; Portuguese names for domain fields (e.g., `parentName`, `mainConcern`, `favSubject`)

### Error Handling

No formal error handling pattern yet. Forms use Zod schemas via `@hookform/resolvers/zod`. No try/catch or error boundaries in the codebase.

### Testing Style

No test framework configured. UI bugs use markdown test plans (see bug-reproduction skill).

### Import Organization

1. React/Next.js imports
2. Third-party libraries (framer-motion, lucide-react, etc.)
3. Internal imports (`@/store/...`, `./mock-data`)

### State Management

**Zustand 5** for cross-page state (onboarding flow). Local `useState` for UI state within a page (modals, timers, selected tab). No Redux or Context API.

### API Response Format

N/A — no API yet. Mock data exported as typed constants from `mock-data.ts`.

## Main Flows

### Onboarding Flow

```
/ → redirect to /onboarding
  Step 0: Boas-vindas
  Step 1: Dados do responsável (nome, nº de filhos)
  Step 2: Perfil de cada aluno (nome, ano, tipo de escola)
  Step 3: Preocupação principal
  Step 4: Interesses do aluno
  Step 5: Disciplina favorita / mais difícil
  Step 6: Estilo de aprendizado
  Step 7: Diagnóstico (3 questões de múltipla escolha)
  Step 8: Resultado do diagnóstico
  → redirect to /dashboard
```

State persists in Zustand `useOnboardingStore` across steps.

### Dashboard Flow

```
/dashboard
  ├── Topbar (logo, saudação, streak)
  ├── Conteúdo atual em progresso (vídeo player mock)
  ├── Recomendações personalizadas (cards de conteúdo)
  ├── Progresso por disciplina (barras de progresso)
  └── Mapa de habilidades (grafo de nós available/locked/completed)
```

## External Integrations

| System | Type | Description |
|--------|------|-------------|
| Google Fonts | CDN | Playfair Display + DM Sans via next/font |
| YouTube | Embed (mock) | `youtubeId` referenciado em mock-data mas não embedado ainda |

## Glossary

| Term | Definition |
|------|------------|
| **Ensino Fundamental** | Brazilian primary/middle school, grades 1–9 (ages 6–14) |
| **Diagnóstico** | Initial assessment quiz to determine student's skill level |
| **Responsável** | Parent or guardian who sets up the student's account |
| **Streak** | Consecutive days of study — shown as 🔥 in the UI |
| **Mapa de habilidades** | Skill map: graph of learning nodes with lock/unlock progression |
| **Estilo de aprendizado** | Learning style preference (visual, auditivo, leitura, prático) |
