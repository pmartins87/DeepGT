# Roadmap DeepGT
2026-11-24

| Gate | Objetivo | Estado | Critério de saída |
|---|---|---|---|
| 00 | Congelar R10i e fonte de verdade | PASS | Blob idêntico e documentação |
| 01 | RNG por decisão preflop | Implementado, validação nativa pendente | Parser sem erros; sorteio estável no mesmo índice, renovação em nova decisão, reset por mão, nenhuma regressão |
| 02 | BTN open: grade e charts | Pendente | Grade definida; política de seleção por cenário e 169 classes por nó, frequência e ownership verificadas; sizing |
| 03 | 3wSB open vs BB | Pendente | Limp/raise/shove/fold exclusivos |
| 04 | 3-handed defesa e continuations | Pendente | Cobertura por história de ações, sizing e fallback legítimo |
| 05 | HU preflop HUSB/HUBB | Pendente | Distinção HU nativo e 3w de origem, cobertura de stacks |
| 06 | Auditoria integral | Pendente | Diff postflop, regressão de nós legados, cobertura, testes nativos offline |

Gate 01 precede a ativação das charts. Pode catalogar imagens enquanto aguarda validação. Não ativar chart de 25 BB antes de confirmar topologia, prioridade e validação do RNG. Em falha, preservar baseline, corrigir apenas causa confirmada, atualizar status e repetir teste focado.

Lote 25 BB recebido: nove nós foram catalogados antecipadamente, inclusive defesa (Gate 04), sem modificar a ordem de ativação. Gate 02 depende do Gate 01 nativo, confirmação da medição de stack por cenário e revisão do nó raiz. Gate 04 exige também resolução de discrepância nó 5, reach não legível nó 8 e pai ausente nó 9. Ver AUDIT_25BB_DRAFT.md.

2026-11-24: grade confirmada pelo usuário e helpers isolados adicionados. Registro extensível de dez famílias já conhecidas × onze slots (nove rascunhos de 25 BB e um pai ausente nesse stack; outros slots MISSING, não pressupõem que a história/sizing seja legal). Arquivamento binário dos nove JPGs está pendente de upload, manifesto publicado. Ver PREFLOP_POLICY.md. Receber novos prints, atualizar código sem ativar roteamento até gates.

Acompanhamento transversal obrigatório: atualizar painel visual e registry no mesmo ciclo de cada lote; consultar docs/PREFLOP_DASHBOARD.md para identificar lacunas, sem alterar ordem ou critérios dos gates.

Segundo lote 25 BB: dez charts recebidas e registradas, extração pendente; confirmar prefixos truncados e obter chart pai BB vs BTN + SB. Não avançar gates com base apenas em recebimento. Aplicar protocolo de histórico parcial.

Checkpoint: segundo lote 25 BB codificado em rascunho, 19/20 cenários identificados. Painel simplificado; prosseguir com prints e codificação no mesmo ciclo. A chart pai BB vs BTN open + SB call segue ausente; ressalvas internas documentadas, gates de integração/validação não alterados.

Requisito transversal: aplicar revisão estratégica documentada aos nós de estudo antes da validação final, sem alterar grade, ordem de captura nem gates; preservar fonte e registrar ajustes específicos. Ver STRATEGIC_REVIEW.md. A lista contínua no painel deve orientar a próxima captura.

Checkpoint 25 BB: prints 1–39 codificados em rascunho; cinco lacunas identificadas no painel. Fechar esses ramos antes de considerar captura 25 BB concluída. Gate 01 nativo/validação de roteamento e revisão estratégica permanecem. EX-001 implementada no rascunho; não alterar grade nem postflop.

Checkpoint: 42/44 nós conhecidos a 25 BB, dois prints iniciais faltantes. Completar captura, seguir grade definida. Nova decisão: referência pura primeiro; variante ajustada posterior e separada, com critérios de comparação offline definidos antes de implementação. EX-001 revertida. Gates anteriores permanecem.

Checkpoint 25 BB: 44/44 nós conhecidos 3-handed de origem e 10/12 HU nativo codificados em rascunho. Fechar dois nós HU restantes antes de 23 BB. Preservar separação de topologia, tamanhos e referência pura; gates nativos continuam pendentes.

Checkpoint de captura 25 BB: 56/56 nós conhecidos (44 3-handed, 12 HU nativo) codificados em rascunho. Prosseguir com 23 BB a partir do print 57; não assumir que o número de nós ou os sizings de 25 BB se repetem nos demais stacks. Preservar referência pura, gates nativos e separação de origem. Fechamento de captura não autoriza ativação.

Proposta de estudo da variante otimizada documentada em OPTIMIZED_PROPOSAL.md, sem iniciar implementação nem alterar a sequência de captura ou gates. Próximo print permanece 57 (23 BB).

Piloto 01 offline autorizado e realizado; não promove variante. Ver OPTIMIZED_PILOT_01.md; revisão focada de reach e replicação print 54 recomendadas antes de expansão experimental. Roadmap principal preservado, próximo print 57.

Piloto 02 offline concluído sem promoção (OPTIMIZED_PILOT_02.md). Não ampliar a variante nesta fase; retomar quando houver dados mais precisos ou nova evidência. Prosseguir captura Pure 23 BB, print 57; gates anteriores permanecem.

Estudo All-in 25 BB autorizado e executado: OPTIMIZED_25BB_BATCH_STUDY.md. Nenhuma política promovida. Manter Pure, suspender expansão experimental até nova evidência de precisão/ranges/EV. Próximo print 57, 23 BB; gates e roadmap principal preservados.

Solicitação de fechar catálogo experimental 25 BB antes de 23 BB atendida: 56 charts selecionadas, apenas print 31 modificado condicionalmente; 42 alternativa não selecionada. Ver OPTIMIZED_25BB_SELECTION.md. Gates de promoção não alterados; próximo print 57. Nenhuma nova rodada de testes sem evidência adicional.

Experimento monotônico concluído, sem promoção (OPTIMIZED_MONOTONIC_STUDY.md). Próxima etapa de pesquisa recomendada: validação independente focada no print 42 e dados de reach dos bloqueados. Sem alteração do roadmap de captura ou código.

Esclarecimento do usuário: a entrega experimental revisada deve selecionar o método por chart, sem impor MonoRobust ou qualquer política universal. O gate comum de avaliação é mantido. Priorizar auditoria dos nós com inversões e comparação local de candidatos, distinguindo seleção exploratória e homologação independente. Catálogo histórico v0.1 e Pure preservados; próximo print 57 permanece reservado.

Entregue catálogo híbrido v0.2 de estudo (56/56, 8 modificadas; print 16 pendente), método individual, não vencedor geral. Ver OPTIMIZED_HYBRID_25BB_V02.md. Revisar pendência e diferenças entre famílias somente com evidência suficiente; não relaxar gate de promoção. Print 57/23 BB permanece reservado.

23 BB recebido em arquivos compactados e mapeado integralmente: prints 57–112. Extração preliminar local concluída; revisão e codificação pendentes, sem ativação. Próximo print de captura 113 (20 BB); manter linha Optimized separada. Ver INGEST_23BB.md.

## Ingestão de 20 BB — 2026-11-26
42 imagens (30 origem 3-handed e 12 HU nativo), ZIPs íntegros e hashes distintos. Conferência visual dos menus e históricos: nenhuma lacuna na árvore oferecida pelo app. 14 famílias de 25/23 BB não aplicáveis: prints de referência 7–16 (raise 8 removido no squeeze após BTN raise e SB call; novo print 119), 34–35 (raise 9 removido após limp/iso 3; novo print 137), 39–40 (raise 9 removido após open SB 3 com BTN fold; novo print 140). Numerados 113–142 3-handed e 143–154 HU, por ordem cronológica dentro de cada origem e mantendo a convenção de listar 3-handed antes de HU. Arquivos originais nas duas cargas do usuário; sem upload binário ao GitHub. Frequências individuais ainda não extraídas e código intacto. Próximo print 155, stack 17 BB.

Novo escopo Optimized (2026-11-26): apenas realocação de combos por equity nas respostas finais fold/call contra all-in, preservando frequência agregada da fonte. Restante Pure. Estudos anteriores arquivados; nenhuma nova chart produzida nesta decisão. Definir ranges, reach, precisão e validação antes de gerar variante; captura principal continua 17 BB, print 155. Ver OPTIMIZED_PROPOSAL.md.

Correção do escopo Optimized: incluir calls contra all-in com terceiro ainda a agir; preservar demais ações. Frequência fixa permanece hipótese de comparação, não garantia GTO; decisão de implementar critérios finais após avaliação. Captura 17 BB print 155 inalterada.

Critério simplificado definido pelo usuário: variante de estudo com frequência agregada de call original e ordenação pela equity HU contra mão uniforme derivada da tabela PreFlopEquities.zip, para calls preflop contra all-in terminais e não terminais; demais ações Pure. Sem reconstrução de ranges adversários como requisito para gerar ranking. Implementação pendente; ver OPTIMIZED_PROPOSAL.md. Captura 17 BB, print 155, inalterada.

Novo release autorizado: R10m + charts 20/23/25 acima de 17 BB; cancelar captura abaixo/igual 17 para este escopo. Stage 1 offline publicado com 154 funções de estudo e R10m integral; faltam roteamento e validação nativa. Ver R10M_HIGH_STACK_STAGE1.md. Não considerar pronto para jogo.

## DeepGT — checkpoint G1 (2026-11-26)
G1 bloqueado por divergência não autorizada entre releitura e referência Pure 25 BB, não por falta de novos prints. Fechar G1 conforme [auditoria G1](HIGH_STACK_GATE_G1_AUDIT.md) antes de liberar roteamento de estudo. G2 (bucket inicial/assimetria), G3 (história e sizing), G4 (RNG/parser/replay), G5 (paridade e overrides) seguem pendentes. Não capturar <=17 BB. Candidato e baseline congelados.

Bloqueio de acesso ao código removido: recuperar arquivos grandes pelo blob SHA quando fetch_file retornar vazio. Stage 1 e baseline comparados textualmente; G1 estratégico continua aberto.

G1: correção manual 33/JTs aplicada no Stage 1 R1 offline; restantes divergências pendentes. Não promover nem alterar estratégia dos outros nós por extrapolação.

Checkpoint R2: RNG acordado restaurado, 154 charts no padrão listas/predicados, G1 parcialmente reconciliado para 25 BB; fonte raster remanescente não homologada. G2/G3 ainda exigem stack/história/sizing, G4 parser/replay offline (modelo RNG PASS), G5 regressão. R2 sem roteamento ativo; ver [relatório R2](DEEPGT_STAGE1_R2.md). Próxima validação possível: carregar R2 offline, sem mesa, AutoPlayer desligado.

Checkpoint R3: sincronização upstream concluída (base 144f67309950b38e0dfea81892fecc75bad76b6c). Gates R2 não dispensados; próximo teste parser offline. [Relatório](DEEPGT_STAGE1_R3.md).

Checkpoint integrado: roteamento, snapshots e sizing implementados para teste autorizado; validação estática/modelada concluída nos casos registrados. G1 raster e G2/G3/G4/G5 nativos não homologados. Não reabrir definições estratégicas. Próximo: teste autorizado pelo usuário e diagnóstico de erros observados. [Relatório](DEEPGT_INTEGRATED.md).

Checkpoint parser: primeira tentativa falhou por Unicode nos comentários; hotfix ASCII publicado e verificado remotamente. G4 permanece aberto até novo carregamento nativo offline. Adotar verificação ASCII pré-publicação obrigatória conforme DIRETRIZES.md; demais gates inalterados.

Segundo checkpoint parser: sintaxe hand$ corrigida de forma global, confirmada na fonte OH e em modelo de classes. G4 permanece bloqueado ate novo carregamento nativo offline; exigir auditoria sintatica/semantica fonte-first antes de nova entrega. Demais gates preservados.

Notação offsuit nativa revisada e adotada; auditoria ampliada e parser offline permanecem pendentes. Sem mudança de política.


### Auditoria de classificadores R10m (2026-11-26)
Inventário de 154 rotas concluído em [R10M_CLASSIFIER_ROUTE_AUDIT.md](R10M_CLASSIFIER_ROUTE_AUDIT.md). Não há 4-bet non-all-in nas árvores atuais; não criar classificador de 4-bet normal/over. Reuso prioritário dos classificadores R10m, preservando committed somente nos contextos originais; conflitos canônicos comprovados nos sizings de squeeze, 3-bet 9 BB e limp-reraise, além de cold 3bet sem helper direto. Over não implica all-in literal. Não alterar política, thresholds, código ou charts até resolver as incompatibilidades da matriz e aprovar a implementação. Auditoria de inventário concluída; cobertura comportamental e parser/replay pendentes. Blob executável permanece 10e49e9db803095e534064679ae94d76c46b8ff3.


### Classificação de sizings — 2026-11-27
Usuário autorizou implementação das extensões discutidas. Candidato offline `e5a02618b205f22127d356a2f1c0b235bdb44ffc`, blob `33fd5003e0a8566ab0f50c064ffdff940995c94f`. Base anterior `10e49e9db803095e534064679ae94d76c46b8ff3`. 154 rotas preservadas, 69 regras revisadas na proposta; 85 comparações de contribuições generalizadas. 15 seções novas; 3 seções antigas modificadas (f$preflop somente comentário, f$GT_ChartNode, f$GT_RoutedAction encapsulado com despacho bruto idêntico). Reuso prioritário dos critérios R10m, sem novo critério committed. Extensões Normal/Over para squeeze BTN/SB (6 BB adicionais), SB recebendo 3bet após open de origem 3H (6), limp-reraise HU (5) e 3H (6). ISO usa limite legado 2.5, sem disparar flag de consulta. BB em 3H reutiliza união MNR/MID. Cold 3bet: diferença para opener <=4 BB, extensão contextual sem helper direto; abertura histórica BTN diante do SB limitada a 2.5 BB (seis rotas ajustadas após o modelo inicial). Calls comprovados por igualdade de contribuições quando observáveis; histórico anterior mantido; aposta própria prescrita permanece exata. Over não all-in não é encaminhado automaticamente para chart de shove; fallback R10m. 4bet: identificação contextual de terceira agressão nos históricos conhecidos, all-in/non-all-in, sem limiar numérico Normal/Over não sustentado nem chart inventada; funções descritivas, sem novo despacho. 154/154 casos canônicos sem colisão e 42 exemplos de fronteira avaliados no modelo da proposta (não é parser/replay nativo). Após esse modelo: seis restrições históricas cold mais estreitas, todas preservam caso nominal; guard de legalidade conservador para os 33 nós com raise normal, todos aprovados no modelo aritmético nominal, ação inválida retorna -1/fallback sem alterar as frequências da chart. Guard não garante execução real nem substitui validação de ajuste nativo de sizing. Releitura remota e verificação estrutural efetuadas; ASCII integral, nenhum símbolo f$ novo sem definição, 2448 seções únicas. Limitações: ausência de 154 prints originais para releitura, observabilidade/histórico/caching/stack assimétrico e parser/replay nativo pendentes; testes abrangentes de transições após alteração e limites ainda necessários; sem homologação para jogo real. Proposta intermediária em [R10M_CLASSIFIER_PATCH_REVIEW.md](R10M_CLASSIFIER_PATCH_REVIEW.md), superada pelo blob acima.

### Migração autorizada para R10o — 2026-11-28
Ver [auditoria e gates](R10O_MIGRATION_LOG_AUDIT_20261128.md). A (fonte exata DOC01 + hash) BLOCKED; B (diff de herança/overlay), C (snapshot/buckets/ante), D (classificadores e cobertura por motivo), E (regressão e parser/replay offline) pendentes. Preservar candidato R10m de 27/11 e charts. Não forçar cobertura por nó incompatível nem contar divergência de log como erro real sem evidência. Nenhuma promoção.

### R10o-01 — checkpoint 2026-11-28
A (fonte exata) PASS; B (herança e overlay) PASS estático; C (snapshot/buckets/ante) implementado, modelo PASS; D (classificadores/posições) portado, auditoria de cobertura ainda aberta; E (regressão nativa/replay) pendente. Novo candidato separado: ../src/DeepGT_R10o_01_OFFLINE.txt. 80 transições de memória, 48 casos de posição, 9 fronteiras de stack modelados. Próximo gate: replay offline dos 63 casos de snapshot zero, ante e histórico; medir fallback e resolver lacunas sem inventar charts. [Relatório](DEEPGT_R10O_01.md). Não promover.

### Portabilidade e próximo parent — 2026-11-28
Universalização upstream concluída como candidata offline R10p UNIV01; [auditoria](https://github.com/pmartins87/DeepCrusher/blob/audit/r10o-offline-20261127/docs/audits/R10P_UNIV01_20261128.md). Próximo rebase, se autorizado, deve preservar correções portáveis, 154 charts, snapshot/buckets/ante e verificar dependências mecânicas. Manter validação nativa e medição de cobertura como gates. R10o-01 congelado.

### R10p-01 — checkpoint de integração
Rebase autorizado concluído; diff estático de herança e overlay PASS. R10p UNIV01 é a base da nova candidata; R10o-01 congelado. Próximo gate: parser/replay offline, fixtures de preço/ante/posições, stack inicial e medição de cobertura. [Relatório](DEEPGT_R10P_01.md).

## R10Q — candidato offline (2026-11-28)
R10P congelada. R10Q autorizada e criada em branch de auditoria separada: [especificação, testes e gates](DEEPGT_R10Q.md). Blob 857049402c7560909bc6dc193fc25d2a3dd96008; parent e14cda316d775b536acd449ee6a0a643602dbd50. Microbets flop/turn/river HU e 3-way, proxy HandPower k=5 e preço <=20%; nuts river com prova exata; flush/FD relativo. 3.483 verificações aritméticas e diff estático, sem homologação nativa. Não promover. Próximo gate: parser/replay offline, verificar PrWin/empates, nuts, fronteiras de preço, contribuição de flush e regressão. Roadmap anterior permanece.


## R10r - checkpoint offline (2026-11-30)

[Audit and gates](https://github.com/pmartins87/DeepGT/blob/audit/r10r-offline-20261130/docs/R10R_20261130.md) | [DeepGT_R10r.txt](https://github.com/pmartins87/DeepGT/blob/audit/r10r-offline-20261130/src/DeepGT_R10r.txt). User-authorized bounded river source-gap defense (AQ/AK) and nominal short-BB proof; first-action GT snapshot refresh/rejection; charts and frequencies frozen; 50% commitment unchanged. Exact supplied parent preserved; candidate SHA256 `05e3fbd9eac1c06ca9b88397f71c42c79b09d0265d7a4c85b0c7a0f220f13300`, blob `af1a5f02bb1ae0a161653a865c5219937fdb5249`. 3174 package expression checks PASS; no native parser/replay yet. Next gate: native offline load, targeted AQ/AK and 96s/Q6s replay, source-fold/board/price controls, RNG and historical snapshot continuity, then bounded regression. No live promotion. See audit for precise scope and limitations.


## R10r - complementary checkpoint (2026-11-30)

[Current audit](https://github.com/pmartins87/DeepGT/blob/audit/r10r-offline-20261130/docs/R10R_20261130.md) | [Current candidate](https://github.com/pmartins87/DeepGT/blob/audit/r10r-offline-20261130/src/DeepGT_R10r.txt). Same R10r filename; current SHA256 `9672dd459f222f5b0da11092ce79a8cb90305850786c5bc8f41eb28b9f673c20`, blob `30400f0e9e825f74cd095d8d5f02b13f8008c714`; prior bytes preserved in Git history. Microbet readiness sum tolerance 0.995..1.005; existing score/20% cap unchanged. 3wBBvSB source-gap TP call/call on no-completion rivers, including lower paired card: call up to 100%; explicit source paths and prior AQ/AK preserved. 3658 expression-model checks PASS, native offline load/replay J8/Q7 and prior fixtures pending. No promotion or commitment change.


## DeepGT R10S RECONCILED OFFLINE — 2026-11-30

Static candidate: [audit and gates](https://github.com/pmartins87/DeepGT/blob/audit/r10s-reconciled-offline-20261130/docs/R10S_RECONCILED_20261130.md) | [executable](https://github.com/pmartins87/DeepGT/blob/audit/r10s-reconciled-offline-20261130/src/DeepGT_R10s_RECONCILED_OFFLINE.txt). SHA-256 `98481f1500f1f61efb6bc91bcc8efffb35f2f533e8796530a1e4cfdd4d28bb7f`, Git blob `e0e5857d33588c64a857116465a5eb2e5c08d4da`. Rebuilt from exact R10r, separate from parallel R10S; neither prior branch nor file is replaced. 2479 -> 2484; 2469 unchanged; 917 handlists. Approved bounded redraw, river-defense/sizing, legacy RRC+RCF and monetary-proof corrections; all handlists, commitment and chart/RNG definitions preserved. Static integration complete; native offline parser/replay and matched regression pending. Stop on unexpected deltas; no live promotion. See audit for limitations and unresolved 52 execution/log records.


## DeepGT R10S RIVER01 — authorized offline candidate
[Audit and gates](R10S_RIVER01_20261130.md) | [Executable](https://github.com/pmartins87/DeepGT/blob/audit/r10s-river01-offline-20261130/src/DeepGT_R10s_RIVER01_OFFLINE.txt). SHA-256 `6b5fafcacc16ba68bcd35838f7c9550b65bdd797a2609bf5c3d6a8cd5a8e7cd9`; blob `2620cb4e8535d4840c36af38fd4f188ed7cd4a66`. Exact frozen reconciled R10S parent; one existing executable section changed, four new helpers, all ranges/other CleanRiver consumers preserved. Static/model gate passed, native proof of exact history and parser/replay pending. No EV proof or live promotion. Stop on missing/contradictory history or unexpected delta; respect pre-existing gates.


## DeepGT TURN01 reconstructed offline — 2026-12-01
[Canonical cross-variant recovery audit](https://github.com/pmartins87/DeepCrusher/blob/audit/r10s-reconciled-offline-20261130/docs/audits/R10S_RECOVERY_20261201.md) | [Executable](https://github.com/pmartins87/DeepGT/blob/audit/r10s-turn01-reconstructed-offline-20261201/src/DeepGT_R10s_TURN01_RECONSTRUCTED_OFFLINE.txt) | [Manifest](https://github.com/pmartins87/DeepGT/blob/audit/r10s-turn01-reconstructed-offline-20261201/tools/R10S_TURN01_RECONSTRUCTED_manifest.json). SHA256 `e62fd62a69ec48fb40b7fd18fbd0410ade5f5a676bb702045448386917a9d9d3`; exact RIVER01 parent, original TURN01 not recovered, no claim of byte or full semantic equivalence. Readback verified; 1152 modeled cases and 54 negative controls pass, not native replay. All prior handlists, chart dispatch, RNG and other sections preserved. No live promotion. Mandatory durable checkpoint policy applies; canonical audit records all variants and next gates. Preserve independent lineage.


## DeepGT R10T (Tango) — CleanRiver high-raise checkpoint — 2026-12-01

[Canonical cross-variant audit](https://github.com/pmartins87/DeepCrusher/blob/audit/r10t-offline-20261201/docs/audits/R10T_CLEANRIVER_HIGH_RAISE_20261201.md) | [R10T cumulative offline draft](https://github.com/pmartins87/DeepGT/blob/audit/r10t-offline-20261201/src/DeepGT_R10t_OFFLINE_DRAFT.txt). Exact Consolidated 02A blob `ea4e9efd5412a0ca96afcf445ce1261f3f967208` verified unchanged; all three full blobs read, 29 uncommented references/22 consumers, ordered parity and four high-raise bodies identical. Independently reproduced redundancy of one-card threat guards (20/20 feasible Boolean tuples); five legal board/hand fixtures demonstrate that dropping the river-pair veto changes the local gate, not necessarily the final action. Four high-raise residual references structurally audited, strategic closure pending source/route evidence; no new executable modifications. Historical 5/30 decision count not inflated. Source 3wBTNvBB Q6 already has explicit earlier route, while 3wSBvBB safe-river histories require local interpretation. Preserve source-specific rules, R10S, 02A, ranges and sizing. Next: reconcile prior per-reference ledger, source-first overbet/normal-raise defenses and high-call families; return to residual high raises for scenario-specific proof. Native parser/replay and integrated regression pending, no live promotion. All independent lineages remain binding.


## DeepGT R10T — river defense / canonical CleanRiver ledger — 2026-12-01

[Audit and exact 30-reference ledger](https://github.com/pmartins87/DeepCrusher/blob/audit/r10t-offline-20261201/docs/audits/R10T_CLEANRIVER_DEFENSE_20261201.md). R10T offline executable blob `ea4e9efd5412a0ca96afcf445ce1261f3f967208` unchanged, identical to 02A. Verified all six targeted references (four overbet TP and two normal-raise TP/OP) and 27 total sections across variants. 26,748 synthetic overbet geometries, 17,896 normal raise geometries, 256 abstract local gate rows; reproducible JS checks passed, not native replay/EV evidence. VeryLowSPR uses current effective pot including faced bet; can approve a 300% pot all-in with 42.86% equity required. Source 3wBTNvBB Q6 TP at >100% explicitly player-dependent; generic fallback contains no player predicate, conditional fidelity gap, readless default unspecified. Preserve six gates pending history-specific proof; no global classifier changes. Recovered exact original Consolidated 01 30 calls -> 29 current, P1-C removed, 29 other conditions identical. Ledger: 1 static correction, 4 historical candidates (not closed), 10 R10T read-only reviews (4 high raises + 6 defenses), 15 unreviewed. Prior 5/30 not verified strategic closure. Next bounded family: 9 high-call references, including HUSB ISO history; then remaining normal/legacy references. Preserve frozen parent, handlists, sizing, source-owned decisions and independent lineages. No live promotion; native parser/replay and integrated regression pending.


## DeepGT R10T — high-call audit / roadmap — 2026-12-01

[Audit, model and updated 30-reference ledger](https://github.com/pmartins87/DeepCrusher/blob/audit/r10t-offline-20261201/docs/audits/R10T_CLEANRIVER_HIGH_CALL_20261201.md). Offline executable blob `ea4e9efd5412a0ca96afcf445ce1261f3f967208` unchanged. Verified nine high-call references (CR-06/07/08/13/14/19/20/25/26) and parity of 17 complete sections across variants. HUSB ISO MP turn history: paired highest board rank can make JustTopPair true without a new hole-card match; CleanRiver blocks this relative reclassification. Source reviewed specifies MP/BP ISO flop/turn, not the river threshold; no general removal justified. Rank-only restricted model: 167,310 rows; 27,486 noncompleted; 2,547 modeled promotions all paired, 849 good kicker; zero nonpaired promotions. 256 abstract gate rows, 128 high bucket; paired veto removal changes 4 ISO and 8 generic rows. No native replay or EV proof. Preserve all nine predicates and explicit source histories; no global classifier/sizing change. Ledger: 1 static correction, 4 historical TP candidates, 19 R10T structural reviews, 6 unreviewed (CR-02/03/10/16/22/30); 24/30 identified or structurally reviewed (80%), not strategic closure or overall release completion. Next: six unreviewed references plus individual review of four historical candidates; then per-ID final dispositions, bounded corrections with regressions, sizing review and integrated native offline validation. Preserve all frozen parents and independent lineages. No live promotion.


## DeepGT R10T — CleanRiver structural inventory complete — 2026-12-01

[Final normal-sizing audit and complete CR-01..30 inventory](https://github.com/pmartins87/DeepCrusher/blob/audit/r10t-offline-20261201/docs/audits/R10T_CLEANRIVER_NORMAL_20261201.md). Offline executable blob `ea4e9efd5412a0ca96afcf445ce1261f3f967208` unchanged. Reviewed final ten references CR-02/03/04/10/12/16/18/22/24/30; parity of 21 compared sections across variants. Four active normal 2P raise gates are not redundant; normal Cbet OP has a paired-board alternative with contribution guard; TP normal Cbet <=52% on noncompleted river and Donk/Float/Bet <=50% have existing price alternatives. Pairing relaxation can change upper normal price bands. CR-30 legacy section has no textual executable caller in three blobs; archive candidate only. 300 abstract local rows and 81,510 rank-only rows checked; 1,132 modeled noncompleted paired residual 2P cases; no native or EV certification. All 30 original references structurally accounted for (1 prior static correction, 28 extant in active consumer sections, 1 extant unreferenced legacy). 100% inventory coverage, NOT strategic closure, patch completion or release readiness. Stop structural rediscovery. Next: consolidated per-ID decision and bounded semantics-preserving candidate removing only implied one-card guards from CleanRiver (retain completion and pairing), with cross-variant manifest/regression and frozen parents. Separate source-policy decisions for behavior-changing restrictions; no blanket relaxation, no live promotion. Sizing and integrated native offline validation remain pending.


## DeepGT R10T CLEAN01 — bounded equivalent refactor — 2026-12-01

[Canonical decision ledger, manifest and tests](https://github.com/pmartins87/DeepCrusher/blob/audit/r10t-offline-20261201/docs/audits/R10T_CLEAN01_20261201.md) | [CLEAN01 offline candidate](https://github.com/pmartins87/DeepGT/blob/audit/r10t-offline-20261201/src/DeepGT_R10t_CLEAN01_OFFLINE.txt). Frozen R10T parent `ea4e9efd5412a0ca96afcf445ce1261f3f967208` unchanged; new candidate `4dfaa1fdd25b3e4033a24f77ef0ee06400ff289d`, 2210873 bytes. Only CleanRiver expression changed, 53 bytes removed, all 29 extant consumer lines and all other text preserved; full readback and exact reverse patch verified. Supplied Holdem library SHA256 `eeb0fe6a842e7a6381f0bad31bd216763075da5c2f35d3a20f0b19588b2c0340`, actual predicate definitions imply one-card threats are covered by river_Completed. 72 threshold-model rows and 10 consistent Boolean rows, zero differences; 3 deliberately inconsistent negative-control deltas. No native parser/runtime or EV verification; Omaha dispatch outside proof. 30 unique IDs have CLEAN01 disposition: 1 prior P1-C correction, 28 retained active-consumer sites, 1 retained legacy archival candidate. No strategic widening or sizing edit; historical duplicate ledger rows superseded by unique-ID canonical table. Stop repeated CleanRiver inventory; track separate residual overbet SPR/price, HUSB ISO and normal-price policy risks. Next bounded sizing audit, then integrated regression/native offline validation; revisit specific strategic restrictions only on new evidence. No deployment or live promotion; stop on unexpected action/price/history/section delta or library mismatch.
