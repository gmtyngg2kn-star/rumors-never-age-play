// The life around the fights: contracts, wounds, the inn, growing up, growing old, and the story told at the end.
{
const ui=document.getElementById('ui'),R=Math.random,ri=(a,b)=>a+Math.floor(R()*(b-a+1)),any=a=>a[Math.floor(R()*a.length)],hit=p=>R()<p,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// Korean particles and counting words
const bat=w=>{const c=w.charCodeAt(w.length-1)-0xAC00;return c>=0&&c<11172&&c%28>0},J=(w,p)=>w+({이:['이','가'],은:['은','는'],을:['을','를'],과:['과','와'],아:['아','야'],이라:['이라','라']}[p]?.[bat(w)?0:1]??(bat(w)&&(w.charCodeAt(w.length-1)-0xAC00)%28!==8?'으로':'로'));
const kage=n=>n>=100?'백':['','열','스물','서른','마흔','쉰','예순','일흔','여든','아흔'][n/10|0]+['','하나','둘','셋','넷','다섯','여섯','일곱','여덟','아홉'][n%10];
const SEA=['겨울','봄','여름','가을'];
// ---- looks
const HAIR=['2a1a1c 4a2c26 6e4630 94663f b88a56','2a1030 5a1a2c 86302e b04e36 d47c4c','0c0c16 181824 2a2a3a 40404e 5c5c68','4a2018 78381e a45a2a cc8440 e8b468','3a2c18 6a5028 9a783c c4a058 e8cc88','2c2030 48384e 68546c 8a748c ac98ac'],WHITE='4a4a58 77788a a6a8b4 cfd0d4 f4f1e8',GREY='3a3a40 5a5a62 7e7e86 a2a2a8 c6c6c8';
const CLOTH=['1c2440 2c3c62 40588a 5b78a8 86a0c4','2a2c30 44484c 62686a 858c88 a9b0a4','2a1c3c 44305e 604680 806498 a68cb4','1a0c14 32121e 541a28 7a2632 a03a3c','3e2c20 5e4430 82623f a98556 cba87a','142c2a 21463f 346456 4f8470 7aa890'],CAPE=['3a1420 5c2028 7e2e2e 9e4238 bc6248','14282a 21403a 34594a 4f7558 72936a','1c1c34 2c2d4e 42466c 5c6488 7b86a4','0e0e18 1a1a28 2a2a3c 3c3c50 505066','4a3418 6e5024 947034 b89450 d8b878','3a2440 583a5c 785078 9a6e94 bc94b0'],STEEL=['2b3150 4a5a82 7d92b4 b4c6d6 eef6f2','4a3a50 7a6478 a8909a d0bab8 f0e2d4','1c1c28 34343f 50505c 74747e a0a0a6'];
const WOOD='4a3020 6e4a2c 94683e b88a54 d0a872';
// ---- people
const HER=['레나','마르타','로제','엘라','나디아','베아','도르카','아녜스','미렐','비올라','실비','에다','타냐','이사라','이레네','클라라','유디트','소피','마야','릴리','그레타','헬가','조안','리나','카밀라','잉그릿','오딜','세실','한나','새벽'],HIS=['토마','이든','하겐','브람','유릭','오스카','카스','리안','펠릭스','고든','잔','루카','한스','모건','에릭','단테','시온','알릭','베른','다리오','게일','휴고','이반','야콥','레오','마틴','닐스','오웬','피에르','롤프'];
const NAMES=[...HER,...HIS],sexOf=n=>HER.includes(n)?'f':'m';
const JOBS=['sword','guard','bow','mage','rogue'],JN=j=>BATTLE.JOB[j].n;
let S,id=1;
const free=()=>any(NAMES.filter(n=>![...S.men,...(S.cubs||[]),...S.alum,...S.gone,...S.dead].some(p=>p.n===n)&&!(S.baby&&S.baby.n===n))||NAMES);
// ---- levels. Five stats; points go in by themselves, by class, by leaning, and for the young by what the mentor is good at
const ST={str:'힘',dex:'민첩',vit:'체력',int:'지능',cha:'말솜씨'},SK=Object.keys(ST);
const BODY={str:1,dex:1,vit:1},MAIN={sword:'str',guard:'str',bow:'dex',mage:'int',rogue:'dex'};
const GROW={sword:{str:5,vit:3,dex:1.5,int:.5,cha:.5},guard:{vit:5,str:4,dex:.5,int:.5,cha:.7},bow:{dex:5,vit:2,str:1.3,int:.8,cha:.5},mage:{int:5.5,vit:2,cha:1,dex:.7,str:.2},rogue:{dex:5,vit:2.2,str:1.4,int:.6,cha:.8},kid:{str:1,dex:1,vit:1.3,int:1,cha:1}};
const MAXLV=30,need=l=>20+l*7,pts=p=>2+Math.round(p.pot*3);
const top2=p=>SK.slice().sort((a,b)=>p.s[b]-p.s[a]).slice(0,2);
const spend=(p,n)=>{const got={},m=age(p)<20&&typeof S!=='undefined'&&S?by(p.mentor):null,w={...GROW[kidp(p)?'kid':p.job]};w[p.lean]+=1.4;if(m){const[a,b]=top2(m);w[a]+=3;w[b]+=1.6}
 const all=SK.reduce((t,k)=>t+w[k],0);while(n--){let x=R()*all,k=SK[0];for(k of SK)if((x-=w[k])<0)break;p.s[k]++;got[k]=(got[k]||0)+1}return got};
// talent is still forming until ten: the years with a wise, kind guardian count. After ten it is fixed and only decides points per level
const nurture=(q,g,y)=>{if(y<=0)return;q.pot=cl(q.pot+y*(g?.014+Math.min(26,ef(g,'int'))*.0009+(g.evil<45?.013:g.evil>=70?-.006:.003):-.004)+(R()-.5)*.03*Math.sqrt(y),.05,1)};
const young=(a0m,mo)=>Math.max(0,Math.min(120,a0m+mo)-Math.min(120,a0m))/12;
// returns a line to show when someone levels up
const learn=(p,x)=>{if(p.lv>=MAXLV||age(p)<10)return'';p.xp+=Math.round(x*(1+mod(p,'exp')/100));let up=0;const got={};while(p.lv<MAXLV&&p.xp>=need(p.lv)){p.xp-=need(p.lv);p.lv++;up++;const g=spend(p,pts(p));for(const k in g)got[k]=(got[k]||0)+g[k]}
 return up?`<b>${p.n} 레벨 ${p.lv}</b> · ${Object.entries(got).map(([k,v])=>`${ST[k]} +${v}`).join(', ')}`:''};
const outfit=(p,lv)=>{p.s={str:5,dex:5,vit:6,int:5,cha:4};p.lean=p.lean||any(SK);p.lv=1;p.xp=0;if(!kidp(p)){p.s[MAIN[p.job]]+=3}spend(p,pts(p)*(lv-1));p.lv=lv;p.eq=p.eq||gear(p);return p};
const lvFor=p=>kidp(p)?1:cl(Math.round(1+(Math.min(age(p),50)-14)*.42+R()*2),1,18);
const mk=o=>{const pot=o.pot??R()*.6+.15,n=o.n||free(),p={id:id++,n,sex:o.sex||sexOf(n),m:(o.age??ri(20,38))*12+ri(0,11),job:o.job||any(JOBS),evil:o.evil??cl(Math.round(R()*55+(hit(.25)?35:0)),0,96),est:o.est??ri(35,65),rel:o.rel??35,pot,w:0,c:{hair:o.hair??ri(0,5),cloth:ri(0,5),cape:ri(0,5),steel:ri(0,2),...o.c},mentor:0,raised:0,saves:0,fights:0};if(age(p)>=10)p.shown=1;return outfit(p,o.lv||lvFor(p))};
// ---- what people carry: w weapon, a armour, t trinket, r keepsake
const IT=ITEMS({J,any}),IC=IT.C;let iid=1;
const forge=(k,o={})=>({id:iid++,k,up:0,h:[],kl:{},at:{},sv:0,dn:0,gv:0,lv:0,...o});
const GX={};const mod=(p,k)=>{let t=0;if(p.eq)for(const s of'watr'){const i=p.eq[s];if(i)t+=IT.mods(i)[k]||0}return t},has=(k)=>S.men.some(p=>mod(p,k)>0),best=k=>Math.max(0,...S.men.map(p=>mod(p,k)));
const hold=(p,i)=>{const l=i.h.at(-1);if(!l||l.n!==p.n)i.h.push({n:p.n,mo:0});return i};
// what somebody of that class and level would already own
const gear=p=>{if(kidp(p))return{};const g=p.job[0]==='r'?'r':{sword:'s',guard:'g',bow:'b',mage:'m'}[p.job],t=p.lv>=11?1:p.lv>=7&&hit(.5)?1:0;return{w:hold(p,forge(g+t)),a:hold(p,forge(p.lv>=9?'a1':'a0'))}};
// people from before there were things to carry
const dressOld=p=>{if(p.eq)return;const g={sword:'s',guard:'g',bow:'b',mage:'m',rogue:'r'}[p.job],w=p.wp||0,a=p.ar||0;p.eq=kidp(p)?{}:{w:hold(p,forge(g+[0,1,1,2,2][w],{up:[0,0,1,0,1][w]})),a:hold(p,forge(['a0','a1','a1','a2','a2'][a],{up:[0,0,1,0,1][a]}))};if(p.relic)p.eq.r=forge('rl',{from:p.relic.from,st:p.relic.k,v:p.relic.v});delete p.relic;delete p.wp;delete p.ar};
const fits=(p,i)=>{const c=IC[i.k];return c.s!=='c'&&(!kidp(p)||c.s==='t'||c.s==='r')&&(!c.j||c.j===p.job)};
const take1=i=>{S.bag=S.bag.filter(x=>x!==i)};
const wear=(p,i)=>{const s=IC[i.k].s,o=p.eq[s];take1(i);if(o)S.bag.push(o);p.eq[s]=hold(p,i)},strip=(p,s)=>{const o=p.eq[s];if(o){S.bag.push(o);delete p.eq[s]}};
const worthy=(p,i)=>{const m=IT.mods(i);return(m.at||0)*1+(m.hp||0)*1+(m.cut||0)*1.2+(m.spd||0)*.3+(m.dodge||0)+(m.ult||0)*.4+(m.first||0)*.1+(i.lv||0)*3};
const age=p=>Math.floor(p.m/12),kidp=p=>age(p)<14&&!p.grown,me=()=>Math.floor(S.m/12);
// bodies fade, heads and tongues do not
const fade=a=>a<14?1:a<20?.80+(a-14)*.033:a<44?1:a<52?.95:a<60?.88:a<68?.78:.66,wise=a=>a<35?1:1+(a-35)*.008;
const ef=(p,k)=>{const a=age(p);return Math.max(1,Math.round((p.s[k]+mod(p,k))*(BODY[k]?fade(a):wise(a))))};
const st=p=>{const k=kidp(p),a=age(p),w=1-p.w*.07,H=1+mod(p,'hp')/100,A=1+mod(p,'at')/100;return k?{hp:Math.round((36+a*1.5+ef(p,'vit'))*H),at:+((2.5+a*.3+Math.max(ef(p,'str'),ef(p,'dex'))*.12)*A).toFixed(1)}
 :{hp:Math.round((66+ef(p,'vit')*3.3)*w*H),at:+((6.6+ef(p,MAIN[p.job])*.62)*w*A).toFixed(1)}};
const tongue=()=>Math.max(0,...S.men.filter(p=>!kidp(p)).map(p=>ef(p,'cha'))),talker=()=>S.men.filter(p=>!kidp(p)).sort((a,b)=>ef(b,'cha')-ef(a,'cha'))[0];
const shine=p=>{const w=p.eq&&p.eq.w,a=p.eq&&p.eq.a,q=w?Math.max(IC[w.k].q,w.lv?Math.min(2,w.lv):0):0,o={};if(w&&w.k.endsWith('0')&&!w.lv)o.blade='4a4640 6e6658 948a76 b8ae96 d8d0b8';else if(q===1)o.blade='3a5a94 5a8cc8 8fc4f0 c8e8ff ffffff';else if(q===2)o.blade='8a5a1c c08a34 f0c25a ffe69a fffbe0';if(a){const k=a.k;if(k==='a0'||k==='a1')o.steel='3e2c20 5e4430 82623f a98556 cba87a';else if(k==='a3')o.steel='4a5270 7e8cae b4c4dc e0ecf6 ffffff';else if(k==='a4')o.steel='1e1630 3a2a58 5c4484 8468b0 b098d4';else if(k==='a5')o.steel='6a7488 98a4b8 c4d0de e6eef6 ffffff'}return o};
const look=p=>({hair:age(p)>=62?WHITE:age(p)>=52?GREY:HAIR[p.c.hair],cloth:CLOTH[p.c.cloth],cape:CAPE[p.c.cape],steel:STEEL[p.c.steel],...(kidp(p)?{blade:WOOD}:shine(p))});
// what gear does beyond plain numbers, so that the word on a contract stays honest
const edge=p=>mod(p,'cut')*.6+mod(p,'dodge')*.55+mod(p,'ult')*.22+mod(p,'first')*.06+(mod(p,'vdead')+mod(p,'vbandit')+mod(p,'vlord'))*.17+(mod(p,'kid')+mod(p,'ally'))*.25;
const crew=()=>[...S.men,...S.cubs],by=i=>crew().find(p=>p.id===i),adults=()=>S.men.filter(p=>!kidp(p)),power=()=>S.men.reduce((a,p)=>{const s=st(p);return a+Math.sqrt(s.hp*s.at)*(1+edge(p)*.6/100)},0);
// bonds: one number per pair, -100 to 100. How two people get on is partly fixed (their ids decide it) and partly how alike they are
const bk=(a,b)=>Math.min(a.id,b.id)+'-'+Math.max(a.id,b.id),bv=(a,b)=>S.bond[bk(a,b)]||0,bump=(a,b,n)=>{if(a!==b)S.bond[bk(a,b)]=cl(Math.round((bv(a,b)+n)*10)/10,-100,100)};
const pair=f=>{const m=S.men;for(let i=0;i<m.length;i++)for(let j=i+1;j<m.length;j++)f(m[i],m[j])};
const fit=(a,b)=>{const d=Math.abs(a.evil-b.evil),x=Math.min(a.id,b.id)*31+Math.max(a.id,b.id)*17;return(d<20?1.6:d>42?-4:.2)+(a.evil<45&&b.evil<45?1:0)+(x%7-3)*.7};
const tie=(a,b)=>{const v=bv(a,b);return v<=-70?'hate':v<=-32?'foe':a.mentor===b.id||b.mentor===a.id?'pupil':S.riv[bk(a,b)]?'riv':v>=42?'ally':''};
const drift=y=>pair((a,b)=>{bump(a,b,fit(a,b)*1.4*y);if(!kidp(a)&&!kidp(b)&&a.job===b.job&&Math.abs(a.lv-b.lv)<=5&&Math.abs(age(a)-age(b))<=14&&!S.riv[bk(a,b)]&&hit(.16*y))S.riv[bk(a,b)]=1});
const TN=k=>BATTLE.TIE[k].n;
// the captain's own health: it buys years at the end
const care=n=>{S.care=cl(S.care+n,0,100)},lap=mo=>{S.m+=mo;crew().forEach(q=>q.m+=mo);if(S.baby)S.baby.m+=mo};
const doom=(a,c)=>a<56?0:.0076*Math.exp(.09*(a-56)+(85-c)/44);
const note=(t,w=1)=>S.log.push({a:me(),t,w});
const inherit=(p,to,heir)=>{const E=p.eq||{};if(to==='dead'){const k=top2(p)[0],v=Math.max(2,Math.round(p.s[k]*.2)),rl=forge('rl',{from:p.n,st:k,v,how:kidp(p)?'':`${J(ST[k],'이라')}면 누구에게도 지지 않던 사람이었다.`});for(const x of'wat')if(E[x]){if(x!=='t')E[x].gv=(E[x].gv||0)+1;S.bag.push(E[x])}if(E.r)S.bag.push(E.r);
   if(age(p)>=16){if(heir){heir.eq=heir.eq||{};const o=heir.eq.r;if(!o||o.v<v){if(o)S.bag.push(o);heir.eq.r=hold(heir,rl);S.news.push(`${J(heir.n,'이')} ${p.n}의 유품을 지니게 되었다. ${ST[k]} +${v}`)}else S.bag.push(rl)}else S.bag.push(rl)}
   const w=E.w;if(w&&(w.lv||IT.years(w)>=8))S.news.push(`${p.n}의 ${J(IT.name(w).replace(/ \+\d$/,''),'이')} 가방에 들어 있다. 아무도 먼저 꺼내지 않는다.`);p.eq={}}
  else if(to==='alum'&&!p.solo&&!p.goes){for(const x of'wat')if(E[x])S.bag.push(E[x]);p.eq={r:E.r}}
  else if(to&&E.w&&E.w.lv)S.news.push(`${J(p.n,'이')} ${J(E.w.nick||IT.name(E.w),'을')} 가지고 갔다.`)};
const leave=(p,to)=>{let heir=null;const T=S.men.includes(p)?S.men.filter(q=>q!==p).map(q=>[q,tie(q,p)]):[];T.forEach(([q,k])=>{if(to==='dead'){if(k==='ally'){q.est=cl(q.est-10,0,100);S.news.push(any([`${J(q.n,'은')} 술을 두 잔 따라 놓고 한 잔만 마신다. 전우 ${p.n}의 자리다.`,`${J(q.n,'이')} ${p.n}의 칼을 허리에 하나 더 찼다.`]))}else if(k==='riv')S.news.push(`${J(q.n,'이')} 마당에 혼자 서 있다. ${J(p.n,'과')} 셈을 끝내지 못했다.`);else if(k==='hate')S.news.push(`${J(q.n,'은')} ${p.n}의 무덤에 오지 않았다. 멀리서 보고만 있었다.`)}else if(k==='ally')q.rel=cl(q.rel-6,0,100)});S.men=S.men.filter(q=>q!==p);S.cubs=S.cubs.filter(q=>q!==p);crew().forEach(q=>{if(q.mentor===p.id){q.mentor=0;q.lost=p.n;if(to==='dead'&&!heir)heir=q}});inherit(p,to,heir);if(to){p.left=S.m;S[to].push(p)}};
const babeOf=()=>{const b=S.baby;if(!b)return null;b.c=b.c||{hair:ri(0,5),cloth:ri(0,5),cape:ri(0,5),steel:ri(0,2)};const g=by(b.g);return{on:g,look:{hair:HAIR[b.c.hair]},g:'b'+(g?BATTLE.JOB[g.job].g:8)+(b.m>=48?'b':'a')}};
const mood=e=>e<20?'올곧음':e<45?'선한 편':e<60?'회색':e<75?'냉혹함':e<90?'잔혹함':'위험함';
// ---- the bar on top of every page: age and season, purse, and three meters. Icons are little drawings, one letter per pixel
const PAL={k:'#1a1020',y:'#f2c46a',o:'#b9782c',w:'#fff6e0',g:'#a9a4b4',d:'#6d6a7c',r:'#d2543f',m:'#8e2f27',p:'#f0a0b4',q:'#c86a86',b:'#8fc4e8',c:'#dff2ff',l:'#8dba5a',n:'#4d7a3a',e:'#e58a3a'};
const draw=t=>{const R=t.split('/'),c=document.createElement('canvas');c.width=c.height=11;const x=c.getContext('2d');R.forEach((l,y)=>[...l].forEach((k,i)=>{if(PAL[k]){x.fillStyle=PAL[k];x.fillRect(i,y,1,1)}}));return c.toDataURL()};
const ICON={gold:draw('...kkkkk.../..kyyyyyk../.kywwyyyok./kywyyoyyyok/kyyyoyoyyok/kyyyoyoyyok/kyyyoyoyyok/kyyyyoyyyok/.kyyyyyyok./..kooooook./...kkkkk...'),
 fame:draw('.....k...../....kyk..../....kyk..../kkkkywykkkk/kyyywwyyyok/.kyyyyyyok./..kyyyyok../..kyyyyok../.kyyokyyok./.kyok.kyok./.kkk...kkk.'),
 inf:draw('..kkkkkkk../.kwwwwwwwk./kwwwwwwwwgk/kwwwwwwwwgk/kwkkwwkkwgk/kwkkwwkkwgk/kwwwkwwwwgk/.kwwwwwwgk./..kwkwkwk../..kgkgkgk../...kkkkk...'),
 care:draw('.kkk...kkk./krrrk.krrrk/krwrrkrrrmk/krwrrrrrrmk/krrrrrrrrmk/krrrrrrrrmk/.krrrrrrmk./..krrrrmk../...krrmk.../....kmk..../.....k.....'),
 bag:draw('...kkkkk.../..ko...ok../.kkkkkkkkk./koeeeeeeeok/kooeeeeeook/kyyyykyyyyk/kooookooook/kooooooooook/kooooooooook/kmmmmmmmmmk/.kkkkkkkkk.'),menu:draw('.kkkkkkkkk./kwwwwwwwwwk/.kkkkkkkkk./.kkkkkkkkk./kwwwwwwwwwk/.kkkkkkkkk./.kkkkkkkkk./kwwwwwwwwwk/.kkkkkkkkk./.........../...........'),
 s0:draw('.....c...../..c..c..c../...c.c.c.../....ccc..../.cc.cbc.cc./ccccbbbcccc/.cc.cbc.cc./....ccc..../...c.c.c.../..c..c..c../.....c.....'),
 s1:draw('...qpp...../..qpppp..../..qpppp.pp./.pppqyqpppq/pppqyyyqppq/qppqyyyqpp./.qq.qyqppq./..ppp.qppp./..pppp.ppp./..qppp..q../...qq......'),
 s2:draw('.....y...../.y...y...y./..y.....y../....yyy..../...ywwyo.../yy.ywyyo.yy/...yyyyo.../....ooo..../..y.....y../.y...y...y./.....y.....'),
 s3:draw('.....e...../....eee..../.e..eye..e./.ee.eye.ee./eeeeeyeeeee/.eeyeyeyee./..eeyyyee../.eeeeyeeee./....ryr..../.....o...../.....o.....')};
const HINT={time:()=>`단장 나이 ${me()}세, ${SEA[Math.floor(S.m%12/3)]}. 의뢰와 휴식마다 시간이 흐른다.`,gold:()=>'금화. 고용, 장비, 약, 휴식에 쓴다. 전멸했을 때 몸값도 된다.',care:()=>`단장 건강 ${Math.round(S.care)}. 쉬면 오르고, 위험한 일을 하면 준다. 낮으면 앓고, 오래 살지 못한다.`,fame:()=>`명성 ${S.fame}. 높을수록 보수가 오른다. 몸값도 함께 오른다.`,inf:()=>`악명 ${Math.round(S.inf)}. 나쁜 일을 하면 오르고, 오래 조용히 지내야 준다.`};
let was=null;
const hud=()=>{if(!S||S.over){was=null;return''}const v={gold:S.gold,care:Math.round(S.care),fame:Math.round(S.fame),inf:Math.round(S.inf)},o=was&&was.id===S?was.v:null,ch=k=>{const d=o?v[k]-o[k]:0;return d?`<u class="${(d>0)===(k!=='inf')?'up':'dn'}">${d>0?'+':''}${d}</u>`:''};was={id:S,v};
 const it=(k,ic,b)=>`<div class="hi ${k}" role="button" tabindex="0" data-h="${k}"><img alt="" src="${ICON[ic]}">${b}</div>`,bar=(k,n,c,low)=>it(k,k,`<span class="mt${low?' low':''}"><em>${n}</em><b>${v[k]}</b><i><i style="width:${v[k]}%;background:${c}"></i></i></span>${ch(k)}`);
 return`<header class="hud" aria-label="단장 정보"><div class="hr">${it('time','s'+Math.floor(S.m%12/3),`<b>${me()}세</b><em>${SEA[Math.floor(S.m%12/3)]}</em>`)}<div class="hb"><div role="button" tabindex="0" data-m="bag" aria-label="가방"><img alt="" src="${ICON.bag}"><span>가방</span>${newer()?'<s></s>':''}</div><div role="button" tabindex="0" data-m="menu" aria-label="메뉴"><img alt="" src="${ICON.menu}"><span>메뉴</span></div></div>${it('gold','gold',`<em>금화</em><b>${v.gold.toLocaleString('ko-KR')}</b>${ch('gold')}`)}</div><div class="hr three">${bar('care','건강','#d2543f',v.care<40)}${bar('fame','명성','#f2c46a')}${bar('inf','악명','#a58ac8')}</div><p class="hx" hidden></p></header>`};
// something in the bag is better than what somebody wears
const newer=()=>S.bag.some(i=>IC[i.k].s!=='c'&&crew().some(p=>fits(p,i)&&worthy(p,i)>(p.eq[IC[i.k].s]?worthy(p,p.eq[IC[i.k].s]):-1)+.01));
const hudOn=(ui=document.getElementById('ui'))=>{ui.querySelectorAll('[data-m]').forEach(b=>{const f=()=>M[b.dataset.m==='bag'?'pack':'menu']({});b.onclick=f;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}});const x=ui.querySelector('.hx');if(!x)return;let on='';ui.querySelectorAll('.hi').forEach(h=>{const f=()=>{on=on===h.dataset.h?'':h.dataset.h;x.hidden=!on;x.textContent=on?HINT[on]():'';ui.querySelectorAll('.hi').forEach(q=>q.classList.toggle('on',q.dataset.h===on))};h.onclick=f;h.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}})};
// ---- pages
let redo=null,M,IN,GD,head1='';
const page=(html,acts={},o={})=>{TOWN.leave();MAP.leave();RUIN.leave();redo=null;document.body.classList.remove('title');const hd=(/<h1[^>]*>(.*?)<\/h1>/.exec(html)||[])[1],come=!ui.firstElementChild||hd!==head1;head1=hd;ui.className=o.bare||(o.ev?'evb':'');ui.dataset.in=come&&!o.bare?1:0;ui.innerHTML=(o.bare?'':hud())+`<div class="pg${o.ev?' ev':''}">${html}${o.foot?`<div class="foot">${o.foot}</div>`:''}</div>`;ui.scrollTop=0;hudOn();{const h=ui.querySelector('.hud');if(h)ui.style.setProperty('--hh',h.offsetHeight+'px')}if(o.at)GD.page(o.at);if(o.ev&&ui.scrollHeight>ui.clientHeight+2){const f=ui.querySelector('.foot');if(f&&f.children.length>2)f.classList.add('duo')}   // the words come first: many answers stand two abreast
born1=performance.now();
 ui.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const[f,...x]=b.dataset.a.split(':');acts[f](...x)});
 ui.querySelectorAll('[data-tb]').forEach(b=>b.onclick=()=>{const[d,t]=b.dataset.tb.split(':');TB[d]=t;ui.querySelectorAll('[data-tb]').forEach(q=>q.setAttribute('aria-selected',q===b));ui.querySelectorAll('.tp').forEach(q=>q.hidden=q.dataset.t!==t);ui.scrollTop=0})};
// the rooms of a house, one at a time: [key, name, badge, what is in it]
const TB={};const rooms=(d,L)=>{const on=L.some(l=>l[0]===TB[d])?TB[d]:L[0][0];return`<div class="tbs" role="tablist">${L.map(([k,n,c])=>`<button role="tab" data-tb="${d}:${k}" aria-selected="${k===on}">${n}${c?`<i>${c}</i>`:''}</button>`).join('')}</div>${L.map(([k,,,h])=>`<section class="tp" data-t="${k}" ${k===on?'':'hidden'}>${h}</section>`).join('')}`};
// a finger that slid is not a press, and a second tap meant for the last page does not answer for the next one
let born1=0,down=null,last1=null;addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY]},true);
document.getElementById('ui').addEventListener('click',e=>{if(!e.isTrusted||!e.detail||!down)return;const n=performance.now(),l=last1,slid=Math.hypot(e.clientX-down[0],e.clientY-down[1])>14,twice=l&&born1>l[2]&&n-l[2]<240&&Math.hypot(e.clientX-l[0],e.clientY-l[1])<34&&/evb/.test(ui.className);if(slid||twice){e.stopPropagation();e.preventDefault()}else last1=[e.clientX,e.clientY,n]},true);
// keys: a number answers, E leaves the house
addEventListener('keydown',e=>{const B=document.body.classList;if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||e.repeat||B.contains('war')||B.contains('walk')||B.contains('over')||B.contains('title')||e.target.closest&&e.target.closest('input'))return;if(/^(Digit|Numpad)[1-9]$/.test(e.code)&&ui.className==='evb'){const b=[...ui.querySelectorAll('.foot button')][+e.code.slice(-1)-1];if(b&&!b.disabled){e.preventDefault();b.click()}}else if((e.code==='Space'||e.code==='Enter')&&/lore|bare/.test(ui.className)&&e.target===document.body){const n=ui.querySelector('[data-a=next]');if(n){e.preventDefault();n.click()}}else if(e.code==='KeyE'){const o=ui.querySelector('[data-a=out]');if(o){e.preventDefault();o.click()}}});
const btn=(a,t,s='',c='')=>`<button data-a="${a}" class="${c}">${t}${s?`<small>${s}</small>`:''}</button>`;
const named=t=>{const P=[...S.men,...S.cubs,...S.alum,...S.gone,...S.dead],x=t.replace(/<[^>]+>/g,' ');return P.map(p=>{const m=x.match(new RegExp('(^|[\\s“‘(])'+p.n+'(?=이[^었]|가|은|는|을|를|과|와|의|에게|아|야|도|만|,|\\.|\\s|”|’|$)'));return m&&!(p.n.length<2&&/[한두세] $/.test(x.slice(0,m.index+1)))?[m.index,p]:null}).filter(Boolean).sort((a,b)=>a[0]-b[0]).map(q=>q[1]).slice(0,4)};
const tell=(h,ps,opts,acts,at)=>{ps=[...ps,GD.take()].filter(Boolean);const W=S&&S.men?named([h,...ps].join(' \n ')):[];page(`<div class="who1">${W.map(p=>face(p)).join('')}</div><div class="card"><h1>${h}</h1>${ps.map(p=>/^<(div|ul)/.test(p)?p:`<p>${p}</p>`).join('')}</div>`,acts,{foot:opts,ev:1,at})};
const next=()=>S.q.length?S.q.shift()():hub();
const go=(h,ps,then=next,at)=>tell(h,ps,btn('x','계속','','go'),{x:then},at);
const save=now=>{if(MAP.walking)RO.pause();if(RUIN.walking)RU.pause();KEEP.play();let t;try{t=JSON.stringify({...S,q:[],nid:id,iid})}catch(e){console.error(e);KEEP.trouble=true;return}KEEP.trouble=false;KEEP.set('life',t,now)},P3=()=>Math.floor(S.m/3);
const old=()=>{try{return JSON.parse(KEEP.get('legacy')||'null')}catch(e){return null}};
const face=p=>`<img alt="" src="${BATTLE.face(look(p),(kidp(p)?6:BATTLE.JOB[p.job].g)+(p.sex==='f'?7:0),S&&S.baby&&S.baby.g===p.id?babeOf():null)}">`,who=p=>`${age(p)}세 ${p.sex==='f'?'여':'남'} · ${kidp(p)?'아이':JN(p.job)}`;
// ---- start
const founders=()=>{
   const b=mk({n:'발렌',age:58,job:'guard',evil:18,pot:.5,lv:15,est:60,rel:45,c:{cloth:1,cape:1,steel:0}});
   return[mk({n:'에단',age:28,job:'sword',evil:24,pot:.45,lv:7,hair:0,c:{cloth:0,cape:0,steel:0}}),b,mk({n:'이사라',age:34,job:'mage',evil:42,pot:.45,lv:9,hair:1,c:{cloth:2,cape:2,steel:1}}),mk({n:'카일',age:25,job:'rogue',evil:73,pot:.6,lv:6,hair:2,c:{cloth:3,cape:3,steel:2}}),mk({n:'미로',age:11,job:'sword',evil:15,pot:.9,rel:55,est:40,hair:3,c:{cloth:4,cape:4,steel:0}})];};
// a saved life, brought up to date
const wake=kept=>{S=kept;id=kept.nid;S.sex=S.sex||'m';S.c=S.c||{hair:0,cloth:3,cape:4};S.at='';S.cubs=S.cubs||[];S.dry=S.dry||0;S.care=S.care??80;S.bond=S.bond||{};S.riv=S.riv||{};S.seen=S.seen||[];iid=kept.iid||1;S.bag=S.bag||[];[...S.men,...S.cubs,...S.alum,...S.gone,...S.dead].forEach(p=>{p.sex=p.sex||sexOf(p.n);if(p.s)dressOld(p)});[...S.men,...S.alum,...S.gone,...S.dead].forEach(p=>p.s||outfit(p,lvFor(p)));S.place=S.place||{};S.best=S.best||1;S.news=S.news||[];crew().forEach(p=>{if(p.shown===undefined&&age(p)>=10)p.shown=1});GD.old();if(S.fog===undefined&&S.offer)S.offer.t=-1;RO.ready()};
const start=()=>{M.shut();TOWN.leave();MAP.leave();RUIN.leave();TOWN.city='home';TOWN.last=null;WORLD.use('town');let kept=null,torn=false;try{kept=JSON.parse(KEEP.get('life')||'null')}catch(e){torn=true}const seek=KEEP.waiting;
 if(kept)try{wake(kept);offers();stage()}catch(e){console.error(e);kept=null;torn=true}
 if(!kept){const F=founders();TOWN.dress({look:{hair:HAIR[0],cloth:CLOTH[3],cape:CAPE[4]},sex:'m',stamp:'title'},F.map(p=>({look:look(p),g:(kidp(p)?6:BATTLE.JOB[p.job].g)+(p.sex==='f'?7:0),s:kidp(p)?.75:1})),null,3)}
 TOWN.pose();const T=M.tales(),l=T[0];
 page(`<img class="logo" alt="소문은 늙지 않는다" src="${LOGO}"><div class="tm">${torn?'<p class="note">저장된 인생을 읽지 못했다.</p>':''}${seek?'<button class="go seek" disabled>저장된 인생을 찾는 중…</button>':''}${!seek&&kept?`<button data-a="k" class="go ct">${capface()}<span>이어서 살기<small>${esc(kept.name)}, ${Math.floor(kept.m/12)}세 · 용병 ${kept.men.length}명 · 금화 ${kept.gold.toLocaleString('ko-KR')}</small></span></button>`:''}${seek?'':btn('new','새로운 인생','',kept?'':'go')}${!seek&&window.TRIAL?`<div class="t3 t2">${btn('tr','유적만 해 보기','시험판 단추')}${btn('lsn','소리 들어 보기','시험판 단추')}</div>`:''}<div class="t3">${btn('hall','지난 인생')}${btn('help','놀이 방법')}${btn('set','설정')}</div><button data-a="ver" class="vr">v${VER} · 패치 기록</button>${!seek&&(KEEP.word[1]||KEEP.state==='local'&&!window.claude)?`<p class="note${KEEP.word[1]?' warn':''}">${KEEP.word[0]}</p>`:''}${l?`<p class="note">“${esc(l.n)}${bat(l.n)?'이라':'라'}는 단장이 있었지. ${l.a}세까지 살았다던가.”</p>`:''}</div>`,
 {k:()=>GD.back(),new:()=>born(kept),tr:()=>kept&&!S.trial?tell('유적만 바로 해 보기',[`이어서 살던 ${esc(kept.name)}, ${Math.floor(kept.m/12)}세의 인생은 사라진다.`],btn('y','시작한다','','go')+btn('n','그만둔다'),{y:trial,n:start}):trial(),lsn:()=>LISTEN(page,btn,start),hall:()=>M.hall(),help:()=>M.help(M.shut),ver:()=>M.notes(M.shut),set:()=>M.sett(M.shut)});document.body.classList.add('title')};
const born=kept=>page(`<h1>새로운 인생</h1><p>당신은 열아홉에 용병단장이 된다. 사람들이 부를 이름을 정한다.</p><label for="nm">당신의 이름</label><input id="nm" maxlength="8" value="로안"><div class="two" role="radiogroup" aria-label="단장의 모습">${['m','f'].map(x=>`<label class="pk"><input type="radio" name="sx" value="${x}" ${x==='m'?'checked':''}><img alt="" src="${BATTLE.face({hair:HAIR[0],cloth:CLOTH[3],cape:CAPE[4]},x==='f'?'capf':'capm')}"><span>${x==='f'?'여자':'남자'}</span></label>`).join('')}</div>${kept?`<p class="warn">시작하면 이어서 살던 ${esc(kept.name)}, ${Math.floor(kept.m/12)}세의 인생은 사라진다.</p>`:''}`,{b:start,n:()=>{const nm=document.getElementById('nm').value.trim()||'로안';id=1;const sx=(ui.querySelector('[name=sx]:checked')||{}).value||'m';blank(nm,sx);IN.start()}},{foot:btn('b','돌아간다')+btn('n','시작한다','','go')});
// a band some years on, standing in front of the ruin: only in the copy that is for trying things out
const trial=()=>{id=1;blank('로안','m');lap(120);S.trial=1;S.n=8;S.wins=7;S.best=5;S.fame=32;S.gold=420;S.food=30;const kid=mk({n:'토마',age:9,job:'sword',evil:18,pot:.6,rel:62,est:45});kid.mentor=S.men[0].id;S.men.forEach(p=>{p.rel=62;const n=kidp(p)?0:6;if(age(p)>=14)p.grown=1;p.lv=Math.max(p.lv,9);p.lv+=n;spend(p,pts(p)*(n+3));arm(p);dressOld(p)});S.cubs.push(kid);S.map={x:752,y:770};S.goal=10;S.ruins={n:0,best:0,next:0,read:0};GD.old();offers();hub()};
const blank=(nm,sx)=>{S={name:nm,sex:sx,c:{hair:0,cloth:3,cape:4},at:'',m:19*12+3,gold:260,fame:8,inf:0,men:[],alum:[],gone:[],dead:[],log:[],spared:{},baby:null,q:[],n:0,wins:0,raised:0,betr:0,best:1,place:{},news:[],cubs:[],dry:0,care:80,bond:{},riv:{},seen:[],rival:null,bag:[]};iid=1;
   S.men=founders();const b=S.men[1];
   b.eq.w=forge('g1',{h:[{n:'발렌',mo:26*12}],kl:{dead:8,bandit:3},at:{'옛 성채':2}});b.eq.t=hold(b,forge('t5'));S.bag.push(forge('c1'));S.men[4].mentor=b.id;S.men[4].raised=1;bump(S.men[0],b,36);bump(S.men[0],S.men[3],-22);bump(S.men[2],S.men[3],12);bump(b,S.men[3],-26);RO.ready();note(`${nm}. 죽은 단장의 자리를 물려받았다. 아무도 오래 갈 거라 믿지 않았다.`,9)};
// ---- the inn
// each place is as dangerous as it is, whoever comes
const places=['마을 어귀','무너진 다리','늑대 골짜기','검은 숲','소금 광산','잿빛 고개','까마귀 언덕','안개 늪','버려진 제단','옛 성채'];
const KIND={dead:'망자',bandit:'도적',lord:'영주군'},might=l=>l?.74+(l-1)*.12:cl(power()/194.6*.9,.08,.40);   // small jobs fit even a band of one
const risk=l=>{const x=power()/194.6/might(l);return x>=1.03?'쉬움':x>=.93?'해볼 만함':x>=.80?'위험':'무모함'},RP={쉬움:1,'해볼 만함':1,위험:1.3,무모함:1.7};
const contracts=()=>{let k=0;while(k<9&&k<S.best&&power()/194.6/might(k+1)>=.95)k++;const Ls=k===0?[0,1]:[...new Set([k-1||1,k,Math.min(9,k+1),k<3?k+2:k])].sort((a,b)=>a-b).slice(-3);return Ls.map((l,i)=>{const kind=any(['dead','bandit','lord']),n=l<1?2:l<3?3:l<5?4:5,boss=n>3,pool=['sword','bow','guard','sword','bow'],foes=pool.slice(0,n-(boss?1:0));if(boss)foes.push('boss');
  const nem=i===Ls.length-1&&boss?S.gone.find(p=>S.m-p.left>=36&&!p.met):null,dark=i===1&&hit(.35);
  return{l,kind:nem?'bandit':kind,foes,r:risk(l),nem:nem&&nem.id,dark,place:places[l],mo:ri(8,14)+l,pay:Math.round((80+l*42+S.fame*1.2+ri(0,30))*(dark?1.6:1)*RP[risk(l)]*(1+tongue()*.006)/10)*10}})};
// a name travels only as far as the deed deserves: every place has a ceiling, and danger is what people talk about
const TOP=l=>Math.min(100,14+l*10),DARE={위험:3,무모함:7},fameFor=c=>Math.max(0,Math.min(3+Math.ceil(c.l/2)+(DARE[c.r]||0)+(c.lord?3:0),Math.min(100,TOP(c.l)+(DARE[c.r]||0)*3)-S.fame));
const title=c=>c.ruin?RU.title(c):c.road?`길 위에서: ${c.name}`:c.lord?`영주의 명: ${c.place}의 ${c.kind==='dead'?'망자':'도적'}`:c.nem?`${c.place}의 도적 두목`:c.dark?`${c.place} 아랫마을 불태우기`:{dead:`${c.place}의 망자 토벌`,bandit:`${c.place}의 도적 소탕`,lord:`${c.place}의 영주군 막기`}[c.kind];
const famed=()=>{const a=[...S.men.flatMap(p=>Object.values(p.eq||{})),...S.bag].filter(i=>i&&i.lv);return a.sort((x,y)=>y.lv-x.lv)};
const rumors=()=>{const r=[],o=old();{const f=famed()[0];if(f&&hit(.4))r.push(any([`“‘${f.nick}’${bat(f.nick)?'이라':'라'}는 ${IC[f.k].s==='w'?'무기':'갑옷'} 들어 봤어? 밤에 혼자 운다던데.”`,`“‘${f.nick}’ 말이야. 주인보다 오래 산대.”`,`“나도 ‘${f.nick}’${bat(f.nick)?'을':'를'} 봤어. 생각보다 낡았더군.”`]))}if(S.wiped){r.push(`“그 단장, ${S.wiped}. 예전 같지 않아.”`);S.wiped=''}
 if(S.wins>1)r.push(any([`“${esc(S.name)} 용병단? 혼자서 ${kage(cl(S.wins*7,10,99))} 놈을 베었다던데.”`,`“${esc(S.name)} 단장은 키가 문짝만 하다더라.” 당신은 바로 옆자리에 앉아 있다.`,`“그 용병단엔 아이가 있대. 아니, 난쟁이라던가?”`]));
 if(S.inf>35)r.push('“쉿, 저 사람이야. 눈 마주치지 마.”');
 const al=S.alum.filter(p=>!p.dead);if(al.length){const p=any(al);r.push(p.evil>65?`“${J(p.n,'이라')}는 용병 알아? 돈만 주면 뭐든 한다더군.”`:`“${J(p.n,'이라')}는 용병이 남쪽에서 이름을 날린다던데. 스승이 누구였더라?”`)}
 const g=S.gone.filter(p=>!p.met);if(g.length){const p=any(g);r.push(`“${J(p.n,'이라')}는 젊은 두목이 도적을 모은대. 어릴 때 용병단에서 도망쳤다나.”`)}
 if(o&&r.length<3)r.push(`“옛날에 ${esc(o.n)}${bat(o.n)?'이라':'라'}는 단장이 있었지. ${esc(o.e)}. 진짜 있었던 사람인지는 몰라.”`);
 if(r.length<2)r.push(any(['“북쪽엔 벌써 눈이 온대.”','“영주가 또 세금을 올린다지.”','“망자가 걸어 다닌다니까. 내 사촌이 봤어.”']));const bl=RO.boomLine();return[...(bl?[bl]:[]),...r].slice(0,3)};
const tiesOf=p=>{const t=S.men.filter(q=>q!==p&&q.mentor!==p.id&&p.mentor!==q.id).map(q=>[tie(p,q),q]).filter(x=>x[0]);return t.length?`<br>${t.map(([k,q])=>`<em style="font-style:normal;color:${BATTLE.TIE[k].c}">${TN(k)} ${q.n}</em>`).join(' · ')}`:''};
// what is on offer stays the same until time passes
const offers=()=>{if(!adults().length&&S.gold<90){const p=mk({age:17,pot:.35,evil:20});p.grown=1;S.men.push(p);S.news.push(`빈털터리가 된 당신 앞에 <b>${J(p.n,'이라')}</b>는 젊은이가 섰다. 돈은 나중에 받겠다고 한다.`)}
 if(!S.offer||S.offer.t!==P3()||!S.offer.g)S.offer={t:P3(),c:contracts(),h:[0,1].map(()=>{const p=mk({});return{p,g:Math.round((40+p.lv*10+p.pot*110)*(1-Math.min(.35,tongue()*.007))/10)*10}}),r:rumors(),st:Math.random(),g:stock(),k:rack()};GD.offer(S.offer);return S.offer};
// things people say in the street. The captain is never quite who they expected
const street=()=>{const a=[...S.offer.r.map(t=>t.replace(/ 당신은 바로 옆자리에 앉아 있다\./,''))],f=S.fame,x=S.inf,add=(...t)=>a.push(...t),sn=Math.floor(S.m%12/3);
 if(x>=45)add('“…아이들 안으로 들여보내.”','“눈 마주치지 마. 그냥 지나가게 둬.”','“저 사람이야. 그 마을 태운.”');else if(x>=20)add('“돈만 주면 뭐든 한다던데.”','“인사는 해. 웃지는 말고.”');
 if(f>=70)add('“진짜야? 진짜 그 단장이야?”','“우리 애 이름을 당신 이름으로 지었어요.”','“노래에서는 키가 더 컸는데.”');else if(f>=30)add('“저 사람이 그 단장이래. 생각보다 작네.”','“지난번 일, 들었소. 수고했소.”');else add('“용병? 또 어디서 굴러온 패거리람.”','“일거리 찾으면 의뢰소로 가 보쇼.”','“이름이 뭐라고? 처음 듣는데.”');
 if(S.baby)add(`“등에 업힌 애 좀 봐. 싸움터에도 데려가나?”`,`“아이가 ${S.baby.m<36?'자네':'깼네'}. 조용히 지나가시게.”`);const k=crew().find(p=>age(p)<14);if(k)add(`“${k.n}! 또 컸구나.”`,'“저 꼬마도 칼을 찼네.”');if(S.men.some(p=>age(p)>=60))add('“저 노인도 아직 칼을 차고 다니네.”');if(me()>=60)add('“단장님, 이제 좀 쉬시죠.”');
 add(...[['“눈 치우는 데만 반나절이야.”','“장작 값이 또 올랐어.”'],['“꽃 필 때 떠나는 사람이 제일 밉더라.”','“씨 뿌릴 손이 모자라.”'],['“이런 날은 분수에 발 담그는 게 최고지.”','“비 냄새가 난다.”'],['“올해 사과는 달아.”','“추수 끝나면 잔치가 있을 거요.”']][sn]);
 for(let i=a.length;i-->1;){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const cap=()=>({look:{hair:me()>=64?WHITE:me()>=52?GREY:HAIR[S.c.hair],cloth:CLOTH[S.c.cloth],cape:CAPE[S.c.cape]},sex:S.sex,stamp:S.offer.st});
const capface=()=>`<img alt="" src="${BATTLE.face(cap().look,S.sex==='f'?'capf':'capm')}">`;
const stage=()=>{if(!S||S.over||!S.offer)return;const b=babeOf(),P=crew();TOWN.city=S.loc;TOWN.dress(cap(),P.map(p=>({look:look(p),g:(kidp(p)?6:BATTLE.JOB[p.job].g)+(p.sex==='f'?7:0),s:kidp(p)?.60+Math.max(0,age(p)-6)*.03:age(p)<17?.88:1})),b?{look:b.look,g:b.g,on:b.on?P.indexOf(b.on):-1}:null,S.loc==='north'?0:Math.floor(S.m%12/3))};
// where life goes on when a page is closed: a fight that was broken off, the open road, a house, or the street
const hub=stay=>{if(S.over)return;if(S.war){const w=S.war;if(w.r){S.cur=w.c;const r=w.r;delete w.r;return after(w.c,r)}return w.st==='lost'?lost(w.c):fight(w.c)}if(S.ruin){redo=null;return RU.walk()}if(!S.ruins&&S.wins>0&&!GD.on())RU.know();if(S.map){redo=null;return RO.road()}offers();save();stage();if(S.at&&DOOR[S.at])return DOOR[S.at]();
 S.news.push(...GD.news());const N=S.news.splice(0).slice(-4);S.told=[...N,...(S.told||[])].slice(0,8);const n=[...N];let todo='';if(GD.on())todo=GD.todo();else if(!S.n){todo='guild';n.unshift(`<b>의뢰소</b>로 가면 일을 받을 수 있다. ${matchMedia('(hover:hover) and (pointer:fine)').matches?'방향키나 WASD로 걷고, 문 앞에서 E를 누른다.':'왼쪽 아래 조이스틱으로 걷거나, 가고 싶은 곳을 누른다.'}`)}
 else if(S.men.some(p=>p.w>=3)){todo='heal'}else if(S.job)todo='gate';const plate=RO_.plate;RO_.plate='';
 ui.innerHTML='';TOWN.enter({hud:hud(),guide:GD.outside(),lines:street(),todo,note:n,plate},stay===true);hudOn(document.getElementById('town'))};
TOWN.onopen=k=>{offers();GD.enter(k);S.at=k;save();DOOR[k]()};
TOWN.onmenu=()=>{const D={inn:'쉬기, 훈련, 고용',guild:'의뢰 받기',market:'교역, 장신구, 선물',smith:'무기와 갑옷',heal:'부상 치료, 약',castle:'영주의 의뢰, 사면',gate:'지도, 식량, 길 떠나기'};page(`<div class="card"><h1>어디로 갈까</h1><div class="g2">${Object.keys(D).map(k=>btn('g:'+k,TOWN.PLACE[k].n,D[k])).join('')}</div></div>`,{g:k=>{TOWN.last=k;TOWN.onopen(k)},b:()=>{S.at='';hub(true)}},{ev:1,at:'where',foot:btn('b','계속 걷는다','','go')})};
const out=()=>{S.at='';PK.g=-1;PK.e=0;hub()},door=(h,html,acts,more='',bye='밖으로 나간다')=>{page(`<h1>${h}</h1>${html}`,{...acts,out},{foot:/data-a="go"/.test(more)?btn('out',bye,'','go')+more:more+btn('out',bye,'','go'),at:S.at});redo=hub};
const short=n=>S.gold<n?` class="poor" disabled`:'',price=(a,p)=>`<button data-a="${a}"${short(p)}>금화 ${p}${S.gold<p?`<small>${p-S.gold} 모자람</small>`:''}</button>`;
// who would be glad of it
const glad=i=>{if(IC[i.k].s==='c')return'';const L=crew().filter(p=>fits(p,i)),B=L.filter(p=>M.better(p,i)).sort((a,b)=>worthy(b,i)-(b.eq[IC[i.k].s]?worthy(b,b.eq[IC[i.k].s]):0)-worthy(a,i)+(a.eq[IC[i.k].s]?worthy(a,a.eq[IC[i.k].s]):0));if(!L.length)return'<span class="vs">지금은 쓸 사람이 없다</span>';if(!B.length)return'<span class="vs">지금 것보다 낫지 않다</span>';const p=B[0],o=p.eq[IC[i.k].s],v=versus(p,i,o);return`<span class="vs gl">▲ ${B.length>2?`${p.n} 외 ${B.length-1}명`:B.map(q=>q.n).join(', ')}에게 좋다</span>${v}`};
const buy=(a,t,n,s,off)=>`<button data-a="${a}" ${off||S.gold<n?'disabled':''}>${t}<small>금화 ${n}${s?', '+s:''}</small></button>`;
// what is pointed at on a list: pressing again, or the button below, means yes
const PK={g:-1,e:0};const leave1=c=>{PK.g=-1;PK.e=0;take(c)};
const DOOR={
 inn(){const O=S.offer,N=S.told||[];S.told=[];const f=25+S.men.length*12,H=O.h.filter(h=>!h.gone),room=S.men.length<5;
  const row=(p,sub)=>`<button class="mr" data-a="p:${p.id}">${face(p)}<span><b>${p.n}</b> ${who(p)} <b class="lv">Lv ${p.lv}</b><small>${sub}</small></span></button>`;
  door('여관',rooms('inn',[['rest','쉬기','',`<div class="rm">${O.r.map(t=>`<p>${t}</p>`).join('')}</div>${N.length?`<h2>그동안</h2><div class="nw">${N.map(t=>`<p>${t}</p>`).join('')}</div>`:''}<div class="g2">${btn('r','반년 쉰다',S.gold>=f?`금화 ${f}<br>부상과 건강 회복`:'돈이 모자라 헛간에서 쉰다<br>회복이 반쯤이다')}<button data-a="d"${short(40+S.men.length*14)}>반년 훈련한다<small>금화 ${40+S.men.length*14}<br>모두 경험치</small></button></div>${btn('q','은퇴한다','여기서 칼을 내려놓고 일대기를 듣는다','quiet')}`],
   ['men','용병단',`${S.men.length}/5`,`<div class="ls">${S.men.map(p=>{const k=kidp(p),m=by(p.mentor);return row(p,`${mood(p.evil)}${p.w?` · <i class="hurt">부상 ${p.w}</i>`:''}${k?` · 스승 ${m?m.n:'없음'}`:''}${S.baby&&S.baby.g===p.id?` · ${J(S.baby.n,'을')} 업고 있음`:''}${tiesOf(p)}`)}).join('')||'<p>아무도 없다.</p>'}</div>${S.baby&&!by(S.baby.g)?`<p>${J(S.baby.n,'은')} 당신의 등에 업혀 있다. ${Math.floor(S.baby.m/12)}세.</p>`:''}${S.cubs.length?`<h2>견습 ${S.cubs.length}명</h2><div class="ls">${S.cubs.map(p=>{const m=by(p.mentor);return row(p,`싸움에 나가지 않음 · 스승 ${m?m.n:'없음'}`)+(age(p)>=8?btn('s:'+p.id,`${p.n}에게 자리를 준다`):'')}).join('')}</div>`:''}`],
   ['hire','고용',room?H.length||'':'',!room?'<p>다섯 자리가 모두 찼다. 빈자리가 나면 사람을 구할 수 있다.</p>':H.length?`<div class="ls">${O.h.map((h,i)=>h.gone?'':`<div class="hr1">${face(h.p)}<div><b>${h.p.n}</b> ${who(h.p)} <b class="lv">Lv ${h.p.lv}</b><span>${mood(h.p.evil)} · ${gift(h.p)}</span><span>공격 ${st(h.p).at} · 생명 ${st(h.p).hp}</span></div>${price('h:'+i,h.g)}</div>`).join('')}</div>`:'<p>일자리를 찾는 용병이 없다. 철이 바뀌면 다시 온다.</p>']]),
 {bag:()=>M.pack({}),r:()=>{const f=25+S.men.length*12,ok=S.gold>=f;S.gold=Math.max(0,S.gold-f);crew().forEach(p=>p.w=Math.max(0,p.w-(ok?2:1)));care(ok?14:6);GD.rested();pass(6);next()},p:i=>sheet(by(+i)),s:i=>{const p=by(+i);if(S.men.length<5){sit(p);note(`견습 ${J(p.n,'이')} 용병단의 자리에 앉았다.`,5);hub()}else swap(p,hub,hub)},
  d:()=>{care(-1);S.gold=Math.max(0,S.gold-40-S.men.length*14);crew().forEach(p=>{const u=learn(p,kidp(p)?60:48);if(u)S.news.push(u)});pass(6);next()},
  h:i=>{const h=O.h[i];S.gold-=h.g;h.gone=1;S.men.push(h.p);hub()},
  q:()=>tell('은퇴',['칼을 내려놓으면 다시 잡을 수 없다.'],btn('y','내려놓는다','','go')+btn('n','아직은 아니다'),{y:retire,n:hub})})},
 guild(){const O=S.offer,can=adults().length>=1,c=O.c[PK.g];if(S.job)return door('의뢰소',`<p>맡은 일이 있다. 한 번에 하나씩만 맡을 수 있다.</p><div class="ls">${card(S.job,'w',can,1)}</div><p class="dim">그만두면 명성이 3 떨어진다.</p>`,{w:()=>RO.depart(S.job.l),x:()=>{S.fame=cl(S.fame-3,0,100);S.job=null;keep(hub)}},btn('x','그만둔다')+btn('w','떠난다',`${S.job.place}, 걸어서 ${Math.ceil(RO.away(S.job.l))}일`,'yes'));
  door('의뢰소',`${can?'':'<p>싸울 수 있는 용병이 없다. 여관에서 사람을 구해야 한다.</p>'}<div class="ls">${O.c.map((q,i)=>q.gone?'':card(q,'c:'+i,can,i===PK.g)).join('')||'<p>남은 의뢰가 없다. 철이 바뀌면 새로 붙는다.</p>'}</div>${c?'':`<p class="dim">${can?'의뢰를 고르면 떠날 수 있다.':''}</p>`}`,{c:i=>{if(PK.g===+i)return leave1(O.c[i]);PK.g=+i;keep(hub)},go:()=>leave1(c)},c?btn('go','떠난다',`${c.place}, 걸어서 ${Math.ceil(RO.away(c.l))}일`,'yes'):'')},
 smith(){const K=S.offer.k,G=(p,x)=>{const i=p.eq&&p.eq[x];if(!i)return'';const c=hone(i);return`<button class="hb1${i.up<3&&S.gold<c?' poor':''}" data-a="u:${p.id}:${x}" ${i.up>2||S.gold<c?'disabled':''}>${pic(i)}<span>${esc(IT.name(i))}<small>${i.up<3?`금화 ${c}<br>${x==='w'?'공격':'생명'} +4%`:'더 벼릴 수 없다'}</small></span></button>`};
  door('대장간',rooms('smith',[['buy','파는 것',K.filter(g=>!g.gone).length||'',`<div class="ls">${K.map((g,n)=>thing(g.i,g.gone?'<button disabled>샀다</button>':price('b:'+n,g.p),g.gone?'':glad(g.i))).join('')||'<p>이번 철에 만든 것은 다 팔렸다.</p>'}</div>`],['hone','벼리기','',`<div class="ls">${adults().map(p=>`<div class="hn">${face(p)}<div><b>${p.n}</b> ${JN(p.job)}<span>공격 ${st(p).at} · 생명 ${st(p).hp}</span></div><div class="g2">${G(p,'w')}${G(p,'a')}</div></div>`).join('')||'<p>맞춰 줄 사람이 없다.</p>'}</div>`]]),
  {b:n=>{const g=K[+n];S.gold-=g.p;g.gone=1;got(g.i,'smith')},u:(q,x)=>{const p=by(+q),i=p.eq[x];S.gold-=hone(i);i.up++;keep(hub)}})},
 heal(){const W=crew().filter(p=>p.w>0),used=S.tonic===P3();door('약방',`<p>${any(['마른 풀 냄새가 난다. 천장에 매달린 것 중 절반은 이름을 모르겠다.','약사가 저울에서 눈을 떼지 않고 말한다. “어디가 아프시오. 아니, 누가.”'])}</p><section><h2>다친 사람</h2><div class="ls">${W.map(p=>`<div class="hr1">${face(p)}<div><b>${p.n}</b><span class="hurt">부상 ${p.w}, 능력 -${p.w*7}%</span><span>부상 하나가 낫는다</span></div>${price('h:'+p.id,55)}</div>`).join('')||'<p>아무도 다치지 않았다.</p>'}</div></section><section><h2>단장</h2><div class="ls">${buy('t','약을 짓는다',60,used?'이번 철에는 이미 마셨다':'단장 건강 +12',used)}</div></section>`,
  {h:i=>{const p=by(+i);S.gold-=55;p.w--;rl(p,3);keep(hub)},t:()=>{S.gold-=60;S.tonic=P3();care(12);keep(hub)}})},
 market(){const f=S.fed===P3(),g=S.gifted===P3();const G=S.offer.g;door('시장',rooms('market',[['buy','잡화상',G.filter(q=>!q.gone).length||'',`<div class="ls">${G.map((q,n)=>thing(q.i,q.gone?'<button disabled>샀다</button>':price('b:'+n,q.p),q.old?`<span class="tl">“옛날에 ${esc(q.old)}${bat(q.old)?'이라':'라'}는 단장네 것이라오.” ${esc(IT.tale(q.i).join(' '))}</span>`:q.gone?'':glad(q.i))).join('')||'<p>당나귀 등이 비었다. 다음 철에 다시 온다고 한다.</p>'}</div>`],
   ['trade','교역',RO.load()||'',RO.trade()],['gift','음식·선물','',`${buy('f','장을 봐서 한 상 차린다',24,f?'이번 철에는 이미 차렸다':'모두가 좋아한다. 단장 건강 +3',f)}<h2>선물</h2>${g?'<p>이번 철에는 이미 선물을 했다.</p>':`<p class="dim">한 철에 한 사람에게만 줄 수 있다. 금화 30.</p><div class="ls">${crew().map(p=>`<button class="mr" data-a="g:${p.id}"${short(30)}>${face(p)}<span><b>${p.n}</b> ${who(p)}<small>${present(p)}</small></span></button>`).join('')}</div>`}`]]),
  {...RO.tradeActs,sell:()=>M.pack({sell:1}),b:n=>{const g=G[+n];S.gold-=g.p;g.gone=1;if(g.old){S.heirloom=1;note(`옛 단장 ${J(g.old,'이')} 쓰던 ${J(g.i.nick,'을')} 샀다. 손잡이가 이상하게 손에 맞았다.`,8);KEEP.set('legacy',JSON.stringify({...old(),sold:1}));}got(g.i)},f:()=>{S.gold-=24;S.fed=P3();care(3);crew().forEach(p=>rl(p,3));pair((a,b)=>bump(a,b,2));keep(hub)},g:i=>{const p=by(+i);S.gold-=30;S.gifted=P3();rl(p,12);p.est=cl(p.est+3,0,100);go('선물',[`${J(p.n,'은')} ${any(['한참 들여다보다가 품에 넣었다.','고맙다는 말 대신 헛기침을 했다.','“이런 거 안 주셔도 되는데.” 그러면서 놓지 않았다.'])}`],hub)}},S.bag.length?btn('sell','물건 팔기'):'')},
 castle(){if(!S.offer.e&&(S.offer.e=lordly()))save();const e=S.offer.e,x=Math.round(S.inf);
  if(S.inf>=45)return door('영주성',`<p>창 두 자루가 앞을 막는다. “당신 얼굴은 벽에 붙어 있소.”</p><p>문지기의 눈이 당신의 돈주머니에 머문다.</p><div class="ls">${buy('p','벌금을 낸다',220,'악명 -14',S.fined===P3())}</div>`,{p:()=>{S.gold-=220;S.fined=P3();S.inf=Math.max(0,S.inf-14);S.infTop=Math.min(S.infTop||0,60);keep(hub)}});
  if(S.fame<30)return door('영주성',`<p>문지기가 이름을 묻는다. 대답하자, 다시 묻는다.</p><p>“명성이 서른은 넘어야 영주님 귀에 이름이 들어가지. 다음에 오쇼.”</p>`,{});
  door('영주성',`<p>${any(['영주는 창밖을 보며 말한다. “자네 이야기를 두 번 들었네. 둘이 전혀 다르더군.”','긴 식탁 끝에 영주가 앉아 있다. 음식은 식었고, 의자는 하나뿐이다.'])}</p><section><h2>영주의 의뢰</h2><div class="ls">${S.job?'<p>이미 맡은 일이 있다. 끝내고 오라고 한다.</p>':e&&!e.gone?card(e,'e',adults().length>0,PK.e):'<p>지금은 맡길 일이 없다고 한다.</p>'}</div></section>${x>0?`<section><h2>사면</h2><div class="ls">${buy('p','사면장을 산다',160,'악명 -12',S.fined===P3())}</div></section>`:''}`,{e:()=>{if(PK.e)return leave1(e);PK.e=1;keep(hub)},go:()=>leave1(e),p:()=>{S.gold-=160;S.fined=P3();S.inf=Math.max(0,S.inf-12);keep(hub)}},PK.e&&e?btn('go','떠난다',`${e.place}, 걸어서 ${Math.ceil(RO.away(e.l))}일`,'yes'):'')},
 gate(){const[h,a,f]=RO.gate();door('남문',h,a,f,'광장으로 돌아간다')}};
const hone=i=>Math.round((55+(i.up||0)*55)*[1,1.35,1.8][IC[i.k].q]/5)*5;
// just bought: hand it over now, or put it in the bag
const got=(i,back)=>{const P=crew().filter(p=>fits(p,i));if(IC[i.k].s==='c'||!P.length){S.bag.push(i);return keep(hub)}page(`<h1>누구에게</h1>${thing(i)}<div class="ls">${P.sort((a,b)=>M.better(b,i)-M.better(a,i)).map(p=>{const o=p.eq[IC[i.k].s];return`<button class="mr" data-a="g:${p.id}">${face(p)}<span><b>${p.n}</b> ${kidp(p)?'아이':JN(p.job)} ${versus(p,i,o)}<small>${o?`지금 ${esc(IT.name(o))}. ${IT.does(o)}`:'빈 칸'}</small></span></button>`}).join('')}</div>`,{g:q=>{S.bag.push(i);wear(by(+q),i);hub()},b:()=>{S.bag.push(i);hub()}},{foot:btn('b','가방에 넣어 둔다','','go')})};
const rl=(p,n)=>{p.rel=cl(p.rel+n,0,100)},keep=f=>{const y=ui.scrollTop;f();ui.scrollTop=y;GD.look()};
const present=p=>age(p)<14?['팽이를 사 준다','새 신발을 사 준다','꿀과자를 사 준다'][p.id%3]:{sword:'칼집을 선물한다',guard:'두꺼운 장갑을 선물한다',bow:'깃털을 선물한다',mage:'낡은 책을 선물한다',rogue:'좋은 술을 선물한다'}[p.job];
const RC={쉬움:'#8fe09a','해볼 만함':'#f2c46a',위험:'#f0964a',무모함:'#ff7a66'};
const card=(c,a,can,on)=>{const k=risk(c.l),u=fameFor(c),was=S.place[c.l];return`<button class="ct1${on?' on':''}" data-a="${a}" ${can?'':'disabled'}><span class="t1">${title(c)}</span><em style="--c:${RC[k]}">${k}</em><span class="m1">${KIND[c.kind]} ${c.foes.length} · ${c.l?'강함 '+c.l:'작은 일'} · 걸어서 ${Math.ceil(RO.away(c.l))}일, ${c.mo}개월${was==='lost'?' · <i class="hurt">졌던 곳</i>':was==='won'?' · 이긴 곳':''}</span><span class="m2"><b><img alt="금화" src="${ICON.gold}">${c.pay}</b><b><img alt="명성" src="${ICON.fame}">${u?'+'+u:'그대로'}</b>${c.dark?`<b class="hurt"><img alt="악명" src="${ICON.inf}">오른다</b>`:''}</span>${c.kind==='dead'?'<small>지면 몸값이 통하지 않는다</small>':''}</button>`};
// the lord pays better and asks for more than the notice board does
const lordly=()=>{const L=contracts(),c=L.at(-1);if(!c||c.l<2)return null;c.nem=null;c.dark=false;c.kind=any(['dead','bandit']);c.lord=1;c.pay=Math.round(c.pay*1.45/10)*10;return c};
// life after the sword: the years go by with the same odds as before, only quieter
const retire=()=>{note('칼을 내려놓았다. 작은 집을 샀고, 문을 잠그지 않았다.',9);const L=[],pool=[['마을 아이들에게 칼 대신 글을 가르쳤다. 받침을 자주 틀렸다.',4],['여관에서 자기 이야기를 들었다. 아무 말 하지 않고 술값만 냈다.',5],['마당에 나무를 심었다. 그늘을 볼 생각은 하지 않았다.',4],['옛 상처가 비를 먼저 알려주었다. 마을 사람들은 빨래를 걷기 전에 당신에게 물었다.',4],['닭을 길렀다. 이름은 모두 용병들의 이름이었다.',5],['밤에 문 두드리는 소리가 나면, 아직도 칼이 있던 자리로 손이 갔다.',5]];
 S.alum.filter(p=>!p.dead&&p.raised).slice(0,3).forEach(p=>pool.push([`${J(p.n,'이')} 제 아이를 데리고 찾아왔다. 문설주에 금을 하나 더 그었다.`,7]));if(S.rival)pool.push([`${S.rival.band}의 ${J(S.rival.n,'이')} 지팡이를 짚고 찾아왔다. 둘은 장기를 두었고, 둘 다 속였다.`,6]);
 let gap=ri(2,5);while(me()<100&&!hit(doom(me(),S.care))){S.m+=12;[...crew(),...S.alum,...S.gone].forEach(p=>p.m+=12);care(S.care<88?3:0);if(--gap<=0&&pool.length){gap=ri(4,8);const[t,w]=pool.splice(R()*pool.length|0,1)[0];note(t,w);L.push(`<b>${me()}세.</b> ${t}`)}}
 go('칼을 내려놓은 뒤',L.length?L:['조용한 날들이었다. 조용한 것이 이렇게 시끄러운 줄 몰랐다.'],()=>me()>=100?hundred():end('자기 침대에서 눈을 감았다. 문은 끝까지 잠그지 않았다.'))};
const hundred=()=>{S.m=1200;note('백 번째 생일이었다. 온 마을이 문 앞에 불을 켰다.',10);tell('백 살',['아침에 눈을 뜨니 창밖이 환했다. 마을 사람들이 밤새 등불을 걸어 놓았다.','당신과 함께 싸운 사람 중에 이 불빛을 본 사람은 거의 없다.','“백 살이라니, 거짓말.” 문밖의 아이가 말한다. 소문은 이렇게 시작된다.'],btn('e','등불을 본다','','go'),{e:()=>end('등불이 다 꺼질 때까지 앉아 있다가, 웃으며 눈을 감았다.')})};
// ---- things: a card for one, the four places on a person, the bag
const pic=(i,c='')=>`<img alt="" class="${c}" src="${IT.icon(IC[i.k].i,/^[sgbmra]0$/.test(i.k)&&!i.lv)}">`,rar=i=>'q'+Math.max(IC[i.k].q,Math.min(2,i.lv||0));
const thing=(i,acts='',more='')=>`<div class="it ${rar(i)}">${pic(i)}<div><b>${esc(IT.name(i))}</b><span>${IT.SLOT[IC[i.k].s]}${IC[i.k].j?' · '+JN(IC[i.k].j):''}${i.nick?' · '+IC[i.k].n:''}</span><span>${IT.does(i)}</span>${/class="tl"/.test(more)?'':more}</div>${acts?`<div class="ia">${acts}</div>`:'<div></div>'}${/class="tl"/.test(more)?more:''}</div>`;
// the talk around a thing, on its way to a name
const fable=i=>{const n=IT.near(i);return n===null?'':`<p>${i.lv?'이름값':'소문'} <span class="tb"><s style="width:${Math.round(n*100)}%"></s></span> ${i.lv?'더 멀리 알려지면 강해진다':n<.35?'아직 아무도 말하지 않는다':n<.75?'한두 사람이 알아본다':'곧 이름이 생길 것 같다'}</p>`};
const slots=p=>{const E=p.eq=p.eq||{},k=kidp(p);return`<section><h2>장비</h2><div class="ss">${[...'watr'].map(x=>{const e=E[x],no=k&&(x==='w'||x==='a');return`<button data-a="z:${x}" class="so ${e?rar(e):''}" ${no?'disabled':''}>${e?pic(e):'<em></em>'}<span>${IT.SLOT[x]}</span><b>${e?esc(IT.name(e)):no?x==='w'?'나무칼':'아직 작다':'없음'}</b></button>`}).join('')}</div></section>`};
// better or worse, at a glance
const versus=(p,x,o)=>{const a=st(p),E=p.eq,s=IC[x.k].s,keep=E[s];E[s]=x;const b=st(p);E[s]=keep;if(!keep)delete E[s];const f=(n,d)=>d?`<u class="${d>0?'up':'dn'}">${n} ${d>0?'+':''}${Math.round(d*10)/10}</u>`:'';const t=f('공격',b.at-a.at)+f('생명',b.hp-a.hp);return t?`<span class="vs">${t}</span>`:''};
// the best of the bag for everyone, strongest blow first; named things stay with whoever has them
const dressAll=()=>{let n=0;for(const s of'wa')for(const p of adults().sort((x,y)=>st(y).at-st(x).at)){const c=p.eq[s];if(c&&c.lv)continue;const b=S.bag.filter(i=>IC[i.k].s===s&&fits(p,i)).sort((x,y)=>worthy(p,y)-worthy(p,x))[0];if(b&&worthy(p,b)>(c?worthy(p,c):-1)){wear(p,b);n++}}
 for(const s of'tr')for(const p of crew())if(!p.eq[s]){const b=S.bag.filter(i=>IC[i.k].s===s&&fits(p,i)&&!(IT.mods(i).sling&&!(S.baby&&S.baby.g===p.id)))[0];if(b){wear(p,b);n++}}S.bag=S.bag.filter(i=>!(/^[sgbmra]0$/.test(i.k)&&!i.lv&&IT.years(i)<8));return n};
// a blade that has been carried long enough gets a name; later the name only grows
const naming=(i,p)=>{if(!IT.due(i))return next();GD.next('name');const l=(i.lv||0)+1,w=IC[i.k].s==='w'?'무기':'갑옷',base=IC[i.k].n;
 if(l>1){i.lv=l;note(`${J(i.nick,'은')} 이제 ${l===2?'이웃 고장까지':'가 본 적 없는 곳까지'} 알려졌다.`,l===2?5:8);return go(i.nick,[l===2?any([`술집에서 낯선 사람이 ${J(p.n,'을')} 붙잡았다. “그거, ${i.nick} 아니오?”`,`대장장이가 값을 받지 않겠다고 한다. “${i.nick}${bat(i.nick)?'을':'를'} 만져 본 걸로 됐소.”`]):`아이들이 나무칼을 휘두르며 ${i.nick} 흉내를 낸다. ${J(p.n,'은')} 못 본 척 지나갔다.`,`<b>더 강해졌다.</b> ${IT.does(i)}`])}
 i.tr=IT.trait(i);const N=IT.NICK[i.tr].slice().sort(()=>R()-.5).slice(0,2),set=n=>{i.nick=n;i.lv=1;note(`${p.n}의 ${base}에 이름이 생겼다. ‘${n}’.`,7);go(n,[`${esc(IT.tale(i).join(' '))}`,`<b>${IT.does(i)}</b>`])};
 page(`<h1>이름을 얻다</h1><p>사람들이 ${p.n}의 ${J(base,'을')} 그냥 ${J(base,'이라')}고 부르지 않게 되었다.</p><div class="tale"><p>${esc(IT.tale(i).join(' '))}</p></div><p>뭐라고 부를까.</p><div class="ls">${N.map((n,x)=>btn('n:'+x,`‘${n}’`)).join('')}</div><label for="nk">직접 짓는다</label><input id="nk" maxlength="10" autocomplete="off" placeholder="열 글자까지">`,{n:x=>set(N[+x]),o:()=>{const v=document.getElementById('nk').value.replace(/[<>&"'`]/g,'').trim();set(v||N[0])}},{foot:btn('o','이 이름으로 부른다','','go')})};
// ---- where things come from
const KEYS=Object.keys(IC),pick1=(l,f)=>{const a=KEYS.filter(k=>{const c=IC[k];return c.l!==undefined&&c.l<=l&&f(c,k)}),w=k=>[6,3,1][IC[k].q]*(1+(IC[k].l||0)*.12);let x=R()*a.reduce((t,k)=>t+w(k),0);for(const k of a)if((x-=w(k))<0)return k;return a[0]};
const ours=c=>!c.j||S.men.some(p=>!kidp(p)&&p.job===c.j)||hit(.15);
const prize=(l,fine)=>{const s=hit(.42)?'w':hit(.45)?'a':'t',k=pick1(l,c=>c.s===s&&ours(c)&&(!fine||c.q>0))||pick1(l,c=>c.s!=='c'&&ours(c));if(!k)return null;const i=forge(k);if(IC[k].s==='w'&&hit(.3)){const n=any(NAMES);i.h.push({n,mo:ri(1,14)*12});i.kl[any(['dead','bandit','lord'])]=ri(1,7);i.gv=1}return i};
const stock=()=>{const l=S.best+1,A=[],add=(n,f)=>{for(let k,t=0;n>0&&t<30;t++){k=pick1(l,f);if(k&&!A.includes(k)){A.push(k);n--}}};add(2,c=>c.s==='t');add(1,(c,k)=>k==='c1');if(hit(.5))add(1,(c,k)=>k==='c2');const g=A.map(k=>({i:forge(k),p:IC[k].p}));const o=old();if(o&&o.it&&!o.sold&&S.fame>=15&&hit(.25)&&!S.heirloom)g.unshift({i:{...o.it,id:iid++,gv:(o.it.gv||0)+1},p:360+o.it.lv*120,old:o.n});return g};
const rack=()=>{const l=S.best+1,A=[],add=(n,f)=>{for(let k,t=0;n>0&&t<30;t++){k=pick1(l,f);if(k&&!A.includes(k)){A.push(k);n--}}};add(2,c=>c.s==='w'&&ours(c));add(1,c=>c.s==='a');return A.map(k=>({i:forge(k),p:IC[k].p}))};
// ---- one person, in numbers
const gift=p=>['','','평범한 재능','쓸 만한 재능','빛나는 재능','타고난 재능'][pts(p)];
const USE={str:'검사·방패병의 공격력',dex:'궁수·도적의 공격력, 발걸음',vit:'버티는 힘, 병을 이김',int:'마법사의 공격력, 필살기 속도, 가르치는 힘',cha:'의뢰금·고용비·몸값 흥정'};
const sheet=p=>{if(!p)return hub();page(sheetHtml(p),{z:x=>M.pack({p,s:x}),b:hub,i:()=>indep(p,true),m:()=>{const A=adults(),n=A.findIndex(q=>q.id===p.mentor);p.mentor=A[(n+1)%A.length].id;sheet(p)}},{foot:sheetFoot(p)+btn('b','돌아간다','','go')});redo=()=>sheet(p)};
const sheetFoot=p=>{const k=kidp(p),m=by(p.mentor),a=age(p);return`${k?(adults().length?btn('m',m?'스승 바꾸기':'스승 정하기'):''):''}${!k&&p.raised&&a>=17?btn('i','독립을 권한다',p.est>=52?'이제 준비가 된 듯하다':'아직 자신이 없어 보인다'):''}`};
const sheetHtml=(p,read)=>{const k=kidp(p),m=by(p.mentor),v=st(p),a=age(p),old=a>=44,mx=Math.max(20,...SK.map(x=>ef(p,x)));
 return`<div class="ps big">${face(p)}<div><h1>${p.n}</h1><span>${who(p)} · ${mood(p.evil)}</span><span>${a<10?'재능은 열 살에 정해진다':`${gift(p)}, 레벨마다 ${pts(p)}점`}</span></div></div>
 <div class="st"><span>레벨 <b>${p.lv}</b></span><span>경험치 <b>${p.lv>=MAXLV?'최고':p.xp+' / '+need(p.lv)}</b></span><span>생명 <b>${v.hp}</b></span><span>공격 <b>${v.at}</b></span>${p.w?`<span class="hurt">부상 ${p.w}, 능력 -${p.w*7}%</span>`:''}</div>
 ${slots(p)}
 <div class="bars">${SK.map(x=>`<div><b>${ST[x]}</b><i><i style="width:${ef(p,x)/mx*100}%${!k&&x===MAIN[p.job]?';background:#f2c46a':''}"></i></i><em>${ef(p,x)}</em></div>`).join('')}</div><details class="use"><summary>능력 설명</summary>${SK.map(x=>`<p><b>${ST[x]}</b> ${USE[x]}${old?BODY[x]?'. 나이로 줄어든다':'. 나이로 늘어난다':''}</p>`).join('')}</details>
 ${k?`<p>스승 ${m?`${m.n}. ${J(ST[top2(m)[0]],'과')} ${ST[top2(m)[1]]} 쪽으로 자란다.`:'없음. 천천히 자란다.'}${a<10?' 열 살까지는 레벨이 오르지 않고, 스승의 지능과 마음씨가 재능을 키운다.':''}</p>`:''}
 ${S.men.includes(p)&&S.men.length>1?`<section><h2>관계</h2><div class="ls">${S.men.filter(q=>q!==p).map(q=>{const t=tie(p,q),x=bv(p,q);return t?`<p><b style="color:${BATTLE.TIE[t].c}">${TN(t)} ${q.n}</b><br>${BATTLE.TIE[t].d}</p>`:`<p>${q.n}: ${x>=20?'가까워지고 있다':x<=-15?'사이가 나빠지고 있다':'그저 그렇다'}</p>`}).join('')}</div></section>`:''}`};
// ---- time
const pass=mo=>{S.m+=mo;const y=mo/12,q=S.q,part=Math.min(1,mo/8),hit=p=>R()<p,per=p=>R()<1-Math.pow(1-Math.min(.999,p),part);drift(y);RO.settle(mo);if(S.inf>(S.infWas||0)){S.sin=S.m;S.infTop=Math.max(S.infTop||0,S.inf)}if(S.m-(S.sin||0)>=24)S.inf=Math.max(Math.min(S.inf,(S.infTop||0)*.35),Math.round((S.inf-1.6*y)*10)/10);S.infWas=S.inf;if(me()>=50)care(-1.2*y);crew().forEach(p=>{for(const x of'watr'){const i=p.eq&&p.eq[x];if(i)hold(p,i).h.at(-1).mo+=mo}const c=mod(p,'calm');if(c)p.evil=cl(Math.round((p.evil-c*y)*10)/10,0,100)});S.alum.forEach(p=>{const i=p.eq&&p.eq.w;if(i&&!p.dead)hold(p,i).h.at(-1).mo+=mo});
 crew().forEach(p=>{const k=kidp(p),cub=S.cubs.includes(p);nurture(p,by(p.mentor),young(p.m,mo));p.m+=mo;const a=age(p),m=by(p.mentor);
  if(a>=10&&!p.shown){p.shown=1;q.push(()=>reveal(p))}
  if(m&&a<20){p.evil=Math.round(cl(p.evil+(m.evil-p.evil)*.16*y,0,100))}
  const up=learn(p,Math.round((k||a<20?(m?26+ef(m,'int')*.5:14):6)*y));if(up)S.news.push(up);
  if(k&&a>=14)q.push(()=>career(p));
  else if(cub&&a>=16)q.push(()=>seat(p,1));
  else if(cub&&!p.asked&&a>=8&&S.men.length<5){p.asked=1;q.push(()=>seat(p))}
  else if(p.trauma&&a>=14&&a<=18&&per(.45))q.push(()=>flee(p));
  else if(a>61&&hit((a-59)*.021*y))q.push(()=>old1(p));
  else if(p.raised&&a>=20&&p.est>=78&&per(.35))q.push(()=>indep(p,false));
  else if(p.evil>=70&&p.rel<60&&S.gold>150&&!GD.on()&&hit(.07*y))q.push(()=>steal(p));
  else if(!k&&!GD.on()&&hit((mod(p,'warm')?.018:.045)*y*cl(1.5-ef(p,'vit')/30,.4,1.4)))q.push(()=>sick(p))});
 S.alum.forEach(p=>{p.m+=mo;if(!p.dead&&hit(.02*y+(age(p)>65?.1:0)))p.dead=1});S.gone.forEach(p=>p.m+=mo);
 if(S.baby){nurture(S.baby,by(S.baby.g),young(S.baby.m,mo));S.baby.m+=mo;if(!by(S.baby.g)&&(S.baby.g||adults().length))q.push(orphan);if(S.baby.m>=96)q.push(walk)}
 else if(crew().filter(kidp).length<2&&S.cubs.length<2&&adults().length&&me()<66){if(per(Math.min(.95,.30+.14*S.dry))){S.dry=0;q.push(found)}else S.dry+=part}
 if(!S.rival&&S.fame>=12&&per(.5)){const n=free();S.rival={n,band:any(['붉은 까마귀','회색 늑대','검은 돛','은빛 못']),fame:S.fame,met:0,like:0}}
 if(S.rival)S.rival.fame=cl(S.rival.fame+(S.fame-S.rival.fame)*.25*y+(R()-.5)*8*Math.sqrt(part),0,100);
 if(S.care<62&&hit((62-S.care)*.007*y))q.push(()=>{GD.next('care');SC.mine()});else if(!q.length||hit(.3)){if(per(.6))q.push(evening)}
 if(me()>=100)q.push(hundred);
 else if(hit(1-Math.exp(-doom(me(),S.care)*y)))q.push(()=>{const t=any(['긴 겨울 끝에 앓아누웠고, 봄을 보지 못했다.','여관에서 잠들어 깨어나지 않았다.','아침에 신발 끈을 매다가 조용히 멈추었다.','의자에 앉아 문을 보다가, 그대로 잠들었다.','마지막으로 용병들의 이름을 하나씩 불렀다. 틀리지 않았다.']);tell('당신의 차례',[`${kage(me())}. 몸이 먼저 알았다.`,any(['용병들이 문가에 서 있다. 아무도 앉지 않는다.','누군가 창문을 열었다. 멀리서 망치 소리가 난다.','칼은 벽에 걸려 있다. 당신은 그쪽을 보지 않는다.'])],btn('e','눈을 감는다','','go'),{e:()=>end(t)})})};
// ---- scenes: nothing that was seen lately comes back while something else will do
const fresh=(keys,gap)=>{const k=keys.filter(x=>!S.seen.includes(x)),a=k.length?k:keys;return a},saw=(k,n)=>{S.seen=[k,...S.seen.filter(x=>x!==k)].slice(0,n)};
const evening=()=>{if(S.over)return;const L=[];if(S.rival&&hit(.34)){const k=any(fresh(Object.keys(SC.rival)));saw(k,14);S.rival.met++;return SC.rival[k].run(S.rival)}
 for(const k in SC.night){const n=SC.night[k];if(S.seen.includes(k)&&k!=='duel')continue;const c=n.ctx();if(c)L.push([k,n,c])}if(!L.length)return next();
 let x=R()*L.reduce((t,l)=>t+l[1].w,0),h=L[0];for(h of L)if((x-=h[1].w)<0)break;saw(h[0],14);h[1].run(h[2])};
const spoils=c=>{const dead=c.kind==='dead',K=Object.keys(SC.after).filter(k=>{const a=SC.after[k];return(dead?!a.hum:!a.dead)&&(!a.ok||a.ok())}),k=any(fresh(K));saw(k,14);SC.after[k].run(c)};
const room=()=>S.men.length<5||S.cubs.length<2,adopt=p=>{if(S.men.length<5&&age(p)>=8)S.men.push(p);else S.cubs.push(p)};
const reveal=p=>{if(!by(p.id))return next();const n=pts(p),m=by(p.mentor);note(`${p.n}에게 ${gift(p)}이 있다고들 했다.`,n>=5?6:3);
 go(age(p)>10?`${p.n}의 재능`:`${J(p.n,'이')} 열 살이 되었다`,[{2:'손이 느리다. 그래도 남들보다 오래 나무칼을 쥐고 있다.',3:'하나를 가르치면 하나를 안다. 그거면 살아남는다.',4:'가르치지 않은 것을 가끔 해낸다. 용병들이 서로 눈짓을 한다.',5:'나무칼이 바람을 가르는 소리에 여관이 조용해졌다.'}[n],`<b>${gift(p)}.</b> 이제부터 레벨마다 ${n}점씩 자란다.${m?` ${m.n}의 손에서 자란 덕이 크다.`:''}`])};
const arm=p=>{const g={sword:'s0',guard:'g0',bow:'b0',mage:'m0',rogue:'r0'}[p.job];if(!p.eq)p.eq={};if(!p.eq.w)p.eq.w=hold(p,forge(g));if(!p.eq.a)p.eq.a=hold(p,forge('a0'))};
const career=p=>{if(!by(p.id))return next();const m=by(p.mentor);p.grown=1;tell(`${J(p.n,'이')} 열네 살이 되었다`,[any(['나무칼을 돌려주며 묻는다. “이제 진짜를 주세요.”','나무칼은 손잡이가 닳아 반질거린다. 더는 손에 맞지 않는다.','어제까지 올려다보던 눈이, 오늘은 나란하다.']),m?`스승 ${J(m.n,'은')} ${JN(m.job)}다. 같은 길을 가면 배운 것을 그대로 쓴다.`:'가르쳐 줄 스승은 이제 없다.'],JOBS.map(j=>btn('j:'+j,JN(j),`${ST[MAIN[j]]} ${ef(p,MAIN[j])} · `+BATTLE.JOB[j].d)).join(''),{j:j=>{p.job=j;arm(p);if(m&&m.job===j)p.s[MAIN[j]]+=4;p.s[MAIN[j]]+=2;p.est+=10;note(`${J(p.n,'이')} 나무칼을 내려놓고 ${JN(j)}의 길을 택했다.`,5);next()}})};
const found=()=>{GD.next('child');const n=free(),no=t=>()=>{note(t,6);S.dry=-1;S.inf=cl(S.inf+2,0,100);next()};
 if(hit(.6)){const a=ri(0,5);tell('버려진 아이',[`${any(['불탄 마을의 우물가에서','버려진 수레 밑에서','눈 덮인 사당 안에서','강가 갈대밭에서'])} 울음소리가 난다. ${a?`${a}살쯤 된 아이다.`:'갓난아이다.'}`,'데려가면 누군가 업고 다녀야 한다. 업은 사람은 제대로 싸우지 못한다.','아이의 재능은 열 살까지, 업어 키운 사람을 따라 자란다.'],adults().slice(0,5).map(p=>btn('t:'+p.id,`${p.n}에게 맡긴다`,`${mood(p.evil)} · 지능 ${ef(p,'int')}`)).join('')+btn('n','지나친다'),{t:i=>{S.baby={n,m:a*12+3,g:+i,pot:.22+R()*.34,first:by(+i).n};S.raised++;note(`버려진 ${J(n,'을')} 업고 나왔다. ${any([`${by(+i).n}의 등에서 아이는 금방 잠들었다.`,`${J(by(+i).n,'이')} 말없이 등을 내주었다.`,`아이는 ${by(+i).n}의 머리카락을 쥐고 놓지 않았다.`])}`,8);next()},n:no('울음소리를 못 들은 척했다. 그날 밤은 아무도 말이 없었다.')})}
 else{const a=ri(6,9),full=S.men.length>=5;tell('길 위의 아이',[any([`${a}살 ${J(n,'이')} 사흘째 용병단을 따라온다. 돌을 던져도 돌아가지 않는다.`,`마구간에서 자던 ${a}살 ${J(n,'을')} 붙잡았다. 훔친 것은 빵 한 조각이었다.`,`${a}살 ${J(n,'이')} 여관 문 앞에 서 있다. “뭐든 할게요.”`]),'재능은 열 살까지 자란다. 누구 곁에서 크느냐가 정한다.',...(full?['용병단 다섯 자리가 차 있어, 받아주면 견습으로 지낸다.']:[])],btn('y','받아준다',full||a<8?'견습은 싸움에 나가지 않고 스승 곁에서 자란다':'스승을 정해줄 수 있다','go')+btn('n','쫓아 보낸다'),{y:()=>{const p=mk({n,age:a,pot:.25+R()*.4,evil:ri(10,45),est:35,rel:50});p.raised=1;const m=adults().sort((x,y)=>y.rel-x.rel)[0];p.mentor=m?m.id:0;if(full||a<8){S.cubs.push(p)}else S.men.push(p);S.raised++;note(`길에서 만난 ${J(n,'을')} 거두었다.`,6);next()},n:no(`따라오던 ${J(n,'을')} 쫓아 보냈다. 아이는 한참 그 자리에 서 있었다.`)})}};
// at eight a child climbs down. A full band is no reason to stay a baby: they become an apprentice, who grows but does not fight
const walk=()=>{const b=S.baby;if(!b||b.m<96)return next();const g=by(b.g),p=mk({n:b.n,c:b.c,hair:b.c&&b.c.hair,age:Math.floor(b.m/12),pot:b.pot,evil:g?Math.round((g.evil+20)/2):30,est:b.tr?25:45,rel:65});p.shown=0;p.raised=1;p.trauma=b.tr;p.mentor=g?g.id:(adults()[0]||{}).id||0;S.baby=null;const full=S.men.length>=5;(full?S.cubs:S.men).push(p);
 note(`${J(p.n,'이')} 등에서 내려와 제 발로 걸었다.`,4);const L=[`${age(p)}살. 이제 업히지 않겠다고 한다. ${g?`${g.n}의 등이 가벼워졌다.`:''}`,any(['나무칼을 하나 깎아 주었다.','첫 신발은 너무 컸다. 천을 채워 넣고 걸었다.','열 걸음에 한 번씩 뒤를 돌아본다. 업어주던 등이 아직 있는지 본다.'])],after=()=>{if(age(p)>=10&&!p.shown){p.shown=1;return reveal(p)}next()};
 if(!full)return go(`${J(p.n,'이')} 걷는다`,L,after);
 tell(`${J(p.n,'이')} 걷는다`,[...L,'용병단 다섯 자리는 모두 차 있다.'],btn('c','견습으로 곁에 둔다','싸움에 나가지 않고 스승에게 배운다. 자리는 나중에 줄 수 있다','go')+btn('s','한 사람을 보내고 자리를 준다'),{c:after,s:()=>swap(p,after,after)})};
// a place among the five for an apprentice; by sixteen they will not wait any longer
const swap=(p,done,back)=>tell('누구를 보낼까',[`${p.n}에게 자리를 주려면 한 사람이 떠나야 한다. 떠난 사람은 돌아오지 않는다.`],S.men.map(q=>btn('o:'+q.id,`${J(q.n,'을')} 보낸다`,`${who(q)} · Lv ${q.lv} · ${mood(q.evil)}${S.men.some(k=>k.mentor===q.id)||S.cubs.some(k=>k.mentor===q.id)?' · 누군가의 스승':''}${S.baby&&S.baby.g===q.id?' · 아이를 업고 있음':''}`)).join('')+btn('b','그만둔다'),
 {o:i=>{const q=by(+i);q.home=1;leave(q,q.evil>=60?'gone':'alum');if(S.baby&&S.baby.g===q.id){const a=adults()[0];S.baby.g=a?a.id:0;if(a)S.baby.first=a.n}if(p.mentor===0){const a=adults().sort((x,y)=>y.rel-x.rel)[0];p.mentor=a?a.id:0}sit(p);note(`${J(q.n,'을')} 보내고, 그 자리를 ${p.n}에게 주었다.`,6);go('빈자리',[`${J(q.n,'은')} 고개를 끄덕이고 짐을 쌌다.`,`${J(p.n,'이')} 그 자리에 앉았다.`],done)},b:back});
const sit=p=>{S.cubs=S.cubs.filter(q=>q!==p);if(!S.men.includes(p))S.men.push(p)};
const seat=(p,last)=>{if(!S.cubs.includes(p))return next();const room=S.men.length<5,go1=()=>{p.solo=1;leave(p,'alum');note(`자리를 얻지 못한 ${J(p.n,'이')} 제 길을 찾아 떠났다.`,6);go('기다림의 끝',[`“더 기다리면 늙겠어요.” ${J(p.n,'은')} 웃으며 말했다. ${age(p)}세.`,'원망하는 얼굴은 아니었다. 언젠가 필요하면 부르라고 했다.'])};
 tell(room?'자리가 비었다':`${p.n}의 부탁`,[room?`다섯 자리 중 하나가 비었다. 견습 ${J(p.n,'이')} 문가에 서 있다. ${age(p)}세.`:`“저도 이제 싸울 수 있어요.” 견습 ${J(p.n,'이')} 말한다. ${age(p)}세.`],room?btn('y','자리를 준다','이제 함께 싸운다','go')+(last?btn('l','떠나보낸다','1년 뒤부터, 위험할 때 구하러 올 수 있다'):btn('n','아직은 곁에서 배우게 둔다')):btn('s','한 사람을 보내고 자리를 준다','','go')+btn('l','떠나보낸다','1년 뒤부터, 위험할 때 구하러 올 수 있다'),
 {y:()=>{sit(p);note(`견습 ${J(p.n,'이')} 용병단의 자리에 앉았다.`,5);next()},n:next,l:go1,s:()=>swap(p,next,()=>seat(p,last))})};
const orphan=()=>{const b=S.baby;if(!b||by(b.g))return next();if(!b.g){b.g=adults()[0]?adults()[0].id:0;return next()}const dead=S.dead.some(p=>p.id===b.g),was=b.first;b.tr=dead?1:b.tr;b.pot=Math.max(.05,b.pot-.08);const a=adults()[0];b.g=a?a.id:0;if(a)b.first=a.n;go('빈 등',[`업어 키우던 ${J(was,'이')} ${dead?'죽었다':'떠났다'}. ${J(b.n,'은')} 며칠째 문만 본다.`,a?`${J(a.n,'이')} 대신 업었다. 아이는 울지 않는다.`:'당신이 직접 업었다.',...(dead?['이 일은 오래 남을 것이다.']:[])])};
const flee=p=>{if(!by(p.id))return next();if(p.rel>=78&&hit(.7)){p.trauma=0;note(`${J(p.n,'이')} 밤에 짐을 쌌다가, 새벽에 도로 풀었다.`,6);return go('새벽',[`${J(p.n,'이')} 짐을 싸는 소리를 들었다. 당신은 문 앞에 앉아 밤을 새웠다.`,'새벽에 아이는 짐을 도로 풀었다.'])}
 note(`${J(p.n,'이')} 말없이 사라졌다. 찾지 못했다.`,8);leave(p,'gone');go('빈 침대',[`${J(p.n,'이')} 사라졌다. ${age(p)}살이었다.`,p.lost?`침대 위에 ${p.lost}의 유품만 없었다.`:'편지는 없었다.'])};
const old1=p=>{if(!by(p.id))return next();GD.next('old');if(hit(.55)){note(`${J(p.n,'이')} ${kage(age(p))}의 나이로 눈을 감았다. 싸움터가 아니라 침대에서.`,7);p.how='늙어서 떠남';leave(p,'dead');go(`${p.n}의 마지막`,[`${age(p)}세. ${J(p.n,'은')} 자는 듯이 갔다.`,`검을 함께 묻을지 묻자, 누군가 말했다. “애들 줘. 그 사람이라면 그랬을 거야.”`])}
 else{note(`${J(p.n,'이')} 늙은 몸을 이끌고 고향으로 돌아갔다.`,5);leave(p,'alum');p.home=1;go(`${J(p.n,'이')} 떠난다`,[`“이제 무릎이 말을 안 들어.” ${J(p.n,'은')} 웃으며 짐을 쌌다. ${age(p)}세.`])}};
const indep=(p,ask)=>{if(!p||!by(p.id))return next();const bye=()=>{p.solo=1;leave(p,'alum');note(`${J(p.n,'이')} 제 용병단을 꾸려 떠났다. 문을 나설 때 한 번 돌아보았다.`,7);go('독립',[`${J(p.n,'이')} 떠났다. ${age(p)}세.`,'언젠가 필요하면 부르라고 했다. 부를 일이 없기를 바란다.'])};
 if(ask){if(p.est<52){p.rel-=3;p.est-=2;return go('아직은',[`${J(p.n,'은')} 고개를 젓는다. “저는 아직 자신이 없어요.”`,'싸움에서 이기고, 스스로를 믿게 되면 달라질 것이다.'],hub)}return bye()}
 tell(`${p.n}의 부탁`,[`“이제 제 이름으로 해보고 싶습니다.” ${J(p.n,'이')} 눈을 피하지 않는다.`],btn('y','보내준다','1년 뒤부터, 위험할 때 구하러 올 수 있다','go')+btn('n','붙잡는다','남지만 서운해한다'),{y:bye,n:()=>{p.rel-=18;p.est-=15;next()}})};
const steal=p=>{if(!by(p.id))return next();GD.next('steal');const g=Math.round(S.gold*.45);S.gold-=g;S.betr++;note(`${J(p.n,'이')} 금고를 열고 사라졌다. 금화 ${g}.`,7);leave(p,'gone');go('빈 금고',[`아침에 ${J(p.n,'이')} 없었다. 금화 ${g}도 없었다.`,'다들 놀라지 않았다. 그게 더 아팠다.'])};
const sick=p=>{if(!by(p.id))return next();GD.next('ill');const K=Object.keys(SC.ills).filter(k=>SC.ills[k].ok(p)),k=any(fresh(K));saw(k,14);SC.ills[k].run(p)};
// ---- a contract
const RK=['쉬움','해볼 만함','위험','무모함'];
// taking the work puts it on the map; the months go by at the place itself
const take=c=>{c.gone=1;S.job={...c};delete S.job.gone;S.told=[];RO.depart(c.l)};
const begin=c=>{S.at='';S.job=null;c.r=risk(c.l);care(-(1.5+RK.indexOf(c.r)));const wage=Math.round(S.men.length*14*c.mo/12);pass(c.mo);S.cur=c;S.gold=Math.max(0,S.gold-wage);
 const q=S.q;S.q=[];c.tut?q.unshift(()=>fight(c)):q.push(()=>fight(c));S.q=q;next()};
const fight=c=>{if(S.over)return;if(!adults().length){S.war=null;return next()}
 // someone left, fell ill or grew up on the way: say so before it is too late
 const now=risk(c.l);if(!c.road&&!c.ruin&&!S.war&&c.r&&RK.indexOf(now)>Math.max(1,RK.indexOf(c.r))){const was=c.r;c.r=now;return tell('길 위에서',[`떠날 때와 사정이 달라졌다. ${was}이라 여겼던 일이 이제는 <b>${now}</b>이다.`.replace('쉬움이라','쉽다고').replace('해볼 만함이라','해볼 만하다고'),`${S.men.length}명이 당신의 말을 기다린다.`],btn('g','그대로 간다',`금화 ${c.pay}`)+btn('b','돌아간다','돈을 받지 못하고 명성이 조금 떨어진다','go'),{g:()=>fight(c),b:()=>{S.fame=cl(S.fame-3,0,100);next()}})}
 const chief=c.nem&&S.gone.find(p=>p.id===c.nem),kin=babeOf(),men=S.men.slice(0,5).map(p=>{const s=st(p),carry=S.baby&&S.baby.g===p.id?mod(p,'sling')?.96:.85:1;return{fx:Object.fromEntries(['cut','dodge','ult','vdead','vbandit','vlord','kid','ally','first'].map(k=>[k,mod(p,k)]).filter(x=>x[1])),babe:kin&&kin.on===p?kin:null,id:p.id,n:p.n,sex:p.sex,hp:s.hp,at:s.at*carry,job:kidp(p)?'kid':p.job,evil:p.evil,kid:kidp(p),mentor:p.mentor,spd:cl(1+(ef(p,'dex')-12)*.007+mod(p,'spd')/100,.8,1.4),gm:cl(1+(ef(p,'int')-8)*.016,.9,1.8),look:look(p),s:kidp(p)?.62+(age(p)-8)*.03:age(p)<17?.88:1}});
 const PF={sword:34.6,bow:34.6,guard:35.1,boss:61.6},fp=c.foes.reduce((a,j)=>a+PF[j],0),scale=Math.pow(might(c.l)*(c.pw||1)*200/fp,.86);BATTLE.dark=c.ruin?c.lit||1:0;BATTLE.field=FIELDS.of(c);BATTLE.season=Math.floor(S.m%12/3);BATTLE.nth=(BATTLE.nth||0)+1;
 // written down before the first blow: whoever closes the game now will stand here again, before the same fight
 if(!S.war){S.n++;S.war={c,st:'fight'}}S.cur=c;save(1);TOWN.leave();MAP.leave();RUIN.leave();
 // and once it is decided, it is decided, even if nobody has read the result yet
 BATTLE.sealed=r=>{if(S.war){S.war.r=r;save(1)}};BATTLE.load(men,c.foes,c.kind,scale,title(c),r=>after(c,r),chief?{n:chief.n,sex:chief.sex,look:look(chief)}:c.ruin&&c.boss?{n:'이름 없는 왕',sex:'m',look:BATTLE.FL.dead[1]}:null,(()=>{const o=[];pair((a,b)=>{const t=tie(a,b);if(t)o.push([a.id,b.id,t])});return o})(),c.tut&&GD.on())};
// the fight is written down on what was carried through it
const remember=(p,u,c)=>{if(kidp(p)||!p.eq)return;const w=p.eq.w,a=p.eq.a,pl=c.place;for(const i of[w,a])if(i){i.at[pl]=(i.at[pl]||0)+1;if(u.down)i.dn++}if(w){w.kl[c.kind]=(w.kl[c.kind]||0)+(u.kills||0);w.sv+=u.saves||0}if(a)a.sv+=(u.saves||0)>>1};
const after=(c,r)=>{const L=[];S.men.forEach(p=>{p.fights++});
 r.units.forEach(u=>{const p=by(u.id);if(!p)return;p.saves+=u.saves;p.down=u.down;p.byOwn=u.byOwn&&u.by;if(u.betray)p.traitor=u.betray;remember(p,u,c)});
 pair((a,b)=>{bump(a,b,2.4+fit(a,b)*.6);if(a.down&&!b.down||b.down&&!a.down)bump(a,b,hit(.5)?2:0)});S.men.forEach(p=>{const v=p.traitor&&S.men.find(q=>q.n===p.traitor);if(v)bump(p,v,-70)});
 if(c.ruin){if(r.won||r.flee)return RU.done(c,r);RU.fallen()}if(c.road)return RO.done(c,r);if(c.tut&&!r.won)return GD.again(c);if(r.units.some(u=>u.wild)&&!GD.on())L.push(GD.tip('will'));if(r.won)win(c,L);else if(r.flee)fled(c,L);else wipe(c)};
// who lives and who does not; a mentor answers for a child
const toll=(base,L)=>{S.men.slice().forEach(p=>{if(!p.down)return;p.down=0;let P=base+p.w*.08+(age(p)>60?.08:0);if(kidp(p))P=Math.min(P,.10);p.w=Math.min(5,p.w+1);p.est=cl(p.est-6,0,100);
  if(!hit(P))return L.push(`${J(p.n,'은')} 쓰러졌지만 숨이 붙어 있다. 부상 ${p.w}.`);
  let d=p;if(kidp(p)){const m=by(p.mentor)||adults().sort((a,b)=>b.rel-a.rel)[0];if(!m)return L.push(`${J(p.n,'은')} 기적처럼 살았다.`);d=m;p.evil=cl(p.evil+22,0,100);p.trauma=0;p.lost=m.n;L.push(`<b>마지막 칼은 ${p.n}에게 향했다. ${J(m.n,'이')} 대신 맞았다.</b> ${J(p.n,'은')} 그 뒤로 웃지 않는다.`);note(`${J(m.n,'이')} ${p.n} 대신 죽었다. 당신은 사흘을 말하지 않았다.`,10);p.w=Math.max(0,p.w-1)}
  else{L.push(`<b>${J(p.n,'은')} 일어나지 못했다.</b> ${age(p)}세.`+(p.byOwn?` ${J(p.byOwn,'이')} 벤 상처였다.`:''));note(p.byOwn?`${J(p.n,'이')} 동료 ${p.byOwn}의 칼에 죽었다.`:`${S.cur?S.cur.place:'싸움터'}에서 ${J(p.n,'을')} 묻었다. ${kage(age(p))}이었다.`.replace(/([가-힣])이었다/,(m,x)=>bat(x)?x+'이었다':x+'였다'),p.byOwn?9:7)}
  d.how='싸움터에서 죽음';leave(d,'dead')})};
const win=(c,L)=>{S.wins++;const got=Math.round(c.pay*(1+best('pay')/100)/5)*5;S.gold+=got;const up0=fameFor(c),up=Math.min(100-S.fame,up0+(up0?best('fame'):0));S.fame+=up;if(S.place[c.l]==='lost')note(`예전에 무릎 꿇었던 ${c.place}에서 이겼다.`,7);S.place[c.l]='won';S.best=Math.max(S.best,Math.min(9,c.l+1));const ups=S.men.map(p=>learn(p,Math.round((46+c.l*11)*(p.down?.55:1)))).filter(Boolean);const found1=c.lord?prize(c.l+2,1):hit(.17+c.l*.025+(DARE[c.r]||0)*.03)?prize(c.l):null;if(found1){S.bag.push(found1);ups.push(`${c.lord?'영주의 선물':'전리품'}: <b>${IT.name(found1)}</b>. ${IT.does(found1)}`)}if(c.dark){S.inf=cl(S.inf+14,0,100);S.men.forEach(p=>{p.evil=cl(p.evil+5,0,100);if(p.evil<40)p.rel-=10})}
 S.men.forEach(p=>{p.rel=cl(p.rel+4,0,100);p.est=cl(p.est+(p.down?0:7),0,100)});if(S.wins===1)note('첫 의뢰를 끝냈다. 손이 떨린 것은 아무에게도 말하지 않았다.',6);if(c.dark){S.dk=(S.dk||0)+1;note(S.dk===1?`${c.place} 아랫마을을 불태웠다. 돈은 제때 받았다.`:`${c.place}에서 또 마을을 태웠다. 이번엔 아무도 묻지 않았다.`,S.dk<3?8:2)}
 S.men.filter(p=>p.saves>0).forEach(p=>{const k=S.men.find(q=>q.mentor===p.id&&kidp(q));if(k&&p.saves>=3){L.push(`${J(p.n,'이')} ${J(k.n,'을')} ${p.saves}번 막아섰다.`);k.rel+=2}p.saves=0});toll(c.tut?0:.03,L);if(GD.on())GD.won(c,L);if(S.men.some(p=>p.w))L.push(GD.tip('wound'));S.war=null;save();
 const tr=S.men.find(p=>p.traitor);if(!S.men.some(p=>p.down)&&!L.some(Boolean))L.push('아무도 쓰러지지 않았다.');
 S.men.forEach(p=>{for(const x of'wa'){const i=p.eq&&p.eq[x];if(i&&IT.due(i))S.q.unshift(()=>naming(i,p))}});const fin=()=>{if(c.nem)return meet(c);if(!c.dark&&!c.tut&&hit(.55))return spoils(c);next()};
 go('이겼다',[`<div class="rw"><b><img alt="" src="${ICON.gold}">금화 +${got}</b><b><img alt="" src="${ICON.fame}">명성 ${up?'+'+up:'그대로'}</b></div>`,...(up?DARE[c.r]?['위험한 일이라 소문이 멀리 퍼졌다.']:[]:['이만한 일로는 이제 아무도 놀라지 않는다.']),...L,...(ups.length?[`<div class="ul">${ups.map(u=>`<p>${u}</p>`).join('')}</div>`]:[])],()=>tr&&by(tr.id)?judge(tr,fin):fin(),c.tut&&GD.on()?'win':undefined)};
const judge=(p,fin)=>{const v=p.traitor;p.traitor='';S.betr++;tell('같은 편의 피',[`싸움 중에 ${J(p.n,'이')} ${J(v,'을')} 베었다. 모두가 보았다.`,`${J(p.n,'은')} 칼을 닦으며 말한다. “거슬렸어.”`],btn('o','내쫓는다','원한을 품고 떠난다')+btn('k','눈감아 준다','다른 동료들이 실망한다'),{o:()=>{note(`동료를 벤 ${J(p.n,'을')} 내쫓았다.`,7);leave(p,'gone');fin()},k:()=>{S.men.forEach(q=>{if(q!==p&&q.evil<50)q.rel=cl(q.rel-14,0,100)});p.rel+=10;note(`동료를 벤 ${J(p.n,'을')} 눈감아 주었다.`,6);fin()}})};
const meet=c=>{const p=S.gone.find(q=>q.id===c.nem);p.met=1;tell(`${J(p.n,'이')} 거기 있었다`,[`투구가 벗겨지자 아는 얼굴이 나왔다. ${age(p)}세. ${J(p.n,'은')} 당신을 똑바로 본다.`,p.lost?`“${p.lost}${bat(p.lost)?'이':'가'} 죽던 날, 당신은 아무 말도 안 했어.”`:'“찾으러 오지 않았잖아.”'],(S.men.length<5?btn('b','돌아오라고 한다','용병단에 다시 들인다','go'):'')+btn('l','놓아준다','언젠가 다시 만날 수 있다')+btn('k','벤다'),{b:()=>{S.gone=S.gone.filter(q=>q!==p);p.rel=60;p.grown=1;p.w=1;p.trauma=0;p.lost='';S.men.push(p);note(`도적 두목이 된 ${J(p.n,'을')} 다시 데려왔다. 둘 다 울지 않은 척했다.`,10);next()},l:()=>{p.owe=1;note(`${J(p.n,'을')} 놓아주었다. 등을 보이는 데 오래 걸렸다.`,8);next()},k:()=>{const had=Object.values(p.eq||{}).filter(Boolean);had.forEach(i=>{if(i.k!=='rl')i.gv++;S.bag.push(i)});const w=had.find(i=>i.lv);if(w)note(`${J(p.n,'이')} 들고 간 ${J(w.nick,'을')} 되찾았다. 닦아도 닦아도 붉었다.`,8);p.eq={};p.how='당신의 손에 죽음';S.gone=S.gone.filter(q=>q!==p);S.dead.push(p);S.inf+=8;note(`${J(p.n,'을')} 베었다. 업어 키운 적도 있는 아이였다.`.replace(' 업어 키운 적도 있는 아이였다.',p.raised?' 밥을 먹여 키운 아이였다.':' 한때 같은 불을 쬐던 사이였다.'),10);next()}})};
const fled=(c,L)=>{S.place[c.l]=S.place[c.l]||'lost';S.fame=cl(S.fame-6,0,100);S.men.forEach(p=>p.est-=3);L.push('돈은 받지 못했다.');toll(.22,L);S.war=null;note(`${c.place}에서 물러났다. 살아남는 것도 실력이라고 스스로에게 말했다.`,3);save();go('물러났다',L)};
// ---- everyone is down: who comes, or what the enemy wants
const wipe=c=>{care(-9);if(!c.ruin)S.place[c.l]='lost';S.fame=cl(S.fame-4,0,100);S.men.forEach(p=>p.est-=8);S.war={c,st:'lost',u:[R(),R(),R(),R(),R(),R()]};save(1);lost(c)};
// luck is drawn once, when everyone is down; opening the game again does not draw it anew
const lost=c=>{GD.next('lost');let ui1=0;const u=S.war.u,hit=p=>u[ui1++%6]<p,saved=(h,ps,f)=>{const L=[];f&&f();toll(.2,L);S.war=null;save();go(h,[...ps,...L])};
 const s=adults().filter(p=>p.evil<=25&&p.rel>=55).sort((x,y)=>y.rel-x.rel)[0];if(s&&hit(.5))return saved('최후의 저항',[`${J(s.n,'이')} 피를 닦고 다시 일어났다. “가십시오. 여긴 제가 막겠습니다.”`,'돌아보지 말라는 말이 들렸다. 당신은 돌아보았다.'],()=>{note(`${J(s.n,'이')} 혼자 남아 길을 막았다. 모두가 그 덕에 살았다.`,10);s.how='혼자 남아 길을 막음';s.down=0;leave(s,'dead')});
 const a=S.alum.filter(p=>p.solo&&!p.dead&&S.m-p.left>=12&&p.rel>=50&&(!p.came||S.m-p.came>=120)).find(()=>hit(.6));if(a)return saved(`${J(a.n,'이')} 왔다`,[`뿔피리 소리. 언덕 위에 낯익은 그림자가 섰다. ${a.n}, ${age(a)}세.`,'“스승님은 늘 무리하시더라고요.”'],()=>{a.came=S.m;note(`전멸 직전, 떠나보낸 ${J(a.n,'이')} 달려왔다.`,10);if(R()<.1){a.dead=1;note(`${J(a.n,'은')} 그 싸움에서 돌아가지 못했다.`,10)}});
 const g=S.gone.filter(p=>(S.m-p.left>=60||p.owe)&&!p.used&&p.rel>=35).find(()=>hit(.35));if(g)return saved('말 없는 손님',['복면을 쓴 이가 칼을 휘둘러 길을 열었다. 한마디도 하지 않았다.',`걸음걸이를 보고 알았다. ${g.n}이었다.`.replace(/(.)이었다\.$/,(m,x)=>bat(x)?x+'이었다.':x+'였다.')],()=>{g.used=1;note(`오래전 사라진 ${J(g.n,'이')} 나타나 우리를 구하고, 말없이 떠났다.`,10)});
 const v=S.rival;if(v&&v.met>=2&&Math.abs(v.fame-S.fame)<=35&&hit(cl(.3+v.like*.07,.1,.7))){const cost=Math.round(S.gold*.5/10)*10;return saved(`${v.band}의 깃발`,[`먼지가 걷히자 ${v.band}의 깃발이 보였다. ${J(v.n,'이')} 말에서 내리지도 않고 웃는다.`,'“이걸로 우리가 하나 앞섰어.”',cost?`구해준 값으로 금화 ${cost}을 가져갔다.`:'가져갈 돈이 없자, 더 크게 웃었다.'],()=>{S.gold-=cost;S.fame=cl(S.fame-9,0,100);v.like-=1;v.met=1;S.wiped=`${v.band}가 구해줬다며?`.replace(/([가-힣])가 구/,(m,x)=>J(x,'이')+' 구');note(`경쟁하던 ${v.band}가 우리를 구했다. 평생 들을 농담거리였다.`.replace(/([가-힣])가 우리/,(m,x)=>J(x,'이')+' 우리'),9)})}
 const human=c.kind!=='dead',need=Math.round((140+S.fame*7)*(1-Math.min(.35,tongue()*.008))/10)*10,o=[],A={};
 if(human&&S.spared[c.kind]){o.push(btn('s','예전에 살려준 일을 말한다','빚은 한 번뿐이다','go'));A.s=()=>{S.spared[c.kind]=0;saved('갚은 빚',['대장이 한참 당신을 본다. “그때 그 단장이군.”','그들은 길을 비켰다.'],()=>note('예전에 살려준 자들이 이번엔 우리를 살려주었다.',8))}}
 if(human&&S.gold>=need){o.push(btn('m','몸값을 낸다',`금화 ${need}, 명성이 크게 떨어진다${talker()&&ef(talker(),'cha')>14?`. ${J(talker().n,'이')} 값을 깎았다`:''}`));A.m=()=>{S.gold-=need;S.fame=cl(S.fame-18,0,100);S.wiped='몸값 내고 풀려났다며?';saved('풀려나다',['금화를 세는 소리를 끝까지 들어야 했다.'],()=>note('몸값을 내고 풀려났다. 소문이 우리보다 먼저 도착했다.',7))}}
 if(c.kind==='lord'&&me()<60){const y=[1,3,5][S.jail||0]||5;o.push(btn('p','포로가 된다',`${y}년을 잃는다`));A.p=()=>{S.jail=(S.jail||0)+1;S.fame=cl(S.fame-12,0,100);S.wiped='몇 해나 감옥에 있었다더군';saved('포로',[`돌벽에 금을 그으며 ${y}년을 셌다.`],()=>{care(-10);pass(y*12);note(`영주의 지하 감옥에서 ${y}년을 보냈다.`,8)})}}
 if(c.kind==='bandit'&&S.inf>=45){o.push(btn('i','“나를 모르나?”','악명을 이용한다. 용병단은 흩어진다'));A.i=()=>{S.war=null;S.wiped='혼자 살아 나왔대';const M=crew();M.forEach(p=>{p.down=0;leave(p,p.evil>=50?'gone':'alum');p.home=1});if(S.baby)S.baby=null;note('이름 하나로 살아남았다. 그날 용병단은 흩어졌다.',10);go('혼자',['그들은 당신을 알아보고 웃었다. 잔혹한 자들은 그들을 따라갔고, 선한 이들은 칼을 버렸다.','길 위에 당신만 남았다.'])}}
 o.push(btn('x',o.length?'고개를 젓는다':'눈을 감는다','여기서 끝난다'));A.x=()=>end(`${c.place}에서 ${human?'고개를 숙이지 않았다.':'돌아오지 못했다.'}`);
 tell('모두 쓰러졌다',[human?'적장이 당신의 목에 칼을 댄다. “값을 정해라.”':'망자들은 말을 하지 않는다. 값을 묻지도 않는다.',...(o.length>1?[]:['구하러 올 사람은 없다.'])],o.join(''),A)};
// ---- the story of a life
const epithet=()=>{const solo=S.alum.filter(p=>p.solo).length,D=S.dead.length;if(me()>=100)return'백 년을 산 단장';if(S.wins<=2)return'이름 없는 단장';if(S.inf>=45&&S.dk>=2)return'마을을 태운 단장';
 // several things can be true of one life; which of them the inns remember is luck
 const A=[[S.inf>=45,'피도 눈물도 없는 단장'],[S.gold>=1500,'돈을 아는 단장'],[S.betr>=3,'배신당한 단장'],[S.fame>=85,'지지 않는 단장'],[solo>=4,'제자가 많은 단장'],[S.raised>=4,'아이를 업은 단장'],[D===0&&S.wins>=8,'아무도 묻지 않은 단장'],[D>=8,'무덤을 많이 판 단장'],[(S.pity||0)>=4,'칼을 거둔 단장'],[me()>=85,'늙지 않는 단장'],[S.fame>=55&&S.fame<85,'노래가 된 단장'],[S.dk,'한 번 마을을 태운 단장'],[S.wins>=20,'끝까지 걸은 단장']].filter(x=>x[0]).map(x=>x[1]);return A.length?any(A):'길 위의 단장'};
const words=()=>{const said=new Set(),any=a=>{const f=a.filter(x=>!said.has(x)),x=(f.length?f:a)[Math.floor(R()*(f.length||a.length))];said.add(x);return x};const L=[],add=(p,w,t)=>{if(L.length<5&&!L.some(x=>x[0]===p.n))L.push([p.n,w,t])};
 S.alum.filter(p=>p.solo).forEach(p=>add(p,'떠나보낸 제자',any(['끝까지 저를 꼬마라고 불렀어요.','떠나던 날 돌아본 거, 보셨을까요.','지금도 갈림길에 서면, 그분이라면 어느 쪽일까 생각합니다.','이제 제가 아이를 업고 다닙니다.'])));
 S.gone.filter(p=>p.raised).forEach(p=>add(p,p.used?'얼굴을 가린 손님':'사라진 아이',p.used?'…빚은 갚았어.':any(['내가 틀렸다고 전해줘.','찾으러 올 줄 알았는데.'])));
 crew().filter(p=>p.raised).forEach(p=>add(p,'키운 아이',any(['무덤에 나무칼을 놓고 왔어요.','한 번도 고맙다고 못 했어요.'])));
 S.men.filter(p=>!p.raised&&p.rel>=55).forEach(p=>add(p,'마지막 동료',any(['그 사람 밑에서라면 한 번 더 살아도 돼.','돈은 짰지. 그래도 등은 안 보였어.','술값은 내가 달아둘게, 단장.'])));
 S.gone.filter(p=>!p.raised).forEach(p=>add(p,'등 돌린 동료',any(['좋은 사람이었지. 그래서 싫었어.','금고 열쇠를 늘 같은 곳에 두더군.'])));
 S.men.filter(p=>p.rel<55&&!p.raised).forEach(p=>add(p,'마지막까지 남은 자','급료가 밀렸는데, 이제 어디 가서 받지.'));
 if(S.rival&&S.rival.met>=2)add({n:S.rival.n},`${S.rival.band}의 단장`,any(['이제 누구한테 이기지.','술값은 아직 그 친구가 두 번 더 내야 해.','내가 이긴 걸로 해두겠네. 반박은 듣지 않겠어.']));S.alum.filter(p=>p.home).forEach(p=>add(p,'먼저 떠난 동료','소식 듣고 하루 종일 걸었네. 늦었지만.'));return L};
const end=how=>{if(S.over)return;S.over=1;const e=epithet(),a=me();note(`${kage(a)}. ${how}`,20);S.log.at(-1).last=1;
 const last=S.log.at(-1),body=S.log.slice(0,-1),keep=new Set([body[0],...body.slice(1).sort((x,y)=>y.w-x.w).slice(0,11)]),L=S.log.filter(x=>keep.has(x));
 const pl=S.fame>=60?'북쪽에서 남쪽까지, 여관마다 당신 이야기가 다르다.':S.fame>=25?'몇몇 여관에서는 아직 당신의 이름으로 잔을 든다.':'당신을 기억하는 여관은 하나뿐이다. 외상값이 남아 있어서다.',mem=S.inf>=55?'아이들은 밤에 당신 이름을 들으면 이불을 뒤집어쓴다.':S.inf>=25?'좋은 사람이었는지 묻자, 다들 술잔만 보았다.':'사람들은 당신이 마을을 지나던 날의 날씨까지 기억한다.';
 KEEP.set('life',null,1);{const f=famed()[0],l0=old();KEEP.set('legacy',JSON.stringify({n:S.name,e,a,it:f?{...f,h:f.h.slice(-5)}:l0&&l0.it&&!l0.sold?l0.it:null}),1)}
 {let T=[];try{T=JSON.parse(KEEP.get('tales')||'[]')}catch(x){}T.unshift({n:S.name,e,a,log:L.map(x=>({a:x.a,t:x.t}))});while(T.length>20||T.length>1&&JSON.stringify(T).length>75000)T.pop();KEEP.set('tales',JSON.stringify(T),1)}
 S.sum={a,e,n:S.n,wins:S.wins,how,fame:S.fame,inf:S.inf,raised:S.raised,dead:S.dead.length};
 page(`<div class="pg end" id="roll" style="padding-inline:0"><h1>${esc(S.name)}의 일대기</h1>${L.map(x=>`<p>${x.t.startsWith(S.name)?'열아홉, ':kage(x.a)+(' , '.trim())+' '}${esc(x.t)}</p>`).join('')}<p>${esc(last.t)}</p>
 <p class="who">사람들은 당신을 ‘${e}’이라 부른다.</p><p>${pl}</p><p>${mem}</p>${words().map(([n,w,t])=>`<p><span class="who">${w} ${n}</span><br>“${t}”</p>`).join('')}${(f=>f?`<p>‘${f.nick}’${bat(f.nick)?'은':'는'} 어느 가게의 벽에 걸렸다. 값을 묻는 사람은 많았지만, 아무도 사지 않았다.</p>`:'')(famed()[0])}<p>소문은 늙지 않는다.</p><div class="ls" style="margin-top:8vh">${btn('n','다음 인생','어느 여관에서는 당신의 소문이 들릴 것이다','go')}</div></div>`,{n:start});
 // the text climbs by itself until the reader takes over
 let on=!matchMedia('(prefers-reduced-motion:reduce)').matches,y=0,t0=0;const stop=()=>on=false;if(!on)document.getElementById('roll').style.paddingTop='40px';['pointerdown','wheel','keydown'].forEach(k=>ui.addEventListener(k,stop,{once:true}));
 const roll=t=>{if(!on||!document.getElementById('roll'))return;if(t0)y+=(t-t0)*.034;t0=t;ui.scrollTop=y;if(y<ui.scrollHeight-ui.clientHeight)requestAnimationFrame(roll)};requestAnimationFrame(roll)};
const SC=SCENES({get S(){return S},J,R,ri,any,hit,cl,btn,tell,go,next,note,by,crew,adults,leave,learn,kidp,age,me,mk,free,ef,talker,tongue,lap,care,bump,bv,tie,pair,room,adopt,ST,KIND,TOP,esc,prize,IT});
// after a menu closes: the street and the numbers above it catch up with what was changed; a page that knows how draws itself again
const after1=d=>{if(RUIN.walking){if(d)return RU.pause(),hub();RUIN.hud(hud());hudOn(document.getElementById('ruin'))}else if(MAP.walking){if(d)return RO.pause(),hub();const t=document.getElementById('road'),h=t.querySelector('.hud');if(h){h.outerHTML=hud();hudOn(t)}}else if(TOWN.walking){if(d){save();stage()}const t=document.getElementById('town'),h=t.querySelector('.hud');if(h){h.outerHTML=hud();hudOn(t)}}else if(d&&redo)keep(redo);GD.refresh()};
M=MENUS({get S(){return S},crew,kidp,by,adults,age,who,face,look,mood,st,IT,IC,fits,wear,strip,arm,worthy,esc,J,JN,bat,dressAll,pair,bump,rl,rar,pic,fable,kage,note,sheetHtml,capface,old,save,start:()=>start(),after:after1,free:()=>document.body.classList.contains('walk')||!!redo});
const RO_={get S(){return S},J,R,ri,any,hit,cl,btn,tell,go,next,note,by,crew,adults,learn,kidp,age,me,mk,free,ef,talker,tongue,care,bump,pair,tie,prize,IT,page,rooms,hud,hudOn,hub,save,pass,look,babeOf,cap,draw,TOP,KIND,power,might,esc,keep,toll,adopt,room,evening,title,risk,plate:'',get GD(){return GD},fight:c=>fight(c),begin:c=>begin(c),redo:f=>{redo=f},leave,face,hold,who,mood,ICON,ST,get RO(){return RO},get RU(){return RU}};
const RO=ROAD(RO_),RU=DELVE(RO_);
if(location.hash==='#still')window.NOGUIDE=1;   // the tests that measure other things
GD=GUIDE({get S(){return S},J,btn,tell,go,by,crew,face,note,risk,places,RO,hub:()=>hub(),save,help:()=>M.SET.hp!==0,knows:()=>M.tales().length>0||!!M.SET.gd,learned:()=>M.learned(),picked:()=>PK.g,tab:(d,t)=>{TB[d]=t}});BATTLE.watch=GD.fight;
page('<p style="margin-top:40vh;text-align:center">용병들을 불러 모으는 중</p>');
BATTLE.ready.then(()=>{const w=()=>window.PAINTED?start():setTimeout(w,60);w()});
IN=INTRO({get S(){return S},J,esc,page,btn,TOWN,BATTLE,IT,hub:()=>GD.open(),offers,stage});
// the answer about what was kept elsewhere may come after the main screen is already there
KEEP.on(()=>{M.loadSet();const f=()=>{if(!document.body.classList.contains('title')||!ui.querySelector('.tm'))return;if(M.open)return setTimeout(f,400);start()};f()});
// (arrive, home: for the tests, the walk left out)
window.LIFE={RO,RU,GD,offers,begin,arrive(){const j=S.job;if(!j)return;S.goal=null;S.map={x:MAP.D.sites[j.l][1],y:MAP.D.sites[j.l][2]};begin(j)},home(k='home'){MAP.leave();RO.enterTown(k);TOWN.last='gate';hub()},M,dressAll,worthy,leave,IT,forge,wear,mod,st,prize,naming,sack:()=>M.pack({}),sheet,S:()=>S,start,go:k=>{TOWN.last=k;TOWN.onopen(k)},stage,crew,mk,hub,q:{found,walk,seat,swap,evening,retire,hundred,sick,wipe},SC,tie,bump,bv,doom,pts,nurture,power,might,risk};
}
