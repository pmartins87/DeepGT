# DeepGTX — primeira implementação integrada (28/11/2026)

## Decisão vigente do usuário
Construir primeiro toda a estratégia com os dados disponíveis; depois revisar o comportamento integrado e corrigir pontualmente. Repetir a metodologia histórica dos stacks altos nos inferiores. O produto se chama **DeepGTX**, sem sufixo de versão. Nomes V1/V2 nos artefatos históricos de extração são identificadores internos de proveniência, não versões do produto. R10Q congelado; postflop, charts superiores e fallback herdados; 11 buckets contínuos. Nenhuma exceção por mão.

## Implementação
- Código: [DeepGTX_OFFLINE.txt](../src/DeepGTX_OFFLINE.txt), commit `bf462f3a7e6b7d0ef3ffd3dfba9d4ecafafe4612`, blob `a0c5c2b160a3cbcbe538d39ac87e7514d98de983`.
- Parent R10Q congelado: blob `857049402c7560909bc6dc193fc25d2a3dd96008`.
- 154 rotas superiores preservadas; 276 novas rotas numeradas 155–430. Total 430. 31 sizings normais adicionais, inferidos de filhos explícitos na árvore.
- [Matrizes de todos os nós baixos](../charts/deepgtx/LOW_MATRIX_TOKENS.csv): 135 estáveis preliminarmente, 137 provisórias com suporte legível, 4 sem suporte legível. 30.813 classes com dados, 15.831 desconhecidas. 169 classes por matriz. 173 calls contra all-in seguem ranking histórico com massa alvo da legenda no suporte observado; demais 103 nós preservam a estimativa de ações da fonte. Dados provisórios são aproveitados na primeira implementação, não homologados. Cinza/desconhecido continua retornando -1, nunca convertido em fold.
- [Manifesto de implementação e confiança](../charts/deepgtx/LOW_IMPLEMENTATION_MANIFEST.json), [manifesto das rotas](../charts/deepgtx/LOW_ROUTE_MANIFEST.json). Quatro nós sem suporte (I20261128-226, 276, 277, 279) têm rota e seletor, mas nenhum resultado GTO identificável: fallback. HU 4 BB após limp continua não exibido na fonte, e eventual continuação permanece indisponível.
- Roteador baixo usa snapshot, RNG por decisão, origem, posição, índice, nó anterior, ação própria, número de raises, último agressor e geometria herdados. Para novos nós, provas de contribuição normal e all-in explicitadas; tamanhos normais da fonte, sem extrapolação automática. Ação não identificável, sizing ilegal ou estado fora da árvore retorna ao fallback existente. Não promete cobertura universal de stacks desiguais, antes ou históricos não observados.
- 3.338 seções únicas. Comparado ao R10Q: 2.473/2.477 seções herdadas textualmente idênticas; quatro alteradas exclusivamente na infraestrutura preflop (f$GT_StackBucket, f$GT_ChartNode, f$GT_RoutedActionRaw, f$GT_RaiseSize); 861 adicionadas, zero removidas. Todas as 154 regras/seletores altos e seus sizings verificados intactos, callbacks e postflop intactos. Em relação ao scaffold: 853 novas seções, três funções de despacho alteradas.
- Verificação estática/modelada: 633 verificações de prefixos, unicidade das 276 assinaturas canônicas, 73.622 verificações de partição das matrizes e 220.927 verificações modeladas de seleção nas fronteiras. ASCII, referências locais novas, integridade e readback remoto conferidos. Nenhum teste nativo/parser/replay executado; cobertura em execução, compatibilidade dos símbolos e correção estratégica das estimativas ainda não verificadas. Não confundir implementação estrutural com homologação.

| Stack BB | Total de rotas | Com dados em ao menos uma célula |
|---:|---:|---:|
| 25 | 56 | 56 herdadas |
| 23 | 56 | 56 herdadas |
| 20 | 42 | 42 herdadas |
| 17 | 40 | 40 |
| 15 | 30 | 30 |
| 12 | 52 | 52 |
| 10 | 40 | 40 |
| 8 | 40 | 40 |
| 6 | 32 | 32 |
| 4 | 20 | 16 |
| 2 | 22 | 22 |
| Total | 430 | 426 |

## Próximas etapas
X0–X3: primeira implementação estrutural concluída, com ressalvas de fonte e sem homologação. X4: revisão pós-implementação em ambiente offline autorizado, parser, replay e comparação com árvore original, foco em colisões/off-tree, semântica dos callbacks, legalidade de sizings, cobertura e diferenças pontuais de frequência. X5: consolidar após correções necessárias. Não repetir extração geral sem causa demonstrada; não criar outra versão do produto a cada checkpoint. Arquivo das imagens originais no GitHub e dados brutos completos continuam pendentes. Uso em mesas reais não homologado.

## Revisão funcional X4 — 2026-11-29
- Código corrigido: commit `217f337c0f96373438eb1911f47f87b336a31e10`, blob `9ee1ec9d24bdf169abf4e4f5b4aa8bbce612b280`; anterior `a0c5c2b160a3cbcbe538d39ac87e7514d98de983`. Readback integral idêntico, ASCII, 3.338 seções, única alteração em f$GT_RoutedAction; R10Q congelado, postflop e rotas 1–154 intactos. Matrizes e manifesto de rotas permanecem inalterados.
- Falha X4-01: nove nós BB com AmountToCall=0 tinham resultado raw F em células puras ou mistas: 239, 287, 327, 329, 363, 365, 393, 395, 399. Fonte OH fornecida, CAutoplayerFunctions.cpp, CalculateOpenPPLBackupActions: Fold -> Check comentado; CAutoplayer::ExecuteRaiseCallCheckFold não garante conversão. Não atribuir a discrepância à fonte visual sem reabrir o original. Correção de legalidade/segurança no despacho: somente nós 155–430, resultado raw=0, AmountToCall_BKP=0 -> ação 1 (check pelo callback existente). Resultado -1 continua fallback, fold com preço positivo e demais ações preservados. Não modificar probabilidades brutas nem criar exceção por mão.
- Regressão modelada: 21.600 combinações de nó/ação/preço/legalidade; mais 204.568 avaliações dos seletores reais por classe e RNG nas fronteiras, com preço derivado dos estados canônicos do manifesto. 918 avaliações normalizadas em exatamente nove nós; 63.324 avaliações desconhecidas mantidas como -1; zero alterações de fold com preço positivo no modelo. Contagens de avaliações, não mãos reais nem prova de execução nativa. As 276 rotas conferidas literalmente contra o manifesto; 31 saídas de raise com sizing correspondente e legal no estado nominal; nenhum conflito de preço canônico com o guard. O modelo não prova que o estado canônico é reconstruído corretamente pelo motor.
- X4 segue aberto: rotas baixas atualmente exigem igualdade de contribuições normais, enquanto várias altas usam classificadores por faixas. Revisar por família, não ampliar indiscriminadamente; medir cobertura de sizings alternativos, stacks assimétricos, contadores, histórico, RNG, ante e fallback. Parser/replay nativo ainda não executado nesta sessão. Não liberar para mesas reais. Não exigir nova extração geral.

## X4-02 — inventário estático de rigidez de sizing (2026-11-29)
Retomada a partir do blob `9ee1ec9d24bdf169abf4e4f5b4aa8bbce612b280` confirmado na branch deepgtx. Leitura integral via blob e comparação textual por seção com R10Q `857049402c7560909bc6dc193fc25d2a3dd96008`: 2472/2477 herdadas intactas, 5 modificadas (f$GT_StackBucket, f$GT_ChartNode, f$GT_RoutedAction, f$GT_RoutedActionRaw, f$GT_RaiseSize), 861 novas, zero removidas; 3338 seções únicas, ASCII integral. 26/26 fronteiras modeladas a partir das expressões reais dos buckets (incluindo <=0 e >25).
| Bucket | Rotas | Igualdade numérica adversária | Igualdade numérica própria | Ambas |
|---:|---:|---:|---:|---:|
|17|40|14|19|5|
|15|30|9|10|1|
|12|52|15|17|2|
|10|40|9|10|1|
|8|40|9|10|1|
|6|32|5|6|1|
|4|20|0|0|0|
|2|22|0|0|0|
|Total|276|61|72|11|

Método: contar por rota em f$GTX_LowChartNode as igualdades explícitas de contribuições BTN/SB/BB a múltiplo numérico de f$bblind_BKP, classificadas pela cadeira Hero. 122 rotas distintas; não inclui igualdade entre jogadores, blinds simbólicos ou outras condições. Valores adversários encontrados: 2, 2.5, 3, 4 e 6 BB. 173 rotas contêm limite de all-in >= stack inicial efetivo, cuja interpretação em 3H assimétrico permanece por validar; 249 requerem preço positivo e 27 preço zero. São contagens estruturais, não taxas de fallback reais.
Evidência: nós 156/157 (17 BB, SB/BB vs BTN open 2) exigem igualdade exata, ao passo que 2/3 (25 BB) usam f$sb_vs_Open_Raise_Normal e união f$bb_vs_Open_Raise_MNR/MID. Open 2.2 BB não satisfaz a igualdade baixa mesmo com resto do histórico nominal; nos helpers altos pode ser classificado como normal com preço 1.7/1.2 e guard de committed satisfeito. Não extrapolar essa observação a todos os 61 nós. Contribuição própria e igualdade entre calls são evidência histórica, não meros limites de sizing. Nenhuma alteração de política ou código nesta inspeção; manter fonte e matrizes. Próximo subgate: distinguir famílias, verificar contra árvore/estado e classificador herdado, testar vizinhos e off-tree; só corrigir divergências demonstradas e manter fallback para casos sem suporte. Parser/replay nativo, originais e cobertura empírica pendentes; não homologado.

## X4-03 — revisão localizada de classificadores (2026-11-29)
Candidato exclusivamente offline: blob `0cc568f0e5d5904863529e1ee07d3d55626b40f2`; anterior `9ee1ec9d24bdf169abf4e4f5b4aa8bbce612b280`. Alteradas 67 guardas em uma única seção f$GTX_LowChartNode: 55 das 61 rotas com sizing adversário exato e 12 continuações após call próprio. Reutilizadas condições literalmente presentes nas rotas homólogas altas R10Q (2–53 conforme relatório), incluindo Normal/MNR/MID, limites históricos, igualdade de contribuição no call e continuação após call próprio. Sem novos limiares, sem alteração de matrizes, ações, sizing de saída, RNG, postflop ou rotas 1–154. Seis históricos 12 BB de BTN limp/ISO 4 (236,243,244,246,247,250) permanecem exatos por falta de equivalente alto. Relatório [modelo](audits/DEEPGTX_X4_03_MODEL.json): 276/276 estados canônicos sem colisão, 284 perturbações numéricas (em 191 a rota correspondente passa a ser reconhecida pelo modelo; zero colisões), 201 controles de histórico inválido; zero falhas nos casos avaliados. Modelo abstrato de stacks simétricos com committed=false nas perturbações, não parser/replay nativo nem medição de cobertura em execução. Guardas de all-in e restante do histórico preservados; estados incompatíveis continuam fallback. X4-04: assimetria e ante, sem reextrair prints. Nenhuma homologação de mesa.
