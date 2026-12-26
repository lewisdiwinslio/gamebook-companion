/* Dave Morris, The Eye of the Dragon (Golden Dragon 4, 1985). Sections 1 to 310. Game mechanics only: no text from the book
   is reproduced here; read each section in your copy. Step types are run by gdg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const PG={"1": 11, "2": 12, "3": 12, "4": 12, "5": 12, "6": 13, "7": 13, "8": 13, "9": 13, "10": 13, "11": 14, "12": 14, "13": 15, "14": 15, "15": 15, "16": 16, "17": 16, "18": 16, "19": 16, "20": 16, "21": 17, "22": 17, "23": 17, "24": 17, "25": 18, "26": 18, "27": 18, "28": 19, "29": 19, "30": 19, "31": 19, "32": 20, "33": 20, "34": 20, "35": 20, "36": 20, "37": 21, "38": 21, "39": 22, "40": 22, "41": 22, "42": 22, "43": 22, "44": 23, "45": 23, "46": 23, "47": 23, "48": 23, "49": 24, "50": 25, "51": 25, "52": 25, "53": 25, "54": 26, "55": 26, "56": 26, "57": 26, "58": 26, "59": 27, "60": 27, "61": 28, "62": 28, "63": 28, "64": 28, "65": 28, "66": 28, "67": 29, "68": 29, "69": 30, "70": 30, "71": 30, "72": 30, "73": 30, "74": 31, "75": 32, "76": 32, "77": 32, "78": 33, "79": 33, "80": 33, "81": 33, "82": 34, "83": 34, "84": 34, "85": 35, "86": 35, "87": 35, "88": 36, "89": 36, "90": 36, "91": 36, "92": 36, "93": 37, "94": 37, "95": 37, "96": 38, "97": 38, "98": 39, "99": 39, "100": 39, "101": 39, "102": 40, "103": 40, "104": 40, "105": 40, "106": 41, "107": 41, "108": 41, "109": 42, "110": 42, "111": 43, "112": 43, "113": 43, "114": 43, "115": 43, "116": 44, "117": 44, "118": 44, "119": 44, "120": 44, "121": 45, "122": 45, "123": 46, "124": 46, "125": 46, "126": 46, "127": 46, "128": 47, "129": 47, "130": 47, "131": 48, "132": 48, "133": 48, "134": 48, "135": 48, "136": 49, "137": 49, "138": 49, "139": 49, "140": 49, "141": 49, "142": 49, "143": 50, "144": 50, "145": 51, "146": 51, "147": 51, "148": 51, "149": 51, "150": 52, "151": 52, "152": 52, "153": 52, "154": 53, "155": 53, "156": 53, "157": 54, "158": 55, "159": 55, "160": 55, "161": 55, "162": 55, "163": 56, "164": 56, "165": 56, "166": 56, "167": 56, "168": 57, "169": 57, "170": 58, "171": 58, "172": 58, "173": 58, "174": 58, "175": 59, "176": 59, "177": 59, "178": 59, "179": 60, "180": 60, "181": 61, "182": 61, "183": 61, "184": 62, "185": 62, "186": 62, "187": 62, "188": 62, "189": 62, "190": 62, "191": 63, "192": 63, "193": 64, "194": 64, "195": 64, "196": 64, "197": 64, "198": 65, "199": 65, "200": 66, "201": 66, "202": 66, "203": 66, "204": 66, "205": 68, "206": 68, "207": 68, "208": 68, "209": 68, "210": 69, "211": 69, "212": 69, "213": 69, "214": 70, "215": 70, "216": 70, "217": 71, "218": 71, "219": 71, "220": 72, "221": 72, "222": 72, "223": 72, "224": 73, "225": 73, "226": 73, "227": 73, "228": 74, "229": 75, "230": 75, "231": 75, "232": 76, "233": 76, "234": 76, "235": 76, "236": 77, "237": 77, "238": 77, "239": 77, "240": 77, "241": 79, "242": 79, "243": 79, "244": 79, "245": 79, "246": 79, "247": 80, "248": 80, "249": 80, "250": 80, "251": 80, "252": 80, "253": 81, "254": 82, "255": 82, "256": 82, "257": 82, "258": 82, "259": 83, "260": 83, "261": 83, "262": 83, "263": 83, "264": 84, "265": 84, "266": 85, "267": 85, "268": 85, "269": 85, "270": 85, "271": 86, "272": 86, "273": 86, "274": 86, "275": 86, "276": 87, "277": 88, "278": 88, "279": 88, "280": 88, "281": 88, "282": 88, "283": 89, "284": 89, "285": 89, "286": 89, "287": 89, "288": 90, "289": 91, "290": 91, "291": 91, "292": 91, "293": 91, "294": 91, "295": 92, "296": 92, "297": 92, "298": 92, "299": 92, "300": 93, "301": 94, "302": 94, "303": 94, "304": 94, "305": 94, "306": 95, "307": 95, "308": 95, "309": 95, "310": 95};
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const vig = (n, why) => ({t:'vig', n, why}), full = why => ({t:'vig', full:true, why});
const stat = (k, n, why) => ({t:'vig', k, n, why}), restore = (k, why) => ({t:'vig', k, full:true, why});
const normal = (k, n) => ({t:'normal', k, n});
const gold = (n, why) => ({t:'gold', n, why});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const has = (it, y, n) => iff('has:' + it, y, n);
const roll = (q, n, rows, o) => Object.assign({t:'roll', q, n, tbl:(rows||[]).map(r => [r[0], r[1], A(r[2])])}, o||{});
const agi = (q, y, n) => ({t:'test', k:'agi', q, y:A(y), n:A(n)}), psi = (q, y, n) => ({t:'test', k:'psi', q, y:A(y), n:A(n)});
/* a fight: foes [[name, VIGOR]...], rows [[lo, hi, {you:n}|{foe:n}|{go:sec}]...] */
const fight = (foes, rows, o) => { const f = Object.assign({t:'fight', foes:foes.map(([n, v]) => ({n, vig:v})), rows}, o||{}); for(const k of ['win','lose']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee) f.flee = Object.assign({}, f.flee, {to:String(f.flee.to)}); return f; };
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const die = x => ({t:'die', x});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const DEATH = x => [die(x)];
const yu = n => ({you:n}), fo = n => ({foe:n});
const unflag = k => ({t:'unflag', k});
const take = (q, max, o) => ({t:'take', q, max, o});
/* spells */
const BT = 'Burning Tiger', BF = 'Befuddle', GW = 'Gust of Wind', ESP = 'ESP', MS = 'Mind Shield', MI = 'Mirage', DS = 'The Deadly Swarm', SE = 'Seance', DM = 'Dagger of the Mind', IV = 'Invulnerability', DO = 'Dodge', HE = 'Healing';
const cast = s => fn('cast', {s});
const sp = (label, s, n, more) => [label, [cast(s), ...A(n)], ['spell:' + s].concat(more || [])];
const nos = (...s) => s.map(x => '!spell:' + x);
const agi3 = (q, y, n) => ({t:'test', k:'agi', q, dice:3, y:A(y), n:A(n)});
const KAPPA = [[2, 5, yu(3)], [6, 12, fo(3)]];
const FLASK = 'hipflask of fresh water', ORB = 'Orb of Illumination', TICKET = 'ivory Arena ticket', WRIST = 'Wristband of Fire', REINS = 'set of black leather reins', JAR = 'unidentified potion in an alabaster jar', FORK = 'tuning fork', FIG = 'silver figurine with pearl eyes', HARP = 'jewelled harp', WIND = 'Potion of Wind Walking', GAUNT = 'Mantiss\u2019s gauntlet', APPLE = 'golden apple', VINEGAR = 'bottle of vinegar', GLOVE = 'Glove of Unerring Dexterity';

def(1, ch('Four armed guards in Academy livery: ‘Come with us.’', ['Go with them', 31], ['Decline: you will find Master Giru yourself', 227], ['Draw your sword and attack', 53]));
def(2, has(TICKET, [to(178)], [to(203)]));
def(3, fight([['The Kraken', 18]], [[2, 3, {go:'125'}], [4, 6, {youDice:2, what:'several blows: roll two dice and lose that many VIGOR'}], [7, 12, fo(3)]], {from:'kraken', win:271}));
def(4, iff('agi<4', [to(143)], [to(52)]));
def(5, fight([['First Kappa', 9], ['Second Kappa', 12]], [[2, 4, yu(6)], [5, 7, yu(3)], [8, 12, fo(3)]], {winAt:'one', carry:'kap5', win:239}));
def(6, ch('Chu looks up smugly.', ['Point out the shell you have your eye on', 286], sp('Cheat with a Mirage spell', MI, 261)));
def(7, ch('What will you use against Nuckelavee?', ['The flask of fresh water', 22, 'has:' + FLASK], ['The Wristband of Fire', 9, 'has:' + WRIST], ['The black leather reins', 70, 'has:' + REINS], ['Draw your sword and fight', 50]));
def(8, fight([['First Kappa', 12], ['Second Kappa', 12]], [[2, 5, yu(3)], [6, 12, fo(3)]], {from:'kap309', win:44}));
def(9, drop(WRIST), to(50));
def(10, to(44));
def(11, fight([['First Lich Knight', 15], ['Second Lich Knight', 15]], [[2, 6, yu(3)], [7, 12, fo(3)]], {from:'lich', win:142}));
def(12, to(2));
def(13, DEATH('You died centuries ago; this is only a Seance.'));
def(14, ch('Attack the Blood Fiend with a powerful enchantment.', sp('Burning Tiger', BT, 191), sp('The Deadly Swarm', DS, 98), sp('Befuddle', BF, 174), ['You have cast all of these', 92, nos(BT, DS, BF)]));
def(15, fn('fof'));
def(16, ch('The harp will not give the note.', ['Try the silver figurine', 246, 'has:' + FIG], ['Try the tuning fork', 81, 'has:' + FORK], ['Try the unidentified potion', 65, 'has:' + JAR], ['Continue on your way', 288]));
def(17, ch('A Dungeon Devil rushes at you.', ['Meet it with drawn sword', 43], ['Cast a spell', 26]));
def(18, ch('Hidden in the bamboo.', ['Struggle through to the main building', 36], ['Back out to the plaza', 274]));
def(19, to(259));
def(20, ch('The Consul\u2019s Palace lies across 100 metres of water.', ['Walk south along the shore for a boat', 72], ['Stay and think of another way across', 179]));
def(21, ch('Cast a spell.', sp('ESP', ESP, 200), sp('Gust of Wind', GW, 112)));
def(22, unflag('nomagic'), drop(FLASK), item('empty hipflask'), to(183));
def(23, DEATH('Mantiss seals you in for a slow death by starvation.'));
def(24, ch('The Kraken rears up.', ['Cast a spell', 129], ['Fight', 110]));
def(25, drop(WIND), to(156));
def(26, ch('Which spell?', sp('Gust of Wind', GW, 292), sp('The Deadly Swarm', DS, 245), ['You have cast both', 43, nos(GW, DS)]));
def(27, ch('Unless you shield your mind you may go mad.', sp('Cast Mind Shield', MS, 19), ['Turn back and find the way out', 47], ['Press on regardless', 287]));
def(28, to(210));
def(29, to(48));
def(30, to(308));
def(31, vig(-3, 'the Sergeant\u2019s sword'), to(53));
def(32, ch('The ghost warns you to go back.', ['Go back downstairs', 88], ['Open the door', 132], ['Continue along the passage', 171]));
def(33, ch('The Kappa charge.', sp('Burning Tiger', BT, 10), sp('The Deadly Swarm', DS, 64), ['You have used both', 309, nos(BT, DS)]));
def(34, ch('The Kappa leader\u2019s hypnosis.', ['Use the bottle of vinegar', 289, 'has:' + VINEGAR], sp('Rely on your Mind Shield', MS, 78), ['You have neither', 263, ['!has:' + VINEGAR, '!spell:' + MS]]));
def(35, has(APPLE, [to(68)], [to(55)]));
def(36, ch('The Temple of Swords: the armored idol of the warrior-god.', ['Leave and return to the plaza', 274], ['Place an offering before the idol', 295], ['Light the braziers', 106]));
def(37, agi('The roof caves in', 90, 181));
def(38, to(103));
def(39, fight([['Kappa', 12]], KAPPA, {win:59}));
def(40, to(240));
def(41, ch('The forecourt of the Citadel.', ['Brave the Citadel', 102], ['Take the path down to the western shore', 20]));
def(42, ch('Which game?', ['Mix-Up', 235], ['Finger of Fate', 15], ['Jacks', 77]));
def(43, fight([['Dungeon Devil', 9]], [[2, 6, yu(3)], [7, 12, fo(3)]], {carry:'devil', flee:{to:153}, win:119}));
def(44, to(128));
def(45, ch('Which spell?', sp('Burning Tiger', BT, 157), sp('The Deadly Swarm', DS, 139)));
def(46, to(220));
def(47, vig(-1, 'the harrowing dark'), to(171));
def(48, ch('A Kappa comes straight towards you.', ['Dodge through the gateway of the Temple of Swords', 18], ['Wait and attack it', 268]));
def(49, fight([['Flying Reptile', 12]], [[2, 5, yu(3)], [6, 12, fo(3)]], {win:240}));
def(50, fight([['Nuckelavee', 21]], [[2, 8, yu(4)], [9, 12, fo(3)]], {win:183}));
def(51, has(JAR, [to(137)], [to(93)]));
def(52, has(WIND, [to(111)], [to(134)]));
def(53, fight([['Sergeant', 12], ['First Warrior', 9], ['Second Warrior', 9], ['Third Warrior', 9]], [[2, 2, yu(12)], [3, 4, yu(9)], [5, 6, yu(6)], [7, 7, yu(3)], [8, 12, fo(3)]], {winAt:'one', carry:'guards', win:196}));
def(54, to(192));
def(55, die('The Kappa will take the Eye of the Dragon: your mission ends in failure.'));
def(56, item(TICKET), to(208));
def(57, stat('psi', -1, 'the spider\u2019s spell'), to(288));
def(58, ch('The gate slams on the Kappa.', ['Attack them', 39], ['Escape', 116]));
def(59, ch('The chute rushes you down at breakneck speed.', ['Brace yourself for the impact', 189], ['Protect yourself with a spell', 214]));
def(60, ch('Sentinel Crabs: too many to fight.', ['South, to the Avenue of Sphinxes', 158], ['East along the alley to the plaza', 85]));
def(61, ch('The statue comes to life.', ['Fight it', 260], ['Turn and run', 223]));
def(62, ch('Use your Seance spell: whose ghost?', sp('One of the warriors who met you at the gates', SE, 264), sp('The man whose remains lie at your feet', SE, 89), ['You have already cast it', 242, nos(SE)]));
def(63, iff('f:gauntlet', [to(121)], [to(161)]));
def(64, vig(-6, 'the Kappa scimitars'), to(309));
def(65, drop(JAR), has(FORK, [to(81)], [to(288)]));
def(66, agi3('The Flying Reptile dives: three dice', 206, 290));
def(67, psi('The spider\u2019s magic', 57, 80));
def(68, note('As a golden eagle you fly to the summit of the Vault of Heroes; the three Kappa Warriors attack you one at a time.'),
  fight([['First Kappa Warrior', 15]], [[2, 6, yu(3)], [7, 12, fo(3)]]), fight([['Second Kappa Warrior', 15]], [[2, 6, yu(3)], [7, 12, fo(3)]]), fight([['Third Kappa Warrior', 15]], [[2, 6, yu(3)], [7, 12, fo(3)]], {win:34}));
def(69, item('shield'), note('The shield: whenever you are hit, roll one die; a 6 and you take no wound that round.'), to(274));
def(70, vig(-4, 'Nuckelavee\u2019s hoof'), ch('You hold the reins.', ['Draw your sword', 50], ['Use the Wristband of Fire', 9, 'has:' + WRIST], ['Use the flask of fresh water', 97, 'has:' + FLASK]));
def(71, ch('Mantiss\u2019s treasure chamber.', ['Two handfuls of gold coins', 123], ['An electrum locket', 23], ['A silver figurine with seed pearls for eyes', 250]));
def(72, ch('A rowing boat with no oars.', ['Step in and cast off', 109], ['Back to the shore to think again', 148]));
def(73, ch('The statue turns on you.', ['Retreat before it', 83], sp('Cast Burning Tiger', BT, 140)));
def(74, to(131));
def(75, ch('The Sergeant tries to speak.', ['Catch his dying words', 29], ['Continue into the city', 48]));
def(76, ch('Your sword is stuck to the magnetic plate.', sp('Call on your Burning Tiger', BT, 30), ['Use the Wristband of Fire', 269, 'has:' + WRIST], ['Abandon your sword', 160]));
def(77, fn('jacks'));
def(78, to(154));
def(79, ch('The mynah is about to fly off with your Orb: use a spell.', sp('Befuddle', BF, 296), sp('Dagger of the Mind', DM, 186), ['You have neither spell left: let the Orb go', 241, nos(BF, DM)]));
def(80, DEATH('Changed into a beetle, you are the spider\u2019s catch.'));
def(81, ch('‘Did you steal it from him? Perhaps you slew him?’', ['Say you killed Mantiss', 145], ['Say he gave you the tuning fork', 63]));
def(82, fn('ink'), to(107));
def(83, ch('Where will you run?', ['Out into the street', 223], ['Back into the mansion', 4]));
def(84, ch('Three Gloomviles in a pentacle.', ['Join the game', 193], ['Snuff out the candles', 297], ['Cross to the far door', 163]));
def(85, to(108));
def(86, DEATH('The Eye drains you out of existence.'));
def(87, fn('swim'), to(156));
def(88, ch('The entrance hall.', ['Try the double doors', 256], ['Go down to the cellar', 211], ['Leave', 299]));
def(89, fn('fright'));
def(90, ch('A robed figure inside the crystal.', ['Try to free him', 201], ['Hurry back down', 241]));
def(91, ch('The armored idol rises.', ['Run back to the plaza', 274], ['Fight with your sword', 270], ['Fight with sorcery', 45, 'spell:' + BT + '|spell:' + DS]));
def(92, fight([['Blood Fiend', 12]], [[2, 8, yu(3)], [9, 12, fo(2)]], {weapon:'your bare hands', win:76}));
def(93, to(20));
def(94, agi3('The Flying Reptile snaps at you: three dice', 249, 136));
def(95, ch('Which spell?', sp('The Deadly Swarm', DS, 185), sp('Mirage', MI, 169), ['You have neither: use your sword', 74, nos(DS, MI)]));
def(96, ch('A door with a musical glyph.', ['The silver figurine', 246, 'has:' + FIG], ['The jewelled harp', 16, 'has:' + HARP], ['The tuning fork', 81, 'has:' + FORK], ['The unidentified potion', 65, 'has:' + JAR], ['Continue along the corridor', 288]));
def(97, unflag('nomagic'), drop(FLASK), item('empty hipflask'), drop(REINS), to(128));
def(98, to(76));
def(99, ch('Two doors off the landing.', ['The charred door set with jet', 84], ['The plain oak door', 238]));
def(100, to(220));
def(101, vig(-4, 'the rats'), to(168));
def(102, has(ORB, [to(225)], [to(20)]));
def(103, drop(ORB), ch('The mynah has your Orb!', ['Pursue it', 79], ['Manage without the Orb', 241]));
def(104, to(276));
def(105, fight([['Lord Mantiss', 15]], [[2, 2, {die:'His sword-thrust finds your heart.'}], [3, 7, yu(3)], [8, 12, fo(3)]], {flee:{to:221}, win:122}));
def(106, ch('A grating slides up to reveal a passage.', ['Return to the plaza', 274], ['Explore the passage', 91]));
def(107, to(299));
def(108, ch('A beggar holds out his palm.', ['Give him a Gold Piece', [gold(-1), to(130)], 'gold>=1'], ['Give him two Gold Pieces', [gold(-2), to(217)], 'gold>=2'], ['Pass on up the path', 41]));
def(109, ch('A Mermaid pulls your boat out to sea.', ['Draw your sword', 74], ['Cast a spell', 95]));
def(110, fight([['The Kraken', 18]], [[2, 3, {go:'125'}], [4, 6, {youDice:2, what:'several blows: roll two dice and lose that many VIGOR'}], [7, 12, fo(3)]], {carry:'kraken', flee:{to:3, how:'free', label:'Dive into the narrow tunnel'}, win:271}));
def(111, drop(WIND), to(120));
def(112, to(218));
def(113, drop(WRIST), to(76));
def(114, die('Without light you cannot search the Palace: the first mission you have ever failed.'));
def(115, to(41));
def(116, ch('The frictionless chute.', ['Brace yourself for the impact', 189], ['Take measures with a spell', 214]));
def(117, DEATH('The statue strangles you.'));
def(118, item(TICKET), to(208));
def(119, item('stony spine'), to(152));
def(120, ch('The sphinxes ask your quest.', ['Answer truthfully', 205], ['Invent a different story', 255]));
def(121, to(145));
def(122, item(GAUNT, FORK), ch('Mantiss\u2019s glowing gauntlet.', ['Wear it', 236], ['Pack it away and go down', 241]));
def(123, DEATH('Mantiss seals you in for your greed.'));
def(124, ch('The chute.', ['Protect yourself with a spell', 214], ['Brace yourself for the impact', 189]));
def(125, DEATH('The Kraken crushes you.'));
def(126, fight([['Sergeant', 12], ['First Warrior', 9], ['Second Warrior', 9], ['Third Warrior', 9]], [[2, 3, yu(3)], [4, 12, fo(3)]], {from:'guards', win:305}));
def(127, DEATH('The Blood Fiend severs your hand.'));
def(128, has(ORB, [to(62)], [to(114)]));
def(129, ch('Which spell?', sp('The Deadly Swarm', DS, 298), sp('Mirage', MI, 150), ['Use neither', 110]));
def(130, to(41));
def(131, to(87));
def(132, ch('A hall drowned in darkness; a shell bowl beyond.', ['Descend into the dark', 27], ['Carry on along the passage', 247]));
def(133, to(54));
def(134, die('Trapped beyond the pit, you can only wait for a Kappa patrol.'));
def(135, ch('A pit spanned by one narrow plank.', ['Chance the plank (AGILITY 4 or more)', 17, 'agi>=4'], ['Return to the entrance hall', 152]));
def(136, vig(-7, 'the Flying Reptile'), to(66));
def(137, drop(JAR), item(REINS), to(93));
def(138, roll('Thrust the pegleg into its jaws: one die', 1, [[1, 3, 127], [4, 7, 251]], {plus:'has:' + GLOVE}));
def(139, to(270));
def(140, to(28));
def(141, ch('Two Kappa, one with a steel sceptre.', ['Cast a spell', 302], ['Fight', 229], ['Dive into the chute', 116]));
def(142, to(128));
def(143, agi('A desperate leap for the edge', 52, DEATH('You fall on to the iron spikes.')));
def(144, ch('Two Kappa before the Pantechnicon.', ['Edge round and head south along the Avenue of Sphinxes', 304], ['Wait until they move on', 170]));
def(145, ch('Chu\u2019s spider\u2019s eyes begin to shine.', ['Hit it with your sword', 188], ['Run for the door', 67]));
def(146, DEATH('The pillar crushes you.'));
def(147, to(54));
def(148, ch('Another way across?', ['A Seance spell', 281, 'spell:' + SE], ['A Potion of Wind Walking', 25, 'has:' + WIND], ['Go to the boat and cast off', 109]));
def(149, fn('snap'), ch('The block is unscratched.', sp('Cast Burning Tiger', BT, 104), ['Return to the ground floor', 241]));
def(150, roll('Which does the Kraken attack? One die', 1, [[1, 3, 107], [4, 6, 110]]));
def(151, flag('nomagic'), note('Nuckelavee\u2019s presence neutralizes your spells.'), vig(-4, 'Nuckelavee\u2019s hoof'), ch('Nuckelavee.', ['Attack with your sword', 50], ['Try one of your items', 7]));
def(152, to(73));
def(153, fight([['Dungeon Devil', 9]], [[2, 7, yu(3)], [8, 12, fo(3)]], {from:'devil', check:{n:1, k:'agi', q:'Keep your footing on the plank: one die, your AGILITY or less', fail:'You fall into the pit on to the iron spikes.'}, win:222}));
def(154, ch('Three frequencies remain.', ['The highest frequency', 248], ['The intermediate frequency', 86], ['The lowest frequency', 175]));
def(155, drop(WIND), item('sheet of silky white fabric'), to(88));
def(158, DEATH('The Sentinel Crabs swarm over you.'));
def(159, item('quill pen'), to(208));
def(160, fn('abandon'), to(219));
def(161, ch('Chu offers a wager on his shell trick.', ['Accept: stake one of your items', [fn('wager'), to(6)], 'canWager'], ['Leave the room', 288]));
def(162, ch('Your boots leave a trail of blood.', ['Wash them with a liquid you carry', [fn('wash'), to(308)], 'hasLiquid'], ['Do not bother', 252]));
def(163, ch('‘Just come to the edge for one game.’', ['Play', 42], ['Be on your way', 208]));
def(164, agi('Throw yourself aside', 166, 146));
def(165, fn('loseGold'), to(144));
def(166, to(241));
def(167, drop(VINEGAR), ch('The vinegar does nothing.', ['Go downstairs', 241], ['Use the jewelled harp', 195, 'has:' + HARP], sp('Cast Burning Tiger', BT, 104), ['Strike it with your sword', 149]));
def(168, ch('A floating yellow hand beckons you to a bronze door.', ['Open the door', 228], sp('Use ESP first', ESP, 194)));
def(169, to(131));
def(170, to(192));
def(171, item(WIND, JAR), to(88));
def(172, fight([['Blood Fiend', 12]], [[2, 8, yu(3)], [9, 12, fo(3)]], {weapon:'the stony spine', win:76}));
def(173, to(49));
def(174, to(76));
def(175, to(310));
def(156, fight([['First Lich Knight', 15], ['Second Lich Knight', 15]], [[2, 4, yu(6)], [5, 8, yu(3)], [9, 12, fo(3)]], {winAt:'one', carry:'lich', win:11}));
def(157, ch('The tiger and the idol battle.', ['Wait for the outcome', 224], ['Return to the plaza', 274]));
def(176, to(162));
def(177, roll('The fall: two dice from your VIGOR', 2, [], {hurt:1, why:'the fall'}), stat('agi', -1, 'a sprained ankle'), to(241));
def(178, to(240));
def(179, ch('What plan will you try?', ['Drink a Potion of Wind Walking', 25, 'has:' + WIND], ['Play the jewelled harp', 204, 'has:' + HARP], ['Cast a Seance spell', 281, 'spell:' + SE], ['Go looking for a boat', 72]));
def(180, to(34));
def(181, vig(-4, 'the stone beam'), ch('A pillar topples towards you.', ['Roll out of the way', 164], sp('Cast Gust of Wind', GW, 275), sp('Cast Invulnerability', IV, 215)));
def(182, fight([['Sergeant', 12], ['First Warrior', 9], ['Second Warrior', 9], ['Third Warrior', 9]], [[2, 3, yu(6)], [4, 5, yu(3)], [6, 12, fo(3)]], {from:'guards', carry:'guards', winAt:'one', win:126}));
def(183, unflag('nomagic'), to(109));
def(184, to(39));
def(185, to(131));
def(186, to(306));
def(187, DEATH('Your mind takes refuge in madness.'));
def(188, ch('Your black sword is drawn.', ['Swing it at the old man', 213], ['Swing it at the spider', 199]));
def(189, roll('The impact: two dice from your VIGOR', 2, [], {hurt:1, why:'the impact'}), to(38));
def(190, to(49));
def(191, to(76));
def(192, ch('A jewelled harp behind glass.', ['Cast a spell', 293], ['Try to break the glass', 265], ['Turn away without it', 141]));
def(193, DEATH('The Gloomviles strangle you.'));
def(194, to(228));
def(195, to(276));
def(196, fight([['Sergeant', 12], ['First Warrior', 9], ['Second Warrior', 9], ['Third Warrior', 9]], [[2, 3, yu(9)], [4, 5, yu(6)], [6, 6, yu(3)], [7, 12, fo(3)]], {from:'guards', carry:'guards', winAt:'one', win:182}));
def(197, to(122));
def(198, to(180));
def(199, item('ship in a bottle', WIND, WRIST), note('The Potion of Wind Walking is in a wooden flask.'), to(288));
def(200, to(218));
def(201, ch('How will you free him?', ['Swing your sword at the crystal', 149], sp('Summon a Burning Tiger to melt it', BT, 104), ['Use one of your items', 233]));
def(202, item(HARP), to(141));
def(203, ch('A Flying Reptile wheels round to attack.', ['Run', 94], ['Stand your ground and prepare a spell', 283]));
def(204, ch('Nuckelavee rises from the sea!', ['Cast a spell', 151], ['Use an item', 7], ['Attack it with your sword', 50]));
def(205, ch('‘Return the way you came and enter the Amber Pantechnicon.’', ['Return northwards', 147], ['Continue south', 210]));
def(206, vig(-1, 'the Flying Reptile\u2019s wing'), to(40));
def(207, ch('The Sergeant is dying.', ['Bend down to hear him', 29], ['Leave him and go on', 48]));
def(208, ch('A skeleton across the passage, by a door with a black lintel.', sp('Use Seance to contact its ghost', SE, 32), ['Open the door', 132], ['Step over it and go on', 171]));
def(209, to(24));
def(210, to(12));
def(211, ch('A bronze chest studded with green gems in the flooded cellar.', ['Wade across to it', 209], ['Back to the entrance hall', 107]));
def(212, die('You are the Kappa leader\u2019s slave: your mission has failed.'));
def(213, to(67));
def(214, ch('Which spell?', sp('Gust of Wind', GW, 244), sp('Invulnerability', IV, 280), ['You have used both: brace yourself', 189, nos(GW, IV)]));
def(215, DEATH('Buried under the rubble, you are slowly crushed.'));
const SNUFF = 'mother-of-pearl snuffbox', POM = 'pomegranate';
def(216, ch('The white-haired adventurer cowers in the entrance hall.', ['Climb up to the next floor', 99], ['Go through the double doors', 256], ['Explore the cellar', 211]));
def(217, ch('‘Watch out for Nuckelavee!’', ['Give him another Gold Piece for more', [gold(-1), to(115)], 'gold>=1'], ['Carry on up to the Citadel', 41]));
def(218, ch('A dead pirate with a mynah bird and a green wine bottle.', ['Take the bottle', 273], ['Leave it', 243]));
def(219, ch('Time to find the way out.', ['A small door to your left', 51], ['A side passage to your right', 93]));
def(220, to(156));
def(221, ch('Mantiss leaps at you: time for one spell.', sp('Gust of Wind', GW, 197), sp('The Deadly Swarm', DS, 232), sp('Burning Tiger', BT, 266), ['You have cast all of these: stand and fight', 231, nos(GW, DS, BT)]));
def(222, to(152));
def(223, ch('The bronze statue topples the wall.', sp('Cast Burning Tiger', BT, 140), ['You used it earlier', 117, nos(BT)]));
def(224, fight([['Idol', 3]], [[2, 3, yu(12)], [4, 5, yu(9)], [6, 6, yu(6)], [7, 7, yu(3)], [8, 12, fo(3)]], {win:303}));
def(225, ch('A bossed metal door on your left.', ['Stop at the door', 96], ['Walk on', 288]));
def(226, fn('reset'), to(53));
def(227, ch('The warriors close in.', ['Fight them', 53], ['First try a spell', 282]));
def(228, note('Master Giru: the Eye is still in its casket atop the Vault of Heroes, behind his force field.'), to(277));
def(229, agi('Dodge the sceptre\u2019s blast', 184, 278));
def(230, DEATH('Twenty gladiators surround you.'));
def(231, fight([['Lord Mantiss', 15]], [[2, 2, {die:'He pierces your heart.'}], [3, 7, yu(3)], [8, 12, fo(3)]], {win:122}));
def(232, DEATH('The Lord of Insects turns your hornets on you.'));
def(233, ch('What might free him?', ['The jewelled harp', 195, 'has:' + HARP], ['The bottle of vinegar', 167, 'has:' + VINEGAR], sp('Cast Burning Tiger', BT, 104), ['Hack at the block with your sword', 149]));
def(234, ch('The snuffbox shrieks until you shut it.', ['Eat the pomegranate', 13, 'has:' + POM], ['Eat the golden apple', 253, 'has:' + APPLE], ['Leave the cellar', 82]));
def(235, fn('mixup'));
def(236, flag('glove'), drop(GAUNT), item(GLOVE), note('The Glove of Unerring Dexterity: +1 to every combat roll; a double 6 in combat kills your foe outright.'), to(241));
def(237, to(154));
def(238, ch('A steel trap closes on your leg.', sp('Cast Invulnerability', IV, 84), ['Take the wound', [stat('agi', -1, 'the trap'), vig(-2, 'the trap'), to(84)]]));
def(239, fight([['First Kappa', 9], ['Second Kappa', 12]], [[2, 5, yu(3)], [6, 12, fo(3)]], {from:'kap5', flee:{to:304}, win:133}));
def(240, ch('Ligea, demi-goddess of despair, sings.', ['Open the mother-of-pearl snuffbox', 254, 'has:' + SNUFF], sp('Cast Mind Shield', MS, 279), ['Eat the pomegranate', 13, 'has:' + POM], ['You have none of these', DEATH('You give in to Ligea\u2019s song.'), ['!has:' + SNUFF, '!spell:' + MS, '!has:' + POM]]));
def(241, vig(-2, 'a sudden bite'), to(60));
def(242, ch('The Palace corridors.', ['Right, towards the west tower', 168], ['Left, towards the south tower', 101]));
def(243, take('Take what you like', 1, ['pegleg']), ch('The mynah lands on your shoulder.', ['Brush it away and go alone', 144], ['Keep it as a companion', 257]));
def(244, to(38));
def(245, to(43));
def(246, drop(FIG), fight([['Silver Figurine', 12]], [[2, 5, yu(3)], [6, 12, fo(3)]], {flee:{to:288}, win:262}));
def(247, item(WIND, JAR), ch('A Potion of Wind Walking could carry you over the darkness.', ['Use it', 155], ['Go back downstairs', 88]));
def(248, to(86));
def(249, vig(-2, 'the Flying Reptile\u2019s teeth'), to(66));
def(250, item(FIG), to(241));
def(251, drop('pegleg'), to(76));
def(252, ch('A Blood Fiend: your sword is pinned to the roof.', ['Fight it with your bare hands', 92], ['Cast a spell', 14], ['Reach for an item', 285]));
def(253, drop(APPLE), ch('One bite has drained the apple\u2019s magic.', ['Eat the pomegranate', 13, 'has:' + POM], ['Open the snuffbox', 234, 'has:' + SNUFF], ['Ascend to the entrance hall', 82]));
def(254, to(284));
def(255, to(210));
def(256, to(135));
def(257, to(5));
def(258, ch('‘Drop your moneybag, matey.’', ['Do as you are told', 165], ['Cast a spell', 21, 'spell:' + ESP + '|spell:' + GW], ['Draw your sword and turn', 218]));
def(259, item('sheet of silky white fabric'), ch('The fabric is yours.', ['Explore the mansion further', 171], ['Go back downstairs', 88]));
def(260, vig(-4, 'the statue\u2019s fist'), to(223));
def(261, fn('wonShip'), to(288));
def(262, to(288));
const SPINE = 'stony spine', PEG = 'pegleg';
def(263, psi('Resist the Kappa leader\u2019s hypnosis', 237, 212));
def(264, to(168));
def(265, to(141));
def(266, ch('The tiger and Mantiss battle on the stairs.', ['Risk the jump to the floor', 177], ['Wait for the fight to end', 291]));
def(267, ch('The Gloomvile demands an item.', ['Hand one over and play again', [fn('payItem'), to(42)], 'hasSpare'], ['Hurry out through the far door', 208]));
def(268, fight([['Kappa', 12]], KAPPA, {win:274}));
def(269, drop(WRIST), to(308));
def(270, fight([['Idol', 15]], [[2, 3, yu(12)], [4, 5, yu(9)], [6, 6, yu(6)], [7, 7, yu(3)], [8, 12, fo(3)]], {flee:{to:274, hurt:12}, win:303}));
def(271, take('Take what you like from the chest', 3, [APPLE, POM, SNUFF]), ch('The chest\u2019s contents.', ['Open the snuffbox', 234, 'has:' + SNUFF], ['Eat the golden apple', 253, 'has:' + APPLE], ['Eat the pomegranate', 13, 'has:' + POM], ['Return to the entrance hall', 82]));
def(272, to(49));
def(273, item(VINEGAR), ch('Vinegar, not wine.', ['Risk a drink', 294], ['Do not', 243]));
def(274, ch('The open plaza.', ['South across the Bridge of Blue Skulls', 108], ['West into the warren of narrow streets', 258]));
def(275, DEATH('The pillar pulverizes you.'));
def(276, ch('Lord Mantiss\u2019s secret treasure room.', ['Go through the doorway', 71], ['Refuse', 105]));
def(277, iff(['has:ship in a bottle', 'has:sheet of silky white fabric'], [to(198)], [to(35)]));
def(278, vig(-8, 'the sceptre\u2019s bolt'), stat('agi', -1, 'the sceptre\u2019s bolt'), to(39));
def(279, to(284));
def(280, to(38));
def(281, ch('Whose ghost will you summon?', sp('The beggar from the Bridge of Blue Skulls', SE, 100, ['seen:108']), sp('The one-legged pirate', SE, 46, ['seen:218']), ['You know of no one here to summon: look for a boat', 72, ['!seen:108', '!seen:218']]));
def(282, ch('Cast a spell.', sp('Burning Tiger', BT, 207), sp('The Deadly Swarm', DS, 75)));
def(283, ch('Which spell?', sp('Befuddle', BF, 173), sp('Gust of Wind', GW, 190), sp('Mirage', MI, 272), ['You have used all of these: run for it', 94, nos(BF, GW, MI)]));
def(284, vig(-3, 'the spear'), ch('Two Kappa and three Sentinel Crabs.', ['Cast a spell to even the odds', 33], ['Trust to your warrior skills', 309]));
def(285, ch('Which item?', ['The Wristband of Fire', 113, 'has:' + WRIST], ['The pirate\u2019s pegleg', 138, 'has:' + PEG], ['The spine of the Dungeon Devil', 172, 'has:' + SPINE], ['Cast a spell', 14], ['Fight with your bare hands', 92]));
def(286, ch('There is no pearl: you have been cheated.', ['Threaten him with your sword', 188], ['Hand over your stake and go on', [fn('loseWager'), to(288)]]));
def(287, psi('The spectral faces', 301, 187));
def(288, ch('Two archways into the chamber beyond.', ['The archway framed with antlers', 230], ['The archway framed with tusks', 176]));
def(289, drop(VINEGAR), to(154));
def(290, vig(-5, 'the Flying Reptile\u2019s jaws'), to(40));
def(291, fight([['Lord Mantiss', 3]], [[2, 2, {die:'A critical thrust slays you.'}], [3, 7, yu(3)], [8, 12, fo(3)]], {win:122}));
def(292, to(119));
def(293, ch('Which spell?', sp('Dagger of the Mind', DM, 202), sp('Gust of Wind', GW, 307), ['Neither', 141]));
def(294, DEATH('The poisoned vinegar kills you. ‘Shiver me timbers!’'));
def(295, gold(-10, 'your offering'), ch('Nothing happens.', ['Go back to the plaza', 274], ['Try lighting the braziers', 106]));
def(296, to(306));
def(297, ch('An ivory plaque in the pentacle.', ['Pick it up', 56], ['Head for the far door', 208]));
def(298, to(107));
def(299, ch('The statue turns on you.', ['Run from it', 223], sp('Cast Burning Tiger', BT, 140)));
def(300, ch('A bronze statue beside the mansion\u2019s portico.', ['Enter the mansion', 216], ['Investigate the statue', 61], ['Leave along the Avenue of Sphinxes', 120]));
def(301, fn('lose2'), cast(MS), to(19));
def(302, ch('Which spell?', sp('Mirage', MI, 124), sp('Gust of Wind', GW, 58), ['Fight', 229], ['Escape into the chute', 116]));
def(303, ch('A shield of turtle-shell on a stone table.', ['Take it', 69], ['Leave it and return to the plaza', 274]));
def(304, ch('The end of the Avenue of Sphinxes.', ['Investigate the mansion', 300], ['Head south along the Avenue', 120]));
def(305, ch('The Sergeant is alive, just.', ['Listen to him', 29], ['Leave him', 48]));
def(306, fn('orbBack'), ch('A block of grey crystal on the roof.', ['Take a closer look', 37], ['Go back down', 241]));
def(307, to(141));
def(308, to(219));
def(309, fight([['First Kappa', 12], ['Second Kappa', 12]], [[2, 4, yu(6)], [5, 7, yu(3)], [8, 12, fo(3)]], {winAt:'one', carry:'kap309', win:8}));
def(310, end('won', 'You place the Eye of the Dragon in the Academy\u2019s care.'));

/* ---------- spells, items and the games ---------- */
const SPELLS = [BT, BF, GW, ESP, MS, MI, DS, SE, DM, IV, DO, HE];
const U_ = c => (c.sf.used = c.sf.used || []);
const avail = (c, s) => !U_(c).includes(s);
const magic = (c, s) => avail(c, s) && !c.sf.nomagic;
const KEEP = ['sword', 'snapped sword', 'broadsword', ORB];
const spare = c => c.inv.filter(x => !KEEP.includes(x));
const LIQ = [FLASK, 'hipflask of Kraken ink', VINEGAR, 'bottle of Kraken ink', WIND, JAR, 'alabaster jar of Kraken ink'];
const pickItem = (q, list, f, o) => ch(q, ...list.map(x => [x, [fn(f, Object.assign({x}, o || {}))]]));
const FN = {
  cast(c, st, H){ if(!U_(c).includes(st.s)) U_(c).push(st.s); H.say(c, `You cast ${st.s}: cross it off your list.`); },
  regain(c, st, H){ const i = U_(c).indexOf(st.x); if(i >= 0) U_(c).splice(i, 1); H.say(c, `${st.x} is yours again.`); },
  forget(c, st, H){ if(!U_(c).includes(st.x)) U_(c).push(st.x); H.say(c, `You lose ${st.x}.`); },
  vanish(c, st, H){ const i = c.inv.indexOf(st.x); if(i >= 0) c.inv.splice(i, 1); H.say(c, `${st.x} vanishes.`); },
  /* 15: Finger of Fate */
  fof(c){ if(!fofOK(c)) return [note('You need a spell left and an item besides your sword and the Orb to play Finger of Fate.'), ch('Finger of Fate.', ['Back to 42 to choose another game', 42], ['Continue on your way', 208])];
    return [roll('Where does the finger come to rest? One die', 1, [[1, 1, [fn('fofWand'), fn('fofAgain')]], [2, 2, [note('The Hourglass.'), to(226)]], [3, 3, [note('The Dagger.'), vig(-3, 'the Dagger'), fn('fofAgain')]], [4, 4, [fn('fofAlembic'), fn('fofAgain')]], [5, 5, [note('The Staff.'), vig(3, 'the Staff'), fn('fofAgain')]], [6, 6, [fn('fofKnap'), fn('fofAgain')]]])]; },
  fofWand(c, st, H){ const u = U_(c).slice(); if(!u.length){ H.say(c, 'The Wand: you have used no spells, so nothing happens.'); return; } return [pickItem('The Wand: regain which spell?', u, 'regain')]; },
  fofAlembic(c){ const a = SPELLS.filter(s => avail(c, s)); if(!a.length) return; return [pickItem('The Alembic: lose which spell?', a, 'forget')]; },
  fofKnap(c){ const a = spare(c); if(!a.length) return; return [pickItem('The Knapsack: which item vanishes?', a, 'vanish')]; },
  fofAgain(c){ return [ch('Finger of Fate.', ['Play again', [fn('fof')], 'fofOK'], ['Back to 42 to choose another game', 42], ['Continue on your way', 208])]; },
  /* 77: Jacks */
  jacks(){ return [roll('Your grab between the bounces: one die', 1, [], {k:'jmax'}), fn('jacks2')]; },
  jacks2(c, st, H){ const m = H.num(c.sf.jmax); return [{t:'num', q:`How many caltrops will you grab (up to ${m}; each costs 2 VIGOR)?`, k:'jgot', min:0, max:m, btn:'Grab them'}, fn('jacks3')]; },
  jacks3(c, st, H){ const n = Math.max(0, Math.min(H.num(c.sf.jgot), H.num(c.sf.jmax))); c.sf.jgot = n; if(n) H.chg(c, 'vig', -2 * n, {why:'the poisoned caltrops'}); if(H.num(c.vig) <= 0) return [die('The poison on the caltrops kills you.')];
    return [roll('The Gloomvile\u2019s grab: one die', 1, [], {k:'jopp'}), fn('jacks4')]; },
  jacks4(c, st, H){ const a = H.num(c.sf.jgot), b = H.num(c.sf.jopp); H.say(c, `You have ${a} caltrops; the Gloomvile has ${b}.`); return [to(b > a ? 267 : a > b ? 118 : 159)]; },
  /* 82: Kraken ink */
  ink(c){ const b = c.inv.filter(x => LIQ.includes(x) || x === 'empty hipflask'); if(!b.length) return; return [ch('Collect some of the Kraken\u2019s ink?', ...b.map(x => [`In the ${x.replace(/ of .*$/, '')}`, [fn('inkIn', {x})]]), ['Leave it', []])]; },
  inkIn(c, st, H){ const i = c.inv.indexOf(st.x); if(i < 0) return; const n = /hipflask/.test(st.x) ? 'hipflask of Kraken ink' : /bottle/.test(st.x) ? 'bottle of Kraken ink' : 'alabaster jar of Kraken ink'; c.inv[i] = n; H.say(c, `Your ${st.x} now holds Kraken ink.`); },
  /* 87: the swim: every item but the sword, the Orb and the Glove may be lost */
  swim(c){ const L_ = c.inv.filter(x => !KEEP.includes(x) && x !== GLOVE); if(!L_.length) return; return L_.map(x => roll(`Your ${x}: one die (1 to 4 and it is lost)`, 1, [[1, 4, [drop(x)]], [5, 6, [note(`You still have the ${x}.`)]]])); },
  /* 89: the malignant ghost's fright */
  fright(c, st, H){ const h = Math.floor(H.num(c.vig) / 2); return [roll('The ghost\u2019s fright attack: two dice, doubled, against your VIGOR', 2, [[2, Math.max(1, h), [to(242)]], [h + 1, 12, DEATH('The terrible scare stops your heart.')]], {hint:`You survive if the dice show ${h} or less (twice that is ${2 * h}, within your VIGOR of ${H.num(c.vig)}).`})]; },
  /* 161, 286, 261: Chu's shell trick */
  wager(c){ return [pickItem('Stake which item?', spare(c), 'stake')]; },
  stake(c, st, H){ c.sf.stake = st.x; H.say(c, `You stake the ${st.x}.`); },
  loseWager(c, st, H){ const i = c.inv.indexOf(c.sf.stake); if(i >= 0){ c.inv.splice(i, 1); H.say(c, `Chu keeps your ${c.sf.stake}.`); } delete c.sf.stake; },
  wonShip(c, st, H){ c.inv.push('ship in a bottle'); H.say(c, 'You take: ship in a bottle.'); delete c.sf.stake; },
  /* 162: wash the blood from your boots */
  wash(c){ const L_ = c.inv.filter(x => LIQ.includes(x)); return [pickItem('Wash your boots with which liquid?', L_, 'washWith')]; },
  washWith(c, st, H){ const i = c.inv.indexOf(st.x); if(i < 0) return; if(/hipflask/.test(st.x)) c.inv[i] = 'empty hipflask'; else c.inv.splice(i, 1); H.say(c, `You wash your boots with the ${st.x}.`); },
  /* 149: the sword snaps; 160: a broadsword in its place */
  snap(c, st, H){ const i = c.inv.indexOf('sword'); if(i >= 0){ c.inv[i] = 'snapped sword'; c.wield = 'snapped sword'; } H.say(c, 'Your sword snaps: 1 off every combat roll from now on.'); },
  abandon(c, st, H){ for(const w of ['sword', 'snapped sword']){ const i = c.inv.indexOf(w); if(i >= 0) c.inv.splice(i, 1); } c.inv.push('broadsword'); c.wield = 'broadsword'; H.say(c, 'You take a broadsword: 1 off every combat roll.'); },
  loseGold(c, st, H){ H.say(c, `You drop all ${H.num(c.gold)} of your Gold Pieces.`); c.gold = 0; },
  /* 226: flung back to the start */
  reset(c, st, H){ c.vig = c.vigN; c.agi = c.agiN; c.psi = c.psiN; c.inv = ['sword', ORB, FLASK]; c.wield = 'sword'; c.gold = 10; c.sf.used = []; for(const k of ['glove', 'nomagic', 'guards', 'kap5', 'kap309', 'lich', 'kraken', 'devil', 'stake']) delete c.sf[k];
    H.say(c, 'Back at the gates of Thalios: normal scores, your sword, the Orb, your flask, 10 Gold Pieces and all your spells.'); },
  /* 235: Mix-Up */
  mixup(c){ const opts = ['agi', 'psi'].filter(k => mxMax(c, k) >= 1);
    if(!opts.length) return [note('You cannot stake any points within the limits of 3 and 10.'), ch('Mix-Up.', ['Back to 42 to choose another game', 42], ['Continue on your way', 208])];
    return [ch('Stake points of which?', ...opts.map(k => [k === 'agi' ? 'AGILITY (won points go to PSI)' : 'PSI (won points go to AGILITY)', [fn('mx1', {k})]]))]; },
  mx1(c, st){ c.sf.mxk = st.k; const m = mxMax(c, st.k); return [{t:'num', q:`How many points will you stake (1 to ${m})?`, k:'mxs', min:1, max:m, btn:'Stake them'}, {t:'num', q:'Guess a number from 2 to 12', k:'mxg', min:2, max:12, btn:'Guess'}, roll('Two dice', 2, [], {k:'mxr'}), fn('mx2')]; },
  mx2(c, st, H){ const k = c.sf.mxk, o = k === 'agi' ? 'psi' : 'agi', n = Math.max(1, Math.min(H.num(c.sf.mxs), mxMax(c, k))), g = H.num(c.sf.mxg), r = H.num(c.sf.mxr), N = {agi:'AGILITY', psi:'PSI'};
    if(r === g){ c[k] = H.num(c[k]) - n; c[o] = H.num(c[o]) + n; if(c[o] > H.num(c[o + 'N'])) c[o + 'N'] = c[o]; H.say(c, `You guessed it: ${n} points move from ${N[k]} to ${N[o]} (${N[k]} ${c[k]}, ${N[o]} ${c[o]}).`); }
    else if(Math.abs(r - g) === 1) H.say(c, 'One out: nothing is gained or lost.');
    else { c[k] = H.num(c[k]) - n; H.say(c, `You lose the ${n} points of ${N[k]} you staked (${c[k]}).`); }
    return [ch('Mix-Up.', ['Play another game of Mix-Up', [fn('mixup')]], ['Back to 42 to choose another game', 42], ['Continue on your way', 208])]; },
  /* 267: an item for another game */
  payItem(c){ return [pickItem('Hand over which item?', spare(c), 'vanish')]; },
  /* 301: unseen hands take two items */
  lose2(c){ const a = spare(c); if(a.length <= 2) return a.map(x => fn('vanish', {x})); return [pickItem('Unseen hands take an item: which?', a, 'vanish'), fn('lose1')]; },
  lose1(c){ return [pickItem('And a second item: which?', spare(c), 'vanish')]; },
  orbBack(c, st, H){ if(!c.inv.includes(ORB)){ c.inv.push(ORB); H.say(c, 'You take back the Orb of Illumination.'); } }
};
const mxMax = (c, k) => { const o = k === 'agi' ? 'psi' : 'agi'; return Math.min(+c[k] - 3, 10 - +c[o]); };
const fofOK = c => SPELLS.some(s => avail(c, s)) && spare(c).length > 0;
const book = {id:'gd:4', sys:'gd', title:'The Eye of the Dragon', series:'Golden Dragon', start:'1', S, fn:FN,
  startLine:'Sunset at the gates of Thalios, on the tidal flats.',
  kit:['sword', ORB, FLASK], gold:10,
  pregens:[{name:'Ragnor Runesword', vig:30, agi:7, psi:7}, {name:'Helgrim the Warlock', vig:27, agi:6, psi:9}, {name:'Sir Voodoo', vig:29, agi:8, psi:6}, {name:'Morgan le Fay', vig:28, agi:7, psi:8}],
  test(c, t){ let m;
    if((m = t.match(/^spell:(.+)$/))) return avail(c, m[1]);
    if(t === 'canWager' || t === 'hasSpare') return spare(c).length > 0;
    if(t === 'hasLiquid') return c.inv.some(x => LIQ.includes(x));
    if(t === 'fofOK') return fofOK(c);
    return undefined; },
  /* the weapon in hand: a snapped sword or the broadsword takes 1 off; the Glove adds 1; bare hands or the spine only the Glove */
  smod(c){ const st = c.g && c.g.q[0], g = c.sf.glove && c.inv.includes(GLOVE) ? 1 : 0; if(st && st.t === 'fight' && st.weapon) return g;
    const w = c.inv.includes('sword') ? 'sword' : c.inv.includes('snapped sword') ? 'snapped sword' : c.inv.includes('broadsword') ? 'broadsword' : null; return g + (w === 'sword' ? 0 : w ? -1 : 0); },
  dbl6(c){ return !!(c.sf.glove && c.inv.includes(GLOVE)); },
  hitPend(c, st, f, n, afterShield){ return {sh:!afterShield && c.inv.includes('shield'), ask:magic(c, IV) && H_num(c.vig) - n <= 0}; },
  acts(c, where, st, f){ if(c.sf.nomagic) return [];
    const L_ = [];
    if(where === 'fight'){ if(f && f.rnd === 0 && magic(c, DM)) L_.push({id:'dm', label:'Cast Dagger of the Mind', hint:'2 off your foe\u2019s VIGOR before the first roll'});
      if(f && f.undo && magic(c, IV)) L_.push({id:'ivu', label:'Cast Invulnerability', hint:`undo the ${f.undo.n} VIGOR you just lost`}); }
    if(where === 'pend' && magic(c, IV)) L_.push({id:'iv', label:'Cast Invulnerability', hint:'take no wound this round'});
    if(where === 'test' && st && st.k === 'agi' && magic(c, DO)) L_.push({id:'do', label:'Cast Dodge', hint:'succeed without rolling'});
    if(where === 'flee'){ if(magic(c, DO)) L_.push({id:'do', label:'Cast Dodge', hint:'no parting blow'}); if(magic(c, IV)) L_.push({id:'iv', label:'Cast Invulnerability', hint:'no parting blow'}); }
    return L_; },
  act(c, where, id, st, f, H){ const s = {dm:DM, ivu:IV, iv:IV, do:DO}[id]; if(!s) return; FN.cast(c, {s}, H);
    if(id === 'dm') return {pick:2, tot:'Dagger of the Mind'};
    if(id === 'ivu'){ H.chg(c, 'vig', f.undo.n, {why:'Invulnerability'}); if(f.undo.psi) H.chg(c, 'psi', f.undo.psi, {why:'Invulnerability'}); f.undo = null; return 'undone'; }
    if(id === 'iv') return where === 'flee' ? 'dodge' : 'cancel';
    if(id === 'do') return where === 'flee' ? 'dodge' : 'pass'; },
  uses:[{label:'Cast Healing (+15 VIGOR)', ok:c => magic(c, HE) && +c.vig < +c.vigN, run:(c, H) => { FN.cast(c, {s:HE}, H); H.chg(c, 'vig', 15, {why:'Healing'}); }}],
  rulings:[],
  simPool:[TICKET, WRIST, REINS, JAR, FORK, FIG, HARP, WIND, GAUNT, APPLE, VINEGAR, GLOVE, 'shield', SPINE, PEG, SNUFF, POM, 'ship in a bottle', 'sheet of silky white fabric', 'empty hipflask'],
  pdfPage(sec, np){ const n = PG[String(sec)] || 11; return Math.min(np || 999, n); }
};
const H_num = x => +x || 0;
window.BOOKS.gd4 = book;
})();
