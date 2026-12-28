/* Ian Livingstone, Eye of the Dragon (Fighting Fantasy, Wizard Books 21, 2005). Sections 1 to 407.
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
const fight0 = (foes, o) => { const f = Object.assign({t:'fight', foes: Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','lose','after','lowTo','loseRowTo','winRowTo','lowFoeTo','noLossTo']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); if(f.winBy) f.winBy.late = A(f.winBy.late); return f; };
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
const LB = {n:'Littlebig', sk:8, st:10};
const KEYS = [['Silver key (14)', 14], ['Iron key (34)', 34], ['Bronze key (85)', 85], ['Copper key (192)', 192], ['Gold key (325)', 325]];
const keysHeld = c => KEYS.filter(([n]) => hasI(c, n));
const SHIELDS = ['Polished shield', 'Bronze shield'];
const SWORD = {n:'Sword', atk:0, dmg:2, sword:true, edge:true};
const SHOP329 = [['Chalk', 1], ['Garlic', 1], ['Silver dagger', 3], ['Carved wooden duck', 2], ['Pickled pigs’ tails', 1], ['Skunk oil', 2], ['Wax candle', 1], ['Fish hook', 1], ['Tin whistle', 1], ['Dried mushrooms', 1]];
const SHOP11 = [['Clear Vision potion', 5], ['Water Breathing potion', 5], ['Green Skin potion', 5]];
def(1, ch('A trapdoor under the rug in the woodcutter’s hut.', ['Search the hut first', 311], ['Go straight down the steps', 69]));
def(2, to(280));
def(3, sk(-1, 'the cursed breastplate'), lk(-1, 'the cursed breastplate'), st(-3, 'the cursed breastplate'), to(151));
def(4, ch('A rope hangs from the high ceiling.', ['Climb up the rope', 406], ['Walk around the wall of the cavern', 40]));
def(5, K('blunt5'), to(220));
def(6, ch('A Queen of Spades with a wide grin lies on the floor.', ['Pick up the card', 129], ['Leave the room and walk on', 112]));
def(7, item('Emerald eye'), to(266));
def(8, st(-2, 'the Niblick’s club'), ch('Thieving Niblicks attack you through the hole.', ['Drop down to the corridor and retrace your steps', 144], ['Fight the Niblicks', 231]));
def(9, ch('A large oak door with rodent skeletons nailed to it.', ['Open the door', 211], ['Carry on up the corridor', 166]));
def(10, ch('The Vampire lunges at you.', ['You have garlic', 372, 'has:Garlic'], ['You have a silver dagger', 163, 'has:Silver dagger'], ['You have neither: fight', 107, '!has:Garlic|has:Silver dagger']));
def(11, st(4, 'Pia’s potion of healing'), K('shop11'), to(265));
def(12, lk(1, 'the bracelet’s creature control'), fight([foe('Snake Witch', 10, 6), foe('Snake Witch (second snake head)', 10, 6)], {mode:'all', shared:1, loseWounds:3, lose:352, win:201}));
def(13, fight(foe('Master Swordsman', 11, 6), {win:152}));
def(14, flag('stoneAxe'), note('The stone says “three axe”.'), to(227));
def(15, ch('Nothing happens: this is not a wishing pool.', ['Reach into the pool for some of the gold coins', 369], ['Walk directly to the door opposite', 322]));
def(16, flag('map16'), note('The map shows two doors side by side: the green square is marked “this way”.'), ch('The flask and the sword.', ['Uncork the flask, if you have not done so already', 245, '!v245'], ['Take the sword, if you have not done so already', 358, '!v358'], ['Leave them and walk on', 212]));
def(17, drop('Potion of healing (a little left)'), st(2, 'the potion of healing'), to(201));
def(18, to(106));
def(19, item('Gold ring (zombie control)'), to(234));
def(20, ch('A stone fountain shaped like a hideous Hag.', ['Drink at the fountain', 340], ['Keep on walking up the corridor', 136]));
def(21, sk(1, 'the exotic flower'), st(1, 'the exotic flower'), K('pick', {items:['Glass ball', 'Broken dagger', 'Iron key (34)', 'Sharpened stick']}), to(98));
def(22, end('dead', 'The Hanging Snake carries you up into its lair.'));
def(23, item('Dagger', 'Gold ring'), to(139));
def(24, lk(-1, 'the broken bottle'), to(76));
def(25, end('dead', 'The box releases a cloud of poisonous gas.'));
def(26, ch('A cold room with a large mirror.', ['Look in the mirror', 51], ['Walk past it and open the door opposite', 243]));
def(27, fight(foe('Ghost Guardian', 8, 99), {noDmg:1, winWounds:1, win:[luck(401, 263, 'Try to escape the Ghost: Test your Luck')]}));
def(28, sk(-1, 'the Uglukk’s club'), st(-2, 'the Uglukk’s club'), to(313));
def(29, item('Gold nugget'), ch('A gold bracelet lies in the pouch.', ['Put it on your wrist', 272], ['Leave it and jump down into the room below', 64]));
def(30, ch('Are you wearing a silver armband?', ['You are', 56, 'has:Silver armband'], ['You are not', 279, '!has:Silver armband']));
def(31, lk(-1, 'the clattering stone'), to(405));
def(32, st(2, 'the potion of healing'), item('Potion of healing (a little left)'), to(336));
def(33, to(255));
def(34, flag('stoneSpear'), note('The stone says “one spear”.'), to(227));
def(35, fight(foe('Skeleton King', 9, 7), {mode:'all', allies:[LB], dmg:1, win:399}));
def(36, ch('A silver ball rolls out of a sack.', ['Pick up the ball', 256], ['Leave the room and walk on', 346]));
def(37, sk(1, 'the magic breastplate'), lk(1, 'the magic breastplate'), ch('A pouch of foul-smelling dried leaves.', ['Take the leaves', [item('Dried leaves')]], ['Leave them', []]), to(151));
def(38, end('dead', 'The weapon will not let go, and the shocks finish you off.'));
def(39, K('vigdis39'), to(323));
def(40, to(318));
def(41, st(-1, 'the mirror'), to(258));
def(42, ch('Floresto the master swordsman challenges you.', ['Accept the challenge', 13], ['Refuse and walk on', 238]));
def(43, gold(2), K('pick', {items:['Silver lion charm', 'Broken dagger', 'Silver arrow head']}), to(166));
def(44, luck(33, 316, 'The ceiling drops! Test your Luck'));
def(45, fight([foe('First Skeleton', 6, 5), foe('Second Skeleton', 5, 6)], {win:309}));
def(46, flag('horns'), to(199));
def(47, ch('The things dug out of the sand pit.', ['Open the wooden chest', 327], ['Open the book', 165], ['Strike the staff on the floor', 198]));
def(48, to(346));
def(49, fight(foe('Sharcle', 8, 8), {winWounds:2, win:400}));
def(50, luck(118, 392, 'A Jumping Spider runs up your arm: Test your Luck'));
def(51, st(-2, 'the mirror'), ch('You cannot look away from the mirror.', ['Try to cover your eyes with your hands', 41], ['Try to smash the mirror with your sword', 258]));
def(52, to(29));
def(53, ch('Twelve portraits and one large one of a bearded man in plate armour.', ['Take a closer look at the portraits', 373], ['Close the door and walk on', 70], ['Go back to the door with the green square', 141]));
def(54, ch('A woman’s voice chants a rhyme behind a door.', ['Open the door', 254], ['Carry on up the corridor', 323]));
def(55, st(-3, 'the fall into the pit'), fight(foe('Giant Spider', 7, 8), {win:21}));
def(56, ch('The armband protects you from the old man.', ['Follow the left-hand passage', 169], ['Follow the right-hand passage', 286], ['Attack the old man', 160]));
def(57, fight([foe('Snake Witch', 10, 6), foe('Snake Witch (second snake head)', 10, 6)], {mode:'all', shared:1, loseWounds:3, lose:352, win:201}));
def(58, ch('A leather pouch has fallen from one of the Zombies.', ['Open the leather pouch', 287], ['Walk on', 376]));
def(59, ch('The corridor splits.', ['Go left', 250], ['Go right', 124]));
def(60, ch('Another small tunnel entrance in the wall opposite.', ['Crawl through the new tunnel', 233], ['Search the cavern first', 364]));
def(61, to(160));
def(62, lk(1, 'the lucky pendant'), flag('pendant'), note('The pendant glows brightly if someone you are talking to is lying.'), to(365));
def(63, K('grubHurt'), to(102));
def(64, ch('A disused torture chamber with an iron chest under a pile of chains.', ['Open the chest', 131], ['Leave the chamber', 317]));
def(65, ch('A T-junction with chalk arrows leading right.', ['Follow the arrows', 387], ['Turn left', 304]));
def(66, sk(-1, 'the Fang Rat’s poison'), st(-4, 'the Fang Rat’s poison'), to(206));
def(67, item('Moonstone brooch'), ch('The fat man has vanished.', ['Search the bodies, if you have not done so already', 299, '!v299'], ['Leave the cavern', 76]));
def(68, item('Bone charm'), ch('A bone charm on a leather cord.', ['Put the charm around your neck', 324], ['Let Littlebig touch the glass ball with his dagger', 386], ['Leave the cellars and return to the corridor above', 355]));
def(69, ch('The corridor splits at a junction.', ['Turn left', 186], ['Turn right', 88]));
def(70, ch('“Go back or face certain death.”', ['Walk on', 209], ['Go back and open the door with the blue triangle, if you have not done so already', 53, '!v53'], ['Go back and open the door with the green square, if you have not done so already', 141, '!v141']));
def(71, ch('‘Give me all your gold, otherwise I will change you into a bat!’', ['Give Vigdis all your gold', 39], ['Refuse', 268]));
def(72, item('Turquoise ring'), ch('Nothing happens.', ['Break the glass wasp, if you have not done so already', 171, '!v171'], ['Walk up the passage', 291]));
def(73, stDieS('the long drop'), ch('You land on the rock floor.', ['Follow the wall around the cavern', 40], ['Have a rest', 314]));
def(74, to(190));
def(75, end('dead', 'Lo Lo Mai’s lightning bolt smashes you into the wall.'));
def(76, ch('A carved chair: “Rest Ye Well”.', ['Sit on the chair', 5], ['Carry on walking', 220]));
def(77, to(277));
def(78, luck(164, 339, 'A Zombie lashes out: Test your Luck'));
def(79, ch('Three Giant Rats gnaw in the corner.', ['Leave before you are seen', 336], ['Fight the Rats', [fight([foe('First Giant Rat', 5, 4), foe('Second Giant Rat', 5, 3), foe('Third Giant Rat', 5, 2)], {win:229})]]));
def(80, fight(foe('Ogre', 8, 10), {win:319}));
def(81, end('dead', 'Malbus’s wyrm sword drains your life away.'));
def(82, lk(1, 'the turquoise ring'), ch('The turquoise ring saves you.', ['Open the leather bag, if you have not done so already', 114, '!v114'], ['Take the sword, if you have not done so already', 358, '!v358'], ['Walk on', 212]));
def(83, item('Square emerald on a gold chain'), flag('vamp'), to(116));
def(84, end('dead', 'The poison darts in the plinth kill you and Littlebig.'));
def(85, flag('stoneArrow'), note('The stone says “two arrow”.'), to(227));
def(86, flag('azang'), note('Hole in the Wall: you remember the spell “Azang Bazang-zang”.'), ch('The scroll crumbles into dust.', ['Pick up the black sword, if you have not done so already', 345, '!v345'], ['Examine the painting, if you have not done so already', 184, '!v184'], ['Climb back down the rope and walk back down the corridor', 144]));
def(87, fight(foe('Verminspawn', 10, 10), {mode:'all', allies:[LB], win:380}));
def(88, ch('Somebody is humming behind a large oak door.', ['Open the door', 119], ['Walk on', 236]));
def(89, st(1, 'the vegetable broth'), ch('The soup is finished.', ['Read the sheets of paper, if you have not done so already', 240, '!v240'], ['Open the door opposite', 312]));
def(90, st(-5, 'the helmet'), luck(222, 385, 'Test your Luck'));
def(91, to(169));
def(92, to(308));
def(93, end('dead', 'The black sword pierces your throat.'));
def(94, {t:'lose', n:1, q:'Something falls out of the hole in your backpack: lose one item'}, to(238));
def(95, fight([foe('First Vampire Bat', 5, 4), foe('Second Vampire Bat', 5, 4)], {onRound:'bat95', win:241}));
def(96, {t:'goldAll'}, SK(267, 216, 'The fireball: roll two dice against your Skill'));
def(97, fight(foe('Doppelganger', 10, 10), {skMod:-2, win:60}));
def(98, ch('An unlocked door in the left-hand wall.', ['Open the door', 167], ['Carry on without delay', 151]));
def(99, st(-1, 'the Thieves’ blows'), fight([foe('First Thief', 6, 6), foe('Second Thief', 7, 5)], {win:382}));
def(100, item('Garlic', 'Large tooth', 'Bronze key (85)'), gold(7), to(323));
def(101, gold(3), item('Silver cross', 'Kris knife'), to(354));
def(102, ch('The dead warrior’s belongings.', ['Open the leather bag', 114, '!v114'], ['Uncork the silver flask', 245, '!v245'], ['Take the sword', 358, '!v358'], ['Leave everything and walk on', 212]));
def(103, to(215));
def(104, ch('A green glass ball on a marble plinth.', ['Let Littlebig touch the glass ball', 386], ['Leave the cellars and return to the corridor above', 355], ['Look for something else in the room', 68]));
def(105, fight(foe('Giant Spider', 7, 8), {win:21}));
def(106, to(38));
def(107, fight(foe('Vampire', 10, 12), {flee:{after:6, free:1, label:'Try to escape through the door (Test your Luck)', to:[luck(116, [K('vamp107b')], 'Escape from the Vampire: Test your Luck')]}, win:83}));
def(108, to(224));
def(109, item('Gold key (325)'), to(65));
def(110, gold(-10), to(396));
def(111, fight(foe('Uglukk Orc', 8, 8), {win:285}));
def(112, ch('Scratching sounds behind a door on the right.', ['Enter the room', 79], ['Carry on up the passageway', 336]));
def(113, gold(5), ch('A gold ring with a turquoise stone and a small glass wasp.', ['Try on the ring', 72], ['Break the glass wasp', 171], ['Leave the items and walk up the passage', 291]));
def(114, gold(2), item('Catapult'), ch('The bag holds a scroll.', ['Look at the scroll', 16], ['Uncork the flask, if you have not done so already', 245, '!v245'], ['Take the sword, if you have not done so already', 358, '!v358'], ['Walk on', 212]));
def(115, end('dead', 'The Snake Witch’s venom kills you.'));
def(116, ch('An iron gate opens on a room painted entirely green.', ['Open the gate and enter', 343], ['Keep on walking up the corridor', 142]));
def(117, ch('A clear liquid that smells of almonds.', ['Drink it', 328], ['Leave it and walk on', 376]));
def(118, item('Rope'), ch('Littlebig hands you a red clay doll with copper nails for hair.', ['Drop the doll on the floor to break it', 19], ['Toss it back and walk back down the corridor', 234]));
def(119, ch('An old artist paints a wolf, humming to himself.', ['Talk to the artist', 196], ['Attack him', 348], ['Leave him and return to the corridor', 236]));
def(120, SK(305, 137, 'Climb down the cave wall: Test your Skill'));
def(121, ch('The helmet is cursed.', ['You are wearing a snake’s head necklace', 331, 'has:Snake’s head necklace'], ['You are not', 90, '!has:Snake’s head necklace']));
def(122, ch('Are you wearing a silver armband?', ['You are', 342, 'has:Silver armband'], ['You are not', 61, '!has:Silver armband']));
def(123, st(4, 'a long sleep in the den'), flag('map123'), note('The map: at a junction marked with a white star, the right-hand way is “life” and the left-hand way “death”.'), to(330));
def(124, ch('A deep pit with a rope hanging over its centre.', ['Swing over on the rope', 74], ['Try to jump over', 306]));
def(125, ch('The wounded snake retreats into the ceiling.', ['Have a rest', 314], ['Follow the wall around the cavern', 40]));
def(126, fight(foe('Cyclops', 9, 9), {win:200}));
def(127, gold(2), item('Silver armband'), ch('A dark blue glass bottle with a cork.', ['Uncork the bottle', 149], ['Search the bodies, if you have not done so already', 299, '!v299'], ['Leave the cavern', 76]));
def(128, to(185));
def(129, gold(5), to(112));
def(130, end('dead', 'The closing walls crush you.'));
def(131, gold(5), K('pick', {items:['Silver box', 'Crystal-bladed dagger']}), to(317));
def(132, end('dead', 'The fireball engulfs you.'));
def(133, ch('The Gigantus’s spiked horns can pierce anything.', ['Let Littlebig break off some horns', 46], ['Dissuade him and look for a way out', 199]));
def(134, ch('Chuckling behind a red door.', ['Open the door', 374], ['Walk on', 65]));
def(135, {t:'stD', d:'2d6', q:'Stings and bites: two dice of Stamina', why:'the scorpions and spiders'}, ch('You crawl out of the pit.', ['You have Stinger Leaves', 247, 'stinger'], ['Walk on', 4, '!stinger'], ['Walk back to the staircase in the cavern wall', 318, '!stinger']));
def(136, ch('A stone throne carved of a hundred skulls.', ['Sit on the throne', 170], ['Carry on up the corridor', 9]));
def(137, st(-1, 'the twisted ankle'), fight(foe('Black Dragon', 14, 18), {mode:'all', allies:[LB], postRound:'gas137', win:337}));
def(138, SK(267, 216, 'The fireball: roll two dice against your Skill'));
def(139, ch('Something sparkles on a shelf by a candle.', ['Examine the sparkling object', 381], ['Close the door and walk back down the corridor', 365]));
def(140, ch('A bronze statuette of a monkey covering its eyes.', ['Keep it', [item('Monkey statuette')]], ['Leave it', []]), ch('Which passage?', ['The left-hand passage', 169], ['The right-hand passage', 286]));
def(141, ch('A room thick with cobwebs.', ['Cut through the cobwebs and search', 257], ['Open the door with the blue triangle, if you have not done so already', 53, '!v53'], ['Walk on up the corridor', 70]));
def(142, ch('Two armed skeletons stand in alcoves between the archways.', ['Run past them', 403], ['Stand and fight', 45]));
def(143, K('grubs143'));
def(144, flag('silver3'), note('You pick up three silver coins.'), to(304));
def(145, ch('The whistle does nothing.', ['Try the Golden Orb', 347, 'has:Golden Orb'], ['Attack the Ghost', 27]));
def(146, sk(1, 'the blue-grey chain-mail'), item('Chain-mail coat'), to(173));
def(147, gold(2), K('pick', {items:['Fish hook', 'Brass bell', 'Copper buttons']}), to(76));
def(148, ch('A large wooden box against the wall.', ['Open the box', 289], ['Move the box away from the wall', 326]));
def(149, ch('‘How can I help you, young adventurer?’', ['Ask for some gold pieces', 252], ['Ask for a little magic item', 67]));
def(150, st(1, 'the water'), flag('sight'), to(301));
def(151, ch('A woman cries for help behind a door.', ['Enter the room', 225], ['Ignore the cries and walk on', 116]));
def(152, ch('The Ghost attacks Littlebig.', ['Try one of your items against the Ghost', 187], ['Attack the Ghost', 27]));
def(153, ch('The trapped wizard asks what brings you here.', ['Tell him about your quest', 109], ['Make a polite excuse and leave', 264]));
def(154, ch('A black box on a plinth whispers to you.', ['Open the box', 25], ['Leave and walk to the opposite door', 284]));
def(155, item('Polished shield'), to(193));
def(156, ch('An iron lever in the wall.', ['Pull down on the handle', 366], ['Keep walking', 44]));
def(157, to(38));
def(158, SK([ch('You avoid her stare.', ['Hold up your piece of broken mirror', 210, 'has:Piece of broken mirror'], ['Run out of the room', 281])], [to(377)], 'Avoid the Medusa’s stare: Test your Skill'));
def(159, ch('Do you have any keys?', ['You have keys', 276, 'anyKey'], ['You have none', 259, '!anyKey']));
def(160, st(-2, 'the Hell Demon’s claws'), ch('‘Wavy blade!’', ['You have a kris knife', 195, 'has:Kris knife'], ['You do not', 371, '!has:Kris knife']));
def(161, ch('‘Pay me 10 Gold Pieces and I will help you.’', ['Agree to the Mercenary’s demand', 334], ['Tell him you do not need his help', 213]));
def(162, to(396));
def(163, item('Square emerald on a gold chain'), flag('vamp'), to(116));
def(164, to(376));
def(165, ch('A rhyme written in blood on the last page.', ['Read the rhyme', 260], ['Open the wooden chest, if you have not done so already', 327, '!v327'], ['Strike the staff on the floor, if you have not done so already', 198, '!v198'], ['Walk on and follow the arrows', 248]));
def(166, ch('A raft tied at the bank of an underground river.', ['Float downstream on the raft', 188], ['Retrace your steps to the last junction', 398]));
def(167, ch('Two shining breastplates, bronze and iron.', ['Try on the bronze breastplate', 3], ['Try on the iron breastplate', 37], ['Try on neither and leave', 151]));
def(168, drop('Potion of healing (a little left)'), to(148));
def(169, ch('A large stone chest with a heavy lid.', ['Try to lift the lid', 35], ['Walk on', 156]));
def(170, sk(1, 'the chair of life'), st(1, 'the chair of life'), to(9));
def(171, flag('wasp'), ch('Littlebig keeps the glass wasp.', ['Try on the ring, if you have not done so already', 72, '!v72'], ['Walk up the passage', 291]));
def(172, fight(foe('Verminspawn', 10, 10), {skMod:-3, win:380}));
def(173, ch('A gate drops behind you. Golden footprints in a silver circle: “Please stand on the footprints”.', ['Stand on the footprints', 302], ['Wait to see who laughed', 103]));
def(174, end('dead', 'A poisoned dart sinks into your thigh.'));
def(175, K('keys'));
def(176, ch('A white room with a white porcelain cat with jewelled eyes.', ['Take a closer look at the cat', 383], ['Leave the room straight away', 204]));
def(177, ch('The Evil Wizard faces you.', ['Use the Lion Charm', 138, 'has:Silver lion charm'], ['Use the Moonstone Brooch', 52, 'has:Moonstone brooch'], ['Use the Staff of Thunder', 333, 'has:Staff of Thunder'], ['Attack him with your sword', 320], ['Offer him some Gold Pieces', 96, 'gold>=1']));
def(178, ch('Littlebig hands you a leather pouch from the Zombies.', ['Open the pouch', 287], ['Walk on', 376]));
def(179, st(-3, 'the stone outcrop'), to(105));
def(180, iff('has:Helmet', st(-1, 'the Hell Demon’s claws'), st(-4, 'the Hell Demon’s claws')), to(286));
def(181, ch('A dull pain spreads through your body.', ['You are wearing a turquoise ring', 82, 'has:Turquoise ring'], ['You are not', 332, '!has:Turquoise ring']));
def(182, K('rats182'), to(57));
def(183, to(266));
def(184, fight(foe('Red Dragon', 6, 6), {win:391}));
def(185, ch('The golden dragon! Place both emerald eyes in their sockets first.', ['You have two emerald eyes', 49, 'eyes2'], ['You have only one emerald', 84, '!eyes2']));
def(186, ch('A large oak door, firmly shut.', ['Try to force the door open', 389], ['Return to the last junction', 288]));
def(187, ch('Magical music can free the Ghost.', ['Try the Golden Orb', 347, 'has:Golden Orb'], ['Try the Tin Whistle', 145, 'has:Tin whistle'], ['Attack with your sword', 27]));
def(188, end('dead', 'The raft goes over a waterfall.'));
def(189, end('dead', 'The Vampire returns for revenge while you sleep.'));
def(190, to(98));
def(191, SK(370, 66, 'A crazed rat leaps on your leg: Test your Skill'));
def(192, flag('stoneSword'), note('The stone says “four sword”.'), to(227));
def(193, ch('A junction.', ['The left-hand corridor', 54], ['The right-hand corridor', 20]));
def(194, to(378));
def(195, fight(foe('Hell Demon', 10, 10), {dmg:4, onHit:'kris195', win:232}));
def(196, ch('‘Would you like to buy my new painting of a lovely owl? Only 5 Gold Pieces.’', ['Buy the painting', [gold(-5), item('Painting of an owl')], 'gold>=5'], ['Do not buy it', []]), to(236));
def(197, ch('The Verminspawn steps out of the shadows.', ['You have the Skullsplitter sword', 87, 'has:Skullsplitter'], ['You do not', 172, '!has:Skullsplitter']));
def(198, st(-1, 'the thunderclap'), item('Staff of Thunder'), ch('“Staff of Thunder — hold on tight.”', ['Open the wooden chest, if you have not done so already', 327, '!v327'], ['Open the book, if you have not done so already', 165, '!v165'], ['Follow the arrows down the corridor', 248]));
def(199, ch('A sparkling pool with a wooden ladle.', ['Drink the water', 150], ['Keep walking', 301]));
def(200, gold(3), ch('A metal door with the sign “Pia’s Potions”.', ['Open the door', 393], ['Walk on', 265]));
def(201, ch('The Witch shows you a small emerald shaped like an eye.', ['Grab the emerald', 357], ['Leave the room immediately', 323]));
def(202, ch('A large wooden barrel stands at a dead end.', ['Prise the lid off with your sword', 50], ['Go back down the corridor', 234]));
def(203, to(378));
def(204, ch('A dilapidated doorway in the left-hand wall.', ['Step through the doorway', 64], ['Keep on walking', 317]));
def(205, item('Golden Orb'), to(156));
def(206, to(308));
def(207, st(-3, 'the Skeleton’s sword'), to(134));
def(208, iff('has:Chain-mail coat', st(-1, 'the Hell Demon’s claws'), st(-4, 'the Hell Demon’s claws')), to(169));
def(209, end('dead', 'The floor gives way onto poisoned spikes.'));
def(210, ch('The Medusa is turned to stone. A snake’s-skull necklace lies in a box.', ['Put the necklace on', 297], ['Leave the room without it', 281]));
def(211, ch('A two-headed Troll sharpens its axe.', ['Fight the Troll', 359], ['Slam the door and hurry on', 166]));
def(212, ch('A trapdoor; a faint hissing below.', ['Go down the steps', 197], ['Close the trapdoor and walk on', 355]));
def(213, ch('The Orc and the Mercenary lie dead.', ['Search the bodies', 299], ['Search the cavern first', 127]));
def(214, ch('The axe comes away. Two weapons are left.', ['Pull the sword first', 128], ['Pull the dagger first', 2]));
def(215, sk(-2, 'the teleport'), st(-2, 'the teleport'), ch('A trapdoor in a prison cell.', ['Search further in the dirt', 29], ['Jump down into the room below', 64]));
def(216, ch('Are you carrying a shield?', ['You are', 397, 'shield'], ['You are not', 132, '!shield']));
def(217, to(130));
def(218, sk(1, 'the steel wristband'), item('Steel wristband'), to(236));
def(219, ch('A pit with a bamboo ladder.', ['Climb down the ladder', 394], ['Walk on', 4]));
def(220, ch('A blood trail to a door; someone moans in pain behind it.', ['Open the door', 277], ['Walk on up the corridor', 307]));
def(221, st(-7, 'the spider’s poison'), to(349));
def(222, drop('Helmet'), to(134));
def(223, fight(foe('Mercenary', 8, 10), {win:147}));
def(224, ch('The figure runs off.', ['Let him escape', 368], ['Run after him on your own', 99]));
def(225, ch('A beautiful young woman in an iron cage.', ['Try to rescue her', 10], ['Leave the room immediately', 116]));
def(226, ch('‘I am the most beautiful woman in the world. Do you agree?’', ['Agree with her', 71], ['Tell her she is ugly', 100]));
def(227, K('keys'));
def(228, st(2, 'the lumbugg leaves'), item('Rope'), ch('Littlebig hands you a red clay doll.', ['Drop the doll on the floor to break it', 19], ['Throw it back and walk back down the corridor', 234]));
def(229, ch('A corked green bottle of clear liquid.', ['Drink some', 32], ['Pour it away and walk on', 336]));
def(230, ch('A heavy iron door in the far corner.', ['Open it fully', 104], ['Leave and continue along the corridor above', 355]));
def(231, iff('has:Helmet', st(-1, 'the Niblick’s club'), st(-3, 'the Niblick’s club')), fight([foe('First Niblick', 4, 3), foe('Second Niblick', 5, 2), foe('Third Niblick', 3, 4)], {win:295}));
def(232, ch('A leather bag under the chair.', ['Open the leather bag', 140], ['Leave it and go down the left-hand passage', 169], ['Leave it and go down the right-hand passage', 286]));
def(233, ch('A Black Dragon sleeps on the cave floor below.', ['Use your coil of rope', 242, 'has:Rope'], ['Climb down the wall', 120, '!has:Rope']));
def(234, ch('A small hole in the wall, just big enough for your hand.', ['Reach into the hole', 101], ['Keep walking back to the junction and head straight on', 354]));
def(235, flag('loloRhyme'), note('“The room of webs might seem bare / But you’ll find a secret tunnel there / Beyond the weapons fixed in stone / The golden dragon stands alone.”'), to(396));
def(236, ch('“Thomas Cornpepper, Merchant”.', ['Open the door', 329], ['Continue up the corridor', 262]));
def(237, ch('Death Slime drips from the walls.', ['Make a run for it past the Death Slime', 356], ['Turn around and walk through the mist', 126]));
def(238, ch('A figure appears around the corner and vanishes.', ['Chase after the figure', 92], ['Keep trying to open the door', 404]));
def(239, ch('The pendant glows faintly green.', ['Take it off and walk back down the corridor', 365], ['Leave the pendant on', 62]));
def(240, flag('rhyme240'), note('“If you see a monster double, / The left one is the cause of trouble.”'), ch('The rhymes on the wall.', ['Drink the soup, if you have not done so already', 89, '!v89'], ['Open the door opposite', 312]));
def(241, ch('A swarm of black rats pours from a trapdoor.', ['You are wearing a gold bracelet', 12, 'has:Gold bracelet'], ['You are not', 182, '!has:Gold bracelet']));
def(242, to(305));
def(243, ch('A shallow pool with gold coins at the bottom.', ['Throw in a Gold Piece and make a wish', [gold(-1), to(15)], 'gold>=1'], ['Walk around to the far door', 322]));
def(244, sk(-1, 'the blinding flash'), to(265));
def(245, ch('A clear liquid that smells of herbs.', ['Drink it', 181], ['Open the leather bag, if you have not done so already', 114, '!v114'], ['Take the sword, if you have not done so already', 358, '!v358'], ['Walk on', 212]));
def(246, to(134));
def(247, drop('Dried leaves'), st(4, 'the Stinger Leaves'), ch('‘So what are we going to do now?’', ['Walk on', 4], ['Walk back to the staircase in the cavern wall', 318]));
def(248, ch('A rope hangs over a chalk circle.', ['Pull on the rope', 350], ['Walk back down the corridor', 144]));
def(249, ch('‘Do you seek the dragon made of gold?’', ['Reply “yes”', 235], ['Reply “no”', 162]));
def(250, ch('A door with a bright yellow sun painted on it.', ['Open the door', 176], ['Continue up the corridor', 204]));
def(251, to(280));
def(252, gold(15), lk(1, 'the genie’s gift'), ch('The fat man has vanished.', ['Search the bodies, if you have not done so already', 299, '!v299'], ['Leave the cavern', 76]));
def(253, ch('‘Maybe that person we saw knows something.’', ['Chase after the figure', 92], ['Keep on walking', 191]));
def(254, ch('An ugly old woman stirs a cauldron.', ['Talk to her', 95], ['Leave without talking to her', 323]));
def(255, ch('A rough hole into a small carved cave with chains.', ['Climb through into the cave', 303], ['Press on', 108]));
def(256, luck(48, 375, 'The silver ball explodes: Test your Luck'));
def(257, luck(273, 384, 'A black widow spider drops on your back: Test your Luck'));
def(258, gold(1), item('Piece of broken mirror'), to(243));
def(259, note('“No key will open the iron door / So ring a bell and count to four.”'), ch('A rhyme slides under the door.', ['You have a brass bell', 296, 'has:Brass bell'], ['You do not', 189, '!has:Brass bell']));
def(260, ch('Iron bars trap you in the sand pit.', ['You have eaten the green paste from the green room', 315, 'v278'], ['You have not', 338, '!v278']));
def(261, to(97));
def(262, luck([], [st(-2, 'the arrow trap')], 'An arrow shoots from the wall: Test your Luck'), to(59));
def(263, st(-2, 'the Ghost’s sword'), to(94));
def(264, st(-2, 'the invisible force'), K('lose264'), to(65));
def(265, to(224));
def(266, fight(foe('Gigantus', 12, 12, {dmg:4}), {mode:'all', allies:[LB], win:133}));
def(267, fight(foe('Evil Wizard', 8, 8), {loseRowTo:81, win:113}));
def(268, end('dead', 'Vigdis turns you into a Vampire Bat.'));
def(269, fight(foe('Black Dragon', 14, 18), {mode:'all', allies:[LB], postRound:'gas137', win:337}));
def(270, drop('Black sword'), ch('The bracelet frees you from the cursed sword.', ['Read the scroll, if you have not done so already', 86, '!v86'], ['Examine the painting, if you have not done so already', 184, '!v184'], ['Climb back down the rope and walk back down the corridor', 144]));
def(271, K('grubHurt'), fn('grubKill', {n:[to(102)], y:[to(63)]}));
def(272, sk(-1, 'the cursed bracelet'), st(-1, 'the cursed bracelet'), item('Gold bracelet'), to(64));
def(273, to(148));
def(274, luck(23, 80, 'A rat’s skull cracks under your boot: Test your Luck'));
def(275, to(160));
def(276, K('keyBreak276'), note('“No key will open the iron door / So ring a bell and count to four.”'), ch('A rhyme slides under the door.', ['You have a brass bell', 296, 'has:Brass bell'], ['You do not', 189, '!has:Brass bell']));
def(277, flag('littlebig'), ch('Littlebig joins you, and finds the dart trap.', ['Turn left at the junction', 354], ['Turn right', 202]));
def(278, sk(1, 'the leaf paste'), st(2, 'the leaf paste'), item('Silver key (14)'), to(142));
def(279, st(-4, 'the Hell Demon’s claws'), ch('‘…wavy blade…’', ['You have a kris knife', 195, 'has:Kris knife'], ['You do not', 371, '!has:Kris knife']));
def(280, to(38));
def(281, ch('A dark oak door stands half open.', ['Enter the room', 6], ['Keep on walking', 112]));
def(282, ch('The pit is full of scorpions and spiders: a trap.', ['Walk on', 4], ['Walk back to the staircase in the cavern wall', 318]));
def(283, st(-1, 'the invisible club'), to(65));
def(284, ch('A bowl of steaming soup and sheets of paper on the wall.', ['Read the sheets of paper', 240], ['Drink the soup', 89], ['Open the door opposite', 312]));
def(285, luck(313, 28, 'You stumble on a bone: Test your Luck'));
def(286, ch('A door marked “Store Room”.', ['Enter the Store Room', 361], ['Keep on walking', 346]));
def(287, ch('A tiny purple frosted-glass bottle with a glass stopper.', ['Remove the stopper', 117], ['Leave it and walk on', 376]));
def(288, to(88));
def(289, sk(1, 'the Elven Boots'), item('Elven Boots'), to(326));
def(290, ch('A Giant Sandworm bursts from the sand.', ['Use the crystal-bladed dagger', 367, 'has:Crystal-bladed dagger'], ['Fight with your sword', [fight(foe('Giant Sandworm', 8, 10), {win:47})]]));
def(291, ch('A scrawny old man sits humming at the junction.', ['Attack him with your sword', 160], ['Talk to him', 30], ['Ignore him and turn left', 363], ['Ignore him and turn right', 122]));
def(292, ch('The walls grind towards each other. Which words do you shout?', ['“Agga Zagga Zoo”', 217], ['“Azang Bazang-zang”', 351], ['“Arr Booda Ba”', 402]));
def(293, fight(foe('Goblin', 5, 5), {win:146}));
def(294, sk(-1, 'Lo Lo Mai’s lightning'), st(-4, 'Lo Lo Mai’s lightning'), ch('‘Ten Gold Pieces open yonder door.’', ['Attack her again', 75], ['Pay her 10 Gold Pieces', 110, 'gold>=10']));
def(295, st(2, 'the Niblicks’ bread and apples'), sk(1, 'the bronze shield'), item('Bronze shield', 'Copper key (192)'), ch('The Niblicks’ treasure.', ['Pick up the black sword', 345], ['Read the scroll', 86], ['Examine the painting', 184]));
def(296, ch('The iron door creaks open.', ['Look at the bones', 253], ['Follow the person who ran away', 92]));
def(297, item('Snake’s head necklace'), to(281));
def(298, ch('The spear comes out. Your second choice?', ['Pull the sword', 106], ['Pull the dagger', 280], ['Pull the axe', 321], ['Pull the arrow', 353]));
def(299, gold(2), K('pick', {items:['Fish hook', 'Brass bell', 'Copper buttons']}), ch('The Mercenary’s pockets.', ['Search the cavern, if you have not done so already', 127, '!v127'], ['Leave the cavern', 76]));
def(300, to(255));
def(301, ch('Six Zombies lurch towards you.', ['Use the Ring of Zombie control', 58, 'has:Gold ring (zombie control)'], ['Fight the Zombies', 310], ['Try to run for it', 78]));
def(302, K('tele302'), sk(-4, 'the teleport'), st(-4, 'the teleport'), to(69));
def(303, flag('blackGold'), note('“Black Dragon leads to Gold Dragon.”'), to(108));
def(304, ch('Noisy eating behind a large wooden door.', ['Open the door', 111], ['Keep walking up the corridor', 76]));
def(305, ch('Beyond the dragon is a much larger tunnel.', ['You are wearing Elven Boots', 194, 'has:Elven Boots'], ['You are not', 335, '!has:Elven Boots']));
def(306, SK(190, 55, 'Jump the pit: Test your Skill'));
def(307, luck(77, 174, 'Darts shoot from the walls: Test your Luck'));
def(308, ch('A white star. A whisper on the left: ‘Come this way’; a woman on the right: ‘No’.', ['Go left', 154], ['Go right', 284]));
def(309, ch('A rune-etched iron helmet.', ['Wear it', [item('Helmet'), to(121)]], ['Walk on without it', 134]));
def(310, fight([foe('First Zombie', 6, 6), foe('Second Zombie', 6, 7), foe('Third Zombie', 5, 7), foe('Fourth Zombie', 5, 5)], {win:178}));
def(311, item('Axe head'), to(69));
def(312, ch('‘Hello, my name is Lo Lo Mai. My words of wisdom tell no lie.’', ['Attack her with your sword', 294], ['Speak to her', 249], ['Walk past her and open the other door', 396]));
def(313, fight(foe('Uglukk Orc', 8, 9), {rounds:3, after:161, win:161}));
def(314, st(2, 'Littlebig’s food and a nap'), to(40));
def(315, ch('You bend the bars apart and escape.', ['Open the wooden chest, if you have not done so already', 327, '!v327'], ['Strike the staff on the floor, if you have not done so already', 198, '!v198'], ['Leave and follow the arrows', 248]));
def(316, K('collar316'), st(-2, 'the falling stone'), to(255));
def(317, ch('A narrow bridge over a deep pit, with a rope ladder.', ['Walk over the bridge', 193], ['Climb down the rope ladder', 362]));
def(318, ch('An iron door with a large padlock.', ['You have a picklock', 344, 'has:Picklock'], ['You do not', 159, '!has:Picklock']));
def(319, item('Dagger', 'Gold ring'), to(139));
def(320, SK(267, 216, 'The fireball: roll two dice against your Skill'));
def(321, to(38));
def(322, ch('A woman sits with her back to you in a candlelit room.', ['Enter the room', 158], ['Continue up the corridor', 281]));
def(323, ch('An Ogre sleeps beside an old leather bag.', ['Creep in to take the bag', 274], ['Carry on up the corridor', 139]));
def(324, ch('Nothing happens.', ['Let Littlebig touch the ball with his dagger', 386], ['Leave the cellars and return to the corridor above', 355]));
def(325, flag('stoneDagger'), note('The stone says “five dagger”.'), to(227));
def(326, ch('A secret tunnel behind the box.', ['Crawl through the tunnel', 405], ['Throw a stone down it first', 31]));
def(327, gold(27), ch('27 Gold Pieces.', ['Open the book, if you have not done so already', 165, '!v165'], ['Strike the staff on the floor, if you have not done so already', 198, '!v198'], ['Follow the arrows', 248]));
def(328, end('dead', 'The almond-scented liquid is a deadly poison.'));
def(329, K('shop329'), to(262));
def(330, ch('A fallen warrior with a leather bag and a silver flask.', ['Take a closer look at the items', 143], ['Keep on walking', 212]));
def(331, lk(1, 'the snake’s head necklace'), sk(1, 'the helmet'), to(134));
def(332, end('dead', 'The poison in the flask kills you.'));
def(333, to(291));
def(334, ch('The Mercenary demands his pay.', ['Pay him 10 Gold Pieces', 379, 'gold>=10'], ['Do not pay him', 223]));
def(335, luck(203, 269, 'Littlebig kicks a loose stone: Test your Luck'));
def(336, ch('A formidable iron door in the left-hand wall.', ['Try to open the door', 293], ['Walk on', 173]));
def(337, to(378));
def(338, end('dead', 'You are trapped in the sand pit for good.'));
def(339, to(310));
def(340, st(2, 'the fountain’s water'), to(136));
def(341, end('dead', 'You attacked the real Littlebig.'));
def(342, to(286));
def(343, fight(foe('Gremlin', 4, 3), {win:395}));
def(344, ch('The iron door opens.', ['Examine the bones', 253], ['Follow the person who ran away', 92]));
def(345, ch('The cursed sword turns towards your throat.', ['You are wearing a gold bracelet', [item('Black sword'), to(270)], 'has:Gold bracelet'], ['You are not', 93, '!has:Gold bracelet']));
def(346, ch('Mist lies ahead.', ['Go back', 237], ['Walk on into the mist', 126]));
def(347, K('newSword', {n:'Fine sword'}), sk(1, 'the finest sword'), to(94));
def(348, fight(foe('Howling Wolf', 7, 8), {win:218}));
def(349, sk(-1, 'the fever'), to(148));
def(350, ch('A bell rings above.', ['Climb up the rope', 8], ['Walk back down the corridor', 144]));
def(351, ch('A hole blasts open. A large emerald lies in the broken glass!', ['Pick up the emerald', 7], ['Jump through the hole', 183]));
def(352, ch('Bitten three times.', ['You have a potion of healing', 17, 'has:Potion of healing (a little left)'], ['You do not', 115, '!has:Potion of healing (a little left)']));
def(353, ch('The arrow comes out. Your third choice?', ['Pull the sword', 18], ['Pull the dagger', 251], ['Pull the axe', 214]));
def(354, ch('An Evil Wizard hurls fireballs at you.', ['Attack him with your sword', 320], ['Use one of your magic items', 177], ['Offer him some Gold Pieces', 96, 'gold>=1']));
def(355, ch('Swords clash behind an oak door.', ['Open the door', 42], ['Keep walking', 238]));
def(356, end('dead', 'The Death Slime burns through you.'));
def(357, stDieS('the exploding cauldron'), to(226));
def(358, K('newSword', {n:'Skullsplitter'}), sk(1, 'Skullsplitter'), item('Skullsplitter'), ch('“Have no fear, skullsplitter is here.”', ['Open the leather bag, if you have not done so already', 114, '!v114'], ['Uncork the silver flask, if you have not done so already', 245, '!v245'], ['Walk on', 212]));
def(359, fight(foe('Two-headed Troll', 8, 9), {win:43}));
def(360, fight(foe('Littlebig', 8, 10), {winRow:1, winRowTo:261, loseRow:1, loseRowTo:341}));
def(361, ch('Everything in the store room is rotten.', ['Leave and press on', 346], ['Continue the search', 36]));
def(362, fight(foe('Ghoul', 8, 7), {loseWounds:4, lose:[end('dead', 'The Ghoul paralyses you, to eat you later.')], win:155}));
def(363, ch('Are you wearing a silver armband?', ['You are', 91, 'has:Silver armband'], ['You are not', 275, '!has:Silver armband']));
def(364, item('Dragon coin'), to(233));
def(365, luck(105, 179, 'The floor collapses down a chute: Test your Luck'));
def(366, ch('Ten floor stones rise like stepping stones.', ['Walk along the top of the stepping stones', 300], ['Walk along the corridor floor', 44]));
def(367, to(47));
def(368, ch('A secret dwarf den.', ['Sleep in the den', 123], ['Keep on walking', 330]));
def(369, st(-2, 'the flesh-eating jellies'), to(322));
def(370, to(206));
def(371, ch('‘Quick, run!’', ['Run down the left-hand corridor', 208], ['Run down the right-hand corridor', 180]));
def(372, ch('The garlic stops her for a few moments.', ['Leave the room immediately', 116], ['Use the silver dagger', 163, 'has:Silver dagger'], ['Attack her with your sword', 107]));
def(373, ch('The eyes in the portraits seem to move.', ['Walk over to the large portrait', 407], ['Leave the room and walk on', 70], ['Go back to the door with the green square', 141]));
def(374, ch('‘Welcome friend.’', ['Stay in the room', 153], ['Leave quickly and press on', 283]));
def(375, st(-2, 'the flying shard'), to(346));
def(376, ch('A rough staircase rises to an alcove.', ['Climb the staircase', 318], ['Look for another way out', 219]));
def(377, end('dead', 'The Medusa turns you to stone.'));
def(378, ch('Five weapons in the wall, and five small metal boxes with keyholes.', ['You have some keys', 175, 'anyKey'], ['You have no keys', 390, '!anyKey']));
def(379, gold(-10), gold(2), item('Silver armband'), ch('A dark blue bottle with a cork.', ['Uncork the bottle', 24], ['Leave the cavern', 76]));
def(380, ch('The Verminspawn dissolves.', ['Leave the cellar', 355], ['Search the cellar', 230]));
def(381, ch('A crystal pendant on a silver chain.', ['Put it around your neck', 239], ['Leave it and walk back down the corridor', 365]));
def(382, gold(7), K('pick', {items:['Picklock', 'Silver cross', 'Silver pin', 'Fish hook']}), to(368));
def(383, st(-2, 'the cat’s eyes'), to(204));
def(384, ch('The black widow’s poison surges through you.', ['You have a potion of healing', 168, 'has:Potion of healing (a little left)'], ['You do not', 221, '!has:Potion of healing (a little left)']));
def(385, end('dead', 'The cursed helmet drains away your life.'));
def(386, ch('The walls are closing in. Only magic can save you.', ['You know the “Hole in the Wall” spell', 292, 'azang'], ['You do not', 130, '!azang']));
def(387, ch('A sand pit with objects sticking out of it, and a shovel.', ['Dig out the objects', 290], ['Follow the arrows', 248]));
def(388, SK(125, 22, 'Hack off the snake’s tail: Test your Skill'));
def(389, SK([to(26)], [st(-1, 'the door'), ch('The door holds.', ['Try again', 389], ['Return to the junction', 88])], 'Charge the door: Test your Skill'));
def(390, ch('Which weapon do you pull first?', ['The sword', 106], ['The dagger', 280], ['The axe', 321], ['The spear', 298], ['The arrow', 157]));
def(391, ch('The little dragon is a red stain on the floor.', ['Pick up the black sword, if you have not done so already', 345, '!v345'], ['Read the scroll, if you have not done so already', 86, '!v86'], ['Climb back down the rope and walk back down the corridor', 144]));
def(392, sk(-1, 'the spider’s poison'), st(-4, 'the spider’s poison'), to(228));
def(393, ch('‘If you need a cure, my potions are pure.’', ['Drink from the bottle', 11], ['Attack her with your sword', 244], ['Politely refuse and leave', 265]));
def(394, ch('Down the bamboo ladder.', ['You have recently drunk the water in the cavern pool', 282, 'v150'], ['You have not', 135, '!v150']));
def(395, ch('A jar of foul-smelling green paste.', ['Eat some of the leaf paste', 278], ['Leave and continue up the corridor', 142]));
def(396, ch('Two doors side by side: a green square and a blue triangle.', ['Open the door with the green square', 141], ['Open the door with the blue triangle', 53], ['Keep on walking', 70]));
def(397, st(-1, 'the red-hot shield'), fight(foe('Evil Wizard', 8, 8), {loseRow:1, loseRowTo:81, win:113}));
def(398, to(54));
def(399, ch('A golden orb in the coffin.', ['Pick up the orb', 205], ['Leave it and walk on', 156]));
def(400, end('win', 'Sharcle is dead, Littlebig is saved, and the golden dragon is yours. The poison was only another of Sharcle’s lies.'));
def(401, to(94));
def(402, to(130));
def(403, luck(246, 207, 'The Skeletons swing at you: Test your Luck'));
def(404, st(-1, 'the door'), to(206));
def(405, ch('Two identical Littlebigs run at you!', ['Fight the Littlebig on your left', 97], ['Fight the Littlebig on your right', 360]));
def(406, ch('The rope is a Hanging Snake!', ['Drop to the floor', 73], ['Hack at the snake with your sword', 388]));
def(407, end('dead', 'You and Littlebig vanish into the portraits.'));
const PG0 = 3, PGN = 110;
const PG = [0, 10, 10, 11, 11, 11, 11, 11, 12, 12, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 19, 19, 19, 19, 19, 19, 20, 20, 20, 20, 20, 20, 21, 22, 22, 22, 23, 23, 23, 23, 23, 24, 24, 24, 24, 24, 24, 25, 25, 25, 26, 26, 26, 26, 26, 26, 27, 27, 27, 27, 27, 27, 28, 28, 29, 29, 29, 29, 30, 30, 30, 30, 30, 30, 31, 31, 31, 31, 31, 31, 32, 32, 33, 33, 33, 34, 34, 34, 34, 35, 35, 35, 35, 35, 36, 36, 37, 37, 37, 37, 37, 37, 38, 38, 38, 38, 38, 38, 39, 39, 40, 40, 40, 40, 40, 40, 40, 41, 41, 41, 41, 42, 42, 42, 42, 43, 43, 44, 44, 44, 44, 44, 44, 45, 45, 45, 45, 46, 46, 46, 46, 46, 46, 47, 47, 48, 48, 48, 48, 48, 49, 49, 49, 49, 49, 50, 50, 50, 50, 51, 51, 51, 51, 52, 52, 52, 52, 52, 53, 54, 54, 54, 54, 54, 55, 55, 55, 55, 55, 55, 56, 57, 57, 57, 57, 57, 58, 58, 58, 58, 58, 58, 58, 59, 59, 60, 60, 60, 60, 60, 61, 61, 61, 61, 61, 61, 61, 62, 62, 62, 62, 62, 63, 63, 63, 63, 64, 64, 65, 65, 65, 65, 66, 66, 66, 66, 67, 67, 67, 68, 68, 68, 68, 68, 68, 68, 69, 69, 70, 70, 70, 70, 70, 71, 71, 71, 71, 71, 71, 72, 73, 73, 73, 73, 74, 74, 74, 74, 74, 74, 75, 76, 76, 76, 76, 76, 77, 77, 77, 77, 77, 77, 77, 78, 79, 79, 79, 79, 80, 80, 80, 80, 80, 81, 81, 82, 82, 82, 82, 82, 82, 83, 83, 83, 83, 83, 83, 84, 84, 84, 84, 84, 84, 84, 85, 85, 85, 86, 86, 86, 86, 86, 87, 88, 88, 88, 88, 88, 89, 89, 89, 89, 89, 89, 89, 90, 90, 91, 91, 91, 91, 92, 92, 92, 92, 92, 92, 93, 94, 94, 94, 94, 94, 94, 95, 95, 95, 96, 96, 96, 96, 96, 97, 97, 97, 97, 98, 98, 98, 98, 98, 99, 100, 100, 100, 100, 101, 101, 101, 101, 101, 102, 102, 102, 102, 102, 103, 103, 104, 104, 104, 104, 104, 105, 106, 106, 106, 106, 106, 106, 107];
const PE = {"7": 12, "19": 15, "34": 18, "48": 21, "49": 22, "63": 25, "78": 28, "96": 32, "110": 36, "124": 39, "141": 43, "159": 47, "175": 51, "184": 53, "196": 56, "209": 59, "232": 64, "238": 66, "242": 67, "252": 69, "265": 72, "276": 75, "277": 76, "289": 78, "299": 81, "320": 85, "328": 87, "341": 90, "353": 93, "360": 95, "377": 99, "392": 103, "399": 105, "400": 106};
const RULINGS = [
  ['Your equipment', 'You start with a sword, a backpack with Provisions for ten meals and Henry Delacor’s leather pouch holding one emerald eye. The book gives you no gold, no shield and no potion.'],
  ['Eating', 'You may eat a meal (4 Stamina) at any time except in a fight: it is offered among your choices.'],
  ['Littlebig', 'Where the book says Littlebig fights beside you, the battle card shows him on your side with his Skill of 8; the foe attacks only you.'],
  ['Keys and boxes', 'Each key carries a paragraph number. Where the book tells you to turn to the number on a key, the guide offers each key you hold.'],
  ['The poison', 'Henry Delacor gives you fourteen days. The book never counts the days, so neither does the guide.']
];
const shop = (c, L, key, q) => [ch(q, ...L.filter(([n]) => !hasI(c, n)).map(([n, p]) => [`Buy ${n} (${p} Gold ${p > 1 ? 'Pieces' : 'Piece'})`, [gold(-p), item(n), fn(key)], 'gold>=' + p]), ['Buy nothing more', []])];
const fnx = {
  lkT(c, s, h){ const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1); h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? A(s.y) : A(s.n); },
  skT(c, s, h){ return [fn('skR', s)]; },
  skR(c, s, h){ const mod = num(s.mod), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure'); h.say(c, `${t} against your Skill of ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? A(s.y) : A(s.n); },
  /* take what you want from a find */
  pick(c, s){ const L = (s.items || []).filter(n => !hasI(c, n)); if(!L.length) return []; return [ch('Which of these do you take?', ...L.map(n => [`Take the ${n.charAt(0).toLowerCase() + n.slice(1)}`, [item(n), fn('pick', {items:L.filter(x => x !== n)})]]), ['Take nothing more', []])]; },
  shop329(c){ return shop(c, SHOP329, 'shop329', 'Today’s Specials: buy what you want before you leave.'); },
  shop11(c){ return shop(c, SHOP11, 'shop11', 'Pia’s potions, 5 Gold Pieces each.'); },
  /* the sleeping chair: gold gone and a blunt sword in place of yours */
  blunt5(c, s, h){ c.gold = 0; c.sorW = {n:'Blunt short sword', atk:-2, dmg:2, sword:true, edge:true}; h.say(c, 'All your gold is gone, and your sword is now a blunt short sword: −2 Skill while you use it.'); return []; },
  newSword(c, s, h){ c.sorW = Object.assign({}, SWORD, {n:s.n || 'Sword'}); return []; },
  vigdis39(c, s, h){ c.gold = 0; const lost = h.rul(c, 'r39') === 'b' ? ['Gold nugget', 'Dragon coin', 'Gold ring', 'Gold bracelet'].filter(n => hasI(c, n)) : []; lost.forEach(n => h.dropItem(c, n)); h.say(c, `You hand over all your gold${lost.length ? ' and ' + lost.join(', ') : ''}.`); return []; },
  /* the teleport home: everything you took from the labyrinth is gone */
  tele302(c, s, h){ const keep = ['Emerald eye'].concat(SHIELDS); c.inv = inv(c).filter(n => keep.includes(n)); c.gold = 0; c.prov = 0; h.say(c, 'Back in the woodcutter’s hut with your sword and an empty backpack.'); return []; },
  collar316(c, s, h){ if(hasI(c, 'Bronze shield')){ h.dropItem(c, 'Bronze shield'); h.chg(c, 'sk', -1, {why:'leaving the bronze shield behind'}); } if(hasI(c, 'Polished shield')) h.dropItem(c, 'Polished shield'); F0(c).collar = 1; return []; },
  /* keys and the five boxes */
  keys(c){ const L = keysHeld(c).filter(([n, k]) => !F0(c)['v' + k]); return [ch('Which key do you try? Turn to the number stamped on it.', ...L.map(([n, k]) => [`The ${n.replace(/ \(\d+\)/, '').toLowerCase()}: turn to ${k}`, [to(k)]]), ['You have no more keys to try', [to(390)]])]; },
  keyBreak276(c){ const L = keysHeld(c); if(!L.length) return []; return [ch('One key breaks off in the lock. Which one did you jam in?', ...L.map(([n]) => [`The ${n.replace(/ \(\d+\)/, '').toLowerCase()}`, [drop(n)]]))]; },
  /* the Flesh Grubs */
  grubs143(c, s, h){ const r = h.roll(1); h.rec('How many Flesh Grubs: one die and 6', r, 6, 6); F0(c).grubs = r[0] + 6; h.say(c, `${F0(c).grubs} Flesh Grubs crawl on to you.`); return [fn('grubKill', {n:[to(102)], y:[to(271)]})]; },
  grubKill(c, s, h){ const F = F0(c); F.grubs = num(F.grubs); const r = h.roll(2), k = r[0] + r[1]; h.rec(`Grubs you kill (${F.grubs} on you)`, r, 6, 0, k >= F.grubs ? 'All of them' : 'Some are left'); if(k >= F.grubs){ F.grubs = 0; h.say(c, 'You kill them all.'); return A(s.n); } F.grubs -= k; h.say(c, `You kill ${k}; ${F.grubs} are left.`); return A(s.y); },
  grubHurt(c, s, h){ const n = num(F0(c).grubs); if(n > 0) h.chg(c, 'st', -n, {why:`${n} Flesh Grub${n > 1 ? 's' : ''}`}); if(num(c.st) <= 0) return [end('dead', 'The Flesh Grubs eat into your flesh.')]; return []; },
  /* the Plague Rats */
  rats182(c, s, h){ const F = F0(c); if(F.rats == null) F.rats = 37; const r = h.roll(1), k = r[0] + num(c.sk); h.rec(`Plague Rats killed: one die and your Skill (${F.rats} left)`, r, 6, num(c.sk)); F.rats = Math.max(0, F.rats - k); h.say(c, `You kill ${k}. ${F.rats} left.`); if(F.rats > 0){ h.chg(c, 'st', -1, {why:'rat bites'}); if(num(c.st) <= 0) return [end('dead', 'The Plague Rats overwhelm you.')]; return [fn('rats182')]; } delete F.rats; return []; },
  lose264(c, s, h){ const r = h.roll(1); h.rec('How many items the wizard takes: one die', r, 6, 0); h.say(c, `The wizard takes ${r[0]} item${r[0] > 1 ? 's' : ''}.`); return [{t:'lose', n:r[0], q:'The wizard takes an item into his dimension'}]; },
  vamp107b(c){ return [fight(foe('Vampire', 10, Math.max(1, num(F0(c)._foeSt) || 12)), {win:83})]; },
  /* fights */
  bat95(c, st, f, h){ if(f.foes[0].st > 0 && f.foes[1].st > 0){ h.chg(c, 'st', -1, {why:'the second Vampire Bat at your neck'}); } },
  kris195(c, st, f, r, h){ const x = f.foes[0]; if(x && x.st > 0){ x.sk = Math.max(0, num(x.sk) - 2); h.say(c, `The kris knife: the Hell Demon’s Skill drops to ${x.sk}.`); } },
  gas137(c, st, f, r, h){ if(f.rnd !== 1 || f.gas) return null; if(!r) return {label:'The poison gas: Test your Luck', n:2}; f.gas = 1; const t = r[0] + r[1], ok = t <= num(c.lk); c.lk = Math.max(0, num(c.lk) - 1); if(ok) h.say(c, `Lucky (${t}): the gas misses. Luck ${c.lk}.`); else { h.chg(c, 'st', -4, {why:'the dragon’s poison gas'}); h.say(c, `Unlucky (${t}). Luck ${c.lk}.`); } return null; }
};
const book0 = {id:'ff:Eye of the Dragon', sys:'ff', title:'Eye of the Dragon', series:'Fighting Fantasy', start:'start', S, fn:fnx, potion:false, gold0:0, prov0:10,
  rulings:[
    {k:'r39', q:'Paragraph 39: you “pick out all the gold coins and items” for Vigdis.', why:'The words can mean your gold coins and gold items, or your gold and all your items.', a:'All your Gold Pieces', b:'All your Gold Pieces and your gold things (nugget, coin, ring, bracelet)'},
    {k:'r135', q:'Paragraphs 135 and 247 ask for Stinger Leaves, which the book never names when you find them.', why:'The only leaves you can carry are the foul-smelling dried leaves in the room of breastplates (37).', a:'Those dried leaves are the Stinger Leaves', b:'No leaves you carry count'},
    {k:'r313', q:'Paragraph 313: “if you are still alive after three Attack Rounds”, turn to 161.', why:'The book does not say what happens if you kill the Orc in fewer rounds.', a:'You still turn to 161 when the Orc falls', b:'You still turn to 161 when the Orc falls'}],
  kit:['Backpack', 'Emerald eye'], weapon:'Sword',
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, ''],
    grubs143:() => ['How many Flesh Grubs: one die and 6', 1, ''], grubKill:() => ['How many grubs you kill: two dice', 2, ''], rats182:() => ['Plague Rats killed: one die and your Skill', 1, ''], lose264:() => ['How many items the wizard takes: one die', 1, '']},
  kitText:'Your sword, a backpack with Provisions for ten meals, and a leather pouch with one emerald eye. No gold.',
  startLine:'The woodcutter’s hut in Darkwood Forest.',
  onRoll(c){ c.gold = 0; c.prov = 10; c.sorW = Object.assign({}, SWORD); },
  test(c, t){ const F = F0(c);
    if(t === 'anyKey') return keysHeld(c).length > 0;
    if(t === 'eyes2') return cnt(c, 'Emerald eye') >= 2;
    if(t === 'shield') return SHIELDS.some(n => hasI(c, n));
    if(t === 'stinger') return hasI(c, 'Dried leaves') && !(c.sf && c.sf.rul && c.sf.rul.r135 === 'b');
    if(/^[a-zA-Z]\w*$/.test(t)) return !!F[t]; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const o = [];
    if(num(c.st) < num(c.stI) && num(c.prov) > 0) o.push([`Eat a meal (4 Stamina; ${num(c.prov)} left)`, [prov(-1), st(4, 'a meal')]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN]
};
for(const k of Object.keys(S)) S[k].s.unshift(flag('v' + k));
const T2M = {keys:['14', '34', '85', '192', '325', '390'], grubs143:['102', '271'], vamp107b:['83']};
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = [...(T2M[x.f] || [])];
    for(const k of ['y', 'n', 'to']){ if(k === 'n' && x.y === undefined) continue; const v = x[k]; if(typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); else if(Array.isArray(v)) v.forEach(z => { if(z && z.t === 'goto') o.push(String(z.to)); }); else if(v && v.t === 'goto') o.push(String(v.to)); }
    if(o.length) x.to2 = [...new Set(o)]; }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
window.BOOKS.ffe21 = book0;
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), to(1));
})();
