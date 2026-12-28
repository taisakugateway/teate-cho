// 画面の土台: データ(D)、描画(draw)、操作
const $=i=>document.getElementById(i),esc=s=>s.replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`);
const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('tegi-'+k));localStorage.setItem('tegi-'+k,JSON.stringify(v))}catch{return null}};
// 図: 矢印 [x1,y1,x2,y2] と圧迫点 [x,y]
const arr=a=>a.map(([a,b,c,d])=>`<path d="M${a} ${b}L${c} ${d}" stroke="var(--mark)" stroke-width="8" stroke-linecap="round" marker-end="url(#ar)"/>`).join('');
const dots=a=>a.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="21" fill="none" stroke="var(--mark)" stroke-width="4"/><circle cx="${x}" cy="${y}" r="10" fill="var(--mark)"/>`).join('');
const wrap=(vb,s,t)=>`<svg viewBox="${vb}" role="img" aria-label="${t}"><defs><marker id="ar" viewBox="0 0 10 10" refX="4" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto"><path d="M0 0L10 5L0 10Z" fill="var(--mark)"/></marker></defs>${s}</svg>`;
const M={trap:'M204 112C212 140 250 152 298 167L264 187C240 180 215 180 204 192Z',scap:'M222 190L290 177Q284 232 246 276Q228 250 222 190Z',inf:'M228 207L285 192Q277 232 246 264Q232 242 228 207Z'};
const mir=p=>`<g transform="matrix(-1 0 0 1 400 0)">${p}</g>`;
function back(m,o,t){const both=m==='mid',L=(o.lift||0)*16,Q=(o.sq||0)*13,tr=(x,y,p)=>`<g transform="translate(${x} ${y})">${p}</g>`,arm=`<path d="M303 187L332 292L342 388" fill="none" stroke="var(--shade)" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"/>`,
 sc=`<path d="${M.scap}" fill="var(--shade)" opacity=".75"/>`;
 return wrap('20 0 360 440',tr(-Q*.4,-L,arm)+tr(Q*.4,-L,mir(arm))+`<path d="M174 90L174 112C168 ${140-L*.3} 120 ${146-L*.8} 86 ${166-L}C84 210 112 250 122 300C124 340 116 380 110 440H290C284 380 276 340 278 300C288 250 316 210 314 ${166-L}C280 ${146-L*.8} 232 ${140-L*.3} 226 112V90Z" fill="var(--skin)"/><ellipse cx="200" cy="62" rx="39" ry="49" fill="var(--pants)"/>${tr(-Q,-L*.8,sc)}${tr(Q,-L*.8,mir(sc))}<path d="M200 122V425" stroke="var(--shade)" stroke-width="5" stroke-dasharray="3 11" stroke-linecap="round"/>`
 +(both?'':`<path d="${M[m]}" fill="#e0685a" opacity=".85"/>`)+arr(o.a||[])+dots(o.d||[]),t)}
const HAIR='M-22 -22A31 31 0 0 1 16 27Q16 -6 -22 -22Z';
function pose(p,t){const ft=p.ft||[-22,4];const l=(a,c,w)=>`<polyline points="${a}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const [sh,hip]=[p.sh,p.hip];
 return wrap(p.vb||'10 0 330 420',`<path d="M-40 404H400" stroke="var(--dark)" stroke-width="5"/>`+(p.wall?`<path d="M30 0H52V402H30Z" fill="var(--pants)"/>`:'')+(p.table?`<path d="M18 238H112V252H18ZM28 252H38V402H28ZM92 252H102V402H92Z" fill="var(--pants)"/>`:'')
 +(p.chair?`<path d="M160 322H262V336H160ZM250 200H262V402H250ZM166 336H176V402H166Z" fill="var(--pants)"/>`:'')+(p.leg2?l([hip,...p.leg2].join(' '),'var(--dark)',34)+l(`${p.leg2[1]} ${p.leg2[1][0]-22},${p.leg2[1][1]+4}`,'var(--dark)',18):'')
 +(p.arm2?l([sh,...p.arm2].join(' '),'var(--shade)',22):'')+l([hip,...p.leg].join(' '),'var(--pants)',38)+l(`${p.leg[1]} ${p.leg[1][0]+ft[0]},${p.leg[1][1]+ft[1]}`,'var(--dark)',18)
 +l([sh,p.head].join(' '),'var(--skin)',24)+l([sh,hip].join(' '),'var(--cloth)',54)+`<circle cx="${p.head[0]}" cy="${p.head[1]}" r="31" fill="var(--skin)"/><path d="${p.hair||HAIR}" ${p.hair?"":`transform="translate(${p.head}) rotate(${p.ha||0})"`} fill="var(--pants)"/>`
 +l([sh,...p.arm].join(' '),'var(--shade)',24)+arr(p.a||[]),t)}
const bend={head:[92,128],hair:'M66 111A31 31 0 0 1 123 128Q104 112 66 111Z',sh:[146,155],hip:[252,196],leg:[[262,292],[254,386]],table:1,arm2:[[100,196],[78,226]],arm:[[148,222],[148,284]]};
const stand={head:[190,56],hair:'M168 34A31 31 0 0 1 206 83Q206 50 168 34Z',sh:[192,122],hip:[200,218],leg:[[202,302],[204,386]],arm:[[194,185],[186,244]]};
const wall={...stand,wall:1};
const up=(o,d)=>({...o,...Object.fromEntries(['head','sh','hip'].map(k=>[k,[o[k][0],o[k][1]-d]])),leg:o.leg.map(q=>[q[0],q[1]-d]),arm:o.arm.map(q=>[q[0],q[1]-d])});
const st={...stand,hair:0};
const lie={vb:'-30 180 380 240',head:[300,362],ha:90,sh:[250,374],hip:[160,376],leg:[[118,304],[80,379]],arm:[[205,386],[165,390]]};
const slr={vb:'-30 180 420 240',head:[338,362],ha:90,sh:[290,374],hip:[200,376],leg2:[[158,304],[120,379]],leg:[[117,380],[34,382]],ft:[-3,-22],arm:[[245,386],[205,390]]};
const sit={chair:1,head:[212,139],sh:[215,205],hip:[220,300],leg:[[137,300],[137,384]],arm:[[230,258],[226,306]]};
const hold={...st,table:1,arm:[[150,178],[104,226]]};
const wst={...st,arm2:[[142,166],[84,146]],arm:[[130,128],[72,126]]};
const lunge={wall:1,head:[140,84],sh:[150,146],hip:[195,235],leg2:[[145,302],[140,386]],leg:[[235,308],[275,384]],arm:[[108,165],[66,130]]};
const D={pro:[
 {id:'trap',r:'shoulder',n:'僧帽筋上部の持続圧',k:'肩こり 首 緊張 そうぼうきん',aim:'首から肩にかけての緊張をやわらげる',meta:['座位','20〜30秒','2〜3回'],sec:30,
  steps:[['位置を決める','相手は背もたれのある椅子に座る。施術者は後ろに立ち、肩の上の筋肉を親指と指先で軽くつまんで確認する。',{d:[[256,164]]}],['ゆっくり圧をかける','指の腹で「痛気持ちいい」手前まで圧をかけ、そのまま保つ。呼吸を止めていないか声をかける。',{d:[[256,164]],a:[[268,88,259,130]]}],['静かに離す','圧を2〜3秒かけて抜く。痛みや違和感の変化を聞き、2〜3回くり返す。',{a:[[258,142,268,92]]}]],
  ng:['首の前側や横側は押さない（太い血管と神経がある）','肩先の骨を直接押さない'],miss:['親指だけで強く押し込む','相手の肩がすくんだまま続ける']},
 {id:'inf',r:'shoulder',n:'棘下筋の持続圧',k:'肩甲骨 腕 回旋 きょくかきん',aim:'肩の後ろ側の張りをやわらげ、腕を動かしやすくする',meta:['うつ伏せ','20〜30秒','2〜3回'],sec:30,
  steps:[['肩甲骨を確かめる','腕を楽な位置に置く。肩甲骨を横切る骨の出っ張りを触り、その下のくぼみを探す。',{d:[[251,217]]}],['面で圧をかける','指の腹か手のひらの付け根を当て、体重を少しずつ乗せて保つ。',{d:[[251,217]],a:[[342,140,280,199]]}],['動きを確認する','圧を抜き、腕を軽く回してもらう。施術前と動きや感覚を比べる。',{a:[[318,170,340,250]]}]],
  ng:['肩甲骨の縁や骨の上を強く押さない','腕にしびれが走ったらすぐに中止する'],miss:['肘で一気に体重を乗せる','骨の出っ張りの上を押している']},
 {id:'scap',r:'shoulder',n:'肩甲骨モビライゼーション',k:'可動域 動き 側臥位 けんこうこつ',aim:'胸郭の上での肩甲骨の動きを引き出す',meta:['横向き','各方向5〜10回','1〜2セット'],sec:40,
  steps:[['両手で支える','相手は施術する肩を上にして横になる。片手を肩の前、もう片方を肩甲骨の下の角に当てる。',{d:[[296,178],[246,264]]}],['上下に動かす','肩甲骨全体を、頭の方向と足の方向へゆっくり滑らせる。',{a:[[272,215,272,152],[240,218,240,290]]}],['内外に動かす','背骨へ近づける方向と離す方向へ動かす。抵抗を感じたら、その手前で戻す。',{a:[[250,205,212,205],[258,236,306,236]]}]],
  ng:['肩の脱臼歴や手術歴がある場合は、担当医の確認なしに行わない','痛みが出る範囲まで動かさない'],miss:['腕を引っ張って動かしている','動きが速く、相手の力が抜けていない']},
 {id:'subo',r:'neck',n:'後頭下筋群の軽い持続圧',k:'首こり 頭 目の疲れ こうとうか',aim:'頭の付け根の緊張をやわらげる',meta:['あおむけ','20〜30秒','2回'],sec:30,steps:[['頭を支える','施術者は頭側に座り、両手で頭の重さを受ける。後頭骨のすぐ下のくぼみに指先を当てる。'],['頭の重みで軽く圧をかける','指で押し上げず、頭の重みだけが指に乗る程度で保つ。首は反らさず、回さない。'],['静かに離す','頭を台に戻し、めまいや気分の変化がないか確かめる。']],ng:['首を反らす、強く回す、急に動かす操作をしない','めまい、吐き気、見えにくさが出たらすぐに中止する'],miss:['指先で強く突き上げている','首が反った姿勢になっている']},
 {id:'levn',r:'neck',n:'肩甲挙筋の持続圧',k:'寝違え 首 肩こり けんこうきょきん',aim:'首の後ろから肩甲骨にかけての張りをやわらげる',meta:['座位','20〜30秒','2〜3回'],sec:30,steps:[['肩甲骨の上の角を探す','肩を軽く動かしてもらい、肩甲骨の内側の上の角を触って確かめる。'],['角の少し上に圧をかける','筋肉が付く所の少し上に指の腹を当て、ゆっくり圧をかけて保つ。'],['静かに離す','圧を抜き、首を軽く左右に向いてもらって変化を聞く。']],ng:['首の前側や横側は押さない','腕にしびれが出たら中止する'],miss:['肩甲骨の骨を直接押している','圧が強く、相手の首に力が入っている']},
 {id:'wext',r:'arm',n:'前腕伸筋群の持続圧',k:'テニス肘 手首 パソコン ひじ',aim:'手首や指を反らす筋肉の張りをやわらげる',meta:['座位','20〜30秒','2〜3回'],sec:30,steps:[['筋肉を確かめる','前腕を台に乗せ、手首を軽く反らしてもらう。肘の外側の下で動く筋肉を触る。'],['筋肉のふくらみに圧をかける','骨から離れたふくらみに指の腹を当て、ゆっくり圧をかけて保つ。'],['静かに離す','圧を抜き、軽く手を握ってもらって変化を聞く。']],ng:['肘の外側の骨の出っ張りを強く押さない','手の甲にしびれが出たら中止する'],miss:['骨の上を押している','手首が浮いて力が抜けていない']},
 {id:'wflx',r:'arm',n:'前腕屈筋群の持続圧',k:'手首 握る 腱鞘 ひじ',aim:'手首や指を曲げる筋肉の張りをやわらげる',meta:['座位','20〜30秒','2〜3回'],sec:30,steps:[['筋肉を確かめる','手のひらを上に向けて前腕を台に乗せる。肘の内側の下のふくらみを触る。'],['手のひらで広く圧をかける','手のひらの付け根を当て、体重を少しずつ乗せて保つ。'],['静かに離す','圧を抜き、指を軽く開いたり閉じたりしてもらう。']],ng:['肘の内側の溝は押さない（尺骨神経が浅い所を通る）','手首の中央を強く押さない（正中神経が通る）'],miss:['指先で狭く押し込んでいる']},
 {id:'ero',r:'low',n:'脊柱起立筋の手掌圧',k:'腰痛 背中 せきちゅうきりつきん',aim:'腰から背中の筋肉の張りをやわらげる',meta:['うつ伏せ','5秒ずつ','3〜5回'],sec:5,steps:[['位置を決める','背骨の真ん中から指2〜3本分外側の、筋肉のふくらみに手のひらを当てる。'],['息に合わせて圧をかける','息を吐くのに合わせ、体重をゆっくり乗せて5秒保つ。'],['位置をずらす','ゆっくり圧を抜き、手のひら半分ずつ場所をずらしてくり返す。']],ng:['背骨の上や、肋骨の下端は押さない','骨粗しょう症や妊娠中の場合は行わない'],miss:['腕の力だけで押している','息を止めさせている']},
 {id:'qlu',r:'low',n:'腰方形筋の持続圧',k:'腰痛 横 わき腹 ようほうけいきん',aim:'腰の横の深い張りをやわらげる',meta:['横向き','20〜30秒','2回'],sec:30,steps:[['位置を決める','相手は横向きで膝を軽く曲げる。一番下の肋骨と骨盤の間を確かめる。'],['背骨の方向へ圧をかける','起立筋の外側に指の腹を当て、背骨の方向へゆっくり圧をかけて保つ。'],['静かに離す','圧を抜き、軽く骨盤を動かしてもらって変化を聞く。']],ng:['肋骨の下端を押さない','腹部へ向けて深く押し込まない（腎臓などがある）'],miss:['圧の方向が前に向いている','痛みをがまんさせている']},
 {id:'glu',r:'hip',n:'大殿筋・梨状筋の手掌圧',k:'お尻 坐骨神経 でんきん りじょうきん',aim:'お尻の筋肉の張りをやわらげる',meta:['うつ伏せ','20〜30秒','2〜3回'],sec:30,steps:[['位置を決める','仙骨の外側と、太ももの付け根の外側の骨（大転子）を確かめ、その間の上寄りに手を当てる。'],['手のひらで圧をかける','手のひらの付け根を当て、体重をゆっくり乗せて保つ。'],['静かに離す','圧を抜き、脚にしびれが出ていないか聞く。']],ng:['お尻の中央より下を強く押し込まない（坐骨神経が通る）','脚にしびれが走ったらすぐに中止する'],miss:['肘で深く押し込んでいる','仙骨の上を押している']},
 {id:'gme',r:'hip',n:'中殿筋の持続圧',k:'股関節 片脚 ちゅうでんきん',aim:'骨盤の横の張りをやわらげる',meta:['横向き','20〜30秒','2〜3回'],sec:30,steps:[['位置を決める','相手は横向きで、膝の間にクッションをはさむ。骨盤の上の縁と大転子の間に手を当てる。'],['筋肉に圧をかける','骨盤の横のふくらみに指の腹か手のひらを当て、ゆっくり圧をかけて保つ。'],['静かに離す','圧を抜き、脚を軽く動かしてもらって変化を聞く。']],ng:['大転子の骨の上を直接押さない','股関節の手術後は、担当医の確認なしに行わない'],miss:['相手の体が前後にぐらついている']},
 {id:'quad',r:'knee',n:'大腿四頭筋の手掌圧',k:'太もも 膝 前もも しとうきん',aim:'太ももの前の張りをやわらげる',meta:['あおむけ','5秒ずつ','3〜5回'],sec:5,steps:[['位置を決める','膝の下に丸めたタオルを入れる。太ももの前の中央に手のひらを当てる。'],['手のひらで圧をかける','体重をゆっくり乗せ、5秒保つ。'],['位置をずらす','圧を抜き、膝の少し上まで場所をずらしてくり返す。']],ng:['脚の付け根は押さない（太い血管と神経がある）','膝のお皿を押さない','打撲した直後の太ももには行わない'],miss:['膝が伸びきって力が入っている']},
 {id:'hams',r:'knee',n:'ハムストリングスの手掌圧',k:'もも裏 膝 太もも はむすとりんぐす',aim:'太ももの後ろの張りをやわらげる',meta:['うつ伏せ','5秒ずつ','3〜5回'],sec:5,steps:[['位置を決める','足首の下にクッションを入れる。太ももの後ろの中央に手のひらを当てる。'],['手のひらで圧をかける','体重をゆっくり乗せ、5秒保つ。'],['位置をずらす','圧を抜き、少しずつ場所をずらしてくり返す。膝の裏の手前で止める。']],ng:['膝の裏は押さない（血管と神経がある）','肉離れが疑われるときは行わない'],miss:['膝の裏まで押し進めている']},
 {id:'calf',r:'foot',n:'下腿三頭筋の手掌圧',k:'ふくらはぎ むくみ こむら返り',aim:'ふくらはぎの張りをやわらげる',meta:['うつ伏せ','5秒ずつ','3〜5回'],sec:5,steps:[['左右を見比べる','足首の下にクッションを入れる。片脚だけの腫れ、熱、強い痛みがないか確かめてから手を当てる。'],['手のひらで軽く圧をかける','ふくらはぎのふくらみに手のひらを当て、軽い圧で5秒保つ。'],['位置をずらす','圧を抜き、アキレス腱の手前まで場所をずらしてくり返す。']],ng:['片脚だけが腫れて痛むときは行わない（血栓のおそれ）','膝の裏は押さない'],miss:['親指で強く押し込んでいる','左右の差を確かめていない']},
 {id:'sole',r:'foot',n:'足底腱膜の母指圧',k:'足裏 かかと 土踏まず そくてい',aim:'足の裏の張りをやわらげる',meta:['あおむけ','10秒ずつ','3〜5回'],sec:10,steps:[['足を支える','片手で足の甲を支え、もう片方の親指を土踏まずの中央に当てる。'],['親指の腹で圧をかける','痛みが強くない範囲で、ゆっくり圧をかけて10秒保つ。'],['位置をずらす','圧を抜き、かかとの手前から指の付け根へ少しずつずらす。']],ng:['かかとの痛む所を強く押さない','糖尿病などで足の感覚が鈍い人、傷がある人には行わない'],miss:['爪が当たっている','圧が強く、相手の足に力が入っている']}],
self:[
 {id:'chin',r:'neck',n:'あご引き',k:'首こり ストレートネック 姿勢',aim:'頭を正しい位置に戻し、首の後ろの負担を減らす',meta:['立つか座って','5秒','5〜10回'],sec:5,steps:[['まっすぐ前を見る','背すじを伸ばし、肩の力を抜く。',st],['あごを水平に引く','顔を下に向けず、頭ごと後ろへ引いて5秒保つ。',{...st,head:[202,56],a:[[112,60,146,60]]}],['力を抜く','ゆっくり元に戻してくり返す。',st]],ng:['めまい、手のしびれが出たら中止する'],miss:['下を向いている','上を向いて首を反らしている']},
 {id:'shru',r:'neck',n:'肩の上げ下げ',k:'肩こり 首 すくめる',aim:'首から肩の力の抜き方を覚える',meta:['座って','上で3秒','5〜10回'],sec:3,back:'mid',steps:[['楽に座る','腕を体の横に下ろし、前を見る。',{}],['肩を上げる','両肩を耳に近づけて3秒保つ。',{a:[[108,150,108,100],[292,150,292,100]]}],['すとんと力を抜く','息を吐きながら肩を下ろし、力が抜けた感じを確かめる。',{a:[[108,100,108,150],[292,100,292,150]]}]],ng:['首に鋭い痛みが出たら中止する'],miss:['息を止めている','首が前に出ている']},
 {id:'wstr',r:'arm',n:'手首の前側のばし',k:'手首 パソコン スマホ 前腕',aim:'前腕の内側の筋肉を伸ばす',meta:['立つか座って','15〜20秒','左右2〜3回'],sec:20,steps:[['腕を前に出す','肘を伸ばし、手のひらを前に向けて指先を上にする。',wst],['指を手前に引く','反対の手で指を軽く手前に引き、前腕の内側が伸びる所で保つ。',{...wst,a:[[34,104,64,104]]}],['ゆっくり戻す','引く力を抜き、手首を軽く振る。',st]],ng:['指がしびれるほど強く引かない'],miss:['肘が曲がっている','肩に力が入っている']},
 {id:'curl',r:'arm',n:'肘の曲げ伸ばし',k:'肘 力こぶ 腕',aim:'肘を動かしやすくし、腕の筋肉を使う',meta:['立つか座って','ゆっくり','10回'],sec:30,steps:[['腕を下ろす','手のひらを前に向け、肘を体の横に置く。',st],['肘を曲げる','肘の位置を動かさず、手を肩へ近づける。',{...st,arm:[[192,185],[146,142]],a:[[128,214,118,164]]}],['ゆっくり伸ばす','力を抜かずに、ゆっくり元へ戻す。',{...st,a:[[118,164,128,214]]}]],ng:['肘に鋭い痛みがあるときは行わない'],miss:['反動を使っている','肘が前後に動いている']},
 {id:'k2c',r:'low',n:'ひざ抱え',k:'腰痛 反り腰 ストレッチ',aim:'腰とお尻の筋肉を伸ばす',meta:['あおむけ','15〜20秒','左右2〜3回'],sec:20,steps:[['膝を立てて寝る','あおむけで両膝を立て、肩の力を抜く。',lie],['片膝を胸へ近づける','両手で太ももの裏を持ち、気持ちよく伸びる所で保つ。',{...lie,leg2:lie.leg,leg:[[200,303],[122,275]],arm:[[238,318],[206,322]],a:[[142,236,190,250]]}],['足を下ろす','ゆっくり足を下ろし、反対側も行う。',lie]],ng:['脚の痛みやしびれが強くなるなら中止する'],miss:['膝のお皿を強く引いている','息を止めている']},
 {id:'tilt',r:'low',n:'骨盤の傾け運動',k:'腰痛 腹筋 骨盤',aim:'お腹の筋肉を使い、腰まわりを動かす',meta:['あおむけ','5秒','10回'],sec:5,steps:[['膝を立てて寝る','腰と床の間に、すき間があるのを感じる。',lie],['腰を床に近づける','お腹に軽く力を入れ、腰のすき間をつぶして5秒保つ。',{...lie,a:[[200,290,200,336]]}],['力を抜く','ゆっくり元に戻してくり返す。',lie]],ng:['腰の痛みが強くなるなら中止する'],miss:['お尻が浮いている','息を止めている']},
 {id:'brid',r:'hip',n:'お尻上げ',k:'ブリッジ お尻 股関節',aim:'お尻と太ももの後ろの筋肉を強くする',meta:['あおむけ','上で3秒','10回'],sec:3,steps:[['膝を立てて寝る','足を腰幅に開き、手を体の横に置く。',lie],['お尻を上げる','お尻に力を入れ、肩から膝がまっすぐに近づく高さで3秒保つ。',{...lie,hip:[165,326],leg:[[98,290],[80,379]],arm:[[205,392],[165,394]],a:[[196,280,196,234]]}],['ゆっくり下ろす','背中から順に、ゆっくり床へ下ろす。',lie]],ng:['腰に痛みが出る高さまで上げない'],miss:['腰を反らせている','膝が外や内に開いている']},
 {id:'hext',r:'hip',n:'立って脚を後ろへ',k:'お尻 股関節 立つ',aim:'お尻の筋肉を使い、股関節を動かす',meta:['立って','3秒','左右10回'],sec:3,steps:[['台に手をつく','安定した台に手をつき、まっすぐ立つ。',hold],['片脚を後ろへ引く','膝を伸ばしたまま、体を倒さずに脚を後ろへ引いて3秒保つ。',{...hold,leg2:stand.leg,leg:[[232,297],[272,366]],a:[[292,330,324,316]]}],['ゆっくり戻す','足を床に下ろし、くり返す。',hold]],ng:['ふらつく人は一人で行わない','股関節の手術後は、許可された動きだけを行う'],miss:['体が前に倒れている','腰を反らせている']},
 {id:'slr',r:'knee',n:'脚上げ',k:'膝 太もも 前もも',aim:'膝を動かさずに、太ももの前を強くする',meta:['あおむけ','上で5秒','左右10回'],sec:5,steps:[['片膝を立てて寝る','もう片方の脚は、膝を伸ばしてつま先を上に向ける。',slr],['伸ばした脚を上げる','膝を伸ばしたまま、反対の膝より低い高さまで上げて5秒保つ。',{...slr,leg:[[123,344],[46,311]],ft:[-12,-19],a:[[6,360,-4,312]]}],['ゆっくり下ろす','力を抜かずに、ゆっくり床へ下ろす。',slr]],ng:['腰に痛みが出たら中止する'],miss:['膝が曲がっている','腰が反っている']},
 {id:'kext',r:'knee',n:'座って膝のばし',k:'膝 太もも 椅子',aim:'座ったまま、太ももの前を強くする',meta:['椅子に座って','5秒','左右10回'],sec:5,steps:[['椅子に深く座る','背すじを伸ばし、足の裏を床につける。',sit],['片膝を伸ばす','つま先を上に向けて膝を伸ばし、5秒保つ。',{...sit,leg2:sit.leg,leg:[[137,300],[56,284]],ft:[-6,-22],a:[[84,370,60,322]]}],['ゆっくり下ろす','足を床に戻し、反対側も行う。',sit]],ng:['膝に鋭い痛みが出る所まで伸ばさない'],miss:['背中が丸まっている','勢いで上げている']},
 {id:'heel',r:'foot',n:'かかと上げ',k:'ふくらはぎ 転倒予防 立つ',aim:'ふくらはぎを強くし、立つ力を保つ',meta:['立って','上で2秒','10回'],sec:2,steps:[['台に手をつく','安定した台に手をつき、足を腰幅に開く。',hold],['かかとを上げる','つま先に体重を乗せ、まっすぐ上に伸びて2秒保つ。',{...up(hold,16),arm:hold.arm,ft:[-18,18],a:[[262,392,262,344]]}],['ゆっくり下ろす','かかとを静かに床へ下ろす。',hold]],ng:['ふらつく人は一人で行わない','アキレス腱に強い痛みがあるときは行わない'],miss:['体が前に倒れている','すとんと落としている']},
 {id:'cstr',r:'foot',n:'ふくらはぎのばし',k:'アキレス腱 足首 ストレッチ',aim:'ふくらはぎとアキレス腱を伸ばす',meta:['立って','20〜30秒','左右2〜3回'],sec:30,steps:[['壁に手をつく','壁の前に立ち、片足を大きく後ろに引く。',lunge],['前の膝を曲げる','後ろの膝を伸ばし、かかとを床につけたまま保つ。',{...lunge,a:[[124,300,88,300]]}],['ゆっくり戻す','足を戻し、反対側も行う。',{...st,wall:1}]],ng:['反動をつけない','床が滑る場所では行わない'],miss:['後ろのかかとが浮いている','後ろのつま先が外を向いている']},
 {id:'pend',r:'shoulder',n:'振り子運動',k:'五十肩 こわばり 腕 ふりこ',aim:'腕の重みを使って、肩をやさしく動かす',meta:['立って','30秒','1日2〜3回'],sec:30,
  steps:[['台に手をつく','動かさない方の手を安定した台につき、体を前に倒す。反対の腕は力を抜いて下げる。',bend],['小さくゆらす','体を軽く前後にゆらし、その勢いで腕を振る。腕の力は使わず、痛くない幅で。',{...bend,arm:[[156,221],[166,281]],a:[[166,332,205,316],[136,332,122,316]]}],['ゆっくり起きる','ゆれが止まってから、台に手をついたまま体を起こす。',stand]],
  ng:['ぐらつく台やキャスター付きの椅子は使わない','めまいがする人は前かがみで行わない'],miss:['腕の力で振り回している','痛みをがまんして大きく振る']},
 {id:'wall',r:'shoulder',n:'壁の指歩き',k:'腕が上がらない 可動域 かべ',aim:'腕を上げられる範囲を少しずつ広げる',meta:['立って','上で5秒','5〜10回'],sec:5,
  steps:[['壁に指をつける','壁の前に立ち、胸の高さで指先を壁に当てる。',{...wall,arm:[[136,158],[66,142]]}],['指で上へ歩く','人さし指と中指を交互に動かして上へ進む。軽い張りを感じる所で5秒止まる。',{...wall,arm:[[132,88],[66,48]],a:[[88,152,88,92]]}],['指で下へ戻る','急に下ろさず、同じように指で歩いて戻る。',{...wall,arm:[[136,158],[66,142]],a:[[88,62,88,112]]}]],
  ng:['鋭い痛みが出る高さまで上げない','床が滑る場所や靴下では行わない'],miss:['肩がすくんでいる','腰を反らせて高さをかせいでいる']},
 {id:'retr',r:'shoulder',n:'肩甲骨よせ',k:'肩こり 姿勢 猫背 デスクワーク',aim:'背中の筋肉を使い、肩まわりを動かす',meta:['座って','5秒','10回'],sec:5,back:'mid',
  steps:[['背すじを伸ばす','椅子に浅く座り、腕を体の横に下ろす。あごは軽く引く。',{}],['肩甲骨をよせる','左右の肩甲骨を背骨へ近づけ、5秒保つ。息は止めない。',{a:[[288,222,234,222],[112,222,166,222]]}],['力を抜く','ゆっくり元に戻し、肩の力を抜いてからくり返す。',{a:[[234,222,288,222],[166,222,112,222]]}]],
  ng:['首や腕にしびれが出たら中止する'],miss:['肩が耳に近づいている','腰を反らせている']}]};
// [症状, 緊急度] 2=119番、1=当日中に受診、0=受診
const F={pro:[['転倒や事故など、強い力を受けた直後の痛み',0],['安静にしていても強い痛み、または夜も眠れない痛み',0],['発熱、赤み、熱感、腫れがある',0],['手足のしびれが強い、または力が入らない',0],['骨粗しょう症、がん、血栓、血が止まりにくい薬の使用',0],['胸の痛み、息苦しさ、冷や汗がある',2]],
self:[['転んだりぶつけたりした後から痛い',0],['じっとしていても強く痛む、または痛くて眠れない',0],['熱がある、または痛む所が赤く腫れている',0],['手足がしびれる、または力が入らない',0],['手術後、または医師に運動を止められている',0],['胸の痛み、息苦しさ、冷や汗がある',2]]};
const FX={neck:['急な激しい頭痛、強いめまい、ろれつが回らない、物が二重に見える',2],low:['尿や便が出にくい、もれる、または股の周りの感覚が鈍い',1],knee:['片脚だけが急に腫れて痛む',1],foot:['片脚だけが急に腫れて痛む',1],hip:['転んだ後、脚の付け根が痛くて立てない',1]};
const flags=x=>F[s.mode].concat(FX[x.r]?[FX[x.r]]:[]);
const RN={all:'全身',neck:'首',shoulder:'肩',arm:'肘・手',low:'腰',hip:'股関節',knee:'膝',foot:'足'};
// 施術者が「相手の画面」を試している間だけ真。読み直しても残す
const ses=v=>{try{if(v===undefined)return!!sessionStorage.getItem('tegi-try');v?sessionStorage.setItem('tegi-try','1'):sessionStorage.removeItem('tegi-try')}catch{}return!!v};let TRY=ses();
let s={view:'home',mode:TRY||store('who')==='self'?'self':'pro',id:null,step:0,ok:false,flags:[],reg:'all'},left=0,end=0,tick=0;
let nmOpen=false;const vw={pro:'2d',self:'2d'},BR={r:''};
const favs=store('fav')||{},notes=store('note')||{};
const SRC=`
 <h3>3Dデータの出典</h3><p style="margin:0;font-size:14px"><a href="https://www.z-anatomy.com/">Z-Anatomy</a>（<a href="https://creativecommons.org/licenses/by-sa/4.0/deed.ja">CC BY-SA 4.0</a>）、BodyParts3D © ライフサイエンス統合データベースセンター（<a href="https://creativecommons.org/licenses/by-sa/2.1/jp/">CC BY-SA 2.1 日本</a>）。主な構造を抜き出して軽量化し、腱を色分けしました。体の左側は右側を反転した表示です。加工後の3DデータもCC BY-SA 4.0です。</p>`;
const inReg=()=>D[s.mode].filter(x=>s.reg==='all'||x.r===s.reg),item=()=>inReg().find(x=>x.id===s.id)||inReg()[0];
const fmt=n=>`${Math.floor(n/60)}:${String(n%60).padStart(2,'0')}`;
const OPT=window.OPT=Object.assign({size:0,pro:false,self:true},store('opt')||{});
const kdName=()=>{const n=String(store('kd')?.no||'').trim();return n?`（${esc(n)}）`:''};
// ふりがな: YOMI の「漢字→読み」で、長い語から順に <ruby> を付ける
const YK=Object.keys(window.YOMI||{}).sort((a,b)=>b.length-a.length),YR=YK.length?new RegExp(YK.join('|'),'g'):null;
const rubyHTML=w=>YOMI[w].split('|').map(p=>{const [k,y]=p.split(':');return y?`<ruby>${k}<rt>${y}</rt></ruby>`:k}).join('');
window.rb=x=>OPT.furi&&YR?esc(x).replace(YR,rubyHTML):esc(x);
window.furi=root=>{if(!OPT.furi||!YR)return;const w=document.createTreeWalker(root,4),n=[];while(w.nextNode()){const e=w.currentNode;if(!e.parentElement.closest('ruby,textarea,script,svg,canvas,#clock,#tags,[lang=la]')&&/[一-鿿々]/.test(e.data))n.push(e)}for(const e of n){const h=esc(e.data).replace(YR,rubyHTML),s=document.createElement('span');s.innerHTML=h;s.className='y';e.replaceWith(s)}};
const plain=root=>{for(const e of root.querySelectorAll('.y')){e.querySelectorAll('rt').forEach(x=>x.remove());e.replaceWith(e.textContent)}};
const keep=()=>store('opt',{size:OPT.size,pro:OPT.pro,self:OPT.self});
function halt(){clearInterval(tick);tick=0;left=item().sec}
function pick(id){s.id=id;s.step=0;s.ok=false;s.flags=[];s.pre=s.post=undefined;s.done=s.saved=false;quit();halt();draw()}
function list(){const q=$('q').value.trim(),z=q?search(q):null;if(s.view==='body'){$('list').innerHTML=q?`<div class="chips">${z.ids.map(i=>V3.chip(i).replace('id="c-','id="h-')).join('')}</div>${z.ids.length?'':'<p>見つかりません。別の言葉で試してください。</p>'}`:'';return}const r=(z?z.items:s.reg==='all'?[]:inReg()).slice().sort((a,b)=>!!favs[b.id]-!!favs[a.id]);
 $('list').innerHTML=(z?.tr.length?`<p class="warn">「${z.tr[0][0]}」に関係しやすい部位の${s.mode==='pro'?'手技':'運動'}です。原因を判定するものではありません。</p>`:'')+r.map(x=>`<button id="i-${x.id}" data-i="${x.id}" aria-current="${s.reg!=='all'&&x===item()}"><span>${x.n}</span><small>${q||s.reg==='all'?RN[x.r]+'・':''}${favs[x.id]?'保存済み':x.meta[0]}</small></button>`).join('')+(z?.ids.length&&s.mode==='pro'?`<h4>3Dで見る</h4><div class="chips">${z.ids.map(i=>V3.chip(i).replace('id="c-','id="h-')).join('')}</div>`:'')+(z&&!r.length&&!(z.ids.length&&s.mode==='pro')?'<p>見つかりません。別の言葉で試してください。</p>':'')}
function draw(){const f=document.activeElement?.id,x=item(),st=x.steps[s.step];s.id=x.id;
 OPT.furi=OPT[s.mode];plain(document.body);document.body.className=(OPT.furi?'furi ':'')+s.mode+' z'+OPT.size+(s.view==='home'&&s.ok&&s.reg!=='all'?' steps':'');$('o-furi').setAttribute('aria-pressed',OPT.furi);for(let i=0;i<3;i++)$('z-'+i).setAttribute('aria-pressed',OPT.size===i);
 if(s.mode==='pro'&&TRY)TRY=ses(false);const pro=s.mode==='pro',pg=PG[s.view],now=!pro&&s.view==='home'&&s.reg!=='all'&&plan?.ids.includes(x.id)?'plan':s.view;$('ttl').innerHTML=pro?'てあて帖<small>施術の記録と手技</small>':'家での運動';
 const res=pro&&s.view!=='karte'&&s.view!=='review'&&store('kd');$('bk').hidden=!TRY&&!res;$('bk').innerHTML=TRY?'<span>相手に見える画面です</span><button id="m-pro">施術者の画面に戻る</button>':res?`<span>書きかけのカルテ${kdName()}があります</span><button id="k-res">カルテに戻る</button>`:'';
 $('ft').innerHTML=pro?'<button id="m-self">相手に見える画面を試す</button>':TRY?'':'<button id="m-pro">施術者の方はこちら</button>';
 $('sub').innerHTML=VW[s.mode].map(([v,n])=>`<button id="nv-${v}" data-vw="${v}" ${v===now?'aria-current="page"':''}>${n}</button>`).join('');$('page').hidden=!pg;$('page').innerHTML=pg?PG[s.view]():'';$('main').hidden=!!pg;
 $('reg').innerHTML=s.view==='body'?Object.entries(RN).map(([r,n])=>{const k=r==='all'?'':r;return`<button id="br-${r}" data-br="${k}" aria-pressed="${BR.r===k}">${n}</button>`}).join(''):Object.entries(RN).map(([r,n])=>`<button id="r-${r}" data-r="${r}" aria-pressed="${r===s.reg}">${n}</button>`).join('');
 if(pg){V3.show('all',0,false);cancelAnimationFrame(raf);furi(document.body);if(f&&$(f))$(f).focus({preventScroll:true});if(s.view==='review')say();return}
 const bd=s.view==='body',all=bd||s.reg==='all';$('main').className=bd?'body':all?'solo':'';$('q').placeholder=bd?'筋肉・骨・神経の名前で検索':s.mode==='pro'?'名前・筋肉・目的で検索':'運動の名前や困りごとで検索';list();const cu=all?0:s.ok?2:1;$('flow').innerHTML=['部位を選ぶ',s.mode==='pro'?'相手の状態を確認':'体の状態を確認','手順を見る'].map((n,i)=>`<button id="p-${i}" data-g="${i}" class="${i<cu?'done':''}" ${i===cu?'aria-current="step"':''} ${i>cu?'disabled':''}>${i+1}. ${n}</button>`).join('');
 const pic2=!all,d3=!V3.failed&&(bd||pic2&&vw[s.mode]==='3d');$('pic').className=d3?'d3':'';$('v3').hidden=!d3;$('fig').hidden=d3;
 $('vt').innerHTML=!pic2||V3.failed?'':[['2d',s.mode==='pro'?'手と姿勢':'動き'],['3d','場所（3D）']].map(([k,n])=>`<button id="w-${k}" data-w="${k}" aria-pressed="${vw[s.mode]===k}">${n}</button>`).join('');
 const no3='<p style="padding:20vh 16px">この端末では3Dを表示できませんでした。手順は文章で確認できます。</p>';
 const srcs=`<details id="src"><summary>監修と出典</summary><p style="margin:0">監修者と参考文献は未登録です。公開前に、ここに載せます。</p><div class="nav"><button id="to-rv">監修者の確認ページを開く</button></div>${SRC}</details>`;
 if(bd){$('fig').innerHTML=no3;$('cap').textContent='';$('art').innerHTML=`<h2>${BR.r?RN[BR.r]+'の名前':'名前から探す'}</h2><p style="margin:0 0 8px">${BR.r?`名前を押すと、3Dで光り、説明と学名が出ます。`:'3Dの上のボタンで部位を選ぶと、ここに名前が並びます。'}</p>${BR.r?V3.chips(BR.r):''}${srcs}`}
 else if(all){$('fig').innerHTML='';$('cap').textContent='';$('art').innerHTML=`<h2>${s.mode==='pro'?'調べたい部位を選ぶ':'動かしたい部位を選ぶ'}</h2><div class="go2">${Object.entries(RN).slice(1).map(([r,n])=>`<button id="g-${r}" data-r="${r}">${n}<small>${s.mode==='pro'?'手技':'運動'} ${D[s.mode].filter(y=>y.r===r).length}件</small></button>`).join('')}</div><h3>困りごとから探す</h3><div class="chips">${TRB.map((q,i)=>`<button id="tr-${i}" data-tr="${i}">${q[0]}</button>`).join('')}</div>${s.mode==='self'?'<p>痛みがあるときは、始める前に表示される体調の確認を必ず行ってください。</p>':''}${srcs}`}
 else{$('fig').innerHTML=`<div id="fgs">${figure(x,s.step,1)}</div>${s.mode==='pro'?handNote(x):''}${s.step&&!G?`<button id="mv">${still?'図を動かす':'図を止める'}</button>`:''}`;$('cap').textContent=st[0];
 const fl=flags(x),hit=s.flags.length,em=Math.max(0,...s.flags.map(i=>fl[i][1])),lab=s.mode==='pro'?['相手の姿勢','時間の目安','回数の目安']:['どんな姿勢で','どのくらい','何回'];
 $('art').innerHTML=`<p class="kind">${RN[x.r]}：${s.mode==='pro'?'相手に行う手技':'自分で行う運動'}</p><div class="top"><h2>${x.n}</h2><button id="fav" aria-pressed="${!!favs[x.id]}">${favs[x.id]?'保存済み':'保存'}</button></div><p style="margin:0">${x.aim}</p>
 <dl>${x.meta.map((m,i)=>`<div><dt>${lab[i]}</dt><dd>${m}</dd></div>`).join('')}</dl>`+
 (s.ok?`${s.mode==='self'?goPanel(x):''}<h3 ${s.mode==='self'?'':'style="margin-top:0"'}>手順</h3><ol>${x.steps.map((t,i)=>`<li><button id="s-${i}" data-s="${i}" ${i===s.step?'aria-current="step"':''}><b>${i+1}</b><span><strong>${t[0]}</strong>${t[1]}</span></button></li>`).join('')}</ol>
 <div class="nav">${s.step?'<button id="prev">前の手順</button>':''}<button id="next" class="go" style="flex:1;margin:0">${s.step<2?'次の手順へ':'最初の手順に戻る'}</button></div>${s.mode==='self'?recPanel(x):`<div class="nav"><span class="clock" id="clock" role="timer">${fmt(left)}</span><button id="run" class="go" style="width:auto;margin:0">${tick?'止める':'タイマー開始'}</button><button id="k-add">この手技をカルテに書く</button></div>`}`
 :`<div class="chk"><h3>${s.mode==='pro'?'施術の前に、相手の状態を確認':'始める前に、体の状態を確認'}</h3>${fl.map(([t],i)=>`<label><input type="checkbox" id="f-${i}" data-f="${i}" ${s.flags.includes(i)?'checked':''}><span>${t}</span></label>`).join('')}
 ${s.mode==='self'?pain('pre',s.pre,'今の痛み（選ばなくても進めます）'):''}${hit?`<p class="stop" role="alert">${em===2?'中止してください。急な病気の可能性があります。すぐに119番へ連絡してください。':em===1?'中止してください。急いで治療が必要な病気の可能性があります。今すぐ医療機関へ連絡してください。':s.mode==='pro'?'施術は行わず、医療機関の受診をすすめてください。':'運動は行わず、医療機関に相談してください。'}</p>`:s.mode==='self'&&s.pre>=7?`<p class="stop" role="alert">痛みが強いので、今日は運動を休んでください。続くときは医療機関に相談してください。</p>`:`<button id="ok" class="go">どれも当てはまらない。手順を見る</button>`}</div>`)+
 `<h3>注意すること</h3><ul>${x.ng.concat('痛みが強くなったら、すぐに中止する').map(t=>`<li>${t}</li>`).join('')}</ul><h3>よくある失敗</h3><ul>${x.miss.map(t=>`<li>${t}</li>`).join('')}</ul>
 <h3>関係する部位</h3><p style="margin:0 0 8px">押すと、3Dで光ります。</p>${V3.focus(x.id)}
 <details id="nm" ${nmOpen?'open':''}><summary>${RN[x.r]}の部位をすべて見る</summary>${V3.chips(x.r)}</details>
 <h3><label for="note">自分用メモ</label></h3><textarea id="note" placeholder="気づいたことを書く">${esc(notes[x.id]||'')}</textarea><p style="margin:4px 0 0;font-size:14px;color:var(--sub)">この端末のブラウザにだけ保存します。個人名は書かないでください。</p><details id="src"><summary>監修と出典</summary><p style="margin:0">監修者と参考文献は未登録です。公開前に、ここに載せます。</p><div class="nav"><button id="to-rv">監修者の確認ページを開く</button></div>${SRC}</details>`}
 V3.show(bd&&BR.r?'r_'+BR.r:all?'all':s.id,s.step,d3);furi(document.body);loop();if(G)paintGo();
 if(f&&$(f)&&document.activeElement.id!==f)$(f).focus({preventScroll:true})}
function run(){audio();if(tick){clearInterval(tick);tick=0;return draw()}if(left<=0)left=item().sec;end=Date.now()+left*1000;
 tick=setInterval(()=>{left=Math.max(0,Math.ceil((end-Date.now())/1000));if(left)$('clock').textContent=fmt(left);else{clearInterval(tick);tick=0;draw();fin();$('clock').textContent='終了';furi($('clock').parentElement)}},200);draw()}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(b.id==='m-pro'||b.id==='m-self'){const was=TRY;s.mode=b.id.slice(2);if(s.mode==='pro'){store('who','pro');TRY=ses(false)}else{store('who','pro');TRY=ses(true)}$('q').value='';s.reg='all';pick(null);return go(s.mode==='self'?'plan':was&&give.ids.length?'give':'karte')}
 if(b.id==='o-furi'){OPT[s.mode]=!OPT[s.mode];keep();return draw()}
 if(d.size){OPT.size=+d.size;keep();draw();return V3.repaint()}
 if(G&&(d.s||b.id==='next'||b.id==='prev'))quit();
 if(b.id==='next'||b.id==='prev'){s.step=(s.step+(b.id==='next'?1:-1)+3)%3;return draw()}
 if(d.i){if(s.view!=='home')go('home');s.reg=D[s.mode].find(x=>x.id===d.i).r;pick(d.i);if(innerWidth<680)$('art').scrollIntoView();return}
 if(d.br!==undefined){const again=BR.r===d.br;BR.r=d.br;draw();if(again)V3.reset();if(innerWidth<680)$('pic').scrollIntoView();return}
 if(d.r){if(s.view!=='home')go('home');s.reg=d.r;$('q').value='';pick(null);if(b.id[0]==='g'&&innerWidth<680)$('side').scrollIntoView();return}
 if(d.g){if(d.g==='0'){s.reg='all';return pick(null)}if(d.g==='1'&&s.ok){s.ok=false;halt();return draw()}return}
 if(d.w){vw[s.mode]=d.w;return draw()}
 if(d.c){if(G)quit();if(s.view!=='body'&&(s.view!=='home'||s.reg==='all'||b.id.startsWith('h-')))go('body');else if(s.view==='home'){vw[s.mode]='3d';draw()}V3.select(d.c);if(innerWidth<680&&(s.view==='body'||!s.ok))$('pic').scrollIntoView();return}
 if(d.s){s.step=+d.s;return draw()}
 if(b.id==='ok'){s.ok=true;draw();if(innerWidth<680)$(s.mode==='self'?'go':'s-0').scrollIntoView();return}
 if(b.id==='run')return run();
 if(b.id==='fav'){favs[s.id]=!favs[s.id];store('fav',favs);draw()}});
document.addEventListener('change',e=>{const f=e.target.dataset.f;if(f!==undefined){s.flags=e.target.checked?[...s.flags,+f]:s.flags.filter(i=>i!==+f);draw()}});
document.addEventListener('input',e=>{if(e.target.id==='q'){list();furi($('list'))}if(e.target.id==='note'){notes[s.id]=e.target.value;store('note',notes)}});
document.addEventListener('toggle',e=>{if(e.target.id==='nm')nmOpen=e.target.open},true);
addEventListener('v3',draw);
