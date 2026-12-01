# Status DeepGT — 2026-11-24

- Gate 00: PASS, baseline copiado de R10i upstream; blob confirmado 5e9b732723f94c88f645c21fbe63c188ec850f5a.
- Gate 01: implementação estática entregue em src/DeepGT.txt, commit bc47eec118cbf0682a80b0ea433818796ff913a5, blob 319a8cf7e0fbd13e5456331fbb6ef59ae2626e7e.
- 1.268 das 1.271 seções originais idênticas; 3 modificadas (notes, startup, my_turn), 4 adicionadas (handreset, GT_DecisionIndex, GT_RandomReady, GT_Random). Zero ranges e zero funções estratégicas postflop alteradas.
- Verificação da cópia remota e modelo em JavaScript: 1.282/1.282 asserts PASS, incluindo 1.268 comparações de seção e 10 transições determinísticas; não representam execução nativa ou mãos simuladas.
- Nenhuma chart GTO ativa. BTN 25 catalogada como preliminar; frequências e buckets ainda requerem revisão.
- R10i upstream é candidato com teste nativo pendente; R10h é baseline operacional upstream segundo a auditoria R10I-OWN-02. DeepGT não foi promovido.
- Próximo passo: executar teste offline do Gate 01 e registrar logs. Depois receber grade de stacks e avançar para Gate 02. Ver docs/GATE_01_RNG.md.

## Lote de nove charts 25 BB (rascunho, sem ativação)
- Dados e 26 predicados isolados publicados em charts/draft_25bb/. 1521 células, 888 com ação estimada, 633 sem ação atribuída, 89688 verificações de partição PASS (modelo, não nativo).
- Catálogo e auditoria: docs/CHARTS_CATALOG.md e docs/AUDIT_25BB_DRAFT.md. Nó 5 bloqueado por desvio de 3,154 p.p.; nó 8 com seis classes de reach pai sem leitura; nó 9 sem chart pai de squeeze. Nenhum resultado foi forçado a coincidir com a legenda.
- src/DeepGT.txt e baseline permanecem intactos. Gate 01 nativo continua pendente; grade de stacks e definição de buckets pendentes. Receber BB vs BTN open + SB call e detalhes numéricos dos casos em revisão. Não ativar predicados nesta fase.

## Checkpoint atual — buckets e esqueleto (substitui pendências antigas de grade e código intacto)
- Grade definida: 25, 23, 20, 17, 15, 12, 10, 8, 6, 4, 2; política em PREFLOP_POLICY.md. Implementados 12 helpers (bucket + 11 predicados), sem consumidores ativos. Stack efetivo R10i é provisório até verificar geometria inicial/assimétrica e histórico.
- src/DeepGT.txt atualizado: commit d6acb112e1c6b1f5861ef2008e87e49208e82168, blob be9bb3963f14824baedf3be4c8273165b31fc0f3. Prefixo inteiro anterior preservado; 1275 -> 1336 seções, 61 novas (12 stack, 26 chart, 23 listas), zero colisões; 24 verificações modeladas de buckets PASS. Nenhuma chart conectada ao roteamento. Nó 5 permanece bloqueado, demais rascunhos não homologados.
- Registry charts/PREFLOP_REGISTRY.json criado; receber demais prints, não preencher nós ausentes artificialmente. Grade resolvida, mas ainda faltam fontes, gates de seleção por nó e RNG nativo. Status de código não significa estratégia GTO ativa.
- Nove JPG originais organizados em pacote ZIP local (entregue ao usuário), paths e SHA256 publicados em sources/25bb/manifest.csv. Upload binário ao GitHub ainda não realizado; pendente ação do usuário, pois conector não recebe bytes dos anexos. Verificar SHA256 após upload. Repositório é público: confirmar que compartilhar originais do aplicativo é autorizado.

## Painel visual permanente
- Registry v2 com metadados de história por stack e relação pai/aresta para dez nós conhecidos a 25 BB. Painel em docs/PREFLOP_DASHBOARD.md: 9 recebidos de 10 identificados nesse stack (6 revisão normal, 2 revisão especial, 1 bloqueado, 1 pendente). Zero homologados/ativos. Não representa cobertura total da árvore.
- Gerador em tools/render_preflop_dashboard.cjs; atualização obrigatória a cada lote. Nenhuma alteração em src, ranges, gates ou baseline neste checkpoint.

## Checkpoint — segundo lote de 25 BB e correção de histórico
- 10 prints adicionais registrados, nós 10–19, com frequências da legenda, trecho visível, pai proposto e prefixo reconstruído a conferir. Não houve extração por mão nem alteração de src neste checkpoint. Os originais binários desse lote ainda não foram arquivados remotamente.
- Correção confirmada pelo usuário: BB shove → BTN fold → SB: fold 79,39%, call 20,61%; BB shove → BTN call → SB: fold 96,58%, call 3,41%. São nós distintos, sem contradição.
- Painel v3: 19 charts recebidas em 20 cenários identificados a 25 BB; 10 a extrair (azul), 6 codificadas em revisão normal, 2 revisão especial, 1 bloqueada, 1 sem print (pai BB vs BTN + SB). Zero homologadas/ativas. Prefixos ocultos não confirmados pelo print isolado; revisar antes de codificar. Não representa toda a árvore.

## Checkpoint atual — 19 charts codificadas; painel simplificado
- 10 charts do lote 2 extraídas (1.690 classes; 404 com reach visível), acrescentadas ao src/DeepGT.txt como 21 predicados e 17 listas, 38 novas seções (1.336 → 1.374); prefixo anterior intacto; 40.804 verificações modeladas de partição passaram. Commit 25a8429153abf61c8b2de6477a0c5de3a0304b86; blob 2e5e62d2d12417d867b16dc7488037e61b3f9fbc. Nenhum consumidor ativo, nenhuma alteração postflop.
- 25 BB: 19 charts codificadas de 20 cenários identificados, 0 recebidas a codificar. Falta a chart pai BB vs BTN raise 2 + SB call. Isso não significa cobertura total da árvore. Os históricos do lote 2 foram reconstruídos a partir dos pais e dos blocos visíveis; ainda devem ser conferidos antes de ativar.
- Detalhes de precisão (incluindo nó 5 do lote 1, resíduos 0,15% e 0,03% nos nós 12/14) ficam na auditoria, não são tarefas delegadas ao usuário. Gate 01 nativo e validação de integração seguem pendentes. O painel simplificado contabiliza código escrito, não homologação.
- 19 JPG originais organizados em ZIP único, hashes locais conferidos 19/19; manifestos de ambos lotes no GitHub. Upload dos binários ao GitHub continua não realizado pelo limite do conector. Não pedir reenvio das imagens existentes. Arquivo principal, CSVs, painel e documentação estão no GitHub.

## Checkpoint — lista contínua e revisão estratégica
- Painel e gerador atualizados: lista global 1–19 no topo, próximo print 20; cenários sem print separados. Nenhum print novo recebido neste checkpoint. Código e baseline não modificados.
- Política de revisão estratégica criada (STRATEGIC_REVIEW.md). Exemplo T3o em BB contra BTN open shove 25 e SB call registrado como candidato EX-001, fonte ainda não recebida. Não confundir com nó 16. Não afirmar EV sem ranges/premissas nem aplicar ajuste a outros nós. As 19 charts continuam como referência extraída em rascunho offline.

## Checkpoint atual — prints 20–39, 25 BB
- 39 charts codificadas em rascunho de 44 nós conhecidos; nenhuma recebida sem codificação. Último print 39, próximo 40. Cinco lacunas: BTN R2/SB call/BB; BTN fold/SB open; BTN fold/SB shove/BB; BTN fold/SB R3/BB shove/SB; BTN fold/SB R3/BB R9/SB shove/BB.
- src/DeepGT.txt atualizado no commit 087b8ca4f02080bc0d333a30980efce02c261c5c, blob 3712a1dfbcd850b80c09dea417c5cd477768c2e5. 95 novas seções (49 charts, 46 listas), 1374 → 1469, prefixo anterior íntegro. 3380 classes extraídas, 2279 visíveis, 230179 verificações de partição em modelo PASS. Nenhum consumidor ativo; zero alteração postflop ou baseline.
- EX-001 implementada no rascunho do print 31: T3o fold 100%, source CSV preserva estimativa 69% fold / 31% call. Não afirmar EV exata sem ranges. Nós 32 e 35 têm divergência raster elevada; detalhes em auditoria. Outras decisões contraintuitivas requerem análise antes da ativação.
- Originais 1–39 em ZIP local, manifestos no GitHub; binários remotos continuam pendentes. Gates nativos e integração não concluídos.

## Checkpoint atual — prints 40–42 e referência pura
- 42 charts codificadas de 44 cenários conhecidos a 25 BB; último print 42, próximo 43. Faltam somente dois nós conhecidos: BTN raise 2 → SB call → BB age; BTN fold → SB age. Confirmar cobertura do aplicativo antes de avançar a 23 BB.
- src/DeepGT.txt commit d20c72e073284c49ad27832fca1529d3375ce6a4, blob 423ab386822dac07fa04dfd12a95429ea8e50557: 12 seções novas (6 predicados, 6 listas), 1481 totais; 507 classes, 306 visíveis, 30906 testes de partição modelados. Sem consumidores ativos, sem mudança postflop. EX-001 revertida: T3o 69/31 estimado restaurado em src e predicados isolados. Variante ajustada não criada.
- Desvios estimados de call nos prints 40/41/42: 1,167/0,391/0,043 p.p. (fonte raster, não homologada). Originais organizados em ZIP local e manifesto publicado; JPGs no GitHub ainda pendentes.

## Checkpoint atual — prints 43–54, 25 BB
- 54 charts codificadas em rascunho de 56 nós conhecidos. 3-handed de origem: 44/44 (prints 43/44 incorporados neste ciclo); HU nativo: 10/12 (45–54). Último print 54, próximo 55. Faltam HU SB R2 → BB shove → SB e HU SB open shove → BB. Confirmar cobertura antes de passar a 23 BB.
- src commit 04eb2ba9d1c02a369b4e57e19e5c022aabca3229, blob d9ead2a3237d26b31eb8655a7ee9d9f2d07b3412: 72 seções novas (38 charts, 34 listas), 1481 → 1553, prefixo íntegro. 2028 células, 1631 visíveis, 164731 testes modelados de partição PASS. Sem consumidores ativos, alteração estratégica ou postflop. Referência pura mantida.
- Print 49: desvio agregado de 11,457 p.p. por reach fino/estimativa raster, necessita revisão técnica antes de validação. Print 47: legenda de shove truncada, valor exato não registrado. Outros desvios registrados na auditoria. ZIP 54 originais organizado localmente, manifesto novo publicado; binários remotos pendentes.

## Checkpoint atual — fechamento da captura 25 BB (prints 55–56)
- 56/56 nós identificados com charts codificadas em rascunho offline: 44 de origem 3-handed, 12 HU nativo. Sem nós conhecidos sem print a 25 BB. Próximo print global 57, stack 23 BB. Cobertura de captura não equivale a validação nativa nem prova de cobertura de árvores alternativas.
- src/DeepGT.txt commit 3fb8266bc787013fafd1e83c644fa754ff86efc7, blob 0ba9bb04669e866a15f9723c25083a1da952af15: 1553 → 1561 seções, 4 listas e 4 predicados novos; prefixo intacto. 338 classes, 301 com reach resolvido; 30401 testes modelados de partição PASS. Nenhum consumidor ativo; referência pura e postflop preservados.
- Estimativa call: print 55 24,664% vs 24,70%; print 56 20,617% vs 20,79%. Faixas finas não resolvidas continuam sem atribuição. Ressalvas anteriores (inclusive prints 5 e 49) e gates nativos continuam pendentes. ZIP cumulativo de 56 JPGs íntegro localmente; manifestos remotos, binários JPG remotos pendentes.

## Piloto experimental Optimized 01
Print 55 HU: tabela HU completa conferida, cinco confrontos verificados independentemente. Pure/Fixed 24,0845% call, Flexible 31,1467%; ganho nominal Fixed +0,002563 BB, Flexible +0,024909 BB por chegada. Contra modelo tight ambas perdem. Gate de promoção não atingido: divergência de reconstrução, falta avaliação independente real. Ver OPTIMIZED_PILOT_01.md. Sem alteração de src ou cobertura; 56 prints, próximo 57 (23 BB).

## Piloto Optimized 02 — encerrado sem promoção
Print 55 reproduzido; print 54 replicado. Segunda extração altera significativamente os ganhos: 55 Fixed +0,000100 e Flexible +0,000106 BB/chegada nominal, 54 ambos ~0. Divergências de call vs legenda >0,5 pp permanecem. Sem validação independente real ou resposta adaptativa. Uma rodada corretiva executada; não promover. Ver OPTIMIZED_PILOT_02.md. src/registry intactos; captura 23 BB pode prosseguir, print 57.

## Estudo amplo All-in 25 BB
56 fontes auditadas; 35 candidatas binárias, 30 comparações diagnósticas (25 origem 3-handed, 5 HU), 5 sem reach nominal identificável, 21 mistas preservadas. 40.632.000 amostras MC, ranking 300.000 testes independentes iguais. 13 dos 25 nós 3-handed passam gate preliminar local, nenhum ganho com IC positivo em todos os modelos retidos; nenhum HU passa nas duas leituras. Sem promoção. Ver OPTIMIZED_25BB_BATCH_STUDY.md. src/registry preservados; próximo print 57.

## Seleção experimental Optimized All-in 25 BB v0.1 — 2026-11-25
56 charts entregues individualmente: 55 fontes preservadas e 31 Conservadora condicional (não homologada), alternativa Maximin 42 separada. 21 mistas fora do escopo, 30 preservadas após comparação, 4 preservadas sem reach nominal, 1 exceção condicional. Zero promoção, zero alteração em src/registry. Ver [OPTIMIZED_25BB_SELECTION.md](OPTIMIZED_25BB_SELECTION.md). Captura 23 BB permanece a partir do print 57.

## Experimento monotônico 25 BB — 2026-11-25
35 charts auditadas estruturalmente, 70 inversões em nove; 30 nós com comparação numérica, 34 avaliações contando leituras HU. MonoFixed e MonoRobust sem inversões no suporte avaliado. MonoRobust candidata preferencial, não homologada; nenhuma chart alterada. Ver OPTIMIZED_MONOTONIC_STUDY.md.

## Catálogo híbrido v0.2 experimental (25 BB)
56 selecionadas individualmente: 8 modificadas, 48 preservadas, 16 pendente (alternativa não selecionada). 53.880.000 amostras MC novas; 66/70 inversões nas famílias auditadas eliminadas. 42 inclui reparo JTo com nova amostra. 31 Conservadora revisada TT+/AK. Nenhuma promoção; perdas em alguns modelos e ranges hipotéticos explicitados. [OPTIMIZED_HYBRID_25BB_V02.md](OPTIMIZED_HYBRID_25BB_V02.md). Pure intacto.

## Ingestão de 23 BB — 2026-11-26
56/56 imagens recebidas e mapeadas (57–100 origem 3-handed; 101–112 HU nativo); sem duplicata binária. Extração raster preliminar local 9464 células; 20 divergências >0,5 pp, legenda 103 truncada. Ainda não codificadas nem homologadas. Registry/painel atualizados. Ver [INGEST_23BB.md](INGEST_23BB.md). Próximo print novo 113 (20 BB).

## Ingestão de 20 BB — 2026-11-26
42 imagens (30 origem 3-handed e 12 HU nativo), ZIPs íntegros e hashes distintos. Conferência visual dos menus e históricos: nenhuma lacuna na árvore oferecida pelo app. 14 famílias de 25/23 BB não aplicáveis: prints de referência 7–16 (raise 8 removido no squeeze após BTN raise e SB call; novo print 119), 34–35 (raise 9 removido após limp/iso 3; novo print 137), 39–40 (raise 9 removido após open SB 3 com BTN fold; novo print 140). Numerados 113–142 3-handed e 143–154 HU, por ordem cronológica dentro de cada origem e mantendo a convenção de listar 3-handed antes de HU. Arquivos originais nas duas cargas do usuário; sem upload binário ao GitHub. Frequências individuais ainda não extraídas e código intacto. Próximo print 155, stack 17 BB.

## Escopo Optimized redefinido (2026-11-26)
Somente call terminal contra all-in, frequência agregada fixa, maximização de equity contextual; demais decisões Pure. Catálogos experimentais anteriores preservados como histórico, não conformes automaticamente à nova regra. Implementação pendente; sem alteração de src/registry. Próximo print 155 (17 BB).

Escopo Optimized corrigido: calls contra all-in terminais e não terminais são candidatos; critério de frequência fixa em discussão, sem garantia de inexporabilidade. Nenhuma alteração em charts/src/registry. Próximo print 155.

Optimized: critério experimental simplificado de ranking por equity absoluta HU da tabela local, frequência fixa nas respostas de call a all-in, sem hipóteses específicas de ranges adversários. 169 classes e 1.624.350 pares conferidos para calcular médias. Sem mudança de charts/src/registry; próximo print 155.

## R10m high-stack Stage 1 (2026-11-26)
R10m cd9a6d7eb8e85f6e27c355be6e640f5a39f89be8 + 154 funções isoladas (1429 seções totais), 93 calls candidatos, 92 mudanças no modelo proxy. 113820 verificações modeladas; sem roteamento ativo. Próximo gate: integração de estado/sizing e validação nativa. Captura <=17 BB desnecessária neste release. src/DeepGT.txt e registry Pure anteriores intactos. Ver R10M_HIGH_STACK_STAGE1.md.

## DeepGT — G1 auditoria de paridade (2026-11-26)
G1 BLOQUEADO: 154/154 históricos com pai válido ou raiz, 0 duplicatas, 169 tokens por print; 9.766 células sem decisão. Nos 22 nós não-call de 25 BB, 2.966 células comparáveis, 813 divergências >1 pp, 60 >5 pp, 2 >20 pp e 17 anteriormente resolvidas agora ausentes. Stage 1 e Pure preservados. Próxima ação: restaurar paridade de referência Pure nos nós não-call, verificar fontes 23/20, recuperar candidato integral (conector retornou vazio). Sem validação nativa ou roteamento ativo. Ver [auditoria G1](HIGH_STACK_GATE_G1_AUDIT.md).

Atualização: acesso ao Stage 1 e ao R10m recuperado via blob SHA; prefixo textual integral idêntico e 1429 seções únicas confirmados. Upload do código dispensado; G1 continua pendente de reconciliação das leituras.

## DeepGT Stage 1 R1 — correção pontual autorizada
Print 33 (25 BB, 3wSBvBB_ISO3), JTs: 60% call, 40% raise, 0% fold/shove por leitura visual do usuário. Aplicado em src/DeepGT_STAGE1_R1_OFFLINE.txt, blob 593fb21b34b5b24c96c54ac8aa62fc3acc923ea9; overlay charts/optimized_high_stack/manual_overrides.csv. Cópia remota conferida integralmente contra patch esperado de uma única regra; Stage 1 congelado. G1 permanece aberto para outras divergências; RNG de estudo fixo, nenhuma ativação.

## DeepGT Stage 1 R2 (2026-11-26)
154 charts convertidas para list_ e f$chart_ conforme acordo, RNG anterior reincorporado ao R10m, placeholder 0.5 removido. 22 nós não-call 25 BB reconciliados, 17 células recuperadas, correção 33/JTs preservada. 2.419 seções, 1.271/1.273 blocos R10m intactos, dois callbacks alterados exclusivamente para RNG. 114.406 partições verificadas no texto remoto, 10 transições RNG modeladas PASS. 9.749 indeterminadas; 39 não-call 23/20 estimativas não homologadas. R2 offline apenas, sem roteamento. Ver [relatório](DEEPGT_STAGE1_R2.md). Próximo: parser nativo offline e G2/G3.

## Stage 1 R3 — 2026-11-26
Sincronizado com R10m blob 144f67309950b38e0dfea81892fecc75bad76b6c; somente notes e f$move_Call_vs_Over_Donk alteradas, todas as charts/RNG preservados. Ver [R3](DEEPGT_STAGE1_R3.md). Roteamento e validações nativas ainda pendentes.

## DeepGT integrado — 2026-11-26
Roteamento das 154 charts conectado a f$preflop; 33 sizings normais derivados dos históricos; RNG e frequências preservados. 2.433 seções, 154 casos canônicos, 9 limites, 350 mutações em modelo PASS; conferência remota concluída. Parser/replay nativo não realizado. Fora da árvore/indeterminado: R10m. Ver [relatório integrado](DEEPGT_INTEGRATED.md).

## Hotfix ASCII — 2026-11-26
Teste nativo do usuário BLOQUEADO: Illegal character em linha 26154, comentário do print 57 (f$GTStudy_Action_056). Causa confirmada no código OH local: CTokenizer::SkipNextCharacter valida isascii inclusive em SkipToEndOfLine. Blob anterior 769802ae5b635bfe9178ddd9a69997bb86259e0b continha 299 caracteres não ASCII (12 ã e 287 setas Unicode) em 142 linhas, todos em comentários. Hotfix b1a7785499c67b66584edcb1efcade4d40871441, blob 2b5807a787e5c642d2d549d8d519506424c10896 no mesmo caminho integrado; somente comentários transliterados (a e ->), 34545 linhas e 2433 seções preservadas, conteúdo executável idêntico, zero caracteres não ASCII e zero controles inválidos. Blob remoto relido e igual ao resultado esperado. Parser nativo ainda não reexecutado. Novo gate obrigatório: verificar ASCII integral e ausência de controles inválidos em cada entrega OH/PPL, inclusive comentários, antes de publicar; manter gates de parser/replay offline.

## Hotfix de sintaxe hand$ — 2026-11-26
Segundo carregamento nativo do usuário bloqueado por hand$A8s (linha 31034, f$chart_3wBBvBTN_Open2_SBCall_Call_20). Fonte local OH: CSymbolEngineOpenPPLHandAndBoardExpression::CheckForProbablyMistakenSpadesInsteadOfSuited rejeita sufixo s ambiguo; EvaluateSymbol reconhece suited e IsCardSuitCharacter aceita apenas c/d/h/s, logo o nao representa offsuit. CSymbolEngineCards fornece issuited. Corrigidas 2661 referencias hand$XYs para hand$XYsuited e 3017 hand$XYo para (hand$XY && !issuited), exclusivamente em 373 secoes f$chart_. Pares, listas, limiares RNG, roteamento e sizing preservados. Transformacao inversa reproduziu integralmente o blob anterior, 2433 secoes e 34545 linhas preservadas; ASCII integral e zero abreviaturas ambiguas remanescentes. Blob remoto 9257350487bffd678c9db0604f03e6c8662788f2 relido e comparado por secao, sem divergencias do patch esperado. Commit 5db1e153d1c11db40ac2a95740b72ef0a0642e2d. Modelo independente de classes 169 x 1326 combinacoes = 224094 verificacoes, zero divergencias; nao equivale ao parser nativo. Gate de sintaxe/semantica fonte-first obrigatorio antes da entrega; parser e replay nativos ainda pendentes. Nao promover para jogo real.

## Notação nativa offsuit — 2026-11-26
Revisão solicitada pelo usuário: a abreviatura existe no OH como `$XYo` (sem prefixo hand). CSymbolEngineCards::IsHand (linhas 26994–27064 do dump local) interpreta o/O como suited=2, rejeitando hole cards do mesmo naipe, e s/S como suited=1. EvaluateSymbol encaminha símbolos `$` a IsHand; o tokenizer reconhece `$` inicial como identificador. O engine hand$ é distinto e não reconhece o sufixo o como filtro de naipe. Substituídas 3017 expressões `(hand$XY && !issuited)` por `$XYo` em 300 seções de charts. Ambas são equivalentes em NLHE com cartas válidas; mantidas expressões suited e pares. Blob 10e49e9db803095e534064679ae94d76c46b8ff3, commit 1dca70781b3162ff497fec45f9dbdd0a66e2d89a. Releitura remota e transformação inversa reproduziram integralmente o blob anterior; ASCII, linhas, seções e política preservados. Parser nativo pendente; auditoria ampliada ainda não concluída.


### Auditoria de classificadores R10m (2026-11-26)
Inventário de 154 rotas concluído em [R10M_CLASSIFIER_ROUTE_AUDIT.md](R10M_CLASSIFIER_ROUTE_AUDIT.md). Não há 4-bet non-all-in nas árvores atuais; não criar classificador de 4-bet normal/over. Reuso prioritário dos classificadores R10m, preservando committed somente nos contextos originais; conflitos canônicos comprovados nos sizings de squeeze, 3-bet 9 BB e limp-reraise, além de cold 3bet sem helper direto. Over não implica all-in literal. Não alterar política, thresholds, código ou charts até resolver as incompatibilidades da matriz e aprovar a implementação. Auditoria de inventário concluída; cobertura comportamental e parser/replay pendentes. Blob executável permanece 10e49e9db803095e534064679ae94d76c46b8ff3.


### Classificação de sizings — 2026-11-27
Usuário autorizou implementação das extensões discutidas. Candidato offline `e5a02618b205f22127d356a2f1c0b235bdb44ffc`, blob `33fd5003e0a8566ab0f50c064ffdff940995c94f`. Base anterior `10e49e9db803095e534064679ae94d76c46b8ff3`. 154 rotas preservadas, 69 regras revisadas na proposta; 85 comparações de contribuições generalizadas. 15 seções novas; 3 seções antigas modificadas (f$preflop somente comentário, f$GT_ChartNode, f$GT_RoutedAction encapsulado com despacho bruto idêntico). Reuso prioritário dos critérios R10m, sem novo critério committed. Extensões Normal/Over para squeeze BTN/SB (6 BB adicionais), SB recebendo 3bet após open de origem 3H (6), limp-reraise HU (5) e 3H (6). ISO usa limite legado 2.5, sem disparar flag de consulta. BB em 3H reutiliza união MNR/MID. Cold 3bet: diferença para opener <=4 BB, extensão contextual sem helper direto; abertura histórica BTN diante do SB limitada a 2.5 BB (seis rotas ajustadas após o modelo inicial). Calls comprovados por igualdade de contribuições quando observáveis; histórico anterior mantido; aposta própria prescrita permanece exata. Over não all-in não é encaminhado automaticamente para chart de shove; fallback R10m. 4bet: identificação contextual de terceira agressão nos históricos conhecidos, all-in/non-all-in, sem limiar numérico Normal/Over não sustentado nem chart inventada; funções descritivas, sem novo despacho. 154/154 casos canônicos sem colisão e 42 exemplos de fronteira avaliados no modelo da proposta (não é parser/replay nativo). Após esse modelo: seis restrições históricas cold mais estreitas, todas preservam caso nominal; guard de legalidade conservador para os 33 nós com raise normal, todos aprovados no modelo aritmético nominal, ação inválida retorna -1/fallback sem alterar as frequências da chart. Guard não garante execução real nem substitui validação de ajuste nativo de sizing. Releitura remota e verificação estrutural efetuadas; ASCII integral, nenhum símbolo f$ novo sem definição, 2448 seções únicas. Limitações: ausência de 154 prints originais para releitura, observabilidade/histórico/caching/stack assimétrico e parser/replay nativo pendentes; testes abrangentes de transições após alteração e limites ainda necessários; sem homologação para jogo real. Proposta intermediária em [R10M_CLASSIFIER_PATCH_REVIEW.md](R10M_CLASSIFIER_PATCH_REVIEW.md), superada pelo blob acima.

### 2026-11-28 — migração R10o autorizada; fonte bloqueante
[Auditoria de logs e especificação](R10O_MIGRATION_LOG_AUDIT_20261128.md). Revalidados 55 allin/fold, todos F...A e preço igual ao saldo; 33 próximo registro no mesmo torneio com aumento de fichas (26 um reset; 7 múltiplos), 22 torneio diferente. Nos oito GTO, cinco com forte evidência contrária ao fold e três inconclusivos. 63 snapshots de stack inicial zero com índice/RNG e geometria válidos; não provar erro global de stack. Candidato executável permanece blob 33fd5003e0a8566ab0f50c064ffdff940995c94f. Upstream DOC01 hash documentado 91dca1ad11fb23bc5132fb591304dcc713974e86221040221aa2dac71051ad88, bytes não encontrados no GitHub/Library. Próximo passo: receber/verificar fonte exata R10o e portar camada, sem refazer trabalho de 27/11. Código, charts, registry, TM e upstream não alterados. Parser/replay nativo pendente.

### R10o-01 — candidato publicado, 2026-11-28 (supersede bloqueio DOC01)
Baseline exato 41182b9f160115fa081404619f78b95a465cce30; candidato c83373d8a6f5291326c8a36511c65113a4e4065b, 2.158.298 bytes, 2468 seções. 1284/1288 seções herdadas idênticas; 545 listas originais e 1142 seções importadas de chart/list/study intactas; 154 rotas/dispatches, 33 sizings. Snapshot inicial protegido, ante admitido e cinco adaptadores mecânicos de posições/valores. Modelos 80+48+9 PASS, sem prova nativa. R10m anterior congelado. Cobertura 100% não demonstrada; OH/TM não alterados. [Relatório](DEEPGT_R10O_01.md) e [candidato](../src/DeepGT_R10o_01_OFFLINE.txt). Próximo: parser/replay offline e diagnóstico de fallback por motivo.

### Upstream R10p UNIV01 — 2026-11-28
Candidato offline upstream publicado, blob cf31c49c438ea65cc9381c5d232b7a5dbaf550c9, SHA256 40d66d4af707d06d7c384d5dd44e15f85f94205e68d907a2e2e0f3c58191f61f. Correções técnicas portáveis; 14.292 testes de expressão e 4.136 comparações de posição iPoker sem divergência; parser/replay pendente. [Auditoria](https://github.com/pmartins87/DeepCrusher/blob/audit/r10o-offline-20261127/docs/audits/R10P_UNIV01_20261128.md). DeepGT R10o-01 executável permanece c83373d8a6f5291326c8a36511c65113a4e4065b, sem alteração de charts. Rebase R10p requer decisão separada e diff de herança/overlay.

### R10p-01 — candidato publicado
DeepGT R10p-01 offline, explicitly authorized 2026-11-28. Exact R10p UNIV01 base blob cf31c49c438ea65cc9381c5d232b7a5dbaf550c9, SHA256 40d66d4af707d06d7c384d5dd44e15f85f94205e68d907a2e2e0f3c58191f61f; overlay parent DeepGT R10o-01 blob c83373d8a6f5291326c8a36511c65113a4e4065b. New candidate blob e14cda316d775b536acd449ee6a0a643602dbd50, 2,161,049 bytes, 2,469 unique sections. 1,285/1,289 upstream sections identical; only notes/startup/my_turn/preflop augmented; all 1,180 overlay sections byte-identical, including 1,142 chart/list/study sections. All 545 upstream lists intact, 154 routes and dispatches, 33 normal size targets. No new undefined local references, no direct network predicates in overlay. Inherited BB/ante-history/error writes statically precede GT snapshot. Native parser/replay and measured high-stack coverage pending. Preserve all frozen parents. No live promotion.
[Relatório](DEEPGT_R10P_01.md).

## R10Q — candidato offline (2026-11-28)
R10P congelada. R10Q autorizada e criada em branch de auditoria separada: [especificação, testes e gates](DEEPGT_R10Q.md). Blob 857049402c7560909bc6dc193fc25d2a3dd96008; parent e14cda316d775b536acd449ee6a0a643602dbd50. Microbets flop/turn/river HU e 3-way, proxy HandPower k=5 e preço <=20%; nuts river com prova exata; flush/FD relativo. 3.483 verificações aritméticas e diff estático, sem homologação nativa. Não promover. Próximo gate: parser/replay offline, verificar PrWin/empates, nuts, fronteiras de preço, contribuição de flush e regressão. Roadmap anterior permanece.

## DeepGTX — checkpoint vigente nesta branch
[Escopo, evidência e gates](DEEPGTX.md). Parent R10Q congelado; scaffold 11 buckets, 2476/2477 seções herdadas idênticas; 154 rotas altas preservadas. 280 imagens recentes e 47320 registros de classe processados como evidência, 12 raízes comparadas, oito drafts isolados, zero novas rotas ativas. Próxima etapa: resolver mapeamento e extração dos 276 nós baixos estimados. Sem homologação.

### DeepGTX — checkpoint HU e otimização
52 histórias HU distintas, 26 calls contra all-in avaliados; 10 PASS proxy (um bloqueado T3o), 14 em revisão, 2 controles 100% sem realocação. 2028 classes em 12 casos de estudo publicados; zero rotas baixas ativas. R10Q e scaffold intactos. [Política e auditoria](DEEPGTX_OPTIMIZATION.md).

### DeepGTX — checkpoint atual de todos os buckets baixos
276 nós mapeados documentalmente; 173 calls avaliados (29.237 classes), 56 drafts (52 P, 4 E), 117 revisão (93 R, 17 U, 7 G). 163 seções de estudo, 56.784 checks modelados. Exemplo de mão não é regra; gate anterior revogado. 64 seletores draft incluindo raízes anteriores. Zero novas rotas ativas; scaffold e R10Q intactos. [Relatório vigente](DEEPGTX_OPTIMIZATION.md).

## Checkpoint vigente — revisão geométrica V2
[Relatório, dados e critérios](DEEPGTX_GEOMETRY_V2.md). Revisão delimitada concluída: 280 imagens, 276 nós, 173 calls (81 drafts) + 103 outros nós (54 drafts), total 135 matrizes V2 e 141 lacunas. 418 seções isoladas, 105.951 verificações modeladas, 18.413 células conhecidas e 4.402 desconhecidas. Não misturar automaticamente drafts antigos com V2. Encerrar revisão geral de raster; próximos gates modelo offline de roteamento/fallback e regressão, com revisão localizada somente sob evidência nova. Nenhuma rota baixa ativa. R10Q e scaffold intactos.

## DeepGTX — estado vigente
Primeira implementação integrada publicada: 430 rotas, 11 buckets, 3.338 seções, 272 novos nós com dados, 4 sem suporte. 220.927 verificações modeladas de seletores. R10Q congelado, postflop e 154 rotas altas preservados. [Relatório vigente](DEEPGTX_IMPLEMENTATION.md). Parser/replay offline e correções pontuais pendentes.

## DeepGTX — 2026-11-29 (branch deepgtx)
Código candidato offline atual: blob `9ee1ec9d24bdf169abf4e4f5b4aa8bbce612b280`, commit `217f337c0f96373438eb1911f47f87b336a31e10`. 430 rotas, 11 buckets, 3.338 seções. X4 em andamento: normalização de fold gratuito nos nós baixos corrigida, regressão modelada PASS, ainda sem parser/replay nativo. [Evidência](DEEPGTX_IMPLEMENTATION.md).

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


## DeepGTX R10S RECONCILED OFFLINE — 2026-11-30

Static candidate: [audit and gates](https://github.com/pmartins87/DeepGT/blob/audit/deepgtx-r10s-reconciled-20261130/docs/R10S_RECONCILED_20261130.md) | [executable](https://github.com/pmartins87/DeepGT/blob/audit/deepgtx-r10s-reconciled-20261130/src/DeepGTX_R10s_RECONCILED_OFFLINE.txt). SHA-256 `28b35fdd407080bf414fec0793f890b8ffcd2a28f16202017643a1a42dd9f460`, Git blob `1ced88dc873ea28d229cd4c250e616cc923ee9a8`. Rebuilt from exact R10r, separate from parallel R10S; neither prior branch nor file is replaced. 3340 -> 3345; 3330 unchanged; 1491 handlists. Approved bounded redraw, river-defense/sizing, legacy RRC+RCF and monetary-proof corrections; all handlists, commitment and chart/RNG definitions preserved. Static integration complete; native offline parser/replay and matched regression pending. Stop on unexpected deltas; no live promotion. See audit for limitations and unresolved 52 execution/log records.


## DeepGTX R10S RIVER01 — authorized offline candidate
[Audit and gates](R10S_RIVER01_20261130.md) | [Executable](https://github.com/pmartins87/DeepGT/blob/audit/deepgtx-r10s-river01-20261130/src/DeepGTX_R10s_RIVER01_OFFLINE.txt). SHA-256 `396d0002cb5e24802551491abc8e22d30278c5475e0a9f7338aeabaf521b8667`, blob `922340dc9e03e26b42f5360b1def5a40ed59efef`. Exact frozen reconciled R10S parent; one existing executable section changed, four new helpers, all lists and other CleanRiver consumers preserved. Static/model gate passed; native parser/replay, exact-history proof and existing DeepGTX independent gates pending. No EV proof or live promotion.


## DeepGTX TURN01 reconstructed offline — 2026-12-01
[Canonical cross-variant recovery audit](https://github.com/pmartins87/DeepCrusher/blob/audit/r10s-reconciled-offline-20261130/docs/audits/R10S_RECOVERY_20261201.md) | [Executable](https://github.com/pmartins87/DeepGT/blob/audit/deepgtx-r10s-turn01-reconstructed-offline-20261201/src/DeepGTX_R10s_TURN01_RECONSTRUCTED_OFFLINE.txt) | [Manifest](https://github.com/pmartins87/DeepGT/blob/audit/deepgtx-r10s-turn01-reconstructed-offline-20261201/tools/R10S_TURN01_RECONSTRUCTED_manifest.json). SHA256 `781b04c8c36948fe389431dbc80770a7f454198306f0fc09fb2821e1dfc799bb`; exact RIVER01 parent, original TURN01 not recovered, no claim of byte or full semantic equivalence. Readback verified; 1152 modeled cases and 54 negative controls pass, not native replay. All prior handlists, chart dispatch, RNG and other sections preserved. No live promotion. Mandatory durable checkpoint policy applies; canonical audit records all variants and next gates. Preserve independent lineage.


## DeepGTX R10T (Tango) — CleanRiver high-raise checkpoint — 2026-12-01

[Canonical cross-variant audit](https://github.com/pmartins87/DeepCrusher/blob/audit/r10t-offline-20261201/docs/audits/R10T_CLEANRIVER_HIGH_RAISE_20261201.md) | [R10T cumulative offline draft](https://github.com/pmartins87/DeepGT/blob/audit/deepgtx-r10t-offline-20261201/src/DeepGTX_R10t_OFFLINE_DRAFT.txt). Exact Consolidated 02A blob `718d1c55bea6016a14c8f766242f44e4e377c03d` verified unchanged; all three full blobs read, 29 uncommented references/22 consumers, ordered parity and four high-raise bodies identical. Independently reproduced redundancy of one-card threat guards (20/20 feasible Boolean tuples); five legal board/hand fixtures demonstrate that dropping the river-pair veto changes the local gate, not necessarily the final action. Four high-raise residual references structurally audited, strategic closure pending source/route evidence; no new executable modifications. Historical 5/30 decision count not inflated. Source 3wBTNvBB Q6 already has explicit earlier route, while 3wSBvBB safe-river histories require local interpretation. Preserve source-specific rules, R10S, 02A, ranges and sizing. Next: reconcile prior per-reference ledger, source-first overbet/normal-raise defenses and high-call families; return to residual high raises for scenario-specific proof. Native parser/replay and integrated regression pending, no live promotion. All independent lineages remain binding.


## DeepGTX R10T — river defense / canonical CleanRiver ledger — 2026-12-01

[Audit and exact 30-reference ledger](https://github.com/pmartins87/DeepCrusher/blob/audit/r10t-offline-20261201/docs/audits/R10T_CLEANRIVER_DEFENSE_20261201.md). R10T offline executable blob `718d1c55bea6016a14c8f766242f44e4e377c03d` unchanged, identical to 02A. Verified all six targeted references (four overbet TP and two normal-raise TP/OP) and 27 total sections across variants. 26,748 synthetic overbet geometries, 17,896 normal raise geometries, 256 abstract local gate rows; reproducible JS checks passed, not native replay/EV evidence. VeryLowSPR uses current effective pot including faced bet; can approve a 300% pot all-in with 42.86% equity required. Source 3wBTNvBB Q6 TP at >100% explicitly player-dependent; generic fallback contains no player predicate, conditional fidelity gap, readless default unspecified. Preserve six gates pending history-specific proof; no global classifier changes. Recovered exact original Consolidated 01 30 calls -> 29 current, P1-C removed, 29 other conditions identical. Ledger: 1 static correction, 4 historical candidates (not closed), 10 R10T read-only reviews (4 high raises + 6 defenses), 15 unreviewed. Prior 5/30 not verified strategic closure. Next bounded family: 9 high-call references, including HUSB ISO history; then remaining normal/legacy references. Preserve frozen parent, handlists, sizing, source-owned decisions and independent lineages. No live promotion; native parser/replay and integrated regression pending.


## DeepGTX R10T — high-call audit / roadmap — 2026-12-01

[Audit, model and updated 30-reference ledger](https://github.com/pmartins87/DeepCrusher/blob/audit/r10t-offline-20261201/docs/audits/R10T_CLEANRIVER_HIGH_CALL_20261201.md). Offline executable blob `718d1c55bea6016a14c8f766242f44e4e377c03d` unchanged. Verified nine high-call references (CR-06/07/08/13/14/19/20/25/26) and parity of 17 complete sections across variants. HUSB ISO MP turn history: paired highest board rank can make JustTopPair true without a new hole-card match; CleanRiver blocks this relative reclassification. Source reviewed specifies MP/BP ISO flop/turn, not the river threshold; no general removal justified. Rank-only restricted model: 167,310 rows; 27,486 noncompleted; 2,547 modeled promotions all paired, 849 good kicker; zero nonpaired promotions. 256 abstract gate rows, 128 high bucket; paired veto removal changes 4 ISO and 8 generic rows. No native replay or EV proof. Preserve all nine predicates and explicit source histories; no global classifier/sizing change. Ledger: 1 static correction, 4 historical TP candidates, 19 R10T structural reviews, 6 unreviewed (CR-02/03/10/16/22/30); 24/30 identified or structurally reviewed (80%), not strategic closure or overall release completion. Next: six unreviewed references plus individual review of four historical candidates; then per-ID final dispositions, bounded corrections with regressions, sizing review and integrated native offline validation. Preserve all frozen parents and independent lineages. No live promotion.
