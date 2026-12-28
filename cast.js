// The fifty who can be met. Who they are, what is said about them and what is true; and their pictures, fetched when somebody is about to be seen.
// t: what they are called, f: a woman, j: the trade they come with, r: the rumour, h: what they say themselves, g: the colour of their hair before it turned
{const C=[
 // ---- swords, axes, spears
 {n:'에단',t:'떠나려던 검사',j:'sword',r:'매년 봄마다 짐을 싼다더라.',h:'“짐은 늘 싸 놨지. 문 앞까지도 여섯 번 갔고. 그때마다 누가 아침을 차려 놔서.”'},
 {n:'미로',t:'나무칼 들던 아이',j:'sword',r:'나무칼 하나로 도적 셋을 쫓았다더라.',h:'“저를 보고 도망간 게 아니에요. 제 뒤에 발렌 아저씨가 서 있었어요.”'},
 {n:'잉그릿',t:'북쪽의 도끼',f:1,j:'sword',r:'도끼로 언 강을 갈라 배를 보냈다더라.',h:'“봄이라 저절로 갈라졌어. 나는 옆에서 장작을 패고 있었고.”'},
 {n:'브람',t:'곰을 이긴 사내',j:'sword',r:'곰을 맨손으로 이겼다더라.',h:'“곰이 나를 보고 도망갔소. 나도 반대쪽으로 도망갔고.”'},
 {n:'세실',t:'몰락한 귀족',f:1,j:'sword',r:'은수저 하나 때문에 결투를 서른 번 했다더라.',h:'“서른 번 다 제가 사과했어요. 은수저는 그 전에 팔았고요.”'},
 {n:'모건',t:'배 잃은 선장',j:'sword',g:'raven',r:'폭풍과 싸우다 배를 잃었다더라.',h:'“맑은 날이었네. 닻을 내리는 걸 잊고 술집에 갔어.”'},
 {n:'타냐',t:'맨발의 창잡이',f:1,j:'sword',r:'땅의 소리를 들으려고 신을 안 신는다더라.',h:'“동생한테 신발을 줬어요. 금방 새로 사려고 했는데, 그새 발이 굳었어요.”'},
 {n:'유릭',t:'달아난 처형인',j:'sword',r:'목 아흔아홉 개를 베고 백 번째에 달아났다더라.',h:'“첫날 도망쳤다. 한 번도 못 벴어. 두건은 버릴 데가 없어서 쓰고 다닌다.”'},
 {n:'조안',t:'쫓겨난 기사',f:1,j:'sword',r:'왕에게 칼을 겨누고 쫓겨났다더라.',h:'“폐하께서 졸다가 칼을 떨어뜨리셨어요. 주워 드렸는데, 칼끝이 앞이었어요.”'},
 {n:'새벽',t:'삿갓 쓴 검객',f:1,j:'sword',r:'얼굴을 본 사람은 모두 죽었다더라.',h:'“햇볕에 잘 타서 쓰는 거예요. 여관 주인도 제 얼굴을 봤어요. 잘 지내시던데요.”'},
 // ---- shields
 {n:'발렌',t:'서른 해의 방패',j:'guard',r:'방패가 뚫린 적이 한 번도 없다더라.',h:'“세 번 뚫렸어. 그때마다 방패를 새로 샀지. 사람은 새로 살 수가 없더군.”'},
 {n:'헬가',t:'문짝을 든 여자',f:1,j:'guard',r:'성문을 뜯어 들고 다닌다더라.',h:'“우리 집 문이에요. 불이 난 다음 날, 그것만 서 있었어요.”'},
 {n:'고든',t:'도망친 문지기',j:'guard',g:'chest',r:'적에게 성문을 열어 주고 달아났다더라.',h:'“열어 준 건 맞네. 밖에 애들이 있었어. 달아난 건 그다음이고.”'},
 {n:'그레타',t:'작은 요새',f:1,j:'guard',r:'거인 셋이 밀어도 안 넘어진다더라.',h:'“밀면 그냥 엎드려요. 그러면 다들 제 위로 넘어지던데요.”'},
 {n:'오스카',t:'솥을 쓴 요리사',j:'guard',r:'솥으로 화살 백 발을 막았다더라.',h:'“비가 와서 썼소. 화살은 그다음에 왔고.”'},
 {n:'이레네',t:'하얀 종 수녀',f:1,j:'guard',r:'기도로 병사 백 명을 잠재웠다더라.',h:'“제 설교가 좀 길었어요.”'},
 {n:'베른',t:'소금 광부',j:'guard',r:'무너진 갱도에서 열흘을 버텼다더라.',h:'“사흘이었소. 나머지 이레는 창피해서 못 나갔지. 길을 잃은 거였거든.”'},
 {n:'마르타',t:'얼굴 없는 기사',f:1,j:'guard',r:'투구 속이 텅 비어 있다더라.',h:'“투구가 안 벗겨져요. 대장장이 네 명이 포기했어요.”'},
 {n:'닐스',t:'겁 많은 거인',j:'guard',r:'화가 나면 성벽을 무너뜨린다더라.',h:'“벌레가 있었어요. 피하다가 벽에 부딪혔어요.”'},
 {n:'도르카',t:'수레바퀴 농부',f:1,j:'guard',r:'수레로 기병대를 깔아뭉갰다더라.',h:'“수레가 언덕에서 저절로 굴러갔어요. 저는 뒤에서 비키라고 소리치고 있었고요. 남은 게 이 바퀴예요.”'},
 // ---- bows
 {n:'엘라',t:'늑대 사냥꾼',f:1,j:'bow',r:'늑대 왕을 잡아 그 가죽을 쓰고 다닌다더라.',h:'“이 늑대가 저를 키웠어요. 늙어서 죽었고, 그날은 추웠어요.”'},
 {n:'리안',t:'숲의 밀렵꾼',j:'bow',r:'왕의 사슴을 백 마리 훔쳤다더라.',h:'“한 마리요. 다리를 고쳐서 놓아줬습니다. 지금도 가끔 따라와요.”'},
 {n:'피에르',t:'허풍쟁이 명사수',j:'bow',r:'떨어지는 사과를 눈 감고 맞힌다더라.',h:'“그 소문은 내가 냈네. 사과는 진짜 맞혔어. 노린 건 그 옆이었지만.”'},
 {n:'나디아',t:'모래에서 온 활',f:1,j:'bow',r:'사막에서 모래폭풍을 쏘아 죽였다더라.',h:'“폭풍은 그칠 때가 되어 그쳤어요. 마침 제가 쏜 다음이었고요.”'},
 {n:'에다',t:'눈먼 궁수',f:1,j:'bow',r:'눈이 멀어서 귀로 쏜다더라.',h:'“조금 보여요. 눈이 부셔서 가린 거예요. 다들 숨까지 참아 줘서 말을 못 했어요.”'},
 {n:'한스',t:'설산의 사냥꾼',j:'bow',g:'brown',r:'눈 덮인 산에서 설인과 겨울을 났다더라.',h:'“그 설인이 나였소. 두 해 동안 못 씻었거든.”'},
 {n:'소피',t:'태엽 장인',f:1,j:'bow',r:'심장 대신 태엽이 돈다더라.',h:'“안주머니에 시계가 있어요. 아빠 거예요. 그 소리예요.”'},
 {n:'게일',t:'늦은 편지꾼',j:'bow',r:'죽은 사람의 편지도 전해 준다더라.',h:'“제가 늦는 겁니다. 부칠 때는 다들 살아 있었어요.”'},
 {n:'마야',t:'강 건너온 궁수',f:1,j:'bow',r:'물 위를 걸어서 강을 건넜다더라.',h:'“얼음 위였어요. 뒤에서 언니가 돌아보지 말라고 했어요. 다 건너서 돌아보니 저 혼자였어요.”'},
 {n:'카스',t:'까마귀의 친구',j:'bow',r:'까마귀가 죽을 사람을 미리 알려 준다더라.',h:'“빵을 달라는 거야. 사람들이 멋대로 무서워할 뿐이지.”'},
 // ---- those who know things
 {n:'이사라',t:'모자 쓴 마녀',f:1,j:'mage',r:'모자 속에 악마를 키운다더라.',h:'“고양이였어. 이제는 없고. 자리가 남아서 그냥 쓰고 다녀.”'},
 {n:'야콥',t:'역병 의사',j:'mage',r:'부리 밑에 얼굴이 없다더라.',h:'“있습니다. 환자들이 제 표정에서 결과를 읽어서, 가리는 겁니다.”'},
 {n:'아녜스',t:'달아난 제단지기',f:1,j:'mage',r:'제단의 불을 훔쳐 달아났다더라.',h:'“제물이 될 차례가 저였어요. 촛불은 길이 어두워서 가져왔고요.”'},
 {n:'알릭',t:'별 세는 학자',j:'mage',g:'chest',r:'별을 보고 왕이 죽는 날을 맞혔다더라.',h:'“나는 매일 ‘오늘 누가 죽는다’고 말했을 뿐이네. 하루는 그게 왕이었고.”'},
 {n:'미렐',t:'늪의 약초꾼',f:1,j:'mage',r:'늪에 들어가더니 딴사람이 되어 나왔다더라.',h:'“씻어서 그래요. 원래 이 얼굴이에요.”'},
 {n:'단테',t:'묘지기',j:'mage',r:'죽은 사람과 이야기를 한다더라.',h:'“말은 나만 해. 대답은 한 번도 없었어. 그래도 산 사람보다 잘 들어 줘.”'},
 {n:'유디트',t:'틀리는 점쟁이',f:1,j:'mage',r:'점이 한 번도 맞은 적이 없다더라.',h:'“맞은 것도 있어요. 그건 말해 주지 않아요. 나쁜 것뿐이라서.”'},
 {n:'이반',t:'사슴뿔 은자',j:'mage',r:'머리에 진짜 뿔이 났다더라.',h:'“머리띠라네. 사슴이 떨군 걸 주웠지. 벗으면 아무도 내 말을 안 들어.”'},
 {n:'릴리',t:'불을 낸 마법사',f:1,j:'mage',r:'마법 학교를 통째로 태웠다더라.',h:'“부엌만요. 빵을 굽다가 그랬어요. 빵은 잘 구워졌어요.”'},
 {n:'마틴',t:'말 없는 종지기',j:'mage',r:'종소리에 말을 잃었다더라.',h:'“…말할 줄 알아. 끼어들 틈을 기다렸어. 열두 해쯤.”'},
 // ---- quick hands
 {n:'카일',t:'금고를 보는 도적',j:'rogue',r:'못 여는 금고가 없다더라.',h:'“우리 금고? 세 번 열었지. 아직은 보기만 했어.”'},
 {n:'비올라',t:'가면 쓴 무희',f:1,j:'rogue',r:'가면을 벗으면 저주를 받는다더라.',h:'“빚쟁이가 제 얼굴을 알아요.”'},
 {n:'펠릭스',t:'웃지 않는 광대',j:'rogue',r:'한 번 웃을 때마다 사람이 죽는다더라.',h:'“웃는 값은 따로 받습니다. 아직 낸 사람이 없어요.”'},
 {n:'실비',t:'시장의 소매치기',f:1,j:'rogue',r:'영주의 반지를 손가락에서 빼냈다더라.',h:'“길에서 주웠어요. 돌려주러 갔더니 손이 빠르다고 칭찬하던데요.”'},
 {n:'루카',t:'붕대 감은 남자',j:'rogue',r:'붕대를 풀면 온 마을이 병든다더라.',h:'“다 나았습니다. 풀고 다니면 아무도 자리를 안 비켜 줘서요.”'},
 {n:'카밀라',t:'상복 입은 여자',f:1,j:'rogue',r:'남편을 다섯이나 묻었다더라.',h:'“한 사람이에요. 이사를 다섯 번 했어요.”'},
 {n:'다리오',t:'소금항 밀수꾼',j:'rogue',r:'죽은 고래 배 속에 금을 숨겨 왔다더라.',h:'“소금이었어. 세금이 무서워서. 냄새가 석 달 갔지.”'},
 {n:'리나',t:'지붕 타는 고양이',f:1,j:'rogue',r:'높은 데서 떨어져도 안 죽는다더라.',h:'“떨어진 적이 없어요. 지붕에서 자는 건, 바닥에서는 자꾸 누가 깨워서고요.”'},
 {n:'휴고',t:'만능 열쇠쟁이',j:'rogue',g:'auburn',r:'세상 모든 문의 열쇠를 가지고 있다더라.',h:'“맞는 열쇠는 하나뿐이야. 우리 집 거. 그런데 집이 없어졌어.”'},
 {n:'한나',t:'독 파는 약장수',f:1,j:'rogue',r:'웃으면서 독을 판다더라.',h:'“쥐약이에요. 병이 예뻐서 그렇지. 약도 파는데, 맛없다고 안 사 가요.”'}];
// said about those who grew up in the band, whoever they are
const RAISED=[['나무칼을 물고 태어났다더라.','“이가 날 때라 물었던 거예요. 자국이 아직 있어요.”'],['젖먹이 때부터 싸움터에서 자랐다더라.','“싸움터는 맞아요. 저는 뒤에서 감자를 깎았고요.”'],['스승을 하루도 안 빼고 이겼다더라.','“매일 졌어요. 그 소문은 스승님이 내셨고요.”'],['단장이 용의 둥지에서 주워 왔다더라.','“닭장이었대요. 단장님이 그렇게 말씀하셨어요.”']];
// ---- pictures. Every dot is a number, 1 + stuff*6 + tone; what stuff looks like is looked up for each person, so that hair can turn grey and a blade can be a better one
const W=1872,H=576,S=72,P=window.PEOPLE,TRADE={sword:'s',guard:'g',bow:'b',mage:'m',rogue:'r'},CLO=2,CAPE=3,HAIR=5,SKIN=4,BLADE=9,STEEL=1,BEARD=38,TRIM=37,GOLD=7,WOODEN='4a3020 6e4a2c 94683e b88a54 d0a872';
// tools/people/pack.cpp packs, this unpacks: most dots are the same as in an earlier square or as their neighbour
const RATE=[1,2,2,3,3,3,4,4,4,4,4,4,5,5,5,5],MT=new Uint8Array(256),TN=new Uint8Array(256);for(let i=1;i<256;i++){MT[i]=((i-1)/6|0)+1;TN[i]=(i-1)%6+1}
const unpack=t=>{const s=atob(t),n=s.length,B=new Uint8Array(n+8);for(let i=0;i<n;i++)B[i]=s.charCodeAt(i);let at=0,range=0xffffffff,code=0;for(let i=0;i<4;i++)code=(code<<8|B[at++])>>>0;
 const A=new Uint16Array(2048).fill(32768),E=new Uint16Array(2048).fill(32768),F=new Uint16Array(512).fill(32768),G=new Uint16Array(32768).fill(32768),L=new Uint16Array(4096).fill(32768);
 const bit=(T,i)=>{const q=T[i],c=q&15,s=RATE[c];let p=q>>>4,x;const r=Math.imul(range>>>12,p)>>>0;if(code<r){range=r;p+=(4096-p)>>s;x=0}else{code=(code-r)>>>0;range=(range-r)>>>0;p-=p>>s;x=1}if(p<24)p=24;else if(p>4072)p=4072;T[i]=p<<4|(c<15?c+1:c);while(range<0x1000000){range=(range<<8)>>>0;code=(code<<8|B[at++])>>>0}return x},
 raw=k=>{let v=0;while(k--){range>>>=1;let x=0;if(code>=range){code=(code-range)>>>0;x=1}v=v<<1|x;while(range<0x1000000){range=(range<<8)>>>0;code=(code<<8|B[at++])>>>0}}return v};
 // the squares are kept with an empty border round them, so that looking past the edge finds nothing
 const D=S+8,Q=new Uint8Array(D*D*208),o=new Uint8Array(W*H);
 for(let i=0;i<208;i++){if(raw(1))continue;const x0=raw(7),x1=raw(7),y0=raw(7),y1=raw(7),b=raw(4),dx=raw(3)-3,dy=raw(3)-3,j=b<8?i-b:b<12?i-26*(b-7):b===12?i-25:b===13?i-27:i-51,me=i*D*D+4*D+4,ref=j*D*D+(4+dy)*D+4+dx,none=b===0;
  for(let y=y0;y<y1;y++){let k=me+y*D+x0,r=ref+y*D+x0;for(let x=x0;x<x1;x++,k++,r++){const w=x>x0?Q[k-1]:0,up=y>y0,n=up?Q[k-D]:0,nw=up&&x>x0?Q[k-D-1]:0,ne=up&&x+1<x1?Q[k-D+1]:0;let p=0,pw=0,pn=0,pe=0,ps=0;if(!none){p=Q[r];pw=Q[r-1];pn=Q[r-D];pe=Q[r+1];ps=Q[r+D]}
   if(!bit(A,(w===pw)|(n===pn)<<1|(p===w)<<2|(p===n)<<3|(p===0)<<4|(p===pe)<<5|(p===ps)<<6|(w===n)<<7)){Q[k]=p;continue}
   if(w!==p&&!bit(E,(w===pw)|(n===pn)<<1|(w===n)<<2|(w===nw)<<3|(n===ne)<<4|(w===0)<<5|(w===pe)<<6|(p===0)<<7)){Q[k]=w;continue}
   if(n!==p&&n!==w&&!bit(F,(n===ne)|(n===nw)<<1|(w===nw)<<2|(n===0)<<3|(w===0)<<4|(p===0)<<5)){Q[k]=n;continue}
   const q=w||n||p,z=q===w?n:p,mq=MT[q];let e;if(!bit(F,64+mq))e=mq;else if(!bit(F,128+mq))e=MT[z];else{let u=1;while(u<64)u=u*2+bit(G,(mq<<6)+u);e=u-64}
   if(!e){Q[k]=0;continue}const t0=(((MT[w]===e?TN[w]:0)*8+(MT[n]===e?TN[n]:0))*8+(MT[p]===e?TN[p]:0))*8;let u=1;while(u<8)u=u*2+bit(L,t0+u);Q[k]=1+(e-1)*6+u-8}}
  const X=i%26*S,Y=(i/26|0)*S;for(let y=y0;y<y1;y++)o.set(Q.subarray(me+y*D+x0,me+y*D+x1),(Y+y)*W+X+x0)}
 return o};
// ---- the colours of one person: their own, and what age and a better blade change
const ramp=t=>{const a=(P.ink[t]||t).split(' ').map(h=>parseInt(h,16));while(a.length<5)a.push(a.at(-1));return a.slice(0,5)},LUTS=new Map();
const lut=c=>{const k=JSON.stringify(c);let L=LUTS.get(k);if(L)return L;const w=c.baby?c.who:c.i,own=w===undefined?{}:P.p[w],own0=C[w]||{},R={...P.base,...own};if(!own[TRIM])R[TRIM]=R[GOLD];const h=c.hair||own0.g||R[HAIR];R[BEARD]=c.hair||own0.g||own[BEARD]||h;R[HAIR]=h;if(c.v==='c')R[BLADE]=WOODEN;else if(c.blade)R[BLADE]=c.blade;if(c.steel)R[STEEL]=c.steel;if(c.cloth)R[CLO]=c.cloth;if(c.cape)R[CAPE]=c.cape;if(c.baby){R[34]='6a5648 9a8470 c8b498 e8dcc0 fffaea';R[32]='5a1c24 8a2c30 b84a40 d87858 f0a884'}
 if(c.shade)for(const m in R)R[m]=+m===BLADE?'2a2350 4a3f86 7a6cc4 b0a4f0 e6e0ff':'0a0814 120e20 1c1632 2a2148 3c3064';
 if(c.stone)for(const m in R)R[m]=ramp(R[m]).map(v=>{const q=Math.min(1,.12+1.05*((v>>16)*.3+(v>>8&255)*.55+(v&255)*.15)/255),f=(a,b)=>Math.round(a+(b-a)*q);return(f(42,236)<<16|f(40,229)<<8|f(54,214)).toString(16).padStart(6,'0')}).join(' ');
 if(c.ill&&window.ILL)for(const m in R)R[m]=ramp(R[m]).map(v=>ILL.dye(c.ill,v,c.iz).toString(16).padStart(6,'0')).join(' ');
 L=new Uint32Array(256);for(const m in R){const a=ramp(R[m]);a.push(c.shade?0x5a4a9c:(a[0]>>16)*.55<<16|(a[0]>>8&255)*.55<<8|(a[0]&255)*.55);a.forEach((v,l)=>{const i=1+m*6+l;if(i<256)L[i]=(0xff000000|(v&255)<<16|v&0xff00|v>>16)>>>0})}
 if(LUTS.size>110)LUTS.delete(LUTS.keys().next().value);LUTS.set(k,L);return L};
// ---- fetching. a: grown, young and child; b: old, and raised to another trade; c: a child on the back
const FILE=k=>'ayc'.includes(k)?'a':'12'.includes(k)?'c':'b',raw={},asked=new Map(),open=new Map(),seen=[],num=i=>String(i).padStart(2,'0');let base='people/';
const got=(i,f,o)=>{for(const k in o)raw[i+k]=o[k];const a=asked.get(i+f);if(a&&a!==1)a.ok();asked.set(i+f,1);for(const s of seen.slice())s()};
const ask=(i,f)=>{const k=i+f,a=asked.get(k);if(a===1)return null;if(a)return a.p;const q={};q.p=new Promise(ok=>q.ok=ok);asked.set(k,q);let tries=0;const go=()=>{const s=document.createElement('script');s.src=base+num(i)+f+'.js';s.onerror=()=>{s.remove();if(++tries<6)setTimeout(go,900*tries);else asked.delete(k)};s.onload=()=>s.remove();document.head.append(s)};go();return q.p};
// the numbers of one sheet, or null while it is still on its way
const LIM=innerWidth<900?24:32,sheet=c=>{const k=c.i+c.v;let a=open.get(k);if(a){open.delete(k);open.set(k,a);return a}if(!raw[k]){ask(c.i,FILE(c.v));return null}a=unpack(raw[k]);open.set(k,a);while(open.size>LIM)open.delete(open.keys().next().value);return a};
// ---- faces: all of them are here from the start, in two sheets of small squares
let FC=null;const FN={};P.faces.keys.split(' ').forEach((k,i)=>FN[k]=i);
const faceOf=(c,up=0)=>{if(!FC)FC=P.faces.d.map(unpack);const q=FN[c.i+c.v]??FN[c.i+'a'],A=FC[q/208|0],n=q%208,L=lut(c),im=new ImageData(40,40),d=new Uint32Array(im.data.buffer),X=n%26*S,Y=(n/26|0)*S;for(let y=0;y<40;y++)for(let x=0;x<40;x++)if(y+up>=0&&y+up<40)d[y*40+x]=L[A[(Y+y+up)*W+X+x]];return im},cut=c=>P.cut[c.i+c.v]??P.cut[c.i+'a'];
// ---- one hand laid on a wall, seen from behind, in two breaths (people/touch.js): asked for when somebody goes down to where it is needed. Null while it is on its way, false for those who are never left at a door
let HK=null,HS=null;const hands=(k,d)=>{HK={};k.split(' ').forEach((q,i)=>HK[q]=i);HS=d;const a=asked.get('touch');if(a&&a!==1)a.ok();asked.set('touch',1);for(const f of seen.slice())f()};
const touch=(c,b=0)=>{if(!HS){ask('touch','');return null}const q=HK[c.i+c.v]??HK[c.i+'a'];if(q===undefined)return false;const n=q*2+b;if(typeof HS[n/208|0]==='string')HS[n/208|0]=unpack(HS[n/208|0]);const A=HS[n/208|0],m=n%208,L=lut(c),im=new ImageData(S,S),d=new Uint32Array(im.data.buffer),X=m%26*S,Y=(m/26|0)*S;for(let y=0;y<S;y++)for(let x=0;x<S;x++)d[y*S+x]=L[A[(Y+y)*W+X+x]];return im};
// everybody who is not for hire (tools/people/others.h): where each of them begins. Foes: two with swords, two with shields, two with bows, one who leads
const OT={dead:54,king:61,bandit:62,lord:69,cap:76,folk:78,town:{home:85,port:87,farm:89,north:91,castle:93},knight:95,bare:96,old:98},AT={sword:0,rogue:0,guard:2,bow:4,mage:4,boss:6};
const EYEC=28,eyes=new Map();
window.CASTS={OT,foe:(kind,job,n=0)=>({i:kind==='king'?OT.king:(OT[kind]||OT.dead)+AT[job]+(job==='boss'?0:n&1),v:'a'}),cap:f=>OT.cap+(f?1:0),
 // all who may stand on the other side, to have their pictures here in good time
 band:kind=>kind==='king'?[{i:OT.king,v:'a'}]:[0,1].flatMap(n=>['sword','guard','bow'].map(j=>CASTS.foe(kind,j,n))).concat(CASTS.foe(kind,'boss')),
 // where the burning eyes are, for each way of facing: dots from the middle and above the feet. Null until the picture is here
 eyes(c){const k=c.i+c.v;let E=eyes.get(k);if(E)return E;const A=sheet(c);if(!A)return null;E=[];for(let d=0;d<8;d++){const X=[],Q=[];for(let x=0;x<S;x++){let n=0,t=0;for(let y=0;y<S;y++){const v=A[(d*S+y)*W+x];if(v&&((v-1)/6|0)===EYEC&&(v-1)%6<5){n++;t+=y}}if(n)X.push([x,n,t])}for(const[x,n,t]of X){const l=Q.at(-1);if(l&&x-l.e<2){l.e=x;l.n+=n;l.x+=x*n;l.t+=t}else Q.push({e:x,n,x:x*n,t})}E.push(Q.filter(q=>q.n>1).map(q=>[q.x/q.n+.5-S/2,S-13-q.t/q.n]))}eyes.set(k,E);return E},
 C,RAISED,TRADE,unpack,lut,sheet,face:faceOf,cut,put:got,hands,touch,
 // the colours of a head, for pictures that are painted the older way
 hair:i=>P.ink[C[i].g||P.p[i][HAIR]||P.base[HAIR]],skin:i=>P.ink[P.p[i][SKIN]||P.base[SKIN]],on:f=>seen.push(f),
 // the four bodies that nothing is told about, for people whose name is none of the fifty: two men, two women
 plain:(f,n)=>50+(f?2:0)+n%2,
 // which picture: person, age, trade, still a child?
 pick(i,a,j,kid){const c=C[i]||{j:'sword'};return kid?'c':j!==c.j?TRADE[j]:a>=62?'o':a<25&&P.y.includes(i)?'y':'a'},
 // colours that come with the years: 0 own, 1 grey, 2 white
 grey(i,a){return a>=62?'white':a>=52?(i===10||i===33?'white':'grey'):null},
 has:c=>open.has(c.i+c.v)||!!raw[c.i+c.v],
 // how high the picture stands above the feet, and how far each square of a blow was moved aside
 tall:c=>P.top[c.i+c.v]||47,shift:c=>P.shift[c.i+c.v]||P.shift.d,
 // bring these; true at once if they are already here
 want(L){const w=L.map(c=>CASTS.has(c)?null:ask(c.i,FILE(c.v))).filter(Boolean);return w.length?Promise.all(w):null},
 get base(){return base},set base(v){base=v}};
}
