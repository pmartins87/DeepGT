# DeepGTX — revisão geométrica V2 (28/11/2026)

Checkpoint vigente: revisão delimitada prevista no roadmap concluída. Nenhuma exceção por mão. R10Q congelado, 11 buckets contínuos, 154 charts altas e postflop intocados; sem promoção ou uso em mesas reais.

## Método e fonte

Reabertos o ZIP consolidado e os scripts históricos. 280 imagens verificadas individualmente por SHA256 e reprocessadas, 47.320 registros de classes. O método V2 estima a altura de reach por extensão vertical das faixas coloridas ancoradas na base da célula, e a distribuição de ações por cores reconhecidas nessas faixas, com duas tolerâncias e mascaramento de texto/bordas. Não reconstrói a distribuição conjunta de oponentes nem prova EV. Correções motivadas por observação direta da fonte, não por forçar percentuais: paleta dos screenshots antigos 2/4 BB (azul 115/153/190, verde 135/166/122, vermelho 206/63/33) e geometria manual verificada nos quatro prints inline 709x1536 da raiz HU 4 BB (duas capturas), raiz HU 2 BB e BB vs limp HU 2 BB, delimitada por y=164 e y=812. WEBP processados de 4 BB permanecem em revisão, mesmo quando a legenda coincide.

Critérios mantidos: erro agregado <=0,5 pp em ambas as leituras, mesmo suporte, diferença máxima por classe <=5 pp; imagens processadas e legendas incompletas não promovidas. Para calls vs all-in, mesmo ranking absoluto HU e alvo de massa de call da fonte, sem veto por mão. Demais ações mantidas conforme estimativas da fonte, não realocadas. Nos menus de agressão única o vermelho representa shove; nos de duas agressões vermelho representa raise e coral shove. O canal verde representa check/limp/call conforme o nó, não uma ação única universal. Desconhecido não é fold. Duas legendas cortadas ficaram sem imputação do valor faltante.

## Resultados

- 173 calls reavaliados: 81 P/E na revisão (63 P, 18 E); 55 passaram pelos critérios de ambas as metodologias, 26 novos; 1 passou somente pela metodologia antiga e 91 não passaram por nenhuma. Passar por ambas não prova igualdade entre matrizes. 82 R, 3 U, 7 G permanecem não resolvidos nesta versão.
- 103 outros nós: 54 P, 41 R, 6 G, 2 L (legenda incompleta). Não se aplica a eles a realocação por ranking de call.
- Total 276 nós: 135 drafts V2, 141 não resolvidos pelo gate de evidência. As matrizes V1 permanecem históricas; não combiná-las automaticamente com V2. Gate de evidência preliminar não significa homologação por mão ou roteamento.
- 135 matrizes x 169 classes = 22.815; 18.413 células modeladas, 4.402 desconhecidas, 1.819 mistas. 61.281 checks inteiros de partição e 105.951 checks modelados dos seletores; 418 seções de estudo, readback remoto integral idêntico. Sem teste nativo.

| Stack | Nós disponíveis | Drafts V2 | Não resolvidos |
|---:|---:|---:|---:|
| 17 | 40 | 23 | 17 |
| 15 | 30 | 12 | 18 |
| 12 | 52 | 16 | 36 |
| 10 | 40 | 19 | 21 |
| 8 | 40 | 22 | 18 |
| 6 | 32 | 20 | 12 |
| 4 | 20 | 3 | 17 |
| 2 | 22 | 20 | 2 |
| Total | 276 | 135 | 141 |

## Artefatos remotos

- [Auditoria 173 calls V2](../charts/deepgtx/LOW_CALL_AUDIT_V2.csv)
- [Auditoria 103 outros nós V2](../charts/deepgtx/LOW_OTHER_ACTIONS_AUDIT_V2.csv)
- [Manifesto de estado dos 276 nós](../charts/deepgtx/LOW_NODE_STATUS_V2.csv)
- [135 matrizes compactas](../charts/deepgtx/LOW_MATRIX_TOKENS_V2.csv): ordem 13x13 linha a linha AKQJT98765432, diagonal pares, acima suited, abaixo offsuit; F/C/R/J, ? desconhecido, [F/C/R/J] em milionésimos. IDs de intake não são números globais de print ou rotas.
- [418 seções isoladas](../charts/deepgtx/LOW_STUDY_V2.txt), blob 261ad6f1ded2ca568c30ce4e6c6d8447fe8c97e4, commit c36f4f27e84685ac83a72cadc9efc8d3f526c285. 135 funções de estudo e listas. Dependência f$GT_RandomReady/f$GT_Random herdada, sem consumidores nativos. -1 significa indeterminado, nunca fold.
- Pacote local DeepGTX_revisao_geometrica_20261128.zip, SHA256 74d98d9a8807c871235551482ceddb62df84fd67cd073e9153ac3858c620254e. Scripts, geometria por classe, dados por classe, tokens, auditorias, resumo. ZIP íntegro. Pacote bruto e originais binários ainda não publicados no GitHub. Os CSVs compactos remotos foram relidos e confrontados com os mapas de origem; representação textual remota normalizada para LF.

## Próximo gate

Encerrar o ciclo geral de raster. Não afrouxar os limites nem insistir indefinidamente para aprovar os 141 nós; classificá-los como fallback provisório no modelo offline e revisar posteriormente apenas quando houver evidência nova (fonte melhor, legenda completa, leitura manual comprovada). O ramo HU 4 após limp segue indisponível na fonte. X1 mapeamento e rodada delimitada concluídos com lacunas documentadas; X2 135 drafts V2 preparados, 141 sem dados suficientes; X3 construir e testar modelo offline de roteamento/estado/ação e fallback usando os 135 candidatos, com provas de história, posição, sizing e legalidade; X4 regressão e replay autorizado; X5 consolidação. Não declarar estratégia completa. R10Q 857049402c7560909bc6dc193fc25d2a3dd96008 e scaffold DeepGTX 958df49ad6fc251ccc3093df5b44e37935f8b9d3 conferidos intactos. Zero novas rotas no código principal.

