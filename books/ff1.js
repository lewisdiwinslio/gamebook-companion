/* Steve Jackson and Ian Livingstone, The Warlock of Firetop Mountain (Fighting Fantasy 1, Puffin, 1982). Sections 1 to 400.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by sorg.js in Fighting Fantasy mode. */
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
const call161 = n => [note('Note this reference ('+n+'): you come back here after the fight.'), call(161)];
/* the Escape penalty, also when a page says to treat leaving as an Escape: 2 Stamina, and you may Test your Luck on it */
const escp = (...dest) => [ch('The Escape wound costs 2 Stamina. You may Test your Luck on it.', ['Test your Luck', [luck([st(-1, 'the Escape wound: Lucky, only 1')], [st(-3, 'the Escape wound: Unlucky, 1 more')], 'Test your Luck on the Escape wound')]], ['Take the 2 Stamina', [st(-2, 'the Escape penalty')]]), ...dest.map(to)];
const meal = q => eat(4, 4, q || 'You may eat a meal of Provisions here');
const KEY = n => 'Key numbered ' + n;
const N = {invis:'Potion of Invisibility', eye:'Jewel of the Eye of the Cyclops', cheese:'Cheese', bow:'Bow with Silver Arrow', stick:'Y-shaped Stick', glove:'Silky Black Glove', boat:'Boat House Keys', shield:'Iron Shield with Golden Crescent', crucifix:'Silver Crucifix (worth 4 Gold Pieces)', chisel:'Silver Chisel', stake:'Wooden Stakes', candle:'Blue Candle', helm:'Iron Helmet (+1 Attack Strength)', boots:'Red Leather Boots', sword313:'Steel-bladed Sword'};
const PG = [22, 22, 23, 23, 23, 23, 24, 24, 24, 24, 26, 26, 26, 27, 27, 27, 28, 28, 29, 29, 29, 30, 30, 30, 30, 31, 31, 32, 33, 33, 33, 33, 34, 34, 34, 36, 36, 36, 36, 37, 38, 38, 38, 38, 39, 39, 39, 39, 39, 40, 40, 40, 40, 41, 41, 41, 42, 42, 44, 44, 44, 44, 45, 45, 45, 45, 46, 46, 46, 46, 48, 48, 48, 48, 48, 49, 49, 49, 49, 50, 50, 52, 52, 52, 52, 53, 53, 54, 54, 54, 55, 55, 55, 55, 55, 56, 56, 58, 58, 58, 59, 59, 59, 60, 60, 60, 60, 62, 63, 63, 64, 64, 64, 64, 64, 65, 65, 66, 66, 66, 66, 66, 68, 68, 69, 69, 70, 70, 70, 70, 70, 71, 72, 72, 74, 74, 74, 74, 75, 75, 76, 78, 78, 78, 79, 79, 80, 80, 80, 81, 81, 81, 82, 82, 82, 82, 84, 85, 85, 85, 86, 86, 87, 87, 87, 88, 88, 90, 90, 90, 91, 91, 91, 91, 92, 92, 92, 92, 92, 94, 94, 94, 95, 95, 95, 96, 96, 96, 96, 98, 98, 98, 100, 100, 100, 101, 101, 101, 102, 102, 103, 103, 104, 104, 104, 106, 106, 106, 107, 107, 107, 107, 108, 108, 108, 110, 110, 110, 110, 111, 111, 111, 112, 112, 112, 112, 112, 114, 114, 115, 115, 115, 115, 116, 116, 116, 116, 118, 118, 118, 118, 119, 119, 119, 120, 121, 121, 121, 121, 122, 122, 124, 124, 124, 125, 125, 126, 126, 126, 127, 127, 127, 127, 127, 128, 130, 130, 130, 130, 131, 131, 131, 131, 131, 132, 134, 134, 134, 134, 134, 135, 135, 135, 136, 136, 136, 138, 138, 139, 139, 139, 140, 140, 140, 140, 141, 141, 143, 143, 144, 144, 144, 146, 146, 146, 147, 147, 147, 147, 148, 148, 150, 150, 150, 151, 151, 151, 151, 152, 152, 152, 152, 152, 152, 154, 154, 154, 155, 155, 156, 156, 156, 157, 157, 158, 160, 160, 160, 160, 161, 162, 162, 162, 162, 163, 163, 164, 164, 166, 166, 166, 167, 167, 167, 168, 168, 168, 170, 170, 171, 171, 171, 171, 171, 172, 172, 172, 174, 174, 174, 174, 175, 175, 175, 175, 176, 176, 176, 176, 177, 177, 178, 178, 180, 180, 180, 180, 181, 181, 181, 181, 182, 182, 182, 184, 184, 185, 185, 185, 185, 186];
const PGEND = [22, 22, 23, 23, 23, 23, 24, 24, 24, 26, 26, 26, 27, 27, 27, 28, 28, 28, 29, 29, 30, 30, 30, 30, 31, 31, 32, 32, 33, 33, 33, 33, 34, 34, 34, 36, 36, 36, 37, 38, 38, 38, 38, 38, 39, 39, 39, 39, 39, 40, 40, 40, 41, 41, 41, 42, 42, 42, 44, 44, 44, 44, 45, 45, 45, 45, 46, 46, 46, 46, 48, 48, 48, 48, 49, 49, 49, 49, 50, 50, 50, 52, 52, 52, 53, 53, 54, 54, 54, 54, 55, 55, 55, 55, 56, 56, 56, 58, 58, 58, 59, 59, 60, 60, 60, 60, 62, 62, 63, 64, 64, 64, 64, 64, 64, 65, 65, 66, 66, 66, 66, 66, 68, 69, 69, 69, 70, 70, 70, 70, 71, 72, 72, 72, 74, 74, 74, 74, 75, 76, 76, 78, 78, 79, 79, 79, 80, 80, 80, 81, 81, 81, 82, 82, 82, 84, 84, 85, 85, 86, 86, 86, 87, 87, 87, 88, 88, 90, 90, 90, 91, 91, 91, 91, 92, 92, 92, 92, 92, 94, 94, 95, 95, 95, 96, 96, 96, 96, 96, 98, 98, 100, 100, 100, 101, 101, 101, 102, 102, 103, 103, 103, 104, 104, 104, 106, 106, 106, 107, 107, 107, 107, 108, 108, 110, 110, 110, 110, 111, 111, 111, 111, 112, 112, 112, 112, 112, 114, 114, 115, 115, 115, 115, 116, 116, 116, 116, 118, 118, 118, 118, 119, 119, 120, 120, 121, 121, 121, 122, 122, 124, 124, 124, 125, 125, 126, 126, 126, 126, 127, 127, 127, 127, 128, 128, 130, 130, 130, 130, 131, 131, 131, 131, 132, 132, 134, 134, 134, 134, 135, 135, 135, 136, 136, 136, 136, 138, 138, 139, 139, 139, 140, 140, 140, 141, 141, 143, 143, 143, 144, 144, 144, 146, 146, 146, 147, 147, 147, 148, 148, 148, 150, 150, 150, 151, 151, 151, 151, 152, 152, 152, 152, 152, 154, 154, 154, 155, 155, 156, 156, 156, 156, 157, 157, 158, 160, 160, 160, 161, 161, 162, 162, 162, 163, 163, 163, 164, 164, 166, 166, 167, 167, 167, 168, 168, 168, 170, 170, 170, 171, 171, 171, 171, 172, 172, 172, 172, 174, 174, 174, 175, 175, 175, 175, 176, 176, 176, 176, 177, 177, 177, 178, 178, 180, 180, 180, 181, 181, 181, 181, 182, 182, 182, 182, 184, 184, 185, 185, 185, 185, 188];
def('start', note('Sword, leather armor, a backpack with Provisions for ten meals, and a lantern. You may eat only where a page says you may.'), to(1));
def(1, ch('A junction inside the cave.', ['West', 71], ['East', 278]));
def(2, luck(269, 16, 'Test your Luck as you creep away from the Ogre'));
def(3, ch('The ferryman wants 3 Gold Pieces.', ['Pay him 3 Gold Pieces', [{t:'pay', n:3}, to(272)], 'gold>=3'], ['Threaten him', 127]));
def(4, ch('A north-south corridor.', ['North, round the bend east', 46], ['South', 332]));
def(5, ch('Humming behind a timber door.', ['Knock and go in', 97], ['Continue northwards', 292]));
def(6, to(89));
def(7, to(214));
def(8, fight(foe('Barbarian', 7, 6), {win:273, flee:{to:189, label:'Escape through the north door'}}));
def(9, ch('Push your luck further?', ['Examine the tools', 34], ['Search the bench drawers', 322]));
def(10, to(77));
def(11, st(2), sk(1), ch('Back at the crossroads.', ['North', 366], ['South', 250]));
def(12, call161(12), ch('After the fight', ['Return to the junction', 256], ['Push the knob', 364]));
def(13, to(282));
def(14, call161(14), to(117));
def(15, iff('prov>=1', [{t:'prov', n:-1}, st(6, 'a meal on the enchanted bench'), fn('restoreSk1')], [note('You have no Provisions left to eat.')]), to(367));
def(16, fight(foe('Ogre', 8, 10), {win:50, flee:{to:269, after:2, label:'Escape down the passage'}}));
def(17, luck([flag('vampDead'), to(327)], [flag('vamp3'), ch('The Vampire flings you towards the west door.', ['Escape through it', escp(380)], ['Keep on fighting', 144])], 'Test your Luck as the stake flies'));
def(18, luck(261, [st(-1, 'the fall into the pit'), to(348)], 'Test your Luck as the ground gives way'));
def(19, fight([foe('First Goblin', 5, 5), foe('Second Goblin', 5, 6)], {mode:'seq', win:317}));
def(20, fight([foe('First Dwarf', 7, 4), foe('Second Dwarf', 6, 6), foe('Third Dwarf', 7, 5), foe('Fourth Dwarf', 7, 5)], {mode:'seq', win:376, flee:{to:291, label:'Escape through the door'}}));
def(21, ch('A locked chest.', ['Smash the lock with your sword', 339], ['Leave it and go through the open door', 293]));
def(22, to(4));
def(23, ch('A door with a leather skirt along the bottom.', ['Enter the room', 326], ['Return to the junction', 229]));
def(24, sk(-1, 'your strength ebbs'), fn('fight24'));
def(25, sk(-1, 'the Warlock\'s portrait'), ch('His eyes follow you.', ['Leave through the north door at once (an Escape)', escp(90)], ['Look through your pack for a weapon against him', 340]));
def(26, to(371));
def(27, lk(2, 'finding the sword'), ch('An enchanted sword.', ['Use it: +2 to your Initial and current Skill, and throw your old sword away', [{t:'sk', n:2, init:true, over:true, why:'the enchanted sword'}, {t:'wpn', w:{n:'Enchanted Sword', sword:true}}, flag('magicSword')]], ['Keep your own sword', []]), to(319));
def(28, gold(8), lk(2), sk(2), to(351));
def(29, to(375));
def(30, ch('A rope in the rock.', ['Pull it', 67], ['Leave it and return to the crossroads', 267]));
def(31, sk(2, 'beating the Warlock\'s stare'), to(90));
def(32, drop('Cheese'), lk(2), to(124));
def(33, fight(foe('Orc', 6, 4), {win:147, flee:{to:320, label:'Escape through the door'}}));
def(34, ch('A hardwood mallet and a silver chisel.', ['Take the mallet (leave one item behind)', [lose(1, {q:'Choose the item you leave behind for the mallet'}), item('Mallet')], 'items'], ['Take the silver chisel (leave one item behind)', [lose(1, {q:'Choose the item you leave behind for the chisel'}), item('Silver Chisel')], 'items'], ['Take neither', []]), to(96));
def(35, ch('Gas fills the room.', ['Back to the door and escape', 136], ['Hold your breath and dash for the key', 361]));
def(36, ch('A wild old man rushes at you.', ['Shout to calm him', 263], ['Draw your sword and attack', 353]));
def(37, ch('The crossroads.', ['North', 366], ['West', 11], ['South', 277]));
def(38, ch('A jar of pickled eggs.', ['Take them: 2 more meals of Provisions', [{t:'prov', n:2}]], ['Leave them', []]), to(66));
def(39, fight(foe('Warlock', 11, 18), {skMod:2, dmg:3, onWound:'invis39', note:'You are invisible: +2 to your Attack Strength and 3 off him for each hit. When he hits you, roll a die.', win:396}));
def(40, sk(-1, 'the agony of the noise'), ch('Grope for a wall.', ['The west wall', 355], ['The north wall', 265], ['The east wall', 181]));
def(41, fight(foe('Wight', 9, 6), {winWounds:1, noDmg:true, onWound:'wightW', note:'You fight with your sword. After your first wound on him, the page turns.', win:310}));
def(42, ch('A three-way junction.', ['West', 257], ['East', 113]));
def(43, ch('A north-south passageway.', ['North', 354], ['South', 52]));
def(44, iff('f:meal143', [st(4, 'finishing the meal you started'), unflag('meal143')], []), to(399));
def(45, drop('Cheese'), to(90));
def(46, ch('A short east-west passage.', ['West, round the bend south', 4], ['Through the door', 206]));
def(47, roll('1d6', 'Roll one die as the handrail gives way', [6, 6, 158], [1, 5, 298]));
def(48, ch('An east-west corridor.', ['East, round the corner north', 391], ['West', 60]));
def(49, st(-2, 'a blow to the head'), to(122));
def(50, ch('A small bronze key with the number 9.', ['Take it', [item(KEY(9))]], ['Leave it', []]), to(269));
def(51, drop(N.invis), lk(2), to(287));
def(52, ch('A T-junction.', ['South', 391], ['Check for secret passages going south', 362], ['North', 354], ['Check for secret passages going north', 234], ['East', 291]));
def(53, skill([to(155)], [st(-1, 'hitting the door'), to(300)], 'Roll two dice against your Skill as you charge the door'));
def(54, ch('Outside a door at the north end of a passage.', ['South', 308], ['Through the door', 179]));
def(55, dice('2d6', 'raft', 'Roll two dice: no more than your Luck and no more than your Stamina and you hold on'), fn('raft55'));
def(56, iff('f:magicSword', [{t:'sk', n:-2, init:true, why:'the enchanted sword is gone'}, unflag('magicSword')], []), {t:'wpn', w:{n:'Sword from the river bed', atk:1, sword:true, edge:true}}, to(399));
def(57, ch('An Ogre enters the cavern.', ['Attack him as he enters', 16], ['Try to creep out unnoticed', 2], ['Throw something into a far corner to distract him', 119]));
def(58, ch('A bench and a sign: rest here.', ['Stop and eat Provisions', 15, 'prov>=1'], ['Continue', 367]));
def(59, to(150));
def(60, to(48));
def(61, fight(foe('Giant Spider', 7, 8), {win:29, flee:{to:375, after:2, label:'Escape down the passageway'}}));
def(62, ch('A large armored door.', ['Try the door', 6], ['Go back and through the narrow opening', 89]));
def(63, ch('A deep laugh as you stoop.', ['Continue', 281], ['Turn back', 10]));
def(64, end('dead', 'The Ghoul has you.'));
def(65, ch('The servant joins in against you.', ['Escape through the door', escp(293)], ['Continue the fight', 372]));
def(66, ch('Back at the river.', ['The door in the middle of the rock face', 104], ['The passage east along the bank', 99]));
def(67, ch('A secret door swings open.', ['Return to the crossroads', 267], ['Go through the secret door', 177]));
def(68, to(303));
def(69, to(244));
def(70, to(267));
def(71, luck(301, 248, 'Test your Luck as you tiptoe past the sentry'));
def(72, to(319));
def(73, to(218));
def(74, luck(279, 118, 'Test your Luck against his gaze'));
def(75, meal(), item('Jewel of the Eye of the Cyclops (worth 50 Gold Pieces)'), item(KEY(111)), lk(3, 'a valuable artefact'), to(93));
def(76, to(244));
def(77, meal('You may eat Provisions in the recess'), ch('A junction.', ['East', 345], ['West', 18]));
def(78, ch('Mutterings and clattering pans behind the door.', ['Go through the door', 159], ['Turn back', 237]));
def(79, ch('A dead end.', ['Search for secret passageways', 137], ['Return to the crossroads', 267]));
def(80, ch('Five Skeletons advance on you.', ['Smile nervously and back out', 129], ['Say you have come about buying a boat', 123], ['Say you are their new boss and order them back to work', 195], ['Draw your sword', 140]));
def(81, to(205));
def(82, ch('A sleeping guard and a box under the table.', ['Back to the corridor and on northwards', 208], ['Creep in and steal the box', [luck(147, 33, 'Test your Luck as you take the box')]]));
def(83, luck(360, 154, 'Test your Luck as you run for the north door'));
def(84, ch('An old man beckons you to sit.', ['Sit down', 204], ['Leave and return to the junction', 280], ['Draw your sword and rush forward', 377]));
def(85, ch('A crossroads.', ['North', 106], ['South', 373], ['East', 318], ['West', 59]));
def(86, fight(foe('Crocodile', 7, 6), {rounds:2, win:259, after:[fn('croc86')], note:'Fight two Attack Rounds; then you choose.'}));
def(87, to(262));
def(88, ch('A fountain with a sign: "... NOT DRINK".', ['Drink from the fountain', 216], ['Pass it by and leave through the north door', 384]));
def(89, to(286));
def(90, meal('You may eat Provisions in the alcove'), to(253));
def(91, luck([gold('2d6', 'Roll two dice for your winnings'), to(131)], 20, 'Test your Luck: will your cheating be noticed?'));
def(92, to(71));
def(93, to(8));
def(94, ch('A passage south, then west.', ['Check for secret passages on the way', 260], ['Go straight to the junction', 329]));
def(95, to(205));
def(96, to(374));
def(97, ch('A humming old man in a rocking chair.', ['Make conversation', 334], ['Draw your sword and charge', 247], ['Leave, going northwards', 292]));
def(98, to(358));
def(99, to(383));
def(100, ch('You join the card game.', ['Play fairly', 346], ['Cheat', 91]));
def(101, flag('vampDead'), to(327));
def(102, ch('Two hunchbacks and a dying Dwarf.', ['Close the door quickly and continue up the corridor', 303], ['Draw your sword and fight the creatures', 19], ['Jab the Dwarf and put on an evil laugh', 68]));
def(103, ch('A lever behind a loose stone.', ['Pull the lever', 252], ['Leave it and return to the crossroads', 359]));
def(104, to(49));
def(105, ch('What will you try from your haversack?', ['Potion of Invisibility', [drop(N.invis), to(39)], 'has:'+N.invis], ['The Eye of the Cyclops', 382, 'has:'+N.eye], ['A piece of Cheese', 368, 'has:'+N.cheese], ['Bow with Silver Arrow', 194, 'has:'+N.bow], ['A Y-shaped Stick', 215, 'has:'+N.stick], ['You have none of these (the book gives no choice for this): draw your sword and advance', 142, '!has:'+N.invis+'|has:'+N.eye+'|has:'+N.cheese+'|has:'+N.bow+'|has:'+N.stick]));
def(106, meal('You may rest along the passage and eat Provisions'), ch('A Dragon stalks towards you.', ['Draw your sword and prepare to attack', 152], ['Search your memory for another means of attack', 126]));
def(107, ch('At the top of the stairs.', ['Go back and search the bodies, starting with the third', 148], ['Press on', 197]));
def(108, fight(foe('Hand', 6, 4), {win:185}));
def(109, fn('holy109'), lk(4, 'such a lucky find'), flag('holy'), iff('f:parch', [to(120)], [ch('The parchment is still on the table.', ['Look at the parchment', 212], ['Forget it and go northwards', 120])]));
def(110, gold(10, '8 Gold Pieces, and 2 more in his boot'), to(319));
def(111, to(249));
def(112, ch('Nothing in the room will help you.', ['Draw your sword, grit your teeth and advance', 142], ['Search your rucksack for a weapon', 105]));
def(113, ch('Another junction.', ['North', 285], ['East', 78]));
def(114, to(359));
def(115, ch('You sense you are not the only one who knows.', ['Investigate the weapons lying around', 95], ['Go over to the dead body in the north-east corner', 313], ['Check the barrels', 330]));
def(116, fight([foe('First Orc', 5, 4), foe('Second Orc', 5, 5)], {mode:'seq', skMod:1, note:'They are drunk: add 1 to your Attack Strength each round.', win:378, flee:{to:42, label:'Escape'}}));
def(117, ch('An east-west passageway.', ['East', 354], ['West', 308]));
def(118, end('dead', 'You should never have met the Vampire\'s eyes.'));
def(119, iff('items', [lose(1, {q:'Choose the item you throw across the cavern'})], [iff('gold>=1', [{t:'pay', n:1}], [])]), to(269));
def(120, to(197));
def(121, ch('A dead end.', ['Investigate the dead end', 103], ['Return to the crossroads', 359]));
def(122, ch('Four strange men turn their eyes on you.', ['Try to talk to them', 268], ['Jump up and charge them with your sword', 282], ['Scramble for the south door', 13]));
def(123, roll('1d6', 'Roll one die: do the Skeletons believe you?', [1, 3, [lk(2), to(184)]], [4, 5, 164], [6, 6, 140]));
def(124, ch('A junction.', ['North', 138], ['East', 76]));
def(125, to('125b'));
def('125b', luck([note('You cut the rope and it drops to the ground.'), to(73)], [st(-1, 'the rope tightens'), to('125b')], 'Test your Luck to cut the rope'));
def(126, ch('Does the name "Farrigo Di Maggio" mean anything to you?', ['Yes', 26, 'farrigoKnown'], ['No: you must fight the Dragon', 152]));
def(127, ch('He is turning into something.', ['Offer him 5 Gold Pieces to calm him', [{t:'pay', n:5}, to(272)], 'gold>=5'], ['Prepare to attack him', 188]));
def(128, ch('The portcullis rises.', ['West', 210], ['East', 58]));
def(129, to(104));
def(130, unflag('net130'), to('130b'));
def('130b', iff('gold>=1', [ch('The old man waits for your stake.', ['Place a bet', [{t:'num', q:'Your stake in Gold Pieces (1 to 20, no more than you have)', min:1, max:20, k:'stake', btn:'Bet'}, fn('bet130a'), dice('2d6', 'me130', 'Roll two dice for yourself'), dice('2d6', 'him130', 'Roll two dice for the old man'), fn('bet130')]], ['Stop and leave through the door', [fn('win130'), to(280)]])], [note('You have no Gold Pieces left.'), fn('win130'), to(280)]));
def(131, ch('They want to be friendly.', ['Eat a meal and share it (half the Stamina: +2)', [eat(2, 2, 'You may eat a meal, sharing it with them')]], ['Don\'t eat', []]), to(291));
def(132, ch('A standard wooden shield.', ['Keep it', [item('Wooden Shield')]], ['Throw it away', []]), to(319));
def(133, to(52));
def(134, ch('Two helmets on a table.', ['Try on the bronze helmet', 202], ['Try on the iron helmet', 325], ['Return to the junction', 87]));
def(135, gold(18), lk(2, 'defeating the Wight'), meal('You may rest and eat Provisions'), to(360));
def(136, to(229));
def(137, to(354));
def(138, ch('A Giant eats his pig.', ['Take on the brute', 163], ['Return to the junction', 351]));
def(139, fn('chest139'));
def(140, fight(foe('Skeleton leader', 7, 5), {win:[note('Now the first pair: both attack you each round. You strike at one; against the other your roll only defends.'), fight([foe('Skeleton A (1st pair)', 6, 5), foe('Skeleton B (1st pair)', 6, 6)], {mode:'all', win:[note('Now the second pair.'), fight([foe('Skeleton A (2nd pair)', 5, 6), foe('Skeleton B (2nd pair)', 5, 5)], {mode:'all', win:395})]})]}));
def(141, ch('He bids you begone.', ['Smile, thank him and leave through the south door', 66], ['Stay and try to pacify him', 111]));
def(142, fight(foe('Warlock', 11, 18), {note:'A battle to the death: there is no escaping.', win:396}));
def(143, iff('prov>=1', [{t:'prov', n:-1}, flag('meal143')], []), fight(foe('Giant Sandworm', 7, 7), {win:44, flee:{to:[unflag('meal143'), note('The Provisions you started are lost.'), to(399)], after:3, label:'Dive into the river and swim downstream'}}));
def(144, luck(101, 217, 'Test your Luck as you fling the stake'));
def(145, ch('A bronze key numbered 99.', ['Take it', [item(KEY(99))]], ['Leave it', []]), lk(1), to(363));
def(146, ch('Back at the crossroads.', ['North', 366], ['West', 11]));
def(147, gold(1), lk(2, 'releasing the mouse'), to(208));
def(148, to(230));
def(149, ch('Crawl towards which wall?', ['The east wall', 181], ['The north wall', 265], ['The west wall', 355]));
def(150, ch('A three-way junction.', ['North', 222], ['East', 297], ['South', 133]));
def(151, ch('Two reptilian eyes watch you.', ['Turn round to the south bank at full speed', [st(-1, 'exhaustion'), to(218)]], ['Risk the eyes ahead', 86], ['Detour nearer the turbulence', 158]));
def(152, fight(foe('Dragon', 10, 12), {win:371}));
def(153, st(-1, 'the new sword cuts your leg'), note('It turns rubbery: you fling it into the river.'), to(399));
def(154, to(41));
def(155, ch('A circular iron shield with a golden crescent.', ['Take it, leaving one item behind', [lose(1, {q:'Choose the item you leave behind for the shield'}), item(N.shield)], 'items'], ['Take it', [item(N.shield)], '!items'], ['Leave it', []]), to(300));
def(156, skill(343, 92, 'Roll two dice against your Skill as you charge the door'));
def(157, ch('An east-west passage turning north.', ['Follow it', 4], ['Don\'t go through the door', 329]));
def(158, fight(foe('Piranhas', 5, 5), {win:[meal('You may eat Provisions on the south bank'), to(218)]}));
def(159, ch('Five Orcs argue over rat bones.', ['Prepare to attack them', 365], ['Try to leave the room', [luck(237, 365, 'Test your Luck as you slip out')]]));
def(160, to(267));
def(161, roll('1d6', 'Roll one die: which wandering monster comes?', [1, 1, '161a'], [2, 2, '161b'], [3, 3, '161c'], [4, 4, '161d'], [5, 5, '161e'], [6, 6, '161f']));
[['a','Goblin',5,3],['b','Orc',6,3],['c','Gremlin',6,4],['d','Giant Rat',5,4],['e','Skeleton',6,5],['f','Troll',8,4]].forEach(([k,n,a,b]) => def('161'+k, fight(foe(n, a, b), {note:'Wandering monsters never carry treasure.', win:[ret]})));
def(162, ch('A junction.', ['North', 23], ['West', 69]));
def(163, luck([], [st(-1, 'the pig\'s carcass')], 'Test your Luck: does the carcass miss?'), fight(foe('Giant', 8, 9), {win:28, flee:{to:351, after:3, label:'Escape down the passageway'}}));
def(164, ch('Two have run off to check your story.', ['Beat a hasty retreat through the door behind you', 129], ['Draw your sword on the rest', 236]));
def(165, ch('He asks about you.', ['Tell him of your quest', 141], ['Thank him and leave through the south door', 66], ['Grab the keys and go for the nearest door', 249]));
def(166, roll('1d6', 'Roll one die as you swim for the south bank', [1, 4, 218], [5, 6, 158]));
def(167, ch('A secret door.', ['Step through into the passageway', 187], ['Close it and return to the crossroads', 359]));
def(168, ch('An Orc Chieftain whips his servant.', ['Attack them both', 372], ['Spring at the Chieftain, hoping the servant helps', 65], ['Leave and head back to the junction', 293]));
def(169, to(400));
def(170, note('The crucifix is solid silver, worth 4 Gold Pieces.'), to(319));
def(171, ch('A dead end.', ['Investigate the wall', 337], ['South', 187]));
def(172, ch('He grabs a half oar.', ['Rush the dog with your weapon drawn', 249], ['Ask him questions about your quest', 141], ['Tell him his boots are undone', 165]));
def(173, fn('wight173'));
def(174, to(198));
def(175, ch('A narrow corridor.', ['Through the secret door', 177], ['Walk to the crossroads', 267]));
def(176, ch('A rough cavern with no visible exit.', ['Go into the cavern', 270], ['Back to the junction', 375]));
def(177, ch('A north-south passage.', ['North, to the passage off east', 52], ['South', 391], ['Through the secret door in the west wall', 175]));
def(178, to(162));
def(179, iff('f:mino', [note('You killed the Minotaur here before: the room is empty.'), to(54)], [fight(foe('Minotaur', 9, 9), {win:[flag('mino'), to(258)], flee:{to:54, after:3, label:'Escape through the door'}})]));
def(180, ch('A dead end.', ['Back to the junction and east', 70], ['Back to the junction and north', 329], ['Investigate the dead end', 22]));
def(181, sk(-1, 'the agony in your ears'), ch('Find a way out soon!', ['The west wall', 355], ['The north wall', 265]));
def(182, st(-2, 'the acid vapor'), fn('chest139', {again:true}));
def(183, sk(1, 'your victory'), st(5, 'your victory'), ch('A thin leather case under the hatch.', ['Open the case', 266], ['Leave it and walk out', 237]));
def(184, ch('Alone in the Boat House.', ['Search the drawers', 322], ['Investigate the tools', 34]));
def(185, lk(2), to(162));
def(186, to(198));
def(187, ch('A bend in the passage.', ['North, to the dead end', 171], ['East', 308]));
def(188, fight(foe('Wererat', 8, 5), {win:342, flee:{to:209, label:'Run over the rickety bridge'}}));
def(189, ch('A splendid room with four paintings.', ['Go straight through', 90], ['Stop to look at the paintings', 25]));
def(190, ch('A dead end to the north.', ['Check the dead end', 167], ['Return to the crossroads', 359]));
def(191, ch('The Mazemaster gives directions.', ['Take his advice: south door to the second crossroads', 308], ['Leave by the south door but find your own way', 392], ['Leave by the west door', 46]));
def(192, to(169));
def(193, ch('A jewel in the eye of a metal statue.', ['Leave it and go back to the junction', 93], ['Try to take the jewel', 338]));
def(194, drop(N.bow), ch('The arrow falls to the floor.', ['Draw your sword and advance', 142], ['Try something else from your backpack', 105]));
def(195, roll('1d6', 'Roll one die: do the Skeletons believe you?', [1, 2, 140], [3, 4, 164], [5, 6, [lk(2), to(9)]]));
def(196, gold(5), to(280));
def(197, ch('A portcullis drops behind you.', ['Press on', 48], ['Check the walls for secret passages', 295]));
def(198, luck([st(-2, 'the crack on the head'), fn('chest139', {again:true})], [end('dead', 'The darts strike and you never wake.')], 'Test your Luck: do the darts miss?'));
def(199, fight([foe('First Caveman', 7, 6), foe('Second Caveman', 6, 4)], {mode:'seq', win:283}));
def(200, to(387));
def(201, meal('You may eat Provisions here'), ch('25 Gold Pieces, a Potion of Invisibility and a silky black glove.', ['Take all three', [gold(25), item(N.invis), item(N.glove)]], ['Take the gold and the potion', [gold(25), item(N.invis)]], ['Take the gold and the glove', [gold(25), item(N.glove)]], ['Take the potion and the glove', [item(N.invis), item(N.glove)]], ['Take only the gold', [gold(25)]], ['Take only the potion', [item(N.invis)]], ['Take only the glove', [item(N.glove)]], ['Take nothing', []]), to(293));
def(202, sk(-1, 'the cursed helmet'), item('Bronze Helmet (cursed: it will not come off)'), to(87));
def(203, lk(1, 'defeating the Werewolf'), meal('You may rest and eat Provisions'), ch('A bunch of keys, one marked "Boat House".', ['Take the keys', [item(N.boat)]], ['Leave them', []]), ch('Doors to the west and south.', ['The west door', 38], ['South', 66]));
def(204, ch('"Are you game for a wager?"', ['Accept the wager', 130, 'gold>=1'], ['Leave the room', 280], ['Attack the man', 377]));
def(205, ch('A dark crypt with coffins.', ['Investigate the room further', 254], ['Leave by the west door', 380]));
def(206, iff('f:r206', [to(284)], [flag('r206'), to(341)]));
def(207, ch('A sleeping creature and a box on a desk.', ['Tiptoe out through the north door', 83], ['Tiptoe across to look at the box', 154]));
def(208, ch('Another door in the west wall.', ['Try the door', 397], ['Continue northwards', 363]));
def(209, roll('1d6', 'Roll one die as a plank snaps', [6, 6, 158], [1, 5, 47]));
def(210, ch('Another junction.', ['Straight ahead westwards', 225], ['Northwards', 357]));
def(211, fn('wight211'));
def(212, flag('parch'), item('Parchment map: "The Maze of Zagor"'), iff('f:holy', [to(120)], [ch('The liquid is still there.', ['Test the liquid', 369], ['Make your way northwards', 120])]));
def(213, skill(36, [st(-1, 'your bruised shoulder'), to(314)], 'Roll two dice against your Skill as you charge the door'));
def(214, ch('The rock face to the north.', ['The passage to the north-west', 271], ['Open the large timber door', 104], ['Follow the passage east along the riverbank', 99]));
def(215, drop(N.stick), ch('The stick has broken in two.', ['Draw your sword and advance', 142], ['Try something else from your pack', 105]));
def(216, st(4, 'the fountain'), {t:'restore', a:['sk','lk']}, meal('You may eat Provisions here'), to(384));
def(217, to(118));
def(218, ch('Four ways across the river.', ['Ring the ferry bell', 3], ['Punt the raft across', 386], ['Risk the bridge', 209], ['Swim', 316]));
def(219, to(182));
def(220, to(171));
def(221, fn('route221'));
def(222, to(85));
def(223, ch('The door is firmly locked.', ['Try to force it open', 53], ['Continue along the corridor', 300]));
def(224, to(118));
def(225, ch('A junction with a narrow passage west.', ['Continue northwards', 77], ['Take the west way', 63]));
def(226, to(267));
def(227, iff('f:r227', [note('You have been here before: the room is empty.'), to(291)], [flag('r227'), ch('Four tiny men at their card game.', ['Chat and try to befriend them', 131], ['Apologize, bow and leave', 291], ['Offer to join their card game', 100], ['Draw your sword and go for the leader', 20])]));
def(228, to(85));
def(229, to(69));
def(230, fight(foe('Ghoul', 8, 7), {loseWounds:4, lose:64, note:'Four separate wounds from him and you are paralyzed.', win:390}));
def(231, to(182));
def(232, drop(N.boots), to(375));
def(233, to(198));
def(234, call161(43), to(43));
def(235, ch('A passage runs off west.', ['The westward passage', 176], ['Carry on northwards', 5]));
def(236, fight([foe('Skeleton A', 6, 5), foe('Skeleton B', 6, 6), foe('Skeleton C', 5, 5)], {mode:'seq', win:395}));
def(237, to(285));
def(238, ch('A three-way junction.', ['East', 70], ['West', 180], ['North', 329]));
def(239, lk(1, 'your foresight'), ch('The figures in the mural are moving.', ['Leave through the door opposite', 88], ['Stay to investigate', 149]));
def(240, fight(foe('Snake', 5, 2), {win:145}));
def(241, drop(N.stake), sk(-1, 'awe of the Warlock\'s power'), to(90));
def(242, ch('A chest held by three locks.', ['Hack at it with your sword', 379], ['Search your bags for keys', 139]));
def(243, roll('1d6', 'Roll one die: which hand did you use?', [1, 1, '243o'], [3, 3, '243o'], [5, 5, '243o'], [2, 2, '243e'], [4, 4, '243e'], [6, 6, '243e']));
def('243o', note('Odd: your sword hand.'), sk(-3, 'your sword hand is cut'), st(-1, 'the blade'), to('243c'));
def('243e', note('Even: your other hand.'), sk(-1, 'your hand is cut'), st(-2, 'the blade'), to('243c'));
def('243c', ch('The real lever is still there.', ['Pull the right lever', 128], ['Leave it', [end('dead', 'Without pulling the right lever you will not get much further.')]]));
def(244, ch('The river bank: no way across on the other side.', ['Sit, rest and eat Provisions', 143], ['Jump in and swim downstream', 399]));
def(245, to(198));
def(246, ch('A three-way junction.', ['North', 329], ['West', 180], ['Back east', 70]));
def(247, st(-2, 'the invisible barrier'), to(292));
def(248, fight(foe('Orc', 6, 5), {win:301}));
def(249, fight(foe('Dog', 7, 6), {preRoll:'dogFire', note:'Before each round a die for its fiery breath: 1 or 2 scorches you for 1 Stamina. You may use your Luck against the fire.', flee:{to:66, label:'Escape through the south door'}, win:[lk(1), ch('The dog is dead. The old man watches.', ['Escape through the south door (no time to take anything)', escp(66)], ['Stay', 304])]}));
def(250, to(366));
def(251, fight(foe('Giant Bats', 6, 6), {win:344, flee:{to:399, label:'Escape by jumping into the river'}}));
def(252, ch('A north-south passage.', ['North', 312], ['South', 226]));
def(253, ch('A pear-shaped room with a pile of rubble.', ['Examine the bits of wood', 328], ['Study the length of rope', 125], ['Leave through the north door', 73]));
def(254, ch('The Vampire beckons you.', ['Approach him as he wishes', 352], ['Draw your sword and prepare to fight', 333], ['Reach into your bag for another means of attack', 279], ['Run for the west door', 380]));
def(255, ch('A sturdy wooden door.', ['Open it', 193], ['Back to the junction', 93]));
def(256, ch('A junction.', ['North (a short dead end)', 398], ['West', 297], ['South', 114]));
def(257, ch('Angry shouting behind a door.', ['Investigate', 168], ['Turn back', 293]));
def(258, ch('Eight genuine Gold Pieces on top of the pile.', ['Take them', [gold(8)]], ['Leave them', []]), ch('A red key numbered 111.', ['Take it', [item(KEY(111))]], ['Leave it', []]), meal('You may rest and eat Provisions'), lk(2, 'defeating the Minotaur'), to(54));
def(259, sk(1), lk(2), to(7));
def(260, ch('No secret passages. Which way were you going?', ['North', 359], ['South', 329]));
def(261, to(345));
def(262, ch('Another junction.', ['East', 199], ['West', 251]));
def(263, flag('oldMan263'), lk(1), to(314));
def(264, sk(-1, 'your bruised sword arm'), iff('has:'+N.boat, [ch('You have the Boat House key.', ['Use it', 80])], [to(129)]));
def(265, to(88));
def(266, item(N.bow), meal('You may eat Provisions first'), lk(1), to(237));
def(267, ch('A crossroads.', ['North', 312], ['South', 246], ['West', 79], ['East', 349]));
def(268, ch('They grip their weapons.', ['Try for the door you came in by', 13], ['Resign yourself to battle', 282]));
def(269, to(225));
def(270, ch('A magic grotto, and a pair of boots.', ['Continue investigating the cavern', 61], ['Try on the boots', 394], ['Leave and return to the junction', 375]));
def(271, ch('A doorway ahead.', ['Go through the door', 336], ['Back to the river', 214]));
def(272, to(7));
def(273, ch('A wooden mallet and five sharpened stakes.', ['Take them', [item('Wooden Mallet'), item(N.stake)]], ['Leave them', []]), to(189));
def(274, ch('A harmless-looking old man with his cards.', ['Burst through, sword drawn', 324], ['Knock, enter and greet him', 356], ['Creep in on all fours', 98]));
def(275, luck([], [st(-1, 'its nails across your leg')], 'Test your Luck: does it miss?'), to(230));
def(276, to(182));
def(277, ch('A dead end.', ['Search for secret passages', 146], ['Back to the crossroads and north', 366], ['Back to the crossroads and west', 11]));
def(278, ch('A locked wooden door.', ['Charge it down', 156], ['Back to the junction', 92]));
def(279, ch('A Vampire. How will you face him?', ['Hold him at bay with the Crucifix and get through the west door', 380, 'has:'+N.crucifix], ['Keep him off with your sword and get through the west door', 380], ['Drive a wooden stake through his heart', 17, 'has:'+N.stake], ['Draw your sword', 333]));
def(280, to(311));
def(281, to(10));
def(282, fight(foe('Zombie with club', 7, 6), {win:[lk(2, 'the first Zombie'), note('Now the other three, each in turn.'), fight([foe('Zombie with scythe', 6, 6), foe('Zombie with pick', 6, 6), foe('Zombie with axe', 6, 5)], {mode:'seq', win:115})]}));
def(283, to(251));
def(284, ch('"Be off with you!"', ['Leave by the west door', 46], ['Leave by the south door', 392]));
def(285, ch('A man screams for help behind a door.', ['Open the door', 213], ['Walk on', 314]));
def(286, ch('Three bodies in a stinking chamber.', ['Search the first body', 294], ['Search the second body', 275], ['Search the third body', 148], ['Tiptoe through the room', 107]));
def(287, ch('Three Giant Rats look up from the bones.', ['You have Cheese', 32, 'has:'+N.cheese], ['You have no Cheese', 309, '!has:'+N.cheese]));
def(288, to(182));
def(289, fight(foe('Warlock', 7, 12), {win:396}));
def(290, to(198));
def(291, ch('An east-west corridor.', ['Investigate the dead end to the east', 315], ['West, to the familiar junction', 52], ['Try the large wooden door to the north', 227]));
def(292, ch('Darkness and unbearable howling. Do you have a Blue Candle?', ['Yes', 239, 'has:'+N.candle], ['No', 40, '!has:'+N.candle]));
def(293, to(113));
def(294, flag('body294'), gold(5), lk(1, 'your find'), ch('Two bodies left.', ['Search the second body', 275], ['Search the third body', 148], ['Tiptoe through the room northwards', 107]));
def(295, call161(48), to(48));
def(296, flag('farrigo'), note('You memorize the Dragonfire spell from the last page.'), to(42));
def(297, ch('An east-west corridor.', ['West', 150], ['East', 256]));
def(298, roll('1d6', 'Roll one die on the slippery bridge', [6, 6, 86], [1, 5, 7]));
def(299, ch('A long way north.', ['Check for secret passages along the way', 260], ['Proceed northwards', 359]));
def(300, ch('A solid metal door, and tortured screams.', ['Try opening the door', 102], ['Continue up the corridor', 303]));
def(301, ch('Snoring behind a rough wooden door.', ['Open the door', 82], ['Press on northwards', 208]));
def(302, to(198));
def(303, ch('Two levers by the portcullis.', ['Pull the right lever', 128], ['Pull the left lever', 243]));
def(304, fight(foe('Werewolf', 8, 8), {win:203, flee:{to:66, label:'Escape through the south door'}}));
def(305, luck(luck(luck(162, 108, 'Test your Luck: third step'), 108, 'Test your Luck: second step'), 108, 'Test your Luck: first step'));
def(306, call161(291), to(291));
def(307, ch('A solid iron door.', ['Open the door', 134], ['Back to the junction', 87]));
def(308, ch('A crossroads.', ['West', 187], ['North', 54], ['South', 160], ['East', 354]));
def(309, fight([foe('First Rat', 5, 4), foe('Second Rat', 6, 3), foe('Third Rat', 5, 5)], {mode:'seq', win:124}));
def(310, ch('Normal weapons do not hurt it. Choose your weapon.', ['Your own weapon', [unflag('silverW')]], ['The Silver Chisel', [flag('silverW', 'Silver Chisel')], 'has:'+N.chisel], ['The Silver Crucifix', [flag('silverW', 'Silver Crucifix')], 'has:'+N.crucifix]), to(211));
def(311, ch('Star tiles and hand tiles.', ['Walk across to the door', 305], ['Step only on the stars', 178], ['Step only on the hands', 108]));
def(312, to(308));
def(313, unflag('a221'), unflag('done313'), sk(1), lk(1), ch('Take any two: which do you write down first?', ['The leather armor', [flag('first313', 1), item('Spare Leather Armor')]], ['The wooden shield', [flag('first313', 2), item('Wooden Shield')]], ['The steel-bladed sword', [flag('first313', 3), item(N.sword313)]], ['The 8 Gold Pieces', [flag('first313', 4), gold(8)]], ['The silver crucifix', [flag('first313', 5), item(N.crucifix)]]), fn('second313'), to(221));
def(314, ch('A door in the east wall.', ['Open it', 223], ['Walk further up the passage', 300]));
def(315, ch('No secret passages, it seems.', ['Double-check', 306], ['Don\'t', 291]));
def(316, dice('2d6', 'sw316', 'Roll two dice against your Stamina'), fn('swim316'));
def(317, ch('A large piece of sweet-smelling Cheese.', ['Take it', [item(N.cheese)]], ['Leave it', []]), to(303));
def(318, ch('A dead end.', ['Return to the crossroads', 85], ['Search for secret passageways', 228]));
def(319, iff('f:done313', [to(81)], [to(221)]));
def(320, to(363));
def(321, to(169));
def(322, ch('A copper key numbered 66.', ['Keep it, discarding one item', [lose(1, {q:'Choose the item you discard for the key'}), item(KEY(66))], 'items'], ['Keep it', [item(KEY(66))], '!items'], ['Leave it', []]), to(96));
def(323, ch('A three-way junction.', ['North', 8], ['East', 255]));
def(324, to(358));
def(325, item(N.helm), note('While you wear it, add 1 to your Attack Strength in every combat.'), to(87));
def(326, ch('A golden key on the far wall.', ['Go for the key', 35], ['Leave it and return to the junction', 229]));
def(327, ch('30 Gold Pieces, a book and a Y-shaped stick.', ['Take them, leaving one item behind', [lose(1, {q:'Choose the item you leave behind'}), gold(30), item('Book from the Vampire\'s crypt'), item(N.stick)], 'items'], ['Take them', [gold(30), item('Book from the Vampire\'s crypt'), item(N.stick)], '!items'], ['Leave them', []]), meal('If you are hungry you may eat Provisions'), lk(3, 'defeating the Vampire'), to(380));
def(328, ch('Two smooth Y-shaped pieces of wood.', ['Take them, leaving one item behind', [lose(1, {q:'Choose the item you leave behind'}), item(N.stick)], 'items'], ['Take them', [item(N.stick)], '!items'], ['Leave them', []]), ch('Then:', ['Leave through the north door', 73], ['Examine the rope', 125]));
def(329, ch('A north-south passageway.', ['The door in the west wall', 157], ['The door to the north', 392], ['Eastwards', 299], ['Southwards', 238]));
def(330, st(6, 'the rum'), lk(1), to(81));
def(331, fight(foe('Troll', 8, 8), {win:287}));
def(332, ch('A door at the east end.', ['Go through the door', 329], ['West, turning north', 4]));
def(333, fn('vamp333'));
def(334, ch('"A Blue Candle: 20 Gold Pieces."', ['Buy a candle', [{t:'pay', n:20}, item(N.candle)], 'gold>=20'], ['Don\'t buy', []]), to(292));
def(335, to(182));
def(336, ch('A sleeping old man and a growling dog.', ['Tiptoe out through the south door', 66], ['Bang on the door and cough to wake him', 172], ['Leap at the dog with sword drawn', 249]));
def(337, to(267));
def(338, fight(foe('Iron Cyclops', 10, 10), {win:75, flee:{to:93, label:'Run through the door back to the junction'}}));
def(339, stD('1d6', 'the poisoned dart', {q:'Roll one die for the poison on the dart'}), to(201));
def(340, ch('Try something against the painting\'s gaze.', ['Slash the painting with your sword', 388], ['Hold a jewel up in front of it', 31, 'has:'+N.eye], ['Plunge a wooden stake into it', 241, 'has:'+N.stake], ['Throw cheese at it', 45, 'has:'+N.cheese]));
def(341, ch('The old man glares at you.', ['Apologize and leave by the west door', 46], ['Apologize and leave by the south door', 392], ['Talk to him pleasantly', 220], ['Demand that he answers your questions', 191]));
def(342, gold(2), lk(2), to(7));
def(343, st(-1, 'your bruises'), to(92));
def(344, note('A light, keen sword lies on the river bed: +1 to your Skill whilst you use it. A voice tells you to throw your own sword into the river.'), ch('Will you?', ['Throw your own sword into the river', 56], ['Keep both swords', 153]));
def(345, ch('Another junction.', ['Straight on', 381], ['Right, east then north', 311]));
def(346, ch('How will you play?', ['Leave all luck to the cards', [dice('2d6', 'c346', 'Throw two dice: even you lose that many Gold Pieces, odd you win them'), fn('cards346')]], ['Use your Luck', [luck([dice('2d6', 'c346', 'Lucky: throw two dice for the Gold Pieces you win'), fn('cards346', {win:true})], [dice('2d6', 'c346', 'Unlucky: throw two dice for the Gold Pieces you lose'), fn('cards346', {lose:true})], 'Test your Luck at the cards')]]), to(131));
def(347, to(182));
def(348, ch('A Troll emerges from its chamber.', ['Drink your Potion of Invisibility', 51, 'has:'+N.invis], ['Face the brute', 331]));
def(349, ch('A dead end.', ['Return to the crossroads', 267], ['Investigate the end of the passage', 30]));
def(350, iff('f:crocHit', [note('You wounded the Crocodile: most of the fish go for the bleeding reptile.'), to('350b')], [roll('1d6', 'Roll one die: which way do the Piranhas go?', [1, 2, '350a'], [3, 6, '350b'])]));
def('350a', note('The majority of the Piranhas go for you.'), fight(foe('Piranhas', 5, 5), {win:'350w'}));
def('350b', note('The majority attack the Crocodile; the rest attack you.'), fight(foe('Piranhas', 5, 1), {win:'350w'}));
def('350w', meal('You may eat Provisions here'), lk(1), to(7));
def(351, to(76));
def(352, st(-1, 'his gaze'), ch('You are losing your will.', ['Draw your sword and fight him', 74], ['Look for another means of attack in your bag', 279]));
def(353, to(314));
def(354, ch('A bend in the passage.', ['West', 308], ['South', 52], ['West, checking for secret passages', 14], ['South, checking for secret passages', 234]));
def(355, sk(-1, 'the noise'), ch('No way out here.', ['The east wall', 181], ['The north wall', 265]));
def(356, to(358));
def(357, ch('A large cavern with no way through.', ['Return to the junction', 269], ['Enter the cavern', 57]));
def(358, ch('The Warlock stands before a door with two locks.', ['Grip your sword and advance', 142], ['Look through your pack for a weapon', 105], ['Look around the room for another means of attack or defense', 389]));
def(359, ch('A crossroads.', ['North', 190], ['South', 94], ['East', 121], ['West', 385]));
def(360, to(89));
def(361, item(KEY(125)), skill(136, [sk(-2, 'the poison gas'), st(-3, 'the poison gas'), to(136)], 'Roll two dice against your Skill as you hold your breath'));
def(362, to(177));
def(363, ch('Hideous singing behind a door.', ['Go in to investigate', 370], ['Walk on up the passageway', 42]));
def(364, ch('A stone doorway slides open, for a minute.', ['Ignore it and return to the junction', 256], ['Climb through', 373]));
def(365, fight([foe('First Orc', 6, 4), foe('Second Orc', 5, 3), foe('Third Orc', 6, 4), foe('Fourth Orc', 5, 2), foe('Fifth Orc', 4, 4)], {mode:'seq', win:183, flee:{to:237, label:'Escape'}}));
def(366, ch('A narrow opening in the north wall.', ['Go through the opening', 89], ['Continue eastwards', 62]));
def(367, ch('Another junction.', ['West', 235], ['East', 323]));
def(368, drop(N.cheese), st(-3, 'the blue flame'), ch('Try something else.', ['Draw your sword and advance', 142], ['Try something else from your rucksack', 105]));
def(369, to(109));
def(370, ch('Two drunken creatures stagger up.', ['Draw your sword and leap at them', 116], ['Slam the door and run on up the passage', 42]));
def(371, meal('You may rest and eat Provisions'), lk(3, 'defeating the Dragon'), to(274));
def(372, fight([foe('Orc Chieftain', 7, 6), foe('Servant', 5, 3)], {mode:'seq', win:21}));
def(373, to(85));
def(374, meal('You may eat some Provisions'), lk(2, 'evading the Skeletons'), to(207));
def(375, to(5));
def(376, gold(4, 'the copper pieces'), meal('You may pause to eat Provisions'), lk(3), to(291));
def(377, fight(foe('Winged Gremlin', 5, 7), {win:196}));
def(378, flag('farrigoName'), ch('A box marked "Farrigo Di Maggio".', ['Open the box', 296], ['Leave it and leave the room', 42]));
def(379, luck([note('Your sword shatters, but you let go in time.'), {t:'wpn', w:null}, unflag('magicSword'), to(139)], [end('dead', 'The lightning leaves only a black outline on the floor.')], 'Test your Luck as the lightning strikes'));
def(380, to(37));
def(381, ch('An iron-trimmed door with inscriptions.', ['Open the door', 84], ['Return to the junction', 280]));
def(382, to(396));
def(383, ch('The Boat House door is locked.', ['Use the key labeled "Boat House"', 80, 'has:'+N.boat], ['Try to break the door down', 264], ['Return to the riverbank', 129]));
def(384, ch('A junction.', ['North', 262], ['East', 307]));
def(385, ch('A junction.', ['South', 114], ['West', 297], ['North, to a dead end', 398]));
def(386, ch('The raft tries to capsize you.', ['Hold on and keep punting', 55], ['Jump in and swim back to the south bank', 166]));
def(387, end('dead', 'The poisoned darts: remember not to use that combination of keys.'));
def(388, st(-1, 'your falling sword'), sk(-1, 'fear of the Warlock\'s power'), to(90));
def(389, luck(289, 112, 'Test your Luck as you look around the room'));
def(390, ch('Earrings worth 1 Gold Piece.', ['Take them', [gold(1, 'the earrings')]], ['Leave them', []]), iff('f:body294', [], [flag('body294'), ch('You search the first body as well: 5 Gold Pieces.', ['Take them', [gold(5, 'the first body')]], ['Leave them', []])]), meal('You may rest and eat Provisions'), lk(2, 'killing the Ghoul'), ch('Then:', ['Press on northwards', 120], ['Search the second body', 393]));
def(391, ch('The south end of a corridor.', ['Up to the passage off the east wall', 52], ['North, checking for secret passages', 362], ['South, round the bend west', 48]));
def(392, ch('A north-south corridor.', ['North, through the large wooden door', 206], ['South', 329]));
def(393, ch('8 Gold Pieces, a bottle of liquid and an old parchment.', ['Take them', [gold(8)]], ['Leave the gold', []]), ch('Then:', ['Read the parchment', 212], ['Test the liquid', 369]));
def(394, item(N.boots), fight(foe('Giant Spider', 7, 8), {skMod:-2, note:'The boots hold you fast: −2 to your Attack Strength.', win:232}));
def(395, ch('One more search before you must react.', ['Look through the drawers of the benches', 322], ['Check the tools more carefully', 34]));
def(396, fn('door396'));
def(397, ch('A small box under a table.', ['Open the box', 240], ['Leave the room', 363]));
def(398, ch('A small knob behind a loose rock.', ['Push it', 364], ['Pull it', 12]));
def(399, to(218));
def(400, end('win', 'The Warlock\'s treasure and his spell book are yours.'));

const keysOf = c => (c.inv||[]).map(x => String(x).match(/^Key numbered (\d+)$/)).filter(Boolean).map(m => +m[1]);
const R313 = {1:72, 2:132, 3:27, 4:110, 5:170};
const L313 = [null, 'The leather armor', 'The wooden shield', 'The steel-bladed sword', 'The 8 Gold Pieces', 'The silver crucifix'];
const G313 = {1:[item('Spare Leather Armor')], 2:[item('Wooden Shield')], 3:[item(N.sword313)], 4:[gold(8)], 5:[item(N.crucifix)]};
const wightFight = (s, o) => fight(foe('Wight', 9, s), o);
const fnx = {
  restoreSk1(c, st, h){ if(+c.sk < +c.skI) h.chg(c, 'sk', 1, {why:'the enchanted bench'}); else h.say(c, 'Your Skill is already at its Initial level.'); return []; },
  holy109(c, st, h){ const s2 = +c.stI - 2, k2 = +c.skI - 1;
    if(+c.st < s2) h.chg(c, 'st', s2 - c.st, {why:'Holy Water: to 2 below your Initial Stamina'}); else h.say(c, 'Your Stamina is already at least 2 below its Initial level: it stays as it is.');
    if(+c.sk < k2) h.chg(c, 'sk', k2 - c.sk, {why:'Holy Water: to 1 below your Initial Skill'}); return []; },
  second313(c, st, h){ const a = +h.F(c).first313; return [ch('And the second?', ...[1,2,3,4,5].filter(i => i!==a).map(i => [L313[i], [flag('second313', i), ...G313[i]]]))]; },
  route221(c, st, h){ const F = h.F(c); if(!L313[+F.first313] || (F.a221 && !L313[+F.second313])){ h.say(c, 'You have no items from the dead body written down.'); F.done313 = true; return [to(81)]; } if(!F.a221){ F.a221 = true; const i = +F.first313; h.say(c, 'The first item on your list: ' + L313[i].toLowerCase() + '.'); return [to(R313[i])]; }
    F.done313 = true; const i = +F.second313; h.say(c, 'The second item on your list: ' + L313[i].toLowerCase() + '.'); return [to(R313[i])]; },
  bet130a(c, st, h){ const F = h.F(c); F.stake = Math.max(1, Math.min(+F.stake||1, 20, +c.gold||0)); h.say(c, 'You stake ' + F.stake + ' Gold Piece' + (F.stake===1?'':'s') + '.'); return []; },
  bet130(c, st, h){ const F = h.F(c), a = +F.me130, b = +F.him130, s = +F.stake;
    if(a > b){ c.gold = (+c.gold||0) + s; F.net130 = (+F.net130||0) + s; h.say(c, `${a} against his ${b}: you win ${s}. Gold ${c.gold}.`); }
    else if(b > a){ c.gold = Math.max(0, (+c.gold||0) - s); F.net130 = (+F.net130||0) - s; h.say(c, `${a} against his ${b}: you lose ${s}. Gold ${c.gold}.`); }
    else h.say(c, `${a} each: neither of you wins.`);
    return [to('130b')]; },
  win130(c, st, h){ const F = h.F(c); if(+F.net130 > 0){ h.say(c, 'You leave a winner.'); h.chg(c, 'sk', 2, {why:'winning the wager'}); h.chg(c, 'st', 2, {why:'winning the wager'}); h.chg(c, 'lk', 2, {why:'winning the wager'}); } delete F.net130; return []; },
  cards346(c, st, h){ const F = h.F(c), v = +F.c346, win = st.win || (!st.lose && v % 2 === 1);
    if(win){ c.gold = (+c.gold||0) + v; h.say(c, `You win ${v} Gold Pieces. Gold ${c.gold}.`); h.chg(c, 'lk', 2, {why:'your good fortune'}); }
    else { const n = Math.min(v, +c.gold||0); c.gold = (+c.gold||0) - n; h.say(c, `You lose ${n} Gold Piece${n===1?'':'s'}. Gold ${c.gold}.`); }
    return []; },
  chest139(c, st, h){ const F = h.F(c), ks = keysOf(c).sort((a, b) => a - b), tried = F.tried139 = F.tried139 || [];
    if(ks.length < 3) return [end('dead', st.again ? 'You have no more keys to try. You will have to enter the dungeon again, and look for keys as you go.' : 'You do not have three numbered keys. You sit on the chest and weep: you will have to explore the mountain again to find them.')];
    const seen = new Set(), o = [];
    for(let i = 0; i < ks.length; i++) for(let j = i + 1; j < ks.length; j++) for(let k = j + 1; k < ks.length; k++){
      const sig = [ks[i], ks[j], ks[k]].join('+'); if(seen.has(sig) || tried.includes(sig)) continue; seen.add(sig);
      const sum = ks[i] + ks[j] + ks[k]; o.push([`Keys ${ks[i]}, ${ks[j]} and ${ks[k]}: add them and turn to ${sum}`, [fn('try139', {sig}), to(sum)]]); }
    if(!o.length) return [end('dead', 'You have tried every combination of the keys you have. So near: you will have to enter the dungeon again.')];
    return [ch(st.again ? 'Try another three keys.' : 'Choose three of your numbered keys.', ...o)]; },
  try139(c, st, h){ const F = h.F(c); (F.tried139 = F.tried139 || []).push(st.sig); return []; },
  door396(c, st, h){ if(keysOf(c).length + ((c.inv||[]).some(x => /key/i.test(x) && !/^Key numbered/.test(x)) ? 1 : 0) >= 2) return [note('You try two keys from your pack in the locks. They turn.'), to(242)];
    return [note('You have no keys for the door: you break it down.'), ({t:'st', n:-5, why:'breaking down the door'}), to(242)]; },
  swim316(c, st, h){ const v = +h.F(c).sw316; if(v <= +c.st){ h.say(c, `${v}: no more than your Stamina. You swim for the north bank.`); return [to(151)]; } h.say(c, `${v}: more than your Stamina. You go back to the south bank.`); return [meal('You may eat Provisions on the south bank'), to(218)]; },
  raft55(c, st, h){ const v = +h.F(c).raft; if(v <= +c.lk && v <= +c.st){ h.say(c, `${v}: within your Luck and your Stamina. You hold on (no Luck point lost).`); return [to(7)]; } h.say(c, `${v}: more than your ${v > +c.lk ? 'Luck' : 'Stamina'}. The raft throws you in.`); return [to(166)]; },
  croc86(c, st, h){ const F = h.F(c), s = +F._foeSt; F.crocHit = s < 6;
    return [ch('The "turbulence" makes its way towards you.', ['The Crocodile is on its last legs: continue the battle', [fight(foe('Crocodile', 7, s), {win:259})]], ['Keep it occupied: one more Attack Round, then turn to 350', [fight(foe('Crocodile', 7, s), {rounds:1, win:259, after:[fn('croc350')]})]])]; },
  croc350(c, st, h){ const F = h.F(c); if(+F._foeSt < 6) F.crocHit = true; return [to(350)]; },
  wightW(c, st, f, r, h){ const F = h.F(c); F.wW = (+F.wW||0) + 1; },
  wight24W(c, st, f, r, h){ const F = h.F(c); F.wW2 = (+F.wW2||0) + 1; if(F.wW2 % 3 === 0){ h.chg(c, 'sk', -1, {why:'every third wound the Wight gives you'}); } },
  wight211(c, st, h){ const F = h.F(c);
    if(F.silverW) return [note('You are armed with the ' + F.silverW + '.'), ch('Silver: it can hurt him.', ['Fight him with silver', 173], ['Run for the north door (an Escape: he inflicts a final wound)', escp(360)])];
    return [note('Your weapon is not silver: your wounds will not harm him, but his on you count.'), wightFight(6, {rounds:1, noDmg:true, onWound:'wightW', note:'One more Attack Round: you cannot harm him.', after:[note('You had better run for the north door.'), ...escp(360)]})]; },
  wight173(c, st, h){ const F = h.F(c), rem = 3 - (+F.wW||0);
    const go = rem <= 0 ? [note('The Wight has already wounded you three times.'), {t:'flag', k:'_foeSt', v:6}, to(24)]
      : [wightFight(6, {onWound:'wightW', loseWounds:rem, lose:[to(24)], win:135, flee:{to:360, label:'Escape through the north door'}, note:'Silver: your wounds count. When it has wounded you three times in all (' + (3-rem) + ' so far), turn to 24.'})];
    if(c.inv && (c.inv||[]).some(x => /^Bow with Silver Arrow/.test(x))) return [ch('Can you use "The Giver of Sleep"?', ['Shoot the silver arrow (Test your Luck)', [luck([note('You hit: the creature dies instantly.'), to(135)], [note('You miss.'), ...go], 'Test your Luck as you shoot')]], ['Fight', go])];
    return go; },
  fight24(c, st, h){ const F = h.F(c), s = +F._foeSt || 6; if(+c.st <= 0) return [end('dead', 'The Wight has drained the last of your Stamina.')];
    return [ch('Will you continue or run?', ['Escape through the north door', escp(360)], ['Fight on', [wightFight(s, {onWound:'wight24W', win:135, note:'From now on, every third wound it gives you takes 1 point from your Skill.'})]])]; },
  vamp333(c, st, h){ const F = h.F(c), s = st.cont ? (+F._foeSt || 10) : 10;
    return [fight(foe('Vampire', 10, s), {rounds:6, win:327, after:[fn('vamp333b')], note:'You may try to Escape only after 6 full Attack Rounds.'})]; },
  vamp333b(c, st, h){ return [ch('Six full Attack Rounds have been fought.', ['Try to Escape through the west door: Test your Luck', [dice('2d6', 'vl', 'Test your Luck: roll two dice'), fn('vampEsc')]], ['Fight on', [fn('vamp333', {cont:true})]])]; },
  vampEsc(c, st, h){ const F = h.F(c), v = +F.vl, ok = v <= +c.lk; c.lk = Math.max(0, +c.lk - 1);
    if(ok){ h.say(c, `${v}: Lucky. Luck now ${c.lk}.`); return [...escp(380)]; }
    h.say(c, `${v}: Unlucky. Luck now ${c.lk}.`); if(v >= 11) return [to(224)];
    return [note('You must fight on for six more Attack Rounds before you can try again.'), fn('vamp333', {cont:true})]; },
  invis39(c, st, f, r, h){ if(!r) return {label:'He wounds you: roll one die. Odd, 2 Stamina; 2 or 4, only 1; 6, you parry it', n:1};
    const v = r[0]; if(v % 2 === 1) h.say(c, v + ': he wounds you as normal.'); else if(v === 6){ h.chg(c, 'st', 2, {why:'you parry the blow'}); } else { h.chg(c, 'st', 1, {why:'only a 1-point wound'}); } },
  shield(c, st, f, r, h){ if(!r) return {label:'Your iron shield: roll one die. A 6 and the wound costs 1 less', n:1};
    if(r[0] === 6) h.chg(c, 'st', 1, {why:'your shield fends off part of the blow'}); else h.say(c, r[0] + ': the shield does not help this time.'); },
  dogFire(c, st, f, r, h){ const F = h.F(c); if(!r) return {label:'Before the round, a die for the dog\'s fiery breath: 1 or 2 scorches you', n:1};
    F._scorch = false; if(r[0] <= 2){ h.chg(c, 'st', -1, {why:'the fiery breath'}); F._scorch = true; if(+c.st <= 0) return 'dead'; } else h.say(c, r[0] + ': you avoid the blast.'); return null; }
};
const RULINGS = [
  {k:'farrigo', q:'"Does the name Farrigo Di Maggio mean anything to you?" (section 126) when you only saw his name on the box (section 378)', a:'Yes: you saw the name, so you may answer yes', b:'Only if you opened the box and read his book (section 296)', why:'Section 126 only asks whether the name means anything; section 26, where yes leads, has you remember the book and the spell inside it.'},
];
const book = {id:'ff:1', sys:'ff', title:'The Warlock of Firetop Mountain', series:'Fighting Fantasy', start:'start', S, fn:fnx, rulings:RULINGS,
  test(c, t){ if(t === 'farrigoKnown'){ const F = c.sf || {}; return !!F.farrigo || (!!F.farrigoName && ((F.rul||{}).farrigo || 'a') === 'a'); } },
  gold0:0, prov0:10, kit:['Leather Armor', 'Backpack', 'Lantern'],
  kitText:'You start with a sword, leather armor, a backpack, a lantern and Provisions for ten meals, and a potion of your choice. You may eat only where a page says you may.',
  startLine:'At last your two-day hike is over: the cave entrance of Firetop Mountain.',
  onWoundAll(c, st){ return (c.inv||[]).some(x => String(x).indexOf(N.shield)===0) && !st.onWound ? 'shield' : null; },
  fightAdj(c, st, kind, x, v){ if(kind==='sk' && (c.inv||[]).some(x => String(x).indexOf('Iron Helmet')===0)) return v + 1; return v; },
  fightActs(c, st, f){ const F = (c.sf = c.sf || {}); if(st.preRoll!=='dogFire' || !F._scorch) return [];
    return [{label:'Test your Luck against the scorch (Lucky: no damage; Unlucky: 1 more)', n:2, run(c, f, r, h){ const t = r[0] + r[1], ok = t <= +c.lk; c.lk = Math.max(0, +c.lk - 1); F._scorch = false;
      if(ok) h.chg(c, 'st', 1, {why:'Lucky: the flames miss you after all'}); else { h.chg(c, 'st', -1, {why:'Unlucky: the flames burn deeper'}); if(+c.st <= 0) return 'dead'; } return null; }}]; },
  sectionLabel:id => String(id).replace(/[a-z]+$/, ''),
  pdfPage:(s) => s==='start' ? 19 : PG[parseInt(s, 10)] || 22,
  pdfEnd:(s) => s==='start' ? 20 : PGEND[parseInt(s, 10)] || PG[parseInt(s, 10)] || 22,
  pdfPages:[189],
  statusLines(c){ const r = [], k = keysOf(c); if(k.length) r.push(['Numbered keys', k.join(', ')]); return r; }
};
window.BOOKS.ff1 = book;
})();
