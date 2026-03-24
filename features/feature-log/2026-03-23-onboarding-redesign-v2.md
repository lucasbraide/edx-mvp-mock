# Feature Log: Onboarding Redesign V2

**Data:** 2026-03-23
**PRP:** `.context/prp/generated/20260323-onboarding-redesign-v2.md`

## O que foi feito

Redesenho completo do fluxo de onboarding em 21 steps (0–20), dividido em 5 blocos:

### Bloco A — Apresentação (steps 0–2)
- **Step 0 — Missão emocional:** Logo Génio + headline "Seu filho merece um tutor que só existe para ele" + 3 microfrases animadas (stagger)
- **Step 1 — Como funciona:** 3 cards animados (diagnóstico/trilha/tutor) + 3 estatísticas
- **Step 2 — FAQ:** Accordion com 6 perguntas + botões placeholder chatbot/equipe

### Bloco B — Perguntas dos pais (steps 3–7)
- **Step 3 — Dados do filho:** Nome + gênero (3 cards) + idade na mesma tela, CTA ativo quando todos preenchidos
- **Step 4 — Série:** Abas "Fundamental I · 1º ao 5º" / "Fundamental II · 6º ao 9º" + auto-avança 350ms
- **Step 5 — Escola:** (existente, mantido)
- **Step 6 — Interesses:** Label atualizada para "Quais são os interesses do seu filho?" + 9 chips com emoji
- **Step 7 — Objetivo:** 3 cards (lacunas / avançar / hábito) com auto-avança 350ms

### Bloco C — Transição (step 8)
- Fundo escuro com emoji 🎯, linguagem mais leve e divertida

### Bloco D — Quiz (steps 9–18)
- Emoji contextual 48px no topo + frase de intro em itálico
- Variantes adaptativas por interesse (Futebol, Games, Música/Artes/Tecnologia)
- Fallback para versão base quando nenhum interesse bate
- Feedback: "Acertou! 🌟" / "Quase lá! 😊"

### Bloco E — Revelação (steps 19–20)
- Loading cinematográfico (mantido)
- Resultado com perfil (mantido)

## Arquivos alterados

| Arquivo | Tipo de mudança |
|---------|----------------|
| `app/onboarding/page.tsx` | Reescrita completa — 21 steps |
| `app/onboarding/quiz-data.ts` | Tipos novos (QuizVariant, intro, emoji, variants[]) + 10 questões reescritas |
| `store/onboarding.ts` | Novos campos: `gender`, `age`, `parentGoal` |
