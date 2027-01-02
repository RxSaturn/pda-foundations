# Post-Mortem: [CP-XX / Nome do Artefato]

> *"I observe. I feel. I dissect. I design. I build. I polish. I understand."*

- **Data de Fechamento:** YYYY-MM-DD
- **Pilares Acionados:** [ ] Programmer | [ ] Designer | [ ] Artist
- **Artefatos:** [Código-Fonte] | [Suíte de Testes] | [Demo / Caderno Físico]

## 1. Síntese Executiva (Formato STAR)
- **Contexto e Restrição:** [1 frase]
- **Construção de Primeiros Princípios:** [1 a 2 frases]
- **Resultado Verificado:** [1 frase com métricas reais]

## 2. Métricas Empíricas Aferidas

| Dimensão | Meta | Resultado Aferido | Ferramenta / Ambiente |
| :--- | :--- | :--- | :--- |
| **Latência / Frame Time** | [Ex: < 16.6 ms] | `[VALOR]` | [Profiler / DevTools] |
| **Verificação Formal / QA** | [Ex: 100% propriedades verdes] | `[VALOR]` | [Vitest + fast-check] |
| **Tipagem / Acessibilidade** | [Ex: 0 erros tsc e axe-core] | `[VALOR]` | [TS Strict / Playwright] |
| **Tamanho / Memória** | [Ex: Zero deps externas] | `[VALOR]` | [Build / Runtime] |

## 3. Quebra de Hipótese e Imunização (Onde Nasceu o Entendimento)
- **Erro ou Surpresa Técnica Encontrada:** [O que falhou ou surpreendeu durante a construção manual]
- **Causa Raiz Física/Matemática:** [Explicação de primeiros princípios]
- **Nova Regra para o Ledger do `AGENTS.md` (se aplicável):** `[TAG-XX] Descrição de 1 linha`

## 4. Modelo Mental Transferível (Teste de Feynman)
- [Explicar o conceito mais difícil do Checkpoint em 3 a 5 linhas claras, como se estivesse lecionando um minicurso.]

## 5. Checklist do Ritual de Manutenção e Fechamento (Etapa 7)
- [ ] `bun run audit` e suíte completa do Checkpoint 100% verdes.
- [ ] Eventual nova armadilha registrada no Ledger do `AGENTS.md` e/ou automatizada em `scripts/audit-invariants.ts`.
- [ ] Páginas físicas da semana fotografadas e salvas fora do Git em `../atelier-vault/sketchbook/`.
- [ ] Checkboxes `[x]` atualizados no **Milanote** e snapshot Markdown salvo em `../atelier-vault/milanote-snapshots/`.
- [ ] Ponteiro `docs/STATE.md` rotacionado e enxuto para o próximo Checkpoint.
