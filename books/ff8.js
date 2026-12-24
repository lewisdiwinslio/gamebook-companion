/* Steve Jackson (the American game designer), Scorpion Swamp (Fighting Fantasy 8, Puffin, 1984). Sections 1 to 400.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by sorg.js in Fighting Fantasy mode. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const st = (n, why) => ({t:'st', n, why}), lk = (n, why) => ({t:'lk', n, why}), sk = (n, why) => ({t:'sk', n, why});
const gold = (n, q) => ({t:'gold', n, q});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const luck = (y, n, q) => ({t:'luck', y:A(y), n:A(n), q});
const foe = (n, sk, st, o) => Object.assign({n, sk, st}, o||{});
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes: Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','lose','after','lowTo']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); return f; };
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const restore = a => ({t:'restore', a});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const I = {berry:'Antherica Berry', magnet:'Golden Magnet', jewel:'Violet Jewel', chain:'Gold Chain', horn:'Horn of a Unicorn', claws:'Dire Beast Claws', seeds:'Sword Tree Seeds', cloak:'Red Cloak', helmet:'Ranger\u2019s Helmet', dagger:'Dagger', prov:'Provisions (the Ranger\u2019s)', feathers:'Parrot Feathers',
  amWolf:'Wolf Amulet', amFrog:'Frog Amulet', amFlower:'Flower Amulet', amSpider:'Spider Amulet', amBird:'Bird Amulet', amFalse:'False Bird Amulet', chainmail:'Chainmail'};
const AMULETS = [I.amWolf, I.amFrog, I.amFlower, I.amSpider, I.amBird];
const SPELL = s => s + ' Spell';
const KINDS = {N:['Skill', 'Stamina', 'Luck', 'Fire', 'Ice', 'Illusion'], G:['Friendship', 'Growth', 'Bless'], E:['Fear', 'Withering', 'Curse']};
const ALLSP = [...KINDS.N, ...KINDS.G, ...KINDS.E];
/* an option that casts a spell: shown only when you hold that Spell Gem */
const sp = (s, label, n) => [label, [fn('cast', {s}), to(n)], 'spell:' + s];
/* a numbered clearing: "If you have been here before, turn to …" */
const CLEAR = (n, before, ...steps) => iff('f:c' + n, [to(before)], [flag('c' + n), ...steps]);
const F0 = c => (c.sf = c.sf || {});
const inv = c => c.inv || [];
const num = v => +v || 0;
const amCount = c => AMULETS.filter(x => inv(c).includes(x)).length;
const MAGIC = c => inv(c).filter(x => / Spell$/.test(x) || AMULETS.includes(x) || [I.magnet, I.horn, I.amFalse].includes(x) || /^Potion of /.test(x));
const TRADE = c => inv(c).filter(x => / Spell$/.test(x) || AMULETS.includes(x) || [I.magnet, I.horn, I.amFalse, I.jewel].includes(x) || /^Potion of /.test(x));
def('start', note('You start with a sword, chainmail and a backpack, and the Brass Ring: you always know which way is north, and it grows warm near evil. There are no Provisions in this book: Skill, Stamina and Luck Spells are your healing, and you may cast them on yourself (from Items) at any time except in a battle.'), to(1));
def(1, ch('The villagers of Fenmarge will not let you go.', ['Challenge them for their impertinence', 48], ['Politely explain that you are determined', 95]));
def(2, ch('Poomchukker offers you a hundred pieces of gold for the Brass Ring.', ['Accept his offer', 49], ['Turn him down', 173]));
def(3, end('dead', 'Stuck in a mud-hole, you are eaten by rats. Next time, take some more magic with you.'));
def(4, ch('Grimslade sets a Statue of a Goblin on you.', ['Fight the Statue', 284], ['Attack Grimslade himself', 123]));
def(5, luck([to(273)], [to(297)]));
def(6, ch('Selator asks: \u2018Have you got the berry?\u2019', ['You have the purple berry of the Antherica plant', 175, 'has:' + I.berry], ['You have not', 52, '!has:' + I.berry]));
def(7, ch('Grimslade offers 250 gold pieces for what you have.', ['Accept', 266], ['Remind him that he promised you more', 207]));
def(8, ch('Poomchukker will trade a healing potion for any of his magic gems you have left.', ['Trade your remaining spell gems for the potion', 141, 'anyspell'], ['Explain that you have used them all', 316, '!anyspell'], ['Attack Poomchukker', 341]));
def(9, note('You will always know which way is north, but you must still make a map.'), to(195));
def(10, CLEAR(5, 142, ch('There has been a battle here.', ['Examine the clearing', 59], ['Leave as quickly as possible', 227])));
def(11, CLEAR(6, 210, ch('A Dire Beast with six clawed legs!', ['Fight it', 176], ['Run for your life', 102], ['Try a magic spell', 374])));
def(12, fight(foe('Giant', 9, 12), {foeDmg:4, downAt:6, win:61, flee:{to:[st(-2, 'the Giant\u2019s blow is double'), to(161)]}, note:'His club does double damage (4). When his Stamina falls to 6, turn to 61. Escaping costs 4 Stamina.'}));
def(13, ch('Are you in the service of:', ['Selator', 212], ['Grimslade', 287], ['Poomchukker', 376]));
def(14, CLEAR(32, 338, ch('A Giant Scorpion has thrown down a Dwarf.', ['Leave while the monster feasts', 88], ['Attack the Giant Scorpion', 312])));
def(15, ch('What bribe will you offer him?', ['A Golden Magnet', 63, 'has:' + I.magnet], ['An Amulet belonging to one of the other Masters', 198, 'amulet'], ['A huge Violet Jewel', 276, 'has:' + I.jewel], ['None of these: choose again', 212]));
def(16, to(198));
def(17, st(-3, 'the Thief\u2019s garrotte'), fn('robbed'), to(179));
def(18, to(19));
def(19, ch('Two paths out of the clearing.', ['North (the wider path)', 280], ['East', [flag('e28', 'W'), to(137)]]));
def(20, st(2, 'the berry'), lk(1, 'the berry'), to(342));
def(21, st(1, 'a rest'), ch('A whuffling sound from the tree.', ['See what is in the tree', 55], ['You would rather not know', 390]));
def(22, ch('New growth stirs at the base of the trees.', ['North', [flag('e320', 'S'), to(320)]], ['South', 90], ['West', 11]));
def(23, to(248));
def(24, luck([], [st(-2, 'struggling out of the mud-hole')]), to(249));
def(25, to(202));
def(26, fight(foe('Master of Spiders', 9, 6), {foeDmg:3, win:354, note:'Each time his wand strikes you it does 1 extra point of damage.'}));
def(27, ch('Poomchukker asks what makes you think you can live in Scorpion Swamp.', ['Tell him about the old woman and the Brass Ring', 2], ['Simply smile and say you are a skilled fighter', 173]));
def(28, fight(foe('Sword Trees', 9, 12), {win:362}));
def(29, luck([to(185)], [to(378)]));
def(30, end('dead', 'The water is shallow, and a Crocodile is waiting.'));
def(31, CLEAR(21, 364, ch('A crystalline pool with a sandy beach, and no other paths.', ['Leave and go back to the west', 47], ['Watch a while for danger', 394], ['Drink from the pool', 77])));
def(32, st(-2, 'hacking at the flowers'), sk(-1, 'exhaustion'), ch('There are more flowers than you can destroy.', ['Give up and run away', 269], ['Try a magic spell', 80]));
def(33, ch('The Crab Grass grows up in front of you.', ['Chop at it with your sword', 134], ['Use magic', 167]));
def(34, ch('Which spell will you use against the Pool Beast?', sp('Withering', 'Withering', 237), sp('Fire', 'Fire', 291), sp('Fear', 'Fear', 356), ['None of these: choose again', 209]));
def(35, st(-1, 'a cursed arrow'), note('The Golden Magnet is cursed: it attracts arrows.'), ch('Will you:', ['Attack with your sword', 281], ['Use a magic spell', 399], ['Run for your life', 309]));
def(36, ch('You tell the Master of Gardens about your quest.', ['You have already found the Antherica bush', 283, 'f:antherica'], ['You have not found it', 396, '!f:antherica']));
def(37, ch('Will you tell the truth?', ['Tell the truth about your quest', 292], ['Make up a story and chat for a while', 220]));
def(38, to(153));
def(39, to(348));
def(40, ch('Grimslade: \u2018I need a hero who is afraid of nothing.\u2019', ['Challenge him to a combat', 4], ['Explain that you are a hardy warrior with a magic ring', 50], ['Smile and say that you fear nothing', 97]));
def(41, CLEAR(30, 382, luck([st(-2, 'the Quicksand'), to(270)], [to(87)], 'Test your Luck: Quicksand!')));
def(42, ch('A small vial of potion in the Dwarf\u2019s pouch.', ['Drink it', 253], ['Leave it', 88]));
def(43, luck([to(339)], [to(313)]));
def(44, fn('leeches'), ch('You may travel north or south.', ['North', 157], ['South', 398]));
def(45, ch('You go back the way you came.', ['You came from the north', 331, 'f:fromN'], ['You came from the south', 303, '!f:fromN']));
def(46, to(314));
def(47, fn('visit', {c:3}), ch('Clearing 3: three exits.', ['South', 290], ['East', 31], ['West', 118]));
def(48, lk(-1, 'behaving aggressively towards peaceful folk'), to(95));
def(49, end('fail', 'You have sold your magic ring, and dare not enter Scorpion Swamp. Your adventure is over.'));
def(50, ch('He moves one hand in a strange pattern.', ['Leap to attack him', 373], ['Wait to see what he is doing', 222], ['Turn and flee', 315]));
def(51, ch('Out of the tower!', ['Run for the swamp', 296], ['Head for the village', 5]));
def(52, end('fail', 'You did what you could for Selator, but it was not enough. Your adventure is over.'));
def(53, CLEAR(8, 329, ch('The Master of Frogs.', ['Greet him in return', 13], ['Attack him', 62])));
def(54, luck([to(109)], [to(285)]));
def(55, flag('sawBear'), ch('An enormous Bear.', ['Run away', 390], ['Fight the Bear', 200]));
def(56, ch('\u2018Did you bring me a map of the path to Willowbend?\u2019', ['You reached Willowbend', 158, 'f:willowbend'], ['You did not', 8, '!f:willowbend']));
def(57, to(124));
def(58, luck([], [st(-1, 'tripping over a root')]), ch('Leave the clearing.', ['West', 398], ['East', 105], ['South', 208]));
def(59, ch('A golden pendant shaped like a small Magnet on the dead fighter.', ['Take it', [item(I.magnet), to(227)]], ['Leave it', 227]));
def(60, to(279));
def(61, ch('\u2018It\u2019s not fair,\u2019 the Giant cries.', ['Believe him', 229], ['Press the attack: fight to the death', [fight(foe('Giant', 9, 6), {foeDmg:4, win:366, note:'His club still does double damage.'})]]));
def(62, ch('His two Frogs jump at you.', ['Run back the way you came', 323], ['Fight the Frogs', 146]));
def(63, drop(I.magnet), note('The Magnet is cursed: you throw it into the pool.'), ch('Offer something else?', ['Offer another item', 15], ['You have nothing else: try another tactic', 212]));
def(64, sk(-3, 'the Master of Wolves\u2019 blow on your sword arm'), st(-1, 'the blow'), fight(foe('Master of Wolves', 11, 10, {id:'mwolves'}), {win:154, flee:{to:314}}));
def(65, CLEAR(10, 343, ch('Five Brigands.', ['Go back the way you came', [flag('e28', 'W'), to(137)]], ['Charge out at them, shouting and waving your sword', 231], ['Cast a spell from your hiding place', 387], ['Step out confidently and greet them', 163])));
def(66, CLEAR(9, 192, ch('A cheerful man eating lunch: the Brass Ring warns you he is a Thief.', ['Attack him', 267], ['Ignore him', 17], ['Accept his invitation and sit down', 147])));
def(67, st(2, 'the healing mixture'), to(19));
def(68, ch('Do you know a secret word taught to you by the Master of Wolves?', ['You know it', 302, 'f:wolfWord'], ['You do not', 215, '!f:wolfWord']));
def(69, to(390));
def(70, ch('The Scorpions!', ['Stamp on them and strike with your sword', 216], sp('Fire', 'Cast a Fire spell', 110), ['Leap over them to safety', 377]));
def(71, item(I.feathers), to(149));
def(72, ch('The Will-o\u2019-the-wisp dances ahead.', ['Turn back', 249], ['Follow it further west', 24]));
def(73, luck([], [st(-2, 'falling from the tree')]), ch('A heavy Gold Chain on a branch of the nest.', ['Take it', [item(I.chain), to(202)]], ['Leave it', 202]));
def(74, ch('Which spell against the Master of Spiders?', sp('Friendship', 'Friendship', 361), sp('Curse', 'Curse', 261), sp('Fire', 'Fire', 113), ['None of these: choose again', 144]));
def(75, fight(foe('Sword Trees', 9, 10), {win:362, note:'The Fire spell has taken 2 off their Stamina.'}));
def(76, sk(1, 'the Ranger\u2019s healing herbs'), ch('Have you found the Antherica bush?', ['Yes', 166, 'f:antherica'], ['Not yet', 333, '!f:antherica']));
def(77, st(3, 'the healing pool'), to(47));
def(78, {t:'pay', n:1, upTo:true}, st(2, 'a night at the Bent Spear'), ch('A wizard in the next street sells spells.', ['Visit the wizard', 150], ['Strike off south across the swamp again', 343]));
def(79, fight(foe('Brigand Leader', 9, 10), {winWounds:1, win:360, loseWounds:1, lose:128, note:'To first blood only: whoever hits first wins.'}));
def(80, ch('Which spell against the Fear Flowers?', sp('Fire', 'Fire', 307), sp('Withering', 'Withering', 196), ['Neither of these: choose again', 204]));
def(81, flag('crabDead'), to(187));
def(82, fight(foe('Pool Beast', 8, 10), {kept:'pool', win:308, flee:{to:[fn('keep', {k:'pool'}), to(330)]}}));
def(83, luck([to(35)], [to(357)]));
def(84, to(363));
def(85, to('153a'));
def(86, luck([to(189)], [to(348)]));
def(87, fn('loseArmour'), to(270));
def(88, ch('You leave the clearing.', ['North', 121], ['East', 331]));
def(89, ch('A slender bridge of ice.', ['Cross it', 325], ['Do not trust it: choose again', 295]));
def(90, fn('visit', {c:34}), ch('A deeper stream, with movement in the water.', sp('Ice', 'Use the Ice spell', 370), sp('Withering', 'Use the Withering spell', 254), ['Wade across, very carefully', 44]));
def(91, fn('jump', {q:'Jump the mire: two dice, your Stamina or less', y:[ch('Leave the clearing.', ['West', 398], ['East', 105], ['South', 208])], n:[sk(-1, 'a twisted arm'), ch('Leave the clearing.', ['West', 398], ['East', 105], ['South', 208])]}));
def(92, CLEAR(11, 108, ch('Two huge Wolves are watching you.', ['You have the Wolf Amulet', 344, 'has:' + I.amWolf], ['You have not', 68, '!has:' + I.amWolf])));
def(93, flag('mwCursed'), fn('curse'), to(120));
def(94, st(-2, 'the swamp fog'), ch('Which way are you going?', ['North', 295], ['South', [flag('e320', 'N'), to(320)]]));
def(95, ch('Gronar: \u2018You ought to have some purpose.\u2019', ['Agree with him', 240], ['Disagree', 122]));
def(96, to(371));
def(97, ch('A Statue of a Goblin moves towards you.', ['Run away', 315], ['Fight the Statue', 284]));
def(98, end('dead', 'Shrunk to the size of an insect, you forget your former life.'));
def(99, note('Grimslade tosses you a small but heavy pouch of coins.'), to(242));
def(100, end('fail', 'You did not succeed in your quest, but you escaped with your life.'));
def(101, ch('The bridge is old but in good repair.', ['North', 350], ['South', 118]));
def(102, st(-1, 'running from the Dire Beast'), to(11));
def(103, to(161));
def(104, to(352));
def(105, CLEAR(12, 330, ch('Flat stones, a huge hollow tree, and two other paths.', ['Sit down and rest on a stone', 21], ['Investigate the hollow tree', 55], ['Leave the clearing immediately', 390])));
def(106, st(-2, 'the Thief\u2019s garrotte'), ch('The Thief brandishes a dagger.', ['Attack him', 267], ['Dash down one of the paths', 179]));
def(107, fn('curse'), to(19));
def(108, to(342));
def(109, ch('He has seen you fight.', ['Leave with what you have', 349], ['Attack him', 124], ['Cast a spell', 256]));
def(110, to(319));
def(111, to(184));
def(112, ch('The great nest.', ['Climb up and examine it', 73], ['Leave', 202]));
def(113, st(-3, 'burns'), to(165));
def(114, fight(foe('Sword Trees', 9, 24), {win:362, note:'The Growth spell has doubled their Stamina.'}));
def(115, to(234));
def(116, to(343));
def(117, to(363));
def(118, CLEAR(13, 303, luck([to(70)], [to(182)], 'Test your Luck: Scorpions!')));
def(119, ch('Which spell on the Unicorn?', sp('Friendship', 'Friendship', 39), sp('Fear', 'Fear', 293), sp('Bless', 'Bless', 381), sp('Fire', 'Fire', 337), ['None of these: choose again', 320]));
def(120, iff('f:mwCursed', [fight([foe('First Wolf', 7, 5), foe('Second Wolf', 6, 6), foe('Master of Wolves', 9, 8, {id:'mwolves'})], {win:154, flee:{to:314}, note:'One after another. The Curse has taken 2 off the Master\u2019s Skill and Stamina.'})],
  [fight([foe('First Wolf', 7, 5), foe('Second Wolf', 6, 6), foe('Master of Wolves', 11, 10, {id:'mwolves'})], {win:154, flee:{to:314}, note:'One after another.'})]));
def(121, ch('A crossing of paths.', ['North', 170], ['South', 14], ['East', 275], ['West', 218]));
def(122, ch('Gronar is sincere.', ['Hear more from him', 240], ['Leave and go into the swamp on your own', 296]));
def(123, ch('You have broken the wizard\u2019s concentration.', ['Press your attack', 225], ['Flee while he is preoccupied', 315]));
def(124, fight(foe('Grimslade', 13, 18), {win:340, note:'A fight to the death; you may not escape.'}));
def(125, item(I.claws), to(279));
def(126, to(145));
def(127, to(104));
def(128, fn('wager'));
def(129, ch('The Bear.', ['You killed the Bear', 268, 'f:bearDead'], ['You ran from it', 181, '!f:bearDead']));
def(130, ch('Which spell will you try?', sp('Curse', 'Curse', 260), sp('Friendship', 'Friendship', 111), sp('Fear', 'Fear', 201), ['None of these: choose again', 288]));
def(131, ch('The Mistress of Birds asks your business. Your patron is:', ['Poomchukker', 23, 'f:pPoom'], ['Selator', 164, 'f:pSel'], ['Grimslade', 288, 'f:pGrim']));
def(132, ch('You have killed the Eagle.', ['Climb up and examine its nest', 73], ['Leave now', 202]));
def(133, to(234));
def(134, fight(foe('Crab Grass', 6, 16, {id:'crabgrass'}), {win:81, flee:{to:187}}));
def(135, gold(0, 'a few gold pieces'), note('A crude map: directly to the south, a frog with a crown over its head.'), to(309));
def(136, to(379));
def(137, iff('f:slimeDead', [to(153)], [note('The Slime blocks your path; any damage you did to it has healed.'), to(336)]));
def(138, fn('visit', {c:35}), ch('A great stone bridge over the Foulbrood River.', ['Go on to the bridge', 101], ['Distrust the bridge and turn around', 45]));
def(139, ch('Back towards the village.', ['See the good wizard Selator', 335], ['Visit the mysterious Poomchukker', 27]));
def(140, {t:'wpn', w:{n:'Grimslade\u2019s jagged blade (a Magic Sword)', atk:2, dmg:2, sword:true, edge:true}}, note('One of the Magic Swords of great power: +2 Skill.'), ch('The air is thick, and you smell brimstone.', ['Stay and see what you can find', 375], ['Return to the village and look for Selator', 335], ['Return and seek out Poomchukker', 27]));
def(141, end('fail', 'You trade your gems for a healing draught. You did not succeed, but you learned a great deal.'));
def(142, to(227));
def(143, ch('The Dire Beast wants another go.', ['Use magic against it, as before', 374], ['Fight it this time', 176]));
def(144, CLEAR(17, 345, ch('The Master of Spiders: the Brass Ring warns you of evil.', ['Cast a magic spell', 74], ['Attack immediately', 26], ['Talk to him in a friendly fashion', 332])));
def(145, ch('Which spell on the angry Giant?', sp('Curse', 'Curse', 252), sp('Friendship', 'Friendship', 328), sp('Fire', 'Fire', 211), sp('Ice', 'Ice', 126), ['None of these: choose again', 275]));
def(146, fight([foe('First Giant Frog', 5, 6), foe('Second Giant Frog', 6, 5)], {mode:'all', win:230, note:'Both attack you each round; choose which one you fight.'}));
def(147, luck([to(213)], [to(106)]));
def(148, to(19));
def(149, to(217));
def(150, fn('halicar'));
def(151, sk(-1, 'an arrow nicks your arm'), ch('Will you:', ['Attack with your sword', 281], ['Use a magic spell', 399], ['Run for your life', 309]));
def(152, ch('Which spell at the Master of Gardens?', sp('Fire', 'Fire', 136), sp('Withering', 'Withering', 264), sp('Illusion', 'Illusion', 347), sp('Friendship', 'Friendship', 117), ['None of these', 334]));
def(153, ch('You leave the clearing as quickly as possible.', ['North', 218], ['West', 65]));
/* 153 when you flee the Slime: back by the path you came in on (from the north, or from the Brigands' clearing to the west) */
S['153a'] = {s:[ch('You go back the way you came in.', ['North, the way you came', 218, 'e28:N'], ['West, the way you came', 65, 'e28:W'], ['North', 218, '!e28:any'], ['West', 65, '!e28:any'])]};
def(154, item(I.amWolf), to(46));
def(155, fn('initUp', {a:'lk', n:2}), note('Gronar blesses you, young Paladin: your Initial Luck rises by 2.'), to(335));
def(156, fn('statueAfter'));
def(157, CLEAR(18, 279, ch('The dreaded Sword Trees!', ['Fight them with your sword', 28], ['Try a magic spell', 203])));
def(158, end('win', 'Poomchukker is delighted with your map: a huge emerald as a bonus, and half his savings for a year. Your quest is a success!'));
def(159, ch('Return to your patron. You undertook your quest for:', ['Selator', 6, 'f:pSel'], ['Grimslade', 226, 'f:pGrim'], ['Poomchukker', 56, 'f:pPoom']));
def(160, to(176));
def(161, ch('Which way will you travel?', ['North', 92], ['South', [unflag('qsW'), to(41)]], ['West', 121]));
def(162, ch('The Amulets tie the Masters\u2019 destinies together.', ['Give up and leave', 352], sp('Illusion', 'Use an Illusion and attempt to steal the Amulet', 245), ['Attack him with your sword', 62]));
def(163, ch('The Brigand Leader proposes a fight to first blood.', ['Agree', 79], ['Do not agree', 353]));
def(164, fn('restoreOne'), to(248));
def(165, ch('Two exits.', ['North', 388], ['South', 105]));
def(166, to(234));
def(167, ch('Few spells seem appropriate.', sp('Withering', 'Withering', 322), sp('Fire', 'Fire', 310), ['Neither of these', 134]));
def(168, iff('f:poolDead', [to(330)], [note('The Pool Beast is still waiting, with whatever Stamina it had.'), to(209)]));
def(169, to(281));
def(170, CLEAR(19, 363, ch('A Ranger: \u2018Do you serve Good or Evil?\u2019 Your patron is:', ['Grimslade', 29, 'f:pGrim'], ['Poomchukker', 262, 'f:pPoom'], ['Selator', 76, 'f:pSel'])));
def(171, fight(foe('Slime', 5, 17, {id:'slime'}), {win:[flag('slimeDead'), to(38)], flee:{to:'153a', free:false}, note:'You can Escape at any time, but leave by the path you entered.'}));
def(172, flag('wolfWord'), note('The Master of Wolves: take the easy way across the river; do not look for traps where none exist. He teaches you a word that makes Wolves friendly.'), to(314));
def(173, flag('pPoom'), note('Your quest: find your way north across the swamp to Willowbend, and bring Poomchukker a map. Pick any five spells from the Neutral list.'), fn('gems', {n:5, kinds:'N'}), to(9));
def(174, ch('Grimslade has not decided what to do.', ['Attack him', 225], ['Invite him to discuss your business', 193]));
def(175, end('win', 'Selator plants the berry, and soon everyone will have Antherica again. You have succeeded in your quest.'));
def(176, fight(foe('Dire Beast', 9, 10, {id:'direbeast'}), {win:[flag('direDead'), to(125)], note:'You cannot escape; you must battle to the finish.'}));
def(177, to(161));
def(178, lk(-1, 'the mushroom'), to(352));
def(179, ch('Three paths.', ['North (sloping downwards)', 183], ['South', 10], ['East', 118]));
def(180, to(214));
def(181, fn('bearAgain'), to(200));
def(182, {t:'stD', d:'1d6', why:'Scorpion stings'}, to(319));
def(183, fn('visit', {c:20}), ch('A high cliff over the Foulbrood River.', ['Walk south into the swamp', 66], ['Walk west along the river', 295], ['Dive into the river and swim north', 30], ['Dive into the river and swim east', 321]));
def(184, item(I.amFalse), note('A false Bird Amulet. If you meet the Master of Spiders, slay him quickly, for he is evil.'), to(217));
def(185, to(234));
def(186, to(343));
def(187, ch('Three exits.', ['South', [flag('e144', 'N'), to(144)]], ['East', 290], ['West', 10]));
def(188, ch('The Slime is a creature of water.', ['Try another spell', 400], ['Try another tactic entirely', 336]));
def(189, item(SPELL('Friendship'), SPELL('Luck')), note('Two Spell Gems: Friendship, and Luck.'), to(348));
def(190, luck([], [st(-2, 'falling short')]), to(270));
def(191, ch('Which spell against the Master of Wolves?', sp('Fear', 'Fear', 224), sp('Friendship', 'Friendship', 294), sp('Curse', 'Curse', 93), sp('Fire', 'Fire', 64), ['None of these: choose again', 398]));
def(192, ch('The Thief\u2019s clearing.', ['You did not kill the Thief', 267, '!f:thiefDead'], ['You killed him', 179, 'f:thiefDead']));
def(193, restore(), note('Grimslade\u2019s potions: all your scores back to their Initial values.'), to(206));
def(194, ch('\u2018Give them to me.\u2019', ['Hand them over', 99], ['Ask for your payment first', 207]));
def(195, ch('Clearing 1: three trails meet over shaky ground.', ['Step carefully across to another trail', 58], ['Jump over the soft part', 91]));
def(196, flag('flowersDead'), to(367));
def(197, lk(-2, 'sorrow at killing the Giant'), to(161));
def(198, to(146));
def(199, to(19));
def(200, fight(foe('Bear', 7, 8), {kept:'bear', win:[flag('bearDead'), to(69)], flee:{to:[fn('keep', {k:'bear'}), to(390)]}}));
def(201, to(217));
def(202, fn('visit', {c:16}), ch('Three paths.', ['South', [flag('fromN'), to(138)]], ['East', [flag('qsW'), to(41)]], ['West', 14]));
def(203, ch('Which spell against the Sword Trees?', sp('Fire', 'Fire', 75), sp('Withering', 'Withering', 393), sp('Growth', 'Growth', 114), ['None of these: fight', 28]));
def(204, CLEAR(23, 250, sk(-1, 'the terror of the Fear Flowers'), ch('The Fear Flowers!', ['Try to run past the flowers', 269], ['Attack them with your sword', 32], ['Cast a magic spell', 80])));
def(205, ch('Selator is good, Grimslade seems evil, Poomchukker is strange.', ['Help the good wizard Selator', 335], ['Visit the sinister Grimslade', 255], ['Take your chances with Poomchukker', 27]));
def(206, flag('pGrim'), note('Your quest: get the Amulets of at least three of the Masters and bring them to Grimslade; 500 gold pieces for each. Pick six spells from the Evil and Neutral lists.'), fn('gems', {n:6, kinds:'EN'}), to(9));
def(207, fn('payAmulets'), to(358));
def(208, ch('You have left the swamp!', ['Not ready yet: walk back to the first clearing', 195], ['Return and report the outcome of your quest', 159]));
def(209, CLEAR(25, 168, ch('The Pool Beast, a Violet Jewel in its forehead.', ['Run away', 397], ['Attack with your sword', 82], ['Cast a magic spell', 34])));
def(210, ch('The Dire Beast\u2019s clearing.', ['You slew it', 243, 'f:direDead'], ['You did not', 143, '!f:direDead']));
def(211, fight(foe('Giant', 6, 12), {foeDmg:4, win:366, note:'He will not let you escape. His club still does double damage.'}));
def(212, ch('\u2018Why should I help you?\u2019', ['Threaten him with your sword', 62], ['Cast a spell on him', 258], ['Offer him a bribe', 15]));
def(213, to(267));
def(214, flag('brigandFriends'), to(19));
def(215, fight(foe('Wolf', 7, 6), {win:247, note:'You struck the first Wolf\u2019s head off in mid-leap.'}));
def(216, {t:'stD', d:'1d6', why:'Scorpion stings'}, to(319));
def(217, to(250));
def(218, fn('visit', {c:15}), ch('A Will-o\u2019-the-wisp dances to the west.', ['Follow it to the west', 72], ['Ignore it and go south', [flag('e28', 'N'), to(336)]], ['Ignore it and go east', 121]));
def(219, item(I.dagger, I.helmet), item(I.prov), note('The Ranger\u2019s fine helmet adds 1 to your Skill.'), fn('initUp', {a:'sk', n:1}), to(234));
def(220, ch('No chance at the Amulet.', ['Tell him the truth and ask for his Flower Amulet', 292], ['Try another tactic entirely', 334]));
def(221, fight(foe('Unicorn', 11, 4, {id:'unicorn'}), {win:277, flee:{to:348, after:2}, note:'It is badly wounded. After two rounds you may Escape.'}));
def(222, fight(foe('Demon', 16, 12), {win:174, note:'You cannot run away.'}));
def(223, ch('You go back across, and leave by the path you came in on.', ['West, the way you came', 331, 'f:qsW'], ['North, the way you came', 275, '!f:qsW']));
def(224, fight([foe('First Wolf', 7, 5), foe('Second Wolf', 6, 6)], {mode:'all', win:46, flee:{to:314}, note:'You must fight them both.'}));
def(225, fight(foe('Grimslade', 9, 10), {win:140}));
def(226, ch('\u2018What have you brought me?\u2019 You tell him you have:', ['No Amulets at all', 54, 'am0'], ['One or two Amulets', 7, 'am12'], ['Three or more Amulets', 194, 'am3']));
def(227, ch('Three paths.', ['North', 66], ['East (narrower and darker)', 388], ['West', [flag('e320', 'E'), to(320)]]));
def(228, drop(I.seeds), to(279));
def(229, ch('Somebody stole the Giant\u2019s red handkerchief.', ['You have a Red Cloak in your pack', 286, 'has:' + I.cloak], ['You have not', 177, '!has:' + I.cloak]));
def(230, to(352));
def(231, luck([to(18)], [to(259)]));
def(232, item(I.berry), flag('antherica'), ch('Are you serving Selator?', ['Yes', 389, 'f:pSel'], ['No: leave southward', 342, '!f:pSel']));
def(233, ch('The Eagle watches you fiercely.', ['Attack it', 392], ['Back away cautiously', 25]));
def(234, ch('Two paths.', ['East', 305], ['South', 121]));
def(235, fight([foe('Brigand Leader', 9, 10), foe('Second Brigand', 8, 8), foe('Third Brigand', 8, 11)], {win:[flag('brigandsDead'), to(19)], note:'One at a time, with your back to a tree; you cannot escape.'}));
def(236, sk(-2, 'the chair on your arm'), to(116));
def(237, to(82));
def(238, to(363));
def(239, to(314));
def(240, ch('\u2018The first of the three is an old wizard devoted to Good.\u2019', ['Hear him out', 205], ['Interrupt to say you will serve only Good', 155]));
def(241, {t:'wpn', w:{n:'Grimslade\u2019s magic sword', atk:1, dmg:2, sword:true, edge:true}}, restore(['lk']), to(206));
def(242, ch('The pouch is not half as heavy as it should be.', ['Run back and attack', 124], ['Run back and cast a spell', 256], ['Take what you have and leave', 358]));
def(243, to(279));
def(244, to(161));
def(245, item(I.amFrog), to(352));
def(246, ch('A jar of powder that smells of bitter herbs.', ['Leave it and continue', 19], ['Try a little on your wounds', 67]));
def(247, ch('One large purple berry on an unusual bush.', ['Eat the berry', 20], ['Pick the berry and save it', 232], ['Ignore it and go back south', 342]));
def(248, note('The great Eagle carries you over the Foulbrood River to its nest.'), to(202));
def(249, luck([], [sk(-1, 'tripping in the darkness')]), ch('Leave the clearing.', ['South', [flag('e28', 'N'), to(336)]], ['East', 121]));
def(250, ch('The Fear Flowers\u2019 clearing.', ['You killed them all', 367, 'f:flowersDead'], ['You left them alive', 269, '!f:flowersDead']));
def(251, lk(-3, 'regret'), item(I.amFlower), to(363));
def(252, fn('curse'), to(161));
def(253, fn('skNext', {n:-1}), note('A potion for dwarves: Skill \u22121 for your next combat only.'), to(88));
def(254, ch('You cross on the fallen tree.', ['North', 157], ['South', 398]));
def(255, ch('Grimslade\u2019s jagged tower: the Brass Ring grows hot.', ['Go on up to the door', 40], ['Turn back to the village', 139]));
def(256, ch('Which spell at the evil sorcerer?', sp('Curse', 'Curse', 274), sp('Fear', 'Fear', 365), sp('Fire', 'Fire', 385), sp('Illusion', 'Illusion', 351), ['None of these', 57]));
def(257, {t:'skill', y:[lk(2, 'jumping the Slime'), to(153)], n:[to(311)], q:'Jump over the Slime: Test your Skill'});
def(258, ch('What spell will you try?', sp('Fear', 'Fear', 198), sp('Friendship', 'Friendship', 127), ['Neither of these: choose again', 212]));
def(259, to(235));
def(260, end('dead', 'Your Curse turns the Mistress of Birds Evil, and her birds destroy you.'));
def(261, fn('curse'), fight(foe('Giant Spider', 8, 9), {win:354, note:'You cannot escape.'}));
def(262, ch('Have you already been to Willowbend?', ['Yes', 166, 'f:willowbend'], ['Not yet', 115, '!f:willowbend']));
def(263, ch('The Crab Grass\u2019s clearing.', ['You killed it', 187, 'f:crabDead'], ['You did not', 33, '!f:crabDead']));
def(264, st(-2, 'burns'), to(379));
def(265, to(348));
def(266, note('He tosses you a pouch of gold.'), to(242));
def(267, fight(foe('Thief', 10, 9, {id:'thief'}), {win:[flag('thiefDead'), to(386)], note:'You may not escape.'}));
def(268, to(390));
def(269, sk(-1, 'the fear as you run'), to(367));
def(270, ch('Two exits.', ['North', 275], ['West', 331]));
def(271, lk(-1, 'a cowardly attack'), flag('mwSlash'), to(120));
def(272, lk(-2, 'exhaustion and a mud-hole'), to(205));
def(273, ch('You had better pick another patron!', ['Talk to the good wizard Selator', 335], ['Learn about Poomchukker', 27]));
def(274, fn('curse'), ch('Grimslade is dead. You smell brimstone.', ['Stay a few minutes and see what you can find', 375], ['Leave immediately', 298]));
def(275, CLEAR(7, 342, ch('A tremendous Giant: \u2018YOU MAY NOT PASS!\u2019', ['Attack him', 12], ['Try to reason with him', 229], ['Try a magical spell', 145])));
def(276, drop(I.jewel), to(104));
def(277, item(I.horn), ch('The horn of the Unicorn.', ['Leave now', 348], ['Stay and search the clearing', 86]));
def(278, to(19));
def(279, ch('The Sword Trees have grown back!', ['Fight with your sword', 28], ['Use magic', 203]));
def(280, iff('f:willowbend', [to(355)], [flag('willowbend'), ch('Three inns in Willowbend.', ['The Black Bear', 395], ['The Bent Spear', 78], ['Tancred\u2019s Flying Horse', 289])]));
def(281, fight([foe('First Swamp Orc', 6, 7, {id:'orc1'}), foe('Second Swamp Orc', 7, 7, {id:'orc2'}), foe('Third Swamp Orc', 6, 5, {id:'orc3'})], {mode:'all', win:[flag('orcsDead'), to(135)], note:'All three attack you each round; choose which one you fight.'}));
def(282, to(38));
def(283, fn('gems', {n:1, kinds:'G'}), to(363));
def(284, fight(foe('Goblin Statue', 7, 6), {win:156, flee:{to:315}, track:'statueSt', note:'You fight with the table leg.'}));
def(285, fn('halfSt'), ch('You must fight now, or die.', ['Attack with your sword', 124], ['Try to use magic', 256]));
def(286, drop(I.cloak), ch('The Giant will be your friend for ever. You are serving:', ['Selator', 244, 'f:pSel'], ['Grimslade', 317, 'f:pGrim'], ['Poomchukker', 103, 'f:pPoom']));
def(287, ch('Should you tell him your true quest?', ['Tell him you have come for the Masters\u2019 Amulets', 198], ['Make up a story', 359]));
def(288, ch('The silver Bird Amulet around her neck.', ['Attack her', 391], ['Ask if she will give you the Amulet', 184], ['Cast a spell', 130]));
def(289, {t:'pay', n:0.5, upTo:true}, st(2, 'a night at Tancred\u2019s'), fn('lose2'), luck([to(150)], [to(343)]));
def(290, CLEAR(26, 323, ch('Three Swamp Orcs with bows.', ['You have the Golden Magnet charm', 83, 'has:' + I.magnet], ['You have not', 151, '!has:' + I.magnet])));
def(291, to(82));
def(292, to(363));
def(293, to(348));
def(294, ch('\u2018Come in! Come in!\u2019', ['Launch a surprise attack', 271], ['Follow him and talk to him', 172]));
def(295, fn('visit', {c:33}), ch('The bank of the Foulbrood River.', ['Walk east along the river bank', 183], ['Turn to the south', 94], sp('Ice', 'Cast an Ice spell to freeze the river', 89)));
def(296, luck([to(272)], [to(3)]));
def(297, end('dead', 'Grimslade drops you from his flying carpet.'));
def(298, end('fail', 'You have rid the world of an evil wizard, but your misguided quest is over.'));
def(299, ch('The Dire Beast hides behind the boulders.', ['Go and attack it there', 176], ['Leave by the path you entered', 279]));
def(300, to(161));
def(301, fight([foe('First Brigand', 8, 10), foe('Second Brigand', 8, 11)], {mode:'all', win:246, flee:{to:19}, note:'Both attack you each round; choose which one you fight.'}));
def(302, to(247));
def(303, to(70));
def(304, CLEAR(14, 149, ch('A huge Parrot: \u2018What is your business with the Mistress of Birds?\u2019', ['Attack the Parrot', 71], ['Ask to meet its mistress', 131])));
def(305, CLEAR(27, 238, ch('The Master of Gardens. You are serving:', ['Selator', 36, 'f:pSel'], ['Poomchukker', 84, 'f:pPoom'], ['Grimslade', 334, 'f:pGrim'])));
def(306, to(378));
def(307, to(269));
def(308, flag('poolDead'), item(I.jewel), to(330));
def(309, ch('Three exits.', ['North', 47], ['South', 53], ['West', 388]));
def(310, to(187));
def(311, sk(-2, 'the Slime\u2019s burning touch'), ch('Will you:', ['Run back the way you came', 85], ['Fight', 171]));
def(312, fight(foe('Giant Scorpion', 9, 10), {win:324, flee:{to:88}}));
def(313, end('dead', 'Your gear is too heavy, and you sink to the bottom of the river.'));
def(314, ch('Two choices.', ['North', 90], ['East', 195]));
def(315, luck([to(51)], [end('dead', 'You fall through the floor, and wake in Grimslade\u2019s chains.')]));
def(316, ch('\u2018Healing draughts are expensive.\u2019', ['Leave now', 100], ['Attack Poomchukker', 341]));
def(317, to(161));
def(318, to(214));
def(319, ch('Hurriedly, you choose an exit.', ['North', [unflag('fromN'), to(138)]], ['East', 47], ['West', 66]));
def(320, CLEAR(29, 265, ch('A wounded Unicorn lowers its horn at you.', ['Run away', 368], ['Fight it', 221], ['Cast a spell', 119])));
def(321, to(30));
def(322, to(81));
def(323, ch('The Swamp Orcs\u2019 clearing.', ['You slew them', 309, 'f:orcsDead'], ['You did not', 281, '!f:orcsDead']));
def(324, ch('The Dwarf does not seem to be breathing.', ['Leave the clearing immediately', 88], sp('Bless', 'Use a Bless spell on the Dwarf', 383), ['Search the body of the Dwarf', 42]));
def(325, ch('The ice bridge is dissolving beneath you!', ['You have another Ice spell', [fn('cast', {s:'Ice'}), to(369)], 'spell:Ice'], ['You have not', 43, '!spell:Ice']));
def(326, ch('\u2018You\u2019ve wrecked my parlour.\u2019', ['Crawl to his feet to apologize', 98], ['Turn and run', 315], ['Remind him that he wanted the battle', 225]));
def(327, end('dead', 'You will spend a long time in the dungeons for your treachery.'));
def(328, ch('The Giant will help you. You are serving:', ['Selator', 244, 'f:pSel'], ['Grimslade', 317, 'f:pGrim'], ['Poomchukker', 103, 'f:pPoom']));
def(329, ch('The Master of Frogs\u2019 mushroom.', ['Eat a little of the mushroom', 178], ['Leave and head north', 352]));
def(330, ch('The clearing with the great hollow log.', ['You saw a creature here earlier', 129, 'f:sawBear'], ['You did not', 268, '!f:sawBear']));
def(331, ch('The great Eagle\u2019s nest.', ['You fought the Eagle', 202, 'f:eagleFought'], ['You did not', 112, '!f:eagleFought']));
def(332, end('dead', 'The Master of Spiders\u2019 black spider poisons you.'));
def(333, to(234));
def(334, ch('The Flower Amulet you have been sent to find.', ['Attack him with your sword', 379], ['Cast a magic spell', 152], ['Talk to him peacefully', 37]));
def(335, ch('Selator asks how you think you can get through the swamp.', ['Tell him about your ring', 371], ['Keep it a secret', 96]));
def(336, CLEAR(28, 137, ch('A lump of Slime blocks your way.', ['Run away', 85], ['Try to jump over it', 257], ['Attack with your sword', 171], ['Use a magic spell', 400])));
def(337, to(221));
def(338, to(88));
def(339, ch('A huge old stone bridge ahead!', ['Catch it and climb up as you float beneath', 384], ['Float along and look for another escape', 313]));
def(340, {t:'wpn', w:{n:'Grimslade\u2019s jagged blade (a Magic Sword)', atk:2, dmg:2, sword:true, edge:true}}, ch('You smell brimstone.', ['Stay a few minutes and see what you can find', 375], ['Leave immediately', 298]));
def(341, fight(foe('Poomchukker', 9, 14), {downAt:6, win:372, flee:{to:327}, note:'To escape you must dive out of the window. When his Stamina falls to 6 or less, turn to 372.'}));
def(342, ch('The Giant\u2019s clearing.', ['You killed the Giant', 197, 'f:giantDead'], ['You did not', 300, '!f:giantDead']));
def(343, ch('The spot where you first met the Brigands.', ['You parted from them in friendship', 199, 'f:brigandFriends'], ['You fled from them, tricked them, or killed some of them', 301, '!f:brigandFriends']));
def(344, to(247));
def(345, st(-1, 'the choking smoke'), ch('You leave by the path you came in on.', ['North, the way you came', 388, 'e144:N'], ['South, the way you came', 105, 'e144:S'], ['Back the way you came', 165, '!e144:any']));
def(346, fight([foe('Second Swamp Orc', 7, 7, {id:'orc2'}), foe('Third Swamp Orc', 6, 5, {id:'orc3'})], {mode:'all', win:[flag('orcsDead'), to(135)], note:'One Orc has fled. Both of the others attack you each round.'}));
def(347, ch('The spell breaks as you snatch.', ['Attack him with your sword', 379], ['Flee from the clearing', 363]));
def(348, fn('visit', {c:29}), ch('Four exits.', ['North', 94], ['South', 157], ['East', 10], ['West', 204]));
def(349, end('fail', 'You escape Grimslade\u2019s clutches with your life, and little else.'));
def(350, CLEAR(16, 331, ch('A huge Eagle hovers over the clearing. Do you have:', ['Some Parrot Feathers', 392, 'has:' + I.feathers], ['A silver Bird Amulet', 25, 'has:' + I.amBird + '|has:' + I.amFalse], ['Neither of these', 233])));
def(351, to(124));
def(352, to(323));
def(353, to(235));
def(354, item(I.amSpider), flag('spiderDead'), to(165));
def(355, fight([foe('First Cutpurse', 7, 5), foe('Second Cutpurse', 8, 5)], {win:186, note:'Fight one, and then the other.'}));
def(356, to(82));
def(357, st(-5, 'the cursed arrows'), note('The Golden Magnet charm is cursed: it attracts arrows.'), ch('The Orcs reach for more arrows.', ['Attack with your sword', 281], ['Use a magic spell', 399], ['Run for your life', 309]));
def(358, end('fail', 'You take Grimslade\u2019s tainted money. Next time you will be more careful whom you serve.'));
def(359, luck([to(162)], [to(16)]));
def(360, to(214));
def(361, end('dead', 'The Master of Spiders\u2019 black spider poisons you.'));
def(362, item(I.seeds), to(22));
def(363, ch('The Ranger\u2019s clearing. Did you:', ['Part from him in friendship', 133, '!f:rangerFought'], ['Slay him', 234, 'f:rangerDead'], ['Fight him and flee', 306, ['f:rangerFought', '!f:rangerDead']]));
def(364, to(47));
def(365, sk(-1, 'your own Fear spell'), to(124));
def(366, flag('giantDead'), to(161));
def(367, ch('Two exits.', ['North', 304], ['East', 265]));
def(368, ch('You leave by the path you came in on.', ['South, the way you came', 157, 'e320:S'], ['North, the way you came', 94, 'e320:N'], ['East, the way you came', 10, 'e320:E'], ['Back the way you came', 348, '!e320:any']));
def(369, to(339));
def(370, ch('You cross on your bridge of ice.', ['North', 157], ['South', 398]));
def(371, flag('pSel'), note('Your quest: bring Selator one berry of the Antherica plant. Pick six spells from the Neutral and Good lists.'), fn('gems', {n:6, kinds:'GN'}), to(9));
def(372, end('dead', 'Poomchukker\u2019s guards fire their crossbows.'));
def(373, luck([flag('gWound'), to(225)], [to(225)], 'Test your Luck: a quick first blow'));
def(374, ch('Which spell against the Dire Beast?', sp('Fear', 'Fear', 299), sp('Illusion', 'Illusion', 60), ['Growth, on your Sword Tree seeds', [fn('cast', {s:'Growth'}), to(228)], ['spell:Growth', 'has:' + I.seeds]], sp('Friendship', 'Friendship', 160), ['None of these: choose again', 11]));
def(375, end('dead', 'The tower glows red-hot and explodes.'));
def(376, to(323));
def(377, fn('jump', {y:[to(319)], n:[st(-3, 'stung'), to(319)], q:'Leap over the Scorpions: two dice, your Stamina or less'}));
def(378, fight(foe('Ranger', 10, 10, {id:'ranger'}), {win:[flag('rangerDead'), flag('rangerFought'), to(219)], flee:{to:[flag('rangerFought'), to(234)]}}));
def(379, sk(-3, 'the Master of Gardens\u2019 spell'), fight(foe('Master of Gardens', 7, 10, {id:'mgardens'}), {win:251, flee:{to:363}}));
def(380, ch('The Slime turns brown, but shows no other effect.', ['Try another spell', 400], ['Try another tactic entirely', 336]));
def(381, item(SPELL('Friendship'), SPELL('Luck')), note('The Unicorn digs up two Magic Gems: Friendship, and Luck.'), to(348));
def(382, ch('The pool of Quicksand.', ['Freeze it with an Ice spell', [fn('cast', {s:'Ice'}), to(270)], 'spell:Ice'], ['Grow a safe path of vines with a Growth spell', [fn('cast', {s:'Growth'}), flag('vines'), to(270)], 'spell:Growth'], ['Cross by the vines you grew before', 270, 'f:vines'], ['Try to jump across', 190], ['Turn and take another path', 223]));
def(383, to(324));
def(384, to(101));
def(385, to(124));
def(386, ch('A large Red Cloak in the Thief\u2019s pack.', ['Take it', [item(I.cloak), to(179)]], ['Leave it', 179]));
def(387, ch('Which spell from your hiding-place?', sp('Curse', 'Curse', 107), sp('Fear', 'Fear', 278), sp('Illusion', 'Illusion', 148), sp('Friendship', 'Friendship', 318), ['None of these: choose again', 65]));
def(388, CLEAR(24, 263, ch('You are in the middle of a patch of Crab Grass!', ['Attack it with your sword', 134], ['Use magic', 167])));
def(389, to(342));
def(390, ch('Three paths.', ['North', [flag('e144', 'S'), to(144)]], ['East', 209], ['West', 195]));
def(391, lk(-2, 'raising your sword against her'), to(217));
def(392, flag('eagleFought'), fight(foe('Eagle', 7, 6), {win:132, note:'You have no chance to escape.'}));
def(393, item(I.seeds), to(22));
def(394, ch('A large Lizard drinks and waddles off.', ['Leave the clearing', 47], ['Drink from the pool', 77]));
def(395, {t:'pay', n:1, upTo:true}, st(-1, 'a sleepless night'), ch('The merry-makers below.', ['Pull the pillow over your head', 116], ['Go downstairs with your sword and threaten them', 236], ['Leave and go to the Bent Spear', 78], ['Leave and go to Tancred\u2019s Flying Horse', 289]));
def(396, fn('gems', {n:1, kinds:'G'}), to(363));
def(397, to(330));
def(398, CLEAR(4, 239, ch('The Master of Wolves orders you away.', ['Obey and leave', 314], ['Cast a spell', 191], ['Attack him', 120])));
def(399, ch('Which spell against the Swamp Orcs?', sp('Fear', 'Fear', 346), sp('Illusion', 'Illusion', 169), ['Neither of these', 281]));
def(400, ch('Which spell against the Slime?', sp('Fire', 'Fire', 188), sp('Withering', 'Withering', 380), sp('Ice', 'Ice', 282), ['None of these: choose again', 336]));
const PG0 = 24, PGN = 233;
const PG = [28,28,29,30,32,32,32,33,33,34,34,35,36,36,38,38,38,39,39,40,40,40,40,41,41,42,42,44,44,45,45,46,46,46,47,47,48,48,48,48,50,50,51,51,51,52,52,52,52,53,53,54,54,56,56,57,57,58,58,60,61,61,62,62,63,64,66,66,66,66,67,67,67,68,68,69,69,70,70,72,72,72,73,73,73,74,74,74,75,75,76,76,78,78,79,79,80,80,80,81,81,81,81,82,82,84,84,84,85,85,86,86,86,87,87,87,88,88,90,90,91,91,92,92,93,93,94,94,95,96,96,98,98,98,99,99,99,99,100,100,101,102,102,102,104,105,105,106,106,107,107,108,108,108,109,109,110,112,112,113,113,114,114,115,116,117,117,117,118,118,120,120,121,121,123,123,124,124,125,125,126,126,126,128,128,129,129,130,130,130,130,131,131,131,132,132,134,134,134,135,135,136,136,136,137,137,138,140,140,142,142,142,143,143,143,144,144,144,145,145,146,146,148,148,149,149,150,150,150,151,151,151,152,152,152,154,154,154,155,155,155,156,156,157,157,157,158,158,160,160,161,161,161,161,162,162,163,163,164,164,164,166,166,166,167,167,167,168,168,168,169,169,169,170,170,172,172,172,173,173,173,174,175,175,176,176,177,177,178,178,180,180,180,181,181,181,182,182,183,183,183,184,185,185,186,188,188,188,189,189,189,189,190,190,190,191,191,191,192,192,194,194,194,194,195,195,195,196,196,197,197,197,197,198,198,200,201,201,201,202,202,203,203,204,204,204,205,205,206,206,208,208,208,209,209,209,210,210,211,211,211,212,212,213,213,213,214,214,214,215,215,215,218,218,218,220,220,221,221,221,222,222,223,223,223,224,224,224,226,226,226,227,227,228,228,229,230,230,232,232,232];
const PE = [28,29,30,32,32,32,33,33,34,34,35,36,36,38,38,38,39,39,40,40,40,40,41,41,42,42,44,44,45,45,46,46,46,47,47,48,48,48,48,50,50,51,51,51,52,52,52,52,53,53,54,54,56,56,57,57,58,58,60,61,61,62,62,63,64,66,66,66,66,67,67,67,68,68,69,69,70,70,72,72,72,73,73,73,74,74,74,75,75,76,76,78,78,79,79,80,80,80,81,81,81,81,82,82,84,84,84,85,85,86,86,86,87,87,87,88,88,90,90,91,91,92,92,93,93,94,94,95,96,96,98,98,98,99,99,99,99,100,100,101,102,102,102,104,105,105,106,106,107,107,108,108,108,109,109,110,112,112,113,113,114,114,115,116,117,117,117,118,118,120,120,121,121,123,123,124,124,125,125,126,126,126,128,128,129,129,130,130,130,130,131,131,131,132,132,134,134,134,135,135,136,136,136,137,137,138,140,140,142,142,142,143,143,143,144,144,144,145,145,146,146,148,148,149,149,150,150,150,151,151,151,152,152,152,154,154,154,155,155,155,156,156,157,157,157,158,158,160,160,161,161,161,161,162,162,163,163,164,164,164,166,166,166,167,167,167,168,168,168,169,169,169,170,170,172,172,172,173,173,173,174,175,175,176,176,177,177,178,178,180,180,180,181,181,181,182,182,183,183,183,184,185,185,186,188,188,188,189,189,189,189,190,190,190,191,191,191,192,192,194,194,194,194,195,195,195,196,196,197,197,197,197,198,198,200,201,201,201,202,202,203,203,204,204,204,205,205,206,206,208,208,208,209,209,209,210,210,211,211,211,212,212,213,213,213,214,214,214,215,215,215,218,218,218,220,220,221,221,221,222,222,223,223,223,224,224,224,226,226,226,227,227,228,228,229,230,230,232,232,232,233];
/* "turn to … and choose again": back to the choices of a clearing, not to its "been here before" line */
for(const [from, t] of [[34, 209], [102, 11], [137, 336], [168, 209], [74, 144], [80, 204], [119, 320], [145, 275], [188, 336], [191, 398], [374, 11], [380, 336], [387, 65], [400, 336]]){
  const s0 = S[String(t)].s[0]; if(!s0 || s0.t !== 'if') throw new Error('choose again: ' + t);
  S[t + 'a'] = {s: s0.n.slice(1)};
  const fix = a => { for(const x of a){ if(x && x.t === 'goto' && x.to === String(t)) x.to = t + 'a'; if(x && typeof x === 'object') for(const v of Object.values(x)) if(Array.isArray(v)) fix(v.flat ? v.flat(3) : v); } };
  fix(S[String(from)].s); }
const RULINGS = [
  {k:'magsw', q:'What a Magic Sword\'s Skill bonus does', a:'It adds to your Attack Strength while you fight with it (your Skill score itself never goes past its Initial value)', b:'It raises your Skill score itself', why:'The rules say Skill can never exceed its Initial value, but that a Magic Weapon may increase your Skill; sections 140, 241 and 340 give such swords.'},
  {k:'helm', q:'The Ranger\'s helmet (section 219)', a:'It raises your Initial Skill and your Skill by 1', b:'It raises only your Skill, up to its Initial value', why:'The section says it adds 1 to your Skill; the rules say Skill never goes past its Initial value. Section 87, for losing your armor, lowers the Initial score, so armor counts toward it.'},
  {k:'robbed', q:'What the Thief takes at section 17', a:'Every Spell Gem, every Amulet, the Golden Magnet, the Unicorn\'s horn and any potion; the Violet Jewel and Gold Chain stay', b:'Every Spell Gem and every item but the Brass Ring', why:'The section says your spell gems and other magic items; it does not say which items are magic.'}
];
const fnx = {
  cast(c, s, h){ if(inv(c).includes(SPELL(s.s))) h.dropItem(c, SPELL(s.s)); else h.say(c, `You have no ${SPELL(s.s)} to cast.`); return []; },
  visit(){ return []; },
  /* choose Spell Gems from the lists a wizard can give; the same spell may be chosen more than once */
  gems(c, s, h){ const k = num(s.k) || 1, L = [...s.kinds].flatMap(x => KINDS[x]);
    if(k > s.n) return [];
    return [ch(`Choose Spell Gem ${k} of ${s.n}:`, ...L.map(x => [x, [item(SPELL(x)), fn('gems', {n:s.n, kinds:s.kinds, k:k + 1})]]))]; },
  initUp(c, s, h){ const a = s.a;
    if(a === 'sk' && h.rul(c, 'helm') === 'b') return [sk(s.n, 'the Ranger\u2019s helmet')];
    c[a + 'I'] = num(c[a + 'I']) + s.n; h.say(c, `Your Initial ${a === 'sk' ? 'Skill' : a === 'lk' ? 'Luck' : 'Stamina'} is now ${c[a + 'I']}.`);
    return [{t:a, n:s.n, why:'a higher Initial score'}]; },
  loseArmour(c, s, h){ h.dropItem(c, I.chainmail); c.skI = Math.max(1, num(c.skI) - 2); h.say(c, `Without your armor your Initial Skill is ${c.skI}.`); return [sk(-2, 'shedding your armor')]; },
  skNext(c, s, h){ F0(c)._skNext = num(F0(c)._skNext) + s.n; h.say(c, `Your Skill is ${s.n} for your next fight only.`); return []; },
  curse(c, s, h){ return [{t:'stD', d:'1d6', why:'the Curse on yourself', q:'The Curse: roll one die for the Stamina you lose'}]; },
  halfSt(c, s, h){ const n = Math.floor(num(c.st) / 2); return [st(-n, 'Grimslade\u2019s spell of weakness')]; },
  leeches(c, s, h){ const r = h.roll(2), n = Math.min(r[0], r[1]); h.rec('Leeches: you lose the lower of two dice', r, 6, 0, `−${n} Stamina`); return [st(-n, 'the Leeches')]; },
  jump(c, s, h){ const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.st); h.rec(s.q, r, 6, 0, ok ? 'you make it' : 'you fall short'); return ok ? s.y : s.n; },
  robbed(c, s, h){ const L = h.rul(c, 'robbed') === 'b' ? inv(c).filter(x => x !== 'Brass Ring') : MAGIC(c); for(const x of L) h.dropItem(c, x); h.say(c, L.length ? `Gone: ${L.join(', ')}.` : 'You had nothing magic for him to take.'); return []; },
  /* lose any two items but the Brass Ring */
  lose2(c, s, h){ const k = num(s.k) || 1, L = [...new Set(inv(c).filter(x => x !== 'Brass Ring'))]; if(k > 2 || !L.length) return [];
    return [ch(`The Thief took two of your things: choose ${k === 1 ? 'the first' : 'the second'}.`, ...L.map(x => [x, [drop(x), fn('lose2', {k:k + 1})]]))]; },
  wager(c, s, h){ const L = [...new Set(TRADE(c).concat(inv(c).includes(I.chain) ? [] : []))]; if(!L.length) return [to(180)];
    return [ch('Give the Brigand Leader one gem, jewel or magical artifact:', ...L.map(x => [x, [drop(x), flag('brigandFriends'), to(19)]]))]; },
  halicar(c, s, h){ const k = num(s.k), L = [...new Set(inv(c).filter(x => [I.jewel, I.chain, I.magnet, I.horn, ...AMULETS].includes(x)))];
    if(k >= 3 || !L.length) return [to(343)];
    return [ch(`Halicar will trade a Neutral Spell Gem for each of these (${3 - k} more at most):`, ...L.map(x => [`Trade the ${x}`, [drop(x), ch('Which Neutral spell?', ...KINDS.N.map(y => [y, [item(SPELL(y)), fn('halicar', {k:k + 1})]]))]]), ['Trade nothing more and leave', 343])]; },
  restoreOne(c, s, h){ return [ch('The potion restores one score to its Initial value. Which one will it be?', ['Skill', [item('Potion of Skill')]], ['Stamina', [item('Potion of Stamina')]], ['Luck', [item('Potion of Luck')]])]; },
  payAmulets(c, s, h){ const L = AMULETS.filter(x => inv(c).includes(x)); for(const x of L) h.dropItem(c, x); return [gold(500 * L.length, 'Grimslade\u2019s payment')]; },
  keep(c, s, h){ const F = F0(c); F.kept = F.kept || {}; F.kept[s.k] = (F._foeSts || []).slice(); return []; },
  bearAgain(c, s, h){ const F = F0(c); if(F.kept && F.kept.bear) F.kept.bear = F.kept.bear.map(x => Math.min(8, x + 1)); return []; },
  statueAfter(c, s, h){ const lost = num(F0(c).statueSt) - num(c.st); h.say(c, lost <= 0 ? 'You were not wounded in the fight.' : `You lost ${lost} Stamina in the fight.`); return [to(lost <= 0 ? 241 : lost <= 5 ? 193 : 326)]; }
};
const fnDice = {
  leeches:() => ['Leeches: roll two dice', 2, 'You lose the lower of the two'],
  jump:(c, s) => [s.q, 2, `Stamina ${num(c.st)}`]
};
const book0 = {id:'ff:8', sys:'ff', title:'Scorpion Swamp', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice, rulings:RULINGS,
  prov0:0, gold0:0, kit:['Chainmail', 'Backpack', 'Brass Ring'], potion:false,
  kitText:'You start with a sword, chainmail, a backpack and the Brass Ring. No Provisions, no potion and no gold: the wizards of the book give you Spell Gems.',
  startLine:'You set off west towards Scorpion Swamp.',
  test(c, t){ let m;
    if((m = t.match(/^spell:(.+)$/))) return inv(c).includes(SPELL(m[1]));
    if(t === 'anyspell') return inv(c).some(x => / Spell$/.test(x));
    if((m = t.match(/^(e320|e144|e28):(\w+)$/))) return m[2] === 'any' ? !!F0(c)[m[1]] : F0(c)[m[1]] === m[2];
    if(t === 'amulet') return amCount(c) > 0;
    if(t === 'am0') return amCount(c) === 0;
    if(t === 'am12') return amCount(c) >= 1 && amCount(c) <= 2;
    if(t === 'am3') return amCount(c) >= 3; },
  use:{
    'Skill Spell':{fight:false, x:'You cast a Skill Spell', fn:(c, H) => H.chg(c, 'sk', Math.ceil(+c.skI / 2), {why:'the Skill Spell'})},
    'Stamina Spell':{fight:false, x:'You cast a Stamina Spell', fn:(c, H) => H.chg(c, 'st', Math.ceil(+c.stI / 2), {why:'the Stamina Spell'})},
    'Luck Spell':{fight:false, x:'You cast a Luck Spell', fn:(c, H) => H.chg(c, 'lk', Math.ceil(+c.lkI / 2), {why:'the Luck Spell'})},
    'Potion of Skill':{fight:false, x:'You drink the Mistress of Birds\u2019 potion', fn:(c, H) => H.chg(c, 'sk', Math.max(0, +c.skI - +c.sk), {why:'the potion'})},
    'Potion of Stamina':{fight:false, x:'You drink the Mistress of Birds\u2019 potion', fn:(c, H) => H.chg(c, 'st', Math.max(0, +c.stI - +c.st), {why:'the potion'})},
    'Potion of Luck':{fight:false, x:'You drink the Mistress of Birds\u2019 potion', fn:(c, H) => H.chg(c, 'lk', Math.max(0, +c.lkI - +c.lk), {why:'the potion'})}
  },
  fightStart(c, st, f, h){ const F = F0(c);
    if(st.kept && F.kept && F.kept[st.kept]) f.foes.forEach((x, i) => { const v = F.kept[st.kept][i]; if(v != null) x.st = v; });
    if(st.track) F[st.track] = num(c.st);
    for(const x of f.foes){
      if(x.n === 'Master of Wolves' && F.mwSlash){ x.st = Math.max(1, x.st - 2); delete F.mwSlash; h.say(c, 'Your first slash took 2 from his Stamina.'); }
      if(x.n === 'Grimslade' && F.gWound){ x.st = Math.max(1, x.st - 2); delete F.gWound; h.say(c, 'Your quick blow took 2 from his Stamina.'); } } },
  fightAdj(c, st, kind, x, v, f){ return v; },
  sectionLabel:id => String(id).replace(/[a-z]+$/, ''),
  pdfPage:(s) => s==='start' ? PG0 : PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => s==='start' ? PG0 : PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [];
    const L = inv(c).filter(x => / Spell$/.test(x)), cnt = {}; for(const x of L) cnt[x] = (cnt[x] || 0) + 1;
    r.push(['Spell Gems', L.length ? Object.entries(cnt).map(([k, n]) => n > 1 ? `${k.replace(/ Spell$/, '')} ×${n}` : k.replace(/ Spell$/, '')).join(', ') : 'none']);
    r.push(['Patron', F.pSel ? 'Selator: bring back an Antherica berry' : F.pGrim ? 'Grimslade: bring back three or more Amulets' : F.pPoom ? 'Poomchukker: find the way north to Willowbend' : 'none yet']);
    return r; }
};
window.BOOKS.ff8 = book0;
})();
