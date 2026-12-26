// The open country between the towns. The land is one palette picture recoloured for the season; trees, hills and houses are stamped over it from far to near, with the company walking among them.
{const D=window.MAPDATA,$=i=>document.getElementById(i),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),R=Math.random,any=a=>a[Math.floor(R()*a.length)],el=$('road');
const hx=t=>t.split(' ').map(h=>parseInt(h,16));
// ---- colours of the year: winter, spring, summer, autumn
const PAL=[
 {grass:'8492a2 9eabb9 b6c2cd ced8df e3eaee f4f8f8',patch:'7e8894 98a2ac b4bcc2 ccd2d4 e0e4e2 f2f2ee',marsh:'5e6872 76828a 929ea4 aebabc c8d2d2 dfe6e4',field:'b8c2ca d0d8de 8c98a2 c2ccd4 dae2e6 8c98a2 b4bec8 ccd6dc 8c98a2 c6cfd6 dfe6ea 8c98a2',flower:'e6eef0 f6fafa d8e2e8',road:'8e8474 a49a88 b8ae9c cac2b2',edge:'6e6860',bank:'6c7078',beach:'b0aa98 c8c4b4 dedccf',deck:'56606e 7a8490 9aa4ae b6bfc8 d2d9de eef2f4'},
 {grass:'35502c 436334 55783c 6c9046 88a852 a6c068',patch:'46602e 5a7636 748e40 90a84e aebf62 cbd680',marsh:'2f3e30 3b4e38 4c623e 5e7646 74904e 8ea85c',field:'6b4a2a 7f5c34 4a3a24 5a7a34 86a848 3e5426 4c702e 78a040 3a5224 6b4a2a 98a648 4a3a24',flower:'e87a9a f6e8a0 d0b0ea'},
 {grass:'2a472b 35572f 446a34 567e3a 6e9244 8aa954',patch:'3a562b 4a6831 5e7d39 789443 94aa50 b0c062',marsh:'2a3a2e 354836 455a3c 566e44 6a844c 829a58',field:'4c702c 6c963a 34501f 6a8a34 a0b848 4a6424 3e6628 5e8c36 2c4a1e 8a9a3a c8c050 5c6426',flower:'d65a46 f0dc96 c8aadc'},
 {grass:'3c4a2a 4a5a2f 5a6a34 6d7a3a 828a44 979a52',patch:'5a4a26 73592b 8c6c33 a5823f bd994f cfae62',marsh:'2f3a30 3a4836 48563c 566344 65704c 747c56',field:'6b4a2a 8a6236 4a3a24 8a7a2c c8a83e 5a4e20 4c6a2c 7f9a3e 384c22 a8742c e0b050 6a4a22',flower:'d65a46 f0dc96 c8aadc'}],
 SAME={snow:'8796a8 a3b1c0 bccad4 d3dee4 e6eef0 f6faf8',beach:'b89a62 d0b478 e2cb92',sea:'15303f 193947 1f4452 28525f 34646d 477c80 6a9c98',road:'94754a a98a5a bb9d6a cdb27f',sroad:'a09684 b5ab98 c8c0ae',edge:'5e4730',bank:'4b3f2b',river:'1f4452 28525f 34646d 477c80 6a9c98',glint:'96c4c8',foam:'c4ded6',cliff:'b99a68 8d6f4a 745a40 5e4836 4a3a30 3a3030',deck:'38323c 57505a 766d72 978c88 b8ac9e d6cab4'};
const K=D.kinds,TURN=[{green:'bare',red:'bare',gold:'bare',pine:'spine'},{green:'leaf',red:'pink',gold:'green'},{red:'leaf',gold:'green'},{}];
let ground=null,gx,atlas=null,idx=null,sn=-1,done=null;
const img=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=u});
// unpacks what tools/map packed (deflate)
const unpack=(t,size)=>{const b=atob(t),I=new Uint8Array(b.length);for(let i=0;i<I.length;i++)I[i]=b.charCodeAt(i);const O=new Uint8Array(size);let p=0,h=0,n=0,o=0;const bits=k=>{while(n<k){h|=I[p++]<<n;n+=8}const v=h&(1<<k)-1;h>>>=k;n-=k;return v};
 const table=L=>{const c=new Uint16Array(16),at=new Uint16Array(16),s=new Uint16Array(L.length);for(const l of L)c[l]++;c[0]=0;for(let i=1;i<16;i++)at[i]=at[i-1]+c[i-1];L.forEach((l,i)=>{if(l)s[at[l]++]=i});return[c,s]},sym=([c,s])=>{let k=0,f=0,x=0;for(let l=1;l<16;l++){k|=bits(1);const q=c[l];if(k-q<f)return s[x+k-f];x+=q;f=f+q<<1;k<<=1}throw new Error('unpack')};
 const LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LX=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],DX=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],OR=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];
 for(let end=0;!end;){end=bits(1);const k=bits(2);if(k===0){h=n=0;const l=I[p]|I[p+1]<<8;p+=4;O.set(I.subarray(p,p+l),o);o+=l;p+=l;continue}let A,B;if(k===1){A=table([...Array(288).keys()].map(i=>i<144?8:i<256?9:i<280?7:8));B=table(Array(30).fill(5))}else{const a=bits(5)+257,d=bits(5)+1,m=bits(4)+4,C=Array(19).fill(0);for(let i=0;i<m;i++)C[OR[i]]=bits(3);const T=table(C),L=[];while(L.length<a+d){const s=sym(T);if(s<16)L.push(s);else{const v=s===16?L.at(-1):0;let r=s===16?3+bits(2):s===17?3+bits(3):11+bits(7);while(r--)L.push(v)}}A=table(L.slice(0,a));B=table(L.slice(a))}
  for(;;){const s=sym(A);if(s<256)O[o++]=s;else if(s===256)break;else{let l=LB[s-257]+bits(LX[s-257]);const q=sym(B);let d=DB[q]+bits(DX[q]);while(l--){O[o]=O[o-d];o++}}}}return O};
const load=()=>done=done||img(D.img.atlas).then(a=>{idx=unpack(D.ground,D.w*D.h);D.ground=null;atlas=a;ground=document.createElement('canvas');ground.width=D.w;ground.height=D.h;gx=ground.getContext('2d');return true});
const T9=D.things,N=T9.length/6,RC=D.rects;   // y of the feet, x, picture, picture under snow, casts a shadow, what it is: 1 tree 2 boat 3 bridge
const dress=n=>{if(sn===n||!idx)return;sn=n;const pal=new Uint32Array(256),P={...SAME,...PAL[n]};for(const k in D.off){const[o]=D.off[k];hx(P[k]).forEach((v,i)=>pal[o+i]=(255<<24|(v&255)<<16|v&0xff00|v>>16)>>>0)}
 const o=gx.createImageData(D.w,D.h),d=new Uint32Array(o.data.buffer);for(let i=0;i<idx.length;i++)d[i]=pal[idx[i]];gx.putImageData(o,0,0);
 // the shadows never move, so they lie in the ground
 gx.fillStyle=n?'#0c1018':'#1c2a44';gx.globalAlpha=n?.40:.26;for(let i=0;i<N;i++)if(T9[i*6+4]){const w=RC[T9[i*6+2]*4+2],x=T9[i*6+1]+w/2+w*.16,y=T9[i*6];gx.beginPath();gx.ellipse(x|0,y|0,w*.5,Math.max(2,Math.min(w*.17,9)),0,0,6.3);gx.fill()}gx.globalAlpha=1};
const picOf=(i)=>{let p=T9[i*6+2];if(T9[i*6+5]===1){const k=p/7|0,j=p%7,t=TURN[sn][K[k]];if(t&&!(sn===0&&K[k]==='pine'&&j%3===0))p=K.indexOf(t)*7+j}else if(sn===0)p=T9[i*6+3];return p};
// ---- where one may go
const CS=D.cs,at=(x,y)=>{const i=x/CS|0,j=y/CS|0;return i<0||j<0||i>=D.gw||j>=D.gh?0:+D.grid[j*D.gw+i]},COST=[0,1,1.55,2.5,2.4],SP=62;
const O9=D.off,WET=new Uint8Array(256);for(const k of['sea','bank','river','glint','foam','cliff'])for(let i=0;i<O9[k][1];i++)WET[O9[k][0]+i]=1;
const wet=(x,y)=>!!idx&&!!WET[idx[(y|0)*D.w+(x|0)]],can=(x,y)=>at(x,y)&&(!wet(x,y)||wet(H.x,H.y));
// the bridges are arched: whoever crosses is lifted with the paving
const lift=(x,y)=>{for(const[a,b,u,v,l,w,h]of D.bridges){const p=x-a,q=y-b,t=p*u+q*v;if(Math.abs(t)<l&&Math.abs(q*u-p*v)<w+3)return h*(1-(t/l)**2)}return 0};
const route=(a,b)=>{const W=D.gw,HH=D.gh,near=(x,y)=>{let i=x/CS|0,j=y/CS|0;for(let r=0;r<9;r++)for(let v=-r;v<=r;v++)for(let u=-r;u<=r;u++)if(Math.max(Math.abs(u),Math.abs(v))===r&&at((i+u)*CS+1,(j+v)*CS+1))return(j+v)*W+i+u;return-1},s=near(...a),e=near(...b);if(s<0||e<0)return null;
 const G=new Float32Array(W*HH).fill(1e9),F=new Int32Array(W*HH).fill(-1),hp=[],push=(k,p)=>{let i=hp.length;hp.push([k,p]);while(i){const q=i-1>>1;if(hp[q][0]<=hp[i][0])break;[hp[q],hp[i]]=[hp[i],hp[q]];i=q}},pop=()=>{const t=hp[0],l=hp.pop();if(hp.length){hp[0]=l;let i=0;for(;;){let c=i*2+1;if(c>=hp.length)break;if(c+1<hp.length&&hp[c+1][0]<hp[c][0])c++;if(hp[i][0]<=hp[c][0])break;[hp[c],hp[i]]=[hp[i],hp[c]];i=c}}return t};
 const ex=e%W,ey=e/W|0,h=p=>Math.hypot(p%W-ex,(p/W|0)-ey);G[s]=0;push(h(s),s);while(hp.length){const[,p]=pop();if(p===e)break;const x=p%W,y=p/W|0;for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){if(!u&&!v)continue;const X=x+u,Y=y+v;if(X<0||Y<0||X>=W||Y>=HH)continue;const n=Y*W+X,c=+D.grid[n];if(!c||u&&v&&(D.grid[y*W+X]==='0'||D.grid[n-u]==='0'))continue;const g=G[p]+COST[c]*(u&&v?1.414:1);if(g<G[n]-1e-4){G[n]=g;F[n]=p;push(g+h(n),n)}}}
 if(F[e]<0&&e!==s)return null;let q=[];for(let p=e;p>=0;p=F[p])q.unshift([(p%W+.5)*CS,((p/W|0)+.5)*CS]);
 // round the corners of the squares, as long as the round line can still be walked
 for(let k=0;k<3;k++)q=q.map((p,i)=>{if(!i||i===q.length-1)return p;const n=[(q[i-1][0]+p[0]*2+q[i+1][0])/4,(q[i-1][1]+p[1]*2+q[i+1][1])/4];return at(...n)?n:p});if(at(...b)&&Math.hypot(q.at(-1)[0]-b[0],q.at(-1)[1]-b[1])<CS*1.5)q.push(b);q.days=G[e]*CS/D.day;return q};
// ---- the company
const H={x:0,y:0,a:0,v:0,run:0,path:null,goal:null};let trail=[],walked=0,party=[],on=false,held=false,joy={x:0,y:0,id:null,reset(){}},cx=0,cy=0,day=0,opt={},near=null,labels={},fast=1,cb={},drops=[];
const ago=d=>{const s=walked-Math.max(0,d);let a=[H.x,H.y,walked];for(const b of trail){if(b[2]<=s){const k=a[2]-b[2]>1e-6?(s-b[2])/(a[2]-b[2]):0;return[b[0]+(a[0]-b[0])*k,b[1]+(a[1]-b[1])*k]}a=b}return[a[0],a[1]]},GAP=20;
const turn=(p,dx,dy,dt)=>{const g=Math.atan2(dx,dy);let d=((g-p.a+Math.PI)%6.2832+6.2832)%6.2832-Math.PI;p.a+=Math.abs(d)<dt*11?d:Math.sign(d)*dt*11},d8=p=>{const w=-p.a/(Math.PI/4);if(p.d===undefined)p.d=((Math.round(w)%8)+8)%8;const o=((w-p.d+4)%8+8)%8-4;if(Math.abs(o)>.66)p.d=((Math.round(w)%8)+8)%8;return p.d};
const keys=new Set(),KEY={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]};
const stop=()=>{keys.clear();joy.reset();H.path=null;H.goal=null};
addEventListener('keydown',e=>{if(!on||e.ctrlKey||e.metaKey||e.altKey)return;const t=e.target;if(KEY[e.code]){keys.add(e.code);H.path=H.goal=null;e.preventDefault()}else if(!e.repeat&&(e.code==='KeyE'||e.code==='Space'||e.code==='Enter')&&(t===document.body||t.id==='ra')){e.preventDefault();if(near)go1(near)}else if(!e.repeat&&e.code==='KeyM'){e.preventDefault();cb.paper()}else if(!e.repeat&&e.code==='KeyC'){e.preventDefault();cb.camp()}});
addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>keys.clear());
// the picture is as wide as the screen at one and a half screen points to a dot
const view=()=>{const k=innerWidth>innerHeight&&innerWidth>900?1.6:1.5;return[Math.ceil(innerWidth/k),Math.ceil(innerHeight/k),k]};
const toMap=(x,y)=>{const[w,h]=view();return[cx+(x/innerWidth-.5)*w,cy+(y/innerHeight-.5)*h]},toScr=(x,y)=>{const[w,h]=view();return[((x-cx)/w+.5)*innerWidth,((y-cy)/h+.5)*innerHeight]};
// what is close enough to go into: a town from any side, a place when one stands at it
const TOWNS=Object.keys(D.city),RAD={home:[62,42],port:[52,30],north:[52,36],farm:[50,26],castle:[72,44]};
const spotOf=k=>typeof k==='number'?[D.sites[k][1],D.sites[k][2]]:D.gate[k];
const close=()=>{let b=null;for(const k of TOWNS){const[x,y]=D.city[k],[a,c]=RAD[k],d=Math.hypot((H.x-x)/(a+24),(H.y-y+6)/(c+24)),g=Math.hypot(H.x-D.gate[k][0],H.y-D.gate[k][1]);if(d<1||g<26)b=k}if(b)return b;for(let i=0;i<D.sites.length;i++)if(Math.hypot(H.x-D.sites[i][1],H.y-D.sites[i][2])<27)return i;return null};
const firm=(x,y)=>{if(at(x,y))return[x,y];for(let r=4;r<90;r+=4)for(let i=0;i<16;i++){const a=i*.3927,X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r;if(at(X,Y)&&!wet(X,Y))return[X,Y]}return[x,y]};
const go1=k=>{if(!on)return;stop();cb.reach(k)};
const head=(k,quiet)=>{const p=Array.isArray(k)?k:spotOf(k),r=route([H.x,H.y],p);if(!r)return false;H.path=r.slice(1);H.goal=Array.isArray(k)?null:k;H.i=0;return r.days};
const tapAt=(x,y)=>{const p=toMap(x,y);for(const k of TOWNS){const[a,b]=D.city[k],[u,v]=RAD[k];if(Math.hypot((p[0]-a)/(u+8),(p[1]-b+8)/(v+14))<1)return near===k?go1(k):head(k)}for(let i=0;i<D.sites.length;i++)if(Math.hypot(p[0]-D.sites[i][1],p[1]-D.sites[i][2]+8)<22&&cb.shown(i))return near===i?go1(i):head(i);if(at(...p))head(p)};
let tt=0,dn=null;$('c').addEventListener('pointerdown',e=>{dn=on&&e.isPrimary?[e.clientX,e.clientY]:null});$('c').addEventListener('pointerup',e=>{if(!on||!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>14)return;dn=null;tapAt(e.clientX,e.clientY)});
// ---- time passes by the ground that was covered
const cover=(px,t)=>{day+=px*COST[t]/D.day;while(day>=1&&on){day--;cb.day(t)}};
const step=dt=>{dt=Math.min(dt,.05);const ox=H.x,oy=H.y;let v=null,auto=false;
 if(on){let x=joy.x,y=joy.y;if(joy.id===null){x=y=0;keys.forEach(k=>{x+=KEY[k][0];y+=KEY[k][1]})}const l=Math.hypot(x,y);if(l>.18){v=[x/Math.max(1,l),y/Math.max(1,l)];H.path=H.goal=null}else if(H.path)auto=true;
  const t=at(H.x,H.y)||2;let sp=SP/COST[t]*(opt.hungry?.6:1)*(auto?1.3*fast:1),left=sp*dt;
  if(v){const X=H.x+v[0]*left,Y=H.y+v[1]*left;if(can(X,Y)){H.x=X;H.y=Y}else if(can(X,H.y))H.x=X;else if(can(H.x,Y))H.y=Y;turn(H,v[0],v[1],dt)}
  else if(auto){while(left>0&&H.path.length){const q=H.path[0],dx=q[0]-H.x,dy=q[1]-H.y,d=Math.hypot(dx,dy);if(d<=left){H.x=q[0];H.y=q[1];left-=d;H.path.shift()}else{H.x+=dx/d*left;H.y+=dy/d*left;left=0}if(d>.5)turn(H,dx,dy,dt)}if(!H.path.length){H.path=null;const k=H.goal;if(k!==null&&k!==undefined){near=k;walkRest(ox,oy,dt);if(!on)return;H.goal=null;return go1(k)}}}}
 walkRest(ox,oy,dt);if(on&&!window.NOPAINT)show(dt)};
// standing still, they spread out beside the captain instead of standing behind one another: on dry ground, each with room of his own
const SPOT=[[-20,-4],[20,-4],[-38,-12],[38,-12],[-11,-21],[12,-22],[-30,-27],[31,-27],[-22,11],[22,11],[-48,3],[48,3],[0,-37],[-58,-16],[58,-16],[-44,-36],[44,-36],[-70,-4],[70,-4],[0,17]];
const dry=(x,y)=>at(x,y)&&!wet(x-6,y)&&!wet(x,y)&&!wet(x+6,y)&&!wet(x,y-3),fan=i=>{if(H.fan&&H.fan.n>i)return H.fan[i];const F=[],n=9;let q=0;for(let k=0;k<n;k++){while(q<SPOT.length&&!dry(H.x+SPOT[q][0],H.y+SPOT[q][1]))q++;F.push(q<SPOT.length?[H.x+SPOT[q][0],H.y+SPOT[q][1]]:null);q++}F.n=n;H.fan=F;return F[i]||null};
const walkRest=(ox,oy,dt)=>{const m=Math.hypot(H.x-ox,H.y-oy);H.still=m>.01?0:(H.still||0)+dt;if(m>.01)H.fan=null;walked+=m;H.run+=m;H.v+=(m/Math.max(dt,.001)-H.v)*(1-Math.exp(-dt*22));if(!trail.length||walked-trail[0][2]>2)trail.unshift([H.x,H.y,walked]);if(trail.length>90)trail.length=90;
 party.forEach((p,i)=>{const d=(i+1)*GAP,f=ago(d-10),b=ago(d+10),hx=f[0]-b[0],hy=f[1]-b[1],h=Math.hypot(hx,hy),k=1-Math.exp(-dt*5);if(h>4){p.nx+=(hx/h-p.nx)*k;p.ny+=(hy/h-p.ny)*k}const c=ago(d),sd=i%2?6:-6,st=H.still>.3&&fan(i),X=st?st[0]:c[0]-p.ny*sd,Y=st?st[1]:c[1]+p.nx*sd*.7;let dx=X-p.x,dy=Y-p.y;const e=1-Math.exp(-dt*13),l=Math.hypot(dx,dy),q=Math.min(l*e,(st?46:190)*dt);if(l>1e-4){dx*=q/l;dy*=q/l}else dx=dy=0;p.x+=dx;p.y+=dy;p.run+=q;p.v+=(q/Math.max(dt,.001)-p.v)*(1-Math.exp(-dt*14));if(p.v>9){p.idle=0;st?turn(p,X-p.x,Y-p.y,dt*.8):turn(p,p.nx,p.ny,dt*.8)}else{p.idle=(p.idle||0)+dt;if(p.idle>1.6)turn(p,H.x-p.x,H.y-p.y,dt*.3)}});
 if(m&&on)cover(m,at(H.x,H.y)||2);const k=1-Math.exp(-dt*5),[w,h]=view();cx+=(cl(H.x,w/2,D.w-w/2)-cx)*k;cy+=(cl(H.y-(innerWidth<innerHeight?6:14),h/2,D.h-h/2)-cy)*k};
// ---- names in the air, the button for what is near
const show=()=>{const n=close();if(n!==near){near=n;const a=$('ra'),t=n===null?'':cb.label(n);a.hidden=!t;if(t)a.textContent=(matchMedia('(hover:hover) and (pointer:fine)').matches?'E · ':'')+t}
 const top=Math.max(...['.vg','.rb','.hud','#to2:not([hidden])'].map(q=>el.querySelector(q)).map(e=>e?e.getBoundingClientRect().bottom:0)),btns=['ra','rp','rc'].map($).filter(e=>e&&!e.hidden).map(e=>e.getBoundingClientRect());for(const k in labels){const l=labels[k],i=l.k,p=typeof i==='number'?[D.sites[i][1]-(i===10&&i!==near?12:0),D.sites[i][2]-(i===near?i===11?82:66:i===10?-8:i===11?72:34)]:[D.city[i][0],D.city[i][1]+(i==='farm'?70:-RAD[i][1]-34)],[x,y]=toScr(...p),w=(l.w=l.e.offsetWidth/2||l.w||40),job=i===opt.job||opt.want&&opt.want.includes(i);if(!opt.shown(i)&&!job){l.e.hidden=true;continue}const f0=l.e.hidden||l.e.classList.contains('far')?6:0;let out=x<w-6+f0||x>innerWidth-w+6-f0||y<top+30+f0||y>innerHeight-34-f0||btns.some(r=>x+w+4+f0>r.left&&x-w-4-f0<r.right&&y+8+f0>r.top&&y-34-f0<r.bottom);l.e.classList.toggle('on',i===near);
  if(!out){l.e.hidden=false;l.e.classList.remove('far');if(l.e.textContent!==l.n)l.e.textContent=l.n;l.e.style.transform=`translate(${x|0}px,${y|0}px) translate(-50%,-100%)`}
  else if(job||i===H.goal){l.e.hidden=false;l.e.classList.add('far');const X=cl(x,w+10,innerWidth-w-10),Y=cl(y,top+40,innerHeight-(innerWidth<600?235:70)),s=Math.abs(x-innerWidth/2)/innerWidth>Math.abs(y-innerHeight/2)/innerHeight?(x<0||x<innerWidth/2?'◀ ':' ▶'):(y<innerHeight/2?' ▲':' ▼'),t=s==='◀ '?s+l.n:l.n+s;if(l.e.textContent!==t)l.e.textContent=t;l.e.style.transform=`translate(${X|0}px,${Y|0}px) translate(-50%,-100%)`}else l.e.hidden=true}
 const q=$('rg');if(q){const t=cb.status(H.path?H.goal:undefined,day);if(q.innerHTML!==t)q.innerHTML=t}};
// ---- painting one moment
const cv=document.createElement('canvas'),c=cv.getContext('2d');const lo=y=>{let a=0,b=N;while(a<b){const m=a+b>>1;if(T9[m*6]<y)a=m+1;else b=m}return a};
const person=(p,i)=>{const z=p.k||1,w=Math.round(72*z),h=Math.round(64*z),mv=p.go=p.go?p.v>5:p.v>12,f=mv?6+Math.floor(p.run/5.4)%8:Math.floor(clock*4.5+i*1.7)%6,r=d8(p);const X=Math.round(p.x)-ox-(w>>1),Y=Math.round(p.y-lift(p.x,p.y))-oy-Math.round(59*z);c.drawImage(p.s,f*72,r*72,72,64,X,Y,w,h);if(p.b)c.drawImage(p.b,f*72,r*72,72,64,X,Y,w,h)};
let ox=0,oy=0,clock=0;
// the pond that dries up once a year, and what stands at the bottom of it
const PD={},pond=wet=>PD[wet]=PD[wet]||(()=>{const k=document.createElement('canvas');k.width=68;k.height=56;const g=k.getContext('2d'),el=(x,y,a,b,f)=>{for(let j=-b;j<=b;j++){const w=Math.round(a*Math.sqrt(1-j*j/(b*b+.01))+((j*7+99)%3-1)*.8);g.fillStyle=f;g.fillRect(x-w,y+j,w*2+1,1)}},r=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)};
 el(32,33,31,19,'#4a4030');el(32,33,29,17,wet?'#6a5a3e':'#7a684a');el(32,34,26,15,wet?'#244a66':'#5e4e3a');el(32,35,22,12,wet?'#2f5f80':'#4c3f32');
 if(wet){for(let i=0;i<9;i++)r(14+i*37%36,26+i*23%17,4,1,i%2?'#8fc4d8':'#5a93b0')}
 else{r(20,22,25,19,'#8d857a');r(21,21,23,1,'#b8b0a2');r(22,24,21,16,'#1a1420');[['#a09888',37,3],['#7c746a',33,3],['#58524e',29,3],['#38343a',26,2]].forEach(([f,y,h])=>r(23,y,19,h,f));r(23,24,19,2,'#0c0a12');for(let i=0;i<8;i++)r(10+i*29%46,24+i*17%22,2,1,'#93815e')}
 [[15,wet?18:14],[47,wet?22:19]].forEach(([x,y])=>{const b=wet?31:36;r(x,y,6,b-y,'#6d665e');r(x,y,4,b-y,'#a49c8e');r(x+1,y,1,b-y,'#c8c0b0');r(x-1,y,8,2,'#d8d0c0');if(!wet)r(x-1,b-2,8,3,'#8d857a')});
 // the peddler's tent
 for(let j=0;j<12;j++)r(57-Math.ceil(j*.7),9+j,Math.ceil(j*1.4)+1,1,j%4<2?'#a03a38':'#d8c8a2');r(56,14,3,7,'#2a1c1c');return k})();
// five stones like the fingers of a hand, and a door under them
const CN={},cairn=n=>CN[n]=CN[n]||(()=>{const k=document.createElement('canvas');k.width=80;k.height=66;const g=k.getContext('2d'),r=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)},G1=[['#8f9db0','#c4d0de','#e6eef6','#ffffff'],['#2f5a34','#4d7a3a','#6f9a48','#93b85a'],['#2b5a32','#427436','#5f9044','#86ad54'],['#5a4a2a','#7c6532','#9c7f3c','#bfa050']][n];
 for(let j=0;j<9;j++){const w=Math.round(38*Math.sqrt(1-(j-4)*(j-4)/21));r(41-w,53+j,w*2,1,'rgba(12,16,24,.30)')}
 // [middle, foot, half as wide, how tall, how far the head leans]
 [[13,46,4,17,-4],[26,41,4,26,-2],[39,39,5,31,0],[52,41,4,25,2],[66,48,4,14,5]].forEach(([x,y,w,h,l],m)=>{for(let j=0;j<h;j++){const t=j/h,q=Math.round(x+l*t),b=j>h-3?w-(j-h+3):w;r(q-b-1,y-j,b*2+3,1,'#2a2830');r(q-b,y-j,b*2+1,1,'#6d665e');r(q-b,y-j,Math.max(2,b),1,'#a49c8e');r(q-b,y-j,1,1,'#c8c0b0');if((j*7+m*5)%11===0)r(q-1,y-j,3,1,'#58524e')}const q=x+l;r(q-w+3,y-h,Math.max(2,w*2-5),1,n?'#d8d0c0':'#ffffff');if(!n){r(q-w+1,y-h+1,w*2-2,2,'#eef4fa')}else r(x-w,y-3,w*2+1,1,G1[1])});
 // the mound
 for(let j=0;j<21;j++){const t=1-j/21,w=Math.round(34*Math.sqrt(1-t*t*.96)+((j*5+3)%3-1));r(40-w-1,38+j,w*2+2,1,'#1f2a22');r(40-w,38+j,w*2,1,G1[j<4?3:j<9?2:1]);for(let i=0;i<w*2;i+=3)if((i*7+j*13)%9<3)r(40-w+i,38+j,2,1,G1[j<6?2:j<13?1:0])}
 // the way in: posts, a beam, three steps, and a hand beside it
 r(29,38,23,20,'#2a2830');r(30,38,21,4,'#a49c8e');r(30,38,21,1,n?'#d8d0c0':'#ffffff');r(30,42,4,16,'#8d857a');r(30,42,1,16,'#c8c0b0');r(47,42,4,16,'#7c746a');r(34,42,13,16,'#0c0a12');r(34,55,13,3,'#58524e');r(35,52,11,2,'#38343a');r(36,50,9,1,'#241f28');
 r(53,45,6,8,'#2a2830');[[54,46,1,3],[56,46,1,3],[54,48,4,3],[55,51,2,1]].forEach(q=>r(...q,'#7fd8e8'));return k})();
const paint=T=>{if(!ground||sn<0)return null;clock=T;const[vw,vh]=view(),W=vw+2,Hh=vh+2;if(cv.width!==W||cv.height!==Hh){cv.width=W;cv.height=Hh}const fx0=cl(cx-vw/2,0,D.w-vw-2),fy0=cl(cy-vh/2,0,D.h-vh-2);ox=Math.floor(fx0);oy=Math.floor(fy0);c.imageSmoothingEnabled=false;c.drawImage(ground,ox,oy,W,Hh,0,0,W,Hh);
 // light on the water
 c.fillStyle=sn?'#bfe0e0':'#e6f2f6';const O=D.off.sea[0],P=D.off.river[0];for(let i=0;i<46;i++){const s=i*97.3+Math.floor(T*.7+i*.37)*31.7,x=(s*53.7%W)|0,y=(s*31.1%Hh)|0,q=idx[(oy+y)*D.w+ox+x],b=(T*.7+i*.37)%1;if(q>=O&&q<O+7||q>=P&&q<P+5){c.globalAlpha=Math.sin(b*Math.PI)*.75;c.fillRect(x-1,y,3,1);c.fillRect(x,y-(i%3===0?1:0),1,i%3===0?3:1)}}c.globalAlpha=1;
 {const[,X,Y]=D.sites[10],x=X-ox,y=Y-oy;if(x>-60&&x<W+60&&y>-60&&y<Hh+60)c.drawImage(pond(!!opt.wet),x-46,y+14)}
 const L=[H,...party].filter(p=>p.s);c.fillStyle='#0c1018';c.globalAlpha=.42;for(const p of L){c.beginPath();c.ellipse(Math.round(p.x)-ox+3,Math.round(p.y-lift(p.x,p.y))-oy-1,12,4,0,0,6.3);c.fill()}c.globalAlpha=1;
 const B=L.map((p,i)=>[p.y,p,i]),[,X5,Y5]=D.sites[11]||[0,-999,-999];if(X5>ox-60&&X5<ox+W+60&&Y5>oy-60&&Y5<oy+Hh+80)B.push([Y5-22,null,0]);B.sort((a,b)=>a[0]-b[0]);let bi=0;for(let i=lo(oy-4),e=lo(oy+Hh+118);i<=e;i++){const y=i<e?T9[i*6]:1e9;while(bi<B.length&&B[bi][0]<=y){B[bi][1]?person(B[bi][1],B[bi][2]):c.drawImage(cairn(sn),X5-40-ox|0,Y5-76-oy|0);bi++}if(i===e)break;const p=picOf(i)*4,x=T9[i*6+1],w=RC[p+2],h=RC[p+3];if(x>ox+W||x+w<ox)continue;const k=T9[i*6+5];if(k===1&&(Math.abs(x+w/2-688)<44&&y>820&&y<896||Math.abs(x+w/2-X5)<38&&y>Y5-68&&y<Y5+10))continue;let yy=y-h+1;if(k===2)yy+=Math.round(Math.sin(T*1.4+i)*1.2);
  // leaves do not hide the captain
  let a=1;if(k===1&&bi)for(let q=0;q<bi;q++){const u=B[q][1];if(!u)continue;if(Math.abs(u.x-x-w/2)<17&&yy<u.y-6&&y<u.y+38){a=u===H?.20:.34;if(u===H)break}}c.globalAlpha=a;c.drawImage(atlas,RC[p],RC[p+1],w,h,x-ox,yy-oy,w,h)}c.globalAlpha=1;
 // smoke from the houses
 for(const k of TOWNS){const[X,Y]=D.city[k],g=opt.grim?opt.grim(k):0;if(X<ox-60-g*60||X>ox+W+60||Y<oy-60||Y>oy+Hh+60+g*110)continue;
  // where the knight stands it can be seen from far away; where he has been, it still smoulders
  if(g>.8){for(const[bx,by,z]of[k==='north'?[-12,14,.7]:[-30,4,.9],[8,-8,1.25],[34,8,.85],[-6,26,.7]]){for(let i=0;i<17;i++){const t=(T*.10+i/17+bx*.013)%1,x=X+bx+Math.sin(T*.7+i*2.1+bx)*(1+t*4)*z+t*t*46-ox,y=Y+by-t*96*z-oy,r=(2.5+t*9)*z|0;c.globalAlpha=t<.20?.95:.78*Math.pow(1-t,.6);c.fillStyle=t<.07?'#ffc05a':t<.14?'#ef7a34':t<.20?'#a83a28':i%3?'#2a242c':'#463a42';c.fillRect(x-r|0,y-r|0,r*2,r*2)}for(let i=0;i<5;i++){const t=(T*.4+i/5+by*.03)%1;c.globalAlpha=1-t;c.fillStyle=i%2?'#ffd27a':'#f0803c';c.fillRect(X+bx+Math.sin(i*5.1+bx)*9+Math.sin(T*2+i)*3+t*16-ox|0,Y+by-t*58-oy|0,2,2)}}c.globalAlpha=1;continue}
  c.fillStyle=g?'#4e464a':'#d8d4cc';for(let i=0;i<12;i++){const t=(T*.16+i/4)%1,b=i%3,x=X+[-26,8,30][b]+Math.sin(T*.5+i)*2+t*12,y=Y+[-14,-24,-6][b]-t*26;c.globalAlpha=(g?.62:.30)*(1-t);const r=(g?1.6:1)+t*(g?5:3)|0;c.fillRect(x-ox-r|0,y-oy-r|0,r*2,r*2)}c.globalAlpha=1}
 // where the work is
 if(opt.job!==undefined&&opt.job!==null){const[,X,Y]=D.sites[opt.job],y=Y-oy-30+Math.round(Math.sin(T*3)*2),x=X-ox;c.fillStyle='#1a1020';for(let i=0;i<8;i++)c.fillRect(x-7+i,y-1+i,15-i*2,1);c.fillRect(x-7,y-4,15,3);c.fillStyle='#f2c46a';for(let i=0;i<6;i++)c.fillRect(x-5+i,y-1+i,11-i*2,1);c.fillStyle='#ffe9a8';c.fillRect(x-5,y-3,11,2)}
 // what the season lets fall
 const F=[['#ffffff','#e8f0f6'],['#f0b4c8','#fbdce0'],['#d8e87a','#f0f6a8'],['#d27a3c','#dcb246']][sn];if(sn!==2)for(let i=0;i<38;i++){const sp=[14,9,0,11][sn],x=((i*61.7+Math.sin(T*.8+i)*9+T*[5,6,0,8][sn]-ox)%W+W)%W|0,y=((i*37.9+T*sp*(1+i%3*.25)-oy)%Hh+Hh)%Hh|0;c.fillStyle=F[i%2];c.fillRect(x,y,i%4?1:2,1)}
 // birds, now and then
 {const t=(T*.021)%1,X=ox-30+t*(W+300),Y=oy+Hh*.22+Math.sin(T*.3)*8;c.fillStyle='#1c1a24';for(let i=0;i<6;i++){const x=(X-(i+1>>1)*9-ox)|0,y=(Y+(i%2?1:-1)*(i+1>>1)*5-oy)|0,f=Math.sin(T*9+i)>0?1:0;c.fillRect(x-2,y-f,2,1);c.fillRect(x+1,y-f,2,1);c.fillRect(x,y,1,1)}}
 return{c:cv,fx:fx0-ox,fy:fy0-oy,vw,vh,x:fx0,y:fy0,season:sn,focus:cl((H.y-20-fy0)/vh,.3,.7)}};
const wire=()=>{joy=STICK($('rz'),$('rj'),{start(){H.path=H.goal=null},tap:tapAt});$('ra').onclick=()=>{if(near!==null)go1(near)};$('ra').onpointerup=e=>{if(!e.isPrimary&&near!==null)go1(near)};$('rp').onclick=()=>{if(on)cb.paper()};$('rc').onclick=()=>{if(on)cb.camp()};$('to2').onclick=()=>{$('to2').hidden=true}};
window.MAP={D,load,step,paint,route,at,wet,lift,get walking(){return on},pos:()=>[H.x,H.y],party:()=>party,near:()=>near,get goal(){return H.goal},get path(){return H.path},toScr,toMap,
 head(k){return head(k)},warp(x,y){H.fan=null;H.x=x;H.y=y;H.path=H.goal=null;trail=[[x,y,walked]];party.forEach(p=>{p.x=x;p.y=y})},
 // o: hud, pos, cap {strip}, men [{strip, baby}], season, names {key:label}, job, hungry, note, goal; and what to do when a day goes by, a place is reached...
 enter(o,back){cb=o;opt=o;fast=o.fast||1;dress(o.season);const[x,y]=firm(...o.pos),moved=Math.hypot(x-H.x,y-H.y)>3;H.x=x;H.y=y;H.v=0;H.still=moved?1:H.still;H.fan=null;H.s=o.cap;H.b=o.capb||null;if(moved||!trail.length||party.length!==o.men.length){trail=[];for(let i=0;i<60;i++)trail.push([x,y-i*.5,walked-i*2]);H.a=0;H.d=undefined}
  party=o.men.map((m,i)=>{const f=fan(i)||[x+(i%2?9:-9),y-7-i*4],q=!moved&&party[i]||{x:f[0],y:f[1],a:0,run:0};return{...q,s:m.s,b:m.b||null,k:m.k||1,v:0,nx:q.nx||0,ny:q.ny||1}});const[w,h]=view();cx=cl(x,w/2,D.w-w/2);cy=cl(y-6,h/2,D.h-h/2);near=null;clearTimeout(tt);stop();
  el.innerHTML='<div id="rz" aria-label="이동 조이스틱"></div><div id="rj"><i></i></div>'+o.hud+(o.guide||'')+'<div class="rb" id="rg"></div>'+Object.entries(o.names).map(([k,n])=>`<button class="pl" data-k="${k}">${n}</button>`).join('')+'<div id="to2" hidden></div><button id="ra" hidden></button><button id="rp">지도</button><button id="rc">야영</button>';
  labels={};el.querySelectorAll('.pl').forEach(b=>{const k=/^\d+$/.test(b.dataset.k)?+b.dataset.k:b.dataset.k;labels[b.dataset.k]={e:b,k,n:o.names[b.dataset.k]};b.hidden=true;b.classList.toggle('job',k===o.job||!!o.want&&o.want.includes(k));b.onclick=()=>near===k?go1(k):head(k)});wire();const t=$('to2');if(o.note&&o.note.length){t.hidden=false;t.innerHTML=o.note.map(x=>`<p>${x}</p>`).join('')}
  el.hidden=false;document.body.classList.remove('title');document.body.classList.add('walk');WORLD.use('map');on=true;held=false;if(o.goal!==null&&o.goal!==undefined)head(o.goal);show(0);{const h=el.querySelector('.hud');el.style.setProperty('--hh',(h?h.offsetHeight:0)+'px')}this.lay()},
 lay(){const f=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--fs'))||1,g=el.querySelector('.vg'),t=$('to2');let y=$('rg').getBoundingClientRect().bottom;if(g){g.style.top=y/f+8+'px';y=Math.max(y,g.getBoundingClientRect().bottom)}if(t)t.style.top=y/f+8+'px'},
 leave(){if(!on&&el.hidden)return;on=false;held=false;stop();el.hidden=true;document.body.classList.remove('walk')},
 hold(v){if(v){held=on;if(on){on=false;keys.clear();joy.reset()}}else if(held){held=false;on=true}},
 // days still to walk on the way that was chosen; and the numbers above, the colours and the news, changed under way without a stop
 left(){if(!H.path)return 0;let t=0,a=[H.x,H.y];for(const q of H.path){t+=Math.hypot(q[0]-a[0],q[1]-a[1])*COST[at(...q)||2];a=q}return t/D.day},
 fresh(h,n,hungry,note){opt.hungry=hungry;dress(n);const o=el.querySelector('.hud');if(o)o.outerHTML=h;if(note.length){const t=$('to2');t.hidden=false;t.innerHTML=note.map(x=>`<p>${x}</p>`).join('');clearTimeout(tt);tt=setTimeout(()=>{t.hidden=true},6000)}},
 // for the tests and the machine that lives a hundred lives: the same steps, only without waiting
 skip(){for(let i=0;on&&i<4000&&(H.path||i<2);i++)step(.05)},
 set fast(v){fast=v},get day(){return day},set day(v){day=v}};
load().catch(e=>console.error(e))}
