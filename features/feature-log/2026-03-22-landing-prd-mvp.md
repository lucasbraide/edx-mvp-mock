# Feature Log: Landing Page — PRD MVP como Validador

**Data:** 2026-03-22
**Relacionado ao PRP:** `.context/prp/generated/20260322-redesign-onboarding-quiz-diagnostico.md`

---

## Arquivos criados / modificados

| Arquivo | Ação | Descrição |
|---|---|---|
| `public/prd.html` | Criado | Cópia do PRD HTML com botão flutuante de CTA injetado |
| `app/page.tsx` | Modificado | Redireciona `/` → `/prd.html` (era `/onboarding`) |

---

## O que foi feito

### Decisão
A landing page `/` agora serve o conteúdo completo do PRD do MVP (`features/feature-log/genio-prd-mvp.html`) como arquivo HTML estático em `public/prd.html`.

### Botão flutuante CTA
Injetado antes de `</body>` no `public/prd.html`:
- Posição: `fixed` bottom-right (mobile: full-width bottom)
- Label discreta: "MVP em desenvolvimento · Beta fechado"
- Botão principal: "▶ Testar o produto agora" → `/onboarding`
- Animação de entrada com fade-in suave (CSS animation, delay 0.6s)
- Hover: translateY(-2px) + shadow mais forte

### Fluxo resultante
```
/ (raiz)
  → redirect para /prd.html
     → usuário lê o PRD completo do produto
     → botão flutuante verde sempre visível
     → clica → /onboarding (quiz de diagnóstico)
```

---

## Pendências
- [ ] Ao implementar o redesign do onboarding (PRP Phase 2+), o link do botão já está correto (`/onboarding`)
- [ ] Quando houver auth real, avaliar se `/prd.html` deve ficar público ou protegido
