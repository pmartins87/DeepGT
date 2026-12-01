# DeepGTX R10S RECONCILED OFFLINE — 2026-11-30

Status: **static candidate only; native parser and offline replay pending; no live promotion**.

Executable: `src/DeepGTX_R10s_RECONCILED_OFFLINE.txt`; 3025235 bytes; SHA-256 `28b35fdd407080bf414fec0793f890b8ffcd2a28f16202017643a1a42dd9f460`; Git blob `1ced88dc873ea28d229cd4c250e616cc923ee9a8`. Exact executable parent R10r SHA-256 `dd8c91ef84506620be40300f459deb160f3f491ffc7d63fba4256f1a87829c16`. This branch descends from the previously published parallel R10S for documentary history only; the executable was independently rebuilt from exact R10r, not from that alternate R10S. Existing branches and files are preserved. Do not conflate the two R10S candidates.

## Approved bounded scope
- 01A: contributed redraw in the documented AQ turn case, local scope; no global draw classifier edit.
- 01B: narrow A4 river defense up to 25% under proven history/texture constraints; preserve KQ turn and JT river behavior.
- 02 revised: vulnerable genuine 2P/set/trips after native HUBB TP probe on completed river: 25% for high/multiple missing straight ranks or one-card flush, 33% intermediate or residual threat, 50% low; safe board keeps previous sizing. J3 model 25%. Heuristic, not solver/EV proof. Existing commitment and raise defense retained.
- 03: legacy BTN RRC all-in continuation and >14 to 10–14 BB RCF normal continuation, limited to compatible history. No blanket premium no-fold rule or global stack freeze. Preserve chart priority/RNG and ranges.
- 04A: independent equal-post three-way free-check proof and residual free-check fallback. 52 iPoker all-in-intent/fold-label records remain unresolved execution/log issue; no strategic workaround.
- 04B: A7o partial BB and J4o SB facing shove proof, independent of hole cards; nominal recovery and existing first-orbit aggression recognition, no direct call-price rewrite or imposed action. J4o nominal 60 inferred from SB and next hand, no visual confirmation. Eight additional latent captures had correct effective BB and no later decision; no speculative expansion.

## Static audit
3340 -> 3345; 3330 unchanged; 1491 handlists. Nine existing executable functions and notes changed, five helpers added, none removed. Across package: 7 build scripts rerun, 21/21 intermediate files and 7/7 manifests reproduced exactly; 7,233 historical decision records inspected, 4,060 initial captures, 2 effective BB-underestimate cases, 8 latent capture-only cases. All 2,953 handlists unchanged; no commitment-50%, chart frequencies or RNG edits. These are static comparisons and expression-model checks, not native simulation or evidence of profit.

## Gates and stop rule
1. Offline parser/load on exact file; stop on any parser, unknown symbol or syntax error.
2. Offline targeted replay of source fixtures and negative controls, including sizing boundaries, memory reset, chart ownership, free check, actual call price and both partial BB cases. Stop on unexpected behavior or monetary discrepancy.
3. Bounded matched offline regression against frozen R10r; keep unresolved executor anomalies separate. No live deployment, no merge or promotion. No new speculative corrections before evidence. If a gate fails, document and correct forward in a new candidate.
