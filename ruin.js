// Under the hill: the floors that dig.js makes, seen by the light of one torch. What the light costs and what is found there, delve.js decides.
{
const C=1.3,W=23,H0=25,$=i=>document.getElementById(i),el=$('ruin'),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),px=i=>(i-11)*C,pz=j=>(j-12)*C,ci=x=>Math.floor(x/C+11.5),cj=z=>Math.floor(z/C+12.5);
let F=null,G=[],X={},feats=[],rev=0,seen=new Uint8Array(W*H0),dirty=true,T=0,on=false,held=false,cb={},near=null,party=[],foes=[],bub=0,cx=0,cz=0,rad=8.6,pow=1,mapT=0,moved=0,look=null;
const at=(i,j)=>(G[j]||'')[i]||'#',wall=(i,j)=>'#GOL'.includes(at(i,j)),open1=(i,j)=>!wall(i,j);
// ---- what stops feet (2) and what stops light (1), in quarters of a cell
const Q=4,OW=W*Q,OH=H0*Q,occ=new Uint8Array(OW*OH),qx=x=>Math.floor((x/C+11.5)*Q),qz=z=>Math.floor((z/C+12.5)*Q),oc=(a,b)=>a<0||b<0||a>=OW||b>=OH?3:occ[b*OW+a];
const lay=()=>{occ.fill(0);const f=(i,j,a,b,c,d,v)=>{for(let y=b;y<d;y++)for(let x=a;x<c;x++)occ[(j*Q+y)*OW+i*Q+x]|=v};
 for(let j=0;j<H0;j++)for(let i=0;i<W;i++){const c=at(i,j);if('#GOL'.includes(c))f(i,j,0,0,4,4,3);else if('SU~'.includes(c))f(i,j,0,0,4,4,2);else if(c==='P'||c==='T')f(i,j,1,1,3,3,3);else if(c==='H'){f(i,j,0,0,4,3,2);f(i,j,0,0,4,1,1)}}
 feats.forEach(q=>{if('CA'.includes(q.k))f(q.i,q.j,0,1,4,3,2);else if(q.k==='K')f(q.i,q.j,0,0,4,4,2)})};
const FT=.21,open=(x,z)=>!((oc(qx(x-FT),qz(z-FT))|oc(qx(x+FT),qz(z-FT))|oc(qx(x-FT),qz(z+FT))|oc(qx(x+FT),qz(z+FT)))&2);
// how far a straight line of light gets
const ray=(x,z,c,s,max)=>{const u=Q/C;let ax=(x/C+11.5)*Q,az=(z/C+12.5)*Q,i=Math.floor(ax),j=Math.floor(az);const di=c>0?1:-1,dj=s>0?1:-1,tx=Math.abs(1/(c||1e-9)),tz=Math.abs(1/(s||1e-9));let nx=(c>0?i+1-ax:ax-i)*tx,nz=(s>0?j+1-az:az-j)*tz,d=0;const m=max*u;while(d<m){if(nx<nz){d=nx;nx+=tx;i+=di}else{d=nz;nz+=tz;j+=dj}if(oc(i,j)&1)return Math.min(d/u,max)}return max};
const sees=(x,z,X1,Z1)=>{const dx=X1-x,dz=Z1-z,d=Math.hypot(dx,dz);return d<.05||ray(x,z,dx/d,dz/d,d)>=d-.02};
// ---- a floor, as it is now: shut doors are rock, and so is what lies behind them
const load=(f,x)=>{F=f;X=x;const S={};f.feats.forEach(q=>{if(q.k==='O'&&!x.open[q.id])for(let a=-1;a<2;a++)for(let b=1;b<3;b++)S[(q.i+a)+','+(q.j-b)]=1});
 G=f.g.map((r,j)=>[...r].map((c,i)=>{if(S[i+','+j])return'#';if(c==='D')return x.open[f.feats.find(q=>q.k==='O'&&q.i===i&&q.j===j).id]?'.':'O';const w=f.feats.find(q=>q.i===i&&q.j===j&&'GL'.includes(q.k));return w?w.k:c}).join(''));
 (x.bones||[]).forEach(([i,j])=>{if(at(i,j)==='.')G[j]=G[j].slice(0,i)+'B'+G[j].slice(i+1)});feats=f.feats.filter(q=>!S[q.i+','+q.j]);lay();rev++;dirty=true};
// ---- the still parts, for world.js
const geo=(g,{box,quad})=>{for(let j=0;j<H0;j++)for(let i=0;i<W;i++){const c=at(i,j),x=px(i),z=pz(j),h=(i*7+j*13)%5,s=wall(i,j+1),n=open1(i,j-1);
  if(c==='#'){let b=0;for(let a=-1;a<2;a++)for(let d=-1;d<2;d++)if(open1(i+a,j+d))b=1;if(!b)continue;const t=n?.42:open1(i,j-2)?1.55:2.5+.16*(h%3);box(x,0,z,C,t,C,1);if(n)box(x,.42,z,C+.04,.1,C+.04,2);else if(!s){box(x,0,z+C/2+.05,C,.26,.12,2);box(x,t-.45,z+C/2+.03,C,.12,.1,2)}continue}
  if(c==='S'){const t=at(i,j+1)==='S'?2:0,D=.36;[0,1].forEach(a=>box(x,-D*(t+a+1)-1,z+(a?-1:1)*C/4,C,1,C/2,2));if(at(i-1,j)!=='S')box(x-C/2-.1,-3,z,.2,3.34,C,32);if(at(i+1,j)!=='S')box(x+C/2+.1,-3,z,.2,3.34,C,32);if(at(i,j-1)!=='S')box(x,-3,z-C/2-.1,C+.4,3.34,.2,32);continue}
  if(c==='U'){for(let k=0;k<4;k++)box(x,0,z+C*(.375-.25*(3-k)),C,.24*(k+1),C/4,2);continue}
  if('GOL'.includes(c)){
   if(c==='G'){box(x-.44,0,z,.42,2.6,C,1);box(x+.44,0,z,.42,2.6,C,1);box(x,.92,z,.5,1.7,C,1);box(x,0,z+.1,.5,.92,.1,28);box(x-.12,.84,z+.62,.3,.2,.2,2)}
   if(c==='O'){box(x,2.0,z,C,.6,C,1);box(x,0,z-.1,C,2,.1,28);[-1,1].forEach(s=>box(x+s*.72,0,z+.6,.24,2.3,.34,32));box(x,2.1,z+.6,1.75,.3,.36,32);box(x,0,z+.52,1.18,1.86,.2,2);[[-.3,.5,.5,.1],[.24,1.1,.12,.5],[-.1,1.45,.6,.1]].forEach(([a,b,w,h])=>box(x+a,b,z+.63,w*.6,h*.6,.03,28));[[-.5,.9,.34],[.42,.95,.26],[.1,1.1,.2]].forEach(([a,b,s])=>box(x+a,0,z+b,s,s*.7,s,1))}
   if(c==='L'){box(x,0,z,C,2.6,C,1);box(x,.25,z+.66,1.02,1.8,.12,32);for(let a=0;a<4;a++)for(let b=0;b<3;b++){const q=(a*5+b*3)%4;box(x-.3+b*.3,.52+a*.38,z+.735,q===1?.06:.17,q===2?.06:.2,.03,5);if(q>1)box(x-.3+b*.3,.5+a*.38,z+.735,.05,.26,.03,5)}}continue}
  if(c==='~'){quad([x-C/2,.02,z+C/2],[x+C/2,.02,z+C/2],[x+C/2,.02,z-C/2],[x-C/2,.02,z-C/2],[0,1,0],6);continue}
  quad([x-C/2,0,z+C/2],[x+C/2,0,z+C/2],[x+C/2,0,z-C/2],[x-C/2,0,z-C/2],[0,1,0],2);
  if(c==='P'){box(x,0,z,.86,.22,.86,2);const H=[2.6,1.5,2.6,.9][(i+j)%4];box(x,.22,z,.6,H,.6,32);if(H>2)box(x,.22+H,z,.82,.24,.82,2);else box(x+.5,0,z+.42,.34,.3,.44,32)}
  if(c==='T'){box(x,0,z,1.02,.42,1.02,32);box(x-.15,.42,z,.2,.62,.26,1);box(x+.15,.42,z,.2,.62,.26,1);box(x,1.02,z,.62,.72,.38,1);box(x+.42,.9,z+.1,.18,.7,.18,1);box(x+.44,.3,z+.28,.09,1.8,.09,1);box(x-.3,.42,z+.62,.34,.32,.34,1)}
  if(c==='H'){box(x,0,z-.12,1.06,.5,.86,32);box(x,.5,z-.02,.7,.07,.6,28);box(x,0,z-.52,1.1,2.0,.2,32);[-.46,.46].forEach(s=>{box(x+s,.5,z-.1,.16,.34,.72,2);box(x+s,2.0,z-.52,.18,.34,.2,2)});box(x,2.0,z-.52,.2,.52,.2,2);box(x,1.35,z-.40,.34,.34,.05,28)}
  if(c==='R')[[-.3,.1,.42],[.25,-.2,.32],[.1,.35,.24],[-.1,-.4,.2]].forEach(([a,b,s])=>box(x+a,0,z+b,s,s*.5,s,1));
  if(c==='B'){const u=(i*31+j*17)%7,bone=(a,b,t,l)=>{const ca=Math.cos(t),sa=Math.sin(t),X=x+a,Z=z+b,w=.028,p=(m,n,y)=>[X+m*ca-n*sa,y,Z+m*sa+n*ca];quad(p(-l,w,.07),p(l,w,.07),p(l,-w,.07),p(-l,-w,.07),[0,1,0],33);[-1,1].forEach(s=>box(X+s*l*ca,.015,Z+s*l*sa,.085,.07,.085,33))};
   bone(-.26,.06,.5+u,.21);bone(.10,.24,1.9+u*.7,.17);bone(-.02,-.22,2.7+u*.5,.19);bone(.27,-.08,.2+u*.9,.14);for(let k=0;k<3;k++)bone(-.34+k*.075,-.18,1.4,.09-.012*k);box(x+.30,0,z+.30,.19,.10,.16,33);box(x+.30,.08,z+.27,.23,.15,.21,33);[-.055,.055].forEach(s=>box(x+.30+s,.13,z+.375,.06,.055,.02,28))}}
 // the door that was pushed in
 F.feats.forEach(q=>{const x=px(q.i),z=pz(q.j),used=X.open[q.id];
  if(q.k==='O'&&used){[-1,1].forEach(s=>box(x+s*.72,0,z+.6,.24,2.3,.34,32));box(x,2.1,z+.6,1.75,.3,.36,32);box(x,2.2,z,C,.36,C,1);box(x-.5,0,z-.2,.16,1.8,.9,2)}
  if(!feats.includes(q))return;
  if(q.k==='C'){const m=q.v>2?32:3;box(x,0,z,1.0,.44,.62,m);if(used){box(x,.40,z,.84,.05,.46,28);box(x,.40,z-.36,1.06,.56,.13,m)}else{box(x,.44,z,1.06,.2,.68,m);box(x,.5,z+.33,.18,.2,.06,4)}[-.38,.38].forEach(a=>box(x+a,0,z+.02,.1,used?.46:.66,.68,q.v>1?31:2))}
  if(q.k==='A'){box(x,0,z,.9,.52,.56,32);box(x,.52,z,1.2,.14,.78,2);box(x,.66,z,.46,.12,.36,1);box(x,.74,z,.32,.06,.24,used?28:4);[-.5,.5].forEach(a=>box(x+a,.66,z-.2,.1,.3,.1,31))}
  if(q.k==='K'){box(x,0,z,1.22,.1,1.22,2);[-.56,.56].forEach(s=>{box(x+s,1.72,z,.1,.1,1.22,28);box(x,1.72,z+s,1.22,.1,.1,28)});[-.28,0,.28].forEach(s=>box(x+s,1.74,z,.05,.05,1.1,28));for(let a=0;a<5;a++){const o=-.55+a*.275;if(!used||a<1||a>3)box(x+o,.1,z+.56,.05,1.64,.05,28);box(x+o,.1,z-.56,.05,1.64,.05,28);if(a%2===0)[-.56,.56].forEach(s=>box(x+s,.1,z+o,.05,1.64,.05,28))}}})};
// ---- light: the torch first, then whatever glows by itself nearby
const lights=()=>{const[tx,tz]=torch(),w=1+.05*Math.sin(T*9)+.04*Math.sin(T*15.7),L=[],add=(x,y,z,r,g,b)=>L.push([x,y,z,r,g,b]);
 feats.forEach(q=>{const x=px(q.i),z=pz(q.j),u=X.open[q.id],s=seen[q.j*W+q.i];if(q.k==='C'&&!u&&s)add(x,.9,z+.8,1.1,.7,.22);if(q.k==='L')add(x,1.1,z+1.5,.7,2.1,2.5);if(q.k==='A'&&!u)add(x,1.1,z+.7,1.9,.42,.16)});
 if(F.stair)add(px(F.stair[0]),.35,pz(F.stair[1])-.4,.35,.8,1.5);add(px(F.start[0]),1.9,pz(F.start[1]+1),F.f===1?1.5:.5,F.f===1?1.7:.7,F.f===1?2.1:1.1);
 foes.forEach(f=>{if(f.k==='bandit')add(f.x+.2,1.5,f.z+.2,5.4,2.8,1.0)});
 L.sort((a,b)=>Math.hypot(a[0]-H.x,a[2]-H.z)-Math.hypot(b[0]-H.x,b[2]-H.z));const k=pow*w;return[[tx,1.75,tz,15*k,7.6*k,2.7*k],...L.slice(0,11)]};
const torch=()=>{let x=H.x+Math.cos(H.a)*.42+Math.sin(H.a)*.12,z=H.z-Math.sin(H.a)*.42+Math.cos(H.a)*.12;return oc(qx(x),qz(z))&1||!sees(H.x,H.z,x,z)?[H.x,H.z+.05]:[x,z]};
// what the torch sees, drawn as a picture that lies on the floor with the torch in its middle: four flames a hand apart make soft edges, and people throw shadows
const N=256,SP=21,mc=document.createElement('canvas');mc.width=mc.height=N;const mx=mc.getContext('2d'),NR=360,CS=Array.from({length:NR},(_,i)=>[Math.cos(i/NR*6.283185),Math.sin(i/NR*6.283185)]);let mk0='';
const mask=()=>{const[tx,tz]=torch(),k=[tx,tz,rad,rev,...party.map(p=>p.x+p.z)].map(v=>v.toFixed(2)).join();if(k===mk0)return null;mk0=k;const U=v=>(v/SP+.5)*N,max=Math.min(10,rad+.6);mx.globalCompositeOperation='source-over';mx.globalAlpha=1;mx.fillStyle='#000';mx.fillRect(0,0,N,N);mx.globalCompositeOperation='lighter';mx.fillStyle='#404040';
 for(let f=0;f<4;f++){const a=f*1.5708+.4;let ox=Math.cos(a)*.12,oz=Math.sin(a)*.12;if(oc(qx(tx+ox),qz(tz+oz))&1)ox=oz=0;mx.beginPath();for(let i=0;i<NR;i++){const[c,s]=CS[i],d=ray(tx+ox,tz+oz,c,s,max)+.16;mx.lineTo(U(ox+c*d),U(oz+s*d))}mx.fill()}
 mx.globalCompositeOperation='source-over';mx.fillStyle='#000';party.forEach(p=>{const w=.22*(p.s||1),a=p.x-tx,b=p.z-tz,d=Math.hypot(a,b);if(d<.25||d>rad)return;const nx=-b/d,nz=a/d,l=Math.min(3.2,.8+d*.7);for(let k=0;k<4;k++){const e=l*(1-k*.2),o=1+e/d*.9;mx.globalAlpha=.17;mx.beginPath();mx.moveTo(U(a-nx*w),U(b-nz*w));mx.lineTo(U(a+nx*w),U(b+nz*w));mx.lineTo(U(a+a/d*e+nx*w*o),U(b+b/d*e+nz*w*o));mx.lineTo(U(a+a/d*e-nx*w*o),U(b+b/d*e-nz*w*o));mx.fill()}});return mc};
const mark=()=>{const[tx,tz]=torch(),R=Math.max(2,rad*.82);let n=0;for(let i=0;i<120;i++){const[c,s]=CS[i*3],d=Math.min(R,ray(tx,tz,c,s,R)+.2);for(let q=.3;q<=d;q+=.6){const k=cj(tz+s*q)*W+ci(tx+c*q);if(k>=0&&k<seen.length&&!seen[k]){seen[k]=1;n++}}const k=cj(tz+s*d)*W+ci(tx+c*d);if(k>=0&&k<seen.length&&!seen[k]){seen[k]=1;n++}}if(n)dirty=true;return n};
// ---- ways: over cells, then pulled straight
const cellOpen=(i,j)=>i>=0&&j>=0&&i<W&&j<H0&&open(px(i),pz(j));
const nearCell=(x,z)=>{const i=ci(x),j=cj(z);let b=null,bd=9;for(let a=-2;a<3;a++)for(let c=-2;c<3;c++)if(cellOpen(i+a,j+c)){const d=Math.hypot(px(i+a)-x,pz(j+c)-z);if(d<bd){bd=d;b=[i+a,j+c]}}return b};
const clear=(u,v)=>{const d=Math.hypot(v[0]-u[0],v[1]-u[1]),m=Math.ceil(d/.14);for(let i=1;i<m;i++)if(!open(u[0]+(v[0]-u[0])*i/m,u[1]+(v[1]-u[1])*i/m))return false;return true};
const cells=(a,b)=>{const A=nearCell(...a),B=nearCell(...b);if(!A||!B)return null;const s=new Int16Array(W*H0).fill(-1),q=[A[1]*W+A[0]],e=B[1]*W+B[0];s[q[0]]=q[0];for(let h=0;h<q.length;h++){const k=q[h];if(k===e){const p=[];let c=k;for(;;){p.unshift(c);if(s[c]===c)break;c=s[c]}return p.map(k=>[k%W,k/W|0])}const i=k%W,j=k/W|0;for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=(j+y)*W+i+x;if(s[n]<0&&cellOpen(i+x,j+y)){s[n]=k;q.push(n)}}}return null};
const route=(a,b)=>{const c=cells(a,b);if(!c)return null;const p=c.map(([i,j])=>[px(i),pz(j)]);if(open(...b)&&Math.hypot(b[0]-p.at(-1)[0],b[1]-p.at(-1)[1])<2)p.push(b);const o=[];let u=a;for(let i=0;i<p.length;){let j=p.length-1;while(j>i&&!clear(u,p[j]))j--;u=p[j];o.push(u);i=j+1}return o};
// ---- the company: the same way of following as in town
const H={x:0,z:0,a:Math.PI,v:0,run:0,path:null,then:null};let trail=[],walked=0;const GAP=.84,ago=d=>{const s=walked-Math.max(0,d);let a=[H.x,H.z,walked];for(const b of trail){if(b[2]<=s){const k=a[2]-b[2]>1e-6?(s-b[2])/(a[2]-b[2]):0;return[b[0]+(a[0]-b[0])*k,b[1]+(a[1]-b[1])*k]}a=b}return[a[0],a[1]]};
const d8=p=>{const w=-p.a/(Math.PI/4);if(p.d===undefined)p.d=((Math.round(w)%8)+8)%8;const o=((w-p.d+4)%8+8)%8-4;if(Math.abs(o)>.66)p.d=((Math.round(w)%8)+8)%8;return p.d},face=(p,x,z,dt)=>{const g=Math.atan2(x-p.x,z-p.z);let d=((g-p.a+Math.PI)%6.2832+6.2832)%6.2832-Math.PI;p.a+=Math.abs(d)<dt*11?d:Math.sign(d)*dt*11};
const put=(L,p,i,s1=.86)=>{p.go=p.go?p.v>.22:p.v>.55;const c=(p.go?6+Math.floor(p.run*5.6/(p.s||1))%8:Math.floor(T*4.5+i*1.7)%6)*72,r=d8(p)*72,s=s1*(p.s||1);L.push({x:p.x,z:p.z,c:[p.o[0]+c,p.o[1]+r],s});if(p.babe)L.push({x:p.x,z:p.z+.012,c:[c,r],s})};
let joy={x:0,y:0,id:null,reset(){}};const keys=new Set(),KEY={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]};
const want=()=>{let x=joy.x,y=joy.y;if(joy.id===null){x=y=0;keys.forEach(k=>{x+=KEY[k][0];y+=KEY[k][1]})}const l=Math.hypot(x,y);return l<.18?null:[x/Math.max(1,l),y/Math.max(1,l)]},stop=()=>{keys.clear();H.path=H.then=null;joy.reset()};
// where one stands to touch a thing, and how near is near
const side=q=>q.k==='S'?[px(F.end[0]),pz(F.end[1])]:q.k==='U'?[px(F.start[0]),pz(F.start[1])]:[px(q.i),pz(q.j)+(q.k==='K'?1.15:'CA'.includes(q.k)?.9:1.05)],things=()=>{const a=feats.filter(q=>!X.open[q.id]||q.k==='G'&&0);if(F.stair)a.push({k:'S',i:F.stair[0],j:F.stair[1]});a.push({k:'U',i:F.start[0],j:F.start[1]+1});return a};
const closest=()=>{let b=null,bd=1.35;for(const q of things()){const x=px(q.i),z=pz(q.j),[a,c]=side(q),d=q.k==='S'?Math.max(0,Math.abs(H.x-x)-1.4)+Math.abs(H.z-c)*.8:Math.min(Math.hypot(H.x-x,H.z-z)-('GOL'.includes(q.k)?.1:.15),Math.hypot(H.x-a,H.z-c)+.2);if(d<bd&&sees(H.x,H.z,a,open(a,c)?c:H.z)){bd=d;b=q}}return b};
const use=q=>{if(!on||!q)return;stop();face(H,px(q.i),pz(q.j),9);cb.use(q)};
const walkTo=(x,z,then)=>{const p=route([H.x,H.z],[x,z]);if(p){H.path=p;H.then=then||null}return!!p},goTo=q=>walkTo(...side(q),q);
const tap=(x,y)=>{if(!on||!window.GND)return;const[a,b]=GND(x,y);let q=null,d=1.1;for(const t of things()){if(t.k!=='U'&&!seen[t.j*W+t.i])continue;const e=Math.hypot(px(t.i)-a,(pz(t.j)-b)*.7);if(e<d){d=e;q=t}}if(q)return q===near||near&&near.k===q.k&&near.i===q.i&&near.j===q.j?use(near):goTo(q);walkTo(cl(a,-14,14),cl(b,-15,15))};
addEventListener('keydown',e=>{if(!on||e.ctrlKey||e.metaKey||e.altKey)return;const t=e.target;if(KEY[e.code]){keys.add(e.code);H.path=H.then=null;e.preventDefault()}else if(e.repeat)return;else if((e.code==='KeyE'||e.code==='Space'||e.code==='Enter')&&(t===document.body||t.id==='ua')){e.preventDefault();if(near)use(near)}else if(e.code==='KeyT'){e.preventDefault();if(!$('ut').hidden)cb.swap()}else if(e.code==='KeyB'){e.preventDefault();stop();cb.back()}else if(e.code==='KeyM'){e.preventDefault();el.classList.toggle('big')}});
addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>keys.clear());
let dn=null;$('c').addEventListener('pointerdown',e=>{dn=on&&e.isPrimary?[e.clientX,e.clientY]:null});$('c').addEventListener('pointerup',e=>{if(!on||!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>14)return;dn=null;tap(e.clientX,e.clientY)});
// ---- those who stayed down here
const OFF=[[0,0],[-.58,-.3],[.6,-.42],[-.2,-.95],[.5,-1.1]];
const foe=(f,x,z,o={})=>({id:f.id,k:f.k||'dead',n:f.n,boss:f.boss,x,z,hx:x,hz:z,to:f.to?[px(f.to[0]),pz(f.to[1])]:null,a:f.boss?0:Math.sin(f.id*7)*3,v:0,run:0,mode:f.boss?'sleep':'rest',t:1+f.id%5*.6,lost:0,way:null,p:0,...o});
const lit=(x,z)=>Math.hypot(x-H.x,z-H.z)<rad*.95&&sees(H.x,H.z,x,z);
const march=(f,sp,dt)=>{if(!f.way||!f.way.length)return true;let m=sp*dt;while(m>0&&f.way.length){const[x,z]=f.way[0],dx=x-f.x,dz=z-f.z,d=Math.hypot(dx,dz);if(d>.02)face(f,x,z,dt*.8);if(d<=m){f.x=x;f.z=z;m-=d;f.way.shift()}else{f.x+=dx/d*m;f.z+=dz/d*m;m=0}}f.v=sp;f.run+=sp*dt;return!f.way.length};
const prowl=(f,dt)=>{f.v=0;const d=Math.hypot(H.x-f.x,H.z-f.z);if(d<.92&&!f.stay){on=false;stop();cb.touch(f);return true}
 const see=d<(f.mode==='sleep'?2.4:f.mode==='hunt'?8:f.dark?9:4.1)&&sees(f.x,f.z,H.x,H.z);
 if(see){if(f.mode!=='hunt'){f.mode='hunt';f.t=f.boss?.9:.45;f.wake=T;cb.noticed&&cb.noticed(f)}f.lost=0}
 if(f.mode==='hunt'){if(f.t>0){f.t-=dt;face(f,H.x,H.z,dt);return false}if(!see){f.lost+=dt;if(f.lost>4.5&&!f.dark){f.mode='back';f.way=route([f.x,f.z],[f.hx,f.hz])}}f.p-=dt;if(f.p<=0||!f.way||!f.way.length){f.p=.45;f.way=see&&clear([f.x,f.z],[H.x,H.z])?[[H.x,H.z]]:route([f.x,f.z],[H.x,H.z])}march(f,f.dark?2.9:f.boss?2.3:2.65,dt);return false}
 if(f.mode==='back'){if(march(f,1.5,dt)){f.mode='rest';f.t=2}return false}
 if(f.mode==='rest'&&f.to){f.t-=dt;if(f.t<0){if(!f.way||!f.way.length){f.far=!f.far;f.way=route([f.x,f.z],f.far?f.to:[f.hx,f.hz])}if(march(f,1.05,dt))f.t=1.5+(f.id%4)}}return false};
// ---- every frame
const EYES=[],BX=[];
const step=dt=>{dt=Math.min(dt,.05);T+=dt;let v=on?want():null;const sp=3.5,ox=H.x,oz=H.z;
 if(v)H.path=H.then=null;else if(on&&H.path){const t=H.path[0];if(!t){H.path=null;const q=H.then;H.then=null;if(q){use(q);}}else{const dx=t[0]-H.x,dz=t[1]-H.z,d=Math.hypot(dx,dz);if(d<sp*dt*1.2){H.x=t[0];H.z=t[1];H.path.shift()}else v=[dx/d,dz/d]}}
 if(v&&on){const x=H.x+v[0]*sp*dt,z=H.z+v[1]*sp*dt;if(open(x,z)){H.x=x;H.z=z}else if(open(x,H.z)&&Math.abs(v[0])>.05)H.x=x;else if(open(H.x,z)&&Math.abs(v[1])>.05)H.z=z;else if(H.path)H.path=null;face(H,H.x+v[0],H.z+v[1],dt)}
 const m=Math.hypot(H.x-ox,H.z-oz);walked+=m;moved+=m;H.v+=(m/Math.max(dt,.001)-H.v)*(1-Math.exp(-dt*22));H.run+=m;if(!trail.length||walked-trail[0][2]>.08)trail.unshift([H.x,H.z,walked]);if(trail.length>130)trail.length=130;
 party.forEach((p,i)=>{const d=(i+1)*GAP,f=ago(d-.5),b=ago(d+.5),hx=f[0]-b[0],hz=f[1]-b[1],h=Math.hypot(hx,hz),k=1-Math.exp(-dt*5);if(h>.25){p.nx+=(hx/h-p.nx)*k;p.nz+=(hz/h-p.nz)*k}const sd=i%2?.32:-.32,c=ago(d);p.lat+=((open(c[0]-p.nz*sd,c[1]+p.nx*sd)?sd:0)-p.lat)*k;let X1=c[0]-p.nz*p.lat,Z1=c[1]+p.nx*p.lat;if(p.at){const q=cl((walked-d+1)/1,0,1);if(q>=1)p.at=null;else{X1=p.at[0]+(X1-p.at[0])*q;Z1=p.at[1]+(Z1-p.at[1])*q}}let dx=X1-p.x,dz=Z1-p.z;const e=1-Math.exp(-dt*13),l=Math.hypot(dx,dz),q=Math.min(l*e,7*dt);if(l>1e-5){dx*=q/l;dz*=q/l}else dx=dz=0;p.x+=dx;p.z+=dz;p.run+=q;p.v+=(q/Math.max(dt,.001)-p.v)*(1-Math.exp(-dt*14));if(p.v>.5){p.idle=0;face(p,p.x+p.nx,p.z+p.nz,dt*.8)}else{p.idle=(p.idle||0)+dt;if(p.idle>1.4&&Math.hypot(H.x-p.x,H.z-p.z)>.5)face(p,H.x,H.z,dt*.35)}});
 if(m&&on){cb.walk(m);if(!on){return paint(dt)}}
 if(on)for(const f of foes)if(prowl(f,dt))return;
 {const L=cb.light?cb.light():100,k=1-Math.exp(-dt*3),R=L<=0?3:L>=60?8.6:L>=30?6.3+(L-30)/30*2.3:3.7+L/30*2.6,P=L<=0?.09:L>=60?1:L>=30?.74+(L-30)/30*.26:.34+L/30*.4,fl=L<30?.06*Math.sin(T*17)*Math.sin(T*5.3):0;rad+=(R-rad)*k;pow+=(P*(1+fl)-pow)*Math.min(1,k*3)}
 paint(dt)};
const paint=dt=>{const as=innerWidth/innerHeight,k=1-Math.exp(-dt*5),L=[];mapT-=dt;if(mapT<0){mapT=.16;mark()}
 {const x=look?look[0]:H.x,z=look?look[1]:H.z,o=!on&&!held?as<1?4.9:innerHeight>500?3.5:1.6:as<1?-1.5:-.7;cx+=(x-cx)*k;cz+=(z+o-cz)*k}if(window.NOPAINT)return;
 put(L,H,0);party.forEach((p,i)=>p.hide||put(L,p,i+1));EYES.length=0;BX.length=0;
 feats.forEach(q=>{if(q.k==='K'&&!X.open[q.id]&&q.o&&Math.hypot(px(q.i)-H.x,pz(q.j)-H.z)<14)put(L,q.pp=q.pp||{x:px(q.i),z:pz(q.j)+.05,a:.2,v:0,run:0,o:q.o,s:.96},7)});
 if(F.chair&&X.king&&DR.king)put(L,KG=KG&&KG.f===F?KG:{f:F,x:px(F.chair[0]),z:pz(F.chair[1])+.16,a:0,v:0,run:0,o:DR.king&&DR.king[1],s:1.12},3);
 foes.forEach(f=>{const d=Math.hypot(f.x-H.x,f.z-H.z);if(d>13||!sees(H.x,H.z,f.x,f.z)&&d>1.2)return;const shown=d<rad*1.05||f.k==='bandit';const c=Math.cos(f.a),s=Math.sin(f.a);for(let i=0;i<Math.min(f.n,5);i++){let[a,b]=OFF[i];let x=f.x+a*c+b*s,z=f.z-a*s+b*c;if(oc(qx(x),qz(z))&2){x=f.x+(x-f.x)*.3;z=f.z+(z-f.z)*.3-.05*i}const G=DR[f.k]||DR.dead,me=f.boss&&!i?DR.king:G[(f.boss?i-1:i)%G.length],o=me&&me[1];if(!o)continue;if(shown)put(L,{x,z,a:f.a,d:f.d,v:f.v,run:f.run+i*.7,go:f.go,o,s:f.boss&&!i?1.18:1},i+f.id);
   if(f.k==='dead'&&f.mode!=='sleep'&&d>rad*.5&&Math.sin(T*1.3+i*2+f.id)>-.93){const s=(f.boss&&!i?1.18:1)*.86/23,E=CASTS.eyes(me[0]);if(E)E[d8(f)].forEach(([a,h])=>EYES.push([x+a*s,h*1.624*s,z+.06,f.mode==='hunt'?1:.7,f.boss&&!i?[3.4,1.5,.2]:0]))}}
  d8(f);f.go=f.go?f.v>.22:f.v>.55;if(f.k==='bandit')flame(f.x+.42,f.z+.2,.8,f.id)});
 window.EX=L;if(pow>.2)flame(...torch(),.62+.5*pow,0);if(on)show()};
let KG=null;// who the foes are: {dead:[[cast,place],...],bandit:[...],king:[cast,place]}, in the order in which they step up to fight
let DR={dead:[],bandit:[]};const flame=(x,z,f,s)=>BX.push([x,z,f,Math.sin(T*11+s)*.03]);
// ---- words over things, the bar, the small map
const TG={};const show=()=>{const taken=[];const n=closest();if((n&&n.k+n.i+','+n.j)!==(near&&near.k+near.i+','+near.j)){near=n;const a=$('ua'),t=n?cb.label(n):'';a.hidden=!t;if(t)a.textContent=(matchMedia('(hover:hover) and (pointer:fine)').matches?'E · ':'')+t}
 const top=($('ur')||el).getBoundingClientRect().bottom||100,wd=innerWidth;feats.forEach(q=>{let t=TG[q.id];const x=px(q.i),z=pz(q.j),v=!X.open[q.id]&&'GOLKA'.includes(q.k)&&seen[q.j*W+q.i]&&Math.hypot(x-H.x,z-H.z)<5.2&&sees(H.x,H.z,...side(q));if(!v){if(t)t.hidden=true;return}
  if(!t){const[a,b,c]=cb.tag(q);t=TG[q.id]=document.createElement('button');t.className='rg '+c;t.innerHTML=`${a}<small>${b}</small>`;t.onclick=()=>on&&(near&&near.id===q.id?use(q):goTo(q));el.append(t)}t.hidden=false;t.classList.toggle('on',!!near&&near.id===q.id);const[a,b]=PRJ2([x,q.k==='K'?3.35:q.k==='A'?1.75:2.85,z+.4]),h=t.offsetWidth/2+6,hh=t.offsetHeight,X2=cl(a,h,wd-h);let Y2=Math.max(top+hh+6,b);for(let n=0;n<4;n++){const o=taken.find(o=>Math.abs(o[0]-X2)<o[2]+h-8&&Math.abs(o[1]-Y2)<hh+4);if(!o)break;Y2=o[1]-hh-5<top+hh+6?o[1]+hh+5:o[1]-hh-5}taken.push([X2,Y2,h]);t.style.transform=`translate(${X2|0}px,${Y2|0}px) translate(-50%,-100%)`});
 if(dirty||mapT===.16)chart()};
const chart=()=>{const c=$('um');if(!c)return;dirty=false;const x=c.getContext('2d'),z=4;x.clearRect(0,0,c.width,c.height);for(let j=0;j<H0;j++)for(let i=0;i<W;i++){if(!seen[j*W+i])continue;const k=at(i,j);x.fillStyle=wall(i,j)?k==='#'?'#2c2a30':k==='L'?'#7fd8e8':'#c9a35a':k==='~'?'#2f5a78':k==='S'?'#8fc4e8':k==='U'?'#f4ead0':'PTH'.includes(k)?'#4a4448':'#8a7a66';x.fillRect(i*z,j*z,z,z)}
 things().forEach(q=>{if('SUGOL'.includes(q.k)||!seen[q.j*W+q.i])return;x.fillStyle=q.k==='C'?'#f2c46a':q.k==='A'?'#e0563c':'#b0e0a0';x.fillRect(q.i*z,q.j*z,z,z)});x.fillStyle='#ff6a50';foes.forEach(f=>{if(f.k==='bandit'?sees(H.x,H.z,f.x,f.z):f.mode==='hunt'||lit(f.x,f.z))x.fillRect(ci(f.x)*z,cj(f.z)*z,z,z)});
 const X1=(H.x/C+11.5)*z,Y1=(H.z/C+12.5)*z;x.fillStyle='#1a1020';x.fillRect(X1-3.5|0,Y1-3.5|0,7,7);x.fillStyle='#ffffff';x.fillRect(X1-2.5|0,Y1-2.5|0,5,5)};
const wire=()=>{joy=STICK($('uz'),$('uj'),{start(){H.path=H.then=null},tap});$('ua').onclick=()=>use(near);$('ua').onpointerup=e=>{if(!e.isPrimary)use(near)};$('ut').onclick=()=>{if(on)cb.swap()};$('ub').onclick=()=>{if(on){stop();cb.back()}};$('um').onclick=()=>el.classList.toggle('big');$('un').onclick=()=>{$('un').hidden=true}};
let nt=0;
window.RUIN={C,SP,step,geo,lights,mask,torch,get rev(){return rev},get r(){return rad},get pow(){return pow},EYES,BX,cam:()=>[cx,cz],get zoom(){return innerWidth>innerHeight?1.08:.94},get walking(){return on},get floor(){return F},get map(){return G},seen:()=>seen,pos:()=>[H.x,H.z],foes:()=>foes,party:()=>party,near:()=>near,open,route,cells,sees,walkTo,goTo,things,side,use,at,px,pz,ci,cj,mark,load,
 // who comes along and who waits below: the same places on the sheet as in town
 dress(c,men,babe,foeLook){const B=BATTLE,slot=k=>k===0?[1872,0]:[(k-1)%2*1872,848+((k-1)>>1)*576];H.o=[3744,0];H.babe=!!(babe&&babe.on===-1);B.dress('n0',c.look,0,H.o);party=men.slice(0,7).map((m,i)=>{const o=slot(i),q=party[i]||{x:H.x,z:H.z+.8*(i+1),a:Math.PI,run:0};B.dress(i,m.look,m.g,o);return{...q,o,s:m.s,v:0,nx:q.nx||0,nz:q.nz||-1,lat:q.lat||0,babe:!!(babe&&babe.on===i)}});if(babe)B.dress('babe',babe.look,babe.g,[0,0]);DR=foeLook.who;foeLook.all.forEach(([k,l,o])=>B.dress(k,l,0,o))},
 // o: floor, state {open,gone,bones,seen}, pos or null (the foot of the stairs), hud, bar, and what to do when
 enter(o){cb=o;const fresh=F!==o.floor||!o.stay;load(o.floor,o.state);seen=o.seen;feats.forEach(q=>{if(q.k==='K')q.o=o.cage});for(const k in TG)delete TG[k];near=null;look=null;
  if(!o.stay){const[x,z]=o.pos||[px(F.start[0]),pz(F.start[1])+.1],moveIn=Math.hypot(x-H.x,z-H.z)>.4||o.place;H.x=x;H.z=z;H.v=0;H.path=null;if(moveIn){H.a=Math.PI;H.d=undefined;trail=[];walked=0;for(let i=0;i<60;i++){const q=[x,z+i*.1];trail.push([open(...q)?q[0]:trail.length?trail.at(-1)[0]:x,open(...q)?q[1]:trail.length?trail.at(-1)[1]:z,-i*.1])}const T1=[[x,z]];party.forEach((p,i)=>{p.nx=0;p.nz=-1;p.lat=i%2?.3:-.3;let[a,b]=ago((i+1)*GAP);if(T1.some(t=>Math.hypot(t[0]-a,t[1]-b)<.5)){let m=1e9;for(let q=0;q<48;q++){const g=q%16*.3927,r=[.66,1.12,1.6][q/16|0],u=x+Math.sin(g)*r,v=z+Math.cos(g)*r*.9,w=r*3-Math.cos(g)*.6;if(w<m&&open(u,v)&&sees(x,z,u,v)&&!T1.some(t=>Math.hypot(t[0]-u,(t[1]-v)*1.1)<.56)){m=w;a=u;b=v}}}T1.push([a,b]);p.x=a;p.z=b;p.at=[a,b];   // they stand where they stand until it is their turn to walk
    p.a=Math.PI;p.d=undefined;p.v=0})}
   const as=innerWidth/innerHeight;cx=x;cz=z+(as<1?-1.5:-.7);foes=F.foes.filter(f=>!o.state.gone[f.id]).map(f=>foe(f,px(f.i),pz(f.j)))}else foes=foes.filter(f=>!o.state.gone[f.id])
  stop();const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
  el.innerHTML='<div id="uz" aria-label="이동 조이스틱"></div><div id="uj"><i></i></div>'+o.hud+`<div class="tch" id="ur"></div><canvas id="um" width="${W*4}" height="${H0*4}" role="img" aria-label="지나온 길"></canvas><div id="un" hidden></div><button id="ua" hidden></button><button id="ut" hidden>횃불을 간다</button><button id="ub">돌아간다</button>`;wire();
  el.hidden=false;document.body.classList.remove('title');document.body.classList.add('walk');on=true;held=false;WORLD.use('ruin');this.bar(o.bar());this.lay();mark();chart();if(o.note)this.say(o.note,o.bad)},
 // a floor to look at while a page tells what happens in the dark
 place(f,x,light){cb={light:()=>light};load(f,x);seen=new Uint8Array(W*H0);foes=[];const c=cells([px(F.start[0]),pz(F.start[1])],[px(F.end[0]),pz(F.end[1])])||[F.start],[i,j]=c[c.length>>1];H.x=px(i);H.z=pz(j);H.a=Math.PI;H.path=null;trail=[];walked=0;c.slice(0,(c.length>>1)+1).reverse().forEach(([a,b],n)=>trail.push([px(a),pz(b),-n*C]));party.forEach((p,n)=>{const[a,b]=ago((n+1)*GAP);p.x=a;p.z=b;p.at=null;p.lat=0;p.a=Math.PI;p.v=0});cx=H.x;cz=H.z+(innerWidth<innerHeight?3.6:1.6);rad=3;pow=.09;WORLD.use('ruin')},
 lay(){const f=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--fs'))||1,h=el.querySelector('.hud'),b=$('ur');b.style.top=(h?h.getBoundingClientRect().bottom+8:12)/f+'px';b.classList.toggle('sm',innerWidth<16+366*f);const y=b.getBoundingClientRect().bottom+8;$('um').style.top=y+'px';$('un').style.top=y/f+'px'},
 bar(h){const b=$('ur');if(b&&b.innerHTML!==h){b.innerHTML=h}},swap(v){const b=$('ut');if(b)b.hidden=!v},
 say(t,bad){const n=$('un');if(!n)return;n.innerHTML=t;n.className=bad?'bad':'';n.hidden=false;clearTimeout(nt);nt=setTimeout(()=>{n.hidden=true},2600+n.textContent.length*62)},
 hud(h){const t=el.querySelector('.hud');if(t)t.outerHTML=h},retag(){for(const k in TG){TG[k].remove();delete TG[k]}near=null;$('ua').hidden=true},
 // something in the dark, out of sight, behind them
 stalk(n,id){const c=[];for(let j=1;j<H0;j++)for(let i=1;i<W;i++)if(seen[j*W+i]&&cellOpen(i,j)){const x=px(i),z=pz(j),d=Math.hypot(x-H.x,z-H.z);if(d>6&&d<11&&!sees(H.x,H.z,x,z))c.push([x,z])}if(!c.length)return false;const[x,z]=c[Math.floor(Math.random()*c.length)];foes.push(foe({id,n,k:'dead'},x,z,{mode:'hunt',dark:1,t:.2}));return true},
 rouse(r){let n=0;foes.forEach(f=>{if(!f.boss&&Math.hypot(f.x-H.x,f.z-H.z)<r&&f.mode!=='hunt'){f.mode='hunt';f.t=.8;f.lost=-3;n++}});return n},reveal(){for(let j=0;j<H0;j++)for(let i=0;i<W;i++)if(open1(i,j)||[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>open1(i+a,j+b)))seen[j*W+i]=1;dirty=true},
 look(p){look=p},leave(){if(!on&&el.hidden)return;on=false;held=false;stop();el.hidden=true;document.body.classList.remove('walk')},hold(v){if(v){held=on;if(on){on=false;stop()}}else if(held){held=false;on=true}},
 warp(x,z){H.x=x;H.z=z;H.path=null;trail=[[x,z,walked]];party.forEach(p=>{p.x=x;p.z=z;p.at=null})}};
}
