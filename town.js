// The town: where the houses stand, and walking about in it.
// window.TOWNGEO builds the still parts for world.js. window.TOWN moves the captain, those who follow, and the townsfolk; life.js decides what each door opens.
// The five towns share their streets, so that a door is always where the feet expect it. Roofs, walls, heights and what stands in the square are each town's own.
const LOOKS={home:null,port:{roof:{21:22,22:24,23:22,24:21},wall:{20:20,30:20,31:30},aw:26,up:[0,0,1,0,0,1,0,1,0,0]},farm:{roof:{21:23,22:23,23:24,24:23},wall:{20:30,31:20,30:30},aw:25,up:[-1,-1,0,0,0,0,0,0,0,-1]},north:{roof:{21:22,22:22,23:22,24:23},wall:{20:31,30:31,31:31},aw:26,up:[0,0,0,1,0,0,1,0,0,0]},castle:{roof:{21:22,22:21,23:22,24:22},wall:{20:31,30:20,31:31},aw:25,up:[1,0,1,0,1,0,1,1,1,1]}};
window.TOWNGEO=({box,quad,nrm,out},city='home')=>{const LK=LOOKS[city];let hn=0;
 const HOUSES=[],LIGHTS=[],TREES=[],BUSHES=[];const inside=(x,z)=>HOUSES.some(([a,b,w,d])=>Math.abs(x-a)<w/2+.5&&Math.abs(z-b)<d/2+.6);
 const wall=(a,b,y0,y1,n,m,bays,fl)=>quad([a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]],n,m,[[0,0],[bays,0],[bays,fl],[0,fl]]);
 const tri=(a,b,c,n,m,uv)=>[a,b,c].forEach((v,i)=>out.push(...v,...n,...uv[i],m));
 // x,z centre; w wide, d deep; floors; roof material; gable to the front or to the side; wall material
 const house=(x,z,w,d,fl,roof,front,wm=20,o={})=>{HOUSES.push([x,z,w,d]);if(LK){roof=LK.roof[roof]||roof;wm=LK.wall[wm]||wm;fl=Math.max(1,fl+(LK.up[hn]||0));hn++}const h=fl*1.75,X0=x-w/2,X1=x+w/2,Z0=z-d/2,Z1=z+d/2,bw=Math.max(2,Math.round(w/1.3)),bd=Math.max(2,Math.round(d/1.3)),ov=.38,base=.28;
  box(x,0,z,w+.14,base,d+.14,1);wall([X0,Z1],[X1,Z1],base,h,[0,0,1],wm,bw,fl);wall([X1,Z1],[X1,Z0],base,h,[1,0,0],wm,bd,fl);wall([X0,Z0],[X0,Z1],base,h,[-1,0,0],wm,bd,fl);
  for(let i=1;i<fl;i++)box(x,h*i/fl-.07,z,w+.22,.16,d+.22,3);
  if(front){const rh=w*.62,sl=Math.hypot(w/2+ov,rh*(1+ov*2/w)),nx=nrm([rh,w/2,0]);const yb=h-rh*ov*2/w;[[X0-ov,-1],[X1+ov,1]].forEach(([ex,s])=>{const A=[ex,yb,Z1+ov],B=[ex,yb,Z0-ov],C=[x,h+rh,Z0-ov],D=[x,h+rh,Z1+ov],n=[s*nx[0],nx[1],0];s>0?quad(A,B,C,D,n,roof,[[0,0],[d+2*ov,0],[d+2*ov,sl],[0,sl]]):quad(B,A,D,C,n,roof,[[0,0],[d+2*ov,0],[d+2*ov,sl],[0,sl]])});
   tri([X0,h,Z1],[X1,h,Z1],[x,h+rh,Z1],[0,0,1],wm,[[0,.02],[bw,.02],[bw/2,rh/1.75]]);
   const bar=(a,b)=>{const t=.16;quad([a[0],a[1]-t,Z1+ov],[b[0],b[1]-t,Z1+ov],[b[0],b[1]+.05,Z1+ov],[a[0],a[1]+.05,Z1+ov],[0,0,1],3)};bar([X0-ov,yb],[x,h+rh]);bar([x,h+rh],[X1+ov,yb]);
   box(x,h+rh-.05,z,.22,.16,d+2*ov+.1,3)}
  else{const rh=d*.60,sl=Math.hypot(d/2+ov,rh*(1+ov*2/d)),yb=h-rh*ov*2/d,n=nrm([0,d/2,rh]);quad([X0-ov,yb,Z1+ov],[X1+ov,yb,Z1+ov],[X1+ov,h+rh,z],[X0-ov,h+rh,z],n,roof,[[0,0],[w+2*ov,0],[w+2*ov,sl],[0,sl]]);quad([X1+ov,yb,Z0-ov],[X0-ov,yb,Z0-ov],[X0-ov,h+rh,z],[X1+ov,h+rh,z],[0,n[1],-n[2]],roof,[[0,0],[w,0],[w,sl],[0,sl]]);
   [[X0,-1],[X1,1]].forEach(([e,s])=>tri([e,h,s>0?Z1:Z0],[e,h,s>0?Z0:Z1],[e,h+rh,z],[s,0,0],wm,[[0,.02],[bd,.02],[bd/2,rh/1.75]]));box(x,h+rh-.06,z,w+2*ov+.1,.18,.24,3);box(x,yb-.12,Z1+ov-.03,w+2*ov,.14,.08,3)}
  const dx=x+(o.door||0);box(dx,0,Z1+.45,1.5,.16,.8,2);box(dx,.16,Z1+.02,1.12,1.62,.16,3);box(dx,.16,Z1+.08,.82,1.38,.10,28);box(dx,1.80,Z1+.22,1.5,.12,.5,3);
  if(o.lamp!==0){box(dx+.88,1.42,Z1+.14,.2,.3,.2,4);LIGHTS.push([dx+.88,1.7,Z1+.7,4.2,2.05,.7])}
  if(o.chim){box(x+o.chim,h+.4,z-d*.12,.7,h*.0+d*.62,.7,1);box(x+o.chim,h+.4+d*.62,z-d*.12,.86,.14,.86,2)}
  // a hanging sign on a beam
  if(o.sign){const sx=x+o.sign;box(sx,2.35,Z1+.45,.09,.09,.9,3);box(sx,1.72,Z1+.62,.1,.56,.62,3);box(sx-.07,1.78,Z1+.62,.03,.44,.5,o.sm||25)}};
 house(-4.5,-7.6,5.4,4.2,2,21,false,20,{door:1.1,chim:-1.5,sign:2.2});         // inn
 house(4.5,-7.4,4.8,4.0,2,22,true,31,{door:0,sign:-1.6,sm:26});                // guild
 house(-11.4,-7.4,4.6,3.8,1,23,true,30,{door:.4});                              // storehouse
 house(11.2,-7.2,4.8,3.8,1,23,false,31,{door:-1.2,chim:1.2,sign:.2});          // smithy
 house(9.2,1.2,3.6,3.4,1,24,true,30,{door:0,sign:-1.2,sm:26});                  // healer
 house(-9.6,5.6,3.6,3.2,1,21,true,20,{door:.2});
 house(-7.6,-14.6,4.4,3.6,1,23,false,20,{lamp:0});house(7.8,-14.4,4.6,3.8,1,21,false,30,{lamp:0});house(-13.5,-14.8,4.6,3.8,1,22,true,31,{lamp:0});house(14,-14.6,4.6,3.8,2,23,true,20,{lamp:0});
 // keep at the end of the street
 HOUSES.push([0,-18.5,7,4]);box(0,0,-18.6,5.2,5.4,3.6,1);box(0,5.4,-18.6,5.6,.3,4,2);[-2.4,-1.2,0,1.2,2.4].forEach(x=>box(x,5.7,-16.8,.62,.5,.4,1));[-3.4,3.4].forEach(x=>{box(x,0,-17.8,1.9,7.2,1.9,1);box(x,7.2,-17.8,2.2,.3,2.2,2);[-.8,0,.8].forEach(k=>box(x+k,7.5,-16.85,.42,.45,.3,1))});box(0,0,-16.76,1.9,2.7,.14,3);box(0,0,-16.70,1.5,2.4,.12,28);[-1.6,1.6].forEach(x=>{box(x,2.6,-16.72,.62,2.1,.06,25)});
 // smithy forge: glow under a lean-to
 box(13.2,0,-4.9,1.1,.8,.8,1);box(13.2,.8,-4.9,.7,.12,.5,4);LIGHTS.push([13.2,1.5,-4.4,9,3.4,.9]);box(12,0,-4.6,.5,.55,.35,2);
 // fountain: an eight-sided basin, a slim pillar and a bowl that spills
 {const cx=0,cz=1.2,ring=(r0,r1,y0,y1,m)=>{for(let i=0;i<8;i++){const a=(i+.5)/8*6.2832,b=(i+1.5)/8*6.2832,p=(r,t,y)=>[cx+Math.sin(t)*r,y,cz+Math.cos(t)*r],n=[Math.sin((a+b)/2),0,Math.cos((a+b)/2)];quad(p(r1,a,y0),p(r1,b,y0),p(r1,b,y1),p(r1,a,y1),n,m);if(r0>0)quad(p(r0,b,y0),p(r0,a,y0),p(r0,a,y1),p(r0,b,y1),n.map(v=>-v),m);quad(p(r1,a,y1),p(r1,b,y1),p(r0,b,y1),p(r0,a,y1),[0,1,0],m)}};
  if(city==='home'){ring(0,2.35,0,.16,32);ring(1.62,1.98,.16,.80,32);ring(0,1.62,.16,.62,6);ring(0,.34,.16,1.55,32);ring(.62,.80,1.45,1.72,32);ring(0,.62,1.45,1.62,6);ring(0,.16,1.6,2.15,32);ring(0,.26,2.15,2.32,32);
  for(let i=0;i<8;i++){const a=(i+.5)/8*6.2832,w=.09,x=cx+Math.sin(a)*.82,z=cz+Math.cos(a)*.82;quad([x-w,.62,z+.06],[x+w,.62,z+.06],[x+w,1.6,z],[x-w,1.6,z],[0,0,1],5)}}
  else{ring(0,2.35,0,.16,32);ring(0,1.9,.16,.34,2);
   if(city==='north'){ // the white bell
    [-1.05,1.05].forEach(x=>{box(x,.34,cz,.3,3.1,.3,3);box(x,.34,cz+.5,.2,.9,.2,3);box(x,.34,cz-.5,.2,.9,.2,3)});box(0,3.36,cz,2.7,.26,.36,3);box(0,3.0,cz,.16,.4,.16,3);box(0,2.62,cz,.6,.42,.6,32);box(0,2.0,cz,.92,.64,.92,32);box(0,1.78,cz,1.24,.24,1.24,32);box(0,1.56,cz,.2,.24,.2,3)}
   else if(city==='farm'){ // a well under its own small roof, and sheaves
    ring(.62,.98,.34,1.0,1);ring(0,.62,.34,.7,6);[-.95,.95].forEach(x=>box(x,.34,cz,.16,1.9,.16,3));box(0,2.02,cz,1.9,.12,.12,3);quad([-1.3,2.05,cz+.85],[1.3,2.05,cz+.85],[1.3,2.75,cz],[-1.3,2.75,cz],nrm([0,.85,.7]),23,[[0,0],[2.6,0],[2.6,1.1],[0,1.1]]);quad([1.3,2.05,cz-.85],[-1.3,2.05,cz-.85],[-1.3,2.75,cz],[1.3,2.75,cz],nrm([0,.85,-.7]),23,[[0,0],[2.6,0],[2.6,1.1],[0,1.1]]);[[-1.5,.9],[1.55,.7],[1.35,-.9]].forEach(([x,z])=>{box(x,.34,cz+z,.5,.55,.5,27)})}
   else if(city==='port'){ // a mast from a ship that did not come back
    box(0,.34,cz,.9,.5,.9,3);box(0,.84,cz,.24,4.4,.24,3);box(0,3.9,cz,3.0,.14,.14,3);box(0,2.1,cz,2.4,.12,.12,3);quad([-1.15,2.2,cz+.16],[1.15,2.2,cz+.16],[1.45,3.9,cz+.1],[-1.45,3.9,cz+.1],nrm([0,.1,1]),26,[[0,.1],[2.6,.1],[2.6,1.8],[0,1.8]]);box(0,4.9,cz,.66,.36,.66,3);[[-1.3,.8],[1.3,.9],[1.2,-.8]].forEach(([x,z],i)=>box(x,.34,cz+z,.55,.6+.1*i,.55,i%2?27:3))}
   else{ // a king nobody can name any more
    ring(0,1.3,.34,.62,32);box(0,.62,cz,1.2,.86,1.2,1);box(0,1.48,cz,1.46,.16,1.46,2)}}}
 // market stalls
 const stall=(x,z,m)=>{HOUSES.push([x,z,2.6,1.8]);[-1.15,1.15].forEach(a=>{box(x+a,0,z+.65,.1,1.95,.1,3);box(x+a,0,z-.6,.1,2.45,.1,3)});box(x,0,z+.25,2.3,.74,.8,3);box(x,.74,z+.25,2.2,.12,.72,27);quad([x-1.4,1.85,z+1.0],[x+1.4,1.85,z+1.0],[x+1.4,2.55,z-.75],[x-1.4,2.55,z-.75],nrm([0,1.75,.7]),m,[[0,0],[2.8,0],[2.8,1.9],[0,1.9]]);quad([x-1.4,1.62,z+1.0],[x+1.4,1.62,z+1.0],[x+1.4,1.85,z+1.0],[x-1.4,1.85,z+1.0],[0,0,1],m,[[0,.1],[2.8,.1],[2.8,.4],[0,.4]])};
 const aw=LK?LK.aw:0;stall(-5.0,-.7,aw||25);stall(-5.5,2.6,aw?51-aw:26);stall(-8.7,.8,aw||25);
 [[-3.7,4.2],[-7.1,-1.6],[-7.2,4.1],[6.6,-4.6],[7.2,-4.4],[6.9,3.6],[-1.6,-5.0]].forEach(([x,z],i)=>{const k=.55+.12*(i%3);box(x,0,z,k,k,k,3);if(i%2)box(x+.1,k,z-.05,k*.7,k*.6,k*.7,27)});
 // a cart
 box(5.6,.42,3.9,1.9,.14,1.0,3);[[-.9,0],[.9,0]].forEach(([a])=>box(5.6+a,.5,3.9,.1,.42,1.0,3));box(5.6,.56,3.9,1.5,.34,.8,27);[[-.6,.55],[.6,.55],[-.6,-.55],[.6,-.55]].forEach(([a,b])=>box(5.6+a,.02,3.9+b,.56,.56,.1,3));
 // town wall and gate, low so that nothing hides the street
 [[-9.6,14],[9.6,14]].forEach(([x,w])=>{box(x,0,10.4,w,1.1,.7,1);box(x,1.1,10.4,w,.14,.84,2)});[-2.3,2.3].forEach(x=>{box(x,0,10.4,1,1.75,1,1);box(x,1.75,10.4,1.2,.16,1.2,2);box(x,1.91,10.4,.44,.07,.44,3);box(x,1.98,10.4,.30,.52,.30,4);[[-.15,-.15],[.15,-.15],[-.15,.15],[.15,.15]].forEach(([a,b])=>box(x+a,1.98,10.4+b,.05,.52,.05,3));box(x,2.50,10.34,.42,.09,.36,3);box(x,2.59,10.34,.18,.08,.18,3);LIGHTS.push([x,2.9,11.4,6.4,3.0,1.0])});
 const lamps=[[-4.2,-3.4],[3.6,-3.1],[-3.1,5.6],[3.6,5.4]];lamps.forEach(([x,z])=>{box(x,0,z,.44,.2,.44,2);box(x,.2,z,.13,1.85,.13,3);box(x,2.05,z,.42,.07,.42,3);box(x,2.12,z,.28,.36,.28,4);box(x,2.48,z,.46,.1,.46,3);LIGHTS.push([x,2.1,z+.3,8.5,4.0,1.35])});
 LIGHTS.length=Math.min(12,LIGHTS.length);
 TREES.push(...[[-5.2,14.6,0],[5.6,15.4,1],[-9.4,13.2,2],[9.8,13.6,3],[-13.8,15.5,1],[14.2,16,0],[-7,18.5,3],[7.4,19,2],[3.6,20.5,0],[-3.8,21.5,1],[-7.6,-10.6,0],[3.4,-12.6,1],[-3.2,-12.4,2],[8.4,-10.8,3],[-14.6,-4.8,0],[15.2,-3.6,1],[-13,3.4,2],[15.6,3.6,0],[-12.4,8.4,3],[11.2,9.2,1],[15,8.6,2],[-7.4,9.3,0],[-16.5,-10,1],[17,-10,3],[-6.5,-19,0],[6.8,-20,1],[-10,-20,2],[11,-20,3]]);
 BUSHES.push(...[[-3,12.6,1],[3.2,13.4,0],[-6.6,12.4,2],[7.2,12.2,1],[-7.2,-4.8,0],[-1.2,-9.7,2],[1.6,-9.4,1],[7.6,-9,0],[7.0,-1.6,2],[-6.9,6.9,1],[5.6,7.6,0],[-4,8.9,2],[8,9,1],[11.4,3.2,0],[-11.8,3.8,1]]);
 return{lights:LIGHTS,trees:TREES,bushes:BUSHES,inside}};
{
const FSZ=()=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--fs'))||1,$=i=>document.getElementById(i),el=$('town'),R=Math.random,any=a=>a[Math.floor(R()*a.length)],cl=(v,a,b)=>Math.max(a,Math.min(b,v));
// door: where to stand; tag: where the sign hangs; r: how near is near
const PLACE={inn:{n:'여관',go:'여관에 들어간다',x:-3.4,z:-4.35,tag:[-3.4,2.75,-5.4]},guild:{n:'의뢰소',go:'의뢰소에 들어간다',x:4.5,z:-4.35,tag:[4.5,2.75,-5.2]},market:{n:'시장',go:'장을 본다',x:-3.2,z:.4,tag:[-5.0,3.0,-1.0]},smith:{n:'대장간',go:'대장간에 들어간다',x:10,z:-4.4,tag:[10,2.4,-5.2]},heal:{n:'약방',go:'약방에 들어간다',x:9.2,z:3.75,tag:[9.2,2.3,2.9]},castle:{n:'영주성',go:'문을 두드린다',x:0,z:-14.9,tag:[0,4.4,-16.6]},gate:{n:'남문',go:'길을 내다본다',x:0,z:8.9,tag:[2.62,2.75,10.4]}};
// ---- where feet can go
const BOX=[[-4.5,-7.6,5.5,4.4],[4.5,-7.4,4.9,4.2],[-11.4,-7.4,4.7,4],[11.2,-7.2,4.9,4],[13.4,-4.9,1.9,1.4],[-5.0,-.95,2.7,2.1],[-5.5,2.35,2.7,2.1],[-8.7,.55,2.7,2.1],[9.4,.3,4,4.6],[5.6,3.9,2.1,1.3],[-3.7,4.2,.7,.7],[-1.6,-5,.8,.8],[6.7,-4.6,1.4,.8],[6.9,3.4,.8,.7],[-7.1,-1.6,.7,.7]],POST=[[0,1.2,2.42],[-4.2,-3.4,.32],[3.6,-3.1,.32],[-3.1,5.6,.32],[3.6,5.4,.32]],F=.26;
const open=(x,z)=>{if(x<-14||x>14||z>9.4||z<-15.2)return false;if(z<-5.15&&Math.abs(x)>1.55)return false;if(z>2.4&&x<-6.6)return false;if(z>5.2&&(x>8.4||x<-6))return false;if(x>12.6&&z>-2.4)return false;
 for(const[a,b,w,d]of BOX)if(Math.abs(x-a)<w/2+F&&Math.abs(z-b)<d/2+F)return false;for(const[a,b,q]of POST)if(Math.hypot(x-a,z-b)<q+F)return false;return true};
// a route over a half-step grid, then straightened
const route=(a,b)=>{const s=.4,k=(x,z)=>Math.round(x/s)+','+Math.round(z/s),near=(x,z)=>{for(let r=0;r<9;r++)for(let i=0;i<16;i++){const X=x+Math.cos(i/16*6.2832)*r*.25,Z=z+Math.sin(i/16*6.2832)*r*.25;if(open(X,Z)&&open(Math.round(X/s)*s,Math.round(Z/s)*s))return[Math.round(X/s),Math.round(Z/s)]}return null};
 const A=near(...a),B=near(...b);if(!A||!B)return null;const seen=new Map([[A.join(),null]]),q=[A];let hit=null;for(let h=0;h<q.length;h++){const c=q[h];if(c[0]===B[0]&&c[1]===B[1]){hit=c;break}for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const n=[c[0]+i,c[1]+j];if(seen.has(n.join())||!open(n[0]*s,n[1]*s)||i&&j&&(!open(c[0]*s,n[1]*s)||!open(n[0]*s,c[1]*s)))continue;seen.set(n.join(),c);q.push(n)}}
 if(!hit)return null;let p=[];for(let c=hit;c;c=seen.get(c.join()))p.unshift([c[0]*s,c[1]*s]);const clear=(u,v)=>{const d=Math.hypot(v[0]-u[0],v[1]-u[1]),m=Math.ceil(d/.12);for(let i=1;i<m;i++)if(!open(u[0]+(v[0]-u[0])*i/m,u[1]+(v[1]-u[1])*i/m))return false;return true};
 const o=[];let c=a;for(let i=0;i<p.length;){let j=p.length-1;while(j>i&&!clear(c,p[j]))j--;c=p[j];o.push(c);i=j+1}if(open(...b)&&clear(o.at(-2)||a,b))o[o.length-1]=b;return o};
// ---- the company
const H={x:0,z:6.4,a:Math.PI,w:0,run:0,path:null,then:null};let trail=[],party=[],folk=[],talk=[],todo='',T=0,near=null,on=false,held=false,posed=false,eye=null,zoom=1.2,note=[],bub=null,lull=2,camx=0,camz=4,labels={},moved=0,cast=[],closed=()=>false;
// who has been painted onto the sheet since the last change: nobody else is shown
const shown=new Set(),GATE={home:'crimson',port:'teal',farm:'moss',north:'salt',castle:'14243a 1e3856 2c5078 40699a 5e88b6'},SAID={home:['“탄 빵은 반값이에요. 탄 데가 절반이거든요.”','“노래에 이름을 넣어 드릴까요? 돌아가신 분은 공짜입니다.”'],port:['“바다는 외상이 없어요. 그 자리에서 가져가죠.”','“값은 묻지 마십시오. 저도 방금 정했습니다.”'],farm:['“양은 서른두 마리예요. 세다가 늘 잠들어서 확실하진 않아요.”','“밀가루예요. 유령 아닙니다. 아까도 애가 울었어요.”'],north:['“곰은 겨울에 잡니다. 저는 못 자고요.”','“여긴 봄이 사흘이에요. 작년에는 이틀이었고요.”'],castle:['“이 장갑은 손이 시려서 끼는 게 아니랍니다.”','“기도는 무료입니다. 들어주시는 건 제 소관이 아니고요.”']};
const NARROW=i=>[3744+(i/5|0)*1008,i%5*576],WIDE={babe:[0,0],w7:[0,2576],w8:[1872,2576]},slot=k=>k===0?[1872,0]:[(k-1)%2*1872,848+((k-1)>>1)*576];
// the captain's footsteps, newest first, each with how far had been walked by then; anyone can ask where the captain was d steps ago and gets a point between two of them
let walked=0;const lay=(x,z,dz=1)=>{walked=0;trail=[];for(let i=0;i<90;i++)trail.push([x,z+dz*i*.1,-i*.1])};
const ago=d=>{const s=walked-Math.max(0,d);let a=[H.x,H.z,walked];for(const b of trail){if(b[2]<=s){const k=a[2]-b[2]>1e-6?(s-b[2])/(a[2]-b[2]):0;return[b[0]+(a[0]-b[0])*k,b[1]+(a[1]-b[1])*k]}a=b}return[a[0],a[1]]};
const GAP=.96,spot=(p,i)=>{const d=(i+1)*GAP,t=ago(d),x=t[0]-p.nz*p.lat,z=t[1]+p.nx*p.lat;return[x,z]};
// one of eight ways to face; a little past the line before turning, so nobody dithers on it
const d8of=p=>{const w=-p.a/(Math.PI/4);if(p.d===undefined)p.d=((Math.round(w)%8)+8)%8;const off=((w-p.d+4)%8+8)%8-4;if(Math.abs(off)>.66)p.d=((Math.round(w)%8)+8)%8;return p.d};
const cell=(p,i)=>{if(p.still)return[(p.ill.ill==='frost'?Math.floor(T*1.3+i*1.7)%6:i*5%6)*72,d8of(p)*72];p.go=p.go?p.v>.22:p.v>.55;const c=p.go?6+Math.floor(p.run*5.6/(p.s||1))%8:Math.floor(T*4.5+i*1.7)%6;return[c*72,d8of(p)*72]};
const put=(L,p,i)=>{const[cx,cy]=cell(p,i),s=.86*(p.s||1),e={x:p.x,z:p.z,c:[p.o[0]+cx,p.o[1]+cy],s};L.push(e);const b=p.own||p.babe&&WIDE.babe;if(b)L.push({x:p.x,z:p.z+.012,c:[b[0]+cx,b[1]+cy],s});if(p.ill)L.push(ILL.over(e,p.ill,cx/72,cy/72,T,i))};
// where people stand like scarecrows the crows come down: on the lamps, on the ground. They leave when somebody walks up to them, and come back
const PERCH=[[-3.1,2.60,5.62],[3.6,2.60,5.42],[-4.2,2.60,-3.38],[2.6,0,5.75],[-2.7,0,5.1],[-.9,0,-3.1],[3.4,0,-1.2],[-.6,2.62,1.45],[.42,2.62,1.4]];let birds=[];
const flock=(L,dt)=>{if(!birds.length)birds=PERCH.map(([x,y,z])=>({x,y,z,f:0,w:0}));ILL.lay();birds.forEach((b,i)=>{if(i>6&&TOWN.city!=='farm')return;if(b.w>0){b.w-=dt;return}if(!b.f&&Math.hypot(H.x-b.x,H.z-b.z)<(b.y?.95:1.5)){b.f=.001;if(window.SND&&SND.ctx)SND.play('flap',{v:.55,rate:1.1})}if(b.f){b.f+=dt;if(b.f>1.25){b.f=0;b.w=6+R()*9;return}}const u=b.f,d=i%2?1:-1;L.push({x:b.x+d*(u*.8+u*u*2.6),y:b.y+u*2.5,z:b.z-u*1.1,c:ILL.at[u?Math.floor(T*12+i)%2?'fly':'fly2':Math.floor(T*.3+i*1.7)%3?'crow':'crow2'],s:.86,f:u&&d>0?1:0})})};
const face=(p,x,z,dt)=>{const g=Math.atan2(x-p.x,z-p.z);let d=((g-p.a+Math.PI)%6.2832+6.2832)%6.2832-Math.PI;p.a+=Math.abs(d)<dt*11?d:Math.sign(d)*dt*11};
// ---- input
let joy={x:0,y:0,id:null,reset(){}};const keys=new Set(),KEY={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]};
const want=()=>{let x=joy.x,y=joy.y;if(joy.id===null){x=y=0;keys.forEach(k=>{x+=KEY[k][0];y+=KEY[k][1]})}const l=Math.hypot(x,y);return l<.18?null:[x/Math.max(1,l),y/Math.max(1,l)]};
const stop=()=>{keys.clear();H.path=H.then=null;joy.reset()};
const walkTo=(x,z,then)=>{const p=route([H.x,H.z],[x,z]);if(p){H.path=p;H.then=then||null}};
const enter=k=>{if(!on||!k)return;stop();TOWN.last=k;TOWN.onopen(k)};
addEventListener('keydown',e=>{if(!on||e.ctrlKey||e.metaKey||e.altKey)return;const t=e.target;if(KEY[e.code]){keys.add(e.code);H.path=null;e.preventDefault()}else if((e.code==='KeyE'||e.code==='Space'||e.code==='Enter')&&(t===document.body||t.id==='ac')&&!e.repeat){e.preventDefault();if(near)enter(near)}});
addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>keys.clear());
let dn=null;$('c').addEventListener('pointerdown',e=>{dn=on&&e.isPrimary?[e.clientX,e.clientY]:null});$('c').addEventListener('pointerup',e=>{if(!on||!dn||!window.GND||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>14)return;dn=null;const[x,z]=GND(e.clientX,e.clientY);walkTo(cl(x,-14,14),cl(z,-15,9.3))});
const wire=()=>{joy=STICK($('jz'),$('jo'),{start(){H.path=null},tap(x,y){if(!on||!window.GND)return;const g=GND(x,y);walkTo(cl(g[0],-14,14),cl(g[1],-15,9.3))}});
 $('ac').onclick=()=>enter(near);$('ac').onpointerup=e=>{if(!e.isPrimary)enter(near)};   // a second finger, while the first still holds the stick
 $('mn').onclick=()=>{if(on){stop();TOWN.onmenu()}};$('to').onclick=()=>{$('to').hidden=true};
 for(const k in PLACE){labels[k].onclick=()=>{const p=PLACE[k];if(near===k)enter(k);else walkTo(p.x,p.z,k)}}};
// ---- every frame
const step=dt=>{dt=Math.min(dt,.05);T+=dt;let v=on?want():null,sp=3.5;const ox=H.x,oz=H.z;
 if(v){moved+=dt;H.path=H.then=null}else if(on&&H.path){const[t]=H.path;if(!t){H.path=null;const k=H.then;H.then=null;if(k){face(H,PLACE[k].tag[0],PLACE[k].tag[2],9);enter(k)}}else{const dx=t[0]-H.x,dz=t[1]-H.z,d=Math.hypot(dx,dz);if(d<sp*dt*1.2){H.x=t[0];H.z=t[1];H.path.shift()}else v=[dx/d,dz/d]}moved+=dt}
 H.g=v?Math.min(1,(H.g||0)+dt*7):0;if(v){sp*=.4+.6*H.g;const x=H.x+v[0]*sp*dt,z=H.z+v[1]*sp*dt;if(open(x,z)){H.x=x;H.z=z}else if(open(x,H.z))H.x=x;else if(open(H.x,z))H.z=z;else if(H.path)H.path=null;face(H,H.x+v[0],H.z+v[1],dt)}
const m=Math.hypot(H.x-ox,H.z-oz);walked+=m;H.v=(H.v||0)+(m/Math.max(dt,.001)-(H.v||0))*(1-Math.exp(-dt*22));H.run+=m;
 if(!trail.length||walked-trail[0][2]>.08)trail.unshift([H.x,H.z,walked]);if(trail.length>150)trail.length=150;
 // those who follow keep to the captain's own footsteps, two abreast, gliding toward a point that itself moves smoothly
 if(!posed)party.forEach((p,i)=>{const d=(i+1)*GAP,f=ago(d-.5),b=ago(d+.5),hx=f[0]-b[0],hz=f[1]-b[1],h=Math.hypot(hx,hz),k=1-Math.exp(-dt*5);if(h>.25){p.nx+=(hx/h-p.nx)*k;p.nz+=(hz/h-p.nz)*k}
  const side=i%2?.40:-.40,c=ago(d);p.lat+=((open(c[0]-p.nz*side,c[1]+p.nx*side)?side:0)-p.lat)*k;const[x,z]=spot(p,i);let dx=x-p.x,dz=z-p.z;const e=1-Math.exp(-dt*13),l=Math.hypot(dx,dz),m=Math.min(l*e,7*dt);if(l>1e-5){dx*=m/l;dz*=m/l}else dx=dz=0;p.x+=dx;p.z+=dz;p.run+=m;
  p.v+=(m/Math.max(dt,.001)-p.v)*(1-Math.exp(-dt*14));if(p.v>.5){p.idle=0;face(p,p.x+p.nx,p.z+p.nz,dt*.8)}else{p.idle=(p.idle||0)+dt;if(p.idle>1.4&&Math.hypot(H.x-p.x,H.z-p.z)>.5)face(p,H.x,H.z,dt*.35)}});
 // townsfolk: some stand, some have somewhere to go; all of them turn to look when the captain comes close
 folk.forEach(p=>{p.v=0;const d=Math.hypot(H.x-p.x,H.z-p.z);if(p.still)return;if(d<1.7&&!p.hurry&&!posed){face(p,H.x,H.z,dt*.6);return}if(p.way){const w=p.way[p.i],dx=w[0]-p.x,dz=w[1]-p.z,l=Math.hypot(dx,dz);if(p.rest>0){p.rest-=dt;return}if(l<.08){p.i=(p.i+1)%p.way.length;p.rest=p.hurry?0:1+R()*5;return}// children at play stop for nobody but the captain, and the one who chases never quite gets there
   const gap=p.after?Math.hypot(p.after.x-p.x,p.after.z-p.z):9;if(gap<.8)return;const no=(p.wt||0)<(p.hurry?.7:2.2)&&(p.hurry?[H]:[H,...party,...folk]).some(o=>{if(o===p||o.hide)return false;const ax=o.x-p.x,az=o.z-p.z,e=Math.hypot(ax,az);return e<.95&&(ax*dx+az*dz)/l>.25*e});if(no){p.wt=(p.wt||0)+dt;return}p.wt=Math.max(0,(p.wt||0)-dt*.8);const sp=gap<1.35?1.4:p.sp||1.25,g=Math.min(l,sp*dt);p.x+=dx/l*g;p.z+=dz/l*g;p.v=sp;p.run+=g;face(p,p.x+dx,p.z+dz,dt)}else{let q=((p.a0-p.a+Math.PI)%6.2832+6.2832)%6.2832-Math.PI;p.a+=Math.abs(q)<dt*4?q:Math.sign(q)*dt*4}});
 if(!posed)folk.forEach(p=>{let x=0,z=0;for(const o of[H,...party]){const ax=p.x+(p.ox||0)*.5-o.x,az=p.z+(p.oz||0)*.5-o.z,e=Math.hypot(ax,az)||.01;if(e<.72){x+=ax/e*(.72-e);z+=az/e*(.72-e)}}const l=Math.hypot(x,z),m=l>.55?.55/l:1;x*=m;z*=m;if(!open(p.x+x,p.z+z))x=z=0;const k=1-Math.exp(-dt*(l?9:2.5));p.ox=(p.ox||0)+(x-(p.ox||0))*k;p.oz=(p.oz||0)+(z-(p.oz||0))*k});
 const L=[];if(H.o)put(L,H,0);party.forEach((p,i)=>p.hide||put(L,p,i+1));folk.forEach((p,i)=>{if(!shown.has(p.k))return;const x=p.x,z=p.z;p.x+=p.ox||0;p.z+=p.oz||0;put(L,p,i+9);p.x=x;p.z=z});if(TOWN.ill&&TOWN.ill.k==='straw'&&!posed)flock(L,dt);window.EX=L;
 // on the hill of kings one of them stands in stone, and nobody remembers which
 if(TOWN.city==='castle'&&shown.has('n14')){const o=NARROW(14);L.push({x:0,y:1.64,z:1.24,c:[o[0],o[1]],s:1.12})}
 // the view follows, and stops at the edge of town
 const as=innerWidth/innerHeight,half=30*1.2*Math.max(.215,.198/as)*as,lx=Math.max(0,15.5-half),k=1-Math.exp(-dt*5);if(posed){let x=as<1?0:-Math.min(2.5,as*1.3),z=posed+(as<1?.25:-.3),q=.74;if(eye){const p=eye.i===null?null:party[eye.i],r=eye.z/.74;q=eye.z;x=p?(p.to||[p.x])[0]*.8:0;z=(p?(p.to||[0,p.z])[1]:posed-.35)+(as<1?2.05*r:1.5*r);
   // a scene leaves room for its words: the people stand in the middle of what is left of the picture
   if(eye.fit&&eye.sc&&(as>=1||eye.up)){// measured from the highest crest to the lowest boot, so that nobody loses his head
    const[t,b]=eye.fit,room=b-t-14,P=[H,...party.filter(p=>!p.hide),...folk.filter(f=>f.seat)].map(p=>[p.z-posed,(p.s||1)*(p.s>1.05?2.5:2.2)]);let[u,s]=WORLD.unit(x,q);const up=Math.max(...P.map(([z,h])=>h-z*s)),lo=Math.max(...P.map(([z])=>z*s+.1)),E=up+lo;if(u*E>room){q=eye.z=Math.min(as<1?1.15:1.5,q*u*E/room);u=WORLD.unit(x,q)[0]}
    z=WORLD.aim(x,q,t+7+up*u+Math.max(0,room-u*E)/2,posed);if(eye.fresh){eye.fresh=0;eye.cut=true}}
   else if(eye.fit){const[t,b]=eye.fit,room=b-t-12,up=eye.up||1.75;let h=WORLD.tall(x,q,up);if(h>room){q=eye.z=Math.min(as<1?1.05:1.3,q*h/room);h=WORLD.tall(x,q,up)}z=WORLD.aim(x,q,Math.min(b-9,t+(b-t+h)/2+h*.08),posed);if(eye.fresh){eye.fresh=0;eye.cut=true}}}
  const e=eye&&!eye.cut?1-Math.exp(-dt*2.6):1;if(eye)eye.cut=false;camx+=(x-camx)*e;camz+=(z-camz)*e;zoom+=(q-zoom)*e;
  // those who are called walk up from the south gate, then turn to face us
  party.forEach(p=>{if(p.hide||!p.to)return;const dx=p.to[0]-p.x,dz=p.to[1]-p.z,l=Math.hypot(dx,dz);if(l>.03&&!p.there){const m=Math.min(l,2.5*dt);p.x+=dx/l*m;p.z+=dz/l*m;p.run+=m;p.v=2.5;if(l>.25)face(p,p.x+dx,p.z+dz,dt)}else{p.there=1;p.v=0;face(p,p.x,p.z+5,dt*.7)}})}else{camx+=(cl(H.x,-lx,lx)-camx)*k;camz+=(cl(H.z-(as<1?1.1:.5),-15,as<1?4.2:5.4)-camz)*k;}
 if(on)show(dt)};
const at=p=>PRJ2(p);
const show=dt=>{let b=null,bd=1.55;for(const k in PLACE){const p=PLACE[k],d=Math.hypot(H.x-p.x,H.z-p.z);if(d<bd){bd=d;b=k}}
 if(b!==near){near=b;const a=$('ac');a.hidden=!b;if(b)a.textContent=(matchMedia('(hover:hover) and (pointer:fine)').matches?'E · ':'')+(closed(b)?'들여다본다':PLACE[b].go)}
 const W=innerWidth,Hh=innerHeight,to=$('to'),top=Math.max(...[to.hidden?null:to,el.querySelector('.vg'),el.querySelector('.hud')].map(e=>e?e.getBoundingClientRect().bottom:0)),far=[],used=[];
 for(const k in PLACE){const l=labels[k],[x,y]=at(PLACE[k].tag),w=(l.w0=l.offsetWidth/2||l.w0||36),far0=l.classList.contains('far')||l.hidden?7:0,out=x<w-4+far0||x>W-w+4-far0||y<top+34+far0||y>Hh-40-far0;l.classList.toggle('on',k===near);l.classList.toggle('todo',k===todo&&k!==near);
  if(!out){l.classList.remove('far');l.hidden=false;const t=PLACE[k].n;if(l.textContent!==t)l.textContent=t;l.style.transform=`translate(${x|0}px,${y|0}px) translate(-50%,-100%)`;used.push([x,y])}else far.push([k,x,y,Math.hypot(H.x-PLACE[k].x,H.z-PLACE[k].z)])}
 // out of sight: an arrow at the edge, the nearest few only
 far.sort((a,b)=>(b[0]===todo)-(a[0]===todo)||a[3]-(labels[a[0]].hidden?0:.7)-b[3]+(labels[b[0]].hidden?0:.7));far.forEach(([k,x,y],i)=>{const l=labels[k];if(i>2){l.hidden=true;return}l.hidden=false;l.classList.add('far');const side=x<40?'◀ ':x>W-40?' ▶':y<Hh/2?' ▲':' ▼',t=side===' ▶'||side===' ▲'||side===' ▼'?PLACE[k].n+side:side+PLACE[k].n;if(l.textContent!==t)l.textContent=t;const w=(l.offsetWidth/2||l.w0)+8;let X=cl(x,w,W-w),Y=cl(y,top+38,Hh-(W<600?190:60));for(let n=0;n<8&&used.some(u=>Math.abs(u[0]-X)<(W<600?96:104)&&Math.abs(u[1]-Y)<38);n++)Y+=20;used.push([X,Y]);l.style.transform=`translate(${X|0}px,${Y|0}px) translate(-50%,-100%)`});
 // what people say as the captain passes
 lull-=dt;const s=$('sp');if(bub){bub.t-=dt;const d=Math.hypot(H.x-bub.p.x,H.z-bub.p.z);if(bub.t<0||d>5.5){bub=null;s.style.opacity=0;lull=2.5}else{const[x,y]=at([bub.p.x,2.05*(bub.p.s||1)+.2,bub.p.z]),w=s.offsetWidth/2+8,X=cl(x,w,W-w);s.style.transform=`translate(${X|0}px,${Math.max(top+70,y)|0}px) translate(-50%,-100%)`;s.style.setProperty('--t',cl(50+(x-X)/(w*2)*100,8,92)+'%')}}
 else if(lull<0&&talk.length){const p=folk.filter(p=>Math.hypot(H.x-p.x,H.z-p.z)<3&&at([p.x,2.05*(p.s||1)+.2,p.z])[1]>top+70).sort((a,b)=>Math.hypot(H.x-a.x,H.z-a.z)-Math.hypot(H.x-b.x,H.z-b.z)).find(p=>p!==TOWN.lastp)||null;if(p){TOWN.lastp=p;bub={p,t:4.2};s.textContent=p.ill&&TOWN.ill&&TOWN.ill.say?TOWN.ill.say[TOWN.ti++%TOWN.ill.say.length]:p.say&&(p.hurry||p.kin||p.mine||!p.said||R()<.25)?(p.said=1,Array.isArray(p.say)?p.say[TOWN.ti++%p.say.length]:p.say):talk[TOWN.ti++%talk.length];s.style.opacity=1}else lull=.5}
 if(moved>5&&!$('to').hidden&&!note.keep)$('to').hidden=true};
const CLOTH=['1c2440 2c3c62 40588a 5b78a8 86a0c4','3c2410 6a4018 98602a c08a44 dcb472','14282a 21403a 34594a 4f7558 72936a','3a1420 5c2028 7e2e2e 9e4238 bc6248','2c2030 48384e 68546c 8a748c ac98ac','2a2c30 44484c 62686a 858c88 a9b0a4'],HAIRS=['2a1a1c 4a2c26 6e4630 94663f b88a56','0c0c16 181824 2a2a3a 40404e 5c5c68','4a2018 78381e a45a2a cc8440 e8b468','3a1410 5c2018 84301e ac4a2a cc6e40','4a4a58 77788a a6a8b4 cfd0d4 f4f1e8'],CAPES=['3a1420 5c2028 7e2e2e 9e4238 bc6248','3a3410 6a5e1c 98882e c0ac48 dcca78','14282a 21403a 34594a 4f7558 72936a'];

window.TOWN={PLACE,city:'home',grim:0,ill:'',   // ill: {k: which illness runs here, say: what those who have it say, kid, kid2: what the two children say}, or nothing
 season:3,ti:0,last:null,onopen(){},onmenu(){},step,cam:()=>[camx,camz],get walking(){return on},get posed(){return!!posed},get zoom(){return zoom},pos:()=>[H.x,H.z],near:()=>near,open,route,walkTo,
 // who is here: captain {look,sex}, party [{look,g,s,babe}], babe {look,big}, lines, what to do next, news
 // kin: those of the captain's name. The child walks last in the row; whoever stays at home stands where they always stand
 dress(c,men,babe,season,kin=[]){this.season=season;const B=BATTLE;men=men.concat(kin.filter(k=>k.id==='kid').map(k=>({look:k.look,g:0,s:k.s,key:'n10',o:NARROW(10)})));H.o=c.look?NARROW(0):null;H.babe=!!(babe&&babe.on===-1);H.own=null;H.a=H.a||0;if(c.look)B.dress('n0',c.look,0,H.o);
  party=men.map((m,i)=>{const o=m.o||slot(i),q=party[i]||{x:H.x,z:H.z+.8*(i+1),a:Math.PI,run:0};B.dress(m.key||i,m.look,m.g,o);return{...q,o,s:m.s,v:0,nx:q.nx||0,nz:q.nz||-1,lat:i%2?.4:-.4,babe:!!(babe&&babe.on===i),ill:m.look.cast&&m.look.cast.ill?m.look.cast:0}});if(babe)B.dress('babe',babe.look,babe.g,WIDE.babe);
  // who lives here: the same seven everywhere, two that only this town has, and two children with wooden swords
  const IL=this.ill?this.ill.k:'';if(!folk.length||this.stamp!==c.stamp||this.of!==this.city||this.gr!==this.grim||this.il!==IL){this.stamp=c.stamp;this.of=this.city;this.gr=this.grim;this.il=IL;birds=[];shown.clear();const t=this.city,F0=CASTS.OT.folk,O0=CASTS.OT.town[t]||CASTS.OT.town.home,own=i=>({i:O0+i,v:'a'}),young=()=>any(HAIRS.slice(0,4)),
    K={man:['w7',WIDE.w7,{i:F0,v:'a',hair:young(),cloth:any(CLOTH)}],woman:['w8',WIDE.w8,{i:F0+1,v:'a',hair:young(),cloth:any(CLOTH)}],farmer:['n1',NARROW(1),{i:F0+2,v:'a',hair:young(),cloth:any(CLOTH)}],scarf:['n2',NARROW(2),{i:F0+3,v:'a',hair:young(),cloth:any(CLOTH)}],old:['n3',NARROW(3),{i:F0+4,v:'a',cloth:any(CLOTH),cape:any(CAPES)}],guard:['n4',NARROW(4),{i:F0+6,v:'a',cloth:GATE[t]||GATE.home}],granny:['n5',NARROW(5),{i:F0+5,v:'a',cloth:any(CLOTH),cape:any(CAPES)}],a:['n6',NARROW(6),own(0)],b:['n7',NARROW(7),own(1)],boy:['n8',NARROW(8),{i:51,v:'c',hair:young(),cloth:any(CLOTH),cape:any(CAPES)}],girl:['n9',NARROW(9),{i:52,v:'c',hair:young(),cloth:any(CLOTH),cape:any(CAPES)}]};
   if(IL)for(const k in K)if(k!=='b'&&k!=='boy'&&k!=='girl')K[k][2].ill=IL;   // nearly everybody has it, but not the children
   const of=(k,o)=>({o:K[k][1],k:K[k][0],a0:o.a,s:1,run:0,v:0,...(K[k][2].ill?{ill:K[k][2],still:IL!=='name'}:{}),...o}),stand=(k,x,z,a,o)=>of(k,{x,z,a,...o}),walk=(k,way,o)=>of(k,{x:way[0][0],z:way[0][1],a:0,way,i:1,rest:R()*3,...o});
   // no farmer where the fields are far away; two of the same kind never stand near each other
   const near1=t==='home'||t==='farm',W=SAID[t]||SAID.home,ring=k=>Array.from({length:12},(_,i)=>{const q=(i+k)*Math.PI/6;return[Math.sin(q)*3.12,1.2+Math.cos(q)*3.12]}).filter(q=>open(...q));
   folk=[stand('guard',-1.5,9.0,0),stand('guard',1.4,9.0,0),stand('guard',-1.35,-14.9,0),stand('scarf',-3.2,-1.2,-1.6),stand('man',-3.75,2.6,-1.7),stand('woman',-.8,-4.7,.5),stand('old',1.3,-2.6,.4),stand(near1?'farmer':'granny',4.0,2.75,-.8),stand('a',2.9,-4.3,1.5,{say:W[0]}),stand('scarf',11.4,-4.1,-.6),stand('woman',7.7,3.9,1.2),stand(near1?'granny':'old',-9.8,-4.4,.3),
    walk('b',[[3.4,-.6],[1.2,-3.6],[-2.4,-2.4],[-3.05,1.2],[-2.3,4.2],[1.0,5.2],[3.0,3.2]],{say:W[1]}),walk(t==='farm'?'farmer':'man',[[-9,-2.7],[-2,-2.6],[2,-2.35],[7,-2.3],[11.6,-2.9],[7,-2.3],[2,-2.35],[-2,-2.6]]),walk(near1?'granny':'woman',[[2.8,4.2],[1.2,6.6],[.7,8.2],[.4,4.9]]),walk('scarf',[[.4,-7],[.3,-12.6],[-.4,-9]])].filter(p=>R()<(this.grim?.20:.93));
   // one chases, the other is chased
   const s=1+R()*.05,run=ring(R()*12|0),g=walk('girl',run,{s,sp:2.2,rest:0,hurry:1,say:'“왜 맨날 내가 망자야?”'}),q=walk('boy',run,{s,sp:2.5,rest:0,hurry:1,after:g,say:'“나는 용병이야! 얘는 망자고.”'});q.way=run;q.i=run.length-1;q.x=run.at(-2)[0];q.z=run.at(-2)[1];if(IL){const sea=a=>IL==='sea'?-1.57+a*.15:a;folk=[['guard',-1.5,9.0,0],['guard',1.4,9.0,0],['guard',-1.35,-14.9,0],['scarf',-1.65,3.95,.25],['man',-3.3,2.75,.5],[near1?'farmer':'granny',-3.0,-1.7,.3],['woman',-.7,-1.9,.1],['a',1.95,-2.3,-.1],['old',4.0,-.3,-.6],[near1?'granny':'scarf',2.85,2.35,-.4],['woman',7.7,3.9,1.2],['scarf',11.4,-4.1,-.6],['man',-9,-3.3,.8],['old',.5,-9.2,.2]].map(([k,x,z,a])=>stand(k,x,z,sea(a)));
    folk.push(walk('b',[[3.4,-.6],[1.2,-3.6],[-2.4,-3.0],[-3.6,.9],[-2.3,4.9],[1.0,5.2],[3.6,3.4]]),stand('boy',1.45,6.35,2.2,{say:this.ill.kid,mine:1}),walk('girl',[[-1.0,4.75],[-2.35,4.55],[-2.3,3.35],[-1.05,3.45]],{s:1.02,sp:1.05,say:this.ill.kid2,mine:1}))}
   else if(!this.grim)folk.push(g,q);
   if(!window.NOPAINT)CASTS.want(Object.values(K).map(q=>q[2]));cast=Object.values(K).map(([k,o,c])=>[k,{cast:c},0,o,()=>shown.add(k)]);if(t==='castle')cast.push(['n14',{cast:{i:CASTS.OT.king,v:'a',stone:1}},0,NARROW(14),()=>shown.add('n14')])}
  folk=folk.filter(p=>!p.kin);delete PLACE.elder;kin.forEach(k=>{if(k.id==='kid')return;if(k.id==='back'){H.own=NARROW(13);B.dress('n13',k.look,k.g,H.own);return}const n=k.id==='wife'?11:12,o=NARROW(n),[x,z,a]=k.at;B.dress('n'+n,k.look,0,o);shown.add('n'+n);folk.push({o,k:'n'+n,kin:1,s:1,run:0,v:0,x,z,a,a0:a,say:k.say});if(k.id==='elder')PLACE.elder={n:k.n,go:'말을 건다',x:x-.75,z:z+.35,tag:[x,2.75,z]}});
  B.unsoon();cast.forEach(c=>B.soon(...c))},
 // stay: the page that covered the street is gone, nobody has moved
 enter(o,stay){posed=held=false;eye=null;zoom=1.2;party.forEach(p=>{p.hide=false;p.to=null});const p=this.last&&this.last!=='gate'&&PLACE[this.last];if(!stay){if(p){H.x=p.x;H.z=p.z;H.a=0;lay(H.x,H.z,1)}else{H.x=0;H.z=5.4;H.a=Math.PI;lay(0,5.4,1)}
  trail=trail.filter(([x,z])=>open(x,z));if(!trail.length)trail=[[H.x,H.z,0]];party.forEach((m,i)=>{m.nx=0;m.nz=-1;m.lat=i%2?.4:-.4;let[x,z]=spot(m,i);if(!open(x,z)){m.lat=0;[x,z]=spot(m,i)}m.x=x;m.z=z;m.v=0;m.a=Math.PI});
  }const as=innerWidth/innerHeight,half=30*1.2*Math.max(.215,.198/as)*as,lx=Math.max(0,15.5-half);camx=cl(H.x,-lx,lx);camz=cl(H.z-(as<1?1.1:.5),-15,as<1?4.2:5.4);
  talk=o.lines;todo=o.todo||'';closed=o.shut||(()=>false);note=o.note||[];moved=0;near=null;bub=null;lull=1.2;stop();
  el.innerHTML='<div id="jz" aria-label="이동 조이스틱"></div><div id="jo"><i></i></div>'+o.hud+(o.guide||'')+Object.keys(PLACE).map(k=>`<button class="pl${closed(k)?' shut':''}" data-p="${k}">${PLACE[k].n}</button>`).join('')+'<div class="sp" id="sp" style="opacity:0"></div><div id="to" hidden></div>'+(o.plate?`<div class="plate" aria-hidden="true">${o.plate}</div>`:'')+'<button id="ac" hidden></button><button id="mn">바로 가기</button>';
  labels={};el.querySelectorAll('.pl').forEach(l=>labels[l.dataset.p]=l);wire();const t=$('to');if(note.length){t.hidden=false;t.innerHTML=note.map(x=>`<p>${x}</p>`).join('')}
  el.hidden=false;this.lay();document.body.classList.remove('title');document.body.classList.add('walk');on=true;WORLD.use('town')},
 // Valen's line hangs under the numbers, the news under that
 lay(){const h=el.querySelector('.hud'),g=el.querySelector('.vg'),t=$('to');let y=h?h.getBoundingClientRect().bottom+8:12;if(g){g.style.top=y/FSZ()+'px';y=Math.max(y,g.getBoundingClientRect().bottom+8)}if(t)t.style.top=y/FSZ()+2+'px'},
 // the menu lies over the street: nobody moves until it is gone
 hold(v){if(v){held=on;if(on){on=false;stop()}}else if(held){held=false;on=true}},
 // the main screen: the company stands together and looks back at us
 pose(solo,far){posed=far||4.9;eye=solo?{i:null,z:.66,cut:true}:null;zoom=solo?.66:.74;H.x=0;H.z=posed;H.a=0;H.d=undefined;H.v=0;H.path=null;const P=[[-1.02,-.18],[1.02,-.14],[-.55,-1.0],[.62,-1.02],[1.95,-.72],[-1.95,-.7],[0,-1.75]];party.forEach((p,i)=>{const q=P[i%7];p.x=q[0];p.z=posed+q[1];p.to=null;p.there=0;p.hide=!!solo;p.at0=[p.x,p.z];p.a=0;p.d=undefined;p.v=0;p.go=false});folk=folk.filter(p=>!p.way&&Math.hypot(p.x,p.z-posed)>2.6||p.way&&Math.min(...p.way.map(w=>Math.hypot(w[0],w[1]-posed)))>3.2);this.stamp='pose'},
 // a picture for a scene: where the captain, those who came and a few of the townsfolk stand. at, spots: [x, z, which way]; guests: [who, x, z, which way]
 scene(o){this.pose(0,o.far);eye={i:null,z:o.z||.6,fresh:1,up:o.up,sc:1};H.babe=!!(o.babe&&o.babe.on===-1);[H.x,H.z,H.a]=o.at;party.forEach((p,i)=>{const q=(o.spots||[])[i];p.hide=!q;if(!q)return;[p.x,p.z,p.a]=q;p.at0=[p.x,p.z];p.d=undefined});const out=folk.filter(f=>f.kin);folk=folk.filter(f=>!f.kin);(o.guests||[]).forEach(([k,x,z,a])=>{let f=folk.find(f=>f.k===k&&!f.seat);if(!f){const c=cast.find(c=>c[0]===k);if(!c)return;f={o:c[3],k,s:1,run:0,...(c[1].cast.ill?{ill:c[1].cast,still:c[1].cast.ill!=='name'}:{})};folk.push(f)}Object.assign(f,{seat:1,way:null,x,z,a,a0:a,v:0,ox:0,oz:0,d:undefined})});if(o.empty)folk=[]},
 fit(t,b){if(eye)eye.fit=[t,b]},
 // the opening: who the eye rests on (nobody: the captain), and calling somebody in
 look(i,z){eye={i,z}},
 come(i){const p=party[i];if(!p||!p.hide)return;p.hide=false;p.to=p.at0;p.there=0;p.x=p.to[0]*.5+.2;p.z=posed+3.9;p.a=Math.PI;p.d=undefined},
 leave(){on=false;held=false;stop();el.hidden=true;document.body.classList.remove('walk')},
 // for tests
 warp(x,z){H.x=x;H.z=z;H.path=null;trail=[[x,z,walked]]},folk:()=>folk,party:()=>party};
}
