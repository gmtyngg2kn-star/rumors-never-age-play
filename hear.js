// What the game would sound like. This looks at the game several times a second, tells sound.js where we are, and gives a voice to what has just changed:
// coins, wounds, doors, footsteps, a name on a stone. Nothing in the game waits for it, and nothing breaks if it is gone. The fights speak for themselves (battle.js).
{const X=window.SND,B=document.body,ui=document.getElementById('ui'),ov=document.getElementById('ov'),cl=(v,a,b)=>v<a?a:v>b?b:v,R=Math.random,S=()=>window.LIFE&&LIFE.S&&LIFE.S(),play=(k,o)=>X.play(k,o),jing=(k,o)=>X.jing(k,o);
const GRIM=/^(늙지 않는 기사|이야기할 사람|투구|투구 아래|여덟 번째 이름)$/,TOWNS=['home','port','farm','north','castle'],LEAD=['dulc','reco','lute','reed'];
let was={},key='',mourn=0,seenH='',doorAt='',fired=0;
const h1=()=>{const h=ui.querySelector('h1');return h?h.firstChild&&h.firstChild.nodeType===3?h.firstChild.data.trim():h.textContent.trim():''};
// ---- the air of the streets, by town and by season
const air=(c,sn,k=1)=>{const w=sn===0,A=c==='port'?{sea:.62,town:w?0:.22,wind:w?.22:0}:c==='farm'?{field:w?0:.75,wind:w?.5:.06}:c==='north'?{wind:.62}:c==='castle'?{town:w?.08:.5,wind:w?.4:.14}:{town:w?.08:.55,wind:w?.45:0};
 for(const i in A)A[i]*=k;return A};
const wild=(s,k=1)=>{const sn=Math.floor(s.m%12/3),p=window.MAP&&MAP.pos?MAP.pos():[0,0],g=MAP.D.gate.port,d=Math.hypot(p[0]-g[0],p[1]-g[1]),A=sn===0?{wind:.62}:sn===3?{wind:.34,field:.18}:sn===2?{field:.62}:{field:.7};if(d<300)A.sea=.6*(1-d/300);for(const i in A)A[i]=Math.round(A[i]*k*20)/20;return A};
// ---- where are we?
const fieldNow=()=>window.FIELDS&&!(BATTLE.dark>0)?FIELDS[BATTLE.field||0]:null;
const where=()=>{const s=S(),t=h1(),page=ui.firstElementChild&&!!ui.querySelector('.pg');
 if(B.classList.contains('title'))return{tune:'title',air:air('home',3,.5),room:.1};
 if(window.BATTLE&&BATTLE.phase!=='idle'){const p=BATTLE.phase,c=s&&s.cur||{},dk=BATTLE.dark>0,f=fieldNow(),A=dk?{deep:.4}:f?f.air(f.snow?0:BATTLE.season??2):{wind:.22},rm=dk?.34:f&&f.room||.1,big=c.boss||c.nem||(c.foes||[]).includes('boss'),kn=c.knight;
  return p==='set'?{tune:'ready',air:A,room:rm}:p==='fight'?{tune:kn?'knight':big?'boss':'fight',heat:BATTLE.peril<.4?1.5:1,air:A,room:dk?.30:rm,wait:.08,in:.15,cut:.5}:{tune:null,air:A,room:rm,cut:.4}}
 if(!s)return{tune:'title',air:air('home',3,.5),room:.1};
 if(s.over)return{tune:'end',air:{wind:.14},room:.12};
 if(ui.querySelector('.story'))return{tune:'story',air:{wind:.5},room:.2,in:.4};
 if(s.ruin){const a=s.ruin,l=a.dark?0:cl(a.light/100,0,1);return{tune:'ruin',floor:a.dark?a.dark.f:a.f,light:Math.round(l*20)/20,air:{deep:.55,fire:l>0?Math.round((.18+.26*l)*50)/50:0},room:.42,cut:1.6}}
 if(s.tomb||t==='다섯 돌기둥 아래')return/^(발소리|쇳소리|대답이 없다|문이 닫혀 있다)$/.test(t)?{tune:null,air:{deep:.62},room:.5,cut:1.8}:{tune:/^(문 안쪽|손바닥이 닳은 장갑)$/.test(t)?'grief':'tomb',level:page?.85:1,air:{deep:.30,wind:.12},room:.46,cut:1.6};
 const sn=Math.floor(s.m%12/3);
 if(GRIM.test(t)||TOWN.grim>.8&&ui.querySelector('.card'))return{tune:t==='투구'||t==='투구 아래'||t==='여덟 번째 이름'?'end':'ready',air:{fire:.5,wind:.3},room:.16,cut:1.2};
 if(mourn&&page)return{tune:'grief',air:{wind:.3},room:.14};
 if(s.map){if(t==='야영'||fired&&page)return{tune:'camp',air:{fire:.5,...(sn===0?{wind:.3}:sn===3?{wind:.15,night:.1}:{night:.32})},room:.06};
  return{tune:'map',lead:LEAD[sn],slow:sn===0?1.14:1,level:page?.75:1,air:wild(s),room:.05}}
 const c=TOWNS.includes(s.loc)?s.loc:'home',tn=c==='north'?0:sn,at=page?s.at:'';
 if(TOWN.grim>0&&!s.map&&at!=='inn')return{tune:'grief',level:.7,air:{wind:.42,fire:.22},room:.12};   // nobody plays in a town that has shut its gates
 // where an illness runs the town plays more softly, and the air belongs to the illness: one hears the sea in the middle of the country
 const il=!s.map&&LIFE.ILS&&LIFE.ILS.here();if(il&&at!=='inn'){const k=il.k;return{tune:c,muffled:k==='name'||k==='sea'?1:0,slow:k==='frost'?1.35:k==='straw'?1.12:1,level:page?.5:.6,air:k==='sea'?{sea:.75}:k==='frost'?{wind:.55}:k==='straw'?{wind:.3,field:tn===0?0:.22}:{wind:.16,town:tn===0?0:.12},room:.14}}
 if(at==='inn')return{tune:'inn',air:{inn:.5,fire:.34},room:.12};
 if(at==='castle')return{tune:'castle',level:.85,air:{fire:.22,wind:.14},room:.3};
 if(at==='guild')return{tune:c,muffled:1,level:.8,air:{inn:.26,fire:.16},room:.12};if(at==='smith')return{tune:c,muffled:1,level:.7,air:{fire:.62},room:.12};if(at==='heal')return{tune:c,muffled:1,level:.75,air:{fire:.3},room:.08};
 if(at==='market')return{tune:c,level:.85,air:{...air(c,tn,.7),inn:.24},room:.06};
 const p=TOWN.walking?TOWN.pos():[0,4],w=Math.round(cl(1-Math.hypot(p[0],p[1]-1.2)/7,0,1)*10)/10;return{tune:c,level:page?.8:1,air:{...air(c,tn),water:tn===0||c!=='home'?0:Math.round(34*w)/100},room:.08}};
// ---- what a page is about, by its heading
const SAY=[[/^문지기의 질문$/,'gate',.5],[/에 도는 병$/,'gust',.8],[/^깨지 않는 아침$/,'gust',.5],[/^(까마귀가 앉은 사람|펴지지 않는 손)$/,'caw',.8],[/^파도 소리$/,'gust',.9],[/^처음 뵙겠습니다$/,'sting',.35],[/^소금물$/,'flap',.9],[/^데운 포도주$/,'drink'],[/^모피 모자$/,'gear'],[/^(서른 번째 아침|값을 받지 않은 수레|이름표|한 해 만에|천막을 걷은 두 사람)$/,'j:bond'],[/^(부르는 게 값|백작 마흔 명)$/,'purse'],[/본 사람들$/,'page',.5],[/^이름 없는 광장$/,'gust',.5],[/^문밖의 천막$/,'camp'],[/^긴 잠$/,'toll',.5],[/^서쪽으로 난 발자국$/,'gust',.7],[/^다시 처음$/,'j:dark'],[/^더는 못 버틴다$/,'cough'],[/^늙지 않는 기사$/,'toll',1.1],[/^(같은 얼굴|이야기할 사람|여덟 번째 이름)$/,'j:dark'],[/의 연기$/,'toll',.7],[/^투구가 떨어졌다$/,'gate',.8],[/^투구 아래$/,'altar',.7],[/^깨지는 소리$/,'hammer',1.2],[/^여섯 개의 돌관$/,'grind',.8],[/^(세 번째 잔|창을 내려놓은 볼프|활을 걸어 둔 이졸데|이름을 지운 오르반)$/,'drink',.8],[/^어제 떠난 사람$/,'door',.6],[/의 재$/,'gust'],[/^돌아선 길$/,'toll',.6],[/^(짧은 비명|같은 편의 피|빈 등|칼을 든 아이|새벽의 결투|천장|탄내|뒷문으로|봉인된 상자)$/,'sting',.6],[/그릇을 들자|등 뒤에서|당신의 차례/,'j:dark'],[/^야영$/,'camp'],[/^(눈보라|봄비|장대비|찬비|그친 뒤)$/,'gust'],[/^푸른 눈$/,'growl',.7],[/^밤에 걷는 것들$/,'rattle'],[/^(길을 막은 자들|뒤를 밟던 자들|영주의 순찰대|가짜 단장|아는 얼굴들)$/,'blade',.7],[/^선돌$|목소리가 나는 제단/,'altar',.7],
 [/^손을 댄 해골$/,'altar',.5],[/^문밖으로 달렸다$/,'slam',.9],[/^문을 놓고 온 사람$/,'j:bond'],[/^기다린 사람들$/,'j:bond'],[/^돌아온 사람$/,'stone',.9],[/^대답이 없다$/,'sting',.7],[/^끌려 나온 사람$/,'crawl',.9],[/^손을 뗐다$/,'toll',.7],[/^문이 닫혀 있다$/,'toll',.45],[/^어깨로 연 문$/,'grind',.9],[/^손톱$/,'grind',.6],[/^괴어 둔 것$/,'fall',.9],[/^작은 손$/,'j:child'],[/^바깥의 울음소리$/,'baby',.6],[/^고개 숙인 사람$/,'camp',.5],[/^빈 천막$/,'gust'],[/^다섯 돌기둥 아래$/,'gust',.7],[/^꺼낸 것$/,'gear'],[/^빈손$/,'stone',.8],[/^돌문 너머$/,'grind'],[/^고대 문자$/,'letters'],[/^제단$/,'altar',.8],[/^불이 커진다$/,'ignite'],[/^빛이 꺼졌다$/,'snuff'],[/^어둠 속, 지하/,'crawl'],[/^(먼지투성이|안에서 본 것|주머니 가득|빈 틈)$/,'crawl',.8],[/^갇힌 사람$/,'rattle',.8],[/^(신발 밑창|길 안내|빈 자리)$|하오\.”$/,'cage'],[/^계단까지 달렸다$/,'descend'],[/^(햇빛|손끝의 빛)$/,'j:bond'],[/^왕이 앉는다$/,'j:dark'],[/^초 한 자루$/,'j:bond'],
 [/감기|앓는다$|마른기침|상한 고기|덧난 상처/,'cough'],[/첫마디|버려진 아이|길 위의 아이/,'baby'],[/부러진 의자|주먹다짐|돌 조각/,'fall'],[/^상자 속$|풀숲 아래|남겨진 것|길이 없는 곳/,'chest',.8],[/노름빚|^내기$/,'coin'],[/편지|소식/,'page'],[/문설주의 금|이름을 적을 곳|은퇴/,'quill'],[/떠난다$|독립|떠날 채비/,'door',.7],[/기울어진 수레|빈 수레|가벼워진 수레/,'gate',.7],[/^길이 열렸다$/,'purse'],[/새로운 인생/,'page']];
const heading=(t)=>{const s=S();for(const[r,k,v]of SAY)if(r.test(t)){k.startsWith('j:')?jing(k.slice(2)):play(k,{v:v||1,at:.05});return 1}return 0};
// ---- what has changed since the last look
const gear=s=>{let n=0,h=0;for(const p of s.men){const g=p.eq||{};for(const k in g){const i=g[k];if(i){n+=(i.nick?1:0);for(const c of i.k)h=h*31+c.charCodeAt(0)|0}h=h*7+1|0}}for(const i of s.bag||[])if(i.nick)n++;return[n,h]};
const look=()=>{const s=S();if(!s||s.gold===undefined)return;const[nk,gh]=gear(s),a=s.ruin,tb=a||s.tomb,n={id:s,gold:s.gold,dead:s.dead.length,men:s.men.length,cubs:(s.cubs||[]).length+(s.baby?1:0),bag:(s.bag||[]).length,lv:s.men.reduce((q,p)=>q+(p.lv||0),0),been:Object.keys(s.been||{}).length,nk,gh,log:s.log.length,at:s.at||'',rl:tb?tb.load.length:0,rg:tb?tb.gold:0,rs:a?a.sp:0,rf:a?a.f:0,food:s.food,over:s.over||0,m:s.m},o=was;was=n;if(o.id!==s||s.over&&!o.over)return;
 const T=B.classList.contains('title');if(T)return;const war=BATTLE.phase!=='idle';
 if(n.dead>o.dead){mourn=1;play('toll',{must:1,wet:.4})}
 if(n.men>o.men&&n.m>228)jing(n.cubs<o.cubs?'child':'bond',{duck:.35});else if(n.cubs>o.cubs)jing('child');
 if(n.nk>o.nk)jing('relic',{at:.2});else if(n.lv>o.lv&&n.men===o.men&&!war)jing('up',{duck:.6,at:Date.now()-ended<4500?2.4:.15});
 if(n.been>o.been)jing('city',{at:.3});
 const g=n.gold-o.gold;if(n.at==='heal'&&g<0)play('drink');else if(n.at==='smith'&&g<0&&n.bag===o.bag)play('hammer');else if(n.at==='inn'&&g<0)play(R()<.5?'drink':'coin');else if(g>=40)play('purse');else if(g)play('coin',{v:g<0?.8:1});
 if(n.bag!==o.bag||n.gh!==o.gh)play('gear',{at:g?.12:0,v:.9});
 if(tb){if(n.rf>o.rf&&o.rf)play('descend');if(n.rl>o.rl||n.rg>o.rg)play(n.rl>o.rl?'chest':'purse',{at:.02});if(a&&n.rs<o.rs&&a.light>90||n.rs>o.rs&&0)play('ignite',{v:.8});else if(n.rs>o.rs)play('board',{v:.8})}else if(o.rf&&!n.rf){/* daylight: the page says it */}
 if(n.food>o.food)play('gear',{v:.6});if(n.log>o.log&&!war&&g===0)play('quill',{at:.25,v:.8});
 if(n.at!==o.at){if(n.at)n.at==='market'||n.at==='gate'?n.at==='gate'&&play('gate',{v:.55}):play('door',{v:n.at==='castle'?1.1:.8,rate:n.at==='castle'?.72:1});else if(o.at&&o.at!=='market'&&o.at!=='gate'&&TOWN.walking)play('door',{v:.45,rate:1.1})}};
// ---- the fight as a whole: drawn, won, lost
let ph='idle',ended=0;const war=()=>{const p=window.BATTLE?BATTLE.phase:'idle';if(p===ph)return;const o=ph;ph=p;if(p==='set')play('rattle',{v:.6,at:.2});if(p==='fight'){play('blade',{must:1});const f=fieldNow();if(f&&f.crows){play('flap',{must:1,at:.12,v:1.1});for(let i=0;i<4;i++)play('caw',{must:1,at:.15+i*.24+R()*.14,v:.9-i*.14,pan:R()*1.5-.75,rate:.92+R()*.2,wet:.3});cw=9+R()*6}}if(p==='set')cw=1.2;if(p==='end'){ended=Date.now();BATTLE.won?jing('win',{at:.12}):jing('lose',{at:.15})}};
// ---- footsteps: one for every stride, on whatever lies underfoot
let last=null,gone=0,side=1;const feet=()=>{let p=null,k='',len=1.43,v=.62,n=0;const s=S();
 if(window.RUIN&&(RUIN.walking||RUIN.acting)){p=RUIN.pos();k='stone';v=.8;n=RUIN.party().length}else if(window.TOWN&&TOWN.walking){p=TOWN.pos();k=TOWN.season===0?'snow':'stone';n=s?s.men.length:0}else if(window.MAP&&MAP.walking&&s){p=MAP.pos();len=43;const sn=Math.floor(s.m%12/3),t=MAP.at?MAP.at(...p):2;k=sn===0?'snow':t===1?'stone':'grass';v=t===1?.42:.6;n=s.men.length}
 if(!p){last=null;return}if(last&&last.k0===k.length+len){const d=Math.hypot(p[0]-last.x,p[1]-last.y);if(d<len*1.5){gone+=d;if(gone>len){gone%=len;side=-side;play(k,{v,pan:.12*side});if(n>1&&R()<.75)play(k,{v:v*.38,at:.13+R()*.09,pan:R()-.5,rate:.92})}}}last={x:p[0],y:p[1],k0:k.length+len}};
// ---- things that make a noise by themselves
let odd=3,ham=1.5,br=0,bel=9,st=0,cw=2;const alone=dt=>{const s=S();if(!s)return;
 if(BATTLE.phase!=='idle'){const f=fieldNow(),q=BATTLE.phase==='set';if(!f)return;   // crows talk until the blades come out, then only from far off; the mine drips
  if(f.crows&&(cw-=dt)<0){cw=q?2.2+R()*4:9+R()*9;const n=R()<.4?2:1,pan=R()*1.4-.7,rate=.9+R()*.22;for(let i=0;i<n;i++)play('caw',{v:(q?.62:.26)*(1-i*.2),at:i*.42,pan,rate,wet:q?.2:.6})}
  if(f.in&&(odd-=dt)<0){odd=1.6+R()*5;play('drip',{v:.5+R()*.5,pan:R()*1.6-.8,wet:.8})}return}if(TOWN.walking&&!s.map&&TOWN.ill&&TOWN.ill.k==='straw'&&(cw-=dt)<0){cw=2.5+R()*6;play('caw',{v:.2+R()*.18,pan:R()*1.5-.75,rate:.9+R()*.2,wet:.4})}
 if(TOWN.walking&&s.loc==='north'&&!(TOWN.ill&&TOWN.ill.k==='frost')&&!s.map&&(bel-=dt)<0){bel=28+R()*30;play('toll',{v:.2,rate:1.5,wet:.6,pan:.2})}   // the white bell, from the square
 if((s.ruin||s.tomb)&&(RUIN.walking||ui.firstElementChild)&&BATTLE.phase==='idle'){if((odd-=dt)<0){odd=3+R()*9;const k=R();play(k<.72?'drip':k<.9?'rattle':'growl',{v:k<.72?.5+R()*.5:.16+R()*.14,pan:R()*1.6-.8,wet:.8,rate:k<.9?1:.7})}
  // whoever is awake down there can be heard before they are seen: from which side, how near, how fast
  if(RUIN.walking){const p=RUIN.pos();let best=null,bd=13;for(const f of RUIN.foes()){const d=Math.hypot(f.x-p[0],f.z-p[1]);if(f.mode==='hunt'&&!f.hrd){f.hrd=1;play(f.boss?'king':f.k==='bandit'?'blade':'growl',{must:1,v:f.boss?1.1:cl(1.1-d/16,.35,1),pan:cl((f.x-p[0])/7,-.8,.8),wet:.6})}else if(f.mode!=='hunt')f.hrd=0;if(f.v>.2&&d<bd){bd=d;best=f}}
   if(best&&(st-=dt)<0){const h=best.mode==='hunt';st=h?.34:.62;const pan=cl((best.x-p[0])/7,-.85,.85);play('stone',{v:(h?1.05:.6)*(1-bd/13)**1.3,rate:.74,pan,wet:.7,at:.02});if(best.k!=='bandit'&&R()<.3)play('rattle',{v:.35*(1-bd/13),pan,wet:.7,at:.06})}}
  if(RUIN.walking&&(br-=dt)<0){br=3.6;const f=RUIN.foes().find(f=>f.boss&&f.mode==='sleep');if(f){const p=RUIN.pos(),d=Math.hypot(f.x-p[0],f.z-p[1]);if(d<16)play('growl',{v:.5*(1-d/16),rate:.5,pan:cl((f.x-p[0])/8,-.8,.8),wet:.7})}}}
 else if(TOWN.walking&&!s.map&&(ham-=dt)<0){ham=.72;const p=TOWN.pos(),q=TOWN.PLACE.smith,d=Math.hypot(p[0]-q.x,p[1]-q.z);if(d<7&&R()<.72)play('hammer',{v:.42*(1-d/7),pan:cl((q.x-p[0])/7,-.7,.7),wet:.25});if(R()<.3)ham=3+R()*4}
 else if(ui.firstElementChild&&s.at==='smith'&&(ham-=dt)<0){ham=R()<.25?3+R()*3:.7;play('hammer',{v:.3,pan:.4,wet:.25})}};
// ---- under the finger
const BACK=/^(b|x|n|out|skip|back)$/;addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button,label.pk,.hi,[data-m]');if(!b||b.disabled)return;const a=(b.dataset.a||'').split(':')[0];if(b.id==='go'||b.closest&&b.closest('#lsn'))return;if(b.id==='ua'||b.id==='ra'||b.id==='ac')return play('tap',{v:.8});play(b.classList.contains('go')||b.classList.contains('yes')?'ok':BACK.test(a)?'back':'tap')},true);
let over=false;const menu=()=>{const o=B.classList.contains('over');if(o===over)return;over=o;play('page',{v:o?1:.6});X.hush(o)};
// ---- the beat
let t0=0;const beat=()=>{if(!X.ctx&&!window.HEARALL)return;const t=performance.now(),dt=Math.min(.5,(t-t0)/1000);t0=t;if(listening)return;try{look();war();menu();alone(dt);
 const t1=h1();if(t1!==seenH){seenH=t1;if(t1&&!B.classList.contains('title')){fired=t1==='야영'||fired&&!MAP.walking;heading(t1)}}if(MAP.walking||TOWN.walking||RUIN.walking){fired=0;mourn=0;seenH=''}
 const w=where(),k=JSON.stringify(w);if(k!==key){key=k;X.at(w)}}catch(e){if(!window.HEARD){window.HEARD=e;console.warn('hear',e&&e.stack)}}};
if(X){setInterval(beat,130);const step=()=>{if(X.on){try{feet()}catch(e){}}requestAnimationFrame(step)};requestAnimationFrame(step)}
// ---- for the copy that is for trying things out: every tune and every noise by its name
const TN={title:'첫 화면',story:'여는 이야기',home:'회색문',port:'소금항',farm:'갈밭',north:'하얀 종',castle:'왕의 언덕, 영주성',inn:'여관',map:'길 위',camp:'야영',ready:'전투 준비',fight:'전투',boss:'우두머리',knight:'늙지 않는 기사',ruin:'유적',ruin5:'유적 바닥층',tomb:'다섯 손의 무덤',grief:'누군가 죽은 뒤',end:'일대기'},JN={win:'승리',lose:'패배',relic:'이름난 장비',child:'아이가 온다',city:'새 도시',up:'레벨 오름',bond:'동료가 는다',dark:'불길한 일'},
 FN={'화면':{tap:'누르기',ok:'결정',back:'돌아가기',page:'책장',coin:'금화',purse:'금화 여러 닢',gear:'장비',drink:'마시기',quill:'글쓰기'},'걷기와 문':{stone:'돌길',grass:'풀길',snow:'눈길',door:'문',gate:'큰 문',hammer:'대장간 망치'},'유적':{ignite:'횃불 켜기',snuff:'횃불 꺼짐',chest:'상자',grind:'돌문',crawl:'좁은 틈',letters:'고대 문자',altar:'제단',hand:'손자국',slam:'내려앉는 돌문',cage:'철창',descend:'계단',drip:'물방울',growl:'으르렁',king:'왕이 깨어난다'},'전투':{blade:'칼 뽑기',swing:'휘두르기',cut:'베기',heavy:'무거운 타격',block:'막기',miss:'피하기',bow:'활',arrow:'화살 꽂힘',cast:'주문',frost:'서리',whirl:'회전 베기',guard:'철벽',shade:'그림자 베기',quake:'대지 강타',fall:'쓰러짐',bones:'망자가 무너짐',caw:'까마귀',flap:'날갯짓'},'사건':{toll:'부고',sting:'놀람',gust:'바람',camp:'모닥불',cough:'기침',baby:'아기'}},
 AN={town:'거리',water:'분수',wind:'바람',field:'들판',night:'풀벌레',sea:'바다',fire:'불',deep:'지하',inn:'여관 안'};let listening=0,cur='';
window.LISTEN=(page,btn,back)=>{listening=1;const g=(h,o,p)=>`<h2>${h}</h2><div class="g2">${Object.entries(o).map(([k,n])=>`<button data-a="${p}:${k}" aria-pressed="false">${n}</button>`).join('')}</div>`,on=(p,k)=>document.querySelectorAll('#lsn [data-a]').forEach(b=>{const q=b.dataset.a.split(':');if(q[0]!=='f')b.setAttribute('aria-pressed',q[0]===p&&q[1]===k)});
 page(`<div id="lsn"><h1>소리 들어 보기</h1><p class="dim">누르면 들린다. 음악은 다시 누르면 멈춘다.</p><p class="dim">마음에 안 드는 것은 이름을 알려 주면 된다.</p>${g('음악',TN,'t')}${g('짧은 음악',JN,'j')}${g('주변 소리',AN,'a')}${Object.entries(FN).map(([h,o])=>g(h,o,'f')).join('')}</div>`,
 {b:()=>{listening=0;cur='';key='';back()},t:k=>{if(cur==='t'+k){cur='';X.at({tune:null,cut:.4});return on()}cur='t'+k;X.at(k.startsWith('ruin')?{tune:'ruin',floor:k==='ruin5'?5:1,light:k==='ruin5'?.2:.8,air:{deep:.5},cut:.4,wait:.1,n:k}:{tune:k,air:{},cut:.4,wait:.1});on('t',k)},j:k=>jing(k),a:k=>{if(cur==='a'+k){cur='';X.at({tune:null,cut:.4});return on()}cur='a'+k;X.at({tune:null,air:{[k]:.6},cut:.4});on('a',k)},f:k=>play(k,{must:1})},{foot:btn('b','돌아간다','','go')})};
window.HEAR={beat,where,feet,get said(){return key},SAY}}
