# ADR-003: Mock Data First (Sem Backend)

**Status:** Accepted
**Date:** 2026-03-22
**Version:** 1.0

## Context

O MVP precisa validar o produto (UX, fluxo de onboarding, dashboard) antes de investir em infraestrutura de backend. Construir API + banco de dados antes de validar a UX seria desperdício.

## Decision

Todo dado do dashboard vem de `mock-data.ts` com tipos TypeScript. Nenhuma chamada de API existe ainda. O onboarding coleta dados reais mas os descarta ao fechar a sessão.

## Consequences

- **Positive:** Iteração de UI extremamente rápida; sem complexidade de backend para o MVP.
- **Negative:** Estado não persiste; dados do dashboard são estáticos; ao conectar backend real, os tipos de `mock-data.ts` precisarão ser reconciliados com a API.

## History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-03-22 | Initial decision |
