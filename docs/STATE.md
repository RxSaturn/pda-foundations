# STATE.md - Live Execution Pointer

- **Última Atualização:** 2027-01-02
- **Governança:** `AGENTS.md` | `docs/ROADMAP.md`
- **Fase Atual:** Fase 1 de 6 (O Alicerce Invisível: Matemática Visual, Sistemas, Web & Desenho 0)
- **Checkpoint Ativo:** CP-01 em `01-math-and-ts/` (Motor Vetorial, Matrizes Afins 2D, Splines de Bézier & Sandbox SVG Puro)

## 1. Status dos Átomos de Código (`01-math-and-ts/`)
- [x] **Setup & Harness:** `Bun 1.5.0` + `TS 7.1.2` strict + `Vitest 5.1.2` + `fast-check 5.0.1` (`tsc --noEmit` limpo).
- [x] **Etapa 1 (`src/vec2.ts` - Parte 1):** Álgebra `Vec2` imutável, `lengthSq` vs `length`, `distance` por composição e `normalize` seguro com `EPSILON` (3/3 testes verdes).
- [x] **Etapa 2 (`src/vec2.ts` - Parte 2):** Sensores espaciais (`dot`, `cross2D`, `project`, `isInsideVisionCone` deslocado da origem) (3/3 testes verdes).
- [x] **Etapa 3 (`src/geometry.ts`):** Interpolação (`lerp`, `clamp`, `invLerp`, `remap`) e colisão 2D exaustiva com Discriminated Unions (`Circle | AABB` + teste de quina diagonal) (3/3 testes verdes).
- [x] **Etapa 4 (`src/mat2d.ts`):** Matrizes afins 3x2 `[a, b, c, d, tx, ty]` (`identity`, `fromTranslation`, `fromRotation` +90° validado, `fromScale`, `compose`, `applyToPoint`, `invert`) (2/2 testes verdes).
- [ ] **Etapa 5 (`src/bezier.ts`) [PRÓXIMA AÇÃO]:** De Casteljau cúbico, derivada/tangente, normal, AABB analítica (raízes quadráticas + fallback linear `|a| < EPSILON`) e `ArcLengthLUT` com busca binária segura.
- [ ] **Etapa 6 (`index.html` + `src/svg-sandbox.ts`):** Visualizador DOM `<svg>` puro a 60 FPS, `PointerEvents` + teclado (`Tab`/Setas), paleta Okabe-Ito (`#0D0F12`) e comparador `t` bruto vs `LUT`.
- [ ] **Etapa 7 (`docs/post-mortems/CP-01-math-and-svg.md`):** Medição empírica de frame time e bundle, síntese Feynman (Degrau 7: *I understand*) e atualização do Milanote.

## 2. Status da Trilha Física no Papel (`30 min/dia`)
- [x] **Etapa 1:** Drawabox L0 + L1 Pt. 1 (*Superimposed Lines* & *Ghosted Lines* - 2 págs. com pivô do ombro).
- [x] **Etapa 2:** Drawabox L1 Pt. 2 (*Ghosted Planes* - 2 págs. com centro perspectivo por diagonais).
- [x] **Etapa 3:** Drawabox L1 Pt. 3 (*Tables of Ellipses* & *Ellipses in Planes* - 2 órbitas contínuas).
- [x] **Etapa 4:** Dissecação de Silhueta Preta Sólida & Shape Language (*Hollow Knight* & *Mega Man X*).
- [ ] **Etapa 5 [PRÓXIMA AÇÃO]:** Construção geométrica de De Casteljau na régua (`t = 0.25, 0.5, 0.75`).
- [ ] **Etapa 6:** Wireframe anotado e auditoria de *affordances/signifiers* (Don Norman Caps. 1-2) do Sandbox SVG.

## 3. Verificação Empírica Atual
- **Typecheck (`bunx tsc --noEmit`):** PASS (0 erros, 0 warnings)
- **Suíte (`tests/week01.property.test.ts`):** `11 passed | 2 pending (src/bezier.ts)` (Commit base `b60bcb8`)

## 4. Backlog de Evolução da Pipeline (Revisar Apenas na Etapa 7)
- [ ] Avaliar primeiro ciclo completo com o Agente Red Team de QA ao fechar o `CP-01`.
