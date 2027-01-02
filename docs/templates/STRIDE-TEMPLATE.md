# Threat Model (STRIDE) - [Nome do Sistema ou Módulo]

- **Última Revisão:** YYYY-MM-DD
- **Escopo:** [Ex: Emissão, transporte binário, validação offline e sincronização]

## 1. Ativos Críticos e Fronteiras de Confiança
- **Ativos Protegidos:** [Chaves privadas, integridade de estado, PII minimizada sob LGPD]
- **Fronteiras de Confiança:**
  1. `[Origem Não Confiável]` -> `[Fronteira de Parsing / Worker]`
  2. `[Storage Local Inspecionável]` -> `[API / Camada de Sincronização]`

## 2. Matriz STRIDE e Provas Adversárias

| ID | Categoria STRIDE | Cenário Concreto de Ataque | Impacto | Mitigação por Construção | Teste no CI |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **T-01** | **S**poofing | [Falsificação de identidade/token] | Crítico | [Ex: Assinatura assimétrica Ed25519] | `*.forged.test.ts` |
| **T-02** | **T**ampering | [Adulteração de 1 bit no payload] | Alto | [Ex: Verificação de assinatura sobre binário completo] | `*.bitflip.property.ts` |
| **T-03** | **R**epudiation | [Contestação de autoria/horário] | Médio | [Ex: Log append-only com device_id e timestamp] | `*.audit.spec.ts` |
| **T-04** | **I**nformation Disclosure | [Exposição de PII no cliente/QR] | Alto | [Ex: Minimização LGPD e hash salgado truncado] | `*.pii.unit.test.ts` |
| **T-05** | **D**enial of Service | [Flood ou payload malformado] | Médio | [Ex: Rejeição por tamanho fixo em Web Worker] | `*.dos.test.ts` |
| **T-06** | **E**levation / Replay | [Reuso simultâneo de credencial] | Alto | [Ex: Fusão idempotente G-Set e alerta imediato] | `*.replay.e2e.spec.ts` |

## 3. Riscos Residuais Aceitos
- [Documentar explicitamente limites físicos aceitos, como janelas de air-gap total sem rede local.]
