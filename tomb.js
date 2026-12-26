// The tomb of five hands: halls one behind the other. Each is shut by a stone that stays up only as long as somebody keeps a warm hand on the wall beside it.
// Here is what the halls look like and where things stand; ruin.js walks in them, hands.js knows the rules. A seed and a number always give the same hall.
{
const C=1.3,W=23,H=25,N=-4.55,Z=4.55,S=5.85,X=4.55,px=i=>(i-11)*C,pz=j=>(j-12)*C;   // the wall we look at, the near wall from inside and from outside, half the width
// ---- hands cut into stone, thumb to the right
const HAND='......##....../...##.##.##.../...##.##.##.../##.##.##.##.../##.##.##.##.../##.##.##.##.../##.##.##.##.../##.##.##.##.##/##.##.##.##.##/###########.##/##############/#############./############../.###########../..#########.../...#######....'.split('/'),
 OLD='......#......./...#..#..#..../...#.##..#..../#..#..#.##..../#..##.#..#..../##.#..#..#..../#..#.##..#..#./#..##.#.##.##./##.#..#..#.#../#.##.##.##.#../###.####.###../##.###..####../.####.#####.../..#..####.#.../...#######..../....#####.....'.split('/'),
 RED='......##....../...##.##.##.../...##.##.##.../##.##.##.##.../##.##.##.##.../##.##.##.##.../##.##.##.##.##/##.##.##.##.##/###########.##/#############./############../.###########../..#########.../..#.####.##.../..#..#.#..#.../.....#....#...'.split('/'),
 KID='....#...../.##.#.#.../.##.#.#.../.##.#.#.#./.##.#.#.#./.########./.#######../..######../...####...'.split('/');
const PIC={any:HAND,old:OLD,kid:KID,red:RED,own:HAND},TONE={any:1,old:3,kid:5,red:7,own:9},GLOW={any:[.5,1.7,2.0],old:[1.9,1.05,.32],kid:[.42,1.45,.42],red:[1.9,.30,.20],own:[1.5,1.7,2.1]};
const stuff=(kind,awake)=>5+(TONE[kind]+(awake?1:0))*.045;
// ---- building with boxes
const kit=({box,quad})=>{const B={box,quad};
 B.floor=(x0,x1,z0,z1)=>{for(let x=x0;x<x1-.01;x+=C)for(let z=z0;z<z1-.01;z+=C){const a=Math.min(x1,x+C),b=Math.min(z1,z+C);quad([x,0,b],[a,0,b],[a,0,z],[x,0,z],[0,1,0],2)}};
 // a wall that looks at us; gaps: [from,to] left open
 B.wall=(x0,x1,z,gaps=[],h=2.5)=>{const cut=[x0,...gaps.flat(),x1];let n=0;for(let i=0;i<cut.length;i+=2){let a=cut[i];const e=cut[i+1];while(a<e-.02){const w=Math.min(C,e-a),t=h+.15*((n*7+3)%3);box(a+w/2,0,z-C/2,w,t,C,1);box(a+w/2,0,z+.05,w,.24,.12,2);box(a+w/2,t-.42,z+.03,w,.11,.1,2);a+=w;n++}}gaps.forEach(([a,b])=>box((a+b)/2,2.25,z-C/2,b-a,.55,C,1))};
 B.side=(x,z0,z1,s)=>{for(let z=z0,n=0;z<z1-.01;z+=C,n++)box(x+s*C/2,0,z+C/2,C,1.3+.28*((n*5+1)%3),C,1)};
 B.frame=(x,z,deep=1)=>{[-1,1].forEach(s=>{box(x+s*.98,0,z+.10,.30,2.5,.42,32);box(x+s*.98,0,z+.22,.44,.22,.5,2);box(x+s*.98,2.5,z+.10,.42,.16,.5,2);if(deep)box(x+s*.9,0,z-C/2,.16,2.2,C,32)});box(x,2.28,z+.12,2.3,.34,.42,32);box(x,2.62,z+.10,2.5,.13,.5,2)};
 B.slab=(x,z,up)=>{const D=z-.02,y=up;box(x,y,D,1.62,2.24,.22,32);[[0,1.1,.86,.05],[0,.62,1.2,.05],[0,1.62,1.2,.05],[-.42,1.1,.05,.95],[.42,1.1,.05,.95]].forEach(([a,b,w,h])=>box(x+a,y+b-h/2,D+.12,w,h,.02,28));box(x,y+.98,D+.125,.24,.24,.02,28);if(up>.2)for(const s of[-.55,.55])box(x+s,y-.10,D,.13,.12,.16,28)};
 // kind: whose hand it wants; look: 0 asleep, 1 awake, 2 cold
 B.print=(x,z,kind,look,o={})=>{const M=PIC[kind],p=o.p||.066,q=p*(o.q||1.5),w=M[0].length,m=look===2?32:stuff(kind,look),big=HAND.length*q,lift=(big-M.length*q)*.42;box(x,.28,z+.05,p*14+.34,big+.36,.14,32);box(x,.40,z+.122,p*14+.14,big+.14,.02,28);
  M.forEach((r,j)=>{for(let i=0;i<w;){if(r[i]!=='#'){i++;continue}let e=i;while(r[e]==='#')e++;const mid=(i+e)/2-w/2;box(x+(o.flip?-1:1)*mid*p,.47+lift+(M.length-1-j)*q,z+.142,(e-i)*p*1.01,q*1.02,.035,m);i=e}})};
 // one who kept a hand there until the end. s: on which side of them the hand is
 B.waited=(x,z,s=1)=>{const K=1.3,b=(a,y,c,w,h,d,m=33)=>box(x+a*K,y*K,z+c*K,w*K,h*K,d*K,m);b(0,.03,.06,.30,.12,.20);b(0,.14,.02,.07,.40,.07);[.26,.35,.44].forEach((y,i)=>b(0,y,.05,.34-.03*i,.045,.17));b(0,.52,.02,.40,.05,.08);b(-.05*s,.60,.08,.23,.20,.22);b(-.05*s,.56,.12,.15,.06,.14);[-.055,.055].forEach(e=>b(-.05*s+e,.67,.195,.06,.065,.02,28));
  [-.10,.10].forEach(e=>{b(e,.05,.36,.065,.065,.50);b(e,.04,.60,.08,.12,.07)});b(.21*s,.50,-.02,.06,.36,.06);b(.23*s,.84,-.08,.055,.34,.055);b(.24*s,1.16,-.09,.12,.12,.05);b(-.21*s,.12,.10,.055,.40,.055);b(-.20*s,.05,.24,.05,.05,.26)};
 // the same, laid aside
 B.heap=(x,z)=>{for(const[a,b,t,l]of[[-.22,.04,.5,.24],[.10,.18,1.9,.20],[0,-.16,2.7,.22],[.24,-.05,.2,.16],[-.05,.12,1.2,.18]])B.lie(x+a,z+b,t,l,.035,33,.07);box(x+.22,0,z+.26,.26,.22,.24,33);[-.06,.06].forEach(e=>box(x+.22+e,.09,z+.385,.06,.065,.02,28))};
 B.pillar=(x,z,h=2.6)=>{box(x,0,z,.92,.22,.92,2);box(x,.22,z,.62,h,.62,32);if(h>2)box(x,.22+h,z,.86,.24,.86,2);else{box(x+.62,0,z+.5,.42,.36,.5,32);box(x+.1,0,z+.72,.3,.22,.26,1)}};
 B.rubble=(x,z,k=1)=>[[-.3,.1,.42],[.25,-.2,.32],[.1,.35,.24],[-.1,-.4,.2]].forEach(([a,b,s])=>box(x+a*k,0,z+b*k,s*k,s*.55*k,s*k,1));
 // a long thin thing lying on the ground: how far, how high above it, half its length and width
 B.lie=(x,z,t,l,w,m,y=.05)=>{const c=Math.cos(t),s=Math.sin(t),p=(a,b)=>[x+a*c-b*s,y,z+a*s+b*c];quad(p(-l,w),p(l,w),p(l,-w),p(-l,-w),[0,1,0],m)};
 B.sword=(x,z,t)=>{const c=Math.cos(t),s=Math.sin(t),a=(l,w,m,d)=>B.lie(x+d*c,z+d*s,t,l,w,m);a(.30,.036,32,-.07);a(.026,.12,33,.26);a(.075,.03,3,.36)};
 B.steps=(a,b,n)=>{const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz),t=Math.atan2(dz,dx);for(let i=0;i<n;i++){const k=i/(n-1),s=i%2?.11:-.11;B.lie(a[0]+dx*k-dz/l*s,a[1]+dz*k+dx/l*s,t,.11,.05,28,.022)}};
 B.coffin=(x,z,open,s=1)=>{box(x,0,z,1.04,.14,1.82,2);box(x,.14,z,.92,.44,1.70,32);if(open){box(x,.50,z,.70,.09,1.46,28);box(x-s*.40,.02,z+.10,.20,.86,1.56,2);box(x,.56,z-.52,.19,.13,.2,33);[-.055,.055].forEach(e=>box(x+e,.61,z-.415,.05,.05,.02,28))}else{box(x,.58,z,1.02,.16,1.80,2);box(x,.74,z-.10,.10,.03,1.0,28);box(x,.74,z-.34,.44,.03,.10,28)}};
 // blades leaning on a rail
 B.rack=(x,z,s)=>{box(x,0,z,.16,.1,1.9,3);box(x+s*.22,.86,z,.10,.10,1.9,3);[-.88,.88].forEach(e=>box(x+s*.22,0,z+e,.12,1.05,.12,3));[-.62,-.28,.10,.44,.74].forEach((e,i)=>{const long=i%2;box(x+s*.08,.08,z+e,.06,long?1.72:1.18,.05,long?3:32);box(x+s*.08,long?1.78:1.24,z+e,.09,long?.30:.09,.05,long?32:33);if(!long)box(x+s*.08,1.12,z+e,.10,.05,.28,33)})};
 B.bowl=(x,z,full)=>{box(x,0,z,.44,.10,.44,2);box(x,.10,z,.34,.20,.34,32);box(x,.26,z,.24,.05,.24,full||28)};
 B.candle=(x,z,h=.3)=>{box(x,0,z,.14,h,.14,33);box(x,h,z,.05,.09,.05,4)};
 return B};
// ---- what fills a hall. way: cells that cannot be walked on; moon: where the light falls through the roof [x,z,how strong]
const THEME={
 coffins:{n:'돌관이 놓인 방',way:[[8,10],[8,11],[8,12],[8,13],[14,10],[14,11],[14,12],[14,13]],see:1,moon:[[-.5,-.9,1]],put:(B,r)=>{[-2.4,-.1,2.0].forEach((z,i)=>{B.coffin(-3.92,z-.2,r(i)<.45,1);B.coffin(3.92,z-.2,r(i+3)<.45,-1)});B.sword(-1.9,1.4,.7);B.rubble(2.3,2.6,.7)}},
 pillars:{n:'기둥 방',way:[[9,11,1],[13,11,1],[9,14,1],[13,14,1]],moon:[[.2,-.6,1]],put:(B,r)=>{[[-2.6,-1.3],[2.6,-1.3],[-2.6,2.6],[2.6,2.6]].forEach(([x,z],i)=>B.pillar(x,z,r(i)<.35?[1.2,.8][i%2]:i>1?1.9:2.6));B.rubble(-4,-.3,.9);B.rubble(3.9,1.1,.8);B.sword(1.3,1.2,2.4)}},
 well:{n:'물이 고인 방',way:[[10,11],[11,11],[12,11],[10,12],[11,12],[12,12]],see:1,moon:[[0,-.7,1.15]],put:(B,r)=>{const x0=-1.95,x1=1.95,z0=-1.95,z1=.65;B.quad([x0,.03,z1],[x1,.03,z1],[x1,.03,z0],[x0,.03,z0],[0,1,0],6);for(let x=x0+.25;x<x1;x+=.5){B.box(x,0,z0,.46,.20+.05*((x*7|0)&1),.26,32);B.box(x,0,z1,.46,.20+.05*((x*5|0)&1),.26,32)}for(let z=z0+.3;z<z1;z+=.5){B.box(x0,0,z,.26,.23,.46,32);B.box(x1,0,z,.26,.23,.46,32)}B.pillar(-3.9,1.9,.9);B.rubble(3.8,-1.6,.9);B.lie(.5,-.4,.5,.30,.05,33,.05)}},
 fallen:{n:'무너진 방',way:[[12,11],[13,11],[13,12],[14,11],[14,12]],moon:[[1.7,-.9,1.5],[-2.4,1.2,.5]],put:(B,r)=>{[[2.3,-1.0,1.2,.9],[3.3,-.4,1.05,1.3],[3.0,-1.5,.8,.7],[1.6,-1.6,.6,.45],[3.9,-1.4,.9,.8],[2.5,-.1,.55,.4],[1.3,-.5,.4,.3],[4.0,.5,.7,.5]].forEach(([x,z,w,h],i)=>B.box(x,0,z,w,h,w*(.8+.3*r(i)),i%3?1:32));for(const[x,z,h]of[[2.0,-.5,1.7],[2.9,-.9,2.2],[3.5,-1.1,1.9],[2.5,-1.6,1.5]]){B.box(x,h*.45,z,.07,h*.8,.07,3);B.box(x+.10,h*.3,z+.06,.05,h*.5,.05,3)}B.lie(1.0,.5,.4,.8,.05,3,.04);B.lie(.2,-.3,-.3,.5,.04,3,.04);B.rubble(-3.8,-2.2,1);B.sword(-1.7,2.0,1.1)}},
 arms:{n:'무기가 선 방',way:[[8,10],[8,11],[14,10],[14,11],[8,13],[14,13]],see:1,moon:[[-.8,.2,.9]],put:(B,r)=>{B.rack(-4.2,-1.9,1);B.rack(4.2,-1.9,-1);[[-3.9,1.3],[3.9,1.3]].forEach(([x,z])=>{B.box(x,0,z,.6,.12,.6,2);B.box(x,.12,z,.10,1.0,.10,3);B.box(x,.62,z,.56,.62,.34,32);B.box(x,1.28,z,.34,.32,.34,32);B.box(x,1.36,z+.18,.24,.07,.02,28);B.box(x-.36,.92,z,.18,.22,.3,32);B.box(x+.36,.92,z,.18,.22,.3,32)});B.sword(1.5,1.9,.3);B.sword(-1.6,-1.0,2.0);B.rubble(-3.7,2.7,.6)}},
 candles:{n:'초가 켜진 방',way:[[8,10],[14,10],[8,12],[14,12]],see:1,moon:[[.4,1.6,.45]],warm:[[-3.8,-2.4],[3.8,-2.4],[-3.8,.2],[3.8,.2]],put:(B,r)=>{for(const s of[-1,1])for(const z of[-2.5,.1]){B.box(s*3.95,0,z,.95,.34,.95,32);B.box(s*3.95,.34,z,1.08,.10,1.08,2);const y=.44;[[-.28,-.2,.30],[0,-.3,.42],[.26,-.12,.24],[-.12,.18,.20],[.22,.24,.34]].forEach(([a,b,h],i)=>{B.box(s*3.95+a,y,z+b,.12,h,.12,33);B.box(s*3.95+a,y+h,z+b,.05,.10,.05,4)})}B.bowl(-1.9,2.6);B.bowl(1.8,2.4,32);B.candle(-3.6,2.3,.16);B.candle(3.5,1.9,.12)}}};
const NAMES=Object.keys(THEME);
const lot=seed=>{let q=seed>>>0||1;return()=>{q=(q+0x6D2B79F5)>>>0;let t=q;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}};
// k: which hall, 1 to 5. sp: the other hand a second door here wants, or nothing. n: how many get up when we come in
const hall=(seed,k,sp='',n=0)=>{const R=lot(seed*7919+k*104729),g=Array.from({length:H},()=>Array(W).fill('#')),set=(i,j,c)=>{g[j][i]=c};for(let j=9;j<16;j++)for(let i=8;i<15;i++)set(i,j,'.');set(11,16,'U');
 // three different rooms between the first and the last
 const mix=(()=>{const r=lot(seed*31+7),a=NAMES.slice();for(let i=a.length;i-->1;){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a})(),name=k===1?'first':k===5?'last':mix[k-2],T=THEME[name],roll=Array.from({length:12},()=>R()),left=R()<.5;
 if(T)T.way.forEach(([i,j,p])=>set(i,j,p?'P':'~'));if(k===1){set(8,12,'P');set(14,12,'P')}if(k===5){set(8,11,'P');set(14,11,'P')}
 const F={W,H,f:k,g:g.map(r=>r.join('')),start:[11,15],end:[11,9],stair:null,chair:null,feats:[],foes:[],solid:new Set(),len:5},D=[];
 const door=(id,hand,side)=>{const s=side==='l'?-1:side==='r'?1:0,d={id:k*100+id,k:'D',hand,i:11+s,j:8,x:s*1.85,z:N,hx:s?s*3.75:-1.95,sx:s?s*3.07:-1.27,flip:s>0};D.push(d);F.feats.push(d)};
 if(k===5)door(1,'own','c');else if(sp){door(1,'any',left?'l':'r');door(2,sp,left?'r':'l')}else door(1,'any','c');
 // whoever kept the first of these doors sits there still
 {const d=D[0];d.bone=k===5||!sp?d.hx-1.15:d.sx+(d.hx<0?.02:-.02);F.feats.push({id:k*100+20,k:'W',i:Math.round(d.bone/C+11),j:8,x:d.bone,z:N+.1,of:d.id})}
 if(k>1)F.feats.push({id:k*100+10,k:'C',i:D.length>1?11:13,j:9,v:2});
 if(n)F.foes.push({id:k*100+60,i:11,j:T&&(name==='well')?10:11,n,k:'dead',rise:1});
 const L=F.hall={k,name,title:k===1?'첫 번째 방':k===5?'마지막 방':T.n,doors:D,in:k>1?{id:0,hand:'any',x:0,z:S,hx:1.95,sx:2.63}:null,
  // how things stand with each door: up how far its stone is, look 0 asleep, 1 awake, 2 cold; and what is moving at this moment
  st:{},door:id=>L.st[id]=L.st[id]||{up:0,look:0},folk:[],shafts:[],
  geo(g0,h){const B=kit(h),r=i=>roll[i%12],s=L.st,gap=d=>[d.x-.8,d.x+.8];if(L.close)B.pillar=()=>{};   // seen from near by, nothing may stand between us and the wall
   B.floor(-X,X,N,Z);B.wall(-X-C,X+C,N,D.map(gap));D.forEach(d=>{const q=L.door(d.id);B.frame(d.x,N,q.up>.1||q.move);if(!q.move)B.slab(d.x,N,q.up);if(q.up<=.1&&!q.move);else{B.floor(d.x-.8,d.x+.8,N-C,N);if(k===5)B.box(d.x,0,N-.75,1.64,2.3,.5,28);else B.floor(-X,X,N-9,N-C)}B.print(d.hx,N,d.hand,q.look,{flip:d.flip})});
   {const d=D[0];const q=L.door(d.id);if(q.look===1&&d.bone===d.sx+(d.hx<0?.02:-.02))B.heap(d.hx+(d.hx<0?-.35:.35),N+.42);else B.waited(d.bone,N+.52,d.hx>d.bone?1:-1);if(D[1])B.rubble(D[1].hx+(D[1].hx<0?-.35:.35),N+.5,.45)}
   B.side(-X,N,Z,-1);B.side(X,N,Z,1);
   if(k===1){B.wall(-X-C,X+C,S,[[-.95,.95]]);B.frame(0,S,1);B.floor(-.95,.95,Z,S);for(let i=0;i<9;i++)B.box(0,0,S+.35+i*.5,1.9,.26*(i+1),.5,2);[-1,1].forEach(q=>{for(let i=0;i<4;i++)B.box(q*1.6,0,S+.65+i*C,1.3,1.5+i*.55,C,1);for(let i=0;i<3;i++)B.box(q*2.9,0,S+.65+i*C,C,1.9+i*.4,C,1)})
    B.pillar(-3.9,0);B.pillar(3.9,0);B.bowl(-1.7,2.2);B.bowl(1.8,2.3,32);B.rubble(-3.9,-2.0,.8);B.lie(2.7,.2,.6,.75,.05,3);B.lie(2.95,-.2,.75,.22,.045,32)}
   else{const q=L.door(0);B.wall(-X-C,X+C,S,[[-.8,.8]]);B.floor(-.8,.8,Z,S);B.frame(0,S,1);if(!q.move)B.slab(0,S,q.up);B.print(1.95,S,L.in.hand,q.look,{q:1.62});B.floor(-X,X,S,S+7.8);B.side(-X,S,S+7.8,-1);B.side(X,S,S+7.8,1);B.rubble(-3.7,S+3.2,.9);if(k>2||L.in.two)B.heap(3.6,S+.55);if(q.gone)B.steps([2.6,S+.9],[1.2,S+6.2],13)}
   if(T)T.put(B,r);if(k===5){B.pillar(-3.9,-1.3);B.pillar(3.9,-1.3,1.2);B.rubble(3.3,-3.6,1);B.sword(-3.0,-2.6,2.6);for(let i=0;i<4;i++)B.bowl(-1.9+i*1.27,1.9)}
   const c=F.feats.find(q=>q.k==='C');if(c){const x=px(c.i),z=pz(c.j)-.12,used=L.used&&L.used(c.id);B.box(x,0,z,1.0,.44,.62,3);if(used){B.box(x,.40,z,.84,.05,.46,28);B.box(x,.40,z-.36,1.06,.56,.13,3)}else{B.box(x,.44,z,1.06,.2,.68,3);B.box(x,.5,z+.33,.18,.2,.06,4)}[-.38,.38].forEach(a=>B.box(x+a,0,z+.02,.1,used?.46:.66,.68,31))}
   (L.bones||[]).forEach(([x,z],i)=>{const t=i*1.7;for(const[a,b,u,l]of[[-.2,.05,.5,.2],[.12,.2,1.9,.17],[0,-.2,2.7,.18]])B.lie(x+a,z+b,u+t,l,.03,33,.07);B.box(x+.26,0,z+.2,.2,.18,.2,33);[-.05,.05].forEach(e=>B.box(x+.26+e,.08,z+.305,.05,.05,.02,28))})},
  lights(T1){const A=[],m=T?T.moon:k===1?[[-.6,-1.6,.9]]:L.door(501).look===2?[[.7,-1.8,1.7]]:[[1.6,-.6,.45]],dim=[0,1,1,.92,.84,.7][k];
   for(const d of[...D,...(L.in?[{...L.in,id:0,near:1}]:[])]){const q=L.door(d.id),c=GLOW[d.hand];if(q.look===2)continue;const f=q.look?2.9*(q.glow??1)*(1+.04*Math.sin(T1*2+d.x)):.8,z=d.z+(q.look?1.15:.95);A.push([d.hx,1.4,z,...c.map(v=>v*f)]);if(q.look&&(q.glow??1)>.5)A.push([d.hx+(d.sx-d.hx)*.4,1.0,z+1.3,...c.map(v=>v*f*.33)])}
   m.forEach(([x,z,p])=>A.push([x,2.3,z,3.0*p*dim,4.5*p*dim,7.4*p*dim]));
   if(T&&T.warm)T.warm.forEach(([x,z],i)=>{const f=1+.10*Math.sin(T1*9+i*2)+.06*Math.sin(T1*14+i);A.push([x,1.5,z,3.0*f,1.45*f,.45*f])});
   if(k===1)A.push([0,3.2,S+1.6,3.4,3.7,4.0],[0,1.9,Z-1.4,1.5,1.6,1.8]);const c=F.feats.find(q=>q.k==='C');if(c&&!(L.used&&L.used(c.id)))A.push([px(c.i),.9,pz(c.j)+.8,.8,.5,.16]);
   return A.slice(0,11)},
  // the stones that move
  live(h,T1){const B=kit(h);for(const d of[...D,...(L.in?[{...L.in,id:0}]:[])]){const q=L.st[d.id];if(q&&q.move)B.slab(d.x+(q.shake?Math.sin(T1*70)*.012:0),d.z,q.up)}}};
 {const m=T?T.moon:k===1?[[-.6,-1.6]]:[[1.6,-.6]];m.forEach(([x,z,p=1],i)=>{L.shafts.push([x-3.1-.3*i,z+.4,1.2*Math.max(.5,Math.min(1.2,p)),2.3]);if(p>.8)L.shafts.push([x-2.1,z-.5,.6,2.0])})}
 return F};
// ---- behind the last door, seen from inside: the only picture in which the stone has a back
const inner=()=>{const F=hall(1,5,'',0),L=F.hall;L.geo=(g0,h)=>{const B=kit(h);B.floor(-X,X,N,S);B.wall(-X-C,X+C,N,[[-.8,.8]]);B.frame(0,N,0);B.slab(0,N,0);B.side(-X,N,S,-1);B.side(X,N,S,1);B.waited(-.42,N+.62,1);
  // one stroke a day
  for(const[x0,n0]of[[1.52,20],[-4.35,19]])for(let r=0;r<6;r++)for(let i=0,x=x0;i<n0-(r>4?9:r%2);i++){if(i%5===4){B.box(x-.235,1.83-r*.27,N+.02,.46,.045,.03,33);x+=.07}else{B.box(x,1.73-r*.27,N+.02,.045,.21,.03,33);x+=.115}}
  for(const[x,z,k]of[[2.3,-3.2,1],[3.3,-2.6,.8],[2.8,-1.8,.7]]){B.box(x,0,z,1.1*k,.5*k,.7*k,3);B.box(x,.5*k,z,1.14*k,.2*k,.74*k,3);B.box(x,.5*k,z+.36*k,.18,.2,.06,31);[-.4,.4].forEach(a=>B.box(x+a*k,0,z+.02,.1,.72*k,.76*k,31))}
  B.bowl(-2.6,-3.3);B.sword(-1.5,-2.7,.5);B.lie(-2.2,-2.0,2.2,.7,.05,3);B.rubble(-3.8,-2.4,.8)};L.lights=()=>[[-.6,2.4,-2.6,2.6,3.9,6.4],[2.6,1.2,-1.6,1.4,.9,.35]];L.shafts=[[-3.1,-2.4,1.1,2.2]];L.live=()=>{};return F};
// ---- the same place as a board to fight on, seen from high above
const arena=h=>{const B=kit(h),{box,quad}=h;quad([-30,0,30],[30,0,30],[30,0,-24],[-30,0,-24],[0,1,0],0);B.wall(-13,13,-4.9,[[-.8,.8]]);B.frame(0,-4.9,0);B.slab(0,-4.9,0);
 // hands on slabs in the floor
 for(const[x,z,f]of[[-5.7,-3.9,0],[5.7,-3.9,1],[-6.4,3.4,0]]){box(x,0,z,1.5,.10,1.75,32);const p=.085;HAND.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='#')box(x+(f?-1:1)*(i-6.5)*p,.10,z+(j-7.5)*p*1.12,p*1.02,.03,p*1.14,stuff('any',1))}))}
 [[-7.3,0],[7.3,0],[7.3,3.2],[-7.4,6.6],[7.3,6.4]].forEach(([x,z],i)=>B.coffin(x,z,i%2,x<0?1:-1));B.pillar(-6.9,-2.2);B.pillar(6.9,-2.2,1.6);B.pillar(6.9,9);B.pillar(-6.9,9.6,.9);B.rubble(-3.6,-4.2,.9);B.rubble(4.2,-4.1,.8);B.rubble(6.2,1.6,.7)};
window.TOMB={hall,inner,arena,HANDS:PIC,GLOW,THEME,N,S,Z,X};
}
