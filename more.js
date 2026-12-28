// 追加の画面と機能: 検索、回数カウント、記録、保存一覧、運動を渡す、監修者の確認
// 運動を渡すリンクの先。GitHub Pages など普通のサイトでは、開いているページ自身を使う
const onWeb=()=>!window.claude?.use,appUrl=()=>onWeb()?location.href.split('#')[0]:'https://claude.ai/artifact/FcdAyuJ34T3ZmpVwFYMqP7';
const today=(d=new Date)=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const every=[...D.pro,...D.self],byId=id=>every.find(x=>x.id===id);
// ---- 検索 ----
const norm=t=>t.toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/[\s・、。（）]/g,'');
const kana=t=>YR?t.replace(YR,w=>YOMI[w].split('|').map(p=>p.split(':')[1]||p).join('')):t;
// 困りごと → 部位。原因を判定せず、部位の一覧を出すだけ
const TRB=[['首や肩がこる',['neck','shoulder'],'肩こり 首こり くびこり 寝違え ストレートネック'],['腕が上がらない',['shoulder'],'腕が上がりにくい 五十肩 四十肩 肩が痛い 肩がいたい'],['手首や肘がつらい',['arm'],'手首が痛い 肘が痛い テニス肘 腱鞘炎'],['腰がつらい',['low'],'腰痛 腰が痛い 腰がいたい 反り腰 ぎっくり腰'],['お尻や脚の付け根がつらい',['hip'],'股関節が痛い お尻が痛い'],['膝がつらい',['knee'],'膝が痛い 膝がいたい 立ち上がりにくい 階段'],['ふくらはぎや足裏が張る',['foot'],'足裏が痛い かかとが痛い むくみ こむら返り つる'],['つまずきやすい',['foot','hip','knee'],'転びやすい ふらつく 転倒予防']];
let IX=null;const index=()=>IX||(IX=Object.fromEntries(every.map(x=>[x.id,norm([x.n,kana(x.n),x.k,kana(x.k),x.aim,RN[x.r],kana(RN[x.r]),V3.words(x.id)].join(' '))])));
function search(q){const w=q.trim().split(/\s+/).map(norm).filter(Boolean),tr=TRB.filter(t=>w.length&&w.every(k=>norm(t[0]+t[2]+kana(t[0]+t[2])).includes(k)));
 return{w,tr,items:D[s.mode].filter(x=>w.every(k=>index()[x.id].includes(k))||tr.some(t=>t[1].includes(x.r))),ids:w.length?V3.ids().filter(i=>w.every(k=>norm(V3.text(i)).includes(k))).slice(0,12):[]}}
// ---- 音 ----
let snd=store('snd')!==false,AC=null;
function beep(f=660,t=.12,at=0){if(!snd||!AC)return;try{const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime+at;o.frequency.value=f;g.gain.setValueAtTime(.18,n);g.gain.exponentialRampToValueAtTime(.001,n+t);o.connect(g).connect(AC.destination);o.start(n);o.stop(n+t)}catch{}}
const fin=()=>[660,880,1100].forEach((f,i)=>beep(f,.25,i*.18));
const audio=()=>{try{AC??=new(window.AudioContext||window.webkitAudioContext);AC.resume()}catch{}};
// ---- 一緒に動く: [回数, 動く秒, 保つ秒, 戻す秒, 左右] ----
const GO={chin:[5,2,5,2,1],shru:[5,2,3,1,1],wstr:[2,3,15,3,2],curl:[10,3,1,3,1],k2c:[2,3,15,3,2],tilt:[10,2,5,2,1],brid:[10,2,3,3,1],hext:[10,2,3,2,2],slr:[10,2,5,3,2],kext:[10,2,5,3,2],heel:[10,2,2,3,1],cstr:[2,3,20,3,2],pend:[1,0,30,0,1],wall:[5,4,5,4,1],retr:[10,2,5,2,1]};
// 渡された運動に回数の指定があれば、それを使う
const goOf=id=>{const c=[...GO[id]];if(plan?.n?.[id])c[0]=plan.n[id];return c};
// 回数だけを差し替え、「左右」などの条件は残す
const doseOf=(x,n)=>x.meta.slice(1).map(m=>n?.[x.id]&&/\d+回/.test(m)?m.replace(/(\d+〜)?\d+回/,n[x.id]+'回'):m);
let G=null,gt=0;const now=()=>performance.now();
function start(){audio();G={id:s.id,rep:0,side:0,ph:0,t:now(),stop:0};vw.self='2d';s.step=0;s.done=false;clearInterval(gt);gt=setInterval(gtick,50);draw();beep()}
function quit(){clearInterval(gt);G=null}
const dur=()=>{const c=goOf(G.id);return[3,c[1],c[2],c[3],8][G.ph]*1000};
function gtick(){if(!G||G.stop)return;if(now()-G.t>=dur())next();if(G)paintGo()}
function next(){const c=goOf(G.id);G.t=now();
 if(G.ph===0)G.ph=1;else if(G.ph===1)G.ph=2;else if(G.ph===2)G.ph=3;
 else if(G.ph===4){G.ph=1;G.side++;G.rep=0}
 else if(++G.rep<c[0])G.ph=1;else if(G.side+1<c[4])G.ph=4;else{quit();fin();s.done=true;s.step=2;draw();$('rec')?.scrollIntoView({block:'center'});return}
 if(!dur())return next();beep(G.ph===2?880:G.ph===4?520:660)}
function paintGo(){const x=byId(G.id),c=goOf(G.id),e=G.stop||now(),f=Math.min(1,(e-G.t)/(dur()||1)),st=[0,1,1,2,0][G.ph],u=G.ph===2?(G.id==='pend'?(1-Math.cos(f*Math.PI*30))/2:1):G.ph===0||G.ph===4?1:ease(f);
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;if($('fgs'))$('fgs').innerHTML=figure(x,st,calm?1:u);
 if(!$('g-n'))return;$('g-n').textContent=G.ph===0||G.ph===4?'':`${G.rep+1} / ${c[0]}回`;$('g-s').textContent=Math.max(1,Math.ceil((dur()-(e-G.t))/1000));
 const m=G.ph===0?'用意':G.ph===4?'反対側に変える':G.ph===2?(G.id==='pend'?'ゆれを続ける':'そのまま保つ'):x.steps[st][0],l=(c[4]>1?(G.side?'反対側：':'片側：'):'')+m;if($('g-m').dataset.t!==l){$('g-m').dataset.t=l;$('g-m').textContent=l;furi($('g-m').parentElement);
  if(s.step!==st){s.step=st;for(let i=0;i<3;i++)$('s-'+i)?.toggleAttribute('aria-current',false);$('s-'+st)?.setAttribute('aria-current','step')}$('cap').textContent=x.steps[st][0];furi($('cap'))}}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&G&&!G.stop){G.stop=now();draw()}});
const goPanel=x=>{const c=goOf(x.id);return`<div class="chk" id="go"><h3>一緒に動く</h3>${G?`<div class="cnt"><b id="g-s" role="timer"></b><span><strong id="g-m" data-t=""></strong><span id="g-n"></span></span></div><div class="nav"><button id="g-stop">${G.stop?'続ける':'一時停止'}</button><button id="g-quit">やめる</button><button id="g-snd" aria-pressed="${snd}">音</button></div>`:`<p style="margin:0">${x.id==='pend'?'30秒間、ゆれを続けます。':`${c[4]>1?'左右それぞれ':''}${c[0]}回。${c[2]>1?`1回ごとに${c[2]}秒保ちます。`:'ゆっくり動かします。'}`}図と音に合わせて動いてください。</p><button id="g-go" class="go">運動を始める</button><div class="nav"><button id="g-snd" aria-pressed="${snd}">音</button></div>`}</div>`};
// ---- 図の見本の動き ----
let still=store('still')??matchMedia('(prefers-reduced-motion:reduce)').matches,raf=0,ft=0;
function loop(){cancelAnimationFrame(raf);const x=byId(s.id),st=s.step,t0=now();if(still||G||s.view!=='home'||$('fig').hidden||!$('fgs')||(!st&&!ST[x.id]))return;
 const f=()=>{raf=requestAnimationFrame(f);const t=now();if(t-ft<33)return;ft=t;const p=((t-t0)/1000)%5;if($('fgs'))$('fgs').innerHTML=figure(x,st,p<2?ease(p/2):p<3.6?1:1-ease((p-3.6)/1.2))};if(ST[x.id]&&!st)return;f()}
// ---- 記録: 本人だけが読める場所(data/users/<id>)。使えないときは端末内 ----
let ME=null,dbs=null;const redo=()=>{if(['log','plan','karte'].includes(s.view)&&!KE)draw()};
// まず端末に置き、保存先に届いたら端末から消す
function box(key,path,ok){let mem=store(key)||[],busy=0;const put=m=>{mem=m;store(key,m)};
 const b={rows:[],state:'wait',col:()=>dbs.collection('data/users/'+ME+path),all:()=>[...new Map([...b.rows,...mem].filter(e=>e&&typeof e==='object').map(e=>[e.id,e])).values()].filter(ok),
 async push(){if(!ME||busy)return;busy=1;let bad=0;while(mem.length&&!bad){const e=mem[0];try{await b.col().doc(e.id).set(e);b.rows=[...b.rows.filter(q=>q.id!==e.id),e];put(mem.filter(q=>q!==e));b.state='ok'}catch{bad=1;b.state='local'}}busy=0;redo()},
 add(e){put([...mem.filter(q=>q.id!==e.id),e]);b.push()},
 async del(id){if(b.rows.some(e=>e.id===id))try{await b.col().doc(id).delete();b.rows=b.rows.filter(e=>e.id!==id)}catch{s.msg='削除できませんでした。通信を確かめて、もう一度試してください。';return draw()}put(mem.filter(e=>e.id!==id));draw()},
 on(){b.col().limit(1000).onSnapshot(q=>{b.rows=q.docs.map(d=>d.data());if(!q.metadata.fromCache&&b.state==='wait'){b.state='ok';b.push()}redo()},()=>{b.state='local';redo()})}};return b}
const isDay=d=>/^\d{4}-\d\d-\d\d$/.test(d),LG=box('log','',e=>byId(e.x)&&isDay(e.day)),KT=box('karte','/lists/karte',e=>isDay(e.day));
const merged=()=>LG.all().sort((a,b)=>a.at<b.at?1:-1),lost=()=>{for(const b of[LG,KT])if(b.state==='wait')b.state='local'};
setTimeout(()=>{lost();redo()},10000);
async function connect(){if(!window.claude?.use){lost();RV.state='local';return redo()}
 claude.use('downloads').then(d=>{DL=d}).catch(()=>{});
 try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);dbs=db;const id=await user?.id();if(!db||!id){lost();RV.state='local';if(s.view==='review')say();return redo()}
  ME=id;RV.user=user;RV.can=await user.canEdit();LG.on();KT.on();reviewOn();if(s.view==='review')draw()}catch{lost();redo()}}
const pain=(id,v,l)=>`<fieldset class="pain"><legend>${l}</legend><div>${[...Array(11).keys()].map(i=>`<button id="${id}-${i}" data-${id}="${i}" aria-pressed="${v===i}">${i}</button>`).join('')}</div><p><span>0 痛みなし</span><span>10 最も強い痛み</span></p></fieldset>`;
const recPanel=x=>`<div class="chk" id="rec"><h3>${s.done?'おつかれさまでした':'終わったら記録する'}</h3>${s.saved?`<p style="margin:0" role="status">記録しました。</p>${advice()}<div class="nav"><button id="to-log">記録を見る</button></div>`:`${pain('post',s.post,'運動後の痛み')}<button id="save" class="go" ${s.post===undefined?'disabled':''}>今日やったと記録</button>`}</div>`;
// 記録からの注意。数字は監修前の目安
const days=()=>{const m={};for(const e of merged().reverse()){const d=m[e.day]??={day:e.day,pre:-1,post:0,n:0};if(e.pre>=0)d.pre=Math.max(d.pre,e.pre);d.post=e.post;d.n++}return Object.values(m)};
function advice(){const l=merged()[0],d=days().filter(q=>q.pre>=0).slice(-3);if(!l)return'';
 if(l.post>=7||(d.length===3&&d[0].pre<d[1].pre&&d[1].pre<d[2].pre))return`<p class="stop">${l.post>=7?'痛みが強くなっています。':'直近3日の記録で、痛みが強くなり続けています。'}運動を休み、医療機関に相談してください。</p>`;
 if(l.pre>=0&&l.post-l.pre>=2)return'<p class="warn">運動の後に痛みが増えています。痛みが落ち着くまで休んでください。続くときは医療機関に相談してください。</p>';return''}
let CH=[],CL='運動';function chart(d=days().slice(-14),l='運動'){CH=d;CL=l;if(!d.length)return'';const W=Math.min(560,innerWidth-34),H=210,P=W-60,x=i=>40+(d.length<2?P/2:i*(P/(d.length-1))),y=v=>180-v*16,ser=(k,c)=>{const p=d.map((q,i)=>[x(i),y(q[k]),q[k]]).filter(q=>q[2]>=0);return`<polyline points="${p.map(q=>q[0]+' '+q[1]).join(' ')}" fill="none" stroke="var(${c})" stroke-width="2"/>`+p.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="5" fill="var(${c})" stroke="var(--bg)" stroke-width="2"/>`).join('')};
 return`<div class="lg"><span><i style="background:var(--c1)"></i>${l}前</span><span><i style="background:var(--c2)"></i>${l}後</span></div><svg id="ch" viewBox="0 0 ${W} ${H}" role="img" aria-label="日ごとの痛みの変化。数字は下の一覧にもあります">${[0,5,10].map(v=>`<path d="M32 ${y(v)}H${W-12}" stroke="var(--line)"/><text x="24" y="${y(v)+5}" text-anchor="end" font-size="16" fill="var(--sub)">${v}</text>`).join('')}${ser('pre','--c1')}${ser('post','--c2')}${d.map((q,i)=>(i===0||i===d.length-1)?`<text x="${x(i)}" y="205" text-anchor="${d.length<2?'middle':i?'end':'start'}" font-size="16" fill="var(--sub)">${md(q.day)}</text>`:'').join('')}${d.map((q,i)=>`<rect data-h="${i}" x="${x(i)-Math.min(20,P/2/d.length)}" y="10" width="${Math.min(40,P/d.length)}" height="180" fill="transparent"/>`).join('')}</svg><p id="tip" role="status">点に触れると、その日の数字が出ます。</p>`}
const md=d=>`${+d.slice(5,7)}/${+d.slice(8)}`;
const tip=e=>{const h=e.target.dataset?.h;if(h===undefined||!$('tip'))return;const q=CH[h];if(q){$('tip').textContent=`${md(q.day)}　${CL}前 ${q.pre<0?'記録なし':q.pre}　${CL}後 ${q.post<0?'記録なし':q.post}`;furi($('tip'))}};
document.addEventListener('pointerover',tip);document.addEventListener('pointerdown',tip);
// ---- 運動を渡す ----
let give={ids:store('give')||[],f:store('give-f')||1,n:store('give-n')||{},k:store('give-k')||''},plan=store('plan');
// 渡す運動は、書きかけのカルテがあればその中身を使い、変えたらカルテにも書く。前の人の選択は残さない
function giveIn(){const k=store('kd');if(k)give={ids:[...(k.ex||[])],f:k.exf||1,n:{...k.exn},k:k.id};else if(give.k)give={ids:[],f:1,n:{},k:''};giveKeep()}
function giveKeep(){store('give',give.ids);store('give-n',give.n);store('give-f',give.f);store('give-k',give.k);const k=store('kd');if(k&&k.id===give.k){k.ex=give.ids;k.exn=give.n;k.exf=give.ids.length?give.f:0;store('kd',k)}}
const hashOf=()=>`plan-${give.f}-${give.ids.map(i=>i+(give.n[i]?'-n'+give.n[i]:'')).join('-')}`;
let QL=0;function qr(t){if(!window.qrcode){if(!QL){QL=1;const e=document.createElement('script');e.src='https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js';e.onload=draw;e.onerror=()=>{QL=2;draw()};document.head.append(e)}return QL===2?'<p>QRコードを作れませんでした。リンクを使ってください。</p>':''}
 const q=qrcode(0,'M');q.addData(t);q.make();const n=q.getModuleCount();let d='';for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))d+=`M${c+4} ${r+4}h1v1h-1z`;return`<svg class="qr" viewBox="0 0 ${n+8} ${n+8}" role="img" aria-label="運動を開くQRコード"><rect width="${n+8}" height="${n+8}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`}
// ---- 監修者の確認 ----
const RV={items:{},title:store('rv-t')||'',state:'wait',all:[],names:{},can:false,ready:false,busy:false,dirty:false},VD={ok:'正しい',fix:'直す',del:'削除'};
const sig=x=>{let h=0;for(const c of JSON.stringify([x.n,x.aim,x.meta,x.steps.map(q=>q.slice(0,2)),x.ng,x.miss,ST[x.id]?.slice(2)]))h=(h*31+c.charCodeAt())|0;return h};
{const d=store('rv');if(d)RV.items=d}
const vOK=o=>o&&typeof o==='object'?{v:VD[o.v]?o.v:'',note:String(o.note||''),h:o.h}:{v:'',note:''};
function reviewOn(){dbs.doc('reviews/'+ME).onSnapshot(d=>{if(d.metadata.fromCache)return;const first=!RV.ready;RV.ready=true;RV.state='ok';if(first){const o=d.data();if(o){RV.items={...(o.items||{}),...RV.items};RV.title=RV.title||String(o.title||'')}if(s.view==='review')draw();if(RV.dirty)saveR()}},()=>{RV.state='local';if(s.view==='review')say()});
 if(RV.can)dbs.collection('reviews').onSnapshot(async q=>{RV.all=q.docs.map(d=>({id:d.id,...d.data()}));try{RV.names=await RV.user.profiles(RV.all.map(r=>r.id))||{}}catch{}if(s.view==='review'&&$('rv-all')){$('rv-all').innerHTML=allR();furi($('rv-all'))}},()=>{})}
let rt=0;const say=m=>{const e=$('rv-s');if(e){e.textContent=m||(RV.state==='ok'?'入力は自動で保存されます。':RV.state==='wait'?'保存先に接続しています。入力はこの端末に残ります。':'共有の保存先を使えません。この端末にだけ残るので、最後に「結果をコピー」で送ってください。');furi(e)}};
function edR(){RV.dirty=true;store('rv',RV.items);store('rv-t',RV.title);clearTimeout(rt);rt=setTimeout(saveR,900);const e=$('rv-n');if(e)e.textContent=Object.values(RV.items).filter(o=>o.v).length}
async function saveR(){if(!RV.ready||RV.busy)return;RV.busy=true;RV.dirty=false;say('保存しています');try{await dbs.doc('reviews/'+ME).set({title:RV.title,items:RV.items,at:new Date().toISOString()});say('保存しました。')}catch{RV.state='local';say()}RV.busy=false;if(RV.dirty&&RV.state==='ok')saveR()}
const allR=()=>{const r=RV.all.filter(o=>o.items&&typeof o.items==='object');return r.length?r.map(o=>`<h4>${esc(RV.names[o.id]?.name||'名前を表示できない人')}${o.title?`（${esc(String(o.title))}）`:''}</h4><ul>${Object.entries(o.items).map(([k,q])=>[byId(k),vOK(q)]).filter(([x,q])=>x&&(q.v||q.note)).map(([x,q])=>`<li><b>${x.n}</b>：${VD[q.v]||'未判定'}${q.note?`。${esc(q.note)}`:''}${q.h!==undefined&&q.h!==sig(x)?'（直す前の内容への確認）':''}</li>`).join('')||'<li>まだ入力がありません。</li>'}</ul>`).join(''):'<p>まだ届いていません。</p>'};
const rText=()=>[`てあて帖 監修の結果 ${today()} ${RV.title}`,...every.map(x=>[x,vOK(RV.items[x.id])]).filter(([,q])=>q.v||q.note).map(([x,q])=>`${x.n}：${VD[q.v]||'未判定'} ${q.note}`)].join('\n');
const card=(x)=>{const q=vOK(RV.items[x.id]),old=q.h!==undefined&&q.h!==sig(x);return`<section class="rv"><div>${figure(x,1,1)}${ST[x.id]?handNote(x):''}</div><div><h3>${x.n}</h3><p style="margin:0">${x.aim}（${x.meta.join('、')}）</p><ol class="rs">${x.steps.map((t,i)=>`<li>${i+1}. <b>${t[0]}</b>　${t[1]}</li>`).join('')}</ol><p><b>注意すること</b>　${x.ng.join('。')}。</p><p><b>よくある失敗</b>　${x.miss.join('。')}。</p>${old?'<p class="warn">前に確認した後で、内容が変わっています。</p>':''}<div class="chips" role="group" aria-label="${x.n}の判定">${Object.entries(VD).map(([k,n])=>`<button id="rv-${x.id}-${k}" data-rv="${x.id}" data-v="${k}" aria-pressed="${q.v===k}">${n}</button>`).join('')}</div><label for="rn-${x.id}">コメント</label><textarea id="rn-${x.id}" data-rn="${x.id}" maxlength="1500">${esc(q.note)}</textarea></div></section>`};
// ---- ページごとの内容 ----
const itemBtn=x=>`<button id="i-${x.id}" data-i="${x.id}"><span>${x.n}</span><small>${RN[x.r]}・${x.meta[0]}</small></button>`;
const PG={
 saved(){const m=D[s.mode].filter(x=>favs[x.id]);return`<h2>保存した${s.mode==='pro'?'手技':'運動'}</h2><div id="list">${m.map(itemBtn).join('')||`<p>まだありません。${s.mode==='pro'?'手技':'運動'}のページで「保存」を押すと、ここに並びます。</p>`}</div>`},
 log(){const l=merged(),set=new Set(l.map(e=>e.day)),d0=new Date,ds=[...Array(28).keys()].map(i=>{const d=new Date(d0.getFullYear(),d0.getMonth(),d0.getDate()-27+i);return today(d)});
  return`<h2>運動の記録</h2><p>${LG.state==='ok'?'記録は、あなただけが見られます。':LG.state==='wait'?'記録を読み込んでいます。':'記録は、この端末にだけ残ります。'}</p>${s.msg?`<p class="warn" role="alert">${s.msg}</p>`:''}${l.length?`${advice()}<h3>この4週間で運動した日：${ds.filter(d=>set.has(d)).length} / 28</h3><div class="cal">${ds.map(d=>`<span class="${set.has(d)?'on':''}" aria-label="${md(d)} ${set.has(d)?'運動した日':''}">${+d.slice(8)}</span>`).join('')}</div><h3>痛みの変化</h3>${chart()}<h3>書き出す</h3><div class="nav"><button id="lx-png">画像</button><button id="lx-csv">CSV</button><button id="lx-json">JSON</button></div><div id="out"></div><h3>一覧</h3><ul class="rows">${l.slice(0,60).map(e=>`<li><span><b>${md(e.day)}</b>　${byId(e.x).n}<br><small>運動前 ${e.pre>=0?+e.pre:'記録なし'}　運動後 ${+e.post}</small></span><button data-del="${esc(e.id)}" aria-label="${md(e.day)} ${byId(e.x).n}の記録を削除">削除</button></li>`).join('')}</ul>`:LG.state==='wait'?'':'<p>まだ記録がありません。運動の最後に「今日やったと記録」を押すと、ここに残ります。</p>'}`},
 give(){const u=appUrl()+'#'+hashOf();return`<h2>相手に運動を渡す</h2><p>家で行う運動を選ぶと、相手のスマホで開けるQRコードとリンクができます。</p>${give.k?`<p class="okm">選んだ運動と回数は、カルテ${kdName()}に入ります。</p>`:''}<div class="cols"><div>${Object.entries(RN).slice(1).map(([r,n])=>`<h4>${n}</h4>${D.self.filter(x=>x.r===r).map(x=>`<label class="ck"><input type="checkbox" id="gv-${x.id}" data-gv="${x.id}" ${give.ids.includes(x.id)?'checked':''}><span>${x.n}　<small>${x.meta.slice(1).join('、')}</small></span>${give.ids.includes(x.id)&&x.id!=='pend'?`<select id="gn-${x.id}" data-gn="${x.id}" aria-label="${x.n}の回数">${[0,1,2,3,5,8,10,12,15,20].map(n=>`<option value="${n}" ${(+give.n[x.id]||0)===n?'selected':''}>${n?n+'回':'標準'}</option>`).join('')}</select>`:''}</label>`).join('')}`).join('')}</div>
  <div class="chk"><h3>1日の回数</h3><div class="chips">${[1,2,3].map(n=>`<button id="gf-${n}" data-gf="${n}" aria-pressed="${give.f===n}">${n}回</button>`).join('')}</div>${give.ids.length?`<h3>${give.ids.length}つの運動を渡す</h3>${qr(u)}<p class="url" id="url">${u}</p><div class="nav"><button id="g-copy" class="go" style="width:auto;margin:0">リンクをコピー</button><button id="g-try">相手の画面を試す</button></div><h3>紙で渡す</h3><p style="margin:0">スマホを使わない人には、図と手順を1枚の画像にして印刷できます。3つまでならA4 1枚に収まります。</p><div class="nav"><button id="g-paper">印刷用の画像を作る</button></div><div id="out"></div><p id="cp" role="status"></p><p style="font-size:14px">リンクに入るのは運動の種類と回数だけです。${onWeb()?'相手はリンクを開くだけで使えます。':'相手がこのアプリを開けるように、先に共有の設定が必要です。'}</p>`:'<p>運動を選んでください。</p>'}</div></div>`},
 plan(){if(!plan)return'<h2>渡された運動</h2><p>まだありません。施術者から受け取ったQRコードかリンクを開くと、ここに運動が出ます。</p>';const done=new Set(merged().filter(e=>e.day===today()).map(e=>e.x));return`<h2>渡された運動</h2><p>1日${plan.f}回が目安です。痛みが強い日は休んでください。</p><div id="list">${plan.ids.map(byId).filter(Boolean).map(x=>`<button id="i-${x.id}" data-i="${x.id}"><span>${x.n}</span><small>${done.has(x.id)?'今日は記録済み':doseOf(x,plan.n).join('、')}</small></button>`).join('')}</div><button id="pl-x">この一覧を消す</button>`},
 review(){return`<h2>監修者の確認ページ</h2><p>手技と運動の内容が正しいかを確かめ、3つから選んでください。直す所はコメントに書いてください。</p><p id="rv-s" role="status"></p><label for="rv-t">資格や専門（例：理学療法士、運動器）</label><input id="rv-t" type="text" maxlength="80" value="${esc(RV.title)}"><div class="nav"><strong><span id="rv-n">${Object.values(RV.items).filter(o=>o.v).length}</span> / ${every.length} 確認済み</strong><button id="rv-c">結果をコピー</button><span id="cp" role="status"></span></div>${RV.can?`<details id="rva"><summary>届いた確認を見る</summary><div id="rv-all">${allR()}</div></details>`:''}<h3>手技</h3>${D.pro.map(card).join('')}<h3>運動</h3>${D.self.map(card).join('')}`}};
async function copy(t){let ok=true;try{await navigator.clipboard.writeText(t)}catch{ok=false;if($('url')){const r=document.createRange();r.selectNodeContents($('url'));getSelection().removeAllRanges();getSelection().addRange(r)}}const c=$('cp');if(c){c.textContent=ok?'コピーしました。':'コピーできませんでした。文字を選んでコピーしてください。';furi(c)}}
// ---- 行き先(#名前) ----
const VW={pro:[['karte','カルテ'],['home','手技'],['body','3D'],['give','運動を渡す'],['saved','保存']],self:[['plan','渡された運動'],['log','記録'],['home','運動を探す'],['saved','保存']]};
function go(v,push=true){quit();if((v==='body')!==(s.view==='body'))$('q').value='';s.view=v;s.msg=s.okm='';KE=null;if(v==='give')giveIn();if(typeof kh!=='undefined')kh='';if(push&&location.hash.slice(1)!==v)try{history.pushState(null,'','#'+v)}catch{}scrollTo(0,0);draw();if(v==='review')say()}
function route(){const h=location.hash.slice(1),m=h.match(/^plan-([123])-([a-z0-9-]+)$/);
 if(m){const ids=[...new Set(m[2].split('-'))].filter(i=>D.self.some(x=>x.id===i));const n={};let last='';for(const w of m[2].split('-')){if(ids.includes(w))last=w;else if(/^n([1-9]|1\d|20)$/.test(w)&&last)n[last]=+w.slice(1);else last=''}if(ids.length){plan={f:+m[1],ids,n};store('plan',plan);if(!TRY){if(store('who')==='pro')TRY=ses(true);else store('who','self')}s.mode='self';s.reg='all';return go('plan',false)}}
 const v=PG[h]||h==='home'||h==='body'?h:s.mode==='self'?'plan':'karte';if(v!=='home'){const own=k=>VW[k].some(q=>q[0]===v);if(v!=='review'&&!own(s.mode))s.mode=own('pro')?'pro':'self'}if(v!==s.view)go(v,false);else draw()}
addEventListener('hashchange',route);addEventListener('popstate',route);
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.vw)return go(d.vw);if(b.id==='to-log')return go('log');if(b.id==='to-rv')return go('review');
 if(b.id==='g-go')return start();if(b.id==='g-quit'){quit();s.step=0;return draw()}if(b.id==='g-stop'){if(G.stop){G.t+=now()-G.stop;G.stop=0;audio()}else G.stop=now();return draw()}
 if(b.id==='g-snd'){snd=!snd;store('snd',snd);b.setAttribute('aria-pressed',snd);audio();return beep()}
 if(b.id==='mv'){still=!still;store('still',still);return draw()}
 if(d.pre!==undefined){s.pre=s.pre===+d.pre?undefined:+d.pre;return draw()}if(d.post!==undefined){s.post=+d.post;return draw()}
 if(b.id==='save'){const n=new Date;LG.add({id:n.getTime().toString(36)+Math.random().toString(36).slice(2,6),x:s.id,at:n.toISOString(),day:today(n),pre:s.pre??-1,post:s.post});s.saved=true;return draw()}
 if(d.del)return LG.del(d.del);if(d.gf){give.f=+d.gf;giveKeep();return draw()}if(b.id==='g-copy')return copy($('url').textContent);if(b.id==='g-try'){store('who','pro');TRY=ses(true);location.hash=hashOf();return}
 if(b.id==='pl-x'){plan=null;store('plan',null);return go('plan')}
 if(d.rv){const q=vOK(RV.items[d.rv]);RV.items[d.rv]={v:q.v===d.v?'':d.v,note:q.note,h:sig(byId(d.rv))};for(const k in VD)$(`rv-${d.rv}-${k}`).setAttribute('aria-pressed',RV.items[d.rv].v===k);return edR()}
 if(b.id==='rv-c')return copy(rText());
 if(d.tr){$('q').value=TRB[d.tr][0];list();furi($('list'));$('q').scrollIntoView({block:'start'})}});
document.addEventListener('change',e=>{const gn=e.target.dataset.gn;if(gn){give.n[gn]=+e.target.value;giveKeep();return draw()}const g=e.target.dataset.gv;if(g){give.ids=e.target.checked?[...give.ids,g]:give.ids.filter(i=>i!==g);giveKeep();draw()}});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.rn){const q=vOK(RV.items[t.dataset.rn]);RV.items[t.dataset.rn]={...q,note:t.value,h:sig(byId(t.dataset.rn))};edR()}if(t.id==='rv-t'){RV.title=t.value;edR()}});

