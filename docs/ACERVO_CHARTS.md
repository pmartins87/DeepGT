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
