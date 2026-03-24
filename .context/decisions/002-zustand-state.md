# ADR-002: Zustand para Gerenciamento de Estado

**Status:** Accepted
**Date:** 2026-03-22
**Version:** 1.0

## Context

O fluxo de onboarding tem múltiplos passos que precisam compartilhar estado (dados do responsável, perfil do aluno, respostas do diagnóstico). O estado precisa persistir durante a navegação entre steps sem prop drilling.

## Decision

Usar Zustand 5 para estado global. Cada domínio tem seu próprio store (ex: `store/onboarding.ts`). Estado local de UI (modais, timers, tab ativa) usa `useState` no componente.

## Consequences

- **Positive:** API mínima, sem boilerplate Redux; fácil de tipar com TypeScript; sem Provider wrapper necessário.
- **Negative:** Estado não persiste entre sessões (sem `persist` middleware configurado) — ao recarregar a página o onboarding reseta.

## History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-03-22 | Initial decision |
