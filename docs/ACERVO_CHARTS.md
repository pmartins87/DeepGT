# Painel de acervo — checkpoint vigente 28/11/2026

Inventário documental de fontes para estudo offline, complementar ao [painel estratégico](PREFLOP_DASHBOARD.md). [Registro individual de intake](../charts/INTAKE_REGISTRY_20261128.json).

| Stack (BB) | 3-handed (cenários) | HU nativo (cenários) | Estado da captura |
|---:|---:|---:|---|
| 25 | 44 | 12 | Completa conforme auditoria histórica |
| 23 | 44 | 12 | Completa conforme auditoria histórica |
| 20 | 30 | 12 | Completa conforme auditoria histórica |
| 17 | 30 | 10 | Completa conforme auditoria anterior |
| 15 | 22 | 8 | Completa conforme auditoria anterior |
| 12 | 44 | 8 | Completa conforme auditoria anterior |
| 10 | 32 | 8 | Completa conforme auditoria anterior |
| 8 | 32 | 8 | Completa conforme auditoria anterior |
| 6 | 28 | 4 | Completa conforme auditoria anterior |
| 4 | 18 | 2 | 3-handed completo conforme identificação; HU ramo limp não exibido |
| 2 | 18 | 4 | Completa conforme auditoria anterior |
| **Total** | **342** | **88** | **430 cenários estimados / 434 arquivos de imagem históricos** |

## Fechamento do lote 4 BB
Cinco novas imagens, dois nós novos e três recapturas. I20261128-276: BTN limp → SB shove → BB call → BTN; 277: BTN limp → SB shove → BB fold → BTN; 278: BTN limp → SB shove → BB (recaptura de 212); 279: BTN limp → SB call → BB shove → BTN (recaptura de 215, pasta legada incorreta); 280: BTN limp → SB call → BB shove → BTN fold → SB (recaptura de 222). Prefixos ocultos reconstruídos por geometria e menus; não confundir legenda Call 100% com frequência individual de todas as classes quando a matriz é cinza. Quatro recapturas conhecidas no acervo recente incluindo raiz HU 4 BB. Todas preservadas. HU 4 BB: SB limp 0,03%; usuário relata que BB não é exibido. Eventual continuação SB após shove depende do nó anterior. Não inventar frequências. Não restam capturas solicitadas de 3-handed, mas completude dos cenários de todos os stacks ainda depende da auditoria por nó.

## Arquivamento binário e proveniência
- 154 entradas históricas mapeadas por nó; 280 registros recentes (incluindo quatro recapturas); total 434 arquivos recebidos historicamente. 430 cenários distintos estimados, não homologados.
- Pacote local consolidado `DeepGT_acervo_consolidado_20261128.zip` (119691702 bytes, SHA-256 5299bb313f52b60938f907be450cb30a66c82d238f3df4a99f7887a8f5205dc4) contém 280 imagens (250 JPEG, 30 WEBP) e 36 TXT. Todos os 280 hashes de imagem distintos; ZIP íntegro. Nove extensões .jpg antigas de imagens inline foram corrigidas para .webp sem mudar bytes, caminhos anteriores preservados no intake. Os cinco novos arquivos também são WEBP 709×1536. Preservar distinção entre bytes recebidos e originais do dispositivo.
- Manifesto no pacote: `sources/intake_20261128_consolidated_manifest.csv`, SHA-256 22ee23221b8b28a3970ec0972a5f9c3afa94f1ddbbdefb63ec88e5994a237209. **Binários e manifesto consolidado ainda não publicados no GitHub**. Pacote substitui os complementos locais anteriores. Os 154 originais de 25/23/20 BB não foram recuperados nesta sessão. WEBP processados de 4 BB e versões inline reduzidas ainda requerem originais se disponíveis.
- Repositório público: transferir somente material cuja distribuição seja autorizada. Próximo passo: publicar pacote por Git autenticado e verificar manifesto no clone; recuperar originais dos stacks superiores; mapear por nó e regenerar painel estratégico pelo gerador existente. Sem mudanças de estratégia, frequências ou release.


---

## Histórico dos checkpoints anteriores (superados nos totais e lacunas)

# Painel de acervo — 2026-11-28

Este painel é o inventário documental dos lotes recebidos, complementar ao [painel de nós preflop](PREFLOP_DASHBOARD.md). Não altera a política do release R10p-01. O [registro de intake](../charts/INTAKE_REGISTRY_20261128.json) identifica cada uma das 236 imagens por caminho esperado e lote. Os IDs de intake não são números de print estratégico; não atribuir novos números globais até resolver o histórico por nó.

| Stack BB | 3-handed | HU | Imagens recebidas | Estado |
|---:|---:|---:|---:|---|
| 25 | 44 | 12 | 56 | Histórico catalogado; originais não recuperados nesta sessão |
| 23 | 44 | 12 | 56 | Histórico catalogado; originais não recuperados nesta sessão |
| 20 | 30 | 12 | 42 | Histórico catalogado; originais não recuperados nesta sessão |
| 17 | 30 | 10 | 40 | Intake registrado; mapeamento por nó pendente |
| 15 | 22 | 8 | 30 | Intake registrado; mapeamento por nó pendente |
| 12 | 44 | 8 | 52 | Intake registrado; mapeamento por nó pendente |
| 10 | 32 | 8 | 40 | Intake registrado; dois complementos com histórico confirmado |
| 8 | 32 | 8 | 40 | Intake registrado; mapeamento por nó pendente |
| 6 | 0 | 0 | 0 | Falta lote completo |
| 4 | 16 | 0 | 16 | WEBP processados; lacunas/inconsistências |
| 2 | 18 | 0 | 18 | HU faltante; 3-handed sujeito à validação por nó |
| **Total** | **312** | **78** | **390** | **154 catalogadas por nó + 236 no intake** |

As 236 imagens recuperadas são distintas por SHA-256; 36 ranges textuais foram preservados, sem validar seu conteúdo. Todos os 11 ZIPs passaram no teste de integridade. As auditorias de captura de 17/15/12/10/8 BB foram reportadas no chat; isso não é homologação dos 169 combos nem prova independente de cobertura. Em 10 BB os dois complementos identificados são BTN limp → SB fold (Hero BB) e BTN limp → SB fold → BB shove 10 (Hero BTN).

## Arquivamento binário: pendente
Pacote local DeepGT_acervo_20261128.zip, preparado sem recompressão das imagens (bytes individuais intactos), 104191456 bytes. 236 imagens + 36 TXT, com os caminhos `sources/<stack>bb/intake/<3-handed|HU>/`. Manifesto individual esperado em `sources/intake_20261128_manifest.csv`, SHA-256 `a9933db2e86738e624b8e01abfc51dfdf567f44d66743e39b8b6f0eefd582324`. Manifesto dos arquivos ZIP de origem em `sources/intake_20261128_archives.csv`. Não declarar upload dos binários até confirmar a presença e hashes no GitHub. O pacote não contém os 154 originais dos três stacks superiores; estes deverão ser recuperados de seus ZIPs/prints anteriores. Os 16 WEBP de 4 BB são versões processadas; solicitar capturas originais. Os dois complementos de 10 BB foram recebidos como JPG 709×1536, resolução original não confirmada. Repositório público: publicar somente material cuja distribuição esteja autorizada.

## Pendências de captura
- 6 BB: ambos os lotes.
- 2 BB: HU nativo inteiro; árvore prevista SB inicial, SB limp → BB, SB limp → BB shove → SB, SB shove → BB. Confirmar outras ações oferecidas.
- 4 BB: HU nativo inteiro; BTN limp → SB shove → BB call → BTN; BTN limp → SB shove → BB fold → BTN (imagem associada é inconsistente); BTN limp → SB call → BB shove → BTN (imagem corretamente identificada ausente). Confirmar histórico e substituir versões processadas por originais.
- 25/23/20 BB: recuperar binários originais; preservar registro histórico.

## Próximos passos documentais
1. Transferir pacote local ao GitHub por Git autenticado e verificar manifesto.
2. Recuperar originais dos stacks altos e completar capturas faltantes.
3. Mapear as 236 entradas para os nós exatos, só então atualizar PREFLOP_REGISTRY e regenerar PREFLOP_DASHBOARD pelo gerador existente. Preservar números 1–154.
4. Extrair frequências e distinguir reach de distribuição condicional em análise offline separada; não alterar código estratégico ou escopo vigente sem decisão própria.

Nenhuma promoção ou alteração de baseline, estratégia, RNG, roteamento, frequência ou gate nativo foi realizada.

## Atualização — 6 BB, HU 2 e 4 BB (28/11/2026)
Este checkpoint substitui os totais e pendências de captura anteriores.

| Stack | 3-handed recebido | HU recebido (nós distintos) | Situação de captura |
|---:|---:|---:|---|
| 25 | 44 | 12 | Completa conforme auditoria histórica |
| 23 | 44 | 12 | Completa conforme auditoria histórica |
| 20 | 30 | 12 | Completa conforme auditoria histórica |
| 17 | 30 | 10 | Completa conforme auditoria anterior |
| 15 | 22 | 8 | Completa conforme auditoria anterior |
| 12 | 44 | 8 | Completa conforme auditoria anterior |
| 10 | 32 | 8 | Completa conforme auditoria anterior |
| 8 | 32 | 8 | Completa conforme auditoria anterior |
| 6 | 28 | 4 | Nenhuma lacuna identificada nos menus |
| 4 | 16 | 2 | 3-handed inconsistências anteriores; HU ramo limp indisponível |
| 2 | 18 | 4 | HU 4/4; 3-handed conforme auditoria anterior |
| Total | 340 | 88 | 428 registros de cenário estimados, 429 arquivos de imagem incluindo uma repetição conhecida |

39 arquivos novos (32 de 6 BB, 7 inline); 39 SHA-256 distintos neste lote. Duas capturas de SB inicial 4 BB, uma com limp selecionado; não contar como dois nós. Legenda SB HU 4: fold 26,10%, limp 0,03%, shove 73,86%. Usuário relata que após clicar limp o aplicativo não exibe BB; causa não confirmada. Marcar nó BB após limp como indisponível na fonte segundo relato; eventual resposta SB após shove é condicional à existência dessa ação. Não imputar frequências. HU 2 BB: quatro históricos visíveis, completo. 6 BB: 28 3-handed + 4 HU; mapeamento visual provisório individual no intake. Persistem três solicitações de confirmação/captura 3-handed de 4 BB e substituição de WEBP processados. 275 entradas recentes no registro de intake, 154 no registro histórico. Complemento local `DeepGT_acervo_complemento_6bb_HU2_HU4.zip` inclui 39 imagens e dois manifestos. SHA-256 do manifesto individual: `8739148f0b8b77976245c4acd1f595de368268b2a94d2d72d8d3c773231a138d`. Binários ainda pendentes de upload. Não alterar release ou código.
