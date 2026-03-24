# Feature: Dashboard Redesign — Génio Kids-First

**Data:** 2026-03-23
**Status:** Concluído

## O que foi feito

Redesenho completo do dashboard para ser visual, gamificado (estilo Duolingo) e acessível a crianças de 10–15 anos.

### Arquivos criados/modificados

| Arquivo | Mudança |
|---------|---------|
| `store/dashboard.ts` | **Novo** — XP, streak, videoProgress, completedContentIds, avatarEmoji |
| `app/dashboard/mock-data.ts` | Estendido — quizByContent (5 questões × 3 níveis), AdaptiveContent, resolveContentTitle |
| `app/dashboard/page.tsx` | **Reescrito** — bottom nav, 3 abas, header gamificado, modal de perfil |
| `app/dashboard/quiz/page.tsx` | **Novo** — rota de quiz Duolingo-like (intro → questões → resultado) |

### Funcionalidades entregues

- **Bottom nav mobile** com 3 abas: Trilha 🎯 / Mapa 🗺️ / Perfil 👤
- **Header gamificado**: saudação + badge XP + streak + avatar emoji clicável
- **Aba Trilha**: card hero com barra de progresso simulável, botão de quiz com lock state, conteúdos adaptados por interesse, seção "Explorar mais"
- **Aba Mapa**: SVG melhorado (nós maiores r=20, largura 340px), stats rápidas, tap/hover tooltip, legenda com emojis
- **Aba Perfil**: stats do aluno, conquistas (badges), botão de editar perfil
- **ProfileModal**: input de nome, emoji picker 4×4 (16 avatares), toggle de notificações (visual)
- **Rota `/dashboard/quiz`**: intro → 5 questões com feedback → resultado com XP total
- **Adaptação por interesse**: `resolveContentTitle` usa interesses do onboarding para contextualizar títulos (Futebol, Games, Música)
- **Fallback `"intermediate"`** para acesso direto sem onboarding

### Decisões técnicas

- Zustand store separado (`store/dashboard.ts`) para XP/progresso, seguindo ADR-002
- Mock data estendido sem backend, seguindo ADR-003
- Progresso do vídeo é simulado via barra clicável (não depende da API do YouTube)
- XP reseta ao recarregar (Zustand sem persist — comportamento esperado)
