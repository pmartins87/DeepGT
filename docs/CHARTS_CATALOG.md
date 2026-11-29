# Catálogo de charts DeepGT — 2026-11-24

Lote 25 BB, SPINS Classic, GTO Ranges+. Todos os nós abaixo são **rascunhos offline, não ativos**. Os valores na legenda são percentuais condicionais ao nó, não percentuais das 1326 combinações na raiz para decisões posteriores.

| Nó | Print (hora) | Histórico e Hero | Fold / Call / Raise / Shove da fonte | Maior desvio estimado (p.p.) | Classes visíveis / revisão de faixa fina |
|---|---|---|---|---:|---:|
| 1 BTN_Open_25 | 18:11:50 | BTN open | 61,68 / — / 38,31 / 0 | 0,019 | 169 / 1 |
| 2 SBvBTN_Open2_25 | 18:54:31 | BTN R2 → SB | 76,75 / 6,84 / 7,56 / 8,83 | 0,184 | 169 / 12 |
| 3 3wBBvBTN_Open2_SBFold_25 | 18:54:45 | BTN R2 → SB F → BB | 26,24 / 57,93 / 7,77 / 8,04 | 0,293 | 169 / 8 |
| 4 BTNvBB_3bet6_SBFold_25 | 18:55:07 | BTN R2 → SB F → BB R6 → BTN | 39,20 / 47,09 / — / 13,66 | 0,390 | 86 / 5 |
| 5 3wBBvBTN_4betShove_SBFold_25 | 18:55:27 | BTN R2 → SB F → BB R6 → BTN J25 → BB | 44,07 / 55,93 / — / — | 3,154 | 43 / 8 |
| 6 BTNvBB_3betShove_SBFold_25 | 18:56:22 | BTN R2 → SB F → BB J25 → BTN | 71,03 / 28,97 / — / — | 0,004 | 86 / 1 |
| 7 BTNvBB_Squeeze8_SBCall_25 | 18:57:29 | BTN R2 → SB C → BB R8 → BTN | 66,35 / 3,44 / — / 30,21 | 0,288 | 86 / 5 |
| 8 SBvBB_Squeeze8_BTNFold_25 | 18:57:41 | BTN R2 → SB C → BB R8 → BTN F → SB | 73,43 / 10,98 / — / 15,56 | 0,256 | 39 / 9 |
| 9 3wBBvSB_4betShove_AfterSqueeze8_BTNFold_25 | 18:57:57 | BTN R2 → SB C → BB R8 → BTN F → SB J25 → BB | 2,36 / 97,64 / — / — | 0,341 | 41 / 15 |

Dados completos: [frequencies_25bb.csv](../charts/draft_25bb/frequencies_25bb.csv). Predicados isolados: [DeepGT_25BB_charts_DRAFT.txt](../charts/draft_25bb/DeepGT_25BB_charts_DRAFT.txt).
R = raise total, C = call, F = fold, J = shove. Cinza representa ausência de reach visível, não fold. Em nós posteriores, altura colorida estima reach e largura estima frequência condicional. A conferência agregada pondera combos por altura relativa, aproximação sujeita a rasterização e potencial diferença de ponderação do aplicativo. Células sem ação observada têm percentuais vazios. Faixas de até 2 px ou altura de até 3 px exigem revisão. Nenhuma frequência foi ajustada para forçar igualdade com a legenda.

Nó 5: BLOQUEADO para homologação pela divergência 3,154 p.p. (call estimado 59,084%). Nó 8: seis classes com reach estimado no pai e sem ação visível no filho; massa estimada não resolvida ~1,019% do reach ponderado do pai. Nó 9: falta chart inicial do BB vs BTN R2 + SB C, que é pai estratégico do squeeze; reach só inferido da altura. Todos os nós precisam de revisão da fonte. J6s no nó 1 aparece raise puro; leitura anterior de 97% não confirmada.

Ainda faltam os outros ramos e Gate 01 nativo. Grade definida em PREFLOP_POLICY.md. Os predicados foram acrescentados a src/DeepGT.txt sem consumidores ativos; não ativar até homologação. Ver [auditoria](AUDIT_25BB_DRAFT.md).

Registro por stack/nó: [PREFLOP_REGISTRY.json](../charts/PREFLOP_REGISTRY.json). Originais: [manifesto](../sources/25bb/manifest.csv) (JPGs preparados, upload binário pendente). Todos os dados permanecem preliminares.

## Segundo lote 25 BB — recebido, extração pendente
Ver registry e painel para as dez sequências dos prints 10–19. Frequências da legenda registradas no registry, não são frequências individuais extraídas. Os prefixos anteriores aos três últimos blocos foram reconstruídos por continuidade e devem ser conferidos. Correção do usuário: print 18, BB shove/BTN fold/SB, 79,39% fold e 20,61% call; print 19, BB shove/BTN call/SB, 96,58% fold e 3,41% call. Print 14 é outro ramo: BB squeeze 8/BTN shove/SB, 99,97% fold e 0,03% call. Os três não devem ser fundidos. Arquivamento binário pendente.

## Segundo lote — extração e código concluídos em rascunho
[CSV com as 169 classes por nó](../charts/draft_25bb/frequencies_25bb_lote2.csv) · [Predicados isolados](../charts/draft_25bb/DeepGT_25BB_lote2_DRAFT.txt) · [Manifesto dos originais](../sources/25bb/manifest_lote2.csv). As dez charts estão também em src/DeepGT.txt, sem consumidores ativos. Ver auditoria para diferenças agregadas e alcance visível; não confundir codificação com homologação. Todos os 19 prints foram organizados em pacote local; JPGs remotos pendentes.

## Prints 20–39 — lote 3 e 4 codificados em rascunho
[Dados brutos por mão](../charts/draft_25bb/frequencies_25bb_20_39.csv) · [Predicados de estudo](../charts/draft_25bb/DeepGT_25BB_20_39_DRAFT.txt) · [Auditoria numérica](../charts/draft_25bb/audit_20_39.json) · [Manifesto](../sources/25bb/manifest_20_39.csv). Numeração e sequência no painel. Print 32: coluna call_or_check representa CHECK, não call. Print 31: EX-001 aplicada somente na estratégia de estudo, CSV bruto intacto. O ramo BTN fold é 3-handed de origem, não HU nativo. Cinco nós sem imagem conhecidos; não numerar antes do recebimento. Ver auditoria e status.

## Prints 40–42
[CSV](../charts/draft_25bb/frequencies_25bb_40_42.csv) · [Predicados](../charts/draft_25bb/DeepGT_25BB_40_42_DRAFT.txt) · [Auditoria](../charts/draft_25bb/audit_40_42.json) · [Manifesto](../sources/25bb/manifest_40_42.csv). As três charts estão em src. EX-001 do print 31 revertida por decisão posterior; fonte bruta inalterada. Dois nós conhecidos sem print no painel.

## Prints 43–54
[CSV](../charts/draft_25bb/frequencies_25bb_43_54.csv) · [Predicados](../charts/draft_25bb/DeepGT_25BB_43_54_DRAFT.txt) · [Auditoria](../charts/draft_25bb/audit_43_54.json) · [Manifesto](../sources/25bb/manifest_43_54.csv). Prints 43–44 encerram os nós conhecidos de origem 3-handed; 45–54 são HU nativo. Coluna call_check_limp significa limp nos prints 44/45, check no 46 e call nos demais. Frequências raster aproximadas; nó 49 requer revisão técnica. Dois nós HU sem print no painel.

## Prints 55–56 — últimas charts HU 25 BB
[CSV](../charts/draft_25bb/frequencies_25bb_55_56.csv) · [Predicados offline](../charts/draft_25bb/DeepGT_25BB_55_56_DRAFT.txt) · [Auditoria](../charts/draft_25bb/audit_55_56.json) · [Manifesto](../sources/25bb/manifest_55_56.csv). Print 55: SB raise 2 → BB shove, Hero SB, fold/call 75,29/24,70. Print 56: SB open shove, Hero BB, fold/call 79,21/20,79. 56/56 nós conhecidos capturados. Nenhuma alteração deliberada de combos.

## 23 BB — prints 57–112
56 imagens mapeadas, 44 origem 3-handed e 12 HU nativo. Histórico/legendas por nó no registro; extração local preliminar e ressalvas em [INGEST_23BB.md](INGEST_23BB.md). Ainda sem código de desenvolvimento.

## Ingestão de 20 BB — 2026-11-26
42 imagens (30 origem 3-handed e 12 HU nativo), ZIPs íntegros e hashes distintos. Conferência visual dos menus e históricos: nenhuma lacuna na árvore oferecida pelo app. 14 famílias de 25/23 BB não aplicáveis: prints de referência 7–16 (raise 8 removido no squeeze após BTN raise e SB call; novo print 119), 34–35 (raise 9 removido após limp/iso 3; novo print 137), 39–40 (raise 9 removido após open SB 3 com BTN fold; novo print 140). Numerados 113–142 3-handed e 143–154 HU, por ordem cronológica dentro de cada origem e mantendo a convenção de listar 3-handed antes de HU. Arquivos originais nas duas cargas do usuário; sem upload binário ao GitHub. Frequências individuais ainda não extraídas e código intacto. Próximo print 155, stack 17 BB.

## DeepGT — escopo atual e auditoria G1
Para este release, captura encerrada em 154 prints (25/23/20 BB); <=17 BB cobertos pelo R10m. Stage 1 contém 154 funções isoladas, sem ativação. Registry e painel históricos representam intake Pure, não validação do Stage 1. Ver [Stage 1](R10M_HIGH_STACK_STAGE1.md) e [auditoria G1](HIGH_STACK_GATE_G1_AUDIT.md). 22 nós não-call de 25 BB exigem paridade com referência anterior; não solicitar print 155.

Stage 1 R2: 154 charts isoladas no padrão list_ + f$chart_; referência de 22 nós não-call 25 BB restaurada, overlay 33/JTs mantido. [Manifesto das funções](../charts/optimized_high_stack/manifest154_r2.csv) e [matrizes efetivas](../charts/optimized_high_stack/transfer154_r2.csv). Catálogo/registry histórico preservado; nenhum nó ativado.

154 charts conectadas no candidato integrado: [manifesto de rotas](../charts/optimized_high_stack/route_manifest154.json). Integração estática não significa homologação nativa; matriz efetiva R2 preservada.

### Migração R10o — 2026-11-28
Catálogo de 154 nós e frequências permanece congelado. A nova aproximação de ante/profundidade e revisão de classificadores modifica apenas a política de seleção após recuperação do parent R10o exato; não cria novos charts nem resolve automaticamente células indeterminadas. [Auditoria de migração](R10O_MIGRATION_LOG_AUDIT_20261128.md).

### DeepGT R10o-01 — 2026-11-28
O catálogo de 154 charts e todas as 1142 seções de chart/list/study transferidas permanecem semanticamente idênticas (CRLF normalizado). Migração apenas de base e roteamento/estado; registry e fontes intactos. [Candidato](../src/DeepGT_R10o_01_OFFLINE.txt) e [relatório](DEEPGT_R10O_01.md).

### R10p-01
154 charts e 1142 seções chart/list/study preservadas byte a byte; nenhuma modificação de registry ou fontes. [Relatório](DEEPGT_R10P_01.md).

### DeepGTX — intake e primeira tranche
[Acervo](ACERVO_CHARTS.md), [auditoria de 280 imagens](../charts/deepgtx/raster_images_audit.csv), [12 raízes, 2028 classes](../charts/deepgtx/root_raster_draft.csv), [auditoria](../charts/deepgtx/root_audit.json), [8 raízes draft isoladas](../charts/deepgtx/ROOTS_DRAFT.txt). 154 charts altas herdadas sem alteração. 276 cenários novos estimados, sem integração. [Gates](DEEPGTX.md).

### DeepGTX — HU baixo
[52 nós HU e legendas](../charts/deepgtx/HU_LOW_NODE_MAP.json), [26 calls auditados](../charts/deepgtx/HU_CALL_OPTIMIZATION_AUDIT.json), [2028 classes draft/controles](../charts/deepgtx/HU_CALL_OPTIMIZATION_DRAFT.csv). Estado estratégico não homologado; [política](DEEPGTX_OPTIMIZATION.md).

### DeepGTX — todos os stacks baixos
[224 3H](../charts/deepgtx/3H_LOW_NODE_MAP.json), [52 HU](../charts/deepgtx/HU_LOW_NODE_MAP.json), [auditoria 173 calls](../charts/deepgtx/LOW_ALLIN_CALL_AUDIT.csv), [56 matrizes](../charts/deepgtx/LOW_ALLIN_CALL_DRAFT_TOKENS.csv), [seletores](../charts/deepgtx/LOW_ALLIN_CALL_DRAFT.txt). 276 histórias identificadas com ressalvas; 56 drafts e 117 revisões. [Política vigente](DEEPGTX_OPTIMIZATION.md). Nenhuma integração ou homologação.

### DeepGTX — conjunto V2 vigente
[Estado de 276 nós](../charts/deepgtx/LOW_NODE_STATUS_V2.csv) · [135 matrizes](../charts/deepgtx/LOW_MATRIX_TOKENS_V2.csv) · [seletores de estudo](../charts/deepgtx/LOW_STUDY_V2.txt) · [auditorias e limites](DEEPGTX_GEOMETRY_V2.md). 81 calls + 54 outros; 141 não resolvidos. V1 histórico, sem roteamento ativo.

### DeepGTX — catálogo integrado vigente
[276 matrizes baixas](../charts/deepgtx/LOW_MATRIX_TOKENS.csv) · [confiança por nó](../charts/deepgtx/LOW_IMPLEMENTATION_MANIFEST.json) · [276 rotas](../charts/deepgtx/LOW_ROUTE_MANIFEST.json). 135 estáveis preliminarmente, 137 provisórias, 4 sem suporte. 154 superiores herdadas. Total 430 rotas. [Implementação](DEEPGTX_IMPLEMENTATION.md).
