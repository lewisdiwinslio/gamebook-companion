/* Steve Jackson, Creature of Havoc (Fighting Fantasy 24, Puffin, 1986). Sections 1 to 460.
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
const roll = (d, q, ...tbl) => ({t:'roll', d, q, tbl: tbl.map(([lo,hi,s]) => [lo,hi,A(s)])});
const dice = (d, k, q) => ({t:'dice', d, k, q});
const foe = (n, sk, st, o) => Object.assign({n, sk, st}, o||{});
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes: Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','lose','after','lowTo','winRowTo','loseRowTo','noLossTo']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); if(f.winBy) f.winBy.late = A(f.winBy.late); return f; };
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const DEAD = end('dead');
const restore = a => ({t:'restore', a});
const call = to => ({t:'call', to:String(to)}), ret = {t:'ret'};
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const hasq = (q, name, yes, no) => ch(q, ['Yes', yes, 'has:' + name], ['No', no, '!has:' + name]);
const I = {rope:'Rope', club:'Crystal Club', pendant:'Dull Metal Pendant', bracelets:'Yellow Metal Bracelets', shield:'Metal Plate Shield', breast:'Metal Breastplate', sack:'Dusty Brown Sack', robe:'Red Robe', truth:'Ring of Truth', blessing:'Ring of Holy Blessing', box:'Wooden Box from Grog\'s Knapsack', green:'Bottle of Green Liquid', hide:'Piece of Hide with a Message', msg:'Message for Legionnaire Twenty-nine', nuts:'Bag of Abundance Nuts', carcass:'Dead Creature from Coven',
  plant27:'Plant with Purple Flowers (27)', plant49:'Plant with a Blue Stem (49)', plant81:'Plant with Red Leaves (81)', weed:'Plant with a Blue Stem (49)'};
const PLANTS = [[I.plant27, 27], [I.plant49, 49], [I.plant81, 81]];
def('start', note('You start with nothing: no weapon, no Provisions, no potion. You fight with your claws and teeth. Each wound you take costs 1 Stamina, and a double on your own Attack Strength roll kills your opponent outright.'), to(1));
const PG = [19, 19, 20, 23, 24, 24, 24, 25, 25, 25, 25, 26, 27, 27, 28, 28, 28, 29, 29, 29, 29, 29, 30, 30, 31, 31, 32, 32, 32, 32, 33, 33, 33, 33, 34, 34, 34, 35, 35, 35, 36, 36, 37, 37, 37, 37, 37, 38, 38, 38, 38, 39, 39, 39, 40, 40, 41, 41, 41, 41, 42, 42, 42, 43, 44, 44, 44, 44, 45, 45, 45, 45, 45, 46, 46, 46, 46, 47, 47, 47, 48, 48, 48, 48, 49, 49, 49, 49, 50, 50, 51, 52, 52, 52, 53, 53, 54, 54, 54, 54, 55, 55, 56, 57, 57, 57, 57, 58, 58, 58, 59, 59, 60, 60, 60, 60, 60, 61, 61, 61, 61, 62, 62, 63, 64, 64, 64, 64, 65, 65, 65, 65, 65, 66, 66, 67, 67, 67, 67, 67, 68, 68, 69, 70, 70, 70, 70, 71, 72, 72, 72, 72, 72, 73, 73, 73, 73, 75, 75, 75, 75, 74, 74, 74, 74, 76, 76, 76, 76, 76, 77, 77, 77, 78, 78, 78, 78, 78, 79, 79, 79, 79, 80, 80, 81, 81, 81, 82, 82, 83, 83, 83, 83, 84, 84, 85, 85, 85, 85, 86, 86, 87, 87, 87, 87, 87, 88, 88, 89, 89, 89, 89, 89, 90, 90, 90, 90, 91, 92, 92, 93, 93, 93, 93, 94, 94, 94, 94, 94, 95, 96, 96, 96, 97, 97, 97, 98, 98, 99, 99, 99, 100, 100, 101, 101, 101, 101, 101, 101, 102, 102, 102, 102, 103, 103, 103, 103, 103, 104, 104, 104, 104, 104, 105, 106, 106, 106, 106, 106, 107, 107, 107, 107, 108, 108, 109, 109, 109, 109, 110, 110, 110, 110, 111, 111, 111, 112, 112, 113, 113, 113, 114, 114, 114, 114, 115, 115, 115, 115, 116, 117, 117, 117, 118, 118, 118, 118, 119, 119, 119, 119, 119, 120, 121, 121, 121, 121, 122, 122, 122, 122, 122, 123, 123, 124, 124, 124, 124, 125, 125, 126, 126, 126, 126, 127, 128, 128, 128, 128, 129, 129, 129, 130, 130, 130, 130, 131, 131, 131, 132, 132, 132, 132, 132, 133, 133, 133, 134, 134, 135, 135, 135, 135, 136, 136, 136, 137, 137, 137, 138, 138, 139, 139, 139, 139, 139, 140, 140, 140, 140, 141, 141, 141, 142, 142, 143, 143, 143, 143, 143, 144, 144, 145, 145, 145, 145, 146, 146, 146, 146, 147, 147, 147, 148, 148, 148, 149, 149, 149, 149, 149, 150, 151, 151, 151, 151, 151, 151, 152, 152, 152, 152, 152, 153, 153, 154, 154, 154, 155, 155, 155, 155, 155, 156, 156, 156, 157, 157, 157, 157, 158, 158, 158, 159, 159, 159, 159, 160, 161, 161, 162, 162, 162, 162, 162, 162, 163, 163, 163, 163, 164];
const PE = [20, 20, 23, 23, 24, 24, 24, 25, 25, 25, 25, 27, 27, 27, 28, 28, 28, 29, 29, 29, 29, 30, 30, 31, 31, 31, 32, 32, 32, 32, 33, 33, 33, 33, 34, 34, 35, 35, 35, 36, 36, 36, 37, 37, 37, 37, 37, 38, 38, 38, 38, 39, 39, 40, 40, 40, 41, 41, 41, 41, 42, 42, 43, 43, 44, 44, 44, 44, 45, 45, 45, 45, 45, 46, 46, 46, 47, 47, 47, 47, 48, 48, 48, 48, 49, 49, 49, 50, 50, 51, 52, 52, 52, 53, 53, 53, 54, 54, 54, 55, 55, 56, 56, 57, 57, 57, 57, 58, 58, 59, 59, 59, 60, 60, 60, 60, 61, 61, 61, 61, 61, 62, 63, 64, 64, 64, 64, 64, 65, 65, 65, 65, 66, 66, 67, 67, 67, 67, 67, 67, 68, 69, 69, 70, 70, 70, 71, 71, 72, 72, 72, 72, 72, 73, 73, 73, 73, 75, 75, 75, 74, 74, 74, 74, 74, 76, 76, 76, 76, 77, 77, 77, 77, 78, 78, 78, 78, 78, 79, 79, 79, 80, 80, 81, 81, 81, 82, 82, 82, 83, 83, 83, 84, 84, 84, 85, 85, 85, 86, 86, 87, 87, 87, 87, 87, 88, 88, 88, 89, 89, 89, 89, 89, 90, 90, 90, 91, 92, 92, 92, 93, 93, 93, 93, 94, 94, 94, 94, 95, 96, 96, 96, 96, 97, 97, 98, 98, 99, 99, 99, 100, 100, 100, 101, 101, 101, 101, 101, 101, 102, 102, 102, 102, 103, 103, 103, 103, 103, 104, 104, 104, 104, 105, 105, 106, 106, 106, 106, 107, 107, 107, 107, 108, 108, 109, 109, 109, 109, 110, 110, 110, 110, 111, 111, 111, 112, 112, 113, 113, 113, 113, 114, 114, 114, 115, 115, 115, 115, 116, 116, 117, 117, 117, 118, 118, 118, 118, 119, 119, 119, 119, 120, 120, 121, 121, 121, 121, 122, 122, 122, 122, 123, 123, 123, 124, 124, 124, 124, 125, 125, 126, 126, 126, 127, 127, 128, 128, 128, 128, 129, 129, 129, 130, 130, 130, 131, 131, 131, 132, 132, 132, 132, 132, 133, 133, 133, 134, 134, 134, 135, 135, 135, 135, 136, 136, 137, 137, 137, 138, 138, 138, 139, 139, 139, 139, 140, 140, 140, 140, 140, 141, 141, 142, 142, 142, 143, 143, 143, 143, 144, 144, 144, 145, 145, 145, 145, 146, 146, 146, 147, 147, 147, 148, 148, 148, 148, 149, 149, 149, 149, 150, 150, 151, 151, 151, 151, 151, 151, 152, 152, 152, 152, 153, 153, 154, 154, 154, 154, 155, 155, 155, 155, 156, 156, 156, 157, 157, 157, 157, 158, 158, 158, 159, 159, 159, 159, 160, 161, 161, 162, 162, 162, 162, 162, 162, 163, 163, 163, 163, 164, 165];
def(1, ch('A wounded Dwarf on the ground, holding out a sharp shaft.', ['Show him you mean no harm', 93], ['Try to talk to him', 364], ['Bring your foot down heavily on his neck', 185]));
def(2, ch('The three Hobbits each carried a small pouch of Gold Pieces.', ['Take the 12 Gold Pieces', [gold(12)]], ['Leave the coins']), restore(['st']), lk(1, 'your victory'), ch('You must leave the chamber.', ['Continue east along the passage opposite the one you came in by', 153], ['Go back to the junction and take the northerly passageway', 311]));
def(3, ch('What will your gesture be?', ['The sign of a cross', 387], ['The sign of a circle', 22], ['Make no gesture', 437]));
def(4, fight(foe('Gluevines', 10, 13), {win:36}));
def(5, to(366));
def(6, ch('A large black circle on the floor at the bend; was that a footstep behind you?', ['Investigate the shape on the floor', 445], ['Walk round the circle', 30]));
def(7, ch('The human in dirty robes rants at you.', ['Ignore him and feast on the Blood Orcs', 420], ['Slay him quickly to stop his noise', 25], ['Leave the room', 138], ['You can understand his coded words: turn to reference two hundred', 200, 'f:code']));
def(8, to(414));
def(9, st(-6, 'the wave of pain'), to(79));
def(11, DEAD);
def(12, fight(foe('Woodcutter', 8, 9), {win:17}));
def(13, ch('The adventurers lie dead.', ['Feast on the bodies', 223], ['Search the bodies', 187], ['Poke through the sack the first adventurer laid aside', 147]));
def(14, st(-3, 'an arrow in your stomach'), DEAD);
def(15, ch('A workroom with two tall wooden boxes and a hole in the wall.', ['Look inside the boxes', 217], ['Investigate the hole in the wall', 319], ['Ignore what you see', 436]));
def(16, to(74));
def(17, ch('A foul river runs through the valley; the only path follows its banks.', ['Follow the river upstream', 427], ['Follow it downstream', 423], ['Leave the path and go through the undergrowth', 57]));
def(18, to(315));
def(19, st(-1, 'your freezing feet'), to(84));
def(20, to(279));
def(21, to(109));
def(22, st(-4, 'the blow to your head'), to(98));
def(23, drop(I.rope), note('The rope is snatched back into the reeds: it is gone.'), ch('Which way on?', ['Follow the trail to the north', 267], ['Make your way to the north-east', 114]));
def(24, to(332));
def(25, ch('The human lies dead.', ['Feast on the bodies', 289], ['Leave the room', 138]));
def(26, st(2, 'the refreshing pond'), flag('silver', 1), note('A silvery coat covers your scales: +1 Skill while it lasts. Bathing in clear water washes it off.'), to(52));
def(27, to(348));
def(28, iff('has:' + I.club, [fn('club')], [note('You have no crystal club, so there is no number to add.'), to(152)]));
def(29, ch('A huge figure rises from its seat in the shadows.', ['Run from the room', 113], ['Face it defiantly', 143]));
def(30, DEAD);
def(31, fight(foe('Quimmel Bone', 8, 7), {win:359}));
def(32, ch('The village shop: Provisions, if you can pay.', ['Spend 1 Gold Piece', [{t:'pay', n:1}, to(131)], 'gold>=1'], ['Spend 2 Gold Pieces', [{t:'pay', n:2}, to(146)], 'gold>=2'], ['Try to steal some', 410], ['Leave and head west out of the village', 274]));
def(33, ch('A junction.', ['Take the passageway north', 311], ['Continue east', 390]));
def(34, st(-2, 'the knife grazes your shadow\'s chest'), st(-3, 'the knife in your shadow\'s back'), ch('What now?', ['Escape by leaving the room', 242], ['Stop your attack and try to make peace', 135]));
def(36, DEAD);
def(37, ch('A junction.', ['Walk north', 443], ['Go east', 50]));
def(38, ch('The guard wants your pendant as a bond.', ['Give him the pendant', [drop(I.pendant), to(442)], 'has:' + I.pendant], ['Attack him', 73]));
def(40, ch('A hidden room behind the rock-face.', ['Venture inside', 296], ['Ignore it and leave the area', 279]));
def(41, ch('A junction at the top of the stairs.', ['Head north', 136], ['Head east', 156]));
def(42, fight([foe('First Hobbit', 6, 6), foe('Second Hobbit', 5, 6), foe('Third Hobbit', 6, 7)], {mode:'all', win:2}));
def(43, end('fail', 'You become a guard on the Galleykeep. Your adventure ends here.'));
def(44, ch('You ignore the witches.', ['Return to the stones and investigate them', 198], ['Continue past the stones into the wood', 261], ['Investigate the building you are in', 253]));
def(45, to(134));
def(47, DEAD);
def(49, luck([to(457)], [to(60)], 'Test your Luck: you slip on the bridge'));
def(50, hasq('Are you wearing a pair of yellow metal bracelets?', I.bracelets, 202, 339));
def(51, fight(foe('Strongarm', 7, 8), {win:320}));
def(52, ch('A Hobbit hangs half-dead at the fork.', ['Cut him down and make a meal of him', 206], ['Cut him down, listen, and let him go', 70]));
def(53, to(68));
def(54, st(-4, 'the club on your forehead'), to(98));
def(56, flag('elvenDust', 1), note('You are showered with Elven Dust.'), to(405));
def(57, to(175));
def(58, to(414));
def(59, to(302));
def(60, DEAD);
def(35, DEAD);
def(55, flag('grog', 1), ch('Grog says Rosina will help: go west.', ['Follow his advice and go west', 177], ['Go east instead', 203], ['Continue north', 130]));
def(61, ch('A torch-lit room; the only way out is back. A pile of black cloth lies by a wall.', ['Investigate the room further', 334], ['Leave', 444]));
def(62, flag('msg29', 1), item(I.msg), note('If you meet Legionnaire twenty-nine, you may pass on the message by adding 29 to the section you are on.'), to(298));
def(63, st(-2, 'an arrow'), st(-2, 'another arrow'), ch('You may Test your Luck before your instincts decide.', ['Test your Luck', [luck([ch('Lucky: choose for yourself.', ['Advance on the Dark Elf', 14], ['Retreat', 260])], [roll(1, 'Unlucky: your instincts decide. Roll one die.', [1, 4, 14], [5, 6, 260])], 'Test your Luck: do you keep control?')]], ['Let your instincts decide', [roll(1, 'Roll one die: 1-4 rage carries you on, 5-6 fear makes you retreat', [1, 4, 14], [5, 6, 260])]]));
def(64, st(-2, 'teeth in your neck'), fight(foe('Blood Orc', 7, 5), {win:207}));
def(65, ch('A fork in the dark tunnel.', ['Follow the tracks to the left', 182], ['Enter the tunnel on the right', 424]));
def(66, to(161));
def(67, ch('Zombies close in; the tomb slides aside to show a staircase.', ['See where the staircase leads', 454], ['Take your chance with the Zombies', 321]));
def(68, DEAD);
def(69, ch('One drawer of the desk is locked.', ['Ring the bell', 236], ['Examine the specimen jars', 97]));
def(70, restore(['st']), note('You could not fight your instinct: you eat the Hobbit.'), ch('Which way?', ['Take the fork to the right', 183], ['Take the path to the left', 351]));
def(71, DEAD);
def(72, roll(1, 'Roll one die: do you risk the door?', [1, 1, 419], [2, 6, 170]));
def(73, to(98));
def(74, end('fail', 'You give Marr the knapsack and take command of his forces. Your adventure ends here.'));
def(75, ch('A junction.', ['Go east', 326], ['Go west', 353]));
def(76, to(434));
def(77, ch('Two caves and a pile of bones across the cavern.', ['Head for the caves to attack', 88], ['Cross the cavern and see what happens', 430]));
def(78, end('fail', 'You are taken as a slave for the mines. Your adventure ends here.'));
def(79, ch('A junction with a pile of small bones.', ['Head west', 142], ['Head south', 273]));
def(80, DEAD);
def(81, ch('A dark area ahead.', ['Go back', 279], ['Investigate the area', 20]));
def(82, restore(['st']), {t:'sk', n:2, init:true, why:'training at the Testing Grounds'}, restore(['sk']), fight(foe('Thugruff', 11, 14), {downAt:4, win:305, note:'Reduce him to Stamina 4 and the fight is won.'}));
def(83, DEAD);
def(84, ch('A closed door with a flashing light behind it.', ['Smash the door', 268], ['Return and head north through the dark slime', 232]));
def(85, to(405));
def(86, roll(1, 'Roll one die: which of the two do you turn on?', [1, 4, 48], [5, 6, 292]));
def(87, to(244));
def(88, st(-2, 'the bite'), fight(foe('Devourer', 10, 8), {win:41}));
def(89, to(382));
def(90, ch('Darramouss reads from his book.', ['Grab him by his neck', 402], ['Wait to see what happens', 286], ['Escape down the secret passage in the west wall', 384]));
def(91, ch('3 Gold Pieces lie by the body.', ['Take them', [gold(3)]], ['Leave them']), ch('Take the creature to eat later?', ['Take it', [item(I.carcass)]], ['Leave it']), to(107));
def(92, fn('plants', {base:92, none:222}));
def(93, st(-2, 'the Dwarf\'s sword'), st(-1, 'another weak blow'), ch('The Dwarf is dead.', ['Leave the area', 248], ['Hide the body', 218], ['Examine the body', 399]));
def(94, DEAD);
def(95, ch('The village of Coven.', ['Get provisions', 32], ['Visit the medicine-man', 211], ['Leave Coven along a street leading west', 274]));
def(96, ch('A crossroads before Windward Plain.', ['Continue west', 177], ['Turn north', 130], ['Turn south', 330]));
def(97, ch('Quimmel Bone, the physician, sits at the desk.', ['Spring over to attack him', 31], ['Pretend you have an ailment for him to treat', 297]));
def(98, fight(foe('Guard', 9, 10), {win:349}));
def(99, DEAD);
def(100, ch('The Rock Demon steps towards you.', ['Battle the Demon', 327], ['Escape by the door in the east wall', 365], ['Escape by the door in the south wall, where you came in', 450]));
def(101, roll(1, 'Roll one die: flesh is vanishing from the bodies.', [1, 3, 234], [4, 6, 168]));
def(102, to(434));
def(103, ch('The Elf challenges you.', ['Fight the Elf', [fight(foe('Elf', 7, 6), {win:27})]], ['Do not fight him', 243]));
def(104, ch('A voice calls from one of the arches.', ['Enter the arch and talk to the owner of the voice', 323], ['Leave', 405]));
def(105, DEAD);
def(106, item(I.plant49), note('If asked to present this plant later, remember the number forty-nine.'), to(18));
def(107, ch('A crossroads.', ['Turn west', 177], ['Turn east', 203], ['Continue north', 130]));
def(108, DEAD);
def(109, DEAD);
def(110, item(I.club), note('To use the crystal club in a battle, the book sends you to 333 and back. Its number is 333.'), to(257));
def(111, ch('Quimmel Bone\'s room.', ['Examine the desk', 69], ['Ring the bell on the desk', 236], ['Examine the specimen jars', 97]));
def(112, ch('You cannot use a key.', ['Try battering the door down', 128], ['Give up: your journey ends here', [end('fail', 'You cannot get through the door. Your journey ends here.')]]));
def(113, to(143));
def(114, to(315));
def(115, ch('You may feed on the adventurers.', ['Feed on them', [st(4, 'feeding on the adventurers')]], ['Leave them']), luck([to(166)], [to(71)], 'Test your Luck: the narrow stairs above the river'));
def(116, to(144));
def(117, to(414));
def(118, ch('Thugruff offers food.', ['Eat', 216], ['Mingle with the others', 157]));
def(119, to(222));
def(120, to(388));
def(121, to(199));
def(122, ch('Snorts behind the doors.', ['Try the door in the north wall', 154], ['Charge the door in the east wall', 263]));
def(123, ch('The witches want Sculliweed root.', ['Take up their quest', 324], ['Choose another destiny', 44]));
def(124, to(216));
def(125, iff('!f:rosinaGold', [flag('rosinaGold', 1), gold(2, 'Grog gives you 2 Gold Pieces')], [note('Grog has already given you the 2 Gold Pieces.')]), to(177));
def(126, ch('A low tunnel through the undergrowth.', ['Crawl along the path', 343], ['Leave the path and go through the wood', 57]));
def(127, fn('rollSkill', {ge:238, lt:5, q:'Roll two dice against your Skill: how do you approach the Ophidiotaur?'}));
def(128, iff('has:' + I.shield, [note('Your shield spares you the 1 Stamina.')], [st(-1, 'your arm')]), ch('The door does not budge.', ['Keep trying', 150], ['Look for a key', 112]));
def(129, ch('A motionless figure on a chair, and a pile of bones.', ['Investigate the figure on the chair', 452], ['Search through the pile of bones', 64], ['Turn round and leave the room', 347]));
def(130, iff('f:ale', [unflag('ale'), note('The ++ beside Dree on the signpost: the ale has worn off, and your Skill is back.')], []), st(4, 'a night\'s rest'), ch('A signpost.', ['Follow the trail north-west to Coven', 190], ['Follow the trail north-east to Bu Fon Fen', 134]));
def(131, st(4, 'a meal of provisions'), to(374));
def(132, hasq('Do you have a length of rope?', I.rope, 23, 83));
def(133, iff('f:elvenDust', [to(417)], [to(16)]));
def(134, ch('An old crone beckons to you in Dree.', ['Stop to see what she wants', 210], ['Continue towards the market', 35]));
def(135, DEAD);
def(136, ch('A junction.', ['Continue east', 373], ['Turn north', 404]));
def(137, ch('A junction.', ['Continue north', 144], ['Turn east', 204]));
def(138, to(15));
def(139, ch('Ruins with a coat of arms: a mailed fist and a morning star.', ['Search through the ruins', 400], ['Continue along the path', 126]));
def(140, drop(I.blessing), note('Darramouss is dead.'), ch('Two secret passageways.', ['Head west', 79], ['Head north', 184]));
def(141, iff('f:eye', [unflag('eye'), sk(1, 'daylight: your bruised eye opens again')], []), drop(I.weed), item(I.truth), note('The Ring of Truth: when you reveal it to someone who may be lying, deduct 50 from the section you are on.'), {t:'restore', a:['lk']}, {t:'restore', a:['st']}, to(423));
def(142, luck([to(221)], [to(193)], 'Test your Luck: crossing the narrow bridge of rock'));
def(143, fight(foe('Master of Hellfire', 14, 14), {downAt:2, win:266, note:'Reduce it to Stamina 2 or less and the fight is won.'}));
def(144, ch('A wide cavern with glowing holes and a shimmering pool.', ['Pass through as quickly as possible', 239], ['Investigate the light from the holes', 24], ['Look at the pool of shimmering liquid', 180]));
def(145, fight(foe('Toadman', 9, 9), {win:287}));
def(146, st(4, 'a meal of provisions'), item(I.nuts, I.nuts, I.nuts), note('Each bag of Abundance Nuts restores 4 Stamina; eat one at any time except in a battle.'), to(374));
def(147, flag('tongues', 1), note('The Vapour of Tongues: you now understand most languages, and section 283 holds the secret of the code.'), to(283));
def(148, roll(1, 'Roll one die: smash the door or go back?', [1, 2, 419], [3, 6, 72]));
def(149, st(-3, 'the fall'), to(257));
def(150, iff('has:' + I.shield, [note('Your shield spares you the 1 Stamina.')], [st(-1, 'your hands')]), ch('The door holds.', ['Keep trying to break it down', 398], ['Search for the key', 112]));
def(151, fight(foe('Rosina of Dree', 8, 7), {win:264}));
def(152, to(302));
def(153, ch('Dark blue slime underfoot; a dry passage leads east.', ['Keep heading north', 232], ['Step out of the slime and head east', 84]));
def(154, ch('The door is locked and heavy.', ['Try breaking it', 396], ['Try the door in the east wall', 263]));
def(155, flag('v155', 1), st(-1, 'the burns'), ch('A face in the orb glares at you.', ['Wait to see what it does', 428], ['Take the other branch of this passage', 81], ['Return to the crossroads and go west', 213], ['Return to the crossroads and go east', 50]));
def(156, ch('The glowstones all go out at the crossroads.', ['North', 354], ['South', 212], ['Straight on', 310]));
def(157, ch('The legionnaires in the courtyard.', ['Mix with the Orcs and Rhino-Men in the corner', 377], ['Mix with the Goblins and Elves in the centre', 284]));
def(158, ch('Nimbicus the Weather Mage.', ['Leave the room', 459], ['Search his room', 303], ['Attack him', 254]));
def(159, to(138));
def(160, luck([to(292)], [to(48)], 'Test your Luck: which of the two do you turn on?'));
def(161, ch('A round room with three doors and six dark arches.', ['Leave through one of the doors', 405], ['Stay to investigate the room', 104]));
def(162, st(-2, 'the injury'), iff('f:eye', [unflag('eye'), sk(1, 'daylight: your bruised eye opens again')], []), to(244));
def(163, hasq('Do you have a length of rope?', I.rope, 23, 83));
def(164, ch('Voices behind a door.', ['Creep slowly into the room', 276], ['Charge in with claws drawn', 66]));
def(165, roll(1, 'Roll one die: which cave?', [1, 3, 408], [4, 6, 344]));
def(166, ch('Two openings in the rock-face.', ['Continue north', 358], ['Turn west', 77]));
def(167, to(414));
def(168, st(-2, 'sharp teeth clamp on your foot'), to(447));
def(169, to(73));
def(170, fight(foe('Clawbeast', 9, 14), {win:389}));
def(171, ch('A dead end. Back to the crossroads.', ['Take the passage north', 354], ['Take the passage south', 212]));
def(172, ch('A stout wooden door.', ['Force the door open', 15], ['Return to the main passage and follow it west', 149]));
def(173, to(222));
def(174, to(366));
def(175, DEAD);
def(176, ch('The pond.', ['Simply rest by the pond', 453], ['Drink from it', 391], ['Bathe in it', 26]));
def(177, ch('A hut on a hillock, and caves in the rock-face.', ['Enter the hut by the front door', 252], ['Try one of the caves', 340]));
def(178, fight(foe('Quimmel Bone', 8, 7), {win:407}));
def(179, DEAD);
def(180, to(332));
def(181, item(I.plant81), note('If asked to present this plant later, remember the number eighty-one.'), to(18));
def(182, ch('Slaves dig the rock under the whips of guards.', ['Creep through the chamber out of sight', 78], ['Step behind one of the trucks', 94]));
def(183, ch('A dead, knotted tree that was not there before.', ['Go back to investigate the tree', 76], ['Quicken your pace away from it', 102]));
def(184, ch('A scarred guard opens the door.', ['Nod: Darramouss has let you leave', 3], ['Play stupid', 169], ['Grab him and do battle', 73]));
def(185, ch('The Dwarf is dead.', ['Examine the body', 399], ['Hide the body down the passageway behind you', 218], ['Quickly leave the area', 248]));
def(186, restore(['st']), to(63));
def(187, to(403));
def(188, fn('uncurse'), note('The medicine-man\'s smoke lifts any curse on you.'), to(374));
def(189, luck([to(341)], [to(376)], 'Test your Luck: can you find the hidden trap?'));
def(190, ch('Tall bulrushes ahead.', ['Continue into the rushes', 307], ['Go back and take the north-east trail', 134]));
def(191, ch('Are you hungry?', ['Yes: try to catch some food', 368], ['No', 229]));
def(192, iff('f:code', [note('You can translate the parchment: a biography of Zharradan Marr, page ninety-three. If you believe you have found the way into Marr\'s netherworld, deduct the page number from the section you are on.'), flag('bio', 1), restore(['lk'])], [note('The writing makes no sense to you.')]), ch('You leave the room.', ['Through the door in the east wall', 365], ['Through the door in the south wall', 450]));
def(193, fn('rollSkill', {ge:'dead', lt:221, q:'Roll two dice against your Skill: do you keep your footing?', deadWhy:'You plunge head first into the Bilgewater.'}));
def(194, DEAD);
def(195, ch('The medicine-man is blind and cannot help.', ['Leave him and the village', 374], ['Put him out of his misery', 456]));
def(196, end('fail', 'You are the old crone\'s slave in Dree for the rest of your days.'));
def(197, item(I.shield), note('The shield: +1 Skill while you use it, and when breaking down a door you may ignore a loss of 1 Stamina.'), to(257));
def(198, ch('You stand on the necromancer\'s grave.', ['Wait to see if his threat is idle', 411], ['Turn and find somewhere to hide', 67]));
def(199, ch('Marr wants Grog\'s knapsack.', ['Give him the box', 74], ['Refuse', 133]));
def(200, lk(2, 'the information'), item(I.blessing), ch('Hannicus asks for the ring back.', ['Give it to him', [drop(I.blessing), to(159)]], ['Keep it', 360]));
def(201, to(49));
def(202, note('Striking the bracelets together quiets the furnace.'), ch('A familiar crossroads.', ['Turn right', 443], ['Continue westwards', 213]));
def(203, st(-1, 'the wasted journey'), ch('Back at the crossroads.', ['Turn north', 130], ['Continue west', 177]));
def(204, ch('A locked door with a heavy ball above a metal plate.', ['Strike the plate with the ball', 435], ['Return to the junction and go north', 144]));
def(205, fight(foe('Hobbit', 5, 6), {win:160, winBy:{rounds:3, late:86}, note:'Kill it within three Attack Rounds and you turn to 160; if it takes longer, 86.'}));
def(206, restore(['st']), ch('Which way at the fork?', ['Go left', 351], ['Go right', 183]));
def(207, item(I.robe), flag('robe', 1), st(4, 'the Blood Orc'), ch('A terrible hunger grips you; the door will not open.', ['Suck the Orc\'s bones clean', 109], ['Try to take off the red robe', 21]));
def(208, ch('A narrow, slippery bridge over the river.', ['Risk crossing the bridge', 265], ['Turn back and take the easterly passage', 122]));
def(209, ch('You may feast before you go.', ['Eat the Manic Beast', 231], ['Eat the human', 249], ['Ignore the food and leave', 293]));
def(210, ch('The old hag needs help with her rain-barrel.', ['Help her', 224], ['Do not', 35]));
def(211, ch('The medicine-man waves you to a chair.', ['Wait as he wishes', 316], ['Refuse to wait', 195]));
def(212, ch('A dead end.', ['Search the walls for a way through', 245], ['Return and take the north passage', 354], ['Return and take the easterly passage', 310]));
def(213, ch('A dead end. Back to the crossroads.', ['Continue north', 443], ['Go east', 50]));
def(214, DEAD);
def(215, to(267));
def(216, st(5, 'the broth'), ch('Thugruff offers weapon training.', ['Take up his offer', 271], ['Make plans to leave the Testing Grounds', 455]));
def(217, flag('curse', 1), {t:'sk', n:-2, init:true, both:false, why:'the curse'}, {t:'st', n:-5, init:true, both:false, why:'the curse'}, note('You are cursed until someone removes it: Initial Skill -2, Initial Stamina -5.'), to(436));
def(218, to(399));
def(219, ch('The path ahead splits.', ['North, then east', 272], ['North, then west', 139], ['Ignore the path and go through the undergrowth', 189]));
def(220, ch('Glittering lights beyond the rubble.', ['Climb through to investigate', 56], ['Leave this alcove and try another', 85]));
def(221, ch('Across the bridge: a stout door, or rough steps down the chasm wall.', ['Force your way through the door', 425], ['Investigate the steps down to the hole', 313]));
def(222, iff('f:eye', [unflag('eye'), sk(1, 'daylight: your bruised eye opens again')], []), st(4, 'the night\'s rest'), to(134));
def(223, st(4, 'the meal'), to(403));
def(224, ch('Which reward?', ['The Potion of Healing', 196], ['The Potion of Fortune', 294]));
def(225, to(302));
def(226, ch('The undead slink back into their graves.', ['Take the path east into the wood', 261], ['Look around the rest of the graveyard', 67]));
def(227, to(142));
def(228, DEAD);
def(229, fight(foe('Eleven', 7, 9), {downAt:2, lowSt:2, lowTo:[unflag('e11'), to(352)], win:[flag('e11', 1), to(352)], note:'When either of you is down to Stamina 2, the bout is over.'}));
def(230, st(2, 'the meal'), to(165));
def(231, st(4, 'the Manic Beast'), to(293));
def(232, ch('Heavy breathing and snorts behind a door.', ['Charge the door', 263], ['Go back and take the easterly way', 19]));
def(233, ch('Your pendant opens a secret passage.', ['Step through and explore', 369], ['Return to the crossroads and go north', 443], ['Return to the crossroads and go east', 50]));
def(234, to(447));
def(235, unflag('grog'), item(I.box), ch('Grog\'s vial of Potion of Fortune.', ['Drink it', [{t:'restore', a:['lk']}]], ['Leave it']), to(92));
def(236, ch('Quimmel Bone, the physician, sits at the desk.', ['Spring over to attack him', 31], ['Show him you have an ailment to treat', 297]));
def(237, flag('pendant2', 1), note('The pendant is a talisman. At a section that begins "You find yourself...", you may add 20 to look for a secret door, and gain 1 Luck when you find one.'), lk(1, 'finding the secret door'), ch('A secret door has opened.', ['Enter the secret door', 458], ['Go back to 257 and continue on your way', 257]));
def(238, fight(foe('Ophidiotaur', 9, 8), {win:416, postRound:'sting', note:'Each time it rolls a double, its tail stings you for 2 Stamina, win or lose, unless you Test your Luck and are Lucky.'}));
def(239, to(298));
def(240, st(-2, 'the bite'), fight(foe('Carrion Bug', 7, 6), {win:227}));
def(241, fight([foe('First Blood Orc', 7, 7), foe('Second Blood Orc', 8, 7)], {mode:'all', win:7}));
def(242, st(-3, 'the knife in your back'), to(309));
def(243, flag('fortShame', 1), note('Your cowardice costs you 1 Skill for as long as you stay in the fort.'), to(348));
def(244, ch('A signpost: Bilgewater to the south, the Testing Grounds to the east.', ['North', 191], ['South', 57], ['East', 12]));
def(245, ch('Nothing. Back to the crossroads.', ['Head north', 354], ['Head east', 310]));
def(246, to(302));
def(247, st(-2, 'the pain'), ch('The head has returned.', ['Leave through the secret passage', 79], ['Attack one of the other heads', 9]));
def(248, to(399));
def(249, ch('A pouch with 2 Gold Pieces.', ['Take them', [gold(2)]], ['Leave them']), st(4, 'the meal'), ch('Two glass flasks of coloured liquid.', ['Drink the green liquid', 318], ['Drink the blue liquid', 350], ['Drink neither', 293]));
def(250, item(I.sack), note('With the sack you may ignore any instruction that lets you take only one item.'), to(394));
def(251, fight(foe('Half-Orc', 6, 6), {win:367}));
def(252, ch('Rosina will read your fortune for 2 Gold Pieces.', ['Pay her', [{t:'pay', n:2}, to('11b')], 'gold>=2'], ['Fight the woman', 151], ['Leave', 386]));
def(253, ch('Nothing of interest in the building.', ['Return to the stones', 198], ['Head past them into the wood', 261]));
def(254, ch('The Weather Mage\'s eyes shine white.', ['Continue your attack', 47], ['Quickly leave the room', 459]));
def(255, ch('Grog leads you round the edge of the clearing. Which trail did you choose?', ['The trail to the north', 267], ['The trail to the north-east', 114]));
def(256, fight(foe('Chaos Warrior', 8, 7), {win:39}));
def(257, ch('A junction lit by a glowstone.', ['Turn east', 61], ['Turn west', 309]));
def(258, fight([foe('Warrior', 8, 9), foe('Fighter in Leather Armor', 7, 8)], {mode:'seq', win:13}));
def(259, item(I.bracelets), lk(1, 'your find'), to(115));
def(260, DEAD);
def(261, ch('Into the wood.', ['Rest by one of the trees', 362], ['Keep going', 162]));
def(262, to(49));
def(263, iff('has:' + I.shield, [note('Your shield\'s spike saves you the 1 Stamina for the door.')], [st(-1, 'charging the door')]), fight(foe('Manic Beast', 7, 8), {win:209, postRound:'manic', note:'Each time you wound it, it adds 2 to its next Attack Strength roll; the bonus stays while you keep wounding it.'}));
def(264, to(386));
def(265, luck([to(418)], [to(60)], 'Test your Luck: your foot slips on the bridge'));
def(266, ch('The figure lies in a dark heap.', ['Investigate the body', 194], ['Search the room', 105]));
def(267, ch('Bulbous eyes in the reeds; plants by the river.', ['Follow the creature', 53], ['Investigate the plants by the river', 380], ['Leave as quickly as possible', 18]));
def(268, ch('A dark room; the light around the doors is fading.', ['Step over to the north door before the light fades', 285], ['Investigate the clicking sounds', 383]));
def(269, to(414));
def(270, fn('stones', {n:6}), st(3, 'your meal'), ch('The peasants keep up their stones.', ['Leave the field', 87], ['Punish the peasants first', 421]));
def(271, {t:'sk', n:1, why:'Thugruff\'s axe lesson'}, ch('What are your plans at the Testing Grounds?', ['Keep training until you are chosen for the Galleykeep', 43], ['Plot the right moment to attack Thugruff', 82]));
def(272, ch('A clearing with a pond.', ['Rest by the pond and perhaps drink', 176], ['Pass by and continue along the path', 52]));
def(273, ch('Large bones; the passage turns east.', ['Follow it', 356], ['Go back', 227]));
def(274, ch('A Half-Orc and a human fight in the street.', ['Help the Half-Orc', 291], ['Help the human', 251], ['Leave them to it and go on', 107]));
def(275, fight(foe('Chaos Warrior', 9, 8), {win:256}));
def(276, to(161));
def(277, {t:'sk', n:-1, why:'a bruised eye'}, flag('eye', 1), note('You may get the Skill point back if you reach daylight.'), to(101));
def(278, DEAD);
def(279, ch('Back towards the crossroads.', ['Stop to examine the orb', 155, '!f:v155'], ['Take the passage west', 213], ['Take the passage east', 50]));
def(280, ch('Footsteps and clanking metal ahead.', ['Return to the junction and head north', 371], ['Continue on', 342]));
def(281, ch('Which interests you most?', ['The dull metal pendant', 306], ['The two wrist bracelets', 259], ['The pouch of discs', 412]));
def(282, ch('A rope in the dark dead end. You may Test your Luck before your instincts decide.', ['Test your Luck', [luck([ch('Lucky: choose.', ['Pull the rope', 99], ['Ignore it and go back past the Clawbeast\'s cave', 372])], [roll(1, 'Unlucky: roll one die.', [1, 3, 99], [4, 6, 372])], 'Test your Luck: do you keep control?')]], ['Let your instincts decide', [roll(1, 'Roll one die: 1-3 you pull the rope, 4-6 you go back', [1, 3, 99], [4, 6, 372])]]));
def(283, flag('code', 1), lk(1, 'the secret of the code'), note('Section 283 holds the secret of the code; you may come back to it to translate.'), to(137));
def(284, ch('Two Goblins and two Elves pass something shiny between them.', ['Force your way into their group', 103], ['Leave them alone', 348]));
def(285, ch('A shimmering dark circle at the bend.', ['Investigate it', 445], ['Skirt the dark circle', 164]));
def(286, DEAD);
def(287, iff('f:grog', [ch('More Toadmen hop out of the reeds. But Grog is with you, and this section ends in 7.', ['Deduct 52 and read section 235 with this one', 235])], [DEAD]));
def(288, to(42));
def(289, st(4, 'the meal'), to(138));
def(290, flag('pendant2', 1), note('The talisman: at a section that begins "You find yourself...", you may add 20 to look for a secret door.'), ch('A secret doorway has opened.', ['Go through it', 331], ['Return to the crossroads and go north', 354], ['Return to the crossroads and go south', 212]));
def(291, fight(foe('Villager', 7, 8), {win:438}));
def(292, st(-2, 'the sword in your back'), fight(foe('Armored Knight', 8, 9), {win:446}));
def(293, ch('Voices behind the door.', ['Creep slowly into the room', 276], ['Charge in with claws drawn', 66]));
def(294, end('fail', 'You are the old crone\'s slave in Dree for the rest of your days.'));
def(295, ch('The white-haired Elf lies beaten. Are you hungry?', ['Eat him', [st(3, 'a meagre meal')]], ['Leave him']), to(414));
def(296, DEAD);
def(297, ch('Quimmel Bone insists you drink his potion.', ['Drink it', 228], ['Refuse and attack him', 31]));
def(298, ch('A T-junction.', ['Turn east', 373], ['Turn west', 401]));
def(299, st(2, 'your rest'), ch('Which way?', ['West', 96], ['North', 433]));
def(300, ch('Trapped behind the portcullis, you come to a crossroads.', ['Continue north', 443], ['Try the passage east', 50], ['Try the passage west', 213]));
def(301, ch('A Chubbley tree. You may Test your Luck to shake down a fruit.', ['Test your Luck', [luck([st(4, 'a Chubbley fruit')], [note('No fruit falls.')], 'Test your Luck: shake the Chubbley tree')]], ['Leave it']), to(45));
def(302, DEAD);
def(303, ch('The Weather Mage\'s eyes shine white.', ['Make a hasty exit', 459], ['Wait to see what he does', 47]));
def(304, ch('Peasants throw stones at you.', ['Quicken your pace across the field', 87], ['Turn on them', 421], ['Settle down in the field and eat some crops', 270]));
def(305, DEAD);
def(306, item(I.pendant), flag('pendant', 1), note('The pendant has a secret: at a section that begins "You cannot see a thing...", you may deduct 20 from the section number.'), lk(1, 'your find'), to(115));
def(307, ch('Two ways on from the clearing.', ['North', 132], ['North-east', 163]));
def(308, to(205));
def(309, ch('A junction.', ['Go west', 280], ['Go north', 371]));
def(310, ch('A dead end in the dark.', ['Search the dead end for a way on', 171], ['Return to the crossroads and go north', 354], ['Return to the crossroads and go south', 212]));
def(311, ch('The remains of a small furry creature.', ['Feed on it', 363], ['Ignore it and continue', 75]));
def(312, ch('Five doors from the round hallway. Which symbol?', ['The jug of water', 346], ['The fire', 29], ['The crown', 129], ['The snowflake', 158], ['The crossed swords', 111], ['None of these', 302]));
def(313, luck([to(65)], [to(338)], 'Test your Luck: climbing down the rough steps'));
def(314, to(298));
def(315, ch('A Toadman wants you to back into the centre of the clearing.', ['Back into the centre as he wishes', 68], ['Fight the creature', 145]));
def(316, ch('What do you want from the medicine-man?', ['Healing balm', 426], ['Remove a curse', 188], ['Neither: leave and head out of the village', 374]));
def(317, DEAD);
def(318, restore(['st']), to(293));
def(319, ch('The hole drops to the river far below.', ['Investigate the boxes', 217], ['Push the boxes into the hole', 322], ['Leave the room', 436]));
def(320, fight([foe('Warrior', 7, 7), foe('Thief', 8, 6)], {mode:'all', win:281}));
def(321, DEAD);
def(322, to(436));
def(323, ch('A figure with a leather flagon at the end of the tunnel.', ['Approach the figure', 439], ['Try another arch', 220]));
def(324, iff('f:eye', [unflag('eye'), sk(1, 'daylight: your bruised eye opens again')], []), st(8, 'the rest and the food'), lk(2, 'the encounter'), ch('Which way?', ['North', 301], ['South', 95], ['East', 304], ['West', 299]));
def(325, item(I.plant27), note('If asked to present this plant later, remember the number twenty-seven.'), to(18));
def(326, ch('A slow creak round the dark corner.', ['Continue round the corner', 441], ['Return to the junction and head west', 353]));
def(327, ch('The Demon was an illusion on a dead mouse.', ['Return to the parchment', 192], ['Leave by the door in the south wall', 450], ['Leave by the door in the east wall', 365]));
def(328, ch('A bottle of green liquid.', ['Take it', [item(I.green)]], ['Leave it']), to(126));
def(329, to(121));
def(330, st(-1, 'a stone'), luck([note('None of their stones hits you.')], [st(-2, 'their stones')], 'Test your Luck: the villagers\' stones'), ch('Back at the crossroads.', ['Turn west', 177], ['Carry on north', 130]));
def(331, to(15));
def(332, fight(foe('Giant Hornet', 6, 7), {win:239, postRound:'hornet', note:'If it rolls a double for its Attack Strength, its sting kills you, unless you roll a double too in that round: then you take 6 Stamina and your death-blow kills it.'}));
def(333, fn('clubUse'));
def(334, st(-2, 'the attack'), st(-2, 'another attack'), ch('The Shadow Stalker attacks your shadow.', ['Fight it', 34], ['Grab for the torches', 379], ['Flee from the area', 242]));
def(335, iff('f:fortShame', [unflag('fortShame'), note('You have left the fort: the Skill point lost to your cowardice comes back.')], []), to(57));
def(336, DEAD);
def(337, note('A coded message on the hide. When you have read it, go back to where you were.'), ret);
def(338, DEAD);
def(339, DEAD);
def(340, ch('Snuffling deeper in the cave.', ['Go further in', 451], ['Leave', 386]));
def(341, fight([foe('First Goblin', 6, 5), foe('Second Goblin', 5, 5)], {mode:'all', win:312}));
def(342, ch('Two humans face you in the passage.', ['Attack', 258], ['Wait to see what they do', 432]));
def(343, ch('Sticky vines wrap round you.', ['Try desperately to break out', 4], ['Relax and wait', 278], ['Drink the bottle of green liquid', 214, 'has:' + I.green]));
def(344, to(205));
def(345, DEAD);
def(346, ch('The captain\'s cabin. Where will you start?', ['The wardrobe', 59], ['The mirror', 422], ['The desk', 246], ['The spiral staircase', 370], ['The brass-trimmed device', 225]));
def(347, ch('The door has no handle and will not open.', ['Examine the figure on the chair', 452], ['Search through the bones in the corner', 64]));
def(348, ch('Thugruff asks if you will stay and train as one of Marr\'s legionnaires.', ['Leave', 455], ['Seriously consider training as a legionnaire', 43]));
def(349, ch('You may feast on the guard, though he is not to your taste.', ['Feast on him', [st(3, 'the guard')]], ['Leave him']), ch('A locked door to a stairway leading up.', ['Look for the key', 112], ['Try to break down the door', 128]));
def(350, flag('fear', 1), note('The Potion of Fear: from your next battle on you can never use the Instant Death rule, unless someone removes the curse.'), to(293));
def(351, ch('An unnaturally dark area to your left.', ['Beat your way through the vegetation towards it', 381], ['Go back to the fork and take the other way', 183]));
def(352, iff('f:e11', [to(118)], [to(431)]));
def(353, iff('f:hellhound', [st(-2, 'nausea from the Hellhound')]), ch('A passage leads north across the bridge.', ['Take this passage north', 172], ['Continue west', 149]));
def(354, ch('A dead end.', ['Grope around the walls for a way on', 179], ['Return to the crossroads and turn east', 310], ['Return to the crossroads and turn south', 212]));
def(355, fight(foe('Stallion', 7, 9), {win:[st(5, 'the horse\'s meat'), to(386)]}));
def(356, fight([foe('First Carrion Bug', 7, 6), foe('Second Carrion Bug', 8, 5), foe('Third Carrion Bug', 7, 5)], {mode:'all', win:375, flee:{to:240, after:3, free:true, label:'Escape (after at least three Attack Rounds)'}}));
def(357, fight(foe('Rhino-Man', 8, 9), {win:[ch('Something from the guardroom.', ['Take the dusty brown sack', 250], ['Take the metal breastplate', 415])]}));
def(358, to(257));
def(359, ch('The physician lies crushed.', ['Head for the door and leave', 178], ['Keep looking round the room', 407]));
def(360, note('If you meet Darramouss: when you are given the option to grab him and do battle, add 50 to the section you are on.'), to(138));
def(361, to(460));
def(362, st(4, 'the rest'), iff('f:eye', [unflag('eye'), sk(1, 'daylight: your bruised eye opens again')], []), to(244));
def(363, flag('hellhound', 1), st(-4, 'the rotten Hellhound'), to(75));
def(364, st(-2, 'the Dwarf\'s sword'), ch('The Dwarf is dead.', ['Hide the body', 218], ['Examine the little creature', 399], ['Leave the area immediately', 248]));
def(365, ch('A crossroads.', ['Turn east', 50], ['Turn west', 213], ['Continue north', 443]));
def(366, ch('Two Brigands beat a white-haired creature.', ['Help him', 429], ['Stay hidden until the Brigands leave', 295]));
def(367, ch('The villagers invite you in to drink a toast.', ['Refuse and leave Coven', 107], ['Accept their invitation', 395]));
def(368, fn('hunt', {max:4, next:229}));
def(369, ch('A secret passage opens in the green light.', ['Leave through the new passage', 79], ['Crush one of the faces', 247], ['You can understand the coded voice: turn to reference ninety', 90, 'f:code']));
def(370, end('fail', 'You are taken prisoner and kept as Marr\'s slave aboard the Galleykeep.'));
def(371, ch('A junction.', ['Continue north', 144], ['Turn east', 204], ['Return to the previous junction and turn west', 280]));
def(372, roll(1, 'Roll one die: a tied-up sack is struggling.', [1, 4, 186], [5, 6, 440]));
def(373, ch('Two doors.', ['The door straight ahead', 15], ['The door to your left', 241]));
def(374, ch('A dead Half-Orc lies face down.', ['Investigate the body', 91], ['Ignore it and continue', 107]));
def(375, st(4, 'the Hobbit'), fight(foe('Carrion Bug', 7, 6), {win:227}));
def(376, luck([to(341)], [to(336)], 'Test your Luck again: the hidden trap'));
def(377, ch('A Rhino-Man boasts he could beat Thugruff.', ['Stay to see what happens', 124], ['Move on', 348]));
def(378, to(42));
def(379, st(-1, 'the knife grazes your shadow\'s leg'), ch('What now?', ['Fight the creature', 34], ['Offer a gesture of peace', 135], ['Flee', 242]));
def(380, ch('Gather a few of one kind of plant.', ['The one with purple flowers', 325], ['The one with a blue stem', 106], ['The one with red leaves', 181], ['Use your sack to gather all three kinds', [item(I.plant27, I.plant49, I.plant81), note('The sack lets you ignore the one-kind limit. Remember the numbers: purple flowers 27, blue stem 49, red leaves 81.'), to(18)], 'has:' + I.sack]));
def(381, to(57));
def(382, lk(2, 'your find'), ch('Two doors.', ['Leave by the door to the west', 51], ['Leave by the door to the east', 33]));
def(383, roll(1, 'Roll one die: blinded, you find a door.', [1, 3, 80], [4, 6, 317]));
def(384, luck([to(79)], [to(286)], 'Test your Luck: reach the doorway before Darramouss'));
def(385, ch('You stay at the Testing Grounds.', ['Work hard to earn a place on the Galleykeep', 43], ['Bide your time to assassinate Thugruff', 82]));
def(386, to(130));
def(387, st(-4, 'the club on your head'), to(98));
def(388, to(57));
def(389, roll(1, 'Roll one die: what next?', [1, 4, 230], [5, 6, 165]));
def(390, ch('Three Hobbits argue in the chamber.', ['Wait until one is occupied, then rush in', 288], ['Just rush in', 42], ['Ignore the Hobbits and cross to the passage opposite', 378]));
def(391, st(-2, 'the mineral water'), to(52));
def(392, end('fail', 'The Wizard\'s Control Creature spell makes you his slave for the rest of your life.'));
def(393, iff('has:' + I.shield, [note('Your shield spares you the 1 Stamina.')], [st(-1, 'your sore shoulder')]), ch('Back in the centre of the room.', ['Try one of the other doors', 405], ['Investigate the room', 104]));
def(394, ch('Doors from the guardroom.', ['The door in the north wall', 314], ['The door in the west wall', 116]));
def(395, st(3, 'the ale'), flag('ale', 1), note('The ale: -1 Skill until its effects wear off, which the book marks with ++ in the text.'), to(107));
def(396, iff('has:' + I.shield, [note('Your shield spares you the 1 Stamina.')], [st(-1, 'a sore shoulder')]), ch('A room of parchments.', ['Head out through the door in the east wall', 365], ['Pick up a parchment and see what it says', 100]));
def(397, fight(foe('Chaos Warrior', 7, 8), {win:46}));
def(398, iff('has:' + I.shield, [note('Your shield spares you the 1 Stamina.')], [st(-1, 'your foot')]), ch('The door holds.', ['Keep trying the door', 128], ['Give up and look for the key', 112]));
def(399, item(I.hide), note('The piece of hide: you may turn to 337 at any time to look at the message again.'), call(337), roll(1, 'Roll one die: a junction, east or west.', [1, 3, 308], [4, 6, 148]));
def(400, ch('A skeletal hand holds a bottle of green liquid.', ['Take the bottle and leave', [item(I.green), to(126)]], ['Dig the body out of the rubble', 328]));
def(401, to(156));
def(402, st(-4, 'the pain'), to(286));
def(403, ch('A junction.', ['Continue north', 144], ['Turn east', 204]));
def(404, to(373));
def(405, ch('Three doors.', ['The door in the north wall', 300], ['The door in the west wall', 393], ['The door in the south wall', 6]));
def(406, drop(I.msg), ch('The old Rhino-Man means to leave.', ['Join his plans to leave the Testing Grounds', 449], ['Keep wandering through the legionnaires', 348]));
def(407, fight(foe('Quimmel Bone', 8, 7), {win:178}));
def(408, roll(1, 'Roll one die: which way along the tunnel?', [1, 3, 282], [4, 6, 372]));
def(409, to(49));
def(410, luck([st(4, 'your meal')], [st(-3, 'poisonous herbs')], 'Test your Luck: you eat the shop\'s food'), to(374));
def(411, fight([foe('First Zombie', 6, 7), foe('Second Zombie', 7, 7), foe('Third Zombie', 6, 6), foe('Fourth Zombie', 7, 6)], {mode:'all', win:226}));
def(412, dice(2, 'discs', 'Roll two dice: how many of the discs do you find?'), fn('goldFromDice'), lk(1, 'your find'), to(115));
def(413, DEAD);
def(414, ch('The path forks.', ['Go east', 272], ['Go west', 139]));
def(415, item(I.breast), note('The breastplate: +2 to your Attack Strength each round, but -1 to your Skill while you wear it.'), to(394));
def(416, st(4, 'the Ophidiotaur'), to(388));
def(417, hasq('Marr\'s spell fails. You will attack his mirror. Do you have a crystal club?', I.club, 28, 152));
def(418, DEAD);
def(419, to(308));
def(420, st(4, 'the meal'), to(138));
def(421, st(-1, 'a stone'), st(-1, 'another stone'), to(244));
def(422, to(302));
def(423, ch('A serpent-headed creature drinks from the river.', ['Creep round so as not to disturb it', 120], ['Attack it for a meal', 238], ['Approach gently and try to mount it', 127]));
def(424, ch('A fork in the dark.', ['The right-hand passage', 108], ['The left-hand passage', 182]));
def(425, iff('has:' + I.shield, [note('Your shield spares you the 1 Stamina.')], [st(-1, 'the door')]), fight(foe('Black Elf', 7, 6), {rounds:2, after:275, win:275, note:'After two Attack Rounds, the fight changes.'}));
def(426, restore(['st']), to(374));
def(427, ch('The river comes out of a cave.', ['Turn round and follow the river downstream', 423], ['Jump in and follow it into the cave', 345], ['Stomp off through the undergrowth', 57]));
def(428, st(-4, 'the fireballs'), to(81));
def(429, fight([foe('First Brigand', 8, 9), foe('Second Brigand', 8, 7)], {mode:'all', win:448}));
def(430, to(41));
def(431, to(175));
def(432, to(137));
def(433, to(134));
def(434, DEAD);
def(435, ch('The guard is closing the door on you.', ['Shove the door and attack', 357], ['Leave and take the northern passage from the junction', 144], ['You can understand the guard\'s coded words: turn to reference sixty-two', 62, 'f:code']));
def(436, ch('Four doors.', ['The east wall', 49], ['The west wall', 409], ['The north wall', 262], ['The south wall', 201]));
def(437, ch('The guard rushes off to check his room.', ['Stay where you are until he returns', 38], ['Step into his room and look for a way out', 54]));
def(438, flag('grog', 1), note('Grog the Half-Orc travels with you. While he does, at a section ending in 7 you may deduct 52 and read that section too.'), to(107));
def(439, DEAD);
def(440, to(63));
def(441, ch('A creaking sign with an arrow pointing east.', ['Take its advice and go east', 122], ['Go west', 208]));
def(442, ch('Out under the night sky.', ['Investigate the stones set into the ground', 198], ['Look around the old building', 123], ['Leave along the path into the woods', 261]));
def(443, ch('A junction: an orb on a ledge to the left, a bend to the right.', ['Turn left', 155], ['Turn right', 81]));
def(444, to(309));
def(445, DEAD);
def(446, restore(['st']), roll(1, 'Roll one die: a wooden door.', [1, 2, 277], [3, 6, 101]));
def(447, fight([foe('First Flesh-Feeder', 6, 6), foe('Second Flesh-Feeder', 6, 7), foe('Third Flesh-Feeder', 6, 6)], {mode:'all', win:89}));
def(448, ch('The white-haired Elf offers to tell you something.', ['What he knows about Stittle Woad', 58], ['What he knows of the Galleykeep', 269], ['More about himself', 167]));
def(449, iff('f:fortShame', [unflag('fortShame'), note('You have left the fort: the Skill point lost to your cowardice comes back.')], []), ch('A cry comes from Twenty-nine\'s direction.', ['Rush after him to help', 10], ['Ignore him and continue', 174]));
def(450, to(263));
def(451, st(-2, 'the blows'), ch('A horse in the dark.', ['Fight it for a meal', 355], ['Leave the cave and go back to the crossroads', 386]));
def(452, st(-2, 'teeth in your neck'), fight(foe('Blood Orc', 7, 5), {win:207}));
def(453, st(2, 'your rest'), to(52));
def(454, luck([to(37)], [to(413)], 'Test your Luck: the narrow stairs'));
def(455, ch('The Pixie leads you back.', ['Pull away and insist on leaving', 335], ['Let him persuade you to return', 385]));
def(456, ch('You may feast on the body.', ['Feast', [st(4, 'the meal')]], ['Leave it']), to(374));
def(457, to(122));
def(458, ch('Take one of the two objects.', ['The metal plate', 197], ['The crystal rock', 110], ['Use your sack to take both (read 197 and 110)', [item(I.shield, I.club), note('The sack lets you ignore the one-item limit. The shield: +1 Skill while you use it, and when breaking down a door you may ignore a loss of 1 Stamina. The crystal club: use it in a battle (section 333) to kill your opponent outright; it shatters.'), to(257)], 'has:' + I.sack]));
def(459, ch('Choose another room.', ['The jug of water', 346], ['The fire', 29], ['The crown', 129], ['The crossed swords', 111], ['None of these', 302]));
def(460, end('win', 'Marr is gone, the spell is broken, and you are Commander of the Galleykeep once more.'));
def(10, to(11));
def(39, fight(foe('Chaos Warrior', 9, 7), {win:397}));
def(46, fight(foe('Chaos Warrior', 8, 8), {win:39}));
def(48, fight(foe('Armored Knight', 8, 9), {win:392}));
def('11b', lk(2, 'Rosina\'s reading'), item(I.rope), note('Rosina gives you a coil of rope.'), to(386));

const inv = c => c.inv || [];
const has = (c, n) => inv(c).includes(n);
const F0 = c => (c.sf = c.sf || {});
/* Skill modifiers that the book gives as "while you wear/carry/are covered by..." */
function skMod(c, battle){ const F = F0(c); let k = 0;
  if(F.silver) k += 1;
  if(has(c, I.breast)) k += battle ? 1 : -1;   /* +2 Attack Strength, -1 Skill */
  if(battle && has(c, I.shield)) k += 1;
  if(F.ale) k -= 1;
  if(F.fortShame) k -= 1;
  return k; }
const SECRETS = {
  dark:{name:'The pendant: deduct 20 ("You cannot see a thing...")', need:c => F0(c).pendant, d:-20, map:{257:237, 310:290}},
  find:{name:'The talisman: add 20 ("You find yourself...")', need:c => F0(c).pendant2 && has(c, I.pendant), d:20, map:{20:40, 213:233}},
  truth:{name:'Reveal the Ring of Truth: deduct 50', need:c => has(c, I.truth), d:-50, map:{58:8, 167:117, 269:219}},
  blessing:{name:'The Ring of Holy Blessing: add 50', need:c => has(c, I.blessing), d:50, map:{90:140}},
  msg:{name:'Pass on the message to Legionnaire Twenty-nine: add 29', need:c => has(c, I.msg), d:29, map:{377:406}},
  grog:{name:'Grog is with you: deduct 52 from a section ending in 7', need:c => F0(c).grog, d:-52, map:{107:55, 177:125, 267:215, 307:255, 287:235}},
  bio:{name:'Zharradan Marr\'s biography: deduct 93 (the page number)', need:c => F0(c).bio, d:-93, map:{422:329}}
};
const fnx = {
  /* Section 28: the crystal club's number (333) added to 28 */
  club(c, st, h){ return has(c, I.club) ? [to(28 + 333)] : []; },
  /* Section 92: present a plant; its number is added to 92 */
  plants(c, st, h){ const P = PLANTS.filter(([n]) => has(c, n)); if(!P.length) return [to(st.none)];
    return [ch('Present a plant: add its number to ' + st.base + '.', ...P.map(([n, k]) => ['Present the ' + n.replace(/ \(\d+\)$/, '') + ' (' + k + ')', [drop(n), to(st.base + k)]]))]; },
  /* roll two dice against Skill (the book's own Skill score, with its modifiers outside battle) */
  rollSkill(c, st, h){ const r = h.roll(2), t = r[0] + r[1], k = +c.sk + skMod(c, false); h.rec('Two dice against your Skill', r, 6, 0, t < k ? 'under your Skill' : 'not under'); h.say(c, `You roll ${t} against Skill ${k}.`);
    if(t >= k) return st.ge==='dead' ? [end('dead', st.deadWhy)] : [to(st.ge)]; return [to(st.lt)]; },
  /* Section 270: six dice, each 6 a stone for 1 Stamina */
  stones(c, st, h){ const r = h.roll(6), n = r.filter(x => x===6).length; h.rec('Six dice for the peasants\' stones', r, 6, 0, n ? n + ' hit' + (n>1?'s':'') : 'no hits'); h.say(c, n ? `${n} stone${n>1?'s':''} hit${n>1?'':'s'} you.` : 'No stone hits you.'); return n ? [{t:'st', n:-n, why:'the peasants\' stones'}] : []; },
  /* Section 368: Test your Luck to catch food, as often as you like, up to 4 Stamina in all */
  hunt(c, st, h){ const F = F0(c), got = +F.hunt368 || 0; if(got >= st.max) return [note('You have caught all you may.'), to(st.next)];
    return [ch(`Hunting in the wood (${got} Stamina gained so far, 4 at most).`, ['Test your Luck to catch something', [luck([st2(2), {t:'count', k:'hunt368', n:2}, fn('hunt', st)], [fn('hunt', st)], 'Test your Luck: catch a small animal')]], ['Go on', [to(st.next)]])]; },
  /* Section 412: the dice show how many Gold Pieces you find */
  goldFromDice(c, st, h){ const n = +F0(c).discs || 0; return n ? [gold(n, 'the discs you find are Gold Pieces')] : []; },
  /* Section 188: the medicine-man removes any curse */
  uncurse(c, st, h){ const F = F0(c), out = [];
    if(F.curse){ delete F.curse; c.skI = +c.skI + 2; c.stI = +c.stI + 5; out.push('the shrinking curse is lifted (Initial Skill +2, Initial Stamina +5)'); }
    if(F.fear){ delete F.fear; out.push('the Potion of Fear no longer holds you'); }
    if(F.robe){ delete F.robe; out.push('the robe\'s hunger leaves you'); }
    h.say(c, out.length ? 'The smoke clears: ' + out.join('; ') + '.' : 'You had no curse on you.'); return []; },
  /* Section 333 in a battle: the crystal club kills your opponent and shatters */
  clubUse(c, st, h){ return [note('Use the crystal club during a battle with the button in the fight; it kills your opponent outright and shatters.'), ret]; },
  /* Ophidiotaur: a double on its Attack Strength roll stings you for 2, win or lose, unless you Test your Luck and are Lucky */
  sting(c, st, f, r, h){ const fd = f.fd && f.fd._r===f.rnd ? f.fd[0] : null; if(!fd || fd[0]!==fd[1] || f._st===f.rnd || f.foes[0].st <= 0) return;
    if(r==null) return {label:'Its tail strikes: Test your Luck against the sting', n:2, hint:`Luck ${c.lk}. Lucky: the sting misses. Unlucky: 2 Stamina. You lose a Luck point either way.`, skip:'Take the sting (2 Stamina) without testing'};
    f._st = f.rnd; if(r==='skip'){ h.chg(c, 'st', -2, {why:'the Ophidiotaur\'s sting'}); return; }
    const t = r[0] + r[1], ok = t <= +c.lk; c.lk = +c.lk - 1; if(ok) h.say(c, `Lucky (${t}): the sting misses. Luck ${c.lk}.`); else { h.say(c, `Unlucky (${t}). Luck ${c.lk}.`); h.chg(c, 'st', -2, {why:'the Ophidiotaur\'s sting'}); } },
  /* Giant Hornet: its double kills you, unless you rolled a double too: then 6 Stamina, and your blow kills it */
  hornet(c, st, f, r, h){ const fd = f.fd && f.fd._r===f.rnd ? f.fd[0] : null, yd = f.yd || []; if(!fd || fd[0]!==fd[1] || f._hn===f.rnd) return; f._hn = f.rnd;
    if(yd.length===2 && yd[0]===yd[1] && (typeof book0.doubleKill!=='function' || book0.doubleKill(c, st))){ h.chg(c, 'st', -6, {why:'the Hornet\'s sting, as your death-blow lands'}); return; }
    h.say(c, `The Hornet rolls a double ${fd[0]}: its sting is fatal.`); c.st = 0; },
  /* Manic Beast: after you wound it, it adds 2 to its next Attack Strength roll */
  manic(c, st, f, r, h){ f.manic = !!(f.last && f.last.t==='hit'); }
};
const st2 = n => st(n, 'a small animal');
const fnDice = { stones:() => ['Roll six dice: each 6 is a stone that hits you', 6, '1 Stamina for each 6'], rollSkill:(c, st) => [st.q || 'Roll two dice against your Skill', 2, 'Skill ' + (+c.sk + skMod(c, false))] };
const RULINGS = [
  {k:'brk', q:'The metal breastplate (section 415)', a:'In a battle it adds 2 to your Attack Strength and takes 1 from Skill: +1 in all; outside battles your Skill is 1 lower', b:'Only the battle bonus: +2 Attack Strength, and the -1 Skill counts in battles too (+1 in all) but not outside them', why:'The book gives +2 Attack Strength and -1 Skill while you wear it, without saying whether the Skill loss applies when you roll against your Skill outside a fight.'}
];
const book0 = {id:'ff:24', sys:'ff', title:'Creature of Havoc', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice, rulings:RULINGS,
  doubleKill:(c, st) => !F0(c).fear, youWound:1, w0:null, prov0:0, gold0:0, kit:[], potion:false,
  noWeapon:c => 0, bareLabel:'your claws and teeth',
  weapon:c => 'Claws and teeth',
  kitText:'You start with nothing: no weapon, no Provisions and no potion. You fight with your claws and teeth.',
  setupText:'Roll your Skill, Stamina and Luck as the book\'s rules say: Skill is one die + 6, Stamina two dice + 12, Luck one die + 6.',
  startLine:'You open your eyes at the dead end of a dark passage.',
  use:{[I.nuts]:{x:'You eat a bag of Abundance Nuts', st:4, fight:false}, [I.carcass]:{x:'You eat the creature from Coven', st:4, fight:false}},
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec==='start') return []; const any = Object.values(SECRETS).some(r => r.need(c)) || has(c, I.hide);
    return any ? [['Use one of the book\'s rules that changes the section number…', [fn('tricks')]]] : []; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind==='sk') return v + skMod(c, true);
    if(kind==='foe') return v + (st.onRound==='manic' || st.postRound==='manic' ? (f && f.manic ? 2 : 0) : 0);
    if(kind==='foeDmg') return (x && x.dmg) || st.foeDmg ? v : 1;
    return v; },
  fightActs(c, st, f){ return has(c, I.club) ? [{label:'Swing the crystal club (section 333)', noRoll:true, hint:'It kills your opponent outright and shatters.', run(c, f, r, h){ const x = f.foes.find(y => y.st > 0); if(x){ x.st = 0; } h.dropItem && h.dropItem(c, I.club); if(!h.dropItem){ c.inv = inv(c).filter(n => n!==I.club); } h.say(c, `The crystal club swings itself down on ${x ? x.n : 'your foe'}: it dies outright, and the club shatters.`); }}] : []; },
  sectionLabel:id => String(id).replace(/[a-z]+$/, ''),
  pdfPage:(s) => s==='start' ? 6 : s==='11b' ? PG[11] : PG[parseInt(s, 10)] || 19,
  pdfEnd:(s) => s==='start' ? 7 : s==='11b' ? PG[12] : PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || 19,
  pdfPages:[165],
  statusLines(c){ const F = F0(c), r = [];
    if(F.grog) r.push(['Grog', 'travels with you']);
    const m = []; if(F.silver) m.push('a silvery coat (+1 Skill)'); if(F.ale) m.push('ale (-1 Skill)'); if(F.fortShame) m.push('shamed in the fort (-1 Skill)'); if(F.curse) m.push('cursed'); if(F.fear) m.push('the Potion of Fear: no Instant Death'); if(F.tongues) m.push('the gift of tongues'); if(F.elvenDust) m.push('Elven Dust');
    if(m.length) r.push(['On you', m.join('; ')]);
    return r; }
};
fnx.tricks = function(c, st, h){ const s = +c.g.sec, o = [];
  for(const [k, R] of Object.entries(SECRETS)){ if(!R.need(c)) continue; const t = R.map[s];
    o.push([R.name, t ? [to(t)] : [note('Section ' + (s + R.d) + ' does not follow on from here: there is nothing to find.')]]); }
  if(has(c, I.hide)) o.push(['Look at the message on the piece of hide (337), then come back', [call(337)]]);
  o.push(['Never mind', []]);
  return [ch('Which rule?', ...o)]; };
book0.pdfPage.toString();
window.BOOKS.ff24 = book0;
})();
