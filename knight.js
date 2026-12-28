// The knight who does not grow old. Once in some fifteen years he comes down to one town, and the oldest man in every inn has seen the same face there as his grandfather did. Nobody has seen a face.
// What is told of him is bigger than he is, and it can be seen: every truth that is not known stands beside him as a shadow, and a shadow cannot be cut down for good. There are five truths. They go from
// parent to child, so that a family may need more than one life for them. Three old people have met him and lived; a rumour says where they were seen, and by then they may have left.
// Everything is kept in S.kn: nx the month of his next coming, to the town the rumours name, at where he stands now, sh the towns that are shut, tr the truths, lg the three old names, who is under the helm.
window.KNIGHT=G=>{const{J,R,ri,any,hit,cl,btn,tell,go,note,crew,adults,me,care,hub,save,esc,kage,bat,forge,IT}=G,S=()=>G.S,K=()=>G.S&&G.S.kn;
const NAME='늙지 않는 기사',TOWNS=['port','farm','north','castle'],city=t=>G.RO.city(t),PA=x=>x==='f'?'어머니':'아버지',GP=x=>x==='f'?'할머니':'할아버지',yr=b=>Math.floor((S().m-b)/12),HOW=['없다','하나','둘','셋','넷','다섯'];
const TRUE=['그는 언제나 한 사람을 살려 보낸다','칼을 왼손으로 바꾼 해가 있었다','투구는 하나인데, 무덤은 여섯이다','갑옷은 그대로인데, 키가 한 뼘 줄었다','그를 벤 사람이 다음 기사가 된다'];
// ---- the three who have met him. tr: what each of them knows; w: what they carry; say: where they were seen; hi: the first words; cup: over a glass; fire: at night, once they have come along; end: what is found when they are gone
const LEG=[
 {n:'볼프',t:'창을 내려놓은',sex:'m',job:'sword',age:71,tr:1,w:['s4','늙은 이빨','first'],a:'a2',
  say:c=>`“창을 내려놓은 볼프? 아직 살아 있대. ${c}에서 봤다는 사람이 있어.”`,
  hi:['“늙지 않는 기사? 마흔 해 전에 봤지. 어제 본 사람이 같은 얼굴이라더군.”'],
  cup:['“나는 창잡이야. 상대를 보면 어느 손으로 쥐는지부터 본다.” 볼프가 왼손을 들어 보였다.','“오른손이던 해가 있었고, 왼손이던 해가 있었어. 사람은 그렇게 안 바뀌어.”'],
  fire:['불이 다 꺼져 갈 때쯤 볼프가 입을 열었다. “그놈, 처음 봤을 때는 오른손잡이였어.”','“열몇 해 뒤에 다시 봤지. 왼손이더군. 다들 내가 취했다고 했네. 취하긴 했지.”'],
  end:['볼프의 창자루 안쪽에 칼로 새긴 글씨가 있었다.','‘오른손. 왼손. 다시 오른손.’ 옆에는 해마다 적은 날짜가 있었다.'],
  miss:'여관 주인이 벽을 가리켰다. 창이 걸려 있던 자리만 하얗다.',bye:'아침에 볼프는 없었다. 술값이 두 배로 놓여 있었다.',meet:'볼프가 창을 고쳐 쥐었다. “이번에는 왼손이군.”',off:'볼프는 얼굴보다 왼손을 먼저 보았다. 굳은살이 거기 있었다.',brk:'볼프는 창끝으로 조각을 하나 뒤집어 보았다. “이만한 것한테 마흔 해를 졌군.”',join:'“창이 아직 들리나 보자.” 볼프가 벽에서 창을 내렸다. 먼지가 한 움큼 떨어졌다.'},
 {n:'이졸데',t:'활을 걸어 둔',sex:'f',job:'bow',age:68,tr:3,w:['b2','이백 걸음','first'],a:'a5',
  say:c=>`“${c}에 외눈 할머니가 하나 왔는데, 활을 벽에 걸어 놓고 한 번도 안 내린대. 이졸데라던가.”`,
  hi:['“그 기사 말이지. 이백 걸음 밖에서 이마를 노렸어. 빗나간 적이 없는데, 화살이 투구 위로 지나갔지.”'],
  cup:['“사흘을 생각했어. 내 눈이 틀렸나 하고.” 이졸데가 안대를 고쳐 맸다.','“눈은 맞았어. 그 사람이 한 뼘 작아져 있었던 거야. 갑옷은 똑같은데.”'],
  fire:['이졸데가 화살 두 개를 나란히 세웠다. 하나가 한 뼘 길다. “열두 해 전의 그, 그리고 그다음의 그.”','“갑옷은 긁힌 자국까지 같았어. 줄어든 건 안에 든 사람이지.”'],
  end:['이졸데의 활집 바닥에서 종이 두 장이 나왔다. 같은 기사를 그리고 키를 재어 둔 그림이었다.','겹쳐서 불빛에 비추어 보았다. 뒤의 것이 한 뼘 작았다.'],
  miss:'과녁 한가운데에 화살이 꽂혀 있고, 그 화살을 쪼갠 화살이 하나 더 꽂혀 있었다.',bye:'아침에 이졸데는 없었다. 과녁은 그대로 두고 갔다.',meet:'이졸데가 한쪽 눈을 가늘게 떴다. “이번 사람은 어깨가 좁네.”',off:'이졸데가 눈으로 키를 재었다. “역시. 한 뼘이야.”',brk:'이졸데는 그날 밤 활을 다시 벽에 걸었다. 이번에는 웃으면서 걸었다.',join:'“한쪽 눈으로도 너희 둘보다는 잘 봐.” 이졸데가 활을 내려 시위를 새로 맸다.'},
 {n:'오르반',t:'이름을 지운',sex:'m',job:'guard',age:74,tr:4,w:['g3','지운 이름','cut'],a:'a3',
  say:c=>`“${c}에 방패만 들고 다니는 노인이 있대. 이름을 물으면 대답을 안 한다더군. 누구는 오르반이라고 하고.”`,
  hi:['구석에 기대 놓은 방패는 문장이 칼로 긁혀 있다. “칼은 안 들어. 방패만 든다. 이유는 묻지 말게.”'],
  cup:['오르반은 잔에 손도 대지 않았다. 검은 장갑을 벗자, 손목에 쇠에 쓸린 자국이 둥글게 남아 있었다.','“그를 벤 사람이 다음 기사가 되네. 내가 일곱 해 동안 그 안에 있었어.”'],
  fire:['오르반은 불 쪽으로 손을 뻗었다가, 장갑을 도로 꼈다. “이 장갑은 거기서 가져온 걸세.”','“앞사람을 베고 투구를 주웠지. 맞더군. 벗는 데 일곱 해가 걸렸고, 나를 벗긴 사람은 아직 그 안에 있어.”'],
  end:['오르반의 방패 안쪽에 이름이 일곱 개 새겨져 있었다. 여섯은 지워졌고, 마지막 것이 그의 이름이었다.','그 밑에 작게 적혀 있다. ‘벤 사람이 쓴다.’'],
  miss:'구석 자리 바닥에 방패를 세워 둔 자국만 둥글게 남아 있었다.',bye:'아침에 오르반은 없었다. 의자는 벽 쪽으로 돌려져 있었다.',meet:'오르반은 그를 똑바로 보지 않았다. “저 안은 덥네. 여름에도, 겨울에도.”',off:'오르반이 제 망토를 벗어 그의 어깨에 둘렀다. “벗고 나면 춥네. 처음 몇 해는.”',brk:'오르반은 장갑을 벗어 부서진 조각 위에 올려놓았다. 그리고 처음으로 술을 마셨다.',join:'“앞에 서는 건 할 줄 아네.” 오르반이 방패를 들었다. 용병들이 저도 모르게 그 뒤로 섰다.'}];
// ---- how strong he is, and with how many shadows. AS: the same for every band, whatever its age. MIGHT: what a band has to be worth for an even fight, by the number of truths it knows (tests/knight.js measures it)
const AS={boss:[1400,42],shade:[155,17.5]},MIGHT=[2.55,2.35,2.19,2,1.82,1.63];
const knows=i=>!!(K()&&K().tr[i]),count=()=>K()?K().tr.filter(Boolean).length:0,odds=()=>G.rank(G.power()/194.6/MIGHT[count()]),off=()=>!K()||G.GD.on()||!!S().trial;
const BLACK={cast:{i:CASTS.OT.knight,v:'a'}},SHADE={cast:{i:CASTS.OT.knight,v:'a',shade:1}},foes=()=>['boss',...Array(5-count()).fill('shade')],chief=()=>({n:NAME,sex:'m',look:BLACK});
// a truth is written down once, with the name of whoever learned it
const learn=(i,how)=>{const s=S(),k=K();if(k.tr[i])return'';k.tr[i]={n:s.name,g:s.gen||1,a:me(),how};if(!k.told)k.told=1;note(`${NAME}의 진실을 하나 알았다. ${TRUE[i]}.`,6);const n=5-count();return`<p class="tr5"><b>진실 ${count()} / 5</b>${TRUE[i]}.<small>${n?`그의 그림자가 하나 줄었다. 이제 ${HOW[n]} 남았다.`:'이제 그의 곁에 그림자는 없다.'}</small></p>`};
// ---- beginnings and ends
const past=()=>{const o=G.old();return o&&o.kn||null};
const ready=()=>{const s=S();if(s.kn)return;const b=s.o||0,w=past(),first=Math.max(b+ri(33,38)*12,s.m+ri(52,84));
 s.kn={n:0,nx:first,to:null,at:null,told:0,fst:0,tr:[0,0,0,0,0],sh:{},saw:{},q:[],over:null,win:null,who:null,lost:0,lg:LEG.map((_,i)=>({s:0,p:.5,nx:i===0?Math.max(b+ri(25,29)*12,s.m+ri(5,14)):i===1?Math.max(b+ri(36,41)*12,s.m+ri(90,130)):0}))};
 if(w&&w.w)s.kn.who={n:w.n,sex:w.sex,c:w.c||{hair:0,cloth:3,cape:4},b:first-(w.a+ri(4,8))*12};if(w&&w.b)s.kn.mend=w.n};
// what a family that has come to its end leaves to whoever begins anew
const carry=()=>{const k=K();if(!k)return past();if(k.over)return{b:1,n:k.over.n};if(k.who)return{w:1,n:k.who.n,sex:k.who.sex,c:k.who.c,a:cl(yr(k.who.b),30,70)};return k.mend?{b:1,n:k.mend}:null};
// somebody of the same name goes on. up: a generation was left out; T: how the life before ended
const heir=(T,up)=>{const s=S(),k=K();if(!k)return;const w=k.who;if(w&&w.kin)w.rel=T.worn?(up?GP:PA)(w.sex):w.rel===PA(w.sex)?GP(w.sex):'조상';if(k.at){k.sh[k.at.t]=s.m+ri(24,36);k.nx=s.m+ri(12,16)*12}
 k.at=k.to=k.win=null;k.q=[];for(const t in k.sh)if(s.m>=k.sh[t])delete k.sh[t];if(!k.over&&k.nx<s.m+16)k.nx=s.m+ri(28,64);   // he came and went while nobody of that name was on the road
 for(const l of k.lg){if(l.s===1)l.s=0;if(l.s===0&&l.nx&&l.nx<s.m+8)l.nx=s.m+ri(8,30)}};
// ---- the towns
const months=n=>`${Math.max(1,n)}개월`,shut=t=>{const k=K();return k&&k.sh[t]>S().m?k.sh[t]-S().m:0},here=t=>{const k=K();return!!(k&&!off()&&k.at&&k.at.t===t)},busy=t=>{const k=K();return!!k&&(k.sh[t]>0||k.to===t||!!k.at&&k.at.t===t||k.lg.some(l=>l.s===1&&l.t===t))},grim=t=>here(t)?1:shut(t)?.55:0;
const where=()=>{const s=S(),k=K(),f=TOWNS.filter(t=>!(s.inv&&s.inv.town===t)&&!k.sh[t]),c=f.filter(t=>t!==k.last&&!k.lg.some(l=>l.s===1&&l.t===t)),d=c.length?c:f.length?f:TOWNS,b=d.filter(t=>s.been&&s.been[t]);return any(b.length?b:d)};
// he has been there: the town shuts its gates for some three years, and whoever stood in it stands outside now
const fall=how=>{const s=S(),k=K(),t=k.at.t;k.at=null;k.last=t;k.sh[t]=s.m+ri(32,40);delete k.saw[t];k.nx=s.m+ri(13,17)*12;if(s.offs)delete s.offs[t];if(s.loc===t&&!s.map){const[x,y]=MAP.D.gate[t];s.map={x,y};s.goal=null;s.at='';TOWN.last='gate'}
 if(how==='late'){s.news.push(`<b>${J(city(t),'이')} 문을 닫았다.</b> ${NAME}가 다녀갔다. 다시 열리려면 몇 해가 걸린다고 한다.`);note(`${NAME}가 ${J(city(t),'을')} 베고 떠났다. 나는 가지 않았다.`,5)}};
// ---- the years
const years=()=>{const s=S(),k=K();if(off()||s.over)return;
 for(const t in k.sh)if(s.m>=k.sh[t]){delete k.sh[t];delete k.saw[t];s.news.push(any([`<b>${J(city(t),'이')} 다시 문을 열었다.</b> 벽은 아래위로 색이 다르다고 한다.`,`<b>${J(city(t),'이')} 다시 문을 열었다.</b> 첫날 가장 많이 팔린 것은 자물쇠라고 한다.`]))}
 withUs();if(k.over||k.win)return;
 if(k.at){if(s.m>k.at.till)fall('late')}
 else if(k.to){if(s.m>=k.nx){k.at={t:k.to,till:s.m+10};k.to=null;k.n++;if(s.map||s.loc!==k.at.t){k.q=k.q.filter(q=>q!=='first'&&q!=='come');k.q.push('come');if(s.map)s.news.push(`<b>${NAME}가 ${city(k.at.t)}에 섰다.</b> 지도에 표시해 두었다. ${months(10)} 안에 가지 않으면 그 도시는 문을 닫는다.`)}}}
 else if(s.m>=k.nx-20){k.to=where();k.nx=Math.max(k.nx,s.m+9);if(!k.fst)k.q.push('first');else s.news.push(`<b>소문</b> “${NAME}가 또 내려온대. 이번엔 ${city(k.to)} 쪽이라던데.”`)}
 names()};
// one old name at a time goes round. The third is only spoken of once the others have been heard, or three truths are known
const names=()=>{const s=S(),k=K(),n=k.lg.findIndex(l=>l.s===1);if(n>=0){if(s.m>k.lg[n].till){missed(n);s.news.push(`${J(LEG[n].n,'이')} ${J(city(k.lg[n].t),'을')} 떠났다고 한다. 어디로 갔는지는 말이 다 다르다.`)}return}
 const i=k.lg.findIndex((l,i)=>{if(l.s)return false;if(i===2){if(!(count()>=3||k.lg[0].s>1&&k.lg[1].s>1))return false;if(!l.nx)l.nx=s.m+ri(14,40)}return s.m>=l.nx});if(i<0)return;const l=k.lg[i],c=['home',...TOWNS].filter(t=>!busy(t)&&!(t===s.loc&&!s.map)&&!(s.inv&&s.inv.town===t)),b=c.filter(t=>s.been&&s.been[t]),t=any(b.length?b:c);if(!t)return;
 Object.assign(l,{s:1,t,till:s.m+ri(13,17),u:R(),f:l.f||s.m});s.news.push(`<b>소문</b> ${LEG[i].say(city(t))} ${NAME}와 싸우고 살아남은 사람이라고 한다. 지도에 표시해 두었다.`)};
const missed=i=>{const l=K().lg[i];l.s=0;l.p=Math.min(1,l.p+.25);l.miss=(l.miss||0)+1;l.nx=S().m+ri(14,28)};
// whoever came along tells it some night. If they are gone before that, it is found among what they left
const mate=i=>crew().find(p=>p.leg===i),with1=k=>{const i=[2,1,0].find(i=>mate(i)&&knows(LEG[i].tr));return i===undefined?'':LEG[i][k]},withUs=()=>{const s=S(),k=K();k.lg.forEach((l,i)=>{if(l.s!==2)return;const p=mate(i),q=(p?'tell:':'last:')+i;if(!p)l.s=3;if(knows(LEG[i].tr)||k.q.includes(q))return;if(!p||s.m-l.m>=6||p.fights>=2){k.q=k.q.filter(x=>x!=='tell:'+i);k.q.push(q)}})};
// ---- what waits until the captain stands in a street. Something that has been asked stays first in the line until it is answered
const play=()=>{const s=S(),k=K();if(off()||s.over)return null;withUs();if(k.win)return unmask;if(k.over)k.q=k.q.filter(q=>q!=='first'&&q!=='come');if(k.at&&k.at.t===s.loc)return gate;if(shut(s.loc)&&!k.saw[s.loc])return ashes;const i=k.over?-1:k.lg.findIndex(l=>l.s===1&&l.t===s.loc);if(i>=0)return()=>legend(i);
 while(k.q.length){const[q,n]=k.q[0].split(':'),f={first:!k.fst?first:null,come:k.at?come:null,tell:()=>night(+n),last:()=>left(+n)}[q];if(f)return f;k.q.shift()}return null};
const done1=(f=hub)=>()=>{K().q.shift();save();f()};
// ---- pictures
const SL=k=>k?[(k-1)%2*1872,848+((k-1)>>1)*576]:[1872,0],men=n=>S().men.filter(p=>!p.out).slice(0,n).map((p,i)=>({look:G.look(p),g:G.gi(p),s:G.size(p),o:SL(2+i),key:2+i}));
const SHD=[[2.35,4.75,-.7],[.3,4.55,-.5],[2.75,5.95,-.9],[1.35,3.95,-.6],[3.25,4.45,-.8]],OURS=[[-1.85,5.2,1.1],[-2.1,6.25,1.5],[-1.0,4.7,.9],[-2.65,5.65,1.2]];
const scene=(t,n,who=BLACK,o={})=>{const M=men(4);G.FAM.show({city:t,empty:1,grim:1,at:[-1.0,5.9,1.5],party:[{look:who,g:0,s:who===BLACK?1.2:1.04,o:SL(0)},...SHD.slice(0,n).map(()=>({look:SHADE,g:0,s:1.1,o:SL(1),key:1})),...M],spots:[[1.2,5.45,-.75],...SHD.slice(0,n),...OURS.slice(0,M.length)],z:n>1?.68:.60,up:who===BLACK?2.45:0,...o})};
const portrait=l=>`<img alt="" src="${BATTLE.face(l,0)}">`,OLDMAN={cast:{i:CASTS.OT.folk+4,v:'a'}};
// ---- the first time anybody speaks of him
const first=()=>{const s=S(),k=K(),w=k.who,c=k.to?city(k.to):'';k.told=k.fst=1;tell('같은 얼굴',['여관이 조용해졌다. 제일 늙은 사람이 입을 열었다.','“우리 할아버지가 본 얼굴하고 내가 본 얼굴이 같아. 이백 년째 같은 얼굴이라더군. 열 몇 해에 한 번 내려와서 도시 하나를 벤대.”',
  k.mend?`“${esc(k.mend)}${bat(k.mend)?'이라':'라'}는 단장이 투구를 깨뜨렸다는 말도 있었지. 그런데 누가 그걸 도로 붙였어. 이음매가 금빛이라던데.”`:w?`“얼굴은 못 봤어도 걸음걸이는 봤지. 옛날에 ${esc(w.n)}${bat(w.n)?'이라':'라'}는 단장이 꼭 그렇게 걸었어.”`:'',c?`“올해는 ${c} 쪽이라던데.”`:''].filter(Boolean),
  btn('n','적어 둔다',`메뉴의 ‘${NAME}’에서 다시 볼 수 있다`,'go'),{n:()=>{note(`${NAME}의 이야기를 처음 들었다. 반만 믿기로 했다.`,4);done1()()}},undefined,portrait(OLDMAN))};
const come=()=>{const s=S(),k=K(),t=k.at.t,c=city(t),d=Math.ceil(G.RO.away(t)),mad=odds()==='무모함';tell(`${c}의 연기`,[`${c} 쪽 하늘이 사흘째 붉다. <b>${NAME}가 광장에 서 있다</b>고 한다.`,'달아난 사람들이 남문으로 들어온다. 아무도 뒤를 돌아보지 않는다.'],
  btn('g',`${J(c,'로')} 간다`,`걸어서 ${d}일 · 지금 맞서면 ${odds()}, 진실 ${count()}개`,mad?'':'go')+btn('l','하던 일을 한다',`${months(k.at.till-s.m)} 안에 가지 않으면 그 도시가 문을 닫는다`,mad?'go':''),{g:()=>{k.q.shift();save();G.RO.depart(t)},l:done1()},undefined,portrait(BLACK))};
// ---- face to face
const SEES=n=>n===5?'겁먹은 눈에는 그가 여섯으로 보인다.':n?`그의 곁에 그림자가 ${HOW[n]} 서 있다. 아직 모르는 것의 수다.`:'그림자는 없다. 광장에 서 있는 것은 한 사람이다.';
const gate=()=>{const s=S(),k=K(),t=k.at.t,c=city(t),n=5-count(),inside=s.loc===t&&!s.map,w=k.who,kin=w&&w.kin&&yr(w.b)<=82,can=adults().length>0,mad=!can||odds()==='무모함';scene(t,n);
 G.FAM.ask(NAME,[inside?`밤사이 종이 멎었다. 아침에 나가 보니 ${c} 광장에 그가 서 있다.`:`${J(c,'이')} 하룻밤 사이에 조용해졌다. ${n?'용병들의 손이 떨린다.':'이번에는 아무도 손을 떨지 않는다.'}`,SEES(n),kin?'그 걸음걸이를 당신은 안다.':with1('meet')?with1('meet'):!n?'“…오래 걸렸군.”':k.lost?`“또 왔군.” 투구 속의 목소리는 ${n<3?'생각보다 젊다':'우물에서 올라오는 것 같다'}.`:'“다 베지는 않는다. 이야기할 사람은 있어야 하니까.”'],
  btn('y','맞선다',can?`${odds()}. 진실 ${count()}개`:'싸울 수 있는 사람이 없다',mad?'':'go')+btn('n','물러난다','이 도시가 몇 해 동안 문을 닫는다',mad&&inside?'go':'')+(inside?'':btn('b','아직 들어가지 않는다',`${months(k.at.till-s.m)} 안에 다시 오면 된다`,mad?'go':'')),
  {y:()=>{if(can)G.fight({knight:1,l:9,kind:'knight',boss:1,foes:foes(),place:c,town:t,pay:0,mo:0})},n:()=>{fall('back');note(`${NAME} 앞에서 돌아섰다. ${J(c,'은')} 몇 해 동안 문을 닫았다.`,7);save();go('돌아선 길',['종소리가 한 번 났다. 그다음에는 아무 소리도 나지 않았다.','용병들은 안도한 얼굴을 서로 보이지 않으려고 앞만 보고 걸었다.',`<b>${J(c,'은')} 몇 해 동안 문을 닫는다.</b>`],hub)},b:()=>{const[x,y]=MAP.D.gate[t];s.map={x,y};s.goal=null;hub()}});if(!can){const b=document.querySelector('#ui [data-a=y]');if(b)b.disabled=true}};
// ---- after the fight
const done=(c,r)=>{const s=S(),k=K(),t=c.town,L=[],n=5-count();s.war=null;if(!k.at)k.at={t,till:s.m};
 if(r.won){s.wins++;const slew=r.units.find(u=>u.slew),p=slew&&s.men.find(q=>q.id===slew.id),w=p&&p.eq&&p.eq.w;if(w)w.kn=(w.kn||0)+1;const ups=s.men.filter(q=>!q.out).map(q=>G.learn(q,Math.round(190*(q.down?.6:1)))).filter(Boolean);s.men.forEach(q=>{if(q.out)return;q.rel=cl(q.rel+8,0,100);q.est=cl(q.est+(q.down?4:12),0,100)});G.toll(.04,L);
  k.at=null;k.win={t};s.been[t]=1;if(s.loc!==t||s.map)G.RO.enterTown(t);save(1);return go('투구가 떨어졌다',[`${p?w&&w.nick?`${p.n}의 ${J(w.nick,'이')}`:J(p.n,'이'):'누군가의 칼이'} 투구를 쳐 냈다. 쇳소리가 광장을 세 번 굴러갔다.`,n?'서 있던 그림자들이 연기처럼 풀렸다.':'그는 무릎을 꿇었다. 사람처럼.',...L,...(ups.length?[`<div class="ul">${ups.map(u=>`<p>${u}</p>`).join('')}</div>`]:[])],unmask)}
 if(r.flee){G.toll(.2,L);fall('fled');note(`${c.place}에서 ${NAME}를 두고 달아났다. 그는 쫓아오지 않았다.`,6);save(1);return go('물러났다',['그는 쫓아오지 않았다. 쫓아올 필요가 없다는 것처럼.',...L,`<b>${J(c.place,'은')} 몇 해 동안 문을 닫는다.</b>`],hub)}
 care(-8);s.men.forEach(q=>{if(!q.out)q.est=cl(q.est-6,0,100)});G.toll(.24,L);const again=k.lost++,x=learn(0,`${c.place}에서 졌다`);fall('lost');note(`${c.place}에서 ${NAME}에게 졌다. 그는 나를 남겨 두고 걸어서 떠났다.`,9);save(1);
 scene(t,0,BLACK,{party:[{look:BLACK,g:0,s:1.2,o:SL(0)}],spots:[[.75,4.75,-.8]],at:[-.75,5.15,1.4],z:.5,up:2.85});G.FAM.step('이야기할 사람',['모두 쓰러졌다. 그가 칼을 들었다가, 당신을 보고 내렸다.',`<p class="sy">${again?'“또 너군. 이번에는 더 크게 이야기해라.”':'“가서 이야기해라. 조금 부풀려도 된다.”'}</p>`,'그는 걸어서 떠났다. 뛰지도 않았다.'],()=>go('그가 떠난 뒤',[...L,`<b>${J(c.place,'은')} 몇 해 동안 문을 닫는다.</b>`,x].filter(Boolean),hub),undefined,'일어난다')};
// ---- who it was
const under=()=>{const s=S(),k=K(),w=k.win,q=k.who;if(w.i)return w;const a=q?yr(q.b):0;if(q&&a<=82)Object.assign(w,{i:q.kin?'kin':'old',n:q.n,sex:q.sex,a,rel:q.rel});else Object.assign(w,{i:'man',sex:hit(.4)?'f':'m',a:ri(38,61),h:ri(0,5),y:ri(8,14),after:q?q.n:''});save();return w};
const bare=w=>{const q=K().who,i=CASTS.cap(w.sex==='f'),hair=w.i==='man'?CASTS.grey(i,w.a)||G.HAIR[w.h]:G.capOf(w.sex==='f',w.a,q.c).cast.hair;return{cast:{i:CASTS.OT.bare+(w.sex==='f'?1:0),v:'a',hair}}};
const unmask=()=>{const s=S(),k=K(),w=under();scene(w.t,0,bare(w));
 const L=w.i==='kin'?['투구 밑에서 나온 얼굴을 당신은 안다.',`<p class="sy">“많이 컸구나.”</p>`,`${w.rel} ${esc(w.n)}. ${w.a}세. 당신은 이름을 부르는 데 한참이 걸렸다.`]
  :w.i==='old'?['투구 밑에서 나온 얼굴을 아무도 알아보지 못했다. 이름을 묻자 그는 오래 생각했다.',`<p class="sy">“${esc(w.n)}. …그런 이름이었지.”</p>`,'여관의 노래에 나오는 이름이다. 노래에서는 벌써 죽은 사람이다.']
  :['투구 밑에서 나온 것은 사람이었다. 여관에서 열 번은 지나쳤을 얼굴이다. 이백 살은 아니었다.',`<p class="sy">“몇 해였지. ${HOW2(w.y)}까지는 셌는데.”</p>`,w.after?`“앞사람? 내가 벴지. ${esc(w.after)}${bat(w.after)?'이라':'라'}고 하더군.”`:'그는 하늘을 한참 올려다보았다.'];
 const x=learn(4,`${city(w.t)}에서 이겼다`),wi=w.i==='kin'?'':with1('off');if(x)save();if(wi)L.splice(1,0,wi);G.FAM.step('투구 아래',[...L,x?'“내가 앞사람을 벴어. 그랬더니 이게 내 머리에 맞더군.”':''].filter(Boolean),choose,undefined,'투구를 줍는다')},HOW2=n=>['','','','','','','','','여덟','아홉','열','열하나','열둘','열셋','열넷'][n]||'열';
const choose=()=>{const s=S(),k=K(),w=k.win,H=G.FAM.heirs();scene(w.t,0,bare(w));G.FAM.ask('투구',['아직 따뜻하다. 안쪽에 이름이 일곱 개 새겨져 있고, 여덟 번째 자리가 비어 있다.'],btn('b','투구를 깨뜨린다','이 소문은 여기서 끝난다','go')+btn('w','투구를 쓴다','이 인생은 끝난다. 다음에 내려올 기사는 당신이다'),{b:shatter,
  w:()=>G.FAM.ask('여덟 번째 이름',[`한번 쓰면 벗을 수 없다. 누군가 당신을 벨 때까지.`,H.length?`${J(H[0].k.n,'은')} 당신 없이 칼을 물려받는다. 언젠가 그 앞에 서게 될지도 모른다.`:'다음 인생의 어느 해, 누군가 당신을 만나게 된다.'],btn('y','쓴다','되돌릴 수 없다')+btn('n','내려놓는다','','go'),{y:wear,n:choose})})};
// the helm is broken, whoever wore it goes home, and no town is shut again while this family lasts
const shatter=()=>{const s=S(),k=K(),w=k.win,kin=w.i==='kin',q=k.who;k.over={n:s.name,g:s.gen||1,a:me(),m:s.m,i:w.i,wn:w.n||''};k.win=k.who=k.to=k.at=null;k.lg.forEach(l=>{if(l.s===1)l.s=0});const g=Math.round((400+s.fame*3)/10)*10,f=Math.min(100-s.fame,25);s.gold+=g;s.fame+=f;
 s.bag.push(forge('s5',{nick:'늙지 않은 칼',lv:3,tr:'ult',h:[{n:NAME,mo:2400}]}));note(`${NAME}의 투구를 깨뜨렸다. 그 밑에 있던 것은 ${kin?`${w.rel}${bat(w.rel)?'이었다':'였다'}`:w.i==='old'?`${J(w.n,'이라')}는 옛 단장이었다`:'지친 사람 하나였다'}.`,14);
 if(kin&&q&&!(s.elder&&!s.elder.end)){const T=q.T||{e:'투구를 쓴 단장',L:[],W:[],pl:'',mem:'',g:q.g};s.elder={n:q.n,sex:q.sex,c:q.c,b:q.b,care:62,inf:0,log:[{a:w.a,t:'투구를 벗고 돌아왔다. 문은 잠겨 있지 않았다.',w:9}],T:{...T,n0:0},nx:s.m+ri(8,20),po:G.FAM.LET.map((_,i)=>i),gp:q.rel!==PA(q.sex)};G.untome(q.n,q.g)}
 save(1);go('깨지는 소리',['대장간에서 망치를 빌려 세 번 내리쳤다. 세 번째에 소리가 달라졌다. 금이 간 곳에서 먼지가 쏟아졌다. 이백 년 치였다.',
  kin?`${J(w.n,'과')} 나란히 걸었다. 둘 다 말이 없었다. 회색문이 보일 때쯤 ${J(w.rel,'이')} 먼저 웃었다.`:w.i==='old'?`${J(w.n,'은')} 조각 하나를 집어 들여다보다가 도로 내려놓았다. “이제 늙어도 되겠군.”`:'그 사람은 고향 이름을 기억해 냈다. 북쪽으로 걸어갔다. 갑옷 없이 걷는 것이 서툴렀다.',with1('brk'),
  `<div class="rw"><b><img alt="" src="${G.ICON.gold}">금화 +${g}</b><b><img alt="" src="${G.ICON.fame}">명성 ${f?'+'+f:'그대로'}</b></div>`,`다섯 도시가 돈을 모아 보냈다. 칼은 남았다. <b>‘늙지 않은 칼’</b>이 가방에 들어 있다.`].filter(Boolean),hub)};
const wear=()=>{const s=S(),k=K();k.win=null;k.who={n:s.name,sex:s.sex,c:s.c,b:s.o||0,g:s.gen||1,m:s.m,kin:1};k.nx=s.m+ri(13,17)*12;G.end('투구를 썼다. 그날부터 아무도 그 얼굴을 보지 못했다.',{worn:1})};
// ---- a town he has been to
const ashes=()=>{const s=S(),k=K(),t=s.loc;k.saw[t]=1;const x=learn(0,`${city(t)} 여관 주인`);save();G.FAM.show({city:t,at:[0,5.2,0],party:men(4).map(p=>({...p})),spots:[[-1.05,4.9,.1],[1.05,4.9,-.1],[-.55,4.05,0],[.6,4.05,0]],z:.62,empty:1});
 G.FAM.ask(`${city(t)}의 재`,['문은 반쯤 탔다. 여관에만 불이 켜져 있다.',x?'여관 주인이 잔을 닦다가 말했다. “다 베지는 않더군. 애 하나를 문밖으로 내보냈어. 가서 이야기하라고.”':any(['“벽보다 사람 이름을 먼저 세웠지.” 석수가 새 돌을 가리켰다.','아이 하나가 그을린 벽에 숯으로 기사를 그려 놓았다. 얼굴 자리는 비워 두었다.']),x].filter(Boolean),btn('y','들어간다',`여관만 열려 있다. ${months(shut(t))} 뒤에 다시 연다`,'go'),{y:hub})};
const BOARD={guild:'문에 판자가 대어 있다. 그 위에 누가 적어 놓았다. ‘사람 구함. 벽 쌓을 줄 아는 사람.’',market:'좌판이 있던 자리마다 그을린 네모가 남아 있다. 고양이 한 마리가 장사를 물려받았다.',smith:'망치 소리는 난다. 휜 못을 펴는 소리다. “갑옷은 내후년에나 오쇼.”',heal:'약장은 비었고 침대는 찼다. 약사가 손을 닦으며 고개를 젓는다.',castle:'영주는 문을 잠그고 편지로만 대답한다. 답장은 모두 같은 글씨다. ‘검토하겠다.’'};
// a door that does not open; false if it does
const closed=k=>!!(BOARD[k]&&!off()&&shut(S().loc)),door=k=>{const t=S().loc;if(!closed(k))return false;S().at='';go(TOWN.PLACE[k].n,[BOARD[k],`${months(shut(t))} 뒤에 다시 연다고 한다.`],()=>hub());return true};
// ---- an old name, in a street
const PRICE=300,legend=i=>{const s=S(),k=K(),l=k.lg[i],L=LEG[i],c=city(l.t);if(l.u>=l.p){missed(i);save();return go(`어제 떠난 사람`,[`${J(L.n,'을')} 찾았지만 어제 떠났다고 한다.`,L.miss,'<span class="dim">놓칠수록 다음에는 만나기 쉬워진다.</span>'],hub)}
 const lk={cast:{i:CASTS.OT.old+i,v:'a'}},room=s.men.length<5,rich=s.gold>=PRICE;k.told=1;G.FAM.show({city:l.t,at:[-.62,4.9,.9],party:[{look:lk,g:0,s:1}],spots:[[.62,4.9,-.9]],z:.5});
 G.FAM.ask(`${L.t} ${L.n}`,[`소문은 사실이었다. 정말로 ${c}에 와 있었다. ${L.age}세.${s.m-(l.f||s.m)>=180?` 여관 주인은 ${Math.floor((s.m-l.f)/12)}년째 ${kage(L.age)}${bat(kage(L.age))?'이라':'라'}고 했다.`:''}`,...L.hi],btn('y','함께 가자고 한다',rich?`금화 ${PRICE}. 몇 해나 싸울지는 모른다${room?'':'. 한 사람을 보내야 한다'}`:`금화 ${PRICE}. ${PRICE-s.gold} 모자란다`,'go')+btn('n','잔을 채워 준다',`${J(L.n,'이')} 아는 것을 듣는다`),
 {y:()=>{if(!rich)return;const p=person(i),pay=()=>{p.mentor=0;s.gold-=PRICE;l.s=2;l.m=s.m;l.met=s.m},take=()=>{if(l.s!==2)pay();if(!s.men.includes(p))s.men.push(p);note(`${L.t} ${J(L.n,'이')} 용병단에 들어왔다. ${kage(L.age)}이었다.`.replace(/([가-힣])이었다/,(m,x)=>bat(x)?x+'이었다':x+'였다'),7);save();go(L.n,[L.join],hub)};if(room)return take();G.swap(p,take,()=>legend(i),pay)},
  n:()=>{l.s=3;l.met=s.m;const x=learn(L.tr,L.n);note(`${L.t} ${J(L.n,'과')} 한자리에 앉았다. 잔은 세 번 비었다.`,5);save();go('세 번째 잔',[...L.cup,x,L.bye].filter(Boolean),hub)}});if(!rich){const b=document.querySelector('#ui [data-a=y]');if(b)b.disabled=true}};
const person=i=>{const L=LEG[i],p=G.mk({n:L.n,sex:L.sex,age:L.age,job:L.job,evil:12,est:82,rel:62,pot:.99,lv:27});delete p.hero;p.leg=i;p.sex=L.sex;p.mentor=-1;p.eq={w:forge(L.w[0],{nick:L.w[1],lv:2,tr:L.w[2],up:1,h:[{n:L.n,mo:480}],kl:{lord:ri(20,40),bandit:ri(20,50)}}),a:forge(L.a,{h:[{n:L.n,mo:240}]})};return p};
const night=i=>{const L=LEG[i],p=mate(i),x=learn(L.tr,L.n);if(p)p.rel=cl(p.rel+4,0,100);save();go(`${L.n}의 이야기`,[...L.fire,x].filter(Boolean),done1())},left=i=>{const L=LEG[i],x=learn(L.tr,L.n);save();go(`${J(L.n,'이')} 남긴 것`,[...L.end,x].filter(Boolean),done1())};
// under the temple, on the way to the lowest room
const graves=()=>{const k=K();if(off()||knows(2)||k.over)return null;return then=>{const x=learn(2,'신전 맨 아래에서');save();go('여섯 개의 돌관',['계단이 끝나는 곳에 돌관이 여섯 개 놓여 있다. 뚜껑마다 같은 투구가 새겨져 있고, 이름은 모두 다르다.','일곱 번째 자리는 비어 있다. 뚜껑은 벽에 기대어 있다. 누군가 올 것을 알고 있는 것처럼.',x],then)}};
// ---- what people say
const rumor=()=>{const k=K();if(off())return'';if(k.over)return hit(.3)?any([`“${NAME}? 그런 건 없어. ${esc(k.over.n)} 단장이 투구를 깨뜨렸거든. 맨손으로.”`,'“투구 조각을 판다는 사람이 벌써 서른 명이야. 다 맞추면 투구가 네 개래.”',`“${NAME}가 죽고 나서 밤이 길어졌다는 사람도 있어. 겨울이라 그래.”`]):'';
 const n=k.lg.findIndex(l=>l.s===1);if(n>=0&&hit(.6))return LEG[n].say(city(k.lg[n].t));if(k.at)return`“${city(k.at.t)}에 그 기사가 서 있대. 사흘째 한 발도 안 움직인다던데.”`;if(!k.told||!hit(k.to?.8:.22))return'';if(k.to)return`“${NAME}가 ${city(k.to)} 쪽으로 온다더라. 우리 사촌이 그 앞집 사람한테 들었어.”`;
 return any([`“${NAME}? 우리 할아버지 때도 그 얼굴이었대.”`,'“그 기사한테 이름을 물은 사람이 있었대. 웃기만 하더라던데. 투구를 썼는데 웃는 걸 어떻게 알아.”',...(k.who&&k.who.kin?['“요새 그 기사, 걸음걸이가 누굴 닮지 않았어? …아니야. 술이나 마셔.”']:[])])};
const lines=()=>{const k=K(),t=S().loc,o=[];if(off())return o;if(shut(t))o.push('“서쪽 벽은 봄에나 다시 쌓는대.”','“그 얼굴이었어. 우리 할머니가 말한 그 얼굴.”','“애 하나가 살았어. 아직 말을 안 해.”','“장은 언제 서느냐고? 지붕부터 서야지.”');else if(k.at)o.push(`“${city(k.at.t)}에서 온 사람들이야. 신발도 못 신고 왔어.”`);else if(k.to)o.push(`“${city(k.to)} 사는 누이한테 편지를 썼어. 당분간 여기 와 있으라고.”`);if(k.over)o.push(`“저 집 핏줄이 그 투구를 깼다며?”`);return o};
// ---- for the maps: which towns are marked, and what is said about them there
const want=()=>{const k=K();return!k||off()||k.over?[]:[k.at&&k.at.t,...k.lg.filter(l=>l.s===1).map(l=>l.t)].filter(Boolean)};
const mark=t=>{const k=K();if(!k||off())return'';if(shut(t))return'x';if(k.over)return'';if(k.at&&k.at.t===t)return'k';return k.lg.some(l=>l.s===1&&l.t===t)?'!':''};
const info=t=>{const s=S(),k=K(),o=[];if(!k||off())return'';if(shut(t))o.push(`<p class="hurt">문을 닫았다. ${months(shut(t))} 뒤에 다시 연다. 여관은 열려 있다.</p>`);if(!k.over){if(k.at&&k.at.t===t)o.push(`<p class="hurt">${NAME}가 서 있다. ${months(k.at.till-s.m)} 안에 떠난다. 지금 맞서면 ${odds()}.</p>`);if(k.to===t&&k.told)o.push(`<p class="hi1">소문: ${NAME}가 이쪽으로 온다고 한다.</p>`);k.lg.forEach((l,i)=>{if(l.s===1&&l.t===t)o.push(`<p class="hi1">소문: ${LEG[i].t} ${J(LEG[i].n,'이')} 와 있다고 한다. 벌써 떠났을 수도 있다.</p>`)})}return o.join('')};
// ---- the page in the menu
const CLUE=i=>{const k=K(),l=j=>k.lg[j],seen=j=>l(j).s||l(j).miss,where=j=>l(j).s===1?`${J(LEG[j].n,'이')} 안다. ${city(l(j).t)}에 있다는 소문`:l(j).s===2?`${J(LEG[j].n,'이')} 안다. 아직 말하지 않는다`:`${J(LEG[j].n,'이')} 안다. 지금은 어디 있는지 모른다`;
 return[k.n?'그와 맞섰거나, 그가 다녀간 도시에 가 본 사람이 안다':'',seen(0)?where(0):'그와 싸우고 살아남은 창잡이가 있다는 소문',S().ruins?'가라앉은 신전 맨 아래에 무덤이 있다는 소문':'',seen(1)?where(1):'그와 싸운 궁수가 산다는 소문',seen(2)?where(2):count()>=3?'이름을 지우고 사는 노인이 안다는 소문':'아무도 말하려 하지 않는다'][i]};
const sheet=()=>{const s=S(),k=K(),n=5-count(),o=k.over,sub=q=>`${q.g}대 ${esc(q.n)}, ${q.a}세. ${/졌다|이겼다|아래에서/.test(q.how)?q.how:`${q.how}에게 들었다`}`;
 const row=o?portrait(BLACK):[...SHD.slice(0,n).filter((_,i)=>i%2).map(()=>SHADE),BLACK,...SHD.slice(0,n).filter((_,i)=>!(i%2)).map(()=>SHADE)].map(portrait).join('');
 const st=o?`<p>${o.g}대 단장 ${J(esc(o.n),'이')} ${o.a}세에 투구를 깨뜨렸다. ${o.i==='kin'?`그 밑에는 ${J(esc(o.wn),'이')} 있었다.`:o.i==='old'?`그 밑에는 ${J(esc(o.wn),'이라')}는 옛 단장이 있었다.`:'그 밑에는 사람이 있었다.'}</p>`
  :`<div class="kf"><span>지금 맞서면</span><b style="color:${{쉬움:'#8fe09a','해볼 만함':'#f2c46a',위험:'#f0964a',무모함:'#ff7a66'}[odds()]}">${odds()}</b></div><p class="dim">${k.at?`${city(k.at.t)}에 서 있다. ${months(k.at.till-s.m)} 안에 떠난다.`:k.to?`이번에는 ${city(k.to)} 쪽이라는 소문이다.`:'언제 다시 내려올지는 아무도 모른다. 열 몇 해에 한 번이라고 한다.'}${Object.keys(k.sh).filter(shut).map(t=>` ${J(city(t),'은')} ${months(shut(t))} 뒤에 다시 문을 연다.`).join('')}</p>`;
 return`<div class="k5">${row}</div><p class="dim">${o?'이제 그의 이야기는 이 집안의 것이다.':n?'두려운 만큼 여럿으로 보인다. 진실을 하나 알 때마다 그림자가 하나씩 사라지고, 아는 것은 자식에게 이어진다.':'그림자는 모두 사라졌다. 남은 것은 한 사람이다.'}</p><ul class="kt">${TRUE.map((t,i)=>{const q=k.tr[i];return q?`<li class="on"><b>${t}</b><small>${sub(q)}</small></li>`:o?'':`<li><b>아직 모른다</b><small>${CLUE(i)}</small></li>`}).join('')}</ul>${st}`};
// ---- how the inns tell it, a generation later
const SAY=[[/투구를 깨뜨렸다/,()=>`${NAME}의 투구를 깨뜨렸다. 노래에서는 맨손으로 깨뜨린다. 실은 망치를 빌렸고, 돌려주는 것을 잊었다.`],[/에서 늙지 않는 기사에게 졌다/,()=>`${NAME}와 싸워서 졌다. 여관에서는 비겼다고 한다. 그날 부러졌다는 칼이 지금까지 열두 자루 나왔다.`],[/기사 앞에서 돌아섰다|두고 달아났다/,()=>`${NAME}를 만난 적이 있다. 이야기에서는 기사가 먼저 길을 비켰다.`],[/용병단에 들어왔다\. /,(m,t)=>`${t.split(' 용병단에')[0].replace(/[이가]$/,'')}${bat(t.split(' 용병단에')[0].replace(/[이가]$/,''))?'은':'는'} 제 발로 찾아왔다고 한다. 실은 금화 삼백이었다.`]];
return{NAME,LEG,TRUE,AS,MIGHT,ready,carry,heir,years,play,gate,foes,chief,shadow:SHADE,done,door,closed,shut,here,busy,grim,graves,rumor,lines,want,mark,info,sheet,count,odds,learn,SAY,old:p=>p.leg!==undefined,look:p=>({i:CASTS.OT.old+p.leg,v:'a'}),called:p=>`${LEG[p.leg].t} 전설`.replace('내려놓은','내려놓았던').replace('걸어 둔','걸어 두었던'),get seen(){const k=K();return!!(k&&!off()&&(k.told||count()))}}};
