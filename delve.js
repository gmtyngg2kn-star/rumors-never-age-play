// What a torch costs, what is worth carrying up, who opens which way, and what happens when the light is gone. ruin.js shows it; dig.js makes the floors.
window.DELVE=G=>{
const{J,R,ri,any,hit,cl,btn,tell,go,next,note,by,crew,adults,learn,kidp,age,mk,free,ef,talker,care,prize,IT,page,hud,hudOn,hub,save,look,babeOf,cap,esc,ST,toll,adopt,leave,face,hold,tie}=G,S=()=>G.S,A=()=>G.S.ruin,LAST=5,BURN=.85,SLOT=10,PRICE=10,PLACE='가라앉은 신전';
const pic=t=>{const P={k:'#1a1020',w:'#fff6e0',s:'#cfd8e2',g:'#8d98a8',y:'#f2c46a',o:'#b9782c',r:'#c4483c',m:'#6a2234',b:'#8fc4e8',c:'#3f78a8',n:'#5f8f4a',d:'#6d6a7c',f:'#8a5a34',e:'#5e3a22',v:'#a58ac8',t:'#4f9a88',T:'#2c5f58'},L=t.split('/'),c=document.createElement('canvas');c.width=c.height=12;const x=c.getContext('2d');L.forEach((l,y)=>[...l].forEach((k,i)=>{if(P[k]){x.fillStyle=P[k];x.fillRect(i,y,1,1)}}));return c.toDataURL()};
const ART={cup:'............/..kkkkkkkk../..kswwssgk../..kswsssgk../...kssggk.../....kggk..../.....kk...../.....kk...../....kssk..../...kwssgk.../...kkkkkk.../............',candle:'.....k....../....kyk...../....kwk...../....kwk...../....kwk...../..kkkwkkk.../..kyyyook.../...kkkkk..../....kok...../....kok...../..kkyookk.../..kkkkkkk...',bell:'.....kk...../....kyyk..../...kkyykk.../..kTttttTk../..kTtwttTk../..kTtwttTk../..kTtwttTk../.kTTttttTTk./.kTttttttTk./.kkkkkkkkkk./.....kok..../......k.....',mask:'............/..kkkkkkkk../.kywwyyyyok./.kywyyyyyok./.kykkyykkok./.kykkyykkok./.kyyyooyyok./.kyyyyyyyok./..kyykkyok../..kyyyyook../...kyyook.../....kkkk....',ring:'............/....kkkk..../...krrrmk.../...krwrmk.../....krmk..../...kkkkkk.../..kyyyyyok../..kyk..kok../..kyk..kok../..kyookkok../...kooook.../....kkkk....',crown:'............/............/.k...kk...k./kyk.kyyk.kyk/kyyk.kk.kyyk/kywykyykyyok/kywyyyyyyyok/kyyryybyyrok/kyyyyyyyyyok/kooooooooook/.kkkkkkkkkk./............',eye:'............/...kkkkkk.../..kvvvvvvk../.kvwwbbwwvk./.kvwbkkbwvk./.kvwbkkbwvk./.kvwwbbwwvk./..kvvvvvvk../...kkkkkk.../....koOk..../...kooook.../...kkkkkk...',flame:'.....k....../.....kk...../....kokk..../...kookk..../...koyook.../..kooyyook../.koyyywyok../.koyywwyyok./.koywwwwyok./.kooywwyook./..koooyook../...kkkkkk...',torch:'.....k....../....kyk...../...kyyok..../...kywyok.../...koyyok.../....kook..../....kffk..../....kfek..../....kfek..../....kfek..../....kfek..../.....kk.....'};
const ICON={};const icon=k=>ICON[k]=ICON[k]||pic(ART[k]);
// [name, picture, base worth] for each floor
const REL=[[['금 간 은잔','cup',9],['녹청 낀 방울','bell',10],['짧은 촛대','candle',9]],[['문장이 지워진 은잔','cup',13],['신관의 방울','bell',15],['새 모양 촛대','candle',16]],[['웃는 가면','mask',21],['피에 젖은 반지','ring',24],['뒤집힌 성배','cup',22]],[['우는 가면','mask',28],['왕비의 반지','ring',32],['꺼지지 않는 촛대','candle',30]],[['이름 없는 왕의 관','crown',50],['감기지 않는 눈','eye',44],['세 번째 가면','mask',40]]];
const relic=(f,k=1)=>{const L=REL[cl(f,1,5)-1],i=ri(0,L.length-1);return{t:cl(f,1,5)-1,i,v:Math.round(L[i][2]*k*(.88+R()*.26))}},rn=r=>REL[r.t][r.i][0],ri1=r=>icon(REL[r.t][r.i][1]);
// ---- the floor one is on, and the sums of light
let FL=null,fk='';const floor=(f=A().f)=>{const a=A(),k=a.seed+':'+f;if(k!==fk){FL=DIG(a.seed,f,LAST);fk=k}return FL},peek=f=>{const a=A();const x=DIG(a.seed,f,LAST);return x};
const total=()=>A().light+A().sp*100,cost=()=>{const a=A(),F=floor();let l;if(RUIN.floor===F){const c=RUIN.cells(RUIN.pos(),[RUIN.px(F.start[0]),RUIN.pz(F.start[1])]);l=c?c.length-1:F.len}else l=0;return(l+(a.up||0))*1.3*BURN*(G.FAM.has('ruin')?.86:1)};
const nj=(n,p)=>n+('2459'.includes(String(n).slice(-1))?{을:'를',이:'가',은:'는'}[p]:p);
const used=()=>A().sp+A().load.length,room=()=>SLOT-used(),worth=()=>A().load.reduce((t,r)=>t+r.v,0)+A().gold;
// everyone has seen the map by then
const know=()=>{const s=S();if(s.ruins)return;s.ruins={n:0,best:0,next:0,read:0};s.news.push(`<b>소문</b> “남문 밖 못의 물이 빠졌대. ${J(PLACE,'이')} 드러났다더군.” 지도에 자리를 표시해 두었다.`)};
// ---- outside
let buy=2;
const mouth=()=>{const s=S(),r=s.ruins||(know(),s.news.pop(),s.ruins),wait=r.next-s.m,T=['못의 물이 빠진 자리에 계단이 하나 드러나 있다. 아래에서 찬 바람이 올라온다.',r.n?r.best>=LAST?'바닥까지 내려가 본 사람은 많지 않다. 당신은 그중 하나다.':`가장 깊이 내려간 것은 지하 ${Math.max(1,r.best)}층이다.`:'들어간 사람 이야기는 많다. 나온 사람 이야기는 적다.'];
 if(wait>0)return go(PLACE,[`물이 다시 차올라 계단이 잠겼다. 젖은 돌 위에 우리 발자국만 남아 있다.`,`물이 빠지려면 ${wait}개월은 기다려야 한다.`],hub);
 if(!adults().length)return go(PLACE,[T[0],'횃불을 들 손이 모자란다. 함께 갈 어른이 있어야 한다.'],hub);
 const most=k=>adults().slice().sort((a,b)=>ef(b,k)-ef(a,k))[0],kids=small(),str=most('str'),wit=most('int');buy=cl(buy,0,Math.min(6,Math.floor(s.gold/PRICE)));
 page(`<h1>${PLACE}</h1>${T.map(t=>`<p>${t}</p>`).join('')}<div class="tr1"><img alt="" src="${icon('torch')}"><div><b>여분 횃불 ${buy}개</b><span>${buy?`금화 ${buy*PRICE}`:'불붙인 것 하나는 노파가 그냥 준다'}</span></div><button data-a="m" aria-label="하나 덜" ${buy?'':'disabled'}>−</button><button data-a="p" aria-label="하나 더" ${buy<6&&s.gold>=(buy+1)*PRICE?'':'disabled'}>＋</button></div>
 <div class="nw"><p>횃불은 걸은 만큼 줄어든다. 돌아 나올 빛도 남겨야 한다.</p><p>자리는 <b>${SLOT}칸</b>. 여분 횃불도 보물도 한 칸씩 차지한다. 지금은 보물 ${SLOT-buy}개를 담을 수 있다.</p></div>
 <h2>누가 길을 여나</h2><div class="ls">${[['좁은 틈',kids.length?`${kids.map(p=>p.n).join(', ')}, 아이만 들어갈 수 있다`:'들어갈 만한 아이가 없다',kids[0]],['막힌 돌문',`힘 ${ef(str,'str')}, ${str.n}`,str],['고대 문자',`지능 ${ef(wit,'int')}, ${wit.n}`,wit]].map(([a,b,p])=>`<div class="hr1" style="grid-template-columns:54px minmax(0,1fr)">${p?face(p):'<i class="nob"></i>'}<div><b>${a}</b><span>${b}</span></div></div>`).join('')}</div>${s.men.some(p=>!p.out&&p.w>=3)?'<p class="hurt">많이 다친 사람이 있다. 아래에는 약방이 없다.</p>':''}`,
 {m:()=>{buy--;mouth()},p:()=>{buy++;mouth()},y:()=>{s.gold-=buy*PRICE;down(buy)},b:hub},{foot:btn('b','돌아선다')+btn('y','들어간다','','yes')});G.redo(mouth)};
const small=()=>G.here().filter(p=>age(p)>=5&&age(p)<=13);
const down=sp=>{const s=S();s.ruins.n++;s.ruins.best=Math.max(1,s.ruins.best);s.ruin={seed:ri(1,1e9),f:1,light:100,sp,load:[],gold:0,up:0,open:{},gone:{},bones:[],seen:'',pos:null,hint:s.ruins.n===1?1:0};if(s.ruins.n===1)note(`${PLACE}의 계단을 내려갔다. 횃불 하나에 모두의 목숨을 걸었다.`,6);save(1);walk('새')};
// ---- walking there
const pack=a=>{let t='';for(let i=0;i<a.length;i+=6){let v=0;for(let k=0;k<6;k++)v|=(a[i+k]?1:0)<<k;t+=String.fromCharCode(48+v)}return t},unpack=t=>{const a=new Uint8Array(575);if(t)for(let i=0;i<575;i++)a[i]=t.charCodeAt(i/6|0)-48>>i%6&1;return a};
const pause=()=>{const a=A();if(!a||RUIN.floor!==FL)return;a.pos=RUIN.pos().map(v=>Math.round(v*50)/50);a.seen=pack(RUIN.seen())};
let need0=0,nt=0,since=0,burnt=0,calm=0,stalks=0,warned=0;
const bar=()=>{const a=A(),n=need0-a.sp*100,L=Math.ceil(a.light),low=total()<need0;return`<div>지하 ${a.f}층</div><div class="fl${low||L<30?' low':''}" aria-label="횃불 ${L}, 돌아가는 데 ${Math.ceil(need0)}"><img alt="" src="${icon('flame')}"><i><b style="width:${L}%"></b>${n>0?`<u style="left:${Math.min(100,n)}%"></u>`:''}</i><em>${L}</em></div><div class="${a.sp?'':'no'}">여분 ${a.sp}</div><div>짐 ${used()}/${SLOT}</div>`};
const tick=()=>{RUIN.bar(bar());const a=A();RUIN.swap(a.sp>0&&a.light<=55)};
const burn=m=>{const a=A();a.light-=m*BURN*(G.FAM.has('ruin')?.86:1);since+=m;burnt+=m;nt-=m;if(nt<=0){nt=.8;need0=cost();tick()}
 if(a.light<=0){if(a.sp>0){swap(1)}else{a.light=0;pause();return out()}}
 if(burnt>8){burnt=0;pause();save()}
 if(!warned&&total()<need0+4){warned=1;RUIN.say('돌아갈 빛이 모자라기 시작했다. 지금 돌아서도 빠듯하다.',1)}else if(warned&&total()>need0+20)warned=0;
 // when the light is low the dark takes heart
 if(a.light<30&&since>20&&stalks<2){since=0;if(RUIN.stalk(ri(1,2)+(a.f>2),900+(a.stk||0))){a.stk=(a.stk||0)+1;stalks++;RUIN.say('불빛이 떨린다. 어둠 속에서 무언가 따라온다.',1)}}};
const swap=auto=>{const a=A();if(!a.sp)return;a.sp--;a.light=100;warned=0;need0=cost();tick();RUIN.say(auto?`횃불이 다 탔다. 새것에 불을 옮겼다. 여분 ${a.sp}개.`:`새 횃불에 불을 붙였다. 여분 ${a.sp}개.`);save()};
const men=()=>G.here().map(p=>({look:look(p),g:G.gi(p),s:G.size(p)}));
const walk=how=>{if(A().f===LAST&&!A().dark){const g=G.KNT.graves();if(g)return g(()=>walk(how))}const s=S(),a=A(),F=floor(),b=babeOf(),P=G.here(),stay=how===undefined&&RUIN.floor===F&&a.live===RUIN.key;if(!a.live||!stay){a.live=RUIN.key=ri(1,1e9)}
 const K=F.feats.find(q=>q.k==='K'),pr=K&&!a.open[K.id]?captive(K):null;const c=cap();
 // the picture of each foe is that of the one who will step up in the fight, in the same order
 const JB=['sword','bow','guard','sword','bow'],PL=[[0,2576],[1872,2576],...[1,2,3,4,5,6,7,8].map(i=>i+1).map(i=>[3744+(i/5|0)*1008,i%5*576])],all=[],who={dead:[],bandit:[]},add=(l,q)=>{const n=all.length,o=PL[n];if(!o)return;all.push([n<2?'w'+(7+n):'n'+n,{cast:l},o]);return[l,o]},turn=k=>{const c={};return j=>CASTS.foe(k,j,c[j]=(c[j]??0)+1)};
 if(F.f===LAST)who.king=add(CASTS.foe('king','boss'));for(const k of['dead','bandit']){const n=k==='dead'?5:Math.min(5,Math.max(0,...F.foes.filter(f=>f.k===k).map(f=>f.n))),t=turn(k);for(let i=0;i<n;i++){const q=add(t(JB[i]));if(q)who[k].push(q)}}
 // whoever sits in the cage is only a shape in rags: who it is comes out when they speak
 if(pr)all.push(['n1',{cast:{i:CASTS.OT.folk+(pr.sex==='f'?3:0),v:'a',hair:look(pr).hair,cloth:'2a2622 3c3630 4e463c 60564a 726858'}},[3744,576]]);
 RUIN.dress(c,men(),b?{look:b.look,g:b.g,on:b.on?P.indexOf(b.on):-1}:null,{all,who});
 if(a.dark)return grope();
 const N=s.news.splice(0).slice(-3);if(a.hint){a.hint=0;N.unshift('<b>횃불</b>은 걸은 만큼 준다. 막대의 <b class="bl">파란 눈금</b>은 입구까지 돌아가는 데 드는 빛이다.',matchMedia('(hover:hover) and (pointer:fine)').matches?'방향키나 WASD로 걷는다. E 살피기, T 횃불, B 돌아가기.':'불빛 안에 들어온 것만 보인다. 누르면 그리로 걸어간다.')}
 if(!stay){since=0;stalks=0;warned=0;nt=0}need0=a.need||0;document.getElementById('ui').innerHTML='';TOWN.leave();MAP.leave();
 RUIN.enter({floor:F,state:a,seen:unpack(a.seen),pos:a.pos,stay,place:how==='새',hud:hud(),bar,cage:[3744,576],light:()=>A()?A().light:0,walk:burn,swap:()=>swap(0),back,use,touch,label,tag,noticed:f=>{if(f.boss)RUIN.say('돌 의자에 앉아 있던 것이 고개를 든다.',1);else if(!f.dark)RUIN.say(f.k==='bandit'?'도굴꾼들이 불빛을 보았다.':'무언가 이쪽을 보았다.',1)},note:N.length?N.map(t=>`<p>${t}</p>`).join(''):''});need0=cost();tick();hudOn(document.getElementById('ruin'));pause();save()};
// a line on the wall over what can be opened, and by whom
const str=f=>16+f*4,wit=f=>14+f*4,most=k=>adults().slice().sort((a,b)=>ef(b,k)-ef(a,k));
const tag=q=>{const f=A().f;if(q.k==='G'){const k=small();return['좁은 틈',k.length?`${J(k[0].n,'이')} 들어갈 수 있다`:'아이만 지나갈 수 있다',k.length?'ok':'no']}
 if(q.k==='O'){const m=most('str'),t=m[0],two=m[1]&&(ef(m[0],'str')+ef(m[1],'str'))*.62>=str(f);return['막힌 돌문',`힘 ${str(f)} · ${t.n} ${ef(t,'str')}`,ef(t,'str')>=str(f)?'ok':two?'mid':'no']}
 if(q.k==='L'){const t=most('int')[0];return['고대 문자',`지능 ${wit(f)} · ${t.n} ${ef(t,'int')}`,ef(t,'int')>=wit(f)?'ok':'no']}
 if(q.k==='A')return['제단','그릇이 아직 따뜻하다','red'];return['갇힌 사람','“거기 누구요?”','ok']};
const label=q=>({C:'상자를 연다',G:'좁은 틈을 살핀다',O:'돌문을 살핀다',L:'글자를 살핀다',A:'제단을 살핀다',K:'말을 건다',S:'아래를 내려다본다',U:'밖으로 나간다'})[q.k];
const done1=q=>{A().open[q.id]=1},again=()=>{RUIN.load(floor(),A());hub()};
const use=q=>{pause();({C:chest,G:gap,O:door,L:letters,A:altar,K:cage,S:stairs,U:back})[q.k](q)};
// ---- what is found. Small things are told in passing; only a full pack stops the walk
const said=(t,q)=>{if(q){done1(q);RUIN.load(floor(),A())}need0=cost();tick();RUIN.say(t);pause();save()};
const line=(src,b,t)=>`<div class="fd"><img alt="" src="${src}"><p><b>${b}</b><br>${t}</p></div>`;
const chest=q=>{const a=A(),f=a.f,x=a.box&&a.box.id===q.id?a.box:a.box={id:q.id,...fill(f,q.v||1)};
 if(x.g){a.gold+=x.g;a.box=null;return said(line(G.ICON.gold,`금화 ${x.g}`,any(['썩은 자루에서 쏟아졌다.','누군가 세다 만 돈이다.','봉헌함 바닥에 붙어 있었다.'])),q)}
 if(x.it){const it=x.it;S().bag.push(it);a.box=null;if(x.r){a.box={id:q.id,r:x.r};S().news.push(`상자 안에 <b>${esc(IT.name(it))}</b>도 있었다. ${IT.does(it)}`);return chest(q)}return said(line(IT.icon(IT.C[it.k].i),esc(IT.name(it)),IT.does(it)+' 가방에 넣었다.'),q)}
 if(x.t){if(room()<1)return full(q,{torch:1});a.sp++;a.box=null;return said(line(icon('torch'),'마른 횃불 하나','앞서 온 사람의 것이다. 쓸 일이 없었던 모양이다.'),q)}
 if(room()<1)return full(q,x.r);a.load.push(x.r);a.box=null;const l=S().news.splice(0);said(line(ri1(x.r),rn(x.r),`금화 ${x.r.v}쯤 받을 수 있다. 짐 ${used()}/${SLOT}.`)+l.map(t=>`<p>${t}</p>`).join(''),q)};
const fill=(f,v)=>{if(v>2)return{it:S().ruins.king>1?prize(6):prize(8,1),r:relic(5,1.5)};if(v>1){return hit(.45)?{it:prize(f+2),r:relic(Math.min(5,f+1),.95)}:{r:relic(Math.min(5,f+1),1.15)}}const c=R();return c<.58?{r:relic(f)}:c<.76?{g:ri(5,10)+f*ri(3,6)}:c<.90?{t:1}:{it:prize(f+1)}};
const drops=()=>{const a=A(),m={};a.load.forEach((r,i)=>{const k=rn(r)+r.v;if(!m[k])m[k]=i});return Object.values(m).sort((x,y)=>a.load[x].v-a.load[y].v)};
const full=(q,x)=>{const a=A();if(!x.torch&&!a.sp&&a.load.every(r=>r.v>=x.v)){pause();save();if(!RUIN.walking)hub();return RUIN.say(line(ri1(x),rn(x),`넣을 자리가 없다. 금화 ${x.v}쯤이라, 지금 가진 것이 더 낫다.`))}const take=()=>{if(x.torch)a.sp++;else a.load.push(x);a.box=null;done1(q);save();again()};
 tell('손이 모자란다',[x.torch?'마른 횃불이 하나 있다. 그런데 넣을 자리가 없다.':`<b>${rn(x)}</b>, 금화 ${x.v}쯤 된다. 그런데 넣을 자리가 없다.`,'무엇을 두고 갈까.'],drops().slice(0,x.torch?2:3).filter(i=>x.torch||a.load[i].v<x.v).map(i=>btn('d:'+i,`${J(rn(a.load[i]),'을')} 두고 간다`,`금화 ${a.load[i].v}`)).join('')+(a.sp&&!x.torch?btn('t','여분 횃불을 하나 버린다',`남는 여분 ${a.sp-1}개`):'')+btn('n','그대로 둔다','나중에 다시 열 수 있다','go'),
 {d:i=>{a.load.splice(+i,1);take()},t:()=>{a.sp--;take()},n:hub})};
// a child's way
const gap=q=>{const k=small().slice(0,3),f=A().f;if(!k.length)return go('좁은 틈',['어른의 어깨는 들어가지 않는다. 안쪽에서 바람 소리가 난다.','아이가 있다면 들어갈 수 있을 것이다.'],hub);
 tell('좁은 틈',['어른의 어깨는 들어가지 않는다. 안쪽 바닥에 무언가 반짝인다.',k[0].rel>=55?`“제가 들어가 볼게요.” ${J(k[0].n,'이')} 벌써 신발 끈을 고쳐 맨다.`:`${J(k[0].n,'은')} 틈을 보다가, 당신을 본다.`],k.map(p=>btn('k:'+p.id,`${J(p.n,'을')} 들여보낸다`,`${age(p)}살 · ${p.w?'다친 몸이다':'겁나도 말은 안 한다'}`,k.length===1?'go':'')).join('')+btn('n','그만둔다'),{n:hub,k:i=>{const p=by(+i),c=R();done1(q);learn(p,8+f*4);p.est=cl(p.est+4,0,100);
  if(c<.60){const r=relic(Math.min(5,f+1),.9);if(room()<1){A().open[q.id]=0;A().box={id:q.id};return full(q,r)}A().load.push(r);save();return go('먼지투성이',[`${J(p.n,'이')} 거미줄을 뒤집어쓰고 나왔다. 두 손에 <b>${rn(r)}</b>${J(rn(r),'을').slice(rn(r).length)} 들고 있다.`,`금화 ${r.v}쯤 된다. 아이는 그보다 칭찬을 기다린다.`],again)}
  if(c<.80){RUIN.reveal();pause();save();return go('안에서 본 것',[`${J(p.n,'은')} 벽 틈으로 이 층을 한 바퀴 돌고 나왔다.`,'바닥에 숯으로 길을 그려 준다. <b>이 층의 지도가 채워졌다.</b>'],again)}
  if(c<.93){A().gold+=12+f*6;save();return go('주머니 가득',[`${J(p.n,'이')} 양쪽 주머니를 뒤집어 보인다. 금화가 ${12+f*6}개나 들어 있다.`,'한 개는 자기가 가져도 되냐고 묻는다.'],again)}
  p.w=Math.min(5,p.w+1);p.est=cl(p.est-9,0,100);const m=by(p.mentor);save();go('짧은 비명',[`${J(p.n,'이')} 울면서 기어 나왔다. 팔에 이빨 자국이 있다. 부상 ${p.w}.`,m?`${J(m.n,'은')} 아무 말 없이 당신을 보았다.`:'무엇이었는지는 끝내 말하지 않는다.'],again)}})};
// a strong back, or two
const door=q=>{const f=A().f,n=str(f),m=most('str'),a=m[0],b=m[1],ok=ef(a,'str')>=n,two=b&&(ef(a,'str')+ef(b,'str'))*.62>=n;
 const inn=(ps)=>{done1(q);RUIN.load(floor(),A());const w=RUIN.rouse(9);save();go('돌문 너머',[...ps,w?'돌이 갈리는 소리가 멀리까지 울렸다. 어둠 속에서 무언가 고개를 든다.':'안쪽의 공기는 오래되었다. 횃불이 잠깐 파랗게 탄다.'],again)};
 tell('막힌 돌문',[any(['문은 잠긴 것이 아니라 내려앉은 것이다.','문틈으로 금빛이 새어 나온다. 횃불이 비친 것뿐일지도 모른다.']),ok?`${J(a.n,'이')} 문에 어깨를 대 보고 고개를 끄덕인다.`:two?`${a.n} 혼자서는 꿈쩍도 하지 않는다. 둘이라면 될 것 같다.`:`${J(a.n,'이')} 밀어 보지만 먼지만 떨어진다. 힘이 ${nj(n,'은')} 되어야 한다.`],
 (ok?btn('a',`${J(a.n,'이')} 민다`,`힘 ${ef(a,'str')} / ${n}`,'go'):two?btn('b',`${J(a.n,'과')} ${J(b.n,'이')} 함께 민다`,'한 사람이 다칠 수 있다','go'):'')+btn('n',ok||two?'그만둔다':'돌아선다','',ok||two?'':'go'),
 {a:()=>{learn(a,10);inn([`${J(a.n,'이')} 밀자 문이 소리를 내며 물러났다.`])},b:()=>{const x=hit(.4)?any([a,b]):null;if(x)x.w=Math.min(5,x.w+1);G.bump(a,b,6);inn([`${J(a.n,'과')} ${J(b.n,'이')} 숨을 맞추어 밀었다. 문이 물러났다.`,...(x?[`<span class="hurt">${J(x.n,'이')} 손을 찧었다. 부상 ${x.w}.</span>`]:[])])},n:hub})};
// what the walls say. It is one story, a piece at a time, whichever floor it is read on
const LORE=['“이 신전은 왕을 위해 지은 것이 아니다. 왕이 잊히기를 바란 자들이 지었다.”','“왕은 백 년을 살았다. 백한 번째 해에, 사람들은 왕의 이름을 돌에서 지웠다.”','“이름을 지우자 왕은 죽지 못했다. 부를 이름이 없으면 묻을 수도 없다.”','“신관들은 왕을 가장 낮은 방에 앉히고, 계단마다 물을 채웠다.”','“물이 빠지는 해가 있다. 그해에는 아무도 옛 노래를 부르지 말 것.”','“왕은 자신의 소문을 먹고 산다. 이 글을 읽는 자여, 너도 한 숟갈을 먹였다.”','“다섯 광장에 세운 석상은 모두 다른 얼굴이다. 다섯 다 왕이다.”','“왕이 묻거든 이름을 말하지 말 것. 왕은 이름을 모으고 있다.”','마지막 벽에는 글자 대신 손자국이 있다. 당신의 손과 크기가 같다.'];
const letters=q=>{const f=A().f,n=wit(f),p=most('int')[0],v=ef(p,'int'),r=S().ruins;if(v<n)return go('고대 문자',[`${J(p.n,'이')} 글자를 손끝으로 더듬는다. “아는 글자가 셋 중 하나쯤입니다.”`,`지능이 ${nj(n,'은')} 되어야 읽을 수 있다. 지금 ${p.n}의 지능은 ${v}.`],hub);
 done1(q);learn(p,8+f*3);RUIN.reveal();pause();const t=LORE[Math.min(r.read,LORE.length-1)];r.read++;if(r.read===LORE.length)note('신전의 벽에 적힌 이야기를 끝까지 읽었다. 마지막 벽에는 글자가 없었다.',9);save();
 go('고대 문자',[`${J(p.n,'이')} 한 글자씩 읽어 내려간다.`,`<i class="lr">${t}</i>`,'글 끝에 이 층의 그림이 새겨져 있다. <b>지도가 채워졌다.</b>'],again)};
// the bowl
const altar=q=>{const a=A(),f=a.f,L=adults();tell('제단',['그릇 바닥에 마른 피가 겹겹이 앉아 있다. 가장 위의 것은 아직 붉다.',any(['그릇을 들여다보자 횃불이 그쪽으로 기운다.','누군가 뒤에서 숨을 들이쉰 것 같다. 돌아보면 모두 앞을 보고 있다.'])],
 btn('b','피를 바친다','한 사람이 다치고, 횃불이 새것처럼 타오른다')+btn('t','그릇을 챙긴다','값나가는 물건이다. 이 층의 것들이 깨어난다')+btn('p','꺼진 초를 바로 세운다','얻는 것은 없다')+btn('n','지나친다','','go'),
 {n:hub,p:()=>{done1(q);care(2);L.forEach(p=>{if(p.evil<50)p.rel=cl(p.rel+2,0,100);p.evil=cl(p.evil-1,0,100)});save();go('초 한 자루',['초를 세우고 그을음을 닦았다. 아무 일도 일어나지 않았다.','돌아서는데 발걸음이 조금 가벼웠다. 건강 +2'],again)},
  t:()=>{done1(q);const r=relic(Math.min(5,f+1),1.2);S().inf=cl(S().inf+2,0,100);L.forEach(p=>{p.evil=cl(p.evil+2,0,100)});RUIN.load(floor(),a);RUIN.rouse(40);if(room()<1){a.open[q.id]=0;a.box={id:q.id};return full(q,r)}a.load.push(r);save();go('그릇을 들자',[`피가 말라붙은 <b>${rn(r)}</b>${J(rn(r),'이').slice(rn(r).length)}었다. 금화 ${r.v}쯤 된다.`.replace(/이었다|가었다/,m=>m[0]==='가'?'였다':'이었다'),'<span class="hurt">층 전체에서 돌 긁는 소리가 났다. 모두 이쪽으로 온다.</span>'],again)},
  b:()=>tell('누구의 피를',['칼은 당신이 쥔다. 사람들은 서로를 보지 않는다.'],L.slice(0,5).map(p=>btn('w:'+p.id,`${p.n}`,`부상 ${p.w} → ${Math.min(5,p.w+1)}${p.evil>=60?' · 피를 보고 웃는다':p.rel>=65?' · 먼저 손을 내민다':''}`)).join('')+btn('n','그만둔다','','go'),{n:hub,w:i=>{const p=by(+i);done1(q);p.w=Math.min(5,p.w+1);p.rel=cl(p.rel-4,0,100);p.evil=cl(p.evil+3,0,100);a.light=100;warned=0;save();go('불이 커진다',[`${p.n}의 피가 그릇 바닥에 닿기도 전에 말랐다.`,'횃불이 소리를 내며 타올랐다. <b>빛이 100으로 찼다.</b>'],again)}})})};
// somebody who came down here before us
const captive=q=>{const a=A();if(!a.pris||a.pris.at!==q.id){const p=mk({age:ri(17,46),est:30,rel:52,evil:hit(.3)?ri(55,80):ri(8,48)});p.w=1;a.pris={at:q.id,p}}return a.pris.p};
const cage=q=>{const a=A(),p=captive(q),bad=p.evil>=55;tell('갇힌 사람',[`철창 안에 ${age(p)}세쯤 된 ${p.sex==='f'?'여자가':'남자가'} 앉아 있다. “횃불이 셋 있었는데. 욕심을 냈지.”`,'자물쇠는 낡았다. 부수려면 불빛 아래서 한참 두드려야 한다.'],btn('y','자물쇠를 부순다',`빛 12가 든다`,'go')+btn('n','두고 간다'),
 {n:()=>{if(!a.shame){a.shame=1;adults().forEach(x=>{if(x.evil<45)x.rel=cl(x.rel-3,0,100)})}go('등 뒤에서',['발소리가 멀어질 때까지, 철창 안에서는 아무 말도 없었다.'],hub)},
  y:()=>{const r=floor();done1(q);a.pris=null;a.light=Math.max(1,a.light-12);S().inf=cl(S().inf-3,0,100);adults().forEach(x=>{if(x.evil<50)x.rel=cl(x.rel+2,0,100)});RUIN.load(r,a);const full1=S().men.length>=5;
   const thanks=()=>{const c=R();if(bad&&c<.5&&a.load.length){const i=a.load.indexOf(a.load.slice().sort((x,y)=>y.v-x.v)[0]),z=a.load.splice(i,1)[0];save();return go('빈 자리',[`“이 은혜는 안 잊겠소.” ${J(p.n,'은')} 어둠 속으로 사라졌다.`,`한참 뒤에야 알았다. <span class="hurt">${J(rn(z),'이')} 없다.</span>`],again)}
     if(c<.55){RUIN.reveal();pause();save();return go('길 안내',[`${J(p.n,'은')} 이 층을 손바닥처럼 안다. 숯으로 길을 그려 주고, 위로 올라갔다.`,'<b>이 층의 지도가 채워졌다.</b>'],again)}
     const g=ri(15,25)+a.f*8;a.gold+=g;S().fame=cl(S().fame+1,0,100);save();go('신발 밑창',[`${J(p.n,'은')} 신발 밑창을 뜯어 금화 ${nj(g,'을')} 꺼냈다. “이런 데 쓰려고 넣어 둔 거요.”`,'위로 올라가는 발소리가 오래 들렸다.'],again)};
   if(full1||hit(.35))return thanks();
   tell(`“${J(p.n,'이라')}고 하오.”`,[`“갈 데도 없고, 빚도 졌고.” ${J(p.n,'은')} 손목을 문지르며 일어선다. 부상 1.`,`${G.who(p)} · Lv ${p.lv} · ${G.mood(p.evil)}`],btn('j','함께 간다','고용비는 없다','go')+btn('n','위로 올려 보낸다'),{j:()=>{S().men.push(p);note(`${PLACE}의 철창에서 ${J(p.n,'을')} 꺼내 주었다. 그날부터 함께 걸었다.`,8);save();again()},n:thanks})}})};
// ---- down, or back
const omen=F=>{const h=k=>F.feats.some(q=>q.k===k),w=most('int')[0],n=F.foes.reduce((t,f)=>t+f.n,0);return F.f===LAST?`${J(w.n,'이')} 귀를 기울인다. “아래에 큰 것이 자고 있습니다. 숨소리가 납니다.”`:h('K')?`${J(w.n,'이')} 손을 든다. “방금, 사람 목소리였습니다.”`:h('A')?'계단 아래에서 비린 냄새가 올라온다. 피는 아니기를 바란다.':F.foes.some(f=>f.k==='bandit')?'아래쪽 벽에 불빛이 스쳤다. 우리 것이 아니다.':n>9?`${J(w.n,'이')} 발소리를 센다. 다 세지 못하고 그만둔다.`:any(['계단 아래에서 찬 바람이 올라온다. 횃불이 한쪽으로 눕는다.','아래는 조용하다. 너무 조용하다.'])};
const haul=()=>{const a=A();return`${a.load.length?`보물 ${a.load.length}개`:'보물 없음'}${a.gold?`, 금화 ${a.gold}`:''}${a.load.length?` · 모두 ${worth()}쯤`:''}`};
const stairs=()=>{const a=A(),F=floor(),N=peek(a.f+1),now=Math.ceil(cost()),then=Math.ceil((a.up+F.len+N.len)*1.3*BURN*(G.FAM.has('ruin')?.86:1)),t=Math.floor(total()),c=n=>t>=n?'gl':'hurt';
 tell('더 깊은 곳',[omen(N),`<span class="sm">남은 빛 <b class="${c(now)}">${t}</b>${a.sp?` (횃불 ${Math.floor(a.light)} + 여분 ${a.sp}개)`:''}<br>여기서 돌아가는 데 <b>${now}</b><br>다음 층 끝까지 다녀오는 데 <b class="${c(then+Math.ceil(N.len*1.3*BURN*(G.FAM.has('ruin')?.86:1)))}">${then+Math.ceil(N.len*1.3*BURN*(G.FAM.has('ruin')?.86:1))}</b></span>`],btn('d','더 내려간다',`지하 ${a.f+1}층 · ${G.risk(LV[a.f+1])}. 보물도 적도 커진다`,'go')+btn('b','여기서 돌아간다',`지금까지 얻은 것: ${haul()}`)+btn('n','이 층을 더 살핀다'),
 {d:()=>{a.up+=F.len;a.f++;Object.assign(a,{open:{},gone:{},bones:[],seen:'',pos:null,pris:null,box:null,shame:0});const r=S().ruins;if(a.f>r.best){r.best=a.f;a.deep=a.f;if(a.f>=3)note(a.f===LAST?`${PLACE}의 가장 낮은 방까지 내려갔다.`:`${PLACE} 지하 ${a.f}층까지 내려갔다.`,a.f===LAST?9:4)}save(1);walk('새')},b:()=>back(),n:hub})};
// how far up the light lasts: the floor on which it goes out, or 0
const dies=()=>{const a=A();let t=total();const here=cost()-(a.up*1.3*BURN*(G.FAM.has('ruin')?.86:1));t-=here;if(t<0)return a.f;for(let f=a.f-1;f>0;f--){t-=peek(f).len*1.3*BURN*(G.FAM.has('ruin')?.86:1);if(t<0)return f}return 0};
const back=()=>{pause();const a=A(),n=Math.ceil(cost()),t=Math.floor(total()),d=dies();
 tell('돌아간다',[a.f===1&&n<4?'등 뒤로 바깥의 빛이 희미하게 내려온다.':`왔던 길을 되짚어 올라간다. 표시해 둔 숯 자국이 아직 남아 있다.`,`<span class="sm">남은 빛 <b class="${d?'hurt':'gl'}">${t}</b> · 입구까지 <b>${n}</b></span>`,...(d?[`<span class="hurt">빛이 모자란다. 지하 ${d}층에서 횃불이 꺼진다.</span> 거기서부터는 벽을 짚고 나가야 한다.`]:[])],btn('y',d?'그래도 올라간다':'밖으로 나간다',haul(),'go')+btn('n','더 둘러본다'),
 {n:hub,y:()=>{if(!d)return leaveIt();a.light=0;a.sp=0;blind(d)}})};
// ---- the light is gone. A: feel your way out, floor by floor; every floor may take something, and many floors may take somebody
const out=()=>{const a=A();blind(a.f,1)};
const blind=(f,here)=>{const a=A();a.dark={f,n:0,u:null};a.light=0;a.sp=0;save(1);tell('빛이 꺼졌다',[here?'횃불이 한 번 크게 흔들리고, 꺼졌다. 누군가 숨을 들이쉬는 소리만 들린다.':`지하 ${f}층에서 마지막 횃불이 손끝까지 타들어 갔다.`,`입구까지 ${f===1?'한 층이 남았다':`${f}개 층이 남았다`}. 벽을 짚고, 서로의 허리띠를 잡고 간다.`],btn('g','벽을 짚고 나아간다','다치거나, 보물을 놓치거나, 누군가를 놓칠 수 있다','go'),{g:grope})};
const grope=()=>{const a=A(),d=a.dark;RUIN.leave();if(d.f<1)return leaveIt(1);RUIN.place(floor(d.f),{open:{},gone:{}},0);
 // drawn once and written down, so that opening the game again does not draw it anew
 if(!d.u){d.u=[R(),R(),R(),R()];save(1)}const[u,v,w,z]=d.u,L=adults(),P=G.here(),pick=(l,x)=>l[Math.min(l.length-1,Math.floor(x*l.length))],T=[],wound=(p,n=1)=>{p.w=Math.min(5,p.w+n);T.push(`<span class="hurt">${any([`${J(p.n,'이')} 무너진 계단을 헛디뎠다.`,`어둠 속에서 무언가 ${J(p.n,'을')} 할퀴고 지나갔다.`,`${J(p.n,'이')} 벽인 줄 알고 짚은 것은 벽이 아니었다.`])} 부상 ${p.w}.</span>`)},lose=()=>{if(a.load.length){const n=Math.ceil(a.load.length/4),X=[];for(let k=0;k<n;k++)X.push(a.load.splice(Math.floor((w*7+k*.37)%1*a.load.length),1)[0]);T.push(`<span class="hurt">자루가 어딘가에 걸려 찢어졌다. ${J(rn(X[0]),'을')}${n>1?` 비롯해 ${n}개를`:''} 잃었다.</span>`)}else if(a.gold>0){const g=Math.ceil(a.gold*.5);a.gold-=g;T.push(`<span class="hurt">금화가 어둠 속으로 굴러갔다. ${nj(g,'을')} 잃었다.</span>`)}else wound(pick(P,v))};
 const deep=d.n;if(u<.22)T.push(any(['벽은 차고 젖어 있다. 아무도 말하지 않았고, 아무 일도 없었다.','누군가 노래를 흥얼거렸다. 모두 그 소리를 따라 걸었다.','발밑에서 무언가 비켜 주는 기척이 났다. 왜 비켜 주었는지는 모른다.']));
 else if(u<.48)wound(pick(P,v));else if(u<.73)lose();else if(u<.85){wound(pick(P,v));lose()}
 else{const p=pick(L,v),q=deep>0&&L.length>1&&z<.38+deep*.09+p.w*.06;if(q){const m=P.find(k=>k.mentor===p.id&&kidp(k));T.push(`<b>뒤에서 허리띠를 잡고 있던 손이 사라졌다.</b> ${J(p.n,'을')} 불렀다. 대답은 한참 아래에서 들렸고, 그다음에는 들리지 않았다.`,...(m?[`${J(m.n,'은')} 혼자 돌아가겠다고 했다. 셋이서 붙들고 올라왔다.`]:[]));note(`${PLACE}의 어둠 속에서 ${J(p.n,'을')} 놓쳤다. 횃불이 하나만 더 있었더라면.`,10);p.how='유적의 어둠 속에서 사라짐';p.down=0;leave(p,'dead')}else wound(p,2)}
 const kid=P.find(p=>kidp(p));if(kid&&u<.22&&hit(.5))T.push(`${J(kid.n,'은')} 당신의 소매를 놓지 않았다.`);
 const f=d.f;d.f--;d.n++;d.u=null;save(1);tell(`어둠 속, 지하 ${f}층`,T,btn('g',d.f?'계속 올라간다':'빛이 보인다',d.f?`지하 ${d.f}층`:'','go'),{g:grope})};
// ---- daylight
const leaveIt=blindly=>{const s=S(),a=A(),v=a.load.reduce((t,r)=>t+r.v,0),n=a.load.length,f=a.f,L=a.load.slice().sort((x,y)=>y.v-x.v);s.gold+=v+a.gold;s.ruin=null;s.ruins.next=window.TRIAL?0:s.m+12;RUIN.leave();WORLD.use('map');
 const boss=a.king,up=Math.max(0,Math.min((boss?s.ruins.king===1?8:1:0)+(f>=4?1:0)+(a.deep?a.deep-1:0),100-s.fame));s.fame+=up;care(-1);adults().forEach(p=>{p.rel=cl(p.rel+2,0,100)});const T=v+a.gold;s.ruins.top=Math.max(s.ruins.top||0,T);if(T>=250&&!s.ruins.rich){s.ruins.rich=1;note(`신전에서 금화 ${T}어치를 지고 나왔다. 그 겨울에는 아무도 굶지 않았다.`,6)}if(blindly)note('횃불이 꺼진 신전에서 벽을 짚고 걸어 나왔다.',6);fk='';save(1);
 go(blindly?'손끝의 빛':'햇빛',[blindly?'손등이 따뜻해진 뒤에야 밖인 줄 알았다. 모두 한동안 눈을 뜨지 못했다.':any(['계단 끝에서 하늘이 네모나게 보였다. 모두 말없이 그쪽으로 걸었다.','밖은 아침이었다. 들어간 날의 아침인지는 알 수 없었다.']),n?'천막의 고물상이 돋보기를 들고 기다리고 있다. 전부 사겠다고 한다.':'고물상은 빈손을 보고 돋보기를 도로 넣었다.',`<div class="rw"><b><img alt="" src="${G.ICON.gold}">금화 +${T}</b>${up?`<b><img alt="" src="${G.ICON.fame}">명성 +${up}</b>`:''}</div>`,...(n?[`<div class="ul rl">${L.map(r=>`<p><img alt="" src="${ri1(r)}">${rn(r)} <em>${r.v}</em></p>`).join('')}${a.gold?`<p><img alt="" src="${G.ICON.gold}">주운 금화 <em>${a.gold}</em></p>`:''}</div>`]:[]),window.TRIAL?'물이 차오르다 말았다. 시험판에서는 바로 다시 들어갈 수 있다.':'물이 다시 차오른다. 다음에 들어갈 수 있는 것은 1년 뒤다.'],()=>{G.RO.days(ri(4,7));if(!s.over)next()})};
// ---- those who live there
const LV=[0,.6,1.9,3.3,4.9,6.6],touch=f=>{pause();const a=A(),l=LV[a.f]+(f.boss?2.2:0)+(a.light<30?1:a.light<60?.45:0)+(f.dark?-.6:0),k=f.k,foes=f.boss?['sword','guard','bow','boss']:['sword','bow','guard','sword','bow'].slice(0,Math.max(1,f.n));a.need=need0;
 const c={l:Math.max(.3,l),kind:k,foes,ruin:1,lit:a.light<30?.5:a.light<60?.75:1,id:f.id,at:[RUIN.ci(f.x),RUIN.cj(f.z)],boss:f.boss,place:PLACE,name:f.boss?'이름 없는 왕':k==='bandit'?'도굴꾼':a.light<30?'어둠 속의 것들':'신전의 망자',pay:0,mo:0,pw:f.boss?1:.74+.05*foes.length};save();G.fight(c)};
const title=c=>`${c.name}`;
const done=(c,r)=>{const a=A(),s=S(),L=[];if(r.won){a.gone[c.id]=1;a.bones=[...a.bones,c.at].slice(-8);const ups=s.men.filter(p=>!p.out).map(p=>learn(p,Math.round((4+c.l*1.6+(c.boss?25:0))*(p.down?.55:1)))).filter(Boolean);toll(-.12,L);if(c.boss){a.king=1;const k=s.ruins.king=(s.ruins.king||0)+1;if(k===1)note('신전의 가장 낮은 방에서, 이름 없는 왕을 다시 앉혔다.',10);s.men.forEach(p=>{if(!p.out)p.est=cl(p.est+(k===1?10:4),0,100)})}
  let t='';const x=R();if(c.kind==='bandit'&&x<.6&&room()>0){a.sp++;t='도굴꾼들의 횃불 하나를 챙겼다.'}else if(x<.35){const g=ri(3,7)+a.f*2;a.gold+=g;t=`뼈 사이에서 금화 ${nj(g,'을')} 주웠다.`}else if(c.kind==='bandit'){const g=ri(6,12)+a.f*4;a.gold+=g;t=`그들의 자루에 금화 ${nj(g,'이')} 있었다.`}
  s.war=null;save();return go(c.boss?'왕이 앉는다':'다시 조용해졌다',[c.boss?'왕은 넘어지지 않았다. 의자로 돌아가 앉더니, 눈을 감았다. 의자 뒤에 상자가 하나 있다.':any(['뼈가 흩어지는 소리가 멈추자, 횃불 타는 소리만 남았다.','칼을 닦을 새도 없다. 불은 계속 탄다.','아무도 이겼다고 말하지 않았다. 아직 안이니까.']),...(t?[t]:[]),...(L.length?L:['아무도 쓰러지지 않았다.']),...(ups.length?[`<div class="ul">${ups.map(u=>`<p>${u}</p>`).join('')}</div>`]:[])])}
 toll(.03,L);a.light-=15;a.pos=null;if(a.light<=0){if(a.sp>0){a.sp--;a.light=100}else a.light=0}s.war=null;save();
 go('계단까지 달렸다',['올라오는 계단 앞에 와서야 멈췄다. 뒤쫓는 소리는 없다. 아직은.',a.light?`달리는 동안 횃불이 많이 탔다. 빛 ${Math.floor(a.light)}.`:'달리는 동안 횃불이 꺼졌다.',...L],()=>{if(!a.light)return out();RUIN.key=0;next()})};
// everyone is down: whoever comes for them, the treasure stays below
const fallen=()=>{const s=S(),a=A();if(!a)return;s.ruin=null;s.ruins.next=window.TRIAL?0:s.m+12;fk='';RUIN.leave()};
return{know,mouth,walk,pause,done,fallen,title,PLACE,cost,total,worth,relic,rn,LAST,SLOT,BURN,down,back,blind,grope,floor,dies,leaveIt,touch,refresh(){tick();RUIN.retag()},get here(){return!!A()}}};
