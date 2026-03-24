# Feature Log: Quiz Flow Upgrade — Diagnóstico Cinematográfico + Progressão Adaptativa

**Data:** 2026-03-23
**Status:** Concluído

## O que foi feito

### Fix barra de progresso
Clique em ≥90% da barra agora completa o vídeo automaticamente (`setVideoProgress(1)`), desbloqueando o botão "Iniciar questões" sem precisar clicar exatamente no extremo direito.

### Suspense fix
`app/dashboard/quiz/page.tsx` agora exporta `<QuizPage>` como default com `<Suspense>` envolvendo `<QuizContent>` que usa `useSearchParams`. Resolve o erro de build do Next.js 16.

### Timer por questão
- Contador regressivo de 30s por questão com círculo animado SVG
- Verde >15s → amarelo 8-15s → vermelho <8s
- Pulsa nos últimos 5s com Framer Motion
- Questão marcada como errada automaticamente ao esgotar

### Banco de questões expandido (15 por nível)
- `basic_extra`: 10 questões extras (Frações + Compreensão, fácil/médio)
- `intermediate_extra`: 10 questões extras (Frações compostas + Inferencial)
- `advanced_extra`: 10 questões extras (Porcentagem + Produção textual)
- Campo `difficulty: "easy" | "medium" | "hard"` e `isExtra?: boolean` adicionados à interface

### Helpers de progressão
- `getNextLevel(current)`: retorna próximo nível ou `null` se já no máximo
- `buildRetryQuestions(wrongIds, level, seenIds)`: monta quiz de retry com questões erradas + 2 novas não vistas

### Store `currentLevel`
`store/dashboard.ts` ganhou `currentLevel` e `setCurrentLevel`. Dashboard (`ContentHeroCard` e `TrilhaTab`) lê `currentLevel ?? diagnosisResult?.level ?? "intermediate"`.

### Tela diagnóstico cinematográfica (`QuizDiagnostic`)
Substitui o `QuizResult` genérico. Cinco fases animadas:
1. **Reveal sequencial** — cards ✅/❌ com stagger 0.3s por resultado
2. **XP reveal** — contador animado 0→N com Framer Motion `useMotionValue`
3. **Detalhes dos erros** — expandível, mostra opção escolhida vs. certa + explicação
4. **Tempo médio** — tempo por questão em segundos
5. **CTA adaptativo**: ≥80% "Próxima trilha 🚀" (verde), 60-79% "Reforçar 💪" (azul), <60% "Tentar de novo 🔁" (laranja)

### Progressão de trilha
- ≥80% → `setCurrentLevel(getNextLevel(level))` → `router.push('/dashboard')`
- 60-79% e <60% → retry com questões erradas + 2 novas do banco extra
- `seenIds` passado via props impede repetição de questões

## Lógica de progressão

```
score/total ≥ 0.8  → avança de nível, volta ao dashboard
score/total ≥ 0.6  → retry obrigatório (erradas + 2 novas)
score/total < 0.6  → retry obrigatório (erradas + 2 novas mais fáceis)
```

## Arquivos modificados

| Arquivo | Mudança |
|---------|---------|
| `store/dashboard.ts` | `currentLevel`, `setCurrentLevel` |
| `app/dashboard/mock-data.ts` | Interface expandida, 30 questões novas, `buildRetryQuestions`, `getNextLevel` |
| `app/dashboard/page.tsx` | Fix >90% barra, `currentLevel` no `ContentHeroCard` e `TrilhaTab` |
| `app/dashboard/quiz/page.tsx` | Reescrita completa: Suspense, timer, `QuizDiagnostic`, progressão, retry |
