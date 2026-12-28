// What an illness looks like: the colours it leaves in a person, the straw and the frost that cling to them, and what sits or floats above their heads. The rules are in ills.js.
// Every picture lies in a square of 72 with the feet at the usual line, thirteen dots from the bottom, like the people themselves; how high it hangs is said when it is drawn (up, in dots).
window.ILL=(()=>{
const P={k:'#08070d',d:'#1f2131',b:'#3a4164',r:'#6a75a6',w:'#f6ecc8',g:'#a9a4ae',G:'#6f6a78',o:'#6a6474',s:'#f0d27a',S:'#b98a3c',T:'#7c5a28',i:'#f4fbff',I:'#a9d4ee',B:'#5fa0d8',z:'#dff1ff',n:'#101a2e',h:'#e6e2ec'};
const ART={
 crow:['....rrr.......','...rdddk......','..kwdddk......','GgkkdddkkK....','..gkdddbbk....','...kddbbbbk...','...kddbbrbbk..','...kkddbbbbkk.','....kkdddbkddk','.....kkkkk.kkk','.....o..o.....'],
 crow2:['.....rrr......','.....kdddr....','.....kdddwk...','....kkdddkkgG.','....kbbdddkg..','...kbbbbddk...','..kbbrbbddk...','.kkbbbbddkk...','kddkbdddkk....','kkk.kkkkk.....','.....o..o.....'],
 // in the air: wings up, wings down
 fly:['..kk..........kk..','..kbk........kbk..','..kbbk......kbbk..','...kbbk.kkkkbbbk..','...kbbbkdddkbbk...','....kbbdddddbk....','GgkkkkdddddddkkK..','..gkwdddddddddkddk','...kkkkddddkkk.kkk','......kkkk........'],
 fly2:['..................','........kkkk......','GgkkkkkdddddkkkK..','..gkwdddddddddkddk','...kkkkbddddkkkkkk','....kbbbddbbbk....','...kbbbk.kbbbbk...','..kbbbk...kbbbk...','..kbbk.....kbbk...','..kkk.......kkk...'],
 zz:['.......nnnnnn','.......niiiin','nnnnnnnnnniin','niiiiin.niin.','nnnniinniinnn','..niinnniiiin','.niinn.nnnnnn','niinnnn......','niiiiin......','nnnnnnn......'],
 zz2:['........nnnnn.','........niiin.','.nnnnnn.nniin.','.niiiinnniinn.','.nnniin.niiin.','..niinn.nnnnn.','.niinnn.......','.niiiin.......','.nnnnnn.......'],
 wave:['..nnnn....nnnn..','.nBBBBn..nBBBBn.','nBzzBBBnnBzzBBBn','nBn.nBBBBBn.nBBn','.n...nBBBn...nn.','......nnn.......'],
 wave2:['.nnn....nnnn....','nBBBn..nBBBBn.nn','nzBBBnnBzzBBBnBn','.nnBBBBBn.nBBBzn','...nBBBn...nBBn.','....nnn.....nn..'],
 dots:['.nn..nn..nn.','nhhnnhhnnhhn','nhhnnhhnnhhn','.nn..nn..nn.'],
 dots2:['.nn..nn.....','nhhnnhhn....','nhhnnhhn....','.nn..nn.....']};
const STRAW={collar:['s.S.s.S.s','.sSs.sSs.','..s.S.s..'],cuff:['sS','Ss','.s'],boot:['s.s.S','Ss.sS']},LINE=59;   // the feet stand on this row
const rgb=Object.fromEntries(Object.entries(P).map(([k,h])=>[k,[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))])),ink=c=>rgb[c==='K'?'k':c],num=c=>{const v=ink(c);return v?(0xff000000|v[2]<<16|v[1]<<8|v[0])>>>0:0};
// ---- the little pictures, painted once into a corner of the sheet where nothing else lies
const at={},X0=3744,Y0=2952;let laid=0;const cell=L=>{const o=new ImageData(72,72),d=new Uint32Array(o.data.buffer),w=Math.max(...L.map(l=>l.length)),x0=36-(w>>1),y0=LINE-L.length;L.forEach((l,y)=>[...l].forEach((c,x)=>{const v=num(c);if(v)d[(y0+y)*72+x0+x]=v}));return o};
Object.keys(ART).forEach((k,i)=>at[k]=[X0+i*72,Y0]);
const lay=()=>{if(laid||!window.UP)return at;laid=1;for(const k in ART)UP(cell(ART[k]),...at[k]);return at};
const url=(k,U={})=>U[k]||(U[k]=(()=>{const L=ART[k],c=document.createElement('canvas');c.width=16;c.height=12;const x=c.getContext('2d'),w=Math.max(...L.map(l=>l.length)),x0=(16-w)>>1,y0=(12-L.length)>>1;L.forEach((l,y)=>[...l].forEach((q,i)=>{const v=ink(q);if(v){x.fillStyle=`rgb(${v})`;x.fillRect(x0+i,y0+y,1,1)}}));return c.toDataURL()})()),URLS={};
// ---- where the head is in one frame of one person: dots to the side of the middle, dots above the feet
const TOPS=new Map(),crown=(c,col,row)=>{const k=c.i+c.v+col+','+row;let t=TOPS.get(k);if(t)return t;const A=CASTS.sheet(c);if(!A)return[0,34];t=[0,34];for(let y=0;y<60;y++){let n=0,m=0;for(let x=18;x<54;x++)if(A[(row*72+y)*1872+col*72+x]){n++;m+=x}if(n>2){t=[Math.round(m/n)-36,LINE-y];break}}if(TOPS.size>4000)TOPS.clear();TOPS.set(k,t);return t};
// ---- other colours. zone 0: up to the shins, 1: the middle, 2: shoulders and head
const mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k),lum=(r,g,b)=>.3*r+.59*g+.11*b,cap=v=>v<0?0:v>255?255:v;
const HOW={
 // cold from the boots up
 frost:(c,z)=>{const l=lum(...c);return mix(c,[l*.78+44,l*.92+60,l+86],[.70,.54,.40][z])},
 // stiff and dry, the colour of a field in autumn
 straw:c=>{const l=lum(...c);return mix(c,[l*1.08+30,l*.92+16,l*.55],.42)},
 // going out from the face down, like ink
 name:(c,z)=>{const l=lum(...c)*.8+46;return mix(c,[l,l,l*1.06],[.48,.72,.90][z])},
 // wet with a sea that is not there
 sea:c=>{const l=lum(...c);return mix(c,[l*.55+6,l*.92+22,l*1.02+40],.38)}};
const dye=(k,v,z=1)=>{const c=HOW[k]([v>>16&255,v>>8&255,v&255],z).map(x=>Math.round(cap(x)));return c[0]<<16|c[1]<<8|c[2]};
// a whole sheet: the colours by height, then what clings to them
const paint=(A,c,d,w)=>{const L=[0,1,2].map(iz=>CASTS.lut({...c,iz})),Z=[];for(let y=0;y<72;y++){const h=LINE-y;Z.push(L[h>22?2:h>8?1:0])}
 for(let y=0;y<576;y++){const Q=Z[y%72];for(let x=0;x<w;x++)d[y*w+x]=Q[A[y*1872+x]]}
 if(c.ill!=='straw'&&c.ill!=='frost')return;const put=(L,X,Y,col,row)=>L.forEach((l,y)=>[...l].forEach((q,x)=>{const v=num(q),u=X+x,t=Y+y;if(v&&u>=0&&u<72&&t>=0&&t<72)d[(row*72+t)*w+col*72+u]=v})),body=(col,row,x,y)=>x>=0&&x<72&&y>=0&&y<72&&A[(row*72+y)*1872+col*72+x]>0;
 for(let row=0;row<8;row++)for(let col=0;col<w/72;col++){if(col>21)continue;const[dx,H]=crown(c,col,row),x=36+dx,back=row>2&&row<6;
  if(c.ill==='straw'){if(!back)put(STRAW.collar,x-4,LINE-Math.round(H*.52),col,row);if(col<14){put(STRAW.boot,34,LINE-2,col,row);for(const s of[-1,1]){const cy=LINE-Math.round(H*.30);let u=x+s*4;while(Math.abs(u-x)<13&&body(col,row,u+s,cy))u+=s;put(STRAW.cuff,s<0?u-1:u,cy,col,row)}}}
  else for(const[u,v,q]of[[-5,2,'i'],[-2,0,'i'],[2,0,'I'],[5,2,'i'],[-7,15,'i'],[-5,14,'I'],[7,15,'i']]){const X=x+u,Y=LINE-H+v;if(body(col,row,X,Y+1)||body(col,row,X,Y))put([q+q,q+q],X,Y,col,row)}}};
// what hangs over somebody who is ill, standing or walking. e: the entry of the person themselves; c: their cast; which of it: a number that is theirs alone
const over=(e,c,col,row,T,i=0,o={})=>{lay();const k=c.ill,[dx,H]=crown(c,col,row),s=e.s,sh=e.f?-dx:dx,b={x:e.x+sh/23*s,z:e.z+.02,s},q=(T*1.6+i*.77)%2<1;
 if(k==='straw')return{...b,c:at[(Math.floor(T*.23+i*2.7)%3?1:0)^(i&1)?'crow':'crow2'],up:H-3};
 if(k==='frost')return{...b,x:b.x+.30*s/.86,c:at[q?'zz':'zz2'],up:H+1+Math.sin(T*1.5+i)*1.2};
 if(k==='sea')return{...b,c:at[q?'wave':'wave2'],up:H+5+Math.sin(T*2.1+i)*.8};
 return{...b,c:at[q?'dots':'dots2'],up:H+5}};
return{ART,at,lay,url:k=>url(k,URLS),crown,dye,paint,over,LINE,ICON:{straw:'crow',frost:'zz',sea:'wave',name:'dots'}}})();
