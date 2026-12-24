// The floors under the hill. A number goes in, a floor comes out, and the same number always gives the same floor: so a floor never has to be saved.
// Letters: # rock  . floor  P pillar  T statue  R rubble  B bones  ~ black water  S stairs down  U stairs up  D a shut door  H the stone chair on the last floor
// Things to do stand apart: {id,k,i,j}: C chest, G narrow gap, O stone door (with a vault behind it), L letters on the wall, A altar, K cage
window.DIG=(seed,f,last=5)=>{let q=(seed*7919+f*104729)>>>0||1;const R=()=>{q=(q+0x6D2B79F5)>>>0;let t=q;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296},ri=(a,b)=>a+Math.floor(R()*(b-a+1)),any=a=>a[Math.floor(R()*a.length)],hit=p=>R()<p,mix=a=>{a=a.slice();for(let i=a.length;i-->1;){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};   // (shuffled by hand: a sort with dice in it may roll them in another order on another machine)
 const W=23,H=25,g=Array.from({length:H},()=>Array(W).fill('#')),at=(i,j)=>(g[j]||'')[i]||'#',set=(i,j,c)=>{if(i>0&&j>0&&i<W-1&&j<H-1)g[j][i]=c};
 // nine places for rooms; one to three stay rock, but never so that a room is cut off
 const N=[...Array(9).keys()],nb=k=>[k%3?k-1:-1,k%3<2?k+1:-1,k-3,k+3].filter(x=>x>=0&&x<9),s0=6+ri(0,2);let use=new Set(N);const whole=u=>{const a=[...u],s=new Set([a[0]]),z=[a[0]];while(z.length)nb(z.pop()).forEach(x=>{if(u.has(x)&&!s.has(x)){s.add(x);z.push(x)}});return s.size===u.size};
 for(let n=f===last?3:ri(1,2),t=0;n&&t<30;t++){const k=any([...use]);if(k===s0)continue;const u=new Set(use);u.delete(k);if(whole(u)){use=u;n--}}
 const room={};use.forEach(k=>{const w=ri(3,5),h=ri(3,5),x=1+(k%3)*7+ri(0,6-w),y=3+Math.floor(k/3)*7+ri(0,5-h);room[k]={k,x,y,w,h,cx:x+(w>>1),cy:y+(h>>1),d:0,n:[]}});
 const E=[],see=new Set([s0]);while(see.size<use.size){const o=[];see.forEach(a=>nb(a).forEach(b=>{if(use.has(b)&&!see.has(b))o.push([a,b])}));const[a,b]=any(o);see.add(b);E.push([a,b])}
 for(let n=ri(1,2),t=0;n&&t<20;t++){const a=any([...use]),b=any(nb(a));if(use.has(b)&&!E.some(e=>e.includes(a)&&e.includes(b))){E.push([a,b]);n--}}
 E.forEach(([a,b])=>{room[a].n.push(b);room[b].n.push(a)});
 const far=(s,only)=>{const d={[s]:0},z=[s];while(z.length){const a=z.shift();room[a].n.forEach(b=>{if(d[b]===undefined){d[b]=d[a]+1;z.push(b)}})}return d},D=far(s0);
 const rs=Object.values(room);rs.forEach(r=>{r.d=D[r.k];for(let j=r.y;j<r.y+r.h;j++)for(let i=r.x;i<r.x+r.w;i++)set(i,j,'.')});
 // corridors: out of one middle, one bend, into the other
 E.forEach(([a,b])=>{const p=room[a],r=room[b];let i=p.cx,j=p.cy;const hor=Math.abs(a-b)===1,mid=hor?ri(Math.min(p.cx,r.cx)+1,Math.max(p.cx,r.cx)-1):ri(Math.min(p.cy,r.cy)+1,Math.max(p.cy,r.cy)-1),go=(x,y)=>{while(i!==x||j!==y){set(i,j,'.');if(i!==x)i+=Math.sign(x-i);else j+=Math.sign(y-j)}set(i,j,'.')};hor?(go(mid,p.cy),go(mid,r.cy)):(go(p.cx,mid),go(r.cx,mid));go(r.cx,r.cy)});
 // the way in: three steps at the foot of the first room. The way down: three wide, in the room that is furthest
 const S0=room[s0],ends=rs.filter(r=>r.k!==s0).sort((a,b)=>b.d-a.d||a.y-b.y||a.k-b.k),S1=ends[0];
 const fits=(i,j,w,h,t='#')=>{for(let y=j;y<j+h;y++)for(let x=i;x<i+w;x++)if(at(x,y)!==t||x<1||y<1||x>W-2||y>H-2)return false;return true};
 let ux=S0.cx,uy=S0.y+S0.h;while(at(ux,uy)!=='#')uy++;g[uy][ux]='U';const start=[ux,uy-1];
 const F={W,H,f,start,feats:[],foes:[],rooms:rs.map(r=>[r.x,r.y,r.w,r.h])},free=new Set(),key=(i,j)=>i+','+j;let id=0;const feat=(k,i,j,o={})=>{F.feats.push({id:f*100+id++,k,i,j,...o});free.add(key(i,j))};
 if(f<last){let sx=S1.x+(S1.w-3>>1),sy=S1.y-1;   // cut into the north wall of the last room
  if(!fits(sx,sy-1,3,2)){for(const r of ends){let ok=0;for(let x=r.x;x+3<=r.x+r.w&&!ok;x++)if(fits(x,r.y-2,3,2)){sx=x;sy=r.y-1;ok=1}if(ok)break}}
  if(!fits(sx,sy-1,3,2)){sy=S1.y+1;for(let i=0;i<3;i++)for(let j=-1;j<2;j++)set(sx+i,sy+j,'.')}
  for(let i=0;i<3;i++)for(let j=0;j<2;j++)g[sy-j][sx+i]='S';F.end=[sx+1,sy+1];F.stair=[sx+1,sy]}
 else F.end=[S1.cx,S1.cy];
 // walls that can hold something: rock with rock behind it and floor in front
 const walls=[];rs.forEach(r=>{for(let i=r.x;i<r.x+r.w;i++){const j=r.y-1;if(at(i,j)==='#'&&at(i,j-1)==='#'&&at(i,j-2)==='#'&&at(i,j+1)==='.'&&at(i-1,j)==='#'&&at(i+1,j)==='#'&&Math.abs(i-(F.stair||[-9])[0])>2)walls.push([i,j,r])}});
 const takeWall=ok=>{const w=walls.filter(ok||(()=>true));if(!w.length)return null;const x=any(w);for(let n=walls.length;n--;)if(Math.abs(walls[n][0]-x[0])<3&&walls[n][1]===x[1])walls.splice(n,1);return x};
 if(hit(.72)){const w=takeWall(([i,j])=>j>4&&fits(i-2,j-4,5,4));if(w){const[i,j]=w;for(let x=-1;x<2;x++)for(let y=2;y<4;y++)g[j-y+1][i+x]='.';g[j][i]='D';feat('O',i,j);feat('C',i,j-2,{v:2})}}
 if(f===last){}else{if(hit(.5)){const w=takeWall();if(w)feat('G',w[0],w[1])}if(hit(.5)){const w=takeWall();if(w)feat('L',w[0],w[1])}}
 // what must stay open: a step in front of everything, and every corridor mouth
 const keep=new Set();[start,F.end].forEach(([i,j])=>{for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)keep.add(key(i+a,j+b))});F.feats.forEach(w=>{keep.add(key(w.i,w.j+1));keep.add(key(w.i,w.j))});
 const inside=(r,m=0)=>{const o=[];for(let j=r.y+m;j<r.y+r.h-m;j++)for(let i=r.x+m;i<r.x+r.w-m;i++)if(at(i,j)==='.'&&!keep.has(key(i,j))&&!free.has(key(i,j)))o.push([i,j]);return o};
 // a thing on the floor may not close a way: everything that could be reached before must still be reached
 const reach=()=>{const s=new Set([key(...start)]),z=[start];while(z.length){const[i,j]=z.pop();[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{const k=key(i+a,j+b),c=at(i+a,j+b);if(!s.has(k)&&'.RB'.includes(c)&&!solid.has(k)){s.add(k);z.push([i+a,j+b])}})}return s},solid=new Set(F.feats.filter(x=>x.k==='C').map(x=>key(x.i,x.j)));
 const block=(i,j)=>{const b=reach().size;solid.add(key(i,j));if(reach().size===b-1)return true;solid.delete(key(i,j));return false};
 if(f===last){const y=S1.y,c=[];for(let i=S1.x;i<S1.x+S1.w;i++)if(at(i,y-1)==='#'&&at(i,y)==='.'&&at(i,y+1)==='.'&&!solid.has(key(i,y)))c.push(i);c.sort((a,b)=>Math.abs(a-S1.cx)-Math.abs(b-S1.cx)||a-b);for(const i of c)if(block(i,y)){g[y][i]='H';F.chair=[i,y];F.end=[i,y+1];for(let a=-1;a<2;a++)for(let b=0;b<2;b++)keep.add(key(i+a,y+1+b));break}}
 const others=rs.filter(r=>r.k!==s0),lone=others.slice().sort((a,b)=>a.n.length-b.n.length||b.d-a.d||a.k-b.k);
 const put=(k,rooms,o)=>{for(const r of rooms){const c=mix(inside(r)).sort((a,b)=>a[1]-b[1]);for(const[i,j]of c.slice(0,6))if(block(i,j)){feat(k,i,j,o);return r}}return null};
 if(f===last)put('C',[S1],{v:3});for(let n=f===last?1:ri(2,3),L=lone.filter(r=>r!==S1);n>0&&L.length;n--)put('C',[L.shift()]);
 if(f>1&&f<last&&hit(.45))put('A',mix(others));
 if((f===2||f===3)&&hit(.36))put('K',lone.filter(r=>r!==S1));
 // pillars in pairs, a statue, bones, rubble, water
 rs.forEach(r=>{if(r.w>=5&&r.h>=4&&hit(.75))for(const[i,j]of[[r.x,r.y+1],[r.x+r.w-1,r.y+1],[r.x,r.y+r.h-1],[r.x+r.w-1,r.y+r.h-1]])if(at(i,j)==='.'&&!keep.has(key(i,j))&&!free.has(key(i,j))&&hit(.8)&&block(i,j))g[j][i]='P';
  if(hit(.22)){const c=any(inside(r,1).length?inside(r,1):[[0,0]]);if(c[0]&&at(...c)==='.'&&block(...c))g[c[1]][c[0]]='T'}
  if(hit(.2+f*.05)){const c=any(inside(r).length?inside(r):[[0,0]]);if(c[0])for(const[a,b]of[[0,0],[1,0],[0,1]])if(hit(.8)&&inside(r).some(([i,j])=>i===c[0]+a&&j===c[1]+b)&&at(c[0]+a,c[1]+b)==='.'&&block(c[0]+a,c[1]+b))g[c[1]+b][c[0]+a]='~'}
  inside(r).forEach(([i,j])=>{if(at(i,j)==='.'&&!solid.has(key(i,j))&&hit(.07))g[j][i]=hit(.5)?'R':'B'})});
 // those who stayed: never in the first room
 const nf=f===last?1:(f>2?2:1)+(hit(f>2?.25:.45)?1:0),H1=mix(others);if(f===last)F.foes.push({id:f*100+90,i:F.end[0],j:F.end[1],n:4,boss:1,k:'dead'});
 for(let n=0;n<nf&&H1.length;n++){const r=H1.shift();if(f===last&&r===S1){n--;continue}const c=inside(r).filter(([i,j])=>at(i,j)!=='P'&&!solid.has(key(i,j)));if(!c.length)continue;const a=any(c),b=any(c);F.foes.push({id:f*100+60+n,i:a[0],j:a[1],to:Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])>1?b:null,n:Math.min(5,2+(f>1)+(f>3)+(hit(.35)?1:0)),k:f<4&&hit(.3)?'bandit':'dead'})}
 F.g=g.map(r=>r.join(''));F.solid=solid;
 // how long the way is from the stairs up to the stairs down, in cells
 const steps=(a,b)=>{const d=new Map([[key(...a),0]]),z=[a];while(z.length){const[i,j]=z.shift(),n=d.get(key(i,j));if(i===b[0]&&j===b[1])return n;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([x,y])=>{const k=key(i+x,j+y);if(!d.has(k)&&'.RB'.includes(at(i+x,j+y))&&!solid.has(k)){d.set(k,n+1);z.push([i+x,j+y])}})}return-1};F.len=steps(start,F.end);F.size=reach().size;return F};
