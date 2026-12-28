// 図: 運動の動き、施術者の手と姿勢。どちらも監修前の案
const lerp=(a,b,u)=>typeof a==='number'&&typeof b==='number'?a+(b-a)*u:Array.isArray(a)&&Array.isArray(b)?a.map((x,i)=>lerp(x,b[i],u)):b;
// 2つの姿勢の間をつくる。片方にしかない手足は、もう片方の同じ側で補う
function mix(a,b,u){if(!a||a===b)return b;const o={...b},sub={leg2:'leg',arm2:'arm'};
 for(const k of['head','sh','hip','leg','arm','leg2','arm2','ft','ha']){const p=a[k]??a[sub[k]],q=b[k]??b[sub[k]];if(a[k]===undefined&&b[k]===undefined)continue;o[k]=lerp(p??(k==='ft'?[-22,4]:0),q??(k==='ft'?[-22,4]:0),u)}
 if(a.hair&&b.hair){const n=b.hair.match(/-?\d+(\.\d+)?/g),m=a.hair.match(/-?\d+(\.\d+)?/g);let i=0;o.hair=b.hair.replace(/-?\d+(\.\d+)?/g,()=>{const v=lerp(+m[i],+n[i],u);i++;return v})}
 o.a=b.a;o.table=a.table||b.table;o.wall=a.wall||b.wall;return o}
const ease=u=>u<=0?0:u>=1?1:(1-Math.cos(Math.PI*u))/2;
// 手: 当てる所を色で示す
const HAND={pads:['指の腹',[[24,16],[42,8],[60,10],[77,22]]],pinch:['親指と指の腹',[[8,57],[24,16],[42,8]]],heel:['手のひらの付け根',0,[49,91,23,9]],palm:['手のひら全体',0,[49,72,24,22]],thumb:['親指の腹',[[8,57]]],tips:['指先',[[24,14],[42,6],[60,8],[77,20]]],both:['両手の手のひら',0,[49,72,24,22]]};
function hand(k){const [n,d,e]=HAND[k];return`<svg viewBox="0 0 100 106" class="hand" role="img" aria-label="当てる所：${n}"><g stroke="var(--skin)" stroke-width="13" stroke-linecap="round"><path d="M31 56L24 16M43 52L42 8M57 52L60 10M68 58L77 22M30 82L8 57"/></g><rect x="24" y="47" width="50" height="54" rx="17" fill="var(--skin)"/>${d?d.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="7.5" fill="var(--mark)"/>`).join(''):`<ellipse cx="${e[0]}" cy="${e[1]}" rx="${e[2]}" ry="${e[3]}" fill="var(--mark)"/>`}</svg>`}
// 手技ごとの [相手の姿勢, 手を当てる点, 当てる所, 施術者の位置, 3番目の手順の動き(up=離す, slide=ずらす)]
const ST={trap:['seat',[190,126],'pinch','相手の後ろに立つ','up'],levn:['seat',[194,124],'pads','相手の後ろに立つ','up'],
inf:['prone',[122,186],'pads','相手の横に立つ','up'],ero:['prone',[166,186],'palm','相手の横に立つ','slide'],glu:['prone',[207,188],'heel','相手の横に立つ','up'],hams:['prone',[242,195],'palm','相手の横に立つ','slide'],calf:['prone',[306,198],'palm','相手の横に立つ','slide'],
quad:['supine',[242,192],'palm','相手の横に立つ','slide'],scap:['side',[122,188],'both','相手の横に立つ','slide'],qlu:['side',[172,184],'pads','相手の背中側に立つ','up'],gme:['side',[206,182],'pads','相手の横に立つ','up'],
subo:['head',[150,226],'tips','相手の頭側に座る','up'],sole:['foot',[286,204],'thumb','相手の足側に座る','slide'],wext:['arm',[150,184],'pads','相手の前に座る','up'],wflx:['arm',[150,184],'heel','相手の前に座る','up']};
const TC='#1d5c63';
function scene(id,step,u,t){const [po,c0,h,,end]=ST[id],pl=(a,c,w)=>`<polyline points="${a.map(p=>p.join(' ')).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const press=step===1?u*5:0,dx=step===2&&end==='slide'?u*22-4:0,dy=step===2&&end==='up'?-u*20:press,c=[c0[0]+dx,c0[1]+dy];
 const hd=(x,y,face)=>`<circle cx="${x}" cy="${y}" r="22" fill="var(--skin)"/><path d="M-22 0A22 22 0 0 1 22 0Q0 -10 -22 0Z" transform="translate(${x} ${y}) rotate(${face})" fill="var(--pants)"/>`;
 const S='var(--skin)',A='var(--shade)',P='var(--pants)',W='var(--cloth)',K='var(--dark)',lb=(x,y,s)=>`<text x="${x}" y="${y}" font-size="17" font-weight="700" fill="var(--ink)" text-anchor="middle">${s}</text>`,hn=(x,y)=>`<circle cx="${x}" cy="${y}" r="10" fill="${S}" stroke="var(--mark)" stroke-width="4"/>`;
 let b='',ar=[];const bed=(a,z)=>`<path d="M${a} 232H${z}V246H${a}ZM${a+16} 246H${a+28}V318H${a+16}ZM${z-28} 246H${z-16}V318H${z-28}Z" fill="${K}"/>`,floor=pl([[0,320],[400,320]],K,4);
 if(['prone','supine','side'].includes(po)){const tx=Math.min(300,Math.max(120,c0[0]+(id==='calf'?-26:10))),l=step===1?u*6:0;
  b+=`<path d="M${tx-40} 236V${116+l}Q${tx-40} ${88+l} ${tx-12} ${86+l}H${tx+12}Q${tx+40} ${88+l} ${tx+40} ${116+l}V236Z" fill="${TC}"/>`+pl([[tx,88+l],[tx,64+l]],S,18)+hd(tx,48+l,0)+bed(16,388);
  b+=po==='side'?pl([[196,206],[262,186],[322,212]],K,28)+pl([[196,206],[268,196],[336,214]],P,30)+pl([[92,204],[190,205]],W,50)+hd(52,204,-90)+pl([[100,206],[132,216],[96,218]],A,13)
   :pl([[195,212],[285,214],[356,215]],P,32)+pl([[356,215],po==='prone'?[372,222]:[366,198]],K,13)+pl([[92,208],[190,210]],W,44)+hd(54,206,po==='prone'?0:180)+pl([[104,212],[150,220],[192,222]],A,13);
  const two=id==='scap',L=two?[c[0]-24,c[1]+6]:[c[0]-7,c[1]],Q=two?[c[0]+18,c[1]+4]:[c[0]+9,c[1]+1];
  b+=pl([[tx-32,112+l],[tx-40,152+l],L],TC,20)+pl([[tx+32,112+l],[tx+40,152+l],Q],TC,20)+hn(...L)+hn(...Q)+lb(tx+(tx>200?-72:72),54,'施術者')+lb(54,174,'相手');
  if(step===1)ar=two?[[c0[0]-48,152,c0[0]-72,152],[c0[0]+66,152,c0[0]+92,152]]:[[c0[0]+(tx>c0[0]?-34:34),c0[1]-62,c0[0]+(tx>c0[0]?-22:22),c0[1]-22]];
  if(step===2)ar=end==='slide'?two?[[c0[0]+56,166,c0[0]+56,134]]:[[c0[0]+28,c0[1]-22,c0[0]+68,c0[1]-22]]:[[c0[0]+(tx>c0[0]?-28:28),c0[1]-22,c0[0]+(tx>c0[0]?-38:38),c0[1]-60]]}
 else if(po==='seat'){b+=`<path d="M124 252H216V264H124ZM206 160H216V318H206ZM130 264H140V318H130Z" fill="${K}"/>`+pl([[272,206],[276,306]],P,34)+pl([[276,310],[258,312]],K,15)+pl([[266,122],[272,206]],TC,46)+pl([[262,104],[256,78]],S,18)+hd(252,62,-20)
   +pl([[176,234],[112,236],[110,304]],P,34)+pl([[110,309],[92,311]],K,15)+pl([[178,150],[178,228]],W,48)+pl([[176,132],[172,104]],S,20)+hd(168,88,20)+pl([[180,152],[172,200],[128,218]],A,17)+pl([[260,124],[230,150],[c[0]+8,c[1]]],TC,21)+hn(...c)+lb(316,58,'施術者')+lb(108,80,'相手');
   if(step===1)ar=[[c0[0]+20,c0[1]-60,c0[0]+8,c0[1]-20]];if(step===2)ar=[[c0[0]+10,c0[1]-22,c0[0]+22,c0[1]-60]]}
 else if(po==='head'){b+=bed(120,396)+`<path d="M24 256H92V266H24ZM52 266H64V318H52Z" fill="${K}"/>`+pl([[60,238],[112,256],[108,306]],P,32)+pl([[108,309],[126,311]],K,15)+pl([[66,150],[60,234]],TC,46)+pl([[70,130],[76,106]],S,18)+hd(80,90,20)+pl([[300,212],[396,214]],P,32)+pl([[196,210],[290,210]],W,44)+pl([[176,212],[196,210]],S,18)+hd(152,208,180)+pl([[206,214],[250,222],[290,222]],A,13)+pl([[70,152],[92,196],[c[0]-14,c[1]]],TC,20)+hn(c[0]-4,c[1])+lb(136,88,'施術者')+lb(214,176,'相手');
   if(step===1)ar=[[150,150,150,180]];if(step===2)ar=[[110,196,86,170]]}
 else if(po==='foot'){b+=bed(8,300)+`<path d="M316 256H384V266H316ZM344 266H356V318H344Z" fill="${K}"/>`+pl([[346,238],[318,254],[320,306]],P,32)+pl([[320,309],[302,311]],K,15)+pl([[344,150],[348,234]],TC,46)+pl([[340,130],[334,106]],S,18)+hd(330,90,-20)+pl([[126,212],[200,214],[268,215]],P,32)+pl([[270,214],[280,190]],S,16)+pl([[34,210],[120,210]],W,44)+hd(14,208,180)+pl([[44,214],[90,222],[126,222]],A,13)+pl([[340,152],[318,190],[c[0]+12,c[1]-(step===2?u*8:0)]],TC,20)+hn(c0[0]+4-press,c0[1]-(step===2?u*14:0))+lb(270,88,'施術者')+lb(74,176,'相手');
   if(step===1)ar=[[340,216,308,208]];if(step===2)ar=[[258,206,258,172]]}
 else{b+=`<path d="M128 206H238V217H128ZM176 217H190V318H176ZM36 252H104V262H36ZM64 262H76V318H64ZM262 252H330V262H262ZM290 262H302V318H290Z" fill="${K}"/>`+pl([[72,236],[126,238],[128,304]],P,32)+pl([[128,309],[146,311]],K,15)+pl([[74,150],[72,230]],W,46)+pl([[78,130],[82,106]],S,18)+hd(84,90,20)+pl([[80,152],[110,192],[212,194]],A,18)
   +pl([[294,236],[240,240],[238,304]],P,32)+pl([[238,309],[220,311]],K,15)+pl([[288,150],[294,230]],TC,46)+pl([[284,130],[278,106]],S,18)+hd(276,90,-20)+pl([[282,152],[256,184],[214,190]],TC,17)+hn(208,190)+pl([[280,150],[218,166],[c[0]+10,c[1]-2]],TC,20)+hn(...c)+lb(336,86,'施術者')+lb(30,86,'相手');
   if(step===1)ar=[[150,118,150,158]];if(step===2)ar=[[150,158,150,118]]}
 return wrap('0 0 400 330',floor+b+arr(ar),t)}
// 運動・手技の図。u は前の姿勢からの進み(0〜1)
function figure(x,step,u=1){const t=x.n+'：'+x.steps[step][0];if(ST[x.id])return scene(x.id,step,step?u:1,t);const a=x.steps[Math.max(0,step-1)][2],b=x.steps[step][2];
 if(x.back){const v=[0,u,1-u][step];return back(x.back,{...b,lift:x.id==='shru'?v:0,sq:x.id==='retr'?v:0},t)}
 return pose(mix(a,b,u),t)}
const handNote=x=>`<div class="hp">${hand(ST[x.id][2])}<p>当てる所<b>${HAND[ST[x.id][2]][0]}</b>施術者の位置<b>${ST[x.id][3]}</b></p></div>`;
