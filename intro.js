// Before the first morning. The old world goes by in writing over a town in snow; then it is spring, the new captain stands alone in the square, and the others come one at a time.
window.INTRO=G=>{const {J,esc,page,btn,TOWN,BATTLE,IT,hub}=G,ui=document.getElementById('ui');
const DEAD={skin:'26302e 3e4e48 5a6e62 7c9080 a4b4a0',hair:'16181c 24282c 363c3e 4c5452 687068',cloth:'241c1c 3a2c2a 54403a 6e564c 8a7262',cape:'1c1420 2c2030 402e40 564052 6e566a',steel:'2c2420 4a3a30 6c5444 8e725a b09478',eye:'e0402c ff7a50'},
 LATE={hair:'4a4a58 77788a a6a8b4 cfd0d4 f4f1e8',cloth:'1a0c14 32121e 541a28 7a2632 a03a3c',cape:'4a3418 6e5024 947034 b89450 d8b878',steel:'2b3150 4a5a82 7d92b4 b4c6d6 eef6f2'},CHILD={look:{hair:'2a1a1c 4a2c26 6e4630 94663f b88a56'},g:'b0b'};
const pic=(src,c='')=>`<figure class="${c}"><img alt="" src="${src}"></figure>`;
const STORY=()=>[
 'p망자가 걷기 시작한 지 서른 해가 지났다.',
 pic(BATTLE.face(DEAD,0)),
 'p까닭을 아는 사람은 없다. 땅에 묻은 이가 사흘 뒤 문을 두드렸다는 이야기만 마을마다 조금씩 다르게 전해진다.',
 'p영주들은 성문을 닫았다. 문밖의 길은 도적의 것이 되었다.',
 'p그래서 마을들은 돈을 모아 용병을 샀다. 이기면 며칠 동안 이름이 불렸고, 지면 하루 만에 잊혔다.',
 'p열아홉 해 전 겨울, 한 용병단장이 불탄 마을에서 우는 아이를 업고 나왔다. 짐이 될 거라고 모두가 말렸다.',
 pic(BATTLE.face(LATE,0,CHILD)),
 'p그 아이가 당신이다.',
 'p당신은 그의 등에서 말을 배웠고, 그의 칼집을 닦으며 자랐다. 그는 싸움 이야기를 할 때마다 조금씩 부풀렸다.',
 'p도적 셋은 이듬해에 여섯이 되었고, 그 이듬해에는 불을 뿜는 용 한 마리가 되었다.',
 'p지난겨울, 단장이 죽었다. 싸움터가 아니라 침대에서였다. 그는 그것을 가장 억울해했다.',
 'q“사람은 늙어. 소문은 안 늙고.<br>기왕이면 좋은 걸로 남겨라.”',
 'p그것이 마지막 말이었다.',
 'p장례가 끝난 아침, 용병 열둘 가운데 여덟이 짐을 쌌다. 붙잡을 돈이 없었다.',
 'p봄이 왔다.'];
// who comes, in what order: [place in the band, heading, what is seen, what is said, what they are for]
const COME=[
 [1,'발렌','가장 먼저 온 사람은 발렌이다. 쉰여덟. 죽은 단장과 서른 해를 함께 걸었다.','무릎은 갔어도 방패는 아직 듭니다.','방패병. 맨 앞에서 적을 막는다'],
 [4,'미로','발렌의 그림자에서 아이 하나가 나온다. 열한 살. 작년 가을, 사흘을 따라와서 결국 밥을 얻어먹은 아이다.','저도 싸울 거예요. 나무칼 말고 진짜로요.','아이. 발렌에게 배우며 자란다'],
 [0,'에단','에단은 짐을 메고 있었다. 한참 서 있다가, 말없이 내려놓았다. 스물여덟.','밀린 급료는 달아 두겠습니다, 단장.','검사. 가까이서 베는 싸움꾼'],
 [2,'이사라','이사라는 서른넷이다. 장례식에서 울지 않은 사람은 이 사람뿐이었다. 모자도 벗지 않았다.','갈 데가 없어서 남은 거야. 오해하지 마.','마법사. 뒤에서 여럿을 한꺼번에 친다'],
 [3,'카일','마지막은 카일이다. 스물다섯. 모두 그가 가장 먼저 떠난 줄 알았다. 발렌이 그를 오래 본다.','금고에 뭐가 남았나 보러 왔지.','도적. 빠르고 매섭지만 제멋대로다']];
let run=0;
const foot=(n,last)=>btn('skip','건너뛰기')+btn('next',last||'계속','','go');
const start=()=>{const me=++run,S=G.S,end=()=>{run++;hub()};G.offers();G.stage();TOWN.season=0;TOWN.pose(true);
 // ---- the writing goes up by itself; a finger may pull it either way, and it goes on when let go
 const story=()=>{page(`<h1 class="sr">시작하기 전</h1><div class="story">${STORY().map(t=>t[0]==='<'?t:`<p${t[0]==='q'?' class="q"':''}>${t.slice(1)}</p>`).join('')}</div>`,{skip:end,next:()=>alone()},{bare:'lore',foot:foot(0,'다음')});
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){ui.querySelector('.story').style.paddingTop='12vh';return}
  let y=0,t0=0,rest=0,hold=false;const box=ui.querySelector('.story'),touch=()=>{hold=true},off=()=>{hold=false;rest=900},live=()=>me===run&&box.isConnected;box.addEventListener('pointerdown',touch);for(const e of['pointerup','pointercancel'])addEventListener(e,()=>live()&&off(),{passive:true});ui.addEventListener('wheel',()=>{if(live())rest=900},{passive:true});
  const roll=t=>{if(!live())return;const dt=t0?Math.min(60,t-t0):0;t0=t;if(document.body.classList.contains('over')||document.hidden){requestAnimationFrame(roll);return}if(Math.abs(ui.scrollTop-Math.min(y,ui.scrollHeight-ui.clientHeight))>3)rest=Math.max(rest,350);   // still gliding from the last pull
   if(hold||rest>0){rest-=dt;y=ui.scrollTop}else{y+=dt*.036;ui.scrollTop=y;if(y>ui.scrollHeight-ui.clientHeight+44)return alone()}requestAnimationFrame(roll)};requestAnimationFrame(roll)};
 const card=(h,sub,ps,o)=>page(`<div class="card in1"><h1>${h}${sub?`<small>${sub}</small>`:''}</h1>${ps.join('')}</div>`,{skip:end,next:o.next},{ev:1,bare:'evb bare',foot:foot(0,o.last)});
 const alone=()=>{if(me!==run)return;TOWN.season=1;TOWN.look(null,.66);card('광장','',['<p>당신은 약속한 시간보다 일찍 나왔다.</p>','<p>남은 사람은 광장으로 오라고 했다. 아무도 오지 않을지도 모른다.</p>'],{next:()=>one(0)})};
 const one=n=>{if(me!==run)return;const c=COME[n];TOWN.come(c[0]);TOWN.look(c[0],.60);card(c[1],c[4],[`<p>${c[2]}</p>`,`<p class="sy">“${c[3]}”</p>`],{next:()=>n+1<COME.length?one(n+1):all()})};
 const all=()=>{if(me!==run)return;TOWN.look(null,.74);card('다섯 사람','',['<p>넷과 아이 하나. 다섯 사람이 당신을 본다.</p>',`<p class="sy">“그래서, 이제 뭘 합니까. ${esc(S.name)} 단장.”</p>`,'<p>단장이라는 말은 아직 남의 이름 같다. 금고에는 금화 260이 있고, 의뢰소는 문을 열었다.</p>'],{next:end,last:'용병단을 이끈다'})};
 story()};
return{start}};
