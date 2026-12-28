// The 3D stage. Two scenes share one renderer: the battlefield seen from above, and the town seen lower so that the houses show their faces.
{
const $=i=>document.getElementById(i),cv=$('c'),gl=cv.getContext('webgl2',{antialias:false,alpha:false,preserveDrawingBuffer:location.hash.startsWith('#still')});
if(!gl){document.getElementById('ui').innerHTML='<div class="pg"><h1>열 수 없어요</h1><p>이 기기의 브라우저가 3D 화면(WebGL2)을 지원하지 않아요. 다른 브라우저로 열어 주세요.</p></div>'}else{
const lib=$('lib').textContent;
const prog=(v,f,later)=>{const p=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,lib+f]].forEach(([k,s])=>{const h=gl.createShader(k);gl.shaderSource(h,s);gl.compileShader(h);if(!later&&!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(h));gl.attachShader(p,h)});
 ['p','n','u','m'].forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);const c={};return{p,u:n=>c[n]??=gl.getUniformLocation(p,n)}};
const QV='#version 300 es\nin vec3 p;out vec2 U;void main(){U=p.xy*.5+.5;gl_Position=vec4(p.xy,0,1);}';
const HALF=n=>'#define FIELD '+n+'\n'+$('fs').textContent,W0=prog($('vs').textContent,HALF(0));let W1=null;const forFields=later=>W1=W1||prog($('vs').textContent,HALF(1),later),PP=prog(QV,$('ps').textContent),CP=prog(QV,$('cs').textContent);
// ---- maths (column-major)
const mul=(a,b)=>{const r=[];for(let c=0;c<4;c++)for(let i=0;i<4;i++)r.push(a[i]*b[c*4]+a[4+i]*b[c*4+1]+a[8+i]*b[c*4+2]+a[12+i]*b[c*4+3]);return r};
const nrm=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const look=(e,t)=>{const f=nrm(e.map((v,i)=>v-t[i])),r=nrm(crs([0,1,0],f)),u=crs(f,r);return[r[0],u[0],f[0],0,r[1],u[1],f[1],0,r[2],u[2],f[2],0,-dot(r,e),-dot(u,e),-dot(f,e),1]};
const persp=(ty,as)=>[1/(ty*as),0,0,0,0,1/ty,0,0,0,0,-62/58,-1,0,0,-240/58,0];
const orth=(x,y,n,f)=>[1/x,0,0,0,0,1/y,0,0,0,0,-2/(f-n),0,0,0,-(f+n)/(f-n),1];
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
// ---- static geometry
const GB=[],GT=[];let OUT=GB;const quad=(a,b,c,d,n,m,uv=[[0,0],[1,0],[1,1],[0,1]],o=OUT)=>[a,b,c,a,c,d].forEach((v,i)=>{const k=uv[[0,1,2,0,2,3][i]];o.push(...v,...n,...k,m)});
const box=(x,y,z,w,h,d,m)=>{const a=x-w/2,b=x+w/2,e=y+h,s=z-d/2,f=z+d/2;
 quad([a,y,f],[b,y,f],[b,e,f],[a,e,f],[0,0,1],m);quad([b,y,s],[a,y,s],[a,e,s],[b,e,s],[0,0,-1],m);
 quad([b,y,f],[b,y,s],[b,e,s],[b,e,f],[1,0,0],m);quad([a,y,s],[a,y,f],[a,e,f],[a,e,s],[-1,0,0],m);
 quad([a,e,f],[b,e,f],[b,e,s],[a,e,s],[0,1,0],m)};
// ---- the town: same ground, other houses
OUT=GT;quad([-34,0,30],[34,0,30],[34,0,-32],[-34,0,-32],[0,1,0],0);
const TG=TOWNGEO({box,quad,nrm,out:GT});const geoOf=c=>{if(c==='home')return GT;const g=[];OUT=g;quad([-34,0,30],[34,0,30],[34,0,-32],[-34,0,-32],[0,1,0],0);TOWNGEO({box,quad,nrm,out:g},c);OUT=GB;return g};OUT=GB;
// ---- a hall under the hill, for the fights down there: the same board, other walls
const GC=[];OUT=GC;quad([-30,0,30],[30,0,30],[30,0,-24],[-30,0,-24],[0,1,0],0);
for(let i=-9;i<10;i++){const x=i*1.3;if(Math.abs(i)<1)continue;box(x,0,-5.6,1.3,2.5+.16*((i*7+27)%3),1.3,1);box(x,0,-4.9,1.3,.26,.12,2)}
box(0,2.2,-5.6,1.3,.7,1.3,1);box(0,0,-5.9,1.3,2.2,.1,28);[-1,1].forEach(s=>box(s*.72,0,-4.95,.26,2.5,.3,32));box(0,2.4,-4.95,1.75,.3,.32,32);
[[-6.9,-2.4,2.6],[6.9,-2.4,1.6],[-6.9,1.4,1.2],[6.9,1.4,2.6],[-6.9,5.2,2.6],[6.9,5.2,2.6],[-6.9,9,.9],[6.9,9,2.6]].forEach(([x,z,h])=>{box(x,0,z,1,.24,1,2);box(x,.24,z,.7,h,.7,32);if(h>2)box(x,.24+h,z,.95,.24,.95,2)});
[[-3.6,-4.3,.4],[-3.2,-4.0,.25],[4.1,-4.2,.45],[4.6,-3.9,.22],[-6.2,3.4,.36],[6.1,-.6,.3],[-8.3,3,.5]].forEach(([x,z,s])=>box(x,0,z,s,s*.6,s,1));
[[-5.9,-4.2],[5.9,-4.2],[-6.4,3.4]].forEach(([x,z])=>{box(x,0,z,.7,.5,.7,32);box(x,.5,z,.52,.1,.52,28);box(x,.58,z,.3,.12,.3,4);box(x,.72,z,.52,.035,.045,3);box(x,.72,z,.045,.035,.52,3)});OUT=GB;
// ---- the ways of looking
const SCENES={battle:{pit:75*Math.PI/180,up:false,get zoom(){return SCB.zoom},ty:a=>a<1?1.5:1.25,cam:()=>[0,SCB.y],focus:.3,blur:240,fog:[32,41],fc:[.045,.07,.12],step:dt=>window.STEP(dt),season:()=>when()},
 town:{pit:52*Math.PI/180,up:true,get zoom(){return TOWN.zoom},ty:()=>1,cam:()=>TOWN.cam(),focus:0,blur:90,fog:[38,66],fc:[.10,.10,.17],step:dt=>TOWN.step(dt),season:()=>TOWN.season},
 ruin:{pit:52*Math.PI/180,up:true,get zoom(){return RUIN.zoom},ty:()=>1,cam:()=>RUIN.cam(),focus:0,blur:90,fog:[38,66],fc:[.008,.010,.022],step:dt=>RUIN.step(dt),season:()=>2},
 map:{cam:()=>[0,0],step:dt=>MAP.step(dt)}};
let SC=SCENES.town,NAME='town';
// ---- sprites: [x,y,z, sheet x,y,w,h, foot px, world scale, flip, mat]
const SW=6768,SH=3152;   // more than an iPhone lets one canvas hold: only the painted corner goes through a canvas
// pictures lie toward the camera on the battlefield; between houses they stand upright and are stretched so that they look the same height
const spr=(o,x,y,z,sx,sy,sw,sh,ft,ppu,fl,m,ax=1,az=0,sc=SC)=>{const w=sw/ppu/2,sd=ax!==1,cy=sd?1:sc.up?1/Math.cos(sc.pit):Math.cos(sc.pit),cz=sd||sc.up?0:Math.sin(sc.pit),h0=-ft/ppu,h1=(sh-ft)/ppu,b=y+h0*cy,t=y+h1*cy,zb=z-h0*cz,zt=z-h1*cz;let u0=sx/SW,u1=(sx+sw)/SW;if(fl)[u0,u1]=[u1,u0];const v0=(sy+sh)/SH,v1=sy/SH;
 quad([x-w*ax,b,zb-w*az],[x+w*ax,b,zb+w*az],[x+w*ax,t,zt+w*az],[x-w*ax,t,zt-w*az],[x,y,z],m,[[u0,v0],[u1,v0],[u1,v1],[u0,v1]],o)};
// grass tufts painted into spare sheet space
const tex=gl.createTexture(),img=new Image();
const sheetReady=new Promise(r=>{img.onload=()=>{const k=document.createElement('canvas');k.width=img.width;k.height=img.height;const x=k.getContext('2d');x.drawImage(img,0,0);
 for(let i=0;i<8;i++){const X=900+i*20;for(let b=0;b<11;b++){const h=4+rnd()*9|0,s=rnd()*2-1;let q=X+4+rnd()*12;for(let y=0;y<h;y++){q+=s*y*.05;x.fillStyle=['#1a4238','#2c6440','#55893f','#a3bd52'][Math.min(3,y/h*4|0)];x.fillRect(q|0,672-y-1,1,1)}if(i>5&&b%3==0){x.fillStyle=i==6?'#f6e8cc':'#f58a78';x.fillRect((q|0)-1,672-h-1,3,2);x.fillStyle='#f5c14a';x.fillRect(q|0,672-h-1,1,1)}}}
 gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,SW,SH,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,k);
 [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER].forEach(f=>gl.texParameteri(gl.TEXTURE_2D,f,gl.LINEAR));r()};img.src=window.SHEET});
window.READY=sheetReady;window.UP=(im,x,y)=>{gl.bindTexture(gl.TEXTURE_2D,tex);gl.texSubImage2D(gl.TEXTURE_2D,0,x,y,gl.RGBA,gl.UNSIGNED_BYTE,im)};
const Lx=.34,Lz=.94; // shadow quads turn toward the sun
// the town's plants, one set per season: blossom and green, autumn colours, or bare green under snow
const tufts=[];for(let i=0;i<800;i++){const x=rnd()*40-20,z=rnd()*46-24;if(Math.hypot(x*.92,z-1.2)<6.9||Math.abs(x)<2.9||Math.abs(z+3.6)<2.3||TG.inside(x,z))continue;tufts.push([x,0,z,900+(rnd()*8|0)*20,656,20,16,0,24,0])}
const plants=n=>{const a=[],b=[],q=[];TG.trees.forEach(([x,z,k],i)=>q.push([x,0,z,(n===3||n===1&&k===1?k:k&2)*160,648,160,200,8,26*(.95+.12*(i%3)),i%2]));TG.bushes.forEach(([x,z,k],i)=>q.push([x,0,z,640+(n===3?k:k&2)*80,648,80,60,4,30,i%2]));q.forEach(p=>{spr(a,...p,-1,1,0,SCENES.town);spr(b,...p,-1,Lx,Lz)});tufts.forEach((p,i)=>{if(n||i%3===0)spr(a,...p,-1,1,0,SCENES.town)});return[a,b]};
const buf=d=>{const v=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,b);if(d)gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);[[3,0],[3,12],[2,24],[1,32]].forEach(([n,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,36,o)});return{v,b,n:d?d.length/9:0}};
const bC=buf(GC);let bR=null,rR=-1;const ruinOf=()=>{if(rR!==RUIN.rev){if(bR){gl.deleteBuffer(bR.b);gl.deleteVertexArray(bR.v)}const g=[];OUT=g;RUIN.geo(g,{box,quad});OUT=GB;bR=buf(g);rR=RUIN.rev}return bR},lmT=gl.createTexture();
// one field at a time is kept, as it is at this time of year
const FB={},FD=()=>FIELDS[BATTLE.field||0],when=()=>FD().snow?0:BATTLE.season??2,fieldOf=()=>{const f=FD(),sn=when(),n=f.i*4+sn;if(FB.n!==n){if(FB.b)FB.b.forEach(b=>{gl.deleteBuffer(b.b);gl.deleteVertexArray(b.v)});const G=[],a=[],s=[],SB=SCENES.battle,r=f.rnd(),cy=Math.cos(SB.pit),cz=Math.sin(SB.pit);OUT=G;quad([-30,0,30],[30,0,30],[30,0,-24],[-30,0,-24],[0,1,0],0);let i=0;
 const rot=(x,z,t,l,w,h,m)=>{const ca=Math.cos(t),sa=Math.sin(t),p=(i,j,y)=>[x+i*ca-j*sa,y,z+i*sa+j*ca],A=[[-l,w],[l,w],[l,-w],[-l,-w]];quad(...A.map(q=>p(...q,h)),[0,1,0],m,A.map(q=>[q[0],q[1]]));quad(p(-l,w,0),p(l,w,0),p(l,w,h),p(-l,w,h),[-sa,0,ca],m)},put=q=>{spr(a,...q,-1,1,0,SB);if(q[6]>20)spr(s,...q,-1,Lx,Lz)},
 // flat pieces [x0,y0,x1,y1,stuff] laid towards the eye, each with its shadow
 stand=(x,z,L)=>L.forEach(([u0,v0,u1,v1,m],j)=>{const e=j*.0012,p=(u,v)=>[x+u,v*cy+e,z-v*cz+e],q=(u,v)=>[x+u*Lx,v,z+u*Lz];quad(p(u0,v0),p(u1,v0),p(u1,v1),p(u0,v1),[0,.82,.57],m,[[u0,v0],[u1,v0],[u1,v1],[u0,v1]]);quad(q(u0,v0),q(u1,v0),q(u1,v1),q(u0,v1),[0,1,0],1,undefined,s)}),
 B={box,quad,rot,stand,sn,tree:(x,z,k,c=1)=>put([x,0,z,(f.leaf?f.tree(sn,k):k&2)*160,648,160,200,8,25/c,i++%2]),bush:(x,z,k)=>put([x,0,z,640+(f.leaf&&sn===3?k|1:k&2)*80,648,80,60,4,30,i++%2]),bones:(x,z,t)=>{for(const[u,v,r,l]of[[-.3,.05,.5,.24],[.1,.2,1.9,.2],[0,-.2,2.6,.2]])rot(x+u,z+v,r+t,l,.035,.07,33);box(x+.3,0,z+.2,.26,.2,.24,33);[-.06,.06].forEach(e=>box(x+.3+e,.10,z+.325,.06,.06,.02,28))}};f.geo(B,r);
 for(let k=0;k<(f.tuft||0)*(sn?1:.4);k++){const x=r()*32-16,z=r()*19-6;if(Math.abs(x)<5.4&&z>-3.6&&r()<.86)continue;put([x,0,z,900+(r()*8|0)*20,656,20,16,0,24,0])}
 OUT=GB;FB.n=n;FB.b=[buf(G.concat(a)),buf(G.concat(s))]}return FB.b};
// one town at a time is kept, in every season it was seen in
const bTn={},townOf=n=>{const c=TOWN.city||'home';if(bTn.c!==c){for(const k in bTn)if(k!=='c')bTn[k].forEach(b=>{gl.deleteBuffer(b.b);gl.deleteVertexArray(b.v)});for(const k in bTn)delete bTn[k];bTn.c=c}if(!bTn[n]){const G=geoOf(c),[a,b]=plants(n);bTn[n]=[buf(G.concat(a)),buf(G.concat(b))]}return bTn[n]},bD=buf(),bT=buf([[-1,-1],[3,-1],[-1,3]].flatMap(([x,y])=>[x,y,0,0,0,0,0,0,0]));
const drawB=(b,d)=>{gl.bindVertexArray(b.v);if(d){gl.bindBuffer(gl.ARRAY_BUFFER,b.b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.DYNAMIC_DRAW);b.n=d.length/9}gl.drawArrays(gl.TRIANGLES,0,b.n)};
// ---- render targets
const mk=()=>({t:gl.createTexture(),f:gl.createFramebuffer(),w:0,h:0});const setT=(r,w,h)=>{r.w=w;r.h=h;gl.bindTexture(gl.TEXTURE_2D,r.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
 [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER].forEach(f=>gl.texParameteri(gl.TEXTURE_2D,f,gl.LINEAR));[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(f=>gl.texParameteri(gl.TEXTURE_2D,f,gl.CLAMP_TO_EDGE));
 gl.bindFramebuffer(gl.FRAMEBUFFER,r.f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,r.t,0)};
const depT=(w,h,cmp)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,w,h,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);const f=cmp?gl.LINEAR:gl.NEAREST;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,f);[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(f=>gl.texParameteri(gl.TEXTURE_2D,f,gl.CLAMP_TO_EDGE));
 if(cmp)gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);return t};
const main=mk(),h1=mk(),h2=mk(),q1=mk(),q2=mk();let dep;
const SZ=2048,smT=depT(SZ,SZ,true),smF=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,smF);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,smT,0);gl.drawBuffers([gl.NONE]);
let Q=1;try{Q=Math.max(.5,Math.min(1,+localStorage.getItem('rumor-q')||1))}catch(e){}
const size=()=>{const r=Math.min(devicePixelRatio||1,2),k=Math.min(1,1800/Math.max(innerWidth*r,innerHeight*r))*Q;cv.width=innerWidth*r*k|0;cv.height=innerHeight*r*k|0;const w=cv.width,h=cv.height;setT(main,w,h);if(dep)gl.deleteTexture(dep);dep=depT(w,h);gl.bindFramebuffer(gl.FRAMEBUFFER,main.f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,dep,0);setT(h1,w>>1,h>>1);setT(h2,w>>1,h>>1);setT(q1,w>>2,h>>2);setT(q2,w>>2,h>>2)};
size();addEventListener('resize',size);
const bind=(p,u,i,t)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(p.u(u),i)};
const SUN=nrm([-.74,.62,.27]);SCENES.battle.sm=mul(orth(15,13,1,50),look(SUN.map((v,i)=>v*25+[0,0,-3][i]),[0,0,-3]));SCENES.ruin.sm=SCENES.town.sm=mul(orth(21,17,1,60),look(SUN.map((v,i)=>v*28+[0,0,-3][i]),[0,0,-3]));
// ---- state
let T=0,shake=0,cam=[0,4.2],VM;
const motes=Array.from({length:70},()=>[rnd()*18-9,rnd()*6,rnd()*18-9,rnd()*6]);
const step=dt=>{T+=dt;shake*=Math.pow(.001,dt);shake=Math.max(shake,window.SHK||0);window.SHK=0;cam=SC.cam();if(NAME!=='map')VM=eyeOf(SC,cam,cv.width/cv.height).m;   // what is written over the picture is laid where this frame will show it, not where the last one did
 if(!window.HOLD)SC.step(dt)};
const eyeOf=(S,cam,as,sx=0)=>{const dist=30,ty=S.zoom*Math.max(.215,.198/as),tg=[cam[0]+sx,S.ty(as),cam[1]-.4],eye=[tg[0],tg[1]+Math.sin(S.pit)*dist,tg[2]+Math.cos(S.pit)*dist];return{eye,tg,ty,as,m:mul(persp(ty,as),look(eye,tg))}};
const proj=(p,m=VM)=>{const w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];return[((m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12])/w*.5+.5)*innerWidth,(.5-(m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13])/w*.5)*innerHeight]};
let ray;const gnd=(ray,cx,cy)=>{const u=(cx/innerWidth*2-1)*ray.ty*ray.as,v=(1-cy/innerHeight*2)*ray.ty,f=nrm(ray.eye.map((q,i)=>q-ray.tg[i])),r=nrm(crs([0,1,0],f)),up=crs(f,r),d=f.map((q,i)=>-q+r[i]*u+up[i]*v),k=-ray.eye[1]/d[1];return[ray.eye[0]+d[0]*k,ray.eye[2]+d[2]*k]};window.GND=(x,y)=>gnd(ray,x,y);
const LC=[[-5.9,1.5,-4.0,9.5,4.5,1.5],[5.9,1.5,-4.0,9.5,4.5,1.5],[-6.4,1.5,3.5,9.5,4.5,1.5],[0,4.2,3.4,15,9.6,5.2],[-2.4,4.2,.4,9,6,3.6],[2.4,4.2,.4,9,6,3.6]];
// the same in the tomb: no fire there, but the moon and three hands
const LM5=[[-5.7,1.3,-4.0,1.5,5.0,5.8],[5.7,1.3,-4.0,1.5,5.0,5.8],[-6.4,1.3,3.5,1.5,5.0,5.8],[0,4.2,3.4,6.6,10.0,15.4],[-2.4,4.2,.4,4.0,6.0,9.4],[2.4,4.2,.4,4.0,6.0,9.4]];let bM=null;const caveOf=()=>BATTLE.moon?bM=bM||(()=>{const g=[];OUT=g;TOMB.arena({box,quad});OUT=GB;return buf(g)})():bC;
// ---- the open country: a small flat picture, painted by map.js, seen through weather and a shallow lens
const MP=prog(QV,$('ms').textContent),mt=gl.createTexture();let mw=0,mh=0;
const drawMap=()=>{const q=MAP.paint(T);if(!q)return;gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,mt);if(mw!==q.c.width||mh!==q.c.height){mw=q.c.width;mh=q.c.height;gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,mw,mh,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}
 gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,q.c);gl.generateMipmap(gl.TEXTURE_2D);gl.useProgram(MP.p);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);gl.uniform1i(MP.u('A'),0);gl.uniform2f(MP.u('R'),mw,mh);gl.uniform4f(MP.u('V'),q.fx,q.fy,q.vw,q.vh);gl.uniform2f(MP.u('O'),q.x,q.y);gl.uniform1f(MP.u('T'),T);gl.uniform1f(MP.u('SN'),q.season);gl.uniform1f(MP.u('FY'),q.focus);drawB(bT)};
// crows sit where the fight will be. When the first blade is drawn they go, all at once, each its own way
const CR={k:-1,t:0};const crows=(L,D,DS)=>{const id=BATTLE.nth||0,go=BATTLE.phase!=='set';WORLD.birds=0;if(CR.k!==id){CR.k=id;CR.t=0}if(go&&!CR.t)CR.t=T;if(!go)CR.t=0;const t=go?T-CR.t:0;if(t>4)return;WORLD.birds=L.length;
 L.forEach(([x,z,p],i)=>{const u=Math.max(0,t-.05-i*.045),fly=u>0,dir=p+(fly?0:Math.sin(Math.floor(T*.23+p*3)*7.3+p)*1.2),v=u*u*1.6+u*2.2,X=x+Math.cos(dir)*v,Z=z+Math.sin(dir)*v-u*.8,Y=fly?.15+u*1.3:0,k=1+Y*.16,peck=!fly&&Math.sin(T*1.7+p*5)>.35?Math.max(0,Math.sin(T*9+p)):0,ca=Math.cos(dir),sa=Math.sin(dir),q=(a,b,y)=>[X+(a*ca-b*sa)*k,Y+y,Z+(a*sa+b*ca)*k],Q=(a0,a1,w0,w1,y,m)=>quad(q(a0,w0,y),q(a1,w1,y),q(a1,-w1,y),q(a0,-w0,y),[0,1,0],m,undefined,D);
  Q(-.20,.10,.055,.10,.20,40);Q(.10,.20,.10,.05,.20,40);Q(-.36,-.18,.075,.045,.17,40);Q(.17+peck*.05,.30+peck*.05,.055,.045,.24-peck*.1,40);Q(.30+peck*.05,.39+peck*.05,.022,.008,.24-peck*.1,3);
  if(fly){const f=Math.sin(T*24+p*4),w=.56*(.62+.38*Math.cos(f*1.2)),h=.26*f;for(const s of[-1,1]){const M=[q(.13,s*w*.5,.21+h*.6),q(-.13,s*w*.5,.21+h*.6)];quad(q(-.13,s*.05,.21),q(.10,s*.05,.21),M[0],M[1],[0,1,0],40,undefined,D);quad(M[1],M[0],q(-.10,s*w*1.12,.21+h),q(-.24,s*w*.96,.21+h),[0,1,0],40,undefined,D)}}
  else{quad(q(-.22,.02,.19),q(.05,.115,.22),q(.05,.03,.24),q(-.20,.0,.22),[0,1,0],40,undefined,D)}
  quad(q(-.2,.1,.2),q(.22,.1,.2),q(.22,-.1,.2),q(-.2,-.1,.2),[0,1,0],1,undefined,DS)})};
const ashy=()=>NAME==='town'&&TOWN.grim>0&&TOWN.grim<.8;
const draw=()=>{if(NAME==='map')return drawMap();
 const ruin=NAME==='ruin',cave=NAME==='battle'&&!!BATTLE.dark,SM=SC.sm,sn=cave?2:SC.season(),fd=NAME==='battle'&&!cave?FD():null,town=NAME==='town'||ruin;ray=eyeOf(SC,cam,cv.width/cv.height,Math.sin(T*90)*shake);const{eye,tg,as}=ray;VM=ray.m;
 // dynamic sprites
 const D=[],DS=[];(window.EX||[]).forEach(e=>{const S=e.s||1,q=[e.x,e.y||0,e.z,e.c[0],e.c[1],72,72,13-(e.up||0),23/S,e.f||0];if(e.flat){const w=72/23*S/2,c=e.c,u0=c[0]/SW,u1=(c[0]+72)/SW,v0=(c[1]+72)/SH,v1=c[1]/SH,h0=-(e.flat-8)/23*S,h1=(72-e.flat+8)/23*S,y=.03+e.z*.001;quad([e.x-w,y,e.z-h0],[e.x+w,y,e.z-h0],[e.x+w,y,e.z-h1],[e.x-w,y,e.z-h1],[e.x,0,e.z],e.dm?-8-e.dm:e.fl?-2-e.fl:-1,[[u0,v0],[u1,v0],[u1,v1],[u0,v1]],D);return}spr(D,...q,e.fl?-2-e.fl:-1);spr(DS,...q,-1,Lx,Lz)});// additive
 const A=[];(window.TILE||[]).forEach(([x,z,w,h,c])=>quad([x-w,.02,z+h],[x+w,.02,z+h],[x+w,.02,z-h],[x-w,.02,z-h],c,9,undefined,A));const bar=(x,y,z,a,l,w,c)=>{const ca=Math.cos(a),sa=Math.sin(a),p=(i,j)=>[x+i*ca-j*sa,y,z+i*sa+j*ca];quad(p(-l,w),p(l,w),p(l,-w),p(-l,-w),c,9,undefined,A)};(window.SHOT||[]).forEach(q=>bar(q.x,1.2,q.z,q.a,q.l,q.w,q.c));(window.DOT||[]).forEach(q=>bar(q.x,1.2,q.z,0,q.s,q.s,q.c));(window.FX||[]).forEach(f=>{const{x,z,a,k}=f,R=(f.R||1.35)*f.s,ca=Math.cos(a),sa=Math.sin(a),p=(i,j)=>[x+(i*ca+j*sa)*R,.9,z+(i*sa-j*ca)*R];quad(p(-1,-1),p(1,-1),p(1,1),p(-1,1),[k,f.t||0,f.k2||0],10,[[0,0],[1,0],[1,1],[0,1]],A)});const mote=(x,y,z,s,c)=>quad([x-s,y-s,z],[x+s,y-s,z],[x+s,y+s,z],[x-s,y+s,z],c,9,undefined,A);
 if(ruin&&RUIN.hall)RUIN.hall.shafts.forEach(([x,z,w,l])=>quad([x+l,0,z],[x+l+w,0,z],[x+w,7,z],[x,7,z],[0,0,0],8,undefined,A));else if(town||cave||fd&&[1,3,4,7,10,11].includes(fd.g))for(let i=0;i<5;i++){const x=-5.5+i*2.6,z=-3.6+(i%2)*2.4,w=.7+.35*(i%3);quad([x+2.6,0,z],[x+2.6+w,0,z],[x-2+w,7,z],[x-2,7,z],[0,0,0],8,undefined,A)}
 if(ruin)RUIN.EYES.forEach(([x,y,z,k,c])=>{const s=.045;quad([x-s,y-s*1.5,z],[x+s,y-s*1.5,z],[x+s,y+s*1.5,z],[x-s,y+s*1.5,z],c?c.map(v=>v*k):[3.4*k,.18*k,.05],9,undefined,A)});
 // fire: small squares of light that rise, lean and go out. lie: seen from high above, they rise up the screen instead of up the air
 const fire=(x,y,z,f,ph,lie)=>{for(let j=0;j<11;j++){const h=(T*(1.5+.12*(j%3))+j*.618+ph*.37)%1,s=.115*f*Math.pow(1-h,.8)*(.8+.3*Math.sin(T*13+j*2.3)),X=x+(Math.sin(T*6.5+j*1.9+ph)*.05+Math.sin(j*2.4)*.055*(1-h))*f,H=h*.52*f,q=j%3?1:.6,c=[(.30-.10*h)*q,(.115-.10*h)*q,(.012-.012*h)*q];   // these add up where they lie over one another, and quickly turn white
  if(lie)quad([X-s,y,z-H+s],[X+s,y,z-H+s],[X+s,y,z-H-s],[X-s,y,z-H-s],c,9,undefined,A);else quad([X-s,y+H-s,z],[X+s,y+H-s,z],[X+s,y+H+s,z],[X-s,y+H+s,z],c,9,undefined,A)}};
 if(NAME==='battle'){OUT=D;(cave?BATTLE.moon?[]:[[-5.9,-4.2,.72],[5.9,-4.2,.72],[-6.4,3.4,.72]]:fd.fire).forEach(([x,z,y,f=1.5],i)=>fire(x,y+.2,z,f,i,1));if(fd){fd.live&&fd.live(T,{bar});fd.crows&&crows(fd.crows,D,DS)}OUT=GB}
 // while a town burns: on the stalls, on two roofs, against a wall
 if(NAME==='town'&&TOWN.grim>.8){OUT=D;[[-5.2,1.9,-.9,2.6],[-8.8,1.9,.7,2.2],[4.6,3.9,-5.6,2.9],[9.0,2.4,2.6,2.3],[-9.6,2.3,6.9,2.2],[-3.1,4.0,-5.7,2.4],[5.7,.9,3.9,1.9],[-3.7,.5,4.25,1.7],[3.1,.05,3.9,1.1],[-1.6,.05,3.3,.9]].forEach(([x,y,z,f],i)=>fire(x,y,z,f,i,0));OUT=GB}
 if(ruin){OUT=D;if(RUIN.hall)RUIN.hall.live({box,quad},T);RUIN.BX.forEach(([x,z,f,w],i)=>{box(x,.7,z,.08,.72,.08,3);box(x,1.40,z,.15*f,.12*f,.15*f,28);fire(x,1.46,z+.05,f,i,0)});OUT=GB}
 // dust in the light; in town also petals, fireflies, leaves or snow
 motes.forEach(([x,y,z,p],i)=>{if(ruin&&RUIN.hall){const q=RUIN.hall.shafts;if(i>33||!q.length)return;const[a,b,w,l]=q[i%q.length],h=((y+T*.10+p)%6)/6,u=.5+.42*Math.sin(p*7+T*.21),k=Math.max(0,Math.sin(T*.9+p*5))*(1-h)*.9;return mote(a+l*(1-h*5.4/7)+w*u,h*5.4,b+.25*Math.sin(p*3+T*.3),.018,[.45*k,.80*k,1.35*k])}if(ruin){if(i>16)return;const h=(y/6+T*.3+p)%1,[a,b]=RUIN.torch(),k=RUIN.pow;return mote(a+Math.sin(p*5+h*3)*.35*h,1.5+h*1.3,b+Math.cos(p*4)*.2,.018,[2.4*(1-h)*k,1.1*(1-h)*k,.3*(1-h)])}if(!town){if(fd&&!fd.in&&sn!==2){if(i>70)return;const w=(v,c,R)=>c+((v-c+R)%(2*R)+2*R)%(2*R)-R,v=fd.snow?1.6:[1.0,.5,0,.5][sn],h=((y+T*v+p)%6)/6,X=w(x*1.3+T*(fd.snow?2.6:[.5,.4,0,.5][sn])+Math.sin(T*.8+p)*.5,cam[0],13),Z=w(z+T*[.35,.25,0,.3][sn]+Math.cos(T*.6+p*2)*.4,cam[1],9),s=(sn?.055:.042)*(1+.5*h);return bar(X,1.4+3*(1-h),Z,sn?T*1.3+p*3:0,s,sn?s*.55:s,[[.10,.12,.16],[.20,.10,.13],0,[.26,.11,.03]][sn])}if(i>45)return;const b=Math.max(0,Math.sin(T*.8+p*3));return mote(x*.9+Math.sin(T*.4+p)*.6,.3+(y+T*.12+p)%4,z*.5+Math.cos(T*.3+p)*.4,.021,[1.9*b,1.25*b,.45*b])}
  if(TOWN.grim>.8&&!fd){const h=((y+T*(.9+.3*Math.sin(p)))%6)/6,k=Math.sin(h*3.14)*(.6+.4*Math.sin(T*9+p*7));if(k<=0)return;const R=9,c0=(v,c)=>c+((v-c+R)%(2*R)+2*R)%(2*R)-R;return mote(c0(x+Math.sin(T*.7+p)*.6+T*.35,cam[0]),.2+h*6,c0(z+Math.cos(T*.5+p)*.4,cam[1]),.030,[1.7*k,.60*k,.10*k])}
  // where it has burnt, ash comes down instead of petals
  if(ashy()&&!fd){if(i>54)return;const w=(v,c)=>c+((v-c+9)%18+18)%18-9,h=6-((y+T*.34+p)%6);return mote(w(x+Math.sin(T*.5+p)*.7+T*.12,cam[0]),h,w(z+Math.cos(T*.4+p)*.5,cam[1]),.024+.012*(i%3),[.20,.20,.23].map(v=>v*(.6+.4*Math.sin(p*9))))}
  const wrap=(v,c)=>c+((v-c+9)%18+18)%18-9,v=[1.0,.55,.12,.5][sn],h=6-((y+T*v+p)%6),X=wrap(x+Math.sin(T*.7+p)*.5+T*[.3,.25,.05,.35][sn],cam[0]),Z=wrap(z+Math.cos(T*.5+p)*.4,cam[1]);
  if(sn===2){const b=Math.max(0,Math.sin(T*1.1+p*3));if(i<40)mote(X,.4+h*.4,Z,.022,[1.5*b,1.7*b,.4*b])}else mote(X,h,Z,sn?.04:.032,[[.55,.62,.75],[.62,.30,.38],0,[.75,.32,.08]][sn])});
 const W=fd?forFields():W0;gl.useProgram(W.p);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.depthMask(true);
 gl.uniform1f(W.u('T'),T);gl.uniform1f(W.u('GR'),town?0:window.GRID||0);gl.uniform1f(W.u('TW'),town?1:0);gl.uniform1f(W.u('SN'),sn);gl.uniform2f(W.u('FG'),...SC.fog);gl.uniform3f(W.u('FC'),...SC.fc);gl.uniform4f(W.u('HC'),...(window.CELL||[-9,-9,-9,-9]));gl.uniformMatrix4fv(W.u('SM'),false,SM);bind(W,'X',0,tex);
 gl.uniform1f(W.u('BI'),0);gl.uniform2f(W.u('GC'),...(window.CELLZ||[1.3,1.6]));const stage=ruin?[ruinOf()]:town?townOf(sn):cave?[caveOf(),caveOf()]:fieldOf();const tint=!fd||fd.in||fd.snow?[1,1,1]:[[.88,.95,1.12],[1.03,1,.99],[1.05,1.02,.92],[1.08,.96,.86]][sn];gl.uniform1f(W.u('BG'),fd?fd.g:0);gl.uniform3fv(W.u('SU'),fd?fd.sun.map((v,i)=>v*tint[i]):[1,1,1]);gl.uniform3fv(W.u('AM'),fd?fd.amb:[0,0,0]);gl.uniform1f(W.u('DK'),ruin?RUIN.hall?1.2:1:cave?2:0);gl.uniform1f(W.u('GM'),NAME==='town'?TOWN.grim||0:0);gl.uniform1i(W.u('LM'),2);if(ruin){const q=RUIN.mask(),t=RUIN.torch();gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,lmT);if(q){gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,q);[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER].forEach(f=>gl.texParameteri(gl.TEXTURE_2D,f,gl.LINEAR));[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(f=>gl.texParameteri(gl.TEXTURE_2D,f,gl.CLAMP_TO_EDGE))}gl.activeTexture(gl.TEXTURE0);gl.uniform1f(W.u('TR'),RUIN.r);gl.uniform3f(W.u('LS'),t[0],t[1],RUIN.SP);gl.uniform3f(W.u('FC'),...SC.fc)}
 // no sun gets down there, so nothing has to be drawn for its shadows
 if(!ruin){gl.uniform1i(W.u('SH'),1);bind(W,'Z',1,null);gl.bindFramebuffer(gl.FRAMEBUFFER,smF);gl.viewport(0,0,SZ,SZ);gl.clear(gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(W.u('M'),false,SM);drawB(stage[1]);drawB(bD,DS)}
 gl.uniform1i(W.u('SH'),0);bind(W,'Z',1,smT);gl.bindFramebuffer(gl.FRAMEBUFFER,main.f);gl.viewport(0,0,main.w,main.h);gl.clearColor(...(ruin||cave?[.03,.035,.06]:[.12,.14,.2]),1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.uniformMatrix4fv(W.u('M'),false,VM);gl.uniform3fv(W.u('E'),eye);const fk=1+.07*Math.sin(T*8)+.05*Math.sin(T*13.7);
 const LT=ruin?RUIN.lights():town?ashy()?TG.lights.filter(l=>l[2]>9||Math.abs(l[0]+2.5)<.8&&l[2]<-4).map(l=>l[2]>9?l:[...l.slice(0,3),...l.slice(3).map(v=>v*1.9)]):TG.lights:cave?(BATTLE.moon?LM5:LC).map((l,i)=>i<3?l:[...l.slice(0,3),...l.slice(3).map(v=>v*BATTLE.dark)]):(fd.lit.length?fd.lit:[[0,30,0,0,0,0]]);gl.uniform1i(W.u('LN'),LT.length);gl.uniform3fv(W.u('LP'),LT.flatMap(l=>l.slice(0,3)));gl.uniform3fv(W.u('LC'),LT.flatMap(l=>l.slice(3).map(v=>v*fk)));
 drawB(stage[0]);gl.uniform1f(W.u('BI'),town?0:2.4);drawB(bD,D);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);drawB(bD,A);gl.depthMask(true);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);
 // depth of field + glow
 const fz=dot([eye[0]-tg[0],eye[1]-.8,eye[2]-(town?ruin&&RUIN.focus!=null?RUIN.focus:cam[1]-.4:SC.focus)],nrm(eye.map((v,i)=>v-tg[i]))),pass=(g,a,to,rx,ry)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,to.f);gl.viewport(0,0,to.w,to.h);gl.uniform1i(PP.u('G'),g);bind(PP,'A',0,a.t);bind(PP,'D',1,dep);gl.uniform2f(PP.u('R'),rx,ry);drawB(bT)};
 gl.useProgram(PP.p);gl.uniform2f(PP.u('F'),fz,SC.blur);
 const b=1/420;pass(0,main,h1,0,0);pass(1,h1,h2,b/Math.max(1,as),b*Math.min(1,as));pass(2,main,q1,0,0);pass(3,q1,q2,1.6/q1.w,0);pass(3,q2,q1,0,1.6/q1.h);
 gl.useProgram(CP.p);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);bind(CP,'A',0,main.t);bind(CP,'B',1,h2.t);bind(CP,'C',2,q1.t);bind(CP,'D',3,dep);gl.uniform2f(CP.u('F'),fz,SC.blur);drawB(bT);};
// when a page covers the stage there is no hurry; when a phone cannot keep up, draw fewer pixels
let last=0,slow=0,cnt=0,skip=0;const loop=n=>{requestAnimationFrame(loop);const c=document.body.classList,front=(c.contains('war')||c.contains('walk')||c.contains('title'))&&!c.contains('over');if(!front&&skip++%3)return;const raw=(n-last)/1000,dt=Math.min(.05,raw);last=n;
 if(front&&raw<.25){slow+=raw;if(++cnt>=50){if(slow/cnt>.029&&Q>.5&&!window.QFIX){Q=Math.max(.5,Q*.82);size();try{localStorage.setItem('rumor-q',Q)}catch(e){}}slow=cnt=0}}else slow=cnt=0;
 step(dt);draw()};
sheetReady.then(()=>{if(location.hash.startsWith('#still'))window.sim=t=>{for(let i=0;i<t*60;i++)step(1/60);draw();return gl.getError()};else{requestAnimationFrame(n=>{last=n;loop(n)});setTimeout(()=>forFields(1),2500)}});   // the second program is made while the title is read, so that no fight waits for it
window.PRJ2=p=>VM?proj(p):[0,0];
// where a point of the battlefield will be on the screen, even before the battlefield has been drawn
window.PRJB=()=>{const m=eyeOf(SCENES.battle,SCENES.battle.cam(),innerWidth/innerHeight).m;return p=>proj(p,m)};
let cur=null;const curtain=()=>{if(window.NOPAINT||matchMedia('(prefers-reduced-motion:reduce)').matches)return;if(!cur){cur=document.createElement('div');cur.id='cur';cv.after(cur)}cur.classList.remove('go');void cur.offsetWidth;cur.classList.add('go')};
window.WORLD={
 // where the camera of the town has to be for a spot on the ground to lie at a given height of the screen, and how tall somebody is there
 aim(x,zoom,y,z){const S=SCENES.town,r=eyeOf({up:true,ty:S.ty,pit:S.pit,zoom},[x,0],cv.width/cv.height);return z-gnd(r,innerWidth/2,y)[1]},// how many points on the glass one step of height takes there, and how much of it a step toward us takes
 unit(x,zoom){const p=SCENES.town.pit;return[this.tall(x,zoom,1)/Math.cos(p),Math.sin(p)]},tall(x,zoom,h){const S=SCENES.town,r=eyeOf({up:true,ty:S.ty,pit:S.pit,zoom},[x,0],cv.width/cv.height);return proj([x,0,0],r.m)[1]-proj([x,h,0],r.m)[1]},
 use(n){if(NAME===n)return;curtain();NAME=n;SC=SCENES[n];window.EX=window.SHOT=window.DOT=window.FX=[];cam=SC.cam()},get scene(){return NAME},get quality(){return Q},set quality(q){Q=q;size()}};
}}
