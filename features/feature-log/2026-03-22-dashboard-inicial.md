# Feature Log: Dashboard do Aluno — V1 Mock

**Data:** 2026-03-22
**Spec:** `features/feature-log/02-dashboard-mock.md`
**Rota:** `/dashboard`

---

## Arquivos criados / modificados

| Arquivo | Ação | Descrição |
|---|---|---|
| `app/dashboard/page.tsx` | Criado / Reescrito | Página principal do dashboard |
| `app/dashboard/mock-data.ts` | Criado | Dados mockados centralizados |
| `features/feature-log/2026-03-22-dashboard-inicial.md` | Criado | Este log |

---

## O que foi implementado

### Layout geral
- Topbar sticky (64px) com logo, saudação, streak badge (🔥) e avatar
- Layout em duas colunas: área principal (flex-1, scroll) + sidebar (320px, fixa) em ≥1024px
- Mobile: sidebar vira bottom sheet ativado por botão flutuante "Ver progresso"

### Card de conteúdo principal
- Badges de matéria, série e status ("Em andamento")
- Título em Playfair Display 28px
- Tabs de formato: Vídeo / Texto / Áudio com AnimatePresence
- Player de vídeo: thumbnail do YouTube + overlay + play → troca para iframe do YouTube
- Tab Texto: mock de ~150 palavras com tipografia cuidadosa (line-height 1.8)
- Tab Áudio: player mockado com play/pause, barra de progresso interativa, seletor de velocidade
- Barra de progresso animada (62% mockado)
- Botão "Ir para as questões →"

### Conteúdos recomendados
- 4 cards com scroll horizontal no mobile
- Estados: disponível / bloqueado (opacity 0.55, cursor not-allowed, tooltip nativo)
- Barra de progresso quando `progress > 0`
- Ícone de tipo (▶ / 📖 / 🎧) no cabeçalho colorido do card

### Sidebar — Tab Progresso
- KPIs da semana: sessões, minutos, habilidades avançadas
- Progresso por matéria (Matemática e Português): barra animada + contagem de habilidades
- Listas de habilidades: Dominadas (✓), Em progresso (◐), Com atenção (⚠)
- Badge "atual" no item em curso
- Limite de 4 itens por seção com "e mais X..."

### Sidebar — Tab Mapa de Conhecimento
- Seletor de disciplina (Matemática / Português)
- SVG 280px com nós circulares por cluster
- Cores por status: mastered (verde), in_progress (verde claro), gap (âmbar), locked (cinza)
- Nó atual com anel pulsante (Framer Motion animate)
- Conexões como linhas SVG (tracejadas para nós bloqueados)
- Tooltip custom ao hover: label + status em português
- Legenda no rodapé
- Transição animada ao trocar disciplina

### Responsividade
- Topbar: saudação e streak se adaptam em telas pequenas
- Conteúdos recomendados: scroll horizontal em mobile
- Sidebar vira bottom sheet com spring animation, backdrop com fechar ao clicar fora

---

## Dados mockados (`mock-data.ts`)

- `mockStudent`: nome, série, streak, minutos, sessões, habilidades
- `mockCurrentContent`: conteúdo ativo com youtubeId, progresso (62%)
- `recommendedContent`: 4 cards (Português/Matemática, tipos variados, 1 bloqueado)
- `mockProgress`: progresso de Matemática e Português com listas de habilidades
- `mockMapData`: grafo de habilidades para Matemática (3 clusters) e Português (2 clusters)

---

## Pendências / próximos passos

- [ ] Navegação real para `/questoes` ao clicar no CTA
- [ ] Integração com store de onboarding (nome do aluno, matéria difícil)
- [ ] Backend/API para dados reais
- [ ] Testes de acessibilidade (keyboard nav, ARIA)
