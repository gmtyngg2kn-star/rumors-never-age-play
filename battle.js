// Placement and the automatic fight. life.js hands it people and enemies and gets a result back. Numbers are placeholders.
{
const $=i=>document.getElementById(i);
// ---- recoloured characters: slot -> palette swaps on the knight sheet
const BASE={skin:'8a4a48 b9705a e39d76 f6c79a ffe3bd',hair:'3a1c24 66302a 95502f c27a3c e6a955',cloth:'141d4a 1f3277 2c51a8 4379cf 6ea6e6',cape:'4a0f2a 7a1730 ab2434 d43f3c ee6a4c',steel:'2b3150 4a5a82 7d92b4 b4c6d6 eef6f2',eye:'2f5fa8 3f78c0',blade:'5a6a94 8ea4c4 c0d4e2 e8f4f4 ffffff'};
const LOOK={},clad=l=>{if(!l.cast)l.cast={i:CASTS.plain(false,0),v:'a'};return l};   // whoever comes without a picture gets a plain body
const hex=t=>t.split(' ').map(h=>parseInt(h,16)),slot=k=>k===0?[1872,0]:k===8?[1872,2576]:k===7?[0,2576]:k>8?[3744,(k-9)*576]:[(k-1)%2*1872,848+((k-1)>>1)*576];
// Everybody has a sheet of their own (cast.js). Until it has come their place stays empty; if it takes too long, a plain figure of the same trade in their colours stands in for them, fetched only then
const GEAR=[];let older=null;const plainer=()=>older=older||new Promise(ok=>{const s=document.createElement('script');s.src='sheets.js';s.onerror=()=>{s.remove();older=null};s.onload=()=>Promise.all(SHEETS.map((u,g)=>new Promise(ok=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=1872;c.height=576;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);GEAR[g]=x.getImageData(0,0,1872,576);ok()};i.src=u}))).then(ok);document.head.append(s)});
// places whose name begins with n are for people who only stand and walk: fourteen squares wide instead of twenty-six
// a shadow comes apart towards the ground, dot by dot
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],haze=(d,w)=>{for(let y=0;y<576;y++){const k=(y%72-30)/40*16;if(k>0)for(let x=0;x<w;x++)if(BAY[(y&3)*4+(x&3)]<k*.82)d[y*w+x]=0}};
const wide=k=>(k+'')[0]==='n'?1008:1872,late=new Map(),strips=[],own=(L,at,w)=>{const A=CASTS.sheet(L.cast);if(!A)return false;const Q=CASTS.lut(L.cast),o=new ImageData(w,576),d=new Uint32Array(o.data.buffer);if(L.cast.ill)ILL.paint(A,L.cast,d,w);else if(w===1872)for(let i=0;i<A.length;i++)d[i]=Q[A[i]];else for(let y=0;y<576;y++)for(let x=0;x<w;x++)d[y*w+x]=Q[A[y*1872+x]];if(L.cast.shade)haze(d,w);UP(o,...at);return true};
CASTS.on(()=>{for(const[k,g,at]of[...late.values()])paint(k,g,at);for(let i=strips.length;i--;)if(strips[i]())strips.splice(i,1)});
const paint=(k,g,at,plain)=>{const L=LOOK[k],to=at||slot(k),id=to+'',w=wide(k);
 if(!plain){if(own(L,to,w)){late.delete(id);return}if(!late.has(id)||late.get(id)[3]!==L){const q=[k,g,at,L];late.set(id,q);UP(new ImageData(w,576),...to);if(!L.cast.baby)setTimeout(()=>{if(late.get(id)===q)plainer().then(()=>{if(late.get(id)===q)paint(k,g,at,1)})},6000)}return}
 const src=GEAR[typeof g==='number'?g:0],m=new Map();if(!src)return;for(const n in L){if(!BASE[n])continue;const a=hex(BASE[n]),b=hex(L[n]);a.forEach((v,i)=>m.set(v,b[i]))}
 const o=new ImageData(w,576),d=o.data,q=src.data;for(let y=0;y<576;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,j=(y*1872+x)*4;if(!q[j+3])continue;const v=m.get(q[j]<<16|q[j+1]<<8|q[j+2]);if(v!==undefined){d[i]=v>>16;d[i+1]=v>>8&255;d[i+2]=v&255}else{d[i]=q[j];d[i+1]=q[j+1];d[i+2]=q[j+2]}d[i+3]=q[j+3]}
 UP(o,...to)};
// ---- classes (placeholder numbers): reach in cells, multipliers on hp, attack and walking speed
const JOB={sword:{n:'검사',g:0,reach:1,hp:1,at:1,sp:1,d:'기본에 충실해요. 가까이서 베어요'},
 guard:{n:'방패병',g:1,reach:1,hp:1.3,at:.72,sp:.85,cut:.7,d:'단단해요. 받는 피해가 30% 적어요'},
 bow:{n:'궁수',g:2,reach:4,hp:.75,at:.82,sp:1,d:'4칸 밖에서 활을 쏴요. 붙으면 약해요'},
 mage:{n:'마법사',g:3,reach:3,hp:.68,at:.95,sp:.9,slow:.55,d:'3칸 밖에서 터뜨려요. 옆의 적도 함께 맞아요'},
 rogue:{n:'도적',g:4,reach:1,hp:.8,at:.88,sp:1.45,d:'빠르게 뒤로 파고들어요. 첫 공격은 두 배예요'},
 boss:{n:'대장',g:5,reach:1,hp:1,at:1,sp:.85,slow:.3},elder:{n:'기사',g:5,reach:1,hp:1,at:1,sp:1.05,slow:.12},kid:{n:'아이',g:6,reach:1,hp:1,at:1,sp:1.1}};
// ---- people
let ALLY=[],FOE=[];
let FH=1.01,FA=.98;   // overall enemy toughness and strength
let PA=[],PF=[];
let side=1,speed=1,done=null,title='',phase='idle',U=[],fx=[],nums=[],held=null,sel=null,T=0,over=0,team='rush',mark=null;
const ORD={rush:['총공격','가까운 적에게 바로 달려들어요'],focus:['집중 공격','한 명을 정해 다 같이 쳐요. 그 적에게 피해 +18%'],hold:['버티기','적이 올 때까지 자리를 지키고 피해를 덜 받아요'],guard:['아이 보호','아이 곁을 지키고, 다가온 적부터 막아요']};
const ord=u=>u.foe||u.il==='sea'?'rush':u.ord||team,big=u=>u.job==='boss'||u.job==='elder';
// the knight who does not grow old (knight.js). What is not known about him stands beside him as shadows of his own shape: cut one down and it gets up again, until he falls himself
let RISE=7;const lord=()=>U.find(u=>u.job==='elder');
const turn=(a,d,mine)=>{const e=mine?3-d:4+d;return side===1?[a,e]:side===2?[e,7-a]:side===3?[7-a,7-e]:[7-e,a]};
// on an upright screen the rows stand further apart, as far as there is room above the orders, so that nobody stands in front of another's face
let RZ=1.3,G0=1.6;const SCB=window.SCB={zoom:1,y:4.2};const W=(c,r)=>[(c-3.5)*1.3,G0-(r-3.58)*RZ];
let HD=0;const fit=()=>{const up=innerWidth<innerHeight,V=SCB,hdr=up?90+HD:44,over1=side!==1&&U.some(u=>u.il&&!u.foe)?46:24,low=up?innerHeight-88-104-8-(ties.size?20:0):innerHeight-8;
 // first the wider rows, then closer ones, and only on a very short screen a step back
 for(let z=1;z<1.6;z+=.03)for(let q=up?1.66:1.3;q>=1.299;q-=.03){V.zoom=z;RZ=q;G0=up?-3.5+4*q:1.6;for(const top of up?[4.2,7]:[2.1,3.5])for(V.y=top;V.y>.5;V.y-=.1){const P=PRJB();if(P([0,0,W(0,7)[1]-1.62])[1]-over1<hdr)continue;if(P([0,0,G0+4*RZ])[1]<=low){window.CELLZ=[RZ,G0];return}break}}};
addEventListener('resize',()=>{if(phase!=='idle')fit()});
const mineCell=(c,r)=>side===1?r<4:side===2?c<4:side===3?r>3:c>3;
const toward={1:[0,1],2:[1,0],3:[0,-1],4:[-1,0]};
const J3=w=>w+((w.charCodeAt(w.length-1)-0xAC00)%28>0?'을':'를');
const say=t=>{$('say').textContent=t};
// the word under the name: an order of their own, and what ails them unless somebody stands right behind them
const tagged=(u,f)=>{const t=u.iw&&(!u.bk||u===sel)?u.iw:u.ow||'';if(t===u.tw&&!f)return;u.tw=t;u.tag.textContent=t;u.tag.style.color=t&&t===u.iw?u.ilc:''};
const label=u=>{const d=document.createElement('div');d.className='u'+(u.foe?' e':'');d.innerHTML='<span></span><small></small><i><i></i></i>'+(ULT[u.job]?'<i class="m"><i></i></i>':'');d.firstChild.textContent=u.foe?u.k===6?u.n:'':u.il==='name'?'……':u.n;u.nm=d.firstChild;u.tag=d.children[1];u.bar=d.children[2].firstChild;u.mb=d.children[3]&&d.children[3].firstChild;document.body.append(d);return d};
const HOW='끌어서 놓거나, 누른 뒤 옮길 칸을 누르세요',HOW2='그림자는 다시 일어나요. 기사를 노리세요',HOW3='기사 한 명만 노려요. 그에게 피해 +18%';
const setup=()=>{fit();armed=false;aim=null;const keep={};U.forEach(u=>{if(!u.foe)keep[u.n]=u.ord;u.el.remove()});nums.forEach(q=>q.el.remove());nums=[];fx=[];shots=[];dots=[];rain=[];shafts=[];slow=0;
 U=[...ALLY.map((a,i)=>({...a,foe:0,p:turn(...PA[i],1)})),...FOE.map((a,i)=>({...a,foe:1,p:turn(...PF[i],0)}))].map(u=>{const f=toward[side];const M={},J=JOB[M.job||u.job];return{s:1,...u,...M,base:u.hp,hp:Math.round(u.hp*J.hp*(u.foe?FH:1)),max:Math.round(u.hp*J.hp*(u.foe?FH:1)),pow:u.at*J.at*(u.foe?FA:1),fresh:1,will:null,mana:0,wall:0,tt:0,frz:0,spin:0,nap:u.il==='frost'?NAP:0,up:0,stf:0,stn:1.7+Math.random()*1.5,stiff:0,ask:.6+Math.random()*1.5,x:u.p[0],y:u.p[1],dir:u.foe?[-f[0],-f[1]]:f,st:'idle',t:Math.random(),cd:Math.random()*.35,fl:0,rx:u.p[0],ry:u.p[1],vx:0,vy:0,run:0,ox:0,oy:0,wait:Math.random()*.3,ang:0,tg:null}});
 U.forEach(u=>{u.ang=Math.atan2(u.dir[0],-u.dir[1]);const o=(keep[u.n]||0);if(!u.foe&&o)u.ord=o});mark=null;
 U.forEach(u=>u.el=label(u));phase='set';over=0;sel=held=null;$('go').textContent='전투 시작';
 say(U.some(u=>u.shade)?HOW2:HOW);orders()};
// ---- what an illness does (ills.js). frost: asleep for the first six seconds; straw: now and then the body goes stiff and a crow sits down on it; sea: no order is heard, and they run at whoever comes to mind;
// name: nobody is known to them any more, so that none of the ties count (life.js leaves them out)
const NAP=6,STIFF=1.7,rouse=u=>{u.nap=0;u.up=.46;u.cd=.2;num(u,'깨어났다','#a9d4ee');snd('stone',u,{v:.7})};
const stiff=(u,dt)=>{if(u.stf>0){u.t-=dt;u.stf-=dt;if(u.stf<=0){u.stf=0;u.off=.55;u.stn=3.3+Math.random()*2.4;snd('flap',u,{v:.5})}return true}if((u.stn-=dt)>0||u.st==='ult')return false;u.stf=STIFF;u.stiff++;u.hold=u.col||0;u.on=.22;num(u,'굳었다','#f0d27a');snd('caw',u,{v:.8,rate:.94+Math.random()*.16});return true};
const alive=f=>U.filter(u=>u.foe===f&&u.hp>0),cheb=(a,b)=>Math.max(Math.abs(a.p[0]-b.p[0]),Math.abs(a.p[1]-b.p[1]));
const num=(u,t,c,big)=>{const el=document.createElement('div');el.className='n'+(big?' b':'');el.textContent=t;if(c)el.style.color=c;document.body.append(el);for(const q of nums)if(q.u===u&&!q.big===!big&&q.t<.6)q.up++;u.nk=((u.nk||0)+1)%3;nums.push({el,u,big,up:0,lift:0,t:big?-.45:0,x:u.rx+(big?0:[-.10,.14,0][u.nk]),y:u.ry})};
const face=(u,o)=>{const a=Math.round(Math.atan2(o.p[1]-u.p[1],o.p[0]-u.p[0])/(Math.PI/4))*Math.PI/4;u.dir=[Math.round(Math.cos(a)),Math.round(Math.sin(a))]};
// breadth-first path to the nearest free cell that passes the test; returns the next step
const path=(u,ok)=>{const busy=new Set(U.filter(o=>o.hp>0&&o!==u).map(o=>o.p.join())),seen=new Map([[u.p.join(),null]]),q=[u.p];
 while(q.length){const c=q.shift();if(c!==u.p&&ok(c)){let k=c;while(seen.get(k.join())!==u.p)k=seen.get(k.join());return k}
  for(const[a,b]of[[0,1],[1,0],[0,-1],[-1,0],[1,1],[1,-1],[-1,1],[-1,-1]]){const n=[c[0]+a,c[1]+b],k=n.join();if(n[0]<0||n[1]<0||n[0]>7||n[1]>7||busy.has(k)||seen.has(k))continue;seen.set(k,c);q.push(n)}}
 return null};
const gap=(c,o)=>Math.max(Math.abs(o.p[0]-c[0]),Math.abs(o.p[1]-c[1]));
const kid=()=>U.find(u=>u.kid&&u.hp>0),mentor=k=>U.find(u=>u.id===k.mentor&&u.hp>0);
const edge=u=>u.foe||u.kid?0:Math.max(0,u.evil-50)/100;   // 50 -> +0%, 100 -> +50% attack
const TIE={ally:{n:'전우',at:.08,cut:.06,c:'#9fe0a8',d:'옆 칸이면 공격 +8%, 받는 피해 -6%. 한쪽이 쓰러지면 분노한다'},pupil:{n:'사제',at:.06,cut:.04,c:'#a9d0ff',d:'옆 칸이면 공격 +6%, 받는 피해 -4%'},riv:{n:'라이벌',at:.12,cut:-.04,c:'#f2c46a',d:'옆 칸이면 공격 +12%, 받는 피해 +4%'},foe:{n:'앙숙',at:-.10,cut:0,c:'#f0927c',d:'옆 칸이면 공격 -10%'},hate:{n:'원수',at:-.16,cut:0,c:'#ff6a50',d:'옆 칸이면 공격 -16%'}};
let ties=new Map(),KIND='';const tk=(a,b)=>Math.min(a,b)+'-'+Math.max(a,b),tie=(u,v)=>u.foe||v.foe?null:TIE[ties.get(tk(u.id,v.id))];
const near=(u,k)=>{if(u.foe||!ties.size)return 0;let t=0;for(const v of U)if(v!==u&&!v.foe&&v.hp>0&&cheb(u,v)<=1){const q=tie(u,v);if(q)t+=q[k]}return k==='at'?Math.max(-.24,Math.min(.16,t)):Math.max(-.08,Math.min(.10,t))};
const J=u=>JOB[u.job],reach=u=>J(u).reach;
const ALONE=['내 방식대로 한다','명령? 웃기는군','비켜, 내 차례다'],IDLE=['구경이나 하지','알아서들 해','귀찮군'],KILL=['네놈이 더 거슬려','방해된다'];
// the crueller, the likelier: every couple of seconds they may do as they please for a while
const temper=(u,dt)=>{if(u.foe||u.kid||u.evil<50)return;if(u.will){u.will.t-=dt;if(u.will.t<=0||u.will.on&&u.will.on.hp<=0)u.will=null;return}
 u.ask-=dt;if(u.ask>0)return;u.ask=2;if(Math.random()>(u.evil-40)/100*.55)return;
 const mates=alive(0).filter(o=>o!==u),x=Math.random(),say1=(a,c)=>num(u,a[Math.random()*a.length|0],c);stats.will++;u.wild=1;
 if(u.evil>=90&&mates.length&&x<.3){const on=mates.sort((a,b)=>(tie(b,u)===TIE.hate)-(tie(a,u)===TIE.hate)||cheb(a,u)-cheb(b,u))[0];u.will={k:'kill',on,t:2.6};stats.kill++;say1(KILL,'#ff6a50');say('배신! '+u.n+'의 칼끝이 '+on.n+' 쪽으로 향합니다')}
 else if(x<.72){u.will={k:'alone',t:3.4};say1(ALONE,'#e58ad0')}else{u.will={k:'idle',t:1.8};say1(IDLE,'#b8b0c8')}};
// {hit:enemy}, {go:next cell} or nothing
const plan=u=>{if(u.tt>0&&u.by&&u.by.hp>0){const b=u.by;return cheb(b,u)<=reach(u)?{hit:b}:{go:path(u,c=>gap(c,b)<=reach(u))}}
 const foes=alive(1-u.foe),R=reach(u),inR=foes.filter(o=>cheb(o,u)<=R),o=ord(u),k=kid(),w=u.will;if(!foes.length)return{};
 if(w&&w.k==='idle')return{};
 if(w&&w.k==='kill')return cheb(w.on,u)<=R?{hit:w.on}:{go:path(u,c=>gap(c,w.on)<=R)};
 const stay=inR.includes(u.tg)?u.tg:inR.sort((a,b)=>cheb(a,u)*30+a.hp-cheb(b,u)*30-b.hp)[0],to=(f,n=R)=>({go:path(u,c=>gap(c,f)<=n)}),rush=()=>stay?{hit:stay}:{go:path(u,c=>foes.some(f=>gap(c,f)<=R))};
 if(u.kid){if(inR.length)return{hit:stay};const m=u.il==='sea'?null:mentor(u);return m&&cheb(m,u)>1?{go:path(u,c=>gap(c,m)<=1&&!foes.some(f=>gap(c,f)<=1))}:{}}
 if(u.il==='sea'&&!u.foe){if(!u.ear||u.ear.hp<=0)u.ear=foes[Math.random()*foes.length|0];if(cheb(u.ear,u)<=R)return{hit:u.ear};const g=to(u.ear);return g.go?g:rush()}
 if(w&&w.k==='alone'){const b=[...foes].sort((a,b)=>b.max-a.max)[0];if(cheb(b,u)<=R)return{hit:b};const g=to(b);return g.go?g:rush()}
 // a rogue slips past the front line toward whoever is weakest at the back
 if(u.job==='rogue'&&u.fresh&&(o==='rush'||o==='focus')){const b=[...foes].sort((a,b)=>reach(b)-reach(a)||a.hp-b.hp)[0];if(cheb(b,u)<=1)return{hit:b};if((u.moves||0)<9){const g=to(b);if(g.go)return g}}
 if(o==='focus'){if(!mark||mark.hp<=0)mark=[...foes].sort((a,b)=>(b.job==='elder')-(a.job==='elder')||a.hp+cheb(a,u)*12-b.hp-cheb(b,u)*12)[0];if(inR.includes(mark))return{hit:mark};if(inR.length&&cheb(u,mark)>R+1)return{hit:stay};const g=path(u,c=>gap(c,mark)<=R);return g&&!(inR.length&&u.moves>2)?{go:g}:rush()}
 if(o==='hold')return stay?{hit:stay}:foes.some(f=>cheb(f,u)<=R+1||f.st==='atk')?rush():{};
 if(o==='guard'&&k){const t=inR.filter(f=>cheb(f,k)<=1)[0]||stay;if(t)return{hit:t};if(cheb(u,k)>2)return{go:path(u,c=>gap(c,k)<=1)};const f=foes.filter(f=>cheb(f,k)<=3)[0],g=f&&path(u,c=>gap(c,f)<=R&&gap(c,k)<=3);if(g)return{go:g};return foes.every(f=>reach(f)>1)?rush():{}}
 return rush()};
let won=false,sure=0,slow=0,stats={will:0,kill:0},shots=[],dots=[];
// what is heard, from where on the screen it happens
const snd=(k,u,o)=>{if(window.SND&&SND.ctx){let pan=0;try{const[x,z]=W(u.rx,u.ry);pan=(PRJ2([x,0,z])[0]/innerWidth*2-1)*.6}catch(e){}SND.play(k,{pan,...o})}};
const hit=(u,o,mul=1)=>{let d=u.pow*(1+edge(u))*(.85+Math.random()*.3)*mul;const own=u.foe===o.foe;
 if(u.job==='rogue'&&u.fresh){d*=2;num(u,'기습','#9fe0c0')}u.fresh=0;
 if(!u.foe&&!u.kid&&u.evil<50&&U.some(k=>k.evil>=50&&!k.foe&&k.hp>0&&cheb(k,u)<=1))d*=.8;           // friction beside the cruel one
 if(reach(u)>1&&cheb(u,o)<=1)d*=.7;                                                                 // archers and mages are poor up close
 if(!u.foe&&o===mark&&ord(u)==='focus')d*=1.18;
 d*=1+near(u,'at');if(u.rage>T)d*=1.15;
 {const f=u.fx;if(f&&!own){if(f['v'+KIND])d*=1+f['v'+KIND]/100;if(f.kid&&U.some(k=>k.kid&&k.hp>0&&cheb(k,u)<=1))d*=1+f.kid/100;if(f.ally&&U.some(k=>k!==u&&!k.foe&&k.hp>0&&cheb(k,u)<=1&&tie(k,u)===TIE.ally))d*=1+f.ally/100;if(f.first&&!u.struck){d*=1+f.first/100;num(u,'첫 일격','#f2c46a')}}u.struck=1}
 if(o.fx&&o.fx.dodge&&Math.random()*100<o.fx.dodge){num(o,'피함','#9fe0c0');snd('miss',o);return}
 let v=o;if(o.kid){const m=U.find(k=>k.id===o.mentor&&k!==u&&k.hp>0&&cheb(k,o)<=1);if(m){v=m;if(!(m.said>T)){m.said=T+1.2;m.saves=(m.saves||0)+1;num(m,'지킨다','#f2c46a');snd('block',m);nums.at(-1).y+=.9}}}  // the mentor takes the blow
 d*=(J(v).cut||1)*(1-near(v,'cut'))*(1-(v.fx&&v.fx.cut||0)/100);if(!v.foe&&ord(v)==='hold')d*=.95;if(!v.foe&&ord(v)==='guard'&&kid()&&cheb(v,kid())<=2)d*=.86;
 const kx=Math.sign(v.p[0]-u.p[0]),ky=Math.sign(v.p[1]-u.p[1]);v.ox+=kx*.13;v.oy+=ky*.13;v.stop=.05;if(reach(u)<2)u.stop=.05;
 if(U.some(g=>g.wall>0&&g.foe===v.foe&&g.hp>0&&cheb(g,v)<=1))d*=.5;
 if(reach(u)<2&&mul<2)snd(big(u)?'heavy':v.job==='guard'||v.wall>0?'block':'cut',v,{v:big(u)?.9:.8});if(own&&!u.turned){u.turned=1;snd('sting',u,{must:1})}d=Math.max(1,Math.round(d));v.hp-=d;gain(v,8);if(mul===1)gain(u,17);v.fl=1;num(v,d,v.foe?'#fff':'#ff9a84');window.SHK=u.k===6?.05:.018;if(reach(u)<2)for(let i=0;i<6;i++){const a=Math.atan2(ky,kx)+(Math.random()-.5)*1.9,w=2+Math.random()*2.6;dots.push({x:v.rx-kx*.12,y:v.ry-ky*.12,vx:Math.cos(a)*w,vy:Math.sin(a)*w,t:.13+Math.random()*.13,c:v.job==='guard'||v.wall>0?[2.6,2.2,1.2]:v.foe&&KIND==='dead'?[1.1,1.2,1.0]:[2.2,1.1,.6],s:.03+Math.random()*.03})}
 if(v.hp<=0&&v.shade){v.hp=0;v.st='down';v.t=0;v.will=null;v.x=v.rx;v.y=v.ry;v.rise=T+RISE*(.85+Math.random()*.3);snd('shade',v,{v:.5});ring(v.rx,v.ry,16,1.7,[.55,.30,1.1],.5)}
 else if(v.hp<=0){v.hp=0;v.st='down';if(v.job==='elder'&&!u.foe)u.slew=1;if(v.job==='elder')for(const q of U)if(q.shade){if(q.hp>0)ring(q.rx,q.ry,22,2.4,[.6,.35,1.2],.6);q.hp=0;q.st='down';q.t=0;q.rise=1e9}snd(v.foe&&KIND==='dead'?'bones':'fall',v,{must:!v.foe,v:v.foe?.9:1.2});v.by=u.n;v.byOwn=own;if(v.foe&&!u.foe)u.kills=(u.kills||0)+1;if(own)u.betray=v.n;v.t=0;v.will=null;v.x=v.rx;v.y=v.ry;v.fl=.6;if(!v.foe)for(const m of U)if(m!==v&&m!==u&&!m.foe&&m.hp>0&&tie(m,v)===TIE.ally){m.rage=T+6;num(m,'분노','#ff9a5a')}if(!v.foe)say(own?v.n+', 동료 '+u.n+'에게 쓰러짐':v.n+' 쓰러짐')}};
// ---- special moves: the bar fills from hitting and being hit, then they use it by themselves
const gain=(u,n)=>{if(ULT[u.job])u.mana=Math.min(100,u.mana+n*(u.foe?.55:(u.gm||1)*(1+(u.fx&&u.fx.ult||0)/100)))};
const ring=(x,y,n,v,c,t=.45)=>{for(let i=0;i<n;i++){const a=i/n*6.283;dots.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:t*(.8+Math.random()*.4),c,s:.07})}};
const wave=(x,y,kind,R,L)=>fx.push({x,y,kind,R,L,t:0});
const around=(u,o,d)=>U.filter(v=>v.foe!==u.foe&&v.hp>0&&cheb(v,o)<=d);
const ULT={
 sword:{n:'회전 베기',d:'둘레의 적을 모두 벰',f:u=>{around(u,u,1).forEach(v=>hit(u,v,1.7));ring(u.rx,u.ry,30,4.2,[2.4,2.2,1.5]);fx.push({u,t:0},{u:{...u,dir:[-u.dir[0],-u.dir[1]]},t:0})}},
 guard:{n:'철벽',d:'4초간 옆 동료까지 피해 절반, 적의 눈길을 끎',f:u=>{u.wall=4;wave(u.rx,u.ry,2,2.1,.5);around(u,u,3).forEach(v=>{v.tt=3;v.by=u});ring(u.rx,u.ry,34,3.4,[2.4,1.7,.6],.6)}},
 bow:{n:'화살비',d:'넓은 곳에 화살이 쏟아짐',f:u=>{const o=pick1(u);if(!o)return;for(let i=0;i<4;i++)rain.push({u,x:o.rx,y:o.ry,p:[...o.p],t:.12+i*.2})}},
 mage:{n:'서리 폭발',d:'넓게 터지고 1.5초 얼림',f:u=>{const o=pick1(u);if(!o)return;wave(o.rx,o.ry,1,2.5,.5);wave(o.rx,o.ry,1,1.5,.42);ring(o.rx,o.ry,34,5,[.3,1.3,2.1],.5);ring(o.rx,o.ry,20,2.6,[.9,1.9,2.4],.55);around(u,o,1).forEach(v=>{hit(u,v,1.35);v.frz=1.5})}},
 rogue:{n:'그림자 베기',d:'가장 약한 적 뒤로 나타나 크게 벰',f:u=>{const o=[...alive(1-u.foe)].sort((a,b)=>a.hp-b.hp)[0];if(!o)return;ring(u.rx,u.ry,18,2.2,[.9,.5,1.4]);
  const busy=new Set(U.filter(v=>v.hp>0&&v!==u).map(v=>v.p.join())),c=[];for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const n=[o.p[0]+a,o.p[1]+b];if((a||b)&&n[0]>=0&&n[1]>=0&&n[0]<8&&n[1]<8&&!busy.has(n.join()))c.push([n,a*o.dir[0]+b*o.dir[1]])}
  if(!c.length&&cheb(u,o)>1)return;if(c.length){u.p=c.sort((a,b)=>a[1]-b[1])[0][0];u.x=u.rx=u.p[0];u.y=u.ry=u.p[1]}u.tg=o;face(u,o);u.ang=Math.atan2(u.dir[0],-u.dir[1]);ring(u.rx,u.ry,18,2.2,[1.3,.7,2]);fx.push({u,t:0});hit(u,o,2.5)}},
 elder:{n:'한 사람만 남긴다',d:'',f:u=>{wave(u.rx,u.ry,3,3.4,.6);wave(u.rx,u.ry,3,2.1,.45);ring(u.rx,u.ry,54,6.4,[1.9,1.5,.7],.6);fx.push({u,t:0},{u:{...u,dir:[-u.dir[0],-u.dir[1]]},t:0},{u:{...u,dir:[-u.dir[1],u.dir[0]]},t:0},{u:{...u,dir:[u.dir[1],-u.dir[0]]},t:0});around(u,u,2).forEach(v=>hit(u,v,1.15));window.SHK=.12}},
 boss:{n:'대지 강타',d:'',f:u=>{wave(u.rx,u.ry,3,2.6,.55);wave(u.rx,u.ry,3,1.6,.4);ring(u.rx,u.ry,46,5.2,[2.0,.8,.3],.6);around(u,u,1).forEach(v=>{hit(u,v,1.35);v.frz=.8});window.SHK=.14}}};
const pick1=u=>[...alive(1-u.foe)].sort((a,b)=>around(u,b,1).length-around(u,a,1).length)[0];
let rain=[];
const fall=q=>{for(let i=0;i<3;i++)snd('arrow',{rx:q.x,ry:q.y},{at:.05+i*.07,v:.7});for(let i=0;i<9;i++)shafts.push({x:q.x+(Math.random()-.5)*2.7,y:q.y+(Math.random()-.5)*2.7,t:.22+Math.random()*.1});U.filter(v=>v.foe!==q.u.foe&&v.hp>0&&Math.max(Math.abs(v.p[0]-q.p[0]),Math.abs(v.p[1]-q.p[1]))<=1).forEach(v=>hit(q.u,v,.55))};
let shafts=[];
// arrows and spells travel before they land
const loose=u=>{const o=u.tg;snd(u.job==='mage'?'cast':'bow',u,{v:.8});stats[u.n]=(stats[u.n]||0)+1;shots.push({u,o,t:0,len:Math.max(.12,Math.hypot(o.rx-u.rx,o.ry-u.ry)/(u.job==='mage'?8:14)),x:u.rx,y:u.ry})};
const land=q=>{const{u,o}=q;if(o.hp>0||u.job==='mage')snd(u.job==='mage'?'frost':'arrow',o,{v:u.job==='mage'?.62:.9});if(q.u.job==='mage'){const c=[o.rx,o.ry];wave(c[0],c[1],1,1.35,.34);for(let i=0;i<18;i++){const a=Math.random()*6.283,w=1+Math.random()*2.8;dots.push({x:c[0],y:c[1],vx:Math.cos(a)*w,vy:Math.sin(a)*w,t:.2+Math.random()*.26,c:i%3?[.22,.95,1.5]:[1.3,1.9,2.2],s:.028+Math.random()*.045})}
  U.filter(v=>v.foe===o.foe&&v!==o&&v.hp>0&&cheb(v,o)<=1).forEach(v=>hit(u,v,.4))}if(o.hp>0)hit(u,o)};
// attack timing: slow wind-up, quick cut, unhurried recovery
const SW=[.10,.15,.09,.04,.045,.08,.13,.14],DUR=.775,HIT=.36,SPEED=2.25;   // cells per second
const turnTo=(u,dt)=>{const g=Math.atan2(u.dir[0],-u.dir[1]);let d=((g-u.ang+Math.PI)%6.2832+6.2832)%6.2832-Math.PI;const m=dt*13;u.ang+=Math.abs(d)<m?d:Math.sign(d)*m};
const begin=(u,n)=>{u.dir=[Math.sign(n[0]-u.p[0]),Math.sign(n[1]-u.p[1])];u.from=[u.x,u.y];u.len=Math.hypot(n[0]-u.x,n[1]-u.y);u.p=n;u.go=0;u.st='walk'};
const rise=u=>{const L=lord();if(!L||L.hp<=0){u.rise=1e9;return}const busy=new Set(U.filter(o=>o.hp>0).map(o=>o.p.join()));let c=null,m=99;for(let x=0;x<8;x++)for(let y=0;y<8;y++)if(!busy.has(x+','+y)){const d=Math.abs(Math.hypot(x-L.p[0],y-L.p[1])-1.8)+Math.random()*.9;if(d<m){m=d;c=[x,y]}}if(!c)return;u.p=c;u.x=u.rx=c[0];u.y=u.ry=c[1];u.hp=Math.round(u.max*.62);u.st='idle';u.t=0;u.fl=1;u.cd=.5;u.mana=0;u.tg=null;ring(c[0],c[1],22,1.9,[.6,.35,1.25],.55);snd('shade',u,{v:.45,rate:.7})};
const think=(u,dt)=>{if(u.stop>0){u.stop-=dt;return}if(u.frz>0){u.frz-=dt;if(u.hp>0){u.ox*=.9;u.oy*=.9;return}}u.wall=Math.max(0,u.wall-dt);u.tt=Math.max(0,u.tt-dt);
 u.t+=dt;u.cd-=dt;u.fl=Math.max(0,u.fl-dt*6);if(u.off>0)u.off-=dt;if(u.on>0)u.on-=dt;u.ox*=Math.pow(.0008,dt);u.oy*=Math.pow(.0008,dt);turnTo(u,dt);
 // the drawn position trails the logical one, which rounds corners and softens starts and stops
 const px=u.rx,py=u.ry,k=1-Math.exp(-dt*(phase==='set'?18:11));u.rx+=(u.x-u.rx)*k;u.ry+=(u.y-u.ry)*k;u.vel=Math.hypot(u.rx-px,u.ry-py)/Math.max(dt,.001);u.run+=u.vel*dt;
 if(u.st==='down'){if(u.shade&&T>u.rise&&phase==='fight')rise(u);return}
 if(u.nap>0){if(phase==='fight'&&(u.nap-=dt)<=0)rouse(u);return}if(u.up>0){u.up-=dt;return}if(u.il==='straw'&&phase==='fight'&&stiff(u,dt))return;
 if(phase==='fight')temper(u,dt);
 if(u.st==='ult'){const m=ULT[u.job];u.spin=(u.job==='sword'||u.job==='elder')&&u.t>.3&&u.t<.72?(u.t-.3)/.42*6.283:0;if(!u.done&&u.t>.42){u.done=1;m.f(u);window.SHK=.07;snd({sword:'whirl',guard:'guard',bow:'bow',mage:'frost',rogue:'shade',boss:'quake',elder:'whirl'}[u.job]||'heavy',u,{must:1,v:1.15,rate:u.job==='mage'?.8:1})}if(u.t<.95)return;u.st='idle';u.spin=0;u.t=0;u.cd=.35}
 if(u.st==='walk'){u.pace=Math.min(1,(u.pace||0)+dt*5);u.go+=dt*SPEED*J(u).sp*(u.spd||1)*u.pace;const q=Math.min(1,u.go/u.len);u.x=u.from[0]+(u.p[0]-u.from[0])*q;u.y=u.from[1]+(u.p[1]-u.from[1])*q;if(q<1)return;u.st='idle'}
 if(u.st==='atk'){if(!u.done&&u.t>HIT){u.done=1;if(reach(u)>1)loose(u);else{fx.push({u,t:0});snd('swing',u,{v:.7});if(u.tg.hp>0&&cheb(u,u.tg)<=1)hit(u,u.tg);if(u.job==='elder')around(u,u,1).filter(o=>o!==u.tg&&cheb(o,u.tg)<=1).forEach(o=>hit(u,o,.55))}}if(u.t<DUR)return;u.st='idle';u.t=0;u.cd=.25+Math.random()*.3+(J(u).slow||0)}
 if(phase!=='fight')return;if(u.wait>0){u.wait-=dt;return}
 if(u.mana>=100&&u.vel<.6&&!(u.will&&u.will.k!=='alone')&&alive(1-u.foe).some(o=>cheb(o,u)<=(u.job==='rogue'?7:Math.max(1,reach(u))))){const o=alive(1-u.foe).sort((a,b)=>cheb(a,u)-cheb(b,u))[0];u.mana=0;u.st='ult';u.t=0;u.done=0;face(u,o);num(u,ULT[u.job].n,'#ffd76a',1);stats.ult=(stats.ult||0)+1;if(!u.foe||big(u))slow=.32;return}
 const w=plan(u);
 if(w.hit){u.pace=0;u.tg=w.hit;face(u,w.hit);if(u.cd<=0&&u.vel<.5){u.st='atk';u.t=0;u.done=0;u.moves=0}return}
 if(w.go){u.moves=(u.moves||0)+1;begin(u,w.go);return}
 u.stuck=(u.stuck||0)+dt;u.pace=0;const e=alive(1-u.foe).sort((a,b)=>cheb(a,u)-cheb(b,u))[0];if(e)face(u,e)};
// body lean into a blow: back a little, then through, then settle
const lunge=u=>{if(u.st!=='atk')return 0;const t=u.t;if(reach(u)>1)return t<HIT?0:-.10*Math.max(0,1-(t-HIT)/.25);return t<.30?-.10*Math.sin(t/.30*1.57):t<.40?-.10+.40*(t-.30)/.10:.30*Math.max(0,1-(t-.40)/.30)};
const tick=dt=>{T+=dt;U.forEach(u=>think(u,dt));fx=fx.filter(f=>(f.t+=dt)<(f.L||.24));shots.forEach(q=>{if(q.u.job!=='mage')return;q.tr=(q.tr||0)+dt;while(q.tr>.018){q.tr-=.018;const k=Math.min(1,q.t);dots.push({x:q.x+(q.o.rx-q.x)*k+(Math.random()-.5)*.12,y:q.y+(q.o.ry-q.y)*k+(Math.random()-.5)*.12,vx:(Math.random()-.5)*.6,vy:(Math.random()-.5)*.6,t:.16+Math.random()*.16,c:[.12,.62,1.15],s:.035+Math.random()*.045})}});
 rain=rain.filter(q=>{q.t-=dt;if(q.t>0)return true;fall(q);return false});shafts=shafts.filter(q=>(q.t-=dt)>0);
 shots=shots.filter(q=>{q.t+=dt/q.len;if(q.t<1)return true;land(q);return false});dots=dots.filter(q=>{q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=.94;q.vy*=.94;return(q.t-=dt)>0});
 if(phase==='fight'){const a=alive(0).length,b=U.some(u=>u.foe&&!u.shade&&u.hp>0);if(!a||!b){over+=dt;if(over>.7){phase='end';$('go').textContent='결과 보기';$('go').hidden=false;$('spd').hidden=true;won=a>0;say(a?'이겼다':'모두 쓰러졌다');if(BATTLE.sealed)BATTLE.sealed(result(false));if(BATTLE.watch)BATTLE.watch()}}}};
// what sits on them or floats above: always while they are being placed, in the fight only the crow comes and goes
const ailing=(u,me,col,d8,lies)=>{const c=u.look.cast;if(u.il==='straw'){ILL.lay();const[dx,H]=ILL.crown(c,Math.min(col,21),d8),s=me.s,b={x:me.x+dx/23*s,z:me.z+.03,s},fl=Math.floor(T*11+u.k)%2?'fly':'fly2';if(phase==='set')return[ILL.over(me,c,col,d8,T,u.k)];if(u.off>0){const q=1-u.off/.55;return[{...b,x:b.x-q*1.5,c:ILL.at[fl],up:H-3+q*46}]}if(u.stf>0){if(u.on>0){const q=u.on/.22;return[{...b,x:b.x+q*1.1,c:ILL.at[fl],up:H-3+q*30}]}return[{...b,c:ILL.at[u.k&1?'crow':'crow2'],up:H-3}]}return[]}
 if(u.il==='frost')return lies&&u.nap>0?[{x:me.x+.46*u.s,z:me.z+.03,s:me.s*1.3,c:ILL.at[(ILL.lay(),(T*1.6+u.k*.4)%2<1)?'zz':'zz2'],up:15+Math.sin(T*1.5)*1.2}]:[];
 return u.il==='sea'&&phase==='set'?[ILL.over(me,c,Math.min(col,21),d8,T,u.k)]:[]};
window.STEP=dt=>{dt*=phase==='fight'?speed:1;if(slow>0){slow-=dt;tick(dt*.35)}else tick(dt);carry(dt);
 // the cell they came from, or in the first fight the cell they are asked to go to
 window.GRID=phase==='set'?side:0;const who=held&&from.go?held:armed&&sel?sel:null,hs=who&&(tip1&&tip1.n===who.n&&aim?tip1.c:who.p);window.CELL=phase!=='set'?null:[...(aim&&okCell(aim)?aim:tip1&&!held?tip1.c:[-9,-9]),...(hs||[-9,-9])];
 window.SHOT=shots.map(q=>{const[x,z]=W(q.x+(q.o.rx-q.x)*q.t,q.y+(q.o.ry-q.y)*q.t),m=q.u.job==='mage';return{x,z:z-.55,a:m?T*9:Math.atan2(-(q.o.ry-q.y)*RZ/1.3,q.o.rx-q.x),l:m?.19:.34,w:m?.045:.035,c:m?[.8,1.7,2.1]:[2.2,2,1.5]}}).concat(shots.filter(q=>q.u.job==='mage').flatMap(q=>{const[x,z]=W(q.x+(q.o.rx-q.x)*q.t,q.y+(q.o.ry-q.y)*q.t),a=T*9;return[{x,z:z-.55,a:a+1.571,l:.19,w:.045,c:[.8,1.7,2.1]},{x,z:z-.55,a:.785,l:.15,w:.15,c:[.05,.30,.52]}]})).concat(shafts.map(q=>{const[x,z]=W(q.x,q.y);return{x,z:z-q.t*9,a:Math.PI/2,l:.38,w:.03,c:[2.3,2.1,1.5]}}));
 window.DOT=dots.map(q=>{const[x,z]=W(q.x,q.y);const c=q.c||[.7,2,2.2],k=Math.min(1,q.t*3.2);return{x,z:z-.45,s:q.s||.05,c:c.map(v=>v*k)}});
 window.EX=U.flatMap(u=>{const d8=((Math.round(-(u.ang+u.spin)/(Math.PI/4))%8)+8)%8,down=u.st==='down',lies=!down&&(u.nap>0||u.up>0);let col;
  if(lies)col=u.nap>0?25:22+Math.min(3,Math.floor(u.up/.46*4));else if(u.stf>0)col=u.hold;else if(down)col=22+(u.t<.13?0:u.t<.30?1:u.t<.46?2:3);else if(u.st==='ult'){const t=u.t;col=t<.15?14:t<.30?15:t<.42?16:t<.50?17:t<.72?18:t<.84?20:21}else if(u.st==='atk'){let i=0,s=u.t;while(i<7&&s>SW[i])s-=SW[i++];col=14+i}else if(u.vel>.35)col=6+Math.floor(u.run*11.2/u.s)%8;else col=Math.floor((T+u.x*.7+u.k*.31)*4.5)%6;u.col=col;
  const L=lunge(u),n=Math.hypot(...u.dir)||1,[ox,oy]=slot(u.k),[x,z]=W(u.rx+u.ox+u.dir[0]/n*L,u.ry+u.oy+u.dir[1]/n*L),b=held===u?from.go&&!aim?{dm:.4}:{fl:.25}:hov===u&&phase==='set'?{fl:.16}:{};if(u.shade&&down&&u.t>.30)return[];
  const aside=u.look&&u.look.cast&&col>13&&col<22?-CASTS.shift(u.look.cast)[col-14]*Math.sin(d8*Math.PI/4)/23*.8*u.s:0,me={x:x+aside,z,c:[ox+col*72,oy+d8*72],s:.8*u.s,fl:Math.max(u.fl*.7,u.frz>0&&!down?.28:0),flat:(down||lies)&&col>23?(col===24?26:32):0,dm:down?Math.min(1,Math.max(0,u.t-.5)*1.4):0,...b};
  // the child on the back moves with them; when they fall it sits beside them
  const L1=u.babe?[me,{...me,z:z+.012,c:[col*72,d8*72],flat:0}]:[me];if(u.il&&!u.foe&&!down)L1.push(...ailing(u,me,lies?25:col,d8,lies));return L1});
 window.FX=fx.map(({u,t,kind,x:X,y:Y,R,L})=>{if(kind){const[x,z]=W(X,Y);return{x,z:z-.2,a:0,k:1,t:t/L,k2:kind,s:1,R}}const[x,z]=W(u.rx+u.dir[0]*.45,u.ry+u.dir[1]*.45);return{x,z:z-.35,a:Math.atan2(-u.dir[1],u.dir[0]),k:t<.12?1:1-(t-.12)/.12,t:t/.24,s:u.s}});
 U.forEach(u=>{if(u.il&&!u.foe){const q=u.il==='straw'&&(phase==='set'||u.stf>0)?.30:u.il==='sea'&&phase==='set'?.36:0;u.lift=(u.lift??q)+(q-(u.lift??q))*(1-Math.exp(-dt*14))}const[x,z]=W(u.rx,u.ry),[px,py]=PRJ2([x,0,z]);const hy=headY(u);u.el.style.transform=`translate(${px|0}px,${hy-3|0}px) translate(-50%,-100%)`;if(u.nm.textContent){let back=0,front=0,full=0;for(const v of U)if(v!==u&&v.hp>0){const[a,b]=W(v.rx,v.ry),[qx,qy]=PRJ2([a,0,b]),d=qy-py;if(Math.abs(qx-px)<30){if(d<-14&&d>-(py-hy)*1.45)back=1;if(d>14&&d<(py-hy)*1.6)front=1}if(d>0&&v.nm.textContent&&v.ns!==1&&Math.abs(qx-px)<(u.n.length+v.n.length)*6.5){const y=headY(v);if(y-30<py+20&&y>py)full=1}}if(u.il&&!u.foe&&!!back!==u.bk){u.bk=!!back;tagged(u)}const s=back?front?2:full?phase==='set'?0:2:1:0;if(s!==u.ns){u.ns=s;u.nm.style.opacity=s===2?0:1}u.nm.style.transform=s===1?`translateY(${py-hy+(u.mb?24:21)+(u.tw?innerWidth>=900&&innerHeight>=600?15:13:0)|0}px)`:''}u.el.style.opacity=u.hp>0&&(px||py)?1:0;u.bar.style.width=u.hp/u.max*100+'%';if(u.mb)u.mb.style.width=u.mana+'%'});
 links();finger(dt);
 nums=nums.filter(q=>{q.t+=dt;q.lift+=(q.up-q.lift)*(1-Math.exp(-dt*16));const[x,z]=W(q.x,q.y),[px,py]=PRJ2([x,1.6,z-1.4]),t=q.t+(q.big?.45:0),k=1-Math.pow(1-Math.min(1,t/.34),3),pop=t<.05?.6+t*18:1+Math.max(0,.5-(t-.05)*4.2);q.el.style.transform=`translate(${px|0}px,${py-k*16-q.lift*(q.big?19:16)|0}px) translate(-50%,0) scale(${(pop*(q.big?1:1-.26*Math.min(1,q.lift))).toFixed(2)})`;q.el.style.opacity=q.t>.5?Math.max(0,1-(q.t-.5)/.18).toFixed(2):1;if(q.t>.68)q.el.remove();return q.t<=.68})};
// for the very first fight: a finger that shows how somebody is carried from here to there
let tip1=null,fg=null,ft=0;const finger=dt=>{const u=tip1&&phase==='set'&&!held&&U.find(u=>u.n===tip1.n);if(!u){if(fg)fg.hidden=true;return}if(!fg){fg=document.createElement('div');fg.id='fg';document.body.append(fg)}fg.hidden=false;ft=(ft+dt)%2.6;const[x,z]=W(u.x,u.y),[X,Z]=W(...tip1.c),a=PRJ2([x,0,z-.75*u.s]),b=PRJ2([X,0,Z-.75*u.s]),k=Math.max(0,Math.min(1,(ft-.55)/1.15)),q=k*k*(3-2*k);
 fg.style.transform=`translate(${a[0]+(b[0]-a[0])*q|0}px,${a[1]+(b[1]-a[1])*q|0}px)`;fg.style.opacity=ft<.2?ft*5:ft>2.2?Math.max(0,(2.6-ft)*2.5):1;fg.classList.toggle('dn',ft>.4&&ft<1.95)};
// names and bars stand over the head: what they may cover is the boots of the row behind, never a face
const headY=u=>{const[x,z]=W(u.rx,u.ry);return PRJ2([x,0,z-(u.nap>0?.92:(u.high||(u.babe?2.02:1.62))+(u.lift||0))*u.s])[1]};
let tags=[];
const links=()=>{const L=[];if(phase==='set'&&ties.size){const A=U.filter(u=>!u.foe),at=u=>u===held&&from.go&&aim&&okCell(aim)?aim:u.p;
  for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const q=tie(A[i],A[j]),a=at(A[i]),b=at(A[j]);if(q&&Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]))<=1)L.push([q,a,b])}}
 while(tags.length<L.length){const d=document.createElement('div');d.className='tie';document.body.append(d);tags.push(d)}
 // each word looks for a place where it hides no face and no name: under the two, beside them, between them
 if(!L.length){tags.forEach(d=>d.hidden=true);return}
 const slim=innerWidth<600,busy=[];U.forEach(u=>{const[x,z]=W(u.rx,u.ry),[px,py]=PRJ2([x,0,z]),h=headY(u),f=(py-h)*.55;busy.push([px-f*.62,h,px+f*.62,h+f,6]);const w=u.foe?46:Math.max(46,u.n.length*13);busy.push([px-w/2,h-(u.foe||u.ns===1?10:26),px+w/2,h-2,4]);if(u.ns===1)busy.push([px-w/2,py+1,px+w/2,py+21,7]);busy.push([px-9,h+f,px+9,py,1])});
 tags.forEach((d,i)=>{const l=L[i];d.hidden=!l;if(!l)return;const[q,a,b]=l,A=PRJ2(((w)=>[w[0],0,w[1]])(W(...a))),B=PRJ2(((w)=>[w[0],0,w[1]])(W(...b))),t=slim?q.n:q.n+(q.at>0?' +':' -')+Math.round(Math.abs(q.at*100))+'%';if(d.textContent!==t){d.textContent=t;d.style.color=q.c}
  const w=slim?t.length*12+12:t.length*8.5+14,h=18,mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2,lo=Math.max(A[1],B[1]),wd=Math.abs(A[0]-B[0])/2;let best=null;
  [[mx,lo+11],[mx,my+11],[mx,my-6],[mx,my-16],...[-1,1].flatMap(s=>[[mx+s*(wd+w/2+15),my+2],[mx+s*(wd+w/2+15),my-14],[mx+s*(wd+w/2+15),lo+8],[mx+s*(wd+w/2+22),my-26]])].forEach(([x,y],k)=>{const X=Math.max(w/2+3,Math.min(innerWidth-w/2-3,x)),r=[X-w/2,y-h/2,X+w/2,y+h/2];let c=k*6+Math.hypot(X-mx,y-my)*.6;for(const o of busy){const ox=Math.min(r[2],o[2])-Math.max(r[0],o[0]),oy=Math.min(r[3],o[3])-Math.max(r[1],o[1]);if(ox>0&&oy>0)c+=ox*oy*o[4]}if(!best||c<best[0])best=[c,X,y,r]});
  busy.push([...best[3],9]);d.style.transform=`translate(${best[1]|0}px,${best[2]|0}px) translate(-50%,-50%)`})};
// ---- orders for everyone; tap a mercenary for their own order, class and temper
let tab='ord';const NOTE=e=>(e>50?'공격력 +'+(e-50)+'%. ':'')+(e<50?'명령을 잘 따라요':e<70?'가끔 제멋대로 굴어요':e<90?'자주 제멋대로 굴어요':'동료를 공격하기도 해요');
const orders=()=>{const set=phase==='set',u=sel;$('ord').hidden=!set;$('all').hidden=!set||!u;if(!set){U.forEach(a=>{if(a.il&&!a.foe){a.iw='';tagged(a,1)}});if(BATTLE.watch)BATTLE.watch();return}tab='ord';
 $('who').textContent=!u?'전체 명령':u.kid?u.n+' · 아이':u.n+' · '+J(u).n;$('tabs').hidden=true;[...$('tabs').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===tab));
 const O=$('opts'),cur=u?u.ord||team:team;
 if(u&&u.il==='sea'&&!u.kid){O.innerHTML=Object.entries(ORD).filter(([k])=>k!=='guard'||kid()).map(([k,v])=>`<button disabled aria-pressed="false">${v[0]}</button>`).join('');$('desc').textContent='“뭐라고요? 파도가 커서 안 들려요.”'}
 else if(u&&u.kid){O.innerHTML='';$('desc').textContent='아직 명령을 받지 않아요. 스승 뒤에 붙어 있어요'}
 else if(tab==='ord'){O.innerHTML=Object.entries(ORD).filter(([k])=>k!=='guard'||kid()).map(([k,v])=>`<button data-o="${k}" aria-pressed="${k===cur}">${v[0]}</button>`).join('');$('desc').textContent=cur==='focus'&&lord()?HOW3:ORD[cur][1]}
 else if(tab==='job'){O.innerHTML=['sword','guard','bow','mage','rogue'].map(k=>`<button data-j="${k}" aria-pressed="${k===u.job}">${JOB[k].n}</button>`).join('');$('desc').textContent=J(u).d+'. 필살기 '+ULT[u.job].n+': '+ULT[u.job].d}
 else{O.innerHTML=`<label for="ev">악 <b id="evn">${u.evil}</b></label><input id="ev" type="range" min="0" max="100" value="${u.evil}">`;$('desc').textContent=NOTE(u.evil);
  $('ev').oninput=e=>{u.evil=+e.target.value;$('evn').textContent=u.evil;$('desc').textContent=NOTE(u.evil)}}
 if(u&&u.il&&(u.il!=='sea'||u.kid))$('desc').innerHTML+=`<br><span style="color:${u.ilc}">${u.iln}: ${u.ilt}</span>`;
 if(u&&ties.size){const t=U.filter(v=>v!==u&&tie(u,v)).map(v=>`<span style="color:${tie(u,v).c}">${tie(u,v).n} ${v.n}</span>`);if(t.length)$('desc').innerHTML+='<br>'+t.join(' · ')}
 if(BATTLE.watch)BATTLE.watch();
 U.filter(a=>!a.foe).forEach(a=>{const o=a.il!=='sea'&&a.ord&&a.ord!==team?ORD[a.ord][0]:'';a.ow=o;a.iw=a.il?a.iln+(o?' · '+o:''):'';tagged(a,1);a.el.classList.toggle('s',a===sel)})};
const setJob=(u,j)=>{u.job=j;u.hp=u.max=Math.round(u.base*JOB[j].hp);u.pow=u.at*JOB[j].at;paint(u.k,JOB[j].g)};
// ---- placement. Two ways, mouse or finger: drag someone to a cell, or press someone and then press a cell. Landing on a comrade swaps the two
const cellOf=(x,y)=>[Math.round(x),Math.round(y)],ground=e=>{const[x,z]=GND(e.clientX,e.clientY);return[x/1.3+3.5,(G0-z)/RZ+3.58]},cellAt=e=>{const g=ground(e);return cellOf(g[0],g[1]-.08)};
const okCell=c=>c[0]>=0&&c[1]>=0&&c[0]<8&&c[1]<8&&mineCell(...c),on=(c,not)=>U.find(k=>k!==not&&k.p.join()===c.join());
const settle=u=>{u.x=u.p[0];u.y=u.p[1]};
// '' when nothing changed
const place=(u,c)=>{if(!okCell(c)||u.p.join()===c.join())return'';const o=on(c,u);if(o){o.p=u.p;settle(o)}u.p=c;settle(u);snd('place',u);return o?`${u.n}, ${o.n} 자리 바꿈`:`${u.n} 이동`};
// how somebody stands on the glass: their boots, and how far up the head reaches. Where they belong counts, not where they still hurry to it from
const stand=u=>{const[x,z]=W(u.x,u.y),[px,py]=PRJ2([x,0,z]);return[px,py,py-PRJ2([x,0,z-(u.high||(u.babe?2.02:1.62))*u.s])[1]]};
// a finger takes whoever's body is nearest. The larger the figures on the screen, the wider it reaches
const grasp=()=>{const u=U.find(u=>!u.foe);return Math.max(42,u?stand(u)[2]*.56:0)};
const pick=(e,max=grasp())=>{let b=null,m=max;U.filter(u=>!u.foe).forEach(u=>{const[x,z]=W(u.x,u.y),[px,py]=PRJ2([x,0,z-.8*u.s]),d=Math.hypot(e.clientX-px,e.clientY-py);if(d<m){m=d;b=u}});return b};
const toCell=(e,c)=>{if(!okCell(c)||on(c))return grasp();const[x,z]=W(...c),[px,py]=PRJ2([x,0,z]);return Math.hypot(e.clientX-px,e.clientY-py)};
// a mouse takes what it points at: the body from the hat to the boots, whoever stands in front first; then the cell somebody stands on; then the name over a head.
// When somebody is already chosen, a hat that reaches into an empty cell behind does not get in the way of that cell
const under=(e,to)=>{const X=e.clientX,Y=e.clientY,free=to&&okCell(to)&&!on(to);let b=null,m=-1e9;
 for(const u of U)if(!u.foe){const[x,y,h]=stand(u);if(Math.abs(X-x)<h*.36&&Y>y-h*(free?.68:1.03)&&Y<y+h*.1&&y>m){m=y;b=u}}if(b||free)return b;
 const c=cellAt(e),o=on(c);if(o&&!o.foe)return o;
 for(const u of U)if(!u.foe){const[x,y,h]=stand(u);if(Math.abs(X-x)<Math.max(30,h*.36)&&Y>y-h-30&&Y<=y-h&&y>m){m=y;b=u}}return b};
// the cell of ours nearest to a place on the ground, when it is not far outside
const ours=(x,y,far)=>{let b=null,m=far+.5;for(let c=0;c<8;c++)for(let r=0;r<8;r++)if(mineCell(c,r)){const d=Math.max(Math.abs(x-c),Math.abs(y-r));if(d<m){m=d;b=[c,r]}}return b};
let armed=false,aim=null,from=null,hov=null,pin=null;   // armed: someone is chosen and the next press says where to; aim: the cell a drag or the mouse points at; hov: who would be taken by a press; pin: where the mouse was when it chose
const drop=()=>{if(held)settle(held);held=null;aim=null;from=null;hov=null;$('c').style.cursor=''};
// what the mouse stands over, before anything is pressed. As long as it has not left the place where it chose somebody, it still means them, even if their hat covers the cell behind
const still=e=>armed&&pin&&Math.hypot(e.clientX-pin[0],e.clientY-pin[1])<8;
const hover=e=>{if(phase!=='set'||held||e.pointerType==='touch')return;const g=ground(e),to=armed?ours(g[0],g[1]-.08,.6):null;if(still(e))hov=sel;else{pin=null;hov=under(e,to)}aim=armed?hov&&hov!==sel?hov.p:!hov&&to&&!on(to)?to:null:null;$('c').style.cursor=hov?armed?'pointer':'grab':aim?'pointer':''};
// under a finger the figure keeps its place beside it, so that it can be seen. In the hand of a mouse it comes to the pointer in a tenth of a second, and the cell pointed at is the cell it goes to
// until the mouse has really gone somewhere it only tugs at them: a slip of the hand is a press. Really means into another cell, or a fifth of a body from where it began
const gone=(f,c)=>f.gone=f.gone||f.far>=Math.max(12,f.h*.12)&&c.join()!==f.c||f.far>=Math.max(16,f.h*.2);
const carry=dt=>{if(!held||!from||!from.go||!from.fine)return;if(from.gone)from.k*=Math.exp(-dt*24);held.x=held.rx=from.g[0]+from.ox*from.k;held.y=held.ry=from.g[1]-.14+(from.oy+.14)*from.k};
const undo=()=>{const h=held&&from&&from.go;if(!h&&!armed)return false;drop();armed=false;sel=null;say(h?'제자리로 돌려놓았어요':HOW);orders();return true};
addEventListener('DOMContentLoaded',()=>{const cv=$('c');
 cv.addEventListener('pointerdown',e=>{if(phase!=='set'||held||!e.isPrimary||e.button>0)return;const fine=e.pointerType!=='touch',g=ground(e),c=fine?ours(g[0],g[1]-.08,.6)||cellAt(e):cellAt(e),near=fine?still(e)?sel:under(e,armed?c:null):pick(e,armed?toCell(e,c):undefined);
  // second press: an empty cell of ours moves them there. Heads reach into the cell behind, so whichever is nearer the finger wins, the body or the middle of the cell
  if(armed&&sel&&!near&&okCell(c)&&!on(c)){const t=place(sel,c);armed=false;sel=null;say(t||HOW);orders();hover(e);return}
  const u=near||(fine?null:armed&&on(c)&&!on(c).foe?on(c):pick(e));if(!u){armed=false;sel=null;say(HOW);orders();hover(e);return}
  held=u;hov=null;aim=null;snd('lift',u);from={x:e.clientX,y:e.clientY,go:false,fine,k:1,g,far:0,h:stand(u)[2],c:cellAt(e).join(),ox:u.x-g[0],oy:u.y-g[1],was:armed?sel:null};cv.setPointerCapture(e.pointerId)});
 cv.addEventListener('pointermove',e=>{if(phase!=='set')return;if(!held)return hover(e);if(!e.isPrimary)return;
  const w=Math.hypot(e.clientX-from.x,e.clientY-from.y),g=from.g=ground(e);from.far=Math.max(from.far,w);
  if(!from.go){if(w<(from.fine?6:9))return;from.go=true;armed=false;sel=held;orders()}
  if(from.fine)aim=gone(from,cellAt(e))?ours(g[0],g[1]-.08,.6):held.p;else{held.x=held.rx=g[0]+from.ox;held.y=held.ry=g[1]+from.oy;aim=ours(held.x,held.y,.5)}
  const o=aim&&on(aim,held);hov=o||null;cv.style.cursor=aim?'grabbing':'not-allowed'});
 cv.addEventListener('pointerup',e=>{if(!held||!e.isPrimary)return;const u=held,f=from,c=aim;let t='';
  // no hand is perfectly still: whoever slipped a little and is still on the same cell was pressed, not carried
  if(f.go&&(f.fine?!f.gone:c&&c.join()===u.p.join()&&f.far<Math.max(14,f.h*.2)))f.go=false;
  if(f.go){t=c?place(u,c)||HOW:'우리 진영 안에만 놓을 수 있어요';sel=null;armed=false}
  else if(f.was&&f.was!==u){t=place(f.was,u.p);sel=null;armed=false}      // pressed one, then another
  else if(f.was===u){sel=null;armed=false;t=HOW}                          // pressed the same one again
  else{sel=u;armed=true;pin=[e.clientX,e.clientY];t=`${J3(u.n)} 옮길 칸이나 자리를 바꿀 동료를 누르세요`}
  drop();say(t);orders();hover(e)});
 for(const k of['pointercancel','lostpointercapture'])cv.addEventListener(k,()=>{if(held){drop();sel=null;armed=false;say(HOW);orders()}});
 cv.addEventListener('pointerleave',()=>{if(!held&&(hov||aim)){hov=null;aim=null;cv.style.cursor=''}});
 // the right button or Esc puts back whoever is in the hand, or lets go of whoever was chosen
 cv.addEventListener('mousedown',e=>{if(e.button===2&&phase==='set')undo()});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&phase==='set'&&!document.body.classList.contains('over')&&undo()){e.preventDefault();e.stopImmediatePropagation()}},true);
 $('go').onclick=()=>{if(phase==='set'){drop();armed=false;phase='fight';sel=null;U.forEach(u=>u.el.classList.remove('s'));$('go').textContent='후퇴';$('spd').hidden=false;sure=0;say(ORD[team][0]+' 명령으로 싸웁니다');orders();U.forEach(u=>{if(!u.foe&&u.il==='sea')num(u,'뭐라고요?','#7fc4e8');if(!u.foe&&u.il==='name')num(u,'누구시죠?','#d3cfdb')})}else if(phase==='fight'){if(!sure){sure=1;$('go').textContent='정말 물러날까?';setTimeout(()=>{if(phase==='fight'){sure=0;$('go').textContent='후퇴'}},2500);return}won=false;finish(true)}else if(phase==='end')finish(false)};
 $('spd').onclick=()=>{speed=speed%3+1;$('spd').textContent=speed+'배속'};
 $('opts').onclick=e=>{const o=e.target.dataset.o,j=e.target.dataset.j;if(o){BATTLE.ordered=true;if(sel){sel.ord=o;armed=false;say(HOW)}else{team=o;U.forEach(u=>u.ord=undefined)}orders()}else if(j&&sel){setJob(sel,j);orders()}};
 $('tabs').onclick=e=>{if(e.target.dataset.t){tab=e.target.dataset.t;orders()}};
 $('all').onclick=()=>{sel=null;armed=false;say(HOW);orders()};
  ready.then(async()=>{if(!window.READY)return;await READY;window.PAINTED=1})});
// ---- the door to the rest of the game
const drawn={},FACES=new Map(),ready=Promise.resolve(),PLACE9=/^(3744|4752),(\d+)$/;
const dress=(k,look,g,at)=>{if(window.NOPAINT)return;   // tests that never look at the screen
 const s=(at||slot(k))+'',w=wide(k),key=JSON.stringify(look)+g+w,m=PLACE9.exec(s);if(drawn[s]===key)return;
 // on the right side of the sheet two narrow places lie where one wide one can be: whoever comes wipes out what was there
 if(m){const o=(m[1]==='3744'?'4752,':'3744,')+m[2];if(w===1872||drawn[o]&&drawn[o].endsWith('1872')){delete drawn[o];late.delete(o)}}
 drawn[s]=key;LOOK[k]=clad(look);paint(k,g,at)};
// one after the other, so that a square full of people does not stop the picture for a moment
// where every frame takes long, more of them at a time, or the last would come many seconds after the first
const line1=[];let busy=0,lap=0;const soon=(...a)=>{line1.push(a);if(!busy){busy=1;lap=performance.now();const go=()=>{const t=performance.now(),room=Math.min(140,(t-lap)*.4);do{const q=line1.shift();if(!q){busy=0;return}dress(...q.slice(0,4));q[4]&&q[4]()}while(line1.length&&performance.now()-t<room);lap=performance.now();setTimeout(go,line1.length?12:0)};setTimeout(go,0)}},unsoon=()=>{line1.length=0};
const result=flee=>({won,flee,units:U.filter(u=>!u.foe).map(u=>({id:u.id,down:u.hp<=0,by:u.by&&(u.by.n||u.by),byOwn:u.byOwn,saves:u.saves||0,kills:u.kills||0,betray:u.betray,wild:u.wild,...(u.slew?{slew:1}:{}),...(u.stiff?{stiff:u.stiff}:{})}))});
const finish=flee=>{const res=result(flee);leave();const f=done;done=null;f&&f(res)};
const leave=()=>{phase='idle';tags.forEach(d=>d.hidden=true);U.forEach(u=>u.el.remove());nums.forEach(q=>q.el.remove());U=[];nums=[];fx=[];shots=[];dots=[];rain=[];shafts=[];document.body.classList.remove('war');orders()};
const high=l=>l&&l.cast?CASTS.tall(l.cast)/23*.8+.03:0;
const FK={sword:[5,9],rogue:[5,9],guard:[8,10],bow:[7,11],mage:[7,11],boss:[6,6],shade:[5,5]},HEAD={dead:'망자 대장',bandit:'두목',lord:'기사'};
// party: [{id,n,hp,at,job,evil,kid,mentor,look,s}], foes: [job], kind: whose banner, scale: how tough
// o: the one fight that is not like the others: {boss:[hp,at], shade:[hp,at], look: a shadow's picture}
window.BATTLE={TIE,soon,unsoon,load(party,foes,kind,scale,name,cb,chief,pairs,tut,o){TOWN.leave();done=cb;BATTLE.tut=!!tut;BATTLE.ordered=false;tip1=null;HD=tut?66:0;KIND=kind;ties=new Map((pairs||[]).map(([a,b,k])=>[tk(a,b),k]));title=name;FH=FA=scale;team='rush';side=tut?1:o?3:1+(Math.random()*4|0);   // he is met face to face
  $('place').textContent=name;
  // nobody begins right behind somebody else, from whichever side the fight is seen
  const mel=party.filter(p=>!p.kid&&JOB[p.job].reach<2),far=party.filter(p=>!p.kid&&JOB[p.job].reach>1),pos={};
  mel.forEach((p,i)=>pos[p.id]=[[3,1],[5,1],[1,1],[6,2],[2,2]][i]);far.forEach((p,i)=>pos[p.id]=[[4,2,6,0,7][i],3]);if(tut){const g=party.find(p=>p.job==='guard'),m=party.find(p=>p.job==='mage');if(g)pos[g.id]=[3,3];if(m)pos[m.id]=[5,0]}   // he waits to be put where he belongs
  party.filter(p=>p.kid).forEach((p,i)=>{const m=pos[p.mentor]||[3+i,1];const on=(a,b)=>Object.values(pos).some(q=>q[0]===a&&q[1]===b);let c=null,m0=99;for(const[a,b]of[[-1,1],[1,1],[0,1],[-1,0],[1,0],[-1,-1],[1,-1],[0,-1]]){const x=m[0]+a,y=m[1]+b;if(x<0||x>7||y<0||y>3||on(x,y))continue;const n=[[1,0],[-1,0],[0,1],[0,-1]].filter(([u,v])=>on(x+u,y+v)).length;if(n<m0){m0=n;c=[x,y]}}if(!c)for(let y=3;y>=0&&!c;y--)for(let x=0;x<8&&!c;x++)if(!on(x,y))c=[x,y];pos[p.id]=c});
  party.forEach(p=>clad(p.look));ALLY=party.map((p,i)=>({...p,k:i,high:high(p.look)}));PA=party.map(p=>pos[p.id]);
  unsoon();{const c=party.find(p=>p.babe);if(c)dress('babe',c.babe.look,c.babe.g,[0,0])}party.forEach((p,i)=>dress(i,p.look,(p.kid?6:JOB[p.job].g)+(p.sex==='f'?7:0)));
  // every second one of a kind is somebody else
  const seen={},who=foes.map(j=>{const n=seen[FK[j][0]]=(seen[FK[j][0]]??(BATTLE.turn??title.length%2))+1,l=j==='shade'?o.look:j==='boss'&&chief?chief.look:{cast:CASTS.foe(kind,j,n)},k=FK[j][n&1];dress(k,l,j==='boss'?5:{guard:1,bow:2,mage:2}[j]||0);return[k,l]});
  let f=0,b=0;const fc=[[3,0],[5,1],[1,1],[7,1],[2,2],[6,0],[0,2],[4,1]],BASEF={sword:[92,13],guard:[88,14],bow:[92,13],boss:[200,19],...o};
  FOE=foes.map((j,i)=>({n:j==='boss'?(chief?chief.n:HEAD[kind]||'대장'):j==='shade'?'그림자':JOB[j].n,k:who[i][0],look:who[i][1],high:high(who[i][1]),hp:BASEF[j][0],at:BASEF[j][1],job:j==='shade'?'sword':o&&j==='boss'?'elder':j,...(j==='boss'?{s:o?1.2:1.18}:j==='shade'?{s:1.12,shade:1}:{})}));let sh=0;PF=foes.map(j=>j==='shade'?[[2,2],[6,2],[1,1],[7,1],[4,3]][sh++]:o&&j==='boss'?[4,1]:j==='boss'?[4,2]:j==='bow'?[[6,1,3,5][b++],3]:fc[f++]);
  WORLD.use('battle');document.body.classList.remove('title');document.body.classList.add('war');$('spd').hidden=true;speed=BATTLE.speed||1;$('spd').textContent=speed+'배속';setup()},
 // somebody walking, as a plain picture: six ways of standing and eight of stepping, in eight directions
 strip(look){clad(look);const c=document.createElement('canvas');c.width=1008;c.height=576;const x=c.getContext('2d'),f=()=>{const A=CASTS.sheet(look.cast);if(!A)return false;const Q=CASTS.lut(look.cast),o=new ImageData(1008,576),d=new Uint32Array(o.data.buffer);for(let y=0;y<576;y++)for(let X=0;X<1008;X++)d[y*1008+X]=Q[A[y*1872+X]];x.putImageData(o,0,0);return true};if(!f())strips.push(f);return c},
 face(look,g,babe){clad(look);const key=JSON.stringify([look,babe?babe.look:0]);let u=FACES.get(key);if(u)return u;const c=document.createElement('canvas');c.width=c.height=40;const o=CASTS.face(look.cast);
  if(babe){const b=CASTS.face(babe.look.cast,CASTS.cut(look.cast)-CASTS.cut(babe.look.cast)),d=new Uint32Array(o.data.buffer),q=new Uint32Array(b.data.buffer);q.forEach((v,i)=>{if(v)d[i]=v})}
  if(look.dark){const d=new Uint32Array(o.data.buffer);d.forEach((v,i)=>{if(v)d[i]=0xff181210})}c.getContext('2d').putImageData(o,0,0);u=c.toDataURL();if(FACES.size>400)FACES.clear();FACES.set(key,u);return u},
 JOB,ready,dress,why:()=>[[...late.values()].map(q=>[q[0],q[3].cast]),line1.length,busy],
 // from the menu: draw back, or leave the field as it is for the main screen
 get phase(){return phase},get missing(){return late.size+line1.length+busy},units:()=>U,get won(){return won},get peril(){let a=0,b=0;for(const u of U)if(!u.foe){a+=Math.max(0,u.hp);b+=u.max||u.hp0||u.mhp||u.hp||1}return b?a/b:1},room(y){if(y+8-90>HD){HD=y+8-90;fit()}},hint(o){if(!tip1||!o||tip1.n!==o.n||tip1.c.join()!==o.c.join()){tip1=o;ft=0}},retreat(){if(phase==='set'||phase==='fight'){drop();won=false;finish(true)}},quit(){drop();done=null;leave()},
 // for tests: who stands where, and where on the screen a body or a cell is
 at:()=>Object.fromEntries(U.filter(u=>!u.foe).map(u=>[u.n,[...u.p]])),spot(n){const u=U.find(u=>u.n===n),[x,z]=W(u.x,u.y);return PRJ2([x,0,z-.8*u.s])},cell(c,lift){const[x,z]=W(...c);return PRJ2([x,0,z-(lift?.8:0)])},
 // for tests: the box around every face
 heads:()=>U.filter(u=>u.hp>0).map(u=>{const[x,z]=W(u.rx,u.ry),[px,py]=PRJ2([x,0,z]),h=headY(u),f=(py-h)*.5;return{n:u.n,foe:u.foe,x:px,y:h,w:f*.8,h:f}}),
 // for tests: play the whole fight at once with one order
 quick(o){team=o;phase='fight';let t=0;while(phase==='fight'&&t<120){tick(1/30);t+=1/30}nums.forEach(q=>q.el.remove());nums=[];if(phase==='fight'){won=false}finish(false);return t}};
}
