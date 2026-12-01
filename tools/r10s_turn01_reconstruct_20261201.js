"use strict";
// Reproducible offline reconstruction. Usage: node r10s_turn01_reconstruct_20261201.js DeepCrusher|DeepGT|DeepGTX input.txt output.txt
const fs=require('node:fs');
const variants=[
  {
    "name": "DeepCrusher",
    "repo": "pmartins87/DeepCrusher",
    "branch": "audit/r10s-turn01-reconstructed-offline-20261201",
    "parent": "41cba01b3090a5762384b91c8d6260ac70bafbb7",
    "parentSha": "0a261cf0b255b6d26970436bb7717c5bcbf5cd4ec5cb25f9e68a41da9dbc4a54",
    "sections": 1308,
    "originalTurnSha": "df834182062b8627c23ed4007fec9ee9ca344cc9e66544adb3ebfacdbc63db31",
    "path": "artifacts/r10/DeepCrusher_R10s_TURN01_RECONSTRUCTED_OFFLINE.txt"
  },
  {
    "name": "DeepGT",
    "repo": "pmartins87/DeepGT",
    "branch": "audit/r10s-turn01-reconstructed-offline-20261201",
    "parent": "2620cb4e8535d4840c36af38fd4f188ed7cd4a66",
    "parentSha": "6b5fafcacc16ba68bcd35838f7c9550b65bdd797a2609bf5c3d6a8cd5a8e7cd9",
    "sections": 2488,
    "originalTurnSha": "b217c2366cfdc03011c795addb10e7bf6583aa9c2b9124ae25138f6237d4d0bf",
    "path": "src/DeepGT_R10s_TURN01_RECONSTRUCTED_OFFLINE.txt"
  },
  {
    "name": "DeepGTX",
    "repo": "pmartins87/DeepGT",
    "branch": "audit/deepgtx-r10s-turn01-reconstructed-offline-20261201",
    "parent": "922340dc9e03e26b42f5360b1def5a40ed59efef",
    "parentSha": "396d0002cb5e24802551491abc8e22d30278c5475e0a9f7338aeabaf521b8667",
    "sections": 3349,
    "originalTurnSha": "e041f8ac948c0fe01ac958772ae45071df31c0a7a4ac62ab937aabe76005c78d",
    "path": "src/DeepGTX_R10s_TURN01_RECONSTRUCTED_OFFLINE.txt"
  }
];
const shaConstants=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298];
const helperName="f$R10S_T01_TurnTPContinuation";
const target="f$move_turn_Call_vs_Normal_Cbet";
const helperLines=[
  "// TURN01 RECONSTRUCTED OFFLINE - contract recovery from the documented audit, NOT the missing original bytes.",
  "// Residual ordinary-price TP defense only; no new source rule, no raise/sizing or global classifier changes.",
  "// Price proof: a two-player flop call of at most half pot implies 4*flop bet <= turn common pot.",
  "// Fail closed on absent or inconsistent native history, card, monetary, position or legal-call proof.",
  "// Native replay and comparison against the lost original are not certified. Do not deploy.",
  "When !IsTurn || !HandIsHeadsup || nopponentsplaying != 1 || !(f$game_3wBBvBTN || f$game_3wBBvSB) || (f$game_3wBBvBTN && f$game_3wBBvSB) || !f$Init_Villain || f$Init_GotRaised_Or_Isolated Return false Force",
  "When !BotCalledOnFlop || BotRaisedOnFlop || didcallround2 != 1 || didraisround2 != 0 || didbetsizeround2 != 0 || didalliround2 != 0 Return false Force",
  "When didcallround3 != 0 || didraisround3 != 0 || didbetsizeround3 != 0 || didalliround3 != 0 || currentbet != 0 Return false Force",
  "When !f$R10Q_ValidPostflopCards || !f$R10Q_LegalCall || f$ChipsERROR || f$BitsERROR || f$PotERROR || bblind <= 0 || bblind != f$bblind_BKP || potcommon <= 0 Return false Force",
  "When headsupchair < 0 || headsupchair > 9 || headsupchair = userchair || currentbet_headsupchair <= 0 || potplayer != currentbet_headsupchair || call > currentbet_headsupchair || (call != balance && call != currentbet_headsupchair) Return false Force",
  "When call <= 0 || call > balance || (f$AmountToCall_BKP*f$bblind_BKP) < call-0.001 || (f$AmountToCall_BKP*f$bblind_BKP) > call+0.001 || !f$act_1_vs_normalbet || 4*call > 3*potcommon Return false Force",
  "When nplayersround2 != 2 || nplayersround3 != 2 || nbetsround2 <= 0 || 4*bblind*nbetsround2 > potcommon+0.001 Return false Force",
  "When !f$hand_JustTopPair || npcbits <= 0 || pokerval <= pokervalcommon || PairOnBoard || f$turn_Completed || TurnCard >= TopFlopCard || f$hand_dead || f$hand_zombie Return false Force",
  "When f$game_3wBBvBTN && Position = First && didchecround2 = 1 && didchecround3 = 1 && user_DC11R_3wBBvBTN_FlopXC_TP && !user_DC8R_3wBBvBTN_Faced51PlusFlopBet Return true Force",
  "When f$game_3wBBvSB && Position = Last && didchecround2 = 0 && didchecround3 = 0 Return true Force",
  "When Others Return false Force"
];
function sha256(s){if(/[^\x00-\x7f]/.test(s))throw Error("not ASCII");let n=s.length,L=Math.ceil((n+9)/64)*64,b=new Uint8Array(L);for(let i=0;i<n;i++)b[i]=s.charCodeAt(i);b[n]=128;for(let j=0;j<8;j++)b[L-1-j]=Math.floor(n*8/2**(8*j))%256;let h=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19],w=new Uint32Array(64);const r=(x,n)=>(x>>>n)|(x<<(32-n));for(let p=0;p<L;p+=64){for(let j=0;j<16;j++)w[j]=(b[p+4*j]<<24)|(b[p+4*j+1]<<16)|(b[p+4*j+2]<<8)|b[p+4*j+3];for(let j=16;j<64;j++){let x=w[j-15],y=w[j-2];w[j]=(w[j-16]+(r(x,7)^r(x,18)^(x>>>3))+w[j-7]+(r(y,17)^r(y,19)^(y>>>10)))>>>0;}let [a,c,d,e,f,g,i,j]=h;for(let t=0;t<64;t++){let z=(j+(r(f,6)^r(f,11)^r(f,25))+((f&g)^(~f&i))+shaConstants[t]+w[t])>>>0;let q=((r(a,2)^r(a,13)^r(a,22))+((a&c)^(a&d)^(c&d)))>>>0;[a,c,d,e,f,g,i,j]=[(z+q)>>>0,a,c,d,(e+z)>>>0,f,g,i];}h=h.map((x,k)=>(x+[a,c,d,e,f,g,i,j][k])>>>0)}return h.map(x=>x.toString(16).padStart(8,"0")).join("")}

function insist(b,m){if(!b)throw Error(m)}

function sections(s){const a=[...s.matchAll(/^##([^#\r\n]+)##\r\n/gm)];const out=new Map;for(let i=0;i<a.length;i++){const n=a[i][1];insist(!out.has(n),"duplicate "+n);out.set(n,s.slice(a[i].index,i+1<a.length?a[i+1].index:s.length));}return out}

function build(parent,v){
  insist(sha256(parent)===v.parentSha,"wrong exact RIVER01 parent");
  insist(!/(?<!\r)\n/.test(parent),"non-CRLF newline");
  const old=sections(parent);
  insist(old.size===v.sections&&old.has(target)&&old.has("notes"),"wrong parent sections");
  insist(!old.has(helperName)&&!parent.includes(helperName),"helper already present");
  const t=old.get(target),needle="When Others Return false Force\r\n",i=t.lastIndexOf(needle);
  insist(i>=0&&t.slice(i+needle.length).trim()==="","terminal fallback changed");
  const newT=t.slice(0,i)+"// TURN01 reconstructed offline: preserve all earlier returns.\r\nWhen "+helperName+" Return true Force\r\n"+t.slice(i);
  const notes=[
   "// R10S TURN01 RECONSTRUCTED OFFLINE - 2026-12-01.",
   "// Exact RIVER01 parent SHA256 "+v.parentSha+".",
   "// Rebuild documented residual call contract only; missing original TURN01 SHA256 "+v.originalTurnSha+".",
   "// New artifact identity. Original implementation and native replay are not certified. Do not deploy.",
   ""
  ].join("\r\n");
  const output=parent.replace(old.get("notes"),old.get("notes").replace("##notes##\r\n","##notes##\r\n"+notes)).replace(t,newT)+(parent.endsWith("\r\n\r\n")?"":"\r\n")+"##"+helperName+"##\r\n"+helperLines.join("\r\n")+"\r\n\r\n";
  const next=sections(output),modified=[...old.keys()].filter(k=>old.get(k)!==next.get(k)),added=[...next.keys()].filter(k=>!old.has(k));
  insist(next.size===old.size+1&&modified.length===2&&modified.includes("notes")&&modified.includes(target)&&added.length===1&&added[0]===helperName,"unexpected section delta");
  insist(next.get(target)===newT,"target mismatch");
  insist([...old.keys()].filter(k=>k.startsWith("list")).every(k=>old.get(k)===next.get(k)),"handlist change");
  const executable=helperLines.filter(l=>!l.startsWith("//")).join("\n");
  for(const m of executable.matchAll(/f\$[A-Za-z0-9_]+/g))insist(old.has(m[0]),"new unresolved local reference "+m[0]);
  insist((executable.match(/\(/g)||[]).length===(executable.match(/\)/g)||[]).length,"unbalanced parentheses");
  return {output,modified,added,sectionsBefore:old.size,sectionsAfter:next.size,lists:[...old.keys()].filter(k=>k.startsWith("list")).length};
}

function parseExpr(expr,env){
 const tokens=expr.match(/(?:[A-Za-z_$][A-Za-z0-9_$]*|\d+(?:\.\d+)?|&&|\|\||!=|<=|>=|[!<>=+\-*/()])/g)||[];
 insist(tokens.join("")===expr.replace(/\s+/g,""),"unsupported model expression: "+expr);
 let i=0;
 const prec={"||":1,"&&":2,"=":3,"!=":3,"<":4,">":4,"<=":4,">=":4,"+":5,"-":5,"*":6,"/":6};
 function atom(){let t=tokens[i++];if(t==="!")return !atom();if(t==="-")return -Number(atom());if(t==="("){let x=ex(1);insist(tokens[i++]===")","missing )");return x}if(/^\d/.test(t||""))return Number(t);insist(Object.prototype.hasOwnProperty.call(env,t),"missing modeled symbol "+t);return env[t]}
 function ex(min){let a=atom();while(prec[tokens[i]]>=min){let op=tokens[i++],b=ex(prec[op]+1);switch(op){case "||":a=Boolean(a)||Boolean(b);break;case "&&":a=Boolean(a)&&Boolean(b);break;case "=":a=Number(a)===Number(b);break;case "!=":a=Number(a)!==Number(b);break;case "<":a=Number(a)<Number(b);break;case ">":a=Number(a)>Number(b);break;case "<=":a=Number(a)<=Number(b);break;case ">=":a=Number(a)>=Number(b);break;case "+":a=Number(a)+Number(b);break;case "-":a=Number(a)-Number(b);break;case "*":a=Number(a)*Number(b);break;case "/":a=Number(a)/Number(b);break;}}return a}
 let v=ex(1);insist(i===tokens.length,"trailing expression tokens");return v;
}

function actualGuard(helper,env){
 for(let line of helper.split(/\r?\n/)){const m=line.match(/^When (.*?) Return (true|false) Force$/);if(m&&(m[1]==="Others"||parseExpr(m[1],env)))return m[2]==="true";}
 throw Error("missing terminal guard");
}

function fixture(scenario,pct=66.6666666667,pot=180,flopBet=45,bb=30){
 const call=pct*pot/100;
 const oop=scenario==="BTN",ip=scenario==="SB";
 return {
 IsTurn:1,HandIsHeadsup:1,nopponentsplaying:1,"f$game_3wBBvBTN":+oop,"f$game_3wBBvSB":+ip,"f$Init_Villain":1,"f$Init_GotRaised_Or_Isolated":0,
 BotCalledOnFlop:1,BotRaisedOnFlop:0,didcallround2:1,didraisround2:0,didbetsizeround2:0,didalliround2:0,didcallround3:0,didraisround3:0,didbetsizeround3:0,didalliround3:0,currentbet:0,
 "f$R10Q_ValidPostflopCards":1,"f$R10Q_LegalCall":+(call>0),"f$ChipsERROR":0,"f$BitsERROR":0,"f$PotERROR":0,bblind:bb,"f$bblind_BKP":bb,potcommon:pot,
 headsupchair:1,userchair:0,currentbet_headsupchair:call,potplayer:call,call,balance:Math.max(call,500),"f$AmountToCall_BKP":call/bb,"f$act_1_vs_normalbet":+(pct>0&&pct<=76),
 nplayersround2:2,nplayersround3:2,nbetsround2:flopBet/bb,
 "f$hand_JustTopPair":1,npcbits:1,pokerval:2,pokervalcommon:1,PairOnBoard:0,"f$turn_Completed":0,TurnCard:8,TopFlopCard:13,"f$hand_dead":0,"f$hand_zombie":0,
 Position:oop?1:2,First:1,Last:2,didchecround2:+oop,didchecround3:+oop,user_DC11R_3wBBvBTN_FlopXC_TP:+oop,user_DC8R_3wBBvBTN_Faced51PlusFlopBet:0
 }
}

function validateModel(helper){
 let total=0,eligible=0,above52=0;
 const prices=[0,25,50,52,52.001,60,66,75,75.001,76,100,150];
 for(const sc of ["BTN","SB","OTHER"])for(const pct of prices)for(const frac of [0,0.125,0.25,0.251])for(const pair of [0,1])for(const completed of [0,1])for(const raised of [0,1]){
  let s=fixture(sc,pct,200,200*frac,20);s.PairOnBoard=pair;s["f$turn_Completed"]=completed;s.BotRaisedOnFlop=raised;
  const expected=sc!=="OTHER"&&pct>0&&pct<=75&&frac>0&&frac<=0.25&&!pair&&!completed&&!raised;
  const actual=actualGuard(helper,s);
  insist(actual===expected,"grid mismatch "+JSON.stringify({sc,pct,frac,pair,completed,raised,actual,expected}));
  total++;if(actual){eligible++;if(pct>52)above52++}
 }
 const base=fixture("BTN",60,200,50,20);
 const negatives=[
 ["IsTurn",0],["HandIsHeadsup",0],["nopponentsplaying",2],["f$game_3wBBvBTN",0],["f$game_3wBBvSB",1],["f$Init_Villain",0],["f$Init_GotRaised_Or_Isolated",1],
 ["BotCalledOnFlop",0],["BotRaisedOnFlop",1],["didcallround2",2],["didraisround2",1],["didbetsizeround2",1],["didalliround2",1],["didcallround3",1],["didraisround3",1],["didbetsizeround3",1],["didalliround3",1],["currentbet",1],
 ["f$R10Q_ValidPostflopCards",0],["f$R10Q_LegalCall",0],["f$ChipsERROR",1],["f$BitsERROR",1],["f$PotERROR",1],["bblind",0],["f$bblind_BKP",30],["potcommon",0],
 ["headsupchair",-1],["headsupchair",10],["headsupchair",0],["currentbet_headsupchair",0],["potplayer",130],["balance",100],["f$AmountToCall_BKP",5],["f$act_1_vs_normalbet",0],
 ["nplayersround2",3],["nplayersround3",3],["nbetsround2",0],["nbetsround2",2.501],["f$hand_JustTopPair",0],["npcbits",0],["pokerval",1],["PairOnBoard",1],["f$turn_Completed",1],["TurnCard",13],["f$hand_dead",1],["f$hand_zombie",1],
 ["Position",2],["didchecround2",0],["didchecround3",0],["user_DC11R_3wBBvBTN_FlopXC_TP",0],["user_DC8R_3wBBvBTN_Faced51PlusFlopBet",1]
 ];
 insist(actualGuard(helper,base),"positive control failed");
 for(const [k,v] of negatives){insist(!actualGuard(helper,{...base,[k]:v}),"negative escaped: "+k)}
 const ip=fixture("SB",60,200,50,20);
 insist(actualGuard(helper,ip),"IP positive failed");
 for(const [k,v] of [["Position",1],["didchecround2",1],["didchecround3",1]])insist(!actualGuard(helper,{...ip,[k]:v}),"IP negative escaped: "+k);
 const k7=fixture("BTN",100*120/180,180,45,30);k7.TurnCard=8;k7.TopFlopCard=13;
 const t4=fixture("SB",150,80,20,20);t4.currentbet_headsupchair=240;t4.potplayer=240;t4.balance=120;t4.TurnCard=8;t4.TopFlopCard=10;
 insist(actualGuard(helper,k7),"reconstructed K7 failed");
 insist(!actualGuard(helper,t4),"T4 extreme price escaped");
 const t4prices=[25,50,52,60,66,75,76,100,150].map(p=>({pct:p,pass:actualGuard(helper,{...fixture("SB",p,80,20,20),TurnCard:8,TopFlopCard:10})}));
 insist(t4prices.every(x=>x.pass===(x.pct<=75)),"T4 price controls");
 return {grid:total,eligible,above52,singleNegativeControls:negatives.length+3,positiveControls:2,fixtureK7:"model pass; unprinted native fields assumed",fixtureT4Actual150:"model excluded",t4prices};
}
const v=variants.find(x=>x.name===process.argv[2]);insist(v&&process.argv[3]&&process.argv[4],'usage: variant input output');insist(!fs.existsSync(process.argv[4]),'refuse overwrite');const p=fs.readFileSync(process.argv[3],'ascii');const b=build(p,v);const model=validateModel(sections(b.output).get(helperName));fs.writeFileSync(process.argv[4],b.output,'ascii');console.log(JSON.stringify({name:v.name,parentSha:v.parentSha,newSha:sha256(b.output),sectionsBefore:b.sectionsBefore,sectionsAfter:b.sectionsAfter,modified:b.modified,added:b.added,lists:b.lists,model},null,2));
