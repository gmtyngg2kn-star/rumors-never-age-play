// Valen's first year. One line at a time, at the place where it is needed. What comes next is read off the life itself, never counted:
// so nothing breaks when the game is closed half way, or when somebody would rather walk their own way.
window.GUIDE=G=>{const{J,btn,tell,go,by,crew,face,hub,note}=G,S=()=>G.S,PC=matchMedia('(hover:hover) and (pointer:fine)').matches,q$=s=>document.querySelector(s);
const NJ=n=>'2459'.includes(String(Math.round(n)).slice(-1))?'가':'이';   // a number wants its particle too
const mine=()=>S()&&S().g,HOME='home',WHERE={port:'서쪽 바닷가',north:'북쪽 눈밭',farm:'남쪽 들판',castle:'동쪽 언덕',home:'갈림길 한가운데'},CITY=k=>G.RO.city(k),GOOD=k=>G.RO.good(k);
// is he still walking beside us?
const on=()=>{const q=mine();if(!q||q.end||q.off||!G.help())return false;if(!by(q.who)||S().m-q.m0>30){q.end=1;G.learned();return false}return true};
const step=()=>{if(!on())return'';const s=S(),q=s.g;if(!q.won)return s.job?'work':'job';if(!q.rest&&crew().some(p=>p.w))return'rest';return G.RO.load()&&q.from?(s.loc===q.from?'gate':'sell'):'buy'};
// what is cheap here, and who wants it: from the first town it is always the same first trade
const deal=()=>{const s=S(),q=s.g;if(!q.deal||q.deal.at!==s.loc&&!G.RO.load())q.deal=s.loc===HOME?{at:HOME,g:'herb',to:'port'}:{at:s.loc,g:G.RO.cheapest(s.loc),to:HOME};const D=q.deal,b=s.boom;if(!D.own&&(!b||b.c!==D.to||b.g!==D.g||b.t<s.m))s.boom={c:D.to,g:D.g,x:1.5,t:s.m+15};return D};
const cost=g=>G.RO.ask(S().loc,g),poor=()=>S().gold<cost(deal().g)*4+20,more=()=>{const s=S(),D=deal();return(s.cargo[D.g]||0)<10&&s.gold>=cost(D.g)*5+25&&G.RO.left()>0};
const TODO={job:()=>'guild',work:()=>'gate',rest:()=>'inn',buy:()=>S().job?'gate':poor()?'guild':'market',gate:()=>'gate',sell:()=>'market'};
const todo=()=>{const k=step();return k?TODO[k]():''},want=()=>{const k=step();return k==='rest'?HOME:k==='sell'||k==='gate'?deal().to:null};
const hurt=()=>(crew().find(p=>p.w)||{}).n;
// [what he says, how it is done, what lights up]
const street=()=>{const s=S(),k=step(),D=k==='gate'||k==='sell'?deal():null;switch(step()){
 case'job':return['일부터 구해야지요. 의뢰소로 가십시다.',PC?'방향키나 WASD로 걷고, 문 앞에서 E를 누른다':'왼쪽 아래를 밀거나, 붉은 이름을 누른다'];
 case'work':return['맡은 일이 기다립니다. 남문으로 나가지요.','남문에서 ‘일하러 떠난다’를 누른다'];
 case'rest':return['다친 채로 또 싸우면 죽기 쉽습니다. 여관에서 쉬게 하지요.','여관으로 간다'];
 case'buy':return s.job?null:poor()?['장사도 밑천이 있어야지요. 일을 하나 더 하고 오십시다.','의뢰소에서 일을 받는다']:['칼만으로는 겨울을 못 납니다. 시장에 가 보시지요.','물건을 사서 다른 도시에 팔 수 있다'];
 case'gate':return[`이제 ${CITY(D.to)}으로 갑시다. 남문입니다.`,'남문으로 간다'];
 case'sell':return['시장부터 갑시다. 값은 기다려 주지 않습니다.','시장으로 간다']}return null};
const DOOR={
 guild(){const k=step(),o=S().offer;if(k==='job'){const i=o.c.findIndex(c=>c.tut&&!c.gone),n=G.picked();return n>=0?['좋습니다. 저는 신발 끈만 묶으면 됩니다.','아래의 ‘떠난다’를 누른다','[data-a=go]']:['첫 일은 가벼운 게 낫습니다. 마을 어귀로 하시지요.','빛나는 의뢰를 누른다',`[data-a="c:${i}"]`]}if(k==='work')return['다들 준비됐습니다.','‘떠난다’를 누른다','[data-a=w]'];return null},
 inn(){const k=step();if(k==='rest')return['반년쯤 쉬면 웬만한 상처는 아뭅니다. 단장님도 좀 주무시고요.','‘반년 쉰다’를 누르면 부상과 건강이 회복된다','[data-a=r]'];if(k==='buy'&&S().g.rest)return[S().men.length<5?'빈자리가 있군요. ‘고용’에서 사람을 구할 수 있습니다.':'자리가 비면 여기 ‘고용’에서 사람을 구합니다. 지금은 다섯이 다 찼지요.','밖으로 나가 시장으로 간다','[data-a=out]'];return null},
 market(){const k=step();if(k==='buy'&&!poor()){const D=deal();return[`${CITY(D.to)}에 ${J(GOOD(D.g),'이')} 동났답니다. 여기서는 싸고요.`,`${J(GOOD(D.g),'을')} 산다. 열 짐까지 질 수 있다`,`[data-a="tb:${D.g}"]`]}
  if(k==='gate'){const D=deal();return more()?['조금 더 실어도 되겠습니다.',`${J(GOOD(D.g),'을')} 더 산다`,`[data-a="tb:${D.g}"]`]:['그만하면 됐습니다. 식량 살 돈은 남겨야지요.','밖으로 나가 남문으로 간다','[data-a=out]']}
  if(k==='sell'){const D=deal(),c=S().cargo,g=c[D.g]?D.g:Object.keys(c)[0];return['지금 파시면 됩니다.','‘팔기’ 값이 산 값보다 높으면 그 차이가 남는다',`[data-a="ts:${g}"]`]}return null},
 gate(){const k=step();if(k==='work')return['길은 제가 앞장서지요.','‘일하러 떠난다’를 누른다','[data-a=w]'];if(k==='gate'){const D=deal();return[`${CITY(D.to)}까지는 걸어서 ${Math.ceil(G.RO.away(D.to))}일입니다. 식량은 ${S().food}일치 있고요.`,'‘지도를 펼친다’를 누른다','[data-a=m]']}return null},
 chart(){const k=step();if(k!=='gate'&&k!=='sell')return null;const D=deal();return G.RO.sel()===D.to?['좋습니다. 가시지요.','‘여기로 간다’를 누른다','[data-a=go]']:[`${J(CITY(D.to),'은')} ${WHERE[D.to]}에 있습니다.`,`지도에서 ${J(CITY(D.to),'을')} 누른다`,`[data-a="k:${D.to}"]`]},
 pack(){return step()?['식량이 떨어지면 걸음부터 느려집니다. 넉넉히 사시지요.','식량은 하루에 하루치씩 준다','[data-a=f],[data-a=a]']:null},
 site(){return step()==='work'&&S().job.tut?['한 달이면 끝날 일입니다. 달이 갈 때마다 다들 조금씩 늙지요.','‘일을 시작한다’를 누른다','[data-a=y]']:null},
 where(){const k=todo(),l=street();return k&&l?[l[0],`${J(TOWN.PLACE[k].n,'을')} 누른다`,`[data-a="g:${k}"]`]:null},
 win(){return['첫 일을 해내셨습니다.','보수와 명성은 화면 위에 쌓인다']},again(){return['다시 가면 됩니다. 이번엔 자리부터 제대로 잡고요.','의뢰는 그대로 남아 있다']}};
const road=()=>{const s=S(),q=s.g;switch(step()){
 case'work':if(!s.job.tut)return null;if(q.f0===undefined)q.f0=s.food;return s.food<q.f0?['하루를 걸으면 하루치를 먹습니다.','남은 식량은 위에 보인다']:['길은 제가 압니다. 따라오십시오.',PC?'저절로 걸어간다. 방향키를 누르면 마음대로 걷는다':'저절로 간다. 조이스틱을 밀면 마음대로 걷는다'];
 case'rest':return[`수고하셨습니다. 돌아가서 ${hurt()} 상처부터 봅시다.`,`${J(CITY(HOME),'을')} 누르면 그리로 걸어간다`];
 case'gate':case'sell':{const D=deal();if(q.f1===undefined)q.f1=s.food;return s.food>q.f1-3?[`${CITY(D.to)}까지는 이 길로 쭉 갑니다.`,'‘지도’에서 갈 곳을 바꾸고, ‘야영’으로 쉰다']:['어디가 비싼지 알아 두는 게 장사의 반입니다.','가 본 도시는 지도에서 무엇이 싸고 비싼지 보인다']}}return null};
// ---- how it looks: his face, his words, and under them in small letters what to press
const strip=(l,c='')=>{const p=by(mine().who);return`<div class="vg ${c}" role="status">${face(p)}<div><p>“${l[0]}”</p><small>${l[1]}</small></div><button data-gx aria-label="안내를 그만 듣는다">그만</button></div>`};
const page=at=>{const ui=q$('#ui');if(!at||!on()||!DOOR[at])return;if(at==='pack'&&!step())return;const l=DOOR[at]();if(!l)return;const card=ui.querySelector('.ev .card'),h=ui.querySelector('h1');if(card)card.insertAdjacentHTML('beforeend',strip(l,'in'));else if(h)(ui.querySelector('.tbs')||h).insertAdjacentHTML('afterend',strip(l));else return;
 const t=l[2]&&ui.querySelector(l[2]);if(t)t.classList.add('lit');look()};
// where there is little room the line does not hang over the page; and what is lit lies in the open, between the line and the way out
const look=()=>{const ui=q$('#ui'),t=ui.querySelector('.lit'),f=ui.querySelector('.foot'),v=ui.querySelector('.pg>.vg');if(!v&&!t)return;
 const box=e=>e.getBoundingClientRect(),lo=f?box(f).top:innerHeight,tb=ui.querySelector('.tbs'),hd=ui.querySelector('.hud');let hi=(hd?box(hd).bottom:0)+(tb?box(tb).height:0);if(v){if(lo-hi-box(v).height<190)v.classList.add('st');else if(getComputedStyle(v).position==='sticky')hi+=box(v).height+8}
 if(!t||f&&f.contains(t))return;const r=box(t);if(r.top<hi+4||r.bottom>lo-6)ui.scrollTop+=(r.top+r.bottom)/2-(hi+lo)/2};
const outside=()=>{if(!on())return'';const l=S().map?road():street();return l?strip(l):''};
// the line in the open is changed without stopping anybody
const refresh=()=>{const el=MAP.walking?q$('#road'):TOWN.walking?q$('#town'):null;if(!el)return;const o=el.querySelector('.vg'),n=outside();if(o){if(!n)o.remove();else if(o.outerHTML!==n)o.outerHTML=n}else if(n)el.querySelector('.hud').insertAdjacentHTML('afterend',n);(MAP.walking?MAP:TOWN).lay()};
const quit=()=>{mine().off=1;G.learned();document.querySelectorAll('.lit').forEach(e=>e.classList.remove('lit'));BATTLE.hint(null);document.querySelectorAll('.vg').forEach(e=>{e.classList.add('bye');e.innerHTML='<div><p>“그럼 조용히 따라가겠습니다.”</p><small>메뉴의 ‘설정’에서 다시 부를 수 있다</small></div>';setTimeout(()=>{e.remove();if(TOWN.walking)TOWN.lay();if(MAP.walking)MAP.lay()},3200)});G.save()};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-gx]');if(b){e.stopPropagation();quit()}},true);
// ---- the first fight: he stands in the wrong place, and says so
let box=null;const fight=()=>{const p=BATTLE.phase;if(!BATTLE.tut||!on()||p==='idle'){if(box){box.remove();box=null}document.querySelectorAll('#opts.lit,#go.lit').forEach(e=>e.classList.remove('lit'));BATTLE.hint(null);return}
 const A=BATTLE.at(),v=by(mine().who),m=S().men.find(p=>p.job==='mage'),front=A[v.n]&&A[v.n][1]===3,back=!m||!A[m.n]||A[m.n][1]<=1;const wild=S().men.find(p=>p.evil>=70);let l=null,lit='';
 const free=(r,c0)=>[c0,c0-1,c0+1,c0-2,c0+2].find(c=>c>=0&&c<8&&!Object.values(A).some(a=>a[0]===c&&a[1]===r))??c0;
 if(p==='set'){if(!front){l=[A[v.n]&&A[v.n][1]===2?'한 줄만 더 앞으로요.':'방패가 맨 뒤에 있군요. 저를 맨 앞줄로 보내 주십시오.',`${v.n}을 끌어다 적과 가까운 줄에 놓는다`];BATTLE.hint({n:v.n,c:[free(3,3),3]})}
  else if(!back){l=[`됐습니다. ${J(m.n,'은')} 맨 뒤로요. 맞으면 금방 쓰러집니다.`,`${J(m.n,'을')} 끌거나, 누른 뒤 뒤쪽 칸을 누른다`];BATTLE.hint({n:m.n,c:[free(0,5),0]})}
  else{BATTLE.hint(null);if(!BATTLE.ordered){l=[wild?`이제 명령입니다. ${wild.n} 빼고는 다들 따를 겁니다.`:'이제 명령입니다. 저희는 그대로 따릅니다.','아래 명령 가운데 하나를 누른다'];lit='#opts'}else{l=['좋습니다. 언제든 시작하시지요.','‘전투 시작’을 누른다'];lit='#go'}}}
 else if(p==='fight'){BATTLE.hint(null);l=['이제 저희가 합니다. 지켜보십시오.','필살기도 때가 되면 알아서 쓴다']}else if(p==='end'){l=BATTLE.won?['끝났습니다.','‘결과 보기’를 누른다']:['으…. 숨은 붙어 있습니다.','‘결과 보기’를 누른다'];lit='#go'}
 document.querySelectorAll('#opts.lit,#go.lit').forEach(e=>e.classList.remove('lit'));if(lit)q$(lit).classList.add('lit');const h=strip(l,'wr');if(!box){box=document.createElement('div');box.id='gb';document.body.append(box)}if(box.innerHTML!==h){box.innerHTML=h;box.classList.toggle('dim',p==='fight')}if(p==='set'&&innerWidth<innerHeight)BATTLE.room(box.getBoundingClientRect().bottom)};
// ---- what the first year puts in the way
const offer=o=>{if(step()!=='job')return;const t=o.c.find(c=>c.tut);if(t)delete t.gone;else o.c.unshift({l:0,kind:'bandit',foes:['sword','sword'],r:G.risk(0),nem:null,dark:false,place:G.places[0],mo:1,pay:120,tut:1})};   // also when it was taken and given back
const enter=k=>{const t=step();if(!t)return;if(k==='inn'&&t==='rest')G.tab('inn','rest');if(k==='market'&&(t==='buy'||t==='sell'||t==='gate')){G.tab('market','trade');G.RO.qty(t==='sell'?99:5)}};
const won=(c,L)=>{const q=mine();if(!q||q.won)return;q.won=1;q.pay=c.pay;if(!c.tut)return;const p=S().men.find(p=>p.job==='sword'&&p.id!==q.who)||S().men.find(p=>p.id!==q.who);if(p&&!S().men.some(p=>p.w)){p.w=1;L.push(`${J(p.n,'은')} 괜찮다며 팔을 뒤로 감췄다. 부상 1.`)}S().goal=HOME;(S().tip=S().tip||{}).wound=1};
// nobody dies in the very first fight, however it is fought
const again=c=>{const s=S();s.war=null;s.job={...c};s.men.forEach(p=>p.down=0);G.save();go('첫 싸움',['도적들은 신발까지 벗겨 가고는 흥미를 잃었다. 다들 숨이 붙어 있다.','에단이 맨발로 일어나 앉는다. “신발은 돌려받아야겠습니다.”'],hub,'again')};
// a load that begins here decides where it came from; whatever was chosen, he goes along with it
const bought=(g,n)=>{const q=mine();if(!on()||G.RO.load()>n)return;const c=S().loc;q.from=c;if(!q.deal||q.deal.at!==c||q.deal.g!==g)q.deal={at:c,g,to:G.RO.dearest(g,c),own:1}};
const sold=(n,gain,g)=>{const s=S(),q=mine();if(!on()||s.loc===q.from||G.RO.load())return false;q.end=1;G.learned();q.gain=(q.gain||0)+gain;const w=by(q.who),good=GOOD(g),pay=q.pay||120;note('발렌에게 첫해를 배웠다. 칼을 뽑지 않고 번 첫 돈이 주머니에서 소리를 냈다.',5);G.save();
 go('첫 장사',[`${J(good,'을')} 모두 팔았다. ${q.gain>0?`산 값을 빼고 <b class="gl">금화 ${Math.round(q.gain)}</b>${NJ(q.gain)} 남았다.`:`산 값에서 금화 ${Math.round(-q.gain)}만큼 밑졌다.`}`,q.gain<=0?'발렌이 셈을 두 번 하고 헛기침을 한다. “다음엔 비싼 데를 먼저 알아 두고 사십시다.”':q.gain>pay?`첫 의뢰에서 목숨을 걸고 받은 돈은 금화 ${pay}이었다. 발렌이 셈을 두 번 한다.`:'발렌이 셈을 두 번 한다. 많지는 않다. 그래도 아무도 피를 흘리지 않았다.'],()=>
 tell(`${w.n}의 말`,['“빈손으로 돌아가면 반만 장사한 겁니다. 여기서 싼 것을 싣고 가시지요.”','“이제 제가 일러 드릴 건 없습니다. 칼로 이름을 남기든, 저울로 배를 불리든, 아이를 키우든 단장님 마음입니다.”','“기왕이면 좋은 소문으로요.”'],btn('x','고개를 끄덕인다','','go'),{x:hub}));return true};
// ---- the first morning. Whoever has lived before is asked
const start=()=>{const s=S(),v=s.men.find(p=>p.job==='guard')||s.men[0];s.g={who:v.id,m0:s.m};hub()};
const open=()=>{if(window.NOGUIDE||!G.help())return hub();if(!G.knows())return start();tell('발렌',['용병들이 흩어지고, 발렌만 걸음을 늦춰 곁에 선다.','“첫해는 제가 옆에서 일러 드릴까요?”'],btn('y','부탁한다','할 일을 하나씩 알려 준다','go')+btn('n','혼자 해 보겠다','놀이 방법은 메뉴에 있다'),{y:start,n:alone})};
const alone=()=>{S().g0=1;hub()};   // asked and answered
// a life begun before he could speak, and no fight in it yet: he still asks, and fetches everybody back from the road
const back=()=>{const s=S();if(window.NOGUIDE||!G.help()||s.g||s.g0||s.n||s.war||!s.men.some(p=>p.job==='guard'))return hub();const j=s.job;tell('발렌',[s.map?'발렌이 걸음을 멈추고 돌아본다.':'발렌이 걸음을 늦춰 곁에 선다.',`“첫해는 제가 옆에서 일러 드릴까요?${j?` ${J(j.place,'은')} 아직 이릅니다. 그 일은 물리고 가벼운 것부터 하시지요.`:''}”`],btn('y','부탁한다','할 일을 하나씩 알려 준다','go')+btn('n','혼자 해 보겠다','놀이 방법은 메뉴에 있다'),{y:()=>{if(s.map){s.map=null;s.loc=HOME}s.goal=null;if(j){const c=(s.offer&&s.offer.c||[]).find(c=>c.place===j.place&&c.gone);if(c)delete c.gone;s.job=null}start()},n:alone})};
// ---- things that need a word only the first time they happen, whoever is playing
const TIP={wound:'부상은 하나마다 능력을 7% 깎고, 쌓이면 쓰러졌을 때 죽기 쉽다. 여관과 약방에서 낫는다.',
 child:'싸움터에서 아이가 죽을 차례가 오면 스승이 대신 죽는다. 누구에게 맡기느냐가 두 사람의 목숨이다.',
 will:'악한 사람은 세지만 가끔 명령을 듣지 않는다. 악이 90을 넘으면 동료에게 칼을 돌리기도 한다.',
 steal:'악하고 정 없는 사람은 돈이 쌓이면 떠날 궁리를 한다. 함께 이기고, 먹이고, 쉬면 정이 든다.',
 ill:'병은 누구에게나 온다. 체력이 낮을수록 잦다.',
 plague:'병은 도시마다 다르다. 약이 되는 물건은 다른 도시에서 싸다. 한 사람은 하나만 앓고, 한 번 앓은 병은 다시 앓지 않는다.',
 care:'단장의 건강이 낮으면 앓는 일이 늘고 오래 살지 못한다. 여관에서 쉬거나 약방에서 약을 지으면 오른다.',
 old:'예순이 넘으면 누구든 떠날 때가 온다. 쓰던 물건은 남은 사람이 물려 쓸 수 있다.',
 lost:'모두 쓰러지면 누가 구하러 오느냐에 목숨이 달린다. 떠나보낸 제자, 모아 둔 돈, 살려 준 적이 길이 되기도 한다.',
 name:'이름을 얻은 장비는 싸울수록 소문이 쌓여 강해진다. 주인이 떠나도 물려줄 수 있다.'};
let due='';const tip=k=>{const s=S();if(!s||!G.help()||!TIP[k])return'';s.tip=s.tip||{};if(s.tip[k])return'';s.tip[k]=1;return`<div class="tip">${TIP[k]}</div>`};
const next=k=>{due=k},take=()=>{const k=due;due='';return k?tip(k):''};
// a life from before all this: what it has already been through needs no explaining
const old=()=>{const s=S();if(s.tip)return;s.tip={};if(!s.n)return;const t=s.tip;t.wound=1;if(s.raised||s.cubs.length||s.baby)t.child=1;if([...s.men,...s.dead,...s.gone].some(p=>p.evil>=70))t.will=1;if([...s.men.flatMap(p=>Object.values(p.eq||{})),...s.bag].some(i=>i&&i.lv))t.name=1;if(s.traded)t.trade=1;if(s.dead.some(p=>/늙어/.test(p.how||'')))t.old=1};
const news=()=>{const s=S(),n=[],t=s.tip=s.tip||{};if(!G.help()||on())return n;const one=(k,w)=>{t[k]=1;n.push(w)};
 if(s.inf>=20&&!t.inf)one('inf','<b>악명</b>이 쌓이고 있다. 45부터는 영주성 문이 막힌다. 조용히 두 해를 보내야 조금씩 준다.');
 if(s.n&&s.men.length<5&&!t.room&&s.loc===HOME)one('room','용병단에 <b>빈자리</b>가 있다. 여관의 ‘고용’에서 사람을 구할 수 있다.');
 if(!s.traded&&!t.trade&&s.wins>=3&&s.loc===HOME&&!G.RO.load()&&!s.job&&s.gold>=110){s.boom={c:'port',g:'herb',x:1.5,t:s.m+15};one('trade','약재 장수가 묻는다. “소금항에 약재가 동나서 부르는 게 값이라는데, 왜들 칼만 차고 다니시오?” 시장의 <b>교역</b>에서 사서 소금항에 팔 수 있다.')}return n};
return{on,step,todo,want,page,look,outside,refresh,fight,offer,enter,won,again,bought,sold,open,back,tip,next,take,old,news,rested(){const q=mine();if(q&&q.won&&!q.rest)q.rest=1},
 // the switch in the settings
 get state(){return!!G.help()&&!(mine()&&mine().off)},set(v){const q=mine();if(q&&!q.end){if(v)delete q.off;else q.off=1}if(!v){document.querySelectorAll('#ui .vg').forEach(e=>e.remove());document.querySelectorAll('.lit').forEach(e=>e.classList.remove('lit'))}refresh();fight()}}};
