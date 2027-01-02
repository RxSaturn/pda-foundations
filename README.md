<div align="center">

# PDA Foundations

**First-Principles Software Engineering, Systems Design, Computer Vision & Technical Art Monorepo**

*Reconstrução rigorosa de primitivas fundamentais na Trifecta PDA (Programmer · Designer · Artist), governada por invariantes algébricas, tipagem estática máxima e guardrails executáveis de SRE.*

[![CI Status](https://github.com/RxSaturn/pda-foundations/actions/workflows/ci.yml/badge.svg)](https://github.com/RxSaturn/pda-foundations/actions/workflows/ci.yml)

[![TypeScript 7.1](https://img.shields.io/badge/TypeScript-7.1%20Strict%20(Zero%20any)-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](./01-math-and-ts/tsconfig.json)
[![Bun 1.5](https://img.shields.io/badge/Runtime-Bun%201.5-000000?style=for-the-badge&logo=bun&logoColor=white)](./package.json)
[![Property Testing](https://img.shields.io/badge/QA-Vitest%205%20%C2%B7%20fast--check%205-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](./01-math-and-ts/tests/week01.property.test.ts)
[![Governance](https://img.shields.io/badge/SRE-Executable%20Fitness%20Gates-D55E00?style=for-the-badge)](./scripts/audit-invariants.ts)
[![License MIT](https://img.shields.io/badge/License-MIT-009E73?style=for-the-badge)](./LICENSE)

<br />

![PDA Foundations Architecture Banner](./docs/figures/social_preview.png)

</div>

---

## Executive Summary

**pda-foundations** is an engineering laboratory dedicated to rebuilding foundational primitives from scratch across **Full-Stack & Reliability Engineering (Programmer)**, **Systems Architecture, HCI & Game Design (Designer)**, and **Visual Mathematics & Technical Art (Artist)**.

Unlike tutorial repositories or AI-generated boilerplate collections, every `src/` module in this monorepo is **100% human-authored without AI autocomplete or opaque third-party abstractions**. Correctness is enforced mechanically through:
- **Maximal Static Contracts:** TypeScript 7.1 locked with `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, and immutable `Readonly` data structures.
- **Adversarial Property-Based Testing:** Generative algebraic proofs (`fast-check` v5) paired with non-origin geometric anchors and mutation-killing edge cases.
- **Executable SRE Governance:** A zero-dependency repository fitness function ([`scripts/audit-invariants.ts`](./scripts/audit-invariants.ts)) enforcing UTF-8 integrity, cognitive context SLOs, secret/artifact leak prevention, and anti-regression rules in `< 30 ms` on every commit.

---

## Engenharia de Primeiros Princípios vs. Abordagem Convencional

> *"I observe. I feel. I dissect. I design. I build. I polish. I understand."*

| Dimensão | Estudo Passivo / Código Assistido Comum | Padrão PDA Foundations (Este Repositório) |
| :--- | :--- | :--- |
| **Implementação (`src/`)** | Consumo precoce de frameworks opacos e autocomplete passivo. | **100% autoria humana pela raiz** (zero dependências externas nos motores matemáticos/binários). |
| **Verificação & QA** | Testes unitários viciados no caminho feliz (`2 + 2 = 4`). | **Property-Based Testing (`fast-check`)** + âncoras fora da origem `(0, 0)` contra falsos positivos simétricos e transpostos. |
| **Sistema de Tipos** | TypeScript permissivo com `as Type` e mutação implícita. | **Contratos formais imutáveis (`Readonly`)**, `noUncheckedIndexedAccess`, zero `any` e exaustividade via `never`. |
| **Governança & Memória** | Decisões perdidas em histórico de chat e regressões recorrentes. | **Post-Incident Rule Capture (SRE):** falhas viram regras no [`AGENTS.md`](./AGENTS.md) e bloqueios binários em [`audit-invariants.ts`](./scripts/audit-invariants.ts). |
| **Fechamento de Ciclo** | "Compilou e rodou na minha máquina". | **Post-Mortem empírico obrigatório** aferindo latência, bundle, causas-raiz e síntese de Feynman. |

---

## Arquitetura de Governança & Verificação Clean-Room

O repositório opera sob uma constituição explícita ([`AGENTS.md`](./AGENTS.md)) que separa autoria humana de verificação adversária:

1. **Protocolo 30/70 & Trilha Física:** Nenhum módulo de código é aberto antes da dedução matemática/física nas obras canônicas (30%) e da rotina diária de construção espacial e silhueta no papel.
2. **Clean-Room Red Team QA:** As suítes generativas são auditadas em isolamento de contexto (recebendo apenas assinaturas estritas de tipos, sem acesso ao código ou rascunho mental do autor), exigindo abate explícito de mutantes (*Mutation Kill Matrix*).
3. **Fitness Functions Executáveis & SLOs Cognitivos:** O guardião [`scripts/audit-invariants.ts`](./scripts/audit-invariants.ts) audita todo o monorepo em `< 30 ms`, validando codificação UTF-8 sem BOM, tetos de orçamento de contexto (`AGENTS.md <= 115` linhas, `STATE.md <= 65` linhas), ausência de *floating promises* em `fast-check v5` e bloqueio contra vazamento de artefatos pesados ou chaves.

---

## Roadmap Arquitetural (6 Fases Sequenciais)

O plano completo e os **24 Mandamentos Pragmáticos** encontram-se versionados em [`docs/ROADMAP.md`](./docs/ROADMAP.md), com estado de execução em tempo real em [`docs/STATE.md`](./docs/STATE.md):

| Fase | Módulo | Escopo Técnico Nuclear | Verificação & Stack | Status |
| :--- | :--- | :--- | :--- | :--- |
| **01** | [`01-math-and-ts/`](./01-math-and-ts) | Álgebra `Vec2`/`Vec3` imutável (*Squared Universe*), colisões `Shape2D`, matrizes afins `Mat2D`, splines de Bézier (De Casteljau + AABB analítica + LUT `O(log N)`), codecs binários, HTTP puro, cor perceptual e Python moderno (`uv` + Manim). | TypeScript 7.1 Strict, Bun 1.5, Vitest 5, `fast-check` 5 | **Ativo (`CP-01`: 11/13 specs verdes)** |
| **02** | `02-data-and-crypto/` | Internals de índices B-Tree/Hash, query tuning em 5M linhas (`EXPLAIN ANALYZE < 5 ms`), Arquitetura Hexagonal, empacotamento binário, assinaturas Ed25519 e STRIDE. | PostgreSQL 18, Hono, FastAPI, Zod v4 (Standard Schema) | Planejado |
| **03** | `03-ux-and-qa/` | Pipeline W3C DTCG Design Tokens para Tailwind v4 `@theme`, primitivos acessíveis WCAG 2.2 / WAI-ARIA APG, paleta escotópica Okabe-Ito, Local-First (`SQLite WASM` + OPFS) e observabilidade. | React 19, Base UI, Vitest Browser Mode, Playwright, `axe-core`, OTel | Planejado |
| **04** | `04-vision-and-ai/` | PDI determinístico (CIELAB, Flat-Fielding, Morfologia, Watershed) vs. visão neural em borda a `30+ FPS`, splits físicos anti-vazamento, workflows estruturados e Evals guiados por Error Analysis. | Python (`uv`/`ruff`/`ty`), OpenCV, PyTorch, ONNX Runtime, WebGPU, PydanticAI | Planejado |
| **05** | `05-gamedev-and-shaders/` | Física benevolente de plataforma (*Sala Branca*), máquinas de estado tipadas, economia ortogonal, SDFs, shaders 2D e diorama 2.5D com Stencil Buffer e áudio reativo. | Godot 4.7+, GDScript Tipado, `.gdshader`, GUT, Aseprite, Reaper | Planejado |
| **06** | *Centro P+D+A* | Síntese plena integrando engenharia verificada, design sistêmico e direção artística autoral nos projetos-âncora públicos. | Full-Spectrum Architecture, ADRs, STRIDE & Post-Mortems | Planejado |

---

## Topologia de Dependências & Portões SRE

```mermaid
flowchart LR
  subgraph Fases["Progressão Técnica das 6 Fases"]
    F1["01. Math & Strict TS"] --> F2["02. Data & Crypto"]
    F1 --> F4["04. Vision & Edge AI"]
    F1 --> F5["05. Game Systems & Shaders"]
    F2 --> F3["03. UX & Reliability"]
    F3 --> CORE["Centro P+D+A (Projetos-Âncora)"]
    F4 --> CORE
    F5 --> CORE
  end

  subgraph Portoes["Portões Transversais de SRE & Governança"]
    GOV["AGENTS.md + audit-invariants.ts (< 30 ms)"] --> CI["GitHub Actions CI"]
    CI --> PM["docs/post-mortems/"]
  end

  GOV -.->|Audita continuamente| Fases
```

---

## Estrutura do Monorepo

```text
foundations/
├── .github/
│   └── workflows/
│       └── ci.yml                       # Pipeline de auditoria de invariantes, typecheck estrito e testes generativos
├── 01-math-and-ts/
│   ├── src/                             # vec2.ts, geometry.ts, mat2d.ts, bezier.ts
│   └── tests/
│       └── week01.property.test.ts      # Invariantes verificadas com Vitest 5 + fast-check 5
├── docs/
│   ├── architecture/                    # ADRs e modelos de ameaça (STRIDE)
│   ├── post-mortems/                    # Relatórios empíricos de fechamento por Checkpoint
│   ├── templates/                       # Blueprints de ADR, Threat Model STRIDE e Post-Mortem
│   ├── ROADMAP.md                       # Arquitetura das 6 Fases e os 24 Mandamentos Pragmáticos
│   └── STATE.md                         # Ponteiro vivo do Checkpoint ativo e trilha física
├── scripts/
│   ├── audit-invariants.ts              # Fitness function executável zero-dependency
│   └── dump-repo.ts                     # Exportador tipado UTF-8 do repositório completo
├── AGENTS.md                            # Constituição operacional multi-agente, SLOs cognitivos e Ledger anti-regressão
├── LICENSE                              # Licença MIT oficial
└── package.json                         # Scripts globais: audit, dump, check:01, verify
```

---

## Reprodutibilidade, Auditoria & Comandos

- **Pré-requisito único:** runtime **Bun (`>= 1.3`)**.

```bash
# 1. Instalar dependências do Checkpoint ativo
cd 01-math-and-ts && bun install && cd ..

# 2. Executar o guardião SRE de invariantes, UTF-8 e SLOs
bun run audit

# 3. Executar verificação completa (auditoria + compilador TS 7.1 estrito + suíte generativa)
bun run verify

# 4. Filtrar etapas específicas durante TDD ou exportar snapshot tipado para revisão
cd 01-math-and-ts && bunx vitest run -t "Dia 1|Dia 2|Dia 3|Dia 4"
bun run dump
```

---

<div align="center">

Desenvolvido por **Henrique Augusto Gonçalves Fernandes ([@RxSaturn](https://github.com/RxSaturn))** · Engenharia de Computação (IFMG) · Licenciado sob [MIT](./LICENSE)

</div>
