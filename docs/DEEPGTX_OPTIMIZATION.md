# DeepGTX — otimização integral dos ranges e checkpoint de 28/11/2026

## Política vigente (substitui critérios específicos do checkpoint anterior)
O usuário esclareceu que uma mão citada anteriormente era apenas exemplo de uma deficiência geral, não uma exceção estratégica a ser codificada. Nenhuma mão recebe veto, tratamento ou gate individual em função do exemplo. Avaliar todas as 169 classes em cada nó. Manter a metodologia histórica de realocação dos calls contra all-in pelo ranking de equity HU contra mão uniforme e pela massa de call da fonte; preservar as outras ações conforme a fonte. Essa ordenação é proxy experimental, não prova de EV contextual ou de equilíbrio. Frequência agregada é alvo do método, não permissão para inventar alcance. Fonte bruta separada de estimativas e drafts. Reavaliar riscos de modo geral e contextual, sem regra por nome de mão. R10Q congelado; postflop e charts altas intocados; 11 buckets contínuos.

## Mapeamento
[224 nós 3-handed](../charts/deepgtx/3H_LOW_NODE_MAP.json) e [52 HU](../charts/deepgtx/HU_LOW_NODE_MAP.json): 276 cenários estimados identificados, 4 recapturas excluídas da contagem de cenários. Prefixos ocultos reconstruídos de menus e árvore; 4 BB processado é provisório. Não equivale a prova de roteamento. Ramo HU 4 BB após limp não exibido segundo relato permanece lacuna da fonte.

| Stack | 3-handed | HU | Calls elegíveis |
|---:|---:|---:|---:|
| 17 | 30 | 10 | 24 |
| 15 | 22 | 8 | 18 |
| 12 | 44 | 8 | 33 |
| 10 | 32 | 8 | 25 |
| 8 | 32 | 8 | 25 |
| 6 | 28 | 4 | 21 |
| 4 | 18 | 2 | 13 |
| 2 | 18 | 4 | 14 |
| Total | 224 | 52 | 173 |

## Estudo de todos os 173 calls
[Auditoria por nó](../charts/deepgtx/LOW_ALLIN_CALL_AUDIT.csv) · [56 matrizes compactas](../charts/deepgtx/LOW_ALLIN_CALL_DRAFT_TOKENS.csv) · [163 seções de estudo isoladas](../charts/deepgtx/LOW_ALLIN_CALL_DRAFT.txt). 147 3-handed + 26 HU; 29.237 classes avaliadas. Caminho, stack, ID e frequência alvo de todos os 173 conferidos contra os mapas publicados. Ranking histórico 169 classes: charts/optimized_high_stack/ranking_equity_HU.csv, blob eb8a7396409f3b7266db5cb637d85608550b5d37. CSV bruto de raster SHA256 5f9b026c9ae6d432994d8aec23c18d22ddb0d12741c3e3a357f5f940c0c16690. Alocação ordenada no suporte conhecido, duas leituras (32/96 de 2048 amostras; tolerância de cor não-call da etapa anterior), massa de reach aproximada pela fração colorida e multiplicidade; comparação com legenda, teste de conservação de massa, monotonicidade e não regressão no objetivo de ranking em massa igual. Isso não comprova ganho de EV. Critério diagnóstico preexistente: ambas leituras dentro de 0,5 pp, mesmo suporte e diferença de alocação <=5 pp. Não é homologação individual. Nenhum veto por mão.

| Estado | 3-handed | HU | Total |
|---|---:|---:|---:|
| P — draft proxy estável | 42 | 10 | 52 |
| E — endpoint 100% estável no suporte conhecido, não realocar | 3 | 1 | 4 |
| R — revisão de leitura/estabilidade | 79 | 14 | 93 |
| U — endpoint com suporte/extração incertos | 16 | 1 | 17 |
| G — fonte processada/geometria a revisar | 7 | 0 | 7 |
| Total | 147 | 26 | 173 |

56 seletores offline: 8.854 células resolvidas no modelo, 610 desconhecidas, 52 misturas de fronteira, 56.784 verificações modeladas de partição/limite; readback remoto idêntico, blob 861e73e9213cc69aa46fdb5f2a351655a2c17f18. Nenhuma rota ativa. O valor -1 significa falta de decisão. Tokens em ordem do ranking histórico, C/F puros, ? desconhecido, [n] probabilidade call em milionésimos. Rascunhos anteriores de oito raízes (não-call all-in) preservados. 64 funções seletoras em rascunho no total (8 raízes + 56 calls); não contar como integração.

Pacote local `DeepGTX_estudo_allin_20261128.zip`, SHA256 ba6dd556ab9c0864d01f5c723f573926034412b3bab70767d35dab70176703b0: auditoria, 29.237 linhas de dados por classe, tokens, resumo e script executado. ZIP íntegro. Dados por classe completos e script ainda não publicados remotamente neste checkpoint; mapa, auditoria, tokens e funções publicados. Originais binários também pendentes de publicação. A auditoria HU anterior foi marcada como histórica; status atual no arquivo unificado.

## Próximo passo e critério de parada
X1 mapeamento documental completo, mas extração ainda parcial: fazer uma rodada delimitada de melhoria raster em lote para R/U/G (117 casos), verificando cores, altura de reach, geometria e legendas; separar casos realmente não identificáveis, sem insistência infinita nem ajuste artificial para bater a legenda. Revisar 103 nós de outros tipos de ação e as 12 raízes previamente estudadas, evitar duplicação. X2 gerar seletores faltantes somente a partir de dados suficientes. X3 integrar em simulador offline com roteamento e fallback herdados; X4 preservar regressão >17 e postflop, parser/replay e medição de cobertura. A falta de dados é fallback legítimo; não alterar fold válido. Scaffold e parent continuam intactos. Sem promoção operacional.

---

## Histórico anterior (superado na política e nos totais)
# DeepGTX — política de otimização e revisão HU (28/11/2026)
Decisão explícita: todas as charts novas devem passar pela avaliação de otimização, aplicando o método histórico de calls contra all-in quando elegível. R10Q congelado, 154 charts acima de 17 BB e postflop preservados. Não inserir legado em stacks ímpares: os 11 intervalos contínuos existentes cobrem todos os stacks positivos; 1→2, 3→4, 5→6, 7→8, 9→10. Fallback apenas por falta de nó/célula confiável ou contexto inválido, não por stack ímpar.

## Método vinculante e limites
Fonte histórica verificada: STRATEGIC_REVIEW.md, R10M_HIGH_STACK_STAGE1.md, charts/optimized_high_stack/ranking_equity_HU.csv (blob eb8a7396409f3b7266db5cb637d85608550b5d37), transfer154_r2.csv. Ranking 169 classes por equity HU vs mão uniforme, não EV contextual. Print 31, 25 BB (BTN shove, SB call, BB decide), T3o = F na matriz efetiva R2. Preservar esta correção no parent. Revisar todas as charts, realocar calls contra all-in no suporte conhecido mantendo massa de call da legenda quando compatível; não realocar raises/shoves/limps apenas por ranking de equity. Preservar bruto, distinguir reach e ação, registrar mudança e evidência, comparar sensibilidade, não inventar probabilidade em cinza. Veto do usuário ao caso absurdo T3o deve ser verificado em contexto. Não é banimento matemático universal: HU 2 BB BB vs shove mostra call 100% inclusive T3o. A frequência agregada é alvo experimental, não superior à segurança; se conflitar, bloquear a proposta e avaliar EV/pot odds e restrição específica antes de escolher desvio. Nenhuma garantia de ganho ou equilíbrio.

## Trabalho do checkpoint
- [Mapa HU](../charts/deepgtx/HU_LOW_NODE_MAP.json): 53 capturas, 52 histórias distintas, 26 decisões binárias fold/call contra all-in. Revisão visual das legendas e menus de todos os oito buckets baixos; raiz 4 BB duplicada, ramo limp não exibido continua indisponível segundo relato. Mapa de intake não é roteador.
- [Auditoria de otimização](../charts/deepgtx/HU_CALL_OPTIMIZATION_AUDIT.json): 26 nós testados com dois limiares de suporte raster (32 e 96 de 2048 amostras), massa aproximada por multiplicidade de combos * proporção colorida (azul+verde)/(azul+verde+cinza), estimativa call verde/(azul+verde), ranking histórico e alvo de legenda. Critérios diagnósticos escolhidos neste ciclo: erro de ambas as leituras <=0,5 pp, suporte idêntico, diferença máxima da realocação <=5 pp por classe. 10 PASS preliminares, 14 revisão, 2 legenda 100% sem necessidade de realocação. Não confundir PASS com homologação. Modelo local de partição/monotonicidade/conservação, não avaliação de EV.
- [Dados de 12 candidatos/controles, 2028 classes](../charts/deepgtx/HU_CALL_OPTIMIZATION_DRAFT.csv). Células sem suporte permanecem vazias. Não conectar ao código. CSV mantém resultado diagnóstico inclusive conflitos; status estratégico no JSON prevalece. I20261128-271 (HU 4 BB BB vs shove): fonte call 74,06%, T3o extraído 0%, candidato ranking 38,211%; BLOQUEADO para revisão contextual (PASS raster não autoriza novo call). I20261128-274 (HU 2 BB após limp/shove): legenda 100%, suporte fino instável 14/4 classes; revisão. I20261128-275 (HU 2 BB BB vs shove): 100% call na fonte, matriz inteira legível, sem realocação. Nove outros PASS diagnósticos ainda exigem validação por nó e classe; zero novas rotas ativas.
- Próximo: corrigir geometria/alcance e leituras HU pendentes, revisar 3-handed 224 cenários estimados e otimizar os elegíveis, validar ações não-call, integrar apenas após gates X1/X2. Raízes anteriores 8 drafts mantidas. Não ativar por pressa.
- Sem alteração executável neste ciclo: scaffold 958df49ad6fc251ccc3093df5b44e37935f8b9d3; parent R10Q 857049402c7560909bc6dc193fc25d2a3dd96008. Fontes binárias ainda pendentes de arquivamento remoto; uso somente offline autorizado.

## Checkpoint vigente — revisão geométrica V2
[Relatório, dados e critérios](DEEPGTX_GEOMETRY_V2.md). Revisão delimitada concluída: 280 imagens, 276 nós, 173 calls (81 drafts) + 103 outros nós (54 drafts), total 135 matrizes V2 e 141 lacunas. 418 seções isoladas, 105.951 verificações modeladas, 18.413 células conhecidas e 4.402 desconhecidas. Não misturar automaticamente drafts antigos com V2. Encerrar revisão geral de raster; próximos gates modelo offline de roteamento/fallback e regressão, com revisão localizada somente sob evidência nova. Nenhuma rota baixa ativa. R10Q e scaffold intactos.

## Política vigente — implementação primeiro, revisão depois
[Primeira implementação do DeepGTX](DEEPGTX_IMPLEMENTATION.md). Todas as 276 matrizes baixas integradas; 135 estáveis preliminarmente, 137 provisórias, 4 sem suporte. Ranking histórico aplicado aos 173 calls; sem exceção por mão. A revisão de extração V2 é histórica, não uma versão do produto nem um bloqueio para implementar. Dados ausentes continuam fallback; revisar pontualmente após integração.
