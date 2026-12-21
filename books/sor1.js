/* Steve Jackson's Sorcery! 1: The Shamutanti Hills (Penguin, 1983). Sections 1 to 456.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by sorg.js. Spell choices list the book's own three-letter codes, real and false alike. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const spl = row => { const a = row.trim().split(/\s+/), r = []; for(let i=0;i<a.length;i+=2) r.push([a[i], a[i+1]]); return r; };
const chs = (q, row, ...o) => Object.assign(ch(q, ...o), {sp: spl(row)});
const note = x => ({t:'note', x});
const st = (n, why) => ({t:'st', n, why}), lk = (n, why) => ({t:'lk', n, why}), sk = (n, why) => ({t:'sk', n, why});
const stD = (d, why, o) => Object.assign({t:'stD', d, why}, o||{});
const gold = (n, q) => ({t:'gold', n, q});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const luck = (y, n, q) => ({t:'luck', y:A(y), n:A(n), q});
const skill = (y, n, q, mod) => ({t:'skill', y:A(y), n:A(n), q, mod});
const roll = (d, q, ...tbl) => ({t:'roll', d, q, tbl: tbl.map(([lo,hi,s]) => [lo,hi,A(s)])});
const dice = (d, k, q) => ({t:'dice', d, k, q});
const foe = (n, sk, st, o) => Object.assign({n, sk, st}, o||{});
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes: Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','lose','after','lowTo','winRowTo','loseRowTo']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); return f; };
const eat = (n, n2, q) => ({t:'eat', n, n2: n2==null ? n : n2, q});
const ate = (n, n2) => ({t:'ate', n, n2});
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const DEAD = end('dead');
const lose = (n, o) => Object.assign({t:'lose', n}, o||{});
const libra = {t:'libraUse'};
const call = to => ({t:'call', to:String(to)}), ret = {t:'ret'};
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
/* sections 1 to 100 */
const SWD = {n:'Sword', atk:0, dmg:2, sword:true, edge:true};
const MERCH = ['Herbalist\'s Potion','Fine-edged Broadsword','Musical Pipe','Carved Axe','Bag of Teeth','Glittering Jewel'];
def('start', note('Twenty Gold Pieces, a sword, a backpack and Provisions for two meals. Libra will answer you once in the Shamutanti Hills.'), to(1));
def(1, to(178));
def(2, st(-1), fight(foe('Two-tailed Serpent', 7, 8), {win:105}));
def(3, ch('A T-junction.', ['Turn left', 63], ['Turn right', 26]));
def(4, chs('The cage is locked.', 'GOP 443 DOP 409 BAM 320 PEP 429 RAZ 360',
  ['Try a key: take 10 from its number', [fn('useKey', {sub:10})], 'key'],
  ['Try to break the lock', 142]));
def(5, fn('merch', {k:'teeth'}), ch('Three Gold Pieces for the bag of teeth.', ['Buy it (3 Gold Pieces)', [{t:'pay', n:3}, item('Bag of Teeth'), flag('bought_teeth'), flag('boughtAny'), to(280)], 'afford:3'], ['Leave it', 280]));
def(6, ch('The roof is coming down.', ['Run back to the door', 66], ['Run on ahead', 128]));
def(7, to(28));
def(8, to(71));
def(9, ch('Which way?', ['Follow the path into the valley', 164], ['Take the high path into the hills', 157]));
def(10, ch('A signpost to Alianna points into a wood.', ['Set off into the woods', 150], ['Go back and keep heading north', 46]));
def(11, st(3), lk(1), to(196));
def(12, ch('One of them flies over to look at you.', ['Speak to him', 113], ['Hold your ground and get ready to defend yourself', 203]));
def(13, ch('A large black-and-white beast bars the way.', ['Get ready to attack it', 252], ['Try to edge round it peacefully', 236]));
def(14, ch('A sheltered spot near another path.', ['Camp for the night', 108], ['Go on through the night', 49]));
def(15, ch('Two gems on the table, each worth 10 Gold Pieces.', ['Take them', [item('Gem worth 10 Gold Pieces', 'Gem worth 10 Gold Pieces')]], ['Leave them', []]), note('Each gem is worth 10 Gold Pieces, but nobody gives change for one.'), to(144));
def(16, ch('A fork.', ['Go right', 174], ['Go left', 151]));
def(17, ch('She offers three useful items if you free her.', ['Try to free her', 4], ['Search for the items anyway', 213]));
def(18, eat(2, 1), to(168));
def(19, to(40));
def(20, fight(foe('Skunkbear', 7, 5), {skMod:-2, note:'The stench: take 2 from your Attack Strength rolls.', win:193}));
def(21, eat(2, 1, 'You may eat before you sleep'), st(3, 'a night\'s rest'), to(67));
def(22, fn('merch', {k:'pipe'}), dice('1d6', 'p22', 'Roll a die for the price of the pipe'), fn('buyRoll', {k:'p22', item:'Musical Pipe', flag:'bought_pipe', back:280}));
def(23, iff('f:lucky38', [unflag('lucky38'), to(167)], [fn('byRoll', {k:'d38', tbl:[[1,2,245],[3,4,69],[5,6,99]]})]));
def(24, chs('You fall into a pit!', 'SUD 290 FAL 399 RIS 439 ZEN 330 SUS 424', ['Cast no spell', 277]));
def(25, libra, to(254));
def(26, chs('A boulder is rolling down the passage at you!', 'GUM 367 BAM 446 WAL 323 FIX 343 SIT 391',
  ['Try some other way of escape', 83], ['Call on Libra', [libra, to(53)], 'libra']));
def(27, ch('The guardian of the bridge wants two answers.', ['Try to answer his questions', 41], ['Go back and take the path down into the valley', 38]));
def(28, ch('Kristatanti.', ['Look for an inn for the night', 211], ['Find an ale-house', 266]));
def(29, ch('He takes artefacts.', ['Offer him an artefact you found', [lose(1, {q:'Choose the artefact you give him'}), to(191)], 'items'], ['You have no artefact: head for the inn', 92, '!items'], ['You have no artefact: leave the village', 21, '!items']));
def(30, fn('wake'), to(208));
def(31, fn('hungry'), to(246));
def(32, lose(2, {q:'The Pilfer Grass takes two things: choose them', money:true}), to(231));
def(33, ch('Two Gold Pieces for his advice.', ['Pay him', [gold(-2), to(225)], 'gold>=2'], ['Refuse and press on', 81]));
def(34, ch('Hill Dwellers eating and talking.', ['Introduce yourself', 86], ['Ignore them and go on', 106]));
def(35, eat(2, 1, 'You may eat before you sleep'), to(71));
def(36, fn('hungry'), to(147));
def(37, flag('jann'), to(111));
def(38, st(-2), dice('1d6', 'd38', 'Throw one die before you turn to 23'),
  ch('You may Test your Luck before you go on.', ['Test your Luck', [luck([flag('lucky38'), to(23)], [to(23)])]], ['Don\'t', 23]));
def(39, ch('An Ogre turns on you.', ['Run from the room and out of the cave', 144], ['Face the creature', 285]));
def(40, ch('Down the path.', ['Stop to eat Provisions', 180], ['Press on', 133]));
def(41, ch('Her name?', ['Allina', 238], ['Allanna', 253], ['Alianna', 143],
  ['You don\'t know: Test your Luck to guess', [luck([ch('You are Lucky: guess.', ['Allina', 238], ['Allanna', 253], ['Alianna', 143])], [to(59)])]],
  ['Don\'t answer', 59]));
def(42, to(279));
def(43, drop('Fine-edged Broadsword'), ch('A fine broadsword: +1 to your Attack Strength.', ['Fight with the broadsword and leave your old sword behind', [{t:'wpn', w:{n:'Broadsword', atk:1, dmg:2, sword:true, edge:true}}, to(126)]],
  ['Fight with the broadsword and carry your old sword as a spare', [{t:'wpn', w:{n:'Broadsword', atk:1, dmg:2, sword:true, edge:true}, keep:true}, to(126)]]));
def(44, flag('aliannaFreed'), ch('Her reward.', ['A magical item', 248], ['An aid in combat', 122]));
def(45, fn('hungry'), ch('Two ways out of Kristatanti.', ['Take one path', 125], ['Take the other', 226]));
def(46, to(234));
def(47, chs('The Goblin rises with a stone club.', 'RAZ 328 BAM 397 TEL 309 ZAP 438 YAG 289', ['Fight him', [fight(foe('Goblin', 7, 6), {win:186})]]));
def(48, iff('has:Spell Book Page', [to(77)], [lose(2, {only:'spell', q:'She takes two things you know are useful in spells: choose them'}), to(232)]));
def(49, eat(2, 1, 'You may eat before your all-night trek'), st(-2, 'a night without sleep'), to(36));
def(50, ch('A collar studded with green gems.', ['Take it', [item('Collar studded with green gems'), to(196)]], ['Leave it', 196]));
def(51, eat(2, 2), ch('A tall man in black bars your way.', ['Get ready to fight', 117], ['Try to talk with him', 103]));
def(52, to(203));
def(53, ch('Back in the main chamber.', ['Take the left-hand passage', 16], ['Take the right-hand passage', 3]));
def(54, to(176));
def(55, st(3, 'a good night\'s sleep'), to(67));
def(56, to(183));
def(57, gold(12), lose(1, {q:'The grass took one thing: choose it', money:true}), to(159));
def(58, ch('A fork.', ['Straight on', 46], ['Turn westwards', 10]));
def(59, st(-2), lk(-1), to(38));
def(60, fn('merch', {k:'jewel'}), ch('Ten Gold Pieces for the jewel.', ['Buy it', [{t:'pay', n:10}, item('Glittering Jewel'), flag('bought_jewel'), flag('boughtAny'), to(280)], 'afford:10'], ['Leave it', 280]));
def(61, ch('No reply.', ['Go in anyway', 158], ['Try another hut', 271]));
def(62, eat(2, 1), st(1, 'a little rest'), to(45));
def(63, chs('A snake pit!', 'ZEN 366 RIS 417 POP 303 LAW 433 FIL 344', ['Look for another way out', 165], ['Call on Libra', [libra, to(273)], 'libra']));
def(64, DEAD);
def(65, ch('The sun is setting.', ['Find a place to camp', 76], ['Go on without sleep', 224]));
def(66, chs('The door is locked and the rock is solid.', 'HUF 329 HOW 423 GOP 310 DOP 373 DOM 350', ['Try to break the door down', 228]));
def(67, fn('hungry'), ch('Two paths.', ['Uphill to the east', 135], ['Downhill to the west', 51]));
def(68, ch('Goblins are mining a cave.', ['Slip into the cave', 175], ['Slip round to the path down the far side', 13]));
def(69, to(237));
def(70, to(139));
def(71, eat(2, 1), ch('Locked in the hut.', ['Settle down to sleep', 109], ['Stay awake on your guard', 140]));
def(72, drop('Carved Axe'), {t:'wpnAdd', w:{n:'Axe (numbered 233)', atk:-1, dmg:2, edge:true}}, note('The axe has 233 carved on it. As a reserve weapon it costs you 1 from your Attack Strength.'), to(126));
def(73, DEAD);
def(74, chs('A Wolfhound attacks.', 'KIL 315 YAP 402 GOB 425 ZAP 335 BAG 440', ['Fight it', [fight(foe('Wolfhound', 7, 6), {win:50})]]));
def(75, to(134));
def(76, eat(2, 1), ch('Three glowing creatures by the stream.', ['Sit tight and hope they don\'t see you', 281], ['Stand up and hail them', 12]));
def(77, drop('Spell Book Page'), to(114));
def(78, ch('Magic or swordplay?', ['Ask for help with your spells', 17], ['Ask for help with your swordplay', 240]));
def(79, iff('f:fof431', [unflag('fof431'), note('Your force-field keeps you from touching them.'), to(220)], [flag('plague'), note('Plague: you lose 3 Stamina each morning until someone cures you.'), to(220)]));
def(80, ch('A deserted village.', ['Look round the huts', 189], ['Call out', 42]));
def(81, ch('A small inn.', ['Stop at the inn', 257], ['Press on through the village', 131]));
def(82, luck(250, 181));
def(83, DEAD);
def(84, st(-2, 'going without sleep'), call(123), to(31));
def(85, st(-3, 'the hail of acorns'), to(7));
def(86, ch('They don\'t like your weapon.', ['Leave your weapon and join them', 185], ['Thank them and press on', 106]));
def(87, gold(7), chs('A Wood Golem!', 'JIG 339 DOZ 383 HOT 297 KIN 410 MUG 287', ['Fight it', [fight(foe('Wood Golem', 8, 6), {win:169})]]));
def(88, ch('Strange music fills the hut.', ['Play along on your pipe', 11, 'has:Bamboo Flute'], ['Listen', 179]));
def(89, to(170));
def(90, flag('aliannaFreed'), ch('Her reward.', ['A magical item', 248], ['An aid in combat', 122]));
def(91, iff('f:boughtAny', [to(126)], [to(163)]));
def(92, fn('inn', {meal:4, bed:5, bedTo:55, out:[['Leave the village and find somewhere to sleep', 21]]}));
def(93, ch('Charge the door.', ['Throw yourself at it (−1 Stamina)', [st(-1), skill([to(39)], [to(93)], 'Roll under your Skill to break it open', 1)]], ['Give up and leave the cave', 144]));
def(94, lk(1), to(105));
def(95, ch('Bandits demand your backpack.', ['Hand it over', 261], ['Refuse and fight', 104]));
def(96, ch('After an hour you leave.', ['Look for the inn', 211], ['Leave the village and sleep rough', 62]));
def(97, {t:'prov', n:3}, to(75));
def(98, to(231));
def(99, chs('The Troll sees you.', 'WOK 386 SUN 363 LAM 432 KIL 414 DUM 317', ['Fight him', [fight(foe('Troll', 8, 7), {win:177})]]));
def(100, iff('f:jann', [to(286)], [to(197)]));
/* sections 101 to 200 */
def(101, {t:'again', to:4, x:'make another choice'});
def(102, ch('Three Gold Pieces to see the Crystal Waterfall.', ['Show Glandragor\'s pass', 204, 'has:Waterfall Pass'], ['Pay and visit the waterfall', [gold(-3), to(204)], ['gold>=3', '!has:Waterfall Pass']], ['Go back and head for the inn', 92], ['Leave town', 21]));
def(103, to(117));
def(104, chs('The bandits come at you.', 'FOF 288 JIG 308 BAM 327 LAW 348 YAZ 371', ['Fight them one at a time', [fight([foe('First Bandit', 7, 6), foe('Second Bandit', 7, 8)], {mode:'seq', win:56})]]));
def(105, ch('A trail through the grass.', ['Follow it', 57], ['Make your own way', 32]));
def(106, ch('Merchants\' huts. Buy one thing if you can afford it.', ['A finely crafted sword (6 Gold Pieces)', [{t:'pay', n:6}, to(194)], 'afford:6'], ['A woven skullcap (4 Gold Pieces)', [{t:'pay', n:4}, to(247)], 'afford:4'], ['Provisions for three meals (6 Gold Pieces)', [{t:'pay', n:6}, to(97)], 'afford:6'],
  ['You have no money: ask about work', 229, '!afford:1'], ['Head for the inn', 134]));
def(107, fn('merch', {k:'potion'}), ch('Four Gold Pieces for the potion.', ['Buy it', [{t:'pay', n:4}, item('Herbalist\'s Potion'), flag('bought_potion'), flag('boughtAny'), to(280)], 'afford:4'], ['Refuse', 280]));
def(108, eat(2, 1, 'You may eat before you sleep'), flag('n123', 2), call(123), fn('nightRest'), to(36));
def(109, st(2, 'your rest'), fn('hungry'), to(222));
def(110, ch('A pair of fur-skinned boots.', ['Take them', [item('Fur Boots of Borrinskin')]], ['Leave them', []]), to(202));
def(111, ch('The festival of the young.', ['Make for the inn', 92], ['Visit the tavern', 230], ['Head for the Crystal Waterfall', 102], ['Leave town straight away', 21]));
def(112, ch('In a bamboo cage, while the pot heats.', ['Pray to Libra', [libra, to(25)], 'libra'], ['Don\'t', 242]));
def(113, ch('He invites you to join them.', ['Join them', 216], ['Stay where you are and rest', 52]));
def(114, ch('She will rid you of the Minimite.', ['Turn to the page number you have added to the next page\'s', [{t:'num', q:'The page number you have plus the number of the next page', min:1, max:456, k:'_n114', goto:true, btn:'Turn to it'}]], ['Keep Jann, or you have not kept the number: leave', 232]));
def(115, {t:'pay', n:3}, st(2, 'a night\'s sleep'), to(30));
def(116, {t:'pay', n:1}, ate(2, 2), to(131));
def(117, chs('The tall Assassin.', 'MUG 368 WOK 452 ZAP 305 KIL 393 FIX 342', ['Fight him', [fight(foe('Assassin', 8, 6), {win:153, spare:{at:3, minSt:6, to:A(187), label:'Spare his life (he is down to 3 Stamina or less and you have at least 6)'}})]]));
def(118, to(193));
def(119, ch('A young woman in a cage.', ['Help her', 4], ['Ask what is in it for you', 78], ['Look round the hut for things to steal', 213]));
def(120, ch('Back at the junction.', ['Take the other passage', 149], ['Go back to the cave entrance', 144]));
def(121, to(224));
def(122, item('Ragnar\'s Armband of Swordmastery'), flag('armband'), note('While you fight with a sword, add 2 to your Attack Strength.'), to(87));
def(123, ch('Do night creatures find you?', ['Roll one die', [fn('night')]]));
S['123f'] = {s:[fn('nightFoe')]};
def(124, flag('xloss', 1), note('The Curse of Mananka: every time you lose Stamina, except by casting spells, you lose 1 more, until the curse is lifted.'), to(196));
def(125, ch('A signpost: straight on to Dhumpus, west to Alianna.', ['Straight on', 54], ['Westwards', 154]));
def(126, ch('Look at what you bought.', ['The potion', [flag('i_potion'), to(274)], ['f:bought_potion','!f:i_potion']], ['The broadsword', [flag('i_sword'), to(43)], ['f:bought_sword','!f:i_sword']], ['The pipe', [flag('i_pipe'), to(249)], ['f:bought_pipe','!f:i_pipe']], ['The axe', [flag('i_axe'), to(72)], ['f:bought_axe','!f:i_axe']], ['The bag of teeth', [flag('i_teeth'), to(190)], ['f:bought_teeth','!f:i_teeth']], ['The jewel', [flag('i_jewel'), to(152)], ['f:bought_jewel','!f:i_jewel']], ['Go on', 95]));
def(127, eat(2, 2), ch('Two ways on.', ['Cross the rope-and-wood bridge', 27], ['Follow the hillside down', 38]));
def(128, ch('Into an unknown mine.', ['Go on downwards', 24], ['Turn round and go back to the door', 66]));
def(129, lk(1), ch('He stops at his field.', ['Help him for an hour', 173], ['Leave him and go on', 46]));
def(130, chs('Water floods the room!', 'SUS 390 HUF 324 DIP 416 FOF 365 SUD 445', ['Try another plan', 64], ['Call on Libra', [libra, to(260)], 'libra']));
def(131, to(183));
def(132, chs('Impress them with a spell.', 'KID 353 JAP 376 DUD 292 GOB 401 SIX 316', ['You know none of these', 218]));
def(133, ch('Something gives way underfoot!', ['Test your Luck', [luck(89, 70)]], ['Don\'t', 70]));
def(134, fn('inn', {meal:3, n:3, n2:2, bed:3, bedPay:false, bedTo:115, out:[['Leave the village and find a place to camp', 14]]}));
def(135, chs('A field of beautiful black flowers.', 'FIF 435 SUD 341 HUF 419 MAG 321 SUS 394', ['Go on through the field', 73], ['Go back and take the downhill path', 51]));
def(136, eat(2, 1), to(65));
def(137, to(105));
def(138, ch('A large stone-cut door.', ['Try the handle', 255], ['Go back and take the other passage', 149]));
def(139, chs('Bound hand and foot by Head Hunters.', 'RIS 357 DUD 406 HOT 333 KID 450 WIK 379', ['Wait to see what they do', 112]));
def(140, st(-2, 'a night without sleep'), fn('hungry'), to(222));
def(141, fn('merch', {k:'axe'}), ch('Seven Gold Pieces for the axe, or bargain.', ['Pay 7 Gold Pieces', [{t:'pay', n:7}, item('Carved Axe'), flag('bought_axe'), flag('boughtAny'), to(280)], 'afford:7'],
  ['Bargain: roll two dice for the price', [dice('2d6', 'p141', 'Roll two dice to bargain'), fn('buyRoll', {k:'p141', item:'Carved Axe', flag:'bought_axe', back:280})]], ['Leave it', 280]));
def(142, ch('Smash the lock.', ['Roll two dice', [fn('smash')]]));
def(143, ch('The three villages, first, second and last?', ['Cantopani, Kristatanti and Dhumpus', 262], ['Kristatanti, Birritanti and Dhumpus', 253], ['Cantopani, Gorretanti and Dhumpus', 59]));
def(144, luck(259, 217));
def(145, ch('Two wooden boxes.', ['Open the left one', 251], ['Open the right one', 258]));
def(146, st(1), lk(1), iff('has:Spell Book Page', 184, 219));
def(147, ch('A village of maimed, frightened folk.', ['Try to talk with them', 61], ['Go on through the village', 220]));
def(148, fn('hungry'), ch('A rope bridge.', ['Keep to the path on this side', 209], ['Cross the bridge', 19]));
def(149, ch('A doorway.', ['Try the door', 268], ['Leave the cave', 144]));
def(150, ch('A signpost: west to Alianna, straight on to Dhumpus.', ['Head for Alianna', 154], ['Head for Dhumpus', 54]));
def(151, flag('girl'), to(195));
def(152, drop('Glittering Jewel'), note('An Ice Jewel: it will melt away to nothing.'), to(126));
def(153, gold(3), to(212));
def(154, ch('A pretty hut with no answer at the door.', ['Go in', 119], ['Leave it alone', 278]));
def(155, gold(2), fn('teeth', {n:8}), to(202));
def(156, ch('Something you cannot see grips your arm!', ['Try to go on', 94], ['Get ready to defend yourself', 241]));
def(157, ch('A place to rest.', ['Rest and eat Provisions', 18], ['Go on', 210]));
def(158, chs('A family cowers by the far wall.', 'GAK 385 FOF 431 RAN 337 FAM 413 DOC 299', ['Hold out your hand in friendship', 79], ['Leave the village', 220]));
def(159, ch('A locket with a small portrait.', ['Take it', [item('Locket with a portrait'), to(231)]], ['Leave it', 231]));
def(160, libra, to(120));
def(161, fn('inn', {meal:2, n:3, n2:3, bed:3, bedSt:5, bedTo:45, out:[['Eat but don\'t stay: go and sleep rough', 62]], noProv:true}));
def(162, chs('The Hill Giant.', 'YOB 361 KIL 430 DUM 338 BIG 411 YAZ 384', ['Fight it', [fight(foe('Hill Giant', 9, 11), {win:265})]]));
def(163, to(183));
def(164, ch('A grassy bank by the stream.', ['Stop and eat Provisions', 136], ['Go on', 65]));
def(165, fn('snakes'));
def(166, chs('Which spell?', 'NAP 332 SIX 295 BAG 313 LAW 380 KIL 427', ['Use your weapon', 20]));
def(167, to(245));
def(168, {t:'prov', n:-99}, to(210));
def(169, to(54));
def(170, DEAD);
def(171, ch('Jann the Minimite wants to come with you.', ['Let it ride on your shoulder', [flag('jann'), to(111)]], ['Say you would rather travel alone', 37]));
def(172, ch('Two boxes on a table.', ['Go in and look at the boxes', 145], ['Try the green hut', 88], ['Try the brown hut', 74]));
def(173, {t:'prov', n:1}, to(46));
def(174, ch('A door.', ['Try it', 130], ['Go back and take the other passage', 151]));
def(175, ch('A junction inside the cave.', ['Fork left', 138], ['Fork right', 149]));
def(176, ch('Dhumpus.', ['Find an inn', 134], ['Try to make contact with the villagers', 34]));
def(177, gold(3), item('Lucky Charm'), flag('luckyCharm'), note('While you wear it, take 1 from your dice each time you Test your Luck.'), to(237));
def(178, ch('A wild-eyed villager stops you.', ['Say you are a trader', 264], ['Ask for directions', 33], ['Say you are hungry and need Provisions', 198]));
def(179, to(279));
def(180, ch('Woodgulls fly up near by.', ['Pack up and go on', 133], ['Stay and finish your meal', 272]));
def(181, ch('A Giant with a club.', ['Get ready to attack it', 162], ['Try to talk with it', 256]));
def(182, ch('What will you give him?', ['The axe: turn to the number carved on it', 233, 'w:Axe'], ['Something else', 29]));
def(183, item('Spell Book Page (102)'), ch('Two trails.', ['The high way into the hills', 157], ['The low way along the valley', 164], ['Look into the buzzing round the tree', 200]));
def(184, drop('Spell Book Page'), to(114));
def(185, lk(2), st(1, 'their food'), fn('loseWeapon'), to(14));
def(186, ch('A silver key on the Goblin, numbered 111.', ['Take it and go through the door ahead', [item('Silver Key (111)'), to(239)]], ['Take it and go back', [item('Silver Key (111)'), to(120)]], ['Leave it: go through the door', 239], ['Leave it: go back', 120]));
def(187, flag('flanker'), lk(2), note('Flanker will help you in Kharé: section 79 of the second book.'), to(212));
def(188, ch('It is getting dark.', ['Make camp', 108], ['Go on without rest', 49]));
def(189, ch('Coloured drapes in the doorways.', ['The red doorway', 172], ['The green doorway', 88], ['The brown doorway', 74]));
def(190, drop('Bag of Teeth'), fn('teethBag'));
def(191, st(2, 'the ale'), lk(1), ch('Jann is drunk on your ale.', ['Creep off to the inn', 92], ['Creep off out of the village', 21]));
def(192, item('Bomba'), note('Eat the Bomba with a normal meal and it doubles the Stamina the meal gives.'), lk(2), ch('He goes.', ['Spend the night at the inn', 211], ['Sleep rough in the woods', 62]));
def(193, to(28));
def(194, ch('A specially sharpened blade: it wounds for 3.', ['Take it in place of your sword', [{t:'wpn', w:{n:'Sharpened Sword', atk:0, dmg:3, sword:true, edge:true}}, to(75)]], ['Ask for your money back: Test your Luck', [luck([gold(6), note('He gives you a refund.'), to(75)], [note('He will not give your money back; the sword is yours.'), ch('The sword.', ['Take it in place of your sword', [{t:'wpn', w:{n:'Sharpened Sword', atk:0, dmg:3, sword:true, edge:true}}, to(75)]], ['Leave it', 75])])]]));
def(195, chs('A Manticore!', 'PEP 302 BAG 389 HOP 345 FOF 415 DOZ 325', ['Fight it', 227]));
def(196, to(231));
def(197, item('Torch', 'Tinderbox'), ch('Two passageways.', ['The right one', 3], ['The left one', 16]));
def(198, note('Each day you need one meal; a day without food costs Stamina, and so does a night without sleep.'), to(257));
def(199, ch('A rusty key numbered 54.', ['Take it and leave the village', [item('Key (54)'), to(196)]], ['Take it and try the other box', [item('Key (54)'), to(251)]], ['Leave it and leave the village', 196], ['Leave it and try the other box', 251]));
def(200, ch('A beehive.', ['Climb up to it', 270], ['Ignore it and go on', 9]));
/* sections 201 to 300 */
const cost = n => ({t:'st', n:-n, spell:true, why:'the spell'});
def(201, st(2, 'his food'), st(-3, 'a night without sleep'), chs('Filling the old cesspit and digging a new one.', 'BIG 298 DIP 444 PEP 362 FIL 412 ZAP 318', ['Just do the work', 263]));
def(202, to(28));
S['203'] = {again:1, s:[st(-1), chs('A little Elvin slashes at you.', 'HOT 405 ZEL 294 WOK 441 BIG 356 YAZ 378', ['Fight it', [fight(foe('Elvin', 6, 4), {foeSkMod:2, note:'Its speed adds 2 to its Attack Strength.', win:121})]])]};
def(204, {t:'restore'}, {t:'cure', only:['plague'], x:'The waterfall washes away your wounds and diseases, though not curses.'}, to(92));
def(205, unflag('jann'), note('Jann is gone: your magic will work again.'), to(232));
def(206, ch('No way to climb out.', ['Call on Libra', [libra, to(273)], 'libra'], ['There is nothing else to do', [DEAD]]));
def(207, chs('A Giant wakes!', 'KIL 430 BIG 411 YAZ 384 YOB 361 DUM 338', ['Fight it', [fight(foe('Hill Giant', 9, 11), {win:265})]]));
def(208, ch('Two paths out of the village.', ['Up into the hills', 147], ['Down into a wood', 127]));
def(209, ch('A silent village of branch-and-twig huts.', ['Go on into the village', 80], ['Leave the path and go round it through the hills', 156]));
def(210, ch('Night falls; the moon is full.', ['March on through the night', 84], ['Make camp and sleep', 283]));
def(211, ch('Three Gold Pieces a bed, two for food.', ['Buy one or both', 161], ['Too dear', 62]));
def(212, ch('An old woman calls you over.', ['See what she wants', 243], ['Ignore her and go on', 235]));
def(213, fn('skCurse', {n:2}), note('The Curse of Alianna: 2 off your Skill until the curse is lifted.'), ch('A pouch of soft brown sand, and 2 Gold Pieces.', ['Take them', [item('Sand'), gold(2)]], ['Leave them', []]), to(278));
def(214, fn('merch', {k:'sword'}), dice('2d6', 'p214', 'Roll two dice for the price of the sword'), fn('buyRoll', {k:'p214', item:'Fine-edged Broadsword', flag:'bought_sword', back:280}));
def(215, st(-2, 'the struggle'), to(100));
def(216, to(148));
def(217, chs('Three Goblins with picks.', 'HOP 428 ZAP 407 RAP 358 RAW 381 RAZ 442', ['Fight them one at a time', [fight([foe('First Goblin', 5, 4), foe('Second Goblin', 6, 4), foe('Third Goblin', 5, 5)], {mode:'seq', win:155})]]));
def(218, fn('ransack'), to(196));
def(219, to(232));
def(220, chs('A tiny green creature lands on your shoulder.', 'SIX 387 WIK 336 HOP 451 GAK 300 WAL 306', ['Talk to it', 171]));
def(221, ch('The Giants\' cave: take what you like.', ['Take some small pebbles', [item('Pebbles'), {t:'again', to:221}], ['!has:Pebbles', '!has:Giant\'s Stool']], ['Take the wide-meshed net', [item('Giant\'s Net'), {t:'again', to:221}], ['!has:Giant\'s Net', '!has:Giant\'s Stool']], ['Take a tooth from the huge skull', [item('Giant\'s Tooth'), {t:'again', to:221}], ['!has:Giant\'s Tooth', '!has:Giant\'s Stool']],
  ['Take the huge stool (you must leave everything else but your weapon)', [{t:'dropAll'}, {t:'goldAll'}, {t:'prov', n:-99}, item('Giant\'s Stool'), {t:'again', to:221}], '!has:Giant\'s Stool'], ['Go into the other cave', 207], ['Leave the caves and go on', 250]));
def(222, ch('Proseus the Svinn chief brings bread and milk.', ['Eat it', [ate(2, 2), to('222b')]], ['Don\'t', '222b']));
S['222b'] = {s:[ch('You are to be their champion.', ['Make a last try at escaping', 215], ['Think of the rich rewards', 100])]};
def(223, to(252));
def(224, st(-2, 'a night without rest'), to(148));
def(225, to(81));
def(226, ch('A blind beggar, and an ox cart.', ['Accept the lift', 129], ['Refuse and toss the beggar a Gold Piece', 244, 'gold>=1']));
def(227, fn('manticore'));
def(228, dice('3d6', 'd228', 'Throw one die three times'), fn('door228'));
def(229, ch('Digging a cesspit all night for food and pay.', ['Take the job', 201], ['Look for the inn', 134]));
def(230, ch('A mug of ale is 2 Gold Pieces.', ['Pay, drink and talk', [gold(-2), to(191)], 'gold>=2'], ['You have something for him', 182], ['You cannot afford a drink', 92, 'gold<2']));
def(231, chs('Elvins are pelting you with acorns!', 'ZIP 359 FOF 408 WOK 296 HOP 382 YAG 340', ['Use no spell', 85]));
def(232, ch('Torrepani, a village of depressed Svinns.', ['Head for the inn', 267], ['Try to make contact', 282]));
def(233, {t:'wDrop', n:'Axe'}, st(2, 'a free mug of ale'), item('Waterfall Pass'), flag('vik'), note('In Kharé, VIK will be given as a spell option: choose it to use Glandragor\'s friend.'), fn('glandSword'), lk(3), ch('Where now?', ['The Crystal Waterfall', 102], ['The inn', 92]));
def(234, ch('A giant gate, and two caves above.', ['The right-hand cave', 207], ['The left-hand cave', 221], ['Go on past the caves', 82]));
def(235, ch('She orders you back.', ['See what she wants after all', 243], ['Go on regardless', 269]));
def(236, luck(118, 223));
def(237, to(220));
def(238, st(-2), lk(-1), to(38));
def(239, chs('A pitch-black passage.', 'SUS 372 FAR 349 FIX 422 BAG 398 HOW 454', ['Grope down it in the dark', 6], ['Go back through the room to the junction', 120]));
def(240, ch('Ragnar\'s Armband, if you free her.', ['Try to open the cage', 4], ['Double-cross her and search for it', 213]));
def(241, ch('Defend yourself.', ['Draw your weapon', 2], ['Cast a spell', 275, 'wiz']));
def(242, DEAD);
def(243, ch('Two large cups and a tiny one.', ['Switch your cup with hers', 48], ['Drink the one she gave you', 146]));
def(244, gold(-1), item('Copper Key (206)'), note('He watched prisoners in Kharé\'s gaol: the key may help if the city guards catch you.'), to(58));
def(245, to(237));
def(246, ch('Heads on poles and a warning X.', ['The right-hand path', 68], ['The left-hand path down the hill', 40]));
def(247, item('Cloth Skullcap'), to(75));
def(248, item('Vial of Glue', 'Nose Plugs', 'Pebbles'), to(87));
def(249, drop('Musical Pipe'), item('Bamboo Flute'), to(126));
def(250, ch('Out of Lea-Ki.', ['The path down the hill', 176], ['The path along the crest', 188]));
def(251, chs('A face forms in the smoke!', 'FOG 455 MAG 403 RIS 293 RAN 377 GAK 354', ['Try to escape from the room', 124]));
def(252, ch('Fight it.', ['With your weapon', 20], ['With a spell', 166, 'wiz']));
def(253, st(-2), lk(-1), to(38));
def(254, roll('1d6', 'You are lost: roll a die for the way you go', [1,2,68], [3,4,13], [5,6,98]));
def(255, ch('A filthy Goblin behind a desk.', ['Get ready to fight him', 47], ['Leave as he wishes', 120]));
def(256, DEAD);
def(257, ch('The inn.', ['Sit down and eat (1 Gold Piece)', 116, 'afford:1'], ['Buy two meals\' worth of Provisions (2 Gold Pieces)', [{t:'pay', n:2}, {t:'prov', n:2}, {t:'again', to:257}], 'afford:2'], ['Go on', 131]));
def(258, fn('scorpion'));
def(259, to(202));
def(260, libra, ch('Back in the large chamber.', ['The right-hand path', 3], ['The left-hand path', 16]));
def(261, st(-2), {t:'dropAll', keep:['Ragnar\'s Armband of Swordmastery', 'Lucky Charm']}, {t:'goldAll'}, {t:'prov', n:-99}, fn('loseSpares'), to(131));
def(262, lk(2), to(220));
def(263, gold(3), fn('wake'), to(208));
def(264, ch('The quartermaster\'s goods.', ['A herbalist\'s potion', 107], ['A fine-edged broadsword', 214], ['A musical pipe', 22], ['An axe with strange carvings', 141], ['A bag of teeth', 5], ['A fine, glittering jewel', 60], ['None of these', 163]));
def(265, gold(8), ch('The Giant\'s pouch held 8 Gold Pieces.', ['Take a tooth from the Giant', [item('Giant\'s Tooth'), {t:'again', to:265}], '!has:Giant\'s Tooth'], ['Eat from the huge loaf', 284], ['Go on', 250]));
def(266, ch('Ale is 1 Gold Piece.', ['Pay and sit by the old wrinkled man', [gold(-1), to(192)], 'gold>=1'], ['Pay and sit by the younger man', [gold(-1), to(96)], 'gold>=1'], ['You cannot afford it: leave', 62, 'gold<1']));
def(267, fn('inn', {meal:3, n:2, n2:1, bed:5, bedTo:8, out:[['Leave the village and sleep rough', 35]]}));
def(268, chs('The door is locked.', 'DOM 351 PAP 311 HUF 374 HOW 449 DOP 291', ['Charge the door', 93]));
def(269, luck(276, [DEAD], 'A tree is falling on you: Test your Luck'));
def(270, ch('The bees swarm round you.', ['Roll one die', [fn('bees')]]), ch('The hive is down: wax and honey.', ['Take the wax and the honey', [item('Beeswax'), flag('wax', 2), {t:'prov', n:1}, note('The honey will make one meal.')]], ['Take only the wax', [item('Beeswax'), flag('wax', 2)]], ['Take only the honey', [{t:'prov', n:1}]], ['Leave them', []]), to(9));
def(271, to(158));
def(272, DEAD);
def(273, libra, ch('A ladder of snakes!', ['The right-hand passage', 3], ['The left-hand passage', 16]));
def(274, drop('Herbalist\'s Potion'), item('Blimberry Juice'), note('Drink it any time but in battle to restore 3 Stamina, or use it in sorcery.'), to(126));
def(275, chs('A two-tailed Serpent grips your arm.', 'KIL 314 SUN 404 GOP 334 LAW 355 HOW 426', ['Arm yourself', 2]));
def(276, iff('war', [note('A warrior has no escape from the blast.'), DEAD], [chs('Gaza Moon\'s lightning flies at you!', 'ZIP 322 GUM 434 LAM 418 FIL 304 SUS 392', ['You know none of these', [DEAD]])]));
def(277, ch('The fall: will you be hurt?', ['Roll two dice', [fn('fall277')]]));
def(278, to(54));
def(279, ch('Captured by Elvins.', ['Perform magic tricks for them', 132], ['Don\'t', 218]));
def(280, fn('merchHub'));
def(281, luck([to(148)], 12));
def(282, to(71));
def(283, eat(2, 1, 'You may eat before you sleep'), flag('n123', 2), call(123), fn('nightRest'), to(31));
def(284, ate(2, 2), to(250));
def(285, chs('The Ogre.', 'WOK 400 WAL 352 KIL 331 DIM 375 ROK 312', ['Fight it', [fight(foe('Ogre', 8, 7), {win:15})]]));
def(286, note('While Jann is with you, your magic will not work.'), to(197));
def(287, cost(5), {t:'again', to:87});
def(288, cost(4), to(131));
def(289, cost(5), {t:'again', to:47});
def(290, cost(5), to(277));
def(291, cost(2), to(39));
def(292, cost(2), to(196));
def(293, cost(5), to(124));
def(294, cost(5), {t:'again', to:203});
def(295, cost(2), {t:'num', q:'Note a number from 1 to 6 for the real you', min:1, max:6, k:'n295', btn:'That one'}, dice('1d6', 'd295', 'Roll a die: which image does it go for?'), fn('six295'));
def(296, cost(1), iff('gold>=1', [gold(-1), to(7)], [to(85)]));
def(297, cost(4), to(169));
def(298, cost(2), st(2, 'half a night\'s sleep'), to(263));
def(299, cost(1), iff('has:Blimberry Juice', [drop('Blimberry Juice'), to(220)], [{t:'again', to:158}]));
def(300, cost(1), {t:'again', to:220});
/* sections 301 to 456: mostly what your spells do */
const ASSN = o => fight(foe('Assassin', 8, 6), Object.assign({win:153, spare:{at:3, minSt:6, to:A(187), label:'Spare his life (he is down to 3 Stamina or less and you have at least 6)'}}, o||{}));
const ELVIN = o => fight(foe('Elvin', 6, 4), Object.assign({foeSkMod:2, note:'Its speed adds 2 to its Attack Strength.', win:121}, o||{}));
const GOBS = o => fight([foe('First Goblin', 5, 4), foe('Second Goblin', 6, 4), foe('Third Goblin', 5, 5)], Object.assign({mode:'seq', win:155}, o||{}));
const MANT = [['Fight it with your weapon', 227], ['Cast an attacking spell', 364]];
def(301, cost(1), to(227));
def(302, cost(1), st(-6, 'the Manticore\'s sting'), ch('The Manticore.', ...MANT));
def(303, cost(1), iff('has:Pebbles', [drop('Pebbles'), ch('The snakes fall back, but you cannot climb out.', ['Call on Libra', [libra, to(273)], 'libra'], ['There is nothing else you can do', [DEAD]])], [{t:'again', to:63}]));
def(304, cost(5), DEAD);
def(305, cost(4), note('Jann\'s aura: you cannot cast spells while the Minimite is with you.'), ASSN());
def(306, cost(4), to(171));
def(307, DEAD);
def(308, cost(1), iff('has:Bamboo Flute', [to(131)], [st(-3, 'the Bandits attack'), {t:'again', to:104}]));
def(309, cost(1), st(-3, 'the Goblin attacks'), {t:'again', to:47});
def(310, cost(5), {t:'again', to:66});
def(311, cost(5), {t:'again', to:268});
def(312, cost(1), st(-2, 'the Ogre\'s fist'), {t:'again', to:285});
def(313, cost(5), {t:'again', to:166});
def(314, cost(5), {t:'again', to:275});
def(315, cost(5), {t:'again', to:74});
def(316, cost(2), to(196));
def(317, cost(4), fight(foe('Troll Sentry', 8, 7), {phase:{rounds:4, sk:4}, preRound:'troll317', note:'Under your spell it fights at Skill 4 for 4 rounds; after that a die before each round: odd, it still has no halberd; even, it has it back (Skill 8).', win:177}));
def(318, cost(4), st(3, 'the sleep you would have lost'), to(263));
def(319, cost(1), to(256));
def(320, cost(5), {t:'again', to:4});
def(321, cost(2), ch('Jann says not to waste spells while he is about.', ['Go on through the field', 73], ['Go back and take the other path', 51]));
def(322, cost(5), DEAD);
def(323, cost(4), ch('The boulder bounces back up the slope.', ['Back to the last junction: take the other fork', 63], ['Back to the main chamber: take the other passage', 16]));
def(324, cost(1), to(64));
def(325, cost(2), flag('doz325'), ch('The Manticore moves slowly.', ...MANT));
def(326, cost(5), to(307));
def(327, cost(5), {t:'again', to:104});
def(328, cost(1), iff('has:Beeswax', [fn('wax'), fight(foe('Goblin', 7, 6), {dmgMul:2, note:'Your sword is razor-sharp: double damage.', win:186})], [st(-3, 'the Goblin attacks'), {t:'again', to:47}]));
def(329, cost(1), DEAD);
def(330, cost(1), flag('m277', 3), to(277));
def(331, cost(5), {t:'again', to:285});
def(332, cost(1), to(20));
def(333, cost(4), to(112));
def(334, cost(5), {t:'again', to:275});
def(335, cost(4), to(50));
def(336, cost(5), {t:'again', to:220});
def(337, cost(5), {t:'again', to:158});
def(338, cost(4), fight(foe('Hill Giant (no club)', 6, 11), {win:265}));
def(339, cost(1), iff('has:Bamboo Flute', [to(169)], [st(-2, 'the Wood Golem'), {t:'again', to:87}]));
def(340, cost(5), {t:'again', to:231});
def(341, cost(5), ch('Nothing happens.', ['Go on through the field', 73], ['Go back and take the other path', 51]));
def(342, cost(1), {t:'again', to:117});
def(343, cost(1), DEAD);
def(344, cost(5), DEAD);
def(345, cost(5), ch('You duck the tail.', ...MANT));
def(346, cost(4), to(420));
def(347, cost(1), to(307));
def(348, cost(4), st(-2, 'a Bandit\'s sword'), {t:'again', to:104});
def(349, cost(1), st(-2), {t:'again', to:239});
def(350, cost(5), {t:'again', to:66});
def(351, cost(5), {t:'again', to:268});
def(352, cost(4), ch('A gem on the table, worth 10 Gold Pieces.', ['Grab it', [item('Gem worth 10 Gold Pieces')]], ['Leave it', []]), to(144));
def(353, cost(1), st(-1, 'tighter bonds'), to(218));
def(354, cost(1), to(124));
def(355, cost(4), to(137));
def(356, cost(2), ch('You are three times your size.', ['Attack it', [ELVIN({skMul:2})]], ['Test your Luck', [luck([to(148)], [ELVIN({skMul:2})])]]));
def(357, cost(5), to(112));
def(358, cost(1), st(-2, 'the first Goblin'), GOBS());
def(359, cost(1), to(85));
def(360, cost(1), iff('has:Beeswax', [fn('wax'), flag('raz142'), to(142)], [{t:'again', to:4}]));
def(361, cost(1), iff('has:Giant\'s Tooth', [drop('Giant\'s Tooth'), fight(foe('Hill Giant', 9, 11), {champs:[foe('Magical Giant', 8, 9)], note:'Your Giant fights first. If it falls, you finish the fight.', win:265})], [to(256)]));
def(362, cost(1), {t:'again', to:201});
def(363, cost(1), st(-2, 'the Troll'), fight(foe('Troll', 8, 7), {win:177}));
def(364, chs('Cast an attacking spell.', 'YOB 388 KIN 301 HOT 346 GOB 369 KIL 395', ['Draw your weapon', 227]));
def(365, cost(4), ch('The water drains away.', ['Back to the junction: take the other fork', 151], ['Back to the main chamber: take the other passage', 3]));
def(366, cost(1), ch('The snakes bite.', ['Roll one die', [fn('bites366')]]), {t:'again', to:63});
def(367, cost(1), iff('has:Vial of Glue', [drop('Vial of Glue'), ch('The boulder sticks fast.', ['Back to the junction: take the other fork', 63], ['Back to the main chamber: take the other passage', 16])], [to(83)]));
def(368, cost(5), {t:'again', to:117});
def(369, fn('gobArmy', {foe:foe('Manticore', 12, 18), sting:true, win:456, lose:[ch('The Manticore has beaten your Goblins.', ['Finish it with your sword', 227], ['Cast another spell', 420])], none:[{t:'again', to:364}]}));
def(370, cost(5), to(307));
def(371, cost(1), st(-3, 'the Bandits attack'), {t:'again', to:104});
def(372, cost(2), ch('A voice inside warns you not to go this way.', ['Go on regardless', 6], ['Turn back', 120]));
def(373, cost(2), to(120));
def(374, cost(1), {t:'again', to:268});
def(375, cost(2), ch('The Ogre is muddled.', ['Fight it now', [fight(foe('Ogre (confused)', 4, 7), {win:15})]], ['Leave the room', 144]));
def(376, cost(5), to(218));
def(377, cost(5), to(124));
def(378, cost(1), st(-3, 'the Elvin'), {t:'again', to:203});
def(379, cost(5), to(112));
def(380, cost(4), to(118));
def(381, cost(5), {t:'again', to:217});
def(382, cost(5), {t:'again', to:231});
def(383, cost(2), fight(foe('Wood Golem', 8, 6), {phase:{rounds:4, sk:4}, win:169}));
def(384, cost(1), st(-2, 'the Giant\'s club'), to(256));
def(385, cost(1), {t:'again', to:158});
def(386, cost(1), iff('gold>=1', [fight(foe('Troll Sentry', 8, 7), {foeSkMod:-2, note:'Your coin-shield: 2 off the Troll\'s Attack Strength.', win:[gold(-1), note('The Gold Piece is now useless metal.'), to(177)]})], [{t:'again', to:99}]));
def(387, cost(2), to(171));
def(388, cost(1), iff('has:Giant\'s Tooth', [drop('Giant\'s Tooth'), fight(foe('Manticore', 12, 18), {champs:[foe('Giant', 8, 9)], onWound:'sting', champLose:[ch('The Manticore has beaten your Giant.', ['Finish it yourself', 227], ['Cast another spell', 420])], win:456})], [to(227)]));
def(389, cost(5), ch('It swings its tail at you.', ...MANT));
def(390, cost(2), luck([{t:'prov', n:-99}, note('The water has spoiled your Provisions.'), ch('The water drains away.', ['Back to the junction: take the other fork', 151], ['Back to the main chamber: take the other passage', 3])], [to(64)]));
def(391, cost(5), DEAD);
def(392, cost(2), DEAD);
def(393, cost(5), {t:'again', to:117});
def(394, cost(2), ch('Jann says not to waste spells while he is about.', ['Go on through the field', 73], ['Go back and take the other path', 51]));
def(395, cost(5), {t:'again', to:364});
def(396, cost(5), {t:'again', to:'123f'});
def(397, cost(5), {t:'again', to:47});
def(398, cost(5), {t:'again', to:239});
def(399, cost(2), to(110));
def(400, cost(1), iff('gold>=1', [fight(foe('Ogre', 8, 7), {foeSkMod:-2, note:'Your coin-shield: 2 off the Ogre\'s Attack Strength.', win:[gold(-1), note('The Gold Piece is now useless metal.'), to(15)]})], [st(-2, 'the Ogre leaps at you'), {t:'again', to:285}]));
def(401, iff('has:Goblin Teeth', [cost(1), fn('useTeeth', {n:1}), to(196)], [st(-2, 'the angry Elvins'), to(218)]));
def(402, cost(1), st(-3, 'the Wolfhound\'s teeth'), fight(foe('Wolfhound', 7, 6), {win:50}));
def(403, cost(2), ch('The Spirit is gone.', ['Try the other box', 258, '!seen:258'], ['Leave the village', 196]));
def(404, cost(1), st(-2, 'the Serpent strikes'), {t:'again', to:275});
def(405, cost(4), to(121));
def(406, cost(2), to(112));
def(407, cost(4), fn('gob407'));
def(408, cost(4), to(7));
def(409, cost(2), flag('aliannaFreed'), ch('Her reward.', ['A magical item', 248], ['An aid in combat', 122]));
def(410, cost(1), st(-2, 'the Wood Golem'), {t:'again', to:87});
def(411, cost(2), fight(foe('Hill Giant', 9, 11), {skMul:2, win:265}));
def(412, cost(5), {t:'again', to:201});
def(413, cost(5), {t:'again', to:158});
def(414, cost(5), {t:'again', to:99});
def(415, cost(4), ch('Its sting hits your force-field.', ['Cast an attacking spell', 364], ['Fight it with your weapon', 227]));
def(416, cost(5), to(64));
def(417, cost(5), ch('The snakes bite.', ['Roll one die', [fn('bites417')]]), {t:'again', to:63});
def(418, cost(5), DEAD);
def(419, cost(1), ch('Nothing happens.', ['Go on through the field', 73], ['Go back and take the other path', 51]));
def(420, chs('Choose your spell, if you have the Stamina for it.', 'ZIP 347 NIT 326 FIF 436 WAL 447 SUD 370', ['Fight the creature with your weapon', 227]));
def(421, cost(1), st(-2, 'the night creature'), {t:'again', to:'123f'});
def(422, cost(1), st(-2), {t:'again', to:239});
def(423, cost(2), note('A voice tells you to cast DOP to open the door, unless you are strong enough to break it down.'), {t:'again', to:66});
def(424, cost(2), flag('m277', -3), flag('safe277'), to(277));
def(425, fn('gobArmy', {foe:foe('Wolfhound', 7, 6), win:50, mine:true, none:[st(-5, 'the Wolfhound leaps at your throat'), fight(foe('Wolfhound', 7, 6), {win:50})]}));
def(426, cost(2), to(94));
def(427, cost(5), {t:'again', to:166});
def(428, cost(5), ch('The Goblins are on you.', ['Test your Luck to avoid the attack', [luck([{t:'again', to:217}], [st(-2, 'the Goblins'), {t:'again', to:217}])]], ['Take the blow', [st(-2, 'the Goblins'), {t:'again', to:217}]]));
def(429, cost(1), {t:'again', to:4});
def(430, cost(5), to(256));
def(431, cost(4), flag('fof431'), to(79));
def(432, cost(5), DEAD);
def(433, cost(4), ch('The snakes back away, but how will you get out?', ['Call on Libra', [libra, to(273)], 'libra'], ['There is nothing else you can do', [DEAD]]));
def(434, cost(1), DEAD);
def(435, cost(5), ch('Nothing happens.', ['Go on through the field', 73], ['Go back and take the other path', 51]));
def(436, cost(5), to(307));
def(437, cost(5), {t:'again', to:'123f'});
def(438, cost(4), to(186));
def(439, cost(5), to(277));
def(440, cost(5), {t:'again', to:74});
def(441, cost(1), iff('gold>=1', [ELVIN({foeSkMod:0, note:'Its speed adds 2, your coin-shield takes 2 away.', win:[gold(-1), note('The Gold Piece is no longer usable.'), to(121)]})], [st(-2, 'the Elvin cuts you'), {t:'again', to:203}]));
def(442, cost(1), iff('has:Beeswax', [fn('wax'), GOBS({dmgMul:2, note:'Your sword is razor-sharp: double damage.'})], [note('You think your weapon is sharper, but it is not.'), GOBS()]));
def(443, cost(5), {t:'again', to:4});
def(444, cost(5), {t:'again', to:201});
def(445, cost(5), to(64));
def(446, cost(5), DEAD);
def(447, cost(4), to(456));
def(448, cost(4), ret);
def(449, cost(2), ch('A voice says to leave the mine.', ['Heed it and leave', 144], ['Keep trying the door', [{t:'again', to:268}]]));
def(450, cost(1), to(112));
def(451, cost(5), {t:'again', to:220});
def(452, cost(1), {t:'again', to:117});
def(453, cost(2), ch('You grow to three times your size.', ['Test your Luck', [luck([ret], [fn('nightFoe', {skMul:2})])]], ['Fight it, at double Skill', [fn('nightFoe', {skMul:2})]]));
def(454, cost(2), ch('You feel calm one way, a hot sweat the other.', ['Press on through the door', 6], ['Go back through the room', 120]));
def(455, cost(2), to(196));
def(456, {t:'restore'}, {t:'cure', x:'The Svinn healing-priest cures your diseases and lifts your curses.'}, iff('f:jann', [unflag('jann'), note('The priest rids you of Jann.')]), gold(10), item('Large Key (Kharé city gates)'), flag('gateKey'), note('At Kharé\'s south gate in the next book, you may turn to 12 to use this key.'), fn('lkInit'), end('win', 'The Svinn girl is home and Torrepani celebrates. You set out across the rice fields towards Kharé.'));
/* ---------- the book's own rules ---------- */
const PG = [14,14,15,15,15,15,15,15,15,15,15,15,16,16,16,16,16,17,17,17,17,17,17,17,17,17,18,18,18,18,19,19,19,19,19,19,19,19,19,20,20,20,20,21,21,21,21,21,21,21,21,22,22,22,22,22,23,23,23,23,23,23,23,24,24,24,24,25,25,25,25,25,25,26,26,26,27,27,27,27,28,28,28,28,28,28,28,29,29,29,29,30,30,30,30,30,30,30,30,31,31,31,31,31,32,32,32,32,32,32,32,33,33,33,34,34,34,34,34,34,34,34,34,35,35,35,36,36,36,36,36,36,36,37,37,37,37,37,37,37,37,38,38,38,38,38,38,38,39,39,39,39,40,40,40,40,40,40,40,41,41,41,41,42,42,42,42,42,42,42,42,42,43,43,43,43,43,43,44,44,44,44,44,45,45,45,46,46,46,46,46,46,46,46,47,47,47,47,47,48,48,48,48,48,48,48,48,49,49,49,49,49,50,50,50,50,50,50,50,50,51,51,51,52,52,52,52,52,52,52,52,53,53,53,54,54,54,54,54,54,54,54,54,55,55,55,55,56,56,56,56,56,56,56,56,57,57,57,57,58,58,58,58,58,58,58,59,59,59,59,59,60,60,60,60,60,60,60,60,61,61,61,62,62,62,62,62,62,62,62,62,62,63,63,63,63,63,63,63,63,64,64,64,64,64,64,64,64,65,65,65,65,65,66,66,66,66,66,66,66,66,66,66,67,67,67,67,67,67,67,67,67,67,68,68,68,68,68,68,68,69,69,69,69,69,69,69,69,69,69,69,69,69,70,70,70,70,70,70,71,71,71,71,71,71,71,71,71,72,72,72,72,72,72,72,72,72,72,72,73,73,73,73,73,73,73,73,73,73,74,74,74,74,74,74,74,74,74,74,74,75,75,75,75,75,75,75,76,76,76,76,77,77,77,77,77,77,77,77,77,77,77,77,77,78,78,78,78,78,79,79,79,79,79,79,79,79,79,79,79,79,79,79,80,80,80,80,80,80,80,80,80,80,80,80,80,81];
const ROW123 = 'RAN 396 GUM 421 LAW 448 WIK 437 BIG 453';
const NIGHT = {1:['Giant Bat',5,5], 2:['Giant Bat',5,5], 3:['Wolfhound',7,6], 4:['Werewolf',8,9]};
const MLAB = {potion:['The herbalist\'s potion',107], sword:['The broadsword',214], pipe:['The musical pipe',22], axe:['The axe',141], teeth:['The bag of teeth',5], jewel:['The jewel',60]};
const keysOf = c => (c.inv||[]).filter(x => /key/i.test(x) && /\((\d+)\)/.test(x));
const nGob = c => (c.inv||[]).includes('Goblin Teeth') ? (+(c.sf && c.sf.nGob) || 0) : 0;
function setGob(c, h, n){ h.F(c).nGob = Math.max(0, n); const has = h.has(c, 'Goblin Teeth'); if(n > 0 && !has) c.inv.push('Goblin Teeth'); if(n <= 0 && has) h.dropItem(c, 'Goblin Teeth'); }
const fnx = {
  noop:() => [],
  useKey(c, st){ const ks = keysOf(c); return [ch('Which key?', ...ks.map(k => { const n = +k.match(/\((\d+)\)/)[1]; return [k + ': turn to ' + (n - st.sub), [to(n - st.sub)]]; }), ['None of them', [{t:'again', to:c.g.sec}]])]; },
  buyRoll(c, st, h){ const p = +h.F(c)[st.k] || 0; return [ch('The price is ' + p + ' Gold Piece' + (p===1?'':'s') + '.', ['Pay it', [{t:'pay', n:p}, item(st.item), flag(st.flag), flag('boughtAny'), to(st.back)], 'afford:' + p], ['Don\'t buy', [to(st.back)]])]; },
  byRoll(c, st, h){ const v = +h.F(c)[st.k] || 1; for(const [lo,hi,to2] of st.tbl) if(v>=lo && v<=hi) return [to(to2)]; return []; },
  merch(c, st, h){ const F = h.F(c); if(!F['m_'+st.k]){ F['m_'+st.k] = true; F.n280 = (+F.n280||0) + 1; } return []; },
  merchHub(c, st, h){ const F = h.F(c); if((+F.n280||0) >= 3){ h.say(c, 'You have looked at three things: the merchant will show you no more.'); return [to(91)]; }
    return [ch('Look at something else?', ...Object.entries(MLAB).filter(([k]) => !F['m_'+k]).map(([k, v]) => [v[0], [to(v[1])]]), ['Leave the merchant', [to(91)]])]; },
  hungry(c, st, h){ const F = h.F(c); if(!F.ate){ h.say(c, 'You did not eat yesterday.'); h.chg(c, 'st', -3, {why:'hunger'}); } if(F.plague) h.chg(c, 'st', -3, {why:'the plague'}); F.ate = false; if(+c.st <= 0){ h.finish(c, 'dead', 'You do not survive the night\'s hunger and sickness.'); return 'stop'; } return []; },
  wake(c, st, h){ const F = h.F(c); if(F.plague) h.chg(c, 'st', -3, {why:'the plague'}); F.ate = false; if(+c.st <= 0){ h.finish(c, 'dead', 'The plague takes you.'); return 'stop'; } return []; },
  nightRest(c, st, h){ const F = h.F(c); const n = F._enc ? 1 : 2; delete F._enc; h.chg(c, 'st', n, {why:n===2 ? 'a peaceful night' : 'a disturbed night'}); return []; },
  night(c, st, h){ const F = h.F(c), m = +F.n123 || 0, r = h.d6(), v = r + m; delete F.n123; h.rec('Night creatures', [r], 6, m); if(!NIGHT[v]){ h.say(c, 'Night creatures: ' + v + '. Nothing comes.'); return [ret]; } F._nc = v; F._enc = true; h.say(c, 'Night creatures: ' + v + ': a ' + NIGHT[v][0] + '!'); return [to('123f')]; },
  nightFoe(c, st, h){ const x = NIGHT[+h.F(c)._nc] || NIGHT[1], fo = foe(x[0], x[1], x[2]); const fi = fight(fo, {win:[ret], skMul:st.skMul}); if(st.skMul) return [fi]; return [chs('A ' + x[0] + ' attacks in the night.', ROW123, ['Fight it', [fi]])]; },
  inn(c, st, h){ const F = h.F(c), o = [];
    if(!F._innAte && st.meal) o.push(['Eat a meal (' + st.meal + ' Gold Piece' + (st.meal===1?'':'s') + ')', [{t:'pay', n:st.meal}, fn('innMeal', {n:st.n||2, n2:st.n2==null?1:st.n2}), flag('_innAte'), {t:'again', to:c.g.sec}], 'afford:' + st.meal]);
    if(st.bed) o.push(['Stay the night (' + st.bed + ' Gold Pieces)', [unflag('_innAte')].concat(st.bedPay===false ? [] : [{t:'pay', n:st.bed}]).concat(st.bedSt ? [{t:'st', n:st.bedSt, why:'a good night\'s rest'}] : []).concat([to(st.bedTo)]), 'afford:' + st.bed]);
    for(const x of st.out||[]) o.push([x[0], [unflag('_innAte'), to(x[1])]]);
    return [ch('The inn.', ...o)]; },
  innMeal(c, st, h){ const F = h.F(c); let n = F.ate ? st.n2 : st.n; if(h.has(c, 'Bomba')){ h.dropItem(c, 'Bomba'); n *= 2; h.say(c, 'You eat the Bomba with your meal.'); } F.ate = true; h.chg(c, 'st', n, {why:'the meal'}); return []; },
  smash(c, st, h){ const F = h.F(c), r = h.roll(2), m = F.raz142 ? -2 : 0, t = r[0] + r[1] + m, first = !F._s142; F._s142 = (+F._s142||0) + 1; h.rec('Smash the lock', r, 6, m); const ok = t < +c.sk;
    const w = c.sorW; if(!(ok && first && F.raz142) && w){ w.blunt = (+w.blunt||0) + 1; h.say(c, 'The blow blunts your ' + w.n + ': 1 less Skill while you use it.'); } delete F.raz142;
    h.say(c, 'You roll ' + t + ' against your Skill of ' + c.sk + ': ' + (ok ? 'the lock breaks!' : 'it holds.'));
    if(ok){ delete F._s142; return [to(90)]; } return [ch('The lock holds.', ['Try again', [fn('smash')]], ['Give up and leave the house', [unflag('_s142'), to(278)]])]; },
  teeth(c, st, h){ setGob(c, h, nGob(c) + st.n); h.say(c, 'You take ' + st.n + ' Goblin teeth (' + nGob(c) + ' now).'); return []; },
  teethBag(c, st, h){ const F = h.F(c), K = [['Death-hound Teeth','Several Death-hound teeth'],['Ape Teeth','Three Ape teeth'],['Goblin Teeth','Four Goblin teeth'],['Snattacat Teeth','Two Snattacat teeth'],["Giant's Tooth","A large Giant's molar"]];
    return [ch('Take any or all of the teeth.', ...K.filter(([k]) => !F['tb_'+k]).map(([k, l]) => [l, [flag('tb_'+k), k==='Goblin Teeth' ? fn('teeth', {n:4}) : item(k), fn('teethBag')]]), ['That is all', [to(126)]])]; },
  useTeeth(c, st, h){ setGob(c, h, nGob(c) - st.n); return []; },
  loseWeapon(c, st, h){ const w = c.sorW; if(w) h.say(c, 'You have left your ' + w.n + ' behind.'); if((c.sorWs||[]).length){ c.sorW = c.sorWs.shift(); h.say(c, 'You take your spare ' + c.sorW.n + ' from your pack.'); } else { c.sorW = null; h.say(c, 'Without a weapon you fight at 4 less Skill until you find one.'); } return []; },
  loseSpares(c){ c.sorWs = []; return []; },
  skCurse(c, st, h){ const F = h.F(c); F.skCurse = (+F.skCurse||0) + st.n; h.chg(c, 'sk', -st.n, {why:'the curse'}); return []; },
  ransack(c, st, h){ const F = h.F(c); if(!c.g._rq){ c.g._rq = (c.inv||[]).slice().concat(+c.gold>0 ? ['$gold'] : []).concat(+c.prov>0 ? ['$prov'] : []); }
    if(!c.g._rq.length){ delete c.g._rq; return []; } return [ch('The next item.', ['Test your Luck for it', [fn('ransack1')]])]; },
  ransack1(c, st, h){ const x = c.g._rq.shift(), r = h.roll(2), m = F0(c).luckyCharm ? -1 : 0, t = r[0]+r[1]+m, ok = t <= +c.lk, nm = x==='$gold' ? 'your gold' : x==='$prov' ? 'your Provisions' : x; h.rec('Test your Luck: ' + nm, r, 6, m, ok ? 'Lucky' : 'Unlucky');
    if(ok) h.say(c, 'Lucky (' + t + '): they leave ' + nm + '.'); else { h.say(c, 'Unlucky (' + t + '): they take ' + nm + '.'); if(x==='$gold') c.gold = 0; else if(x==='$prov') c.prov = 0; else h.dropItem(c, x); }
    return [fn('ransack')]; },
  scorpion(c, st, h){ const F = h.F(c), left = 5 - (+F.sc_gold||0), o = [];
    if(left > 0) o.push(['Grab a Gold Piece (' + left + ' left): Test your Luck', [luck([gold(1), fn('scInc', {k:'sc_gold'}), fn('scorpion')], [fn('sting258'), fn('scorpion')])]]);
    if(!F.sc_key) o.push(['Grab the key: Test your Luck', [luck([flag('sc_key'), fn('scorpion')], [fn('sting258'), fn('scorpion')])]]);
    o.push(['Finished with this box', F.sc_key ? [to(199)] : [ch('Done with the box.', ['Try the other box', [to(251)], '!seen:251'], ['Leave the village', [to(196)]])]]);
    return [ch('A Scorpion guards 5 Gold Pieces and a key.', ...o)]; },
  scInc(c, st, h){ const F = h.F(c); F[st.k] = (+F[st.k]||0) + 1; return []; },
  sting258(c, st, h){ const n = Math.floor(+c.st / 2); h.chg(c, 'st', -n, {why:'the Scorpion\'s sting: half your Stamina'}); if(+c.st <= 0){ h.finish(c, 'dead'); return 'stop'; } return []; },
  manticore(c, st, h){ const F = h.F(c), ph = F.doz325 ? {rounds:4, mul:0.5} : null; delete F.doz325; return [fight(foe('Manticore', 12, 18), Object.assign({onWound:'sting', note:'Each time it wounds you, roll a die: 5 or 6 is its poisoned tail, 6 Stamina instead of 2 unless you Test your Luck and are Lucky.', win:456}, ph ? {phase:ph} : {}))]; },
  sting(c, st, f, r, h){ const p = f.pend;
    if(!r) return {label:'Roll a die for the Manticore\'s tail: 5 or 6 is the poisoned sting', n:1};
    if(!p.stage){ const v = r[0]; if(v < 5){ h.say(c, 'A ' + v + ': an ordinary blow.'); return null; }
      if(p.who==='you') return {label:'The poisoned sting! Test your Luck: Lucky, and it is an ordinary wound', n:2, stage:'luck'};
      const ch2 = f.champs.find(x => x.id===p.who); if(ch2){ if(st.stingKill){ ch2.st = 0; h.say(c, 'A ' + v + ': the sting kills ' + ch2.n + '.'); } else { ch2.st -= 4; h.say(c, 'A ' + v + ': the poisoned sting, 6 in all to ' + ch2.n + '. Stamina ' + Math.max(0, ch2.st) + '.'); } } return null; }
    const t = r[0] + r[1] + (F0(c).luckyCharm ? -1 : 0), ok = t <= +c.lk; c.lk = Math.max(0, +c.lk - 1);
    if(ok) h.say(c, 'Lucky (' + t + '): an ordinary wound.'); else { h.chg(c, 'st', -4, {quiet:true}); h.say(c, 'Unlucky (' + t + '): the poison, 6 in all. Stamina ' + c.st + '.'); } return null; },
  door228(c, st, h){ const v = +h.F(c).d228; if(v < +c.sk){ h.say(c, 'You throw ' + v + ' against your Skill of ' + c.sk + ': the door bursts open.'); h.chg(c, 'sk', -1, {why:'the strain', init:false}); c.skI = +c.skI; return [to(120)]; }
    h.say(c, 'You throw ' + v + ': the door will not budge.'); return [ch('Trapped in the cave-in.', ['Call on Libra', [libra, to(160)], 'libra'], ['There is nothing else you can do', [DEAD]])]; },
  glandSword(c, st, h){ if(!c.sorW){ c.sorW = Object.assign({}, SWD); h.say(c, 'You fight with Glandragor\'s sword now.'); } else { c.sorWs = c.sorWs || []; c.sorWs.push(Object.assign({}, SWD)); h.say(c, 'You carry Glandragor\'s sword as a spare.'); } return []; },
  bees(c, st, h){ const r = h.d6(); h.rec('The bees', [r], 6, 0); if(r <= 4){ h.chg(c, 'st', -r, {why:'bee stings'}); if(+c.st <= 0){ h.finish(c, 'dead'); return 'stop'; } } else h.say(c, 'A ' + r + ': you are not stung.'); return []; },
  fall277(c, st, h){ const F = h.F(c), r = h.roll(2), m = +F.m277 || 0, t = r[0] + r[1] + m, safe = F.safe277; delete F.m277; delete F.safe277; h.rec('The fall', r, 6, m);
    if(r[0]===6 && r[1]===6 && !safe){ h.say(c, 'Double six: you land on your head.'); return [DEAD]; }
    if(t < +c.lk) h.say(c, t + ' against your Luck of ' + c.lk + ': unhurt.'); else if(t === +c.lk){ h.chg(c, 'st', -1, {why:'bruises'}); } else { h.chg(c, 'st', -3, {why:'a twisted arm'}); }
    if(+c.st <= 0) return [DEAD]; return [to(110)]; },
  six295(c, st, h){ const F = h.F(c); return [to(+F.n295 === +F.d295 ? 20 : 193)]; },
  snakes(c, st, h){ return [luck([fn('snk', {ok:1})], [fn('snk', {ok:0})], 'Test your Luck: you need to be Lucky three times running')]; },
  snk(c, st, h){ const F = h.F(c); if(st.ok){ F._s165 = (+F._s165||0) + 1; if(F._s165 >= 3){ delete F._s165; return [to(206)]; } h.say(c, 'Lucky ' + F._s165 + ' time' + (F._s165>1?'s':'') + ' running.'); return [fn('snakes')]; }
    F._s165 = 0; h.chg(c, 'st', -3, {why:'a snake bite'}); if(+c.st <= 0){ h.finish(c, 'dead'); return 'stop'; } return [fn('snakes')]; },
  troll317(c, st, f, h){ const F = h.F(c), x = f.foes[0]; if(f.rnd > 4){ if(!F._t317){ const r = h.d6(); if(r % 2 === 0){ F._t317 = 1; h.say(c, 'Die ' + r + ': the Troll has its halberd back.'); } else h.say(c, 'Die ' + r + ': still no halberd.'); } x.skNow = F._t317 ? 8 : 4; } if(!x.st || x.st <= 0) delete F._t317; return null; },
  wax(c, st, h){ const F = h.F(c); F.wax = (F.wax==null ? 2 : +F.wax) - 1; if(F.wax <= 0){ h.dropItem(c, 'Beeswax'); delete F.wax; } else h.say(c, 'Half your beeswax is left.'); return []; },
  bites366(c, st, h){ const r = h.d6(); h.rec('Snake bites', [r], 6, 0); h.chg(c, 'st', -r, {why:'snake bites'}); if(+c.st <= 0) return [DEAD]; if(r===6) return [luck([], [DEAD], 'A poisonous bite: Test your Luck')]; return []; },
  bites417(c, st, h){ const r = h.d6(); h.rec('Snake bites', [r], 6, 0); if(r===6){ h.say(c, 'A 6: the bites are poisonous.'); return [DEAD]; } h.chg(c, 'st', -r, {why:'snake bites'}); if(+c.st <= 0) return [DEAD]; return []; },
  gobArmy(c, st, h){ const n = nGob(c); if(!n) return st.none || []; return [{t:'num', q:'How many Goblin teeth will you throw down? You have ' + n + '. Each Goblin costs 1 Stamina.', min:1, max:n, k:'_ng', btn:'Cast GOB'}, fn('gobArmy2', {foe:st.foe, sting:st.sting, win:st.win, lose:st.lose, mine:st.mine})]; },
  gobArmy2(c, st, h){ const F = h.F(c), n = Math.max(1, Math.min(nGob(c), +F._ng || 1)); delete F._ng; setGob(c, h, nGob(c) - n); h.chg(c, 'st', -n, {spell:true, why:'one Stamina for each Goblin'}); if(+c.st <= 0){ h.finish(c, 'dead', 'Casting the spell drains the last of your Stamina.'); return 'stop'; }
    const champs = []; for(let i=0;i<n;i++) champs.push(foe('Goblin ' + (i+1), 5, 5));
    return [fight(st.foe, Object.assign({champs, mode:'one', win:A(st.win), note:n + ' Goblins attack one after the other.'}, st.sting ? {onWound:'sting', stingKill:true} : {}, st.mine ? {} : {champLose:st.lose}))]; },
  gob407(c, st, h){ const F = h.F(c); c.g._g407 = c.g._g407 || []; const G = [['Second Goblin', 6, 4], ['Third Goblin', 5, 5]]; const i = c.g._g407.length;
    if(i < 2) return [ch('Will this Goblin flee?', ['Roll two dice', [fn('gob407r', {i})]])];
    const stay = G.filter((g, j) => !c.g._g407[j]); delete c.g._g407; if(!stay.length) return [to(202)]; return [fight(stay.map(g => foe(g[0], g[1], g[2])), {mode:'seq', win:155})]; },
  gob407r(c, st, h){ const G = [['Second Goblin', 6], ['Third Goblin', 5]], g = G[st.i], r = h.roll(2), t = r[0]+r[1], fl = t >= g[1]; h.rec(g[0] + ': does it flee?', r, 6, 0, fl ? 'flees' : 'stays'); h.say(c, g[0] + ': ' + t + (fl ? ', it flees.' : ', it fights on.')); c.g._g407.push(fl); return [fn('gob407')]; },
  lkInit(c, st, h){ c.lkI = +c.lkI + 1; c.lk = Math.max(+c.lk, +c.lkI); h.say(c, 'Initial Luck is now ' + c.lkI + '.'); return []; }
};
const F0 = c => (c.sf = c.sf || {});
const fnDice = {
  night:c => ['Roll one die for night creatures' + ((+F0(c).n123||0) ? ' (+' + F0(c).n123 + ' for your camp)' : ''), 1, '1 or 2 a Giant Bat, 3 a Wolfhound, 4 a Werewolf, 5 or more nothing'],
  smash:c => ['Smash the lock: roll two dice, under your Skill breaks it', 2, 'Skill ' + c.sk + (F0(c).raz142 ? ', and 2 off the roll for your sharpened blade' : '')],
  ransack1:c => ['Test your Luck for: ' + ((x => x==='$gold' ? 'your gold' : x==='$prov' ? 'your Provisions' : x)((c.g._rq||[])[0])), 2, 'Luck ' + c.lk + '. No Luck point lost here.'],
  bees:() => ['Roll one die: 1 to 4 is the Stamina the bee stings cost you', 1, ''],
  fall277:c => ['Throw two dice against your Luck for the fall', 2, 'Luck ' + c.lk + ((+F0(c).m277) ? ' · ' + (F0(c).m277 > 0 ? '+' : '') + F0(c).m277 + ' to the roll' : '')],
  bites366:() => ['Roll one die for the snake bites', 1, ''],
  bites417:() => ['Roll one die for the snake bites', 1, ''],
  gob407r:(c, st) => ['Roll two dice for the ' + (st.i ? 'Third' : 'Second') + ' Goblin: its Skill or more and it flees', 2, '']
};
window.BOOKS.sor1 = {id:'sor:1', sys:'sor', title:'The Shamutanti Hills', series:'Sorcery!', start:'start', next:'sor2', S, fn:fnx, fnDice, curses:['plague','xloss','skCurse'], magicItems:['Blimberry Juice','Nose Plugs','Bamboo Flute','Goblin Teeth',"Giant's Tooth",'Pebbles','Sand','Vial of Glue','Cloth Skullcap','Beeswax','Death-hound Teeth','Ape Teeth','Snattacat Teeth'],
  startLine:'You set out from the Outpost Settlement for the Cantopani Gate.',
  test(c, t){ if(t==='key') return keysOf(c).length > 0; },
  sectionLabel:id => String(id).replace(/[a-z]+$/, ''),
  pdfPage:(s, np) => s==='start' ? 14 : PG[parseInt(s, 10)] || 14,
  pdfPages:[82],
  statusLines(c){ const F = F0(c), r = []; if(F.jann) r.push(['With you', 'Jann the Minimite: your spells will not work']); if(nGob(c)) r.push(['Goblin teeth', String(nGob(c))]); if(F.wax) r.push(['Beeswax', F.wax==1 ? 'half left' : 'enough for two spells']);
    const cu = []; if(F.plague) cu.push('plague (−3 Stamina each morning)'); if(F.xloss) cu.push('Curse of Mananka (1 more off every Stamina loss)'); if(F.skCurse) cu.push('Curse of Alianna (−2 Skill)'); if(cu.length) r.push(['Afflictions', cu.join('; ')]);
    r.push(['Today', F.ate ? 'you have eaten' : 'you have not eaten yet']); return r; }
};
})();
