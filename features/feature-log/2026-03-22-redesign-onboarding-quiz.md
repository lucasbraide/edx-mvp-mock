# Feature Log: Redesign Onboarding + Quiz Diagnóstico + Revelação

**Data:** 2026-03-22
**Relacionado ao PRP:** `.context/prp/generated/20260322-redesign-onboarding-quiz-diagnostico.md`

---

## Arquivos criados / modificados

| Arquivo | Ação | Descrição |
|---|---|---|
| `store/onboarding.ts` | Modificado | Removido multi-aluno; adicionado `DiagnosisResult`, `diagnosisAnswers`, `studentName`, `grade`, `schoolType` diretos |
| `app/onboarding/quiz-data.ts` | Criado | 10 questões diagnósticas reais (5 Matemática + 5 Português) com BNCC, skillLabel, explicação |
| `app/onboarding/page.tsx` | Reescrito | Fluxo completo de 18 steps (onboarding → quiz → loading → resultado) |
| `app/dashboard/mock-data.ts` | Modificado | Adicionado `contentByLevel` com 3 variantes (basic/intermediate/advanced) |
| `app/dashboard/page.tsx` | Modificado | Lê `diagnosisResult` do store; exibe badge de nível no topbar; conteúdo adaptado ao nível |

---

## O que foi feito

### Store refatorado (`store/onboarding.ts`)
- Removidos: `parentName`, `studentCount`, `students[]` (multi-aluno)
- Adicionados: `studentName`, `grade`, `schoolType` direto no store
- Novos tipos: `DiagnosisLevel`, `DiagnosisResult`, `DiagnosticAnswer` (rico: `subject`, `skillLabel`, `correct`)
- Nova ação: `addDiagnosisAnswer`, `setDiagnosisResult`, `reset`

### Fluxo de onboarding redesenhado (18 steps)

```
BLOCO A — Pré-quiz (steps 0–4)
  0: Boas-vindas (logo + CTA)
  1: Nome do aluno (input com autoFocus)
  2: Série (grid 3×3, auto-avança após 350ms)
  3: Tipo de escola (3 cards, auto-avança após 350ms)
  4: Interesses (chips multiselect)

BLOCO B — Transição (step 5)
  5: "Agora é com você!" (fundo escuro)

BLOCO C — Quiz (steps 6–15)
  6–10:  5 questões de Matemática
  11–15: 5 questões de Português
  Cada tela: badge de matéria, enunciado, 4 opções card, botão "Confirmar",
  painel de feedback deslizante (AnimatePresence spring)

BLOCO D — Revelação (steps 16–17)
  16: Loading cinematográfico (círculo animado + mensagens trocando + barra)
  17: Resultado (nível, barras Math/Port, pontos fortes, gaps, CTA)
```

### Quiz diagnóstico (`quiz-data.ts`)
10 questões reais BNCC (5 Math: m1-m5, 5 Port: p1-p5), dificuldade crescente 4º→6º ano.

### Algoritmo de diagnóstico
- 0–4 acertos → Básico
- 5–7 acertos → Intermediário
- 8–10 acertos → Avançado

### Dashboard adaptado por nível
- `contentByLevel`: 3 variantes com `currentContent` + `recommended[]` diferentes
- `Topbar`: exibe badge do nível detectado (âmbar/azul/verde)
- Fallback: nível `intermediate` se não completou onboarding

---

## Comportamento esperado

```
/ (raiz)
  → /prd.html (PRD do produto com botão flutuante)
  → clique → /onboarding
     → step 0 (boas-vindas)
     → ... steps 1–5 (dados + transição)
     → steps 6–15 (10 questões diagnósticas)
     → step 16 (loading 3s)
     → step 17 (resultado: nível + fortes + gaps)
     → "Vamos começar" → /dashboard
        → conteúdo adaptado ao nível detectado
        → badge de nível no header
```

---

## Notas técnicas
- `useSearchParams` envolto em `<Suspense>` no export do page (requisito App Router)
- Auto-avança de série/escola usa `setTimeout(350ms)` com cleanup no `useEffect`
- Diagnóstico calculado no `useEffect` do step 16 (antes do auto-avance de 3.2s)
- Todas as transições usam `type: "spring", stiffness: 300, damping: 28`
