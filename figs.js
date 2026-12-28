// 図: 運動の動き、施術者の手と姿勢。どちらも監修前の案
const lerp=(a,b,u)=>typeof a==='number'&&typeof b==='number'?a+(b-a)*u:Array.isArray(a)&&Array.isArray(b)?a.map((x,i)=>lerp(x,b[i],u)):b;
// 2つの姿勢の間をつくる。片方にしかない手足は、もう片方の同じ側で補う
function mix(a,b,u){if(!a||a===b)return b;const o={...b},sub={leg2:'leg',arm2:'arm'};
 for(const k of['head','sh','hip','leg','arm','leg2','arm2','ft','ha']){const p=a[k]??a[sub[k]],q=b[k]??b[sub[k]];if(a[k]===undefined&&b[k]===undefined)continue;o[k]=lerp(p??(k==='ft'?[-22,4]:0),q??(k==='ft'?[-22,4]:0),u)}
 if(a.hair&&b.hair){const n=b.hair.match(/-?\d+(\.\d+)?/g),m=a.hair.match(/-?\d+(\.\d+)?/g);let i=0;o.hair=b.hair.replace(/-?\d+(\.\d+)?/g,()=>{const v=lerp(+m[i],+n[i],u);i++;return v})}
 o.a=b.a;o.table=a.table||b.table;o.wall=a.wall||b.wall;return o}
const ease=u=>u<=0?0:u>=1?1:(1-Math.cos(Math.PI*u))/2;
// ---- 描画の部品 ----
// 点 [x,y,太さ] をなめらかにつなぎ、手足や胴の形にする。sd は影をつける側(1か-1、0なら影なし)
function tube(p,c,sd=1,ex=''){const q=[],n=p.length,g=(i,j)=>p[Math.max(0,Math.min(n-1,i))][j];
 for(let i=0;i<n-1;i++)for(let k=0;k<8;k++){const u=k/8;q.push([0,1,2].map(j=>{const a=g(i-1,j),b=g(i,j),d=g(i+1,j),e=g(i+2,j);return j===2?b+(d-b)*ease(u):.5*(2*b+(d-a)*u+(2*a-5*b+4*d-e)*u*u+(3*b-a-3*d+e)*u*u*u)}))}q.push(p[n-1]);
 const f=v=>Math.round(v*10)/10,N=q.map((o,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(q.length-1,i+1)],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1;return[-y/l,x/l]}),at=(i,s)=>`${f(q[i][0]+N[i][0]*q[i][2]*s)} ${f(q[i][1]+N[i][1]*q[i][2]*s)}`,I=q.map((_,i)=>i),J=[...I].reverse(),R=f(q[0][2]),S=f(q.at(-1)[2]);
 return`<path d="M${I.map(i=>at(i,1)).join('L')}A${S} ${S} 0 0 0 ${at(q.length-1,-1)}L${J.map(i=>at(i,-1)).join('L')}A${R} ${R} 0 0 0 ${at(0,1)}Z" fill="${c}" ${ex}/>`+(sd?`<path d="M${I.map(i=>at(i,sd*.93)).join('L')}L${J.map(i=>at(i,sd*(.93-.6*Math.sqrt(Math.max(0,Math.sin(Math.PI*i/(q.length-1))))))).join('L')}Z" fill="#000" opacity=".09" stroke="none"/>`:'')}
const crease=(d,o=.4,w=1)=>`<path d="${d}" fill="none" stroke="var(--dark)" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`,inked=s=>`<g stroke="var(--dark)" stroke-opacity=".5" stroke-width=".9" stroke-linejoin="round">${s}</g>`;
// 手: 当てる所を色で示す
const HAND={pads:['指の腹',[[26,17],[43,11],[59,16],[75,29]]],pinch:['親指と指の腹',[[11,51],[26,17],[43,11]]],heel:['手のひらの付け根',0,[48,93,17,8]],palm:['手のひら全体',0,[49,74,21,23]],thumb:['親指の腹',[[11,51]]],tips:['指先',[[26,13],[43,7],[59,12],[75,25]]],both:['両手の手のひら',0,[49,74,21,23]]};
function hand(k){const [n,d,e]=HAND[k],S='var(--skin)',w='fill="var(--mark)" fill-opacity=".72" stroke="var(--mark)" stroke-width="1.6"';
 return`<svg viewBox="0 0 100 112" class="hand" role="img" aria-label="当てる所：${n}">`+inked([[[31,60,6.8],[28,36,6.2],[26,14,5]],[[43,58,7],[43,32,6.4],[43,8,5.3]],[[55,59,6.8],[57,35,6.1],[59,13,5]],[[66,64,6],[71,45,5.2],[75,26,4.3]]].map(p=>tube(p,S)).join('')+`<path d="M24 58Q30 48 37 54Q43 47 49 54Q56 48 62 56Q68 53 72 62Q76 78 68 93Q65 101 65 112H34Q35 103 30 95Q21 78 24 58Z" fill="${S}"/>`+tube([[37,90,9],[23,69,8],[11,48,5.4]],S))
 +`<path d="M31 62Q48 56 66 66V84Q58 100 40 97Q26 82 31 62Z" fill="${S}"/>`+crease('M30 68Q46 71 60 59M30 72Q48 78 68 71M31 69Q46 80 42 99',.45)+crease('M23 37L34 35M22 26L31 24M37 33H49M38 21H48M51 35L63 37M54 25L63 26M66 45L76 48M70 36L78 39M16 60L24 54',.35)+crease('M37 104Q49 107 62 103',.3)
 +(d?d.map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="6" ry="7.5" ${w}/>`).join(''):`<ellipse cx="${e[0]}" cy="${e[1]}" rx="${e[2]}" ry="${e[3]}" ${w}/>`)+'</svg>'}
// 手技ごとの [相手の姿勢, 手を当てる点, 当てる所, 施術者の位置, 3番目の手順の動き(up=離す, slide=ずらす)]
const ST={trap:['seat',[190,126],'pinch','相手の後ろに立つ','up'],levn:['seat',[194,124],'pads','相手の後ろに立つ','up'],
inf:['prone',[122,186],'pads','相手の横に立つ','up'],ero:['prone',[166,186],'palm','相手の横に立つ','slide'],glu:['prone',[207,188],'heel','相手の横に立つ','up'],hams:['prone',[242,195],'palm','相手の横に立つ','slide'],calf:['prone',[306,198],'palm','相手の横に立つ','slide'],
quad:['supine',[242,192],'palm','相手の横に立つ','slide'],scap:['side',[122,188],'both','相手の横に立つ','slide'],qlu:['side',[172,184],'pads','相手の背中側に立つ','up'],gme:['side',[206,182],'pads','相手の横に立つ','up'],
subo:['head',[150,226],'tips','相手の頭側に座る','up'],sole:['foot',[286,204],'thumb','相手の足側に座る','slide'],wext:['arm',[150,184],'pads','相手の前に座る','up'],wflx:['arm',[150,184],'heel','相手の前に座る','up']};
// 横顔。右向きが基本で、fx=-1なら左向き。rot は傾き
const side=(x,y,rot,fx=1,shut=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${fx} 1)">`+inked(`<path d="M8 -20Q16 -16 16.500 -8Q16 -5 17 -3Q20 1 22 4Q21 6.500 18 6.500Q19.500 9 18.500 10.500Q19 13 17.500 14Q18 19 13 20.500Q6 21 1 16L-10 14Q-20 6 -20 -5Q-14 -22 8 -20Z" fill="var(--skin)"/><path d="M12 -17Q8 -11 3 -10Q1 -6 1 -2L-1.500 -3Q-7 -4 -6 4L-5 9Q-9 17 -15 15Q-24 6 -22.500 -7Q-18 -25 0 -24.500Q12 -24 14.500 -17Z" fill="var(--pants)"/><ellipse cx="-2" cy="2.500" rx="3.600" ry="5" fill="var(--skin)"/>`)+crease('M-3.500 1Q-1 -1 -.5 3',.5,.9)+crease('M8.500 -8.500Q12 -10.500 14.500 -8.500',.8,1.5)+(shut?crease('M10 -3Q12.500 -1.500 14.500 -3',.8,1.2):`<ellipse cx="13" cy="-3.300" rx="1.300" ry="1.900" fill="var(--dark)"/>`)+crease('M14 12Q16 12.300 18 11.300',.7,1.1)+'</g>';
// 正面の顔。下を見ている
const front=(x,y,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot})">`+inked(`<ellipse cx="-17.500" cy="1" rx="3.200" ry="5" fill="var(--skin)"/><ellipse cx="17.500" cy="1" rx="3.200" ry="5" fill="var(--skin)"/><path d="M-17 -6Q-17 13 -8 19.500Q0 25 8 19.500Q17 13 17 -6Q14 -21 0 -21Q-14 -21 -17 -6Z" fill="var(--skin)"/><path d="M-17.500 0Q-21 -23 0 -25Q21 -23 17.500 0Q16 -7 12 -12Q2 -8 -9 -13Q-15 -8 -17.500 0Z" fill="var(--pants)"/>`)+crease('M-11.500 -4Q-8 -6 -4 -4.500M4 -4.500Q8 -6 11.500 -4',.8,1.5)+crease('M-10.500 .5Q-7.500 2.500 -4.500 .5M4.500 .5Q7.500 2.500 10.500 .5',.85,1.3)+crease('M0 1Q2 6 0 7.500H-1.500',.45,1)+crease('M-4.500 13Q0 14.500 4.500 13',.7,1.2)+'</g>';
// 手の甲。hf は手前へ指を向けた手、hs は横から見た手。(0,0)が当てる所
const hf=(x,y,k,s)=>{const S='var(--skin)',tip=/pads|tips|thumb|pinch/.test(k),d=tip?-10:0;return`<g transform="translate(${x} ${y}) scale(${s} 1)">`+inked(tube([[6,d-5,3.400],[10.500,d+(k==='thumb'?9:1),2.700]],S,0)+tube([[0,d-17,5.400],[0,d-10,6.500],[0,d-3,8]],S,0)+[-6,-2,2,6].map((q,i)=>tube([[q,d-2,2.500],[q*1.080,d+5,2.500],[q*1.120,d+[9,11,10.500,8][i]-(k==='heel'?2:0),2.050]],S,0)).join(''))+[-6.700,-2.200,2.200,6.700].map((q,i)=>`<ellipse cx="${q}" cy="${d+[9.300,11.300,10.800,8.300][i]-(k==='heel'?2:0)}" rx="1.200" ry="1.300" fill="#fff" opacity=".75"/>`).join('')+crease(`M-6 ${d-3.500}L-5 ${d-7}M-2 ${d-4}L-1.500 ${d-8}M2 ${d-4}L1.500 ${d-8}`,.25,.8)+'</g>'};
const hs=(x,y,rot,k,fx=1)=>{const S='var(--skin)',T=p=>tube(p,S,0);return`<g transform="translate(${x} ${y}) scale(${fx} 1) rotate(${rot})">`+inked(k==='pinch'?T([[-23,-9,5],[-14,-10,6.400],[-8,-8,6]])+T([[-9,-10,3],[-2,-12,2.700],[5,-6,2.400],[7,1,2]])+T([[-9,-7,2.900],[-3,-9,2.700],[3,-4,2.400],[4,3,2]])+T([[-13,-5,3.500],[-8,1,3],[-3,4,2.400]])
 :k==='pads'||k==='tips'?T([[-24,-10,5],[-15,-11,6.500],[-9,-9,6]])+T([[-13,-7,3.200],[-9,0,2.700],[-6,3,2.200]])+[[8,-1],[5,1],[1.500,2],[-2,2.500]].map(([a,b])=>T([[-10,-9,2.900],[a-3,-9,2.600],[a,b-3,2.300],[a+.500,b,1.900]])).join('')
 :k==='thumb'?T([[-24,-8,5],[-15,-9,6.800],[-9,-9,6.200]])+[-12,-8.500,-5].map(b=>T([[-10,b-1,2.900],[-1,b-4,2.600],[2,b-1,2.400],[-4,b+1,2]])).join('')+T([[-14,-5,4],[-7,0,3.200],[0,0,2.700]])
 :T([[-22,-7,5],[-13,-6,6.300],[-4,-3,6]])+T([[-11,-2,3.300],[-3,3,2.700],[2,4,2.200]])+[-5,-2.500,0,2.200].map((b,i)=>T([[-4,b-1.500,2.700],[6,b,2.400],[[12,15,15.500,13][i],b+1.500,2]])).join(''))+'</g>'};
const mk=(x,y,rx=17,ry=8,r=0)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x} ${y})" fill="var(--mark)" fill-opacity=".42" stroke="var(--skin)" stroke-opacity=".75" stroke-width="1.2"/>`;
const TC='#1d5c63';
function scene(id,step,u,t){const [po,c0,h,,end]=ST[id];
 const press=step===1?u*4:0,dx=step===2&&end==='slide'?u*22-4:0,dy=step===2&&end==='up'?-u*20:press,c=[c0[0]+dx,c0[1]+dy];
 const S='var(--skin)',P='var(--pants)',W='var(--cloth)',K='var(--dark)',Q='light-dark(#d9e6e4,#7f9d9b)',lb=(x,y,s)=>`<text x="${x}" y="${y}" font-size="17" font-weight="700" fill="var(--ink)" text-anchor="middle">${s}</text>`;
 const box=(x,y,w,h,f,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`,rest=(x,y,w,h)=>box(x,y,w,h,Q,h/2);
 const shoe=(x,y,f)=>`<path d="M${x-8*f} ${y-9}L${x+3*f} ${y-9}Q${x+8*f} ${y-4} ${x+17*f} ${y-3}Q${x+21*f} ${y} ${x+20*f} ${y+4}H${x-9*f}Z" fill="${K}"/><path d="M${x-9*f} ${y+4}H${x+20*f}" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>`;
 const bed=(a,z)=>inked(box(a+18,250,9,69,K,2)+box(z-27,250,9,69,K,2)+box(a+22,290,z-a-44,5,K,2)+box(a+6,243,z-a-12,8,K,2)+box(a,231,z-a,14,TC,6))+`<path d="M${a+5} 234.500H${z-5}" stroke="#fff" stroke-opacity=".3" stroke-width="2" stroke-linecap="round"/>`,stool=(x,y)=>inked(box(x-3,y+8,6,310-y-8,K,2)+box(x-26,309,52,8,K,4)+box(x-32,y,64,10,P,5));
 const floor=`<rect x="0" y="318" width="400" height="12" fill="#000" opacity=".12"/><path d="M0 318H400" stroke="${K}" stroke-width="1.500"/>`;
 let b='',ar=[];
 // 横向きに座る人。f=1で右向き。hip は腰の位置、施術者は緑の服
 const sit=(x,y,f,cl,lean=0,knee=54)=>inked(tube([[x-2*f,y,17],[x+26*f,y+1,15],[x+knee*f,y+3,11.500],[x+(knee+1)*f,y+34,10.500],[x+(knee-1)*f,306,6.500]],P,f)+shoe(x+knee*f,313,f)+tube([[x+(6+lean)*f,y-104,7.500],[x+(8+lean)*f,y-122,7]],S,f)+tube([[x+(3+lean)*f,y-90,15],[x+(2+lean*.7)*f,y-68,20],[x+lean*.3*f,y-36,18],[x-1*f,y-4,19]],cl,-f))+crease(`M${x+12*f} ${y-14}Q${x+4*f} ${y-9} ${x-9*f} ${y-12}M${x+10*f} ${y-26}Q${x+3*f} ${y-22} ${x-4*f} ${y-23}`,.22,1.200);
 const arm=(a,e,w,cl,sd=1)=>{const m=[a[0]+(e[0]-a[0])*.62,a[1]+(e[1]-a[1])*.62];return inked(tube([[...m,7.600],[...e,7.300],[(e[0]+w[0])/2,(e[1]+w[1])/2,6.800],[...w,4.800]],S,sd)+tube([[...a,10.500],[m[0],m[1],9.800]],cl,sd))};
 const lying=()=>{const pr=po==='prone',sd=po==='side',kn=id==='quad',an=pr&&(id==='hams'||id==='calf');
  const leg=pr?[[200,208,22],[242,212,18],[284,216,13],[312,an?210:213,14.500],[350,an?210:219,8]]:sd?[[202,206,25],[240,204,20],[272,199,15],[304,208,14],[344,221,8]]:[[200,210,20],[240,kn?207:212,19],[282,kn?201:216,13.500],[312,212,13],[350,221,8]];
  const back=sd?inked(tube([[210,212,17],[256,216,15],[292,218,12],[326,221,11],[352,223,7]],K,0)):'';
  const foot=pr?inked(tube([[352,an?211:219,7],[362,an?219:222,6],[370,an?226:225,4]],S)):sd?inked(tube([[346,221,7],[358,219,6],[368,216,4]],S)):inked(tube([[353,221,8],[359,207,6.500],[360,194,4]],S));
  const torso=pr?[[88,209,17],[116,208,22],[150,209,21],[176,208.500,20.500],[204,208,22]]:sd?[[90,206,20],[112,205,26],[146,208,22],[172,210,20.500],[200,207,25]]:[[88,210,17],[114,206.500,23],[150,209,20.500],[180,210,19.500],[204,210,20]];
  const prop=(an?rest(330,217,42,14):'')+(kn?rest(270,214,30,17):'')+(id==='gme'?rest(262,206,44,11):'')+(sd?rest(24,214,66,17):pr?rest(34,221,44,10):rest(28,221,52,10));
  const hd=sd?front(53,199,-90):side(52,pr?207:204,-90,pr?-1:1,1),neck=inked(tube([[66,pr?209:207,9],[88,209,10]],S));
  const am=sd?inked(tube([[112,208,8],[134,218,7],[110,223,5.200],[98,222,4.500]],S)+tube([[106,204,12],[122,212,10.500]],W)):arm([106,209],[152,217],[190,222],W)+inked(tube([[190,222,4.800],[200,223,5],[211,225,3]],S,0));
  return inked(prop)+back+foot+inked(tube(leg,P))+neck+inked(tube(torso,W))+crease('M138 226Q150 219 158 222M182 224Q190 214 199 212M120 226Q126 221 131 222',.2,1.200)+crease('M262 210Q274 206 284 209M300 218Q312 214 322 217',.25,1.200)+hd+am};
 if(['prone','supine','side'].includes(po)){const tx=Math.min(300,Math.max(120,c0[0]+(id==='calf'?-26:10))),l=step===1?u*5:0,X=(n)=>tx+n,Y=n=>n+l,two=id==='scap',L=two?[c[0]-24,c[1]+5]:[c[0]-9,c[1]],R=two?[c[0]+20,c[1]+3]:[c[0]+10,c[1]+1],tip=/pads|tips/.test(h)?-10:0;
  b+=inked(`<path d="M${X(-13)} ${Y(82)}Q${X(-34)} ${Y(86)} ${X(-39)} ${Y(100)}L${X(-30)} ${Y(142)}Q${X(-28)} 172 ${X(-32)} 240H${X(32)}Q${X(28)} 172 ${X(30)} ${Y(142)}L${X(39)} ${Y(100)}Q${X(34)} ${Y(86)} ${X(13)} ${Y(82)}Z" fill="${TC}"/><path d="M${X(-8)} ${Y(64)}V${Y(80)}L${X(-13)} ${Y(83)}L${X(0)} ${Y(104)}L${X(13)} ${Y(83)}L${X(8)} ${Y(80)}V${Y(64)}Z" fill="${S}"/>`)+`<path d="M${X(-8)} ${Y(68)}Q0 0 0 0L0 0Q${X(0)} ${Y(82)} ${X(8)} ${Y(68)}V${Y(74)}Q${X(0)} ${Y(84)} ${X(-8)} ${Y(76)}Z" fill="none"/><path d="M${X(-8)} ${Y(70)}Q${X(0)} ${Y(80)} ${X(8)} ${Y(70)}V${Y(75)}Q${X(0)} ${Y(86)} ${X(-8)} ${Y(75)}Z" fill="#000" opacity=".1"/>`
   +`<path d="M${X(-13)} ${Y(83)}L${X(0)} ${Y(104)}L${X(13)} ${Y(83)}" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2"/>`+crease(`M${X(0)} ${Y(105)}V${Y(128)}M${X(9)} ${Y(122)}H${X(23)}V${Y(136)}H${X(9)}Z`,.45,1.100)+front(tx,Y(46))+bed(16,388)+lying()+(step===2&&end==='up'?mk(...(two?[(L[0]+R[0])/2,c0[1]+8]:[c0[0]+1,c0[1]+7]),two?30:17,8):mk((L[0]+R[0])/2,c[1]+5,two?32:21,10));
  b+=arm([X(-32),Y(101)],[X(-41),Y(147)],[L[0],L[1]-15+tip],TC,1)+arm([X(32),Y(101)],[X(41),Y(147)],[R[0],R[1]-15+tip],TC,-1)+hf(...L,h,1)+hf(...R,h,-1)+lb(tx+(tx>200?-60:60),50,'施術者')+lb(54,two?146:168,'相手');
  if(step===1)ar=two?[[c0[0]-50,166,c0[0]-74,166],[c0[0]+50,166,c0[0]+74,166]]:[[c0[0]+(tx>c0[0]?-46:46),c0[1]-56,c0[0]+(tx>c0[0]?-31:31),c0[1]-14]];
  if(step===2)ar=end==='slide'?two?[[c0[0]+64,170,c0[0]+64,136]]:[[c0[0]+40,c0[1]-20,c0[0]+78,c0[1]-20]]:[[c0[0]+(tx>c0[0]?-40:40),c0[1]-14,c0[0]+(tx>c0[0]?-52:52),c0[1]-54]]}
 else if(po==='seat'){const w=[c[0]+22,c[1]-8];
  b+=inked(tube([[277,196,16],[276,240,14],[276,304,7]],P,-1)+shoe(277,313,-1)+tube([[268,104,7.500],[262,84,7]],S)+tube([[268,116,16],[272,142,20],[272,172,18],[274,208,19]],TC))+crease('M262 200Q272 206 286 202M262 186Q270 190 280 187',.22,1.200)+side(256,72,8,-1);
  b+=inked(box(207,158,8,160,K,2)+box(131,262,8,56,K,2)+box(208,150,9,72,P,4)+box(124,252,92,11,P,5))+sit(182,236,-1,W,0,66)+side(171,100,4,-1)+mk(c0[0]-3,c0[1]+4,14,9,30)+arm([184,158],[178,204],[138,222],W,-1)+inked(tube([[138,222,4.800],[129,224,5],[118,227,3]],S,0))+arm([264,122],[242,152],w,TC,-1)+hs(...c,-2,h,-1)+lb(318,62,'施術者')+lb(108,84,'相手');
  if(step===1)ar=[[c0[0]+18,c0[1]-62,c0[0]+7,c0[1]-26]];if(step===2)ar=[[214,100,214,62]]}
 else if(po==='head'){b+=bed(120,396)+stool(60,252)+sit(60,236,1,TC,8,50)+side(76,98,12);
  b+=inked(rest(136,222,46,9)+tube([[290,211,19],[330,212,18],[398,214,14]],P)+tube([[170,212,8.500],[192,210,10]],S)+tube([[190,210,17],[216,207,23],[252,209,20.500],[292,211,19.500]],W))+crease('M240 226Q252 219 262 222M276 226Q284 216 294 216',.2,1.200)+side(154,205,-90,1,1)+arm([208,210],[254,217],[292,222],W)+inked(tube([[292,222,4.800],[302,223,5],[313,225,3]],S,0))+mk(158,222,12,8)+arm([72,150],[90,194],[c[0]-23,c[1]+1],TC)+hs(c[0]+2,c[1]+3,-12,h)+lb(132,82,'施術者')+lb(218,174,'相手');
  if(step===1)ar=[[152,140,152,174]];if(step===2)ar=[[124,196,100,170]]}
 else if(po==='foot'){const z=step===2?-u*12:0;b+=bed(8,300)+stool(350,252)+sit(350,236,-1,TC,8,50)+side(334,98,-12,-1);
  b+=inked(rest(0,221,40,10)+tube([[132,210,20],[176,212,18.500],[214,216,13.500],[240,212,13.500],[270,220,8]],P)+tube([[272,220,8],[278,206,7],[280,190,4.500]],S)+tube([[274,226,5],[283,212,4],[284,193,3]],S,0)+tube([[24,210,9],[36,210,10]],S)+tube([[32,210,17],[56,207,23],[94,209,20.500],[136,210,20]],W))+crease('M80 226Q92 219 102 222M116 224Q124 214 134 212M196 212Q208 209 218 212',.2,1.200)+side(8,204,-90,1,1)+arm([46,210],[92,217],[128,222],W)+inked(tube([[128,222,4.800],[138,223,5],[149,225,3]],S,0))+mk(284,206,7,14,4);
  const g=[c0[0]+2-press*.6,c0[1]+1+z];b+=arm([338,150],[326,190],[g[0]+22,g[1]-8],TC,-1)+hs(...g,0,h,-1)+lb(272,84,'施術者')+lb(76,170,'相手');
  if(step===1)ar=[[336,226,304,217]];if(step===2)ar=[[262,214,262,176]]}
 else{b+=stool(68,250)+stool(302,250)+inked(box(178,214,12,98,K,2)+box(152,309,64,8,K,4)+box(120,205,126,11,P,4)+rest(128,197,82,9))+sit(68,234,1,W,4,54)+sit(302,234,-1,TC,6,54)+side(81,96,5)+side(289,96,-6,-1);
  b+=arm([76,152],[108,190],[196,190],W)+inked(tube([[196,190,5],[208,190,6],[222,192,2.800]],S,0)+tube([[202,188,2.800],[211,184,2.300]],S,0))+mk(c0[0],c0[1]+4,19,7)+arm([290,152],[262,186],[224,184],TC,-1)+hs(202,186,2,'palm',-1)+arm([286,148],[232,172],[c[0]+22,c[1]-8],TC,-1)+hs(...c,-4,h,-1)+lb(340,80,'施術者')+lb(34,80,'相手');
  if(step===1)ar=[[136,118,136,158]];if(step===2)ar=[[128,160,128,120]]}
 return wrap('0 0 400 330',floor+b+arr(ar),t)}
// 運動・手技の図。u は前の姿勢からの進み(0〜1)
function figure(x,step,u=1){const t=x.n+'：'+x.steps[step][0];if(ST[x.id])return scene(x.id,step,step?u:1,t);const a=x.steps[Math.max(0,step-1)][2],b=x.steps[step][2];
 if(x.back){const v=[0,u,1-u][step];return back(x.back,{...b,lift:x.id==='shru'?v:0,sq:x.id==='retr'?v:0},t)}
 return pose(mix(a,b,u),t)}
const handNote=x=>`<div class="hp">${hand(ST[x.id][2])}<p>当てる所<b>${HAND[ST[x.id][2]][0]}</b>施術者の位置<b>${ST[x.id][3]}</b></p></div>`;
