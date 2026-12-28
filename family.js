// Those who come after: whom the captain marries, the child who will carry the name on, the old captain in the small house, and what the inns make of a life once it has been handed over.
// Nothing here has a number of its own on the screen. The child never fights and takes nobody's place; everything happens in scenes, and time does the rest.
window.FAMILY=G=>{const{J,R,ri,any,hit,cl,btn,tell,go,next,note,crew,by,adults,kidp,me,care,hub,save,page,look,esc,kage,bat}=G,S=()=>G.S;
// ---- words and faces
const GIRL=['유나','세라','아린','리디아','노라','엠마','다나','루시','이다','벨라','로라','미나'],BOY=['노엘','루벤','아론','테오','데일','라엘','가온','미카','벤','에셀','로안','하랄'];
const yr=b=>Math.floor((S().m-b)/12),f=k=>k.sex==='f',CH=k=>f(k)?'딸':'아들',GC=k=>f(k)?'손녀':'손자',PA=x=>x==='f'?'어머니':'아버지',GP=x=>x==='f'?'할머니':'할아버지';
const names=k=>{const u=new Set([...crew().map(p=>p.n),S().name,S().kid&&S().kid.n,...[S().wed,S().inv,S().kid&&S().kid.wed,S().elder].map(x=>x&&x.n),...(S().tree||[]).map(t=>t.n)]),L=(k==='f'?GIRL:BOY).filter(n=>!u.has(n));return any(L.length?L:k==='f'?GIRL:BOY)};
const HAE=n=>kage(n).replace(/하나$/,'한').replace(/둘$/,'두').replace(/셋$/,'세').replace(/넷$/,'네').replace(/^스물$/,'스무'),SEA=['겨울','봄','여름','가을'],sea=()=>Math.floor(S().m%12/3);
// a child looks like one of the four plain bodies; from fourteen on like the captain they will be, in their own colours
const kidLook=k=>{const a=yr(k.b),c={hair:k.hair,cloth:G.CLOTH[k.c.cloth],cape:G.CAPE[k.c.cape]};if(a<14)return{cast:k.hero===undefined?{i:CASTS.plain(f(k),k.c.n||0),v:'c',...c}:{i:k.hero,v:'c'}};const i=CASTS.cap(f(k)),h=CASTS.grey(i,a);return{cast:{i,v:CASTS.pick(i,a,'sword',false),...c,hair:h||k.hair}}};
const kidSize=k=>{const a=yr(k.b);return a<14?(.60+Math.max(0,a-6)*.03)/.76:a<17?.88:1};
// somebody from the town, married before this captain took over: only the clothes of a townsperson, in the hair of the wedding day
const folk=(x,m,cl0)=>({cast:{i:CASTS.OT.folk+(x==='f'?1:0),v:'a',hair:G.HAIR[(x==='f'?m+3:m)%4],cloth:cl0||G.CLOTH[m%6],...(cl0&&x==='f'?{cape:cl0}:{})}});
const spouse=()=>{const w=S().wed;if(!w)return null;if(w.folk){const l=folk(w.sex,w.m),h=CASTS.grey(l.cast.i,yr(w.b));if(h)l.cast.hair=h;return l}const p=!w.home&&by(w.id);return p?look(p):look({id:w.id||1,n:w.n,sex:w.sex,hero:w.hero,m:S().m-w.b,job:w.job,c:w.c||{hair:0,cloth:0,cape:0,steel:0},eq:{},grown:1})};
const old=()=>S().elder&&!S().elder.end?S().elder:null,oldLook=e=>G.capOf(e.sex==='f',yr(e.b),e.c);
// the child walks with the band from eight on, except while away for a wedding
const kidWith=()=>{const s=S(),k=s.kid;return k&&!small(k)&&!s.inv?k:null},small=k=>S().m-k.b<96;
// until then on the captain's own back, whoever else in the band may be carrying somebody
const back=()=>{const s=S(),k=s.kid;if(!k||!small(k))return null;return{look:{cast:{i:CASTS.cap(s.sex==='f'),v:s.m-k.b>=48?'2':'1',baby:1,hair:k.hair}},g:'b'}};
const img=l=>`<img alt="" src="${BATTLE.face(l,0)}">`;
// ---- what a parent's life leaves in a child: one thing, never two
const TR={trade:['저울을 읽는 눈','장에서 물건을 6% 싸게 산다'],ruin:['어둠에 익은 눈','횃불이 천천히 닳는다. 남겨 둔 사람이 더 오래 기다린다'],win:['싸움터에서 자란 귀','용병들의 공격이 4% 오른다'],fame:['이름값','용병을 20% 싸게 고용한다']};
const lean=()=>{const s=S(),v={trade:(s.traded||0)/1200,ruin:((s.ruins&&s.ruins.n||0)+(s.tombs&&s.tombs.n||0)-(s.ruins0||0))/5,win:s.wins/50,fame:s.fame/80};return Object.keys(v).sort((a,b)=>v[b]-v[a])[0]},has=k=>S()&&S().tr===k;
// ---- marriage. Somebody met as a grown-up; never one of those who were raised here, nor anybody who knew the captain as a child
const could=p=>{const s=S(),a=G.age(p);return!kidp(p)&&!p.out&&!p.raised&&!p.grown&&!p.kin&&p.leg===undefined&&p.hero!==1&&p.sex!==s.sex&&a>=22&&Math.abs(a-me())<=18&&p.rel>=52&&p.fights>=3&&p.evil<70&&!(s.no&&S().m-s.no[p.id]<36)};
const wed=()=>S().wed&&!S().wed.dead?S().wed:null,mine=p=>{const w=wed();return!!(w&&!w.home&&w.id===p.id)};
const fertile=()=>{const s=S(),w=wed();if(!w)return false;const a=me(),b=yr(w.b);return(s.sex==='f'?a:b)<=44&&(s.sex==='f'?b:a)<=70};
// home: out of the five, into the small house by the gate
const settle=(p,q)=>{const s=S(),w=s.wed;for(const x of'wat')if(p.eq&&p.eq[x])s.bag.push(p.eq[x]);s.men=s.men.filter(x=>x!==p);s.cubs=s.cubs.filter(x=>x!==p);const m=adults()[0];crew().forEach(x=>{if(x.mentor===p.id)x.mentor=m?m.id:0});if(s.baby&&s.baby.g===p.id)s.baby.g=m?m.id:0;
 Object.assign(w,{home:1,b:s.m-p.m,job:p.job,c:p.c,v:s.m});if(!q)note(`${J(p.n,'은')} 칼을 걸어 두고 집을 맡았다.`,4)};
// too old for the road, but not for the window that looks at it
const weary=p=>{if(!mine(p))return next();settle(p);go('무릎',[`“이제 무릎이 말을 안 들어.” ${J(p.n,'은')} 웃으며 무기를 벽에 걸었다. ${G.age(p)}세.`,'“대신 창문은 내가 볼게. 당신 오는지.”'])};
// somebody of the band is gone; true if it was the one at the captain's side and there is nothing more to do
const gone=(p,to)=>{if(!mine(p))return false;const s=S(),w=s.wed;if(to==='dead'){w.dead=s.m;note(`혼인한 ${J(p.n,'을')} 잃었다. 그해의 나머지는 기억나지 않는다.`,10);care(-14);return false}if(to){settle(p,1);return true}return false};
// ---- the years. Whatever they bring is written on a list and waits until the captain is in a town
const due=k=>(S().fq||[]).some(q=>q.k===k),add=(k,o={})=>{const s=S();(s.fq=s.fq||[]).push({k,...o})};
const LET=[['마당에 나무를 심었다고 한다. 그늘을 볼 생각은 없단다.','마당에 나무를 심었다. 그늘을 볼 생각은 하지 않았다.',4],['아이들에게 글을 가르친다고 한다. 받침을 자주 틀린단다.','마을 아이들에게 칼 대신 글을 가르쳤다. 받침을 자주 틀렸다.',4],['여관에서 제 이야기를 듣고 있더란다. 아무 말 없이 술값만 냈다고 한다.','여관에서 자기 이야기를 들었다. 아무 말 하지 않고 술값만 냈다.',5],['닭을 기른다고 한다. 이름이 모두 용병들의 이름이란다.','닭을 길렀다. 이름은 모두 용병들의 이름이었다.',5],['비가 올 것을 먼저 안다고 한다. 옛 상처가 알려 준단다.','옛 상처가 비를 먼저 알려주었다. 마을 사람들은 빨래를 걷기 전에 먼저 와서 물었다.',4],['밤에 문 두드리는 소리가 나면 아직도 벽을 본다고 한다. 칼이 걸려 있던 자리다.','밤에 문 두드리는 소리가 나면, 아직도 칼이 있던 자리로 손이 갔다.',5],['문을 잠그지 않는다고 한다. 올 사람이 있단다.','문을 잠그지 않았다. 누가 물으면 올 사람이 있다고 했다.',6]];
const years=mo=>{const s=S(),y=mo/12,k=s.kid,w=wed(),per=p=>R()<1-Math.pow(1-p,Math.min(3,y));if(s.over||G.GD.on())return;
 if(!w&&!(s.wed&&s.m-s.wed.dead<36)&&me()>=20&&me()<=62&&!due('woo')){const yo=p=>(s.sex==='f'?me():G.age(p))<=41?40:0,a=s.men.filter(could).sort((a,b)=>b.rel+yo(b)-a.rel-yo(a))[0];if(a&&per(yo(a)||me()>=36?.8:.25))add('woo',{id:a.id})}   // while there is time for a child, whoever could still have one has more of it
 if(w&&!k&&fertile()&&s.m-w.m>=9&&!due('born')&&per(.8))add('born');
 if(!k&&s.baby&&!s.baby.asked&&s.baby.m<84&&(w?!fertile():me()>=46)){s.baby.asked=1;add('adopt')}
 if(w&&w.home&&yr(w.b)>66&&per((yr(w.b)-64)*.012)){w.dead=s.m;s.news.push(`집에서 기별이 왔다. ${J(w.n,'이')} 먼저 눈을 감았다.`);note(`${J(w.n,'이')} 먼저 눈을 감았다. 집 안의 의자는 두 개 그대로 두었다.`,8);care(-8)}
 if(k){const a=yr(k.b);if(!small(k)&&!k.walks){k.walks=1;add('walk')}if(a>=19&&!k.big){k.big=1;add('grown')}
  if(a>=30&&!k.wed&&!s.inv&&!due('invite')&&per(.6))add('invite');
  if(k.wed&&!k.kid&&s.m-k.wed.m>=14&&per(.6)){const x=hit(.5)?'f':'m';k.kid={n:names(x),sex:x,b:s.m,c:{cloth:ri(0,5),cape:ri(0,5),n:ri(0,1)},hair:hit(.6)?k.hair:any(G.HAIR)};s.news.push(`<b>${J(k.n,'이')} ${J(CH(k.kid),'을')} ${a>44?'데려왔다':f(k)?'낳았다':'얻었다'}.</b> 이름은 ${J(k.kid.n,'이라')}고 한다.`);note(`${GC(k.kid)} ${J(k.kid.n,'이')} ${a>44?'왔다':'태어났다'}. 내 이름은 되도록 늦게 가르치라고 했다.`,7)}}
 if(s.inv&&s.m>s.inv.till){missed();s.news.push(`${s.kid.n}의 혼례날이 지나갔다. 의자 하나가 끝까지 비어 있었다고 한다.`)}
 const e=old();if(e){const a=yr(e.b);if(s.m>=e.nx&&e.po.length){e.nx=s.m+ri(26,56);const[t,l,wt]=LET[e.po.splice(R()*e.po.length|0,1)[0]];s.news.push(`회색문의 ${e.n} 소식. ${t}`);e.log.push({a,t:l,w:wt})}
  const foe=s.gone.find(p=>!p.met&&p.evil>=60&&s.m-p.left>=24);if(!e.safe&&(e.inf>=50||foe)&&per(foe&&e.inf<50?.007:.03)){e.end={a,how:'slain'};let p=foe;if(!p){p=G.mk({n:G.spare(),age:ri(28,44),job:any(['sword','rogue','guard']),evil:86,lv:14});p.left=s.m-60;p.stranger=1;s.gone.push(p)}e.end.by=p.id;e.end.w=p.n;add('slain')}
  else if(a>=99||hit(1-Math.exp(-G.doom(a,e.care)*y))){e.end={a,how:'bed'};add('obit')}}};
// the next thing on the list, once the captain stands in a street
// first the truth, then the question: nobody asks before they have told what the rumours leave out
const RUN={woo:q=>{const p=by(q.id);return!p||!could(p)||wed()?null:G.talk(p)&&!p.tru?G.truth(p):woo(p)},born:()=>born(),walk:()=>walk(),adopt:()=>adopt(),grown:()=>S().kid?grown(S().kid):null,invite:()=>S().kid&&!S().kid.wed&&!S().inv?invite():null,obit:()=>S().elder&&S().elder.end?obit():null,slain:()=>S().elder&&S().elder.end?slain():null};
const play=()=>{const s=S();if(G.GD.on())return null;if(s.inv&&s.loc===s.inv.town&&!s.at)return()=>feast();
 while(s.fq&&s.fq.length){const q=s.fq[0],r=RUN[q.k];let done=0;const shift=()=>{if(!done){done=1;s.fq=s.fq.filter(x=>x!==q)}};s.fq.shift();const v=r&&probe(q);if(v)return()=>{s.fq.unshift(q);doneQ=shift;save();r(q)}}return null};
let doneQ=()=>{};const fin=(g=hub)=>()=>{doneQ();doneQ=()=>{};save();g()};
const probe=q=>{const s=S();switch(q.k){case'woo':{const p=by(q.id);return!!p&&could(p)&&!wed()}case'born':return!s.kid&&!!wed();case'adopt':return!s.kid&&!!s.baby;case'grown':case'walk':return!!s.kid;case'invite':return!!s.kid&&!s.kid.wed&&!s.inv;case'obit':case'slain':return!!(s.elder&&s.elder.end)}return false};
// ---- pictures: who stands where. The town behind is the one the captain is in
const show=(o)=>{if(window.NOPAINT)return;WORLD.use('town');TOWN.city=o.city||S().loc;TOWN.grim=o.grim??G.KNT.grim(TOWN.city);TOWN.ill=o.ill?{k:o.ill}:'';TOWN.dress(o.cap||{...G.cap(),stamp:'scene'},o.party||[],o.babe||null,o.season??(TOWN.city==='north'?0:sea()));TOWN.scene(o)};
const man=p=>({look:look(p),g:G.gi(p),s:G.size(p)}),one=(l,s=1)=>({look:l,g:0,s}),band=n=>S().men.filter(p=>!mine(p)&&!p.out).slice(0,n);
// the words are there: now the picture can take what is left
const room=()=>{if(window.NOPAINT)return;const c=document.querySelector('#ui .card'),h=document.querySelector('#ui .hud');if(c)TOWN.fit(h?h.getBoundingClientRect().bottom:0,c.getBoundingClientRect().top)};
const card=(h,ps,acts,foot)=>{page(`<div class="card in1"><h1>${h}</h1>${ps.filter(Boolean).map(t=>t[0]==='<'?t:`<p>${t}</p>`).join('')}</div>`,acts,{ev:1,bare:'evb bare',foot});room()};
const step=(h,ps,then,skip,last)=>card(h,ps,{next:then,skip:skip||then},btn('skip','건너뛰기')+btn('next',last||'계속','','go'));
const ask=(h,ps,opts,acts)=>{page(`<div class="card"><h1>${h}</h1>${ps.filter(Boolean).map(t=>t[0]==='<'?t:`<p>${t}</p>`).join('')}</div>`,acts,{ev:1,cls:'scn',foot:opts});room()};
// a crowd on both sides, looking at whoever stands in the middle
const CROWD=[['n6',-1.35,3.75,.4],['n3',1.35,3.7,-.4],['w8',-2.75,3.6,.7],['n2',2.8,3.6,-.7],['n8',-3.0,5.1,1.2],['n9',3.0,5.0,-1.2]],SEATS=[[1.95,5.3,-2.2],[2.15,4.4,-.9],[-2.2,4.45,.9],[-1.95,5.45,2.3],[1.5,6.0,-2.7]];
// ---- two at one table
const woo=p=>{show({at:[.55,4.9,-.35],party:[man(p)],spots:[[-.5,4.9,.35]],z:.5});const n=p.n,L=[
  [`술자리가 끝나고 ${n}만 남았다. 잔은 비었는데 일어나지 않는다.`,'“다음 겨울에도 여기 있을 거지?”'],
  [`비가 와서 처마 밑에 둘이 섰다. ${J(n,'은')} 비가 그친 것을 먼저 알았지만 말하지 않았다.`,'“조금만 더 있다 가지.”'],
  [`${J(n,'이')} 당신의 외투에 단추를 달아 주었다. 실 색이 다르다.`,'“떨어지면 또 달면 돼. 나 어디 안 가.”'],
  [`장부를 맞추다 새벽이 되었다. ${J(n,'은')} 촛불을 하나 더 가져왔다.`,'“일은 핑계인 거, 알지?”']];
 ask('둘만 남은 자리',any(L),btn('y','청혼한다','평생을 함께한다','go')+btn('n','잔을 비우고 일어난다','아무 일도 없다. 언젠가 다시 이런 밤이 온다'),{y:()=>vow(p),n:()=>{(S().no=S().no||{})[p.id]=S().m;p.rel=cl(p.rel-4,0,100);fin()()}})};
const vow=p=>{const s=S(),c=G.RO.city(s.loc);s.wed={id:p.id,n:p.n,sex:p.sex,hero:p.hero,c:p.c,job:p.job,b:s.m-p.m,m:s.m,home:0,v:s.m};p.rel=100;p.kin=1;care(8);note(`${c}에서 ${J(p.n,'과')} 혼인했다. 용병들은 처음으로 신발을 닦고 왔다.`,9);doneQ();doneQ=()=>{};save();
 const B=band(4);show({at:[.5,4.7,-.35],party:[man(p),...B.map(man)],spots:[[-.45,4.7,.35],...SEATS],guests:CROWD,z:.62});
 const W={sword:'칼을',guard:'방패를',bow:'활을',mage:'지팡이를',rogue:'단검 세 자루를'}[p.job],L=[`${J(p.n,'은')} ${W} 문밖에 세워 두고 들어왔다. 용병들은 처음으로 신발을 닦고 왔다.`,B.length>1?`${J(B[0].n,'이')} 축가를 불렀다. ${J(B[1].n,'이')} 말리지 않은 것을 후회했다.`:'축가는 아무도 끝까지 몰랐다. 다들 끝까지 불렀다.'];
 step(`${c}의 ${SEA[sea()]}`,L,()=>ask('이제 어떻게 살까',['두 사람은 같은 집 열쇠를 하나씩 나누어 가졌다.'],btn('w','곁에서 함께 싸운다','지금처럼 용병단에 남는다')+btn('h','집을 맡긴다',`용병 자리가 하나 빈다. 회색문에 돌아올 때마다 건강이 회복된다${adults().length<2?'. 지금은 싸울 사람이 없어진다':''}`),{w:()=>{save();hub()},h:()=>{settle(p);save();go('작은 집',['남문 가까이에 작은 집을 얻었다. 창문은 길 쪽으로 나 있다.',`“돌아오는 게 보이라고.” ${J(p.n,'이')} 말했다.`],hub)}}))};
// ---- the child
const born=()=>{const s=S(),w=s.wed,x=hit(.5)?'f':'m',ph=w.hero===undefined?G.HAIR[(w.c||{hair:0}).hair]:CASTS.hair(w.hero),ch=s.c.hx||G.HAIR[s.c.hair],like=hit(.5),p=!w.home&&by(w.id),B=band(4),n0=names(x);
 const k={n:n0,sex:x,b:s.m,c:{cloth:ri(0,5),cape:ri(0,5),n:ri(0,1)},hair:like?ph:ch},bb={look:{cast:{i:CASTS.cap(s.sex==='f'),v:'1',baby:1,hair:k.hair}},g:'b',on:-1},sp=spouse();
 show({at:[.05,4.95,2.5],party:[one(sp),...B.map(man)],spots:[[-1.0,4.75,.4],[1.1,4.8,0],[-.5,3.95,0],[.75,3.9,0],[1.9,4.2,-.3]],babe:bb,z:.56});
 ask(`${J(CH(k),'이')} 태어났다`,[any([`머리는 ${like?w.n:'당신'}을 닮았고, 우는 소리는 ${like?'당신':w.n}을 닮았다고 한다.`,`산파가 말했다. “우는 소리가 큽니다. 누굴 닮았는지는 안 물을게요.” 머리카락은 ${like?w.n:'당신'} 쪽이다.`]).replace(/([가-힣])을 닮았/g,(m,c)=>bat(c)?m:c+'를 닮았'),`<label for="kn" style="font-size:15px;color:#c8bb9f">아이의 이름</label>`,`<input id="kn" maxlength="6" value="${n0}" autocomplete="off">`],btn('o','등에 업는다',`싸우지 않고, 자리도 차지하지 않는다. 언젠가 당신의 뒤를 잇는다`,'go'),{o:()=>{const v=(document.getElementById('kn')||{value:''}).value.replace(/[<>&"'`]/g,'').trim();k.n=v||n0;s.kid=k;note(`${J(CH(k),'이')} 태어났다. ${J(k.n,'이라')}고 불렀다. 세상에서 가장 작은 용병이었다.`,9);fin()()}})};
const adopt=()=>{const s=S(),b=s.baby,g=by(b.g),x=b.hero!==undefined&&CASTS.C[b.hero].f||b.hero===undefined&&hit(.5)?'f':'m';show({at:[.5,4.9,-.4],party:[g?man(g):one(spouse()||G.cap().look)],spots:[[-.5,4.9,.4]],babe:G.babeOf()?{...G.babeOf(),on:g?0:-1}:null,z:.5});
 ask('등에서 잠든 아이',[`${J(b.n,'은')} ${g?`${g.n}의 등에서`:'당신의 등에서'} 잠들었다. ${any(['꿈을 꾸는지 손가락이 움직인다.','당신의 소매를 쥐고 놓지 않는다.'])}`,wed()?`${wed().n}도 같은 생각을 하는 얼굴이다.`:'당신에게는 이름을 물려줄 사람이 없다.'],btn('y','내 아이로 삼는다','싸우지 않고, 언젠가 당신의 뒤를 잇는다','go')+btn('n','지금처럼 용병단에서 키운다','자라면 용병이 된다'),
  {y:()=>{s.kid={n:b.n,sex:x,b:s.m-b.m,c:{cloth:ri(0,5),cape:ri(0,5),n:ri(0,1)},...(b.hero===undefined?{}:{hero:b.hero}),hair:b.hero===undefined?G.HAIR[(b.c||{hair:0}).hair||0]:CASTS.hair(b.hero),own:0,walks:0};s.baby=null;note(`버려졌던 ${J(b.n,'을')} 내 아이로 삼았다. 서류는 없었다. 아무도 묻지 않았다.`,9);fin()()},n:fin()})};
// down from the captain's back at eight, and from then on one step behind
const walk=()=>{const s=S(),k=s.kid;note(`${J(k.n,'이')} 등에서 내려와 뒤를 따라 걷기 시작했다.`,4);go(`${J(k.n,'이')} 걷는다`,[any(['이제 업히지 않겠다고 한다. 등이 가벼워졌는데, 이상하게 허리는 더 아프다.','첫 신발은 너무 컸다. 천을 채워 넣고 걸었다.']),`${J(k.n,'은')} 싸움에 나가지 않는다. 대신 한 걸음 뒤에서 모든 것을 본다.`],fin())};
const grown=k=>{show({at:[-.5,4.85,1],party:[one(kidLook(k))],spots:[[.55,4.85,-1]],z:.5});step(`${J(k.n,'이')} 열아홉이 되었다`,['당신이 칼을 물려받던 나이다.',any([`${J(k.n,'은')} 이제 당신보다 걸음이 빠르다. 그래도 한 걸음 뒤에서 걷는다.`,`${J(k.n,'이')} 처음으로 당신의 말에 고개를 저었다. 그리고 그 말이 옳았다.`]),'은퇴하면 이제 이 아이에게 물려줄 수 있다.'],fin())};
// ---- the child's own wedding. One other town, a place kept free, and no harm done if nobody comes
const PART={home:['빵집',['막내딸','막내아들'],n=>`${n}의 소매에 밀가루가 묻어 있었다.`,'털어 주려다 그만두었다.'],port:['배를 짓는',['목수','목수'],n=>`${n}의 손에는 아직 송진이 묻어 있었다.`,'그 손을 먼저 잡았다.'],farm:['방앗간',['큰딸','큰아들'],n=>`${J(n,'은')} 밤새 외운 말을 모두 잊어버렸다.`,'대신 말했다.'],north:['눈밭의',['사냥꾼','사냥꾼'],n=>`${J(n,'은')} 곰 이야기를 하다가 울었다. 곰 때문은 아니었다.`,'웃으며 눈물을 닦아 주었다.'],castle:['글을 옮겨 적는',['필경사','필경사'],n=>`${J(n,'은')} 서약을 두 번 고쳐 썼다. 맞춤법 때문이라고 했다.`,'틀린 쪽이 더 좋다고 했다.']},who=(t,x)=>`${PART[t][0]} ${PART[t][1][x==='f'?0:1]}`;
const invite=()=>{const s=S(),k=s.kid,T=Object.keys(PART).filter(t=>t!==s.loc&&!G.KNT.busy(t)),B0=T.filter(t=>s.been[t]),t=any(B0.length?B0:T),x=f(k)?'m':'f',v={town:t,till:s.m+9,n:names(x),sex:x};const B=band(5);show({at:[0,4.9,0],party:B.map(man),spots:[[-1.05,4.75,0],[1.0,4.75,0],[-.5,3.9,0],[.6,3.9,0],[1.95,4.2,0]],z:.56});
 const c=G.RO.city(t),g0=Math.min(100,s.gold);ask(`${k.n}의 청첩장`,[`${J(k.n,'은')} 사흘 전에 먼저 떠났다. 오늘 편지가 왔다.`,`“${c}, ${who(t,x)} ${J(v.n,'과')} 혼인합니다. 아홉 달 안에 와 주세요. ${PA(s.sex)} 자리는 비워 둘게요.”`],btn('y',`${J(c,'로')} 간다`,'지도에 표시된다','go')+btn('l','일을 마치고 간다','아홉 달 안에 그 도시에 들르면 된다')+btn('g','선물만 보낸다',g0>=100?'금화 100. 혼례는 보지 못한다':'가진 만큼 보낸다. 혼례는 보지 못한다'),{y:()=>{s.inv=v;doneQ();doneQ=()=>{};save();if(s.job)return hub();G.RO.depart(t)},l:()=>{s.inv=v;fin()()},g:()=>{s.gold-=g0;s.inv={...v};missed(1);fin()()}})};
const missed=sent=>{const s=S(),k=s.kid,v=s.inv;s.inv=null;if(!k||!v)return;k.wed={m:s.m,town:v.town,n:v.n};note(sent?`${J(k.n,'이')} ${G.RO.city(v.town)}에서 혼인했다. 선물만 보냈다.`:`${k.n}의 혼례에 가지 못했다. 변명은 세 번 고쳐 썼다.`,sent?4:6)};
const feast=()=>{const s=S(),k=s.kid,v=s.inv,t=v.town,c=G.RO.city(t),B=band(5),W='6a6878 9290a2 bab8c8 dcdae6 f8f6fc',cl2=G.CLOTH[k.c.cloth],F=CASTS.OT.folk;
 const kk=f(k)?one({cast:{i:F+1,v:'a',hair:k.hair,cloth:W,cape:W}}):one(kidLook(k)),pp=one(folk(v.sex,s.m,v.sex==='f'?W:cl2));
 show({at:[-1.75,5.35,2.3],party:[kk,pp,...B.map(man)],spots:[[-.45,4.7,.35],[.5,4.7,-.35],...SEATS.filter((_,i)=>i!==3),[2.7,5.9,-2.6]],guests:CROWD,z:.62});
 const done=()=>{s.inv=null;k.wed={m:s.m,town:t,n:v.n,saw:1};care(8);note(`${c}에서 ${k.n}의 혼례를 보았다. 비워 둔 자리에 앉았다.`,9);save();hub()};
 const[a,b]=B,two=a&&b?`${J(a.n,'이')} 코를 풀었다. ${J(b.n,'은')} 연기 때문이라고 했다. 불은 피우지 않았다.`:'누군가 코를 풀었다. 연기 때문이라고 했다. 불은 피우지 않았다.';
 step(`${c}의 ${SEA[sea()]}`,[`${PART[t][2](v.n)} ${J(k.n,'은')} ${PART[t][3]}`,two],()=>step('비워 둔 자리',[`맨 앞 의자에 ‘${PA(s.sex)}’라고 적힌 쪽지가 놓여 있었다. 삐뚠 글씨였다.`,any([`${J(k.n,'이')} 돌아보았다. 당신이 앉아 있는 것을 보고, 그제야 웃었다.`,'당신은 박수를 가장 늦게까지 쳤다.'])],done,done),done)};
// ---- handing over. heirs(): who could, eldest first
const heirs=alive=>{const s=S(),k=s.kid,o=[];if(k&&yr(k.b)<72)o.push({k,rel:CH(k),a:yr(k.b)});if(k&&k.kid)o.push({k:k.kid,rel:GC(k.kid),a:yr(k.kid.b),up:k});return alive?o.filter(h=>h.a>=19&&!(s.inv&&h.k===k)):o};
const pass=(h,T)=>{const s=S(),k=h.k,E={n:s.name,sex:s.sex,c:s.c,b:s.o||0,care:cl(s.care+8,0,96),inf:s.inf,log:s.log,T,nx:s.m+ri(8,20),po:LET.map((_,i)=>i),gp:!!h.up},w=wed();if(w)E.mate=w.n;if(w&&!w.home&&by(w.id))settle(by(w.id),1);
 show({cap:{look:kidLook(k),sex:k.sex,stamp:'scene'},at:[.55,4.85,-1],party:[one(G.cap().look),...band(4).map(man)],spots:[[-.55,4.85,1],[-1.75,4.1,.4],[-.65,3.75,0],[.7,3.75,0],[1.8,4.1,-.4]],z:.56});
 const n=me()-(s.from||19),yrs=n>0?`${HAE(n)} 해 만이었다.`:'';
 step('칼을 풀었다',[`${J(s.name,'은')} 허리에서 칼을 풀어 ${k.n}에게 건넸다. ${yrs}`,'<p class="sy">“생각보다 무겁다. 나도 그날 알았다.”</p>'],()=>take(h,T,E),()=>take(h,T,E))};
// The clock of the world goes on; only the one who counts their years by it is another. o: the month of birth
const take=(h,T,E)=>{const o=S(),k=h.k,wait=Math.max(0,19*12-(o.m-k.b)),dead=!E,at=o.war||o.cur&&o.fin&&o.fin.fell,wn=wait/12;o.m+=wait;
 const all=[...o.men,...o.cubs,...o.alum,...o.gone];all.forEach(p=>p.m+=wait);if(o.baby)o.baby.m+=wait;
 const away=[],stay=p=>{const a=G.age(p);if(a>=66&&wait)return false;if(o.wed&&o.wed.id===p.id)return true;const q=(p.rel>=45?.94:.62)*(at?.82:1)*Math.pow(.955,wn);return hit(q)};
 let men=[...o.men,...o.cubs].filter(p=>{if(G.age(p)>=14&&(kidp(p)||p.raw)){p.grown=1;delete p.raw;const c=CASTS.C[p.hero];if(kidp(p)||wait)p.job=c?c.j:p.job;G.arm(p)}if(!kidp(p)&&!stay(p)){away.push(p);return false}return true});
 const cubs=men.filter(p=>G.age(p)<8),full=men.filter(p=>!cubs.includes(p));men=full.slice(0,5);cubs.push(...full.slice(5));away.push(...cubs.splice(2));
 // whoever came to the band when the child was grown already has never seen them small
 men.concat(cubs).forEach(p=>{p.kin=p.jo!==undefined&&p.jo-k.b>=228?0:1;p.down=0;p.rel=Math.round(p.rel*.55+20);if(wait>=6)p.w=0;if(wait&&!kidp(p)){p.lv=Math.min(30,p.lv+Math.min(4,wn/3|0));}if(!by1(men.concat(cubs),p.mentor))p.mentor=0});
 // one who was still alive in the small house stays there as a grandparent. If the sword is handed on once more there is only one chair in the sun, and nobody waits out nineteen years at ninety
 const pv=o.elder,pa0=pv?yr1(o.m-wait,pv.b):0,stays=pv&&!pv.end&&dead&&pa0+wn<99&&!(wait&&hit(1-Math.exp(-G.doom(pa0+wn,pv.care)*wn))),lastOf=pv&&!stays?pv:null;
 if(lastOf){const a=pv.end?pv.end.a:Math.min(99,Math.round(pa0+(E?0:wn/2)));G.tome({n:pv.n,e:pv.T.e,a,g:pv.T.g,log:[...pv.T.L,{a,t:`${kage(a)}. ${E?'칼이 한 번 더 건네지는 것을 보고, 그해 겨울에 눈을 감았다.':LAST[pv.end?pv.end.how:'bed']}`}]})}
 const keepOne=[...o.bag].sort((a,b)=>(b.lv||0)*50+G.IT.years(b)*.2+(G.IC[b.k].q||0)*6-(a.lv||0)*50-G.IT.years(a)*.2-(G.IC[a.k].q||0)*6)[0],tr=lean(),x=o.sex,up=h.up,g0=o.gold;
 const S1={...o,name:k.n,sex:k.sex,c:{hair:0,cloth:k.c.cloth,cape:k.c.cape,hx:k.hair},o:k.b,gold:Math.max(60,Math.round(g0*.5)),fame:Math.round(o.fame*.5),inf:Math.round(o.inf*.35),infTop:Math.round((o.infTop||0)*.35),infWas:0,sin:o.m-24,men,cubs,alum:o.alum.filter(p=>p.solo&&!p.dead).map(p=>({...p,rel:Math.round(p.rel*.8)})),gone:o.gone.filter(p=>!p.used&&!p.met||p.id===o.venge),dead:[],log:[],did:{},did1:0,did2:0,traded:0,wins:0,n:1,raised:0,betr:0,dk:0,pity:0,jail:0,spared:{},seen:[],rolled:{},seenR:[],heirloom:0,style:undefined,tip:o.tip,care:yr1(o.m,k.b)<30?86:yr1(o.m,k.b)<45?78:68,bag:keepOne?[keepOne]:[],baby:o.baby&&o.baby.m<96?o.baby:null,cargo:{},cost:{},food:20,d:0,ev:0,starve:0,q:[],fq:[],news:[],told:[],inv:null,no:{},job:null,war:null,ruin:null,cur:null,map:null,goal:null,loc:'home',at:'',offer:null,offs:{},over:0,fin:null,sum:null,kid:k.kid||null,wed:k.wed?{home:1,folk:1,id:0,n:k.wed.n,sex:k.sex==='f'?'m':'f',m:k.wed.m,b:k.b,v:o.m}:null,elder:E||(stays?{...pv,gp:true}:null),tr,gen:(o.gen||1)+1,from:Math.floor((o.m-k.b)/12),ruins0:(o.ruins?o.ruins.n:0)+(o.tombs?o.tombs.n:0),tree:[...(o.tree||[]),{n:o.name,sex:x,e:T.e,a:T.a}].slice(-12),g:{end:1}};
 if(S1.baby&&!men.length)S1.baby=null;if(S1.baby)S1.baby.g=(men.find(p=>!kidp(p))||{}).id||0;if(S1.rival)S1.rival={...S1.rival,met:0,like:Math.round(S1.rival.like/2)};
 G.set(S1);again(o);G.KNT.heir(T,up);G.ILS.heir();const s=S(),pa=up?GP(x):PA(x);note(`${s.name}. ${T.worn?`투구를 쓰고 사라진 ${pa}`:dead?`세상을 떠난 ${pa}`:pa} ${o.name}의 자리를 물려받았다. 사람들은 자꾸 ${pa} 이야기를 했다.`,9);if(up)note(`${PA(up.sex)} ${J(up.n,'은')} 칼을 받지 않았다. “나는 싸움이 무서운 사람이야.” 그 말이 가장 용감했다.`,5);
 G.offers();save();prologue(o,T,h,{dead,away,wait:wn,men,lastOf})};
const yr1=(m,b)=>Math.floor((m-b)/12),by1=(L,i)=>L.some(p=>p.id===i);
// A new age needs faces: whoever is dead or has grown too old is given a namesake, somewhere between not yet born and forty. The inns say they are the grandchildren of the people in the songs
const again=o=>{const s=S(),B=s.born;if(!B)return;const now=new Set([...s.men,...s.cubs,...s.alum,...s.gone,...(s.baby?[s.baby]:[]),...(s.kid?[s.kid]:[])].map(p=>p.hero)),mine=CASTS.C.findIndex(c=>c.n===s.name);s.heir=s.heir||{};for(const i in B){if(now.has(+i)||+i===mine)continue;const a=(s.m-B[i])/12;if(a>54||(s.slain||{})[i]||o.dead.some(p=>p.hero===+i)){B[i]=s.m-Math.round((R()*82-40)*12);delete s.saw[i];if(s.slain)delete s.slain[i];if(s.cold)delete s.cold[i];s.heir[i]=1}}
 for(const i of[0,1,10,30,40])if(B[i]===undefined&&!now.has(i)){B[i]=s.m-Math.round((R()*82-40)*12);s.heir[i]=1}};
// ---- what the inns have made of it: the thing itself, then the way it is told now. Only what really stands in the chronicle is used
const HUN=g=>{const t=Math.max(1,Math.round(g*10/1000));return t>=10?'만':['','천','이천','삼천','사천','오천','육천','칠천','팔천','구천'][t]};
const SAY0=[
 [/^(.+?)[이가] 금고를 열고 사라졌다\. 금화 (\d+)/,m=>`${J(m[1],'이')} 금고를 열고 사라진 날, 없어진 금화는 ${m[2]}${'2459'.includes(m[2].slice(-1))?'였다':'이었다'}. 여관에서는 ${HUN(+m[2])}이라고 한다.`],
 [/^(.+?)의 (.+?)에 이름이 생겼다\. ‘(.+?)’/,m=>`${m[1]}의 ‘${m[3]}’${bat(m[3])?'은':'는'} 흔한 ${m[2]}${bat(m[2])?'이었다':'였다'}. 지금은 ${/방패|갑옷|옷|사슬|가죽/.test(m[2])?'용의 비늘로':'용의 이빨로'} 만들었다고들 한다.`],
 [/마을을 (불태웠다|태웠다)|아랫마을/,()=>'마을 하나를 불태웠다. 이 이야기만은 아무도 부풀리지 않는다.'],
 [/혼자 남아 길을 막았다/,(m,t)=>`${t.match(/^(.+?)[이가] /)[1]}${bat(t.match(/^(.+?)[이가] /)[1])?'이':'가'} 혼자 남아 길을 막았다. 적은 열이 안 됐는데 지금은 천이라고 한다. 막은 사람의 이름은 아무도 틀리지 않는다.`],
 [/^(.+?)[이가] (.+?) 대신 죽었다/,m=>`${J(m[1],'이')} ${m[2]} 대신 칼을 맞았다. 이 대목에서는 누구나 목소리를 낮춘다.`],
 [/동료 (.+?)의 칼에 죽었다/,()=>'같은 편의 칼에 죽은 사람이 있었다. 여관에서는 그 사람이 병으로 죽었다고 한다.'],
 [/^(.+?)에서 (.+?)[을를] 묻었다/,m=>`${m[1]}에 ${m[2]}의 무덤이 있다. 밤마다 칼 부딪는 소리가 난다고 한다. 가 보면 바람 소리다.`],
 [/달려왔다|나타나 우리를 구하고|우리를 구했다|모두가 그 덕에|대신 칼을 뽑았다/,()=>'모두 쓰러진 날이 있었다. 하늘이 갈라지고 기병 천이 내려왔다고 하는데, 온 것은 한 사람이었다.'],
 [/나를 대신해 남았다/,(m,t)=>`${t.split(' ')[0]}${bat(t.split(' ')[0])?'이':'가'} 지팡이를 짚고 싸움터에 왔다. 노래에서는 벼락을 들고 온다. 지팡이였다.`],
 [/원수를 갚|원수 (.+?)[을를]/,()=>'원수를 찾아 세 고을을 걸었다. 이야기에서는 일곱 바다를 건넌다. 이 땅에는 바다가 하나뿐이다.'],
 [/이름 없는 왕을 다시 앉혔다|가장 낮은 방/,()=>'신전 맨 아래에서 이름 없는 왕을 만났다. 사흘 밤 장기를 두었다는 대목은 누가 지어낸 것이다.'],
 [/벽에 적힌 이야기를 끝까지/,()=>'신전의 벽을 끝까지 읽었다. 뭐라고 적혀 있었느냐고 물으면 여관마다 답이 다르다.'],
 [/어둠 속에서 (.+?)[을를] 놓쳤다/,m=>`신전의 어둠에서 ${J(m[1],'을')} 놓쳤다. 지금도 못가에서 횃불을 든 사람을 봤다는 말이 나온다.`],
 [/지하 (\d)층까지/,m=>`신전 지하 ${m[1]}층까지 내려갔다. 소문에서는 그 계단이 아직도 끝나지 않았다.`],
 [/신전에서 금화 (\d+)어치/,m=>`신전에서 금화 ${m[1]}어치를 지고 나왔다. 여관에서는 왕관을 쓰고 나왔다고 한다.`],
 [/불을 켰다|백 번째 생일/,()=>'백 번째 생일을 맞았다. 이 이야기는 사실대로 말해도 아무도 믿지 않는다.'],
 [/의 혼례를 보았다/,()=>'자식의 혼례에서 박수를 가장 늦게까지 쳤다. 그 박수에 지붕이 내려앉았다는 말은 지붕 고치는 사람이 퍼뜨렸다.'],
 [/혼인했다\. 용병들은/,()=>'혼례에 온 사람은 스물이 안 됐다. 그 자리에 있었다는 사람은 이제 삼백이 넘는다.'],
 [/딸이 태어났다|아들이 태어났다|내 아이로 삼았다/,(m,t,h,o)=>`${h.k.n===(o.kid||{}).n?'당신이':`${PA((o.kid||{}).sex)}가`} 태어난 날, 별이 떨어졌다고 한다. 그날 밤은 흐렸다.`],
 [/두목이 된 (.+?)[을를] 다시 데려왔다/,m=>`도적 두목이 된 ${J(m[1],'을')} 다시 데려왔다. 노래에서는 둘이 이레를 싸운다. 실은 밥을 같이 먹었다.`],
 [/놓아주었다\. 등을 보이는/,()=>'베어야 할 사람을 놓아주었다. 여관에서는 그 사람이 매로 변해 날아갔다고 한다.'],
 [/^(.+?)[을를] 베었다\./,m=>`${J(m[1],'을')} 베었다. 이야기에서는 그 뒤로 사흘 비가 왔다고 한다. 비는 오지 않았다.`],
 [/나를 죽이러 온 (.+?)[을를] 데려왔다/,m=>`자기를 죽이러 온 ${J(m[1],'을')} 데려다 키웠다. 믿는 사람이 없어서, 이것만은 사실대로 전해진다.`],
 [/사칭하는/,()=>'제 이름을 사칭하던 사람이 있었다. 지금은 그쪽을 진짜로 아는 사람이 더 많다.'],
 [/용병단은 흩어졌다/,()=>'이름 하나로 살아 나왔다. 본 사람들은 눈에서 불이 나왔다고 한다.'],
 [/지하 감옥에서 (\d+)년/,m=>`영주의 감옥에서 ${m[1]}년을 보냈다. 숟가락으로 굴을 파고 나왔다는 이야기가 더 유명하다.`],
 [/몸값을 내고 풀려났다/,()=>'붙잡혀서 몸값을 냈다. 소문에서는 적장과 술내기를 해서 이겼다.'],
 [/결투에서 (.+?)[을를] 죽였다/,()=>'결투가 한 번 있었다. 말리지 않은 사람 이야기는 노래에서 빠졌다.'],
 [/칼 사이에 섰다/,()=>'두 사람의 칼 사이에 끼어들어 흉터가 하나 남았다. 지금은 맨손으로 칼을 부러뜨렸다고 한다.'],
 [/버려진 (.+?)[을를] 업고 나왔다/,()=>'불탄 마을에서 업고 나온 아이는 하나였다. 노래에서는 열둘이다.'],
 [/길에서 만난 (.+?)[을를] 거두었다/,()=>'따라오던 아이에게 밥을 한 그릇 주었다. 사람들은 고아원을 세웠다고 한다.'],
 [/싸움터에서 (.+?)[을를] 데려왔다/,m=>`적의 옷을 입은 ${J(m[1],'을')} 데려왔다. 이야기에서는 적장의 숨은 자식이다.`],
 [/철창에서 (.+?)[을를] 꺼내/,m=>`철창에서 ${J(m[1],'을')} 꺼내 주었다. 여관에서는 갇힌 것이 용이었다고 한다.`],
 [/제 용병단을 꾸려 떠났다/,m=>'제자가 제 용병단을 꾸려 떠났다. 제자가 셋이라고도 하고 백이라고도 한다.'],
 [/상단 주인이라 불렸다|저울로 번 돈|마차를 샀다/,()=>'소금 몇 짐을 팔아 남긴 돈이었다. 지금은 소금으로 산을 쌓았다고 한다.'],
 [/다섯 도시의 문을 모두/,()=>'다섯 도시를 걸어서 다 돌았다. 하루 만에 돌았다는 이야기를 다들 믿는다.'],
 [/모두 베었다\. 처음이|그래도 베었다/,()=>'이 이야기를 할 때는 여관에서도 문을 닫는다. 무릎 꿇은 사람들의 이야기다.'],
 [/살려 보냈다/,()=>'항복한 사람들을 살려 보냈다. 그 뒤로 적들이 싸우기도 전에 항복했다고 한다. 그런 일은 없었다.'],
 [/무릎 꿇었던 (.+?)에서 이겼다/,m=>`한 번 졌던 ${m[1]}에서 이겼다. 여관에서는 일부러 져 준 것이라고 한다.`],
 [/고향으로 돌아갔다|침대에서\./,()=>'늙어서 떠난 용병이 있었다. 이야기에서는 구름을 타고 갔다. 실은 당나귀였다.'],
 [/에서 물러났다/,()=>'물러난 싸움이 있었다. 이야기에서는 언제나 적이 먼저 물러난다.'],
 [/첫 의뢰를 끝냈다/,()=>'첫 싸움의 적은 둘이었다. 지금은 이백이다. 손이 떨렸다는 이야기는 아무도 하지 않는다.']];
const KIN=/혼례|혼인|태어났다|내 아이로/,told=(o,h)=>{const SAY=[...G.KNT.SAY,...G.ILS.SAY,...SAY0];let kin=0;const L=[],used=new Set(),log=o.log.filter(x=>!x.last).slice(1).map((x,i)=>({...x,i})).sort((a,b)=>b.w-a.w||a.i-b.i);for(const x of log){if(L.length>2)break;const n=SAY.findIndex(q=>q[0].test(x.t));if(n<0||used.has(n)||KIN.test(x.t)&&kin++)continue;let t='';try{t=SAY[n][1](x.t.match(SAY[n][0]),x.t,h,o)}catch(e){continue}used.add(n);L.push({i:x.i,t})}
 if(L.length<2&&o.wins>3)L.push({i:1e6,t:`이긴 싸움은 ${o.wins}번이었다. 여관에서는 진 적이 없다고 한다.`});if(L.length<2)L.push({i:1e6+1,t:'이름을 아는 여관은 하나뿐이었다. 그 여관에서는 용을 잡은 사람이다.'});return L.sort((a,b)=>a.i-b.i).map(x=>x.t)};
const prologue=(o,T,h,q)=>{const s=S(),k=h.k,E={n:o.name,sex:o.sex,c:o.c},pic=BATTLE.face(window.NOPAINT?{cast:{i:CASTS.cap(o.sex==='f'),v:'a'}}:G.capOf(o.sex==='f',T.a,o.c),0),pa=h.up?GP(o.sex):PA(o.sex);
 const L=[`p회색문에 ${J(esc(o.name),'이라')}는 단장이 있었다.`,`<figure><img alt="" src="${pic}"></figure>`,...told(o,h).map(t=>'p'+t),...(T.worn?[`p그리고 어느 날 투구를 쓰고 걸어 나갔다. 어디로 갔는지는 모두 알지만, 아무도 말하지 않는다.`]:[]),`p${esc(o.name)}${bat(o.name)?'은':'는'} 한 번도 고쳐 주지 않았다.`,'q“사람은 늙어. 소문은 안 늙고.”',`p당신은 그 이야기의 절반이 거짓인 것을 안다. 어느 절반인지는 말하지 않기로 했다.`,...(q.wait>=1?[`p그리고 ${q.wait>=2?`${Math.round(q.wait)}년이`:'한 해가'} 흘렀다. 당신이 열아홉이 될 때까지, 칼은 벽에 걸려 있었다.`]:[]),...(q.lastOf?[`p${q.dead?`먼저 물러났던 ${esc(q.lastOf.n)}도 그사이에 눈을 감았다.`:`${J(esc(q.lastOf.n),'은')} 칼이 한 번 더 건네지는 것을 보고, 그해 겨울에 눈을 감았다.`}`]:[]),'p봄이 왔다.'];
 const last=()=>{show({city:'home',at:[0,4.9,0],party:q.men.slice(0,5).map(man),spots:[[-1.02,4.72,0],[1.02,4.76,0],[-.55,3.9,0],[.62,3.88,0],[1.95,4.18,0]],z:.6,season:1});const n=q.men.length,t=TR[s.tr],aw=q.away.filter(p=>!kidp(p));
  card(`${esc(s.name)}, ${me()}세`,[n?`${n>1?`${['','','두','세','네','다섯'][n]} 사람이`:`${J(q.men[0].n,'이')}`} 당신을 본다.${aw.length?` ${aw.slice(0,2).map(p=>p.n).join(', ')}${aw.length>2?` 외 ${aw.length-2}명`:''}의 자리는 비었다.`:''}`:'광장에는 아무도 없다. 다들 떠난 뒤였다.',n?`<p class="sy">“그래서, 이제 뭘 합니까. ${esc(s.name)} 단장.”</p>`:'',`<p><b class="gl">${t[0]}</b><br>${pa} 곁에서 배웠다. ${t[1]}.</p>`],{next:()=>hub()},btn('next','용병단을 이끈다','','go'))};
 show({city:'home',at:[0,4.9,0],party:[],spots:[],z:.6,season:0});G.IN.play(L,last,()=>hub())};
// ---- the old captain
const roll=(T,e)=>{const extra=e.log.slice(T.n0).slice(-6);return{...T,a:e.end.a,L:[...T.L,...extra.map(x=>({a:x.a,t:x.t}))]}};
const LAST={bed:'자기 침대에서 눈을 감았다. 문은 끝까지 잠그지 않았다.',slain:'누군가 열린 문으로 들어왔다. 상을 차려 둔 채였다.',child:'자식의 싸움터에서 마지막으로 칼을 뽑았다.'};
const rest=(h,ps)=>{const s=S(),e=s.elder,T=roll(e.T,e),how=LAST[e.end.how],pa=PA(e.sex);go(h,ps,()=>{doneQ();doneQ=()=>{};s.elder=null;care(-3);G.chronicle({...T,last:`${kage(T.a)}. ${how}`},[['n',`${esc(s.name)}의 길로 돌아간다`,'','go']],{n:()=>{save();hub()}},1)})};
const relic=e=>{const s=S(),i=G.forge('rl',{from:e.n,st:'cha',v:3,how:`${J(e.n,'이')} 끝까지 허리에 차고 있던 것이다.`});s.bag.push(i)};
const obit=()=>{const s=S(),e=s.elder,pa=e.gp?GP(e.sex):PA(e.sex);relic(e);note(`${pa} ${J(e.n,'이')} ${kage(e.end.a)}의 나이로 눈을 감았다. 장례에는 모르는 사람이 더 많이 왔다.`,9);rest('검은 봉투',[`회색문에서 편지가 왔다. ${pa} ${J(e.n,'이')} 자는 듯이 갔다고 한다. ${e.end.a}세.`,`문은 끝까지 잠겨 있지 않았다. 식탁에는 잔이 두 개 놓여 있었다.`,`<b>${e.n}의 유품</b>이 가방에 들어왔다.`])};
const slain=()=>{const s=S(),e=s.elder,pa=e.gp?GP(e.sex):PA(e.sex),p=s.gone.find(x=>x.id===e.end.by),n=e.end.w;s.venge=p?p.id:0;s.vname=e.n;relic(e);if(s.offer)s.offer.t=-1;note(`${pa} ${J(e.n,'이')} ${n}의 손에 죽었다. 상에는 두 사람 몫이 차려져 있었다.`,10);
 rest('열려 있던 문',[`회색문의 작은 집에 밤손님이 들었다. ${pa} ${J(e.n,'은')} 문을 잠그지 않는 사람이었다. ${e.end.a}세.`,p&&p.stranger?`이웃이 이름을 들었다고 한다. ${n}. ${J(e.n,'이')} 오래전에 태운 마을에서 살아남은 사람이었다.`:`이웃이 얼굴을 알아보았다. ${n}. 한때 ${e.n}의 용병이었다.`,`<b>의뢰소에 ${n}의 이름이 붙었다.</b> 언제 갈지는 당신이 정한다.`])};
// everyone is down and nobody is coming: the last one who still would
const last=(c,saved)=>{const s=S(),e=old();if(!e)return false;const a=yr(e.b),pa=e.gp?GP(e.sex):PA(e.sex);e.end={a,how:'child'};s.fq=(s.fq||[]).filter(q=>q.k!=='obit'&&q.k!=='slain');
 saved('지팡이 소리',[`뿔피리는 없었다. 지팡이 짚는 소리가 먼저 들렸다. ${e.n}, ${a}세.`,c.kind==='dead'?'망자들이 처음으로 걸음을 멈추었다.':`“비켜라. 내 ${e.gp?(s.sex==='f'?'손녀':'손자'):s.sex==='f'?'딸':'아들'}이다.” 적들이 웃었다. 오래 웃지는 못했다.`.replace('손녀이다','손녀다').replace('손자이다','손자다'),`${J(pa,'은')} 돌아보지 않고 말했다. “가라. 문은 열어 두었다.”`],()=>{add('obit');relic(e);note(`${pa} ${J(e.n,'이')} 나를 대신해 남았다. ${a}세였다. 나는 뛰었다.`,12)});e.end.told=1;return true};
const obit0=obit;RUN.obit=()=>{const e=S().elder;if(!e||!e.end)return null;if(e.end.how!=='child')return obit0();const pa=e.gp?GP(e.sex):PA(e.sex);rest('빈 집',[e.mate?`회색문의 작은 집은 문이 열려 있었다. ${J(e.mate,'이')} 문가에 앉아 있다가 말했다. “말려도 안 듣더라.”`:'회색문의 작은 집은 문이 열려 있었다. 불은 꺼져 있었고, 국은 아직 냄비에 있었다.',`벽에는 칼이 걸려 있던 자국만 남았다. ${J(pa,'은')} 그걸 다시 내린 것이다.`,`<b>${e.n}의 유품</b>을 가방에 넣었다.`])};
const visit=()=>{const s=S(),e=old();if(!e){s.at='';return hub()}const a=yr(e.b),yrn=Math.floor(s.m/12),pa=e.gp?GP(e.sex):PA(e.sex),t=any([['“왔냐.” 그 말뿐인데, 의자는 이미 하나 더 나와 있다.'],['“밥은.” 대답하기 전에 숟가락이 놓인다.'],[`“여관에서 네 이야기를 들었다. 키가 문짝만 하다더라.” ${J(e.n,'은')} 웃지 않으려고 애쓴다.`],['“칼은 무겁지.” 묻는 말이 아니었다.'],['닭 한 마리가 문지방을 넘는다. “이리 와라, 이사라.” 닭이 고개를 돌린다.']]);
 show({at:[.55,4.85,-.7],party:[one(oldLook(e))],spots:[[-.5,4.85,.5]],z:.52});ask(`${J(e.n,'을')} 만났다`,[`${pa} ${J(e.n,'은')} 광장 볕 드는 쪽에 앉아 있다. ${a}세.`,...t],btn('h','옛날 이야기를 듣는다',e.h===yrn?'올해는 이미 들었다':'용병들이 함께 듣고 배운다. 한 해에 한 번')+btn('s','곁에 앉아 있는다',e.st===G.P3()?'이번 철에는 이미 다녀갔다':'단장 건강 +4')+btn('b','일어난다','','go'),
  {h:()=>{if(e.h===yrn)return visit();e.h=yrn;const L=s.men.filter(p=>!p.out).map(p=>G.learn(p,kidp(p)?30:34)).filter(Boolean);go('열 번째 듣는 이야기',[any(['도적 셋이 이번에는 여덟이 되었다. 용병들은 숫자가 틀린 것을 알면서도 끝까지 들었다.','이야기 중간에 잠들었다가, 깨서 마지막만 다시 했다. 마지막이 늘 가장 좋았다.']),...(L.length?[`<div class="ul">${L.map(u=>`<p>${u}</p>`).join('')}</div>`]:[])],()=>{s.at='';hub()})},s:()=>{if(e.st===G.P3())return visit();e.st=G.P3();care(4);go('볕',[any(['둘 다 아무 말도 하지 않았다. 해가 분수 끝까지 넘어갔다.','손등에 같은 자리의 흉터가 있었다. 서로 모른 척했다.'])],()=>{s.at='';hub()})},b:()=>{s.at='';hub()}})};
// the name on the notice board
const venge=(c,p)=>{const s=S(),n=s.vname||'';p.met=1;tell(`${p.n}`,[`칼을 떨어뜨린 ${J(p.n,'이')} 당신을 올려다본다. ${G.age(p)}세.`,p.stranger?`“그 사람도 나를 몰라보더라. 우리 마을을 태운 날처럼.”`:`“문이 열려 있었어. 들어오라더군. 밥을 차려 주면서.”`],btn('k','벤다','원수를 갚는다')+btn('l','칼을 거둔다','악명이 크게 준다. 명성이 오른다'),{k:()=>{s.venge=0;s.gone=s.gone.filter(q=>q!==p);for(const i of Object.values(p.eq||{}).filter(Boolean))s.bag.push(i);p.eq={};p.how='당신의 손에 죽음';s.dead.push(p);note(`${n}의 원수를 갚았다. 돌아오는 길이 갈 때보다 멀었다.`,10);go('끝',['비가 올 것 같았는데 오지 않았다.',`${n}의 집에 들러 문을 닫았다. 그날부터는 잠갔다.`])},l:()=>{s.venge=0;s.gone=s.gone.filter(q=>q!==p);s.inf=cl(s.inf-18,0,100);s.fame=cl(s.fame+4,0,100);s.pity=(s.pity||0)+1;note(`${n}의 원수 ${J(p.n,'을')} 놓아주었다. 누가 물으면 못 찾았다고 했다.`,10);go('칼집',[`${J(p.n,'은')} 한참 뒤에야 일어나 걸어갔다. 반대쪽으로.`,'당신은 칼집에 칼을 넣는 데 오래 걸렸다.'])}})};
// ---- small evenings with somebody who is one step behind
const NIGHT={
 k_sword:{w:3,ctx:()=>{const k=kidWith();return k&&yr(k.b)<14?k:null},run:k=>tell('두 손으로',[`${J(k.n,'이')} 당신의 칼을 두 손으로 들어 올렸다. 칼끝은 바닥에 붙어 있다.`,'“이거 원래 이렇게 무거워요?”'],btn('a','무겁다고 한다','단장 건강 +2')+btn('b','칼집째 들려 준다','아이가 하루 종일 메고 다닌다'),{a:()=>{care(2);next()},b:()=>go('칼집',[`${J(k.n,'은')} 잘 때도 풀지 않았다. 아침에는 옆구리에 칼집 자국이 나 있었다.`])},undefined,img(kidLook(k)))},
 k_story:{w:3,ctx:kidWith,run:k=>tell('부풀리는 버릇',[`여관에서 ${J(k.n,'이')} 당신 이야기를 하고 있다. 도적 넷이 열둘이 되어 있었다.`,'당신이 듣는 것을 보고도 멈추지 않는다.'],btn('a','고쳐 준다','넷이었다고 말한다')+btn('b','열셋이었다고 거든다','명성이 조금 오른다'),{a:()=>go('넷',[`“재미없어요.” ${J(k.n,'은')} 그래도 다음부터는 여섯이라고 했다.`]),b:()=>{const s=S();s.fame=Math.max(s.fame,Math.min(60,s.fame+1));next()}},undefined,img(kidLook(k)))},
 k_want:{w:3,ctx:()=>{const k=kidWith();return k&&yr(k.b)>=13&&yr(k.b)<19&&!k.want?k:null},run:k=>{k.want=1;tell(`${k.n}의 부탁`,['“저도 싸우게 해 주세요. 다들 제 나이에 칼을 잡았잖아요.”','용병들이 못 들은 척 신발끈을 묶는다.'],btn('a','단장은 칼을 뽑지 않는 사람이라고 한다')+btn('b','다친 사람의 붕대를 갈게 한다','부상 하나가 낫는다'),{a:()=>go('뽑지 않는 칼',[`“그럼 왜 차고 다녀요?” 대답할 말을 찾는 데 사흘이 걸렸다.`]),b:()=>{const p=S().men.filter(p=>!p.out&&p.w>0).sort((a,b)=>b.w-a.w)[0];if(p)p.w--;go('붕대',[`${J(k.n,'은')} 손을 떨지 않았다. ${p?`${J(p.n,'은')} 아프다는 말을 하지 않았다.`:'다친 사람이 없어서 멀쩡한 팔을 감았다.'}`])}},undefined,img(kidLook(k)))}},
 k_deal:{w:3,ctx:()=>{const k=kidWith();return k&&yr(k.b)>=15?k:null},run:k=>{const s=S(),g=ri(25,50);s.gold+=g;go('흥정',[`${J(k.n,'이')} 의뢰인과 이야기하더니 금화 ${J(String(g),'을')} 더 받아 왔다.`.replace(/(\d+)(을|를)/,(m,n)=>n+('2459'.includes(n.slice(-1))?'를':'을')),any(['무슨 말을 했느냐고 묻자, 아무 말도 하지 않고 기다렸다고 한다.','“이 가격이면 아버지가 직접 가신대요, 했어요.”'.replace('아버지',PA(s.sex))])],undefined)}},
 k_when:{w:2,ctx:()=>{const k=kidWith();return k&&yr(k.b)>=22?k:null},run:k=>tell('언제',[`“언제 물려주실 거예요?” ${J(k.n,'이')} 묻는다. ${yr(k.b)}세.`,any(['농담인 줄 알고 웃다가, 농담이 아닌 것을 알았다.','묻고 나서 본인이 더 놀란 얼굴이다.'])],btn('a','아직 멀었다고 한다')+btn('b','겁나느냐고 묻는다','단장 건강 +2'),{a:()=>go('아직',[`${J(k.n,'은')} 고개를 끄덕였다. 안심한 것처럼 보였다.`]),b:()=>{care(2);go('겁',['“네.” 대답이 빨랐다. 당신은 그 대답이 마음에 들었다.'])}},undefined,img(kidLook(k)))},
 k_grave:{w:2,ctx:()=>{const k=kidWith();return k&&S().dead.length?k:null},run:k=>{const p=any(S().dead);go('이름 외우기',[`${J(k.n,'이')} ${p.n}의 무덤에 물을 붓고 있다. “꽃이 아니라 돌인데요?” 누가 묻자 이렇게 말했다.`,'“알아요. 먼지 때문에 이름이 안 보여서요.”'])}},
 w_side:{w:3,ctx:()=>{const w=wed();return w&&!w.home&&by(w.id)?by(w.id):null},run:p=>tell('나란히',[`${J(p.n,'과')} 보초를 바꾸지 않고 함께 섰다. 할 말은 별로 없었다.`,any(['“우리 나중에 뭐 하고 살까.” “지금 하고 있잖아.”','“당신 코 고는 거 알아?” “당신도.”'])],btn('a','어깨에 외투를 걸쳐 준다','단장 건강 +4')+btn('b','먼저 자게 한다',`${J(p.n,'이')} 푹 쉰다`),{a:()=>{care(4);next()},b:()=>{p.w=Math.max(0,p.w-1);next()}})},
 w_home:{w:3,ctx:()=>{const w=wed();return w&&w.home&&S().loc!=='home'?w:null},run:w=>go('편지',[any([`${w.n}의 편지가 왔다. 길게 쓰고 다 지운 자국이 있다. 남은 것은 한 줄이다.`,`${J(w.n,'이')} 편지 대신 양말 두 켤레를 보냈다. 한 짝 안에 쪽지가 있다.`]),any(['“지붕은 고쳤어. 천천히 와.”','“문은 안 잠가. 도둑이 와도 가져갈 게 없잖아.”','“돌아올 때 소금 좀.”'])],()=>{care(3);next()})}};
// what the town knows
const lines=()=>{const s=S(),k=kidWith(),o=[],e=old();if(k)o.push(any([`“저 아이가 단장네 ${J(CH(k),'이라')}며? 걸음걸이가 똑같네.”`,`“${k.n}! 네 ${J(PA(s.sex),'이')} 용 잡은 얘기 좀 해 봐.”`]));if((s.gen||1)>1&&s.tree){const t=s.tree.at(-1);o.push(any([`“${t.n} 단장네 핏줄이라고? 눈은 안 닮았는데.”`,`“${J(t.n,'은')} 그 다리를 혼자 막았다지. 자네도 해 보게.”`]))}if(s.inv)o.push(`“${G.RO.city(s.inv.town)}에서 혼례가 있다던데. 단장네 ${J(CH(s.kid),'이라')}지?”`);if(e&&s.loc==='home')o.push(`“${e.n} 영감, 아직도 문을 안 잠근대.”`.replace('영감',e.sex==='f'?'할멈':'영감'));return o};
// back at the small house
const homeward=()=>{const s=S(),w=wed();if(!w||!w.home||s.loc!=='home'||s.m-(w.v??-99)<3)return;w.v=s.m;care(5);s.news.push(any([`${J(w.n,'이')} 문을 열어 두고 기다렸다. 국은 두 번 데운 맛이 났다. <b>건강 +5</b>`,`남문이 보이자 창문에 불이 켜졌다. ${J(w.n,'은')} 우연이라고 했다. <b>건강 +5</b>`,`${J(w.n,'이')} 당신의 신발을 말없이 뒤집어 놓았다. 모래가 한 줌 나왔다. <b>건강 +5</b>`]))};
// who else stands in the street: the child behind the band, the one who waits, the old captain in the sun
const street=()=>{const s=S(),o=[],k=kidWith(),w=wed(),e=old(),bk=back();if(bk)o.push({id:'back',...bk});if(k)o.push({id:'kid',look:kidLook(k),s:kidSize(k)});if(s.loc==='home'){if(w&&w.home)o.push({id:'wife',look:spouse(),at:[-2.55,6.85,.7],say:['“왔어?”','“이번엔 며칠이나 있을 거야?”','“신발 털고 들어와.”','“다친 데는. 숨기지 말고.”']});if(e)o.push({id:'elder',n:e.n,look:oldLook(e),at:[2.95,6.35,-.5],say:['“칼은 자주 닦아라.”','“이름은 네가 부풀리지 않아도 알아서 큰다.”','“오늘은 무릎이 안 쑤신다. 해가 나겠구나.”']})}return o};
// for the inn: everybody who carries the name
const rows=()=>{const s=S(),k=s.kid,w=wed(),e=old(),o=[],r=(l,h,t)=>o.push(`<div class="hr1 fam">${l?img(l):'<i class="nof"></i>'}<div><b>${h}</b><span>${t}</span></div></div>`);if(w)r(spouse(),w.n,`${yr(w.b)}세 · ${w.home?'회색문의 집을 지킨다':'곁에서 함께 싸운다'}`);
 if(k){const a=yr(k.b),b=small(k);r(kidLook(k),k.n,`${CH(k)} · ${a<1?'갓난아이':a+'세'} · ${b?'당신의 등에 업혀 있다':s.inv?`${G.RO.city(s.inv.town)}에서 혼례를 기다린다`:'후계자. 싸우지 않는다'}${k.wed?` · ${J(k.wed.n,'과')} 혼인`:''}`);if(k.kid)r(yr(k.kid.b)>=1?kidLook(k.kid):null,k.kid.n,`${GC(k.kid)} · ${yr(k.kid.b)<1?'갓난아이':yr(k.kid.b)+'세'}`)}
 if(e)r(oldLook(e),e.n,`${e.gp?GP(e.sex):PA(e.sex)} · ${yr(e.b)}세 · 물려주고 회색문에 산다`);const t=s.tr&&TR[s.tr];return(o.length?`<h2>가족</h2><div class="ls">${o.join('')}</div>`:'')+(t?`<p><b class="gl">${t[0]}</b> ${t[1]}</p>`:'')};
return{years,play,gone,weary,back,mine,wed,kidWith,kidLook,kidSize,heirs,hand:pass,take,last,visit,venge,street,lines,homeward,rows,has,TR,NIGHT,walk,told,feast,settle,could,small,lean,old,yr,who:e=>e.gp?GP(e.sex):PA(e.sex),word:()=>{const s=S();return(s.gen||1)>1?`${s.gen}대 단장`:''},want:()=>{const s=S();return s.inv?s.inv.town:null},SAY:SAY0,LET,show,ask,step}};
