// Offline reproducible builder. Inputs: exact R10o DOC01 and DeepGT 2026-11-27 blob.
const fs=require('node:fs');const crypto=require('node:crypto');
function build(base,gt){
 const must=(v,m)=>{if(!v)throw Error(m)};
 const split=s=>{const p=s.split(/(?=^##[^#\r\n]+##)/m),d=new Map;for(const t of p.slice(1)){const k=t.split(/\r?\n/)[0].slice(2,-2);must(!d.has(k),"duplicate "+k);d.set(k,t)}return {prefix:p[0],d}};
 const nl="\r\n", norm=s=>s.replace(/\r\n/g,"\n"), cr=s=>norm(s).replace(/\n/g,nl);
 const {prefix,d:x}=split(base),{d:y}=split(gt);must(x.size===1288&&y.size===2448,"parent section counts");
 const extra=[...y].filter(([k])=>!x.has(k));must(extra.length===1175,"overlay count");
 must(extra.every(([k])=>/^f\$(?:GT|chart_)|^list_|^f\$ini_function_on_handreset$/.test(k)),"unexpected overlay");
 const m=new Map(x); const patch=(k,fn)=>{const z=m.get(k);must(z!==undefined,"missing "+k);const out=fn(z);must(out!==z,"no change "+k);m.set(k,out)};
 const insertAfter=(s,anchor,body)=>{must(s.split(anchor).length===2,"anchor "+anchor);return s.replace(anchor,anchor+body)};
 const addEnd=(s,body)=>{const i=s.search(/[\r\n]+$/);must(i>=0,"trailing newline missing");return s.slice(0,i)+nl+cr(body).trimEnd()+s.slice(i)};
 patch("notes",s=>insertAfter(s,"##notes##"+nl,cr("// DEEPGT R10O-01 - OFFLINE SIMULATION CANDIDATE - 2026-11-28\n// Exact R10o DOC01 inherited; original 545 lists and all postflop sections retained.\n// Overlay: classified DeepGT 27 Nov, 154 charts; ante admitted as approximation.\n// Capture initial stack after inherited snapshots; retry invalid first snapshot only.\n// Preserve source chart frequencies, own prescribed sizes, and off-tree fallback.\n// Static checks/model only; native parser/replay and complete coverage not established.\n")));
 patch("f$ini_function_on_startup",s=>addEnd(s,"\n+ me_st_GTDecision_0\n+ me_st_GTRandom_0\n+ me_st_GTInitialStack_0\n+ me_st_GTPrevNode_0\n+ me_st_GTNode_0"));
 patch("f$ini_function_on_my_turn",s=>addEnd(s,`// GT: all inherited R10o snapshot writes precede the first valid chart snapshot.
When IsPreflop && ismyturn && f$FirstAction && f$GT_DecisionIndex = 1 && me_re_GTInitialStack <= 0 && f$EffectiveStack_BKP > 0 Set me_st_GTInitialStack_f$EffectiveStack_BKP
// Never consume a decision index while its initial-stack snapshot is invalid.
When IsPreflop && ismyturn && me_re_GTInitialStack > 0 && f$GT_DecisionIndex > me_re_GTDecision Set me_st_GTPrevNode_me_re_GTNode
When IsPreflop && ismyturn && me_re_GTInitialStack > 0 && f$GT_DecisionIndex > me_re_GTDecision Set me_st_GTNode_0
When IsPreflop && ismyturn && me_re_GTInitialStack > 0 && f$GT_DecisionIndex > me_re_GTDecision Set me_st_GTRandom_random
When IsPreflop && ismyturn && me_re_GTInitialStack > 0 && f$GT_DecisionIndex > me_re_GTDecision Set me_st_GTDecision_f$GT_DecisionIndex`));
 const gtPre=norm(y.get("f$preflop"));const match=gtPre.match(/When f\$GT_RandomReady Set me_st_GTNode_f\$GT_ChartNode\n[\s\S]*?When f\$GT_RoutedAction = 3 Return BetMax Force\n/);must(match,"GT dispatch missing");
 const dispatch=cr("// DeepGT: chart ownership for resolved high-stack nodes only; preserve R10o fallback.\n"+match[0]);
 patch("f$preflop",s=>insertAfter(s,"When bblind <= 0 || f$bblind_BKP <= 0 || f$EffectiveStack_BKP <= 0 Beep Force"+nl,dispatch));
 const mechanical=new Map([
 ["currentbet_smallblindchair","f$GT_SBCurrentBet"],["currentbet_bigblindchair","f$GT_BBCurrentBet"],["balance_smallblindchair","f$GT_SBBalance"],["balance_bigblindchair","f$GT_BBBalance"],["smallblindchair","f$R10N_OriginalSmallBlindChair"],["bigblindchair","f$R10N_OriginalBigBlindChair"],["nplayersdealt","f$GT_OriginPlayers"]]);
 const re=new RegExp("(?<![\\w$])("+[...mechanical.keys()].join("|")+")(?![\\w$])","g");
 const changedGT=[];let charts=0;
 for(const [k,raw] of extra){
  let t=norm(raw);
  if(k.startsWith("f$GT_")){
   if(k==="f$GT_RandomReady"){t=t.replace("IsPreflop && ismyturn && f$GT_DecisionIndex > 0","IsPreflop && ismyturn && me_re_GTInitialStack > 0 && f$GT_DecisionIndex > 0")}
   if(k==="f$GT_ValidGeometry"){must(t.includes(" || ante != 0"),"ante guard");t=t.replace(" || ante != 0","");}
   if(k==="f$GT_ChartNode"){t=t.replace("otherwise R10m","otherwise R10o")}
   if(k==="f$GT_Stack_25"){t=t.replace("R10m","R10o")}
   t=t.split("\n").map(l=>l.trimStart().startsWith("//")?l:l.replace(re,v=>mechanical.get(v))).join("\n");
  }
  if(t!==norm(raw))changedGT.push(k);
  if(/^f\$GTStudy_|^f\$chart_|^list_/.test(k)){must(t===norm(raw),"chart changed "+k);charts++}
  m.set(k,cr(t));
 }
 const newHelpers=[["f$GT_OriginPlayers","When f$R10N_ThreeSeatGeometry Return 3 Force\nWhen Others Return nplayersdealt Force"]];
 for(const [side,role,rawRole] of [["SB","Small","smallblindchair"],["BB","Big","bigblindchair"]]){
  const pos="f$R10N_Original"+role+"BlindChair";
  for(const [suffix,symbol] of [["CurrentBet","currentbet"],["Balance","balance"]]){
   const lines=[`When ${pos} = ${rawRole} Return ${symbol}_${rawRole} Force`,...Array.from({length:3},(_,i)=>`When ${pos} = ${i} Return ${symbol}${i} Force`),"When Others Return -1 Force"];
   newHelpers.push([`f$GT_${side}${suffix}`,lines.join("\n")]);
  }
 }
 for(const [k,v] of newHelpers){must(!m.has(k),"helper collision");m.set(k,cr(`##${k}##\n// Mechanical adapter to the inherited R10o position proof.\n${v}\n\n`))}
 const output=prefix+[...m.values()].join("");
 const z=split(output).d;must(z.size===2468,"output sections "+z.size);
 const inheritedChanges=[...x].filter(([k,v])=>z.get(k)!==v).map(([k])=>k);
 must(JSON.stringify(inheritedChanges)===JSON.stringify(["notes","f$ini_function_on_startup","f$ini_function_on_my_turn","f$preflop"]),"inherited scope "+inheritedChanges);
 must([...x].filter(([k])=>k.startsWith("list")).length===545,"list count");must([...x].filter(([k])=>k.startsWith("list")).every(([k,v])=>z.get(k)===v),"inherited list change");
 must(z.get("f$preflop").replace(dispatch,"")===x.get("f$preflop"),"preflop inverse");
 const routeIds=[...z.get("f$GT_ChartNode").matchAll(/Return ([1-9]\d*) Force/g)].map(m=>+m[1]);const dispatchIds=[...z.get("f$GT_RoutedActionRaw").matchAll(/When me_re_GTNode = (\d+) Return f\$GTStudy_Action_(\d+) Force/g)];
 must(routeIds.length===154&&routeIds.every((v,i)=>v===i+1),"route IDs");
 must(dispatchIds.length===154&&dispatchIds.every((v,i)=>+v[1]===i+1&&+v[2]===i+1),"dispatch IDs");
 must([...z.get("f$GT_RaiseSize").matchAll(/When me_re_GTNode = \d+ Return [\d.]+ Force/g)].length===33,"size count");
 const refs=s=>new Set([...s.split(/\r?\n/).map(l=>l.split("//")[0]).join("\n").matchAll(/f\$[A-Za-z0-9_]+/g)].map(m=>m[0]));
 const preexisting=new Set([...refs(base)].filter(k=>!x.has(k)).concat([...refs(gt)].filter(k=>!y.has(k))));
 const unresolved=[...refs(output)].filter(k=>!z.has(k)&&!preexisting.has(k));must(unresolved.length===0,"new unresolved "+unresolved);
 must(!/[^\x09\x0a\x0d\x20-\x7e]/.test(output),"non ASCII");
 const model=(st,ix,es,first)=>{const r={...st};if(first&&ix===1&&r.stack<=0&&es>0)r.stack=es;if(r.stack>0&&ix>r.ix){r.prev=r.node;r.node=0;r.draws++;r.ix=ix}return r};let checks=0;
 for(const invalid of [-1,0])for(const good of [8,17,17.01,20,20.01,23,23.01,40]){let st={stack:0,ix:0,node:0,prev:0,draws:0};st=model(st,1,invalid,true);must(st.ix===0&&st.draws===0&&st.stack===0,"invalid snapshot");checks++;st=model(st,1,good,true);must(st.stack===good&&st.ix===1&&st.draws===1,"valid retry");checks++;st=model(st,1,1,true);must(st.stack===good&&st.draws===1,"duplicate");checks++;st.node=1;st=model(st,2,5,false);must(st.stack===good&&st.draws===2&&st.prev===1,"continuation");checks++;st=model(st,1,20,false);must(st.ix===2&&st.draws===2,"regression");checks++}
 return {output,report:{inherited:x.size,outputSections:z.size,inheritedChanges,unchangedInherited:x.size-inheritedChanges.length,overlay:extra.length,unchangedChartSections:charts,changedGT,newHelpers:newHelpers.map(v=>v[0]),routes:routeIds.length,dispatches:dispatchIds.length,raiseSizes:33,modelChecks:checks,ascii:true,unresolvedNewRefs:unresolved,bytes:output.length}};
}
const [basePath,gtPath,outPath]=process.argv.slice(2);if(!outPath)throw Error('Usage: node build_DeepGT_R10o.cjs BASE GT OUT');const base=fs.readFileSync(basePath,'utf8'),gt=fs.readFileSync(gtPath,'utf8');const hash=s=>crypto.createHash('sha1').update('blob '+Buffer.byteLength(s)+'\0').update(s).digest('hex');if(hash(base)!=='41182b9f160115fa081404619f78b95a465cce30'||hash(gt)!=='33fd5003e0a8566ab0f50c064ffdff940995c94f')throw Error('Parent hash mismatch');const r=build(base,gt);fs.writeFileSync(outPath,r.output);console.log(JSON.stringify({...r.report,gitBlob:hash(r.output)},null,2));
