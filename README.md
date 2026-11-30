# DeepGT

Projeto de estudo e validação offline de estratégia híbrida em Spin & Go. Nome oficial: DeepGT. Base deste release: DeepCrusher R10m, integral no postflop e no preflop até 17 BB inclusive; charts de 20/23/25 BB acima de 17 BB, com ajuste experimental restrito ao call contra all-in. R10i e o candidato Pure anterior são históricos preservados. Nenhuma estratégia híbrida está homologada.

## Acompanhamento visual

**[Abrir painel preflop: cobertura, sequências e árvores por stack](docs/PREFLOP_DASHBOARD.md)**

## Fonte de verdade
- [Revisão estratégica](docs/STRATEGIC_REVIEW.md) — critérios de desvios deliberados e registro de exceções.
- [Diretrizes](docs/DIRETRIZES.md) — regras vinculantes do projeto.
- [Roadmap](docs/ROADMAP.md) — gates, dependências e critérios de parada.
- [Status](docs/STATUS.md) — estado atualizado, evidência e próximo passo.
- [Catálogo de charts](docs/CHARTS_CATALOG.md) — origem, frequências e cobertura.
- [Histórico](docs/CHANGELOG.md) — alterações versionadas.
- [Gate 01](docs/GATE_01_RNG.md) — desenho, riscos e validação offline.
- [DeepGT integrado — teste autorizado](src/DeepGT_INTEGRATED_AUTHORIZED_TEST.txt), [relatório integrado](docs/DEEPGT_INTEGRATED.md), [Stage 1 R3](src/DeepGT_STAGE1_R3_OFFLINE.txt), [relatório R3](docs/DEEPGT_STAGE1_R3.md), [Stage 1 R2](src/DeepGT_STAGE1_R2_OFFLINE.txt), [relatório R2](docs/DEEPGT_STAGE1_R2.md), [Stage 1 R1](src/DeepGT_STAGE1_R1_OFFLINE.txt), [Stage 1 congelado](src/DeepGT_R10m_STAGE1_OFFLINE.txt), [relatório de arquitetura](docs/R10M_HIGH_STACK_STAGE1.md) e [auditoria G1](docs/HIGH_STACK_GATE_G1_AUDIT.md).
- [Baseline histórico R10i](baseline/DeepCrusher_R10i.txt) e [candidato Pure histórico](src/DeepGT.txt).

- [Política de buckets e ingestão](docs/PREFLOP_POLICY.md) — escopo atual de 3 charts de stack e fluxo obrigatório; histórico de grade preservado.
- [Registro preflop](charts/PREFLOP_REGISTRY.json) — cobertura por nó e stack.
- [Manifesto dos prints 25 BB](sources/25bb/manifest.csv) — hashes dos originais; upload binário pendente.

Antes de qualquer mudança, consultar essas páginas e atualizar as afetadas no mesmo ciclo. Nenhuma promoção operacional foi feita. Utilizar apenas em ambiente offline/autorizado, respeitando as regras da plataforma.

## Próximo release — R10o (28/11/2026)
Migração autorizada, **ainda não implementada**: preservar R10o integral em postflop e preflop até 17 BB, charts por aproximação acima de 17 BB incluindo ante e bucket 25 BB aberto. A versão executável atual continua R10m/classificadores de 27/11. Fonte exata R10o DOC01 ainda indisponível; ver [auditoria e gates](docs/R10O_MIGRATION_LOG_AUDIT_20261128.md).

## DeepGT R10o-01 — candidato offline disponível (28/11/2026)
O bloqueio de fonte exata foi resolvido. [Novo candidato](src/DeepGT_R10o_01_OFFLINE.txt) · [Baseline exato](baseline/DeepCrusher_R10o_DOC01.txt) · [Relatório e limites](docs/DEEPGT_R10O_01.md) · [Builder](tools/build_DeepGT_R10o.cjs). A integração de 27/11 com R10m permanece histórica no caminho original. Não homologado; cobertura integral e validação nativa pendentes.

## DeepGT R10p-01 — candidato offline atual (28/11/2026)
[Novo candidato](src/DeepGT_R10p_01_OFFLINE.txt) · [Base R10p UNIV01](baseline/DeepCrusher_R10p_UNIV01.txt) · [Relatório](docs/DEEPGT_R10P_01.md) · [Builder](tools/build_DeepGT_R10p.cjs). R10o-01 permanece congelado. Validação nativa e cobertura pendentes.

## DeepGT R10Q — candidato offline (28/11/2026)
[R10Q](src/DeepGT_R10Q_OFFLINE.txt) · [Especificação, testes e gates](docs/DEEPGT_R10Q.md). R10P permanece congelada. Não homologado; parser/replay offline e demais gates pendentes.

## DeepGTX — variante independente (checkpoint vigente)
[**DeepGTX: escopo, status, roadmap e gates**](docs/DEEPGTX.md) · [Scaffold offline](src/DeepGTX_OFFLINE.txt) · [Acervo](docs/ACERVO_CHARTS.md) · [Auditoria de imagens](charts/deepgtx/raster_images_audit.csv) · [Rascunho de raízes](charts/deepgtx/ROOTS_DRAFT.txt). Parent R10Q congelado. O scaffold implementa 11 buckets, mas ainda usa fallback nos stacks baixos; não é candidato integrado final. 280 imagens recentes processadas como evidência, 12 raízes estimadas, oito rascunhos isolados. Não promover.

DeepGTX checkpoint: [política de otimização obrigatória e revisão HU](docs/DEEPGTX_OPTIMIZATION.md). 52 nós HU mapeados, 26 calls avaliados; não homologado, zero novas rotas ativas.

DeepGTX checkpoint vigente: [276 cenários baixos mapeados, 173 calls avaliados e 56 drafts de call](docs/DEEPGTX_OPTIMIZATION.md). Critério uniforme para o range inteiro; nenhuma exceção por mão de exemplo. Nenhuma rota baixa ativa; parent congelado.

Checkpoint DeepGTX V2: [135 matrizes de estudo, 141 lacunas explícitas, 276 cenários classificados](docs/DEEPGTX_GEOMETRY_V2.md). Revisão geral de raster encerrada. Sem integração nativa; R10Q congelado.

DeepGTX — [primeira implementação integrada](docs/DEEPGTX_IMPLEMENTATION.md) · [código candidato](src/DeepGTX_OFFLINE.txt). 430 rotas preflop, 11 buckets. R10Q e postflop preservados. Revisão e testes offline nativos pendentes. DeepGTX é o nome único do produto.


## R10r - checkpoint offline (2026-11-30)

[Audit and gates](https://github.com/pmartins87/DeepGT/blob/audit/deepgtx-r10r-20261130/docs/R10R_20261130.md) | [DeepGTX R10r candidate](https://github.com/pmartins87/DeepGT/blob/audit/deepgtx-r10r-20261130/src/DeepGTX_R10r.txt). Bounded source-gap TP defense, nominal partial-BB proof, first-action chart snapshot guard. Original ranges, chart frequencies and 50% commitment preserved. 3174 expression-model checks passed; native offline parser/replay and bounded regression pending. No live promotion.


## R10r - complementary checkpoint (2026-11-30)

[Current audit](https://github.com/pmartins87/DeepGT/blob/audit/deepgtx-r10r-20261130/docs/R10R_20261130.md) | [Current candidate](https://github.com/pmartins87/DeepGT/blob/audit/deepgtx-r10r-20261130/src/DeepGTX_R10r.txt). Same R10r filename; current SHA256 `dd8c91ef84506620be40300f459deb160f3f491ffc7d63fba4256f1a87829c16`, blob `29dc8889e038c957642cf72254603e5c8d874982`; prior bytes preserved in Git history. Microbet readiness sum tolerance 0.995..1.005; existing score/20% cap unchanged. 3wBBvSB source-gap TP call/call on no-completion rivers, including lower paired card: call up to 100%; explicit source paths and prior AQ/AK preserved. 3658 expression-model checks PASS, native offline load/replay J8/Q7 and prior fixtures pending. No promotion or commitment change.
