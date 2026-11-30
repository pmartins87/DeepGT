# DeepGTX — desenvolvimento independente (28/11/2026)
**Estado vigente: candidato integrado offline (430 rotas; X4 em andamento), não homologado.** Histórico de scaffold e extração abaixo; consultar o último checkpoint e DEEPGTX_IMPLEMENTATION.md para o estado corrente.
Decisão explícita do usuário: novo nome DeepGTX, sem prefixo R10Q. Congelar R10Q integralmente; herdar postflop, preflop >17 BB (inclusive ajustes históricos), estrutura, RNG, snapshot inicial, classificadores e fallback DeepCrusher. Usar charts da fonte em todos os 11 buckets quando o nó e a célula forem válidos, com prioridade preflop GTO. "Puro" descreve prioridade de cobertura, não equilíbrio exato nem remoção dos ajustes históricos acima de 17 BB. Não alterar R10Q/main/upstream. Ambiente offline autorizado apenas.

## Base exata e scaffold
Parent commit `0a76da255b63ad184fe4eb1da14b818a1d4f6085`, blob R10Q `857049402c7560909bc6dc193fc25d2a3dd96008`. [Scaffold](../src/DeepGTX_OFFLINE.txt), blob `958df49ad6fc251ccc3093df5b44e37935f8b9d3`, commit `70bc63aeac249dd3fda0ee6c1c351f7ef0f47bf8`. Readback integral igual aos bytes construídos. 2476/2477 seções herdadas byte-idênticas; única seção modificada f$GT_StackBucket. Oito helpers novos, 2485 seções totais. Todos os callbacks, 154 rotas e frequências herdadas, RNG, snapshot, sizing e fallback permanecem idênticos. f$GT_StackBucket possui somente uma referência de uso no parent (guard de f$GT_ChartNode). Nenhum nó baixo conectado; em <=17 BB o dispatcher não encontra nó e preserva fallback. 26 testes modelados de fronteiras PASS; não é execução nativa.

| Bucket | Intervalo do stack inicial |
|---:|---|
| 25 | (23,+infinito) |
| 23 | (20,23] |
| 20 | (17,20] |
| 17 | (15,17] |
| 15 | (12,15] |
| 12 | (10,12] |
| 10 | (8,10] |
| 8 | (6,8] |
| 6 | (4,6] |
| 4 | (2,4] |
| 2 | (0,2] |

Stack <=0/inválido não é bucket; não reinterpretar como 2. Não recalcular por decisão nem mudar regra de ante/stack assimétrico do parent sem prova. O bucket 25 aberto e fronteira de 17 permanecem.

## Acervo e evidência
[Acervo](ACERVO_CHARTS.md) / [intake](../charts/INTAKE_REGISTRY_20261128.json). 154 nós altos herdados + 276 cenários baixos estimados (280 imagens incluindo quatro recapturas). Total 430 estimado. ZIP local DeepGT_acervo_consolidado_20261128.zip SHA256 5299bb313f52b60938f907be450cb30a66c82d238f3df4a99f7887a8f5205dc4. 316 arquivos da manifestação (280 imagens + 36 TXT) verificados por SHA256 e tamanho; ZIP íntegro. Extração de evidência de cor de todas as 280 imagens, 47320 classes/amostras por célula, 169 distintas por imagem; 260 geometria sem alerta preliminar, 4 revisão geométrica, 16 versões WEBP processadas (revisão). [Audit de imagens](../charts/deepgtx/raster_images_audit.csv). Área/contagens de cor não equivalem a frequências condicionais. Cinza e desconhecido separados. Dados brutos locais no pacote DeepGTX_evidencia_raster_20261128.zip, SHA256 c6beb1b22e42610169e15f4415c072ce876e886ec30bef31f6687b40ab9bae39; CSV raw SHA256 5f9b026c9ae6d432994d8aec23c18d22ddb0d12741c3e3a357f5f940c0c16690. Binários dos originais e pacote bruto ainda não publicados remotamente. Não confundir a auditoria de captura com homologação.

## Tranche inicial de extração
12 raízes de 6/8/10/12/15/17 BB (BTN/HUSB) verificadas visualmente e estimadas por largura das cores; 2028 classes, [dados](../charts/deepgtx/root_raster_draft.csv), [auditoria](../charts/deepgtx/root_audit.json). 8 raízes (BTN 6/8/10/12/15/17 e HUSB 6/8) ficaram dentro de 0,5 pp das legendas, 4 HUSB (10/12/15/17) divergiram 0,897–1,022 pp. [63 seções de rascunho isolado](../charts/deepgtx/ROOTS_DRAFT.txt) para as oito raízes, incluindo listas, predicados e despacho isolado. 4980 checks de partição modelados PASS, nenhum consumidor ativo. Não são dados exatos; largura de cores discretizada, colunas desconhecidas preservadas na fonte, distribuição preliminar normalizada apenas nas cores reconhecidas. Nenhuma frequência forçada a coincidir com legenda. Raízes 2/4 e demais nós ainda não revisados individualmente. Não preencher HU 4 após limp (fonte indisponível) com dados inventados.

## Roadmap / gates
| Gate | Estado | Saída obrigatória |
|---|---|---|
| X0 | PASS estático | Parent congelado, branch independente, high/postflop preservados, bucket modelado |
| X1 | Em progresso | Mapeamento dos 276 nós novos por origem/histórico/posição/sizing, deduplicação; 169 classes, reach e frequências condicionais, revisão de faixas incertas |
| X2 | Pendente | Gerar listas/predicados em padrão R10Q; cobertura e exclusividade por mão/RNG, sem frequência inventada |
| X3 | Pendente | Rotas baixas e sizing com provas R10Q, guards de legalidade, histórico próprio/PrevNode, preservar fallback e folds legítimos; testar vizinhos, off-tree, stacks assimétricos, ante |
| X4 | Pendente | Diff integral preservando >17 e postflop, parser/replay offline, fronteiras, transições, fallback e cobertura mensurada |
| X5 | Pendente | Consolidação documentada após gates, nenhum uso em mesas reais |

Próxima ação: corrigir extração HU 10/12/15/17 e completar mapeamento por nó dos stacks baixos; usar os originais locais disponíveis, sem pedir novo material já recebido. Não renumerar prints anteriores. O ID permanente de cada novo nó exige histórico resolvido; atualizar registry e painel gerado (não manual). Parar em divergências de fonte ou comportamento fora de escopo, não ativar chart não resolvida. Fallback: preservar código herdado para nó/célula/estado não reconhecido ou ação ilegal; não transformar fold legítimo em fallback. Nenhuma promoção.

## Checkpoint — otimização obrigatória
[Política e auditoria HU](DEEPGTX_OPTIMIZATION.md). Preservar os 11 buckets contínuos e o R10Q. 52 nós HU mapeados (53 capturas); 26 calls contra all-in avaliados, 10 PASS diagnósticos (um bloqueado por introduzir T3o), 14 em revisão, dois 100% sem realocação (um com suporte instável). Dados de 12 casos e 2028 classes publicados em rascunho. Nenhuma nova rota ativa. Gates X1/X2 continuam abertos; 224 nós 3-handed estimados a revisar.

## Checkpoint vigente — otimização integral e mapeamento completo
[Política e relatório vigentes](DEEPGTX_OPTIMIZATION.md) substituem a restrição anterior derivada de um exemplo de mão. Sem exceções por nome de mão. 224 3-handed + 52 HU mapeados documentalmente; 173 calls elegíveis avaliados em lote (29.237 classes), 52 P + 4 E drafts, 93 R + 17 U + 7 G revisão. 56 seletores isolados, 163 seções, 56.784 checks modelados. Com oito raízes anteriores, 64 drafts isolados; zero novas rotas ativas. X1 mapeamento concluído, extração incompleta; X2 parcial, X3–X5 pendentes. Uma rodada delimitada de melhoria de extração, depois marcar lacunas reais e usar fallback para dados indisponíveis. R10Q, 11 buckets e scaffold intactos.

## Checkpoint vigente — revisão geométrica V2
[Relatório, dados e critérios](DEEPGTX_GEOMETRY_V2.md). Revisão delimitada concluída: 280 imagens, 276 nós, 173 calls (81 drafts) + 103 outros nós (54 drafts), total 135 matrizes V2 e 141 lacunas. 418 seções isoladas, 105.951 verificações modeladas, 18.413 células conhecidas e 4.402 desconhecidas. Não misturar automaticamente drafts antigos com V2. Encerrar revisão geral de raster; próximos gates modelo offline de roteamento/fallback e regressão, com revisão localizada somente sob evidência nova. Nenhuma rota baixa ativa. R10Q e scaffold intactos.

## Checkpoint vigente — primeira implementação integrada
[Implementação e revisão posterior](DEEPGTX_IMPLEMENTATION.md). Decisão: implementar tudo primeiro com dados disponíveis, revisar depois e corrigir pontualmente. DeepGTX é o nome do produto, sem V2. 430 rotas (154 herdadas, 276 novas), 11 buckets, 272 novos nós com dados, 4 sem suporte. 3.338 seções; R10Q congelado, postflop e rotas superiores preservados. X0–X3 implementados estruturalmente; X4 revisão offline e X5 consolidação pendentes.

## Checkpoint vigente — revisão funcional X4-01
Primeira correção integrada publicada; nove nós com fold gratuito normalizados para check apenas no despacho dos nós baixos. 204.568 avaliações modeladas dos seletores, 918 mudanças esperadas, fallback desconhecido preservado. X4 em andamento; X5 pendente. [Relatório e blob atual](DEEPGTX_IMPLEMENTATION.md). R10Q intacto. A seção scaffold e checkpoints anteriores são históricos.

### DeepGTX — X4-02 (2026-11-29)
Inventário de sizing concluído: 61/276 rotas baixas com igualdade numérica de contribuição adversária, 72 com igualdade própria (11 em ambas). Diff R10Q confirmado: 2472/2477 seções intactas, 5 modificadas, 861 novas, nenhuma removida; 26/26 fronteiras modeladas, ASCII. Código permanece no blob `9ee1ec9d24bdf169abf4e4f5b4aa8bbce612b280`. Próximo subgate: revisão localizada por família de sizing/histórico, sem generalização indiscriminada; gates nativos e X5 pendentes. [Evidência](DEEPGTX_IMPLEMENTATION.md).

### DeepGTX — X4-03 (2026-11-29)
Revisão localizada de classificadores concluída no modelo: 67 guardas alteradas apenas em f$GTX_LowChartNode; seis novos históricos sem homólogo alto permanecem exatos. Candidato offline blob `0cc568f0e5d5904863529e1ee07d3d55626b40f2`; 276 estados canônicos, 284 perturbações e 201 controles de histórico, sem colisão no modelo. Preservados R10Q, charts, ações e postflop. X4-04 assimetria/ante; parser/replay nativo pendente. [Evidência](DEEPGTX_IMPLEMENTATION.md).

### DeepGTX — X4-04 (2026-11-29)
Auditoria estática de stack/ante concluída: 276 estados nominais, 1552 perturbações assimétricas, 552 variantes de ante; 111 falhas no limiar de shove e 70 calls parciais fora da igualdade no modelo. Preservar ES/snapshot e ante aproximado autorizados, sem relaxar histórico ou criar charts de potes laterais. Código permanece `0cc568f0e5d5904863529e1ee07d3d55626b40f2`; validação nativa pendente. X4-05 histórico, contadores e RNG. [Evidência](DEEPGTX_IMPLEMENTATION.md).

### DeepGTX — X4-05 (2026-11-29)
Auditoria estática de histórico/RNG: 430 rotas, zero incompatibilidade estrutural de predecessor; 276 seletores baixos com readiness e sem sorteio direto. 5057 casos de bookkeeping modelados sem falha nas asserções. Sem mudança de código (`0cc568f0e5d5904863529e1ee07d3d55626b40f2`); confirmação de ação, cache e ciclo nativo ainda não demonstrados. Próximo X4-06 ranges/frequências. [Evidência](DEEPGTX_IMPLEMENTATION.md).


## R10r - checkpoint offline (2026-11-30)

[Audit and gates](https://github.com/pmartins87/DeepGT/blob/audit/deepgtx-r10r-20261130/docs/R10R_20261130.md) | [DeepGTX_R10r.txt](https://github.com/pmartins87/DeepGT/blob/audit/deepgtx-r10r-20261130/src/DeepGTX_R10r.txt). User-authorized bounded river source-gap defense (AQ/AK) and nominal short-BB proof; first-action GT snapshot refresh/rejection; charts and frequencies frozen; 50% commitment unchanged. Exact supplied parent preserved; candidate SHA256 `39eddba0f4f146dba4109e8f2ac85a56d8e98b74530fae3a60c9aa56131cbef5`, blob `1dc050847c90721a30712176ac898251ef6dd976`. 3174 package expression checks PASS; no native parser/replay yet. Next gate: native offline load, targeted AQ/AK and 96s/Q6s replay, source-fold/board/price controls, RNG and historical snapshot continuity, then bounded regression. No live promotion. See audit for precise scope and limitations.


## R10r - complementary checkpoint (2026-11-30)

[Current audit](https://github.com/pmartins87/DeepGT/blob/audit/deepgtx-r10r-20261130/docs/R10R_20261130.md) | [Current candidate](https://github.com/pmartins87/DeepGT/blob/audit/deepgtx-r10r-20261130/src/DeepGTX_R10r.txt). Same R10r filename; current SHA256 `dd8c91ef84506620be40300f459deb160f3f491ffc7d63fba4256f1a87829c16`, blob `29dc8889e038c957642cf72254603e5c8d874982`; prior bytes preserved in Git history. Microbet readiness sum tolerance 0.995..1.005; existing score/20% cap unchanged. 3wBBvSB source-gap TP call/call on no-completion rivers, including lower paired card: call up to 100%; explicit source paths and prior AQ/AK preserved. 3658 expression-model checks PASS, native offline load/replay J8/Q7 and prior fixtures pending. No promotion or commitment change.
