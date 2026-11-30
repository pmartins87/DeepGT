# Changelog

## 2026-11-24 — Gate 00/01 (candidato offline)
- Baseline R10i copiado integralmente, commit ce3b096b8bceb0818c227f3fa75db8df1642436b.
- Candidato src/DeepGT.txt criado, commit bc47eec118cbf0682a80b0ea433818796ff913a5.
- Randomização por índice de decisão preflop; armazenamento único, reset, readiness e proteção contra contador regredido.
- R10i original, ranges e postflop estratégico intactos. Nenhuma chart GTO ativada; validação nativa pendente.
- Fonte de verdade e catálogo inicial instituídos.

## 2026-11-24 — lote 25 BB (rascunho)
- Reconstruídos nove históricos preflop, CSV 169 classes por nó, código isolado de 26 predicados e auditoria condicional à chegada ao nó.
- Nenhuma integração em src. Cinza não equivale a fold; revisão obrigatória para faixa estreita/ausente. Nó 5 bloqueado; nó 9 sem pai de squeeze. Gate 01 e buckets permanecem pendentes.

## 2026-11-24 — definição de buckets e esqueleto
- Decisão vinculante de 11 níveis e limites conforme PREFLOP_POLICY.md.
- Acrescentadas 61 seções isoladas a src/DeepGT.txt, sem consumidores ativos: bucket, 11 helpers, 26 charts e 23 listas. 24 testes modelados de fronteira PASS; prefixo Gate 01 intacto.
- Registry extensível, manifesto dos nove JPGs e política de ingestão publicados. Binários organizados em ZIP entregue ao usuário; upload remoto pendente. Atualização contínua de docs obrigatória.

## 2026-11-24 — painel visual permanente
- Preferência explícita do usuário registrada: sequência/Hero, árvore e matriz visual sempre disponíveis e atualizadas no GitHub.
- Registry v2, painel Markdown/Mermaid e gerador versionados; README oferece acesso direto. Sem mudança estratégica.

## 2026-11-24 — histórico parcial e segundo lote recebido
- Corrigida a interpretação de BTN fold versus BTN call diante de shove do BB; registrados 10 nós como recebidos, a extrair, com histórico visível separado do reconstruído.
- Painel e gerador atualizados para distinguir recebimento de codificação. Protocolo de conferência obrigatório. Sem alteração estratégica.

## 2026-11-24 — lote 2 codificado e acompanhamento simplificado
- Acrescentadas dez charts ao candidato offline, 38 novas seções; sem ativação e sem mudanças nas seções anteriores. CSV, predicados e manifesto publicados.
- Painel principal simplificado por solicitação do usuário: codificada, falta print, recebida ainda a codificar apenas se necessário. Ressalvas de precisão e homologação permanecem em auditoria. 19 charts codificadas de 20 cenários identificados no stack 25 BB.
- ZIP único com 19 originais e hashes conferidos preparado; transferência de JPGs ao GitHub pendente por limitação do conector.

## 2026-11-24 — lista cumulativa e revisão de decisões contraintuitivas
- Painel inicia com lista global 1–19; próximo print 20. Cenários sem fonte separados. Gerador verifica numeração sem lacunas/duplicatas.
- Política de revisão estratégica e candidato EX-001 (T3o, fonte ainda não recebida) registrados; sem alterações de ranges/código nesta etapa.

## 2026-11-24 — prints 20–39
- 20 charts acrescentadas ao candidato offline, 49 predicados e 46 listas; 1469 seções totais. Registro e painel atualizados para 39/44 cenários conhecidos, próximo print 40.
- EX-001 T3o aplicada apenas no print 31, mantendo extração bruta. Manifesto, auditoria e CSV publicados. ZIP cumulativo de originais preparado; upload remoto de JPGs pendente.

## 2026-11-24 — prints 40–42 e referência pura
- Acrescentadas três charts offline, 12 seções; painel 42/44, próximo 43. CSV, manifesto, auditoria e predicados publicados.
- Revertida EX-001 no código e no rascunho isolado; restaurada estimativa original T3o. Usuário decidiu preservar referência pura e estudar variante de realocação depois. Sem alteração postflop ou roteamento.

## 2026-11-24 — prints 43–54 e HU nativo
- Acrescentadas 12 charts, 72 seções; 1553 totais. 54/56 nós conhecidos, 44/44 de origem 3-handed, 10/12 HU nativo. Lista global e árvores separadas por origem atualizadas. CSV, manifesto e auditoria publicados. Referência pura preservada, nenhuma ativação.

## 2026-11-24 — fechamento de captura 25 BB
- Prints 55–56 incorporados ao candidato offline (4 predicados, 4 listas; 1561 seções totais). Registry v7 e painel: 56/56 nós conhecidos, 44 3-handed e 12 HU. Próximo print 57 (23 BB).
- CSV, auditoria e manifesto publicados; ZIP 56 originais local, binários remotos pendentes. Referência pura e baseline/postflop preservados; validação e integração ainda pendentes.

2026-11-24: registrada proposta de metodologia offline para variante otimizada (OPTIMIZED_PROPOSAL.md); sem mudanças de código, estratégia ou roadmap vigente.

2026-11-24: piloto 01 de otimização offline realizado, resultados/limitações documentados; nenhuma alteração de código estratégico.

2026-11-24: piloto 02 de replicação e sensibilidade raster concluído, sem promoção nem alteração de código/registry. Relatório OPTIMIZED_PILOT_02.md.

2026-11-24: estudo amplo All-in de 56 charts auditadas/30 comparadas, validação amostral de ranking multiway, sem promoção nem alteração de código. Relatório OPTIMIZED_25BB_BATCH_STUDY.md.

2026-11-25: catálogo experimental de seleção individual das 56 charts 25 BB (55 preservadas, 31 Conservadora condicional), alternativa 42 Maximin separada, manifesto e frequências publicados. Sem promoção ou mudança em src/registry. Ver OPTIMIZED_25BB_SELECTION.md.

2026-11-25: experimento MonoFixed/MonoRobust offline, auditadas 35 charts binárias e 30 comparadas numericamente. Sem alteração de charts, código ou registry. Relatório OPTIMIZED_MONOTONIC_STUDY.md.

2026-11-25: catálogo de pesquisa híbrido v0.2, 56 charts, oito modificadas experimentalmente, 16 pendente; 53.880.000 amostras novas. Manifesto/frequências versionadas, sem alteração de src ou registry.

2026-11-26: ingestão dos 56 prints de 23 BB via ZIP/RAR; mapeamento 57–112, painel regenerado e extração raster preliminar local; código preservado, revisão pendente.

## Ingestão de 20 BB — 2026-11-26
42 imagens (30 origem 3-handed e 12 HU nativo), ZIPs íntegros e hashes distintos. Conferência visual dos menus e históricos: nenhuma lacuna na árvore oferecida pelo app. 14 famílias de 25/23 BB não aplicáveis: prints de referência 7–16 (raise 8 removido no squeeze após BTN raise e SB call; novo print 119), 34–35 (raise 9 removido após limp/iso 3; novo print 137), 39–40 (raise 9 removido após open SB 3 com BTN fold; novo print 140). Numerados 113–142 3-handed e 143–154 HU, por ordem cronológica dentro de cada origem e mantendo a convenção de listar 3-handed antes de HU. Arquivos originais nas duas cargas do usuário; sem upload binário ao GitHub. Frequências individuais ainda não extraídas e código intacto. Próximo print 155, stack 17 BB.

2026-11-26: redefinido escopo de pesquisa Optimized para call terminal com frequência fixa e equity máxima; políticas anteriores arquivadas, sem alteração de código ou charts.

2026-11-26: definido critério simplificado de estudo de calls contra all-in por equity absoluta HU e frequência original; tabela de 169 classes conferida, sem alteração de código ou charts.

2026-11-26: nova especificação R10m e corte >17 BB; Stage 1 offline com 154 funções de estudo, 93 calls alvo e auditoria; sem roteamento ativo, sem mudança de Pure/registry. Captura restante não necessária para este release.

## 2026-11-26 — DeepGT, auditoria G1
Nome oficial DeepGT. Verificada integridade referencial dos 154 históricos e comparada releitura dos 22 nós não-call 25 BB com a referência Pure: 830 discrepâncias listadas (813 >1 pp e 17 células perdidas). G1 bloqueado, nenhum código estratégico modificado; relatório [auditoria G1](HIGH_STACK_GATE_G1_AUDIT.md).

2026-11-26: recuperação integral do Stage 1 e baseline R10m via blob SHA; prefixo textual exato e contagem de 1429/1273 seções confirmados. Sem mudança estratégica ou em src.

2026-11-26 — Stage 1 R1 offline: correção visual explicitamente autorizada de JTs no print 33 (60 call/40 raise), somente f$GTStudy_Action_033 alterada; overlay versionado, candidato anterior preservado e cópia remota conferida. Nenhuma promoção.

2026-11-26 — Stage 1 R2: recuperação da infraestrutura RNG já acordada e conversão das 154 charts ao formato list_ + f$chart_, restauração de referência nos 22 nós não-call de 25 BB e overlay JTs mantido. 2.419 seções únicas, modelo e verificação remota 114.406 partições PASS, sem ativação. [Relatório](DEEPGT_STAGE1_R2.md).

2026-11-26 — R3 offline: sincronização com R10m mais recente, overpair na defesa HU flop overdonk, notas upstream incorporadas. 2419 seções únicas; todo o conteúdo adicional DeepGT preservado. [Relatório](DEEPGT_STAGE1_R3.md).

2026-11-26 — DeepGT integrado: 154 rotas, 154 dispatches, 33 sizings; f$preflop conectado às charts, legado preservado; stack efetivo congelado na primeira decisão, histórico anterior armazenado. [Relatório](DEEPGT_INTEGRATED.md).

## 2026-11-26 — hotfix ASCII
Blob integrado 2b5807a787e5c642d2d549d8d519506424c10896, commit b1a7785499c67b66584edcb1efcade4d40871441. 299 caracteres Unicode em 142 linhas de comentários normalizados; nenhuma mudança executável. Repetir parser offline. Gate ASCII integral obrigatório.

## 2026-11-26 — hotfix hand$
Corrigidas 5678 expressoes de classe em 373 predicados de chart; 2661 suited e 3017 offsuit. Blob 9257350487bffd678c9db0604f03e6c8662788f2, commit 5db1e153d1c11db40ac2a95740b72ef0a0642e2d. Sem mudanca de frequencias, listas ou roteamento. Parser nativo pendente.

## Notação nativa offsuit — 2026-11-26
Revisão solicitada pelo usuário: a abreviatura existe no OH como `$XYo` (sem prefixo hand). CSymbolEngineCards::IsHand (linhas 26994–27064 do dump local) interpreta o/O como suited=2, rejeitando hole cards do mesmo naipe, e s/S como suited=1. EvaluateSymbol encaminha símbolos `$` a IsHand; o tokenizer reconhece `$` inicial como identificador. O engine hand$ é distinto e não reconhece o sufixo o como filtro de naipe. Substituídas 3017 expressões `(hand$XY && !issuited)` por `$XYo` em 300 seções de charts. Ambas são equivalentes em NLHE com cartas válidas; mantidas expressões suited e pares. Blob 10e49e9db803095e534064679ae94d76c46b8ff3, commit 1dca70781b3162ff497fec45f9dbdd0a66e2d89a. Releitura remota e transformação inversa reproduziram integralmente o blob anterior; ASCII, linhas, seções e política preservados. Parser nativo pendente; auditoria ampliada ainda não concluída.


### Auditoria de classificadores R10m (2026-11-26)
Inventário de 154 rotas concluído em [R10M_CLASSIFIER_ROUTE_AUDIT.md](R10M_CLASSIFIER_ROUTE_AUDIT.md). Não há 4-bet non-all-in nas árvores atuais; não criar classificador de 4-bet normal/over. Reuso prioritário dos classificadores R10m, preservando committed somente nos contextos originais; conflitos canônicos comprovados nos sizings de squeeze, 3-bet 9 BB e limp-reraise, além de cold 3bet sem helper direto. Over não implica all-in literal. Não alterar política, thresholds, código ou charts até resolver as incompatibilidades da matriz e aprovar a implementação. Auditoria de inventário concluída; cobertura comportamental e parser/replay pendentes. Blob executável permanece 10e49e9db803095e534064679ae94d76c46b8ff3.


### Classificação de sizings — 2026-11-27
Usuário autorizou implementação das extensões discutidas. Candidato offline `e5a02618b205f22127d356a2f1c0b235bdb44ffc`, blob `33fd5003e0a8566ab0f50c064ffdff940995c94f`. Base anterior `10e49e9db803095e534064679ae94d76c46b8ff3`. 154 rotas preservadas, 69 regras revisadas na proposta; 85 comparações de contribuições generalizadas. 15 seções novas; 3 seções antigas modificadas (f$preflop somente comentário, f$GT_ChartNode, f$GT_RoutedAction encapsulado com despacho bruto idêntico). Reuso prioritário dos critérios R10m, sem novo critério committed. Extensões Normal/Over para squeeze BTN/SB (6 BB adicionais), SB recebendo 3bet após open de origem 3H (6), limp-reraise HU (5) e 3H (6). ISO usa limite legado 2.5, sem disparar flag de consulta. BB em 3H reutiliza união MNR/MID. Cold 3bet: diferença para opener <=4 BB, extensão contextual sem helper direto; abertura histórica BTN diante do SB limitada a 2.5 BB (seis rotas ajustadas após o modelo inicial). Calls comprovados por igualdade de contribuições quando observáveis; histórico anterior mantido; aposta própria prescrita permanece exata. Over não all-in não é encaminhado automaticamente para chart de shove; fallback R10m. 4bet: identificação contextual de terceira agressão nos históricos conhecidos, all-in/non-all-in, sem limiar numérico Normal/Over não sustentado nem chart inventada; funções descritivas, sem novo despacho. 154/154 casos canônicos sem colisão e 42 exemplos de fronteira avaliados no modelo da proposta (não é parser/replay nativo). Após esse modelo: seis restrições históricas cold mais estreitas, todas preservam caso nominal; guard de legalidade conservador para os 33 nós com raise normal, todos aprovados no modelo aritmético nominal, ação inválida retorna -1/fallback sem alterar as frequências da chart. Guard não garante execução real nem substitui validação de ajuste nativo de sizing. Releitura remota e verificação estrutural efetuadas; ASCII integral, nenhum símbolo f$ novo sem definição, 2448 seções únicas. Limitações: ausência de 154 prints originais para releitura, observabilidade/histórico/caching/stack assimétrico e parser/replay nativo pendentes; testes abrangentes de transições após alteração e limites ainda necessários; sem homologação para jogo real. Proposta intermediária em [R10M_CLASSIFIER_PATCH_REVIEW.md](R10M_CLASSIFIER_PATCH_REVIEW.md), superada pelo blob acima.

## 2026-11-28 — autorização de migração R10o e auditoria de logs (documentação)
- Definida política alvo de herança R10o, aproximação com ante, buckets existentes e classificação reutilizada.
- Reclassificados 55 rótulos allin/fold como não comprovados, 33 aumentos de fichas no mesmo torneio; confirmados 63 snapshots iniciais zerados.
- Migração executável bloqueada pela falta da fonte R10o DOC01 exata; preservar código de 27/11, charts, registry e upstream. Ver [auditoria](R10O_MIGRATION_LOG_AUDIT_20261128.md).

## 2026-11-28 — DeepGT R10o-01 offline
- Baseline DOC01 exato congelado e overlay de 27/11 portado em arquivo separado; blob c83373d8a6f5291326c8a36511c65113a4e4065b.
- Snapshot válido após backups, não consome índice/RNG se inválido, reset startup/hand; ante admitido e adaptadores de posições/valores R10o.
- 545 listas originais e 154 charts preservados, 1284/1288 seções herdadas idênticas; testes modelados 80+48+9 PASS. Native parser/replay e cobertura integral pendentes. Nenhuma alteração OH/TM/upstream. [Relatório](DEEPGT_R10O_01.md).

## 2026-11-28 — R10p-01 offline
DeepGT R10p-01 offline, explicitly authorized 2026-11-28. Exact R10p UNIV01 base blob cf31c49c438ea65cc9381c5d232b7a5dbaf550c9, SHA256 40d66d4af707d06d7c384d5dd44e15f85f94205e68d907a2e2e0f3c58191f61f; overlay parent DeepGT R10o-01 blob c83373d8a6f5291326c8a36511c65113a4e4065b. New candidate blob e14cda316d775b536acd449ee6a0a643602dbd50, 2,161,049 bytes, 2,469 unique sections. 1,285/1,289 upstream sections identical; only notes/startup/my_turn/preflop augmented; all 1,180 overlay sections byte-identical, including 1,142 chart/list/study sections. All 545 upstream lists intact, 154 routes and dispatches, 33 normal size targets. No new undefined local references, no direct network predicates in overlay. Inherited BB/ante-history/error writes statically precede GT snapshot. Native parser/replay and measured high-stack coverage pending. Preserve all frozen parents. No live promotion.
[Relatório](DEEPGT_R10P_01.md).

## R10Q — candidato offline (2026-11-28)
R10P congelada. R10Q autorizada e criada em branch de auditoria separada: [especificação, testes e gates](DEEPGT_R10Q.md). Blob 857049402c7560909bc6dc193fc25d2a3dd96008; parent e14cda316d775b536acd449ee6a0a643602dbd50. Microbets flop/turn/river HU e 3-way, proxy HandPower k=5 e preço <=20%; nuts river com prova exata; flush/FD relativo. 3.483 verificações aritméticas e diff estático, sem homologação nativa. Não promover. Próximo gate: parser/replay offline, verificar PrWin/empates, nuts, fronteiras de preço, contribuição de flush e regressão. Roadmap anterior permanece.

## 2026-11-28 — DeepGTX independente
- Fork lógico de R10Q exato em branch deepgtx, sem alterar parent. Scaffold com oito helpers baixos e f$GT_StackBucket; 26 fronteiras modeladas PASS; 2476/2477 seções herdadas idênticas.
- Evidência raster dos 280 arquivos recentes; 12 raízes comparadas; 63 seções draft isoladas para 8 raízes, 4980 checks modelados. 4 raízes HU em revisão. Nenhuma nova rota ativa. [Escopo e gates](DEEPGTX.md).

## 2026-11-28 — DeepGTX otimização obrigatória
- Confirmados 11 buckets contínuos e método histórico para calls contra all-in, com revisão contextual e dados brutos preservados.
- 52 nós HU mapeados; 26 estudos de realocação; 10 PASS proxy, 14 revisão, dois controles 100%; novo T3o HU 4 BB bloqueado. 2028 classes draft/controle publicadas. Nenhuma mudança executável. [Relatório](DEEPGTX_OPTIMIZATION.md).

## 2026-11-28 — DeepGTX revisão integral
- Revogado gate por mão ilustrativa; método histórico aplicado uniformemente. Mapas documentais 224 3H + 52 HU, 173 calls avaliados, 29.237 classes, 56 drafts em 163 seções (56.784 checks modelados), 117 pendências. Dados completos locais; auditoria/tokens/seletores remotos. Sem mudança executável. [Relatório](DEEPGTX_OPTIMIZATION.md).

## 2026-11-28 — DeepGTX revisão geométrica V2
- Reprocessadas 280 imagens, paleta antiga e geometria inline corrigidas com evidência; 173 calls e 103 outros nós avaliados. 135 matrizes V2, 141 lacunas. 418 seções isoladas, 105.951 checks modelados, nenhuma mudança executável. [Relatório](DEEPGTX_GEOMETRY_V2.md).

## 2026-11-28 — DeepGTX primeira implementação integrada
- Aproveitados todos os dados já disponíveis; 276 rotas e seletores baixos adicionados, 154 altos preservados. 430 rotas, 11 buckets, 3.338 seções. 135 matrizes estáveis preliminarmente, 137 provisórias, 4 sem suporte.
- Ordem de trabalho revisada por instrução explícita: implementação primeiro, revisão posterior e correções pontuais. Nome único DeepGTX. [Relatório](DEEPGTX_IMPLEMENTATION.md).

## 2026-11-29 — DeepGTX X4-01 (somente offline)
- Corrigido despacho dos nós baixos para check quando o seletor retorna fold sem preço a pagar; nove rotas afetadas no modelo. Sem alteração de matrizes, postflop, R10Q ou charts altas.
- Código: `217f337c0f96373438eb1911f47f87b336a31e10`, blob `9ee1ec9d24bdf169abf4e4f5b4aa8bbce612b280`. [Evidência e limitações](DEEPGTX_IMPLEMENTATION.md).

### DeepGTX — X4-02 (2026-11-29)
Inventário de sizing concluído: 61/276 rotas baixas com igualdade numérica de contribuição adversária, 72 com igualdade própria (11 em ambas). Diff R10Q confirmado: 2472/2477 seções intactas, 5 modificadas, 861 novas, nenhuma removida; 26/26 fronteiras modeladas, ASCII. Código permanece no blob `9ee1ec9d24bdf169abf4e4f5b4aa8bbce612b280`. Próximo subgate: revisão localizada por família de sizing/histórico, sem generalização indiscriminada; gates nativos e X5 pendentes. [Evidência](DEEPGTX_IMPLEMENTATION.md).

### DeepGTX — X4-03 (2026-11-29)
Revisão localizada de classificadores concluída no modelo: 67 guardas alteradas apenas em f$GTX_LowChartNode; seis novos históricos sem homólogo alto permanecem exatos. Candidato offline blob `0cc568f0e5d5904863529e1ee07d3d55626b40f2`; 276 estados canônicos, 284 perturbações e 201 controles de histórico, sem colisão no modelo. Preservados R10Q, charts, ações e postflop. X4-04 assimetria/ante; parser/replay nativo pendente. [Evidência](DEEPGTX_IMPLEMENTATION.md).

### DeepGTX — X4-04 (2026-11-29)
Auditoria estática de stack/ante concluída: 276 estados nominais, 1552 perturbações assimétricas, 552 variantes de ante; 111 falhas no limiar de shove e 70 calls parciais fora da igualdade no modelo. Preservar ES/snapshot e ante aproximado autorizados, sem relaxar histórico ou criar charts de potes laterais. Código permanece `0cc568f0e5d5904863529e1ee07d3d55626b40f2`; validação nativa pendente. X4-05 histórico, contadores e RNG. [Evidência](DEEPGTX_IMPLEMENTATION.md).

### DeepGTX — X4-05 (2026-11-29)
Auditoria estática de histórico/RNG: 430 rotas, zero incompatibilidade estrutural de predecessor; 276 seletores baixos com readiness e sem sorteio direto. 5057 casos de bookkeeping modelados sem falha nas asserções. Sem mudança de código (`0cc568f0e5d5904863529e1ee07d3d55626b40f2`); confirmação de ação, cache e ciclo nativo ainda não demonstrados. Próximo X4-06 ranges/frequências. [Evidência](DEEPGTX_IMPLEMENTATION.md).


## R10r - checkpoint offline (2026-11-30)

[Audit and gates](https://github.com/pmartins87/DeepGT/blob/audit/deepgtx-r10r-20261130/docs/R10R_20261130.md) | [DeepGTX R10r candidate](https://github.com/pmartins87/DeepGT/blob/audit/deepgtx-r10r-20261130/src/DeepGTX_R10r.txt). Bounded source-gap TP defense, nominal partial-BB proof, first-action chart snapshot guard. Original ranges, chart frequencies and 50% commitment preserved. 3174 expression-model checks passed; native offline parser/replay and bounded regression pending. No live promotion.


## R10r - complementary checkpoint (2026-11-30)

[Current audit](https://github.com/pmartins87/DeepGT/blob/audit/deepgtx-r10r-20261130/docs/R10R_20261130.md) | [Current candidate](https://github.com/pmartins87/DeepGT/blob/audit/deepgtx-r10r-20261130/src/DeepGTX_R10r.txt). Same R10r filename; current SHA256 `dd8c91ef84506620be40300f459deb160f3f491ffc7d63fba4256f1a87829c16`, blob `29dc8889e038c957642cf72254603e5c8d874982`; prior bytes preserved in Git history. Microbet readiness sum tolerance 0.995..1.005; existing score/20% cap unchanged. 3wBBvSB source-gap TP call/call on no-completion rivers, including lower paired card: call up to 100%; explicit source paths and prior AQ/AK preserved. 3658 expression-model checks PASS, native offline load/replay J8/Q7 and prior fixtures pending. No promotion or commitment change.
