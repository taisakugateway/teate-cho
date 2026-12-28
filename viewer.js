'use strict';
// 全身の3D解剖ビューア。body.js の形状を three.js で表示する
{
// 名前, よみ, 英名, 起始, 停止, はたらき, 支配神経
const MUS={
trapU:['僧帽筋 上部','そうぼうきん じょうぶ','Upper trapezius','後頭骨、項靭帯','鎖骨の外側1/3','肩甲骨を上げる、上向きに回す','副神経、頸神経'],
trapM:['僧帽筋 中部','そうぼうきん ちゅうぶ','Middle trapezius','第7頸椎〜第3胸椎','肩峰、肩甲棘','肩甲骨を背骨へ寄せる','副神経、頸神経'],
trapL:['僧帽筋 下部','そうぼうきん かぶ','Lower trapezius','第4〜12胸椎','肩甲棘の内側','肩甲骨を下げる、上向きに回す','副神経、頸神経'],
lev:['肩甲挙筋','けんこうきょきん','Levator scapulae','第1〜4頸椎の横突起','肩甲骨の上角','肩甲骨を上げる','肩甲背神経、頸神経'],
rmin:['小菱形筋','しょうりょうけいきん','Rhomboid minor','第7頸椎、第1胸椎','肩甲骨の内側縁','肩甲骨を背骨へ寄せる','肩甲背神経'],
rmaj:['大菱形筋','だいりょうけいきん','Rhomboid major','第2〜5胸椎','肩甲骨の内側縁','肩甲骨を背骨へ寄せる','肩甲背神経'],
delA:['三角筋 前部','さんかくきん ぜんぶ','Anterior deltoid','鎖骨の外側1/3','上腕骨の三角筋粗面','腕を前に上げる、内に回す','腋窩神経'],
delM:['三角筋 中部','さんかくきん ちゅうぶ','Middle deltoid','肩峰','上腕骨の三角筋粗面','腕を横に上げる','腋窩神経'],
delP:['三角筋 後部','さんかくきん こうぶ','Posterior deltoid','肩甲棘','上腕骨の三角筋粗面','腕を後ろに引く、外に回す','腋窩神経'],
sup:['棘上筋','きょくじょうきん','Supraspinatus','肩甲骨の棘上窩','上腕骨の大結節','腕を横に上げる、肩関節の安定','肩甲上神経'],
inf:['棘下筋','きょくかきん','Infraspinatus','肩甲骨の棘下窩','上腕骨の大結節','腕を外に回す、肩関節の安定','肩甲上神経'],
tmin:['小円筋','しょうえんきん','Teres minor','肩甲骨の外側縁','上腕骨の大結節','腕を外に回す、肩関節の安定','腋窩神経'],
sub:['肩甲下筋','けんこうかきん','Subscapularis','肩甲骨の肩甲下窩','上腕骨の小結節','腕を内に回す、肩関節の安定','肩甲下神経'],
tmaj:['大円筋','だいえんきん','Teres major','肩甲骨の下角','上腕骨の小結節稜','腕を内に回す、後ろに引く','肩甲下神経'],
lat:['広背筋','こうはいきん','Latissimus dorsi','下部胸椎、胸腰筋膜、腸骨稜','上腕骨の結節間溝付近','腕を後ろに引く、内に回す','胸背神経'],
pmajC:['大胸筋 鎖骨部','だいきょうきん さこつぶ','Pectoralis major, clavicular','鎖骨の内側','上腕骨の大結節稜','腕を前に上げる、内に寄せる','外側胸筋神経'],
pmajS:['大胸筋 胸肋部・腹部','だいきょうきん きょうろくぶ・ふくぶ','Pectoralis major, sternocostal','胸骨、肋軟骨、腹直筋鞘','上腕骨の大結節稜','腕を内に寄せる、内に回す','内側・外側胸筋神経'],
pmin:['小胸筋','しょうきょうきん','Pectoralis minor','第3〜5肋骨','肩甲骨の烏口突起','肩甲骨を前に傾ける、下げる','内側胸筋神経'],
ser:['前鋸筋','ぜんきょきん','Serratus anterior','第1〜9肋骨','肩甲骨の内側縁','肩甲骨を前に出す、上向きに回す','長胸神経'],
bicL:['上腕二頭筋 長頭','じょうわんにとうきん ちょうとう','Biceps brachii, long head','肩甲骨の関節上結節','橈骨粗面','肘を曲げる、前腕を外に回す','筋皮神経'],
bicS:['上腕二頭筋 短頭','じょうわんにとうきん たんとう','Biceps brachii, short head','肩甲骨の烏口突起','橈骨粗面','肘を曲げる、前腕を外に回す','筋皮神経'],
cora:['烏口腕筋','うこうわんきん','Coracobrachialis','肩甲骨の烏口突起','上腕骨の内側中央','腕を前に上げる、内に寄せる','筋皮神経'],
triL:['上腕三頭筋 長頭','じょうわんさんとうきん ちょうとう','Triceps brachii, long head','肩甲骨の関節下結節','尺骨の肘頭','肘を伸ばす、腕を後ろに引く','橈骨神経'],
triO:['上腕三頭筋 外側頭・内側頭','じょうわんさんとうきん がいそくとう・ないそくとう','Triceps, lateral and medial heads','上腕骨の後面','尺骨の肘頭','肘を伸ばす','橈骨神経'],
scm:['胸鎖乳突筋','きょうさにゅうとつきん','Sternocleidomastoid','胸骨、鎖骨','側頭骨の乳様突起','首を反対側へ回す、同じ側へ倒す','副神経、頸神経'],
spl:['板状筋','ばんじょうきん','Splenius muscles','項靭帯、下部頸椎〜胸椎','乳様突起、後頭骨、上部頸椎','首を反らす、同じ側へ回す','脊髄神経の後枝'],
subo:['後頭下筋群','こうとうかきんぐん','Suboccipital muscles','第1・2頸椎','後頭骨、第1頸椎','頭を反らす、細かく動かす','後頭下神経'],
sca:['斜角筋','しゃかくきん','Scalene muscles','頸椎の横突起','第1・2肋骨','首を横に倒す、息を吸うのを助ける','頸神経'],
ilc:['腸肋筋','ちょうろくきん','Iliocostalis','仙骨、腸骨稜、肋骨','肋骨、腰椎','背骨を反らす、横に倒す','脊髄神経の後枝'],
lon:['最長筋','さいちょうきん','Longissimus thoracis','仙骨、腰椎','胸椎、肋骨','背骨を反らす、姿勢を保つ','脊髄神経の後枝'],
mul:['多裂筋（腰部）','たれつきん','Lumbar multifidus','仙骨、腰椎','上にある腰椎の棘突起','腰の骨を安定させる','脊髄神経の後枝'],
ql:['腰方形筋','ようほうけいきん','Quadratus lumborum','腸骨稜','第12肋骨、腰椎の横突起','体を横に倒す、骨盤を引き上げる','肋下神経、腰神経'],
rec:['腹直筋','ふくちょくきん','Rectus abdominis','恥骨','第5〜7肋軟骨、剣状突起','体を前に曲げる','肋間神経'],
obl:['外腹斜筋','がいふくしゃきん','External oblique','第5〜12肋骨','腸骨稜、白線','体をひねる、横に倒す','肋間神経'],
pso:['大腰筋','だいようきん','Psoas major','第12胸椎〜腰椎','大腿骨の小転子','股関節を曲げる','腰神経叢'],
ili:['腸骨筋','ちょうこつきん','Iliacus','腸骨の内側面','大腿骨の小転子','股関節を曲げる','大腿神経'],
gmax:['大殿筋','だいでんきん','Gluteus maximus','腸骨、仙骨、尾骨','腸脛靭帯、大腿骨の後面','脚を後ろに引く、外に回す','下殿神経'],
gmed:['中殿筋','ちゅうでんきん','Gluteus medius','腸骨の外側面','大腿骨の大転子','脚を横に開く、片脚立ちで骨盤を支える','上殿神経'],
gmin:['小殿筋','しょうでんきん','Gluteus minimus','腸骨の外側面','大腿骨の大転子','脚を横に開く、内に回す','上殿神経'],
pir:['梨状筋','りじょうきん','Piriformis','仙骨の前面','大腿骨の大転子','脚を外に回す','仙骨神経叢'],
tfl:['大腿筋膜張筋','だいたいきんまくちょうきん','Tensor fasciae latae','上前腸骨棘','腸脛靭帯','股関節を曲げる、脚を横に開く','上殿神経'],
recf:['大腿直筋','だいたいちょくきん','Rectus femoris','下前腸骨棘','膝蓋骨、脛骨粗面','膝を伸ばす、股関節を曲げる','大腿神経'],
vl:['外側広筋','がいそくこうきん','Vastus lateralis','大腿骨の後外側','膝蓋骨、脛骨粗面','膝を伸ばす','大腿神経'],
vm:['内側広筋','ないそくこうきん','Vastus medialis','大腿骨の後内側','膝蓋骨、脛骨粗面','膝を伸ばす','大腿神経'],
vi:['中間広筋','ちゅうかんこうきん','Vastus intermedius','大腿骨の前面','膝蓋骨、脛骨粗面','膝を伸ばす','大腿神経'],
sar:['縫工筋','ほうこうきん','Sartorius','上前腸骨棘','脛骨の上部内側','股関節と膝を曲げる','大腿神経'],
addl:['長・短内転筋','ちょう・たんないてんきん','Adductor longus and brevis','恥骨','大腿骨の後面','脚を内に閉じる','閉鎖神経'],
addm:['大内転筋','だいないてんきん','Adductor magnus','恥骨、坐骨','大腿骨の後面、内側','脚を内に閉じる','閉鎖神経、坐骨神経'],
gra:['薄筋','はくきん','Gracilis','恥骨','脛骨の上部内側','脚を内に閉じる、膝を曲げる','閉鎖神経'],
bf:['大腿二頭筋','だいたいにとうきん','Biceps femoris','坐骨結節、大腿骨の後面','腓骨頭','膝を曲げる、脚を後ろに引く','坐骨神経'],
semt:['半腱様筋','はんけんようきん','Semitendinosus','坐骨結節','脛骨の上部内側','膝を曲げる、脚を後ろに引く','坐骨神経'],
semm:['半膜様筋','はんまくようきん','Semimembranosus','坐骨結節','脛骨の内側','膝を曲げる、脚を後ろに引く','坐骨神経'],
ta:['前脛骨筋','ぜんけいこつきん','Tibialis anterior','脛骨の外側面','内側楔状骨、第1中足骨','つま先を上げる','深腓骨神経'],
edl:['長趾伸筋','ちょうししんきん','Extensor digitorum longus','脛骨、腓骨','第2〜5趾','足の指を反らす、つま先を上げる','深腓骨神経'],
fib:['長・短腓骨筋','ちょう・たんひこつきん','Fibularis longus and brevis','腓骨の外側','第1・5中足骨','足を外に返す','浅腓骨神経'],
gasM:['腓腹筋 内側頭','ひふくきん ないそくとう','Gastrocnemius, medial head','大腿骨の内側','踵骨（アキレス腱）','かかとを上げる、膝を曲げる','脛骨神経'],
gasL:['腓腹筋 外側頭','ひふくきん がいそくとう','Gastrocnemius, lateral head','大腿骨の外側','踵骨（アキレス腱）','かかとを上げる、膝を曲げる','脛骨神経'],
sol:['ヒラメ筋','ひらめきん','Soleus','脛骨、腓骨の後面','踵骨（アキレス腱）','かかとを上げる、立つ姿勢を保つ','脛骨神経'],
tp:['後脛骨筋','こうけいこつきん','Tibialis posterior','脛骨、腓骨の後面','舟状骨など','足を内に返す、土踏まずを支える','脛骨神経'],
fhl:['長母趾屈筋','ちょうぼしくっきん','Flexor hallucis longus','腓骨の後面','母趾の先の骨','足の親指を曲げる','脛骨神経'],
bra:['上腕筋','じょうわんきん','Brachialis','上腕骨の前面','尺骨粗面','肘を曲げる','筋皮神経'],
brr:['腕橈骨筋','わんとうこつきん','Brachioradialis','上腕骨の外側','橈骨の先端','肘を曲げる','橈骨神経'],
ecr:['長・短橈側手根伸筋','ちょう・たんとうそくしゅこんしんきん','Extensor carpi radialis','上腕骨の外側','第2・3中手骨','手首を反らす','橈骨神経'],
edc:['総指伸筋','そうししんきん','Extensor digitorum','上腕骨の外側上顆','第2〜5指','指と手首を反らす','橈骨神経'],
ecu:['尺側手根伸筋','しゃくそくしゅこんしんきん','Extensor carpi ulnaris','上腕骨の外側上顆','第5中手骨','手首を反らす、小指側へ曲げる','橈骨神経'],
fcr:['橈側手根屈筋','とうそくしゅこんくっきん','Flexor carpi radialis','上腕骨の内側上顆','第2・3中手骨','手首を曲げる','正中神経'],
fcu:['尺側手根屈筋','しゃくそくしゅこんくっきん','Flexor carpi ulnaris','上腕骨の内側上顆、尺骨','豆状骨','手首を曲げる、小指側へ曲げる','尺骨神経'],
fds:['浅指屈筋','せんしくっきん','Flexor digitorum superficialis','上腕骨の内側上顆、橈骨','第2〜5指','指を曲げる','正中神経'],
pt:['円回内筋','えんかいないきん','Pronator teres','上腕骨の内側上顆、尺骨','橈骨の外側','前腕を内に回す','正中神経']};
// 名前, よみ, 英名, 説明
const OTH={
nAcc:['副神経','ふくしんけい','Accessory nerve','僧帽筋と胸鎖乳突筋を動かす。首の横の浅い所を通るため、強く押さない。'],
nSup:['肩甲上神経','けんこうじょうしんけい','Suprascapular nerve','棘上筋と棘下筋を動かす。肩甲骨の上の切れ込みを通る。'],
nAx:['腋窩神経','えきかしんけい','Axillary nerve','三角筋と小円筋を動かし、肩の外側の感覚を担う。上腕骨の後ろを回る。'],
nDor:['肩甲背神経','けんこうはいしんけい','Dorsal scapular nerve','菱形筋と肩甲挙筋を動かす。肩甲骨の内側縁に沿って下りる。'],
nLon:['長胸神経','ちょうきょうしんけい','Long thoracic nerve','前鋸筋を動かす。胸の横を下りる。'],
nTho:['胸背神経','きょうはいしんけい','Thoracodorsal nerve','広背筋を動かす。'],
nSub:['肩甲下神経','けんこうかしんけい','Subscapular nerves','肩甲下筋と大円筋を動かす。'],
nBp:['腕神経叢','わんしんけいそう','Brachial plexus','肩から手までの神経の束。首の横から鎖骨の下を通るため、強く押さない。'],
nMus:['筋皮神経','きんぴしんけい','Musculocutaneous nerve','上腕二頭筋や烏口腕筋を動かす。'],
nRad:['橈骨神経','とうこつしんけい','Radial nerve','上腕三頭筋や、手首を反らす筋肉を動かす。'],
nMed:['正中神経','せいちゅうしんけい','Median nerve','前腕の前側の筋肉や、親指の付け根の筋肉を動かす。'],
nUln:['尺骨神経','しゃっこつしんけい','Ulnar nerve','手の細かい動きの筋肉と、小指側の感覚を担う。'],
lCH:['烏口上腕靭帯','うこうじょうわんじんたい','Coracohumeral ligament','烏口突起と上腕骨をつなぎ、肩関節の上側を支える。'],
lCC:['烏口鎖骨靭帯','うこうさこつじんたい','Coracoclavicular ligament','烏口突起と鎖骨をつなぐ。'],
lCap:['肩関節の関節包','かたかんせつの かんせつほう','Glenohumeral joint capsule','肩関節を包む袋。'],
lAC:['肩鎖靭帯','けんさじんたい','Acromioclavicular ligament','肩峰と鎖骨をつなぐ。'],
bSca:['肩甲骨','けんこうこつ','Scapula','背中の上部にある、三角形の平たい骨。'],
bCla:['鎖骨','さこつ','Clavicle','胸骨と肩甲骨をつなぐ骨。'],
bHum:['上腕骨','じょうわんこつ','Humerus','肩から肘までの骨。'],
nSci:['坐骨神経','ざこつしんけい','Sciatic nerve','体で最も太い神経。梨状筋の下から太ももの後ろを通る。お尻では強く押し込まない。'],
nTib:['脛骨神経','けいこつしんけい','Tibial nerve','膝の裏からふくらはぎの奥を通り、足の裏へ向かう。膝の裏は強く押さない。'],
nFib:['総腓骨神経','そうひこつしんけい','Common fibular nerve','膝の外側、腓骨の上端の浅い所を回る。圧迫に弱いので押さない。'],
nFem:['大腿神経','だいたいしんけい','Femoral nerve','太ももの前の筋肉を動かす。脚の付け根を通る。'],
nObt:['閉鎖神経','へいさしんけい','Obturator nerve','内ももの筋肉を動かす。'],
nGlu:['上殿神経','じょうでんしんけい','Superior gluteal nerve','中殿筋、小殿筋、大腿筋膜張筋を動かす。'],
nSur:['腓腹神経','ひふくしんけい','Sural nerve','ふくらはぎの下から足の外側の感覚を担う。'],
tAch:['アキレス腱','あきれすけん','Calcaneal tendon','腓腹筋とヒラメ筋を踵の骨につなぐ、体で最も太い腱。'],
lPla:['足底腱膜','そくていけんまく','Plantar aponeurosis','踵から足の指の付け根へ広がり、土踏まずを支える。'],
lItb:['腸脛靭帯','ちょうけいじんたい','Iliotibial tract','骨盤から膝の外側まで続く、太ももの外側の丈夫な膜。'],
lAcl:['前十字靭帯','ぜんじゅうじじんたい','Anterior cruciate ligament','脛骨が前にずれるのを防ぐ。'],
lPcl:['後十字靭帯','こうじゅうじじんたい','Posterior cruciate ligament','脛骨が後ろにずれるのを防ぐ。'],
lMcl:['内側側副靭帯','ないそくそくふくじんたい','Tibial collateral ligament','膝の内側を支える。'],
lLcl:['外側側副靭帯','がいそくそくふくじんたい','Fibular collateral ligament','膝の外側を支える。'],
lMen:['半月板','はんげつばん','Menisci','膝の衝撃をやわらげる軟骨。'],
lIlf:['腸骨大腿靭帯','ちょうこつだいたいじんたい','Iliofemoral ligament','股関節の前を支える、強い靭帯。'],
lStb:['仙結節靭帯','せんけっせつじんたい','Sacrotuberous ligament','仙骨と坐骨結節をつなぐ。'],
lDis:['椎間板','ついかんばん','Intervertebral discs','背骨の間でクッションの役割をする。'],
bRib:['肋骨','ろっこつ','Ribs','肺や心臓を囲む12対の骨。'],bCos:['肋軟骨','ろくなんこつ','Costal cartilages','肋骨と胸骨をつなぐ軟骨。'],
bSkM:['頭蓋骨','とうがいこつ','Skull','脳を守り、顔の形をつくる骨。'],bSkR:['頭蓋骨（側面）','とうがいこつ','Skull, lateral bones','側頭骨、頭頂骨などを表示。'],
bCer:['頸椎','けいつい','Cervical vertebrae','首にある7つの背骨。'],bTho:['胸椎','きょうつい','Thoracic vertebrae','胸の高さにある12の背骨。'],bLum:['腰椎','ようつい','Lumbar vertebrae','腰にある5つの背骨。'],bSac:['仙骨・尾骨','せんこつ・びこつ','Sacrum and coccyx','背骨の一番下で、骨盤の後ろをつくる。'],
bHip:['寛骨','かんこつ','Hip bone','腸骨、坐骨、恥骨からなる骨盤の骨。'],bFem:['大腿骨','だいたいこつ','Femur','太ももの骨。体で最も長い。'],bPat:['膝蓋骨','しつがいこつ','Patella','膝のお皿の骨。'],bTib:['脛骨','けいこつ','Tibia','すねの内側の太い骨。'],bFibu:['腓骨','ひこつ','Fibula','すねの外側の細い骨。'],bFoot:['足の骨','あしのほね','Bones of foot','踵の骨から足の指までの骨。'],
bRad:['橈骨','とうこつ','Radius','前腕の親指側の骨。'],bUln:['尺骨','しゃっこつ','Ulna','前腕の小指側の骨。'],bHand:['手の骨','てのほね','Bones of hand','手首から指先までの骨。'],
bSte:['胸骨','きょうこつ','Sternum','胸の中央の骨。']};
// 学名（ラテン語の解剖学用語）。腱は、もとの筋肉の学名を示す
const LA=Object.fromEntries(`trapU M. trapezius, pars descendens|trapM M. trapezius, pars transversa|trapL M. trapezius, pars ascendens|lev M. levator scapulae|rmin M. rhomboideus minor|rmaj M. rhomboideus major|delA M. deltoideus, pars clavicularis|delM M. deltoideus, pars acromialis|delP M. deltoideus, pars spinalis|sup M. supraspinatus|inf M. infraspinatus|tmin M. teres minor|sub M. subscapularis|tmaj M. teres major|lat M. latissimus dorsi|pmajC M. pectoralis major, pars clavicularis|pmajS M. pectoralis major, pars sternocostalis et abdominalis|pmin M. pectoralis minor|ser M. serratus anterior|bicL M. biceps brachii, caput longum|bicS M. biceps brachii, caput breve|cora M. coracobrachialis|triL M. triceps brachii, caput longum|triO M. triceps brachii, caput laterale et mediale|scm M. sternocleidomastoideus|spl Mm. splenii|subo Mm. suboccipitales|sca Mm. scaleni|ilc M. iliocostalis|lon M. longissimus thoracis|mul M. multifidus lumborum|ql M. quadratus lumborum|rec M. rectus abdominis|obl M. obliquus externus abdominis|pso M. psoas major|ili M. iliacus|gmax M. gluteus maximus|gmed M. gluteus medius|gmin M. gluteus minimus|pir M. piriformis|tfl M. tensor fasciae latae|recf M. rectus femoris|vl M. vastus lateralis|vm M. vastus medialis|vi M. vastus intermedius|sar M. sartorius|addl M. adductor longus et brevis|addm M. adductor magnus|gra M. gracilis|bf M. biceps femoris|semt M. semitendinosus|semm M. semimembranosus|ta M. tibialis anterior|edl M. extensor digitorum longus|fib M. fibularis longus et brevis|gasM M. gastrocnemius, caput mediale|gasL M. gastrocnemius, caput laterale|sol M. soleus|tp M. tibialis posterior|fhl M. flexor hallucis longus|bra M. brachialis|brr M. brachioradialis|ecr M. extensor carpi radialis longus et brevis|edc M. extensor digitorum|ecu M. extensor carpi ulnaris|fcr M. flexor carpi radialis|fcu M. flexor carpi ulnaris|fds M. flexor digitorum superficialis|pt M. pronator teres|tAch Tendo calcaneus|lPla Aponeurosis plantaris|lItb Tractus iliotibialis|nAcc N. accessorius|nSup N. suprascapularis|nAx N. axillaris|nDor N. dorsalis scapulae|nLon N. thoracicus longus|nTho N. thoracodorsalis|nSub Nn. subscapulares|nBp Plexus brachialis|nMus N. musculocutaneus|nRad N. radialis|nMed N. medianus|nUln N. ulnaris|nSci N. ischiadicus|nTib N. tibialis|nFib N. fibularis communis|nFem N. femoralis|nObt N. obturatorius|nGlu N. gluteus superior|nSur N. suralis|lCH Lig. coracohumerale|lCC Lig. coracoclaviculare|lCap Capsula articularis (art. humeri)|lAC Lig. acromioclaviculare|lAcl Lig. cruciatum anterius|lPcl Lig. cruciatum posterius|lMcl Lig. collaterale tibiale|lLcl Lig. collaterale fibulare|lMen Meniscus lateralis et medialis|lIlf Lig. iliofemorale|lStb Lig. sacrotuberale|lDis Disci intervertebrales|bSca Scapula|bCla Clavicula|bHum Humerus|bRib Costae|bCos Cartilagines costales|bSte Sternum|bSkM Cranium|bSkR Cranium, ossa lateralia|bCer Vertebrae cervicales|bTho Vertebrae thoracicae|bLum Vertebrae lumbales|bSac Os sacrum et os coccygis|bHip Os coxae|bFem Femur|bPat Patella|bTib Tibia|bFibu Fibula|bFoot Ossa pedis|bRad Radius|bUln Ulna|bHand Ossa manus`.split('|').map(x=>[x.slice(0,x.indexOf(' ')),x.slice(x.indexOf(' ')+1)]));
const PL={neck:'首',shoulder:'肩',arm:'肘・手',low:'腰',hip:'股関節',knee:'膝',foot:'足'};
const opt=()=>window.OPT||{},rb=x=>window.rb?rb0(x):x,rb0=x=>window.rb(x);
const latin=id=>LA[base(id)]+(id.startsWith('t_')?'（腱）':'');
const tagHTML=(id,q='')=>`<span>${rb(meta(id)[0]+q)}</span>`;
const KIND={m:['筋肉','#b9483f'],t:['腱','#f1e6cf'],n:['神経','#ffd21f'],l:['靭帯','#8fb7c9'],b:['骨','#cdb693']},EST=['sup','tmin','sub'];
// 部位ごとの構造（一覧用）
const RG={neck:'trapU lev scm spl subo sca nAcc nBp nDor lDis bSkM bSkR bCer',
shoulder:'trapU trapM trapL lev rmin rmaj delA delM delP sup inf tmin sub tmaj lat pmajC pmajS pmin ser bicL bicS cora triL triO nAcc nSup nAx nDor nLon nTho nSub nBp nMus lCH lCC lCap lAC bSca bCla bHum bRib bSte bTho',
arm:'bicL bicS triL triO bra brr ecr edc ecu fcr fcu fds pt nMus nRad nMed nUln bHum bRad bUln bHand',
low:'ilc lon mul ql rec obl pso lat trapL lDis lStb bLum bSac bHip bRib bCos bTho',
hip:'gmax gmed gmin pir tfl pso ili addl addm gra sar nSci nFem nObt nGlu lIlf lStb lItb bHip bSac bFem',
knee:'recf vl vm vi sar gra bf semt semm gasM gasL nSci nTib nFib nFem lAcl lPcl lMcl lLcl lMen lItb bFem bPat bTib bFibu',
foot:'gasM gasL sol tp fhl ta edl fib tAch nTib nFib nSur lPla bTib bFibu bFoot'};
const MID=['bSkM','bSte','bCer','bTho','bLum','bSac','lDis'];
const base=id=>id.replace('t_','');
function meta(id){if(OTH[id])return OTH[id];const m=MUS[base(id)];if(!m)return[id,'','',''];if(!id.startsWith('t_'))return m;
 const ap=/^(trap|lat|pmaj|obl)/.test(base(id))?'の腱膜':'の腱';
 return[m[0]+ap,m[1],'Tendon of '+m[2],(EST.includes(base(id))?'筋肉との境目は、おおよその目安です。':'')+`筋肉を骨につなぐ部分。${m[0]}は${m[3]}から${m[4]}に付く。`]}
// 手技・運動ごとの注目する構造、名前を出す構造、視点、手順の印
const T={
all:{f:[],n:['trapM','delP','delA','pmajS','lat','rec','obl','gmax','recf','vl','bf','gasM','ta','edc','bicS','triL','scm','sol'],c:[0,.86,0],z:3.55,v:'f',s:[]},
subo:{f:['subo','spl'],n:['subo','spl','bSkM','bCer'],c:[-.02,1.53,-.03],z:.62,on:'subo',v:'b',p:[-.02,1.54,-.08],d:[0,-.35,-1]},
levn:{f:['lev','nDor'],n:['lev','nDor','bCer','bSca'],c:[-.06,1.46,-.04],z:.66,on:'lev',v:'b',p:[-.08,1.41,-.09],d:[-.1,.8,-.7]},
wext:{f:['edc','ecr','ecu','brr','nRad'],c:[-.24,1,0],z:.8,on:'edc',v:'e',p:[-.25,1.04,-.05],d:[-.6,0,-.8]},
wflx:{f:['fcr','fds','fcu','pt','nMed','nUln'],n:['fcr','fcu','pt','nMed','nUln'],c:[-.24,1,0],z:.8,on:'fcr',v:'f',p:[-.22,1.04,.03],d:[.2,0,1]},
ero:{f:['lon','ilc','mul'],n:['lon','ilc','bLum','bSac'],c:[-.04,1.08,-.05],z:.95,on:'lon',v:'b',p:[-.035,1.07,-.11],d:[0,0,-1]},
qlu:{f:['ql','lDis'],n:['ql','bLum','bHip','bRib'],c:[-.05,1.04,-.04],z:.75,on:'ql',v:'b',p:[-.09,1.02,-.08],d:[-.7,0,-.8]},
glu:{f:['gmax','pir','nSci'],n:['gmax','nSci','bSac','bFem'],c:[-.08,.87,-.05],z:.75,on:'gmax',v:'b',p:[-.08,.92,-.13],d:[0,.1,-1]},
gme:{f:['gmed','gmin','tfl','nGlu'],n:['gmed','tfl','nGlu','bHip'],c:[-.09,.92,-.01],z:.7,on:'gmed',v:'o',p:[-.15,.95,-.03],d:[-1,.1,-.1]},
quad:{f:['recf','vl','vm','vi','nFem'],n:['recf','vl','vm','nFem','bPat'],c:[-.09,.62,0],z:1.2,on:'recf',v:'f',p:[-.1,.66,.07],d:[0,0,1]},
hams:{f:['bf','semt','semm','nSci','nTib','nFib'],n:['bf','semt','semm','nSci','nTib','nFib'],c:[-.09,.6,-.03],z:1.25,on:'semt',v:'b',p:[-.08,.63,-.09],d:[0,0,-1]},
calf:{f:['gasM','gasL','sol','tAch','nTib','nFib'],n:['gasM','gasL','sol','tAch','nTib'],c:[-.09,.27,-.05],z:1.1,on:'gasM',v:'b',p:[-.07,.37,-.1],d:[0,0,-1]},
sole:{f:['lPla','tAch','nTib'],c:[-.09,.04,0],z:.5,on:'lPla',v:'u',p:[-.09,.02,0],d:[0,-1,0]},
chin:{f:['subo','spl','sca'],n:['subo','spl','bCer'],c:[-.02,1.52,-.02],z:.7,v:'b',s:[]},
shru:{f:['trapU','t_trapU','lev'],c:[-.06,1.44,-.04],z:.72,v:'b',s:[]},
wstr:{f:['fcr','fds','fcu','pt','nMed'],n:['fcr','fcu','pt','nMed'],c:[-.24,1,0],z:.8,v:'f',s:[]},
curl:{f:['bicL','bicS','bra','brr','nMus'],c:[-.2,1.2,0],z:.9,v:'f',s:[]},
k2c:{f:['lon','mul','ilc','lDis','gmax'],n:['lon','ilc','gmax','bLum'],c:[-.04,1.02,-.05],z:1.05,v:'b',s:[]},
tilt:{f:['rec','obl','mul'],n:['rec','obl','bHip'],c:[-.05,1.04,0],z:1.05,v:'f',s:[]},
brid:{f:['gmax','bf','semt','semm'],n:['gmax','bf','semt'],c:[-.08,.76,-.04],z:1.15,v:'b',s:[]},
hext:{f:['gmax','gmed'],c:[-.08,.88,-.04],z:.75,v:'b',s:[]},
slr:{f:['recf','vl','vm','pso','ili'],n:['recf','vl','vm','pso'],c:[-.08,.75,0],z:1.5,v:'f',s:[]},
kext:{f:['recf','vl','vm','vi'],n:['recf','vl','vm','bPat'],c:[-.09,.6,0],z:1.15,v:'f',s:[]},
heel:{f:['gasM','gasL','sol','tAch'],c:[-.09,.25,-.04],z:1.1,v:'b',s:[]},
cstr:{f:['gasM','gasL','sol','tAch'],c:[-.09,.25,-.04],z:1.1,v:'b',s:[]},
trap:{d:[0,.8,-.6],c:[-.085,1.44,-.04],z:.66,on:'trapU',f:['trapU','t_trapU','lev','nAcc'],v:'b',s:[{p:[[-.075,1.46,-.06]]},{p:[[-.075,1.46,-.06]],a:[[-.075,1.55,-.09,-.075,1.468,-.06]]},{a:[[-.075,1.47,-.06,-.075,1.55,-.09]]}]},
inf:{d:[0,0,-1],c:[-.115,1.355,-.06],z:.6,on:'inf',f:['inf','t_inf','tmin','nSup'],v:'b',s:[{p:[[-.105,1.345,-.12]]},{p:[[-.105,1.345,-.12]],a:[[-.05,1.31,-.24,-.1,1.342,-.13]]},{}]},
scap:{d:[0,0,-1],c:[-.1,1.33,-.05],z:.74,on:'bSca',f:['ser','rmaj','rmin','nDor','nLon'],n:['ser','rmaj','rmin','nDor','bSca'],v:'b',s:[{p:[[-.17,1.39,0],[-.1,1.25,-.1]]},{a:[[-.115,1.36,-.15,-.115,1.44,-.15],[-.115,1.3,-.15,-.115,1.22,-.15]]},{a:[[-.1,1.33,-.15,-.03,1.33,-.15],[-.14,1.33,-.15,-.21,1.33,-.15]]}]},
pend:{c:[-.13,1.36,-.04],z:.6,f:['lCap','sup','t_sup','inf','t_inf'],n:['lCap','sup','t_sup','inf'],v:'b',s:[]},
wall:{c:[-.12,1.34,-.03],z:.74,f:['sup','t_sup','delM','ser'],v:'o',s:[]},
retr:{c:[-.08,1.35,-.06],z:.66,f:['rmaj','rmin','trapM','t_trapM','nDor'],n:['rmaj','rmin','trapM','nDor'],v:'b',s:[]}};
// 位置 p と外向き d から「位置→押す→離す」の印を作る
for(const k in T){const x=T[k];if(x.p){const e=(m)=>x.p.map((v,i)=>v+x.d[i]*m+(i===1&&Math.abs(x.d[1])<.5?m*.8:0)),L=.1*Math.max(.7,Math.min(1.2,x.z));x.s=[{p:[x.p]},{p:[x.p],a:[[...e(L),...e(.012)]]},{p:[x.p],a:[[...e(.012),...e(L)]],q:1}]}}
const el=(t,p={})=>Object.assign(document.createElement(t),p),box=document.getElementById('v3');
// 3Dの画面で部位ごとに寄る範囲。全身と同じ見せ方のまま、中心と近さだけを変える
for(const [r,c,z,v]of[['neck',[0,1.51,-.02],.78,'f'],['shoulder',[-.13,1.36,-.02],.95,'f'],['arm',[-.24,.99,0],1.3,'f'],['low',[0,1.08,-.03],.88,'b'],['hip',[-.08,.88,-.02],.85,'b'],['knee',[-.09,.5,0],1.15,'f'],['foot',[-.09,.1,.02],.75,'o']])T['r_'+r]={f:[],n:RG[r].split(' '),c,z,v,s:[],reg:r};
// 筋肉の深さ。1が表、2が中、3が奥。腱は筋肉に合わせる。監修で要確認
const DEEP={2:'lev rmin rmaj sup inf tmin tmaj pmin ser bra spl ilc lon gmed vi addl semm sol fds tAch',3:'sub cora subo sca mul ql pso ili gmin pir addm tp fhl'},PEEL=['表','中','奥','骨と神経'];
const depthOf=id=>{const b=base(id);return DEEP[3].split(' ').includes(b)?3:DEEP[2].split(' ').includes(b)?2:MUS[b]||b==='lItb'?1:9};
const DN=['',['pmin','bra','vi','sol','gmed','lon','semm','inf','rmaj','ser'],['sub','sca','pso','ili','addm','mul','pir','fhl','ql','cora'],['bSkM','bCla','bRib','bHum','bHip','bFem','bTib','bSca','bLum','bRad','nSci','nMed','nFem']];
let peel=0;
const whole=()=>cur===T.all||!!cur.reg;
let R,scene,cam,ctl,marks,parts={},cur=T.all,sel=null,ghost=true,names=true,more=false,hidden=new Set,kinds=new Set('mtnlb'),want=null,on=false;
const stage=document.getElementById('stage'),tags=document.getElementById('tags'),lines=document.getElementById('lines'),info=document.getElementById('info'),tools=document.getElementById('tools');
const DIR={f:[.1,.12,1],b:[-.12,.15,-1],o:[-1,.15,-.1],u:[-.25,-1,-.55],e:[-.8,.1,-.8]};
function view(k){const w=stage.clientWidth,h=stage.clientHeight,d=.25*(cur.z||1)/Math.tan(cam.fov*Math.PI/360)*Math.max(1,(cur===T.all?.5:.95)*h/w);ctl.target.set(...cur.c);cam.position.set(...DIR[k]).normalize().multiplyScalar(d).add(ctl.target);ctl.update();paint()}
// 向きだけを変える。寄っている場所と近さは保つ
function turn(k){const d=cam.position.distanceTo(ctl.target);cam.position.set(...DIR[k]).normalize().multiplyScalar(d).add(ctl.target);ctl.update();paint()}
function paint(){if(!on||!R)return;marks.visible=!cur.d||cam.position.clone().sub(ctl.target).dot(new THREE.Vector3(...cur.d))>-.05;R.render(scene,cam);label();clearTimeout(rest);rest=setTimeout(depth,150)}
// 止まったときに、手前の部位で隠れている名前を調べる
let rest=0,far=new Set;
function depth(){if(!on)return;if(whole())probe();else probe([...tags.children].map(b=>b.dataset.p))}
function probe(ids=[...cur.n,...(sel?[sel]:[])]){const c=new THREE.Raycaster,solid=Object.values(parts).filter(p=>p.visible&&!p.userData.dim),n=new Set;for(const id of ids){if(!parts[id])continue;const at=parts[id].userData.at,d=at.clone().sub(cam.position),L=d.length();c.set(cam.position,d.normalize());c.far=L-.004;if(c.intersectObjects(solid).some(h=>h.object.userData.id!==id))n.add(id)}far=n;label()}
function label(){const w=stage.clientWidth,h=stage.clientHeight,ids=[...new Set([...(names?(cur===T.all&&DN[peel])||(cur.reg&&peel?cur.n.filter(i=>peel<3?depthOf(i)===peel+1:'bn'.includes(i[0])&&!MUS[i]):0)||cur.n||cur.f:[]),...(sel?[sel]:[])])].filter(i=>parts[i]?.visible&&(!whole()||!far.has(i)||i===sel));
 const side={l:[],r:[]},v=new THREE.Vector3;
 for(const id of ids){v.copy(parts[id].userData.at).project(cam);if(Math.abs(v.x)>1.1||Math.abs(v.y)>1.1)continue;const a={id,x:(v.x+1)/2*w,y:(1-v.y)/2*h};side[a.x<w/2?'l':'r'].push(a)}
 while(side.l.length>side.r.length+1){side.l.sort((a,b)=>a.x-b.x);side.r.push(side.l.pop())}while(side.r.length>side.l.length+1){side.r.sort((a,b)=>b.x-a.x);side.l.push(side.r.pop())}
 let svg='';const keep=new Set;
 for(const k of['l','r']){const H=(34+(opt().furi?12:0))*[1,1.18,1.36][opt().size||0],s=side[k].sort((a,b)=>(b.id===sel)-(a.id===sel)).slice(0,Math.min(cur.reg?6:99,Math.max(1,Math.floor((h-6)/H)))).sort((a,b)=>a.y-b.y);let y=4;s.forEach((a,i)=>{a.t=Math.min(Math.max(y,a.y-H/2),h-H*(s.length-i)-2);y=a.t+H;
  let b=tags.querySelector(`[data-p="${a.id}"]`);if(!b){b=el('button');b.dataset.p=a.id;tags.append(b)}keep.add(b);
  b.className=a.id===sel?'on':'';const ht=tagHTML(a.id,far.has(a.id)?'（奥）':'');if(b.ht!==ht){b.ht=ht;b.innerHTML=ht}b.style.cssText=`top:${a.t}px;${k==='l'?'left':'right'}:8px`;const bw=b.offsetWidth,x=k==='l'?8+bw:w-8-bw;
  svg+=`<path ${far.has(a.id)?'stroke-dasharray="3 4"':""} d="M${x} ${a.t+H/2-2}L${a.x} ${a.y}"/><circle cx="${a.x}" cy="${a.y}" r="3.5"/>`})}
 for(const b of[...tags.children])if(!keep.has(b))b.remove();lines.innerHTML=svg}
function apply(){for(const id in parts){const p=parts[id],k=p.userData.k,m=p.material;p.visible=kinds.has(k)&&!hidden.has(id)&&depthOf(id)>peel;const mi=p.userData.mir;if(mi)mi.visible=p.visible&&(whole()?(!ghost||k==='b'):k==='b');
  const dim=ghost&&k!=='b'&&!cur.f.includes(id)&&id!==sel;p.userData.dim=dim;m.transparent=dim;m.opacity=dim?.07:1;m.depthWrite=!dim;p.renderOrder=dim?2:0;
  m.emissive.set(id===sel?(k==='m'?'#7a2a10':'#4a3208'):'#000')}
 card();bar();paint()}
function card(){fill();window.furi?.(info)}
function fill(){info.replaceChildren();info.className=sel?'has':'';const m=sel&&meta(sel);if(!m){info.append(el('p',{textContent:whole()?'体の部分をタップすると、名前と説明が出ます。指でなぞると回り、2本指で拡大できます。':'部位か名前をタップすると、説明が出ます。指でなぞると回り、2本指で拡大できます。'}));return}
 const k=parts[sel]?.userData.k||sel[0],h=el('div',{className:'ih'}),t=el('div');t.append(el('strong',{textContent:m[0]}),el('span',{textContent:`${KIND[k][0]}・${m[1]}・${m[2]}`}));
 const b=el('button',{id:'hide',textContent:hidden.has(sel)?'表示する':'隠す'});const la=el('em',{textContent:latin(sel)});la.lang='la';t.append(la);h.append(t,b);info.append(h);const rg=whole()&&Object.keys(RG).find(q=>RG[q].split(' ').includes(base(sel)));if(rg){const j=el('button',{id:'jump',textContent:`${PL[rg]}の${document.body.classList.contains('self')?'運動':'手技'}を見る`});j.dataset.r=rg;info.append(j)}
 if(k==='m'){const d=el('dl');['起始','停止','はたらき','支配神経'].forEach((n,i)=>d.append(el('dt',{textContent:n}),el('dd',{textContent:m[i+3]})));info.append(d)}else info.append(el('p',{textContent:m[3]}))}
function bar(){tools.innerHTML=`${whole()?`<div class="peel" role="group" aria-label="はがす深さ"><span>見る深さ</span>${PEEL.map((n,i)=>`<button id="pl-${i}" data-l="${i}" aria-pressed="${peel===i}">${n}</button>`).join('')}</div>`:''}<div>${[['f','前'],['b','後ろ'],['o','外側'],...(cur.reg==='foot'?[['u','足の裏']]:[])].map(([k,n])=>`<button id="v-${k}" data-v="${k}">${n}</button>`).join('')}<button id="z-in" data-z=".8" aria-label="拡大">＋</button><button id="z-out" data-z="1.25" aria-label="縮小">−</button><button id="t-more" aria-expanded="${more}">表示を変える</button></div>${more?`<div>${Object.entries(KIND).map(([k,[n,c]])=>`<button id="k-${k}" data-k="${k}" aria-pressed="${kinds.has(k)}"><i style="background:${c}"></i>${n}</button>`).join('')}</div><div><button id="t-ghost" aria-pressed="${ghost}">関係する部位だけ</button><button id="t-names" aria-pressed="${names}">名前</button>${hidden.size?'<button id="t-back">隠した部位を戻す</button>':''}</div>`:''}`;window.furi?.(tools)}
const refocus=f=>{const i=document.activeElement?.id;f();if(i&&document.activeElement.id!==i)document.getElementById(i)?.focus({preventScroll:true})};
// 選んだ部位が、ほかの部位に隠れない向きを選ぶ。今の向きで見えるなら変えない
function clear(id,c,d,now){const a=parts[id].geometry.attributes.position,solid=Object.values(parts).filter(p=>p.visible&&!p.userData.dim).flatMap(p=>[p,p.userData.mir]).filter(p=>p?.visible&&p.userData.id!==id),r=new THREE.Raycaster,pts=[...Array(9).keys()].map(i=>new THREE.Vector3().fromBufferAttribute(a,Math.floor((i+.5)/9*a.count)));
 const see=v=>{const o=c.clone().addScaledVector(v,d);return pts.filter(p=>{const q=p.clone().sub(o),L=q.length();r.set(o,q.normalize());r.far=L-.004;return!r.intersectObjects(solid,false).length}).length/pts.length};
 let best=now,top=see(now);if(top>=.75)return now;for(const v of[[.1,.12,1],[-.12,.15,-1],[-1,.15,-.1],[-.75,.12,.7],[-.75,.12,-.7],[.8,.12,.6],[.8,.12,-.6],[-.25,-1,-.55]]){const n=new THREE.Vector3(...v).normalize(),k=see(n);if(k>top+.1){top=k;best=n}}return best}
// 一覧から選んだ部位へ視点を寄せる
function go(id){const b=parts[id]?.geometry.boundingBox;if(!b)return;const c=b.getCenter(new THREE.Vector3),s=b.getSize(new THREE.Vector3),d=Math.min(5.2,Math.max(.6,s.length()*2.1)),v=clear(id,c,d,cam.position.clone().sub(ctl.target).normalize());ctl.target.copy(c);cam.position.copy(c).addScaledVector(v,d);ctl.update()}
function select(id){if(whole()&&!id)ghost=false;sel=id;if(id&&parts[id]){peel=Math.min(peel,depthOf(id)-1);kinds.add(parts[id].userData.k);hidden.delete(id)}refocus(apply)}
// 印を、対象の構造の表面で最も近い点に合わせる
function snap(s){const g=cur.on&&parts[cur.on]?.geometry.attributes.position.array;if(!g||!s.p)return s;const near=q=>{let b=1e9,o=q;for(let i=0;i<g.length;i+=3){const d=(g[i]-q[0])**2+(g[i+1]-q[1])**2+(g[i+2]-q[2])**2;if(d<b){b=d;o=[g[i],g[i+1],g[i+2]]}}return o};
 const p=s.p.map(near),m=p[0].map((x,i)=>x-s.p[0][i]);return{p,a:s.a?.map(a=>a.map((x,i)=>x+m[i%3]))}}
function steps(i){if(!marks)return;marks.clear();const s=snap(cur.s[i]||{}),mat=new THREE.MeshBasicMaterial({color:'#35e6d2',depthTest:false,transparent:true}),put=o=>{o.renderOrder=9;marks.add(o)};
 for(const p of s.p||[]){const o=new THREE.Mesh(new THREE.SphereGeometry(.008,20,14),mat);o.position.set(...p);put(o);const r=new THREE.Mesh(new THREE.TorusGeometry(.017,.002,8,32),mat);r.position.set(...p);r.onBeforeRender=()=>{r.quaternion.copy(cam.quaternion)};put(r)}
 for(const a of s.a||[]){const A=new THREE.Vector3(...a.slice(0,3)),B=new THREE.Vector3(...a.slice(3)),d=B.clone().sub(A),L=d.length(),q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());
  const c=new THREE.Mesh(new THREE.CylinderGeometry(.0035,.0035,L-.02,12),mat);c.position.copy(A).addScaledVector(d,(L-.02)/2);c.quaternion.copy(q);put(c);const n=new THREE.Mesh(new THREE.ConeGeometry(.011,.024,20),mat);n.position.copy(B).addScaledVector(d,-.012);n.quaternion.copy(q);put(n)}}
function size(){if(!R||!stage.clientWidth||!stage.clientHeight)return;R.setSize(stage.clientWidth,stage.clientHeight,false);cam.aspect=stage.clientWidth/stage.clientHeight;cam.updateProjectionMatrix();paint()}
// 圧縮した3Dデータを戻す。点と面は、直前の値との差で入っている
async function unpack(){const S=window.BODY,s=atob(S.data),z=new Uint8Array(s.length);for(let i=0;i<z.length;i++)z[i]=s.charCodeAt(i);
 const b=new Uint8Array(await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()),get=(o,n,i)=>{const q=b[o+i]|b[o+n+i]<<8;return(q>>>1)^-(q&1)};
 let vi=0,ii=0;S.mesh=S.parts.map(([id,k,n,c])=>{const f=new Float32Array(n),x=new Uint16Array(c),l=[0,0,0];for(let i=0;i<n;i++){l[i%3]=(l[i%3]+get(0,S.nv,vi++))<<16>>16;f[i]=l[i%3]*S.scale+S.center[i%3]}
  let hi=0;for(let i=0;i<c;i++){x[i]=hi-get(S.nv*2,S.ni,ii++);if(x[i]===hi)hi++}return[id,k,f,x]});S.data=''}
function init(){const S=window.BODY;R=new THREE.WebGLRenderer({canvas:document.getElementById('cv'),antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,3));R.outputEncoding=THREE.sRGBEncoding;
 scene=new THREE.Scene;cam=new THREE.PerspectiveCamera(30,1,.05,10);scene.add(cam,new THREE.HemisphereLight('#fff','#6b4038',.75));const sun=new THREE.DirectionalLight('#fff',.85);sun.position.set(-.6,1,.6);cam.add(sun);marks=new THREE.Group;scene.add(marks);
 for(const [id,k,f,ix] of S.mesh){const n=f.length;
  const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.BufferAttribute(f,3));g.setIndex(new THREE.BufferAttribute(ix,1));g.computeVertexNormals();g.computeBoundingBox();
  const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:new THREE.Color(KIND[k][1]).convertSRGBToLinear(),roughness:.62,side:THREE.DoubleSide})),mid=new THREE.Vector3;for(let i=0;i<n;i+=3)mid.add(new THREE.Vector3(f[i],f[i+1],f[i+2]));mid.multiplyScalar(3/n);
  let best=1e9,at=new THREE.Vector3;for(let i=0;i<n;i+=3){const d=(f[i]-mid.x)**2+(f[i+1]-mid.y)**2+(f[i+2]-mid.z)**2;if(d<best){best=d;at.set(f[i],f[i+1],f[i+2])}}
  m.userData={id,k,at};parts[id]=m;scene.add(m);if(!MID.includes(id)){const w=new THREE.Mesh(g,m.material);w.scale.x=-1;w.userData={id,k};m.userData.mir=w;scene.add(w)}}
 ctl=new THREE.OrbitControls(cam,R.domElement);ctl.enablePan=false;ctl.minDistance=.3;ctl.maxDistance=6;ctl.addEventListener('change',paint);
 let dn=null;R.domElement.addEventListener('pointerdown',e=>dn=[e.clientX,e.clientY]);
 R.domElement.addEventListener('click',e=>{if(!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>6)return;const r=R.domElement.getBoundingClientRect(),c=new THREE.Raycaster;c.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),cam);
  const h=c.intersectObjects(Object.values(parts).flatMap(p=>[p,p.userData.mir]).filter(p=>p?.visible)),x=h.find(i=>!parts[i.object.userData.id].userData.dim)||h[0];select(x?x.object.userData.id:null)});
 const ro=new ResizeObserver(size);ro.observe(stage);document.getElementById('wait').remove()}
box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!R)return;const d=b.dataset;
 if(d.p)return select(d.p);if(d.v)return whole()?turn(d.v):view(d.v);
 if(d.l){peel=+d.l;ghost=false;if(sel&&depthOf(sel)<=peel)sel=null;return refocus(apply)}
 if(d.z){cam.position.sub(ctl.target).multiplyScalar(+d.z).clampLength(.3,6).add(ctl.target);ctl.update();return paint()}
 if(b.id==='t-more'){more=!more;return refocus(bar)}
 if(d.k)kinds.has(d.k)?kinds.delete(d.k):kinds.add(d.k);else if(b.id==='t-ghost')ghost=!ghost;else if(b.id==='t-names')names=!names;else if(b.id==='t-back')hidden.clear();else if(b.id==='hide'){hidden.has(sel)?hidden.delete(sel):hidden.add(sel)}else return;refocus(apply)});
const all=()=>[...Object.keys(MUS),...Object.keys(OTH)];
let pend=null; // 読み込みが終わる前に選ばれた部位
window.V3={failed:false,name:id=>meta(id)[0],latin,
 // 検索用: 名前、よみ、英名、学名
 text:id=>meta(id).slice(0,3).join(' ')+' '+latin(id),words:x=>(T[x]?.f||[]).filter(i=>!i.startsWith('t_')).map(i=>V3.text(i)).join(' '),ids:all,
 chip:i=>`<button id="c-${i}" data-c="${i}">${tagHTML(i)}</button>`,
 reset(){if(!R)return;sel=null;peel=0;ghost=!whole();view(cur.v);apply()},
 repaint(){if(R&&on)apply()},
 focus(x){return`<div class="chips">${(T[x]?.f||[]).filter(i=>!i.startsWith('t_')).map(i=>`<button id="q-${i}" data-c="${i}">${tagHTML(i)}</button>`).join('')}</div>`},
 select(id){if(!R){pend=id;return}if(whole())ghost=true;select(id);go(id);view.k=0},
 chips(rg){const has=i=>!rg||RG[rg].split(' ').includes(base(i));return Object.entries(KIND).map(([k,[n]])=>{const ids=k==='m'?Object.keys(MUS):k==='t'?(window.BODY?.parts||[]).map(p=>p[0]).filter(i=>i.startsWith('t_')):Object.keys(OTH).filter(i=>i[0]===k);const ok=ids.filter(has);if(k==='t'&&has('tAch'))ok.push('tAch');return !ok.length?'':`<h4>${n}</h4><div class="chips">${[...new Set(ok)].map(i=>`<button id="c-${i}" data-c="${i}">${tagHTML(i)}</button>`).join('')}</div>`}).join('')},
 show(x,step,vis){on=vis;if(!vis)pend=null;if(!R){if(vis)load();return}cur=T[x]||T.all;if(!whole())peel=0;if(!vis)return steps(step);const fresh=want!==x;want=x;if(fresh){sel=null;hidden.clear();ghost=!whole();far=new Set;kinds=new Set('mtnlb')}steps(step);size();if(fresh||!cam.userData.set){cam.userData.set=1;view(cur.v)}apply();if(pend){const p=pend;pend=null;V3.select(p)}}};
// 3Dが必要になったときに、部品とデータを読み込む
let loading=0;const js=u=>new Promise((ok,no)=>{const e=el('script',{src:u,onload:ok,onerror:()=>no(new Error(u))});document.head.append(e)});
async function load(){if(loading)return;loading=1;const N='https://cdn.jsdelivr.net/npm/three@0.147.0/',w=document.getElementById('wait'),say=n=>{w.textContent=`3Dを読み込んでいます（${n}/3）`};say(0);
 try{const d=js('body.js').then(()=>{done++;say(done)});let done=0;await js(N+'build/three.min.js');done++;say(done);await js(N+'examples/js/controls/OrbitControls.js');await d;await unpack();init()}catch(e){console.warn(e);R=null;V3.failed=true}window.dispatchEvent(new Event('v3'))}
}
