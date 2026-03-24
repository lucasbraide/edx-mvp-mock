# ADR-001: Next.js 16 App Router

**Status:** Accepted
**Date:** 2026-03-22
**Version:** 1.0

## Context

Précisamos de um framework React com roteamento, SSR opcional e suporte a fontes otimizadas. Next.js 16 com App Router é a abordagem moderna, mas introduz breaking changes em relação ao Pages Router (e ao Next.js 13–15).

## Decision

Usar Next.js 16.2.1 com App Router (`app/` directory). Todas as páginas são Server Components por padrão; componentes com interatividade recebem `"use client"`.

## Consequences

- **Positive:** Server Components reduzem JS enviado ao cliente; `next/font` otimiza carregamento de fontes; layouts aninhados são simples.
- **Negative:** APIs diferem significativamente das versões anteriores — qualquer assistente de IA deve ler `node_modules/next/dist/docs/` antes de escrever código Next.js.

## History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-03-22 | Initial decision |
