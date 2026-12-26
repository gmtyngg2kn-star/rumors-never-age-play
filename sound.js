/* Every sound of the game. The band and the noises lie in tones.js, made from numbers by tools/sound; the tunes are written here and played live,
   so a town never sounds quite the same twice. One old tune runs through all of it: five, one, two, three (a d e f), as a rumour does, in other clothes in every place.
   Without a touch of the finger a browser may not make a sound: until then only what is wanted is noted down. Under #still nothing sounds. */
window.SND=(()=>{
const QUIET=/still/.test(location.hash)&&!/sound/.test(location.hash),R=Math.random,pick=a=>a[R()*a.length|0],cl=(x,a,b)=>x<a?a:x>b?b:x;
let C=null,B={},LP={},ready=0,out,mus,muf,eff,air,rev,revE,jin,vm=.75,ve=.75,off=0,want=null,now=null,log=null;
/* ---------- the band ---------- */
const Z={},IN={ // g: how loud, a: rise, r: fall, p: where it stands, w: how much hall, s: bowed or blown (it holds)
 lute:{z:[38,44,50,55,60,65,70,75],g:.62,a:.002,r:.35,p:-.22,w:.20,ring:2.2},dulc:{z:[55,62,69,76],g:.40,a:.002,r:.5,p:.30,w:.34,ring:2.1},
 reco:{z:[62,67,72,77],g:.40,a:.03,r:.12,p:.12,w:.32,s:1,leg:.11},viol:{z:[38,45,52,59,66],g:.30,a:.38,r:.55,p:-.1,w:.38,s:1},voic:{z:[45,52,59,66],g:.30,a:.7,r:.9,p:0,w:.55,s:1},
 horn:{z:[43,50,57],g:.42,a:.03,r:.22,p:.2,w:.42,s:1,leg:.14},reed:{z:[60,67,74],g:.27,a:.03,r:.10,p:.16,w:.24,s:1,leg:.08},
 bell:{z:[50,74],g:.42,a:.001,r:1.,p:.1,w:.5,ring:4.4},spic:{of:'viol',z:[38,45,52,59,66],g:.42,a:.012,r:.07,p:-.14,w:.26,s:1,skip:.35},
 drum:{g:.8,a:.001,r:.1,p:0,w:.22}},DR={L:'dr_low',M:'dr_mid',t:'dr_tek',s:'dr_shake',j:'dr_jing'};
/* ---------- notes ---------- */
const PC={c:0,d:2,e:4,f:5,g:7,a:9,b:11},num=s=>{const m=/^([a-g])(#|b)?(\d)$/.exec(s);return PC[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+12*(+m[3]+1)},
 chord=s=>{const m=/^([A-G])(#|b)?(m|5|s)?$/.exec(s),r=(PC[m[1].toLowerCase()]+(m[2]==='#'?1:m[2]==='b'?-1:0)+12)%12;return{r,t:(m[3]==='m'?[0,3,7]:m[3]==='5'?[0,7]:m[3]==='s'?[0,5,7]:[0,4,7]).map(x=>(r+x)%12)}},
 line=s=>s.split('|').map(b=>b.trim().split(/\s+/).map(t=>{const[n,l]=t.split(':');return[n==='_'?null:num(n),+l||1]}));
const near=(pcs,m)=>{let b=m;for(let d=0;d<7;d++){if(pcs.includes((m+d)%12)){b=m+d;break}if(pcs.includes((m-d+120)%12)){b=m-d;break}}return b},ladder=(c,lo,n)=>{const o=[];let m=lo;while(m%12!==c.r)m++;for(;o.length<n;m++)if(c.t.includes(m%12))o.push(m);return o};
/* ---------- the tunes. u: eighths in a bar, q: eighths in a minute. ch: harmony, a bar each ("C,D" halves it). m: the melody ---------- */
const P={
 title:{g:2.04,u:6,q:140,sc:'dcdefgab',ch:{I:'Dm Dm C G',A:'Dm Dm C G Dm F Am Dm',B:'F C Bb Am Dm Bb Am Dm'},
  m:{A:'a4:2 d5:3 e5:1|f5:3 e5:1 d5:2|e5:4 c5:2|d5:3 b4:1 g4:2|a4:2 d5:3 e5:1|f5:3 g5:1 a5:2|e5:3 g5:1 e5:2|d5:6',B:'a5:3 g5:1 f5:2|g5:3 f5:1 e5:2|f5:3 d5:1 bb4:2|c5:2 e5:4|a4:2 d5:3 e5:1|f5:3 e5:1 d5:2|c5:2 e5:3 c5:1|d5:6'},
  arp:[[0,2,3,4,3,2],[0,2,4,5,4,2],[0,3,2,4,3,2]],f:[['I',{arp:.8}],['A',{lead:'lute',arp:.45,pad:.5}],['A',{lead:'reco',arp:.6,pad:.8}],['B',{lead:'reco',arp:.6,pad:.9,cho:.6}],['A',{lead:'viol',o:-12,arp:.7,cho:.8,duo:'reco'}],['I',{arp:.7,pad:.6}]],rest:[5,9]},
 home:{lv:1.15,g:2.00,u:6,q:172,ch:{I:'Dm C G Dm',A:'Dm Dm C G Dm F Am Dm',B:'F C Bb Am Dm Bb Am Dm',J:'Bb C Dm Dm Bb C Am Am'},
  m:{A:'a4:2 d5:3 e5:1|f5:3 e5:1 d5:2|e5:4 c5:2|d5:3 b4:1 g4:2|a4:2 d5:3 e5:1|f5:3 g5:1 a5:2|e5:3 g5:1 e5:2|d5:6',B:'a5:3 g5:1 f5:2|g5:3 f5:1 e5:2|f5:3 d5:1 bb4:2|c5:2 e5:4|a4:2 d5:3 e5:1|f5:3 e5:1 d5:2|c5:2 e5:3 c5:1|d5:6',J:'d5:2 f5:4|e5:2 g5:4|a5:5 g5:1|f5:6|d5:2 f5:4|e5:2 c5:4|e5:3 d5:1 c5:2|a4:6'},
  arp:[[0,2,3,4,3,2],[0,3,2,4,2,3],[0,2,4,3,4,2]],dr:['M...t.','M.....','M...tt'],f:[['I',{arp:.9}],['A',{lead:['lute','dulc'],arp:.5,low:.5}],['A',{lead:'reco',arp:.8,pad:.5,dr:.35}],['B',{lead:'reco',arp:.8,pad:.7,dr:.4}],['J',{lead:'dulc',arp:.7,pad:.6}],['A',{lead:'reco',duo:'lute',arp:.7,pad:.7,dr:.4}],['I',{arp:.6}]],rest:[14,26]},
 port:{lv:1.45,g:1.62,u:6,q:246,ch:{I:'G G F G',A:'G F G C G F C,D G',B:'C G F C G Em F,D G'},
  m:{A:'g4:2 a4:1 b4:2 d5:1|c5:2 a4:1 f4:3|g4:2 a4:1 b4:2 d5:1|e5:3 c5:3|d5:2 e5:1 d5:2 b4:1|c5:2 a4:1 f4:2 a4:1|g4:2 e4:1 f#4:2 a4:1|g4:6',B:'e5:3 g5:3|d5:2 b4:1 g4:3|f5:3 a5:3|g5:2 e5:1 c5:3|d5:2 e5:1 d5:2 b4:1|g4:2 b4:1 e5:3|c5:2 a4:1 a4:2 f#4:1|g4:6'},
  arp:[[0,-1,3,1,-1,3],[0,3,4,1,3,4],[0,-1,4,2,-1,3]],dr:['M.st.s','M.sM.s','M.st.t'],f:[['I',{arp:.9,dr:.4}],['A',{lead:'reed',arp:.8,dr:.5,low:.5}],['A',{lead:'reed',arp:.8,dr:.6,duo:'dulc',low:.5}],['B',{lead:'reco',arp:.8,dr:.6,low:.6,pad:.4}],['A',{lead:['dulc','lute'],arp:.6,dr:.4}],['B',{lead:'reed',duo:'reco',arp:.8,dr:.6,low:.6,pad:.4}],['A',{lead:'reed',arp:.8,dr:.6,low:.5}],['I',{arp:.7,dr:.3}]],rest:[14,26]},
 farm:{lv:0.85,g:2.19,u:8,q:146,ch:{I:'F Bb F C',A:'F Dm Bb C F Dm Bb,C F',B:'Bb F Gm C Bb Am Gm,C F'},
  m:{A:'c5:2 f5:3 g5:1 a5:2|f5:3 g5:1 d5:4|f5:2 d5:2 bb4:4|c5:2 d5:1 e5:1 g5:4|c5:2 f5:3 g5:1 a5:2|a5:3 g5:1 f5:4|d5:2 f5:2 g5:2 e5:2|f5:8',B:'d5:3 f5:1 bb5:4|a5:3 g5:1 f5:4|g5:3 a5:1 bb5:2 g5:2|g5:6 e5:2|f5:3 d5:1 bb4:4|c5:2 e5:2 a5:4|bb5:2 g5:2 g5:2 e5:2|f5:8'},
  arp:[[0,2,3,4,5,4,3,2],[0,-1,3,4,-1,5,4,3],[0,2,4,3,5,3,4,2]],ai:'dulc',f:[['I',{arp:.7}],['A',{lead:'reco',arp:.6,low:.5}],['A',{lead:'lute',arp:.4,pad:.6,low:.4}],['B',{lead:'reco',arp:.6,pad:.7,low:.5}],['A',{lead:'reco',duo:'reco',arp:.6,pad:.7,low:.5}],['I',{arp:.6,pad:.4}]],rest:[16,28]},
 north:{lv:1.5,g:2.51,u:8,q:118,ch:{I:'Em C Em D',A:'Em Em C D Em G Am Em',B:'C G Am Bm C D Bm Em'},
  m:{A:'b4:4 e5:4|f#5:2 g5:6|g5:2 e5:2 c5:4|d5:2 e5:1 f#5:1 a4:4|b4:4 e5:4|f#5:2 g5:2 b5:4|a5:3 g5:1 e5:4|e5:8',B:'g5:6 e5:2|d5:8|c5:4 e5:4|d5:4 f#5:4|g5:4 e5:4|f#5:4 a5:4|f#5:4 d5:4|e5:8'},
  arp:[[0,-1,2,-1,3,-1,2,-1],[0,-1,-1,3,-1,4,-1,-1],[0,-1,3,-1,-1,4,-1,2]],f:[['I',{cho:.8,toll:.5}],['A',{lead:'bell',cho:.8,arp:.4}],['B',{lead:'dulc',cho:.9,arp:.6}],['A',{lead:'reco',cho:.6,arp:.5,pad:.5}],['B',{lead:'bell',cho:1,pad:.5,arp:.4}],['I',{cho:.7,toll:.5}]],rest:[14,24]},
 castle:{g:2.04,u:8,q:134,ch:{I:'Gm Eb F D',A:'Gm Eb F D Gm Cm Gm,D Gm',B:'Bb F Gm D Eb Bb Cm,D Gm'},
  m:{A:'d5:4 g5:3 a5:1|bb5:4 bb5:1 g5:3|a5:4 f5:2 c5:2|d5:4 f#5:4|g5:3 a5:1 bb5:4|c6:4 g5:2 eb5:2|g5:3 bb5:1 a5:2 f#5:2|g5:8',B:'f5:4 d5:2 f5:2|c5:4 f5:4|d5:3 g5:1 bb5:4|a5:8|g5:4 bb5:4|f5:4 d5:4|eb5:3 c5:1 d5:2 f#5:2|g5:8'},
  arp:[[0,-1,2,3,4,-1,3,2],[0,2,3,4,-1,4,3,2]],dr:['L...M.t.','L...M...','L...M.tt'],f:[['I',{pad:1,dr:.4,arp:.5}],['A',{lead:'viol',o:-12,arp:.7,dr:.35,low:.5}],['A',{lead:'reco',arp:.6,pad:.9,dr:.5,low:.5}],['B',{lead:'horn',o:-12,pad:.8,arp:.6,dr:.5}],['A',{lead:'reco',duo:'viol',arp:.6,pad:.7,dr:.5,low:.6}],['I',{pad:.8,arp:.6,dr:.3}]],rest:[14,24]},
 inn:{lv:1.5,g:1.74,u:6,q:262,ch:{I:'Am G Am Am',A:'Am G F C Am G F,G Am',B:'C G Am Em F C Dm,E Am'},
  m:{A:'e5:2 a4:1 c5:2 e5:1|d5:2 b4:1 g4:3|c5:2 a4:1 f4:2 a4:1|g4:2 c5:1 e5:3|e5:2 a4:1 c5:2 e5:1|g5:2 e5:1 d5:3|c5:2 a4:1 b4:2 d5:1|a4:6',B:'e5:2 g5:1 e5:2 c5:1|d5:2 e5:1 d5:2 b4:1|c5:2 d5:1 c5:2 a4:1|b4:3 g4:3|a4:2 c5:1 f5:3|e5:2 d5:1 c5:3|d5:2 f5:1 e5:2 g#4:1|a4:6'},
  arp:[[0,-1,3,2,-1,3],[0,3,4,2,3,4],[0,-1,3,1,3,4]],dr:['M.tM.t','M.tM.s','M.tMtt'],f:[['I',{arp:.8,dr:.3}],['A',{lead:'lute',arp:.5,dr:.4}],['A',{lead:'reed',arp:.8,dr:.5,low:.5}],['B',{lead:'reed',duo:'lute',arp:.7,dr:.5,low:.5}],['A',{lead:'dulc',arp:.7,dr:.4}],['B',{lead:'reco',arp:.8,dr:.5,low:.5}],['A',{lead:'reed',duo:'dulc',arp:.8,dr:.6,low:.6}]],rest:[10,18]},
 map:{lv:1.4,g:1.86,u:8,q:204,ch:{I:'Dm Dm Bb C',A:'Dm C Bb F Dm C Bb,C Dm',B:'F C Gm Dm Bb C Am Dm',J:'Dm F C G Dm F C C'},
  m:{A:'a4:2 d5:3 e5:1 f5:2|e5:3 d5:1 c5:4|d5:2 f5:3 e5:1 d5:2|a4:2 c5:6|a4:2 d5:3 e5:1 f5:2|g5:3 f5:1 e5:4|f5:2 d5:2 e5:2 c5:2|d5:8',B:'a5:4 g5:2 f5:2|g5:4 e5:2 c5:2|bb4:2 d5:2 g5:4|f5:6 e5:1 d5:1|f5:4 d5:2 bb4:2|e5:4 g5:4|e5:3 d5:1 c5:2 e5:2|d5:8'},
  arp:[[0,2,3,2,4,2,3,2],[0,-1,3,2,4,-1,3,2],[0,2,4,2,3,2,4,3]],dr:['M..sM.s.','M.s.M.ts','M..sM..s'],f:[['I',{arp:.9,dr:.5}],['A',{lead:'@',arp:.7,dr:.5,low:.5}],['J',{arp:.9,dr:.5,pad:.5}],['B',{lead:'@',arp:.7,dr:.6,pad:.6,low:.5}],['I',{arp:.8,dr:.4}],['A',{lead:'@',duo:'lute',arp:.7,dr:.6,pad:.6,low:.5}],['J',{arp:.7,dr:.3}]],rest:[12,24]},
 ready:{g:2.11,u:8,q:138,ch:{A:'D5 D5 Bb D5 D5 Gm A A'},m:{A:'_:8|a4:3 d5:5|_:8|e5:2 f5:6|_:8|_:8|e5:3 c#5:5|_:8'},arp:[[0,-1,-1,2,-1,-1,1,-1]],dr:['L.......','L.....L.','L...t...'],f:[['A',{pad:.8,dr:.8,arp:.4}],['A',{lead:'horn',o:-12,v:.5,pad:.9,dr:.9,arp:.5}]],rest:[0,0]},
 fight:{lv:1.5,g:1.51,u:8,q:290,ch:{I:'Dm Dm Bb A',A:'Dm Dm Bb C Gm Dm A Dm',B:'Bb F Gm A Dm C Bb,A Dm'},
  m:{A:'a4:3 d5:5|e5:3 f5:5|f5:3 d5:3 bb4:2|c5:3 e5:5|d5:3 g5:5|f5:3 d5:5|e5:3 c#5:3 a4:2|d5:8',B:'d5:3 f5:3 bb5:2|a5:3 f5:5|g5:3 bb5:3 g5:2|a5:3 e5:5|f5:3 e5:3 d5:2|e5:3 c5:5|d5:3 bb4:1 c#5:3 e5:1|d5:8'},
  ost:[[0,0,1,0,2,0,1,0],[0,0,2,0,1,0,2,1]],dr:['L.tM.tMt','L.tM.tL.','L.tMt.MM'],f:[['I',{ost:.8,dr:.9}],['A',{lead:'horn',o:-12,ost:.8,dr:1,low:.6}],['A',{lead:'horn',o:-12,ost:.8,dr:1,pad:.7,low:.6,duo:'viol'}],['B',{lead:'viol',o:-12,ost:.7,dr:1,cho:.7,low:.6}],['I',{ost:.9,dr:.7}],['B',{lead:'horn',o:-12,duo:'reco',ost:.8,dr:1,cho:.8,low:.7}]],rest:[0,0]},
 boss:{lv:1.4,g:1.43,u:8,q:302,ch:{I:'Dm Eb Dm Eb',A:'Dm Dm Eb Dm Gm Eb A Dm',B:'Bb Gm Eb A Dm Eb A A'},
  m:{A:'d5:8|f5:6 e5:2|eb5:5 g5:3|d5:8|g5:6 f5:2|eb5:4 g5:4|e5:4 c#5:4|d5:8',B:'f5:5 d5:3|g5:5 bb4:3|bb4:3 eb5:3 g5:2|e5:8|a4:3 d5:3 f5:2|g5:3 eb5:5|e5:5 c#5:3|a4:8'},
  ost:[[0,0,0,1,0,0,2,1],[0,0,0,2,0,0,1,2]],dr:['L..L..MM','L.tL.tMM','L..Lt.Mt'],f:[['I',{ost:.9,dr:1,toll:.8}],['A',{lead:'voic',o:-12,ost:.9,dr:1,low:.8,pad:.5}],['B',{lead:'horn',o:-12,ost:.8,dr:1,cho:.8,low:.7}],['A',{lead:'voic',duo:'horn',o:-12,ost:.9,dr:1,low:.8,toll:.6}]],rest:[0,0]},
 // the old tune once more, as slowly as somebody walks who does not have to run, with a bell under it
 knight:{lv:1.45,g:1.55,u:8,q:228,ch:{I:'D5 D5 Eb D5',A:'Dm Dm Bb A Gm Dm Eb A',B:'Bb C Dm Dm Gm Eb A A'},
  m:{A:'a4:4 d5:3 e5:1|f5:6 e5:2|d5:4 bb4:4|c#5:8|bb4:4 d5:3 g5:1|f5:6 d5:2|eb5:4 g5:4|a5:8',B:'f5:6 d5:2|e5:6 c5:2|d5:4 a4:4|f5:8|g5:6 bb5:2|g5:4 eb5:4|e5:4 c#5:4|a4:8'},
  ost:[[0,0,1,0,0,2,1,0],[0,0,0,1,0,0,2,0]],dr:['L...L.M.','L..LL.M.','L.L.L.Mt'],f:[['I',{ost:.8,dr:.9,toll:1}],['A',{lead:'voic',o:-12,ost:.8,dr:.9,low:.8,pad:.6,toll:.6}],['A',{lead:'horn',o:-12,duo:'voic',ost:.8,dr:1,low:.8,cho:.7,toll:.5}],['B',{lead:'viol',o:-12,ost:.8,dr:1,cho:.9,low:.8}],['I',{ost:.7,dr:.6,toll:1}],['B',{lead:'horn',o:-12,duo:'viol',ost:.8,dr:1,cho:.9,low:.8,toll:.5}]],rest:[0,0]},
 /* the tomb of five hands: one long note, held as long as it can be, and somebody further in who answers */
 tomb:{lv:1.1,g:2.05,u:6,q:98,ch:{I:'D5 Bb D5 A5',A:'Dm Dm Bb Dm Gm Dm Am Dm',B:'F C Gm Dm Bb F Am A'},
  m:{A:'a4:6|_:2 a4:2 d5:2|d5:4 c5:2|a4:6|bb4:4 a4:2|f4:4 d4:2|e4:3 g4:1 e4:2|d4:6',B:'a4:2 c5:4|g4:6|bb4:2 d5:4|a4:6|d5:4 f5:2|c5:6|e5:3 d5:1 c5:2|c#5:6'},
  arp:[[0,-1,-1,3,-1,-1],[0,-1,2,-1,-1,4],[-1,0,-1,-1,3,-1]],ai:'dulc',f:[['I',{arp:.6,toll:.55}],['A',{lead:'voic',arp:.45,low:.4}],['A',{lead:'reco',v:.62,arp:.5,cho:.5,low:.4}],['I',{arp:.5,cho:.5,toll:.5}],['B',{lead:'viol',o:-12,arp:.5,cho:.55,low:.45}],['A',{lead:'reco',v:.5,duo:'viol',arp:.4,cho:.5,toll:.4}]],rest:[7,14]},
 camp:{g:2.24,u:6,q:122,ch:{A:'Dm Am Bb F Gm Dm Am Dm',B:'Bb F C Dm Bb F Am Dm'},m:{A:'_:6|a4:2 c5:4|d5:3 f5:3|c5:6|_:2 bb4:2 d5:2|a4:6|c5:3 b4:1 a4:2|d5:6',B:'f5:4 d5:2|c5:6|e5:4 g5:2|f5:3 e5:1 d5:2|d5:4 f5:2|a4:6|c5:2 e5:4|d5:6'},arp:[[0,2,3,4,3,2],[0,-1,2,3,4,3],[0,2,4,-1,3,2]],f:[['A',{lead:'lute',arp:.6}],['B',{lead:'reco',v:.6,arp:.6,pad:.4}],['A',{lead:'lute',arp:.6,pad:.3}]],rest:[9,16]},
 end:{g:2.51,u:6,q:116,ch:{I:'Dm C G Dm',A:'Dm Dm C G Dm F Am Dm',B:'F C Bb Am Dm Bb Am Dm'},m:{},arp:[[0,2,3,4,3,2],[0,-1,3,4,3,2]],f:[['I',{arp:.7}],['A',{lead:'lute',arp:.5}],['A',{lead:'viol',o:-12,arp:.6}],['B',{lead:'lute',arp:.5,pad:.7,cho:.6}],['A',{lead:'reco',v:.8,arp:.6,pad:.8,cho:.7}],['I',{arp:.6,cho:.5}]],rest:[6,10]},
 grief:{g:2.11,u:6,q:104,ch:{A:'Dm Bb Gm Am Dm Bb Am Dm'},m:{A:'a4:6|f5:4 d5:2|bb4:4 d5:2|c5:4 a4:2|a4:2 d5:4|f5:3 e5:1 d5:2|c5:2 e5:4|d5:6'},arp:[[0,-1,2,-1,3,-1]],f:[['A',{lead:'viol',o:-12,arp:.5}],['A',{lead:'reco',v:.7,arp:.5,cho:.6}]],rest:[6,12]},
 story:{g:2.37,u:8,q:112,ch:{A:'D5 Dm Bb Gm D5 Bb C A',B:'Dm F C G Bb Gm A A'},m:{A:'_:8|_:4 a4:4|d5:3 e5:1 f5:4|d5:8|_:8|f5:4 d5:4|e5:4 c5:4|c#5:8',B:'a4:2 d5:3 e5:1 f5:2|a5:6 g5:2|e5:4 g5:4|d5:3 b4:5|d5:4 f5:4|g5:4 d5:4|e5:8|c#5:8'},arp:[[0,-1,2,-1,3,-1,2,-1]],dr:['L.......','L......L'],f:[['A',{cho:.7,pad:.7,toll:.6}],['A',{lead:'reco',v:.6,cho:.8,pad:.7,dr:.5}],['B',{lead:'viol',o:-12,cho:.8,arp:.5,dr:.6,toll:.5}]],rest:[2,3]}};
P.end.m={A:P.title.m.A,B:P.title.m.B};
/* short pieces: [instrument, first eighth, notes, loudness] */
const J={win:{q:300,l:15,n:[['horn',0,'a3:2 d4:2 e4:2 f#4:8',.9],['dulc',0,'a4:2 d5:2 e5:2 f#5:4 a5:4',.8],['lute',6,'d3:8',1],['lute',6,'a3:8',.8],['viol',6,'d4:8',.7],['viol',6,'a3:8',.7],['drum',0,'L',.7],['drum',6,'L',1],['drum',6,'j',.7]]},
 lose:{q:150,l:14,n:[['viol',0,'f4:3 e4:1 d4:2 c4:2 a3:6',.9],['viol',0,'d3:4 bb2:4 d3:6',.8],['voic',4,'f3:4 d3:6',.6],['drum',0,'L',.8],['drum',8,'L',.6]]},
 relic:{q:360,l:14,n:[['dulc',0,'d5:1 f5:1 a5:1 c6:1 e6:6',.7],['dulc',1,'a4:1 d5:1 e5:1 a5:7',.5],['voic',2,'d4:10',.6],['voic',2,'a3:10',.6],['bell',4,'d5:8',.4]]},
 child:{q:210,l:12,n:[['reco',0,'c5:1 f5:2 g5:1 a5:6',.7],['lute',1,'f3:1 c4:1 f4:1 a4:1 c5:4',.7],['viol',3,'f3:7',.5],['viol',3,'c4:7',.5]]},
 city:{q:200,l:13,n:[['horn',0,'a3:2 d4:3 e4:1 f4:5',.8],['bell',0,'d4:8',.5],['viol',2,'d3:10',.6],['viol',2,'a3:10',.6],['lute',6,'d3:1 a3:1 d4:1 f4:1 a4:3',.7]]},
 up:{q:420,l:8,n:[['dulc',0,'d5:1 a5:1 d6:5',.6],['lute',2,'d4:4',.5]]},
 birth:{q:170,l:16,n:[['lute',0,'a4:2 d5:3 e5:1 f5:3 e5:1 d5:5',.9],['lute',2,'d3:1 a3:1 d4:2 a3:2 d3:1 a3:1 d4:4',.55],['viol',6,'d3:8',.5],['viol',6,'a3:8',.5]]},
 bond:{q:260,l:10,n:[['lute',0,'f4:1 a4:1 c5:1 e5:1 d5:5',.8],['reco',3,'e5:1 f5:6',.5]]},
 dark:{q:150,l:10,n:[['voic',0,'d3:8',.8],['voic',0,'eb3:8',.6],['viol',0,'a2:8',.7],['bell',0,'d3:8',.5],['drum',0,'L',.9],['drum',2,'L',.6]]}};
/* what is heard in a place: the tune, the air (how much of each), how large the room is */
const AIR={town:'a_town',water:'a_water',wind:'a_wind',field:'a_field',night:'a_night',sea:'a_sea',fire:'a_fire',deep:'a_deep',inn:'a_inn'};
/* ---------- machinery ---------- */
const G=(v,to)=>{const g=C.createGain();g.gain.value=v;to&&g.connect(to);return g},ramp=(p,v,s,t)=>{t=t||C.currentTime;p.cancelScheduledValues(t);p.setValueAtTime(p.value,t);p.linearRampToValueAtTime(v,t+s)};
function hall(sr,len){const n=sr*len|0,b=C.createBuffer(2,n,sr);for(let c=0;c<2;c++){const d=b.getChannelData(c);let l=0,h=0;for(let i=0;i<n;i++){const t=i/sr,k=.62*Math.exp(-t*2.1)+.045,e=Math.exp(-6.9*t/len)*(t<.012?t/.012*.4:1);l+=k*((R()*2-1)-l);h+=.02*(l-h);d[i]=(l-h)*e}
  for(const[a,g]of[[.011+.004*c,.5],[.019+.003*c,.42],[.031-.005*c,.36],[.047+.006*c,.26]])d[a*sr|0]+=g*(c?-1:1)}return b}
function wires(){out=C.createDynamicsCompressor();out.threshold.value=-9;out.knee.value=8;out.ratio.value=10;out.attack.value=.004;out.release.value=.22;{const w=C.createWaveShaper(),c=new Float32Array(2049);for(let i=0;i<2049;i++){const x=(i-1024)/1024*1.25,y=Math.abs(x);c[i]=Math.sign(x)*(y<.8?y:.8+.18*Math.tanh((y-.8)/.18))}w.curve=c;out.connect(G(.8,w));w.connect(C.destination)}   // x/1.25 at the door: loud things bend, they do not break
 
 mus=G(vm,out);muf=C.createBiquadFilter();muf.type='lowpass';muf.frequency.value=16000;muf.Q.value=.3;{const box=C.createBiquadFilter(),air1=C.createBiquadFilter();box.type='peaking';box.frequency.value=360;box.Q.value=.8;box.gain.value=-2;air1.type='highshelf';air1.frequency.value=2600;air1.gain.value=4;muf.connect(box);box.connect(air1);air1.connect(mus)}jin=G(1,mus);eff=G(ve,out);air=G(ve,out);
 rev=C.createConvolver();rev.buffer=hall(C.sampleRate,2.7);const rg=G(1.15,muf);rev.connect(rg);revE=C.createConvolver();revE.buffer=hall(C.sampleRate,1.9);revE.connect(G(1.1,eff))}
/* one note */
function note(ch,ins,m,at,dur,v,o){const I=IN[ins];o=o||{};let k,rate=1;
 if(ins==='drum')k=DR[m];else{let z=I.z[0];for(const q of I.z)if(Math.abs(q-m)<Math.abs(z-m))z=q;k=(I.of||ins)+z;rate=2**((m-z)/12)}
 const hold=I.s||ins==='drum'?dur:o.ring||Math.max(dur+.25,I.ring);log&&log.push([+at.toFixed(3),ins,m,+hold.toFixed(3),+v.toFixed(2)]);const b=B.band,p=b&&b.at[k];if(!p)return;const s=C.createBufferSource(),g=C.createGain();s.buffer=b.buf;s.playbackRate.value=rate;s.connect(g);g.connect(ch);at=Math.max(at,C.currentTime+.002);
 const sk=o.leg&&I.leg?I.leg:(I.skip||0),a=o.leg?.035:o.a||I.a,L=LP[k];let end;v*=I.g;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(v,at+a);
 if(I.s){const r=o.r||I.r;if(L){s.loop=true;s.loopStart=p[0]+L[0];s.loopEnd=p[0]+L[0]+L[1]}end=at+Math.max(a,dur);g.gain.setValueAtTime(v,end);g.gain.setTargetAtTime(0,end,r/3);end+=r*1.6;s.start(at,p[0]+sk+(o.any&&L?R()*L[1]:0))}
 else{const len=p[1]/rate,ring=Math.min(len-.05,ins==='drum'?len:hold);end=at+ring;if(ring<len-.1){const f=Math.min(I.r,ring*.5);g.gain.setValueAtTime(v,end-f);g.gain.linearRampToValueAtTime(0,end)}s.start(at,p[0],p[1])}
 s.stop(end+.02);s.onended=()=>{g.disconnect()};return s}
/* a place on the stage for each player */
function stage(bus,k){const S={};return n=>{if(S[n])return S[n];const I=IN[n.split('.')[0]],g=C.createGain(),w=G(I.w*(k||bus.k||1),rev);let e=g;if(C.createStereoPanner){const p=C.createStereoPanner();p.pan.value=I.p*(n.includes('.2')?-1:1);g.connect(p);e=p}e.connect(bus.dry);e.connect(w);bus.wet.push(w);return S[n]=g}}
const seat={};
class Tune{
 constructor(name,o){this.n=name;this.d=P[name];this.o=o||{};this.bus={dry:G(0,muf),wet:[],k:this.d.g||1};this.st=stage(this.bus);{const q=seat[name];this.i=q&&Date.now()-q.t<9e5?q.i:0}this.b=0;this.k=0;this.t=C.currentTime+(o&&o.wait||.25);this.e=60/this.d.q*(this.o.slow||1);this.v=null;this.over=0;this.turn=0;this.g=this.d.g||1;ramp(this.bus.dry.gain,this.g,this.o.in||1.2);this.gate=1;this.sec()}
 sec(){const f=this.d.f[this.i%this.d.f.length];this.s=f[0];this.p={...f[1]};for(const k of['lead','duo'])if(Array.isArray(this.p[k]))this.p[k]=pick(this.p[k]);if(this.p.lead==='@')this.p.lead=this.o.lead||pick(['reco','lute','dulc']);this.C=this.d.ch[this.s].split(' ').map(x=>x.split(',').map(chord));this.M=this.d.m[this.s]&&this.p.lead?line(this.d.m[this.s]):null;this.b=0;
  const later=this.turn>0;if(later&&this.p.lead&&R()<.22&&this.d.rest[1]>0)this.p.lead=pick(['lute','dulc','reco'].filter(x=>x!==this.p.lead)),this.p.o=0;this.pat=this.d.arp&&pick(this.d.arp);this.os=this.d.ost&&pick(this.d.ost);this.last=null}
 fill(to){const c=C.currentTime;if(this.t<c-.04)this.t=c+.08;let g=0;while(this.t<to&&g++<400){if(this.dead)return;this.bar();this.t+=this.d.u*this.e;if(++this.b>=this.C.length){this.i++;if(this.i%this.d.f.length===0){this.turn++;const[a,b]=this.d.rest;this.t+=a+R()*(b-a);this.v=null}this.sec()}}}
 hum(x){return x+(R()-.5)*.016}
 bar(){const D=this.d,p=this.p,e=this.e,t=this.t,u=D.u,S=this.st,cs=this.C[this.b],half=cs.length>1,heat=this.o.heat==null?1:this.o.heat,V=.94+.12*Math.sin(Math.PI*((this.b%4)+.5)/4);
  const at=j=>half&&j>=u/2?cs[1]:cs[0],nx=this.C[this.b+1],till=j=>{if(half&&j<u/2)return(u/2-j)*e+.18;return nx&&nx[0].r===cs[cs.length-1].r&&nx[0].t.length===cs[0].t.length?9:(u-j)*e+.18},lead=[];
  if(p.lead&&this.M){const l=this.M[this.b],n=p.lead,I=IN[n];let j=0;for(let q=0;q<l.length;q++){const[m,len]=l[q];if(m!=null){const mm=m+(p.o||0)+(n==='bell'?12:0),x=t+j*e,strong=j%(u===8?4:u===6?(D.q>200?3:2):2)===0,v=(p.v||1)*(D.lv||1)*V*(strong?1:.86)*(.95+R()*.1),leg=I.leg&&this.last!=null&&Math.abs(this.last-mm)<=5&&R()<.8;
     if(!I.s&&len>=3&&R()<.16&&n!=='bell')note(S(n),n,near(this.scale(),mm+2),x-.07,.08,v*.5);
     if(len>1)lead.push([mm,j,len]);note(S(n),n,mm,this.hum(x),len*e*(I.s?.97:1.6),v*(n==='viol'||n==='voic'?1.25:1),{ring:n==='bell'?Math.max(1.6,len*e+.5):Math.min(2.4,len*e+.16),leg,a:n==='viol'?.10:n==='voic'?.22:0,r:n==='viol'?.22:0});this.last=mm;
     if(p.duo&&len>1){let h=near(at(j).t,mm-4);if(mm-h<3||mm-h>9)h=near(at(j).t,mm-7);if(h!==mm)note(S(p.duo+'.2'),p.duo,h+(p.duo==='viol'&&h>66?-12:0),this.hum(x+.01),len*e*(IN[p.duo].s?.95:1.5),v*.55,{ring:Math.min(2.4,len*e+.16),leg:0,a:IN[p.duo].s?.08:0,r:.2})}}else this.last=null;j+=len}}
  if(p.arp&&this.pat){const n=D.ai||'lute';if(R()<.3)this.pat=pick(D.arp);for(let j=0;j<u;j++){const x=this.pat[j%this.pat.length];if(x<0||p.lead&&R()<.06)continue;const c=at(j),La=ladder(c,n==='lute'?40:53,8);note(S(n+(p.lead===n?'.2':'')),n,La[Math.min(x,La.length-1)],this.hum(t+j*e),e*2.4,p.arp*(j===0?1:.74)*(.9+R()*.2)*V,{ring:Math.min(2.2,Math.max(.3,till(j)))})}}
  if(p.ost&&this.os)for(let j=0;j<u;j++){const c=at(j),La=ladder(c,38,5);if(heat<.5&&j%2)continue;note(S('spic'),'spic',La[this.os[j]],t+j*e+(R()-.5)*.006,e*.62,p.ost*(j%4===0?1.1:.8)*(.93+R()*.14))}
  if(p.low){const c=cs[0],m=ladder(c,38,1)[0];note(S('viol.b'),'viol',m,t,(half?u/2:u)*e*.96,p.low*.8,{a:.09,r:.25,any:1});if(half)note(S('viol.b'),'viol',ladder(cs[1],38,1)[0],t+u/2*e,u/2*e*.96,p.low*.8,{a:.09,r:.25,any:1})}
  for(const[k,n,lo,hi]of[['pad','viol',52,69],['cho','voic',50,68]])if(p[k])cs.forEach((c,h)=>{const rub=m=>lead.some(([x,j,l])=>{const d=Math.abs(x-m);return(d===1||d===11||d===13)&&j<(h+1)*u/cs.length&&j+l>h*u/cs.length});const pv=this['v'+k]||[lo+3,lo+8,lo+13],w=pv.map((m,i)=>{let q=near(c.t.length>2?[c.t[(i+(this.b>>2))%3],c.t[i%3]]:c.t,m);if(q<lo)q+=12;if(q>hi)q-=12;return q}),z=[...new Set(w)];if(c.t.length>2&&!z.some(m=>m%12===c.t[1]))z[1]=near([c.t[1]],z[1]||lo+8);this['v'+k]=[z[0],z[1]??z[0]+7,z[2]??z[0]+12];const d=u*e/cs.length,all=[...new Set(z)],ok=all.filter(m=>!rub(m));for(const m of ok.length>1?ok:all)note(S(n),n,m,t+h*d-.05+R()*.05,d*1.02,p[k]*.62,{any:1,a:Math.min(IN[n].a,d*.3)})});
  if(p.dr&&D.dr){const s=R()<.7?D.dr[0]:pick(D.dr);for(let j=0;j<s.length;j++)if(DR[s[j]]&&!(heat<.5&&s[j]==='t'))note(S('drum'),'drum',s[j],this.hum(t+j*e),.2,p.dr*(j===0?1:.72)*(.88+R()*.2)*({s:.35,t:.5}[s[j]]||1))
   if(heat>1&&this.b%2)for(let j=0;j<u;j+=2)note(S('drum'),'drum','t',this.hum(t+j*e+e),.1,.35)}
  if(p.toll&&this.b%4===0)note(S('bell'),'bell',ladder(cs[0],50,1)[0],t,4,p.toll)}
 scale(){const s=new Set;for(const c of Object.values(this.d.ch))for(const x of c.split(/[ ,]/))chord(x).t.forEach(y=>s.add(y));return[...s]}
 stop(s){if(this.d&&this.d.rest[1])seat[this.n]={i:(this.i+(this.b>this.C.length/2?1:0))%this.d.f.length,t:Date.now()};this.dead=1;const b=this.bus;ramp(b.dry.gain,0,s);for(const w of b.wet)ramp(w.gain,0,s);setTimeout(()=>{b.dry.disconnect();b.wet.forEach(w=>w.disconnect())},s*1000+300)}}
/* under the hill there is no tune, only what is left of one */
class Deep{
 constructor(o){this.n='ruin';this.o=o;this.bus={dry:G(0,muf),wet:[],k:1.9};this.st=stage(this.bus);this.t=C.currentTime+.4;this.h=this.t;this.g=1.9;ramp(this.bus.dry.gain,this.g,2.5);this.k=0}
 fill(to){const S=this.st,o=this.o,c=C.currentTime;if(this.t<c-.04)this.t=c+.2;if(this.h<c-.04)this.h=c+.2;while(this.t<to){const f=o.floor||1,t=this.t,d=7+R()*3;this.k++;
   const roots=[[38,45],[38,45],[38,44],[37,44],[36,42]][cl(f,1,5)-1];note(S('viol'),'viol',roots[0]+(R()<.3?0:0),t,d+1.5,.62,{a:2.6,r:2.6,any:1});if(this.k%2||f>2)note(S('voic'),'voic',roots[1]+(f>=4&&this.k%3===0?1:0),t+1+R()*2,d-1,.5+.07*f,{a:2.8,r:2.8,any:1});
   if(R()<.5)note(S('voic'),'voic',(f<3?[57,62,64]:f<5?[56,62,63]:[54,60,61])[R()*3|0],t+3*R(),d*.7,.32,{a:2.2,r:2.5,any:1});
   if(R()<.55)note(S('dulc'),'dulc',pick(f<3?[62,65,69,74,76]:[61,63,68,74,75])-(R()<.4?12:0),t+R()*d,2,.35);if(R()<.25)note(S('bell'),'bell',pick([57,62,61])-(f>3?5:0),t+R()*d,3,.32);
   if(this.k%4===(f>=5?1:3)){const m=f>=5?[57,62,64,65,63,62]:[57,62,64,65],s=f>=5?1.5:1.1;m.forEach((x,i)=>note(S('reco'),'reco',x+(f>=5&&i>2?-1:0)+(f<3?12:0),t+1+i*s,s*1.15,.26-.02*i,{leg:i>0,a:.25,r:.5}))}
   this.t+=d}
  const l=o.light==null?1:o.light;while(this.h<to){if(l<.3){const v=l<=0?1:(.3-l)/.3*.7+.2;note(S('drum'),'drum','L',this.h,.3,.62*v);note(S('drum'),'drum','L',this.h+.27,.3,.40*v)}this.h+=l<=0?.86:1.05+l*1.2}}
 stop(s){Tune.prototype.stop.call(this,s)}}
/* ---------- one-shots ---------- */
const last={},VAR={};let live=0;
const FX={stone:{gap:.12},grass:{gap:.12},snow:{gap:.12},board:{gap:.12},cut:{gap:.05},swing:{gap:.07},arrow:{gap:.05},bow:{gap:.06},bones:{gap:.09},frost:{gap:.08},cast:{gap:.08},tap:{gap:.05},coin:{gap:.05},hammer:{gap:.3}};
/* noises made of others: a palm on warm stone, a slab that comes down */
const TOO={hand:[['letters',{v:.60,rate:.62}],['altar',{v:.34,rate:.80}]],slam:[['quake',{v:1,rate:.74}],['fall',{v:.95,rate:.50}],['gate',{v:.55,rate:.56,at:.02}]]};
function play(k,o){o=o||{};if(TOO[k]){for(const[n,q]of TOO[k])play(n,{...o,v:q.v*(o.v==null?1:o.v),rate:q.rate*(o.rate||1),at:(q.at||0)+(o.at||0)});return}if(QUIET||!C||off||!ve||!B.fx||C.state!=='running'&&!C.startRendering)return;const L=VAR[k];if(!L)return;const t=C.currentTime+(o.at||0),f=FX[k];if(f&&last[k]&&t-last[k].t<f.gap&&t>=last[k].t)return;if(live>=16&&!o.must)return;let i=R()*L.length|0;if(L.length>1&&last[k]&&last[k].i===i)i=(i+1)%L.length;last[k]={t,i};
 const p=B.fx.at[L[i]],s=C.createBufferSource(),g=C.createGain(),r=(o.rate||1)*(o.flat?1:.96+R()*.08);s.buffer=B.fx.buf;s.playbackRate.value=r;s.connect(g);g.gain.value=(o.v==null?1:o.v)*1.45;let e=g;if(o.pan&&C.createStereoPanner){const q=C.createStereoPanner();q.pan.value=cl(o.pan,-.8,.8);g.connect(q);e=q}e.connect(eff);const w=o.wet==null?room:o.wet;if(w>0){const h=G(w,revE);e.connect(h);s.onended=()=>{live--;g.disconnect();h.disconnect()}}else s.onended=()=>{live--;g.disconnect()};live++;s.start(t,p[0],p[1]);log&&log.push([+t.toFixed(3),'fx',k])}
/* a short piece over whatever is playing */
function jing(k,o){o=o||{};if(QUIET||!C||off||!vm||!B.band)return;const d=J[k];if(!d)return;const e=60/d.q,t=C.currentTime+(o.at||.03),bus={dry:G(2,jin),wet:[]},S=stage(bus,2);for(const[n,a,s,v]of d.n){if(n==='drum'){note(S('drum'),'drum',s,t+a*e,.3,v);continue}let j=a,pv=null;for(const[m,l]of line(s)[0]){if(m!=null)note(S(n),n,m,t+j*e,l*e*(IN[n].s?1:1.4),v,{leg:pv!=null,a:n==='viol'?.12:n==='voic'?.4:0});pv=m;j+=l}}
 log&&log.push([+t.toFixed(3),'jing',k]);if(now){const g=now.bus.dry.gain,l=d.l*e;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);const w=now.g*(o.duck==null?.18:o.duck);g.linearRampToValueAtTime(w,t+.15);g.setValueAtTime(w,t+l);g.linearRampToValueAtTime(now.g,t+l+1.8)}setTimeout(()=>{bus.dry.disconnect();bus.wet.forEach(w=>w.disconnect())},(d.l*e+5)*1000)}
/* ---------- the air ---------- */
const A={};let room=.08;
function winds(w){if(!C||!B.air)return;for(const k in A)if(!(w[k]>0)){const a=A[k];ramp(a.g.gain,0,1.6);a.s.stop(C.currentTime+1.8);delete A[k]}
 for(const k in w){const v=w[k]*1.9;if(!(v>0))continue;if(A[k]){if(Math.abs(A[k].v-v)>.01){A[k].v=v;A[k].g.gain.setTargetAtTime(v,C.currentTime,.35)}continue}const n=AIR[k],p=B.air.at[n],L=LP[n],s=C.createBufferSource(),g=G(0,air);s.buffer=B.air.buf;s.loop=true;s.loopStart=p[0]+L[0];s.loopEnd=p[0]+L[0]+L[1];s.connect(g);s.start(0,s.loopStart+R()*L[1]*.98);ramp(g.gain,v,1.8);A[k]={s,g,v}}}
/* ---------- where we are ---------- */
/* at(): {tune, air:{...}, room, in (seconds to come in), muffled (0..1: heard through a wall), and what a tune wants to know: lead, slow, heat, floor, light} */
function at(w){want=w;if(!ready||off)return;room=w.room==null?.08:w.room;const n=w.tune||null;if(!now||now.n!==n){now&&now.stop(w.cut||1.3);now=n==='ruin'?new Deep(w):n?new Tune(n,{...w,wait:w.wait||.5}):null}else Object.assign(now.o,w);muf.frequency.setTargetAtTime(w.muffled||hushed?1100:16000,C.currentTime,.25);jin.gain.value=1;ramp(mus.gain,vm*(w.level==null?1:w.level),.5);winds(w.air||{});beat()}
let hushed=false;const hush=v=>{hushed=v;if(C&&ready){muf.frequency.setTargetAtTime(v||want&&want.muffled?1100:16000,C.currentTime,.2);ramp(air.gain,ve*(v?.4:1),.3)}};
const tell=o=>{if(want)Object.assign(want,o);if(now)Object.assign(now.o,o);if(o.air&&ready&&!off)winds(o.air)};
const AHEAD=1.4;function beat(){if(now&&C&&!off&&C.state==='running')now.fill(C.currentTime+AHEAD)}
/* ---------- waking ---------- */
let loading=0;const raw=b=>{const s=atob(b),n=s.length,u=new Uint8Array(n);for(let i=0;i<n;i++)u[i]=s.charCodeAt(i);return u.buffer};
function tones(){return loading||(loading=new Promise((ok,no)=>{if(window.TONES)return ok();const s=document.createElement('script');s.src='tones.js';s.onload=()=>ok();s.onerror=()=>{loading=0;no()};document.head.append(s)}))}
function tape(ab){const main=()=>new Promise((ok,no)=>{const p=C.decodeAudioData(ab.slice(0),ok,no);p&&p.catch&&p.catch(no)});try{const O=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,32000);return new Promise((ok,no)=>{const p=O.decodeAudioData(ab.slice(0),ok,no);p&&p.catch&&p.catch(no)}).catch(main)}catch(e){return main()}}
async function open(k){const T=TONES[k],b=await tape(raw(T.src));T.src='';const d=b.getChannelData(0),n=b.sampleRate*.17|0;let i=0,m=0;for(let j=0;j<n;j++){const v=Math.abs(d[j]);if(v>m)m=v,i=j}const o=i/b.sampleRate-.05,at={};for(const q in T.at)at[q]=[T.at[q][0]+o,T.at[q][1]];B[k]={buf:b,at};if(k==='fx')for(const q in at)(VAR[q.replace(/\d+$/,'')]=VAR[q.replace(/\d+$/,'')]||[]).push(q)}
async function wake(){if(QUIET||C)return;const K=window.AudioContext||window.webkitAudioContext;if(!K)return;try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch(e){}
 C=new K({latencyHint:'interactive'});wires();C.resume&&C.resume().catch(()=>{});C.onstatechange=()=>beat();try{await tones();LP=TONES.loop;await open('fx');await open('air');await open('band');ready=1;if(want)at(want)}catch(e){console.warn('sound',e&&e.message)}setInterval(beat,140)}
const stir=()=>{if(!C)wake();else if(C.state!=='running'&&!document.hidden&&!off)C.resume().then(beat).catch(()=>{})};
if(!QUIET){for(const e of['pointerup','touchend','keydown','click'])addEventListener(e,stir,{capture:true,passive:true});document.addEventListener('visibilitychange',()=>{if(!C)return;document.hidden?C.suspend().catch(()=>{}):C.resume().then(beat).catch(()=>{})});addEventListener('pagehide',()=>C&&C.suspend().catch(()=>{}));addEventListener('load',()=>setTimeout(()=>tones().catch(()=>{}),1500))}
function vol(m,e){const was=vm;vm=m;ve=e;if(!C)return;ramp(mus.gain,vm*(want&&want.level!=null?want.level:1),.2);ramp(eff.gain,ve,.1);ramp(air.gain,ve,.2);if(!was&&vm&&now)now.t=Math.max(now.t,C.currentTime+.2)}
/* for the bench: play a tune into a buffer instead of the air */
async function render(sec,go){const K=C,Bw=ready;await tones();const O=new OfflineAudioContext(2,sec*44100,44100);C=O;wires();mus.gain.value=vm;if(!B.band){LP=TONES.loop;for(const k of['fx','air','band'])await open(k)}ready=1;log=[];now=null;for(const k in A)delete A[k];go();if(now)now.fill(sec);const b=await O.startRendering(),l=log;log=null;return{l:b.getChannelData(0),r:b.getChannelData(1),log:l}}
/* how loud it is right now, for the tests */
const level=()=>new Promise(ok=>{const a=C.createAnalyser();a.fftSize=8192;out.connect(a);setTimeout(()=>{const d=new Float32Array(8192);a.getFloatTimeDomainData(d);out.disconnect(a);ok(Math.sqrt(d.reduce((q,x)=>q+x*x,0)/8192))},400)});
return{play,jing,at,tell,hush,vol,level,wake,render,P,J,line,chord,get on(){return ready&&C&&C.state==='running'},get want(){return want},get ctx(){return C},get now(){return now&&now.n},get air(){return Object.keys(A)},get names(){return Object.keys(VAR).concat(Object.keys(TOO))},get live(){return live}}})();
