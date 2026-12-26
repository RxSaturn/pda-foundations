<div align="center">

# PDA Foundations

**First-Principles Engineering, Systems Design, Computer Vision & Technical Art Labs**
*Laboratório prático de engenharia de software, arquitetura de sistemas e computação visual construído pela raiz (Trifecta PDA).*

[![TypeScript Strict](https://img.shields.io/badge/TypeScript-7.1%20Strict%20(Zero%20any)-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](./01-math-and-ts/tsconfig.json)
[![Runtime Bun](https://img.shields.io/badge/Runtime-Bun%201.5-000000?style=for-the-badge&logo=bun&logoColor=white)](./01-math-and-ts/package.json)
[![Property Testing](https://img.shields.io/badge/Testing-Vitest%205%20%C2%B7%20fast--check%205-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](./01-math-and-ts/tests/week01.property.test.ts)
[![Author](https://img.shields.io/badge/Author-RxSaturn-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/RxSaturn)



<br />

![pda-foundations Social Preview](./docs/figures/social_preview.svg)

</div>

---

## English Summary

**pda-foundations** is a multi-phase monorepo documenting a complete ground-up reconstruction of core primitives across **Software & Reliability Engineering (Programmer)**, **Systems Architecture, HCI & Game Design (Designer)**, and **Visual Mathematics & Technical Art (Artist)**. Every module is implemented from scratch without opaque abstractions or AI autocomplete, enforced by strict static typing (`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`), verified via **Property-Based Testing (`fast-check`)**, and closed with empirical post-mortems.

## Estudo Passivo vs. Engenharia PDA

- **Abstrações opacas evitadas:** Em vez de depender de bibliotecas prontas sem compreender o motor interno, cada primitiva matemática, estrutura de índice ou shader nasce escrita do zero.
- **Provas sobre exemplos:** Substitui testes unitários viciados em casos felizes por baterias generativas com fast-check, testando leis algébricas contra centenas de entradas extremas e casos degenerados.
- **Tipagem como contrato formal:** Compilação travada no limite máximo do TypeScript estrito, banindo any e mutações acidentais de estado.
- **Fechamento empírico:** Nenhum ciclo encerra apenas quando o código funciona; exige medição real de latência, memória e registro de falhas de hipótese.

---

## Arquitetura dos Módulos (6 Fases)

1. **`01-math-and-ts/`** *(Ativo)*: Vetores 2D imutáveis, transformações matriciais afins, splines de Bézier por De Casteljau com comprimento de arco uniforme (LUT) e renderização interativa em SVG puro.
2. **`02-data-and-crypto/`** *(Planejado)*: Estruturas de armazenamento B-Tree, tuning relacional no PostgreSQL 18, empacotamento binário e assinaturas assimétricas Ed25519 com Hono e Zod v4.
3. **`03-ux-and-qa/`** *(Planejado)*: Sistemas de tokens W3C no Tailwind v4, componentes acessíveis WCAG 2.2 com Base UI, persistência local SQLite WASM e verificação E2E em Playwright.
4. **`04-vision-and-ai/`** *(Planejado)*: Processamento clássico determinístico em espaço perceptual comparado a modelos neurais leves exportados para execução WebGPU no navegador.
5. **`05-gamedev-and-shaders/`** *(Planejado)*: Física responsiva de plataforma, máquinas de estado tipadas e programação de shaders 2D/2.5D na Godot 4.7.
6. **`docs/`** *(Ativo)*: Governança técnica contendo decisões arquiteturais (ADRs), matrizes de ameaça STRIDE e relatórios pós-implementação.

### Fluxo de Dependências da Trifecta

```mermaid
flowchart LR
    F1["01. Math & Strict TS"] --> F2["02. Data & Crypto"]
    F2 --> F3["03. UX & Reliability"]
    F1 --> F4["04. Vision & Edge AI"]
    F1 --> F5["05. Game Systems & Shaders"]
    F3 & F4 & F5 --> GOV["docs/ (ADRs, STRIDE & Post-Mortems)"]
```

### Estrutura de Diretórios

```
foundations/
├── docs/
│   ├── architecture/                 # Registros de decisão arquitetural (ADRs)
│   └── post-mortems/                 # Métricas aferidas e lições por ciclo
└── 01-math-and-ts/
    ├── src/
    │   ├── vec2.ts                   # Álgebra vetorial 2D imutável e sensores espaciais
    │   ├── geometry.ts               # Interpolação linear e colisões Circle / AABB
    │   ├── mat2d.ts                  # Matrizes afins 3x2, composição e inversão
    │   └── bezier.ts                 # De Casteljau, extremos analíticos e tabela LUT
    ├── tests/
    │   └── week01.property.test.ts   # Invariantes algébricas verificadas com fast-check
    ├── package.json
    └── tsconfig.json
```

### Reprodutibilidade Rápida (Quickstart)

Pré-requisito único: runtime Bun (>= 1.3).

```bash
cd 01-math-and-ts
bun install
bunx tsc --noEmit && bunx vitest run
```
Para filtrar a bateria generativa por etapa durante o desenvolvimento:

```bash
bunx vitest run -t "Dia 1"
```

---

<div align="center">

Desenvolvido por **Henrique Augusto Gonçalves Fernandes ([@RxSaturn](https://github.com/RxSaturn))** · Engenharia de Computação (IFMG) · Licenciado sob MIT

</div>
