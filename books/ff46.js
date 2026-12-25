/* Keith Martin and Carl Sargent, Tower of Destruction (Fighting Fantasy 46, Puffin, 1991). Sections 1 to 400.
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
def(1, ch('Your village lies in ruins.', ['Follow the trail of the Sphere at once', 111], ['Look around for things to help you on the trek', 41], ['Look for the village wise man', 366], ['Help the injured', 268]));
def(2, ch('The workshops of the Ice Elves. Which first?', ['The armorer’s workshop', 30], ['The jeweler’s workshop', 218], ['The weaponmaker’s workshop', 342]));
def(3, ch('The crossroads in the Ice Crypts.', ['Down the ice steps', 64], ['Down the left-hand passage', 148, '!f:v148'], ['Down the right-hand passage', 88, '!f:v88'], ['Up and out of the Ice Crypts', 309]));
def(4, ch('A crossbow bolt from the top of the gatehouse.', ['Fire back with your crossbow', 160, ['has:Crossbow', 'f:bolts']], ['Draw your sword and close on the archer', 292]));
def(5, iff('has:Ice Bird', [K('pz', {q:'Count the arcs of color in the Ice Bird’s wings and turn to that paragraph'})], [flag('cath5'), note('You cannot open the Cathedral doors. If you find an Ice Bird that sings, come back here.'), to(23)]));
def(6, iff('has:Ice Sword', 24, 43));
def(7, K('shop7'));
def(8, K('mo8'));
def(9, flag('deStr', 1), note('You have ruined his spell: −1 to his Skill in the fight ahead.'), K('deDmg', {n:2}), to(272));
def(10, st(-2, 'the Golem’s spear'), to(333));
def(11, ch('The ice organ and its strange music.', ['Take the Ice Keys', 83, '!has:Ice Keys'], ['Look over the tombs', 101, '!f:tombs'], ['Search elsewhere in the Ice Palace', 23]));
def(12, ch('A wall of sticky webs bars the humming chamber.', ['Use magic to get past the webs', 99], ['Wade in and force your way through', 185]));
def(13, iff('f:smoke2', [unflag('smoke2'), fight(foe('Smoke Demon', 9, 10), {skMod:-1, win:[ch('A choking sound from the room beyond.', ['Go in and look', 233], ['Leave and find somewhere better to sleep', 154])], note:'−1 to your Skill for this fight only, from the smoke'})], [fight(foe('Smoke Demon', 9, 12), {skMod:-1, win:[ch('A choking sound from the room beyond.', ['Go in and look', 233], ['Leave and find somewhere better to sleep', 154])], note:'−1 to your Skill for this fight only, from the smoke'})]));
def(14, ch('The clock-face puzzle.', ['Work out the eighth symbol', [K('pz', {q:'Multiply the hour the hand points to by the number of arrow-heads, and turn to that paragraph'})]], ['Give up', 300], ['Use a Potion of Flying to reach the jewel', 238, 'has:Potion of Flying']));
def(15, note('An Ice Mite has snatched one of your Possessions.'), K('deRace', {y:211, n:109, sk:8}));
def(16, ch('A Frost Giant skulks among the rocks below.', ['Go down and meet the Giant', 40], ['Press on along the high path', 132]));
def(17, stDieS('the guardian’s pearly spheres', 1), ch('The crossroads.', ['The ice steps ahead, leading down', 64], ['The path to your left', 148], ['The path to your right', 189]));
def(18, ch('A secret sliding panel in the wall.', ['Open the secret door', 365], ['Back to the junction: the right-hand turning', 118], ['Back to the junction: straight ahead', 279]));
def(19, st(-2, 'a chunk of falling wall'), to(38));
def(20, st(-2, 'the Polar Worm strikes your back'), to(382));
def(21, flag('star'), note('A star-shaped mark has appeared on your forehead.'), to(3));
def(22, item('Incense-burner'), drop('Potion of Flying'), to(57));
def(23, unflag('coldOn'), K('palace'));
def(24, K('iceSword'), ch('Tassaskil can add a minor enchantment.', ['Help against a wizard', 136], ['Help against a Demon', 173], ['Thank him and ask for no more', 94]));
def(25, to(376));
def(26, iff('f:ring', [K('pz', {q:'Add up the letters of the ring’s first owner’s name (A=1, B=2 … Z=26) and turn to that paragraph'})], 194));
def(27, iff('has:Bronze medallion', 152, 177));
def(28, drop('Wand of Cold'), K('zev28', {y:325}), ch('Zeverin is badly hurt.', ['Use a Potion of Flying', 339, 'has:Potion of Flying'], ['Use your crossbow', 139, ['has:Crossbow', 'f:bolts']], ['Cast a Coldwarding spell', 85, 'f:coldward'], ['Grip your sword and wait for a chance to fight', 372]));
def(29, st(-2, 'a falling rock'), note('No time to eat a meal, though you may drink a potion.'), to(134));
def(30, flag('w30'), ch('The armorer’s workshop: nothing complete, nothing magical.', ['Go on searching here', 352], ['The jeweler’s workshop', 218, '!f:w218'], ['The weaponmaker’s workshop', 342, '!f:w342'], ['Search elsewhere in the Ice Palace', 23]));
def(31, iff('has:Climbing gear', 190, 322));
def(32, iff('has:Ice Bird', [K('pz', {q:'Count the pages in the book you carry and turn to that paragraph'})], 23));
def(33, lk(-1, 'the Elven spirits’ anger'), ch('The Elf spirits gather round you.', ['Risk running for the Ice Keys', 195], ['Run out now', 23]));
def(34, SK(76, 329, 'Roll two dice: equal to or less than your Skill'));
def(35, iff('f:de389', [unflag('de389'), fight(foe('Dark Elf Spellcaster', 9, 5, {hum:1}), {win:70})], [fight(foe('Dark Elf Spellcaster', 9, 7, {hum:1}), {win:70})]));
def(36, K('luckSpell'), K('back', {to:360}));
def(37, ch('A smoky shape forms in the spherical chamber.', ['Stay and see what happens', 237], ['Flee back to the junction', 379]));
def(38, K('r2p1le', {y:91, n:62}));
def(39, to(286));
def(40, ch('The Frost Giant wants treasure.', ['Attack him', 226], ['Give him some treasure', 174], ['Talk to him', 373]));
def(41, item('Climbing gear'), gold(2), ch('The villagers glare at you.', ['Look for the village wise man', 366], ['Set off after the Sphere at once', 111]));
def(42, to(148));
def(43, to(3));
def(44, flag('gateIn'), ch('A ramp of sheer ice leads down into the crypts.', ['Scatter your bag of salt', 261, 'has:Bag of salt'], ['Use your Potion of Fire Breath', 315, 'has:Potion of Fire Breath'], ['Go down without either', 395]));
def(45, flag('v45'), K('take', {n:'Provisions for 4 meals', s:[prov(4)]}), item('Elven weybread', 'Elven weybread', 'Elven weybread'), item('Potion of Flying'), luck(380, 120));
def(46, ch('The guardian waves you on to the crossroads.', ['The steps directly ahead', 64], ['The path to your left', 148], ['The path to your right', 189]));
def(47, K('xbowDE'));
def(48, ch('A prisoner chained in the cell.', ['Free him and drag him out', 184], ['Save yourself', 121]));
def(49, ch('A spirit’s hand reaches out from under the wreckage.', ['Reach for the hand', 142], ['The armorer’s workshop', 30, '!f:w30'], ['The jeweler’s workshop', 218, '!f:w218'], ['Search elsewhere in the Ice Palace', 23]));
def(50, prov(-2), ch('The bear wants more.', ['Throw it more food', 393], ['Attack the bear', 244], ['Climb a tree to hide', 96]));
def(51, to(266));
def(52, K('hon', {n:1, why:'releasing the Elf from his torment'}), lk(1, 'the Elf released'), ch('Stairs of marbled ice lead up.', ['Climb the stairs', 82], ['Search elsewhere in the Ice Palace', 23]));
def(53, K('mustEat'), K('day'), K('mustEat'), K('climb53'), K('ghosts53'));
def(54, ch('The collapse was an illusion.', ['The passage opposite', 200, '!f:v200'], ['Leave the Tower and search elsewhere', 23], ['Follow the stairs up', 242]));
def(55, end('dead', 'You fly down into the ring of burning rock.'));
def(56, ch('The spirits are at peace.', ['Look closer at the organ', 11], ['Take the Ice Keys beside the organ', 83, '!has:Ice Keys'], ['Look at the tombs', 101, '!f:tombs'], ['Search elsewhere in the Ice Palace', 23]));
def(57, ch('A landing with passages left and right.', ['The left-hand passage', 351, '!f:v351'], ['The right-hand passage', 200, '!f:v200'], ['Down the stairs and out of the Tower', 23]));
def(58, ch('The Ice Golem.', ['Drink the Blue Potion', 260, 'has:Blue Potion'], ['Fight it', 333], ['Run off and search elsewhere', 23]));
def(59, K('deRace', {y:202, n:348, sk:10}));
def(60, prov(3), gold(4), ch('A silver brooch of intricate design.', ['Take the brooch', [item('Silver brooch')]], ['Leave it', []]), ch('Which way?', ['On along the valley floor', 155], ['Back to the high mountain path', 132]));
def(61, to(378));
def(62, end('dead', 'A block of stone crushes you. You saved Allansia, but not yourself.'));
def(63, st(-4, 'a venomed crossbow bolt in the back'), ch('Wounded by the Dark Elf’s bolt.', ['Turn back and attack him', 196], ['Run and search elsewhere', 23]));
def(64, K('pz', {q:'If you know how many times to call, turn to that paragraph (or 3 if you do not know)'}));
def(65, ch('Zeverin prepares a spell.', ['Use a Potion of Flying', 339, 'has:Potion of Flying'], ['Use your crossbow', 139, ['has:Crossbow', 'f:bolts']], ['Fire the Wand of Cold', 28, 'has:Wand of Cold'], ['Cast a Coldwarding spell', 85, 'f:coldward'], ['Grip your sword and wait for a chance to fight', 372]));
def(66, to(262));
def(67, K('hon', {n:-1, why:'leaving the disturbed dead'}), ch('The graveyard.', ['Go back and help', 213], ['Go somewhere else', 23]));
def(68, K('day'), to(246));
def(69, to(355));
def(70, gold(12), ch('The jeweler’s workshop.', ['The armorer’s workshop', 30, '!f:w30'], ['The weaponmaker’s workshop', 342, '!f:w342'], ['Search elsewhere in the Ice Palace', 23]));
def(71, SK(18, 379, 'Roll two dice: equal to or less than your Skill'));
def(72, ch('The chamber at the top of the Tower of Airy Light.', ['Roam the gallery upstairs', 150, '!f:g150'], ['The red light beam', 274], ['The blue light beam', 167], ['The white light beam', 252]));
def(73, gold(1), st(-2, 'the worm’s digestive acid'), to(282));
def(74, ch('The Blue Potion.', ['Drink the Blue Potion', [drop('Blue Potion'), to(46)], 'has:Blue Potion'], ['Choose another course', 370]));
def(75, st(-3, 'the golden motes of light'), luck([], [flag('zevSk', 1), note('−1 to your Skill for the rest of the fight with Zeverin.')], 'Test your Luck'), to(271));
def(76, lk(1, 'a fluke shot'), K('meat'), to(291));
def(77, sk(-1, 'the Specter drained your life-energy'), to(52));
def(78, K('r2p1le', {y:182, n:95}));
def(79, fight(foe('Man-Orc Champion', 10, 10, {hum:1}), {rounds:3, after:[K('saveMo'), to(149)], win:199, note:'After three rounds the fight breaks off'}));
def(80, lk(2, 'the silver amulet'), item('Silver amulet'), flag('mealin'), note('The silver amulet came from the Elf Mealin.'), ch('Leave by a light beam.', ['The green beam', 252], ['The blue beam', 167], ['The red beam', 274]));
def(81, ch('The ring lets your sword harm the Elemental.', ['Flee up the stairs', [st(-4, 'the Fire Elemental’s attacks as you flee'), to(324)]], ['Stand and fight', [fight(foe('Small Fire Elemental', 10, 11), {win:[ch('Up the stairs.', ['One flight up', 324], ['Two flights up, to the top', 183])]})]]));
def(82, iff('has:Ice Bird', 32, 23));
def(83, item('Ice Keys'), note('Forty-four Ice Keys on a ring of ice.'), ch('The Ice Keys are yours.', ['Look at the ice organ', 11, '!f:organ'], ['Look over the tombs', 101, '!f:tombs'], ['Search elsewhere in the Ice Palace', 23]));
def(84, ch('A Dark Elf archer on top of the Tower of Shielding.', ['Shoot back with your crossbow', 47, ['has:Crossbow', 'f:bolts']], ['Head for the door at the base of the Tower', 196], ['Run away and search elsewhere', 63]));
def(85, st(-2, 'Zeverin’s whirling darts'), note('Your Coldwarding spell is ruined.'), ch('What now?', ['Use a Potion of Flying', 339, 'has:Potion of Flying'], ['Use your crossbow', 139, ['has:Crossbow', 'f:bolts']], ['Fire the Wand of Cold', 28, 'has:Wand of Cold'], ['Grip your sword and wait for a chance to fight', 372]));
def(86, K('hon', {n:1, why:'saving the child'}), item('Climbing gear'), item('Brandy', 'Brandy'), note('Two swigs of brandy: each restores 4 Stamina when you drink it.'), {t:'restore', a:['st']}, K('day'), to(282));
def(87, ch('Darkness ahead, and a side passage.', ['Step into the darkness', 319], ['Explore the side passage', 191], ['Cast a spell here', 103]));
def(88, flag('v88'), ch('The ravaged graveyard.', ['Go back to the crossroads', 67], ['Put the disturbed dead back to rest', 213]));
def(89, st(-5, 'a shock from the chain whip'), ch('The Sphere shudders.', ['Open the door', 48], ['Run', 386]));
def(90, ch('Torsten asks you back to his camp.', ['Go with Torsten', 66], ['Say goodbye and head for the Sphere', 235]));
def(91, luck(134, 29));
def(92, flag('r92'), K('mustEat'), ch('A Blue Potion in an ice flask.', ['Take it', [item('Blue Potion')]], ['Leave it', []]), ch('Leave by a light beam.', ['The red beam', 397], ['The yellow beam', 167], ['The purple beam', 252]));
def(93, st(-2, 'the spring-loaded spear'), ch('An empty chamber behind the door.', ['Up one flight', 324], ['Up two flights', 183], ['The passage leading away', 26]));
def(94, to(3));
def(95, end('dead', 'You fall from the Pegasus.'));
def(96, st(-2, 'a sleepless night in the tree'), K('day'), to(289));
def(97, fight(foe('Specter', 10, 14), {win:[K('spectre97')], note:'Whether it hit you matters if you win'}));
def(98, iff('has:Ice Keys', [K('pz', {q:'Count your Ice Keys and turn to that paragraph'})], [flag('gate98'), note('Without the Ice Keys you cannot open these gates. If you find them, come back here; if you search the whole Palace and find none, turn to 309.'), ch('The stores.', ['Explore the stores and warehouses', 187], ['Search elsewhere in the Ice Palace', 23])]));
def(99, ch('Magic against the webs.', ['Burn through with the Potion of Fire Breath', [drop('Potion of Fire Breath'), to(334)], 'has:Potion of Fire Breath'], ['Freeze them with the Wand of Cold', [drop('Wand of Cold'), to(334)], 'has:Wand of Cold'], ['Force your way through instead', 185]));
def(100, K('hon100'));
def(101, flag('tombs'), ch('The four tombs of ice.', ['Open the adult male Elf’s tomb', 201], ['Open the adult female Elf’s tomb', 228], ['Open the young female Elf’s tomb', 337], ['Open the Elf-child’s tomb', 112], ['Leave the tombs sealed', 137]));
def(102, to(295));
def(103, K('cast103'), ch('Where now?', ['Into the darkness', 319], ['The side passage', 191]));
def(104, ch('Nothing behind the trapped door.', ['Up one flight', 324], ['Up two flights', 183], ['The passageway leading away', 26]));
def(105, K('mustEat'), K('day'), K('mustEat'), fight(foe('Ice Demon', 9, 11), {postRound:'breath105', win:306, note:'At the start of each round roll a die: 1 to 3 and its breath costs you 1 Stamina'}));
def(106, K('ghosts106'));
def(107, ch('Steps up and steps down.', ['Up', 388], ['Down', 126]));
def(108, fight(foe('Ice Ghost', 7, 8, {ghost:1}), {onHit:'ghostHit', maceAny:1, win:79, note:'A sword does 1 damage on a die roll of 1 to 3; a heavy mace always does 2'}));
def(109, K('mite109'), ch('Leave by a light beam.', ['The red beam', 252], ['The blue beam', 274], ['The green beam', 364], ['The beam of pure darkness', 72]));
def(110, item('Stone Jaguar'), note('The Stone Jaguar (Skill 8, Stamina 8) fights for you once, at the start of a fight.'), ch('The Great Tower.', ['Up to the top floor', 164], ['Search elsewhere in the Ice Palace', 23]));
def(111, K('hon', {n:-1, why:'leaving the injured of your village'}), to(224));
def(112, K('hon', {n:-1, why:'tomb-robbing'}), lk(-1, 'a bad choice'), ch('The child’s toy crumbles.', ['Open another tomb', 101], ['Do something else', 137]));
def(113, iff(['has:Crossbow', 'f:bolts'], 34, 311));
def(114, K('mustEat'), iff('f:owl', 68, 335));
def(115, iff('f:coldOn', [], st(-2, 'the extreme cold')), ch('The spectral guard asks whom you seek.', ['Elokinan', 198], ['Tuinarel', 239], ['Tassaskil', 305], ['Meloniel', 253], ['Attack the Elf', 359]));
def(116, flag('hot116'), ch('The hot chamber at the foot of the stairs.', ['Back up the stairs', 324], ['Up two flights', 183, '!f:v183'], ['The passageway', 26], ['Search this chamber', 303]));
def(117, gold(3), prov(2), ch('Take the stone axe?', ['Take it', [item('Stone axe')]], ['Leave it', []]), ch('Take the ivory-handled dagger?', ['Take it', [item('Ivory-handled dagger')]], ['Leave it', []]), ch('Take the crude spear?', ['Take it', [item('Crude spear')]], ['Leave it', []]), K('hon', {n:-2, why:'killing a helpless man'}), to(235));
def(118, ch('The stone creature that powers the Sphere.', ['Open the door and attack', 219], ['Back to the T-junction: the middle path', 279], ['Back to the T-junction: the left-hand path', 37]));
def(119, lk(-2, 'Elokinan finds you unworthy'), to(309));
def(120, ch('The stone jaguar statuette glows.', ['Take it', 110], ['Up to the top floor of the Great Tower', 164], ['Search elsewhere in the Ice Palace', 23]));
def(121, K('hon', {n:-1, why:'leaving the prisoner to die'}), lk(-1, 'leaving the prisoner to die'), to(114));
def(122, fight(foe('Ice Drake', 10, 13), {win:[K('drakeGold'), to(331)]}));
def(123, ch('Nothing in the ice rubble.', ['Go on searching the homes', 263], ['Search elsewhere in the Ice Palace', 23]));
def(124, ch('The beast is stone again.', ['Take the steps down', 102], ['Take the spiral staircase up', 295]));
def(125, flag('owl'), K('day'), ch('The owl tells you of Tasrin the Sage.', ['Visit Tasrin', 314], ['Press on northwards', 289]));
def(126, end('dead', 'A trapdoor drops you from the Tower.'));
def(127, ch('A spectral Elf forms among the tombs.', ['Run and search elsewhere', 23], ['Prepare to fight it', 97]));
def(128, to(257));
def(129, K('day'), to(61));
def(130, st(-4, 'the rest of Relem’s magic bolts'), to(147));
def(131, fight(foe('Snow Tiger', 8, 10), {win:347}));
def(132, luck(345, 203));
def(133, K('r2p1le', {y:220, n:267}));
def(134, ch('People in harnesses leap into the sky.', ['Move in and attack', 230], ['Wait and see what happens', 363]));
def(135, K('daysIf', {min:5, y:108, n:390}));
def(136, flag('antiSpell'), note('Once, when you choose, you may ignore one spell a wizard casts at you in a fight.'), to(94));
def(137, ch('Done with the tombs.', ['Look at the ice organ', 11, '!f:organ'], ['Take the Ice Keys', 83, '!has:Ice Keys'], ['Search elsewhere in the Ice Palace', 23]));
def(138, K('cage138'), to(4));
def(139, iff('has:Magic crossbow bolts', 283, 178));
def(140, flag('cathIn'), iff('has:Silver brooch', 33, 288));
def(141, drop('Ice Bird'), note('Relem hesitates: you may drink a potion, cast a spell, use a magic item, or strike him once for 2 Stamina (more with the Demon enchantment). You may not eat.'), ch('One free action.', ['Strike Relem', [iff('f:demonSword', [K('relemDmg', {n:3})], [K('relemDmg', {n:2})]), to(275)]], ['Drink a potion, cast a spell or use an item', 275]));
def(142, st(-2, 'the spirit’s chill'), ch('The spirit begs for help.', ['Keep holding its hand', 192], ['Let go and flee', 23]));
def(143, SK(107, 25, 'Roll two dice: equal to or less than your Skill'));
def(144, st(-4, 'two blows in the back'), sk(-2, 'two blows in the back'), flag('skBack', 2), note('You regain 1 Skill after each of your next two fights.'), to(23));
def(145, to(257));
def(146, K('back', {to:7}));
def(147, iff('f:ring', [K('pz', {q:'Add up the letters of the ring’s last owner’s name (A=1 … Z=26), multiply by 3, and turn to that paragraph'})], 269));
def(148, flag('v148'), SK(281, 161, 'Roll two dice: equal to or less than your Skill'));
def(149, st(-2, 'the wizard’s blue dart'), ch('The Man-Orc blocks your path to the wizard.', ['Look quickly at the wizard', 208], ['Look carefully at the Demon statue', 350], ['Go on fighting the Man-Orc', 8]));
def(150, flag('g150'), to(14));
def(151, end('dead', 'Zeverin’s last spell burns you to the bone.'));
def(152, drop('Bronze medallion'), ch('The Skyriders’ gift.', ['Four Provisions', [K('provUp', {n:4})]], ['A brandy flask with 2 doses', [item('Brandy', 'Brandy')]]), K('cook'), to(240));
def(153, to(266));
def(154, K('mustEat'), st(-2, 'a bad night'), K('day'), K('mustEat'), to(289));
def(155, K('mustEat'), K('day'), K('mustEat'), to(113));
def(156, stDieS('the Ice Darts', 4), ch('The Dark Elf sniggers above you.', ['Abandon the Great Tower', 336], ['Shout again for him to come down and fight', 234]));
def(157, ch('The Ice Golem is not fooled.', ['Fight it', 333], ['Flee, taking a blow in the back', [st(-2, 'a blow in the back'), to(23)]]));
def(158, iff('f:iceSword', 302, 223));
def(159, drop('Silver brooch'), to(355));
def(160, K('xbow160'));
def(161, st(-6, 'the etched swordsmen'), ch('Winded on the icy ground.', ['Go on', 385], ['Retrace your steps', 3]));
def(162, st(-2, 'the fire, eased by the ring'), to(286));
def(163, ch('Ice gates bar steps down into the mist.', ['Try to get past the gates', 98], ['Explore the stores and buildings', 187]));
def(164, iff('has:Book', [ch('The old Elf spirit.', ['Offer him your book', [K('pz', {q:'Turn to the paragraph twice the number of pages in your book'})]], ['Keep it', 209])], 209));
def(165, st(-2, 'the dying Ice Ghost’s claws'), K('ghosts165'));
def(166, K('r2p1le', {y:[ch('You fool the old Elf. The crossroads.', ['Straight on', 64], ['To the left', 148], ['To the right', 189])], n:[ch('He is not deceived.', ['Run past him', 17], ['Attack him (no Honor lost for this)', [flag('noHon341'), to(341)]])]}));
def(167, note('An Ice Mite has snatched one of your things.'), K('deRace', {y:211, n:109, sk:8}));
def(168, K('newWpn', {n:'Magic scimitar', atk:1, over:1}), note('The Man-Orc’s scimitar is a Magic Sword: +1 Skill, which may take you above your Initial Skill.'), ch('A groan behind a heavy door.', ['Open the door', 358], ['Try the controls', 89]));
def(169, iff('has:Silver brooch', 159, 355));
def(170, st(-4, 'falling slabs of ice'), ch('The entrance is sealed behind you.', ['The passage opposite', 200, '!f:v200'], ['Leave the Tower and search elsewhere', 23], ['The stairs up', 242]));
def(171, K('gaunts171'));
def(172, K('r2p2le', {y:190, n:[st(-2, 'crashing into a rock'), to(248)]}));
def(173, flag('demonSword'), note('Against Demons the Ice Sword gives a further +1 Skill and its hits do 3 Stamina.'), to(94));
def(174, ch('The Frost Giant wants 5 Gold Pieces.', ['Pay and go on along the valley', [gold(-5), to(155)], 'afford:5'], ['Pay and cut back up to the path', [gold(-5), to(132)], 'afford:5'], ['Refuse and fight', 226]));
def(175, st(4, 'a sprinkle from the chalice'), lk(1, 'a sprinkle from the chalice'), to(309));
def(176, flag('coldward'), K('back', {to:360}));
def(177, K('buy177'), to(240));
def(178, K('bolts', {n:-1}), st(-3, 'Zeverin’s weaker Lightning Bolt'), ch('Your bolt glances off his shield of magic.', ['Use a Potion of Flying', 339, 'has:Potion of Flying'], ['Fire the Wand of Cold', 28, 'has:Wand of Cold'], ['Cast a Coldwarding spell', 85, 'f:coldward'], ['Grip your sword and wait for a chance to fight', 372]));
def(179, K('hon', {n:1, why:'tending the tombs'}), K('mustEat'), fight(foe('Elf-Ghost', 8, 9), {win:[ch('More may come.', ['Go elsewhere', 3], ['Go on toiling here', 21])]}));
def(180, item('Ice Bird'), note('The Ice Bird’s wings now show ten rainbow arcs of seven colored rays in each wing.'), to(23));
def(181, to(400));
def(182, fight(foe('Demonic Servant', 8, 7), {winRow:2, win:266, note:'Win two rounds in a row and it collapses'}));
def(183, unflag('hot116'), flag('v183'), luck(39, 313));
def(184, st(-4, 'a lump of rock from the explosion'), to(321));
def(185, flag('webSk', 1), note('The webs sap you: −1 Skill in your next fight.'), to(334));
def(186, to(272));
def(187, R6([[1, 2, [to(131)]], [3, 6, [to(347)]]], 'Roll one die'));
def(188, st(-2, 'the boulder'), sk(-1, 'a crushed arm (it returns after 4 days)'), flag('armSk', 1), to(86));
def(189, iff('has:Silver amulet', [K('pz', {q:'Add up the letters of the amulet’s first owner’s name (A=1 … Z=26), multiply by 5, and turn to that paragraph'})], 88));
def(190, to(248));
def(191, luck(12, 210));
def(192, st(-6, 'the spirit’s grip for three rounds'), K('hon', {n:1, why:'releasing the spirit'}), lk(1, 'the spirit’s blessing'), ch('The spirit blesses you.', ['The armorer’s workshop', 30, '!f:w30'], ['The jeweler’s workshop', 218, '!f:w218'], ['Search elsewhere in the Ice Palace', 23]));
def(193, ch('A ring of fire encloses the room.', ['Study the magical vortex', 346], ['Run out through the ring of fire, with your magical ring', 293, 'f:ring'], ['Run out through the ring of fire', 247, '!f:ring']));
def(194, K('flee194'), to(324));
def(195, K('blows195'), item('Ice Keys'), note('Forty-four Ice Keys.'), to(23));
def(196, st(-4, 'a bolt at point-blank range'), K('de196'));
def(197, K('honIf', {lo:[[6, 217], [11, 24], [99, 343]]}));
def(198, st(-2, 'the flying butterfly knives'), to(359));
def(199, fight(foe('Wizard', 8, 8, {hum:1}), {win:168}));
def(200, flag('v200'), K('bird200'));
def(201, item('Ice Sword'), note('The Ice Sword is not magical, but it has great latent power.'), K('hon', {n:-1, why:'tomb-robbing'}), ch('The tombs.', ['Open another tomb', 101], ['Do something else', 137]));
def(202, flag('deBolt'), K('deDmg', {n:2}), K('deRace', {y:9, n:186, sk:10}));
def(203, end('dead', 'The avalanche sweeps you off the mountain.'));
def(204, iff('f:iceSword', 181, 151));
def(205, to(297));
def(206, flag('smoke2'), note('Your first blow strikes home: the Smoke Demon has 2 less Stamina.'), K('smoke13'));
def(207, to(257));
def(208, st(-2, 'another of the wizard’s darts'), to(149));
def(209, ch('Lefarel can tell you of one thing.', ['Zeverin and his weakness', 323], ['Control of the Tower of Destruction', 231], ['Elven magic in the Ice Palace', 69]));
def(210, fight(foe('Demonbat', 8, 10), {win:[ch('The Demonbat is dead.', ['Back into the darkness', 319], ['Move round the edge of the darkness', 12])]}));
def(211, ch('Leave by a light beam.', ['The red beam', 252], ['The blue beam', 274], ['The beam of pure darkness', 72], ['The green beam', 364]));
def(212, luck(53, 250));
def(213, fight(foe('Elf-Ghost', 8, 9), {win:[ch('The graveyard.', ['Leave and go elsewhere', 3], ['Go on with the work', 179])]}));
def(214, to(23));
def(215, iff('f:ring', [], st(-4, 'the burning lasso')), to(182));
def(216, R6([[1, 2, [to(340)]], [3, 6, [K('day'), to(289)]]], 'Roll one die'));
def(217, to(3));
def(218, flag('w218'), K('deRace', {y:389, n:245, sk:9}));
def(219, st(-2, 'the hurled rock'), fight(foe('Brimstone Golem', 8, 11), {win:[SK([], st(-2, 'a flying shard'), 'Roll two dice: equal to or less than your Skill and you dodge the shards'), gold(5), ch('The aperture flares and pulses.', ['Clamber into the wall aperture', 55], ['Back to the junction: the middle path', 279], ['Back to the junction: the left-hand path', 37])]}));
def(220, st(-2, 'the Man-Orc’s blow'), K('mo220'));
def(221, K('haunt221'), to(88));
def(222, fight(foe('Giant Wolverine', 10, 9), {skMod:-1, win:[ch('The homes of the Ice Elves.', ['Go on searching the homes', 263], ['Search elsewhere in the Ice Palace', 23])], note:'−1 to your Skill for this fight only, from the musk'}));
def(223, st(-4, 'the magic bolts'), iff('has:Shield of Warding', 236, 130));
def(224, K('mustEat'), ch('A Polar Worm erupts from the snow.', ['Attack it', 382], ['Run for cover behind the drifts', 20]));
def(225, lk(1, 'the dragon falls for it'), to(205));
def(226, fight(foe('Frost Giant', 10, 10), {win:60}));
def(227, ch('You rise out of the Great Golem’s reach.', ['Fly past it to the stairs opposite', 367], ['Shoot at it with crossbow bolts', 241, ['has:Crossbow', 'f:bolts']], ['Set down the Stone Jaguar to fight it', 353, 'has:Stone Jaguar']));
def(228, K('hon', {n:-1, why:'tomb-robbing'}), ch('The wand snaps in your hand.', ['Open another tomb', 101], ['Do something else', 137]));
def(229, item('Shield of Warding'), note('The Shield of Warding: against missiles (and spells named Bolt) roll two dice; 2 to 8 and it turns the attack aside.'), ch('A sealed ice door groans at the base of the Tower.', ['Try to open it', 277], ['Search elsewhere', 23]));
def(230, fight(foe('Tower Servant', 8, 7, {hum:1}), {win:[luck(330, 259)]}));
def(231, to(255));
def(232, gold(6), ch('A Potion of Fire Breath in the chest.', ['Take it', [item('Potion of Fire Breath')]], ['Leave it', []]), ch('Back at the main junction.', ['The left-hand turning', 37], ['The right-hand turning', 118]));
def(233, item('Tasrin’s Ring'), flag('ring'), item('Potion of Stamina'), gold(3), K('provUp', {n:4}), K('day'), to(354));
def(234, K('boltSpell', {n:5, why:'the Dark Elf’s Lightning Bolt'}), to(272));
def(235, K('mustEat'), K('day'), to(308));
def(236, to(147));
def(237, fight(foe('Smoke Wraith', 8, 9), {win:[ch('The Smoke Wraith is gone.', ['Search the spherical chamber', 71], ['Back to the three-way junction', 379])]}));
def(238, ch('The amulet floats away from you.', ['Look at the clock-faces again', 14], ['Enter a light beam', 300]));
def(239, st(-2, 'the whirring blades'), to(359));
def(240, ch('Howls and a scream from behind the rocks.', ['Dash in', 361], ['Sneak past', 105]));
def(241, K('golem241'));
def(242, ch('An incense-burner hangs seven meters up.', ['Cut the chain with a crossbow bolt', 394, ['has:Crossbow', 'f:bolts']], ['Fly up with a Potion of Flying', 22, 'has:Potion of Flying'], ['Cast a Linkcut spell', 249, 'f:linkcut'], ['Leave it and go down the stairs', 57]));
def(243, stDieS('Relem’s fire'), iff('has:Ice Bird', 141, 275));
def(244, fight(foe('Grizzly Bear', 9, 12), {win:[K('day'), to(289)]}));
def(245, flag('gasSk', 4), note('The gas: −2 to your Skill for the first four rounds of the fight.'), to(35));
def(246, K('mustEat'), K('mustEat'), K('day'), K('mustEat'), ch('Two routes through the Icefinger Mountains.', ['The safe, broad valley route', 40], ['The rocky path high up the rock face', 16]));
def(247, st(-10, 'the ring of superhot fire'), ch('The junction of two passages; the Tower shakes.', ['Back towards the Golem room', 19], ['The passage you have not visited', 38]));
def(248, ch('A wounded barbarian of the Bloodied Eagle tribe.', ['Dress his wound, leave him and climb back to the trail', 235], ['Clean his wound and stay with him', 90], ['Kill him and take his belongings', 117]));
def(249, unflag('linkcut'), SK([], st(-2, 'the incense-burner hits your chest'), 'Roll two dice: equal to or less than your Skill and you catch it cleanly'), item('Incense-burner'), to(57));
def(250, ch('A small White Dragon wants iced human for tea.', ['Offer it Gold Pieces', 276, 'afford:1'], ['Attack it', 122], ['Try a brilliant conversational gambit', 362]));
def(251, iff('f:star', 264, 128));
def(252, st(-2, 'the chilling beam'), ch('Outside the Tower of Airy Light.', ['Go back in at ground level', 381], ['Search elsewhere in the Ice Palace', 23]));
def(253, st(-2, 'the butterfly knives'), to(359));
def(254, st(-2, 'the Zombie’s surprise attack'), fight(foe('Barbarian Zombie', 7, 9), {win:135}));
def(255, luck(298, 355));
def(256, K('xbow256'));
def(257, K('chalice', {to:23, lk:1}), to(285));
def(258, ch('Something is wrong at the cabin.', ['Back off and leave', 154], ['Sneak round looking for clues', 206], ['Open the front door', 13]));
def(259, st(-2, 'a crossbow bolt in the back'), to(330));
def(260, st(-2, 'the Golem is not fooled'), lk(-1, 'a wasted potion'), ch('The Ice Golem.', ['Fight it', 333], ['Flee and search elsewhere', 23]));
def(261, drop('Bag of salt'), to(370));
def(262, ch('A merchant from Zengis joins the camp.', ['Sell him something', 369], ['Buy something', 7], ['Settle down for the night', 280]));
def(263, ch('An Elf-spirit begs you to help his father.', ['Make for the workshops', 2], ['Head for the Great Tower', 278], ['Somewhere else in the Ice Palace', 357]));
def(264, K('chalice', {to:25, lk:2}), to(285));
def(265, ch('A door at the base of the great central tower.', ['Go in there', 138], ['Go in through the gatehouse', 4]));
def(266, ch('A passage of black stone lit red.', ['Open the closed door', 171], ['Look through the open doorway', 376], ['Walk on past the open doorway', 143]));
def(267, st(-2, 'the Man-Orc’s scimitar'), ch('You missed the gem.', ['Lash out at the gem again', 133], ['Concentrate on the Man-Orc', 8]));
def(268, luck(86, 188));
def(269, K('st2d', {why:'Relem’s furious onslaught'}), iff('has:Ice Bird', 141, 275));
def(270, ch('An illusory wall hides an arched entrance.', ['Enter the dark chamber', 221], ['Go on along the passage', 88]));
def(271, K('zev271'));
def(272, K('de272'));
def(273, item('Potion of Stamina'), K('fillProv'), to(27));
def(274, ch('Outside the Tower of Airy Light.', ['Go back in', 381], ['Search elsewhere in the Ice Palace', 23]));
def(275, K('relem275'));
def(276, K('dragonGold'), st(-3, 'the dragon’s frost breath'), to(122));
def(277, fight(foe('Elf-Ghost', 8, 9), {onWound:'elfDrain', flee:{to:144, label:'Flee (the blows as you go come at 144)', free:1}, win:214, note:'Each time it hits you roll a die: 4 to 6 and it drains 1 Skill too'}));
def(278, fight(foe('Stone Jaguar', 8, 8), {win:124}));
def(279, ch('A round chamber of black rock with stairs up and down.', ['Up', 183, '!f:v183'], ['Down', 116]));
def(280, K('day'), K('take', {n:'up to 3 Provisions', s:[K('provUp', {n:3})]}), item('Akvavit'), note('Akvavit: restores up to 5 Stamina and gives +1 Skill in your next fight only.'), to(235));
def(281, ch('You spring back from the animated carvings.', ['Go on', 385], ['Retrace your steps', 3]));
def(282, ch('Night falls among the pines.', ['The trees on the right, where an owl hoots', 299], ['The trees on the left', 216]));
def(283, K('zev283'));
def(284, ch('A fearful moan from a dark chamber.', ['Enter the dark chamber', 49], ['The jeweler’s workshop', 218, '!f:w218'], ['The armorer’s workshop', 30, '!f:w30'], ['Search elsewhere in the Ice Palace', 23]));
def(285, item('Potion of Invisibility'), iff('f:iceSword', 309, iff('has:Ice Sword', 42, 309)));
def(286, to(375));
def(287, flag('v287'), ch('The Tower of Black Ice.', ['Search elsewhere in the Ice Palace', 23], ['Search this chamber thoroughly', 317], ['Go down the steps', 127]));
def(288, iff('has:Incense-burner', 383, 56));
def(289, to(378));
def(290, drop('Potion of Flying'), iff('has:Potion of Invisibility', 51, 391));
def(291, K('mustEat'), K('day'), K('mustEat'), to(27));
def(292, K('de292'));
def(293, st(-4, 'the ring of fire, eased by your ring'), ch('The junction of two passages; the Tower shakes.', ['Back towards the Golem room', 19], ['The other passage', 38]));
def(294, {t:'restore', a:['st']}, K('day'), to(273));
def(295, ch('A Dark Elf hovers out of reach, about to cast a spell.', ['Flee from the Great Tower', 336], ['Shoot at him with your crossbow', 326, ['has:Crossbow', 'f:bolts']], ['Challenge him to come down and fight', 156]));
def(296, iff('has:Stone Jaguar', [ch('The Great Golem.', ['Let the Stone Jaguar help you', 353], ['Fight alone', [K('golem296')]])], [K('golem296')]));
def(297, ch('Little cover on the way to the Sphere.', ['Go on straight ahead', 344], ['Sweep round to the far side', 398]));
def(298, iff('has:Bronze medallion', 169, iff('has:Silver brooch', 159, 355)));
def(299, ch('A great Snow Owl watches from a pine.', ['Back away to the other pines', 216], ['Move ahead regardless', 125]));
def(300, ch('Which light beam?', ['The green beam', 252], ['The blue beam', 167], ['The red beam', 274]));
def(301, flag('heal'), K('back', {to:360}));
def(302, iff('has:Shield of Warding', 236, 130));
def(303, SK(349, 116, 'Roll two dice: equal to or less than your Skill'));
def(304, ch('Four magic crossbow bolts of blue ice.', ['Take them', [item('Magic crossbow bolts'), K('mbolts', {n:4})]], ['Leave them', []]), to(284));
def(305, to(197));
def(306, K('mustEat'), K('day'), K('mustEat'), drop('Dogs and sled'), K('arrive'), ch('The Ice Palace looms before you.', ['Try the gatehouse', 138], ['Scout round for another way in', 265]));
def(307, st(-2, 'the skeletal creature’s spear'), iff('f:pegasus', 78, 182));
def(308, K('mustEat'), ch('A winged shape circles to the south.', ['Set off north', 212], ['Stay in the cave', 387]));
def(309, iff('has:Potion of Flying', 290, iff('has:Bronze medallion', 328, 215)));
def(310, ch('The Dark Elf’s keys, robe and dagger.', ['Take his keys and open the doors at the top of the stairs', 164], ['Take his keys and open the door in the basement', 45], ['Take his robe and dagger', 392]));
def(311, to(291));
def(312, st(2, 'the Elf-lord’s strength'), flag('elfHelp', 3), note('+1 to your Skill for the next three rounds.'), K('relem275'));
def(313, iff('f:ring', [K('pz', {q:'Add up the letters of the ring’s last owner’s name (A=1 … Z=26), multiply by 2, and turn to that paragraph'})], [st(-5, 'the swirling fiery darts'), to(286)]));
def(314, K('mustEat'), K('r2m1le', {y:258, n:13}));
def(315, ch('Use the Potion of Fire Breath on the ramp?', ['Yes', [drop('Potion of Fire Breath'), to(370)]], ['No', 395]));
def(316, st(-4, 'a venomed bolt'), flag('deVenom'), ch('He fires poisoned bolts.', ['Go on trading crossbow fire', 47, ['has:Crossbow', 'f:bolts']], ['Head for the door of the Tower of Shielding', 196], ['Run and search elsewhere', 23]));
def(317, ch('A small carved portal you cannot open.', ['Search elsewhere', 23], ['Go down the icy steps', 127]));
def(318, st(-3, 'the dragon’s breath'), to(122));
def(319, iff('f:coldOn', [], st(-3, 'the bitter cold of the darkness')), to(12));
def(320, K('mustEat'), flag('v320'), ch('An Ice Golem bars the stair: only Elves may pass.', ['Back off and search elsewhere', 23], ['Fight the Ice Golem', 333], ['Pass yourself off as an Elf', 368]));
def(321, to(294));
def(322, ch('Without climbing gear?', ['Try it anyway', 172], ['Turn back', 235]));
def(323, flag('zevCold'), to(255));
def(324, unflag('hot116'), ch('Back from the depths of the Sphere.', ['The steps leading up', 183, '!f:v183'], ['Back to the main junction: the left-hand turning', 37], ['Back to the main junction: the right-hand turning', 118]));
def(325, note('You have time for one thing: cast a spell, drink brandy or a potion, or use a magic item.'), to(158));
def(326, stDieS('the Ice Darts'), to(59));
def(327, iff('f:star', 145, 175));
def(328, flag('pegasus'), iff('has:Potion of Invisibility', 51, 391));
def(329, K('bolts', {n:-1}), to(291));
def(330, note('You have time for three actions (not all of them meals): eat, drink a potion, cast a spell or use a magic item.'), to(204));
def(331, ch('A bronze medallion engraved with a winged horse.', ['Take it', [item('Bronze medallion')]], ['Leave it', []]), to(53));
def(332, unflag('coldward'), flag('coldOn'), to(115));
def(333, fight(foe('Ice Golem', 9, 9), {onWound:'golem333', win:[ch('A landing with passages left and right.', ['The left-hand passage', 351, '!f:v351'], ['The right-hand passage', 200, '!f:v200'], ['Up the stairs', 242])], note:'Each time it hits you roll a die: 1 to 3 and the blow does 3 Stamina'}));
def(334, K('r2p2le', {y:65, n:399}));
def(335, end('fail', 'You have failed; the Tower of Destruction will come.'));
def(336, stDieS('the Ice Darts as you flee'), to(23));
def(337, ch('The jewelled amulet is worth 15 Gold Pieces.', ['Add it to your Treasure', [gold(15)]], ['Leave it', []]), K('hon', {n:-1, why:'tomb-robbing'}), ch('What now?', ['Open another tomb', 101], ['Do something else (the book says turn to 263)', 263]));
def(338, K('bolts', {n:0}), ch('Your bolt is turned aside.', ['Go on trading crossbow fire', 47, ['has:Crossbow', 'f:bolts']], ['Head for the door of the Tower of Shielding', 196], ['Run and search elsewhere', 23]));
def(339, drop('Potion of Flying'), K('r2p1le', {y:271, n:75}));
def(340, ch('A grizzly bear snuffles about the wood.', ['Attack the bear', 244], ['Climb a tree and hide', 96], ['Lay down food and sneak off', 50]));
def(341, fight(foe('Elf Spirit', 7, 7), {foeDmg:4, win:[iff('f:noHon341', [], K('hon', {n:-1, why:'attacking the old, confused spirit'})), ch('The crossroads.', ['The path directly ahead', 64], ['The path to your left', 148], ['The path to your right', 189])], note:'Each round he wins costs you 4 Stamina'}));
def(342, flag('w342'), SK(304, 284, 'Roll two dice: equal to or less than your Skill'));
def(343, to(309));
def(344, to(379));
def(345, lk(1, 'the avalanche passes by'), to(113));
def(346, st(-2, 'a falling chunk of rock'), flag('noEat'), note('No time to eat until you escape the Tower, though you may drink a potion.'), iff('f:ring', 293, 247));
def(347, item('Climbing gear'), note('Oil for your lantern.'), K('take', {n:'up to 8 meals of frozen food', s:[K('provUp', {n:8})]}), K('mustEat'), K('day'), K('mustEat'), to(23));
def(348, K('boltSpell', {n:5, why:'the Dark Elf’s Lightning Bolt'}), K('deRace', {y:9, n:186, sk:10}));
def(349, ch('A hidden door, maybe booby-trapped.', ['Open it anyway', 93], ['Open it with your crowbar', 104, 'has:Crowbar'], ['Up one flight', 324], ['Up two flights', 183, '!f:v183'], ['The passage leading away', 26]));
def(350, st(-2, 'another blue dart'), ch('The Stone Demon’s left eye glows blue.', ['Look carefully at the wizard', 208], ['Strike at the glowing gem', 133], ['Go on fighting the Man-Orc', 8]));
def(351, flag('v351'), iff('has:Silver amulet', [K('pz', {q:'Add up the letters of the amulet’s giver’s name (A=1 … Z=26) and turn to that paragraph'})], 170));
def(352, flag('filandre'), note('A ledger signed Filandre, with a rune for magic and one perhaps for armor.'), ch('The armorer’s workshop.', ['The jeweler’s workshop', 218, '!f:w218'], ['The weaponmaker’s workshop', 342, '!f:w342'], ['Search elsewhere in the Ice Palace', 23]));
def(353, drop('Stone Jaguar'), ch('The Golem crushes the Stone Jaguar.', ['Fight the Golem', 296], ['Fly past it to the steps opposite', 367, 'has:Potion of Flying'], ['Fly and shoot with the crossbow', 241, ['has:Potion of Flying', 'has:Crossbow', 'f:bolts']]));
def(354, K('wx354'));
def(355, ch('Lefarel has gone.', ['Down to the basement', 45, '!f:v45'], ['Search elsewhere in the Ice Palace', 23]));
def(356, ch('The Dark Elf talks for his life.', ['Kill him anyway', 384], ['Bind and gag him', 310]));
def(357, K('hon', {n:-1, why:'refusing the spirit’s plea'}), to(23));
def(358, K('hon', {n:1, why:'rescuing the prisoner'}), lk(1, 'rescuing the prisoner'), ch('The Sphere is about to blow.', ['Help him out', 184], ['Save your own skin', 121]));
def(359, fight(foe('Elf-Spirit', 10, 7), {win:197}));
def(360, iff('has:Book', [drop('Book')], []), K('spells360'));
def(361, fight(foe('Polar Bear', 9, 14), {win:396}));
def(362, K('r2p1le', {y:318, n:225}));
def(363, luck(330, 259));
def(364, ch('The middle floor of the Tower of Airy Light.', ['Search the rooms', 92, '!f:r92'], ['The red light beam', 397], ['The yellow light beam', 167], ['The purple light beam', 274]));
def(365, K('daysIf', {min:5, y:254, n:135}));
def(366, ch('The old shaman is dead.', ['Look around for things to help you', 41], ['Press on at once', 224]));
def(367, st(-4, 'the wall of force and a hefty thump'), to(296));
def(368, ch('How will you fool the Ice Golem?', ['Speak in an Elf-like voice', 10], ['Drink a potion', 58], ['Some other approach', 157]));
def(369, K('sell369'));
def(370, ch('An old Elven spirit points his wand: Elves only.', ['Drink a potion', 74], ['Run past the Elf', 17], ['Attack the Elf', 341], ['Pretend to be an Elf', 166]));
def(371, flag('v371'), luck(123, 222));
def(372, st(-3, 'Zeverin’s magic darts'), st(-2, 'a second set of darts'), to(271));
def(373, st(-2, 'the Giant’s club'), to(226));
def(374, ch('The brown book and the Ice Bird.', ['Take the Ice Bird and the book', [item('Ice Bird'), item('Book'), note('The brown book has exactly 180 pages.')]], ['Leave them', []]), ch('Leave the chamber.', ['The passageway opposite', 351, '!f:v351'], ['Leave the Tower and search elsewhere', 23], ['Up the stairs', 242]));
def(375, K('demon375'));
def(376, K('gaunts376'));
def(377, flag('linkcut'), K('back', {to:360}));
def(378, ch('A dead Snow Fox in a snare.', ['Take it', [item('Snow Fox')]], ['Leave it', []]), K('mustEat'), K('day'), K('mustEat'), ch('Footprints slip away down into the pine scrub.', ['Detour and investigate', 31], ['Press ahead', 235]));
def(379, ch('A three-way junction inside the Sphere.', ['The right-hand passage', 118], ['The left-hand passage', 37], ['Straight on', 279]));
def(380, item('Potion of Speed'), note('Potion of Speed: in the first fight after you drink it, you strike twice in each of the first three rounds.'), to(120));
def(381, flag('v381'), ch('The ground floor of the Tower of Airy Light.', ['The blue light beam', 364], ['The green light beam', 15], ['Search another part of the Ice Palace', 23]));
def(382, fight(foe('Polar Worm', 9, 11), {win:[ch('The Polar Worm is dead.', ['Cut it open for treasure', 73], ['Go on', 282])]}));
def(383, drop('Incense-burner'), lk(1, 'the High Priest’s blessing'), K('skBack1'), to(56));
def(384, K('hon', {n:-1, why:'killing a surrendering foe'}), to(310));
def(385, ch('Intense cold in the antechamber.', ['Use a spell', 332, 'f:coldward'], ['Go on without one', 115]));
def(386, to(114));
def(387, K('mustEat'), K('day'), to(308));
def(388, iff('has:Potion of Flying', [ch('The Great Golem.', ['Fly past it with your Potion of Flying', [drop('Potion of Flying'), to(227)]], ['Fight it', 296])], 296));
def(389, flag('de389'), to(35));
def(390, to(79));
def(391, luck(153, 307));
def(392, st(-2, 'the dagger’s acid needle'), ch('The Dark Elf’s keys.', ['Open the door at the top of the stairs', 164], ['Open the door in the basement', 45], ['Search elsewhere in the Ice Palace', 23]));
def(393, prov(-2), ch('The bear is still following you.', ['Fight the bear', 244], ['Climb a tree', 96]));
def(394, K('bolts', {n:-1}), ch('A wasted bolt.', ['Use a Potion of Flying', 22, 'has:Potion of Flying'], ['Cast a Linkcut spell', 249, 'f:linkcut'], ['Take the stairs back down', 57]));
def(395, K('r2p1le', {y:370, n:[st(-3, 'a fall on the ramp'), to(370)]}));
def(396, K('take', {n:'6 Gold Pieces', s:[gold(6)]}), prov(3), item('Dogs and sled'), ch('A heavy bag of salt.', ['Take it', [item('Bag of salt')]], ['Leave it', []]), to(306));
def(397, ch('The ground-floor chamber of the Tower of Airy Light.', ['The blue beam', 364], ['The green beam', 15], ['Search another part of the Ice Palace', 23]));
def(398, st(-2, 'skeletal talons in your back'), fight(foe('Demonic Servant', 8, 7), {win:344}));
def(399, K('boltSpell', {n:5, why:'Zeverin’s Lightning Bolt'}), to(65));
def(400, end('win', 'Elokinan frees you from Relem’s reach, and Allansia is saved.'));
const PG0 = 13, PGN = 116;
const PG = [0, 13, 13, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 21, 21, 21, 21, 21, 22, 22, 22, 22, 22, 22, 23, 23, 23, 24, 24, 24, 24, 24, 24, 25, 25, 25, 25, 26, 27, 27, 27, 27, 27, 27, 28, 28, 28, 28, 28, 28, 29, 30, 30, 30, 30, 30, 31, 31, 31, 31, 31, 31, 31, 32, 33, 33, 33, 33, 33, 34, 34, 34, 35, 35, 35, 35, 36, 36, 37, 37, 37, 37, 37, 37, 38, 38, 38, 38, 38, 39, 39, 40, 40, 40, 40, 41, 41, 41, 41, 42, 42, 42, 43, 43, 44, 44, 44, 44, 44, 44, 45, 45, 45, 45, 45, 46, 46, 46, 46, 47, 47, 47, 47, 47, 48, 48, 48, 49, 49, 49, 49, 49, 49, 49, 50, 50, 50, 51, 51, 51, 51, 51, 52, 52, 52, 53, 53, 53, 53, 53, 53, 54, 54, 54, 54, 55, 55, 56, 56, 56, 56, 56, 57, 57, 57, 58, 58, 58, 59, 59, 59, 59, 60, 60, 60, 60, 60, 61, 61, 61, 61, 62, 62, 62, 62, 63, 63, 63, 64, 64, 64, 64, 64, 64, 65, 65, 66, 66, 66, 66, 66, 67, 67, 67, 67, 68, 68, 68, 69, 69, 69, 70, 70, 70, 70, 71, 71, 71, 72, 72, 72, 73, 73, 73, 73, 74, 74, 74, 74, 75, 75, 75, 75, 75, 76, 76, 76, 76, 76, 77, 77, 77, 77, 78, 78, 78, 78, 78, 80, 80, 80, 81, 81, 81, 81, 81, 81, 82, 82, 82, 83, 83, 84, 84, 85, 85, 85, 85, 85, 86, 86, 86, 86, 86, 86, 86, 87, 87, 88, 88, 88, 90, 90, 90, 90, 90, 90, 90, 90, 90, 91, 92, 92, 92, 93, 93, 93, 93, 93, 93, 94, 94, 94, 94, 95, 95, 96, 96, 96, 97, 97, 97, 97, 97, 97, 98, 98, 98, 99, 99, 99, 100, 100, 100, 100, 100, 100, 101, 101, 101, 101, 101, 102, 102, 102, 103, 103, 103, 104, 104, 104, 105, 105, 105, 105, 106, 106, 106, 106, 107, 107, 107, 107, 107, 107, 108, 108, 108, 108, 109, 109, 110, 110, 110, 110, 111, 111, 111, 111, 111, 111, 111, 112, 112, 113, 113, 113, 113, 113, 113, 113, 114, 114, 114, 114];
const PE = [0, 13, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 21, 21, 21, 21, 21, 22, 22, 22, 22, 22, 22, 23, 23, 23, 24, 24, 24, 24, 24, 24, 25, 25, 25, 25, 26, 27, 27, 27, 27, 27, 27, 28, 28, 28, 28, 28, 28, 29, 30, 30, 30, 30, 30, 31, 31, 31, 31, 31, 31, 31, 32, 33, 33, 33, 33, 33, 34, 34, 34, 35, 35, 35, 35, 36, 36, 37, 37, 37, 37, 37, 37, 38, 38, 38, 38, 38, 39, 39, 40, 40, 40, 40, 41, 41, 41, 41, 42, 42, 42, 43, 43, 44, 44, 44, 44, 44, 44, 45, 45, 45, 45, 45, 46, 46, 46, 46, 47, 47, 47, 47, 47, 48, 48, 48, 49, 49, 49, 49, 49, 49, 49, 50, 50, 50, 51, 51, 51, 51, 51, 52, 52, 52, 53, 53, 53, 53, 53, 53, 54, 54, 54, 54, 55, 55, 56, 56, 56, 56, 56, 57, 57, 57, 58, 58, 58, 59, 59, 59, 59, 60, 60, 60, 60, 60, 61, 61, 61, 61, 62, 62, 62, 62, 63, 63, 63, 64, 64, 64, 64, 64, 64, 65, 65, 66, 66, 66, 66, 66, 67, 67, 67, 67, 68, 68, 68, 69, 69, 69, 70, 70, 70, 70, 71, 71, 71, 72, 72, 72, 73, 73, 73, 73, 74, 74, 74, 74, 75, 75, 75, 75, 75, 76, 76, 76, 76, 76, 77, 77, 77, 77, 78, 78, 78, 78, 78, 80, 80, 80, 81, 81, 81, 81, 81, 81, 82, 82, 82, 83, 83, 84, 84, 85, 85, 85, 85, 85, 86, 86, 86, 86, 86, 86, 86, 87, 87, 88, 88, 88, 90, 90, 90, 90, 90, 90, 90, 90, 90, 91, 92, 92, 92, 93, 93, 93, 93, 93, 93, 94, 94, 94, 94, 95, 95, 96, 96, 96, 97, 97, 97, 97, 97, 97, 98, 98, 98, 99, 99, 99, 100, 100, 100, 100, 100, 100, 101, 101, 101, 101, 101, 102, 102, 102, 103, 103, 103, 104, 104, 104, 105, 105, 105, 105, 106, 106, 106, 106, 107, 107, 107, 107, 107, 107, 108, 108, 108, 108, 109, 109, 110, 110, 110, 110, 111, 111, 111, 111, 111, 111, 111, 112, 112, 113, 113, 113, 113, 113, 113, 113, 114, 114, 114, 114, 114];
const RULINGS = [
  ['Honor', 'Your Honor starts at 6. The guide keeps it and shows it beside your scores; it is never capped.'],
  ['Time', 'Until you reach the Sphere the guide counts a day each time you stop for the night to sleep, and shows the count. Where the book says you must eat a meal, the guide takes a Provision without giving Stamina; with none left you lose 2 Stamina.'],
  ['Turn to a number you work out', 'Where the book asks you to work out a paragraph (from a puzzle, a name or a count), the guide asks you for the number and turns there. A wrong number takes you wherever it leads, as in the book.'],
  ['Your crossbow', 'The guide counts your crossbow bolts; a shot uses one bolt. Magic bolts are counted separately.'],
  ['Spells', 'Each spell Lefarel teaches you can be cast once. The Luck and Healing spells can be cast from your choices at any time out of a fight; Coldwarding and Linkcut are offered where the book offers them.'],
  ['The Shield of Warding', 'Against crossbow bolts and spells called Bolt the guide rolls two dice: 2 to 8 and the shield turns the attack aside.'],
  ['Tassaskil’s enchantment against a wizard', 'The guide offers it when one of Zeverin’s spells strikes you: use it then and that spell does you no harm.'],
  ['The Stone Jaguar', 'At the start of any fight the guide offers the Stone Jaguar (Skill 8, Stamina 8), which fights for you until it falls, once only.'],
  ['The Wand of Cold', 'In any fight the guide offers the Wand of Cold in place of a sword blow: it does 5 Stamina, and it has one charge.'],
  ['Next-fight potions and drinks', 'The Potion of Fire Breath, the Potion of Speed and the akvavit work in the first fight after you drink them; the guide rolls their extra dice for you in the first three rounds.'],
  ['Ice Ghosts', 'A sword does only 1 Stamina to an Ice Ghost when you roll 1 to 3 on a die after a hit; a heavy mace always does 2.'],
  ['After the young Elf-maiden’s tomb (337)', 'The book sends you to 263 for “some other action”, though the other tombs send you to 137. The guide follows the book.'],
  ['Skill lost for a while', 'Skill the book takes until your next fight (the webs) counts only in that fight. Skill lost to the Elf-Ghost’s blows (144) comes back a point after each of your next two won fights; the crushed arm (188) heals after four days.']
];
const sum = a => a.reduce((x, y) => x + y, 0);
const PZ = {5:140, 14:80, 26:81, 32:180, 64:100, 98:44, 147:243, 164:360, 189:270, 200:374, 313:162, 351:54};
const meal = c => { const F = F0(c); if(num(c.prov) > 0){ c.prov = num(c.prov) - 1; return 'a Provision'; } if(hasI(c, 'Elven weybread')){ H2.drop(c, 'Elven weybread'); return 'Elven weybread'; } return ''; };
const fnx = {
  lkT(c, s, h){ const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1);
    h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? s.y : s.n; },
  skT(c, s, h){ return [fn('skR', s)]; },
  skR(c, s, h){ const mod = num(s.mod), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure');
    h.say(c, `Test your Skill: ${t} against ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? s.y : s.n; },
  pz(c, s, h){ return [{t:'num', q:s.q, k:'pz', min:1, max:400, goto:true, btn:'Turn to it', simAns:PZ[c.g && c.g.sec]}]; },
  back(c, s, h){ return [to(s.to)]; },
  take(c, s, h){ return [ch(`Take ${s.n}?`, ['Take', A(s.s)], ['Leave', []])]; },
  hon(c, s, h){ const F = F0(c); F.hon = num(F.hon == null ? 6 : F.hon) + num(s.n); h.say(c, `Honor ${s.n > 0 ? '+' : ''}${s.n}${s.why ? ` (${s.why})` : ''}: ${F.hon}.`); return []; },
  honIf(c, s, h){ const v = honOf(c); for(const [mx, t] of s.lo) if(v <= mx) return [to(t)]; return []; },
  hon100(c, s, h){ const v = honOf(c); h.say(c, `Your Honor is ${v}.`); return [to(v <= 4 ? 119 : v <= 8 ? 327 : v <= 10 ? 251 : v === 11 ? 207 : 343)]; },
  day(c, s, h){ const F = F0(c); if(!F.dayStop){ F.days = num(F.days) + 1; h.say(c, `A night passes: ${F.days} day${F.days > 1 ? 's' : ''} elapsed.`); } else F.nights = num(F.nights) + 1;
    const t = num(F.days) + num(F.nights);
    if(F.armSk && F.armDay == null) F.armDay = t - 1;
    if(F.armSk && t - num(F.armDay) >= 4){ F.armSk = 0; c.sk = Math.min(num(c.skI), num(c.sk) + 1); h.say(c, `Your crushed arm has healed: Skill ${c.sk}.`); }
    return []; },
  daysIf(c, s, h){ const d = num(F0(c).days); h.say(c, `${d} days have passed.`); return [to(d >= s.min ? s.y : s.n)]; },
  mustEat(c, s, h){ const m = meal(c); if(m) h.say(c, `You must eat: ${m} goes, with no Stamina gained.`); else { c.st = num(c.st) - 2; h.say(c, `You have nothing to eat: −2 Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return [end('dead', 'You starve in the cold.')]; } return []; },
  provUp(c, s, h){ const n = Math.min(num(s.n), 10 - num(c.prov)); c.prov = num(c.prov) + Math.max(0, n); h.say(c, `Provisions ${c.prov}.`); return []; },
  fillProv(c, s, h){ c.prov = 10; h.say(c, 'Your backpack is full: 10 Provisions.'); return []; },
  meat(c, s, h){ const F = F0(c); F.raw = Math.max(0, 10 - num(c.prov)); h.say(c, `You cut ${F.raw} joints of raw meat; they cannot be eaten until cooked.`); return []; },
  cook(c, s, h){ const F = F0(c); if(num(F.raw)){ const n = Math.min(num(F.raw), 10 - num(c.prov)); c.prov = num(c.prov) + n; F.raw = 0; h.say(c, `You cook your raw meat: Provisions ${c.prov}.`); } return []; },
  /* rolls against Skill, as the book words them */
  r2p1le(c, s, h){ return [fn('cmpS', {d:'2d6', add:1, y:A(s.y), n:A(s.n), q:'Roll two dice and add 1: equal to or less than your Skill'})]; },
  r2p2le(c, s, h){ return [fn('cmpS', {d:'2d6', add:2, y:A(s.y), n:A(s.n), q:'Roll two dice and add 2: equal to or less than your Skill'})]; },
  r2m1le(c, s, h){ return [fn('cmpS', {d:'2d6', add:-1, y:A(s.y), n:A(s.n), q:'Roll two dice and take 1: equal to or less than your Skill'})]; },
  cmpS(c, s, h){ return [dz('cs', s.d, s.q), fn('cmpS2', s)]; },
  cmpS2(c, s, h){ const t = num(F0(c).cs) + num(s.add), ok = t <= num(c.sk); h.say(c, `${t} against your Skill of ${num(c.sk)}: ${ok ? 'yes' : 'no'}.`); return ok ? s.y : s.n; },
  climb53(c, s, h){ const g = hasI(c, 'Climbing gear'); return [fn('cmpS', {d:'2d6', add:g ? -2 : 2, y:[], n:[st(-4, 'knocks and scrapes on the climb down')], q:`Roll two dice and ${g ? 'take 2 (your climbing gear)' : 'add 2'}: more than your Skill and you fall`})]; },
  /* your Attack Strength against a foe’s, outside a fight */
  deRace(c, s, h){ return [dz('ra', '2d6', `Your Attack Strength: two dice + your Skill ${skNow(c)}`), dz('rb', '2d6', `The foe’s: two dice + ${s.sk}`), fn('deRace2', s)]; },
  deRace2(c, s, h){ const F = F0(c), a = num(F.ra) + skNow(c), b = num(F.rb) + num(s.sk); h.say(c, `${a} against ${b}.`); if(a === b){ h.say(c, 'Equal: roll again.'); return [fn('deRace', s)]; } return A(a > b ? s.y : s.n); },
  /* missiles and spells */
  shot(c, s, h){ if(hasI(c, 'Shield of Warding')) return [dz('sw', '2d6', 'The Shield of Warding: two dice, 2 to 8 and it turns the shot aside'), fn('shot2', s)]; return [fn('shot3', s)]; },
  shot2(c, s, h){ const t = num(F0(c).sw); if(t <= 8){ h.say(c, `${t}: the shield turns it aside.`); return []; } h.say(c, `${t}: the shield fails.`); return [fn('shot3', s)]; },
  shot3(c, s, h){ if(s.wiz && F0(c).antiSpell) return [ch(`${s.why}: −${s.n} Stamina.`, ['Use Tassaskil’s enchantment against this spell', [unflag('antiSpell'), note('The enchantment turns the spell aside.')]], ['Take it', [st(-s.n, s.why)]])]; return [st(-s.n, s.why)]; },
  boltSpell(c, s, h){ return [fn('shot', {n:s.n, why:s.why, wiz:s.wiz})]; },
  wizHit(c, s, h){ return [fn('shot3', {n:s.n, why:s.why, wiz:1})]; },
  bolts(c, s, h){ const F = F0(c); F.bolts = Math.max(0, num(F.bolts) + num(s.n)); if(s.n) h.say(c, `Crossbow bolts left: ${F.bolts}.`); return []; },
  mbolts(c, s, h){ const F = F0(c); F.mbolts = num(F.mbolts) + num(s.n); return []; },
  /* the shop and the merchant */
  shop7(c, s, h){ const o = [], F = F0(c), b = (n, cost, steps) => o.push([`${n} (${cost} Gold Piece${cost > 1 ? 's' : ''})`, [gold(-cost)].concat(steps, [fn('shop7b')]), 'afford:' + cost]);
    b('Potion of Stamina', 5, [item('Potion of Stamina')]); b('Potion of Skill', 5, [item('Potion of Skill')]); b('Potion of Luck', 6, [item('Potion of Luck')]);
    if(num(c.prov) < 10) b('Provisions for 2 meals', 1, [fn('provUp', {n:2})]);
    b('Crowbar', 1, [item('Crowbar')]); b('Crossbow and 10 bolts', 4, [item('Crossbow'), fn('bolts', {n:10})]); b('Heavy mace', 4, [item('Heavy mace')]);
    b('Bag of salt', 1, [item('Bag of salt')]); b('Climbing gear', 3, [item('Climbing gear')]);
    o.push(['Sell him something', [to(369)]], ['Settle down to sleep', [to(280)]]);
    return [ch(`Cobrun’s wares (potions: Stamina restores half your Initial Stamina, Skill and Luck restore those scores). Gold ${num(c.gold)}.`, ...o)]; },
  shop7b(c, s, h){ return [fn('shop7')]; },
  sell369(c, s, h){ const o = [];
    if(hasI(c, 'Brandy')) o.push(['Sell a flask of brandy (2 Gold Pieces)', [drop('Brandy'), gold(2), fn('sell369')]]);
    if(hasI(c, 'Snow Fox')) o.push(['Sell the fox pelt (4 Gold Pieces)', [drop('Snow Fox'), gold(4), fn('sell369')]]);
    o.push(['Buy something', [to(7)]], ['Turn in for the night', [to(280)]]); return [ch(`The merchant buys brandy and fox pelts. Gold ${num(c.gold)}.`, ...o)]; },
  buy177(c, s, h){ const F = F0(c), o = []; if(num(F.b177) < 3 && num(c.gold) >= 1 && num(c.prov) < 10) o.push(['Buy 2 meals for 1 Gold Piece', [gold(-1), fn('provUp', {n:2}), fn('b177'), fn('buy177')]]); o.push(['That is all', []]); return [ch(`The Skyriders sell food (up to 3 Gold Pieces’ worth). Gold ${num(c.gold)}.`, ...o)]; },
  b177(c, s, h){ F0(c).b177 = num(F0(c).b177) + 1; return []; },
  /* the Ice Palace */
  palace(c, s, h){ const F = F0(c), L = [['The Tower of Shielding', 84, 'v84'], ['The Ice Cathedral', 5, 'vCath'], ['The Tower of Black Ice', 287, 'v287'], ['The Tower of Airy Light', 381, 'v381'], ['The Tower of Rainbow Ice', 320, 'v320'], ['The Great Tower', 278, 'v278'], ['The workshops', 2, 'v2'], ['The stores', 163, 'v163'], ['The homes', 371, 'v371']];
    const o = L.filter(([n, t, k]) => !F[k] || (k === 'vCath' && hasI(c, 'Ice Bird') && !F.cathIn)).map(([n, t, k]) => [n, [flag(k), to(t)]]);
    if(F.gate98 && !F.gateIn && hasI(c, 'Ice Keys')) o.unshift(['Back to the ice gates with your Ice Keys', [to(98)]]);
    if(!o.length) o.push(['You have searched everywhere', [to(309)]]);
    return [ch('The Ice Palace. Each place may be entered once.', ...o)]; },
  arrive(c, s, h){ F0(c).dayStop = 1; return []; },
  iceSword(c, s, h){ const F = F0(c); F.iceSword = 1; c.sorW = {n:'Ice Sword', atk:2, magic:1}; h.say(c, 'You now fight with the magic Ice Sword: +2 Skill, even above your Initial Skill.'); return []; },
  newWpn(c, s, h){ c.sorW = {n:s.n, atk:s.atk, dmg:s.dmg}; h.say(c, `You now fight with: ${s.n}.`); return []; },
  chalice(c, s, h){ if(num(c.stI) < s.to){ c.stI = s.to; } c.st = Math.max(num(c.st), num(c.stI)); c.lk = num(c.lk) + num(s.lk); h.say(c, `The chalice: Initial and current Stamina ${c.stI}, Luck +${s.lk}.`); return []; },
  skBack1(c, s, h){ if(num(c.sk) < num(c.skI)){ c.sk = num(c.sk) + 1; h.say(c, `Skill ${c.sk}.`); } return []; },
  st2d(c, s, h){ return [dz('s2', '2d6', 'Roll two dice: the Stamina you lose'), fn('stLose', {k:'s2', why:s.why})]; },
  stLose(c, s, h){ const n = num(F0(c)[s.k]) * num(s.mul || 1); c.st = num(c.st) - n; h.say(c, `−${n} Stamina (${s.why}). Stamina ${c.st}.`); if(num(c.st) <= 0) return [end('dead', s.why)]; return []; },
  blows195(c, s, h){ return [dz('bw', '2d6', 'Roll two dice: the blows you take as you escape (2 Stamina each)'), fn('stLose', {k:'bw', mul:2, why:'the Elf spirits’ blows'})]; },
  flee194(c, s, h){ return [dz('bw', '1d6-1', 'Roll one die and take 1: the Fire Elemental’s blows (2 Stamina each)'), fn('stLose', {k:'bw', mul:2, why:'the Fire Elemental’s blows'})]; },
  cage138(c, s, h){ const n = hasI(c, 'Heavy mace') ? 4 : 6, o = []; for(let i = 1; i <= n; i++) o.push(dz('cg', '1d6', `Round ${i} of ${n} hacking at the cage: one die, 1 to 3 costs 1 Stamina, 4 to 6 costs 2`), fn('cage2')); return o; },
  cage2(c, s, h){ const r = num(F0(c).cg), n = r <= 3 ? 1 : 2; c.st = num(c.st) - n; h.say(c, `${r}: −${n} Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return [end('dead', 'The cage of ice spears freezes you.')]; return []; },
  wx354(c, s, h){ return [ch('Gray clouds gather.', ['Roll the die', [dz('wx', '1d6', 'Roll one die: 1 to 3 and the weather turns'), fn('wx2', {add:0})]], ['Spend a point of Luck to add 2 to the roll', [lk(-1, 'spent on the weather'), dz('wx', '1d6', 'Roll one die and add 2'), fn('wx2', {add:2})]])]; },
  wx2(c, s, h){ const t = num(F0(c).wx) + num(s.add); h.say(c, `${t}.`); return [to(t <= 3 ? 129 : 61)]; },
  drakeGold(c, s, h){ const F = F0(c); if(num(F.drakeGold)){ c.gold = num(c.gold) + num(F.drakeGold); h.say(c, `You recover ${F.drakeGold} Gold Pieces.`); F.drakeGold = 0; } return []; },
  dragonGold(c, s, h){ const F = F0(c); F.drakeGold = num(c.gold); c.gold = 0; return []; },
  /* the spells Lefarel teaches */
  spells360(c, s, h){ const F = F0(c); if(num(F.spellsN) >= 2) return [to(209)];
    const L = [['The Luck spell', 36, 'luckSp'], ['Linkcut', 377, 'linkcut'], ['The Healing spell', 301, 'heal'], ['Coldwarding', 176, 'coldward']].filter(x => !F['l_' + x[2]]);
    return [ch(`Lefarel teaches you two spells (${num(F.spellsN)} learned).`, ...L.map(([n, t, k]) => [n, [flag('l_' + k), fn('spellN'), to(t)]]))]; },
  spellN(c, s, h){ F0(c).spellsN = num(F0(c).spellsN) + 1; return []; },
  luckSpell(c, s, h){ F0(c).luckSp = 1; return []; },
  cast103(c, s, h){ const F = F0(c), o = [];
    if(F.coldward) o.push(['Coldwarding', [unflag('coldward'), flag('coldOn')]]);
    o.push(['No spell', []]); return [ch('Cast a spell here?', ...o)]; },
  /* fights */
  saveMo(c, s, h){ F0(c).moSt = (F0(c)._foeSts || [10])[0]; h.say(c, `The Man-Orc Champion has ${F0(c).moSt} Stamina left.`); return []; },
  mo8(c, s, h){ return [fight0(foe('Man-Orc Champion', 10, num(F0(c).moSt) || 10, {hum:1}), {onRound:'dart8', win:199, note:'Each round the wizard’s dart costs you 2 Stamina'})]; },
  dart8(c, st, f, h){ c.st = num(c.st) - 2; h.say(c, `The wizard’s dart: −2 Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return [end('dead', 'The wizard’s darts finish you.')]; },
  mo220(c, s, h){ return [fight0(foe('Man-Orc Champion', 10, num(F0(c).moSt) || 10, {hum:1}), {win:168})]; },
  ghostsFight(c, s, h){ const o = [fight0([foe('First Ice Ghost', 7, 7, {ghost:1}), foe('Second Ice Ghost', 7, 6, {ghost:1})], {mode:'all', onHit:'ghostHit', onRound:'ghostR', win:297, note:'Both attack together; the highest Attack Strength in a round lands the blow. A sword does 1 damage on a die roll of 1 to 3'})];
    if(hasI(c, 'Heavy mace') && !(c.sorW && c.sorW.mace)) return [ch('Your heavy mace crushes frozen flesh.', ['Fight with the mace from the start (changing weapons costs a round: −2 Stamina)', [st(-2, 'a blow while you change weapons'), {t:'wpn', keep:1, w:{n:'Heavy mace', mace:1}}].concat(o)], ['Keep your sword', o])];
    return o; },
  ghosts53(c, s, h){ return [fn('ghostsFight')]; },
  ghosts106(c, s, h){ return [fn('ghostsFight')]; },
  ghosts165(c, s, h){ return [fn('ghostsFight')]; },
  ghostHit(c, st, f, r, h){ if((c.sorW && c.sorW.mace) || (st.maceAny && hasI(c, 'Heavy mace'))) return; if(!r) return {label:'Your blow on frozen flesh: one die, 1 to 3 does only 1 Stamina', n:1}; const L = f.last, x = (L && f.foes.find(y => y.id === L.id)) || f.foes.find(y => y.st > 0) || f.foes[0]; if(r[0] <= 3){ x.st += 1; h.say(c, `${r[0]}: only 1 Stamina to ${x.n}.`); } else h.say(c, `${r[0]}: the full 2.`); },
  ghostR(c, st, f, h){ const F = F0(c); if(!F.gk && f.foes.some(x => x.st <= 0)){ F.gk = 1; c.st = num(c.st) - 2; h.say(c, `The dying Ice Ghost rakes your legs: −2 Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return [end('dead', 'The Ice Ghost’s claws finish you.')]; } },
  spectre97(c, s, h){ const L = c.g.lastFight; if(!L || !num(L.lost)) return [to(52)]; return [R6([[6, 6, [to(52)]], [1, 5, [to(77)]]], 'It hit you: roll one die, 6 and you lose nothing')]; },
  smoke13(c, s, h){ return [to(13)]; },
  haunt221(c, s, h){ return [fight0(foe('Cloak Haunt', 8, 9, {haunt:1}), {onRound:'haunt2', win:[item('Wand of Cold'), note('A Wand of Cold with one charge: use it instead of your sword and it does 5 Stamina.')], note:'Once it has hit you twice it chokes you: −1 Stamina every round and −1 Skill until it is destroyed'})]; },
  haunt2(c, st, f, h){ const x = f.foes[0]; if(num(x.wins) >= 2){ if(!st._choke){ st._choke = 1; h.say(c, 'The Cloak Haunt wraps round your face.'); } c.st = num(c.st) - 1; h.say(c, `Choking: −1 Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return [end('dead', 'The Cloak Haunt chokes you.')]; } },
  breath105(c, st, f, r, h){ if(!r) return {label:'The Ice Demon’s breath: one die, 1 to 3 costs you 1 Stamina', n:1}; if(r[0] <= 3){ c.st = num(c.st) - 1; h.say(c, `${r[0]}: its icy breath, −1 Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return 'dead'; } else h.say(c, `${r[0]}: no breath this round.`); },
  golem296(c, s, h){ const d = num(F0(c).golemDmg); return [fight0(foe('Great Golem', 11, Math.max(1, 16 - d)), {skMod:-1, onWound:'golem296w', win:87, note:'−1 to your Skill on the curved floor. When it hits you roll a die: 5 or 6 and the blow does 3'})]; },
  golem296w(c, st, f, r, h){ if(!r) return {label:'The Great Golem’s blow: one die, 5 or 6 does 3', n:1}; if(r[0] >= 5){ c.st = num(c.st) - 1; h.say(c, `${r[0]}: a crushing blow, 3 Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return 'dead'; } },
  golem333(c, st, f, r, h){ if(!r) return {label:'The Ice Golem’s blow: one die, 1 to 3 does 3', n:1}; if(r[0] <= 3){ c.st = num(c.st) - 1; h.say(c, `${r[0]}: 3 Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return 'dead'; } },
  elfDrain(c, st, f, r, h){ if(!r) return {label:'The Elf-Ghost’s touch: one die, 4 to 6 drains 1 Skill too', n:1}; if(r[0] >= 4){ c.sk = num(c.sk) - 1; h.say(c, `${r[0]}: −1 Skill. Skill ${c.sk}.`); } },
  golem241(c, s, h){ const F = F0(c); if(!num(F.mbolts)) return [note('Only magic bolts harm the Great Golem.'), fn('golem241c')]; return [ch(`Magic bolts left: ${F.mbolts}. Damage done: ${num(F.golemDmg)}.`, ['Fire a magic bolt', [dz('gb', '2d6', 'Roll two dice and add 2: equal to or less than your Skill and you hit'), fn('golem241b')]], ['Stop shooting', [fn('golem241c')]])]; },
  golem241b(c, s, h){ const F = F0(c), t = num(F.gb) + 2; F.mbolts = num(F.mbolts) - 1; F.bolts = Math.max(0, num(F.bolts)); if(F.mbolts <= 0) H2.drop(c, 'Magic crossbow bolts'); if(t <= num(c.sk)){ F.golemDmg = num(F.golemDmg) + 4; h.say(c, `${t}: a hit, 4 damage (${F.golemDmg} in all).`); if(F.golemDmg >= 16) return [to(87)]; } else h.say(c, `${t}: a miss.`); return [fn('golem241')]; },
  golem241c(c, s, h){ return [ch('The Great Golem below you.', ['Go down and fight it hand to hand', 296], ['Fly past it to the stairs opposite', 367], ['Set down the Stone Jaguar', 353, 'has:Stone Jaguar'])]; },
  gaunts171(c, s, h){ F0(c).gRes = 2; return [fight0([foe('First Nightgaunt', 8, 8), foe('Second Nightgaunt', 8, 8)], {mode:'all', onRound:'gauntR', win:107, note:'Only two can reach you at once; when one falls the next takes its place'})]; },
  gauntR(c, st, f, h){ const F = F0(c); if(num(F.gRes) > 0 && f.foes.some(x => x.st <= 0)){ const live = f.foes.filter(x => x.st > 0); const k = 3 - num(F.gRes) + 2; F.gRes = num(F.gRes) - 1; return [fight0(live.map(x => foe(x.n, x.sk, x.st)).concat([foe(k === 3 ? 'Third Nightgaunt' : 'Fourth Nightgaunt', 8, 8)]), {mode:'all', onRound:'gauntR', win:107})]; } },
  gaunts376(c, s, h){ return [fight0([foe('First Nightgaunt', 8, 8), foe('Second Nightgaunt', 8, 8)], {mode:'all', win:107})]; },
  demon375(c, s, h){ const d = num(F0(c).days), su = d >= 5 ? 1 : 0, tu = d >= 7 ? 2 : d >= 5 ? 1 : 0; return [fight0(foe('Fire Demon', 8 + su, 8 + tu, {demon:1}), {postRound:'demonFire', win:232, note:`Each round roll a die: 1 to 4 and its fire costs you ${d >= 5 ? 2 : 1} more Stamina`})]; },
  demonFire(c, st, f, r, h){ if(!r) return {label:'The Fire Demon’s fire: one die, 1 to 4 burns you', n:1}; const n = num(F0(c).days) >= 5 ? 2 : 1; if(r[0] <= 4){ c.st = num(c.st) - n; h.say(c, `${r[0]}: fire, −${n} Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return 'dead'; } else h.say(c, `${r[0]}: the fire misses.`); },
  relem275(c, s, h){ const F = F0(c); return [fight0(foe('Relem', 14, F.relemSt != null ? F.relemSt : Math.max(1, 25 - num(F.relemDmg)), {demon:1}), {foeDmg:3, onRound:'relemR', win:193, note:'Each blow Relem lands costs you 3 Stamina'})]; },
  relemR(c, st, f, h){ const F = F0(c), x = f.foes[0]; F.relemSt = x.st; if(F.elfHelp) F.elfHelp = num(F.elfHelp) - 1;
    if(!F.helped && num(c.st) <= 6 && F.iceSword && num(f.won) >= 2){ F.helped = 1; return [to(312)]; } },
  relemDmg(c, s, h){ F0(c).relemDmg = num(F0(c).relemDmg) + num(s.n); return []; },
  /* the Dark Elves */
  deDmg(c, s, h){ F0(c).deD = num(F0(c).deD) + num(s.n); return []; },
  de272(c, s, h){ const F = F0(c); return [fight0(foe('Dark Elf Leader', 10 - num(F.deStr), Math.max(1, 9 - num(F.deD)), {hum:1}), {onRound:'deLow', win:310, note:'At 2 or 3 Stamina he throws down his dagger and begs for his life'})]; },
  deLow(c, st, f, h){ const x = f.foes[0]; if(x.st > 0 && x.st <= 2) return [fn('de272b')]; },
  de272b(c, s, h){ return [ch('The Dark Elf leader begs for his life.', ['Kill him anyway', 384], ['Spare him', 356])]; },
  xbowDE(c, s, h){ const F = F0(c); F.deHit = num(F.deHit); if(!num(F.bolts)) return [to(196)];
    return [ch(`Trading shots with the archer (bolts ${F.bolts}, hits ${F.deHit}).`, ['Shoot', [fn('bolts', {n:-1}), fn('deRace', {y:[fn('xbHit')], n:[fn('xbMiss')], sk:8})]], ['Head for the door at the base of the Tower', [to(196)]])]; },
  xbHit(c, s, h){ const F = F0(c); if(!F.xbFirstWin){ F.xbFirstWin = 1; return [to(256)]; } return [fn('xb2')]; },
  xb2(c, s, h){ const F = F0(c); F.deHit = num(F.deHit) + 1; F.deXb = num(F.deXb) + 2; h.say(c, `A hit: the Dark Elf has lost ${F.deXb} Stamina.`); if(F.deHit >= 3){ h.say(c, 'He ducks out of sight.'); return [to(196)]; } return [fn('xbowDE')]; },
  xbMiss(c, s, h){ const F = F0(c); if(!F.xbFirstLoss){ F.xbFirstLoss = 1; return [to(316)]; } return [fn('shot', {n:F.deVenom ? 4 : 2, why:'the Dark Elf’s bolt'}), fn('xbowDE')]; },
  xbow256(c, s, h){ return [dz('xb', '2d6', 'Roll two dice: 9 or more and your bolt does 2 damage'), fn('xbow256b')]; },
  xbow256b(c, s, h){ const t = num(F0(c).xb); if(t <= 8) return [to(338)]; return [fn('xb2')]; },
  de196(c, s, h){ const F = F0(c); return [fight0(foe('Dark Elf', 8, Math.max(1, 7 - num(F.deXb)), {hum:1}), {win:229})]; },
  xbow160(c, s, h){ const F = F0(c); F.gh = 0; return [fn('xb160')]; },
  xb160(c, s, h){ const F = F0(c); if(num(F.gh) >= 3 || !num(F.bolts)) return [note(`The archer ducks out of sight, ${num(F.gDmg)} Stamina the worse.`), to(292)];
    return [fn('bolts', {n:-1}), fn('deRace', {y:[fn('gHit')], n:[fn('shot', {n:2, why:'the archer’s bolt'})], sk:8}), fn('gTick')]; },
  gHit(c, s, h){ F0(c).gDmg = num(F0(c).gDmg) + 2; h.say(c, 'A hit: 2 damage.'); return []; },
  gTick(c, s, h){ F0(c).gh = num(F0(c).gh) + 1; return [fn('xb160')]; },
  de292(c, s, h){ const F = F0(c); return [fight0([foe('First Dark Elf', 8, 6, {hum:1}), foe('Second Dark Elf', 8, Math.max(1, 7 - num(F.gDmg)), {hum:1})], {win:[prov(1), to(23)]})]; },
  /* Zeverin */
  zevDmg(c, s, h){ F0(c).zevD = num(F0(c).zevD) + num(s.n); return []; },
  zev28(c, s, h){ const F = F0(c), pre = num(F.zevD); F.zevD = pre + 8; h.say(c, `Zeverin has taken ${F.zevD} damage.`); if(pre >= 5) return [to(s.y)]; return []; },
  zev283(c, s, h){ const F = F0(c), o = [];
    if(num(F.mbolts) > 0) o.push(['Fire a magic bolt', [fn('mb1'), fn('deRace', {y:[fn('zevHit')], n:[fn('wizHit', {n:3, why:'Zeverin’s magical spheres'})], sk:10}), fn('zev283')]]);
    o.push(['Use a Potion of Flying', [to(339)], 'has:Potion of Flying'], ['Fire the Wand of Cold', [to(28)], 'has:Wand of Cold'], ['Cast a Coldwarding spell', [to(85)], 'f:coldward'], ['Grip your sword and wait for a chance to fight', [to(372)]]);
    return [ch(`Magic bolts ${num(F.mbolts)}; Zeverin has taken ${num(F.zevD)} damage.`, ...o)]; },
  mb1(c, s, h){ const F = F0(c); F.mbolts = num(F.mbolts) - 1; if(F.mbolts <= 0) H2.drop(c, 'Magic crossbow bolts'); return []; },
  zevHit(c, s, h){ const F = F0(c); F.zevD = num(F.zevD) + 4; F.zevH = num(F.zevH) + 1; h.say(c, `A hit: 4 damage (${F.zevD}).`); if(F.zevH >= 4) return [to(325)]; return []; },
  zev271(c, s, h){ const F = F0(c); return [fight0(foe('Zeverin', 10 - 0, Math.max(1, 13 - num(F.zevD)), {hum:1, wiz:1}), {skMod:-num(F.zevSk), win:325})]; },
  /* the bird and the gates */
  bird200(c, s, h){ return [ch('A magical barrier: the number sequence 0, 1, 10, 35, 84, 205 …', ['Carve the next number', [fn('pz', {q:'Turn to the paragraph with the next number in the sequence'})]], ['The left-hand passage', [to(351)], '!f:v351'], ['Leave the Rainbow Tower and search elsewhere', [to(23)]], ['Climb the stairs', [to(242)]])]; },
  mite109(c, s, h){ return [dz('mt', '1d6', 'Roll one die and add 2: the Possession the Mite has taken (3rd to 8th on your list)'), fn('mite2')]; },
  mite2(c, s, h){ const n = num(F0(c).mt) + 2, L = inv(c).filter(x => !['Sword', 'Backpack', 'Heavy mace', 'Shield', 'Leather armor', 'Lantern', 'Fur blanket'].includes(x)); const it = L[n - 1]; if(it){ H2.drop(c, it); h.say(c, `The Mite has taken your ${it}.`); } else h.say(c, 'The Mite got away with nothing.'); return []; }
};
const honOf = c => num(F0(c).hon == null ? 6 : F0(c).hon);
const skNow = c => num(c.sk) + (c.sorW && num(c.sorW.atk) || 0);
const H2 = {drop:(c, n) => { const i = inv(c).indexOf(n); if(i >= 0) c.inv.splice(i, 1); }};
const book0 = {id:'ff:46', sys:'ff', title:'Tower of Destruction', series:'Fighting Fantasy', start:'start', S, fn:fnx, rulings:[], prov0:10, gold0:0, eatAny:4, potion:false, kit:['Sword', 'Shield', 'Leather armor', 'Backpack', 'Fur blanket', 'Lantern'],
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, '']},
  kitText:'A sword, a shield and fur-trimmed leather armor, a backpack with Provisions for ten meals, a fur blanket and a lantern. Your Honor starts at 6.',
  startLine:'The black Sphere has passed over your village in the Icefinger Mountains.',
  noWeapon:c => -2,
  begin(c){ const F = F0(c); F.hon = 6; F.days = 0; F.bolts = 0; },
  fightStart(c, st, f, h){ const F = F0(c);
    if(F.webSk){ F.webSk = 0; st._web = 1; h.say(c, 'The webs still weaken you: −1 Skill in this fight.'); }
    if(F.gasSk){ st._gas = F.gasSk; F.gasSk = 0; }
    if(F.akv){ F.akv = 0; st._akv = 1; h.say(c, 'The akvavit’s confidence: +1 Skill in this fight.'); }
    if(F.fireB || F.speed){ st._fire = F.fireB ? 1 : 0; st._speed = F.speed ? 1 : 0; F.fireB = 0; F.speed = 0; if(!st.postRound) st.postRound = 'extra'; }
  },
  fightActs(c, st, f){ const A = [], x = f.foes.find(y => y.st > 0);
    if(x && f.rnd === 0 && hasI(c, 'Stone Jaguar') && !st.noJag) A.push({label:'Command the Stone Jaguar to fight for you (Skill 8, Stamina 8; once only)', noRoll:true, run:(c, f, r, h) => { h.dropItem(c, 'Stone Jaguar'); f.champs = f.champs || []; f.champs.push({n:'Stone Jaguar', sk:8, st:8, st0:8, id:'c' + f.champs.length}); h.say(c, 'The Stone Jaguar springs to life and fights for you.'); }});
    if(x && hasI(c, 'Wand of Cold') && !st.noWand) A.push({label:`Fire the Wand of Cold at ${x.n} instead of a sword blow (5 Stamina; one charge)`, noRoll:true, run:(c, f, r, h) => { h.dropItem(c, 'Wand of Cold'); x.st -= 5; f.rnd++; h.say(c, `The Wand of Cold freezes ${x.n}: \u22125, Stamina ${Math.max(0, x.st)}.`); }});
    return A; },
  fightWon(c, st, h){ const F = F0(c); if(num(F.skBack) > 0){ F.skBack = num(F.skBack) - 1; if(num(c.sk) < num(c.skI)){ c.sk = num(c.sk) + 1; h.say(c, `Skill comes back: ${c.sk}.`); } } F.gk = 0; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk'){ if(st._web) v -= 1; if(F.hot116) v -= 1; if(st._akv) v += 1; if(st._gas && f && f.rnd < st._gas) v -= 2; if(F.elfHelp > 0) v += 1; if(x && x.demon && F.demonSword && F.iceSword) v += 1; if(st._choke) v -= 1; }
    if(kind === 'dmg' && x && x.demon && F.demonSword && F.iceSword) return v + 1;
    if(kind === 'foeDmg' && x && x.haunt && num(x.wins) >= 2) return v;
    return v; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const F = F0(c), o = [];
    const heal = n => fn('healBy', {n});
    if(hasI(c, 'Potion of Stamina') && num(c.st) < num(c.stI)) o.push(['Drink the Potion of Stamina (half your Initial Stamina)', [drop('Potion of Stamina'), fn('healBy', {half:1})]]);
    if(hasI(c, 'Potion of Skill') && num(c.sk) < num(c.skI)) o.push(['Drink the Potion of Skill', [drop('Potion of Skill'), {t:'restore', a:['sk']}]]);
    if(hasI(c, 'Potion of Luck') && num(c.lk) < num(c.lkI)) o.push(['Drink the Potion of Luck', [drop('Potion of Luck'), {t:'restore', a:['lk']}]]);
    if(hasI(c, 'Brandy') && num(c.st) < num(c.stI)) o.push(['Drink a swig of brandy (4 Stamina)', [drop('Brandy'), heal(4)]]);
    if(hasI(c, 'Akvavit')) o.push(['Drink the akvavit (5 Stamina, +1 Skill next fight)', [drop('Akvavit'), heal(5), flag('akv')]]);
    if(hasI(c, 'Elven weybread') && num(c.st) < num(c.stI) && !F.noEat) o.push(['Eat a packet of Elven weybread (4 Stamina)', [drop('Elven weybread'), heal(4)]]);
    if(hasI(c, 'Potion of Fire Breath')) o.push(['Drink the Potion of Fire Breath (for your next fight)', [drop('Potion of Fire Breath'), flag('fireB')]]);
    if(hasI(c, 'Potion of Speed')) o.push(['Drink the Potion of Speed (for your next fight)', [drop('Potion of Speed'), flag('speed')]]);
    if(F.luckSp) o.push(['Cast the Luck spell', [unflag('luckSp'), dz('ls', '1d6', 'Roll one die: half of it, rounded up, is the Luck you gain'), fn('luckSp2')]]);
    if(F.heal && num(c.st) < num(c.stI)) o.push(['Cast the Healing spell', [unflag('heal'), dz('hs', '1d6+1', 'Roll one die and add 1: the Stamina you regain'), fn('heal2')]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['Honor', String(honOf(c))], ['Days', String(num(F.days))]]; if(hasI(c, 'Crossbow')) r.push(['Crossbow bolts', String(num(F.bolts))]); if(num(F.mbolts)) r.push(['Magic bolts', String(F.mbolts)]); return r; }
};
fnx.healBy = (c, s, h) => { const n = s.half ? Math.ceil(num(c.stI) / 2) : num(s.n); c.st = Math.min(num(c.stI), num(c.st) + n); h.say(c, `Stamina ${c.st}.`); return []; };
fnx.luckSp2 = (c, s, h) => { const n = Math.ceil(num(F0(c).ls) / 2); c.lk = Math.min(num(c.lkI), num(c.lk) + n); h.say(c, `Luck +${n}: ${c.lk}.`); return []; };
fnx.heal2 = (c, s, h) => { const n = num(F0(c).hs); c.st = Math.min(num(c.stI), num(c.st) + n); h.say(c, `Stamina +${n}: ${c.st}.`); return []; };
fnx.extra = (c, st, f, r, h) => { if(f.rnd > 3) return; const n = (st._fire ? 1 : 0) + (st._speed ? 4 : 0); if(!n) return; if(!r) return {label:`${st._fire ? 'Fire Breath: one die, 1 to 4 burns for 2' : ''}${st._fire && st._speed ? '; then ' : ''}${st._speed ? 'Speed: two dice for you, two for your foe, for your second blow' : ''}`, n};
  const x = f.foes.find(y => y.st > 0); if(!x) return; let i = 0;
  if(st._fire){ const d = r[i++]; if(x.demon || x.fire) h.say(c, 'Your fire cannot hurt it.'); else if(d <= 4){ x.st -= 2; h.say(c, `${d}: your fiery breath burns ${x.n}: −2, Stamina ${Math.max(0, x.st)}.`); } else h.say(c, `${d}: your breath misses.`); }
  if(st._speed){ const a = r[i] + r[i + 1] + skNow(c), b = r[i + 2] + r[i + 3] + num(x.sk); if(a > b){ x.st -= 2; h.say(c, `Your second blow: ${a} to ${b}, −2 to ${x.n}, Stamina ${Math.max(0, x.st)}.`); } else h.say(c, `Your second blow: ${a} to ${b}, parried.`); }
  if(x.st <= 0 && !f.foes.some(y => y.st > 0)) return {end:A(st.win)}; };
const H = {say:(c, t) => { c.g.log.unshift(t); }};
window.BOOKS.ff46 = book0;
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), to(1));
})();
