// Every town has an illness of its own, and an illness travels the way a rumour does: along the road, a season late, and sometimes with somebody's name on it.
// What it does to a person, what cures it and what becomes of whoever is left alone with it. How it looks is in ailing.js; how it fights is in battle.js (il).
// Kept in S.il: nx the month in which the next one begins; on where one runs: {k which, c town, t0 and till months, said whether anybody has spoken of it, got loads given away, inf what selling has cost, by the captain's own doing};
//   hid what was carried through a gate and has not come out yet; mem the towns that remember a gift; in the town the captain has gone into although it is ill; ev something to ask there; last, n.
// On a person: inc caught, but nobody can tell yet; ill {k, m since when, f fights fought with it}, one at a time; im those they have had; out {w 'tent' or 'sleep', c, till, with} while they cannot come along.
window.ILLS=G=>{
const{J,R,ri,any,hit,cl,btn,tell,go,next,note,crew,adults,by,kidp,age,hub,save,esc,bv,bump,mod,ef}=G,S=()=>G.S,I=()=>G.S&&G.S.il,city=c=>G.RO.city(c),good=g=>G.RO.good(g);
const YEAR=12,NEED=5,TENT=3,LONG=120;   // months: until it cannot be undone, a season in a tent, how long a town remembers; loads that put an end to it
// ---- the four of them. s: season, c: where it comes from, g: what cures it; fx: in a fight; end: after a year
const K={
 frost:{n:'서리잠',s:0,c:'north',g:'wine',col:'#a9d4ee',st:'처음 6초를 잔다',fx:'싸움이 시작되면 처음 6초를 잔다',way:'포도주가 약이다',end:'한 해를 통째로 잔다',
  door:'문지기 둘이 창을 안고 서서 잔다. 눈썹에 서리가 앉았다.',bit:'한 잔',told:'한번 잠들면 흔들어도 금방 다시 잠든대.',is:'한번 잠들면 흔들어도 금방 다시 잠든다.',
  h:'깨지 않는 아침',on:n=>[`다들 짐을 쌌는데 ${J(n,'이')} 일어나지 않는다. 손끝에 서리가 앉아 있다.`,'흔들자 눈을 떴다. “…일어났습니다.” 그 말을 하면서 다시 잠들었다.'],
  see:(c,n)=>[`${c}의 문지기가 ${J(n,'을')} 본다. 서서 자고 있다. 속눈썹에 서리가 앉았다.`,'“저 사람, 숨은 쉽니까.”'],lie:'“밤새 보초를 섰습니다.”',
  do:p=>kidp(p)?'포도주를 끓여 김을 쐬게 한다':'포도주를 데워 먹인다',ch:'데운 포도주',ok:p=>kidp(p)?['방 안에 포도주 냄새가 가득 찼다. 어른들이 먼저 취했다.',`${J(p.n,'은')} 눈을 비비며 일어났다. “왜 다들 웃어요?”`]:['세 잔째에 손끝의 서리가 녹았다.',`${p.n}의 첫마디는 “배고프네”였다.`],
  give:'포도주를 데워 문마다 돌렸다. 사흘째 되던 날 종이 울렸다. 다들 그 소리에 깼다.',sell:'그날 가장 비싼 것은 포도주였다. 자는 사람 대신 가족이 값을 치렀다.',past:'다들 깨어나서 오늘이 며칠이냐고 묻고 다닌다고 한다.',
  kid:'“할아버지요? 지난달부터 주무세요. 코는 고세요.”',kid2:'“조용히 하래요. 근데 저만 떠들고 있어요.”',say:['“…조금만 더 자고….”','“…네, 일어났습니다. 일어났….”','“…양이 서른둘, 서른셋….”'],talk:['“깨우지 마세요. 깨우면 같은 말을 처음부터 다시 해요.”','“포도주가 약이래요. 그래서 다들 아프다고 하죠.”','“종지기가 자요. 지금 몇 시인지 아무도 몰라요.”'],win:n=>`${J(n,'은')} 싸움이 끝나고 나서야 무슨 일이 있었느냐고 물었다.`},
 name:{n:'이름앓이',s:1,c:'castle',g:'',col:'#d3cfdb',st:'아무도 못 알아본다',fx:'전우도 스승도 알아보지 못해 관계 효과가 사라진다',way:'약이 없다. 친한 사람이 한 달 곁에 있으면 낫는다',end:'함께 지낸 사이를 모두 잊는다',
  door:'문지기가 당신의 이름을 묻는다. 그다음에는 제 이름을 아느냐고 묻는다.',is:'가까운 사람의 이름부터 잊는다. 마지막에는 제 이름을 잊는다.',
  h:'처음 뵙겠습니다',on:n=>[`아침에 ${J(n,'이')} 고개를 숙였다. “처음 뵙겠습니다.”`,'농담인 줄 알고 웃던 사람들이 하나씩 웃음을 거두었다.'],
  see:(c,n)=>[`${c}의 문지기가 이름을 묻자, ${J(n,'이')} 당신을 돌아본다. “제 이름이 뭐였습니까.”`,'“…일행이 맞습니까.”'],lie:'“어제 들어온 사람입니다.”',
  ch:'서른 번째 아침',ok:(p,h)=>[`${J(h?h.n:'당신','은')} 매일 아침 제 이름부터 말해 주었다.`,`서른 번째 아침에는 ${J(p.n,'이')} 먼저 불렀다. “${h?h.n:esc(S().name)+' 단장'}.” 둘 다 잠깐 말이 없었다.`],
  past:'다들 서로의 이름을 두 번씩 부르고 다닌다고 한다.',
  kid:'“엄마가 저한테 몇 살이냐고 물었어요. 세 번째예요.”',kid2:'“제가 이름을 다 외워요. 하나에 사탕 한 개예요.”',say:['“처음 뵙겠습니다. …아까도 했나요?”','“제 이름을 아시면 좀 알려 주십시오.”','“혹시 우리가 부부입니까?”'],talk:['“빚쟁이가 저를 못 알아봐요. 낫지 않았으면 좋겠는데.”','“옆집 사람이 누군지 모르겠어요. 전에도 몰랐던 것 같긴 해요.”','“이름을 불러도 아무도 안 돌아봐. 욕을 해도 그렇고.”'],win:n=>`싸움이 끝나자 ${J(n,'이')} 옆 사람에게 이름을 물었다. 두 번째였다.`},
 sea:{n:'귀파도',s:2,c:'port',g:'fur',col:'#7fc4e8',st:'명령이 안 들린다',fx:'명령이 들리지 않아 아무 적에게나 달려든다',way:'모피가 약이다',end:'파도 소리를 따라 떠난다',
  door:'문지기 둘이 서쪽만 보고 서 있다. 뭐가 보이느냐고 물어도 대답이 없다.',bit:'한 조각',told:'파도 소리가 커져서 남의 말이 안 들린대.',is:'파도 소리가 점점 커져서 남의 말이 들리지 않는다.',
  h:'파도 소리',on:n=>[`${J(n,'을')} 세 번 불렀다. 세 번째에야 돌아보았다.`,'“파도가 커서 안 들려요.” 파도는 치지 않았다.'],
  see:(c,n)=>[`${c}의 문지기가 ${n}에게 이름을 묻는다. 세 번 물었는데 서쪽만 보고 있다.`,'“이분, 듣기는 합니까.”'],lie:'“원래 말이 없는 사람입니다.”',
  do:()=>'모피로 귀를 덮어 준다',ch:'모피 모자',ok:p=>['모피를 눌러쓰고 하룻밤을 잤다. 아무에게도 어울리지 않는 모자였다.',`아침에 이름을 부르자 ${J(p.n,'이')} 한 번에 돌아보았다.`],
  give:'모피를 잘라 귀마개 백 개를 만들었다. 다음 날 광장에서 싸움이 났다. 서로 하는 말이 들리기 시작한 것이다.',sell:'그날 가장 비싼 것은 모피였다. 흥정은 없었다. 아무도 값을 듣지 못했다.',past:'다들 목소리가 커진 채로 돌아왔다고 한다.',
  kid:'“다들 같은 쪽을 봐요. 저기엔 벽밖에 없는데.”',kid2:'“크게 말해도 돼요. 흉봐도 몰라요.”',say:['“뭐라고요? 파도가 커서 안 들려요.”','“배가 들어온 것 같은데. 아니, 배가 있었나?”','“저 소리, 정말 안 들려요?”'],talk:['“모피를 쓰면 좀 낫대요. 그래서 다들 곰처럼 하고 다녀요.”','“시장에서 싸움이 없어졌어. 아무도 욕을 못 듣거든.”','“세 번 불러서 안 돌아보면 그냥 가세요. 저도 그래요.”'],win:n=>`${J(n,'은')} 이긴 것을 깃발을 보고 알았다.`},
 straw:{n:'허수아비병',s:3,c:'farm',g:'salt',col:'#f0d27a',st:'가끔 몸이 굳는다',fx:'싸우다가 가끔 몸이 굳는다',way:'소금이 약이다',end:'손이 다 펴지지 않는다(민첩이 깎인 채 남는다)',
  door:'문 앞에 허수아비가 둘 서 있다. 둘 다 문지기다.',bit:'한 줌',told:'굳은 사람 머리에 까마귀가 앉는대.',is:'몸이 조금씩 굳고, 굳은 사람에게는 까마귀가 앉는다.',
  h:'까마귀가 앉은 사람',on:n=>[`걷던 ${J(n,'이')} 그대로 멈췄다. 한쪽 발이 들려 있다.`,'까마귀 한 마리가 내려와 머리에 앉았다. 둘 다 움직이지 않았다.'],
  see:(c,n)=>[`${c}의 문지기가 ${n}의 머리 위를 본다. 까마귀가 앉아 있다.`,'“저건 뭡니까.”'],lie:'“새를 기릅니다.”',
  do:()=>'소금물로 씻긴다',ch:'소금물',ok:p=>['소금물이 팔꿈치에 닿자 손가락이 하나씩 펴졌다.','까마귀는 한참 서 있다가, 실망한 것처럼 날아갔다.'],
  give:'소금물을 채운 통을 광장에 늘어놓았다. 저녁이 되자 까마귀들이 앉을 곳을 잃었다.',sell:'그날 가장 비싼 것은 소금이었다. 사람들은 굳은 손으로 돈을 셌다. 오래 걸렸다.',past:'까마귀들이 앉을 곳을 잃었다고 한다.',
  kid:'“사흘째 저러고 서 있어요. 까마귀가 먼저 알아봤어요.”',kid2:'“이 사람, 눈은 움직여요.”',say:['“팔이 안 내려가요. 그래서 빨래를 널어 두기로 했어요.”','(눈만 당신을 따라온다.)','“미안하지만 콧등 좀 긁어 주시겠소.”'],talk:['“소금이요? 금보다 비싸요. 금은 이 병에 안 듣거든요.”','“허수아비가 늘었는데 까마귀도 늘었어. 이상하지.”','“소금물이 닿으면 손가락이 펴진대요. 소금이 있어야 말이죠.”'],win:(n,c)=>c?`${n}의 머리에 까마귀가 ${['','한','두','세','네','다섯'][Math.min(5,c)]} 번 앉았다.`:`${n}의 팔은 싸움이 끝난 뒤에도 한참 내려오지 않았다.`}},KK=Object.keys(K);
const q=p=>K[p.ill.k],bal=t=>t.endsWith('.')?t:t+'.';
// ---- where and when
const off=()=>!I()||G.GD.on()||!!S().trial;
const ready=()=>{const s=S();if(!s.il)s.il={nx:s.m+(s.n?ri(2,7):ri(20,30)),on:[],hid:[],mem:{},in:'',ev:0,last:'',n:0}};
// what runs in a town now. A town that has shut its gates has other worries
const at=c=>{const i=I();if(!i||!i.on.length)return null;const m=S().m,o=i.on.find(o=>o.c===c&&m>=o.t0&&m<=o.till);return o&&!G.KNT.shut(c)&&!G.KNT.here(c)?o:null},here=()=>S().map?null:at(S().loc);
const gone=o=>{const i=I();i.on=i.on.filter(x=>x!==o)},called=()=>`‘${esc(S().name)}의 병’`;
const lack=o=>K[o.k].g?`약으로 쓰는 ${J(good(K[o.k].g),'이')} 동이 났다`:'약이 없다';
// a new one starts in its own town, in its own season, and comes to Greygate a season later, unless somebody puts an end to it first. Five roads meet there: it stays longer than anywhere else
const begin1=()=>{const s=S(),i=I(),k=KK.find(k=>K[k].s===Math.floor(s.m%12/3)),v=K[k],c=v.c;if(G.KNT.busy(c)||s.inv&&s.inv.town===c||k===i.last&&hit(.5)){i.nx=s.m+ri(3,4);return}
 i.last=k;i.n++;i.nx=s.m+ri(26,36);const inside=s.loc===c&&!s.map;i.on.push({k,c,t0:s.m,till:s.m+ri(3,5),said:1,got:0,inf:0},{k,c:'home',t0:s.m+3,till:s.m+3+ri(8,13),said:0,got:0,inf:0});
 if(inside){i.in=c;s.news.push(`<b>${city(c)}에 ${J(v.n,'이')} 돈다.</b> ${lack({k})}. 오래 머물수록 옮기 쉽다고 한다.`)}else s.news.push(`<b>소문</b> “${city(c)}에 <b>${J(v.n,'이')}</b> 돈대. ${v.g?`${J(good(v.g),'이')} 동이 나서 부르는 게 값이라던데`:'약도 없다던데'}.” 한 철 뒤에는 회색문에도 들어온다고들 한다.`)};
const years=mo=>{const s=S(),i=I();if(!i||s.over)return;if(off()){i.nx=Math.max(i.nx,s.m+6);return}
 // whoever slept a whole stretch of time in a town that is ill
 if(!s.map&&mo>=1){const o=i.on.find(o=>o.c===s.loc&&o.said&&o.t0<=s.m-mo&&s.m-mo<=o.till);if(o&&!G.KNT.shut(s.loc)){catches(o,mo>=3?1.3:.5);crew().filter(p=>p.inc).forEach(p=>s.q.push(()=>show1(p)))}}
 for(const p of crew())if(p.ill&&!p.out&&!p.ill.care){const d=s.m-p.ill.m;if(d>=YEAR&&p.ill.f||d>=YEAR*2)s.q.push(()=>worst(p))}
 for(const o of i.on.filter(o=>s.m>o.till)){if(o.said){s.news.push(`${city(o.c)}의 ${J(K[o.k].n,'이')} 지나갔다. ${K[o.k].past}`);if(i.in===o.c)i.in=''}gone(o)}
 for(const o of i.on)if(!o.said&&s.m>=o.t0){o.said=1;if(s.loc===o.c&&!s.map)i.in=o.c;s.news.push(`<b>${city(o.c)}에 ${J(K[o.k].n,'이')} 들어왔다.</b> ${city(K[o.k].c)}에서 온 수레가 먼저 들어왔다고 한다. ${lack(o)}.`)}
 // what came through a gate in somebody's cart, under somebody's name
 const H=i.hid;i.hid=[];for(const h of H){if(s.m<=h.m){i.hid.push(h);continue}if(!h.x||at(h.c)||i.on.some(o=>o.c===h.c&&o.k===h.k&&o.said)||G.KNT.shut(h.c)||G.KNT.here(h.c))continue;i.on=i.on.filter(o=>o.c!==h.c);i.on.push({k:h.k,c:h.c,t0:s.m,till:s.m+ri(4,6),said:1,got:0,inf:0,by:1});i.nx=Math.max(i.nx,s.m+ri(12,20));s.inf=cl(s.inf+6,0,100);s.fame=cl(s.fame-6,0,100);if(s.loc===h.c&&!s.map)i.in=h.c;
  i.brought=(i.brought||0)+1;s.news.push(`<b>${city(h.c)}에 ${J(K[h.k].n,'이')} 번졌다.</b> 사람들은 ${called()}이라고 부른다. <b>명성 -6, 악명 +6</b>`);note(`아픈 ${J(h.n,'을')} 숨기고 ${city(h.c)}에 들어갔다. 그 도시는 그 병을 내 이름으로 불렀다.`,7)}
 if(s.m>=i.nx&&!i.on.length&&!i.hid.length)begin1()};
// ---- who catches it: the young and those past fifty twice as easily, the strong less so. Nobody twice, and never more than two at a time
const weak=p=>kidp(p)||age(p)>=50,odds=(p,k)=>p.ill||p.inc||p.out||age(p)<5||(p.im||[]).includes(k)?0:(weak(p)?.20:.10)*cl(1.5-ef(p,'vit')/30,.4,1.4)*(mod(p,'warm')?.5:1);
const catches=(o,f=1)=>{const L=crew().filter(p=>hit(odds(p,o.k)*f)).sort(()=>R()-.5).slice(0,2);L.forEach(p=>p.inc={k:o.k,c:o.c});return L};
const present=()=>crew().filter(p=>!p.out),sickly=()=>present().filter(p=>p.ill),have=g=>g&&S().cargo[g]||0;
// who would stay with them: whoever they are closest to, or their mentor. Nobody who is ill as well, and the one with the baby only if there is nobody else
const friend=(p,able)=>{const s=S(),L=present().filter(x=>x!==p&&!x.ill&&!x.inc&&age(x)>=10&&(!able||!kidp(p)||!kidp(x)));if(!L.length)return null;const v=x=>bv(p,x)+(p.mentor===x.id||x.mentor===p.id?45:0)-(s.baby&&s.baby.g===x.id?400:0);return L.sort((a,b)=>v(b)-v(a))[0]};
const tale=p=>`<div class="il1" style="--ic:${q(p).col}"><img alt="" src="${ILL.url(ILL.ICON[p.ill.k])}"><div><b>${q(p).n}</b><span>${bal(q(p).fx)} ${bal(q(p).way)}</span><span class="dim">${(d=>d>=4?`앓은 지 ${d}개월째. `:'')(S().m-p.ill.m)}한 해를 넘기면 ${bal(q(p).end)}</span></div></div>`;
// ---- the buttons that cure
const heal=(p,then)=>{const k=p.ill.k,v=K[k],s=S();let h=null;if(k==='name'){h=friend(p);if(h)bump(p,h,24);p.rel=cl(p.rel+(h?4:14),0,100)}else p.rel=cl(p.rel+6,0,100);delete p.ill;(p.im=p.im||[]).push(k);const i=I();i.cured=(i.cured||0)+1;
 if(k==='name')note(h?`${J(p.n,'이')} 모두의 이름을 잊었다. ${J(h.n,'이')} 한 달을 곁에서 제 이름을 말해 주었다.`:`${J(p.n,'이')} 모두의 이름을 잊었다. 한 달 동안 매일 아침 내 이름을 말해 주었다.`,6);save();return go(v.ch,[...v.ok(p,h),...(h?[`<div class="ul"><p>${J(p.n,'과')} ${h.n}의 사이가 깊어졌다.</p></div>`]:[])],then)};
const dose=(p,then)=>{const g=q(p).g,s=S();s.cargo[g]--;if(!s.cargo[g]){delete s.cargo[g];delete s.cost[g]}heal(p,then)},month=(p,then)=>{const s=S(),n=s.q;s.q=[];const id=p.id;p.ill.care=1;G.pass(1);const L=s.q;s.q=n;if(s.over)return next();const last=()=>{const x=by(id);return x&&x.ill?heal(x,then):then()};if(L.length){s.q=[...L,last,...n];return next()}last()};
const pill=(p,a)=>{const v=q(p);if(!v.g){const h=friend(p);return btn(a,h?`${J(h.n,'이')} 한 달 곁에 있는다`:'한 달 동안 곁에 있어 준다','한 달이 지난다. 이름앓이가 낫는다')}const n=have(v.g);return n?btn(a,v.do(p),`${good(v.g)} 1짐. 가진 것 ${n}짐`):`<button data-a="${a}" disabled>${v.do(p)}<small>${J(good(v.g),'이')} 없다</small></button>`},able=p=>!q(p).g||have(q(p).g)>0,treat=(p,then)=>q(p).g?dose(p,then):month(p,then);
// ---- it shows
const show1=p=>{const x=p.inc;if(!by(p.id)||!x)return next();delete p.inc;if(p.ill)return next();p.ill={k:x.k,m:S().m,f:0};const v=K[x.k],i=I();i.had=(i.had||0)+1;G.GD.next('plague');save();const c=able(p);
 tell(v.h,[...v.on(p.n),tale(p)],(c?pill(p,'c'):'')+btn('n',c?'그대로 간다':'짐을 고쳐 멘다',c?'':v.g?`${J(good(v.g),'을')} 구하면 고칠 수 있다`:'',c?'':'go'),{c:()=>treat(p,next),n:next})};
// ---- a year has gone by
const worst=p=>{if(!by(p.id)||!p.ill||p.out)return next();const k=p.ill.k,v=K[k],s=S(),n=p.n;
 if(v.g&&have(v.g)&&!p.ill.ask){p.ill.ask=1;return tell('더는 못 버틴다',[`${n}의 ${J(v.n,'이')} 깊어졌다. 더 두면 ${bal(v.end)}`,`수레에 ${J(good(v.g),'이')} 있다.`],pill(p,'c')+btn('n','아껴 둔다'),{c:()=>dose(p,next),n:()=>worst(p)})}
 delete p.ill;(p.im=p.im||[]).push(k);
 if(k==='frost'){p.out={w:'sleep',till:s.m+12,c:''};note(`${J(n,'이')} 서리잠에 들었다. 수레에 눕혀 한 해를 데리고 다녔다.`,6);unload(p);save();return go('긴 잠',[`${J(n,'이')} 완전히 잠들었다. 이번에는 흔들어도 눈을 뜨지 않는다.`,'수레에 짚을 깔고 눕혔다. 의원은 한 해쯤이라고 했다.'+(age(p)>=60?' “나이가 있으니, 깨지 않을 수도 있소.”':''),'<b>한 해 동안 싸우지 못한다.</b>'])}
 if(k==='straw'){const d=Math.min(p.s.dex-1,Math.max(2,Math.round(p.s.dex*.2)));p.s.dex-=d;p.est=cl(p.est-6,0,100);note(`${n}의 손은 끝까지 다 펴지지 않았다.`,5);save();return go('펴지지 않는 손',[`까마귀가 떠난 뒤에도 ${n}의 손은 다 펴지지 않았다.`,`“숟가락은 쥡니다.” ${J(n,'은')} 왼손으로 신발 끈을 묶었다.`,`<b>민첩 -${d}</b>`])}
 if(k==='sea'){const mine=G.FAM.mine(p);if(!mine)p.home=p.sea=1;   // and they may come back to say goodbye, one day
  note(mine?`${J(n,'이')} 파도 소리를 따라 나갔다. 사흘 뒤 집에서 찾았다.`:`${J(n,'이')} 파도 소리를 따라 떠났다. 바다는 거기서 멀었다.`,7);G.leave(p,'alum');save();return go('서쪽으로 난 발자국',[`아침에 ${n}의 자리에 신발만 있었다. 젖어 있었다.`,mine?`사흘 만에 회색문의 집에서 찾았다. “여기가 제일 조용해.” ${J(n,'은')} 이제 집을 맡기로 했다.`:'발자국은 서쪽으로 나 있었다. 얼마 가지 않아 비에 지워졌다.',...(mine?[]:[`<b>${J(n,'이')} 용병단을 떠났다.</b>`])])}
 const mine=G.FAM.mine(p);for(const b in s.bond)if(b.split('-').includes(''+p.id))s.bond[b]=0;for(const b in s.riv)if(b.split('-').includes(''+p.id))delete s.riv[b];p.rel=mine?70:Math.min(p.rel,30);note(mine?`${J(n,'이')} 나를 잊었다. 그날 저녁 다시 청혼했다. 대답은 이번에도 같았다.`:`${J(n,'은')} 모두를 처음 만난 사람처럼 대했다. 다들 다시 인사했다.`,mine?9:6);save();
 go('다시 처음',mine?[`${J(n,'이')} 당신을 처음 보는 사람처럼 보았다. 그날 저녁 당신은 다시 청혼했다.`,'대답은 이번에도 같았다.']:[`${J(n,'은')} 다 나았다. 밥도 잘 먹고 칼도 잘 쓴다.`,'다만 아침마다 모두에게 처음처럼 인사한다. 함께 보낸 세월은 돌아오지 않았다.','<b>다른 용병들과의 관계가 모두 처음으로 돌아갔다.</b>'])};
// the baby does not stay in a tent, nor in a cart with somebody who sleeps
const unload=(...P)=>{const s=S();if(s.baby&&P.some(p=>p.id===s.baby.g)){const a=adults().filter(x=>!P.includes(x))[0];s.baby.g=a?a.id:0}};
// ---- a tent outside the gate: the one who is ill and the one who stays with them. After a season they catch up by themselves
const spare1=p=>{const h=friend(p,1);return h&&adults().filter(x=>x!==p&&x!==h).length?h:null};
const tent=(p,h,c,then)=>{const s=S();unload(p,h);p.out={w:'tent',c,till:s.m+TENT,with:h.id};h.out={w:'tent',c,till:s.m+TENT,of:p.id};save();go('문밖의 천막',[`남쪽 벽 밑에 천막을 하나 쳤다. ${J(h.n,'이')} 물통 두 개를 들고 들어갔다.`,`한 철이 지나면 따라오겠다고 한다. <b>그때까지 ${J(p.n,'과')} ${J(h.n,'은')} 싸우지 못한다.</b>`],then)};
const back=p=>{const s=S(),o=p.out;if(o.w==='sleep'){delete p.out;if(age(p)>=60&&hit(.35)){p.how='긴 잠에서 깨지 않음';note(`${J(p.n,'은')} 한 해를 자고 깨지 않았다. 자는 얼굴 그대로 묻었다.`,8);G.leave(p,'dead');save();return go('깨지 않은 사람',[`한 해가 지났는데 ${J(p.n,'은')} 깨지 않았다. 얼굴의 서리만 녹아 베개가 젖어 있었다.`,`${age(p)}세. 자는 얼굴 그대로 묻었다.`],hub)}
  p.w=0;save();return go('한 해 만에',[`${J(p.n,'이')} 눈을 떴다. “얼마나 잤습니까.”`,any(['아무도 대답하지 않자, 창밖을 보고 스스로 알았다.','대답 대신 누군가 국을 데우러 갔다.']),'오래 자서 상처는 다 나아 있었다.'],hub)}
 const i=by(o.of||p.id),h=by(o.with||p.id);[i,h].forEach(x=>{if(x)delete x.out});delete p.out;const a=i&&i.ill?i:null;if(!a){save();return hub()}const k=a.ill.k,two=h&&h!==a;delete a.ill;(a.im=a.im||[]).push(k);if(two)bump(a,h,16);a.rel=cl(a.rel+3,0,100);save();
 go(two?'천막을 걷은 두 사람':'천막을 걷은 사람',[`${city(o.c)} 문밖에 남았던 ${two?`${J(a.n,'과')} ${J(h.n,'이')}`:J(a.n,'이')} 따라왔다. ${k==='straw'?`${a.n}의 손가락은 이제 다 펴진다.`:k==='frost'?`${J(a.n,'은')} 오는 길에 한 번도 졸지 않았다고 한다.`:k==='sea'?`${J(a.n,'이')} 멀리서 부르는 소리에 먼저 손을 들었다.`:`${J(a.n,'이')} 모두의 이름을 하나씩 불렀다.`}`,...(two?[any(['좁은 천막에서 한 철을 지내면 싸우거나 친해진다. 둘은 친해졌다.','무슨 이야기를 했느냐고 묻자, 둘 다 다른 이야기를 했다.'])]:[])],hub)};
// ---- at a gate. then: go in
const outside=c=>{const[x,y]=MAP.D.gate[c],s=S();s.map={x,y};s.goal=null;hub()};
const picture=(c,p,ill)=>{if(window.NOPAINT)return;const P=[...(p?[p]:[]),...present().filter(x=>x!==p&&S().men.includes(x))].slice(0,3),B=G.babeOf();G.FAM.show({city:c,ill,far:10.35,at:[-.62,10.75,2.85],babe:B?{look:B.look,g:B.g,on:B.on?P.indexOf(B.on):-1}:null,party:P.map(x=>({look:G.look(x),g:G.gi(x),s:G.size(x)})),spots:[[.72,10.75,-2.75],[1.80,11.1,-2.7],[-1.78,11.15,2.75]],guests:[['n4',-.05,9.35,.55],['n4',-1.75,9.4,.45]],z:.74})};
const gate=(c,then)=>{const s=S(),i=I();if(!i||off())return false;const o=at(c);
 if(o){doorway(c,o,then);return true}
 const p=sickly()[0];if(!p||mem(c)||G.KNT.shut(c))return false;ask1(c,p,then);return true};
// a town that is ill: one may still turn round
const doorway=(c,o,then)=>{const s=S(),i=I(),v=K[o.k],n=have(v.g),L=present().filter(p=>weak(p)&&odds(p,o.k)>0);picture(c,null,o.k);G.FAM.ask(`${city(c)}에 도는 병`,[v.door,`<p><b>${J(v.n,'이')}</b> 돈다. ${v.is}${o.by?` 사람들은 ${called()}이라고 부른다.`:''}</p>`,`<p class="dim">${bal(v.fx)} ${v.g?`${v.way}지만 이 도시에서는 동이 났다.`.replace('약이다지만','약이지만'):bal(v.way)}</p>`],
  btn('y','들어간다',[L.length?`옮기 쉬운 사람: ${L.slice(0,2).map(p=>p.n).join(', ')}${L.length>2?` 외 ${L.length-2}명`:''}`:'옮을 수도 있다',n?`수레에 ${good(v.g)} ${n}짐`:''].filter(Boolean).join(' · '),'go')+btn('n','들어가지 않는다','길로 돌아간다'),{y:()=>{catches(o);i.in=c;i.ev=1;then()},n:()=>outside(c)})};
// a town that is not: what they see on somebody's head
const ask1=(c,p,then)=>{const s=S(),i=I(),v=q(p),h=v.g?spare1(p):null;picture(c,p,'');G.FAM.ask('문지기의 질문',v.see(city(c),p.n),btn('h',v.lie,'숨기고 들어간다. 옮으면 단장 이름이 붙는다')+pill(p,'c')+(v.g?h?btn('t','문밖에 천막을 친다',`${J(h.n,'이')} 남는다. 둘은 한 철 못 싸운다`):'<button data-a="t" disabled>문밖에 천막을 친다<small>곁에 남길 사람이 없다</small></button>':'')+btn('b','길로 돌아간다'),
  {h:()=>{for(const k of new Set(sickly().map(x=>x.ill.k)))if(!i.hid.some(x=>x.k===k&&x.c===c))i.hid.push({k,c,m:s.m,n:sickly().find(x=>x.ill.k===k).n,x:hit(.45)?1:0});i.lied=(i.lied||0)+1;then()},c:()=>treat(p,()=>gate(c,then)||then()),t:()=>tent(p,h,c,()=>gate(c,then)||then()),b:()=>outside(c)})};
// ---- in the square of a town that is ill: what is in the cart is worth more than ever
const fame=(n,top)=>{const s=S(),f=s.fame;s.fame=Math.max(f,Math.min(f+n,top));return Math.round(s.fame-f)};
const dear=(o,n)=>{const s=S(),x=Math.min(n,Math.max(0,10-o.inf));o.inf+=x;s.inf=cl(s.inf+x,0,100);if(o.inf>=5&&!o.nt){o.nt=1;note(`${city(o.c)}에 병이 돌 때 ${J(good(K[o.k].g),'을')} 비싸게 팔았다. 돈은 무거웠다.`,5)}return x};
const over=(o,f)=>{const s=S(),i=I();i.mem[o.c]={m:s.m,k:o.k};i.gave=(i.gave||0)+1;gone(o);i.in='';if(o.c===K[o.k].c&&!o.by)i.on=i.on.filter(x=>!(x.k===o.k&&x.c==='home'&&!x.said));return`<b>${city(o.c)}의 ${J(K[o.k].n,'이')} 물러갔다.</b>${f?` 명성 +${f}`:''}`},THANKS='<p class="gl">이 도시는 앞으로 열 해 동안 당신을 기억한다. 방값을 받지 않고, 아픈 사람도 그냥 들여서 고쳐 준다.</p>';
const give=(o,then)=>{const s=S(),v=K[o.k],g=v.g,n=Math.min(have(g),NEED-o.got);if(n<=0)return then();s.cargo[g]-=n;if(!s.cargo[g]){delete s.cargo[g];delete s.cost[g]}o.got+=n;const f=fame(n+(o.got>=NEED?4:0),75);
 if(o.got<NEED){save();return go('모자란 줄',[`${good(g)} ${n}짐을 내려놓자 줄이 저절로 생겼다. 끝까지 돌아가지는 않았다.`,`명성 +${f}. <b>${NEED-o.got}짐</b>이 더 있으면 병이 물러갈 것이라고 한다.`],then)}
 const t=over(o,f);note(`${city(o.c)}에 ${good(g)} ${['','한','두','세','네','다섯'][NEED]} 짐을 나눠 주었다. ${o.by?'그 병은 내 이름으로 불리던 병이었다.':'값을 묻는 사람에게는 못 들은 척했다.'}`,8);if(o.by)s.inf=cl(s.inf-6,0,100);save();go('값을 받지 않은 수레',[v.give,t,THANKS],then)};
// who has gathered round the cart: they have it themselves, all but the children
const crowd=o=>{if(window.NOPAINT)return;const P=present().filter(x=>S().men.includes(x)&&!x.ill).slice(0,2),east=o.k==='sea'?-1.5:null,q=(k,x,z,a)=>[k,x,z,east??a];G.FAM.show({city:o.c,ill:o.k,at:[-.35,4.75,.15],party:P.map(x=>({look:G.look(x),g:G.gi(x),s:G.size(x)})),spots:[[.55,4.55,-.1],[-1.25,4.45,.3]],guests:[q('w7',-2.1,5.35,1.9),q('w8',1.75,5.3,-1.95),q('n3',-2.75,4.35,1.2),q('n2',2.6,4.3,-1.2),q('n5',.75,6.05,-2.9),['n8',-.75,5.95,2.8]],z:.62})};
const relief=(o,then=hub)=>{const s=S(),v=K[o.k],g=v.g,n=have(g);if(!g)return names(o,then);const t=G.RO.quote(g,n);crowd(o);G.FAM.ask(`${J(good(g),'을')} 본 사람들`,[`수레의 ${good(g)} ${n}짐을 보고 사람들이 모여든다. 값부터 묻는다.`,o.got?`병이 물러가려면 ${NEED-o.got}짐이 더 있어야 한다.`:`${NEED}짐이면 이 도시의 병이 물러갈 것이라고 한다.`],
  btn('g','나눠 준다',n<NEED-o.got?`${n}짐. 명성이 오른다. 아직 ${NEED-o.got-n}짐이 모자란다`:`${NEED-o.got}짐. 명성이 오르고, 도시가 기억한다`)+btn('s','비싸게 판다',`${n}짐, 금화 ${t}. 악명 +${Math.min(n,Math.max(0,10-o.inf))}`)+btn('n','아직 싣고 있는다'),
  {g:()=>give(o,then),s:()=>{const[k,m]=G.RO.sell(g,999),x=dear(o,k);save();go('부르는 게 값',[v.sell,`금화 ${m}을 벌었다.${x?` 악명 +${x}`:''}`],then)},n:then})};
// there is nothing to sell against forgetting, except names
const names=(o,then=hub)=>{const s=S(),i=I(),w=adults().filter(x=>!x.ill||x.ill.k!=='name').sort((a,b)=>ef(b,'int')-ef(a,'int'))[0],n=30+Math.round(w?ef(w,'int')*2:0);crowd(o);G.FAM.ask('이름 없는 광장',['사람들이 서로를 힐끔거리며 지나간다. 아무도 부르지 않는다. 부를 이름을 모르기 때문이다.',w?`${J(w.n,'이')} 종이와 잉크를 꺼낸다. “적어 주면 됩니다. 한 달이면 되겠네요.”`:'종이와 잉크는 있는데, 받아 적을 사람이 없다.'],
  (w?btn('g','이름표를 써서 달아 준다','한 달. 명성이 오르고 도시가 기억한다'):'')+btn('s','이름을 지어 판다',`금화 ${n}. 악명 +6`)+btn('n','지나간다'),
  {g:()=>{const Q=s.q;s.q=[];G.pass(1);if(s.over){s.q=[...s.q,...Q];return next()}const f=fame(7,75),t=over(o,f);note(`${city(o.c)}에서 한 달 동안 이름표를 써 주었다. 왕의 이름만 아무도 대답하지 못했다.`,8);if(o.by)s.inf=cl(s.inf-6,0,100);save();const L=s.q;s.q=Q;const go1=()=>go('이름표',[`${J(w.n,'이')} 이름을 사백 개 적었다. 틀린 것은 셋이었고, 셋 다 새 이름이 마음에 든다고 했다.`,t,THANKS],then);if(L.length){s.q=[...L,go1,...Q];return next()}go1()},
   s:()=>{o.inf=10;s.gold+=n;s.inf=cl(s.inf+6,0,100);i.ev=0;note(`${city(o.c)}에서 이름을 지어 팔았다. 그날 백작이 마흔 명 생겼다.`,6);save();go('백작 마흔 명',['“당신은 백작입니다.” 금화 한 닢에 한 명씩이었다.',`그날 ${city(o.c)}에는 백작이 마흔 명 생겼다. 금화 ${n}. 악명 +6`],then)},n:then})};
// ---- what waits when a page is closed: in a town, or on the road
const play=()=>{const s=S(),i=I();if(!i||s.over||S().trial)return null;const p=crew().find(p=>p.out&&s.m>=p.out.till);if(p)return()=>back(p);
 // a month at somebody's side, and the game was closed before the end of it
 const c=crew().find(p=>p.ill&&p.ill.care&&!p.out);if(c)return()=>heal(c,hub);if(off())return null;
 if(s.map){i.in='';i.ev=0;const x=crew().find(p=>p.inc);return x?()=>{s.q.unshift(...crew().filter(p=>p.inc&&p!==x).map(p=>()=>show1(p)));show1(x)}:null}
 if(i.ev){i.ev=0;const o=here();if(o&&!(o.k==='name'&&o.inf>=10)&&(!K[o.k].g||have(K[o.k].g)))return()=>relief(o)}return null};
// ---- for the shops
const price=(c,g)=>{const o=at(c);return o&&K[o.k].g===g?1.75:1},dry=(c,g)=>price(c,g)>1,sold=(g,n)=>{const o=here();return o&&K[o.k].g===g&&n?dear(o,n):0},mem=c=>{const i=I(),m=i&&i.mem[c||S().loc];return m&&S().m-m.m<LONG?m:null};
const clinic=()=>{const s=S(),L=sickly(),o=here(),free=mem(),rows=L.map(p=>{const v=q(p),n=have(v.g),d=v.g&&dry(s.loc,v.g),c=v.g&&!d?G.RO.ask(s.loc,v.g)+15:0,h=v.g?null:friend(p);return`<div class="hr1">${G.face(p)}<div><b>${p.n}</b><span style="color:${v.col}">${v.n}</span><span>${v.g?`${bal(v.way)}`:`${h?`${J(h.n,'이')} 한 달 곁에 있으면 낫는다`:'한 달 곁에 있어 주면 낫는다'}`}</span></div>${!v.g?`<button data-a="i:${p.id}">한 달<small>곁에 있는다</small></button>`:n?`<button data-a="i:${p.id}">고친다<small>${good(v.g)} 1짐</small></button>`:free&&!d?`<button data-a="i:${p.id}">고친다<small>값을 받지 않는다</small></button>`:d?`<button data-a="i:${p.id}" disabled>${good(v.g)}<small>동이 났다</small></button>`:`<button data-a="i:${p.id}"${s.gold<c?' class="poor" disabled':''}>금화 ${c}<small>${s.gold<c?`${c-s.gold} 모자람`:`${good(v.g)} 값까지`}</small></button>`}</div>`}).join('');
  const g=o&&K[o.k].g,n=have(g),more=o?`<section><h2>${K[o.k].n}</h2><p>${K[o.k].is} ${o.by?`사람들은 ${called()}이라고 부른다.`:''}</p>${g?`<div class="ls"><button data-a="rl" ${n?'':'disabled'}>약사에게 ${J(good(g),'을')} 넘긴다<small>${n?`가진 것 ${n}짐. ${NEED-o.got}짐이면 병이 물러간다`:`${J(good(g),'이')} 동이 났다. ${NEED-o.got}짐이면 병이 물러간다`}</small></button></div>`:o.inf<10?`<div class="ls"><button data-a="rl">이름표를 써서 달아 준다<small>한 달이 걸린다</small></button></div>`:''}</section>`:'';
  return[(rows?`<section><h2>앓는 사람</h2><div class="ls">${rows}</div></section>`:'')+more,{i:id=>{const p=by(+id),v=q(p);if(!v.g||have(v.g))return treat(p,hub);if(!free)s.gold-=G.RO.ask(s.loc,v.g)+15;heal(p,hub)},rl:()=>relief(o)}]};
// anywhere else: whoever is ill, and what is at hand
const tend=(then=hub)=>{const L=sickly();if(!L.length)return then();if(L.length===1){const p=L[0];return tell(`${p.n}의 병`,[tale(p)],pill(p,'c')+btn('n','그만둔다','',able(p)?'':'go'),{c:()=>treat(p,then),n:then})}
 tell('앓는 사람들',L.map(p=>`<b>${p.n}</b>, ${q(p).n}. ${bal(q(p).way)}`),L.map(p=>pill(p,'c:'+p.id).replace(/>([^<]+)<small>/,`>${p.n}: $1<small>`)).join('')+btn('n','그만둔다'),{c:id=>treat(by(+id),then),n:then})};
// ---- words for other pages
const where=p=>{const o=p.out;if(!o)return'';const n=o.till-S().m;return o.w==='sleep'?`수레에서 잔다${n>0?`. ${n}개월 뒤에 깬다`:''}`:`${city(o.c)} 문밖 천막에 있다${n>0?`. ${n}개월 뒤에 온다`:''}`},short=p=>p.out?`<i style="font-style:normal;color:#b8b0c8">${where(p)}</i>`:p.ill?`<i style="font-style:normal;color:${q(p).col}">${q(p).n}</i>`:'',card=p=>p.out?`<div class="il1" style="--ic:#b8b0c8"><div><b>${p.out.w==='sleep'?'긴 잠':'천막'}</b><span>${where(p)}</span><span class="dim">돌아올 때까지 싸우지 못한다.</span></div></div>`:p.ill?tale(p):'';
const mark=c=>{const o=at(c);return o?`<i class="ilm"><img alt="" src="${ILL.url(ILL.ICON[o.k])}"></i>`:''},info=c=>{const o=at(c),m=mem(c);return(o?`<p class="hi1">소문: ${o.by?`${called()}이라 불리는 ${J(K[o.k].n,'이')}`:J(K[o.k].n,'이')} 돈다. ${K[o.k].g?`약으로 쓰는 ${J(good(K[o.k].g),'이')} 동이 나 부르는 게 값이다.`:'약이 없고, 서로를 알아보지 못한다고 한다.'}</p>`:'')+(m?'<p class="gl">이 도시는 당신을 기억한다.</p>':'')};
const rumor=()=>{const i=I();if(!i||off())return'';const o=i.on.find(o=>o.said&&at(o.c));if(!o)return'';const v=K[o.k],c=city(o.c);return o.by?`“${c}의 ${v.n} 말이야. ${esc(S().name)}의 병이라고 부른대. 그 단장이 데려왔다더군.”`:v.g?any([`“${c}에 ${J(v.n,'이')} 돌아서 ${J(good(v.g),'이')} 동이 났대. 부르는 게 값이라던데.”`,`“${c} 얘기 들었어? ${v.told}”`]):`“${J(c,'은')} 요즘 조용하대. 다들 이름을 잊어서 부를 수가 없다나.”`};
const lines=()=>{const o=here(),m=mem();if(o){const v=K[o.k];return[...v.talk,...(o.by?[`“이거 ${called()}이라고 부른대. 저기 저 사람 이름이야.”`,'“저 사람이 데려왔다며. 문지기한테는 거짓말을 했고.”']:[])]}return m?[K[m.k].g?`“그때 그 ${good(K[m.k].g)}, 아직 ${K[m.k].bit} 남겨 뒀어요. 혹시 몰라서.”`:'“이름표요? 아직 달고 다녀요. 이제는 안 잊는데도.”','“방값은 됐어요. 우리가 셈을 못 해서 그런 게 아니에요.”']:[]};
const face=()=>{const o=here();return o?{k:o.k,say:K[o.k].say,kid:K[o.k].kid,kid2:K[o.k].kid2}:''};
const banner=()=>{const o=here();if(!o)return'';const v=K[o.k];return`<div class="vg il0"><img alt="" src="${ILL.url(ILL.ICON[o.k])}"><p><b>${J(v.n,'이')} 돈다</b><small>${v.g?`${city(o.c)}에서는 ${J(good(v.g),'이')} 동이 났다.`:`${city(o.c)}에서는 아무도 서로를 부르지 않는다.`}</small></p></div>`};
// ---- in a fight: how much of themselves they are, so that the word on a contract stays honest (tests/ills.js measures it)
const WEIGH={frost:.61,name:.96,sea:.84,straw:.80},weigh=p=>p.out?0:p.ill?WEIGH[p.ill.k]:1;
const fought=(M,r,c)=>{const L=[];M.forEach(p=>{if(!p.ill)return;p.ill.f=(p.ill.f||0)+1;const u=r.units.find(u=>u.id===p.id);if(u&&!u.down&&r.won)L.push(q(p).win(p.n,u.stiff||0))});return L.length?any(L):''};
// ---- somebody of the same name takes over: what ran has run its course, and whoever was away is back
const heir=()=>{const s=S(),i=I();if(!i)return;Object.assign(i,{on:[],hid:[],in:'',ev:0,nx:Math.max(i.nx,s.m+ri(5,12)),brought:0,gave:0});crew().forEach(p=>{delete p.ill;delete p.inc;delete p.out})};
// what the inns make of it
const SAY=[[/^(.+?)에 (.+?) (한|두|세|네|다섯) 짐을 나눠 주었다/,m=>`${m[1]}에 ${m[2]} ${m[3]} 짐을 나눠 주었다. 여관에서는 ${{소금:'바다를 통째로 끌고 왔다고',포도주:'그날 강물이 포도주였다고',모피:'곰이 줄을 서서 제 털을 벗어 주었다고'}[m[2]]||'산만큼 쌓아 두었다고'} 한다.`],
 [/그 도시는 그 병을 내 이름으로 불렀다/,()=>'병 하나에 단장의 이름이 붙은 적이 있다. 지금은 약 이름인 줄 아는 사람이 더 많다.'],
 [/이름표를 써 주었다/,()=>'도시 하나가 이름을 잊었을 때 이름표를 써 주었다. 이야기에서는 이름을 지어 준 것이 되었고, 왕의 이름도 그때 지었다고 한다.'],
 [/이름을 지어 팔았다/,()=>'이름을 지어 판 적이 있다. 그때 산 백작의 후손이라는 사람이 아직도 마을마다 하나씩 있다.'],
 [/비싸게 팔았다\. 돈은/,()=>'병이 도는 도시에 약을 비싸게 팔았다. 이 이야기에는 아무도 살을 붙이지 않는다.'],
 [/파도 소리를 따라 떠났다/,m=>'파도 소리를 따라간 용병이 있었다. 노래에서는 바다의 왕이 되었다. 신발은 두고 갔다.'],
 [/^(.+?)[이가] 서리잠에 들었다/,m=>`${J(m[1],'은')} 한 해를 잤다. 이야기에서는 백 년을 자고 일어나 밥부터 찾았다.`],
 [/다시 청혼했다/,()=>'한 사람에게 두 번 청혼했다. 여관에서는 열두 번이라고 한다. 대답은 늘 같았다고 한다.']];
// could the healer of this town do something today
const curable=p=>{const s=S(),g=q(p).g;if(!g||have(g))return true;return!dry(s.loc,g)&&(mem()||s.gold>=G.RO.ask(s.loc,g)+15)};
// on the page of one person: what can be done at once
const button=p=>p.ill&&!p.out&&able(p)?pill(p,'c'):'';
return{K,NEED,button,treat,curable,ready,at,here,off,years,play,gate,catches,odds,weak,show1,worst,back,tent,friend,heal,relief,give,names,tend,price,dry,sold,mem,clinic,card,short,where,mark,info,rumor,lines,face,banner,weigh,WEIGH,fought,heir,present,sickly,begin1,SAY}};
