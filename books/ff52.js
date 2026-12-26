/* Keith Martin, Night Dragon (Fighting Fantasy 52, Puffin, 1993). Sections 1 to 400.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by sorg.js in Fighting Fantasy mode. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.flat(9).map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const st = (n, why) => ({t:'st', n, why}), lk = (n, why, o) => Object.assign({t:'lk', n, why}, o||{}), sk = (n, why, o) => Object.assign({t:'sk', n, why}, o||{});
const gold = (n, q) => ({t:'gold', n, q});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const fn = (f, o) => Object.assign({t:'fn'}, o||{}, {f});
const K = (f, o) => fn(f, o);
const luck = (y, n, q) => fn('lkT', {y:A(y), n:A(n), q});
const SK = (y, n, q, mod) => fn('skT', {y:A(y), n:A(n), q, mod:mod||0});
const SK2 = (y, n, q, add) => fn('skLt', {y:A(y), n:A(n), q, add:add||0});
const foe = (n, sk, st, o) => Object.assign({n, sk, st}, o||{});
const fight0 = (foes, o) => { const f = Object.assign({t:'fight', foes: Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','lose','after','lowTo','loseRowTo','winRowTo','lowFoeTo']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); return f; };
const fight = (foes, o) => fight0(foes, o);
const end = (k, x) => ({t:'end', k, x});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const F0 = c => (c.sf = c.sf || {});
const inv = c => c.inv || [];
const num = v => +v || 0;
const roll = (d, tbl, q) => ({t:'roll', d, q, tbl:tbl.map(([a, b, s]) => [a, b, A(s)])});
const R6 = (tbl, q) => roll('1d6', tbl, q);
const prov = n => ({t:'prov', n});
const stDieS = (why, plus) => ({t:'stD', d:'1d6' + (plus ? '+' + plus : ''), why});
const callTo = n => ({t:'call', to:String(n)}), ret = {t:'ret'};
const hasI = (c, n) => inv(c).includes(n);
const cnt = (c, n) => inv(c).filter(x => x === n).length;
const dz = (k, d, q) => ({t:'dice', d, k, q});
def(1, ch('A dark morning over Port Blacksand.', ['Head for Lobster Wharf to find a ship for Rentarn', 354], ['Leave by Weaver Gate for the north coastal road', 212], ['Buy some extra equipment first', 65]));
def(2, K('mustEat'), K('mustEat'), K('tt', {by:8}), to(21));
def(3, ch('A robbed and beaten man by the road.', ['Leave him and continue along the road', 304], ['Carry him along the track looking for help', 176]));
def(4, luck([iff('has:Magic Shield', [K('pz', {key:'shield5', q:'The Shield Number × 5 (turn to that number)'})], [K('breath4')])], [K('breath4')], 'The monster breathes: Test your Luck'));
def(5, iff('has:Viewing lens', [], [K('tt', {by:1})]), ch('A statue of a stone Dwarf points to a fissure; a crossroads below.', ['The right-hand tunnel', 19], ['The left-hand tunnel', 33], ['The tunnel straight ahead', 47]));
def(6, note('Dreamtime: you possess all your gear. If your Stamina falls to zero here you do not die: you wake at once (281).'), to(20));
def(7, K('shield7'), to(295));
def(8, K('tt', {by:2}), ch('Two guards at the closed gate of Carnex challenge you.', ['Try to bribe the guards', 358], ['Attack the guards and fight your way in', 223], ['Try to bluff your way through', 32], ['Back off and look for another way into Carnex', 135]));
def(9, ch('Ready to fight the Night Dragon?', ['You are ready: you know which paragraph to turn to', [K('ndGo')], 'readyND'], ['You have the Magic Armor, Sword and Shield and have not met the Loremaster: add the three numbers and turn there', [K('pz', {key:'triad', q:'Armor + Shield + Sword Numbers (turn to that number)'})], ['has:Magic Armor', 'has:Magic Sword', 'has:Magic Shield', '!f:lore']], ['You tried and failed to get the Sword or the Shield but have the other', 118, 'fail1'], ['You have neither Sword nor Shield', 41, ['!has:Magic Sword', '!has:Magic Shield']], ['Otherwise, seek what you still lack', 41]));
def(10, K('tt', {by:1}), ch('Two shops in Ismater: the Firewater Emporium and a run-down shop marked “EVIL”.', ['Enter the Firewater Emporium', 37], ['Enter the other shop', 238], ['Buy some supplies', 373], ['Leave Ismater', 268], ['Relax in the taverns', 207, '!f:t207']));
def(11, ch('The thief and a scar-faced cut-throat face you in a cul-de-sac.', ['Fight the pair', 101], ['Back off: head for Lobster Wharf (losing all your Gold)', [gold(-999), to(354)]], ['Back off: head for Weaver Gate (losing all your Gold)', [gold(-999), to(212)]]));
def(12, iff('bow', [K('tt', {by:8})], [K('tt', {by:10})]), ch('The trail diverges.', ['Take the northerly trail to Ismater', 322, '!f:v322'], ['Continue to the rising peaks of the Frost Giant lands', 334]));
def(13, fight(foe('Chillshadow', 8, 7), {chill:1, flee:{to:[K('chillFlee'), to(75)], free:1, label:'Break off and flee (one die, halved up, is the blows you take)'}, note:'Each Attack Round you lose 1 Stamina from the numbing cold.', win:347}));
def(14, ch('Westwards past dwarven tombs.', ['Explore the area', 363], ['Open some of the tombs', 346], ['Retrace your footsteps to another part of the mine complex', 391]));
def(15, flag('wr15', 0), fight([foe('First Wraith', 8, 9), foe('Second Wraith', 8, 9)], {mode:'all', wraith:1, onWound:'wraithW', win:[ch('The Wraiths are gone.', ['Take one of the descending side-passages', 164], ['Head towards the pillars and the chamber beyond', 392])]}));
def(16, to(276));
def(17, K('tt', {by:2}), K('mustEat'), to(217));
def(18, K('tt', {by:2}), K('huntOrEat'), iff('n:nem>=6', 353, 161));
def(19, ch('A dwarven stone door stands ajar on a dusty guardroom.', ['Enter', 385], ['Backtrack and take the passage opposite', 33, '!f:v33'], ['Follow the tunnel opposite the one you came in by', 47]));
def(20, K('dream20'));
def(21, ch('A tunnel down into the mountain of fool’s gold.', ['Set off down this tunnel', 78], ['Spend time looking for another entrance', 58]));
def(22, end('dead', 'The drugged biscuit leaves you helpless; the black-robed men take you to the sacrificial chamber.'));
def(23, SK([], [st(-2, 'a twisted ankle')], 'Travel the broken trail: Test your Skill'), K('tt', {by:2}), K('mustEat'), to(49));
def(24, to(108));
def(25, ch('“Hold me by the furnace,” the mirror commands.', ['Obey the mirror', 141], ['Refuse', 308]));
def(26, SK(45, 63, 'Strike the wizard and disrupt his spell: Test your Skill'));
def(27, ch('An old iron truck on rails in the mine shaft.', ['Ride the truck', 97], ['Walk along the shaft', [K('tt', {by:1}), to(259)]]));
def(28, fight(foe('Bone Stalker Champion', 11, 14), {poison:2, note:'Each blow it lands does 2 extra from its venom.', win:168}));
def(29, K('tt', {by:2}), ch('The Great Jarl on his throne; the white-lacquered shield with the black Dragon hangs among his trophies.', ['Suggest a trial or challenge for the shield', 111], ['Try to trade or bargain', 260]));
def(30, gold(3), lk(1, 'a night in jail'), to(387));
def(31, K('wake31'));
def(32, luck([ch('The guards demand 1 Gold Piece “merchant’s tax”.', ['Pay 1 Gold Piece', [gold(-1), to(333)], 'gold>=1'], ['Won’t or can’t pay', [K('c32')]])], [K('c32')], 'Bluff the guards: Test your Luck'));
def(33, flag('v33'), ch('A great dark smithy.', ['Make a detailed search', 367], ['Follow the tunnel opposite', 19, '!f:v19'], ['Go down the passage opposite the one you entered by', 47]));
def(34, K('honor', {by:-1}), gold(5), item('Viewing lens', 'Iron keys'), K('provUp', {n:5}), to(308));
def(35, flag('tattoo35'), note('Note: the serpent tattoo, and this paragraph number, 35.'), ch('The frozen body of a dark-haired young man.', ['Chip the body out of the ice with your ice pick', 328, 'has:Ice pick'], ['Leave it', 112]));
def(36, st(-3, 'the Ogre’s club'), iff('f:fledRed', 123, iff('f:yellowDone', 146, 292)));
def(37, K('firewater'), ch('After the Firewater Emporium.', ['Try the shop with the “EVIL” sign', 238, '!f:v238'], ['Buy some supplies', 373], ['Relax in the taverns', 207, '!f:t207'], ['Leave Ismater', 268]));
def(38, fight(foe('Assassin', 9, 10), {postRound:'acid38', note:'Each round roll one die for the leatherworker’s acid: 5–6 hits you for 3, 1 hits the Assassin for 3.', win:[gold(6), K('nem', {by:1}), to(167)]}));
def(39, K('tt', {by:4}), K('mustEat'), ch('A parting of the ways.', ['The south-eastern trail to the Frost Giant peaks', 334], ['The southbound trail to Ismater', 322, '!f:v322']));
def(40, fight(foe('Red Wizard', 11, 15), {downAt:3, note:'At 3 Stamina or below he surrenders.', win:[ch('The wizard begs for mercy.', ['Spare him', 248], ['Slay him', 283])]}));
def(41, ch('The dwarven sage offers a guide to the Mist Crypts.', ['Take up the offer of a dwarven guide', 115], ['Travel overland south to the Mist Crypts', 186], ['Set out east by south for the Frost Giant lands', 64]));
def(42, ch('A small chamber with a wooden chest and an iron-barred cell of yellow-grey fog; spare grey robes on a chair.', ['Take the grey robes', [item('Grey robes'), ch('With the grey robes.', ['Try to open the wooden chest', 166], ['Open the cell door', 91], ['Leave and open the other door across the large room', 310], ['Get out of Carnex', 75])]], ['Try to open the wooden chest', 166], ['Open the cell door', 91], ['Leave and open the other door across the large room', 310], ['Get out of Carnex', 75]));
def(43, K('race', {sk:10, y:93, n:73, q:'Your Attack Strength against the assassin’s (Skill 10)'}));
def(44, flag('know30'), note('The chieftain beyond ruled his clan for thirty years (make a note).'), ch('The runes warn of guards and a spiked trap.', ['The door with the plaque', 210], ['The door opposite the one you entered by', 99], ['The door opposite the one with the plaque', 311]));
def(45, iff('f:wiz63', [fight(foe('Black Wizard', 10, 15), {poison:3, poisonRounds:3, note:'For the first three Attack Rounds each of his blows does 3 extra from the venom.', win:[ch('The door atop the stairs slams shut. Move swiftly!', ['Flee and leave the town', 75], ['Go straight up the stairs (three actions or fewer first)', 181], ['Take four or more actions first (drinking a Potion, using Antidote and so on)', 126])]})], [fight(foe('Black Wizard', 9, 11), {poison:3, poisonRounds:3, note:'For the first three Attack Rounds each of his blows does 3 extra from the venom.', win:[ch('The door atop the stairs slams shut. Move swiftly!', ['Flee and leave the town', 75], ['Go straight up the stairs (three actions or fewer first)', 181], ['Take four or more actions first (drinking a Potion, using Antidote and so on)', 126])]})]));
def(46, ch('The top of the well.', ['Tie your rope and climb down (leaving the rope behind)', [drop('Rope'), to(201)], 'has:Rope'], ['Jump', [K('skPlus', {add:2, y:[], n:[st(-2, 'a heavy fall')]}), to(201)]]));
def(47, flag('v47'), ch('Deeper into the mountain.', ['Descend the spiral staircase', 206], ['Follow the side-passage', 342], ['Go down the steps ahead', 296]));
def(48, K('ndStam'), note('Check your bonuses: Skill, Stamina, Luck and Attack Strength.'), ch('The door to the Night Dragon’s chamber.', ['Read the runes with the Tome of the Reaches (turn to the page that tells of Dragon Runes)', [K('pz', {key:'tomeRunes', q:'The Tome’s page number about Dragon Runes'})], 'has:Tome of the Reaches'], ['You do not have the Tome', 388]));
def(49, flag('conclave'), to(309));
def(50, flag('shieldFail'), ch('You cannot now obtain the Magic Shield.', ['You also tried for the Magic Sword and failed: your quest is done', [end('dead', 'Without Sword or Shield your quest has failed.')], 'f:swordFail'], ['You have the Sword and the Armor: Armor Number × 4 + Sword Number − 10 (add 2 to your Time Track first)', [K('tt', {by:2}), K('pz', {key:'as50', q:'Armor × 4 + Sword − 10 (turn to that number)'})], ['has:Magic Sword', 'has:Magic Armor']], ['You still seek the Armor or the Sword', 219]));
def(51, to(152));
def(52, K('nem', {by:1}), to(268));
def(53, K('tt', {by:1}), ch('The Night Dragon’s last guardian blocks the single exit.', ['Rush at the monster', 156], ['Fire a longbow or crossbow at it', 399, 'bow'], ['Throw a Magic Mirror at it', 24, 'has:Magic Mirror']));
def(54, flag('swordFail'), K('tt', {by:2}), K('mustEat'), ch('Out of the sinkhole without the Magic Sword.', ['You lack the Armor or the Shield and will seek it', 359, '!has:Magic Armor|!has:Magic Shield'], ['You have both: Armor Number × 4 + Shield Number', [K('pz', {key:'as54', q:'Armor × 4 + Shield (turn to that number)'})], ['has:Magic Armor', 'has:Magic Shield']], ['You also tried and failed to get the Magic Shield: your quest is over', [end('dead', 'Without the Sword or the Shield your quest cannot succeed.')], 'f:shieldFail']));
def(55, fight([foe('First Pilgrim', 8, 7), foe('Second Pilgrim', 8, 7), foe('Third Pilgrim', 8, 8)], {mode:'all', front:2, joinAt:4, highOnly:1, onRound:'join55', note:'Only the highest Attack Strength of all wounds. The third man joins after four Attack Rounds.', win:[gold(5), K('provUp', {n:4}), flag('mark55'), note('Note: the spider-web tattoo, and this paragraph number, 55.'), K('nem', {by:1}), to(275)]}));
def(56, fight(foe('Mirror Self', 0, 0, {self:1}), {mirror56:1, fightActsK:'free56', note:'Your double has your Skill and Stamina, no magic and no Luck. In one Attack Round you may take a free hit (2 off him) or drink a Potion.', win:104}));
def(57, to(26));
def(58, K('tt', {by:1}), iff('n:nem>=5', 137, 169));
def(59, K('luckNem59', {y:116, n:15}));
def(60, to(159));
def(61, K('tt', {by:2}), fight(foe('Grey Assassin', 9, 10), {skMod:-2, note:'You pull your punches to save his robes: −2 to your Attack Strength.', win:[item('Grey robes'), to(333)]}));
def(62, flag('knowPass'), ch('Your man has gone, and the Dark Elf on the Endimion is dead: “north-north-west along the Stormdrake Pass”.', ['Buy some extra equipment or food', 236], ['Sell some furs', 68, 'has:Beaver skins'], ['Leave Rentarn for Stormdrake Pass', 178]));
def(63, st(-2, 'the whirling bola'), flag('wiz63'), note('The wizard gains 1 Skill and 4 Stamina.'), to(45));
def(64, K('tt', {by:4}), K('mustEat'), ch('Back at the fork in the trail.', ['Head south to Carnex', 8, '!f:v8'], ['Continue south-east', [K('tt', {by:2}), to(39)]]));
def(65, K('shop65'));
def(66, fight(foe('Necroworm', 9, 14), {onWound:'necro66', note:'If it bites you even once you carry its disease.', win:[gold(3), to(195)]}));
def(67, K('tt', {by:1}), ch('Back at the crossroads.', ['Open the door opposite', 86, '!f:v86'], ['Make for the door opposite the entrance passage', 133]));
def(68, drop('Beaver skins'), gold(5), ch('Five Gold Pieces for the beaver skins.', ['Buy some extra equipment or food', 236], ['Make for the Rudderless Galley tavern', 286, '!f:v286'], ['Leave Rentarn', 178, 'f:night286']));
def(69, fight([foe('First Acolyte Pair', 9, 10), foe('Second Acolyte Pair', 9, 11)], {mode:'seq', win:[K('honor', {by:1}), to(258)]}));
def(70, ch('Deflect the Dragon’s breath?', ['Use the Magic Shield (it will not then block the real Night Dragon’s breath)', [flag('shieldSpent'), to(211)], 'has:Magic Shield'], ['Take the breath', [st(-6, 'the Dragon’s breath'), to(211)]]));
def(71, ch('The slimy cocoon is resurrecting the Night Dragon!', ['Flee the mountain', 335], ['Prepare to fight whatever rises', 98]));
def(72, flag('chiefPower'), note('Once, in one Attack Round of any fight within the Mist Crypts, you may win automatically and deal 6 damage (Battle actions). The power is lost outside the Crypts.'), K('honor', {by:1}), to(332));
def(73, flag('invis73'), to(93));
def(74, K('tt', {by:2}), ch('A sneak theft by invisibility (losing 1 Honour if you steal the shield).', ['Enter the Great Jarl’s cabin openly instead', 29, '!f:v29'], ['Sneak into the camp: Test your Luck', [K('luck74')]]));
def(75, flag('noCarnex'), ch('You cannot now return to Carnex.', ['You have the Tome of the Reaches and noted three page numbers: add them, then the last two digits × the first', [K('pz', {key:'tome75', q:'Last two digits × the first digit of your three-page total (turn to that number)'})], 'has:Tome of the Reaches'], ['Otherwise', 370]));
def(76, K('provUp', {n:5}), iff('has:Viewing lens', [], [item('Viewing lens')]), gold(7), item('Iron keys'), to(308));
def(77, gold(-999), ch('A pickpocket has your gold!', ['Pursue the thief', 11], ['Head for Lobster Wharf', 354], ['Head for Weaver Gate', 212], ['Cry “Thief! Stop him!”', 279]));
def(78, fight([foe('First Stonemelder', 8, 9), foe('Second Stonemelder', 8, 8)], {mode:'seq', win:[K('stone78')]}));
def(79, K('tt', {by:2}), K('mustEat'), iff('n:nem>=4', 96, 390));
def(80, flag('armorFound'), K('armorNo', {n:12}), note('Make a note of the Armor Number: 12.'), ch('The rent chainmail.', ['Open the door opposite', 120, '!f:v120'], ['Go back along the passage and up the steps', 232]));
def(81, gold(6), item('Magic Sword'), K('swordNo', {n:80}), note('The Sword Number is 80. The Magic Sword adds 1 to your Attack Strength in all fights, and 3 against a Stalker or the Night Dragon.'), ch('Out of the Mist Crypts at sunset.', ['You have the Magic Armor, Shield and Sword and have not met the Loremaster: add the three numbers', [K('pz', {key:'triad', q:'Armor + Shield + Sword Numbers (turn to that number)'})], ['has:Magic Armor', 'has:Magic Shield', '!f:lore']], ['You have the Sword and the Armor but failed to get the Shield: Armor × 4 + Sword − 10', [K('pz', {key:'as50', q:'Armor × 4 + Sword − 10 (turn to that number)'})], ['has:Magic Armor', 'f:shieldFail']], ['You still seek the Armor or the Shield', 359]));
def(82, K('ndPlus', {n:1}), st(-6, 'a cloud of fiery breath'), to(4));
def(83, gold(3), flag('militia'), ch('The landlord and two militiamen burst in on you among four bodies.', ['Give yourself up', 143], ['Jump out of the window', 109]));
def(84, st(-4, 'the Ogre’s fist'), to(102));
def(85, K('tt', {by:4}), K('mustEat'), iff('n:nem>=4', 330, 5));
def(86, ch('Two men at a table: a grey acolyte with a knife, a black-robed assassin making for the bell-pull.', ['Keep attacking the grey acolyte (the assassin fights only when he is dead)', [fight([foe('Grey Acolyte', 8, 8), foe('Black Assassin', 9, 11)], {mode:'seq', key:'f86', win:[K('rounds86')]})]], ['Attack the assassin: fight both together', [fight([foe('Black Assassin', 9, 11), foe('Grey Acolyte', 8, 8)], {mode:'all', key:'f86', win:[K('rounds86')]})]]));
def(87, ch('The Chieftain rises from his throne!', ['You know how many years he ruled: × 5', [K('pz', {key:'years87', q:'Years he ruled × 5 (turn to that number)'})], 'f:know30'], ['You do not know', [iff('n:nem>=4', 202, 254)]], ['Rush and attack the Chieftain anyway', 215]));
def(88, iff('has:Magic Sword', [fight(foe('Chillshadow Horde', 9, 13), {chill:1, note:'You cannot retreat. Each Attack Round you lose 1 Stamina from the cold.', win:[ch('The pyramid swells with light.', ['Flee down the twisting passageway', 53], ['Take one preparatory action (a meal or a Potion)', 189], ['Attack the pyramid at once', 117])]})], [end('dead', 'Without a Magic Sword you cannot fight the Chillshadow Horde.')]));
def(89, flag('amulet'), note('The Loremaster’s amulet: once, at any time except in a fight, it can take you near the Night Dragon’s lair (turn to 289).'), ch('Where will the cat take you?', ['You have two of the treasures: go to the lair now', 233], ['The Sword', 21, ['!has:Magic Sword', '!f:swordFail']], ['The Armor', 5, '!has:Magic Armor'], ['The Shield', 319, ['!has:Magic Shield', '!f:shieldFail']]));
def(90, ch('The Dwarf offers an old brass coin for 2 Gold Pieces.', ['Buy the dwarven coin', [gold(-2), item('Dwarven coin'), flag('coin90'), note('Note: the dwarven coin, paragraph 90.'), ch('With the coin.', ['Turn in for the night', 275], ['Ask about the grey-cloaked men', 337, '!f:v337'], ['Ask about the area generally', 157, '!f:v157'])], 'gold>=2'], ['Turn in for the night', 275], ['Ask about the grey-cloaked men', 337, '!f:v337'], ['Ask about the area generally', 157, '!f:v157']));
def(91, st(-2, 'the numbing fog'), fight(foe('Mutated White Stalker', 8, 13, {stalker:1}), {skMod:-1, win:[ch('The White Stalker is dead.', ['Try the chest', 166, '!f:v166'], ['Open the door opposite', 310], ['Backtrack and leave Carnex', 75])]}));
def(92, ch('What will you ask Nevill about?', ['Grey- or black-robed men', 160], ['Frost Giants to the east', 129], ['The Dragon Conclave', 198]));
def(93, fight(foe('Black Assassin', 10, 13), {skModF:'invis73', note:'If he drank his Potion, −3 to your Attack Strength (he is invisible).', win:[K('provUp', {n:1}), ch('Nothing more of value here.', ['Head for the archway', 267], ['Retreat to the main passage and explore elsewhere', 308])]}));
def(94, ch('“Here’s your money, spy.”', ['Head straight down to the docks', 167], ['Burst into the room and confront the men', 38]));
def(95, iff('has:Ice pick', [K('tt', {by:1})], [K('tt', {by:2})]), iff('has:Magic Sword', [fight(foe('Chillshadow', 8, 7), {chill:1, note:'Each Attack Round you lose 1 Stamina from the cold.', win:[ch('Red and silver doors in this room.', ['Run for one of the doors', 377], ['Fight the advancing monster', 185])]})], [to(113)]));
def(96, to(66));
def(97, SK([], [st(-2, 'a crash on a tight bend')], 'Ride the truck: Test your Skill'), to(259));
def(98, note('You may take four actions before the monster acts (Potions, a Magic Mirror charge, food — at most two meals — or liqueur).'), ch('Your four actions.', ['One of them is drinking the Potion of Invisibility', 253, 'has:Potion of Invisibility'], ['One of them is shooting the skull with a longbow or crossbow', 230, 'bow'], ['Neither of these', 306]));
def(99, ch('Steps down to a round chamber with a well; a passage to the right.', ['Investigate the passage', 138], ['Examine the round chamber', 376]));
def(100, fight(foe('Frost Giant', 10, 15), {foeMod:-3, note:'You are invisible: −3 to his Attack Strength.', win:250}));
def(101, fight([foe('Thief', 7, 7), foe('Thug', 8, 9)], {mode:'all', flee:{to:[gold(-999), ch('You run, leaving all your gold.', ['To Lobster Wharf', 354], ['To Weaver Gate', 212])], free:1, label:'Break off and run (leaving all your gold)'}, win:[K('regain101'), gold(4), luck([ch('You leave the scene.', ['Make for Lobster Wharf', 354], ['Make for Weaver Gate', 212])], [to(279)], 'Leave before the militia come: Test your Luck')]}));
def(102, fight(foe('Woodland Ogre', 8, 21, {dmg:3}), {note:'His club does 3 damage, not 2.', win:[flag('ogreDead'), ch('The Ogre is dead.', ['Climb the vine', 348, '!f:v348'], ['Untie the Ogre’s sack', 375], ['Enter the red tree door', 123], ['Enter the yellow passage', 292])]}));
def(103, iff('has:Grey robes', [luck([lk(1, 'unnoticed')], [K('nem', {by:1})], 'Watched in the town: Test your Luck')], [K('nem', {by:1})]), to(125));
def(104, ch('A four-armed, four-faced Mirror Demon advances; red and silver passages open beside you.', ['Fight the Mirror Demon', 381], ['Flee down the red passage', 123], ['Flee down the silver passage', 146]));
def(105, end('dead', 'Your serpent tattoo betrays you to the guards.'));
def(106, K('shop106'));
def(107, luck([], [st(-4, 'a methane flare')], 'The gas: Test your Luck'), to(317));
def(108, fight(foe('Bone Stalker-Mage', 13, 16, {stalker:1}), {skMod:-1, mage108:1, poison:2, poisonRounds:5, note:'−1 to your Attack Strength from the stench. Rounds 1–2: his spells do 4 (2 of it poison). Rounds 3–5: his poisoned shortsword does 2 + 2 poison. Then 2.', win:[ch('The single exit leads to the Night Dragon’s lair.', ['Go there now', 48], ['Spend time exploring this chamber', 278])]}));
def(109, ch('Out of the window?', ['You are the only living person in the room: escape', 387, '!f:militia'], ['Militiamen are with you: Test your Skill, adding 2', [K('skPlus', {add:2, y:[flag('hunted'), to(387)], n:[to(143)]})], 'f:militia']));
def(110, ch('A trapdoor above a crossroads.', ['Climb down on your rope (leaving it behind)', [drop('Rope'), to(323)], 'has:Rope'], ['Drop to the floor: Test your Skill', [SK([], [st(-2, 'the drop')], 'Drop to the floor: Test your Skill'), to(323)]], ['Go back to the main entrance', [K('tt', {by:1}), to(197)]]));
def(111, ch('The Great Jarl accepts: his son and champion Bagghurd will fight you.', ['Take up the challenge', 204], ['Back down', 170]));
def(112, to(304));
def(113, K('ttDie'), to(361));
def(114, flag('scalm'), note('Note the name Scalmagzaprin (perhaps found in the northern towers).'), ch('The signature reads Scalmagzaprin.', ['Open the cage here', 91, '!f:v91'], ['Leave and open the door opposite', 310], ['Leave the brewery and make for the towers', 383], ['Backtrack and leave Carnex', 75]));
def(115, K('tt', {by:4}), ch('The Mist Crypts: a door ahead, a side-passage leading upwards.', ['Make your way upwards', 356], ['Open the door', 132]));
def(116, ch('Glutinous muck underfoot.', ['Follow one of the descending side-passages', 164], ['Press on to the pillars and the chamber', 392]));
def(117, fight(foe('Pyramidal Cell', 10, 11), {cell117:1, postRound:'cell117', note:'It cannot wound you directly: each round it wins, roll one die on its table.', win:[ch('The Pyramidal Cell is beaten.', ['Your Honour is 3 or more and you have a Sphere of Light: add 130 to the Sphere Number', [K('pz', {key:'sphere117', q:'Sphere Number + 130 (turn to that number)'})], ['n:hon>=3', 'has:Sphere of Light']], ['Otherwise: descend the passage below', 53])]}));
def(118, flag('lore'), to(266));
def(119, end('dead', 'You never wake from your sleep.'));
def(120, flag('v120'), ch('A weapons chamber guarded by a spiny Stone Dwarf.', ['Fight the Stone Dwarf', 282], ['Open the door opposite', 80, '!f:armorFound'], ['Return up the steps', 232]));
def(121, gold(7), item('Iron keys'), K('provUp', {n:4}), to(308));
def(122, K('mustEat'), fight(foe('Greel', 9, 13), {win:208}));
def(123, to(20));
def(124, K('tt', {by:2}), K('mustEat'), ch('A fork in the trail; a weathered sign reads “TO IS…ER”.', ['Head north-east', 322], ['Go north-north-west', 23]));
def(125, ch('Carnex: graveyards, towers, gardens, a brewery and two taverns.', ['Buy Provisions (1 Gold Piece a meal)', [K('buyProv125')], 'gold>=1'], ['The taverns', 142], ['The gardens', 175], ['The brewery', 209], ['The towers', 383], ['The graveyards', 355]));
def(126, end('dead', 'You took too long; the robed men overwhelm you.'));
def(127, K('tt', {by:2}), item('Magic Armor'), note('The Magic Armor adds 1 to your Attack Strength in all fights, and 3 in the Night Dragon’s lair.'), lk(1, 'the repaired armor'), to(220));
def(128, luck([], [st(-4, 'the globe of fire')], 'The Red Wizard’s fireball: Test your Luck'), to(308));
def(129, flag('fwTrick'), ch('Nevill’s firewater trick.', ['Ask about grey- and black-robed men', 160], ['Ask about the Dragon Conclave', 198], ['Shop at the Firewater Emporium', 37], ['Shop elsewhere for supplies', 373], ['Relax in Ismater’s taverns', 207, '!f:t207'], ['Leave Ismater', 268]));
def(130, ch('The door beyond the statue.', ['You have the armor: Armor Number × 5', [K('pz', {key:'armor130', q:'Armor Number × 5 (turn to that number)'})], 'has:Magic Armor|f:armorFound'], ['You do not', 232]));
def(131, ch('You tear up the unreadable note.', ['Open the cage', 91, '!f:v91'], ['Leave and open the door opposite', 310], ['Backtrack and leave Carnex', 75]));
def(132, to(201));
def(133, ch('A long rising passage with throbbing pipes; three doors and a spiral staircase.', ['Open the nearer right-hand door', 389], ['Open the left-hand door', 183], ['Open the further right-hand door', 299], ['Head for the spiral staircase', 262]));
def(134, fight(foe('Frost Giant', 10, 16), {win:371}));
def(135, K('tt', {by:1}), K('mustEat'), ch('How to get into Carnex?', ['Ambush a grey-robed man and take his robes', 61], ['Get information from a villager', 79], ['Give up and go elsewhere', 370]));
def(136, K('honor', {by:1}), ch('Where now?', ['South-west to the sword', 288], ['North-west to the armor', 217], ['South-east to the Frost Giants and the shield', 39]));
def(137, fight(foe('Green Stalker', 10, 10, {stalker:1}), {onWound:'breath137', note:'Each round you lose, Test your Skill; the first failure costs 2 Attack Strength for the rest of this fight and 1 in the next.', win:[K('nem', {by:1}), ch('The Stalker dies.', ['Continue searching round the mountain', 169], ['Return to the tunnel entrance', 78])]}));
def(138, ch('The portcullis blocks the way back; something bangs on the door ahead.', ['Force the portcullis (two attempts, Skill tests adding 4)', [K('skPlus', {add:4, y:[to(182)], n:[K('skPlus', {add:4, y:[to(182)], n:[to(263)]})]})]], ['One mighty heave (Skill test adding 1)', [K('skPlus', {add:1, y:[st(-2, 'a pulled muscle'), flag('nextSkMinus1'), to(182)], n:[to(263)]})]]));
def(139, SK(348, 158, 'The Ogre shakes the vine: Test your Skill'));
def(140, iff('n:nem>=7', [luck(26, 203, 'Bluffing past the guards: Test your Luck')], [to(26)]));
def(141, st(-5, 'the furnace’s heat'), K('stI', {n:2}), K('ndPlus', {n:-3}), note('When you meet the Night Dragon, subtract 3 from its Stamina.'), to(308));
def(142, iff('has:Grey robes', [K('nem', {by:1})], []), ch('Nothing to learn in the taverns.', ['The gardens', 175, '!f:v175'], ['The brewery', 209, '!f:v209'], ['The towers', 383, '!f:v383'], ['The graveyards', 355, '!f:v355']));
def(143, iff('f:hunted', [K('tt', {by:10})], [K('tt', {by:4})]), to(387));
def(144, ch('The domed chamber of the pyramidal creature.', ['Step forward', 88], ['Descend and follow the twisting passageway', 53]));
def(145, st(-2, 'falling rocks'), lk(1, 'hanging on'), fight(foe('Skeleton', 8, 7), {skMod:-1, skel145:1, postRound:'skel145', note:'−1 to your Attack Strength (dazed). An Attack Strength of 17 or more lets it hit you even when you win the round; after such a blow Test your Skill or slip (−4 next round).', win:276}));
def(146, K('maze146'));
def(147, K('lkPlus', {add:3, y:[], n:[st(-4, 'the web-spell'), sk(-1, 'the web-spell')]}), to(271));
def(148, flag('bagDrunk'), note('Bagghurd is cross-eyed: −2 to his Attack Strength in the coming fight.'), to(204));
def(149, st(-6, 'the fiery breath'), to(295));
def(150, iff('n:nem>=4', 173, 202));
def(151, ch('The barrel-filled brewery: three doors.', ['The door to your left', 245], ['The door before you', 341], ['The door to your right', 221]));
def(152, K('tt', {by:5}), item('Magic Armor'), flag('armor152'), note('The Magic Armor adds 1 to your Attack Strength in all fights except against Stalkers, and 2 against the Night Dragon.'), to(220));
def(153, ch('The Frost Giant will take you to the Great Jarl for a gift.', ['Give 4 Gold Pieces', [gold(-4), to(190)], 'gold>=4'], ['Give a bottle of firewater', [drop('Firewater'), to(190)], 'has:Firewater'], ['Give the flask of liqueur', [drop('Flask of liqueur'), to(190)], 'has:Flask of liqueur'], ['Give him nothing', 371]));
def(154, fight(foe('Red Wizard', 11, 15), {wiz154:1, onRound:'wiz154', note:'If he ever wins an Attack Round he pulls the lever (384). Kill him without losing a round to win.', win:76}));
def(155, flag('knowPass'), ch('Your contact dies: “north-north-west… Stormdrake Pass… Frost Giants… firewater, Ismater…”', ['Buy some extra equipment or food', 236], ['Sell furs', 68, 'has:Beaver skins'], ['Leave Rentarn for Stormdrake Pass', 178]));
def(156, st(-3, 'a wall of magical force'), SK(108, 368, 'Test your Skill'));
def(157, ch('“Drunkards, they are.”', ['Ask about the Dragon Reaches', 90, '!f:v90'], ['Ask about the men in grey', 337, '!f:v337'], ['Turn in for the night', 275]));
def(158, st(-5, 'a heavy fall from the vine'), to(102));
def(159, K('tt', {by:1}), ch('Four mine shafts.', ['North', 27], ['South', 242], ['West', 14], ['East', 302]));
def(160, ch('Nevill ushers you out.', ['Shop at the Firewater Emporium', 37], ['Buy some supplies', 373], ['Relax in the taverns', 207, '!f:t207'], ['Leave Ismater', 268]));
def(161, iff('has:Firewater', [note('A sip of firewater keeps you warm.')], [st(-2, 'the wind chill')]), ch('A hundred slaves driven north by four grey-robed men.', ['Leave well alone', 258], ['Attack the grey-robed men', 69]));
def(162, to(266));
def(163, K('provUp', {n:4}), st(-2, 'the guard’s staff'), fight(foe('Grey Acolyte', 8, 9), {win:[ch('The acolyte is dead.', ['Head for the door to your right', 341], ['Make for the door opposite', 245], ['Leave the brewery and explore elsewhere', 333])]}));
def(164, ch('A cavern ringed by a giant mouth of bones.', ['Search it', 349], ['Go back up the passage', [K('tt', {by:1}), to(392)]]));
def(165, iff('has:Grey robes', [], [lk(1, 'a bluff'), K('nem', {by:1})]), to(26));
def(166, iff('has:Ice pick', [SK(280, 297, 'Prise open the chest: Test your Skill')], [K('skPlus', {add:2, y:[to(280)], n:[to(297)]})]));
def(167, ch('A Dark Elf from the Endimion is struck by a dart; a black-robed man flees into a warehouse.', ['Pursue the assassin', 62], ['Try to help the Dark Elf', 155]));
def(168, ch('The juggernaut-statue hammering the fiery pits.', ['Attack the statue', 274], ['Climb back up and search elsewhere', 67]));
def(169, K('provUp', {n:3}), lk(1, 'nourishing plants'), to(78));
def(170, K('honor', {by:-1}), to(298));
def(171, iff('st>=20', [ch('Passage for 4 Gold Pieces if you work aboard (and eat double meals).', ['Accept and work your passage', [gold(-4), flag('doubleMeals'), to(122)], 'gold>=4'], ['Pay the full fare of 10 Gold Pieces', [gold(-10), to(122)], 'gold>=10'], ['Travel by land', 212])], [ch('The full fare is 10 Gold Pieces.', ['Pay the full fare', [gold(-10), to(122)], 'gold>=10'], ['Travel by land', 212])]));
def(172, ch('A steep, slippery, bony passage.', ['Use the magical seed pod: its stripes × 20', [K('pz', {key:'pod172', q:'Stripes on the pod × 20 (turn to that number)'})], 'has:Magical seed pod'], ['Do not', 205]));
def(173, ch('“Fight and overcome me, and I will guide you.”', ['Accept the duel', 365], ['Leave', 332]));
def(174, item('Magic Mirror'), K('mirrorNew'), lk(1, 'the Magic Mirror'), note('The Mirror Number is 100. Three charges, used at any time except in a fight: restore Skill to Initial, or cure disease or restore Stamina to Initial; or in a fight, throw it for 6 damage (it is destroyed).'), ch('Passages to explore.', ['The white passage', 218], ['The red passage', 123], ['The silver passage', 146], ['The yellow passage', 292]));
def(175, ch('A sluice from the lily pond leads down to the sewers.', ['Go down into the sewers', 195], ['The taverns', 142, '!f:v142'], ['The brewery', 209, '!f:v209'], ['The towers', 383, '!f:v383'], ['The graveyards', 355, '!f:v355']));
def(176, K('tt', {by:2}), item('Beaver skins'), K('honor', {by:1}), to(304));
def(177, flag('armorRust'), note('Your Magic Armor’s Attack Strength bonus is 1 less.'), ch('Find a way to descend.', ['Climb down the steps', 147], ['Winged Boots: the name of their wearer (A=1 … Z=26), total × 3', [K('pz', {key:'boots177', q:'Name total × 3 (turn to that number)'})], 'has:Winged Boots'], ['Magical seed pod: stripes × 21', [K('pz', {key:'pod177', q:'Stripes × 21 (turn to that number)'})], 'has:Magical seed pod']));
def(178, ch('Leaving Rentarn: you must find the pass.', ['You know its name: add its letters (A=1 … Z=26)', [K('pz', {key:'pass178', q:'The letter total of the pass’s name (turn to that number)'})], 'f:knowPass'], ['You do not know it: visit the Rudderless Galley tavern', 286]));
def(179, ch('A cone of superfrozen cold!', ['You have the Magic Shield: turn to the Shield Number', [K('pz', {key:'shieldNo', q:'The Shield Number (turn to that number)'})], 'has:Magic Shield'], ['You do not', [st(-6, 'the Dragon’s freezing breath'), to(211)]]));
def(180, to(130));
def(181, fight(foe('High Priest', 11, 15, {dmg:3}), {wand181:1, postRound:'wand181', note:'His scimitar does 3. In each of the first four rounds, Test your Skill adding 3 or a bolt costs you 4.', win:[K('nem', {by:-2}), K('tt', {by:1}), ch('The High Priest is slain.', ['Leave Carnex at once', 75], ['Stay and explore this chamber', 315])]}));
def(182, ch('Beyond the portcullis.', ['Back to the antechamber', 332], ['Descend to the chamber with the well', 376]));
def(183, ch('An antechamber: a closed door ahead, a half-open door to the right.', ['Open the door ahead', 225], ['Enter the room beyond the half-open door', 154], ['Just peek round the half-open door', 331]));
def(184, K('mustEat'), K('mustEat'), K('tt', {by:2}), to(304));
def(185, fight(foe('Bone Stalker', 9, 11, {stalker:1}), {skMod:-1, hand185:1, onRound:'hand185', flee:{to:377, free:1, label:'Flee for one of the doors'}, note:'−1 to your Attack Strength from the stench. Aim at the hand with the amulet (Battle actions): −3 more, but any round you win you seize it.', win:312}));
def(186, K('tt', {by:4}), K('mustEat'), K('hunt186'));
def(187, st(-5, 'the mirror saps you'), K('sk1both'), K('ndSk', {n:-1}), note('When you meet the Night Dragon, subtract 1 from its Skill.'), to(67));
def(188, K('mirrorCh', {n:1}), lk(2, 'the curse lifted'), K('provMax'), to(127));
def(189, SK([], [st(-4, 'the pyramid’s beam')], 'Reach the pyramid first: Test your Skill'), to(117));
def(190, to(29));
def(191, item('Winged Boots'), flag('bootsHarl'), note('The Harlequin’s Winged Boots let you glide safely down through the air.'), to(20));
def(192, fight(foe('Stench Ghoul', 8, 9), {skMod:-2, loseWounds:3, lose:398, note:'−2 to your Attack Strength from the stench. If it hits you three times, turn to 398.', win:277}));
def(193, st(-4, 'a poisoned stab in the back'), fight(foe('Invisible Assassin', 13, 13), {poison:2, poisonRounds:3, note:'His poisoned blade does 2 extra for the next three Attack Rounds.', win:[K('provUp', {n:1}), ch('His limp form reappears.', ['Press on towards the archway', 267], ['Return to the main passageway', 308])]}));
def(194, lk(-1, 'jailed'), K('tt', {by:14}), unflag('hunted'), to(387));
def(195, ch('The central intersection of the sewers (take one you haven’t tried).', ['North-west', 175, '!f:v175'], ['North', 57, '!f:v57'], ['North-east', 273, '!f:v273'], ['South-west', 285, '!f:v285']));
def(196, st(-2, 'the spike'), st(-4, 'its poison'), ch('More traps?', ['Return and choose somewhere else', 234], ['Push the door open anyway', 210]));
def(197, fight([foe('First Skeleton Warrior', 9, 6), foe('Second Skeleton Warrior', 9, 6)], {mode:'seq', win:323}));
def(198, flag('oath'), ch('“They’re all bound by the Oath.”', ['Shop at the Firewater Emporium', 37], ['Buy some supplies', 373], ['Relax in the taverns', 207, '!f:t207'], ['Leave Ismater', 268]));
def(199, ch('The great reptile breathes!', ['You have the Magic Shield: Shield Number × 5', [K('pz', {key:'shield5', q:'The Shield Number × 5 (turn to that number)'})], 'has:Magic Shield'], ['You do not', [st(-6, 'a superheated cloud of flame'), to(295)]]));
def(200, fight(foe('Mountain Basilisk', 8, 13), {skMod:-2, basil200:1, preRound:'basil200', note:'−2 to your Attack Strength (fighting with the Mirror). Before every round roll two dice for the Basilisk: 9 or more and it is turned to stone (188).', win:51}));
def(201, ch('An oval cavern with two plain doors; blue mist drifts from beneath one.', ['Open the door with the blue mist behind it', 326], ['Open the other door', 247]));
def(202, ch('“Begone, and leave me to my peace.”', ['Leave', 332], ['Stay', 254]));
def(203, end('dead', 'Overwhelmed at the gate and dragged away for sacrifice.'));
def(204, ch('Bagghurd squares up to you.', ['Play the firewater trick: the name of the man who told you, A=1 … Z=26, doubled', [K('pz', {key:'nevill204', q:'His name’s letter total × 2 (turn to that number)'})], ['f:fwTrick', 'has:Firewater', '!f:bagDrunk']], ['Fight on', [fight(foe('Bagghurd', 10, 21), {downAt:2, foeModF:'bagDrunk', note:'Reduce him to 2 Stamina or less and he surrenders.', win:307})]]));
def(205, K('climb205'), ch('A spongy chamber with a valve-like door beneath a pulsing knot of tissue.', ['Force open the flap', 362], ['Plunge a weapon into the knot of tissue', 379]));
def(206, ch('A massive Dwarf statue holds out a stone hand.', ['Offer the dwarven coin: double the paragraph where you got it', [K('pz', {key:'coin206', q:'Twice the paragraph where you obtained the coin (turn to that number)'})], 'has:Dwarven coin'], ['Fight the guardian', [fight(foe('Massive Dwarf Statue', 9, 16), {win:130})]]));
def(207, flag('t207'), ch('A grey-robed man with a scar and a forearm tattoo watches you.', ['Challenge the robed man', 257], ['Talk to the robed man', 293], ['Leave and buy some supplies', 373], ['Explore Ismater', 10, '!f:v10'], ['Leave Ismater', 268]));
def(208, K('tt', {by:2}), K('mustEat'), ch('A dark shape on an ice-floe in the mist.', ['Ignore it', 112], ['Row over to investigate', 394]));
def(209, ch('A single grey-robed guard at the brewery’s back door.', ['Attack him', 231], ['Bluff your way past', 364]));
def(210, ch('A chamber of tombs; skeletal figures by an archway.', ['Examine some of the tombs', 249], ['Make for the archway', 380], ['Open the door opposite', 311, '!f:v311'], ['Open the door to your left', 99]));
def(211, fight(foe('Dream Dragon', 12, 16), {win:[lk(1, 'the Dream Dragon destroyed'), K('ndSk', {n:-1}), K('ndPlus', {n:-2}), note('When you meet the Night Dragon, subtract 1 from its Skill and 2 from its Stamina.'), to(281)]}));
def(212, K('mustEat'), K('mustEat'), K('mustEat'), K('tt', {by:6}), ch('Marzail: an inn for the night?', ['Pay 2 Gold Pieces for a bed (regain 4 Stamina)', [gold(-2), st(4, 'a good night'), ch('Three grey-cloaked men with incense-burners on the road; smoke rises from the pine woods to the east.', ['Approach the grey-cloaked men', 252], ['Make for the woodland', 382], ['Avoid both, detour westwards and continue north', 275])], 'gold>=2'], ['Sleep outdoors (eat another meal)', [K('mustEat'), ch('Three grey-cloaked men with incense-burners on the road; smoke rises from the pine woods to the east.', ['Approach the grey-cloaked men', 252], ['Make for the woodland', 382], ['Avoid both, detour westwards and continue north', 275])]]));
def(213, ch('“…berthing today. Stop him and the fool won’t know where to go.”', ['Check new arrivals at the docks', 167], ['Go on eavesdropping', 94], ['Enter the shop', 38]));
def(214, ch('You have time for two actions (a meal, liqueur, a Potion of Stamina, among your choices) before you must run.', ['Run for it', [K('escape214')]]));
def(215, K('stDieLoss', {plus:1, why:'the Chieftain’s bolt'}), to(254));
def(216, ch('You cry out for help.', ['You have a Magic Shield: Shield Number ÷ 10', [K('pz', {key:'shield10', q:'The Shield Number ÷ 10 (turn to that number)'})], 'has:Magic Shield'], ['You do not: fight to the death', 295]));
def(217, K('tt', {by:2}), K('mustEat'), ch('A south-western turning signposted “CARNEX”.', ['Make for Carnex', 8, ['!f:v8', '!f:noCarnex']], ['Press on north-westwards', 85]));
def(218, flag('white218'), note('−1 to your Attack Strength until you enter a passage of another colour.'), ch('Ghostly friends and family turn on you!', ['Stay and fight them', 235], ['Flee towards the ruby glow', 123]));
def(219, K('tt', {by:2}), K('mustEat'), K('mustEat'), ch('Which route?', ['Make for Ismater', 322, '!f:v322'], ['Westwards for the Sword', 2], ['North-east for the Armor', 17]));
def(220, ch('Give the dwarven coin to the Dwarfs?', ['Yes: triple the paragraph where you found it', [K('pz', {key:'coin220', q:'Three times the paragraph where you found the coin (turn to that number)'})], 'has:Dwarven coin'], ['No', 9]));
def(221, ch('A grey-robed guard asleep; food on the table.', ['Take the food', 163], ['Make for the door opposite', 245, '!f:v245'], ['Make for the door to your right as you emerge', 341]));
def(222, to(323));
def(223, luck(75, [end('dead', 'Overpowered by the guards.')], 'Run from the reinforcements: Test your Luck'));
def(224, fight([foe('First Skeleton Warrior', 8, 6), foe('Second Skeleton Warrior', 8, 6)], {mode:'all', win:[note('Their Skulls rise and fly at you!'), fight([foe('First Flying Skull', 8, 4), foe('Second Flying Skull', 8, 5)], {mode:'all', win:87})]}));
def(225, ch('A cupboard of Stalker skulls; a red-robed figure in the next room.', ['Wedge the door shut with your ice pick', [flag('wedged'), K('wedge')], 'has:Ice pick'], ['Jam a crossbow into the frame (ruining it)', [drop('Crossbow'), flag('wedged'), K('wedge')], 'has:Crossbow'], ['Enter the room with the red-robed figure', 154], ['Peek round the half-open door', 331], ['Leave quietly and explore elsewhere', 308]));
def(226, K('nem', {by:1}), ch('Where now?', ['Look for a place named Endimion', 352], ['Look for a person named Endimion', 272]));
def(227, ch('Back on the ground.', ['Untie the Ogre’s sack', 375, '!f:v375'], ['Enter the red tree door', 123], ['Enter the yellow passage', 292]));
def(228, ch('A large chamber: a doorway to your right, a hot rosy glow from an archway ahead.', ['Open the door', 43], ['Go to the archway', 193]));
def(229, flag('runes229'), note('You may ignore the Skill loss in the next paragraph.'), to(388));
def(230, ch('Two actions on shooting give one effective shot (−2 to the skull’s Stamina when it rises).', ['Spend two actions on shooting; your other two include the Potion of Invisibility', [K('ndSkull', {n:-2}), to(253)], 'has:Potion of Invisibility'], ['Spend two actions on shooting; your other two do not', [K('ndSkull', {n:-2}), to(306)]], ['Do not: go back and choose again', 98]));
def(231, fight(foe('Grey Assassin', 9, 10), {win:151}));
def(232, ch('Back in the main passageway.', ['Take the side-turning to your left', 342], ['Descend the spiral staircase', 206], ['Descend the stone steps', 296, '!f:v296']));
def(233, to(289));
def(234, ch('The plaque’s runes.', ['Read them with the Tome of the Reaches (turn to the page about Ward Runes)', [K('pz', {key:'tomeWard', q:'The Tome’s page number about Ward Runes'})], 'has:Tome of the Reaches'], ['The door with the plaque', 196], ['The door opposite the one you entered by', 99], ['The door opposite the one with the plaque', 311]));
def(235, fight(foe('Wraith Horde', 9, 14), {onWound:'horde235', note:'Each time it strikes you, Test your Skill or lose 1 Skill until you wake.', win:[item('Sphere of Light'), K('sphereNo', {n:244}), note('The Sphere Number is 244. It lights your way in darkness and has power against the Night Dragon.'), ch('Passages in the distance.', ['The red passage', 123], ['The silver passage', 146], ['The blue passage', 56])]}));
def(236, K('shop236'));
def(237, K('tt', {by:1}), ch('The surging flame dies down a little.', ['You have the Magic Mirror and Honour 2 or more: Mirror Number ÷ 4', [K('pz', {key:'mirror4', q:'The Mirror Number ÷ 4 (turn to that number)'})], ['has:Magic Mirror', 'n:hon>=2']], ['Otherwise', 308]));
def(238, flag('v238'), to(106));
def(239, ch('A Frost Giant herding goats in the valley below.', ['Sneak up and attack from behind', 134], ['Talk with him', 153], ['Sneak past and on eastwards', 371]));
def(240, K('nem', {by:1}), ch('The Dragon has broken the Oath and is dying. Where did you choose to go?', ['The sword', 21, 'f:destSword'], ['The armor', 5, 'f:destArmor'], ['The shield (most of the way)', 334, 'f:destShield']));
def(241, iff('has:Grey robes', [to(273)], [ch('The statues attack and the alarm is raised!', ['Drink the Potion of Invisibility and escape', [drop('Potion of Invisibility'), to(75)], 'has:Potion of Invisibility'], ['Flee: Test your Luck', [luck([K('st2d', {why:'arrows and bolts'}), to(75)], [end('dead', 'Captured and sacrificed.')], 'Escape the town: Test your Luck')]])]));
def(242, ch('A hazardous experimental shaft.', ['Turn back and try elsewhere', [K('tt', {by:1}), to(391)]], ['Continue despite the hazards', 265]));
def(243, ch('The heart of the maze.', ['Follow the twisting passageway', 53], ['Climb to the hole above', 144]));
def(244, flag('sphere244'), note('One free attack on the Night Dragon, and −1 to its Attack Strength for the first five rounds.'), to(295));
def(245, flag('noBiscuit'), note('Note: eat no biscuits you find, and stay clear of the beer.'), ch('Grey-robed men at steaming vats.', ['Enter and attack the men', 327], ['Enter and bluff your way through', 287], ['Try the door opposite the one you entered by', 341], ['Try the door opposite you', 221, '!f:v221']));
def(246, ch('A grey-robed figure slips into a leather tanner’s workshop.', ['Follow the man', 213], ['Spend tomorrow asking for a person named Endimion', 272], ['Spend tomorrow asking for a place named Endimion', 352]));
def(247, K('trap247'));
def(248, ch('The Red Wizard bargains for his life.', ['Agree: let him take his gold and talk', 316], ['Kill him', 283], ['Tie him up and gag him', 121]));
def(249, st(-4, 'skeletal hands'), K('honor', {by:-1}), to(224));
def(250, K('honor', {by:-1}), ch('The wolves smell you!', ['Throw them off with Catstink', [drop('Catstink'), to(307)], 'has:Catstink'], ['Fight the two Snow Wolves', [fight([foe('First Snow Wolf', 8, 8), foe('Second Snow Wolf', 8, 8)], {mode:'all', win:307})]]));
def(251, ch('The Harlequin accepts your challenge for the boots.', ['Admit defeat', 20], ['Fight him', [fight(foe('Harlequin', 13, 10), {win:305})]]));
def(252, luck(55, 119, 'Sleeping among the pilgrims: Test your Luck'));
def(253, ch('The Potion is wasted against the Night Dragon’s sight.', ['Your other actions include using a longbow or crossbow', 230, 'bow'], ['Otherwise', 306]));
def(254, fight(foe('Undead Chieftain', 11, 12), {chief254:1, note:'If his Attack Strength is 20 or more and beats yours, his blow does 3.', win:[item('Bejeweled chain (worth 10 Gold Pieces)'), to(332)]}));
def(255, K('tt', {by:1}), ch('The Ogre has gone.', ['The red passage through the tree door', 123], ['The yellow passage', 292]));
def(256, iff('f:lore', [note('You know which paragraph to turn to for the Night Dragon.'), K('ndGo')], [flag('lore'), to(266)]));
def(257, K('nem', {by:1}), lk(-1, 'a foolish challenge'), ch('The robed man slips away.', ['Leave and buy some supplies', 373], ['Explore Ismater', 10, '!f:v10'], ['Leave Ismater', 268]));
def(258, K('tt', {by:2}), K('mustEat'), ch('A single tunnel into the Night Dragon’s mountain.', ['Use the Potion of Invisibility: the seller’s name (A=1 … Z=26) × 3', [drop('Potion of Invisibility'), K('pz', {key:'nevill258', q:'The seller’s name total × 3 (turn to that number)'})], 'has:Potion of Invisibility'], ['Approach the tunnel entrance directly', 197], ['Search the area round the entrance', 294]));
def(259, K('d6luck', {key:'r259', q:'Explore the iron mines: roll one die (you may spend 1 Luck to add 1)', hi:5, y:317, n:391}));
def(260, flag('v260'), ch('The Great Jarl wants 10 Gold Pieces, a magical item and two bottles of firewater.', ['Give them all: the firewater’s proof × 3', [K('pz', {key:'proof260', q:'The firewater’s degrees proof × 3 (turn to that number)'})], ['gold>=10', 'magicItem', 'fw2']], ['Issue a challenge', 111], ['Leave the camp and think of another plan', 298]));
def(261, fight([foe('First Assassin', 8, 7), foe('Second Assassin', 8, 8), foe('Third Assassin', 8, 8)], {mode:'seq', win:[gold(3), item('Silver plaque “Endimion”'), ch('Someone bangs on the door.', ['Open the door', 30], ['Search your attackers’ bodies', 83], ['Leave through the window', 109])]}));
def(262, st(-6, 'the helter-skelter fall'), K('nem', {by:2}), ch('Choose a door you have not opened.', ['The nearest door', 299, '!f:v299'], ['The middle door', 183, '!f:v183'], ['The furthest door', 389, '!f:v389']));
def(263, fight([foe('First Skeleton Horde', 7, 11), foe('Second Skeleton Horde', 8, 10)], {mode:'seq', win:[K('tt', {by:1}), to(182)]}));
def(264, ch('Carnex lies west; the Tome of the Reaches is there.', ['Make for Carnex', 343], ['Challenge the Night Dragon at once', 233]));
def(265, SK([st(-2, 'falling rocks')], [K('st2d', {why:'a deluge of rock'}), sk(-1, 'your sword-arm crushed')], 'A roof collapse: Test your Skill'), K('d6luck', {key:'r265', q:'Roll one die (you may spend 1 Luck to subtract 1)', lo:2, y:317, n:391}));
def(266, K('restoreStLk'), to(393));
def(267, ch('Two iron-clad skeletal Dragon-forms tend a living bone furnace.', ['Leave and return to the main passage', 308], ['Enter and attack them', 351]));
def(268, K('tt', {by:2}), ch('Where now?', ['You have not yet been to the Dragon Conclave: march east-north-east', 23, '!f:conclave'], ['Eastwards to the lands of the Frost Giants', [K('tt', {by:2}), to(334)], 'f:conclave'], ['North then north-east to Slate Peak', [K('tt', {by:2}), to(217)], 'f:conclave'], ['South then west to the Mist Crypts', [K('tt', {by:2}), to(2)], 'f:conclave']));
def(269, st(-2, 'a blow on your back'), item('Jeweled amulet'), to(312));
def(270, drop('Dwarven coin'), item('Potion of Stamina'), to(9));
def(271, flag('shadow271'), note('Unless you have a Sphere of Light, each round you win against the Night Dragon roll one more die: a 6 strikes only shadow.'), ch('The Night Dragon is about to breathe!', ['Stand your ground', 199], ['Fire a longbow or crossbow at it', 149, 'bow'], ['Throw acid at it', 82, 'has:Acid'], ['Rush the monster', 4]));
def(272, ch('A wasted day.', ['Spend another day asking for the person', 246], ['Look for a place called Endimion', 352], ['Ask about the grey-robed men', 226, '!f:v226']));
def(273, K('tt', {by:1}), iff('has:Magic Sword', [to(13)], [st(-6, 'the Chillshadow as you flee'), to(75)]));
def(274, fight(foe('Stone Juggernaut', 11, 18, {dmg:3}), {jug274:1, note:'Each blow does 3. An Attack Strength of 23 or more hits you even if yours is higher, for 6.', win:[ch('The Juggernaut is still.', ['Your Honour is 1 or more and you have the Magic Mirror: Mirror Number × 3', [K('pz', {key:'mirror3', q:'The Mirror Number × 3 (turn to that number)'})], ['n:hon>=1', 'has:Magic Mirror']], ['Otherwise, leave', 67])]}));
def(275, K('tt', {by:2}), K('mustEat'), ch('A body slumped on the road ahead.', ['Investigate the body', 3], ['Detour round it and push on to Rentarn', 304]));
def(276, note('You have two actions before it can fight (a meal, a Potion, a Mirror charge, another magic item).'), ch('Take your two actions (among your choices), then:', ['Face the Wizard-Wraith', [fight(foe('Wizard-Wraith', 10, 14), {wraith276:1, onWound:'claw276', note:'Rounds 1–4 his staff does 4; after that his claws do 2.', win:[K('drain276'), to(81)]})]]));
def(277, gold(3), item('Rope', 'Glass bottle', 'Strong brandy'), note('The torn label reads “Larssen’s Firewater. Brewed in Isma…”'), to(332));
def(278, K('ndPlus', {n:1}), ch('A cup-shaped growth holds smoking acid.', ['Take some acid in your glass bottle', [drop('Glass bottle'), item('Acid'), to(48)], 'has:Glass bottle'], ['Leave it', 48]));
def(279, iff('gold>=3', [gold(-3), K('tt', {by:1})], [K('tt', {by:2})]), ch('Released by the militia.', ['Make for Lobster Wharf', 354], ['Make for Weaver Gate', 212]));
def(280, gold(4), item('Leather bag'), K('provCap', {n:17}), lk(1, 'the magical bag'), item('Tattooing ink and needle'), ch('A note with a hard-to-read signature.', ['Read it with your viewing lens', 114, 'has:Viewing lens'], ['You have no viewing lens', 131]));
def(281, unflag('dream'), K('wakeFix'), ch('“There is much for you to do yet!”', ['You have the Shield, Armor and Sword, or two of them and failed to get the third', 301, 'two3'], ['You still seek at least one of them', 89]));
def(282, fight(foe('Stone Dwarf', 8, 10), {stone282:1, note:'If his Attack Strength is 3 or more above yours, your weapon breaks; after that each blow you land does only 1.', win:[K('arms282')]}));
def(283, K('honor', {by:-1}), K('nem', {by:1}), to(76));
def(284, lk(1, 'a timely waking'), fight(foe('White Stalker', 9, 11, {stalker:1}), {poison:2, poisonRounds:3, note:'For the first three rounds its knife does 2 + 2 poison.', win:239}));
def(285, ch('The backyard of a brewery.', ['Make for the taverns', 142], ['Enter the brewery by the back door', 151]));
def(286, flag('v286'), SK(261, 314, 'Up to the third door: Test your Skill'));
def(287, iff('has:Grey robes', [lk(1, 'unchallenged'), to(347)], [flag('noBow327'), to(327)]));
def(288, K('tt', {by:2}), K('mustEat'), ch('A parting of the ways.', ['South-west to the Mist Crypts', [K('tt', {by:4}), to(21)]], ['Westwards to Carnex', 32, ['!f:v8', '!f:noCarnex']]));
def(289, K('provMax'), to(18));
def(290, fight(foe('Dragon Imp', 10, 5), {imp290:1, postRound:'imp290', note:'Each round it wins, roll one die: 1–4 its claws (−1), 5–6 its poisoned tail (−3).', win:[K('maze392')]}));
def(291, ch('The Dragon’s shadow-magic falters; it rears to breathe.', ['Stand your ground', 199], ['Fire a longbow or crossbow at it', 149, 'bow'], ['Throw acid at it', 82, 'has:Acid'], ['Rush the monster', 4]));
def(292, ch('The Harlequin and his winged boots: “Answer my riddles first!”', ['You have the Tome of the Reaches: turn to its first page on Riddles', [K('pz', {key:'tomeRiddles', q:'The Tome’s first page on Riddles'})], 'has:Tome of the Reaches'], ['You do not', 251]));
def(293, iff('n:nem>=4', 357, 303));
def(294, K('tt', {by:1}), ch('A narrow crevice in the rock face.', ['Squeeze along it', 110], ['Enter by the main tunnel', 197]));
def(295, K('nd295'));
def(296, flag('v296'), ch('Two small Dwarf-sized doors.', ['The right-hand door', 120], ['The left-hand door', 80]));
def(297, st(-2, 'reeking gas'), ch('Out of the gas.', ['Cross the chamber and open the door opposite the assassins’ room', 310], ['Leave Carnex', 75]));
def(298, ch('The shield is in the Jarl’s cabin.', ['Use the Potion of Invisibility: the seller’s name (A=1 … Z=26)', [K('pz', {key:'nevill298', q:'The seller’s name total (turn to that number)'})], 'has:Potion of Invisibility'], ['March up to the camp', 29, '!f:v29'], ['You have already been in the camp', 50, 'f:v29']));
def(299, ch('A locked door.', ['Unlock it with your iron keys', 172, 'has:Iron keys'], ['Pick it with your ice pick, oiling it with Walrus Oil', [drop('Flask of Walrus Oil'), SK(172, 372, 'Pick the lock: Test your Skill')], ['has:Ice pick', 'has:Flask of Walrus Oil']], ['Pick it with your ice pick, oiling it with your lantern oil (losing the lantern)', [drop('Lantern'), SK(172, 372, 'Pick the lock: Test your Skill')], ['has:Ice pick', 'has:Lantern']], ['Pick it with your ice pick, unoiled (add 3 to the roll)', [K('skPlus', {add:3, y:[to(172)], n:[to(372)]})], 'has:Ice pick'], ['Smash the door down', 372]));
def(300, ch('“Feed me. I need life energy.”', ['Agree', 187], ['Refuse and leave', 67]));
def(301, iff('f:v8', 233, 264));
def(302, ch('Gas in the Great Mine.', ['Dim your lantern', 317], ['Do not', 107]));
def(303, ch('“Allow me to leave you in peace.”', ['Attack him', 257], ['Follow him', 344], ['Leave and buy some supplies', 373], ['Explore Ismater', 10, '!f:v10'], ['Leave Ismater', 268]));
def(304, K('tt', {by:2}), ch('Rentarn.', ['Buy some extra equipment or food', 236], ['Sell some furs', 68, 'has:Beaver skins|has:Furs'], ['Head straight for the Rudderless Galley tavern', 286]));
def(305, item('Winged Boots'), K('honor', {by:-1}), K('lkBoth', {n:-1}), to(20));
def(306, fight(foe('Night Dragon Skull', 11, 12), {skullAdj:1, win:214}));
def(307, item('Magic Shield'), K('shieldNo', {n:70}), note('The Magic Shield adds 1 to your Attack Strength in all fights. The Shield Number is 70.'), ch('Ready to face the Night Dragon?', ['You have the Shield, Armor and Sword and have not met the Loremaster: add the three numbers', [K('pz', {key:'triad', q:'Armor + Shield + Sword Numbers (turn to that number)'})], ['has:Magic Armor', 'has:Magic Sword', '!f:lore']], ['You have the Armor and the Shield and failed to get the Sword: Armor × 4 + Shield', [K('pz', {key:'as54', q:'Armor × 4 + Shield (turn to that number)'})], ['has:Magic Armor', 'f:swordFail']], ['You still seek the Armor or the Sword', 219]));
def(308, ch('The main long passage.', ['Open the first right-hand door', 389, '!f:v389'], ['Open the second right-hand door', 299, '!f:v299'], ['Open the left-hand door', 183, '!f:v183'], ['Make for the spiral staircase', 262, '!f:v262']));
def(309, flag('conclave'), K('tt', {by:1}), to(378));
def(310, ch('A torch-lit passage north to a trapdoor.', ['Lift the trapdoor', 57], ['Retreat from Carnex', 75]));
def(311, flag('v311'), ch('Gold coins near a half-open door; snarling beyond.', ['Go for the gold', 192], ['Go somewhere else', 332]));
def(312, item('Magic Amulet'), K('amulet312'), note('Each charge cancels one point of Skill lost to an undead creature’s blow, or restores one already lost.'), ch('Leave by which door?', ['The red door', 123], ['The silver door', 146]));
def(313, lk(1, 'the lever fails'), fight(foe('Red Wizard', 11, 13), {downAt:3, note:'At 3 Stamina or below he surrenders.', win:[ch('The wizard begs for mercy.', ['Spare him', 248], ['Slay him', 283])]}));
def(314, st(-2, 'a cosh'), to(261));
def(315, item('Potion of Stamina', 'Tome of the Reaches'), note('The Tome of the Reaches: Ward Runes on page 44, Riddling on page 191, Dragon Runes on page 229 (make a note).'), ch('Get out of the tower!', ['Glide down with the Winged Boots', 75, 'has:Winged Boots'], ['Drink the Potion of Invisibility and escape', [drop('Potion of Invisibility'), to(75)], 'has:Potion of Invisibility'], ['Run for your life: Test your Luck', [luck(75, 126, 'Elude the pursuers: Test your Luck')]]));
def(316, ch('Let the Red Wizard go?', ['Let him go', 128], ['Slay him with a surprise attack', 283], ['Tie him up and gag him despite your agreement', 34]));
def(317, ch('A Mountain Basilisk (Skill 8, Stamina 13)!', ['You have the Magic Mirror: double the Mirror Number', [K('pz', {key:'mirror2', q:'The Mirror Number × 2 (turn to that number)'})], 'has:Magic Mirror'], ['Fight using a steel mirror (−2)', [fight(foe('Mountain Basilisk', 8, 13), {skMod:-2, win:51})], 'has:Steel mirror'], ['Fight looking away (−4)', [fight(foe('Mountain Basilisk', 8, 13), {skMod:-4, win:51})]], ['Fight normally, looking at it (Test your Luck every round)', [fight(foe('Mountain Basilisk', 8, 13), {basil317:1, postRound:'basil317', win:51})]]));
def(318, ch('A bower: red and yellow tree doors, a huge vine with purple-striped seed pods.', ['Run down the red passage', 123], ['Enter the yellow passage', 292], ['Climb the vine', 386], ['Wait and see what happens', 338]));
def(319, item('Firewater', 'Firewater'), note('Two bottles of Larssen’s Firewater, 120 degrees proof.'), to(334));
def(320, drop('Magical seed pod'), ch('A spongy chamber with a valve-like door.', ['Force open the flap', 362], ['Plunge a weapon into the knot of tissue', 379]));
def(321, st(-5, 'the numbing core'), K('lkI', {n:1}), flag('noNdMagic'), note('The Night Dragon cannot use magic spells against you: ignore any later adverse spell effect.'), to(53));
def(322, flag('v322'), K('tt', {by:2}), K('mustEat'), ch('Ismater.', ['Look for paid work', 397], ['Buy some supplies', 373], ['Explore the village', 10], ['Relax in the taverns', 207]));
def(323, ch('The crossroads.', ['Open the door in front of you', 133], ['Open the door to your right', 86], ['Go down the winding stairs', 340]));
def(324, K('tt', {by:1}), ch('No armor here.', ['Take the steps down', 296], ['Take the spiral staircase', 206]));
def(325, flag('nextSkMinus1'), ch('Nothing in the furnace room.', ['You have the Magic Mirror and Honour 2 or more: Mirror Number ÷ 4', [K('pz', {key:'mirror4', q:'The Mirror Number ÷ 4 (turn to that number)'})], ['has:Magic Mirror', 'n:hon>=2']], ['Otherwise', 308]));
def(326, ch('An underground glacier rises to a misty ledge.', ['Use the magical seed pod: turn to its number of stripes', [K('pz', {key:'pod326', q:'The number of stripes on the pod'})], 'has:Magical seed pod'], ['Climb: Test your Skill (adding 4; 1 with spiked boots; none with boots and ice pick)', [K('climb326')]], ['Give up', 54]));
def(327, K('bow327'), fight([foe('First Grey Acolyte', 8, 9), foe('Second Grey Acolyte', 9, 9)], {mode:'all', ladle327:1, note:'In the first two rounds the second acolyte’s ladle of boiling slime does 3.', win:347}));
def(328, gold(4), K('provUp', {n:2}), note('A vellum scrap bears your own name and “town of …mex”.'), luck(112, 184, 'Shout for the Blackheart: Test your Luck'));
def(329, st(-2, 'thrown into the cavern'), SK(211, 179, 'Dodge the Dragon’s breath: Test your Skill'));
def(330, SK([], [st(-3, 'knocked down'), flag('down330')], 'The Black Stalker leaps: Test your Skill'), fight(foe('Black Stalker', 10, 11, {stalker:1}), {down330:1, win:[K('provUp', {n:3}), lk(1, 'a fortunate find'), to(5)]}));
def(331, st(-1, 'an Imp’s needle'), to(154));
def(332, ch('A bare antechamber: a brass plaque on the left-hand door.', ['Study the plaque', 234, '!f:v234'], ['The left-hand door', 196, '!f:v196'], ['The right-hand door', 311, '!f:v311'], ['The door in front of you', 99, '!f:v99']));
def(333, ch('Carnex: grey-robed men watch from the corners.', ['Explore the town openly', 103], ['Keep your head down and be careful', [K('tt', {by:2}), to(125)]]));
def(334, K('tt', {by:2}), K('mustEat'), iff(['n:nem>=5', 'n:tt>=45'], 284, 239));
def(335, end('dead', 'You flee the lair; the Night Dragon will one day return. Your adventure ends just short of success.'));
def(336, drop('Magical seed pod'), SK([], [st(-3, 'the last ten metres')], 'Clamber down the vine: Test your Skill'), to(271));
def(337, flag('v337'), ch('“Don’t you mix with them.”', ['Ask about the Dragon Reaches', 90, '!f:v90'], ['Ask about the area in general', 157, '!f:v157'], ['Turn in for the night', 275]));
def(338, ch('A ten-metre Ogre wants you in his sack!', ['Run for the red tree door', [flag('fledRed'), to(36)]], ['Run for the yellow tree door', [unflag('fledRed'), to(36)]], ['Climb the vine', 84], ['Fight the Ogre', 102]));
def(339, ch('A secret door to more stone steps.', ['Follow these steps', 78], ['Backtrack to the door in the cavern', 132]));
def(340, flag('v340'), iff('n:nem>=7', 28, 168));
def(341, ch('A dusty storeroom; pots of a pleasant biscuity substance.', ['Eat some', 22], ['Leave by the door to your right', 245], ['Leave by the door to your left', 221]));
def(342, ch('A great dusty dining hall; two Giant-headed shields on the wall.', ['Search this chamber and beyond', 324], ['Return and follow the steps down', 296], ['Take the descending spiral staircase', 206]));
def(343, flag('amulet'), note('The amulet: at any time except in a fight it can take you two days’ march south of the Night Dragon’s lair (turn to 289).'), ch('The gates of Carnex open and two guards challenge you.', ['Try to bribe the guards', 358], ['Attack the guards', 223], ['Try to bluff your way through', 32], ['Back off and look for another way in', 135]));
def(344, lk(-1, 'he slips away'), ch('You lose track of him.', ['Leave and buy some supplies', 373], ['Explore Ismater', 10, '!f:v10'], ['Leave Ismater', 268]));
def(345, fight(foe('Flying Skulls', 9, 10), {spell345:1, preRound:'spell345', note:'In each of the first two rounds the wizard casts: roll two dice against his Skill 11 — success hits you for 4, failure hits the skulls for 4.', win:40}));
def(346, K('honor', {by:-1}), st(-2, 'choking spores'), lk(-1, 'choking spores'), to(391));
def(347, st(-3, 'the black-robed man’s spell'), fight([foe('Grey Assassin', 8, 9), foe('Black Assassin', 9, 12)], {mode:'seq', poison:2, poisonRounds:3, poisonFoe:0, note:'For the first three rounds the grey assassin’s poisoned dagger does 2 extra.', win:[ch('Both assassins are dead.', ['Explore behind the secret door', 42], ['Open the other door', 310], ['Leave Carnex', 75])]}));
def(348, flag('v348'), item('Magical seed pod', 'Magical seed pod'), note('The pods have sixteen stripes (make a note).'), iff('f:ogreDead', 227, 255));
def(349, luck([st(-1, 'rising heat')], [st(-4, 'flaring gas')], 'Race back up the passage: Test your Luck'), to(392));
def(350, lk(1, 'the shield holds'), to(295));
def(351, fight([foe('First Red Stalker', 10, 11, {stalker:1}), foe('Second Red Stalker', 10, 10, {stalker:1})], {mode:'all', heat351:1, note:'After four Attack Rounds the heat costs you 1 Attack Strength.', win:[ch('The furnace flares; the heat is oppressive.', ['Search this chamber', 325], ['Retreat into the next room and wait', 237], ['Return to the main passageway', 308])]}));
def(352, K('day352'));
def(353, fight(foe('Bone Stalker', 9, 12, {stalker:1}), {skMod:-1, note:'−1 to your Attack Strength from the stench.', win:161}));
def(354, ch('The Blackheart sails for Rentarn within the hour: 10 Gold Pieces.', ['Pay the fare', [gold(-10), to(122)], 'gold>=10'], ['Try to haggle', 171], ['Take the northern coast road from Weaver Gate', 212]));
def(355, ch('Two armored skeleton statues guard a large vault.', ['Try to force an entry', 241], ['The taverns', 142, '!f:v142'], ['The brewery', 209, '!f:v209'], ['The towers', 383, '!f:v383'], ['The gardens', 175, '!f:v175']));
def(356, ch('Steps up to a distant door.', ['Walk up and open the door', 339], ['Return to the door on the lower level', 132]));
def(357, ch('“Be outside the back yard of this tavern at midnight tonight.”', ['Meet him', [K('tt', {by:1}), to(52)]], ['Leave and buy some supplies', 373], ['Explore Ismater', 10, '!f:v10'], ['Leave Ismater', 268]));
def(358, ch('“Cost yer four gold.”', ['Pay the guards 4 Gold Pieces', [gold(-4), to(333)], 'gold>=4'], ['Attack the guards', 223], ['Try to bluff your way through', 32], ['Back off and look for another way in', 135]));
def(359, K('tt', {by:2}), K('mustEat'), ch('Where now?', ['North to the armor', 186], ['East to the Giants and the shield', 12]));
def(360, K('pay260'), to(307));
def(361, K('tt', {by:1}), to(281));
def(362, ch('A spongy duct to bristly pillars; side-passages slope down.', ['Light your way with your lantern', 15, 'has:Lantern'], ['Light your way with the Sphere of Light', 59, 'has:Sphere of Light'], ['Walk on in the dark', 116]));
def(363, K('tt', {by:1}), K('mustEat'), K('d6luck', {key:'r363', q:'Explore the catacombs: roll one die (you may spend 1 Luck to add 1)', hi:4, y:317, n:391}));
def(364, iff('has:Grey robes', [to(151)], [luck(151, 231, 'Bluff the mute guard: Test your Luck')]));
def(365, fight(foe('Undead Chieftain', 11, 12), {chief254:1, downAt:2, note:'If his Attack Strength is 20 or more and beats yours, his blow does 3. At 2 Stamina or less he yields.', win:[ch('“Lay down your weapon and kneel before me.”', ['Kneel', 72], ['Leave and return to the antechamber', 332])]}));
def(366, K('tt', {by:-1}), to(20));
def(367, gold(1), K('tt', {by:1}), ch('A long search of the smithy.', ['Follow the tunnel opposite the one to the smithy', 19, '!f:v19'], ['Go down the passage facing the one you entered by', 47]));
def(368, st(-4, 'a web of magical fire'), flag('web368'), note('−1 to your Attack Strength against the Stalker-Mage.'), to(108));
def(369, ch('Darkflint the Dwarf shares his stew.', ['Just sleep here', 275], ['Ask about the Dragon Reaches', 90], ['Ask about the grey-cloaked men', 337], ['Ask for general information about the area', 157]));
def(370, ch('Leaving Carnex.', ['You are ready to face the Night Dragon: you know which paragraph to turn to', [K('ndGo')], 'readyND'], ['North-west to Slate Peak', [K('tt', {by:2}), to(85)]], ['South-west to the Mist Crypts', [K('tt', {by:2}), to(288)]], ['Far east to the lands of the Frost Giants', [K('tt', {by:2}), to(39)]]));
def(371, K('tt', {by:1}), ch('The great camp of the Frost Giants.', ['Walk into the camp', 29], ['Circle the perimeter and plan an indirect approach', 298]));
def(372, fight([foe('First Iron Serpent', 8, 8), foe('Second Iron Serpent', 8, 7)], {mode:'all', sway372:1, poison:3, poisonRounds:3, fightStartK:'sway372', note:'Roll one die plus your Honour: 6 or less and the swaying costs you 2 Attack Strength. For the first three rounds each bite does 2 + 3 venom.', win:172}));
def(373, K('shop373'));
def(374, ch('The gem-sphere asks you to plunge it into the dark core.', ['Consent', 321], ['Refuse and descend the passage below', 53]));
def(375, flag('v375'), st(4, 'the deer’s healing saliva'), lk(1, 'a dappled deer'), ch('The deer runs off.', ['Climb the vine', 348, '!f:v348'], ['Enter the red tree door', 123], ['Enter the yellow passage', 292]));
def(376, K('tt', {by:2}), K('mustEat'), note('Note this paragraph, 376, in case you return.'), ch('The bare stone chamber with the well.', ['Climb down into the well (rope or jump)', 46], ['Return to the antechamber', 332], ['Take the passage at the top of the stairs', 138]));
def(377, K('flee377'), ch('Which door did you run for?', ['The red door', 123], ['The silver door', 146]));
def(378, ch('The Green Dragon offers to fly you to the sword, the shield or the armor — breaking the Oath of Kilanirax.', ['Accept: to the sword', [flag('destSword'), to(240)]], ['Accept: to the armor', [flag('destArmor'), to(240)]], ['Accept: to the shield', [flag('destShield'), to(240)]], ['Decline', 136]));
def(379, st(-2, 'steaming acid'), fight(foe('Chillshadow', 9, 10), {skMod:-2, chill:1, note:'−2 to your Attack Strength (half-blinded); you lose 1 Stamina each round from the cold.', win:362}));
def(380, ch('The skeleton guards stir by the archway.', ['Attack the guards', 224], ['Walk on', 87]));
def(381, fight(foe('Mirror Demon', 10, 10), {demon381:1, onWound:'demon381', fightActsK:'smash381', note:'Each time it strikes, roll two dice for its Skill 10: success drags you towards the mirror — Test your Skill or wake (361). Instead of striking you may try to smash its mirror (Battle actions).', win:174}));
def(382, ch('A Dwarf with a battleaxe wants something for rest and shelter.', ['Give him a Potion', [K('givePotion'), to(369)], 'anyPotion'], ['Give him the flask of liqueur', [drop('Flask of liqueur'), to(369)], 'has:Flask of liqueur'], ['Give him the keg of beer', [drop('Keg of beer'), to(369)], 'has:Keg of beer'], ['Sleep outside tonight', 275]));
def(383, ch('Well-armed guards at the towers’ gate.', ['Advance and fight your way through', 203], ['You know the High Priest’s name: its letter total (A=1 … Z=26)', [K('pz', {key:'priest383', q:'The High Priest’s name total (turn to that number)'})], 'f:scalm'], ['Tattoo yourself with a tattoo you have seen: triple the paragraph where you saw it', [K('pz', {key:'tattoo383', q:'Three times the paragraph where you saw the tattoo'})], ['has:Tattooing ink and needle', 'f:tattoo35|f:mark55']], ['Leave the town', 75]));
def(384, iff('f:wedged', 313, 345));
def(385, st(-3, 'a flare of fire'), ch('Nothing of use in the guardroom.', ['Take the passage opposite', 33, '!f:v33'], ['Take the one opposite the tunnel you entered by', 47]));
def(386, SK(139, 158, 'The Ogre advances: Test your Skill'));
def(387, flag('night286'), K('day387'));
def(388, iff('f:runes229', [], [sk(-1, 'the runes drain you')]), ch('The Night Dragon breaks free of its cocoon below!', ['Fire a longbow or crossbow at it', 177, 'bow'], ['Go down the steps', 147], ['Winged Boots: the name of their wearer (A=1 … Z=26), total × 3', [K('pz', {key:'boots177', q:'Name total × 3 (turn to that number)'})], 'has:Winged Boots'], ['Magical seed pod: stripes × 21', [K('pz', {key:'pod177', q:'Stripes × 21 (turn to that number)'})], 'has:Magical seed pod']));
def(389, flag('v389'), luck([st(-1, 'flying bones')], [st(-3, 'flying bones')], 'Duck the bony missiles: Test your Luck'), fight([foe('First Skeleton Warrior', 9, 8), foe('Second Skeleton Warrior', 9, 7)], {mode:'all', win:[ch('The skeletons are destroyed.', ['Return to the main corridor', 308], ['Advance on the door opposite', 228])]}));
def(390, ch('“I don’t know nothing, I don’t.”', ['Ambush one of the grey-robed men', 61], ['Give up and leave Carnex', 370]));
def(391, K('tt', {by:1}), ch('Back at the junction (a direction not taken before).', ['North', 27, '!f:v27'], ['South', 242, '!f:v242'], ['West', 14, '!f:v14'], ['East', 302, '!f:v302']));
def(392, ch('The pillars form a wall.', ['Force through, oiled with Walrus Oil (−1)', [drop('Flask of Walrus Oil'), st(-1, 'squeezed'), K('maze392')], 'has:Flask of Walrus Oil'], ['Force through, oiled with lantern oil (−1)', [flag('lanternDry'), st(-1, 'squeezed'), K('maze392')], 'has:Lantern'], ['Force through (−4)', [st(-4, 'squeezed and crushed'), K('maze392')]]));
def(393, ch('“Do not enter the Dreamtime lightly.”', ['Resume your quest at once', 281], ['Seek help in the Dreamtime', 6]));
def(394, ch('A black-cloaked body frozen face down on the floe.', ['Investigate the corpse', 35], ['Row back at once', 112]));
def(395, ch('The black passage ends at a red door and a silver door; a skeletal statuette of the Night Dragon stands between.', ['Open the red door', 123], ['Open the silver door', 146], ['Pick up the statuette', 361], ['Smash the statuette', 329]));
def(396, ch('Notes on a device that toughens the Night Dragon’s bones.', ['Open the door opposite the entrance passage', 133], ['Descend the winding stairs', 340, '!f:v340']));
def(397, K('work397'));
def(398, end('dead', 'The final blow paralyzes you.'));
def(399, SK(108, 368, 'Move forward: Test your Skill'));
def(400, end('win', 'The mountain blows apart behind you, and a Gold Dragon carries you away to a dreamless sleep.'));
const PG0 = 9, PGN = 146;
const PG = [0, 16, 16, 16, 16, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 22, 22, 23, 23, 23, 23, 23, 24, 24, 24, 25, 25, 25, 25, 25, 26, 26, 27, 27, 27, 27, 28, 28, 28, 28, 29, 29, 30, 30, 30, 31, 32, 32, 33, 33, 33, 33, 33, 34, 34, 34, 34, 35, 36, 36, 37, 37, 37, 37, 38, 38, 38, 39, 39, 39, 40, 41, 41, 41, 42, 42, 42, 42, 42, 43, 43, 44, 44, 45, 45, 46, 46, 46, 47, 47, 47, 47, 48, 48, 48, 48, 49, 49, 49, 50, 50, 51, 51, 51, 51, 52, 52, 52, 52, 53, 53, 53, 54, 54, 54, 55, 55, 55, 56, 56, 56, 56, 57, 57, 57, 58, 58, 58, 59, 59, 59, 60, 60, 60, 60, 60, 61, 61, 62, 62, 62, 63, 63, 63, 63, 63, 64, 64, 65, 65, 65, 65, 66, 66, 66, 66, 67, 67, 67, 67, 68, 68, 69, 69, 69, 69, 70, 70, 70, 71, 71, 71, 71, 72, 73, 73, 73, 73, 74, 74, 74, 75, 75, 75, 76, 76, 77, 77, 77, 77, 77, 78, 78, 78, 78, 78, 79, 79, 80, 80, 81, 81, 81, 81, 82, 82, 83, 83, 83, 83, 83, 84, 84, 84, 84, 84, 85, 85, 86, 86, 86, 86, 86, 87, 87, 87, 87, 87, 88, 88, 89, 89, 90, 90, 90, 91, 91, 91, 91, 92, 92, 92, 93, 93, 94, 94, 94, 94, 94, 95, 95, 95, 95, 96, 96, 97, 97, 98, 98, 98, 99, 99, 99, 99, 99, 100, 100, 100, 101, 101, 102, 102, 102, 103, 103, 103, 104, 104, 104, 104, 104, 105, 105, 105, 106, 106, 106, 107, 107, 107, 108, 108, 108, 108, 108, 109, 109, 109, 110, 110, 111, 111, 111, 111, 112, 112, 112, 112, 113, 114, 115, 115, 115, 116, 116, 116, 117, 117, 117, 117, 118, 118, 119, 119, 120, 120, 120, 120, 120, 121, 121, 121, 121, 122, 122, 122, 123, 123, 123, 124, 125, 125, 125, 125, 126, 126, 126, 127, 127, 127, 128, 128, 128, 128, 129, 129, 129, 129, 129, 130, 130, 130, 130, 130, 131, 131, 132, 132, 132, 132, 133, 133, 133, 133, 134, 134, 135, 135, 135, 135, 136, 137, 137, 137, 137, 138, 138, 139, 139, 139, 139, 139, 140];
const PE = [0, 16, 16, 16, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 22, 22, 23, 23, 23, 23, 23, 24, 24, 24, 25, 25, 25, 25, 25, 26, 26, 27, 27, 27, 27, 28, 28, 28, 28, 29, 29, 30, 30, 30, 31, 32, 32, 33, 33, 33, 33, 33, 34, 34, 34, 34, 35, 36, 36, 37, 37, 37, 37, 38, 38, 38, 39, 39, 39, 40, 41, 41, 41, 42, 42, 42, 42, 42, 43, 43, 44, 44, 45, 45, 46, 46, 46, 47, 47, 47, 47, 48, 48, 48, 48, 49, 49, 49, 50, 50, 51, 51, 51, 51, 52, 52, 52, 52, 53, 53, 53, 54, 54, 54, 55, 55, 55, 56, 56, 56, 56, 57, 57, 57, 58, 58, 58, 59, 59, 59, 60, 60, 60, 60, 60, 61, 61, 62, 62, 62, 63, 63, 63, 63, 63, 64, 64, 65, 65, 65, 65, 66, 66, 66, 66, 67, 67, 67, 67, 68, 68, 69, 69, 69, 69, 70, 70, 70, 71, 71, 71, 71, 72, 73, 73, 73, 73, 74, 74, 74, 75, 75, 75, 76, 76, 77, 77, 77, 77, 77, 78, 78, 78, 78, 78, 79, 79, 80, 80, 81, 81, 81, 81, 82, 82, 83, 83, 83, 83, 83, 84, 84, 84, 84, 84, 85, 85, 86, 86, 86, 86, 86, 87, 87, 87, 87, 87, 88, 88, 89, 89, 90, 90, 90, 91, 91, 91, 91, 92, 92, 92, 93, 93, 94, 94, 94, 94, 94, 95, 95, 95, 95, 96, 96, 97, 97, 98, 98, 98, 99, 99, 99, 99, 99, 100, 100, 100, 101, 101, 102, 102, 102, 103, 103, 103, 104, 104, 104, 104, 104, 105, 105, 105, 106, 106, 106, 107, 107, 107, 108, 108, 108, 108, 108, 109, 109, 109, 110, 110, 111, 111, 111, 111, 112, 112, 112, 112, 113, 114, 115, 115, 115, 116, 116, 116, 117, 117, 117, 117, 118, 118, 119, 119, 120, 120, 120, 120, 120, 121, 121, 121, 121, 122, 122, 122, 123, 123, 123, 124, 125, 125, 125, 125, 126, 126, 126, 127, 127, 127, 128, 128, 128, 128, 129, 129, 129, 129, 129, 130, 130, 130, 130, 130, 131, 131, 132, 132, 132, 132, 133, 133, 133, 133, 134, 134, 135, 135, 135, 135, 136, 137, 137, 137, 137, 138, 138, 139, 139, 139, 139, 139, 140, 140];
const RULINGS = [
  ['Bonus points', 'Before you set out you add two bonus points: choose two of Skill +1, Luck +1 and Stamina +2 (each once). Skill and Luck cannot go above 12; your Initial scores rise with them.'],
  ['Time Track, Nemesis and Honour', 'The guide keeps your Time Track, Nemesis and Honour scores (all start at 0; Honour can go below zero) and shows them on your sheet. Where a paragraph checks one, the guide checks it for you.'],
  ['Meals you must eat', 'Where the book says you must eat a meal, the guide takes a Provision without giving Stamina; with none left you lose 2 Stamina instead. You may also eat at any time out of a fight for 4 Stamina. You can carry 12 Provisions (17 with the magic leather bag).'],
  ['Turning to a number you work out', 'Where the book has you work out a number (the Armor, Shield, Sword and Mirror Numbers, a name turned into a number, a page of the Tome, the stripes on a pod), the guide asks you for the number and turns there. A wrong number takes you wherever it leads, as in the book.'],
  ['Magic items in a fight', 'The guide adds the Attack Strength bonuses of the Magic Armor, Magic Shield and a magic sword where the book gives them (only one magic sword counts at a time). The Magic Mirror’s charges, the Potions, the liqueur and the Poison Antidote and Salve are offered among your choices when they can be used.'],
  ['Dreamtime', 'While you are in Dreamtime, if your Stamina falls to zero you do not die: the guide takes you to 281 at once, and you wake with 1 Stamina. Skill lost to the Wraith Horde comes back when you wake.'],
  ['Poison', 'Where a foe’s blow carries poison, the guide adds the extra damage for the rounds the book gives. Poison Salve smeared before a fight stops that extra damage in your next fight against a poisoned weapon; the Poison Antidote, after a fight, gives back the Stamina the poison took in it.'],
  ['Fights where only the highest Attack Strength wounds', 'Against the three pilgrims (55) the guide rolls each Attack Strength and only the highest of all wounds; a tie for the highest means no one is hurt that round.'],
  ['The armor’s dwarves (9)', 'Section 9 gives no way on if you hold the Sword or the Shield but have not yet tried for the other; the guide then lets you go on to 41, as when you have neither.'],
  ['The slippery passage (205)', 'The book asks for two Skill tests per climb; the guide counts a climb as made only when both succeed. Each failed climb costs 1 Stamina and adds 1 to your Time Track.']
];
const HUMAN = /Assassin|Acolyte|Wizard|Pilgrim|Thief|Thug|High Priest/;
const H2 = {drop:(c, n) => { const i = inv(c).indexOf(n); if(i >= 0) c.inv.splice(i, 1); }};
const bow = c => hasI(c, 'Longbow') || hasI(c, 'Crossbow');
const anyPotion = c => inv(c).filter(x => /^Potion of /.test(x));
const PZA = {triad:162, as50:118, as54:118, shield5:350, shield10:7, armor130:60, mirror4:25, mirror3:300, mirror2:200, sphere117:374, nevill258:222, nevill204:148, nevill298:74,
  coin206:180, coin220:270, years87:150, tome75:256, tomeRunes:229, tomeWard:44, tomeRiddles:191, pass178:124, proof260:360, pod172:320, pod177:336, pod326:16, boots177:291,
  priest383:140, tattoo383:c => F0(c).mark55 ? 165 : 105, shieldNo:70, ndGo:c => F0(c).amulet ? 289 : 162};
const provCap = c => num(F0(c).provCap) || 12;
const meal = c => { if(num(c.prov) > 0){ c.prov = num(c.prov) - 1; return 'a Provision'; } return ''; };
const skNow = c => num(c.sk);
const fT = (f, o, t) => Object.assign(fn(f, o), {to2:t});
const dz2 = (k, q) => dz(k, '2d6', q);
const DREAM = new Set([20, 56, 318, 218, 292, 95, 395, 146, 123, 31, 104, 381, 174, 235, 211, 179, 329, 361, 366, 243, 377, 185, 269, 312, 113, 191, 251, 305, 386, 139, 158, 102, 348, 227, 255, 375, 36, 84, 338, 290, 392, 116, 164, 349, 59, 15, 362, 379, 320, 205, 172, 88, 189, 117, 144, 374, 321, 53, 156, 368, 399, 108, 278, 48, 388, 147, 177, 271, 291, 199, 149, 82, 4, 295, 70, 216, 7, 350, 244, 71, 98, 230, 253, 306, 214, 400, 335, 24, 365].map(String));
const fnx = {
  lkT(c, s, h){ const r = h.roll(2), t = r[0] + r[1] + num(s.add), ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, num(s.add), ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1);
    h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? s.y : s.n; },
  skT(c, s, h){ return [fn('skR', s)]; },
  skR(c, s, h){ const mod = num(s.mod) + num(s.add), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure');
    h.say(c, `Test your Skill: ${t} against ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? s.y : s.n; },
  skPlus(c, s, h){ return [fn('skR', {y:A(s.y), n:A(s.n), add:s.add, q:s.q || `Test your Skill, adding ${s.add}`})]; },
  lkPlus(c, s, h){ return [fn('lkT', {y:A(s.y), n:A(s.n), add:s.add, q:s.q || `Test your Luck, adding ${s.add}`})]; },
  pz(c, s, h){ const v = PZA[s.key]; const a = typeof v === 'function' ? v(c) : v; return [{t:'num', q:s.q, k:'pz', min:1, max:400, goto:true, btn:'Turn to it', simAns:a || 1}]; },
  tt(c, s, h){ const F = F0(c); F.tt = Math.max(0, num(F.tt) + num(s.by)); h.say(c, `Time Track ${s.by >= 0 ? '+' : ''}${s.by}: ${F.tt}.`); return []; },
  ttDie(c, s, h){ return [dz('td', '1d6', 'Roll one die: add it to your Time Track'), fn('ttDie2')]; },
  ttDie2(c, s, h){ return [fn('tt', {by:num(F0(c).td)})]; },
  nem(c, s, h){ const F = F0(c); F.nem = Math.max(0, num(F.nem) + num(s.by)); h.say(c, `Nemesis ${s.by >= 0 ? '+' : ''}${s.by}: ${F.nem}.`); return []; },
  honor(c, s, h){ const F = F0(c); F.hon = num(F.hon) + num(s.by); h.say(c, `Honour ${s.by >= 0 ? '+' : ''}${s.by}: ${F.hon}.`); return []; },
  mustEat(c, s, h){ const F = F0(c), times = F.doubleMeals ? 2 : 1; for(let i = 0; i < times; i++){ const m = meal(c); if(m) h.say(c, `You must eat: ${m} goes, with no Stamina gained.`); else { c.st = num(c.st) - 2; h.say(c, `You have nothing to eat: −2 Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return [end('dead', 'You collapse from hunger.')]; } } return []; },
  huntOrEat(c, s, h){ if(!bow(c)) return [fn('mustEat')]; return [ch('A meal is due.', ['Hunt with your bow instead (add 1 to your Time Track)', [fn('tt', {by:1})]], ['Eat a meal from your Provisions', [fn('mustEat')]])]; },
  provUp(c, s, h){ const n = Math.max(0, Math.min(num(s.n), provCap(c) - num(c.prov))); c.prov = num(c.prov) + n; h.say(c, `Provisions: ${c.prov}.`); return []; },
  provMax(c, s, h){ c.prov = Math.max(num(c.prov), provCap(c)); h.say(c, `Provisions: ${c.prov}.`); return []; },
  provCap(c, s, h){ F0(c).provCap = num(s.n); return []; },
  st2d(c, s, h){ return [dz2('s2', `Roll two dice: the Stamina you lose to ${s.why}`), fn('st2db', s)]; },
  st2db(c, s, h){ return [st(-num(F0(c).s2), s.why)]; },
  stDieLoss(c, s, h){ return [dz('sd', '1d6', `Roll one die${s.plus ? ' (+' + s.plus + ')' : ''}: the Stamina you lose`), fn('stDie2', s)]; },
  stDie2(c, s, h){ return [st(-(num(F0(c).sd) + num(s.plus)), s.why)]; },
  stI(c, s, h){ c.stI = num(c.stI) + num(s.n); c.st = Math.min(num(c.stI), num(c.st) + num(s.n)); h.say(c, `Initial Stamina ${c.stI}.`); return []; },
  lkI(c, s, h){ c.lkI = Math.min(12, num(c.lkI) + num(s.n)); c.lk = Math.min(num(c.lkI), num(c.lk) + num(s.n)); h.say(c, `Initial Luck ${c.lkI}, Luck ${c.lk}.`); return []; },
  lkBoth(c, s, h){ c.lkI = Math.max(0, num(c.lkI) + num(s.n)); c.lk = Math.max(0, Math.min(num(c.lkI), num(c.lk) + num(s.n))); h.say(c, `Initial Luck ${c.lkI}, Luck ${c.lk}.`); return []; },
  sk1both(c, s, h){ c.skI = Math.min(12, num(c.skI) + 1); c.sk = Math.min(num(c.skI), num(c.sk) + 1); h.say(c, `Initial Skill ${c.skI}, Skill ${c.sk}.`); return []; },
  restoreStLk(c, s, h){ c.st = Math.max(num(c.st), num(c.stI)); c.lk = Math.max(num(c.lk), num(c.lkI)); h.say(c, `Stamina ${c.st}, Luck ${c.lk}.`); return []; },
  armorNo(c, s, h){ F0(c).armorNo = num(s.n); return []; },
  swordNo(c, s, h){ F0(c).swordNo = num(s.n); return []; },
  shieldNo(c, s, h){ F0(c).shieldNo = num(s.n); return []; },
  sphereNo(c, s, h){ F0(c).sphereNo = num(s.n); return []; },
  mirrorNew(c, s, h){ F0(c).mirror = 3; return []; },
  mirrorCh(c, s, h){ const F = F0(c); if(hasI(c, 'Magic Mirror')){ F.mirror = num(F.mirror) + num(s.n); h.say(c, `The Magic Mirror gains a charge: ${F.mirror}.`); } return []; },
  amulet312(c, s, h){ return [dz('am', '1d6', 'Roll one die: the Magic Amulet’s charges (the roll plus 1, unless you roll a 6)'), fn('am2')]; },
  am2(c, s, h){ const F = F0(c), r = num(F.am); F.amuletCh = r === 6 ? 6 : r + 1; h.say(c, `The Magic Amulet has ${F.amuletCh} charges.`); return []; },
  ndStam(c, s, h){ const F = F0(c); F.ndTT = Math.ceil(num(F.tt) / 10) - 6; h.say(c, `Your Time Track of ${num(F.tt)} gives the Night Dragon ${F.ndTT >= 0 ? '+' : ''}${F.ndTT} Stamina.`); return []; },
  ndPlus(c, s, h){ const F = F0(c); F.ndSt = num(F.ndSt) + num(s.n); return []; },
  ndSk(c, s, h){ const F = F0(c); F.ndSkM = num(F.ndSkM) + num(s.n); return []; },
  ndSkull(c, s, h){ const F = F0(c); F.skullSt = num(F.skullSt) + num(s.n); return []; },
  ndGo(c, s, h){ return [fn('pz', {key:'ndGo', q:'The paragraph you know for the Night Dragon'})]; },
  nd295(c, s, h){ const F = F0(c), o = [];
    if(hasI(c, 'Sphere of Light') && !F.sphere244) o.push(['Use the Sphere of Light: turn to the Sphere Number', [fn('pz', {key:'sphere295', q:'The Sphere Number (turn to that number)'})]]);
    const mid = F._mid && F._mid.nd, sk0 = 17 + num(F.ndSkM), st0 = 32 + num(F.ndSt) + num(F.ndTT);
    const fo = {key:'nd', nd295:1, win:[to(71)], note:'Each of its blows costs you 3 Stamina.'};
    if(!F.ndLowDone){ fo.lowSt = 4; fo.lowTo = [fn('ndLow')]; }
    if(!mid && hasI(c, 'Magic Sword')) fo.first = 'win';
    const f = fight0(foe('Night Dragon', sk0, Math.max(1, st0), {nd:1, dmg:3}), fo);
    o.push(['Fight the Night Dragon', [f]]);
    return [ch(mid ? 'The fight with the Night Dragon goes on.' : `The Night Dragon: Skill ${sk0}, Stamina ${Math.max(1, st0)}.`, ...o)]; },
  ndLow(c, s, h){ const F = F0(c); F.ndLowDone = 1; F._mid = F._mid || {}; F._mid.nd = {foes:(F._foeSts || []).slice(), champs:[], allies:[], rnd:num(F._fRounds)}; return [to(216)]; },
  shield7(c, s, h){ H2.drop(c, 'Magic Shield'); c.st = Math.min(num(c.stI), num(c.st) + 10); h.say(c, `The Magic Shield’s energies heal you: Stamina ${c.st}. The Shield is gone.`); return []; },
  breath4(c, s, h){ return [st(-6, 'the Dragon’s breath'), to(295)]; },
  c32(c, s, h){ return [ch('The guards will not let you in.', ['Attack the guards and fight your way in', [to(223)]], ['Back off and look for another way in', [to(135)]], ['Leave Carnex and try elsewhere', [to(75)]])]; },
  dream20(c, s, h){ const F = F0(c), steps = [];
    if(F.dream) steps.push(dz('dt', '1d6', 'Back in the misty chamber: roll one die (less 1) for your Time Track'), fn('dt2'));
    F.dream = 1; delete F.white218;
    const P = [['The blue passage', 56, 'v56'], ['The green passage', 318, 'v318'], ['The white passage', 218, 'v218'], ['The yellow passage', 292, 'v292'], ['The grey passage', 95, 'v95'], ['The black passage', 395, 'v395'], ['The silver passage', 146, '']];
    const o = P.filter(p => !p[2] || !F[p[2]]).map(p => [p[0], [to(p[1])]]);
    o.push(['End your adventures in Dreamtime by waking', [to(31)]]);
    return [...steps, ch('Which passage will you follow?', ...o)]; },
  dt2(c, s, h){ return [fn('tt', {by:Math.max(0, num(F0(c).dt) - 1)})]; },
  wake31(c, s, h){ return [ch('Try to wake: roll one die (4 or more wakes you).', ['Roll as it falls', [fT('wake2', {plus:0}, ['281', '20'])]], ['Spend 1 Luck to add 1 to the roll', [fT('wake2', {plus:1}, ['281', '20'])], 'lk>=1'])]; },
  wake2(c, s, h){ if(s.plus) c.lk = num(c.lk) - 1; return [dz('wk', '1d6', `Roll one die${s.plus ? ' (+1)' : ''}`), fn('wake3', s)]; },
  wake3(c, s, h){ const F = F0(c), t = num(F.wk) + num(s.plus); if(t >= 4) return [to(281)];
    const left = ['v56', 'v318', 'v218', 'v292', 'v95', 'v395'].some(k => !F[k]); if(left) return [to(20)];
    return [fn('tt', {by:2}), fn('wake31')]; },
  wakeFix(c, s, h){ const F = F0(c); delete F.dream; delete F.white218; if(num(c.st) <= 0){ c.st = 1; h.say(c, 'You wake with 1 Stamina.'); } if(num(F.dreamSk)){ c.sk = Math.min(num(c.skI), num(c.sk) + num(F.dreamSk)); h.say(c, `Your lost Skill returns: Skill ${c.sk}.`); F.dreamSk = 0; } return []; },
  dst(c, s, h){ c.st = num(c.st) + num(s.n); h.say(c, `${s.n} Stamina${s.why ? ' · ' + s.why : ''}: ${c.st}.`); if(num(c.st) <= 0 && F0(c).dream){ h.say(c, 'You are “killed” in Dreamtime: you wake at once.'); return [to(281)]; } if(num(c.st) <= 0) return [end('dead', 'Your Stamina is gone.')]; return []; },
  chillFlee(c, s, h){ return [dz('cf', '1d6', 'Roll one die: half, rounded up, is the blows the Chillshadow strikes as you flee (2 each)'), fn('chillF2')]; },
  chillF2(c, s, h){ const n = Math.ceil(num(F0(c).cf) / 2); return [fn('dst', {n:-2 * n, why:`${n} blow${n > 1 ? 's' : ''} as you flee`})]; },
  flee377(c, s, h){ return [dz('fl', '1d6', 'Roll one die: the free hits the monster gets (2 each)'), fn('fl377b')]; },
  fl377b(c, s, h){ const n = num(F0(c).fl); return [fn('dst', {n:-2 * n, why:`${n} free hit${n > 1 ? 's' : ''}`})]; },
  luckNem59(c, s, h){ const add = Math.max(0, num(F0(c).nem) - 7); return [fn('lkT', {y:A(s.y), n:A(s.n), add, q:`Test your Luck${add ? ', adding ' + add : ''}`})]; },
  luck74(c, s, h){ const o = [['Test your Luck as it falls', [fn('lkT', {y:[fn('honor', {by:-1}), to(250)], n:[to(100)], q:'Pass the guards: Test your Luck'})]]];
    if(hasI(c, 'Vial of smoke powder')) o.push(['Use the smoke powder as a decoy (subtract 3; if Lucky, regain 1 Luck)', [drop('Vial of smoke powder'), fn('lkT', {y:[lk(1, 'the decoy'), fn('honor', {by:-1}), to(250)], n:[to(100)], add:-3, q:'Pass the guards: Test your Luck, subtracting 3'})]]);
    return [drop('Potion of Invisibility'), ch('Make yourself invisible and head for the camp.', ...o)]; },
  race(c, s, h){ return [dz2('ra', s.q || 'Your Attack Strength: two dice'), dz2('rb', 'His Attack Strength: two dice'), fn('race2', s)]; },
  race2(c, s, h){ const F = F0(c), a = num(F.ra) + skNow(c), b = num(F.rb) + num(s.sk); h.say(c, `${a} against ${b}.`); if(a === b){ h.say(c, 'A draw: roll again.'); return [fn('race', s)]; } return A(a > b ? s.y : s.n); },
  stone78(c, s, h){ return [fn('skR', {y:[to(332)], n:[fight0(foe('Second Stonemelder', 8, 8), {win:[to(332)]})], q:'Escape the rising Stonemelder: Test your Skill'})]; },
  rounds86(c, s, h){ const n = num(F0(c)._fRounds); h.say(c, `The fight took ${n} Attack Rounds.`); return [...(n > 7 ? [fn('nem', {by:2})] : []), ch('Search the room or leave?', ['Leave and open the door in the right-hand passage', [to(133)]], ['Leave and descend the winding stairs', [to(340)], '!f:v340'], ['Search this room', [to(396)]])]; },
  regain101(c, s, h){ return []; },
  firewater(c, s, h){ const F = F0(c), n = cnt(c, 'Firewater'), o = [];
    if(n < 4 && num(c.gold) >= 8) o.push(['Buy two bottles (8 Gold Pieces)', [gold(-8), item('Firewater', 'Firewater'), fn('firewater')]]);
    if(n >= 2 && n < 4 && num(c.gold) >= 4) o.push(['Buy one more bottle (4 Gold Pieces)', [gold(-4), item('Firewater'), fn('firewater')]]);
    if(n >= 1 && num(c.gold) >= 1 && !hasI(c, 'Empty corked bottle')) o.push(['Buy an empty corked bottle (1 Gold Piece)', [gold(-1), item('Empty corked bottle'), fn('firewater')]]);
    o.push(['Done', []]); return [ch(`Larssen’s Firewater: 4 Gold Pieces a bottle, at least two (carry at most four). Gold ${num(c.gold)}.`, ...o)]; },
  shopX(c, s, h){ const o = [], keep = num(s.keep);
    for(const [n, cost, steps] of s.L){ if(steps.item && hasI(c, steps.item) && steps.one) continue; if(num(c.gold) - cost < keep) continue; o.push([`${n} (${cost} Gold Piece${cost > 1 ? 's' : ''})`, [gold(-cost), ...(steps.item ? [item(...[].concat(steps.items || [steps.item]))] : []), ...(steps.prov ? [fn('provUp', {n:steps.prov})] : []), ...(steps.flag ? [flag(steps.flag)] : []), fn(s.self)]]); }
    o.push(['Finished buying', A(s.done)]); return [ch(`${s.q} Gold ${num(c.gold)}${keep ? ` (keep at least ${keep})` : ''}.`, ...o)]; },
  shop65(c, s, h){ return [fn('shopX', {self:'shop65', keep:2, q:'Port Blacksand’s merchants.', L:[['Steel mirror', 3, {item:'Steel mirror', one:1}], ['Rope', 1, {item:'Rope', one:1}], ['Longbow and arrows', 4, {item:'Longbow', one:1}], ['Glass bottle', 1, {item:'Glass bottle'}], ['Spiked boots', 4, {item:'Spiked boots', one:1}], ['Ice pick', 3, {item:'Ice pick', one:1}], ['Flask of liqueur', 3, {item:'Flask of liqueur', one:1}], ['Keg of beer', 3, {item:'Keg of beer', one:1}], ['Viewing lens', 4, {item:'Viewing lens', one:1}], ['Carved ivory polar bear', 4, {item:'Carved ivory polar bear', one:1}], ['Potion of Stamina', 8, {item:'Potion of Stamina'}], ['Potion of Luck', 5, {item:'Potion of Luck'}]],
      done:[fn('lkT', {y:[ch('Safely through the city.', ['To Lobster Wharf for a ship', [to(354)]], ['To Weaver Gate for the road to Rentarn', [to(212)]])], n:[to(77)], q:'Through Port Blacksand: Test your Luck'})]})]; },
  shop106(c, s, h){ return [fn('shopX', {self:'shop106', q:'Nevill’s useful items.', L:[['Potion of Stamina', 7, {item:'Potion of Stamina', one:1}], ['Potion of Luck', 4, {item:'Potion of Luck', one:1}], ['Potion of Invisibility', 6, {item:'Potion of Invisibility', one:1, flag:'invNevill'}], ['Bottle of Catstink', 3, {item:'Catstink', one:1}], ['Vial of smoke powder', 2, {item:'Vial of smoke powder', one:1}], ['Tattooing ink and needle', 3, {item:'Tattooing ink and needle', one:1}], ['Poison Antidote (a dose)', 1, {item:'Poison Antidote'}], ['Poison Salve (a vial)', 3, {item:'Poison Salve'}]],
      done:[ch('When you are done:', ['Chat to Nevill', [to(92)]], ['Shop at the Firewater Emporium', [to(37)]], ['Buy other supplies', [to(373)]], ['Relax in the taverns', [to(207)], '!f:t207'], ['Leave Ismater', [to(268)]])]})]; },
  shop236(c, s, h){ return [fn('shopX', {self:'shop236', q:'Rentarn’s goods.', L:[['Steel mirror', 4, {item:'Steel mirror', one:1}], ['Longbow and arrows', 5, {item:'Longbow', one:1}], ['Rope', 1, {item:'Rope', one:1}], ['Glass bottle', 1, {item:'Glass bottle'}], ['Spiked boots', 4, {item:'Spiked boots', one:1}], ['Ice pick', 3, {item:'Ice pick', one:1}], ['Extra Provisions (one meal)', 1, {prov:1}], ['Flask of Walrus Oil', 2, {item:'Flask of Walrus Oil', one:1}]],
      done:[ch('When you are done:', ['Make for the Rudderless Galley tavern', [to(286)], '!f:v286'], ['Leave Rentarn', [to(178)], 'f:night286'])]})]; },
  shop373(c, s, h){ return [fn('shopX', {self:'shop373', q:'Ismater’s trading-posts.', L:[['Extra Provisions (one meal)', 1, {prov:1}], ['Rope', 1, {item:'Rope', one:1}], ['Longbow and arrows', 5, {item:'Longbow', one:1}], ['Glass bottle', 1, {item:'Glass bottle'}], ['Ice pick', 3, {item:'Ice pick', one:1}], ['Flask of Walrus Oil', 3, {item:'Flask of Walrus Oil', one:1}], ['Keg of beer', 4, {item:'Keg of beer', one:1}]],
      done:[ch('When you are done:', ['Leave Ismater', [to(268)]], ['Explore the village', [to(10)], '!f:v10'], ['Relax in the taverns', [to(207)], '!f:t207'])]})]; },
  buyProv125(c, s, h){ const o = []; for(let n = 1; n <= Math.min(num(c.gold), provCap(c) - num(c.prov)); n++) o.push([`Buy ${n} meal${n > 1 ? 's' : ''} (${n} Gold Piece${n > 1 ? 's' : ''})`, [gold(-n), fn('provUp', {n}), to(125)]]); o.push(['Buy none', [to(125)]]); return [ch('Provisions at 1 Gold Piece a meal.', ...o)]; },
  pay260(c, s, h){ const F = F0(c); c.gold = Math.max(0, num(c.gold) - 10); H2.drop(c, 'Firewater'); H2.drop(c, 'Firewater'); const m = magicItems(c)[0]; if(m) H2.drop(c, m); h.say(c, `You hand over 10 Gold Pieces, ${m || 'a magic item'} and two bottles of firewater.`); return []; },
  givePotion(c, s, h){ const p = anyPotion(c)[0]; if(p) H2.drop(c, p); return []; },
  climb205(c, s, h){ const F = F0(c), add = hasI(c, 'Spiked boots') ? (hasI(c, 'Ice pick') ? -1 : 0) : 2; return [fn('skR', {y:[fn('skR', {y:[], n:[st(-1, 'slithering back'), fn('tt', {by:1}), fn('climb205')], add, q:'Second test of the climb'})], n:[st(-1, 'slithering back'), fn('tt', {by:1}), fn('climb205')], add, q:`Climb the slimy incline: Test your Skill${add ? (add > 0 ? ', adding ' + add : ', subtracting 1') : ''}`})]; },
  climb326(c, s, h){ const add = hasI(c, 'Spiked boots') ? (hasI(c, 'Ice pick') ? 0 : 1) : 4; return [fn('skR', {y:[to(145)], n:[fn('stDieLoss', {why:'a fall from the glacier'}), ch('You fall.', ['Try the climb again', [fT('climb326', {}, ['145'])]], ['Give up', [to(54)]])], add, q:`Climb the glacier: Test your Skill${add ? ', adding ' + add : ''}`})]; },
  trap247(c, s, h){ return [ch('Spend Luck before you roll? (each point subtracts 1)', ...[0, 1, 2, 3].filter(n => n <= num(c.lk)).map(n => [n ? `Spend ${n} Luck` : 'Spend none', [fT('trap2', {n}, ['326'])]]))]; },
  trap2(c, s, h){ c.lk = num(c.lk) - num(s.n); return [fn('skR', {y:[to(326)], n:[end('dead', 'Dragged into the abyss of howling cold.')], add:3 - num(s.n), q:`Escape the trap: Test your Skill, adding ${3 - num(s.n)}`})]; },
  d6luck(c, s, h){ const o = [['Roll as it falls', [fT('d6l2', Object.assign({}, s, {plus:0}), [String(s.y), String(s.n)])]]]; if(num(c.lk) >= 1) o.push([`Spend 1 Luck to ${s.lo ? 'subtract' : 'add'} 1`, [fT('d6l2', Object.assign({}, s, {plus:1}), [String(s.y), String(s.n)])]]); return [ch(s.q, ...o)]; },
  d6l2(c, s, h){ if(s.plus) c.lk = num(c.lk) - 1; return [dz('d6l', '1d6', s.q), fn('d6l3', s)]; },
  d6l3(c, s, h){ const r = num(F0(c).d6l), t = s.lo ? r - num(s.plus) : r + num(s.plus); const ok = s.lo ? t <= s.lo : t >= s.hi; return [to(ok ? s.y : s.n)]; },
  maze146(c, s, h){ return [ch('Lost in the maze: roll one die (4–5 out, 6 elsewhere, 1–3 roll again).', ['Roll as it falls', [fT('mz2', {plus:0}, ['366', '20'])]], ['Spend 1 Luck to add 1', [fT('mz2', {plus:1}, ['366', '20'])], 'lk>=1'])]; },
  mz2(c, s, h){ if(s.plus) c.lk = num(c.lk) - 1; return [dz('mz', '1d6', 'Roll one die'), fn('mz3', s)]; },
  mz3(c, s, h){ const r = num(F0(c).mz); if(r === 6) return [to(366)]; if(r + num(s.plus) >= 4) return [to(20)]; return [fn('tt', {by:1}), fn('maze146')]; },
  maze392(c, s, h){ return [fn('tt', {by:1}), ch('Find your way through the maze: roll one die (1 a guardian, 6 the way out).', ['Roll as it falls', [fT('mq2', {plus:0}, ['290', '243'])]], ['Spend 1 Luck to add 1', [fT('mq2', {plus:1}, ['290', '243'])], 'lk>=1'])]; },
  mq2(c, s, h){ if(s.plus) c.lk = num(c.lk) - 1; return [dz('mq', '1d6', 'Roll one die'), fn('mq3', s)]; },
  mq3(c, s, h){ const t = num(F0(c).mq) + num(s.plus); if(t <= 1) return [to(290)]; if(t >= 6) return [to(243)]; h.say(c, 'You wander, unable to find an exit.'); return [fn('maze392')]; },
  escape214(c, s, h){ F0(c).esc = 0; return [fn('esc2')]; },
  esc2(c, s, h){ const F = F0(c); if(num(F.esc) >= 3) return [to(400)]; F.esc = num(F.esc) + 1; return [fn('skR', {y:[fn('esc2')], n:[dz('ed', '1d6', 'Roll one die, less 1: the Stamina you lose'), fn('esc3')], q:`Run through the collapsing mountain (test ${F.esc} of 3): Test your Skill`})]; },
  esc3(c, s, h){ const n = Math.max(0, num(F0(c).ed) - 1); c.st = num(c.st) - n; h.say(c, `−${n} Stamina: ${c.st}.`); if(num(c.st) <= 0) return [end('dead', 'The collapsing mountain buries you.')]; return [fn('esc2')]; },
  hunt186(c, s, h){ return [ch('Spend a day hunting and foraging (add 2 to your Time Track)?', ['Hunt for a day', [fn('tt', {by:2}), dz('hu', '1d6', 'Roll one die: half, rounded up, is the meals you gather'), fT('hunt2', {}, ['186'])]], ['Travel on to Carnex', [to(32)], '!f:v8&!f:noCarnex'], ['Head south to the Mist Crypts (add 4 to your Time Track and eat a meal)', [fn('tt', {by:4}), fn('mustEat'), to(21)]], ['Head north to Slate Peak', [to(85)]])]; },
  hunt2(c, s, h){ const n = Math.ceil(num(F0(c).hu) / 2) + (bow(c) ? 1 : 0); return [fn('provUp', {n}), fn('hunt186')]; },
  day352(c, s, h){ return [ch('Another day looking for a place named Endimion?', ['Roll as it falls (5 or 6 finds it)', [fT('dy2', {plus:0}, ['167', '352'])]], ['Spend 1 Luck to add 1', [fT('dy2', {plus:1}, ['167', '352'])], 'lk>=1'], ['Look for a person named Endimion', [to(272)]], ['Ask about the grey-robed men', [to(226)], '!f:v226'])]; },
  dy2(c, s, h){ if(s.plus) c.lk = num(c.lk) - 1; return [fn('day387c'), dz('dy', '1d6', 'Roll one die'), fn('dy3', s)]; },
  dy3(c, s, h){ return num(F0(c).dy) + num(s.plus) >= 5 ? [to(167)] : [fn('day352')]; },
  day387(c, s, h){ return [ch('A day in Rentarn.', ['Look for a place called Endimion', [fn('day387c'), to(352)]], ['Ask around for a person named Endimion', [fn('day387c'), to(272)]], ['Find out more about the grey-robed men', [fn('day387c'), to(226)]], ['Spend a day at menial labor for 3 Provisions (add 2 to your Time Track)', [fn('day387c'), fn('provUp', {n:3}), fn('day387')]])]; },
  day387c(c, s, h){ const F = F0(c), o = [fn('tt', {by:2})]; if(num(c.gold) >= 1) o.push(gold(-1)); else if(num(c.prov) >= 1) o.push({t:'prov', n:-1}); if(F.hunted) o.push(dz('hn', '1d6', 'You are hunted by the militia: roll one die (6 catches you)'), fn('hunt387')); return o; },
  hunt387(c, s, h){ return num(F0(c).hn) === 6 ? [to(194)] : []; },
  work397(c, s, h){ return [ch('Labor for 2 Gold Pieces a day (add 2 to your Time Track each day).', ['Work a day', [fn('tt', {by:2}), gold(2), fn('work397')]], ['Buy some supplies', [to(373)]], ['Explore the village', [to(10)]], ['Relax in the taverns', [to(207)]])]; },
  bow327(c, s, h){ const F = F0(c); if(F.noBow327 || !bow(c)){ delete F.noBow327; return []; } const add = hasI(c, 'Crossbow') ? 0 : 1; return [fn('skR', {y:[flag('arrow327')], n:[], add, q:`Shoot first: Test your Skill${add ? ', adding 1' : ''}`})]; },
  arms282(c, s, h){ const F = F0(c), o = [['Take a crossbow and bolts', [item('Crossbow'), fn('arms282')], '!has:Crossbow']];
    if(F.broke282) o.push(['Take the normal sword', [item('Sword'), unflag('broke282'), fn('arms282')]]);
    if(!hasI(c, 'Dwarven magic sword')) o.push(['Take the magic sword (+1 to your Attack Strength, but −1 against human foes)', [item('Dwarven magic sword'), fn('arms282')]]);
    o.push(['Open the door opposite', [to(80)], '!f:armorFound'], ['Go back up the stone steps', [to(232)]]);
    return [ch('The weapons chamber.', ...o)]; },
  wedge(c, s, h){ return [ch('The door is wedged.', ['Enter the room with the red-robed figure', [to(154)]], ['Peek round the half-open door', [to(331)]], ['Leave quietly and explore elsewhere', [to(308)]])]; },
  drain276(c, s, h){ const F = F0(c); if(!F.claw276) return []; delete F.claw276; return [dz('dr', '1d6', 'His claws struck you: roll one die (1–4 drains 1 Skill)'), fn('dr2')]; },
  dr2(c, s, h){ if(num(F0(c).dr) <= 4) return [fn('skDrain', {n:1})]; return []; },
  skDrain(c, s, h){ const F = F0(c); if(num(F.amuletCh) > 0){ F.amuletCh = num(F.amuletCh) - 1; h.say(c, `The Magic Amulet stops the Skill drain (${F.amuletCh} charges left).`); return []; } c.sk = num(c.sk) - num(s.n); h.say(c, `You lose ${s.n} Skill: ${c.sk}.`); return []; },
  leaveCarnex(c, s, h){ const F = F0(c); if(F.disease66 && !F.dis66on){ F.dis66on = 1; c.stI = num(c.stI) - 2; c.st = Math.min(num(c.st), num(c.stI)); h.say(c, `The Necroworm’s disease takes hold: Initial Stamina ${c.stI}.`); } return []; },
  wraithEnd(c, s, h){ const F = F0(c); if(!F.wr15) return []; delete F.wr15; return [dz('wd', '1d6', 'A Wraith struck you: roll one die (1–4 drains 1 Skill)'), fn('wd2')]; },
  wd2(c, s, h){ return num(F0(c).wd) <= 4 ? [fn('skDrain', {n:1})] : []; },
  /* fight hooks */
  wraithW(c, st, f, r, h){ F0(c).wr15 = 1; return null; },
  necro66(c, st, f, r, h){ F0(c).disease66 = 1; return null; },
  breath137(c, st, f, r, h){ if(f._br) return null; if(!r) return {label:'The Stalker breathes: Test your Skill', n:2}; const t = r[0] + r[1]; if(t > num(c.sk)){ f._br = 2; F0(c).nextBreath = 1; h.say(c, 'Its foul breath weakens you: −2 to your Attack Strength for the rest of this fight, −1 in the next.'); } else h.say(c, 'You hold your breath.'); return null; },
  horde235(c, st, f, r, h){ if(!r) return {label:'The Wraith Horde struck you: Test your Skill', n:2}; if(r[0] + r[1] > num(c.sk)){ const F = F0(c); if(num(F.amuletCh) > 0){ F.amuletCh = num(F.amuletCh) - 1; h.say(c, `The Amulet saves your Skill (${F.amuletCh} left).`); } else { c.sk = num(c.sk) - 1; F.dreamSk = num(F.dreamSk) + 1; h.say(c, `You lose 1 Skill until you wake: ${c.sk}.`); } } return null; },
  claw276(c, st, f, r, h){ if(f.rnd > 4) F0(c).claw276 = 1; return null; },
  demon381(c, st, f, r, h){ const p = f.pend || {}; if(!r) return {label:'The Demon tries to drag you: roll two dice for its Skill of 10', n:2, stage:1};
    if(p.stage === 1){ if(r[0] + r[1] <= 10) return {label:'Resist its pull: Test your Skill', n:2, stage:2}; h.say(c, 'The Demon fails to drag you.'); return null; }
    if(r[0] + r[1] <= num(c.sk)){ h.say(c, 'You resist the pull of the Demon.'); return null; } return {end:[to(361)]}; },
  acid38(c, st, f, r, h){ if(!r) return {label:'The leatherworker throws acid: roll one die', n:1}; if(r[0] >= 5){ h.chg(c, 'st', -3, {why:'acid'}); if(num(c.st) <= 0) return 'dead'; } else if(r[0] === 1){ const x = f.foes[0]; x.st -= 3; h.say(c, `The acid hits the Assassin: Stamina ${Math.max(0, x.st)}.`); } else h.say(c, 'The acid misses you both.'); return null; },
  basil317(c, st, f, r, h){ if(!r) return {label:'You look at the Basilisk: Test your Luck', n:2}; const ok = r[0] + r[1] <= num(c.lk); c.lk = Math.max(0, num(c.lk) - 1); if(!ok) return {end:[end('dead', 'Turned to stone by the Basilisk’s gaze.')]}; h.say(c, `Lucky. Luck ${c.lk}.`); return null; },
  basil200(c, st, f, h){ return null; },
  cell117(c, st, f, r, h){ const x = f.foes[0], v = f.as && x && f.as.them[x.id]; if(!(f.as && v > f.as.you)) return null; if(!r) return {label:'The Pyramidal Cell uses its magic: roll one die', n:1};
    const d = r[0]; if(d === 1){ x.sk = num(x.sk) + 1; h.say(c, `+1 to the Cell’s Skill: ${x.sk}.`); } else if(d === 2){ x.st += 2; h.say(c, `The Cell regains 2 Stamina: ${x.st}.`); } else if(d === 3){ c.lk = Math.max(0, num(c.lk) - 1); h.say(c, `You are drained of 1 Luck: ${c.lk}.`); } else { h.chg(c, 'st', -(d - 2), {why:'the Cell’s magic'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  imp290(c, st, f, r, h){ const x = f.foes[0], v = f.as && x && f.as.them[x.id]; if(!(f.as && v > f.as.you)) return null; if(!r) return {label:'The Dragon Imp strikes: roll one die', n:1}; h.chg(c, 'st', r[0] <= 4 ? -1 : -3, {why:r[0] <= 4 ? 'its claws' : 'its poisoned tail'}); if(num(c.st) <= 0) return 'dead'; return null; },
  skel145(c, st, f, r, h){ const x = f.foes[0], v = f.as && x && f.as.them[x.id]; if(!(f.as && v >= 17)) return null;
    if(!r){ if(f.as.you > v){ h.chg(c, 'st', -2, {why:'its long reach'}); if(num(c.st) <= 0) return 'dead'; } return {label:'A heavy blow on the ice: Test your Skill', n:2}; }
    if(r[0] + r[1] > num(c.sk)){ f._slip = f.rnd + 1; h.say(c, 'You slip and fall: −4 to your Attack Strength next round.'); } return null; },
  wand181(c, st, f, r, h){ if(f.rnd > 4) return null; if(!r) return {label:'The High Priest’s wand: Test your Skill, adding 3', n:2}; if(r[0] + r[1] + 3 > num(c.sk)){ h.chg(c, 'st', -4, {why:'a magical bolt'}); if(num(c.st) <= 0) return 'dead'; } else h.say(c, 'You dodge the bolt.'); return null; },
  spell345(c, st, f, h){ if(f.rnd >= 2) return null; const r = [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)]; return null; },
  join55(c, st, f, h){ if(f.rnd >= 4 && st.front === 2){ st.front = 3; h.say(c, 'The third man joins the fight!'); } return null; },
  wiz154(c, st, f, h){ const x = f.foes[0]; if(f.as && x && f.as.rnd === f.rnd && f.as.them[x.id] > f.as.you && x.st > 0) return [to(384)]; return null; },
  hand185(c, st, f, h){ if(f._aim && f.as && f.as.rnd === f.rnd && f.as.you > f.as.them[f.foes[0].id]) return [to(269)]; return null; },
  sway372(c, st, f, h){ return null; }
};
fnx.end345 = (c, st, f, r, h) => { if(f.rnd >= 2) st.preRoll = null; return null; };
fnx.stone282 = (c, st, f, r, h) => { const F = F0(c); if(!F.broke282 && f.as && f.as.rnd === f.rnd && f.as.them[0] - f.as.you >= 3){ F.broke282 = 1; H2.drop(c, 'Sword'); h.say(c, 'Your weapon breaks on the petrified Dwarf: from now on your blows do only 1.'); } return null; };
fnx.shadowHit = (c, st, f, r, h) => { if(!r) return {label:'Your blow against the shadows: roll one die (a 6 strikes only shadow)', n:1}; if(r[0] === 6){ const x = f.foes.find(y => String(y.id) === String(f.pend && f.pend.to)) || f.foes[0]; x.st += num(f.pend && f.pend.d); h.say(c, `Your blow strikes only shadow: ${x.n} Stamina ${x.st}.`); } return null; };
fnx.pre345 = (c, st, f, r, h) => { if(!r) return {label:'The wizard casts at you: roll two dice against his Skill of 11', n:2}; const x = f.foes[0]; if(r[0] + r[1] <= 11){ h.chg(c, 'st', -4, {why:'a ball of black-magical chill'}); if(num(c.st) <= 0) return 'dead'; } else { x.st -= 4; h.say(c, `The spell goes awry and strikes the skulls: Stamina ${Math.max(0, x.st)}.`); } return null; };
fnx.pre200 = (c, st, f, r, h) => { if(!r) return {label:'Test the Basilisk’s Skill: roll two dice (9 or more and it sees itself in the Mirror)', n:2}; if(r[0] + r[1] >= 9) return [to(188)]; h.say(c, 'The Basilisk avoids the Mirror.'); return null; };
const magicItems = c => inv(c).filter(x => /^Potion of |^Magic Mirror$|^Sphere of Light$|^Winged Boots$|^Magic Amulet$|^Tome of the Reaches$/.test(x));
const armorBon = (c, x) => { const F = F0(c); if(!hasI(c, 'Magic Armor')) return 0; if(x && x.nd) return (F.armor152 ? 2 : 3) - (F.armorRust ? 1 : 0); if(F.armor152 && x && x.stalker) return 0; return 1; };
const swordBon = (c, x) => { const a = hasI(c, 'Magic Sword') ? (x && (x.stalker || x.nd) ? 3 : 1) : 0, b = hasI(c, 'Dwarven magic sword') ? (x && HUMAN.test(x.n) ? -1 : 1) : 0; return hasI(c, 'Magic Sword') ? a : b; };
const book0 = {id:'ff:52', sys:'ff', title:'Night Dragon', series:'Fighting Fantasy', start:'start', S, fn:fnx, rulings:[], prov0:12, gold0:0, eatAny:4, potion:false,
  kit:['Sword', 'Leather armor', 'Shield', 'Lantern', 'Backpack', 'Silver key'],
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, '']},
  kitText:'A sword, leather armor and a shield, a lantern, a backpack with Provisions for 12 meals, the silver key, and 2d6 + 4 Gold Pieces plus the 10 the Dark Elf gave you.',
  startLine:'A Dark Elf’s plea in a Port Blacksand cellar.',
  onRoll(c){ c.gold = 2 + Math.floor(Math.random() * 6) + Math.floor(Math.random() * 6) + 4 + 10; const F = F0(c); F.tt = 0; F.nem = 0; F.hon = 0; },
  preRoll:null,
  test(c, t){ const F = F0(c);
    if(t === 'bow') return bow(c);
    if(t === 'anyPotion') return anyPotion(c).length > 0;
    if(t === 'magicItem') return magicItems(c).length > 0;
    if(t === 'fw2') return cnt(c, 'Firewater') >= 2;
    if(t === 'two3'){ const n = ['Magic Armor', 'Magic Shield', 'Magic Sword'].filter(x => hasI(c, x)).length; return n === 3 || (n === 2 && (F.swordFail || F.shieldFail)); }
    if(t === 'fail1') return (F.swordFail && hasI(c, 'Magic Shield')) || (F.shieldFail && hasI(c, 'Magic Sword'));
    if(t === 'readyND') return !!F.amulet || ['Magic Armor', 'Magic Shield', 'Magic Sword'].filter(x => hasI(c, x)).length >= 2; },
  firstRound(c, st, f){ return null; },
  fightStart(c, st, f, h){ const F = F0(c);
    if(f) for(const x of f.foes) if(x.self && !x._set){ x._set = 1; x.sk = num(c.sk); x.st = x.st0 = num(c.st); h.say(c, `Your double: Skill ${x.sk}, Stamina ${x.st}.`); }
    if(!st._init){ st._init = 1; st._m = 0;
      if(F.nextSkMinus1){ st._m -= 1; delete F.nextSkMinus1; h.say(c, '−1 to your Attack Strength this fight.'); }
      if(F.nextBreath && !st.foes.some(x => x.n === 'Green Stalker')){ st._m -= 1; delete F.nextBreath; h.say(c, 'The Stalker’s breath still weakens you: −1 this fight.'); }
      if(F.white218) st._m -= 1;
      if(F.mine302 && !hasI(c, 'Sphere of Light') && st.foes.some(x => /Basilisk/.test(x.n))) st._m -= 2;
      if(F.down330 && st.down330){ st._down = 1; delete F.down330; }
      if(F.dream && !st.lose && !st.loseWounds){ st.lose = [to('281')]; st._dream = 1; }
      if(st.sway372){ st._sway = 1 + Math.floor(Math.random() * 6) + num(F.hon) <= 6 ? 1 : 0; }
      if(F.salve){ st._salve = 1; }
      F._pois = 0;
      if(st.nd295 && F.sphere244 && !F.sph244used && f && f.foes[0]){ F.sph244used = 1; f.foes[0].st -= 2; h.say(c, `Your free attack while it reels: Night Dragon Stamina ${f.foes[0].st}.`); }
      if(F.arrow327 && f && f.foes[0]){ delete F.arrow327; f.foes[0].st -= 2; h.say(c, `Your arrow strikes: ${f.foes[0].n} Stamina ${f.foes[0].st}.`); }
      if(st.skullAdj && f && f.foes[0] && num(F.skullSt)){ f.foes[0].st += num(F.skullSt); h.say(c, `The skull begins with Stamina ${f.foes[0].st}.`); }
      if(st.nd295 && F.shadow271 && !hasI(c, 'Sphere of Light')) st.onHit = 'shadowHit';
      if(st.basil200) st.preRoll = 'pre200';
      if(st.spell345){ st.preRoll = 'pre345'; st.postRound = 'end345'; }
      if(st.stone282) st.postRound = 'stone282'; } },
  fightWon(c, st, h){ const F = F0(c); if(st._salve && st.poison) delete F.salve; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c), r = f ? f.rnd + 1 : 1, tg = x || (f && f.foes.find(y => y.st > 0)) || (st.foes || [])[0];
    if(kind === 'sk'){ let k = v + num(st._m) + num(st.skMod) + armorBon(c, tg) + swordBon(c, tg) + (hasI(c, 'Magic Shield') ? 1 : 0);
      if(st.skModF === 'invis73' && F.invis73) k -= 3;
      if(st.mage108 && F.web368) k -= 1;
      if(f && num(f._br)) k -= num(f._br);
      if(f && f._slip === r) k -= 4;
      if(st._down && r === 1) k -= 2;
      if(f && f._aim) k -= 3;
      if(st.heat351 && r > 4) k -= 1;
      if(st._sway) k -= 2;
      return k; }
    if(kind === 'foe'){ let k = v + num(st.foeMod);
      if(st.foeModF === 'bagDrunk' && F.bagDrunk) k -= 2;
      if(st.nd295 && F.sphere244 && r <= 5) k -= 1;
      return k; }
    if(kind === 'dmg'){ let d = v;
      if(st.stone282 && F.broke282) d = 1;
      if(st.highOnly && f && f.as && Object.values(f.as.them).some(a => a > f.as.you)) d = 0;
      if(st.cell117 || st.wiz154) return d;
      return d; }
    if(kind === 'foeDmg'){ let d = v; const rnd = f ? f.rnd : 1, a = f && f.as && x ? f.as.them[x.id] : 0;
      if(st.cell117 || st.wiz154) return 0;
      if(st.highOnly && f && f.as){ const top = Math.max(...Object.values(f.as.them)), n = Object.values(f.as.them).filter(z => z === top).length; if(a < top || n > 1) return 0; }
      if(st.mage108 && rnd <= 2) return 4 - (st._salve ? 2 : 0);
      if(st.chief254 && a >= 20) d = 3;
      if(st.jug274 && a >= 23) d = 6;
      if(st.ladle327 && x && x.id === 1 && rnd <= 2) d = 3;
      if(st.wraith276 && rnd <= 4) d = 4;
      if(st.poison && rnd <= num(st.poisonRounds || 99) && (st.poisonFoe == null || (x && x.id === st.poisonFoe))){ if(st._salve) h0(c, 'The Poison Salve stops the venom.'); else { d += num(st.poison); F._pois = num(F._pois) + num(st.poison); } }
      return d; }
    return v; },
  fightActs(c, st, f){ const F = F0(c), a = []; if(!f || !f.foes.some(y => y.st > 0)) return a;
    if(F.chiefPower && !f.pend) a.push({label:'Use the Chieftain’s power: win this Attack Round and deal 6 damage', noRoll:true, run:(c, f, r, h) => { const x = f.foes.find(y => y.st > 0); delete F.chiefPower; f.rnd++; x.st -= 6; h.say(c, `The Chieftain’s magic: ${x.n} Stamina ${Math.max(0, x.st)}.`); }});
    if(hasI(c, 'Magic Mirror') && num(F.mirror) >= 1 && !f.pend) a.push({label:'Throw the Magic Mirror at your foe (6 damage; the Mirror is destroyed)', noRoll:true, run:(c, f, r, h) => { const x = f.foes.find(y => y.st > 0); H2.drop(c, 'Magic Mirror'); F.mirror = 0; x.st -= 6; h.say(c, `The Mirror explodes into shards: ${x.n} Stamina ${Math.max(0, x.st)}.`); }});
    if(st.hand185 && !f.pend) a.push({label:f._aim ? 'Fight normally again' : 'Aim at the hand holding the amulet (−3 to your Attack Strength)', noRoll:true, run:(c, f, r, h) => { f._aim = !f._aim; h.say(c, f._aim ? 'You aim at the claw holding the amulet.' : 'You fight normally.'); }});
    if(st.mirror56 && !f._free && !f.pend) a.push({label:'Distract your double: a free hit (2 off his Stamina)', noRoll:true, run:(c, f, r, h) => { f._free = 1; const x = f.foes[0]; x.st -= 2; h.say(c, `A free hit: ${x.n} Stamina ${Math.max(0, x.st)}.`); }});
    if(st.demon381 && !f.pend) a.push({label:'Try to smash the Demon’s mirror (it strikes you for 2; Test your Skill adding 3)', run:(c, f, r, h) => { f.rnd++; h.chg(c, 'st', -2, {why:'the Demon’s blow'}); if(num(c.st) <= 0) return [to('281')]; if(r[0] + r[1] + 3 <= num(c.sk)){ h.say(c, 'You smash the mirror: the Demon is drawn shrieking back to the realms of nightmare!'); return [to('174')]; } h.say(c, 'You fail to smash the mirror.'); }});
    return a; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const F = F0(c), o = [];
    if(hasI(c, 'Potion of Stamina') && num(c.st) < num(c.stI)) o.push([`Drink the Potion of Stamina (up to ${Math.ceil(num(c.stI) / 2)} Stamina)`, [drop('Potion of Stamina'), st(Math.ceil(num(c.stI) / 2), 'the Potion of Stamina')]]);
    if(hasI(c, 'Potion of Luck') && num(c.lk) < num(c.lkI)) o.push([`Drink the Potion of Luck (up to ${Math.floor(num(c.lkI) / 2)} Luck)`, [drop('Potion of Luck'), lk(Math.floor(num(c.lkI) / 2), 'the Potion of Luck')]]);
    if(hasI(c, 'Flask of liqueur') && num(c.st) < num(c.stI)) o.push(['Drink the liqueur (+4 Stamina)', [drop('Flask of liqueur'), st(4, 'the liqueur')]]);
    if(hasI(c, 'Strong brandy') && num(c.st) < num(c.stI)) o.push(['Drink the potent brandy (+4 Stamina)', [drop('Strong brandy'), st(4, 'the brandy')]]);
    if(hasI(c, 'Poison Antidote') && num(F._pois) > 0) o.push([`Use the Poison Antidote (+${F._pois} Stamina lost to poison)`, [drop('Poison Antidote'), st(num(F._pois), 'the antidote'), flag('_pois', 0)]]);
    if(hasI(c, 'Poison Salve') && !F.salve) o.push(['Smear on the Poison Salve (stops poison in your next poisoned fight)', [drop('Poison Salve'), flag('salve')]]);
    if(hasI(c, 'Magic Mirror') && num(F.mirror) > 0){
      if(num(c.sk) < num(c.skI)) o.push([`Magic Mirror: restore your Skill to ${c.skI} (${F.mirror} charges)`, [fn('mirUse'), {t:'sk', n:num(c.skI) - num(c.sk), why:'the Magic Mirror'}]]);
      if(num(c.st) < num(c.stI)) o.push([`Magic Mirror: restore your Stamina to ${c.stI}`, [fn('mirUse'), st(num(c.stI) - num(c.st), 'the Magic Mirror')]]);
      if(F.disease66) o.push(['Magic Mirror: cure the Necroworm’s disease', [fn('mirUse'), fn('cure66')]]); }
    if(num(F.amuletCh) > 0 && num(c.sk) < num(c.skI)) o.push([`Magic Amulet: restore 1 lost Skill (${F.amuletCh} charges)`, [flag('amuletCh', num(F.amuletCh) - 1), {t:'sk', n:1, why:'the Magic Amulet'}]]);
    if(F.amulet && !F.amuletUsed && !F.dream) o.push(['Use the Loremaster’s amulet: go to the Night Dragon’s lair (289)', [flag('amuletUsed'), to(289)]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['Time Track', String(num(F.tt))], ['Nemesis', String(num(F.nem))], ['Honour', String(num(F.hon))]];
    if(hasI(c, 'Magic Mirror')) r.push(['Mirror charges', String(num(F.mirror))]); if(num(F.amuletCh)) r.push(['Amulet charges', String(F.amuletCh)]);
    if(F.disease66) r.push(['Disease', 'the Necroworm’s']); if(F.dream) r.push(['Where', 'Dreamtime']); return r; }
};
const test0 = (c, x) => { if(x[0] === '!') return !test0(c, x.slice(1)); const F = F0(c); let m;
  if((m = x.match(/^has:(.+)$/))) return hasI(c, m[1]); if((m = x.match(/^f:(.+)$/))) return !!F[m[1]]; const r = book0.test(c, x); return !!r; };
const h0 = () => {};
fnx.mirUse = (c, s, h) => { const F = F0(c); F.mirror = num(F.mirror) - 1; h.say(c, `The Magic Mirror has ${F.mirror} charge${F.mirror === 1 ? '' : 's'} left.`); return []; };
fnx.cure66 = (c, s, h) => { const F = F0(c); if(F.dis66on){ c.stI = num(c.stI) + 2; } delete F.disease66; delete F.dis66on; h.say(c, 'The disease is cured.'); return []; };
fnx.bonus = (c, s, h) => { const F = F0(c), n = num(F.bonusN); if(n >= 2) return [];
  const o = []; if(!F.bSk && num(c.skI) < 12) o.push(['Skill +1', [flag('bSk'), {t:'fn', f:'bonus2', k:'sk'}]]); if(!F.bLk && num(c.lkI) < 12) o.push(['Luck +1', [flag('bLk'), {t:'fn', f:'bonus2', k:'lk'}]]); if(!F.bSt) o.push(['Stamina +2', [flag('bSt'), {t:'fn', f:'bonus2', k:'st'}]]);
  if(!o.length) return []; return [ch(`Choose bonus point ${n + 1} of 2.`, ...o)]; };
fnx.bonus2 = (c, s, h) => { const F = F0(c), k = s.k, add = k === 'st' ? 2 : 1; c[k + 'I'] = num(c[k + 'I']) + add; c[k] = num(c[k]) + add; F.bonusN = num(F.bonusN) + 1; h.say(c, `Initial ${k === 'sk' ? 'Skill' : k === 'lk' ? 'Luck' : 'Stamina'} ${c[k + 'I']}.`); return [fn('bonus')]; };
/* every section marks itself visited; Dreamtime losses wake you instead of killing you */
const DST = x => { if(!x || typeof x !== 'object') return x; if(Array.isArray(x)) return x.map(DST); if(x.t === 'st' && x.n < 0) return fn('dst', {n:x.n, why:x.why}); for(const k in x) if(k !== 't' && typeof x[k] === 'object') x[k] = DST(x[k]); return x; };
for(const k of Object.keys(S)){ if(DREAM.has(k) && ['20', '56', '318', '218', '292', '95', '395', '146', '123', '31', '104', '381', '174', '235', '211', '179', '329', '361', '366', '243', '377', '185', '269', '312', '113', '191', '251', '305', '386', '139', '158', '102', '348', '227', '255', '375', '36', '84', '338'].includes(k)) S[k].s = DST(S[k].s); S[k].s.unshift(flag('v' + k)); }
for(const k of ['56', '318', '292', '95', '395', '146', '123']) S[k].s.unshift(unflag('white218'));
S['75'].s.unshift(fn('leaveCarnex'));
S['302'].s.unshift(flag('mine302')); S['51'].s.unshift(unflag('mine302')); S['391'].s.unshift(unflag('mine302'));
S['81'].s.unshift(unflag('chiefPower'));
for(const k of ['112', '184']) S[k].s.unshift(unflag('doubleMeals'));
const T2M = {nd295:['71', '216', '244'], ndLow:['216'], dream20:['56', '318', '218', '292', '95', '395', '146', '31'], wake31:['281', '20'], c32:['223', '135', '75'], breath4:['295'], luck74:['250', '100'], stone78:['332'], rounds86:['133', '340', '396'],
  shop65:['354', '212', '77'], shop106:['92', '37', '373', '207', '268'], shop236:['286', '178'], shop373:['268', '10', '207'], buyProv125:['125'], climb326:['145', '54'], trap247:['326'], maze146:['366', '20'], maze392:['290', '243'], escape214:['400'],
  hunt186:['32', '21', '85'], day352:['167', '272', '226'], day387:['352', '272', '226'], work397:['373', '10', '207'], arms282:['80', '232'], wedge:['154', '331', '308'], ndGo:['289', '162'], luckNem59:['116', '15'], race:['93', '73'], d6luck:[]};
const PZT = {triad:'162', as50:'118', as54:'118', shield5:'350', shield10:'7', armor130:'60', mirror4:'25', mirror3:'300', mirror2:'200', sphere117:'374', nevill258:'222', nevill204:'148', nevill298:'74', coin206:'180', coin220:'270', years87:'150', tome75:'256', tomeRunes:'229', tomeWard:'44', tomeRiddles:'191', pass178:'124', proof260:'360', pod172:'320', pod177:'336', pod326:'16', boots177:'291', priest383:'140', tattoo383:'165', shieldNo:'70', ndGo:'289', sphere295:'244'};
PZA.sphere295 = 244;
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = [...(T2M[x.f] || [])];
    for(const k of ['y', 'n', 'win', 'to', 'then', 'done']){ if(k === 'n' && ['provUp', 'mirrorCh', 'ndPlus', 'ndSk', 'ndSkull', 'stI', 'lkI', 'lkBoth', 'armorNo', 'swordNo', 'shieldNo', 'sphereNo', 'provCap', 'skDrain'].includes(x.f)) continue; const v = x[k]; if(typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); else if(Array.isArray(v)) v.forEach(z => { if(z && z.t === 'goto') o.push(String(z.to)); }); }
    if(x.f === 'pz' && PZT[x.key]) o.push(PZT[x.key]); if(x.key === 'tattoo383') o.push('105'); if(o.length) x.to2 = [...new Set(o)]; }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
window.BOOKS.ff52 = book0;
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), fn('bonus'), to(1));
})();
