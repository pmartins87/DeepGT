// Offline integration builder; exact parent Git blob verification.
const fs=require('node:fs'),crypto=require('node:crypto');
function build(p,g,o){
 const must=(v,msg)=>{if(!v)throw Error(msg)};
 const parse=s=>{const a=s.split(/(?=^##[^#\r\n]+##)/m);const prefix=a.shift(),m=new Map();for(const t of a){const k=t.split(/\r?\n/)[0].slice(2,-2);must(!m.has(k),"duplicate "+k);m.set(k,t)}return {prefix,m}};
 const [a,b,c]=[p,g,o].map(parse);must(a.m.size===1289&&b.m.size===2468&&c.m.size===1288,"parents");
 const n="\r\n",m=new Map(a.m);
 const note="// DEEPGT R10P-01 - OFFLINE SIMULATION CANDIDATE - 2026-11-28"+n+"// Parent: exact R10p UNIV01; overlay: DeepGT R10o-01, charts unchanged."+n+"// Universal technical proofs inherited; no added network gates."+n+"// Preserve initial stack snapshot, RNG, antecedent history and chart dispatch."+n+"// Native parser/replay and full coverage remain pending."+n;
 const notesAnchor="##notes##"+n;
 must(a.m.get("notes").split(notesAnchor).length===2,"notes anchor");
 m.set("notes",a.m.get("notes").replace(notesAnchor,notesAnchor+note));
 const append=(k,anchor)=>{const old=c.m.get(k),oldgt=b.m.get(k),base=a.m.get(k);const i=oldgt.indexOf(anchor);must(i>=0&&oldgt.indexOf(anchor,i+1)<0,"unique "+anchor);const suffix=oldgt.slice(i);const oldPrefix=oldgt.slice(0,i);must(oldPrefix.trimEnd()===old.trimEnd(),"inherited old prefix "+k);const newText=base.trimEnd()+n+suffix;must(newText.slice(0,newText.indexOf(anchor)).trimEnd()===base.trimEnd(),"new base prefix "+k);m.set(k,newText);return suffix};
 const start=append("f$ini_function_on_startup","+ me_st_GTDecision_0");
 const turn=append("f$ini_function_on_my_turn","// GT: all inherited R10o snapshot writes");
 const dispatch=b.m.get("f$preflop").match(/\/\/ DeepGT: chart ownership for resolved high-stack nodes only; preserve R10o fallback\.\r\n[\s\S]*?When f\$GT_RoutedAction = 3 Return BetMax Force\r\n/);
 must(dispatch,"dispatch");
 must(b.m.get("f$preflop").replace(dispatch[0],"")===c.m.get("f$preflop"),"old inverse");
 const anchor="When bblind <= 0 || f$bblind_BKP <= 0 || f$EffectiveStack_BKP <= 0 Beep Force"+n;
 must(a.m.get("f$preflop").split(anchor).length===2,"new dispatch anchor");
 m.set("f$preflop",a.m.get("f$preflop").replace(anchor,anchor+dispatch[0]));
 const extra=[...b.m].filter(([k])=>!c.m.has(k));must(extra.length===1180,"extra count");
 for(const [k,v] of extra){must(!m.has(k),"overlay collision "+k);m.set(k,v)}
 const out=a.prefix+[...m.values()].join(""),z=parse(out).m;
 must(z.size===2469,"output count");
 const changed=[...a.m].filter(([k,v])=>z.get(k)!==v).map(([k])=>k);
 must(JSON.stringify(changed)===JSON.stringify(["notes","f$ini_function_on_startup","f$ini_function_on_my_turn","f$preflop"]),"changed "+changed);
 must(z.get("f$preflop").replace(dispatch[0],"")===a.m.get("f$preflop"),"new inverse");
 must(extra.every(([k,v])=>z.get(k)===v),"overlay modified");
 const lists=[...a.m].filter(([k])=>k.startsWith("list"));must(lists.length===545&&lists.every(([k,v])=>z.get(k)===v),"lists");
 const chart=extra.filter(([k])=>/^f\$GTStudy_|^f\$chart_|^list_/.test(k));must(chart.length===1142,"chart count");
 const nodes=[...z.get("f$GT_ChartNode").matchAll(/Return ([1-9]\d*) Force/g)].map(x=>+x[1]);
 const ds=[...z.get("f$GT_RoutedActionRaw").matchAll(/When me_re_GTNode = (\d+) Return f\$GTStudy_Action_(\d+) Force/g)];
 must(nodes.length===154&&nodes.every((x,i)=>x===i+1)&&ds.length===154&&ds.every((x,i)=>+x[1]===i+1&&+x[2]===i+1),"routes");
 const sz=[...z.get("f$GT_RaiseSize").matchAll(/When me_re_GTNode = \d+ Return [\d.]+ Force/g)].length;must(sz===33,"sizes");
 const refs=s=>new Set([...s.split(/\r?\n/).map(l=>l.split("//")[0]).join("\n").matchAll(/f\$[A-Za-z0-9_]+/g)].map(x=>x[0]));
 const prior=new Set([...refs(p)].filter(k=>!a.m.has(k)).concat([...refs(g)].filter(k=>!b.m.has(k))));
 const unresolved=[...refs(out)].filter(k=>!z.has(k)&&!prior.has(k));must(!unresolved.length,"undefined "+unresolved);
 must(!/[^\x09\x0a\x0d\x20-\x7e]/.test(out),"nonASCII");
 const gates=extra.filter(([k,v])=>v.split(/\r?\n/).some(l=>!l.trimStart().startsWith("//")&&/network\$/.test(l))).map(([k])=>k);
 must(!gates.length,"overlay network gates");
 const order=z.get("f$ini_function_on_my_turn");must(order.indexOf("me_st_R10NLimpCommon_potcommon")<order.indexOf("Set me_st_GTInitialStack_"),"ante state order");
 must(order.indexOf("Set me_st_BigBlindBackup_")<order.indexOf("Set me_st_GTInitialStack_"),"BB before GT");
 must(order.indexOf("Set user_BlindsERROR")<order.indexOf("Set me_st_GTInitialStack_"),"flag before GT");
 const upDiff=[...c.m].filter(([k,v])=>a.m.get(k)!==v).map(([k])=>k);
 return {out,report:{bytes:out.length,sections:z.size,inherited:a.m.size,unchangedInherited:a.m.size-changed.length,changed,upDiff,overlay:extra.length,chartSections:chart.length,lists:lists.length,nodes:nodes.length,dispatch:ds.length,sizes:sz,newUndefined:unresolved,networkGates:gates,ascii:true,callbackOrder:true}};
}
const [p,g,o,out]=process.argv.slice(2);if(!out)throw Error('Usage: node build_DeepGT_R10p.cjs R10p R10oGT R10o OUTPUT');const inputs=[p,g,o].map(x=>fs.readFileSync(x,'utf8'));const hash=s=>crypto.createHash('sha1').update('blob '+Buffer.byteLength(s)+'\0').update(s).digest('hex');const expected=["cf31c49c438ea65cc9381c5d232b7a5dbaf550c9","c83373d8a6f5291326c8a36511c65113a4e4065b","41182b9f160115fa081404619f78b95a465cce30"];if(inputs.some((s,i)=>hash(s)!==expected[i]))throw Error('parent mismatch');const result=build(...inputs);fs.writeFileSync(out,result.out);console.log(JSON.stringify({...result.report,gitBlob:hash(result.out)},null,2));
