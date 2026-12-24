// Where lives are kept. The browser's own store can be emptied at any time (an app may do so whenever it is closed), so it is only the quick copy;
// the real one lies with the player's account. Newer wins, whichever side it is on. One write at a time, the latest state only.
{const LK={life:'rumor-life',legacy:'rumor-legacy',tales:'rumor-tales',set:'rumor-set',roll:'rumor-roll'},mem={},at={};let why='',local=true,db=null,id=null,state='wait',okAt=0,failing=0;
const lget=k=>{try{return localStorage.getItem(k)}catch(e){local=false;return null}},lset=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){local=false}};
try{Object.assign(at,JSON.parse(lget('rumor-at')||'{}'))}catch(e){}
for(const k in LK){mem[k]=lget(LK[k]);if(mem[k]!==null&&!at[k])at[k]=1}   // from before there were stamps: older than anything stamped, newer than nothing
const ref=k=>db.doc('data/users/'+id+'/'+k),dirty=new Set(),wait=ms=>new Promise(r=>setTimeout(r,ms)),wire={};
const stamp=()=>lset('rumor-at',JSON.stringify(at)),HOLD={life:5000,legacy:400,tales:400,set:1500,roll:3000},last={};
const pump=async(k,now)=>{if(state!=='cloud'||!dirty.has(k))return;if(wire[k]){if(now)wire[k].now=1;return}const w=wire[k]={now};let tries=0;
 while(dirty.has(k)&&state==='cloud'){const rest=(last[k]||0)+HOLD[k]-Date.now();if(rest>0&&!w.now){await Promise.race([wait(rest),new Promise(r=>w.go=r)])}w.now=0;dirty.delete(k);const v=mem[k],t=at[k];
  try{if(v!==null&&v.length*3>250000&&new Blob([v]).size>250000)throw{code:'too_big'};await ref(k).set({v,at:t});last[k]=Date.now();okAt=Date.now();failing=0;tries=0}
  catch(e){dirty.add(k);if(!failing)failing=Date.now();if(['revoked','not_granted','capability_disabled','capability_removed','quota_exceeded','invalid_argument','too_big'].includes(e&&e.code)){state='lost';why=e.code;break}await wait(Math.min(20000,1200*2**tries++))}}
 delete wire[k];tell()};
const flush=()=>{for(const k of dirty){if(wire[k]){wire[k].now=1;wire[k].go&&wire[k].go()}else pump(k,1)}};
addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flush()});addEventListener('pagehide',flush);
const seen=[],tell=()=>seen.forEach(f=>f(state));
// the first answer that really comes from the store, not from an old copy
const first=r=>new Promise((ok,no)=>{let u,done=0;u=r.onSnapshot(s=>{if(done||s.metadata&&s.metadata.fromCache)return;done=1;ok(s);u&&u()},e=>{if(!done){done=1;no(e)}});if(done&&u)u()});
const born=at.life||0;
const join=(a,b)=>{const p=t=>{try{return JSON.parse(t||'[]')}catch(e){return[]}},o=[],h=new Set();for(const x of[...p(a),...p(b)]){const k=[x.n,x.e,x.a,(x.log||[]).length].join('|');if(!h.has(k)){h.add(k);o.push(x)}}return o.length?JSON.stringify(o.slice(0,20)):null};
// the book of people met: whatever either side knows
const both=(a,b)=>{const p=t=>{try{return JSON.parse(t||'{}')||{}}catch(e){return{}}},A=p(a),B=p(b);for(const k in B){const q=A[k]=A[k]||{};for(const x in B[k])q[x]=Math.max(q[x]||0,B[k][x])}const t=JSON.stringify(A);return t==='{}'?null:t};
const open=async()=>{if(!window.claude||!window.claude.use)return'local';const[d,u]=await Promise.all([claude.use('db'),claude.use('user')]);const i=u&&await u.id();if(!d||!i)return'local';db=d;id=i;
 const S={};for(let t=0;;t++)try{await Promise.all(Object.keys(LK).map(async k=>{const s=await first(ref(k));S[k]=s.exists?s.data():null}));break}catch(e){if(t>3||e&&e.code!=='unavailable')return'local';await wait(800*2**t)}
 for(const k in LK){const c=S[k];if(k==='tales'){const j=join(mem.tales,c&&c.v);if(j!==mem.tales){mem.tales=j;lset(LK.tales,j)}if(j&&j!==(c&&c.v)){at.tales=Date.now();dirty.add(k)}continue}
  if(k==='roll'){const j=both(mem.roll,c&&c.v);if(j!==mem.roll){mem.roll=j;lset(LK.roll,j)}if(j&&j!==(c&&c.v)){at.roll=Date.now();dirty.add(k)}continue}
  if(k==='life'&&late&&playing&&c&&c.v&&c.at>born){try{await db.doc('data/users/'+id+'/prev').set({v:c.v,at:c.at})}catch(e){}dirty.add(k);continue}   // another life came back too late: put aside, not thrown away
  if(c&&c.at>(at[k]||0)){mem[k]=c.v??null;at[k]=c.at;lset(LK[k],mem[k])}else if((at[k]||0)>(c?c.at:0))dirty.add(k)}
 stamp();return'cloud'};
let late=false,playing=false;
const ready=new Promise(r=>{const t=setTimeout(()=>{if(state==='wait'){late=true;state='late';r(state);tell()}},10000);open().catch(()=>'local').then(s=>{clearTimeout(t);state=s;if(s==='cloud')okAt=Date.now();r(s);tell();for(const k of[...dirty])pump(k,1)})});
// a small line over everything as long as nothing gets through; and another try now and then
const sv=document.createElement('div');sv.id='sv';sv.hidden=true;document.body.append(sv);
setInterval(()=>{const bad=KEEP.trouble||state==='lost'||state==='cloud'&&failing&&Date.now()-failing>15000;sv.hidden=!bad;if(bad)sv.textContent=why==='too_big'||why==='quota_exceeded'?'저장할 자리가 없어 저장이 멈췄습니다':'저장이 안 되고 있습니다. 인터넷 연결을 확인해 주세요';if(state==='lost'&&!['too_big','quota_exceeded','invalid_argument'].includes(why)&&Date.now()-tried>30000){tried=Date.now();state='cloud';for(const k of[...dirty])pump(k,1)}},2000);let tried=0;
window.KEEP={ready,get:k=>mem[k],set(k,v,now){mem[k]=v;at[k]=Math.max(Date.now(),(at[k]||0)+1);lset(LK[k],v);stamp();dirty.add(k);if(now&&wire[k]){wire[k].now=1;wire[k].go&&wire[k].go()}pump(k,now)},on:f=>seen.push(f),flush,play(){playing=true},
 get state(){return state},
 // for the button: send what there is, wait for the answer, and say honestly how it went
 async now(){flush();for(let i=0;i<80&&state!=='local'&&(state==='wait'||state==='late'||KEEP.pending);i++){if(state==='lost')break;flush();await wait(100)}return state==='local'&&!window.claude?local:state==='cloud'&&!KEEP.pending&&!KEEP.trouble},
 get when(){if(!okAt||state==='local')return'';const d=new Date(okAt),h=d.getHours();return`${h<12?'오전':'오후'} ${h%12||12}:${String(d.getMinutes()).padStart(2,'0')}`},get waiting(){return state==='wait'},get pending(){return dirty.size>0||Object.keys(wire).length>0},
 // in words: is it safe?
 get word(){if(state==='cloud')return failing&&Date.now()-failing>15000?['저장이 밀려 있다. 연결을 확인하는 중이다.',1]:['내 Claude 계정에 저장된다.',0];if(state==='wait'||state==='late')return['저장된 곳을 찾는 중이다.',0];if(!window.claude&&local)return['이 브라우저에 저장된다. 방문 기록을 지우거나 오래 열지 않으면 사라질 수 있다.',0];return local?['지금은 이 기기에만 저장된다. 앱을 닫으면 사라질 수 있다.',1]:['지금은 저장할 수 없다. 닫으면 사라진다.',1]}}}
