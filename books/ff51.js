/* Keith Martin, Island of the Undead (Fighting Fantasy 51, Puffin, 1992). Sections 1 to 400.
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
def(1, fight(foe('Sea Zombie', 6, 7), {win:[ch('Up the sandy incline: moorland east, woodland south, a hillock, the lighthouse north-east.', ['North-east along the coastline', 351], ['South towards the woodland', 57], ['East into the moorland', 90], ['South-east towards the hillock', 186], ['Towards the lighthouse', 333])]}));
def(2, ch('A long passageway lit by glowing globes; a blue screen of light to your left.', ['Open the door to your left', 15], ['Open the door at the far right of the passage', 385], ['Descend the steps', 56], ['Try to pass through the screen of light', 37]));
def(3, K('liquid3'));
def(4, flag('orbShield', 2), lk(1, 'your wise action'), to(364));
def(5, end('dead', 'A gale-force gust tears you from the rigging on to the rocks.'));
def(6, iff('has:Green Cream', [drop('Green Cream')], [st(-3, 'insect bites in the swamp')]), iff('f:lungRot', 315, 384));
def(7, fight(foe('Homunculus', 8, 5), {skMod:-1, rounds:3, note:'Your Attack Strength is 1 less against it. After three rounds the young man comes in.', after:184, win:[ch('The Homunculus is dead; a young man in tattered robes appears.', ['Attack the young man', 395], ['Try to parley with him', 262])]}));
def(8, ch('A circular clearing with purple Rats’ Tail Fungus.', ['Turn to the page number of the Rats’ Tail Fungus in your book on plants', [K('pz', {a:311, q:'The page on which the Rats’ Tail Fungus is described (turn to that number)'})], 'has:Herbiary'], ['Backtrack and take the southern route through the woods', 345]));
def(9, SK([ch('You seal the manikin in the chest.', ['Examine the swords', 103, '!f:swords103'], ['Leave and search elsewhere', 79])], 268, 'Seal the manikin in the chest: Test your Skill'));
def(10, st(5, 'the diamond'), K('pres', {by:1}), ch('The diamond absorbs the Dire Spectre’s attacks.', ['Drink a Blue Potion', 117, 'has:Blue Potion'], ['Attack the Spectre', 242], ['Coat your sword with Spectrebane', 174, 'has:Spectrebane']));
def(11, st(-3, 'the buffet of wind'), flag('know340'), to(23));
def(12, st(-2, 'the Elemental'), to(379));
def(13, flag('o13'), K('mustEat'), to(110));
def(14, flag('hits', 0), fight(foe('Stonewight', 9, 10), {onWound:'countHit', win:[K('hitsChk', {max:2, y:135, n:190})]}));
def(15, ch('A storeroom, almost emptied.', ['Make a prolonged search', 65], ['Open the door at the far end of the passage', 385, '!f:d385'], ['Descend the steps', 56], ['Try to pass through the screen of light', 37]));
def(16, flag('lungRot'), note('You have contracted Lung Rot.'), to(168));
def(17, ch('The Master of Fire rises to cast a spell.', ['Run down the left-hand stairs towards the Black Skeleton', 131], ['Run down the right-hand stairs', 239], ['Throw acid at the Master of Fire', 120, 'acid']));
def(18, ch('Thorned tanglebriar lashes at you before the monastery.', ['Use the Green Cream: turn to twice the number of the paragraph where you found it', [K('pzFound', {re:'Green Cream', mul:2, q:'Twice the paragraph where you found the Green Cream (turn to that number)'})], 'has:Green Cream'], ['Risk forcing a way through', 33], ['Leave and find somewhere else on the island', 281]));
def(19, ch('The frightened apprentice needs a gesture of friendship.', ['Give him some food', [{t:'prov', n:-1}, to(48)], 'prov>=1'], ['Give him a Potion of Stamina', [drop('Potion of Stamina'), item('Empty potion bottle'), to(48)], 'has:Potion of Stamina'], ['Give him some grog', [drop('Grog'), to(48)], 'has:Grog'], ['Give him a dose of Monks’ Herbal Liqueur', [K('liqDose'), to(48)], 'liqueur'], ['Give him nothing and attack him', 30], ['Leave him and go elsewhere', 76]));
def(20, to(276));
def(21, K('cureAll'), {t:'restore', a:['st']}, K('stInitUp'), to(245));
def(22, end('dead', 'The undead creature’s final strike paralyzes you.'));
def(23, ch('In the main passageway: where now?', ['Open the brown door', 215], ['Open the black door', 381], ['Descend the stairs', 322], ['Open the rosewood door', 71], ['Head for the hazy yellow light in the distance', 340]));
def(24, ch('A hidden tunnel towards the base of the black tower.', ['Enter the lightless passage', 399], ['Return to the tower', 128]));
def(25, stDieS('white magical darts'), to(364));
def(26, note('In the barrows you need a lantern: without one, −2 to your Attack Strength there.'), ch('A circle of standing stones with three barrows.', ['Climb a tree and get some sleep', 276], ['Enter the right-hand barrow', 38], ['Enter the left-hand barrow', 160], ['Enter the large central barrow', 59]));
def(27, end('dead', 'A dozen Lizard Men net you and carry you off for lunch.'));
def(28, flag('knowMol'), to(167));
def(29, fight(foe('Slimeworm', 8, 10), {win:[ch('The Slimeworm is dead.', ['Climb the stairs', 376], ['Open the trapdoor', 261], ['Leave and make for the wreck', 291], ['Leave and find somewhere else to visit', 70])]}));
def(30, K('pres', {by:-1}), lk(-1, 'a shameful act'), to(76));
def(31, to(392));
def(32, flag('hits', 0), fight(foe('Spectre of the Master of Waters', 10, 14), {spec32:1, onWound:'countHit', note:'In the first round, if he wins he hits you with a hail of ice for 5 Stamina.', win:[K('spec32'), ch('The Spectre is dispelled.', ['Open the left-hand door', 317], ['Open the right-hand door', 263])]}));
def(33, st(-3, 'the tanglebriar'), K('presT', {y:206, n:222, q:'Roll two dice against your Presence'}));
def(34, ch('Where will you go now?', ['The lighthouse (north-east)', 333], ['The stone building (north-east)', 18], ['The woodlands (west)', 57], ['The marshlands (south)', 6]));
def(35, K('presT', {y:148, n:341, q:'Roll two dice against your Presence'}));
def(36, ch('An Earth Elemental rises in the pentagram and waits.', ['Ask the Elemental for material aid', 247], ['Ask the Elemental to travel with you', 304], ['Ask the Elemental for magical aid', 238], ['Attack the Elemental', 358]));
def(37, st(-2, 'the screen of blue light'), K('nextMinus'), note('Your arm is weakened: −1 to your Attack Strength in your next combat.'), ch('Back from the screen of light.', ['Open the door at the far end of the passage', 385, '!f:d385'], ['Open the door along the passage', 15, '!f:d15'], ['Descend the stone steps', 56]));
def(38, flag('b38'), iff('has:Lantern', [], [st(-3, 'the hidden pit')]), ch('A mass grave inside the right-hand barrow.', ['Disturb the dead', 87], ['Climb a tree and get some sleep', 276], ['Enter the left-hand barrow', 160, '!f:b160'], ['Enter the large central barrow', 59]));
def(39, ch('The Master of Fire’s wall of magical fire.', ['Multiply your Fire Ruby’s facets by two, add thirty and turn there', [K('pz', {a:0, q:'Facets × 2 + 30 (turn to that number)', key:'ruby'})], 'has:Fire Ruby'], ['You have no Fire Ruby', 308]));
def(40, item('Gold Key (40)', 'Potion of Stamina'), note('A letter tells of Brother Kendris at the Monastery of Hamaskis, the Circle of Summoning, a Truename, the Crystals, the Shrine and Father Honorton’s Key to the old Crypt.'), to(356));
def(41, ch('Mermen and Shark-Kin battle in the bay below.', ['Look for a way down the cliffs', 55], ['Head south-west through the plains', 201], ['Travel east to the black tower', 124]));
def(42, ch('A natural grotto; an amoeba-like beast rises from a pool and the door slams shut.', ['Communicate with the beast', 60], ['Tug at the door to open it', 112], ['Feed the monster', 130], ['Search for another way out', 169], ['Attack the monster', 189]));
def(43, ch('“What do you want here?” pipes the ragged hermit in the twisted tree.', ['You know his name: add up its letters (A = 1 … Z = 26) and turn there', [K('pz', {a:0, key:'hermit', q:'The total of the letters of his name (turn to that number)'})], 'f:hermitName'], ['You don’t know his name', 73]));
def(44, iff('magicSword', fight(foe('Master of Earth', 10, 14), {first2:1, noFlee:1, note:'In each of the first two rounds he wins, his rocks or acid cost you 5 Stamina.', win:23}), 134));
def(45, item('Lantern', 'Monks’ Herbal Liqueur (full bottle)', 'Monks’ Herbal Liqueur (full bottle)'), note('Each half-bottle dose of Monks’ Herbal Liqueur restores 4 Stamina, at any time out of a fight.'), ch('The dark cellars of the monastery.', ['Make an extended search of the cellars', 313], ['Open the door opposite', 398, '!f:d398'], ['Head down the passage to the T-junction', 154]));
def(46, st(-2, 'the manikin’s fist'), ch('Wedge the door shut, leaving the item behind:', ['With a wooden pole', [drop('Wooden pole'), to(79)], 'has:Wooden pole'], ['With a stone axe', [drop('Stone axe'), to(79)], 'has:Stone axe'], ['You have neither: the manikin breaks through', 268]));
const G47 = [st(4, 'fresh water'), ch('He warns of renegade Lizard Men further along the trail.', ['Return to the south-western trail', 69], ['Return to the rope-bridge', 84], ['Press on along this route', 241], ['Rest among the Lizard Men', 214])];
def(47, ch('The Lizard Man expects a goodwill gift.', ['Give him 5 Gold Pieces', [gold(-5), G47], 'gold>=5'], ['Give him a Gold Chain', [drop('Gold Chain'), G47], 'has:Gold Chain'], ['Give him a Gold Key', [K('dropRe', {re:'^Gold Key'}), G47], 'has:Gold Key'], ['Give him a Silver Skeleton Key', [drop('Silver Skeleton Key'), G47], 'has:Silver Skeleton Key'], ['Give nothing: back to the south-western trail', 69], ['Give nothing: back to the rope-bridge of vines', 84]));
def(48, K('ask', {hub:'48', n:2, done:76, o:[['What happened to the wizards?', 386], ['Dangerous traps in the dungeons?', 293], ['What is in the upper levels of the tower?', 138], ['Elementals in the dungeons?', 161], ['Undead in the dungeons?', 213], ['How to get past the blue screen of light, and what’s behind it?', 246]], q:'Vesperen will tell you about two subjects.'}));
def(49, ch('A sunken chamber filled with water.', ['Wade into the water to cross the room', 133], ['Test the depth of the water', 64], ['Find out if there’s something in the pool', 83], ['Leave and open the other door along this side-passage', 366], ['Leave and search elsewhere', 106]));
def(50, st(-4, 'the gargoyle’s teeth'), to(383));
def(51, ch('The slimy liquid in the tank.', ['You used a pearl', 207, 'has:Pearl'], ['You used another item: break the glass of the tank', 176], ['Search elsewhere', 106]));
def(52, ch('The seamen’s mess below decks.', ['Open the double door', 85, '!f:h85'], ['Check the magical symbol on a cabin door', 97, '!f:s97'], ['Open the other cabin door', 114]));
def(53, lk(1, 'a good deed'), K('pres', {by:1}), ch('Parraine’s bones lie under a cairn.', ['Make straight for the black tower', 128], ['Search along the cliffs', 24]));
def(54, stDieS('the black motes'), to(242));
def(55, ch('You wade into the battle in the bay.', ['Help the Shark-Kin', 139], ['Help the Mermen', 173]));
def(56, iff('has:Wooden pole', SK(144, 101, 'Make your way down the stairs: Test your Skill'), SK(144, 101, 'Make your way down the stairs: Test your Skill, adding 2 (no wooden pole)', 2)));
def(57, ch('The woodland path forks.', ['The southern fork', 345], ['The northern fork', 8]));
def(58, K('lab58'));
def(59, K('race', {sk:8, y:[flag('g59'), to(137)], n:102, q:'The shrouded corpse (Skill 8): your Attack Strength against its; the higher hits first'}));
def(60, to(130));
def(61, flag('d61'), ch('A once-splendid chamber smashed to pieces.', ['Search it, Testing your Luck', 104], ['Leave the monastery', 281], ['Head along the passage to the other door', 255, '!f:d255'], ['Climb the stairs', 302]));
def(62, st(-1, 'the fall'), flag('winded'), note('Winded: −1 to your Attack Strength for the first three rounds of the fight.'), to(275));
def(63, item('Brass Orb (63)'), to(20));
def(64, iff('has:Wooden pole', [drop('Wooden pole'), note('The water is nearly two meters deep; something snatches the pole away.')], [note('Without a wooden pole you cannot tell the depth.')]), to(49));
def(65, K('mustEat'), ch('A secret door in one of the walls.', ['Open the secret door with your Silver Skeleton Key', 89, 'has:Silver Skeleton Key'], ['Open the door at the far end of the passage', 385, '!f:d385'], ['Descend the steps', 56], ['Try to pass through the screen of light', 37]));
def(66, st(-2, 'the charred hands'), flag('blackMark'), note('An indelible black mark stays on your arm.'), to(106));
def(67, lk(1, 'good fortune'), to(260));
def(68, stDieS('white magical darts'), to(364));
def(69, st(-3, 'the filthy water'), fight(foe('Swamp Alligator', 8, 10), {foeAt:{v:20, to:[to(162)]}, note:'If the alligator ever has an Attack Strength of 20, turn to 162. You cannot flee.', win:188}));
def(70, K('mustEat'), st(2, 'a night’s sleep'), roll('1d6', [[1, 1, 111], [2, 2, 212], [3, 3, 111], [4, 4, 212], [5, 5, 111], [6, 6, 212]], 'Roll one die: odd or even'));
def(71, st(-2, 'the trapped door handle'), to(23));
def(72, flag('l72'), st(-4, 'the exploding globe'), to(58));
def(73, K('presT', {y:204, n:118, q:'Roll two dice against your Presence'}));
def(74, drop('Crystals'), flag('crystalsLost'), to(17));
def(75, SK([], [st(-3, 'the pit trap')], 'Spot the pit trap: Test your Skill'), ch('A pentagram with a Tiger Eye stone at its center.', ['Use your Tiger Eye: turn to the number of your ruby’s facets', [K('pz', {a:0, key:'rubyF', q:'The number of facets of your ruby (turn to that number)'})], 'tigerRuby'], ['Follow the passage the other way', 320, '!f:d320'], ['Go back to the chute and climb out', 334]));
def(76, ch('Leaving the apprentice’s chambers.', ['Open the door along the passageway', 15, '!f:d15'], ['Descend the stairs', 56], ['Try to get through the blue light screen', 37]));
def(77, K('octo', {win:[ch('The Squirting Octopus is dead.', ['You have a chest from your diving', 202, 'has:Chest'], ['You have no chest but brought up a bottle', 279, 'bottleNoChest'], ['You obtained neither', 387])]}));
def(78, ch('A side-passage: a door half-way along and a heavy door with a brass plaque.', ['Open the nearer door', 42], ['Open the far door with the brass plaque', 328], ['Search elsewhere', 106]));
def(79, ch('Your back to the door you came in by.', ['The door to your left', 211], ['The door to your right', [iff('rul:r79:b', 46, 146)]], ['The door straight ahead', 310]));
def(80, drop('Gold Key (40)'), item('Herbiary (80)'), note('Three dog-eared pages: 311 on the Rat-tailed Fungus, 175 on the Pitcher Plant, 266 on the Axeplant.'), ch('You have the herbiary.', ['Leave the monastery', 281], ['Go along the passage to the other door', 61, '!f:d61'], ['Set off up the stairs', 302]));
def(81, iff('n:orbShield>=1', K('orbUse'), st(-4, 'the falling stone')), ch('Your aim is ruined.', ['Dash for the left-hand stairs', 98], ['Dash for the right-hand stairs', 248]));
def(82, to(383));
def(83, ch('Find out if anything lives in the water.', ['Throw some food into the water', [{t:'prov', n:-1}, to(95)], 'prov>=1'], ['Throw a flask or bottle of slime into the water', [K('dropRe', {re:'slime'}), to(95)], 'slime'], ['Spread some slime round the edge of the pool', 254, 'slime'], ['Wade through the water', 133], ['Leave and open the other door', 366], ['Leave and search elsewhere', 106]));
def(84, st(-2, 'the fall into the swamp'), fight(foe('Grupplers', 7, 10), {win:[luck(147, 327, 'You run for your life: Test your Luck')]}));
def(85, flag('h85'), SK(145, 396, 'Gather the useful items in the flooding hold: Test your Skill'));
def(86, ch('What will you do now?', ['Run down the left-hand steps', 98], ['Run down the right-hand steps', 248], ['Throw acid at the body', 199, 'acid'], ['Throw the Elemental Crystals at the body', 74, 'has:Crystals'], ['Throw your diamond at the body', 136, 'has:Diamond'], ['Throw a Brass Orb at the body', 187, 'has:Brass Orb'], ['Throw a red glass globe at the body', 113, 'has:Red glass globe']));
def(87, gold(1), K('swordIfNone', {n:'Rusty sword'}), K('mustEat'), ch('The dead do not attack you here.', ['Climb a tree and get some sleep', 276], ['Enter the left-hand barrow', 160, '!f:b160'], ['Enter the large central barrow', 59]));
def(88, flag('l88'), ch('The red glass globes feel warm.', ['Smash one as an experiment', 108], ['Take one (they are bulky) and look at something else', [item('Red glass globe'), to(58)]], ['Leave them and look at something else', 58]));
def(89, ch('A long dark tunnel to a crypt chamber.', ['Go on to the crypt', 178], ['Leave and search elsewhere on this level', 277]));
def(90, K('mustEat'), ch('A large stone building to the south-east behind a thick hedge.', ['North-east to the lighthouse', 333], ['South-east to the stone building', 18], ['South-west to the woodland', 57], ['South to the hillock', 186], ['For the swamp', 6]));
def(91, flag('knowRem'), flag('knowMol'), flag('knowCal'), to(179));
def(92, st(-3, 'a dart trap'), ch('The circular staircase.', ['Take the staircase up', 316], ['Take the staircase down', 2]));
def(93, stDieS('white magical darts'), to(364));
def(94, flag('hermitName'), item('Pearl'), to(204));
def(95, ch('A reptilian monster snatches the food.', ['Spread some slime round the edge of the pool', 254, 'slime'], ['Wade through the water', 133], ['Leave and open the other door', 366], ['Leave and search elsewhere', 106]));
def(96, ch('The Merman leader asks for the Gold Chain.', ['Let the Mermen have the Gold Chain', [drop('Gold Chain'), to(216)]], ['Keep it: head south-west to the distant building', 201], ['Keep it: head east to the black tower', 124]));
def(97, flag('s97'), ch('The magical symbol on the cabin door hides a number.', ['You know the number: turn to it', [K('pz', {a:40, q:'The number hidden in the symbol (turn to that number)'})]], ['You can’t decipher it', 356]));
def(98, iff('f:bluePot', 105, 224));
def(99, ch('“Give me something to show I can trust you.” Give 1 point of current and Initial Skill, Luck or Presence:', ['Give 1 Skill', [K('initDown', {k:'sk'}), to(314)]], ['Give 1 Luck', [K('initDown', {k:'lk'}), to(314)]], ['Give 1 Presence', [K('pres', {by:-1}), to(314)]], ['Unwilling: leave and search elsewhere', 23]));
def(100, drop('Magic Stone'), lk(1, 'the beacon is lit'), K('pres', {by:1}), ch('A tiny Pocket Dragon buzzes in the air.', ['Listen to the Pocket Dragon', 14], ['Leave and investigate the wreck in the bay', 291], ['Go down and investigate the trapdoor', 261, '!f:t261'], ['Leave and find somewhere else on the island', 70]));
def(101, st(-3, 'the fall down the slope'), fight(foe('Pneumozone', 9, 9), {postRound:'pneumo', note:'If it has an Attack Strength of 21, it knocks you down and its next blow lands automatically (the guide takes those 2 Stamina at once).', win:144}));
def(102, note('Skeletal hands claw at your legs: −2 Skill for this combat.'), flag('skel102'), to(137));
def(103, flag('swords103'), st(-3, 'the exploding powder'), iff('f:lungRot', [st(-1, 'Lung Rot')]), item('Sword'), ch('An ordinary sword.', ['Force open the chest', 115, '!f:c115'], ['Leave and search elsewhere', 79]));
def(104, luck(230, [ch('You find nothing.', ['Leave the monastery', 281], ['Head along the passage to the other door', 255, '!f:d255'], ['Head on up the stairs', 302])]));
def(105, unflag('bluePot'), unflag('blueNext'), to(364));
def(106, ch('Choose somewhere else to search on this dungeon level.', ['The central door in the main passage', 371, '!f:r371'], ['The left-hand door in the main passage', 352, '!f:r352'], ['The right-hand door in the main passage', 289, '!f:r289'], ['The right-hand side-passage', 78, '!f:r78'], ['The left-hand side-passage', 219, '!f:r219']));
def(107, K('back', {hub:'394'}));
def(108, ch('The globe sets into red sticky slime on the floor.', ['Take the other red globe', [item('Red glass globe'), to(58)]], ['Leave it and look at something else', 58]));
def(109, ch('A rosewood cabinet: brandy and port.', ['Drink some brandy', 123], ['Drink some port', 203], ['Burn the painting', 335, '!f:p335'], ['Leave and try elsewhere', 79]));
def(110, ch('A library inside a magic circle; a screen of blue light at the far end.', ['Investigate the screen of light', 357, '!f:o357'], ['Sit down, rest and drink some wine', 306, '!f:o306'], ['Search through the desks', 377, '!f:o377'], ['Examine some of the bookcases', 13, '!f:o13'], ['Walk back into the magic circle', 337]));
def(111, {t:'prov', n:2}, lk(1, 'a fortunate find'), to(212));
def(112, ch('Get the door open.', ['Squirt oil into the lock', [K('dropRe', {re:'oil'}), SK(231, 189, 'Get out and slam the door: Test your Skill')], 'oil'], ['Jemmy it with your bag of spikes and rods', [SK(231, 189, 'Get out and slam the door: Test your Skill')], 'has:Bag of spikes and rods'], ['You have no oil or spikes: fight', 189]));
def(113, drop('Red glass globe'), flag('redGlue'), note('When you fight the Master of Fire, his Attack Strength is 1 less.'), to(17));
def(114, flag('c114'), ch('The ghoulish remains of the Captain bar your way.', ['Slam the door and fasten it shut', 356], ['Fight the Greater Ghoul', [flag('hits', 0), fight(foe('Greater Ghoul', 9, 11), {onWound:'countHit', loseWounds:3, lose:22, win:236})]]));
def(115, flag('c115'), ch('A tiny bronze manikin grows in the chest.', ['Close the chest before it gets out', 9], ['Attack it at once', 268], ['Let it out and see what happens', 369], ['Run away', 46]));
def(116, lk(-1, 'the summoning spell'), to(392));
def(117, drop('Blue Potion'), item('Empty potion bottle'), flag('bluePot'), flag('blueNext'), to(257));
def(118, flag('twoGifts'), to(204));
def(119, end('dead', 'The magical ward freezes your blood.'));
def(120, K('race', {sk:11, y:271, n:81, q:'Your Attack Strength against the Master of Fire’s (Skill 11)'}));
def(121, ch('A howling whirlwind of chaos.', ['Use the Tiger Eye: multiply the Topaz’s facets by ten and turn there', [K('pz', {a:0, key:'topaz', q:'Topaz facets × 10 (turn to that number)'})], 'tigerTopaz'], ['You don’t have both', 378]));
def(122, st(-2, 'a sprained ankle'), ch('Nothing among the plants.', ['Leave the woodlands', 363], ['Hang around to see if anything happens', 249]));
def(123, end('dead', 'The brandy is poisoned.'));
def(124, ch('A rough chute leads down to a darkened tunnel; the dark tower is an hour away.', ['Climb down the chute', 158], ['Use a rope to descend the chute', 210, 'has:Rope'], ['Ignore the chute and continue eastwards', 334]));
def(125, st(-2, 'the corrosive spit'), K('pres', {by:1}), ch('The mutated creature is released from its torment.', ['Search the room', 151, '!f:x151'], ['Return to the main passageway and search elsewhere', 106]));
def(126, ch('The Brass Orb:', ['Rub the Brass Orb', 93], ['Throw it at the Master of Fire', 68], ['Smash the Orb at your own feet', 4]));
def(127, to(257));
def(128, ch('Two two-headed Lizard Men guard the black tower’s main door; a smaller door at the back.', ['Make for the large front door', 226], ['Go round to the small back door', 270], ['Back away and search the cliffs', 24]));
def(129, K('back', {hub:'394'}));
def(130, ch('The amoeba wants food.', ['Give it a container of slime', [K('dropRe', {re:'slime'}), to(112)], 'slime'], ['Distract it with food', [{t:'prov', n:-1}, to(112)], 'prov>=1'], ['Offer it something else', 189]));
def(131, SK([st(-1, 'a splash of acid')], [st(-4, 'a great gobbet of acid')], 'Run from the acid: Test your Skill'), to(98));
def(132, st(2, 'the glowing warmth'), to(383));
def(133, fight(foe('Great Moray Eel', 8, 11), {skMod:-2, note:'Up to your chest in water: −2 to your Attack Strength.', win:153}));
def(134, st(-5, 'the hail of stones'), flag('golem'), to(23));
def(135, item('Gold Chain'), note('The gold chain is divided by beads into eight sections of a dozen links each.'), ch('You take the Pocket Dragon’s gold chain.', ['Investigate the wreck in the bay', 291, '!f:w291'], ['Open the trapdoor on the way out', 261, '!f:t261'], ['Leave and find another area of the island', 70]));
def(136, drop('Diamond'), flag('diam136'), note('The Master of Fire must lose 3 Stamina when you fight him.'), to(17));
def(137, K('guard137'));
def(138, K('back', {hub:'48'}));
def(139, end('dead', 'The Shark-Kin feast on the Merfolk, and on you.'));
def(140, flag('l140'), item('Potion of Luck'), note('The Potion of Luck can be drunk at any time out of a fight: it restores half a die of lost Luck, rounded up.'), ch('A vial of blue liquid clamped in glassware.', ['Take the Blue Potion: Test your Skill', [SK(157, 182, 'Free the vial: Test your Skill')]], ['Leave it', 58]));
def(141, K('mustEat'), ch('A circular clearing with a stone archway.', ['Leave the woodland', 363], ['Explore the clearing very thoroughly', 122], ['Just wait', 249]));
def(142, K('race', {sk:11, y:391, n:332, q:'Your Attack Strength against the Master of Fire’s (Skill 11)'}));
def(143, K('mustEat'), ch('Nothing of obvious value in the shrine.', ['Try to clean up the shrine', 195], ['Leave and set off to the east', 390]));
def(144, ch('Another long passageway: a black door ahead, a rosewood door, a brown door and stone steps.', ['Open the black door', 381], ['Open the brown door', 215], ['Open the rosewood door', 71], ['Descend the stairs', 322], ['Head for the yellow haze', 340]));
def(145, item('Glass bottle', 'Rope', 'Green Cream (145)'), ch('You salvage a bottle, a rope and a vial of green cream.', ['Check the magical symbol', 97, '!f:s97'], ['Open the other cabin door', 114, '!f:c114'], ['Leave the ship', 272]));
def(146, ch('A door traced with a silvery spider’s web.', ['Open it anyway', 349], ['Open the door opposite', 211, '!f:d211'], ['Open the door opposite the one you came in by', 310]));
def(147, ch('The fork in the trail.', ['The south-western route', 69], ['The south-eastern fork', 372]));
def(148, ch('A Skeleton Warrior rises from the sacking.', ['Dash for the staircase: Test your Skill', [SK(341, 171, 'Reach the stairs first: Test your Skill')]], ['Fight the Warrior', 171]));
def(149, ch('A ball of blackness flies at you.', ['Add up the digits of your Diamond’s carats and turn there', [K('pz', {a:0, key:'diamond', q:'The sum of the digits of the carats (turn to that number)'})], 'has:Diamond'], ['You have no Diamond', 217]));
def(150, st(3, 'the Fire Ruby'), K('pres', {by:1}), to(196));
def(151, item('Bag of spikes and rods'), ch('You take a bag of metal spikes and rods.', ['Kill the creature in this room', 125, '!f:k125'], ['Leave and search elsewhere in the dungeon', 106]));
def(152, luck([unflag('gunk')], [flag('gunk'), note('Blinded by the gunk: −1 to your Attack Strength against the Octopus.')], 'Avoid the Octopus’s gunk: Test your Luck'), ch('A Squirting Octopus rises from the water.', ['Use your fishing net', 305, 'has:Fishing net'], ['Fight it', 77]));
def(153, ch('You push on the door.', ['Multiply your sapphire’s facets by seven and turn there', [K('pz', {a:0, key:'sapph7', q:'Sapphire facets × 7 (turn to that number)'})], 'has:Sapphire'], ['You have no sapphire', 191]));
def(154, ch('A T-junction: doors left and right, a staircase ahead.', ['Open the right-hand door', 255, '!f:d255'], ['Open the left-hand door', 61, '!f:d61'], ['Climb the staircase', 302]));
def(155, fight(foe('Giant Roc', 9, 14), {skMod:-1, note:'The downbeat of its wings: −1 to your Attack Strength.', win:[{t:'prov', n:3}, gold(3), item('Glass bottle'), to(2)]}));
def(156, K('back', {hub:'394'}));
def(157, item('Blue Potion'), note('You may drink the Blue Potion at any time, even at the start of a fight; the guide offers it and turns to 237 for its effects.'), to(58));
def(158, SK([], [st(-2, 'a fall down the chute')], 'Climb down the chute: Test your Skill'), to(210));
def(159, ch('Choose your strategy against the Bronze Manikin.', ['Fight all-out (a fiery missile hits you if it rolls 18 or more)', [fight(foe('Bronze Manikin', 8, 9), {manikin:'all', postRound:'manikinR', onWound:'manikinW', win:194})]], ['Dodge the missiles (−1 to your Attack Strength)', [fight(foe('Bronze Manikin', 8, 9), {manikin:'dodge', skMod:-1, onWound:'manikinW', win:194})]]));
def(160, flag('b160'), SK([], [st(-2, 'the Fire Elemental')], 'React to the pillar of flame: Test your Skill'), iff('magicSword', 269, 330));
def(161, K('back', {hub:'48'}));
def(162, end('dead', 'The alligator’s teeth sink into your thigh.'));
def(163, iff('f:etherOil', 312, 278));
def(164, K('tri164', {win:286}));
def(165, end('dead', 'The gargoyle-face turns into a demon and rips your arm.'));
def(166, ch('The storm breaks over the lighthouse; set off south-west across the moorland.', ['A stone building to the east', 18], ['Woodland to the south-west', 57], ['A hillock due south', 186], ['Marshland further south', 6]));
def(167, K('pres', {by:1}), K('initUp', {k:'lk'}), to(322));
def(168, ch('You leave the hermit.', ['Explore the woodlands further', 141], ['Leave them altogether', 363]));
def(169, ch('There is no other exit, and the amoeba grows hostile.', ['Feed it', 130], ['Attack it', 189]));
def(170, lk(1, 'an important find'), K('pres', {by:1}), item('Sapphire (50 facets)', 'Topaz (24 facets)', 'Magic Stone (100 specks)', 'Scroll of the Incantation of Light', 'Silver Skeleton Key'), iff('f:fElem', 281, 31));
def(171, fight(foe('Skeleton Warrior', 8, 6), {edgeRes:1, note:'Enchanted against edged weapons: each hit with a sword or knife does only 1 Stamina; a stone axe does the normal 2.', win:[ch('The Skeleton Warrior falls.', ['Continue upwards and open the trapdoor', 341], ['Return to the ground floor and descend to the dungeons', 2])]}));
def(172, flag('knowZira'), note('The Master of Fire’s name is Ziraphelis; the Brass Orb, if smashed on the ground, makes a barrier against magic.'), ch('There is much to think about.', ['Open the door across the study', 317, '!f:d317'], ['Open the door beyond the water-filled room', 366], ['Leave and search elsewhere', 106]));
def(173, fight(foe('Shark-Kin', 9, 9), {skMod:-1, note:'Waist deep in water: −1 to your Attack Strength.', win:[K('presT', {y:253, n:347, q:'Roll two dice against your Presence'})]}));
def(174, drop('Spectrebane'), flag('bane'), ch('Your sword glows with Spectrebane.', ['Drink a Blue Potion', 117, 'has:Blue Potion'], ['Run at the Dire Spectre to attack', 54]));
def(175, ch('A Pitcher Plant with golden fluid that protects against magical fire.', ['Collect it in an empty glass bottle', [K('dropRe', {re:'^(Empty potion bottle|Glass bottle)$'}), item('Pitcher Plant Liquid'), to(283)], 'bottle'], ['Empty a bottle of liqueur or olive oil and collect it in that', [K('emptyFor'), item('Pitcher Plant Liquid'), to(283)], 'liqOrOil'], ['Don’t collect it', 283]));
def(176, K('nextMinus'), note('Nauseated: −1 to your Attack Strength in your next combat.'), to(106));
def(177, iff('magicSword', fight(foe('Barrow Spirit', 10, 8), {win:361}), [st(-2, 'the Spirit’s strike'), to(20)]));
def(178, ch('Claw marks on one tomb’s lid.', ['Prise open the lid of that tomb', 223], ['Open one of the other tombs', 353], ['Leave the crypt', 277]));
def(179, ch('The spirits are fading.', ['Sacrifice 1 Presence to hear more about Molander', [K('pres', {by:-1}), to(28)]], ['Sacrifice 1 Presence to hear more about the Master of Fire', [K('pres', {by:-1}), to(192)]], ['Go down to the next dungeon level', 322]));
def(180, K('provUp', {n:4}), ch('The spartan kitchens of the monastery.', ['Go down the stairs', 45], ['Open the door opposite', 398, '!f:d398'], ['Set off down the passage towards the T-junction', 154]));
def(181, flag('bonusAS'), note('+1 to your Attack Strength in every combat for the rest of the adventure.'), to(245));
def(182, flag('fire58', 1), note('Fire spreads: you may look at only one more thing in the laboratory.'), to(58));
def(183, K('back', {hub:'394'}));
def(184, st(-3, 'three magical darts'), K('homun184'));
def(185, ch('A stone pillar in a magic circle animates as an Earth Elemental.', ['Step into the magical circle', 205], ['Leave and open the door along the left-hand passage', 252, '!f:d252'], ['Return to the main passageway and search elsewhere', 23]));
def(186, ch('From the hillock you see almost all of Solani; bones rise round you.', ['Stay and fight the undead', 389], ['Make a run for it', 370]));
def(187, drop('Brass Orb (63)'), to(17));
def(188, st(-4, 'dehydration'), lk(1, 'avoiding the snake'), ch('A cluster of Pitcher Plants.', ['Turn to the page on Pitcher Plants in your herbiary', [K('pz', {a:175, q:'The page on Pitcher Plants (turn to that number)'})], 'has:Herbiary (80)'], ['You don’t have this book', 283]));
def(189, ch('The Mutant Amoeba: a knife or sword does only 1 Stamina per hit.', ['Fight with your sword or knife', [fight(foe('Mutant Amoeba', 8, 11), {amoeba:1, onWound:'amoebaW', note:'Your blade does only 1 Stamina. When it wins a round, roll one die: half, rounded up, is the Stamina you lose; a 6 costs 4.', win:[ch('The Amoeba is dead.', ['Search this chamber', 209], ['Force the door open and search elsewhere', 231])]})]], ['Use your shield as a weapon (2 per hit, −1 to your Attack Strength)', [fight(foe('Mutant Amoeba', 8, 11), {amoebaShield:1, skMod:-1, onWound:'amoebaW', note:'The shield does 2 Stamina. When it wins a round, roll one die: half, rounded up, is the Stamina you lose; a 6 costs 4.', win:[ch('The Amoeba is dead.', ['Search this chamber', 209], ['Force the door open and search elsewhere', 231])]})], 'has:Shield']));
def(190, K('wightSkill'), to(135));
def(191, st(-2, 'the wave'), flag('wave191'), iff('magicSword', iff('f:blackMark', 235, 32), end('dead', 'You cannot harm the Spectre of the Master of Waters.')));
def(192, ch('“If only the Crystals were collected…”', ['Add up the facets of your Sapphire, Topaz, Tiger Eye and Ruby, double it and turn there', [K('pz', {a:0, key:'four', q:'All the facets × 2 (turn to that number)'})], 'fourGems'], ['You don’t have them', 167]));
def(193, SK(ch('You vault across to the upper stairs.', ['Open the closed door', 325], ['Push open the door which is slightly ajar', 336]), 392, 'Vault across the landing: Test your Skill, adding 2', 2));
def(194, K('sk194', {to:355}));
def(195, ch('Clean and repair the shrine: you need a pot of glue and a liquid (a potion, olive oil, grog or a full bottle of Monks’ Herbal Liqueur).', ['Use the glue and a liquid', [K('useLiquid195'), to(274)], 'shrine195'], ['You don’t have them, or prefer not to: head eastwards', 390]));
def(196, K('race', {sk:11, y:295, n:229, q:'Your Attack Strength against the Master of Fire’s (Skill 11)'}));
def(197, item('Shield'), gold(2), K('mustEat'), ch('A shield and 2 Gold Pieces.', ['Follow the tunnel in the opposite direction', 75], ['Ascend the chute and travel eastwards', 334]));
def(198, ch('A luxurious study: two swords above the fireplace and a small locked chest.', ['Take down a sword to examine it', 103, '!f:swords103'], ['Force open the chest', 115, '!f:c115'], ['Leave and search elsewhere', 79]));
def(199, SK([flag('acid199'), note('The Master of Fire will have 4 less Stamina when you fight him.')], [], 'Throw the acid: Test your Skill'), to(17));
def(200, ch('Caltarelair halts his incantation.', ['You know the number of runes on the door of the Chamber of Elements: turn to it', [K('pz', {a:0, key:'runes', q:'The number of runes on the door (turn to that number)'})], 'f:knowRunes'], ['You don’t: fight', 44]));
def(201, ch('The Hydra-Snake (Skill 8, Stamina 11) has two heads: each round both heads roll against you, and only the highest of the three totals does damage.', ['Strike at one head (6 damage severs it; then it has one attack)', [K('tri', {att:[['First head', 8], ['Second head', 8]], tgt:'First head', tst:6, then:[fight(foe('Hydra-Snake', 8, 11), {win:[ch('The Hydra-Snake is dead.', ['Press on towards the building in the distance', 365], ['Backtrack east towards the black tower', 124])]})]})]], ['Strike at the body (two attacks until it dies)', [K('tri', {att:[['First head', 8], ['Second head', 8]], tgt:'Hydra-Snake', tst:11, win:[ch('The Hydra-Snake is dead.', ['Press on towards the building in the distance', 365], ['Backtrack east towards the black tower', 124])]})]]));
def(202, item('Pot of glue', 'Sword'), gold(6), iff('f:bottleDive', 279, 387));
def(203, st(4, 'the port'), flag('courage', 2), note('+1 to your Attack Strength for your next two combats.'), ch('The port is refreshing.', ['Drink some brandy', 123], ['Burn the painting', 335, '!f:p335'], ['Leave and try elsewhere', 79]));
def(204, K('give204'));
def(205, flag('fElem'), iff('magicSword', fight(foe('Earth Elemental', 14, 22), {foeDmg:4, myDmg1:1, flee:{to:[st(-4, 'a blow in the back'), to(23)], free:1, label:'Flee (it strikes your back for 4 Stamina)'}, note:'Its blows cost 4 Stamina; each of yours does only 1.', win:227}), [st(-4, 'the Elemental’s blows'), to(23)]));
def(206, ch('Something evil lurks behind the door.', ['Leave the monastery and head elsewhere', 281], ['Slam the door into it and fight', [flag('slam206'), to(222)]]));
def(207, flag('know289'), ch('The gunk in the tank turns fresh and nutritious.', ['Break the glass of the tank straight away', 359], ['Go away and look for utensils to collect it, or leave it', 106]));
def(208, st(-3, 'a fall down the stairs'), to(218));
def(209, K('mustEat'), to(231));
def(210, iff('has:Lantern', [], [flag('dark'), note('Without a lantern your Skill counts 2 less in this dark tunnel.')]), ch('A dark tunnel at the bottom of the chute.', ['Take the right-hand passage', 320], ['Take the left-hand passage', 75], ['Climb out again and set off eastwards', [unflag('dark'), to(334)]]));
def(211, ch('Four chairs and four portraits; only the Master of Fire’s is intact.', ['Burn the portrait with your lantern and oil', 335, 'lanternOil'], ['Search through the room', 109], ['Leave and try somewhere else', 79]));
def(212, ch('The weather is worsening.', ['East towards the stone building', 18, '!f:v18'], ['South-west towards the woodlands', 57], ['South towards the central hillock', 186], ['Back to the lighthouse', 333, '!f:v333']));
def(213, flag('knowDust'), K('back', {hub:'48'}));
def(214, K('presT', {y:258, n:241, q:'Roll two dice against your Presence'}));
def(215, ch('A stony-plated skeletal guardian with a rune-inscribed sword stands before a brown crystalline door.', ['Attack it', 348], ['Return to the main passage and explore elsewhere', 23]));
def(216, item('Potion of Stamina'), {t:'prov', n:3}, note('The Potion of Stamina can be drunk at any time out of a fight: it restores up to half your Initial Stamina.'), to(285));
def(217, st(-5, 'the Dire Spectre’s chill'), ch('The Dire Spectre’s life-draining magic.', ['Drink a Blue Potion', 117, 'has:Blue Potion'], ['Attack the Spectre', 242], ['Coat your sword with Spectrebane', 174, 'has:Spectrebane']));
def(218, ch('A faint blue form guards a golden globe in the antechamber.', ['Try to talk with the spirit', 232], ['Attack it', 177], ['Leave this barrow', 20]));
def(219, ch('The passageway turns right to two doors.', ['Open the nearer door', 366], ['Try the door at the end', 49]));
def(220, item('Diamond (280 carats)'), to(167));
def(221, SK([], [st(-2, 'a gash on the rocks')], 'Climb down to the wreck: Test your Skill'), ch('A small chest, a fishing net and a large glass bottle lie on the sand below the wreck.', ['Dive for them', [K('dive221')]], ['Don’t dive', 387]));
def(222, K('zombie222'));
def(223, lk(-1, 'disturbing a good priest'), K('pres', {by:-1}), ch('Only dust and bones in the priest’s tomb.', ['Take some Tomb Dust', [item('Tomb Dust'), ch('With the Tomb Dust.', ['Open another tomb', 353], ['Leave the crypt', 277])]], ['Open another tomb', 353], ['Leave the crypt', 277]));
def(224, fight(foe('Black Skeleton', 9, 9), {bskel:1, postRound:'bskelFire', onRound:'bskelEnd', note:'A magic sword or stone axe does 2; an ordinary sword 1. Each round roll one die for its fire breath: 1–3 costs you 2 Stamina (+1 to the roll with a Fire Ruby).'}));
def(225, end('dead', 'Severed limbs overturn your boat and drag you down.'));
def(226, K('tri', {foes:[['First Two-headed Lizard Man', 8, 9], ['Second Two-headed Lizard Man', 8, 10]], win:380}));
def(227, ch('Nothing in the cabinet: no reward for overcoming an Elemental.', ['Return to the main passage', 23], ['Investigate the door in front of you along the short passage', 252, '!f:d252']));
def(228, st(-3, 'a fall in the slime'), ch('The Slimeworm sprays acid over you.', ['Attack the Slimeworm', 29], ['Flee down to the wreck', 291], ['Run away and find somewhere else to visit', 70]));
def(229, iff('n:orbShield>=1', K('orbUse'), st(-3, 'the cone of light')), to(375));
def(230, flag('knowKendris'), flag('knowCal'), flag('hermitName'), note('The scraps of paper name Caltarelair and the hermit Ralsteen.'), ch('A torn-up diary of Brother Kendris.', ['Leave the monastery', 281], ['Head along the passage to the other door', 255, '!f:d255'], ['Go up the stairs', 302]));
def(231, ch('Out of the grotto.', ['Open the door with the brass plaque', 328, '!f:d328'], ['Search somewhere else', 106]));
def(232, st(-1, 'the chill'), ch('“Fool, I warned you.”', ['Attack the spirit', 177], ['Leave the barrow', 20]));
def(233, st(-2, 'the fall'), ch('A pitiful mutated creature restrained in a chair-and-harness.', ['Kill the restrained creature', 125], ['Search the rest of this chamber', 151], ['Leave and search elsewhere', 106]));
def(234, flag('both164'), to(164));
def(235, K('phase', {r:4, m:-1}), note('−1 to your Attack Strength for the first four rounds of the fight.'), to(32));
def(236, item('Grog'), {t:'prov', n:4}, note('The flask of grog can be drunk at any time out of a fight: +4 Stamina and +1 to your Attack Strength in your next combat.'), ch('A stout treasure chest with a brass lock.', ['Prise it open with your knife', 382], ['Don’t chance it', 356]));
def(237, flag('blueNext'), note('For the first four rounds of your next fight you strike twice: the guide rolls a second Attack Strength for you each round.'), ret);
def(238, flag('stoneskin', 1), note('Stoneskin: in each future combat the first blow that lands on you does no damage, until an opponent rolls an Attack Strength of 21 or more.'), to(334));
def(239, SK([st(-1, 'a splash of acid')], [st(-4, 'a gobbet of acid')], 'Run from the acid: Test your Skill'), to(248));
def(240, flag('vortex'), st(4, 'the spirits’ spell', {over:1}), note('+2 to your Skill for the coming combat.'), to(378));
def(241, fight(foe('Mutant Lizard Man', 7, 9), {win:[fight(foe('Second Mutated Lizard Man', 9, 9), {win:393})]}));
def(242, K('presT', {y:127, n:319, add:2, q:'Roll two dice and add 2, against your Presence'}));
def(243, K('mustEat'), ch('The cells hold nothing; you nap and wake hungry.', ['Return to the main passage and leave the building', 281], ['Open the door opposite', 180, '!f:d180'], ['Head along the main passage towards the T-junction', 154]));
def(244, ch('Do you know the name of the Master of Air?', ['Add up the letters of his name (A = 1 … Z = 26) and turn there', [K('pz', {a:99, q:'The total of the letters of his name (turn to that number)'})], 'f:knowRem'], ['You don’t know it: fight him', 265]));
def(245, item('Ruby (36 facets)', 'Tiger Eye'), K('mustEat'), to(390));
def(246, flag('knowElem'), K('back', {hub:'48'}));
def(247, item('Stone axe', 'Shield'), {t:'prov', n:5}, to(334));
def(248, st(-2, 'the slide down the chute'), to(224));
def(249, K('mustEat'), ch('It grows dark; nothing happens.', ['Find a safe place to sleep', 276], ['Wait here even longer', 26]));
def(250, K('missiles250'), ch('A Homunculus becomes visible and attacks.', ['Fight the Homunculus', 7], ['Fend it off and try to negotiate', 288]));
def(251, flag('parraine', 3), K('pres', {by:1}), note('Parraine’s Spirit will do you three services, offered at any time: cure a disease, make one hit in combat do 6 Stamina, or heal up to 8 Stamina (not during a fight).'), to(63));
def(252, flag('d252'), ch('A door with neither lock nor handle.', ['Say the password: multiply its letters by ten and turn there', [K('pz', {a:110, q:'Letters in the password × 10 (turn to that number)'})], 'f:knowElem'], ['Go back to the door at the bend', 185], ['Return to the main passage and search elsewhere', 23]));
def(253, ch('The Merman leader waves his warriors to silence.', ['Turn to the number of links of your Gold Chain', [K('pz', {a:96, q:'The number of links in the chain (turn to that number)'})], 'has:Gold Chain'], ['You have no Gold Chain', 285]));
def(254, fight(foe('Great Moray Eel', 8, 11), {freeHit:1, note:'You strike at once: the guide takes 2 from it before the first round.', win:153}));
def(255, flag('d255'), ch('A tiny trapdoor under a carpet; it opens only for a Gold Key.', ['Double the number of the paragraph where you found the Gold Key and turn there', [K('pz', {a:80, q:'Twice the paragraph of the Gold Key (turn to that number)'})], 'has:Gold Key (40)'], ['Leave the monastery', 281], ['Set off down the passage to the other door', 61, '!f:d61'], ['Climb the stairs', 302]));
def(256, to(121));
def(257, K('spectreFight'));
def(258, st(4, 'snake meat'), ch('The Lizard Men warn of hostile Lizard Men on the trail.', ['Continue along the trail anyway', 241], ['Backtrack and take the south-western trail', 69], ['Backtrack and use the rope-bridge', 84]));
def(259, flag('l259'), item('Ethereal Oil (2 doses)'), note('Ethereal Oil: mixed with Tomb Dust it makes Spectrebane (+1 damage to a Spectre for the first five rounds of a fight); rubbed on your skin it makes you ethereal where the book offers it.'), to(58));
def(260, ch('The Master of Fire’s body begins to stir in the ring of flame. You may take one action first.', ['Take offensive action at once', 86], ['Take one preparatory action first', [K('prep260'), to(17)]]));
def(261, flag('t261'), item('Rope', 'Wooden pole'), {t:'prov', n:4}, ch('Back in the lighthouse.', ['Climb the stairs', 376, '!f:v376'], ['Leave and make for the wreck', 291, '!f:w291'], ['Leave and find somewhere else to visit', 70]));
def(262, K('presT', {y:19, n:303, add:2, q:'Roll two dice and add 2, against your Presence'}));
def(263, ch('A charred door bathed in a magical glow: a trap you don’t know how to remove.', ['Risk the trap', 342], ['Investigate the door opposite', 317, '!f:d317'], ['Open the door just beyond the water-filled room', 366], ['Search somewhere else on this level', 106]));
def(264, iff('magicSword', 368, 12));
def(265, iff('magicSword', fight(foe('Master of Air', 10, 11), {air265:1, postRound:'air265', note:'If he wins round 1, a Wind Wall costs you 3 more; round 2, a bola of air costs 2 more and −2 to your Attack Strength in round 3.', win:23}), 11));
def(266, ch('To use the Axeplant you need a pestle and mortar and a few drops of oil.', ['Make Blade Venom (pestle and mortar, and lantern or olive oil)', [item('Blade Venom'), note('Blade Venom: apply it before a combat for +1 damage on each hit in that one fight.'), to(124)], 'venom'], ['You don’t have these: continue east', 124]));
def(267, item('Rope'), ch('The broken bell has a length of rope.', ['Search the straw and branches', 155], ['Descend the stairs to the dungeons', 2]));
def(268, fight(foe('Bronze Manikin', 8, 9), {onWound:'manikinW', win:[ch('The manikin is destroyed.', ['Examine the swords', 103, '!f:swords103'], ['Leave and search elsewhere', 79])]}));
def(269, fight(foe('Fire Elemental', 9, 12), {postRound:'heat269', flee:{to:[st(-2, 'a blow in the back'), K('dropMagicSword'), to(374)], free:1, label:'Throw your Magic Sword outside and flee'}, note:'After the fifth round you lose 1 Stamina each round from the heated metal.', win:287}));
def(270, ch('The small back door is rusty shut.', ['Oil the hinges and lock with olive oil or lantern oil', [K('useOil270'), to(380)], 'oil'], ['Make for the large front door', 226], ['Back away and search the cliffs', 24]));
def(271, flag('acid199'), ch('The acid ruins his spell-casting (4 off his Stamina).', ['Dive down the left-hand stairs', 98], ['The right-hand stairs', 248]));
def(272, st(-3, 'fatigue'), ch('Skeletal arms grab at your boat in the seaweed.', ['Use your fishing net', 298, 'has:Fishing net'], ['Fight off the bizarre attack', 318], ['Jump into the shallow water and fight your way ashore', 225]));
def(273, flag('l273'), K('acid273'), to(58));
def(274, K('mustEat'), st(4, 'a night’s rest'), ch('The restored statues glow with passing light. Place your hands on:', ['Cheelah, goddess of luck', 329], ['Hamasksis, god of learning', 309], ['Telak, god of courage', 181], ['Galana, goddess of health and fertility', 21], ['The faceless crystal statue', 245]));
def(275, K('redSkel'));
def(276, st(2, 'a peaceful night'), K('mustEat'), to(363));
def(277, ch('Back in the main passage.', ['Open the door at the far end of the passage', 385, '!f:d385'], ['Descend the steps', 56], ['Try to pass through the screen of light', 37]));
def(278, end('dead', 'The Dire Spectre dominates your mind.'));
def(279, item('Olive oil'), to(387));
def(280, iff('f:manikinWith', 159, 194));
def(281, ch('Outside the monastery.', ['Relight the lighthouse beacon with your Magic Stone (you eat a meal on the way)', [K('mustEat'), to(100)], 'stone100'], ['North-east to the lighthouse', 333], ['West to the woodlands', 57, '!f:v57'], ['South-west to a grassy hillock', 186], ['Southwards to some marshland', 6]));
def(282, st(-4, 'the exploding web'), to(198));
def(283, K('mustEat'), ch('Out of the swamp at its south-western border.', ['Towards the cliffs', 41], ['Across the plain towards the building in the west', 201], ['Across the plain towards the black tower', 124]));
def(284, flag('l284'), ch('A locked chest that seems trapped.', ['Prise it open with your knife', 297], ['Leave it', 58]));
def(285, ch('The Mermen tell of a secret entrance in the cliffs below the black tower.', ['Head south-west towards the distant building', 201], ['Head east to the black tower', 124]));
def(286, ch('The wrecked shrine.', ['Try to repair and clean the shrine', 195], ['Search through the debris thoroughly', 143], ['Leave the shrine and set off eastwards', 390]));
def(287, K('shieldIfNone'), ch('Only a shield for your pains.', ['Climb a tree and get some sleep', 276], ['Enter the right-hand barrow', 38, '!f:b38'], ['Enter the large central barrow', 59]));
def(288, st(-2, 'the Homunculus strikes'), to(7));
def(289, flag('r289'), ch('A huge sealed glass tank of rotting green slime with one inlet valve.', ['Put something into the inlet valve', 51], ['Break the glass of the tank', 176], ['Leave and search elsewhere', 106]));
def(290, drop('Green Cream (145)'), K('presT', {y:206, n:222, q:'Roll two dice against your Presence'}));
def(291, flag('w291'), ch('A small rowing boat on the shore; the wreck is breaking up.', ['Row out to the wreck', 367], ['Explore elsewhere', 70]));
def(292, ch('Halfway along the corridor of Red Skeletons.', ['Add the facets of your Sapphire, Topaz, Fire Ruby and Tiger Eye, halve it and turn there', [K('pz', {a:0, key:'half4', q:'All the facets ÷ 2 (turn to that number)'})], 'fourGems'], ['You don’t have them all', [st(-2, 'a skeleton’s sword'), to(275)]]));
def(293, K('back', {hub:'48'}));
def(294, K('mustEat'), to(345));
def(295, to(375));
def(296, to(286));
def(297, st(-1, 'a dart trap'), ch('Choking gas fills the room.', ['Flee the room at once', 106], ['Close the lid, breathing more fumes', 324]));
def(298, drop('Fishing net'), to(166));
def(301, iff('n:orbShield>=1', K('orbUse'), stDieS('a blast of flame')), K('bskelCont', {win:346}));
def(302, ch('A magical pentagram on the landing.', ['Leave the monastery', 281], ['Walk into the pentagram', 392], ['Try to remove the pentagram', 3], ['Attempt to vault over the pentagram', 193]));
def(303, st(-3, 'magical missiles'), ch('The apprentice flings more missiles.', ['Fight him', 395], ['Keep parleying', [K('presT', {y:19, n:395, q:'Roll two dice against your Presence'})]]));
def(304, ch('The Elemental cannot leave its bonded area.', ['Ask for material aid', 247], ['Ask for magical aid', 238], ['Attack the Elemental', 358], ['Leave, climb the chute and set off eastwards', 334]));
def(305, iff('f:gunk', note('Your vision is too poor: the net misses.'), [flag('netSnare'), note('The net partially snares the Octopus: −2 to its Attack Strength.')]), to(77));
def(306, flag('o306'), {t:'restore', a:['st']}, item('Decanter'), to(110));
def(307, ch('Out of the barrow fight.', ['Leave the barrow', 20], ['Explore further with your lantern', 218, 'has:Lantern'], ['Explore further without a lantern', 208, '!has:Lantern']));
def(308, iff('n:orbShield>=1', K('orbUse'), iff('ruby', st(-2, 'the flames'), st(-3, 'the flames'))), to(196));
def(309, to(245));
def(310, ch('A sealed door: only a diamond lets you through.', ['Turn to the number of your diamond’s carats', [K('pz', {a:0, key:'carats', q:'The carats of your diamond (turn to that number)'})], 'has:Diamond (280 carats)'], ['You have no diamond', [end('dead', 'Without a diamond you cannot go on.')]]));
def(311, K('ratTail'), to(345));
def(312, ch('You are ethereal and face the Dire Spectre.', ['Throw acid at the Dire Spectre', 149, 'acid'], ['Drink a Blue Potion', 117, 'has:Blue Potion'], ['Attack the Dire Spectre', 54], ['Coat your sword with Spectrebane', 174, 'has:Spectrebane']));
def(313, K('mustEat'), item('Pestle and mortar'), ch('A scratched map on the cellar wall.', ['Open the door opposite', 398, '!f:d398'], ['Leave the monastery', 281], ['Go further in towards the T-junction', 154]));
def(314, flag('knowRunes'), flag('knowRem'), to(23));
def(315, note('Lung Rot: every time you meet a creature, even without fighting it, you lose 2 Stamina (the guide takes it at the start of each fight).'), to(384));
def(316, ch('A fire-blasted chamber; a wooden staircase to a trapdoor and a pile of sacking.', ['Walk across to the wooden staircase', 35], ['Descend the staircase to the dungeons', 2]));
def(317, flag('d317'), {t:'restore', a:['st']}, K('provUp', {n:12}), ch('A storeroom full of preserved food.', ['Open the door opposite across the study', 263, '!f:d263'], ['Open the door beyond the water-filled room', 366], ['Search elsewhere on this level', 106]));
def(318, fight(foe('Mass of skeletal arms', 8, 99), {noDmg:1, rounds:6, after:166, note:'Six rounds to reach the shore: you cannot destroy the arms; each round you lose costs 2 Stamina.'}));
def(319, st(-3, 'the barrier of bone shards'), to(257));
def(320, flag('d320'), ch('A dark cavern of skeletons and rusted armor.', ['Search this chamber', 197], ['Follow the tunnel ahead', 75], ['Climb back up the chute and set off eastwards', 334]));
def(321, K('mustEat'), to(345));
def(322, iff('has:Lantern', [], [flag('dark322'), note('Without a lantern: −1 to your Attack Strength in every fight on this level.')]), ch('A fireball-blasted passage with three doors and two passages.', ['Open the door opposite', 371, '!f:r371'], ['Open the left-hand door', 352, '!f:r352'], ['Open the right-hand door', 289, '!f:r289'], ['Follow the passage to your right', 78, '!f:r78'], ['Follow the passage to your left', 219, '!f:r219']));
def(323, to(63));
def(324, K('lid324'));
def(325, flag('d325'), K('mustEat'), ch('A dormitory with nothing of use.', ['Go to the open door and the room beyond', 336], ['Leave the monastery (you have fought an Elemental here)', 281, 'f:fElem'], ['Leave the monastery (no Elemental yet)', 31, '!f:fElem']));
def(326, K('pres', {by:1}), K('actions326', {n:5}), to(163));
def(327, end('dead', 'Alligators drag you down in the swamp.'));
def(328, flag('d328'), ch('A magically trapped door with a gargoyle plaque.', ['Sapphire, not knowing the Master of Waters’ name: turn to its facets', [K('pz', {a:50, q:'Your sapphire’s facets (turn to that number)'})], 'has:Sapphire (50 facets)'], ['You know his name and have no sapphire: turn to his name’s number (A = 1 … Z = 26)', [K('pz', {a:82, q:'The number of his name (turn to that number)'})], 'f:knowMol'], ['You know his name and have a sapphire: add the two', [K('pz', {a:132, q:'Name number + facets (turn to that number)'})], ['f:knowMol', 'has:Sapphire (50 facets)']], ['You have neither but open the door anyway', 165], ['Back off and search elsewhere', 106]));
def(329, K('initUp', {k:'lk', full:1}), to(245));
def(330, st(-4, 'blows on your back as you flee'), ch('Safe outside the barrow.', ['Climb a tree and get some sleep', 276], ['Enter the right-hand barrow', 38, '!f:b38'], ['Enter the large central barrow', 59]));
def(331, K('back', {hub:'168'}));
def(332, iff('n:orbShield>=1', K('orbUse'), [st(-2, 'the freezing fog'), K('nextMinus')]), to(39));
def(333, flag('v333'), ch('The lighthouse door bangs open in the wind; a wreck lies in the bay.', ['Open the door and enter the lighthouse', 299], ['Descend and investigate the wreck', 291, '!f:w291'], ['Leave and find somewhere else to visit', 70]));
def(334, ch('Less than a kilometer from the tall black tower; a flying creature circles above.', ['You have Parraine’s Spirit with you', 53, 'f:parraineBones'], ['Make straight for the tower', 128], ['Go to the top of the cliffs a little way from the tower', 24]));
def(335, flag('p335'), st(-4, 'the portrait spits fire'), ch('The portrait burns.', ['Search the room', 109], ['Leave and try elsewhere', 79]));
def(336, ch('Something scrabbles behind a curtain in the meditation chamber.', ['Leave the monastery (you have fought an Elemental here)', 281, 'f:fElem'], ['Leave the monastery (no Elemental yet)', 31, '!f:fElem'], ['Attack the creature', 354], ['Go along the corridor and open the other door', 325, '!f:d325']));
def(337, ch('Outside the door with no lock and no handle.', ['Open the door at the junction passage', 185], ['Return to the main passageway and search elsewhere', 23]));
def(338, K('presT', {y:234, n:296, q:'Roll two dice against your Presence'}));
def(339, ch('Charred remains in a throne-like chair.', ['Inspect the body', 66], ['Leave and try elsewhere in the dungeon', 106]));
def(340, ch('A yellow-robed spirit sits at the base of a vortex and begins an incantation.', ['Attack him', 265], ['Flee from his spell', 11], ['You know his name: converse with him', 244]));
def(341, ch('The belfry: a shattered brass bell and piles of straw and branches.', ['Examine the broken bell', 267], ['Search the straw and branches', 155], ['Descend the staircase to the dungeons', 2]));
def(342, ch('The trapped portal.', ['Multiply your sapphire’s facets by six and turn there', [K('pz', {a:300, q:'Sapphire facets × 6 (turn to that number)'})], 'has:Sapphire (50 facets)'], ['You have no sapphire', 119]));
def(299, ch('A Slimeworm at the base of the lighthouse.', ['Attack the Slimeworm', 29], ['Dodge it and run up the stairs', 228], ['Run away and descend to the wreck', 291], ['Run away and find somewhere else to visit', 70]));
def(300, st(-5, 'the magical ward'), K('mustEat'), to(172));
def(343, st(-2, 'a raking claw'), fight(foe('Sea Zombie', 8, 9), {win:[ch('The first mate’s corpse lies still.', ['Climb to the crow’s nest', 5], ['Go down the steps below deck', 52], ['Get off the ship and leave this area', 272])]}));
def(344, drop('Blue Potion'), item('Empty potion bottle'), note('You must open the red door at once, with no other action first.'), flag('noPrep'), to(260));
def(345, roll('1d6', [[1, 1, 321], [2, 3, 294], [4, 6, 43]], 'Roll one die on the twisting trail'));
def(346, ch('The Master of Fire weaves another spell behind his ring of fire.', ['Double the number of the paragraph where you found the Brass Orb and turn there', [K('pz', {a:126, q:'Twice the paragraph of the Brass Orb (turn to that number)'})], 'has:Brass Orb (63)'], ['Throw acid at him', 142, 'acid'], ['Run at him with a weapon', 364], ['Use a crystal or diamond here', 25]));
def(347, gold(3), ch('The Mermen swim away.', ['Head south-west to the distant building', 201], ['Head east to the black tower', 124]));
def(348, fight(foe('Bone Golem', 8, 9), {foeDmg:3, note:'Each blow of its runesword costs you 3 Stamina.', win:388}));
def(349, ch('The spider-web door.', ['Multiply your ruby’s facets by ten and turn there', [K('pz', {a:360, q:'Ruby facets × 10 (turn to that number)'})], 'has:Ruby (36 facets)'], ['You have no ruby', 282]));
def(350, iff('magicSword', iff('f:blackMark', 235, 32), end('dead', 'Without a magic sword the Spectre hunts you down.')));
def(351, ch('A rowing-boat wreck on the rocks below the cliff.', ['Walk down the path to the wreck', 221], ['Veer east into the main moorland', 90], ['Head towards the lighthouse', 333]));
def(352, flag('r352'), ch('A locked door with a large warning rune.', ['Force it open anyway', 233], ['Think better of it', 106]));
def(353, flag('lungRot'), note('You have Lung Rot.'), K('skel353'));
def(354, fight(foe('Father Honorton', 10, 12), {win:170}));
def(355, ch('A corridor of red-boned skeletons in alcoves to a red door.', ['Use your Blue Potion', 344, 'has:Blue Potion'], ['Run full pelt for the door', 62], ['Attack the Red Skeleton in the first alcove', 275], ['Walk quietly and hope they don’t animate', 292]));
def(356, ch('Where now on the ship?', ['Search the forward hold', 85, '!f:h85'], ['Study the magical symbol', 97, '!f:s97'], ['Open the other cabin door', 114, '!f:c114'], ['Leave the ship and return to shore', 272]));
def(357, flag('o357'), st(-2, 'the jolt'), K('nextSkMinus'), to(110));
def(358, iff('magicSword', fight(foe('Earth Elemental', 14, 22), {foeDmg:4, win:[lk(-1, 'attacking the Elemental'), to(334)]}), end('dead', 'Without a magic sword the Earth Elemental destroys you.')));
def(359, K('fillSlime'), to(106));
def(360, drop('Ruby (36 facets)'), item('Fire Ruby (60 facets)'), to(198));
def(361, ch('“I am named Parraine.” The Spirit offers you its service if you will bury its bones on the Plain of Swords.', ['Accept Parraine’s service', 251], ['Refuse it', 323]));
def(362, ch('Convert the wizard’s name to a number (A = 1 … Z = 26) and double it.', ['You know his name: turn to that number', [K('pz', {a:200, q:'The number of his name × 2 (turn to that number)'})], 'f:knowCal'], ['You don’t know it', 134]));
def(363, ch('Leaving the woodlands for somewhere new.', ['North along the coastline', 351], ['North-east into the moorland', 90], ['East to a central hillock', 186], ['Southwards into the marshlands', 6]));
def(364, iff('n:orbShield>=1', [K('orbUse'), to(39)], ch('He flings a bolt of lightning.', ['Spend 1 Luck to dodge it', [lk(-1, 'dodging the bolt'), to(39)], 'lk>=1'], ['Take it: lose 2 Stamina', [st(-2, 'the lightning bolt'), to(39)]])));
def(365, ch('Two outsize Skeletons patrol a grey stone building.', ['Make a dash to the door', 338], ['Attack one of the Skeletons', 164], ['Back off and make your way east to the black tower', 390]));
def(366, flag('know397'), ch('Stone steps lead down towards a red glow and a blast of heat.', ['Descend now and face the Master of Fire', 397], ['Close the door and try the one at the end of the passage', 49], ['Search elsewhere in the dungeon', 106]));
def(367, ch('Aboard the wrecked sailing ship.', ['Investigate the hold', 343], ['Climb to the crow’s nest', 5], ['Descend the steps below decks', 52]));
def(368, fight(foe('Earth Elemental', 10, 14), {win:[ch('A corridor with two doors; growling behind the open one.', ['Leave the monastery', 281], ['Open the closed door', 325], ['Go to the slightly open door', 336])]}));
def(369, flag('manikinWith'), item('Bronze Manikin'), ch('The manikin follows you.', ['Take down the swords to examine them', 103, '!f:swords103'], ['Leave and search elsewhere', 79]));
def(370, luck([st(-2, 'blows from skeletons')], [st(-6, 'blows from skeletons')], 'Run from the skeletons: Test your Luck'), to(34));
def(371, flag('r371'), ch('A fire-blasted room.', ['Search here', 339], ['Go back and search elsewhere', 106]));
def(372, st(-3, 'exhaustion'), ch('A tall Lizard Man watches you from the ferns.', ['Ignore him and walk on', 241], ['Greet him', 47], ['Attack him', 27], ['Backtrack and take the other fork', 69], ['Backtrack and take the rope-bridge', 84]));
def(373, {t:'prov', n:2}, gold(3), item('Empty potion bottle'), ch('The apprentice’s bedroom.', ['Open the other door along the passage', 15, '!f:d15'], ['Descend the stone steps', 56], ['Try the screen of blue light', 37]));
def(374, K('getMagicSword'), ch('You retrieve your cooled sword.', ['Climb a tree and get some sleep', 276], ['Enter the right-hand barrow', 38, '!f:b38'], ['Enter the large central barrow', 59]));
def(375, K('fireFight'));
def(376, flag('v376'), ch('A spinning glass globe at the top of the lighthouse.', ['Use the Incantation of Light: turn to the number of flecks in your Magic Stone', [K('pz', {a:100, q:'The flecks in the Magic Stone (turn to that number)'})], ['has:Magic Stone (100 specks)', 'has:Scroll of the Incantation of Light']], ['Descend to the wreck in the bay', 291, '!f:w291'], ['Investigate the trapdoor downstairs', 261, '!f:t261'], ['Leave and find somewhere else to visit', 70]));
def(377, flag('o377'), SK([], [st(-2, 'a blade trap')], 'Rifle through the desks: Test your Skill'), to(110));
def(378, fight(foe('Elemental Vortex', 9, 14), {vortex:1, postRound:'vortex21', note:'If the Vortex has an Attack Strength of 21, you are swept off your feet: −2 to your Attack Strength next round.', win:91}));
def(379, K('flee379'), ch('The guardian does not follow you outside.', ['North-east to the lighthouse', 333, '!f:v333'], ['West to the woodlands', 57, '!f:v57'], ['South-west to a grassy hillock', 186], ['South-west to some marshland', 6]));
def(380, ch('A quadrant chamber in the circular tower.', ['Search through the debris', 92], ['Take the staircase up', 316], ['Take the staircase down', 2]));
def(381, ch('A passageway curving left past a door.', ['Leave this passage and check elsewhere', 23], ['Open the door directly ahead', 185], ['Open the door along the left-hand section', 252, '!f:d252']));
def(382, st(-3, 'the cutting blade'), item('Captain’s cutlass', 'Shield'), gold(7), note('The Captain’s cutlass is a Magic Sword: +1 to your Attack Strength.'), ch('With the Captain’s cutlass.', ['Search the forward hold', 85, '!f:h85'], ['Study the magical symbol', 97, '!f:s97'], ['Leave the ship and return to shore', 272]));
def(383, K('mustEat'), item('Glass bottle', 'Glass bottle'), ch('The Master of Water’s alchemical laboratory.', ['Explore further', 58], ['Search elsewhere on this level', 106]));
def(384, ch('The trail forks; a rope-bridge of vines leads south overhead.', ['Take the south-western trail', 69], ['Take the south-eastern trail', 372], ['Climb up to the rope-bridge', 84]));
def(385, flag('d385'), ch('A locked door.', ['Force it open (two dice + 2 against your Skill, as many tries as you need)', [K('force385', {to:250})]], ['Open the other door along the passage', 15, '!f:d15'], ['Descend the steps', 56], ['Try to get past the screen of blue light', 37]));
def(386, flag('knowRem'), K('back', {hub:'48'}));
def(387, ch('Back on land after the wreck.', ['The barren moorland to the east', 90], ['The distant lighthouse', 333, '!f:v333'], ['The southern woodland', 57], ['The hill in the middle of the island', 186]));
def(388, ch('A ghostly grey-haired wizard chants in his lair.', ['You know his name: talk to him', 362], ['Attack him', 44], ['Flee from the spirit', 134]));
def(389, fight(foe('First Skeleton Group', 9, 10), {win:[fight(foe('Second Skeleton Group', 7, 9), {win:34})]}));
def(390, iff('f:lungRot', [st(-2, 'the ash and Lung Rot')]), ch('Clumps of axe-leaved Axeplant.', ['Turn to the page on the Axeplant in your herbiary', [K('pz', {a:266, q:'The page on the Axeplant (turn to that number)'})], 'has:Herbiary (80)'], ['You don’t have this book', 124]));
def(391, flag('acid199'), ch('He marshals a final spell.', ['Run at him with a weapon', 39], ['Use a crystal or diamond', 25], ['Use your Brass Orb: double the paragraph where you found it', [K('pz', {a:126, q:'Twice the paragraph of the Brass Orb (turn to that number)'})], 'has:Brass Orb (63)']));
def(392, st(-1, 'flying splinters'), ch('A hostile Earth Elemental bursts up through the landing.', ['Fight it', 264], ['Flee', 379]));
def(393, K('mustEat'), ch('A blasted plain; the black tower rises to the south.', ['Make for the black tower', 334], ['Set off westwards across the plain', 201]));
def(394, K('ask', {hub:'394', n:2, done:168, o:[['Curing diseases', 107], ['More about the wizards', 129], ['Other people on the island', 156], ['The marshlands', 183], ['General help and advice', 331]], q:'The hermit will tell you about two topics.'}));
def(395, fight(foe('Wizard’s Apprentice', 8, 9), {app395:1, onWound:'app395', note:'In the first two rounds, if he wins, his magical dart costs you 3 Stamina; after that his dagger does only 1.', win:373}));
def(396, st(-2, 'a twisted ankle'), {t:'prov', n:-2}, to(145));
def(397, fight(foe('Skeletal Mutant', 9, 12), {win:[ch('Doors on either side of the room.', ['The door to your right', 146], ['The door to your left', 211, '!f:d211'], ['The door ahead', 310])]}));
def(398, flag('d398'), ch('A warren of junior monks’ cells.', ['Spend some time searching the rooms', 243], ['Return to the main passage and leave the building', 281], ['Open the door opposite', 180, '!f:d180'], ['Head along the main passage towards the T-junction', 154]));
def(399, ch('A secret door into a magically lit passageway.', ['Open the door to your right', 15, '!f:d15'], ['Open the door at the end of the passageway', 385, '!f:d385'], ['Descend the steps', 56], ['Try to pass the screen of light', 37]));
def(400, end('win', 'The Dire Spectre is destroyed and the evil of Solani is ended.'));
const PG0 = 14, PGN = 131;
const PG = [0, 14, 15, 15, 15, 15, 16, 16, 16, 16, 17, 17, 17, 17, 18, 19, 19, 19, 19, 19, 20, 20, 20, 20, 20, 20, 20, 21, 21, 21, 21, 21, 22, 22, 23, 23, 23, 23, 24, 24, 24, 25, 25, 26, 26, 27, 27, 27, 28, 28, 29, 29, 29, 29, 29, 29, 30, 30, 30, 31, 31, 31, 32, 32, 32, 32, 33, 33, 33, 34, 34, 34, 35, 35, 35, 35, 35, 36, 36, 36, 36, 37, 37, 37, 38, 38, 39, 39, 39, 39, 40, 40, 40, 40, 41, 41, 41, 42, 42, 42, 43, 43, 43, 44, 44, 44, 44, 44, 44, 45, 45, 45, 45, 45, 46, 46, 47, 47, 47, 47, 47, 47, 47, 47, 48, 48, 48, 48, 49, 49, 50, 50, 50, 50, 50, 50, 51, 51, 51, 51, 51, 52, 52, 52, 53, 53, 53, 53, 53, 53, 54, 54, 54, 54, 54, 55, 55, 56, 56, 56, 56, 57, 57, 57, 57, 57, 57, 58, 58, 58, 58, 58, 59, 60, 60, 60, 61, 61, 61, 61, 62, 62, 62, 62, 63, 63, 64, 64, 64, 65, 65, 65, 65, 66, 66, 66, 66, 66, 67, 67, 67, 68, 69, 69, 69, 69, 69, 70, 70, 70, 70, 70, 71, 71, 71, 72, 72, 73, 73, 73, 73, 73, 74, 74, 74, 75, 75, 75, 75, 75, 76, 76, 76, 76, 77, 77, 77, 78, 78, 78, 78, 79, 80, 80, 80, 80, 80, 80, 81, 81, 81, 82, 82, 82, 83, 83, 84, 84, 84, 85, 85, 86, 86, 86, 86, 86, 87, 87, 88, 88, 89, 89, 89, 89, 89, 90, 91, 91, 91, 91, 92, 92, 92, 93, 93, 93, 94, 94, 94, 95, 95, 96, 96, 96, 96, 97, 97, 97, 97, 98, 98, 99, 99, 99, 99, 100, 100, 100, 100, 100, 101, 101, 101, 102, 102, 103, 103, 103, 103, 103, 103, 104, 104, 105, 105, 105, 106, 106, 107, 107, 107, 108, 108, 108, 109, 109, 109, 109, 109, 110, 110, 110, 111, 111, 111, 111, 111, 111, 112, 112, 112, 112, 112, 113, 113, 114, 114, 114, 115, 115, 115, 115, 117, 117, 117, 117, 118, 118, 119, 119, 120, 120, 120, 120, 120, 121, 121, 121, 121, 121, 122, 122, 122, 123, 123, 124, 124, 124, 124, 125, 125, 125, 125, 125, 126, 126, 126, 127, 128, 128, 128];
const PE = [0, 15, 15, 15, 15, 15, 16, 16, 16, 17, 17, 17, 17, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 20, 20, 20, 21, 21, 21, 21, 21, 22, 22, 23, 23, 23, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 27, 28, 28, 28, 29, 29, 29, 29, 29, 29, 30, 30, 31, 31, 31, 32, 32, 32, 32, 33, 33, 33, 34, 34, 34, 35, 35, 35, 35, 35, 35, 36, 36, 36, 36, 37, 37, 38, 38, 39, 39, 39, 39, 40, 40, 40, 40, 40, 41, 41, 42, 42, 42, 43, 43, 43, 44, 44, 44, 44, 44, 44, 45, 45, 45, 45, 45, 46, 46, 46, 47, 47, 47, 47, 47, 47, 47, 48, 48, 48, 48, 49, 49, 49, 50, 50, 50, 50, 50, 50, 51, 51, 51, 51, 52, 52, 52, 52, 53, 53, 53, 53, 53, 54, 54, 54, 54, 54, 55, 55, 56, 56, 56, 56, 56, 57, 57, 57, 57, 57, 58, 58, 58, 58, 58, 59, 60, 60, 60, 61, 61, 61, 61, 61, 62, 62, 62, 63, 63, 64, 64, 64, 64, 65, 65, 65, 65, 66, 66, 66, 66, 66, 67, 67, 68, 69, 69, 69, 69, 69, 70, 70, 70, 70, 70, 71, 71, 71, 72, 72, 72, 73, 73, 73, 73, 74, 74, 74, 75, 75, 75, 75, 75, 76, 76, 76, 76, 77, 77, 77, 77, 78, 78, 78, 79, 79, 80, 80, 80, 80, 80, 81, 81, 81, 82, 82, 82, 83, 83, 84, 84, 84, 85, 85, 85, 86, 86, 86, 86, 87, 87, 88, 88, 89, 89, 89, 89, 89, 90, 90, 91, 91, 91, 92, 92, 92, 92, 93, 93, 93, 94, 94, 95, 95, 95, 96, 96, 96, 96, 97, 97, 97, 98, 98, 99, 99, 99, 99, 99, 100, 100, 100, 100, 100, 101, 101, 102, 102, 103, 103, 103, 103, 103, 103, 104, 104, 104, 105, 105, 106, 106, 107, 107, 107, 107, 108, 108, 108, 109, 109, 109, 109, 110, 110, 110, 111, 111, 111, 111, 111, 111, 112, 112, 112, 112, 112, 113, 113, 114, 114, 114, 115, 115, 115, 115, 117, 117, 117, 117, 117, 118, 119, 119, 119, 120, 120, 120, 120, 121, 121, 121, 121, 121, 122, 122, 122, 123, 123, 124, 124, 124, 124, 125, 125, 125, 125, 125, 126, 126, 126, 127, 128, 128, 128, 128];
const RULINGS = [
  ['Presence', 'Your Presence is rolled with your other scores: one die, halved and rounded up, plus 4. It can rise above its Initial value but never above 12. Where the book says to roll two dice against your Presence, the guide asks you to roll.'],
  ['Knife and shield', 'You begin with only a knife. Until you have a sword, each time you hit an enemy the guide asks you to roll one die: 5 or 6 does the usual 2 Stamina, 1–4 only 1. Without a shield you have −1 to your Attack Strength.'],
  ['Meals you must eat', 'Where the book says you must eat a meal, the guide takes a Provision (or a bottle of slime) without giving Stamina. With nothing to eat you lose 2 Stamina instead. You may also eat at any time out of a fight for 4 Stamina; you can carry at most 12 Provisions.'],
  ['Lung Rot', 'While you have Lung Rot, the guide takes 2 Stamina at the start of each fight, as 315 says, and adds the extra losses the book gives for it.'],
  ['Turning to a number you work out', 'Where the book has you work out a number (the facets of your gems, a name turned into a number, a page in the herbiary, the links of a chain), the guide asks you for the number and turns there. A wrong number takes you wherever it leads, as in the book.'],
  ['Gems with numbers', 'The guide keeps the facets and carats the book gives your gems: the Sapphire 50, the Topaz 24, the Ruby 36 (60 once it becomes a Fire Ruby), the Tiger Eye (the book never gives it facets, so it counts as none) and the Diamond of 280 carats.'],
  ['Fights where only the highest Attack Strength wounds', 'Against the Hydra-Snake, the two-headed Lizard Men and the Giant Skeletons, you roll for each Attack Strength in turn and only the highest of all does damage. The guide does not offer Luck in these fights.'],
  ['Potions and drinks', 'The Potion of Stamina, the Potion of Luck, Monks’ Herbal Liqueur, the grog, the Rat’s Tail potion, Blade Venom and Spectrebane are offered among your choices at any time out of a fight. The Blue Potion can be drunk out of a fight too: its effect (237) then lasts for your next fight.'],
  ['Parraine', 'If you accept Parraine, the guide offers its three services: curing a disease or healing up to 8 Stamina among your choices, and making a hit do 6 Stamina in a fight right after you wound an enemy.'],
  ['Hermit and apprentice', 'When the hermit or Vesperen tells you about a subject, the guide brings you back and offers the subjects you have not yet chosen.'],
  ['The Black Skeleton’s fire', 'In the fight at 224 the guide asks you to roll for the fire breath after each round. Before the round you may choose to spend 1 Luck to add 2 to that roll.']
];
const RUBY = c => hasI(c, 'Fire Ruby (60 facets)') ? 60 : hasI(c, 'Ruby (36 facets)') ? 36 : 0;
const hasRuby = c => RUBY(c) > 0;
const hasSword = c => inv(c).some(x => /^(Sword|Rusty sword|Captain’s cutlass)$/.test(x));
const magicSword = c => hasI(c, 'Captain’s cutlass');
const hasLiq = c => inv(c).some(x => /^Monks’ Herbal Liqueur/.test(x));
const emptyB = c => inv(c).filter(x => /^(Empty potion bottle|Glass bottle|Decanter)$/.test(x));
const anyPotion = c => inv(c).filter(x => /^(Potion of Stamina|Potion of Luck|Blue Potion|Rat’s Tail potion)$/.test(x));
const PZA = {ruby:c => RUBY(c) * 2 + 30, hermit:() => 94, rubyF:c => RUBY(c), topaz:() => 240, diamond:() => 10, sapph7:() => 350, four:c => 2 * (50 + 24 + RUBY(c)), half4:c => Math.floor((50 + 24 + RUBY(c)) / 2), carats:() => 280, runes:() => 256};
const meal = c => { if(num(c.prov) > 0){ c.prov = num(c.prov) - 1; return 'a Provision'; } if(hasI(c, 'Bottle of slime')){ H2.drop(c, 'Bottle of slime'); c.inv.push('Glass bottle'); return 'a bottle of slime'; } return ''; };
const dz2 = (k, q) => dz(k, '2d6', q);
const skNow = c => num(c.sk);
const fnx = {
  lkT(c, s, h){ const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1);
    h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? s.y : s.n; },
  skT(c, s, h){ return [fn('skR', s)]; },
  skR(c, s, h){ const mod = num(s.mod), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure');
    h.say(c, `Test your Skill: ${t} against ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? s.y : s.n; },
  pz(c, s, h){ const a = s.a || (s.key && PZA[s.key] ? PZA[s.key](c) : 1); return [{t:'num', q:s.q, k:'pz', min:1, max:400, goto:true, btn:'Turn to it', simAns:a || 1}]; },
  pzFound(c, s, h){ return [{t:'num', q:s.q, k:'pz', min:1, max:400, goto:true, btn:'Turn to it', simAns:290}]; },
  mustEat(c, s, h){ const m = meal(c); if(m) h.say(c, `You must eat: ${m} goes, with no Stamina gained.`); else { c.st = num(c.st) - 2; h.say(c, `You have nothing to eat: −2 Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return [end('dead', 'You collapse from hunger.')]; } return []; },
  provUp(c, s, h){ const n = Math.max(0, Math.min(num(s.n), 12 - num(c.prov))); c.prov = num(c.prov) + n; h.say(c, `Provisions: ${c.prov}.`); return []; },
  pres(c, s, h){ const F = F0(c); F.pres = Math.max(0, Math.min(12, num(F.pres) + num(s.by))); h.say(c, `Presence ${s.by > 0 ? '+' : ''}${s.by}: ${F.pres}.`); if(F.pres <= 0) return [end('dead', 'Your Presence is gone: your soul is extinguished.')]; return []; },
  presT(c, s, h){ return [dz2('pr', s.q || 'Roll two dice against your Presence'), fn('presT2', s)]; },
  presT2(c, s, h){ const F = F0(c), t = num(F.pr) + num(s.add); h.say(c, `${t} against your Presence of ${num(F.pres)}.`); return A(t <= num(F.pres) ? s.y : s.n); },
  race(c, s, h){ return [dz2('ra', s.q || 'Your Attack Strength: two dice'), dz2('rb', 'Your opponent’s: two dice'), fn('race2', s)]; },
  race2(c, s, h){ const F = F0(c), a = num(F.ra) + skNow(c), b = num(F.rb) + num(s.sk); h.say(c, `${a} against ${b}.`); if(a === b){ h.say(c, 'A draw: roll again.'); return [fn('race', s)]; } return A(a > b ? s.y : s.n); },
  dropRe(c, s, h){ const re = new RegExp(s.re), i = inv(c).findIndex(x => re.test(x)); if(i >= 0){ h.say(c, `You give up the ${c.inv[i]}.`); c.inv.splice(i, 1); } return []; },
  back(c, s, h){ return [to(s.hub)]; },
  ask(c, s, h){ const F = F0(c), k = 'ask' + s.hub, got = F[k] = F[k] || []; if(got.length >= s.n) return [to(s.done)];
    return [ch(`${s.q} (${s.n - got.length} left)`, ...s.o.filter(o => !got.includes(o[1])).map(o => [o[0], [fn('askPick', {k, v:o[1]}), to(o[1])]]))]; },
  askPick(c, s, h){ const F = F0(c); F[s.k] = (F[s.k] || []).concat([s.v]); return []; },
  initUp(c, s, h){ const k = s.k; c[k + 'I'] = Math.min(12, num(c[k + 'I']) + 1); c[k] = s.full ? c[k + 'I'] : Math.min(c[k + 'I'], num(c[k]) + 1); h.say(c, `Initial ${k === 'lk' ? 'Luck' : 'Skill'} ${c[k + 'I']}, now ${c[k]}.`); return []; },
  initDown(c, s, h){ const k = s.k; c[k + 'I'] = Math.max(1, num(c[k + 'I']) - 1); c[k] = Math.max(0, num(c[k]) - 1); h.say(c, `You give 1 point of current and Initial ${k === 'lk' ? 'Luck' : 'Skill'}.`); return []; },
  stInitUp(c, s, h){ c.stI = Math.min(24, num(c.stI) + 1); c.st = c.stI; h.say(c, `Initial Stamina ${c.stI}.`); return []; },
  cureAll(c, s, h){ const F = F0(c); if(F.lungRot){ F.lungRot = 0; h.say(c, 'Your Lung Rot is cured.'); } return []; },
  nextMinus(c, s, h){ F0(c).nextMinus = num(F0(c).nextMinus) + 1; return []; },
  nextSkMinus(c, s, h){ F0(c).nextMinus = num(F0(c).nextMinus) + 1; return []; },
  phase(c, s, h){ F0(c).ph235 = {r:s.r, m:s.m}; return []; },
  liquid3(c, s, h){ const o = []; if(hasI(c, 'Olive oil')) o.push(['Pour out the olive oil', [drop('Olive oil'), to(116)]]); if(hasI(c, 'Grog')) o.push(['Pour out the grog', [drop('Grog'), to(116)]]);
    if(hasI(c, 'Monks’ Herbal Liqueur (full bottle)')) o.push(['Pour out a whole bottle of Monks’ Herbal Liqueur', [drop('Monks’ Herbal Liqueur (full bottle)'), to(116)]]);
    o.push(['Choose another course of action', [to(302)]]); return [ch('Pour a liquid over the pentagram?', ...o)]; },
  liqDose(c, s, h){ if(hasI(c, 'Monks’ Herbal Liqueur (half bottle)')) H2.drop(c, 'Monks’ Herbal Liqueur (half bottle)'); else { H2.drop(c, 'Monks’ Herbal Liqueur (full bottle)'); c.inv.push('Monks’ Herbal Liqueur (half bottle)'); } return []; },
  useLiquid195(c, s, h){ H2.drop(c, 'Pot of glue'); for(const x of ['Olive oil', 'Grog', 'Monks’ Herbal Liqueur (full bottle)', 'Potion of Stamina', 'Potion of Luck', 'Blue Potion']) if(hasI(c, x)){ H2.drop(c, x); h.say(c, `You use the glue and the ${x}.`); break; } return []; },
  give204(c, s, h){ const F = F0(c), need = F.twoGifts ? 2 : 1, L = ['Monks’ Herbal Liqueur (full bottle)', 'Potion of Stamina', 'Potion of Luck', 'Blue Potion', 'Rat’s Tail potion', 'Gold Key (40)', 'Grog', 'Gold Chain'];
    const have = [...new Set(inv(c).filter(x => L.includes(x)))], o = [];
    if(have.length >= need - num(F.given)) for(const x of have) o.push([`Give him the ${x}`, [drop(x), fn('give204b')]]);
    o.push(['Give him nothing', [to(168)]], ['Attack the old lunatic', [to(16)]]);
    return [ch(need > 1 ? `The hermit wants two gifts (${num(F.given)} given).` : 'The hermit wants one gift.', ...o)]; },
  give204b(c, s, h){ const F = F0(c); F.given = num(F.given) + 1; if(num(F.given) >= (F.twoGifts ? 2 : 1)) return [to(394)]; return [fn('give204')]; },
  sk194(c, s, h){ return [dz2('s194', 'Force the door open: two dice + 2 against your Skill'), fn('sk194b', s)]; },
  sk194b(c, s, h){ const t = num(F0(c).s194) + 2; h.say(c, `${t} against your Skill of ${num(c.sk)}.`); if(t <= num(c.sk)) return [to(s.to)]; return [st(-1, 'a fiery missile'), fn('sk194', s)]; },
  force385(c, s, h){ const F = F0(c); F.tries = 0; return [fn('f385', s)]; },
  f385(c, s, h){ return [dz2('f3', 'Force the door: two dice + 2 against your Skill'), fn('f385b', s)]; },
  f385b(c, s, h){ const F = F0(c), t = num(F.f3) + 2; F.tries = num(F.tries) + 1; h.say(c, `${t} against your Skill of ${num(c.sk)} (try ${F.tries}).`); if(t <= num(c.sk)) return [to(s.to)]; return [ch('The door holds.', ['Try again', [fn('f385', s)]], ['Give up: open the other door along the passage', [to(15)], '!f:d15'], ['Give up: descend the steps', [to(56)]], ['Give up: try the screen of blue light', [to(37)]])]; },
  missiles250(c, s, h){ const F = F0(c); F.mis = Math.max(1, num(F.tries)); return [fn('mis2')]; },
  mis2(c, s, h){ const F = F0(c); if(num(F.mis) <= 0) return []; F.mis = num(F.mis) - 1; return [SK([], [st(-1, 'a thrown missile')], 'Duck the missile: Test your Skill'), fn('mis2')]; },
  lid324(c, s, h){ F0(c).lid = 0; return [fn('lid2')]; },
  lid2(c, s, h){ return [SK([to(58)], [st(-2, 'the gas'), fn('lid3')], 'Close the lid: Test your Skill, adding 2', 2)]; },
  lid3(c, s, h){ const F = F0(c); F.lid = num(F.lid) + 1; if(F.lid >= 3) return [to(106)]; return [fn('lid2')]; },
  hitsChk(c, s, h){ const n = num(F0(c).hits); h.say(c, `The Stonewight struck you ${n} time${n === 1 ? '' : 's'}.`); return A(n <= s.max ? s.y : s.n); },
  wightSkill(c, s, h){ const n = Math.floor(num(F0(c).hits) / 3); if(n){ c.skI = num(c.skI) - n; c.sk = num(c.sk) - n; h.say(c, `You lose ${n} Skill permanently.`); } return []; },
  spec32(c, s, h){ const F = F0(c); if(num(F.hits) >= 1) return [dz('s32', '1d6', 'The Spectre struck you: roll one die (anything but a 6 costs 1 Skill)'), fn('spec32b')]; return [fn('pres', {by:1})]; },
  spec32b(c, s, h){ if(num(F0(c).s32) !== 6){ c.sk = num(c.sk) - 1; c.skI = num(c.skI) - 1; h.say(c, 'The life-draining chill costs you 1 Skill.'); } return [fn('pres', {by:1})]; },
  guard137(c, s, h){ const F = F0(c), st0 = F.g59 ? 10 : 12, o = F.skel102 ? {skMod:-2} : {}; delete F.g59;
    return [fight0(foe('Barrow Guardian', 9, st0), Object.assign({guard:1, postRound:'breath137', note:'If its Attack Strength dice show 10 or more, its breath costs you 1 more from your Attack Strength for the rest of the combat.', win:[unflag('skel102'), flag('lungRot'), note('The Guardian’s breath has given you Lung Rot.'), to(307)]}, o))]; },
  breath137(c, st, f, r, h){ const d = f.fd && f.fd[(f.foes[0] || {}).id]; if(d && d[0] + d[1] >= 10){ f._br = num(f._br) + 1; h.say(c, 'Its foul breath weakens you: −1 to your Attack Strength for the rest of the fight.'); } return null; },
  octo(c, s, h){ const F = F0(c), o = {win:s.win}; if(F.gunk) o.skMod = -1; if(F.netSnare) o.foeSkMod = -2; delete F.gunk; delete F.netSnare; return [fight0(foe('Squirting Octopus', 7, 9), o)]; },
  homun184(c, s, h){ const F = F0(c), left = F._foeSt != null ? num(F._foeSt) : 5; return [fight0(foe('Homunculus', 8, left), {skMod:-1, win:[ch('The Homunculus is dead.', ['Attack the young man', 395], ['Try talking to him', 262])]})]; },
  tri164(c, s, h){ return [fight0(foe('First Giant Skeleton', 8, 9), {rounds:4, after:[fn('tri164b', s)], win:[fight0(foe('Second Giant Skeleton', 8, 8), {win:s.win})]})]; },
  tri164b(c, s, h){ const F = F0(c); return [fn('tri', {foes:[['First Giant Skeleton', 8, num(F._foeSt) || 9], ['Second Giant Skeleton', 8, 8]], win:s.win})]; },
  tri(c, s, h){ const F = F0(c); F.tri = s.att ? {heads:s.att.map(a => a[0]), hsk:s.att[0][1], body:11, head:0, tgt:s.tgt} : {foes:s.foes.map(x => ({n:x[0], sk:x[1], st:x[2]}))}; F.triS = s; return [fn('triR')]; },
  triR(c, s, h){ const F = F0(c), T = F.tri, n = T.heads ? (T.tgt === 'First head' && T.head >= 6 ? 0 : T.heads.length) : T.foes.filter(x => x.st > 0).length;
    const steps = [dz2('tY', `Your Attack Strength: two dice + Skill ${skNow(c) + adjSk(c)}`)];
    if(T.heads) T.heads.forEach((x, i) => steps.push(dz2('tF' + i, `The Hydra-Snake’s ${x.toLowerCase()}: two dice + Skill 8`)));
    else T.foes.forEach((x, i) => { if(x.st > 0) steps.push(dz2('tF' + i, `${x.n}: two dice + Skill ${x.sk}`)); });
    return [...steps, fn('triX')]; },
  triX(c, s, h){ const F = F0(c), T = F.tri, S2 = F.triS, you = num(F.tY) + skNow(c) + adjSk(c), them = [];
    if(T.heads) T.heads.forEach((x, i) => them.push([num(F['tF' + i]) + T.hsk, i])); else T.foes.forEach((x, i) => { if(x.st > 0) them.push([num(F['tF' + i]) + x.sk, i]); });
    const top = Math.max(...them.map(x => x[0]));
    h.say(c, `You ${you}; ${them.map(([v, i]) => `${T.heads ? T.heads[i] : T.foes[i].n} ${v}`).join(', ')}.`);
    if(you > top){ const d = hasSword(c) ? 2 : 2; const steps = [];
      if(T.heads){ if(T.tgt === 'First head'){ T.head += d; h.say(c, `You wound the first head: ${T.head} of 6.`); if(T.head >= 6){ h.say(c, 'You sever the head: it has one attack now.'); delete F.tri; return [...(hasSword(c) ? [] : []), ...A(S2.then)]; } }
        else { T.body -= d; h.say(c, `You wound the Hydra-Snake: Stamina ${Math.max(0, T.body)}.`); if(T.body <= 0){ delete F.tri; return A(S2.win); } } }
      else { const x = T.foes.find(y => y.st > 0); x.st -= d; h.say(c, `You wound ${x.n}: Stamina ${Math.max(0, x.st)}.`); if(!T.foes.some(y => y.st > 0)){ delete F.tri; return A(S2.win); } }
      if(!hasSword(c)) return [dz('kn', '1d6', 'Knife: roll one die (5–6 does the full 2)'), fn('triKn'), fn('triR')];
      return [fn('triR')]; }
    if(top > you){ c.st = num(c.st) - 2; h.say(c, `You are wounded: −2, Stamina ${c.st}.`); if(num(c.st) <= 0) return [end('dead', 'You fall in the fight.')]; }
    else h.say(c, 'Nobody lands a blow.');
    return [fn('triR')]; },
  triKn(c, s, h){ const F = F0(c), T = F.tri; if(!T || num(F.kn) >= 5) return []; h.say(c, 'Your knife does only 1.'); if(T.heads){ if(T.tgt === 'First head') T.head -= 1; else T.body += 1; } else { const x = T.foes.find(y => y.st > 0) || T.foes[T.foes.length - 1]; x.st += 1; } return []; },
  zombie222(c, s, h){ const F = F0(c), z = F.slam206 ? 5 : 7; delete F.slam206; return [fight0(foe('Zombie Monk', 9, z), {win:[ch('Doors to left and right, and a junction beyond.', ['Open the left-hand door', 180, '!f:d180'], ['Open the right-hand door', 398, '!f:d398'], ['Continue to the passageway junction', 154])]})]; },
  skel353(c, s, h){ const o = {edgeRes:1, win:[ch('The Skeleton falls.', ['Open the first tomb you examined', 223], ['Leave the crypt', 277])]}; if(!(hasI(c, 'Lantern') && (hasI(c, 'Olive oil') || !F0(c).lanternDry))) o.skMod = -2; return [fight0(foe('Skeleton', 6, 6), o)]; },
  redSkel(c, s, h){ const F = F0(c), st0 = 10 + Math.floor(num(F.pres) / 2), o = {edgeRes:1, win:260}; if(F.winded){ o.youPhase = {rounds:3, mod:-1}; delete F.winded; } return [fight0(foe('Red Skeleton group', 8, st0), o)]; },
  spectreFight(c, s, h){ if(!magicSword(c)) return [end('dead', 'Without a magic sword you cannot harm the Dire Spectre.')]; return [fight0(foe('Dire Spectre', 11, 19), {spectre:1, onWound:'specW', win:400})]; },
  specW(c, st, f, r, h){ const F = F0(c); F.pres = num(F.pres) - 1; h.say(c, `The Spectre drains 1 Presence: ${F.pres}.`); return F.pres <= 0 ? 'dead' : null; },
  fireFight(c, s, h){ const F = F0(c); let st0 = 17; if(F.acid199) st0 -= 4; if(F.diam136) st0 -= 3; const o = {win:326}; if(F.redGlue) o.foeSkMod = -1; return [fight0(foe('Master of Fire', 11, st0), o)]; },
  bskelCont(c, s, h){ const F = F0(c); return [fight0(foe('Black Skeleton', 9, num(F.bsSt) || 3), {bskel:1, postRound:'bskelFire', win:s.win})]; },
  bskelFire(c, st, f, r, h){ if(!r) return {label:`Fire breath: roll one die${f._lkFire ? ' (+2 for the Luck you spent)' : ''}${hasI(c, 'Fire Ruby (60 facets)') ? ' (+1 for the Fire Ruby)' : ''}: 1–3 burns you for 2`, n:1};
    const t = r[0] + (f._lkFire ? 2 : 0) + (hasI(c, 'Fire Ruby (60 facets)') ? 1 : 0); f._lkFire = 0; if(t <= 3){ h.chg(c, 'st', -2, {why:'fire breath'}); if(num(c.st) <= 0) return 'dead'; } else h.say(c, 'You evade the fiery breath.'); return null; },
  bskelEnd(c, st, f, h){ const x = f.foes[0]; if(!x) return; if(x.st <= 0) return [to(346)]; if(x.st <= 3){ F0(c).bsSt = x.st; return [to(301)]; } },
  countHit(c, st, f, r, h){ F0(c).hits = num(F0(c).hits) + 1; return null; },
  manikinW(c, st, f, r, h){ if(!r) return {label:'The manikin hits you: roll one die (5–6 does 3)', n:1}; if(r[0] >= 5){ h.chg(c, 'st', -1, {why:'its heavy fist'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  manikinR(c, st, f, r, h){ const x = f.foes[0], v = f.as && x && f.as.them[x.id]; if(v >= 18){ h.chg(c, 'st', -1, {why:'a fiery missile'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  amoebaW(c, st, f, r, h){ if(!r) return {label:'The Amoeba hits you: roll one die (half, rounded up, is the loss; a 6 costs 4)', n:1}; const want = r[0] === 6 ? 4 : Math.ceil(r[0] / 2), d = num(f.pend && f.pend.d) || 2; h.chg(c, 'st', d - want, {quiet:true}); h.say(c, `The Amoeba’s attack costs you ${want}.`); return num(c.st) <= 0 ? 'dead' : null; },
  app395(c, st, f, r, h){ return null; },
  pneumo(c, st, f, r, h){ const x = f.foes[0], v = f.as && x && f.as.them[x.id]; if(v >= 21){ h.say(c, 'The Pneumozone knocks you down: its next blow lands at once.'); h.chg(c, 'st', -2, {why:'the Pneumozone’s free blow'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  vortex21(c, st, f, r, h){ const x = f.foes[0], v = f.as && x && f.as.them[x.id]; if(v >= 21){ f._swept = f.rnd + 1; h.say(c, 'You are swept off your feet: −2 to your Attack Strength next round.'); } return null; },
  heat269(c, st, f, r, h){ if(f.rnd > 5){ h.chg(c, 'st', -1, {why:'the heated metal'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  air265(c, st, f, r, h){ return null; },
  knifeHit(c, st, f, r, h){ if(!r) return {label:'Your knife: roll one die (5–6 does the full 2, else 1)', n:1}; if(r[0] <= 4){ const x = f.foes.find(y => String(y.id) === String(f.pend && f.pend.to)) || f.foes[0]; if(x){ x.st += 1; h.say(c, `Your knife does only 1: ${x.n} Stamina ${x.st}.`); } } return null; },
  dive221(c, s, h){ const F = F0(c), o = []; F.dives = num(F.dives);
    if(F.dives < 3) for(const [k, n] of [['dChest', 'the small chest'], ['dNet', 'the fishing net'], ['dBottle', 'the large glass bottle']]) if(!F[k]) o.push([`Dive for ${n}`, [fn('dive2', {k, n})]]);
    o.push([F.dives ? 'Stop diving' : 'Don’t dive', [to(F.dives ? 152 : 387)]]); return [ch(`Dive (dive ${F.dives + 1}: four dice${F.dives ? ' + ' + 2 * F.dives : ''} against your Stamina of ${num(c.st)}).`, ...o)]; },
  dive2(c, s, h){ return [dz('dv', '4d6', `Dive for ${s.n}: roll four dice`), fn('dive3', s)]; },
  dive3(c, s, h){ const F = F0(c), t = num(F.dv) + 2 * num(F.dives); F[s.k] = 1; F.dives = num(F.dives) + 1; h.say(c, `${t} against your Stamina of ${num(c.st)}.`);
    if(t <= num(c.st)){ if(s.k === 'dChest') c.inv.push('Chest'); if(s.k === 'dNet') c.inv.push('Fishing net'); if(s.k === 'dBottle'){ c.inv.push('Large glass bottle'); F.bottleDive = 1; } h.say(c, `You bring up ${s.n}.`); } else h.say(c, `You fail to reach ${s.n}.`);
    return [fn('dive221')]; },
  lab58(c, s, h){ const F = F0(c), L = [['The green glass globes', 72, 'l72'], ['The red glass globes', 88, 'l88'], ['The potions and bottles', 140, 'l140'], ['The oils and unguents', 259, 'l259'], ['The vat', 273, 'l273'], ['The chest', 284, 'l284']];
    const o = F.fire58 === 2 ? [] : L.filter(x => !F[x[2]]).map(x => [x[0], [...(F.fire58 === 1 ? [flag('fire58', 2)] : []), to(x[1])]]);
    o.push(['Leave the laboratory and search elsewhere', [to(106)]]); return [ch(F.fire58 === 2 ? 'Smoke and fire force you out of the laboratory.' : 'What will you inspect in the laboratory?', ...o)]; },
  swordIfNone(c, s, h){ if(!hasSword(c)){ c.inv.push(s.n); h.say(c, `You take the ${s.n}.`); } return []; },
  shieldIfNone(c, s, h){ if(!hasI(c, 'Shield')) c.inv.push('Shield'); return []; },
  useOil270(c, s, h){ if(hasI(c, 'Olive oil')) H2.drop(c, 'Olive oil'); else { F0(c).lanternDry = 1; h.say(c, 'Your lantern cannot be lit until you find more oil.'); } return []; },
  acid273(c, s, h){ const n = Math.min(4, emptyB(c).length); if(!n) return []; return [ch('Fill empty containers with acid (up to four)?', ...Array.from({length:n + 1}, (_, i) => [i ? `Fill ${i}` : 'Take none', [fn('acid2', {n:i})]]))]; },
  acid2(c, s, h){ for(let i = 0; i < num(s.n); i++){ const b = emptyB(c)[0]; if(!b) break; H2.drop(c, b); c.inv.push('Bottle of acid'); } return []; },
  fillSlime(c, s, h){ let n = 0; for(const b of emptyB(c)){ H2.drop(c, b); c.inv.push('Bottle of slime'); n++; } h.say(c, n ? `You fill ${n} vessel${n > 1 ? 's' : ''} with nutritious slime (one meal each).` : 'You have no empty vessel to fill.'); return []; },
  emptyFor(c, s, h){ if(hasI(c, 'Monks’ Herbal Liqueur (half bottle)')) H2.drop(c, 'Monks’ Herbal Liqueur (half bottle)'); else if(hasI(c, 'Monks’ Herbal Liqueur (full bottle)')) H2.drop(c, 'Monks’ Herbal Liqueur (full bottle)'); else H2.drop(c, 'Olive oil'); return []; },
  ratTail(c, s, h){ if(!hasI(c, 'Olive oil')){ h.say(c, 'Without olive oil you cannot make the potion.'); return []; } if(emptyB(c).length) H2.drop(c, emptyB(c)[0]); else H2.drop(c, 'Olive oil'); c.inv.push('Rat’s Tail potion'); h.say(c, 'You make a Rat’s Tail potion: it works as a Potion of Stamina.'); return []; },
  dropMagicSword(c, s, h){ H2.drop(c, 'Captain’s cutlass'); F0(c).thrown = 1; return []; },
  getMagicSword(c, s, h){ if(F0(c).thrown){ c.inv.push('Captain’s cutlass'); F0(c).thrown = 0; } return []; },
  flee379(c, s, h){ return [dz('fl', '1d6', 'Roll one die: half, rounded up, is the number of hits you take (2 Stamina each)'), fn('flee2')]; },
  flee2(c, s, h){ const n = Math.ceil(num(F0(c).fl) / 2); c.st = num(c.st) - 2 * n; h.say(c, `${n} hit${n > 1 ? 's' : ''}: −${2 * n}, Stamina ${c.st}.`); if(num(c.st) <= 0) return [end('dead', 'The Elemental’s blows kill you as you flee.')]; return []; },
  prep260(c, s, h){ return [ch('One preparatory action:', ...prepOpts(c), ['No action after all', []])]; },
  actions326(c, s, h){ const F = F0(c); F.act = num(F.act); if(F.act >= 5) return []; return [ch(`Up to five actions (${5 - F.act} left; at most two meals).`, ...prepOpts(c, true).map(o => [o[0], [...o[1], fn('act2')]]), ['Done', []])]; },
  act2(c, s, h){ const F = F0(c); F.act = num(F.act) + 1; return [fn('actions326')]; }
};
const prepOpts = (c, many) => { const F = F0(c), o = [];
  if(num(c.prov) > 0 && (!many || num(F.meals326) < 2)) o.push(['Eat a meal (+4 Stamina)', [{t:'prov', n:-1}, st(4, 'a meal'), ...(many ? [flag('meals326', num(F.meals326) + 1)] : [])]]);
  for(const p of ['Potion of Stamina', 'Rat’s Tail potion']) if(hasI(c, p)) o.push([`Drink the ${p}`, [drop(p), item('Empty potion bottle'), st(Math.ceil(num(c.stI) / 2), p)]]);
  if(hasI(c, 'Blue Potion')) o.push(['Drink the Blue Potion', [drop('Blue Potion'), item('Empty potion bottle'), flag('blueNext'), flag('bluePot')]]);
  if(hasLiq(c)) o.push(['Drink a dose of Monks’ Herbal Liqueur (+4 Stamina)', [fn('liqDose'), st(4, 'the liqueur')]]);
  if(hasI(c, 'Grog')) o.push(['Drink the grog (+4 Stamina, +1 next fight)', [drop('Grog'), st(4, 'the grog'), flag('grogNext')]]);
  if(hasI(c, 'Blade Venom')) o.push(['Coat your sword with Blade Venom', [drop('Blade Venom'), flag('venomOn')]]);
  if(hasI(c, 'Spectrebane')) o.push(['Coat your sword with Spectrebane', [drop('Spectrebane'), flag('bane')]]);
  if(many && hasI(c, 'Ethereal Oil (2 doses)')) o.push(['Coat yourself with Ethereal Oil', [drop('Ethereal Oil (2 doses)'), item('Ethereal Oil (1 dose)'), flag('etherOil')]]);
  if(many && hasI(c, 'Ethereal Oil (1 dose)')) o.push(['Coat yourself with Ethereal Oil', [drop('Ethereal Oil (1 dose)'), flag('etherOil')]]);
  return o; };
const adjSk = c => { const F = F0(c); let m = 0; if(!hasI(c, 'Shield')) m -= 1; if(magicSword(c)) m += 1; if(F.bonusAS) m += 1; return m; };
const H2 = {drop:(c, n) => { const i = inv(c).indexOf(n); if(i >= 0) c.inv.splice(i, 1); }};
const book0 = {id:'ff:51', sys:'ff', title:'Island of the Undead', series:'Fighting Fantasy', start:'start', S, fn:fnx, rulings:[{k:'r79', q:'Section 79 sends “the door to your right” to 46, which is a flight from the manikin; 397 sends the same right-hand door of the same room to 146.', why:'The printed 46 looks like a misprint for 146.', a:'Go to 146, the spider-web door, as 397 does', b:'Follow the printed 46'}], prov0:12, gold0:0, potion:false, eatAny:4,
  kit:['Knife', 'Waterskin', 'Leather jerkin', 'Backpack'],
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, '']},
  kitText:'A simple knife, a waterskin, fisherman’s clothes and a stout leather jerkin (as good as leather armor), and a backpack with Provisions for 12 meals. No sword and no shield.',
  startLine:'Washed up on the shore of Solani Island after the storm.',
  begin(c){ const F = F0(c), r = 1 + Math.floor(Math.random() * 6); F.pres = Math.ceil(r / 2) + 4; F.presI = F.pres; },
  test(c, t){ const F = F0(c);
    if(t === 'magicSword') return magicSword(c);
    if(t === 'ruby') return hasRuby(c);
    if(t === 'acid') return hasI(c, 'Bottle of acid');
    if(t === 'slime') return hasI(c, 'Bottle of slime');
    if(t === 'liqueur') return hasLiq(c);
    if(t === 'oil') return hasI(c, 'Olive oil') || inv(c).some(x => /^Ethereal Oil/.test(x)) || (hasI(c, 'Lantern') && !F.lanternDry);
    if(t === 'lanternOil') return hasI(c, 'Lantern') && (hasI(c, 'Olive oil') || !F.lanternDry);
    if(t === 'venom') return hasI(c, 'Pestle and mortar') && (hasI(c, 'Olive oil') || (hasI(c, 'Lantern') && !F.lanternDry));
    if(t === 'bottle') return emptyB(c).length > 0;
    if(t === 'liqOrOil') return hasLiq(c) || hasI(c, 'Olive oil');
    if(t === 'bottleNoChest') return !!F.bottleDive && !hasI(c, 'Chest');
    if(t === 'fourGems') return hasI(c, 'Sapphire (50 facets)') && hasI(c, 'Topaz (24 facets)') && hasI(c, 'Tiger Eye') && hasRuby(c);
    if(t === 'tigerRuby') return hasI(c, 'Tiger Eye') && hasRuby(c);
    if(t === 'tigerTopaz') return hasI(c, 'Tiger Eye') && hasI(c, 'Topaz (24 facets)');
    if(t === 'stone100') return hasI(c, 'Magic Stone (100 specks)') && !!F.v376;
    if(t === 'shrine195') return hasI(c, 'Pot of glue') && (hasI(c, 'Olive oil') || hasI(c, 'Grog') || hasI(c, 'Monks’ Herbal Liqueur (full bottle)') || anyPotion(c).length > 0);
    if(t === 'nosword') return !hasSword(c);
    if(t === 'none66') return !hasI(c, 'Garlic') && !hasI(c, 'Mirror') && !hasI(c, 'Whistle'); },
  fightStart(c, st, f, h){ const F = F0(c);
    if(F.lungRot && !st._lr){ st._lr = 1; c.st = num(c.st) - 2; h.say(c, `Lung Rot weakens you: −2 Stamina, ${c.st}.`); }
    if(!st._init){ st._init = 1;
      st._m = 0; if(num(F.nextMinus)){ st._m -= 1; F.nextMinus = num(F.nextMinus) - 1; h.say(c, '−1 to your Attack Strength this fight.'); }
      if(num(F.courage) > 0){ st._m += 1; F.courage = num(F.courage) - 1; h.say(c, 'The port’s courage: +1 to your Attack Strength.'); }
      if(F.grogNext){ st._m += 1; delete F.grogNext; h.say(c, 'The grog: +1 to your Attack Strength.'); }
      if(F.dark || F.dark322) st._m -= F.dark ? 2 : 1;
      if(F.ph235){ st._ph = F.ph235; delete F.ph235; }
      if(F.winded && !st.youPhase){ st._ph = {r:3, m:-1}; delete F.winded; }
      if(F.wave191){ st._w1 = 1; delete F.wave191; }
      if(F.blueNext){ st._blue = 1; delete F.blueNext; F.thirdArm = 1; h.say(c, 'The Blue Potion: you strike twice in each of the first four rounds.'); }
      if(F.venomOn){ st._venom = 1; delete F.venomOn; }
      if(F.vortex){ st._vortex = 1; delete F.vortex; }
      if(st.freeHit && f && f.foes[0]){ f.foes[0].st -= 2; h.say(c, `You strike first: ${f.foes[0].n} Stamina ${f.foes[0].st}.`); } }
    if(!hasSword(c) && !st.onHit && !st.amoebaShield){ st.onHit = 'knifeHit'; st._kn = 1; } else if(hasSword(c) && st._kn){ delete st.onHit; delete st._kn; } },
  fightWon(c, st, h){ const F = F0(c); F.thirdArm = 0; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk'){ let k = v + adjSk(c) + num(st._m); const r = f ? f.rnd + 1 : 1;
      if(st._ph && r <= st._ph.r) k += st._ph.m;
      if(st._w1 && r === 1) k -= 2;
      if(f && f._swept === r) k -= 2;
      if(f && num(f._br)) k -= num(f._br);
      if(st.air265 && f && f._bola === r) k -= 2;
      if(st._vortex) k += 2;
      if(st._blue && r > 4) F.thirdArm = 0;
      return k; }
    if(kind === 'dmg'){ let d = v;
      if(st.myDmg1) return 1;
      if(st.amoeba) return 1;
      if(st.amoebaShield) return 2;
      if(st.edgeRes) d = hasI(c, 'Stone axe') ? 2 : 1;
      if(st.bskel) d = (magicSword(c) || hasI(c, 'Stone axe')) ? 2 : 1;
      if(st._venom) d += 1;
      if(st.spectre && F.bane && f && f.rnd <= 5) d += 1;
      return d; }
    if(kind === 'foeDmg'){ let d = v; const rnd = f ? f.rnd : 1;
      if(st.spec32 && rnd === 1) d = 5;
      if(st.first2 && rnd <= 2) d = 5;
      if(st.air265){ if(rnd === 1) d = 3; if(rnd === 2) f._bola = 3; }
      if(st.app395) d = rnd <= 2 ? 3 : 1;
      if(F.stoneskin && f && x){ const a = f.as && f.as.them[x.id]; if(a >= 21){ F.stoneskin = 0; f._ssGone = 1; } else if(!f._ss){ f._ss = 1; return 0; } }
      return d; }
    return v; },
  fightActs(c, st, f){ const F = F0(c), a = [];
    if(num(F.parraine) > 0 && f && f.last && f.last.t === 'hit' && f._p6 !== f.rnd) a.push({label:`Parraine’s service: make that hit do 6 Stamina (${F.parraine} left)`, noRoll:true, run:(c, f, r, h) => { const x = f.foes.find(y => String(y.id) === String(f.last.id)) || f.foes[0]; x.st -= 6 - num(f.last.d); F.parraine = num(F.parraine) - 1; f._p6 = f.rnd; h.say(c, `Parraine strengthens your blow: ${x.n} Stamina ${Math.max(0, x.st)}.`); }});
    if(st.bskel && num(c.lk) > 0 && !f._lkFire && !f.pend) a.push({label:'Spend 1 Luck: +2 to this round’s fire-breath roll', noRoll:true, run:(c, f, r, h) => { c.lk = num(c.lk) - 1; f._lkFire = 1; h.say(c, `You spend 1 Luck: ${c.lk}.`); }});
    return a; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const F = F0(c), o = [];
    if(num(c.prov) < 12 || true){}
    for(const p of ['Potion of Stamina', 'Rat’s Tail potion']) if(hasI(c, p) && num(c.st) < num(c.stI)) o.push([`Drink the ${p} (up to ${Math.ceil(num(c.stI) / 2)} Stamina)`, [drop(p), item('Empty potion bottle'), st(Math.ceil(num(c.stI) / 2), p)]]);
    if(hasI(c, 'Potion of Luck') && num(c.lk) < num(c.lkI)) o.push(['Drink the Potion of Luck', [drop('Potion of Luck'), item('Empty potion bottle'), dz('pl', '1d6', 'Roll one die: half, rounded up, is the Luck restored'), fn('potLuck')]]);
    if(hasLiq(c) && num(c.st) < num(c.stI)) o.push(['Drink a dose of Monks’ Herbal Liqueur (+4 Stamina)', [fn('liqDose'), st(4, 'the liqueur')]]);
    if(hasI(c, 'Grog')) o.push(['Drink the grog (+4 Stamina, +1 to your next fight)', [drop('Grog'), st(4, 'the grog'), flag('grogNext')]]);
    if(hasI(c, 'Bottle of slime') && num(c.st) < num(c.stI)) o.push(['Eat a bottle of slime (+4 Stamina)', [drop('Bottle of slime'), item('Glass bottle'), st(4, 'the slime')]]);
    if(hasI(c, 'Blue Potion')) o.push(['Drink the Blue Potion', [drop('Blue Potion'), item('Empty potion bottle'), callTo(237)]]);
    if(hasI(c, 'Tomb Dust') && inv(c).some(x => /^Ethereal Oil/.test(x))) o.push(['Mix Tomb Dust with Ethereal Oil to make Spectrebane', [drop('Tomb Dust'), fn('etherUse'), item('Spectrebane')]]);
    if(hasI(c, 'Blade Venom') && !F.venomOn) o.push(['Apply Blade Venom to your sword for the next fight', [drop('Blade Venom'), flag('venomOn')]]);
    if(num(F.parraine) > 0 && F.lungRot) o.push(['Parraine’s service: cure your Lung Rot', [flag('parraine', num(F.parraine) - 1), unflag('lungRot')]]);
    if(num(F.parraine) > 0 && num(c.st) < num(c.stI)) o.push(['Parraine’s service: heal up to 8 Stamina', [flag('parraine', num(F.parraine) - 1), st(8, 'Parraine')]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['Presence', String(num(F.pres))]]; if(F.lungRot) r.push(['Disease', 'Lung Rot']); if(!hasSword(c)) r.push(['Weapon', 'knife only']); if(!hasI(c, 'Shield')) r.push(['Shield', 'none (−1)']); if(num(F.parraine) > 0) r.push(['Parraine’s services', String(F.parraine)]); if(F.stoneskin) r.push(['Stoneskin', 'on']); return r; }
};
fnx.orbUse = (c, s, h) => { const F = F0(c); F.orbShield = num(F.orbShield) - 1; h.say(c, `The aura of the Brass Orb takes the spell (${F.orbShield} more).`); return []; };
fnx.potLuck = (c, s, h) => { const n = Math.ceil(num(F0(c).pl) / 2); c.lk = Math.min(num(c.lkI), num(c.lk) + n); h.say(c, `Luck ${c.lk}.`); return []; };
fnx.etherUse = (c, s, h) => { if(hasI(c, 'Ethereal Oil (2 doses)')){ H2.drop(c, 'Ethereal Oil (2 doses)'); c.inv.push('Ethereal Oil (1 dose)'); } else H2.drop(c, 'Ethereal Oil (1 dose)'); return []; };
const T2M = {lab58:['72','88','140','259','273','284','106'], give204:['394','168','16'], dive221:['152','387'], liquid3:['116','302'], force385:['250','15','56','37'], lid324:['58','106'], sk194:['355'], bskelEnd:['346','301'], guard137:['307'], octo:[], homun184:['395','262'], zombie222:['180','398','154'], skel353:['223','277'], redSkel:['260'], spectreFight:['400'], fireFight:['326'], tri164:['286'], prep260:[], actions326:[], presT:[], race:[], hitsChk:[]};
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = [...(T2M[x.f] || [])]; if(x.f === 'ask'){ x.o.forEach(q => o.push(String(q[1]))); o.push(String(x.done)); }
    for(const k of ['y', 'n', 'win', 'b', 'no', 'a', 'to', 'then', 'done', 'hub']){ if(k === 'n' && ['provUp', 'ask', 'acid2', 'actions326'].includes(x.f)) continue; const v = x[k]; if(typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); else if(Array.isArray(v)) v.forEach(z => { if(z && z.t === 'goto') o.push(String(z.to)); }); }
    if(x.f === 'pz' && x.key) o.push(...({ruby:['150'], hermit:['94'], rubyF:['36'], topaz:['240'], diamond:['10'], sapph7:['350'], four:['220'], half4:['67'], carats:['280'], runes:['256']}[x.key] || [])); if(o.length) x.to2 = [...new Set(o)].filter(v => v !== '0' && v !== '1' || x.f !== 'pz'); }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
window.BOOKS.ff51 = book0;
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), to(1));
})();
