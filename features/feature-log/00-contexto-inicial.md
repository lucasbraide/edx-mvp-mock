# Génio — Contexto Geral do Projeto

## O que é o Génio

Génio é uma plataforma web de aprendizado adaptativo com inteligência artificial para alunos do Ensino Fundamental brasileiro. O produto funciona como um tutor personalizado 1:1 que diagnostica lacunas de conhecimento, gera trilhas de aprendizado individualizadas e acompanha o progresso de cada aluno de forma contínua.

O modelo é inspirado na Alpha School (EUA), que utiliza IA para permitir que alunos aprendam o dobro em metade do tempo. A premissa central do Génio é a mesma: o modelo tradicional de sala de aula com um professor para 35 alunos é estruturalmente incapaz de personalizar o ensino. A IA resolve isso.

---

## O Problema

O Brasil ocupa a 65ª posição em matemática no PISA 2022 entre 81 países. O ensino privado reproduz os mesmos métodos do público com mensalidades mais caras. Nenhum dos dois enxerga cada aluno como ele é — com seu ritmo, suas lacunas e seu potencial específico.

O Génio atende dois perfis opostos com o mesmo motor:

- **Aluno com dificuldades:** detecta exatamente onde o fio se rompeu e reconstrói o conhecimento de lá, sem julgamento
- **Aluno com potencial:** identifica domínio rápido, avança séries à frente e desafia além do que a escola oferece

---

## Como o produto funciona

1. **Onboarding dos pais** — questionário rápido sobre a família, escola e expectativas
2. **Questionário do aluno** — conversa inicial com o tutor de IA para criar rapport e entender estilo de aprendizado
3. **Diagnóstico BNCC** — avaliação adaptativa que mapeia o nível real do aluno por habilidade, alinhada à Base Nacional Comum Curricular, segmentada por série escolar (não por idade)
4. **Trilha personalizada** — a IA gera uma sequência de conteúdos e habilidades ordenados por prioridade e pré-requisito, representada como uma árvore de conhecimento visual
5. **Sessões de aprendizado** — conteúdo em vídeo, texto e áudio, seguido de blocos de questões adaptativas que medem domínio sem punir o erro
6. **Dashboard dos pais** — progresso em tempo real, recomendações semanais geradas por IA em linguagem simples, alertas de gap e conquistas

---

## Stack definida

- **Next.js 14** com App Router e TypeScript
- **Tailwind CSS** para estilização
- **Framer Motion** para animações e transições
- **React Hook Form + Zod** para formulários e validação
- **Zustand** para estado global entre etapas
- **Lucide React** para ícones
- Fontes: **Playfair Display** (títulos) + **DM Sans** (corpo) via Google Fonts

---

## Design System

```
Cores:
  --paper:        #F5F1EB   fundo geral
  --ink:          #0E0E0E   texto principal
  --accent:       #2D6A4F   verde escuro, cor de marca
  --accent-light: #74C69D   verde claro, estados ativos
  --cream:        #EDE8DF   superfícies secundárias
  --muted:        #6B6560   texto secundário
  --border:       rgba(14,14,14,0.10)

Tipografia:
  Títulos de tela:  Playfair Display, 700–900, letter-spacing -1px
  Corpo e UI:       DM Sans, 300–500
  Tamanhos base:    h1 48–64px / h2 32–44px / body 15–16px / small 12–13px

Componentes base:
  Botão primário:   bg #2D6A4F, text white, padding 14–16px 32–40px, radius 4px
  Card de seleção:  bg white, border 1px solid --border, radius 8px
  Card selecionado: border 2px solid #2D6A4F, bg #F0F7F4
  Input:            border 1px solid --border, radius 6px, focus: border #2D6A4F
```

---

## Estrutura de rotas

```
/                  → Landing page (fora do escopo do MVP visual)
/onboarding        → Fluxo completo de onboarding e diagnóstico
/dashboard         → Tela principal do aluno (trilha e aprendizado)
```

---

## O que está sendo construído agora

Esta é uma **versão de visualização mockada** do produto — sem backend, sem banco de dados, sem autenticação, sem chamadas a APIs externas. Todo o conteúdo é estático ou gerado localmente em memória.

O objetivo desta versão é:

- Validar visualmente o produto com usuários reais e potenciais investidores
- Testar o fluxo de onboarding e a experiência de diagnóstico
- Demonstrar a tela de aprendizado com trilha, conteúdo e mapa de conhecimento
- Servir como referência de qualidade visual e de UX para o desenvolvimento completo

**Não implementar neste momento:**
- Qualquer chamada à Claude API ou outros LLMs
- Autenticação ou gestão de sessão
- Banco de dados ou persistência de dados
- Dashboard dos pais
- Pagamento ou planos

---

## Arquivos de especificação

A construção segue dois arquivos de spec em ordem:

| Arquivo | O que constrói |
|---|---|
| `01-ONBOARDING-SIMPLES.md` | Fluxo completo de onboarding (pais + aluno + diagnóstico mockado), 13 steps com animações e estado local |
| `02-DASHBOARD-MOCK.md` | Tela principal do aluno: conteúdo em destaque, recomendados, sidebar com progresso e mapa de conhecimento |

Ler este arquivo primeiro, depois seguir os specs na ordem acima.