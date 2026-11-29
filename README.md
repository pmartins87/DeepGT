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

## Acervo completo — inventário de 28/11/2026
[**Painel de acervo por stack**](docs/ACERVO_CHARTS.md) · [Registro individual de intake](charts/INTAKE_REGISTRY_20261128.json). 390 imagens recebidas historicamente: 154 mapeadas por nó e 236 entradas documentais recentes, ainda sem mapeamento integral. Binários pendentes de upload; não confundir catálogo com arquivos de imagem disponíveis. Escopo estratégico R10p-01 intacto.

Atualização do acervo: 429 arquivos de imagem históricos (428 cenários estimados), dos quais 275 entradas no intake e 154 no registro histórico. [Estado e pendências atualizados](docs/ACERVO_CHARTS.md). Binários ainda pendentes.

Checkpoint vigente do acervo: [434 arquivos históricos e 430 cenários estimados](docs/ACERVO_CHARTS.md). 4 BB 3-handed fechado conforme captura; HU 4 BB limp indisponível segundo relato. Registro recente 280 entradas, binários pendentes. Escopo R10p-01 intacto.
