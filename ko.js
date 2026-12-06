// Kō skin: the 72 microseasons, the sun's longitude, and the palette built from them.
// Table and astronomy are copied from art/08-ko.html so the skin and the piece always agree.
'use strict';
var KOSKIN = (() => {
const KO = [
  ['東風解凍','はるかぜこおりをとく','East wind melts the ice','瓶覗','kamenozoki','#A5DEE4'],
  ['黄鶯睍睆','うぐいすなく','Bush warblers sing in the hills','鶯','uguisu','#6C6A2D'],
  ['魚上氷','うおこおりをいずる','Fish rise through broken ice','水浅葱','mizuasagi','#66BAB7'],
  ['土脉潤起','つちのしょううるおいおこる','Rain moistens the soil','生壁','namakabe','#7D6C46'],
  ['霞始靆','かすみはじめてたなびく','Mist begins to linger','白鼠','shironezumi','#BDC0BA'],
  ['草木萌動','そうもくめばえいずる','Grass and trees bud','鶸萌黄','hiwamoegi','#90B44B'],
  ['蟄虫啓戸','すごもりむしとをひらく','Sleeping insects open their doors','黄土','ōdo','#B68E55'],
  ['桃始笑','ももはじめてさく','Peach trees begin to bloom','桃','momo','#F596AA'],
  ['菜虫化蝶','なむしちょうとなる','Caterpillars become butterflies','菜の花','nanohana','#F7D94C'],
  ['雀始巣','すずめはじめてすくう','Sparrows begin to nest','雀茶','suzumecha','#8F5A3C'],
  ['桜始開','さくらはじめてひらく','Cherry blossoms begin to open','桜','sakura','#FEDFE1'],
  ['雷乃発声','かみなりすなわちこえをはっす','Distant thunder speaks','鈍','nibi','#656765'],
  ['玄鳥至','つばめきたる','Swallows return','紺','kon','#0F2540'],
  ['鴻雁北','こうがんきたへかえる','Wild geese fly north','空','sora','#58B2DC'],
  ['虹始見','にじはじめてあらわる','First rainbows after rain','勿忘草','wasurenagusa','#7DB9DE'],
  ['葭始生','あしはじめてしょうず','Reeds begin to sprout','萌黄','moegi','#7BA23F'],
  ['霜止出苗','しもやんでなえいづる','Frost ends, rice seedlings grow','苗','nae','#86C166'],
  ['牡丹華','ぼたんはなさく','Peonies bloom','牡丹','botan','#C1328E'],
  ['蛙始鳴','かわずはじめてなく','Frogs begin to sing','柳染','yanagizome','#91AD70'],
  ['蚯蚓出','みみずいづる','Worms come up from the earth','胡桃','kurumi','#947A6D'],
  ['竹笋生','たけのこしょうず','Bamboo shoots come up','若竹','wakatake','#5DAC81'],
  ['蚕起食桑','かいこおきてくわをはむ','Silkworms feast on mulberry','桑染','kuwazome','#64363C'],
  ['紅花栄','べにばなさかう','Safflowers flourish','紅','kurenai','#CB1B45'],
  ['麦秋至','むぎのときいたる','Wheat ripens','刈安','kariyasu','#E9CD4C'],
  ['螳螂生','かまきりしょうず','Praying mantises hatch','鶸','hiwa','#BEC23F'],
  ['腐草為蛍','くされたるくさほたるとなる','Rotting grass becomes fireflies','鉄紺','tetsukon','#261E47'],
  ['梅子黄','うめのみきばむ','Plums turn yellow','梅染','umezome','#E9A368'],
  ['乃東枯','なつかれくさかるる','Self-heal withers','利休茶','rikyūcha','#897D55'],
  ['菖蒲華','あやめはなさく','Irises bloom','菖蒲','ayame','#6F3381'],
  ['半夏生','はんげしょうず','Crow-dipper sprouts','青磁','seiji','#69B0AC'],
  ['温風至','あつかぜいたる','Warm winds blow','洗朱','araishu','#FB966E'],
  ['蓮始開','はすはじめてひらく','Lotuses begin to open','退紅','taikō','#F8C3CD'],
  ['鷹乃学習','たかすなわちわざをなす','Young hawks learn to fly','鳶','tobi','#724832'],
  ['桐始結花','きりはじめてはなをむすぶ','Paulownia sets next year’s buds','楝','ōchi','#9B90C2'],
  ['土潤溽暑','つちうるおうてむしあつし','Damp earth, heavy heat','青鈍','aonibi','#535953'],
  ['大雨時行','たいうときどきにふる','Great rains, now and then','藍鼠','ainezumi','#566C73'],
  ['涼風至','すづかぜいたる','Cool winds begin','白群','byakugun','#78C2C4'],
  ['寒蝉鳴','ひぐらしなく','Evening cicadas sing','曙','akebono','#F19483'],
  ['蒙霧升降','ふかききりまとう','Thick fog wraps the land','銀鼠','ginnezumi','#91989F'],
  ['綿柎開','わたのはなしべひらく','Cotton bolls open','鳥の子','torinoko','#DAC9A6'],
  ['天地始粛','てんちはじめてさむし','The heat at last subsides','水','mizu','#81C7D4'],
  ['禾乃登','こくものすなわちみのる','Rice ripens','黄朽葉','kikuchiba','#D9AB42'],
  ['草露白','くさのつゆしろし','Dew shines white on the grass','裏柳','urayanagi','#B5CAA0'],
  ['鶺鴒鳴','せきれいなく','Wagtails sing','利休鼠','rikyūnezumi','#707C74'],
  ['玄鳥去','つばめさる','Swallows leave','褐','kachi','#08192D'],
  ['雷乃収声','かみなりすなわちこえをおさむ','Thunder falls silent','藤鼠','fujinezumi','#6E75A4'],
  ['蟄虫坏戸','むしかくれてとをふさぐ','Insects seal their burrows','檳榔子染','binrōjizome','#3A3226'],
  ['水始涸','みずはじめてかる','The fields are drained','白茶','shiracha','#BC9F77'],
  ['鴻雁来','こうがんきたる','Wild geese return','縹','hanada','#006284'],
  ['菊花開','きくのはなひらく','Chrysanthemums bloom','鬱金','ukon','#EFBB24'],
  ['蟋蟀在戸','きりぎりすとにあり','Crickets chirp at the door','媚茶','kobicha','#876633'],
  ['霜始降','しもはじめてふる','First frost','白練','shironeri','#FCFAF2'],
  ['霎時施','こさめときどきふる','Light rain, now and then','錆浅葱','sabiasagi','#6699A1'],
  ['楓蔦黄','もみじつたきばむ','Maples and ivy turn','紅樺','benikaba','#B54434'],
  ['山茶始開','つばきはじめてひらく','Camellias begin to bloom','韓紅花','karakurenai','#D0104C'],
  ['地始凍','ちはじめてこおる','The land begins to freeze','錆鉄御納戸','sabitetsu-onando','#405B55'],
  ['金盞香','きんせんかさく','Daffodils bloom','浅黄','usuki','#FAD689'],
  ['虹蔵不見','にじかくれてみえず','Rainbows hide','灰','hai','#828282'],
  ['朔風払葉','きたかぜこのはをはらう','North wind strips the leaves','赤朽葉','akakuchiba','#C78550'],
  ['橘始黄','たちばなはじめてきばむ','Tachibana citrus turns yellow','山吹','yamabuki','#FFB11B'],
  ['閉塞成冬','そらさむくふゆとなる','Cold skies, winter sets in','紺桔梗','konkikyō','#211E55'],
  ['熊蟄穴','くまあなにこもる','Bears go to their dens','黒鳶','kurotobi','#554236'],
  ['鱖魚群','さけのうおむらがる','Salmon crowd upstream','珊瑚朱','sangoshu','#F17C67'],
  ['乃東生','なつかれくさしょうず','Self-heal sprouts','千歳緑','chitosemidori','#36563C'],
  ['麋角解','おおしかのつのおつる','Deer shed their antlers','砥粉','tonoko','#D7B98E'],
  ['雪下出麦','ゆきわたりてむぎいづる','Wheat sprouts under snow','白緑','byakuroku','#A8D8B9'],
  ['芹乃栄','せりすなわちさかう','Water parsley flourishes','常磐','tokiwa','#1B813E'],
  ['水泉動','しみずあたたかをふくむ','Frozen springs begin to stir','浅葱','asagi','#33A6B8'],
  ['雉始雊','きじはじめてなく','Pheasants begin to call','青碧','seiheki','#268785'],
  ['款冬華','ふきのはなさく','Butterbur buds','柳茶','yanagicha','#939650'],
  ['水沢腹堅','さわみずこおりつめる','Ice thickens on the streams','深川鼠','fukagawa-nezumi','#77969A'],
  ['鶏始乳','にわとりはじめてとやにつく','Hens begin to lay','玉子','tamago','#F9BF45'],
];
const SEKKI = ['立春','雨水','啓蟄','春分','清明','穀雨','立夏','小満','芒種','夏至','小暑','大暑','立秋','処暑','白露','秋分','寒露','霜降','立冬','小雪','大雪','冬至','小寒','大寒'];
const PART = ['初候','次候','末候'];
const D2R = Math.PI / 180;
const norm = a => ((a % 360) + 360) % 360;
const jd = d => d.getTime() / 86400000 + 2440587.5;
function sunLon(d) {                                   // apparent ecliptic longitude, degrees (Meeus, ~0.01°)
  const T = (jd(d) - 2451545) / 36525;
  const L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
  const M = (357.52911 + 35999.05029 * T - 0.0001537 * T * T) * D2R;
  const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M) + (0.019993 - 0.000101 * T) * Math.sin(2 * M) + 0.000289 * Math.sin(3 * M);
  const om = (125.04 - 1934.136 * T) * D2R;
  return norm(L0 + C - 0.00569 - 0.00478 * Math.sin(om));
}
const koIndex = d => Math.floor(norm(sunLon(d) - 315) / 5);
function crossing(target, near) {
  let t = near.getTime();
  for (let k = 0; k < 8; k++) { const diff = norm(target - sunLon(new Date(t)) + 180) - 180; t += diff / 0.98565 * 86400000; }
  return new Date(t);
}
function koSpan(d) {
  const k = koIndex(d), lon = 315 + 5 * k, back = norm(sunLon(d) - lon);
  const start = crossing(lon, new Date(d.getTime() - back / 0.98565 * 86400000));
  const end = crossing(lon + 5, new Date(start.getTime() + 5.1 * 86400000));
  return { k, start, end };
}

// ---- colour ---------------------------------------------------------------
const hex2rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const hex = c => '#' + c.map(v => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')).join('');
const lin = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
function oklab(c) {                                    // [L, chroma] of an sRGB colour
  const r = lin(c[0]), g = lin(c[1]), b = lin(c[2]);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s;
  return [L, Math.hypot(A, B), A, B];
}
const PAPER = [242, 238, 229], INK = [34, 33, 31];     // Kō's washi and sumi
function solve(path, L) {                              // where along a dark-to-light path the lightness is L
  let lo = 0, hi = 1;
  for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; if (oklab(path(m))[0] < L) lo = m; else hi = m; }
  return (lo + hi) / 2;
}
const LI = oklab(INK)[0], LP = oklab(PAPER)[0];
// A source lightness 0..1 → [u, t]: u is the lightness it should have between ink and paper (darks are held
// down a little so text keeps its contrast), t is how much paper to mix into ink to get there.
function place(L, text) {
  let u = Math.pow(Math.max(0, Math.min(1, L)), 1.2);
  // text is pushed away from the middle: dark text toward ink, light text toward paper
  if (text) u = u < 0.5 ? 0.5 * Math.pow(2 * u, 1.45) : 1 - 0.5 * Math.pow(2 * (1 - u), 1.45);
  return [u, solve(t => mix(INK, PAPER, t), LI + (LP - LI) * u)];
}
function palette(d, eink) {
  const k = koIndex(d), [kanji, kana, en, cname, croma, chex] = KO[k];
  const paper = eink ? [255, 255, 255] : PAPER, ink = eink ? [0, 0, 0] : INK;
  const accent = eink ? [0, 0, 0] : hex2rgb(chex);
  const La = oklab(accent)[0], Li = oklab(ink)[0], Lp = oklab(paper)[0];
  const tA = Math.max(0.05, Math.min(0.95, (La - Li) / (Lp - Li)));
  // the accent at eleven evenly spaced lightnesses, from ink through the colour itself to paper
  const path = t => eink ? mix(ink, paper, t) : t <= tA ? mix(ink, accent, t / tA) : mix(accent, paper, (t - tA) / (1 - tA));
  const ramp = Array.from({ length: 11 }, (_, i) => path(solve(path, Li + (Lp - Li) * i / 10)));
  return {
    k, kanji, kana, en, cname, croma, chex, sekki: SEKKI[Math.floor(k / 3)], part: PART[k % 3], eink: !!eink,
    paper: hex(paper), ink: hex(ink), accent: hex(accent), onAccent: hex(La > 0.62 ? ink : paper),
    paper2: hex(eink ? paper : mix(paper, [255, 255, 255], 0.45)), rule: hex(mix(ink, paper, 0.72)),
    ramp: ramp.map(hex), accentLight: La > 0.62,
    li: Li, dl: Lp - Li, pa: oklab(paper)[2], pb: oklab(paper)[3],
  };
}
return { KO, SEKKI, PART, sunLon, koIndex, koSpan, palette, place, oklab, hex2rgb, mix, hex };
})();
