# PDA Foundations — From First Principles

> *"I observe. I feel. I dissect. I design. I build. I polish. I understand."*

Repositório-laboratório documentando a reconstrução deliberada de fundamentos em **Engenharia de Software & Confiabilidade (Programmer)**, **Arquitetura de Sistemas, IHC & Game Design (Designer)** e **Matemática Visual, Tech Art & Expressão (Artist)**.

Cada módulo implementa conceitos pela raiz — sem muletas de bibliotecas opacas ou geração passiva — validados por **tipagem estrita**, **Property-Based Testing** e **Post-Mortems empíricos**.

---

## Arquitetura da Trilha (6 Fases)

| Diretório / Fase | Domínio Central | Stack & Verificação | Status |
| :--- | :--- | :--- | :--- |
| **`01-math-and-ts/`** | Álgebra Vetorial, Matrizes Afins 2D, Splines de Bézier (De Casteljau + LUT) & SVG Puro | TypeScript Strict, Bun, Vitest, `fast-check` | Em progresso (Dia 1 concluído) |
| **`02-data-and-crypto/`** | Internals SQL/B-Tree, Codecs Binários, Ed25519 & Arquitetura Hexagonal | PostgreSQL 18, Hono, Zod v4, STRIDE | Planejado |
| **`03-ux-and-qa/`** | Design Tokens (DTCG), WCAG 2.2 / ARIA APG, Local-First & Confiabilidade | React 19, Base UI, Tailwind v4, Playwright, `axe-core` | Planejado |
| **`04-vision-and-ai/`** | PDI Determinístico (CIELAB) → Deep Learning Edge & AI Workflows | Python (`uv`), OpenCV, PyTorch, ONNX/WebGPU, Evals | Planejado |
| **`05-gamedev-and-shaders/`** | Física Benevolente (Sala Branca), MDA & Shaders 2D/2.5D | Godot 4.7+, GDScript Tipado, `.gdshader`, GUT | Planejado |
| **`docs/`** | Governança Arquitetural (ADRs), Threat Models & Post-Mortems Semanais | Markdown / Mermaid | Ativo |

---

## Protocolo de Execução (30/70)

1. **Observe & Dissect (30%):** Estudo ativo na literatura canônica (*Effective TypeScript*, *3D Math Primer*, *DDIA*, *Design of Everyday Things*, *Gonzalez & Woods*, *Book of Shaders*).
2. **Build & Polish (70%):** Implementação limpa do zero guiada por invariantes matemáticas (`fast-check`) antes de abstrações de alto nível.
3. **Understand (Degrau 7):** Registro de métricas reais de latência, precisão e falhas de hipótese em `docs/post-mortems/`.

---

## Como Executar Localmente (`01-math-and-ts`)

```bash
cd 01-math-and-ts
bun install
bunx tsc --noEmit
bunx vitest run
```

---

**Autoria:** Henrique Augusto Gonçalves Fernandes — Engenharia de Computação (IFMG)  
[GitHub](https://github.com/RxSaturn) • [LinkedIn](https://linkedin.com/in/henrique-fe)
