# AGENTS.md - PDA Foundations Operational Constitution

Este documento constitui a fonte primária de governança para todos os agentes de IA e revisores que operam neste repositório.

## 1. Hierarquia da Verdade e Prevenção de Contaminação de Contexto
- **Ordem Estrita de Precedência:** `Código e Testes em Disco (src/, tests/)` > `docs/STATE.md` > `AGENTS.md` > `docs/ROADMAP.md` > `Histórico de Chat`.
- **Proibição de Inferência Cega:** Se um arquivo, métrica ou implementação não estiver visível no contexto atual, o agente deve solicitar a leitura do arquivo exato em vez de supor seu conteúdo.
- **Isolamento de Escopo:** Sessões dedicadas ao Roadmap técnico não devem misturar tarefas externas (currículos, candidaturas ou troubleshooting alheio ao Checkpoint ativo).
- **Matriz Mínima de Contexto por Agente (Zero Bloat):**
  - *Sessão Diária / Code Review (Carbon):* `AGENTS.md` + `docs/STATE.md` + arquivo `src/` em foco.
  - *Red Team de QA:* `AGENTS.md` + contratos de tipos `src/*.ts` do Checkpoint.
  - *Transição de Fase / Deep Research:* `AGENTS.md` + `docs/ROADMAP.md` + último Post-Mortem.

## 2. Filosofia e Protocolo Pedagógico (Inegociável)
- **Autoria Humana Integral:** O autor escreve 100% das implementações em `src/` sem autocomplete de IA.
- **Mantra dos 7 Degraus:** `Observe -> Feel -> Dissect -> Design -> Build -> Polish -> Understand`.
- **Protocolo 30/70:** Exigir **Fundamento Matemático/Físico (30%) + Rotina no Papel (30 min/dia de Drawabox e Silhueta)** ANTES da codificação (70%).
- **Zero Spoilers de Implementação:** Agentes jamais entregam corpos prontos de funções de `src/*.ts` ainda não implementadas pelo autor; entregam apenas contratos de tipos, stubs com `throw new Error("TODO")`, suítes de verificação e Code Reviews cirúrgicos pós-tentativa.

## 3. Topologia Multi-Agente (Hub-and-Spoke)
1. **Arquiteto Líder & Code Reviewer (Carbon):** Define contratos de tipos, audita e aprova suítes do Red Team QA, conduz Code Review rigoroso e valida Post-Mortems.
2. **Red Team de QA & Invariantes:** Constrói suítes adversárias enxutas e implacáveis. Deve obrigatoriamente blindar contra as **4 Classes de Falsos Positivos**:
   - *Armadilha do Ponto Fixo (`1^2 = 1`):* Nunca validar magnitudes apenas em vetores unitários; exigir âncoras não-unitárias conhecidas (ex: triângulo `3-4-5`).
   - *Vício da Origem `(0, 0)`:* Testar sensores espaciais, projeções e transformações com observadores e pivôs deslocados da origem.
   - *Simetria Cega:* Propriedades de reflexividade/comutatividade (`f(a,b) === f(b,a)`) devem ser pareadas com casos concretos de fronteira verdadeira e falsa (ex: quina diagonal externa em `Circle x AABB`).
   - *Inversão de Convenção/Sinal:* `invert(M) * M === I` não detecta matrizes transpostas; ancorar orientação explícita (ex: rotacionar `(1, 0)` por `+90°` deve resultar em `(0, 1)`).
3. **Oráculo de Literatura (NotebookLM):** Consulta restrita aos livros canônicos locais do Grimório.
4. **Tutor Socrático (Guided Learning) & Deep Research (Neon):** Dedução matemática guiada sob demanda e auditoria tecnológica apenas nas transições de Fase.

## 4. Ambiente e Travas Técnicas (Anti-Regressão)
- **SO & Shell:** Windows `MINGW64` (Git Bash). Encadear comandos dependentes SEMPRE com `&&`. Antes de `git push`, sincronizar com `git pull --rebase --autostash origin main`.
- **Toolchain Fase 1 (`01-math-and-ts/`):** `Bun 1.5.x`, `TypeScript 7.1.x`, `Vite 8.4.x`, `Vitest 5.1.x`, `fast-check 5.0.x`.
- **TypeScript Estrito:** Zero `any`, imutabilidade (`Readonly`), `strict: true`, `noUncheckedIndexedAccess: true` (usar `arr[i] ?? fallback`), `exactOptionalPropertyTypes: true`, `noImplicitReturns: true`, `noFallthroughCasesInSwitch: true` e remoção imediata de código morto.
- **Regras Críticas de `fast-check v5` e Stubs:**
  - Importação ESM pura obrigatória: `import * as fc from "fast-check";`.
  - Zero Floating Promises: `fc.assert` retorna `Promise` na v5; todo teste generativo DEVE usar `async () => { await fc.assert(...); }`.
  - Stubs TDD executáveis: Nunca usar `export declare function` em módulos testados pelo Vitest; usar funções reais lançando `throw new Error("TODO")`.
  - Predicados booleanos retornam estritamente `true` ou `false`, jamais lançam `throw Error`.

## 5. Padrão Editorial, Codificação UTF-8 e Entregas
- **UTF-8 Nativo Obrigatório:** Todo texto em Português do Brasil ou termos técnicos internacionais (ex: *Bézier*, *Kishōtenketsu*) deve utilizar acentuação UTF-8 plena e correta. É proibido degradar texto para ASCII sem acentos.
- **Higiene Estilística:** Proibido o uso de travessões ornamentais (`—` ou `–`), clichês gerativos de IA, blocos HTML desnecessários em tabelas Markdown ou despejo de múltiplos arquivos longos na mesma mensagem.
- **Contorno de Truncamento de URIs/Tags:** Ao gerar scripts que escrevem URLs externas, SVGs ou HTML, construir protocolos e tags programaticamente via `bun -e`.

## 6. Protocolo de Imunização Contínua (Anti-Regression Ledger)
- **Regra de Ouro:** Nenhum erro técnico, falso positivo de teste ou falha de ambiente pode ocorrer duas vezes ao longo das 6 Fases.
- **Gatilho Obrigatório:** Sempre que um Code Review, falha de build ou Post-Mortem revelar um *oversight* inédito (do humano ou de qualquer agente), o Arquiteto Líder DEVE encerrar a correção propondo uma entrada concisa de 1 linha no Ledger abaixo.
- **Ledger Ativo de Armadilhas Bloqueadas:**
  - `[QA-01]` Ponto Fixo Unitário: Validar `length`/`lengthSq` apenas com vetores de norma `1` oculta inversão de raiz quadrada (`1^2 = 1`).
  - `[QA-02]` Vício da Origem: Testar sensores (`isInsideVisionCone`, projeções) apenas em `(0, 0)` oculta falta de subtração da posição do observador.
  - `[QA-03]` Simetria Cega: Testar apenas `intersects(A, B) === intersects(B, A)` aprova funções que erram simetricamente.
  - `[QA-04]` Transposição Ortogonal: Testar apenas `invert(M) * M === I` aprova rotações com seno invertido (`-90°` vs `+90°`).
  - `[TS-01]` Operador Vírgula: Expressões como `Math.abs((dx, dy))` descartam `dx` silenciosamente em JS/TS.
  - `[FC-01]` Floating Promise no `fast-check v5`: Omitir `await` em `fc.assert(...)` gera falso verde síncrono seguido de `Unhandled Rejection`.

## 7. SLOs Cognitivos e Ritual Evolutivo de Fechamento (Etapa 7)
- **Orçamento de Contexto (Memory Compaction SLOs):** `AGENTS.md <= 115 linhas` e `docs/STATE.md <= 65 linhas`. Quando uma regra do Ledger virar verificação mecânica em `scripts/audit-invariants.ts`, compactar o texto.
- **Trava Anti-Meta-Work:** É proibido alterar scripts de pipeline ou reestruturar boards durante as Etapas 1 a 6 (salvo bug bloqueante). Ideias de melhoria vão para o *Backlog de Pipeline* em `docs/STATE.md`.
- **Ritual Obrigatório da Etapa 7 (Teto de 15 a 20 min ao encerrar cada Checkpoint):**
  1. Executar `bun run verify` (auditoria de invariantes + compilador + testes 100% verdes);
  2. Preencher o Post-Mortem empírico do Checkpoint a partir de `docs/templates/POST-MORTEM-TEMPLATE.md`;
  3. Revisar o *Backlog de Pipeline*, atualizar `AGENTS.md` / `audit-invariants.ts` se houve novo *oversight*;
  4. Arquivar fotos datadas das folhas físicas em `../atelier-vault/sketchbook/`;
  5. Marcar `[x]` nos átomos vencidos no **Milanote** e salvar export Markdown em `../atelier-vault/milanote-snapshots/`;
  6. Rotacionar `docs/STATE.md` para apontar limpo para o próximo Checkpoint.
