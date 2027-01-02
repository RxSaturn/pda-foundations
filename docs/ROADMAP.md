# ROADMAP.md - Arquitetura Canônica da Trifecta PDA (2027)

> *"I observe. I feel. I dissect. I design. I build. I polish. I understand."*

Planejamento estratégico de reconstrução integral de fundamentos em **Engenharia Full-Stack & Confiabilidade (Programmer)**, **Arquitetura de Sistemas, IHC & Game Design (Designer)** e **Matemática Visual, Desenho & Technical Art (Artist)**.

---

## 1. Cadência e Método de Estudo
- **Checkpoints Atômicos:** A progressão ocorre exclusivamente por domínio verificável (`100%` dos testes verdes + compilador estrito limpo + Post-Mortem empírico), substituindo prazos rígidos de calendário por maestria comprovada.
- **Protocolo 30/70:** `30%` de teoria ativa nas obras canônicas do Grimório (sempre precedendo o código) + `70%` de implementação pela raiz sem abstrações opacas.
- **Trilha Paralela Inegociável (`30 min/dia` no papel):** `15 min` de construção espacial e perspectiva (*Drawabox* / Scott Robertson) + `15 min` de dissecação de silhueta, gesto (*FORCE*) e agrupamento em 3 valores.

---

## 2. As 6 Fases Sequenciais de Fundação

| Fase | Diretório | Domínios Nucleares | Grimório Base | Artefatos de Prova (Checkpoints) |
| :--- | :--- | :--- | :--- | :--- |
| **Fase 1** | `01-math-and-ts/` | Álgebra 2D/3D, Bézier/SVG, Bytes/Memória, HTTP puro, Cor Perceptual (sRGB, CIELAB, OKLab), TS Estrito e Python Moderno (`uv`, `ruff`, `ty` + Manim). | *Effective TypeScript*, *3D Math Primer*, *Primer on Bézier*, *Design of Everyday Things*, *Drawabox*. | **CP-01:** Motor Vetorial + Bézier SVG; **CP-02:** Codec Binário (`DataView`); **CP-03:** Servidor/Streams HTTP; **CP-04:** Cor Perceptual + Wireframe 3D; **CP-05:** Python `uv` + `Hypothesis` + Manim. |
| **Fase 2** | `02-data-and-crypto/` | Modelagem 3NF, Internals B-Tree/Hash, `EXPLAIN (ANALYZE, BUFFERS)`, Arquitetura Hexagonal, Hono + FastAPI, Contratos Standard Schema (`Zod v4`), Ed25519 e STRIDE. | *Use the Index, Luke!*, *DDIA (2nd ed.)*, *Learning DDD*, *Real-World Cryptography*, *Threat Modeling*. | Tuning SQL em 5M linhas (`< 5 ms`), núcleo criptográfico binário assinado, API Hono/PostgreSQL 18 e governança ADR/STRIDE. |
| **Fase 3** | `03-ux-and-qa/` | Grid Suíço, Tipografia, W3C DTCG Tokens para Tailwind v4 `@theme`, React 19 + Base UI, WCAG 2.2 / WAI-ARIA APG, Okabe-Ito, Local-First (`SQLite WASM` + OPFS), Motion/GSAP, Vitest Browser Mode, Playwright sharding + `axe-core` e OpenTelemetry. | *Refactoring UI*, *Grid Systems*, *Thinking with Type*, *WCAG 2.2 / ARIA APG*, *animations.dev*, *Unit Testing (Khorikov)*. | **Kinetic-A11y UI Kit** (Storybook + zero violações `axe-core`) e fechamento arquitetural do **Portaria-Pass v3**. |
| **Fase 4** | `04-vision-and-ai/` | Óptica e PDI Determinístico (CIELAB, Flat-Fielding, Morfologia, Watershed, FFT), Splits físicos anti-vazamento, PyTorch, RF-DETR/YOLO26, SAM 2.1/3, MediaPipe Tasks API, ONNX Runtime / WebGPU, Workflows `PydanticAI`/RAG Híbrido e Evals com Error Analysis. | *Digital Image Processing (Gonzalez & Woods)*, *AI Engineering (Chip Huyen)*, Guias Anthropic & Hamel Husain Evals. | Inferência visual a `30+ FPS` via **WebGPU** no navegador, evolução `WebGPURenderer` e suíte determinística de Evals. |
| **Fase 5** | `05-gamedev-and-shaders/` | Godot 4.7+ (GDScript 100% tipado, FSM, Signals, `.tres`, GUT), Física benevolente (*Celeste* / *Hollow Knight*), MDA, *Kishōtenketsu*, Economia ortogonal (*Balatro*), SDFs/Shaders 2D e Diorama 2.5D (*Paper Mario* Stencil), Aseprite Wizard, Reaper/Godot Audio e Dialogue Manager 4. | *The Book of Shaders*, *Game Programming Patterns*, *Game Feel*, *Art of Game Design*, *Game Balance*, *FORCE*, *Framed Ink*, *Color and Light*, *Anatomy of Story*. | **Sala Branca Cirúrgica**, **Grimório Jogável de 5 Shaders 2D/2.5D** e **Sala Viva de 5 Minutos** (Web / itch.io). |
| **Fase 6** | *Repos Âncora* | Síntese Maestral no Centro P+D+A integrando engenharia verificada, regras elegantes e direção artística autoral. | *Docs for Developers*, *On Writing Well* e revisão dirigida. | **UX Detective Web** auditado e **Vertical Slice de 5 Minutos** do Jogo Indie Autoral com identidade SVG e trailer de 30s. |

---

## 3. Os 24 Mandamentos Pragmáticos (Regras de Decisão Staff)

### 3.1 Full-Stack, Sistemas & QA/Confiabilidade
1. **Fronteira de Confiança Zero no Cliente:** Validação offline exige assinatura assimétrica (chave pública no cliente, privada no servidor); segredos simétricos locais são extraíveis via DevTools.
2. **Monólito Modular Antes de Rede:** Iniciar em Monólito Modular Hexagonal sobre PostgreSQL único (`JSONB` + `pgvector`), extraindo serviços apenas sob gargalo empírico provado.
3. **Schema Único na Fronteira:** Validar todo payload externo em runtime (`Standard Schema` / `Zod v4` / `Pydantic` / `OpenAPI 3.1`) e derivar tipos estáticos dele; banir `as MyType`.
4. **Propriedades Vencem Exemplos:** Testar codecs binários, cálculos financeiros, geometria e fusão offline com geradores de invariantes (`fast-check` / `Hypothesis`).
5. **Pirâmide Real em Navegador Real:** Domínio puro em `Vitest Node` -> Componentes em `Vitest Browser Mode` (CDP) -> Jornadas críticas em `Playwright E2E` com `axe-core`.
6. **Armazenamento pelo Pior Cenário de Rede:** Modelar persistência local explícita (`SQLite WASM` + OPFS / `IndexedDB` + fusão idempotente `G-Set`) quando o campo opera sem conectividade.

### 3.2 Visão Computacional & Engenharia de IA Aplicada
7. **Física Antes de Pesos Neurais:** Estabelecer baseline determinístico em PDI clássico (RGB linear, CIELAB, morfologia) antes de treinar redes ou usá-lo como normalizador contra *domain shift*.
8. **Dados Cegos por Sessão Física:** Particionar treino, validação e teste por sessões físicas, datas ou indivíduos distintos com auditoria de hash perceptual.
9. **Professor Pesado, Aluno de Borda:** Rotular e auditar offline com Foundation Models (VLMs + SAM 2.1/3) e destilar para especialistas leves (RF-DETR, YOLO26, MediaPipe+MLP) em ONNX/WebGPU.
10. **Autonomia Conquistada, Nunca Padrão:** Escalar de prompt calibrado -> workflow determinístico -> agente autônomo somente quando a trajetória exigir múltiplos turnos verificáveis.
11. **Contexto é Orçamento de Atenção:** Curar o mínimo de tokens de alto sinal (contexto longo cacheado para documentos fechados; RAG híbrido BM25 + vetores + reranker para bases amplas).
12. **Olhe os Traces Antes de Escrever Evals:** Inspecionar manualmente `>= 30` execuções reais (Open Coding -> Axial Coding) e priorizar asserções determinísticas antes de LLM-as-Judge.

### 3.3 UX & Design Engineering
13. **Três Camadas de Tokens, Zero Hex no Componente:** Estruturar tokens W3C DTCG (Primitivo -> Semântico -> Componente) compilados no `@theme` do Tailwind v4.
14. **Protótipo de Interação Vive no Código:** Validar foco, teclado, latência e física de movimento diretamente no navegador.
15. **Orçamento de Movimento pela Frequência:** Ações repetitivas exigem transições `< 300 ms` (ou instantâneas), springs interrompíveis e animações de scroll fora da main thread.
16. **Expressividade Cinética com Válvula WCAG 2.2:** Unir direção visual ousada (DNA Metaphor) a primitivos acessíveis (Base UI), alvos `>= 24x24 px`, foco visível e `prefers-reduced-motion`.
17. **Biologia Dita a Paleta e a Ergonomia:** Superfícies escuras anti-halação (`#0D0F12`) para visão escotópica, paleta Okabe-Ito com codificação tripla (cor + forma + verbo) e zona do polegar.
18. **Plataforma Primeiro, Biblioteca Depois:** Priorizar CSS Baseline (Container Queries, Popover, View Transitions, Scroll-Driven Animations), acionando Motion/GSAP apenas para física e linhas do tempo complexas.

### 3.4 Game Design Sistêmico & Technical Art 2D/2.5D
19. **Trapaceie em Silêncio a Favor do Jogador:** Implementar Coyote Time (`~0.1 s`), Jump Buffering, Corner Correction, cancelamento imediato de pulo e hitstop para honrar a intenção humana.
20. **Sala Branca Antes da Arte Final:** Aprovar cinestesia e core loop com formas geométricas e áudio essencial antes de produzir sprites definitivos.
21. **Ensino por Arquitetura Segura:** Introduzir mecânicas em ambientes controlados sem popups de texto (escola *Mega Man X* / *Kishōtenketsu*).
22. **Sinergia Multiplicativa & Materialidade Legível:** Combinar eixos ortogonais (Chips x Mult estilo *Balatro*) comunicados instantaneamente por shaders e materiais reativos.
23. **Orçamento de Frame & Contraste de Silhueta:** Auditar leitura espacial em escala de cinza (`< 100 ms`) e cravar `60 FPS` estáveis antes de empilhar pós-processamento.
24. **Ferramenta a Serviço do Lançamento:** Manter Godot 4.7+ com GDScript tipado, Aseprite Wizard, Reaper/Godot Audio e Dialogue Manager 4, escalando para `GDExtension` ou FMOD apenas sob gargalo provado.

---

## 4. Os 4 Projetos-Âncora de Síntese (Centro PDA)
Regra anti-dispersão: apenas 1 projeto-âncora entra em Sprint ativo de 6 dias por vez quando acionado nas Fases 3 a 6:
1. **Portaria-Pass v3** (Full-Stack + QA/SRE + Crypto + UX Eng)
2. **Colab 3D Studio + Edge Vision WebGPU** (CV & AI Engineering + Tech Art)
3. **Kinetic-A11y UI Kit + UX Detective Web** (UX/Design Engineer + Godot)
4. **Vertical Slice 2D/2.5D: Jogo Indie Autoral** (Síntese Plena P + D + A)
