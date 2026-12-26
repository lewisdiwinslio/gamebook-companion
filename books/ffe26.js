/* Jonathan Green, Bloodbones (Fighting Fantasy, Wizard Books 26, 2006). Sections 1 to 400.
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
const fT = (f, o, t) => Object.assign(fn(f, o), {to2:t});
const hrs = n => ({t:'count', k:'hours', n});
const cw = w => flag('w' + w);
def(1, ch('The three ruffians advance.', ['Try to escape', 135], ['Charge one of the pirates', 357], ['Stand firm and fight the rogues', 74]));
def(2, ch('The Blade Bush and the Tiger Palm.', ['Break off a Blade Leaf (a weapon if you have lost your sword)', [item('Blade Leaf')], '!has:Blade Leaf'], ['Take some Tiger Palm fronds', [item('Tiger Palm fronds')], '!has:Tiger Palm fronds'], ['Take nothing more', []]), K('noted'));
def(3, luck(171, 193, 'Find a way out: Test your Luck'));
def(4, ch('You slam the cabin door.', ['Open the right-hand door', 202], ['Go down into the hold', 26], ['Leave the ship', 72]));
def(5, K('spell5'), ch('The Arcanum.', ['Look at the Mythica, if you have not done so already', 47, '!v47'], ['Examine the potions more closely, if you have not done so already', 217, '!v217'], ['Leave the cell', 385]));
def(6, st(-2, 'the whip'), fight(foe('Half-Ogre', 8, 9), {onWound:'ogre6', win:328}));
def(7, lk(1, 'killing Ramatu'), ch('A fetish and a fist-sized pearl lie on the altar.', ['Pick up the fetish', 210], ['Take the pearl', 388], ['Leave the temple immediately', 188]));
def(8, flag('jewel'), lk(1, 'the Spirit Jewel'), to(177));
def(9, ch('The Amazing Armarno’s card game: stake 2 Gold Pieces to win 10.', ['Play', 32, 'gold>=2'], ['Move on to the Arrow of Providence', 81], ['Move on to Calabrius’s Calculator', 294], ['Leave the Gambling Pits', 207]));
def(10, fight([foe('Iorga the Bear', 9, 10), foe('Beastface', 8, 8), foe('The Bosun', 9, 9), foe('One-Eyed Lagan', 10, 7)], {mode:'all', front:2, win:115}));
def(11, ch('Madame Galbo wants some of your life-blood.', ['Agree', 160], ['Have her heal your wounds', 179], ['Have her prepare a compound', 261]));
def(12, drop('Zombie Dust'), flag('zdust', 0), to(147));
def(13, ch('A cat-o’-nine-tails!', ['Attack it with your sword', 78], ['Throw it some food', 162, 'prov>=1']));
def(14, lk(2, 'Vinar’s blessing'), to(209));
def(15, fight(foe('First Mate Hobbes', 8, 8), {win:298}));
def(16, hrs(2), flag('night'), ch('Where will you begin your search?', ['Around the docks', 67], ['At the ruined lighthouse', 146], ['In the taverns and inns', 150], ['In the sewers', 355], ['At the cemetery', 83], ['In the Temple Quarter', 181]));
def(17, ch('Mundi Pelago, Cartographer.', ['Enter the shop', 288], ['Go on your way', 334]));
def(18, st(-2, 'the boiling mud'), to(194));
def(19, end('dead', 'Locked in the dungeon, you are too late to stop the Pirates of the Black Skull.'));
def(20, ch('A recent rock fall blocks the passage.', ['Try to force a way through', 140], ['Return to the temple entrance', 166]));
def(21, SK(196, 138, 'A whooshing, whistling sound: Test your Skill'));
def(22, ch('‘Clear off.’', ['Persist in trying to enter the Old Fort', 49], ['Leave and go elsewhere', [hrs(1), to(334)]]));
def(23, fight(foe('Spirit-Beast', 10, 12), {win:277}));
def(24, ch('Erasmus’s cell.', ['Examine the potions', 217], ['Study the Mythica', 47], ['Read the Arcanum', 5], ['Leave the cell and Balinac', 385]));
def(25, to(158));
def(26, fight(foe('Captain Velyarde', 10, 10), {win:395}));
def(27, to(158));
def(28, fight([foe('First Mask Zombie', 8, 6, {zombie:1}), foe('Second Mask Zombie', 8, 6, {zombie:1})], {win:265}));
def(29, ch('The ship in the bottle.', ['Smash the bottle', 293], ['Look at the globe', 349], ['Open the chest', 316], ['Examine the desk', 134], ['Leave the cabin', 233]));
def(30, SK(248, 62, 'The Ichor of Quezkari: Test your Skill'));
def(31, flag('potUsed'), to(99));
def(32, gold(-2), ch('The card is black.', ['Challenge the trickster', 258], ['Play another game', 118, 'gold>=2'], ['Move on', 223]));
def(33, to(158));
def(34, fight(foe('Jaguar', 8, 7), {skMod:-2, winRow:2, winRowTo:394, downAt:2, win:394, lowSt:3, lowTo:194}));
def(35, fight(foe('Bladderwrack the Cook', 8, 10), {win:285}));
def(36, ch('A pirate’s corpse clutches a golden scorpion talisman.', ['Take the Scorpion Talisman', 89], ['Leave this unsettling place', 166]));
def(37, ch('A tiny green humanoid holds out its hand.', ['Offer it some food', 348, 'prov>=1'], ['Give it an item from your backpack', 122, 'items'], ['Attack it', 307], ['Ignore it and go on', 384]));
def(38, lk(1, 'nothing taken'), ch('Aboard the Virago, outside a small storeroom.', ['Open the far door', 191], ['Open the door to the left', 127], ['Open the door to the right', 141], ['Open the door marked ‘Captain’', 97], ['Descend the staircase', 211]));
def(39, flag('fear'), sk(-1, 'paranoid fear'), to(185));
def(40, fight([foe('Silas Gallows', 7, 7), foe('Wu-Lin', 8, 6)], {mode:'all', win:119}));
def(41, ch('Scrimshaw tells of Blackscar’s cursed treasure.', ['Set off to find Blackscar’s treasure', 110], ['Look for signs of Cinnabar’s pirates', 208]));
def(42, K('shop42'));
def(43, {t:'stD', d:'1d6+2', q:'The rockfall: one die and 2', why:'the rockfall'}, ch('The cave-in.', ['Risk going further into the caves', 21], ['Turn back', 279]));
def(44, fight(foe('Malu the Witchdoctor', 9, 8, {dmg:3}), {win:366}));
def(45, end('dead', 'There are too many Zombies for one warrior.'));
def(46, to(280));
def(47, flag('mythica'), ch('The Mythica: wards against Quezkari.', ['Examine the potions, if you have not done so already', 217, '!v217'], ['Study the Arcanum, if you have not done so already', 5, '!v5'], ['Leave Erasmus’s cell', 385]));
def(48, ch('A junction.', ['Enter the statue room', 88], ['Take the new path', 295]));
def(49, to(236));
def(50, SK([fn('skR', {mod:1, q:'And again, adding 1', y:[to(259)], n:[to(18)]})], [to(18)], 'Walk the log blindfold: Test your Skill, adding 1', 1));
def(51, ch('Do you have the word ‘Regnad’?', ['You have', 310, 'wRegnad'], ['You have not', 287, '!wRegnad']));
def(52, ch('Where will you search next?', ['The docks', 67, 'all52|!v67'], ['The ruined lighthouse', 146, 'all52|!v146'], ['The taverns and inns', 150, 'all52|!v150'], ['The sewers', 355, 'all52|!v355'], ['The cemetery', 83, 'all52|!v83'], ['The Temple Quarter', 181, 'all52|!v181']));
def(53, fight(foe('Giant Chameleon', 9, 9), {win:[cw('Depacse'), K('noted')]}));
def(54, end('dead', 'The sea claims you.'));
def(55, luck(218, 25, 'Leave the Silent Donkey: Test your Luck'));
def(56, ch('‘Leave our village.’', ['Do as the warrior says', 164], ['Persist', 206]));
def(57, SK(308, 240, 'Leap the opening pit: Test your Skill'));
def(58, fight(foe('Bloodthirsty Bat', 7, 5), {onWound:'bat58', win:166}));
def(59, to(42));
def(60, end('dead', 'The holed Fortune cannot pursue Cinnabar.'));
def(61, {t:'num', q:'How many Gold Pieces do you offer the guard?', k:'bribe', min:0, max:99, btn:'Offer them', simAns:5}, K('bribe61'));
def(62, end('dead', 'You become a devotee of the Black Skull.'));
def(63, SK(273, 317, 'A plank gives way: Test your Skill'));
def(64, ch('The old rogue disappears round a corner.', ['Keep following the pirate', 282], ['Go back the way you came', 266]));
def(65, luck([fn('lkT', {q:'And again', y:[to(110)], n:[to(208)]})], [to(208)], 'Test your Luck twice'));
def(66, ch('A red-haired apeman tears open the crates.', ['Prepare to defend yourself', 95], ['Run for it into the jungle', 125], ['Try to communicate', 358], ['Offer it something', 183]));
def(67, luck(321, 230, 'An anchor swings out of the mist: Test your Luck'));
def(68, ch('A razed village.', ['Pass quickly through it', 197], ['Explore it', 117]));
def(69, ch('The portcullis drops behind you.', ['Drink the Potion of Giant-Strength', [drop('Potion of Giant-Strength'), {t:'restore', a:['st']}, to(31)], 'has:Potion of Giant-Strength'], ['Use brute force', 120]));
def(70, end('dead', 'Cinnabar and his crew have already left the shrine.'));
def(71, ch('Blackscar’s hoard, and a sword carved from bone.', ['Look at the bone weapon', 306], ['Collect some gold and jewels', 123], ['Leave the cursed treasure', 279]));
def(72, lk(-1, 'foreboding'), to(153));
def(73, to(350));
def(74, fight([foe('First Pirate', 7, 7), foe('Second Pirate', 6, 7)], {win:[ch('The Half-Ogre steps forward.', ['Face him', 187], ['Try to escape', 6])]}));
def(75, drop('Blue Gem'), to(147));
def(76, sk(-1, 'fear'), lk(-1, 'fear'), ch('You rush out.', ['Open the left-hand door', 353], ['Enter the hold', 26], ['Leave the Sea Maiden', 153]));
def(77, K('apeLizard'), to(205));
def(78, fight(foe('Nine-Tails', 10, 10), {onWound:'tails78', win:235}));
def(79, fight(foe('Great White Shark', 9, 10), {skMod:-2, onRound:'drown79', win:186}));
def(80, fight([foe('First Vampire Bat', 5, 4), foe('Second Vampire Bat', 5, 5), foe('Third Vampire Bat', 5, 4)], {onRound:'bats80', win:148}));
def(81, ch('The Arrow of Providence: 2 Gold Pieces to play for 10.', ['Play', 346, 'gold>=2'], ['Leave the Arrow of Providence', 260]));
def(82, ch('You run at the High Priest.', ['You have the word ‘Dehsams’', 324, 'wDehsams'], ['You have not', 139, '!wDehsams']));
def(83, K('words83'));
def(84, end('dead', 'Cocooned in the spider-scorpion’s larder.'));
def(85, fight(foe('Tendril', 8, 7), {loseRow:3, loseRowTo:383, win:343}));
def(86, to(48));
def(87, fight(foe('Malu the Witchdoctor', 9, 8, {dmg:3}), {skMod:-2, win:366}));
def(88, ch('A bronze iguana with diamond eyes.', ['Take the other tunnel', 295], ['Prise out the diamonds', 176]));
def(89, lk(-1, 'fright'), ch('The dead pirate wakes!', ['Draw your sword', 147], ['Look for something in your backpack', 108], ['Flee', 276]));
def(90, ch('‘Which way should we go?’', ['Through the Crab Reefs', 267], ['Around them', 297]));
def(91, ch('Two masked guards with spears.', ['Fight the guards', 28], ['Run back past the T-junction', 57]));
def(92, to(269));
def(93, to(65));
def(94, K('noted'));
def(95, fight(foe('Balinac', 8, 8), {win:125}));
def(96, fight(foe('Quezkari', 13, 18), {fightStart:'quez', win:400}));
def(97, ch('Cinnabar’s cabin.', ['The globe', 349, '!v349'], ['The chest', 316, '!v316'], ['The desk', 134, '!v134'], ['The ship in a bottle', 29, '!v29'], ['Leave the cabin', 233]));
def(98, lk(-2, 'the black skull card'), cw('Desruc'), hrs(1), to(334));
def(99, ch('How long has it taken you?', ['9 Hours or more', 70, 'n:hours>=9'], ['8 Hours or less', 333, 'n:hours<=8']));
const note2 = n => flag('note', n);
def(100, ch('‘Assistance comes at a price: four Gold Pieces.’', ['Pay her', [gold(-4), to(382)], 'gold>=4'], ['Leave to look elsewhere', 239]));
def(101, ch('A black-painted skull with a feathered headdress.', ['Take it with you', 244], ['Leave it', 55]));
def(102, st(-2, 'the crossbow bolt'), flag('down102'), to(182));
def(103, ch('The guard at the Old Fort.', ['Bribe him', 61, 'gold>=1'], ['Threaten him with cold steel', 49], ['Leave', [hrs(1), to(334)]]));
def(104, st(-2, 'the exploding crystal'), cw('Dehsams'), to(329));
def(105, fn('d2st', {add:12, y:[to(340)], n:[to(249)], q:'Free yourself from the chain: two dice and 12 against your Stamina'}));
def(106, st(-2, 'Quezkari’s talons'), to(177));
def(107, end('dead', 'Cinnabar’s torturer finishes you.'));
def(108, ch('What will you use against the risen pirate?', ['Zombie Dust', 12, 'has:Zombie Dust'], ['A skeleton artefact', 356, 'has:Skeleton Artefact'], ['A broken balustrade', 189, 'has:Broken balustrade'], ['A blue gem', 75, 'has:Blue Gem'], ['A witchdoctor’s wand', 212, 'has:Witchdoctor’s wand'], ['None of these', 147]));
def(109, cw('Dnalsi'), ch('‘The Virago sails for Bone Island at midnight.’', ['Move on to Calabrius’s Calculator', 294], ['Visit the Amazing Armarno', 9], ['Leave the Gambling Pits', 207]));
def(110, ch('A wide cave entrance.', ['Light your lantern and enter', 80], ['Head back into the interior', 279]));
def(111, hrs(1), ch('A one-legged pirate beckons from Lobster Alley.', ['Follow him', 64], ['Go on your way', 143]));
def(112, st(-4, 'the Scarachna’s venom'), to(201));
def(113, ch('Queen Zyteea.', ['You have the word ‘Sitnam’', 224, 'wSitnam'], ['You have not', 50, '!wSitnam']));
def(114, K('slope114'), to(219));
def(115, ch('Into the mountains.', ['You have the word ‘Depacse’', 335, 'wDepacse'], ['You have not: Test your Luck', [luck(283, 335, 'Test your Luck')], '!wDepacse']));
def(116, ch('‘Help us…’', ['Open the other door', 353], ['Leave the ship', 72], ['Descend to the hold', 26]));
def(117, to(197));
def(118, gold(-2), ch('Black again!', ['Challenge the swindler', 258], ['Leave his table', 223], ['Leave the Gambling Pits', 207]));
def(119, ch('Two sailors carry a heavy chest through the cemetery.', ['You have a Crab Doubloon', 175, 'has:Crab Doubloon'], ['Follow them', 312, '!has:Crab Doubloon'], ['Attack them by surprise', 284, '!has:Crab Doubloon'], ['Leave and search elsewhere', [hrs(1), to(52)], '!has:Crab Doubloon']));
def(120, fn('d3st', {add:6, y:[to(99)], n:[to(204)], q:'Heave at the portcullis: three dice and 6 against your Stamina'}));
def(121, gold(10), lk(1, 'winning at Calabrius’s Calculator'), ch('You win 10 Gold Pieces.', ['The Arrow of Providence', 81], ['The Amazing Armarno', 9], ['Leave the Gambling Pits', 207]));
def(122, {t:'lose', n:1, q:'Give the creature one of your items'}, lk(2, 'the Rainforest Sprite’s blessing'), K('noted'));
def(123, end('dead', 'You turn into a golden statue.'));
def(124, end('dead', 'Cinnabar’s blade finds your heart.'));
def(125, note2(385), to(192));
def(126, SK(173, 213, 'The pirate throws a dagger: Test your Skill'));
def(127, SK(44, 87, 'Your head spins: Test your Skill, adding 1', 1));
def(128, st(-5, 'the blazing ball'), to(232));
def(129, ch('You descend to a T-junction.', ['Go left', 221], ['Go right', 13]));
def(130, ch('The castaway.', ['You have a Magical Compass', 172, 'has:Magical Compass'], ['Threaten him', 93], ['Explore the hills alone', 65]));
def(131, fight(foe('Chaos Champion', 10, 11, {dmg:2}), {onHit:'armor131', onWound:'mace131', win:298}));
def(132, end('dead', 'You drown in the pit.'));
def(133, st(-4, 'the Chameleon’s bite'), sk(-1, 'the Chameleon’s bite'), to(53));
def(134, st(-2, 'the hidden blade'), sk(-1, 'the hidden blade'), ch('Papers about the hideout, of no use now.', ['Leave the room', 233], ['The globe', 349, '!v349'], ['The chest', 316, '!v316'], ['The ship in a bottle', 29, '!v29']));
def(135, st(-2, 'the whip'), lk(-1, 'cowardice'), fight([foe('First Pirate', 7, 7), foe('Second Pirate', 6, 7)], {mode:'all', youPhase:{rounds:1, mod:-2}, win:187}));
def(136, flag('skelUsed'), to(177));
def(137, ch('Two dead Devotees with skull-hilted daggers.', ['Continue your search here', 396], ['Look elsewhere', 52]));
def(138, end('dead', 'The spear trap impales you.'));
def(139, fight(foe('Ramatu', 11, 11), {onWound:'ramatu139', win:7}));
def(140, end('dead', 'The tunnel roof buries you.'));
def(141, ch('Doctor Malefact’s laboratory.', ['Search it further', 313], ['Do not linger', 233]));
def(142, item('Wristband of White Feathers'), lk(1, 'the Usai'), st(4, 'the feast'), K('t142'));
def(143, cw('Etarip'), ch('You leave the markets.', ['You have the word ‘Dnalsi’', 17, 'wDnalsi'], ['You have not', 334, '!wDnalsi']));
def(144, fight(foe('Scarachna', 11, 12), {onWound:'scar144', win:292}));
def(145, item('Bottle of Rum'), to(300));
def(146, ch('The ruined lighthouse on Mallan’s Point.', ['Investigate the flickering light', 184], ['Approach the lighthouse', 220]));
def(147, fight(foe('Jolly Roger', 9, 10), {win:[cw('Eripmav'), to(319)]}));
def(148, luck(21, 43, 'Test your Luck'));
def(149, ch('Two masked guards at a carved stone door.', ['Fight', 226], ['Flee', 329]));
def(150, luck(241, 33, 'Run for it: Test your Luck'));
def(151, ch('The Voodoo Priest’s Zombies shamble at you.', ['Run for the one free exit', 201], ['Stand and fight', 45]));
def(152, ch('Cinnabar rises again: ‘My heart is no longer inside my body!’', ['You have a Fetish', 398, 'has:Fetish'], ['You have not', 124, '!has:Fetish']));
def(153, fn('d3st', {y:[to(300)], n:[to(344)], q:'Thrown into the sea: three dice against your Stamina', eqY:1}));
def(154, {t:'restore', a:['sk']}, to(217));
def(155, SK(250, 107, 'Escape Doctor Malefact: Test your Skill'));
def(156, gold(-2), to(334));
def(157, {t:'stD', d:'1d6+2', q:'Poison darts: one die and 2', why:'the poison darts'}, to(48));
def(158, end('dead', 'Sacrificed to Quezkari.'));
def(159, cw('Rohcna'), gold(6), item('Parchment: ‘Leviathan’'), hrs(1), to(52));
def(160, st(-3, 'giving your blood'), to(239));
def(161, fight(foe('Giant Octopus', 9, 10), {skMod:-1, onRound:'drown161', win:379}));
def(162, prov(-1), fight(foe('Nine-Tails', 10, 10), {onWound:'tails162', win:235}));
def(163, gold(-10), to(287));
def(164, fight([foe('First Jungle Bug', 5, 5, {insect:1}), foe('Second Jungle Bug', 4, 4, {insect:1}), foe('Third Jungle Bug', 5, 4, {insect:1})], {win:[ch('At dawn you go on.', ['You have the word ‘Noogal’', 327, 'wNoogal'], ['You have not', 115, '!wNoogal'])]}));
def(165, flag('elvin'), to(42));
def(166, ch('Back in the outer entrance chamber of the temple.', ['The left-hand arch', 216, 'all166|!v216'], ['The central arch', 392, 'all166|!v392'], ['The right-hand arch', 255, 'all166|!v255']));
def(167, ch('The Master of Destiny says no more.', ['Make an offering to the bearded guru', 393, 'gold>=2'], ['Make an offering to the mute fortune-teller', [gold(-2), to(98)], 'gold>=2'], ['Go on your way', [hrs(1), to(334)]]));
def(168, ch('The Sea Maiden, a ghost ship.', ['Persuade Conyn to approach it', 390], ['Leave it', 153]));
def(169, flag('masks'), lk(1, 'the prisoners’ knowledge'), note('“Back two, forward two. Back two, forward two.”'), to(57));
def(170, to(42));
def(171, hrs(1), to(52));
def(172, ch('The compass needle points west.', ['Head west', 110], ['Just explore the hills', 65]));
def(173, to(318));
def(174, hrs(1), cw('Regnad'), to(334));
def(175, item('Crab Doubloon'), luck(247, 284, 'Follow the smugglers: Test your Luck'));
def(176, end('dead', 'The iguana’s purple gas kills you.'));
def(177, K('bone177'));
def(178, sk(0, ''), K('fortune178'), to(217));
def(179, {t:'restore', a:['st', 'sk']}, lk(2, 'Madame Galbo'), to(239));
def(180, K('antidote180'), to(262));
def(181, fight([foe('First Devotee', 6, 6), foe('Second Devotee', 7, 6)], {mode:'all', rounds:10, after:264, win:137}));
def(182, fight(foe('Cinnabar', 12, 16), {skMod:-1, fightStart:'cinn182', postRound:'parrot182', win:152}));
def(183, ch('What do you offer the primitive?', ['Some food', 222, 'prov>=1'], ['A Flask of Grog or a Bottle of Rum', 268, 'has:Flask of Grog|has:Bottle of Rum'], ['Something else', 246, 'items']));
def(184, fight([foe('First Wrecker', 7, 3), foe('Second Wrecker', 6, 7), foe('Third Wrecker', 8, 7)], {mode:'all', win:369}));
def(185, ch('A barred door; scratching and snuffling behind it.', ['Open the door', 311], ['Go on without hesitation', 151]));
def(186, ch('Stranded in the Western Ocean.', ['You have the word ‘Enutrof’', 257, 'wEnutrof'], ['You have not', 54, '!wEnutrof']));
def(187, fight(foe('Half-Ogre', 8, 9), {onWound:'ogre6', win:328}));
def(188, st(-1, 'the run'), ch('The Virago disappears over the horizon.', ['You have the word ‘Nediam’', 352, 'wNediam'], ['You have not', 263, '!wNediam']));
def(189, lk(1, 'the stake'), to(319));
def(190, end('dead', 'You drown in the Octopus’s grip.'));
def(191, K('rig191'));
def(192, K('jungle192'));
def(193, fight(foe('Sewer Snake', 6, 7), {win:[hrs(2), to(52)]}));
def(194, cw('Noogal'), to(164));
def(196, ch('This place grows more dangerous.', ['Continue', 228], ['Turn back and leave the caves', 279]));
def(197, fight(foe('Giant Mosquito', 7, 6, {insect:1}), {noLossTo:299, win:[lk(1, 'no wounds'), to(262)]}));
def(198, ch('A Great Ape and a Terrible Lizard fight.', ['Side with the ape', 215], ['Fight the ape', 337], ['Skirt past', 304], ['Watch the fight', 77]));
def(199, item('Blue Gem'), hrs(1), to(13));
def(200, ch('The markets.', ['You bought the Ivory Lion Charm', 227, 'has:Ivory Lion Charm'], ['Look for practical equipment', 351, '!has:Ivory Lion Charm'], ['Leave to continue your quest', 111, '!has:Ivory Lion Charm']));
def(195, gold(0), ch('‘Guards! My guest is just leaving.’', ['Resist them', 236], ['Let them escort you out', 174]));
def(201, fight(foe('Scarachna', 11, 12), {onWound:'scar201', loseRow:2, loseRowTo:336, rounds:12, after:237, win:30}));
def(202, SK(116, 76, 'The wailing begins: Test your Skill'));
def(203, fight(foe('Snakes', 8, 11, {dmg:4}), {fightStart:'antidote203', win:331}));
def(204, ch('You cannot move the iron gate.', ['Use a Potion of Giant-Strength', [drop('Potion of Giant-Strength'), to(31)], 'has:Potion of Giant-Strength'], ['You cannot', 243, '!has:Potion of Giant-Strength']));
def(205, K('winner205'));
def(206, fight([foe('First Tribesman', 8, 7), foe('Second Tribesman', 8, 8)], {mode:'all', win:164}));
def(207, item('Iron key (101)'), flag('key101'), hrs(2), to(334));
def(208, to(279));
def(209, ch('Three wise men with offering pots.', ['Make a donation to one of the wise men', 270, 'gold>=2'], ['Leave the Temple Quarter', [hrs(1), to(334)]]));
def(210, item('Fetish'), ch('The pearl.', ['Grab the pearl', 388], ['Leave the temple without delay', 188]));
def(211, SK(35, 339, 'A pan of boiling water: Test your Skill'));
def(212, st(-2, 'the corpse’s nails'), to(147));
def(213, st(-2, 'the dagger'), to(318));
def(214, SK(375, 102, 'Cinnabar fires his crossbow: Test your Skill'));
def(215, ch('The ape beats its chest at you.', ['Defend yourself', 330], ['Run for it', 94]));
def(216, ch('A small chamber with a flag-draped coffin.', ['Search the chamber', 314, '!v314'], ['Open the coffin', 36], ['Go back to the central archway', 392], ['Go back to the right-hand archway', 255]));
def(217, ch('Two sealed bottles.', ['Drink the ‘Essence of Expertise’', 154, '!v154'], ['Drink the ‘Infusion of Fate’', 178, '!v178'], ['Study the Mythica', 47, '!v47'], ['Read the Arcanum', 5, '!v5'], ['Leave the wizard’s cell', 385]));
def(218, fight([foe('First Devotee', 6, 7), foe('Second Devotee', 6, 6)], {win:[hrs(1), cw('Yeknod'), to(287)]}));
def(219, ch('A narrow ledge leads into the cave.', ['Continue into the cave', 354], ['Return to the cliff-top', 322]));
def(220, ch('A locked door in the base of the tower.', ['Break down the door', 326], ['Investigate the flickering light', 184, '!v184'], ['Leave and look elsewhere', [hrs(1), to(52)]]));
def(221, ch('The deserted hideout.', ['Search it thoroughly', 305], ['Return to the T-junction and go the other way', 13]));
def(222, prov(-1), to(125));
def(223, ch('The Gambling Pits.', ['The Arrow of Providence', 81], ['Calabrius’s Calculator', 294], ['Leave the Gambling Pits', 207]));
def(224, to(142));
def(225, stDieS('the Blood Maggots'), ch('You leave the vampire’s chamber.', ['You have the word ‘Eripmav’', 58, 'wEripmav'], ['You have not', 166, '!wEripmav']));
def(226, fight([foe('First Mask Zombie', 8, 7, {zombie:1}), foe('Second Mask Zombie', 8, 6, {zombie:1})], {win:291}));
def(227, flag('galbo'), ch('Madame Galbo’s cottage is in Mandrake’s Lane.', ['Look for practical equipment', 351], ['Leave to continue your quest', 111]));
def(228, ch('A murky pool at a blank wall.', ['Dive into the water', 71], ['Turn back', 279]));
def(229, fight(foe('Giant Praying Mantis', 7, 7, {insect:1}), {dmg:1, noLuck:1, chitin:1, win:368}));
def(230, st(-3, 'the anchor'), flag('down230'), to(231));
def(231, fight(foe('Anchor Man', 9, 10), {fightStart:'anchor231', onWound:'anchor5', winRow:2, winRowTo:271, loseRow:2, loseRowTo:105, win:159}));
def(232, R6([[1, 2, 15], [3, 4, 131], [5, 6, 298]], 'Battle on the Virago: one die'));
def(233, ch('Choose somewhere you have not been.', ['Descend the staircase', 211, '!v211'], ['Open the far door', 191, '!v191'], ['Open the door marked ‘Captain’', 97, '!v97'], ['Open the door to the right', 141, '!v141'], ['Open the door to the left', 127, '!v127']));
def(234, st(-5, 'cracked ribs'), sk(-1, 'cracked ribs'), lk(-2, 'failing the Usai'), to(115));
def(235, K('anti235'), ch('The Nine-Tails’ room.', ['Open the door', 323], ['Investigate the cat’s cave', 69]));
def(236, hrs(1), ch('‘Ten Gold Pieces and you can go.’', ['Pay Captain Snide', 254, 'gold>=10'], ['Wait and try to escape', 19]));
def(237, K('scar237'));
def(238, ch('A horde of ghostly rats.', ['Flee', 72], ['Stand your ground', 289]));
def(239, hrs(1), flag('night'), ch('Where will you look for the hideout?', ['The Temple Quarter', 181], ['The inns and taverns', 150], ['The ruined lighthouse', 146], ['The docks', 67], ['The sewers', 355], ['The cemetery', 83]));
def(240, end('dead', 'You fall into the spiked pit.'));
def(241, hrs(1), ch('You escape through the backstreets.', ['It is still daylight', 334, '!night'], ['Night has fallen', 52, 'night']));
def(242, prov(3), to(300));
def(243, end('dead', 'Trapped in the cat’s cave.'));
def(244, lk(-2, 'the curse'), sk(-1, 'the curse'), to(55));
def(245, fight(foe('Axebill', 9, 13), {win:[K('noted')]}));
def(246, {t:'lose', n:1, q:'Give the creature something'}, ch('It growls.', ['Offer it some food', 222, 'prov>=1'], ['Offer a Flask of Grog or a Bottle of Rum', 268, 'has:Flask of Grog|has:Bottle of Rum'], ['Defend yourself', 95], ['Run into the jungle', 125]));
def(247, hrs(1), K('pass247'));
def(248, K('lion248'));
def(249, end('dead', 'You drown, chained to the anchor.'));
def(250, fight([foe('Doctor Malefact', 6, 6), foe('Garboil', 6, 8), foe('Strake', 7, 4)], {mode:'all', rounds:15, after:107, win:79}));
def(251, item('Nightdeath'), K('bone251'), ch('The bone weapon is yours.', ['Leave the caves', 279], ['Take some of the treasure', 123]));
def(252, st(-3, 'a Redback Spider'), hrs(1), to(13));
def(253, to(155));
def(254, gold(-10), to(287));
def(255, luck(86, 157, 'A click underfoot: Test your Luck'));
def(256, st(-2, 'the Piranhas'), K('piranha256'));
def(257, K('coord257'));
def(258, K('nosword258'), hrs(2), to(334));
def(259, ch('‘The second part of your test.’', ['The Challenge of the Cat', 34], ['The Challenge of the Shell', 290]));
def(260, luck(109, [ch('Unlucky.', ['Calabrius’s Calculator', 294], ['The Amazing Armarno', 9], ['Leave the Gambling Pits', 207])], 'Test your Luck'));
def(261, item('Zombie Dust'), flag('zdust', 4), to(239));
def(262, st(2, 'a peaceful night'), ch('The mad castaway.', ['Press him about the treasure', 360], ['Talk to him about the island', 381], ['Leave him and explore the hills', 65]));
def(263, end('dead', 'Stranded on Bone Island, you cannot stop Cinnabar.'));
def(264, to(158));
def(265, ch('Someone calls for help from a cell.', ['Help them', 169], ['Continue your search of the temple', 57]));
def(266, fight([foe('First Devotee', 7, 5), foe('Second Devotee', 6, 6)], {mode:'all', win:126}));
def(267, st(4, 'the voyage'), fight(foe('Giant Crab', 7, 9), {win:370}));
def(268, ch('‘Balinac take you to Master’s cell. You come?’', ['Go with him', 24], ['Set off alone', 125]));
def(269, end('dead', 'Jack A-Lantern tears you apart.'));
def(270, ch('Which wise man? (2 Gold Pieces)', ['The bearded guru', 393, 'gold>=2'], ['The sightless seer', [gold(-2), to(167)], 'gold>=2'], ['The speechless fortune-teller', [gold(-2), to(98)], 'gold>=2']));
def(271, cw('Rohcna'), hrs(1), to(52));
def(272, end('dead', 'The path gives way beneath you.'));
def(273, st(-1, 'a jarred shoulder'), ch('Three archways.', ['The left-hand archway', 216], ['The central archway', 392], ['The right-hand archway', 255]));
def(274, ch('Warriors surround you.', ['You have a Darkwood Armband', 56, 'has:Carved Darkwood Armband'], ['You have not', 113, '!has:Carved Darkwood Armband']));
def(275, ch('A great crystal among writhing snakes.', ['Try to destroy the crystal', 203], ['Leave', 329]));
def(276, st(-2, 'the vampire’s fangs'), to(147));
def(277, item('Bolarang'), ch('Where now?', ['Head for the lagoon to the southeast', 10], ['Into the mountains to the Temple of Quezkari', 115]));
def(278, K('lizard278'));
def(279, K('r279'));
def(280, fight(foe('Giant Octopus', 9, 10), {onWound:'octo280', win:73}));
def(281, R6([[1, 1, 387], [2, 2, 145], [3, 3, 387], [4, 4, 145], [5, 5, 387], [6, 6, 145]], 'Search the wreckage: one die (odd 387, even 145)'));
def(282, to(158));
def(283, luck(378, 63, 'The rope bridge: Test your Luck'));
def(284, fight([foe('First Smuggler', 8, 7), foe('Second Smuggler', 7, 8)], {mode:'all', win:373}));
def(285, prov(4), st(4, 'Bladderwrack’s broth'), ch('Which door?', ['The far door', 191, '!v191'], ['The door to the left', 127, '!v127'], ['The door to the right', 141, '!v141'], ['The door marked ‘Captain’', 97, '!v97']));
def(286, st(-2, 'Quezkari’s talons'), to(177));
def(287, flag('night'), ch('Night has fallen. Where will you look first?', ['Mandrake’s Lane (Madame Galbo)', 100, 'galbo'], ['The docks', 67], ['The ruined lighthouse', 146], ['The sewers', 355], ['The taverns and inns', 150], ['The cemetery', 83], ['The Temple Quarter', 181]));
def(288, ch('‘My memory’s not what it was.’', ['Prompt it with 2 Gold Pieces', 156, 'gold>=2'], ['Leave', 334]));
def(289, lk(1, 'the rats pass'), ch('Two doors and a staircase.', ['Open the left-hand door', 353], ['Open the right-hand door', 202], ['Go down the staircase', 26]));
def(290, fn('d3st', {dice:4, y:[to(142)], n:[to(194)], q:'Lift the Giant Cowrie’s shell: four dice against your Stamina'}));
def(291, ch('A puzzle carved on the stone door.', ['Solve the puzzle', 372], ['Follow the corridor the other way', 329]));
def(292, K('anti292'), ch('Where now?', ['Continue east', [note2(164), to(192)]], ['Head southeast', 397], ['Go south', 68]));
def(293, st(-1, 'broken glass'), item('Map of Bone Island'), flag('south460'), luck(233, 253, 'Did anyone hear? Test your Luck'));
def(294, ch('Calabrius’s Calculator: 2 Gold Pieces to win 10.', ['Accept the challenge', 364, 'gold>=2'], ['The Arrow of Providence', 81], ['The Amazing Armarno', 9], ['Leave the Gambling Pits', 207]));
def(295, K('doubles295'));
def(296, prov(3), flag('crossbones'), lk(1, 'a valuable clue'), ch('The Wreckers’ den.', ['Open the trapdoor', 338], ['Return to the cliff to explore the cave', 391], ['Leave Mallan’s Point', 309]));
def(297, st(6, 'two days’ rest'), sk(1, 'two days’ rest'), to(168));
def(298, fight(foe('Mirel the Red', 11, 10), {win:214}));
def(299, ch('Feverish and shaking: malaria.', ['You have a Poison Antidote', 180, 'antidote'], ['You have not', 367, '!antidote']));
def(300, K('half300'), ch('A beach on Bone Island.', ['Climb a tree and survey the area', 325, '!v325'], ['Search the wreckage', 281, '!v281'], ['Look for other survivors', 66], ['Search for food', 242, '!v242'], ['Set off into the jungle', 125]));
def(301, to(42));
def(302, to(177));
def(303, ch('The Gambling Pits.', ['The Arrow of Providence', 81], ['Calabrius’s Calculator', 294], ['The Amazing Armarno', 9], ['Leave the Gambling Pits', 207]));
def(304, luck(342, 386, 'Sneak past the fighting monsters: Test your Luck'));
def(305, item('Sword'), prov(5), gold(10), luck(199, 252, 'Test your Luck'));
def(306, fight(foe('Treasure Golem', 9, 10), {skMod:1, win:251}));
def(307, st(-3, 'the sprite’s poisoned javelin'), lk(-1, 'the sprite’s curse'), K('noted'));
def(308, ch('A corridor runs left and right.', ['Left', 149], ['Right', 329]));
def(309, hrs(1), ch('Where now?', ['The docks', 67], ['The taverns and inns', 150], ['The sewers', 355], ['The cemetery', 83], ['The Temple Quarter', 181]));
def(310, ch('‘A small payment of say ten Gold Pieces…’', ['Pay Captain Snide', 163, 'gold>=10'], ['You cannot or will not', 236]));
def(311, fight([foe('Hellhog', 7, 6), foe('Devilfowl', 6, 5)], {win:151}));
def(312, luck(247, 284, 'Follow the smugglers: Test your Luck'));
def(313, st(-2, 'the dead cat’s bite'), luck(233, 253, 'Test your Luck'));
def(314, item('Broken balustrade'), ch('Nothing of value but a splintered balustrade.', ['Open the coffin', 36], ['Go back to the central arch', 392], ['Go back to the right-hand arch', 255]));
def(315, ch('‘Wouldn’t you care to make an offering to Vinar?’', ['Toss some Gold Pieces into the treasury', [{t:'num', q:'How many Gold Pieces do you offer?', k:'offer', min:1, max:99, btn:'Offer them', simAns:1}, K('offer14'), to(14)], 'gold>=1'], ['Do not', 209]));
def(316, ch('A Bottle of Rum under the clothes.', ['Take it', [item('Bottle of Rum')]], ['Leave it', []]), ch('The cabin.', ['The globe', 349, '!v349'], ['The desk', 134, '!v134'], ['The ship in a bottle', 29, '!v29'], ['Leave the cabin', 233]));
def(317, end('dead', 'You fall into the gorge and drown.'));
def(318, fight(foe('Crivens', 8, 7), {skMod:-1, postRound:'monkey318', win:377}));
def(319, item('Scorpion Talisman'), ch('Jolly Roger is dust.', ['Search his coffin', 225], ['Leave', 166]));
def(320, ch('A Giant Praying Mantis attacks a tribesman.', ['Run to his defence', 229], ['Go on your way', [K('noted')]]));
def(321, to(231));
def(322, ch('Back on the cliff-top.', ['Search the lighthouse, if you have not done so already', 296, '!v296'], ['Leave Mallan’s Point', 309]));
def(323, ch('How long has it taken you?', ['9 Hours or more', 70, 'n:hours>=9'], ['8 Hours or less', 333, 'n:hours<=8']));
def(324, fight(foe('Ramatu', 10, 9), {skMod:-1, win:7}));
def(325, fight(foe('Leech Vine', 6, 7), {skMod:-1, postRound:'fall325', win:300}));
def(326, fight([foe('First Wrecker', 7, 7), foe('Second Wrecker', 6, 7), foe('Third Wrecker', 8, 7)], {mode:'all', win:369}));
def(327, ch('Where now?', ['Southeast towards the lagoon', 10], ['Northeast into the mountains', 115]));
def(328, ch('Dregg dies. Where will you start?', ['Visit the taverns and inns', 150], ['Visit the Gambling Pits', 303], ['Equip yourself at the markets', 365], ['Find out about the Black Skull and Quezkari', 315], ['Get the help of the authorities', 103], ['Look for the pirates’ hidden base', 16]));
def(329, ch('Smouldering incense fills the corridor.', ['Breathe in deeply', 39], ['Hold your breath', 185]));
def(330, K('ape330'));
def(331, luck(104, 376, 'Strike the crystal: Test your Luck'));
def(332, ch('A fast-flowing river.', ['Wade across', 256], ['Find another way across', 347]));
def(333, ch('Tied in the rising water.', ['You have a Shark’s Teeth Bracelet: turn to the number of its teeth', [K('pz', {key:333, q:'How many teeth?'})], 'has:Shark’s Teeth Bracelet'], ['You have not', 132, '!has:Shark’s Teeth Bracelet']));
def(334, K('info334'));
def(335, fight(foe('Chameleonite', 7, 7), {win:283}));
def(336, end('dead', 'The Scarachna binds you in its web.'));
def(337, to(278));
def(338, st(-2, 'the cat'), ch('The cat escapes.', ['Descend the cliff to the cave', 391], ['Leave Mallan’s Point', 309]));
def(339, K('pan339'), fight(foe('Bladderwrack the Cook', 8, 10), {win:285}));
def(340, lk(1, 'escaping the chain'), hrs(1), to(52));
def(341, to(168));
def(342, K('noted'));
def(343, lk(1, 'killing the Pitcher-Plant'), gold(7), K('pick', {items:['Green jade monkey totem', 'Rusty cutlass']}), K('noted'));
def(344, end('dead', 'Swallowed by the Behemoth.'));
def(345, end('dead', 'Quezkari is invulnerable to your weapon.'));
def(346, gold(-2), K('arrow346'));
def(347, st(-1, 'the trek'), K('jungle192'));
def(348, prov(-1), ch('It holds out its hand again.', ['Give it an item', 122, 'items'], ['Attack it', 307], ['Ignore it and go on', 384]));
def(349, gold(24), item('Diamond necklace'), ch('The cabin.', ['Leave the cabin', 233], ['The chest', 316, '!v316'], ['The desk', 134, '!v134'], ['The ship in a bottle', 29, '!v29']));
def(350, ch('Back on the cliff-top.', ['Search the lighthouse, if you have not done so already', 296, '!v296'], ['Leave Mallan’s Point', 309]));
def(351, K('shop351'), ch('When you have finished here:', ['Look around the Bazaar', 42], ['Leave the markets', 111]));
def(352, luck(232, 128, 'A ball of burning pitch: Test your Luck'));
def(353, fight(foe('Chiller', 8, 7), {skMod:-1, onRound:'chill353', win:389}));
def(354, fight(foe('Tentacles', 7, 4), {loseRow:2, loseRowTo:161, win:280}));
def(355, hrs(1), fight(foe('Gunk', 8, 9), {skMod:-1, win:3}));
def(356, drop('Skeleton Artefact'), to(147));
def(357, fight([foe('First Pirate', 6, 3), foe('Second Pirate', 6, 7)], {mode:'all', win:[ch('The Half-Ogre steps forward.', ['Face him', 187], ['Try to escape', 6])]}));
def(358, ch('‘Balinac wants food.’', ['Offer Balinac something', 183], ['Attack the creature', 95], ['Flee into the jungle', 125]));
def(359, fight([foe('First Zombie Pirate', 6, 6, {zombie:1}), foe('Second Zombie Pirate', 5, 7, {zombie:1}), foe('Third Zombie Pirate', 7, 6, {zombie:1})], {win:[note2(397), to(192)]}));
def(360, ch('‘Give old Scrimshaw a present.’', ['Give him an item', [{t:'lose', n:1, q:'Give Scrimshaw a present'}, to(41)], 'items'], ['You cannot or will not', 130]));
def(361, ch('What will you use against Quezkari?', ['A Blue Gem: turn to the number of its sides', [K('pz', {key:361, q:'How many sides?'})], 'has:Blue Gem'], ['A Skeleton Artefact', 136, 'has:Skeleton Artefact'], ['A Witchdoctor’s Wand', 106, 'has:Witchdoctor’s wand'], ['A Monkey Totem', 286, 'has:Green jade monkey totem'], ['A Scorpion Talisman', 302, 'has:Scorpion Talisman'], ['Your weapon', 177]));
def(362, lk(-1, 'terror'), sk(-1, 'terror'), to(4));
def(363, ch('An archway into a passage.', ['Go right', 57], ['Go left', 91]));
def(364, gold(-2), ch('“1 9 25 57 –”: what comes next?', ['You know: turn to that paragraph', [K('pz', {key:364, q:'The next number'})]], ['You cannot solve it', [ch('Where now?', ['The Arrow of Providence', 81], ['The Amazing Armarno', 9], ['Leave the Gambling Pits', 207])]]));
def(365, ch('The markets of the Merchant Quarter.', ['Look for practical equipment', 351], ['Visit the Bazaar', 42]));
def(366, K('pick', {items:['Crocodile Amulet', 'Skeleton Artefact', 'Witchdoctor’s wand']}), ch('Malu’s den.', ['Open the far door', 191], ['Open the door to the right', 141, '!v141'], ['Open the door marked ‘Captain’', 97, '!v97'], ['Descend the staircase', 211, '!v211']));
def(367, end('dead', 'The malaria kills you.'));
def(368, prov(1), cw('Sitnam'), K('noted'));
def(369, cw('Enutrof'), gold(5), item('Skeleton Key'), ch('A cave at the foot of the cliff.', ['Climb down to the cave', 391], ['Investigate the lighthouse further', 296], ['Leave Mallan’s Point', 309]));
def(370, luck(341, 60, 'Test your Luck'));
def(371, fight([foe('Jango', 7, 6), foe('Keelhaul Jack', 8, 7), foe('Sima the Monkey Man', 7, 7)], {win:[gold(8), item('Small bottle of rum'), K('sword371'), K('noted')]}));
def(372, ch('The carved puzzle on the door.', ['You can work out the hidden number: turn to it', [K('pz', {key:372, q:'The hidden number'})]], ['You cannot', 329]));
def(373, gold(4), hrs(1), to(52));
def(374, to(42));
def(375, to(182));
def(376, {t:'stD', d:'1d6+2', q:'Flying shards: one die and 2', why:'the exploding crystal'}, cw('Dehsams'), to(329));
def(377, gold(6), item('Crab Doubloon'), ch('Crivens’ Throwing Dagger.', ['Take it', [item('Throwing Dagger')]], ['Leave it', []]), ch('You leave the markets.', ['You have the word ‘Dnalsi’', 17, 'wDnalsi'], ['You have not', 334, '!wDnalsi']));
def(378, ch('Three archways.', ['The left-hand archway', 216], ['The central archway', 392], ['The right-hand archway', 255]));
def(379, lk(1, 'killing the Octopus'), to(350));
def(380, st(-4, 'the Scarachna’s sting'), to(144));
def(381, ch('Scrimshaw talks.', ['Ask about Blackscar’s treasure', 360], ['Leave and explore the hills alone', 65]));
def(382, gold(-4), ch('‘I can help you in one of three ways.’', ['Look into your future', 11], ['Heal your wounds', 179], ['Prepare a compound', 261]));
def(383, end('dead', 'Digested by the Pitcher-Plant.'));
def(384, K('sprite384'), K('noted'));
def(385, SK(144, 84, 'The spider-scorpion spits silk: Test your Skill'));
def(386, st(-4, 'the monsters’ blows'), K('noted'));
def(387, st(-2, 'an eel'), to(300));
def(388, {t:'restore', a:['st', 'sk']}, lk(2, 'the pearl'), ch('The pearl’s blessing.', ['Take the fetish too', 210, '!has:Fetish'], ['Leave the temple', 188]));
def(389, ch('The Chiller dissolves.', ['Leave the cabin', 4], ['Explore the room', 362]));
def(390, ch('The Sea Maiden.', ['Board her', 238], ['Leave her', 153]));
def(391, SK([fn('skR', {q:'Second test', y:[fn('skR', {q:'Third test', y:[to(219)], n:[to(114)]})], n:[to(114)]})], [to(114)], 'Climb down: Test your Skill three times'));
def(392, fight([foe('First Zombie Pygmy', 6, 5, {zombie:1}), foe('Second Zombie Pygmy', 5, 5, {zombie:1}), foe('Third Zombie Pygmy', 6, 4, {zombie:1})], {mode:'all', front:2, postRound:'dart392', win:20}));
def(393, gold(-2), ch('‘Search out the beacon and the woman of the taboo path.’', ['Consult the blind seer (2 Gold Pieces)', [gold(-2), to(167)], 'gold>=2'], ['Consult the mute fortune-teller (2 Gold Pieces)', [gold(-2), to(98)], 'gold>=2'], ['Leave the Temple Quarter', [hrs(1), to(334)]]));
def(394, to(142));
def(395, cw('Nediam'), lk(1, 'lifting the curse'), to(153));
def(396, to(158));
def(397, ch('A village of mud huts.', ['Enter the village', 274], ['Give it a wide berth and camp in the jungle', 164]));
def(398, lk(1, 'Cinnabar is dead'), ch('Quezkari manifests!', ['Use something against it', 361], ['Attack it with your weapon', 177]));
def(399, to(42));
def(400, end('win', 'Quezkari burns, Cinnabar is dust, and the Pirates of the Black Skull are broken.'));
const PG0 = 104, PGN = 115;
const PG = [0, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 7, 7, 8, 8, 8, 8, 9, 9, 9, 9, 10, 10, 10, 11, 11, 12, 12, 13, 13, 13, 14, 14, 14, 14, 14, 14, 15, 15, 15, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 17, 18, 18, 19, 19, 19, 19, 19, 19, 20, 20, 20, 20, 20, 21, 21, 22, 22, 22, 22, 23, 23, 23, 23, 23, 24, 24, 25, 25, 25, 25, 25, 25, 26, 26, 26, 27, 27, 27, 28, 28, 28, 28, 28, 28, 28, 29, 29, 29, 30, 30, 30, 30, 30, 30, 31, 31, 31, 31, 32, 32, 32, 32, 33, 33, 33, 33, 33, 34, 34, 34, 34, 34, 35, 35, 36, 36, 36, 37, 37, 37, 37, 37, 38, 38, 38, 38, 38, 39, 39, 40, 40, 40, 40, 40, 40, 41, 41, 42, 42, 42, 42, 42, 43, 43, 44, 44, 44, 44, 44, 44, 45, 45, 45, 45, 45, 45, 46, 46, 46, 47, 47, 47, 47, 47, 48, 48, 48, 48, 49, 49, 49, 50, 50, 51, 51, 51, 51, 51, 52, 52, 52, 52, 52, 52, 53, 53, 53, 53, 53, 53, 54, 54, 55, 55, 55, 55, 55, 55, 56, 56, 56, 56, 56, 56, 57, 57, 58, 58, 58, 58, 59, 59, 59, 59, 60, 60, 60, 60, 60, 60, 60, 61, 62, 62, 62, 62, 62, 62, 63, 63, 63, 63, 64, 64, 64, 64, 65, 65, 66, 66, 66, 66, 66, 66, 67, 67, 67, 67, 68, 68, 68, 68, 68, 69, 69, 69, 69, 70, 70, 70, 70, 71, 71, 71, 71, 71, 72, 72, 73, 73, 73, 74, 74, 74, 74, 75, 75, 75, 75, 75, 76, 76, 77, 77, 77, 77, 78, 78, 78, 78, 79, 79, 79, 79, 80, 80, 80, 80, 80, 81, 81, 81, 81, 82, 82, 83, 83, 83, 84, 84, 85, 85, 85, 85, 85, 85, 85, 86, 86, 86, 86, 87, 87, 87, 87, 87, 88, 89, 89, 89, 89, 90, 90, 90, 91, 91, 91, 91, 91, 92, 92, 92, 92, 92, 93, 93, 93, 94, 94, 94, 94, 94, 95, 95, 95, 95, 95, 96, 96, 96, 97, 97, 97, 97, 97, 97, 97, 98, 98, 98, 99, 99, 99, 100, 100];
const PE = {"7": 3, "11": 4, "24": 7, "30": 9, "34": 10, "39": 12, "41": 13, "50": 15, "53": 16, "58": 17, "65": 18, "67": 19, "73": 20, "78": 21, "80": 22, "89": 24, "97": 26, "100": 27, "110": 29, "113": 30, "119": 31, "123": 32, "127": 33, "137": 35, "152": 39, "160": 41, "167": 43, "169": 44, "175": 45, "181": 46, "184": 47, "193": 49, "196": 50, "198": 51, "209": 53, "215": 54, "229": 57, "235": 59, "246": 61, "257": 64, "261": 65, "278": 69, "282": 70, "291": 72, "300": 75, "305": 76, "315": 79, "319": 80, "324": 81, "328": 82, "330": 83, "333": 84, "342": 86, "346": 87, "351": 88, "356": 90, "359": 91, "364": 92, "369": 93, "372": 94, "382": 96, "385": 97, "392": 98, "395": 99, "398": 100};
const RULINGS = [
  ['Sewer Snake (193)', 'This scan cuts off the Sewer Snake’s STAMINA at the page edge. The guide uses STAMINA 7, its score in the Fighting Fantasy bestiary, with the SKILL 6 the book shows.'],
  ['Your equipment', 'You start with a sword, a lantern and tinderbox, a backpack, and Gold Pieces equal to two dice plus 12 (less 1 for the ale you drank). You have no Provisions at first: you may eat a meal (4 Stamina) at any time except in a fight, offered among your choices once you have some.'],
  ['Time', 'The guide keeps the Time Elapsed box: each time the book says to add Hours, they are added, and where the book asks how long you have taken, the guide checks it.'],
  ['Words and numbers', 'The guide notes each word you are told to write down, and the number you are told to note before you go into the jungle; where the book sends you back to that number, the guide offers it.'],
  ['Hidden numbers', 'Where the book asks you to work out a number (a password, a name, a puzzle) and turn to it, the guide asks you to type it once you have what it needs.'],
  ['Spells and gear', 'A spell you learn, and the Bazaar’s and the markets’ items, are offered where they apply: before a fight, in it, or among your choices.']
];
const UNDEAD = /Zombie|Velyarde|Chiller|Jolly Roger|Bloodthirsty Bat|Spirit-Beast|Quezkari|Golem/;
const WEAPONS = ['Sword', 'Cutlass', 'Rusty cutlass', 'Blade Leaf', 'Pirate’s sword'];
const PZA = {177:96, 247:129, 257:90, 333:38, 361:8, 364:121, 372:275};
const PZF = {177:345, 247:269, 257:null, 333:132, 361:177, 364:223, 372:329};
const NOTED = ['385', '397', '164'];
const JUNGLE = {2:53, 3:371, 4:320, 5:2, 6:245, 7:332, 8:37, 9:85, 10:198};
const BOARD = [['Lose 3 points', -3], ['3 points', 3], ['No score', 0], ['2 points', 2], ['Miss a spin', 'miss'], ['Lose 5 points', -5], ['5 points', 5], ['1 point', 1], ['Miss a spin', 'miss'], ['4 points', 4], ['Lose all points', 'zero'], ['Double your score', 'dbl']];
const SHOP42 = [['Ivory Lion Charm', 7, 301], ['Shark’s Teeth Bracelet', 5, 170], ['Magical Compass', 9, 59], ['Potion of Giant-Strength', 8, 374], ['Lock of Elvin’s Hair', 6, 165], ['Carved Darkwood Armband', 4, 399]];
const SHOP351 = [['Rope', 1], ['Cutlass', 8], ['Throwing Dagger', 3], ['Chainmail Coat', 6], ['Flask of Grog', 3], ['Poison Antidote', 4], ['Gas-Globes', 6]];
const fnx = {
  pick(c, s){ const L = (s.items || []).filter(n => !hasI(c, n)); if(!L.length) return []; return [ch('Which of these do you take?', ...L.map(n => [`Take the ${n.charAt(0).toLowerCase() + n.slice(1)}`, [item(n), fn('pick', {items:L.filter(x => x !== n)})]]), ['Take nothing more', []])]; },
  lkT(c, s, h){ const r = h.roll(2), m = hasI(c, 'Lock of Elvin’s Hair') ? -1 : 0, t = r[0] + r[1] + m, ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, m, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1); h.say(c, `Test your Luck: ${t}${m ? ' (the Lock of Elvin’s Hair takes 1)' : ''}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? A(s.y) : A(s.n); },
  skT(c, s, h){ const F = F0(c); if(F.trueskill){ delete F.trueskill; h.say(c, 'Trueskill: you pass without rolling.'); return A(s.y); } return [fn('skR', s)]; },
  skR(c, s, h){ const F = F0(c); if(F.trueskill){ delete F.trueskill; h.say(c, 'Trueskill: you pass without rolling.'); return A(s.y); } const mod = num(s.mod) + (hasI(c, 'Chainmail Coat') ? 1 : 0), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure'); h.say(c, `${t} against your Skill of ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? A(s.y) : A(s.n); },
  d2st(c, s, h){ const r = h.roll(2), t = r[0] + r[1] + num(s.add), ok = t <= num(c.st); h.rec(s.q, r, 6, num(s.add), ok ? 'Strong enough' : 'Too much'); h.say(c, `${t} against your Stamina of ${num(c.st)}.`); return ok ? A(s.y) : A(s.n); },
  d3st(c, s, h){ const n = s.dice || 3, r = h.roll(n), t = r.reduce((a, b) => a + b, 0) + num(s.add), ok = s.eqY ? t < num(c.st) || t === num(c.st) : t <= num(c.st); h.rec(s.q, r, 6, num(s.add), ok ? 'Strong enough' : 'Too much'); h.say(c, `${t} against your Stamina of ${num(c.st)}.`); return ok ? A(s.y) : A(s.n); },
  lion248(c){ return [fn('d3st', {dice:hasI(c, 'Ivory Lion Charm') ? 2 : 3, y:[to(82)], n:[to(62)], q:hasI(c, 'Ivory Lion Charm') ? 'The phantasms: two dice (the Ivory Lion Charm) against your Stamina' : 'The phantasms: three dice against your Stamina'})]; },
  noted(c, s, h){ const n = num(F0(c).note); if(!n){ h.say(c, 'You have no number noted.'); return [end('dead', 'You have lost your way.')]; } return [to(n)]; },
  /* words and choices */
  words83(c){ const F = F0(c), n = ['wEtarip', 'wRohcna', 'wYeknod', 'wDesruc'].filter(k => F[k]).length; return [ch(`Words of the list you have: ${n}.`, ['None', 119, () => n === 0], ['One or two', 40, () => n >= 1 && n <= 2], ['Three or four', 27, () => n >= 3])]; },
  info334(c){ const F = F0(c); return [ch('Where will you look for information?', ['The taverns and inns', 150, '!v150'], ['The Gambling Pits', 303, '!v303'], ['The markets', 365, '!v365'], ['The Temple Quarter', 315, '!v315'], ['Governor Montargo', 103, '!v103'], ['Look for the pirates’ secret base', 51])]; },
  offer14(c, s, h){ const n = Math.max(1, Math.min(num(c.gold), num(F0(c).offer))); c.gold = num(c.gold) - n; h.say(c, `You offer ${n} Gold Piece${n > 1 ? 's' : ''}. Gold ${c.gold}.`); return []; },
  bribe61(c, s, h){ const n = Math.min(num(c.gold), num(F0(c).bribe)); if(n < 5){ h.say(c, `You offer ${n} Gold Piece${n === 1 ? '' : 's'}.`); return [to(22)]; } c.gold = num(c.gold) - n; h.say(c, `You give the guard ${n} Gold Pieces. Gold ${c.gold}.`); return [to(195)]; },
  pz(c, s){ const a = PZA[s.key]; return [{t:'num', q:s.q, k:'pzv', min:1, max:400, btn:'Turn to it', simAns:a}, fT('pz2', s, [String(a)].concat(PZF[s.key] ? [String(PZF[s.key])] : []))]; },
  pz2(c, s, h){ const v = num(F0(c).pzv), a = PZA[s.key]; if(v === a) return [to(a)]; h.say(c, `Paragraph ${v} makes no sense here.`); const f = PZF[s.key]; return f ? [to(f)] : [end('dead', 'You have no idea where the Virago was headed, and Cinnabar escapes you.')]; },
  bone177(c){ const F = F0(c), bone = F.useBone && hasI(c, 'Nightdeath'); return [ch('What weapon are you using?', ['The bone sword, and you know how to awaken it: turn to its name as a number (A = 1 … Z = 26)', [fT('pz', {key:177, q:'The name as a number'}, ['96', '345'])], () => bone && (F.v23 || F.v277)], ['Your weapon cannot be awakened', 345])]; },
  pass247(c){ const F = F0(c); return [ch('‘Paasswoord…’', ['Say a password (as a number, A = 1 … Z = 26)', [fT('pz', {key:247, q:'The password as a number'}, ['129', '269'])], () => !!(F.crossbones || hasI(c, 'Parchment: ‘Leviathan’'))], ['You know no password', 269])]; },
  coord257(c){ const F = F0(c); return [ch('‘Do you know where the Virago was headed?’', ['Subtract the easterly distance from the southerly and turn to it', [fT('pz', {key:257, q:'Southerly minus easterly'}, ['90'])], () => !!(F.south460 && F.v156)], ['You have no idea', [end('dead', 'There is nothing you can do to follow Cinnabar: you have failed in your quest.')]])]; },
  /* the jungle encounters */
  jungle192(c, s, h){ const F = F0(c), seen = F.jseen || (F.jseen = {}); for(let i = 0; i < 30; i++){ const r = h.roll(2), t = r[0] + r[1]; h.rec('A jungle encounter: two dice', r, 6, 0); if(t >= 11){ h.say(c, `${t}: no encounter.`); return [fT('noted', {}, NOTED)]; } const n = JUNGLE[t]; if(!seen[n]){ seen[n] = 1; h.say(c, `${t}: an encounter.`); return [to(n)]; } h.say(c, `${t}: already met; you roll again.`); } return [fT('noted', {}, NOTED)]; },
  r279(c, s, h){ const r = h.roll(1); h.rec('The way through the marsh: one die', r, 6, 0); if(r[0] <= 4) return [flag('note', 397), to(192)]; return [to(359)]; },
  doubles295(c, s, h){ const i = num(s.i) || 1, r = h.roll(2); h.rec(`The crumbling path: roll ${i} of 4`, r, 6, 0, r[0] === r[1] ? 'A double' : ''); if(r[0] === r[1]) return [to(272)]; if(i < 4) return [Object.assign(fn('doubles295', {i:i + 1}), {to2:['272', '363']})]; return [to(363)]; },
  slope114(c, s, h){ const r = h.roll(1); h.rec('The slope: one die', r, 6, 0); h.chg(c, 'st', -r[0], {why:'cuts and bruises'}); if(r[0] === 6) h.chg(c, 'sk', -1, {why:'the fall'}); if(num(c.st) <= 0) return [end('dead', 'The fall kills you.')]; return []; },
  pan339(c, s, h){ const r = h.roll(1); h.rec('Scalding water: one die and 1', r, 6, 1); h.chg(c, 'st', -(r[0] + 1), {why:'scalding water'}); if(r[0] === 6) h.chg(c, 'sk', -1, {why:'scalding water'}); if(num(c.st) <= 0) return [end('dead', 'The scalding water kills you.')]; return []; },
  half300(c, s, h){ const n = Math.floor(num(c.st) / 2); h.chg(c, 'st', -n, {why:'the shipwreck'}); return []; },
  sprite384(c, s, h){ if(num(c.prov) > 0){ c.prov--; h.say(c, 'The sprite steals a meal.'); } return inv(c).length ? [{t:'lose', n:1, q:'The sprite steals one of your items'}] : []; },
  antidote180(c, s, h){ const F = F0(c); F.antidote = Math.max(0, num(F.antidote) - 1); h.say(c, `Poison Antidote: ${F.antidote} tot${F.antidote === 1 ? '' : 's'} left.`); return []; },
  anti235(c, s, h){ const F = F0(c), v = num(F._venom); delete F._venom; if(v > 0 && num(F.antidote) > 0) return [ch(`The tails’ venom cost you ${v} Stamina.`, ['Drink a tot of Poison Antidote (recover half)', [fn('antiTot', {n:Math.floor(v / 2)})]], ['Do not', []])]; return []; },
  anti292(c, s, h){ return fnx.anti235(c, s, h); },
  antiTot(c, s, h){ const F = F0(c); F.antidote = Math.max(0, num(F.antidote) - 1); h.chg(c, 'st', num(s.n), {why:'the Poison Antidote'}); return []; },
  fortune178(c, s, h){ c.lkI = num(c.lkI) + 1; c.lk = c.lkI; h.say(c, `The Infusion of Fate: Initial Luck ${c.lkI}, Luck ${c.lk}.`); return []; },
  nosword258(c, s, h){ c.sorW = null; h.say(c, 'Without your sword: −3 to your Attack Strength until you find another weapon.'); return []; },
  sword371(c){ return c.sorW ? [] : [ch('You have lost your sword.', ['Take one of the pirates’ swords', [item('Pirate’s sword'), fn('wield', {n:'Pirate’s sword'})]], ['Do not', []])]; },
  wield(c, s, h){ c.sorW = {n:s.n, atk:0, dmg:2, sword:true, edge:true}; h.say(c, `You fight with the ${s.n.toLowerCase()} now.`); return []; },
  bone251(c, s, h){ F0(c).useBone = 1; h.say(c, 'You fight with the bone sword: +1 Attack Strength against Undead, spirits and magical creatures.'); return []; },
  spell5(c){ return [ch('Learn one spell.', ...[['Fortune’s Favour', 'fortune'], ['Trueskill', 'trueskill'], ['Voodoo Vexer', 'vexer'], ['Insect Repellent', 'insect']].map(([n, k]) => [`Learn ${n}`, [flag('sp_' + k)], () => !['fortune', 'trueskill', 'vexer', 'insect'].some(x => F0(c)['sp_' + x])]), ['You have learned one already', [], () => ['fortune', 'trueskill', 'vexer', 'insect'].some(x => F0(c)['sp_' + x])])]; },
  /* shops */
  shop42(c){ const L = SHOP42.filter(([n]) => !hasI(c, n)); return [ch('The Talismonger’s wares. Once you have made your purchases, turn to 200.', ...L.map(([n, p, sec]) => [`Buy the ${n} (${p} Gold Pieces): turn to ${sec}`, [gold(-p), item(n), to(sec)], 'gold>=' + p]), ['Buy nothing more: turn to 200', [to(200)]])]; },
  shop351(c){ const F = F0(c), L = SHOP351.filter(([n]) => !hasI(c, n)); return [ch('The market stalls.', ...L.map(([n, p]) => [`Buy ${n} (${p} Gold Piece${p > 1 ? 's' : ''})`, [gold(-p), item(n)].concat(n === 'Poison Antidote' ? [flag('antidote', 3)] : n === 'Gas-Globes' ? [flag('globes', 3)] : n === 'Cutlass' ? [fn('armIf', {n:'Cutlass'})] : []).concat([fn('shop351')]), 'gold>=' + p]), ['Buy a meal of Provisions (1 Gold Piece)', [gold(-1), prov(1), fn('shop351')], 'gold>=1'], ['Buy nothing more', []])]; },
  armIf(c, s, h){ if(!c.sorW) return fnx.wield(c, s, h); return []; },
  /* the games */
  arrow346(c, s, h){ const F = F0(c); F.ar = {pos:0, score:0, left:3, miss:0}; return [fn('spin346')]; },
  spin346(c, s, h){ const F = F0(c), A2 = F.ar; if(A2.miss){ A2.miss = 0; A2.left--; h.say(c, 'You miss this spin.'); } else { const r = h.roll(1), m = r[0] + 6; h.rec('Spin the arrow: one die and 6', r, 6, 6); A2.pos = (A2.pos + m) % 12; const [lab, v] = BOARD[A2.pos]; if(v === 'miss') A2.miss = 1; else if(v === 'zero') A2.score = 0; else if(v === 'dbl') A2.score *= 2; else A2.score = h.rul(c, 'r346') === 'b' ? A2.score + v : Math.max(0, A2.score + v); A2.left--; h.say(c, `The arrow stops on “${lab}”. Score ${A2.score}.`); }
    if(A2.left > 0) return [fn('spin346')]; if(A2.score >= 10){ F.arWon = 1; return [gold(10), note('You win the jackpot of 10 Gold Pieces.'), to(260)]; }
    return [ch(`Your score is ${A2.score}: no jackpot.`, ['Play again (2 Gold Pieces)', [gold(-2), fn('arrow346')], 'gold>=2'], ['Stop playing', [to(260)]])]; },
  apeLizard(c, s, h){ const F = F0(c); if(F.apeSt == null){ F.apeSt = 10; F.lizSt = 11; } const r = h.roll(4), a = r[0] + r[1] + 8, l = r[2] + r[3] + 7; h.rec('The Great Ape (first two dice) and the Terrible Lizard (last two)', r, 6, 0, `${a} to ${l}`); if(a > l) F.lizSt -= 2; else if(l > a) F.apeSt -= 2; h.say(c, `Ape ${a}, lizard ${l}: Ape Stamina ${Math.max(0, F.apeSt)}, Lizard Stamina ${Math.max(0, F.lizSt)}.`); if(F.apeSt > 0 && F.lizSt > 0) return [fn('apeLizard')]; return []; },
  winner205(c){ const F = F0(c); return F.apeSt > 0 ? [to(330)] : [to(278)]; },
  ape330(c){ const F = F0(c), n = F.apeSt > 0 && F.v205 ? F.apeSt : 10; return [fight(foe('Great Ape', 8, n), {win:[fT('noted', {}, NOTED)]})]; },
  lizard278(c){ const F = F0(c), n = F.lizSt > 0 && F.v205 ? F.lizSt : 11; return [fight(foe('Terrible Lizard', 7, n), {win:[fT('noted', {}, NOTED)]})]; },
  piranha256(c, s, h){ const r = h.roll(1); h.rec('How many Piranhas: one die and 6', r, 6, 6); return [fight(foe('Piranhas', 6, r[0] + 6), {dmg:1, win:[fT('noted', {}, NOTED)]})]; },
  rig191(c, s, h){ const F = F0(c); F.rig = num(F.rig); const P = [['First Pirate', 6], ['Second Pirate', 5], ['Third Pirate', 7]][F.rig]; const r = h.roll(4), y = r[0] + r[1] + num(c.sk), p = r[2] + r[3] + P[1]; h.rec(`Barge past the ${P[0].toLowerCase()}: your two dice, then his`, r, 6, 0, `${y} to ${p}`); if(p > y){ delete F.rig; h.say(c, `${y} to ${p}: you are captured.`); return [to(155)]; } F.rig++; h.say(c, `${y} to ${p}: you barge past.`); if(F.rig >= 3){ delete F.rig; return [to(79)]; } return [fn('rig191')]; },
  scar237(c){ const n = Math.max(1, num(F0(c)._foeSt) || 12); return [fight([foe('Scarachna', 11, n), foe('First Mask Zombie', 4, 6, {zombie:1}), foe('Second Mask Zombie', 8, 6, {zombie:1}), foe('Third Mask Zombie', 7, 5, {zombie:1})], {mode:'all', win:30})]; },
  t142(c){ return [ch('A Spirit-Beast attacks the village.', ['You are using a bone sword', 23, 'has:Nightdeath'], ['You are not', 234, '!has:Nightdeath'])]; },
  /* in fights */
  ogre6(c, st, f, r, h){ if(!r) return {label:'The club: one die (6 knocks you down)', n:1}; if(r[0] === 6){ f._kd = f.rnd + 1; h.say(c, 'Knocked off your feet: −2 next round.'); } return null; },
  bat58(c, st, f, r, h){ if(f.lostRow >= 2){ h.chg(c, 'st', -1, {why:'the bat’s fangs'}); } return null; },
  tails78(c, st, f, r, h){ return fnx.tailsX(c, st, f, r, h, 6); },
  tails162(c, st, f, r, h){ return fnx.tailsX(c, st, f, r, h, 5); },
  tailsX(c, st, f, r, h, lo){ if(!r) return {label:`Claws or tails? One die (${lo === 6 ? '6' : '5 or 6'}: the barbed tails)`, n:1}; if(f._tw){ const d = r[0]; f._tw = 0; h.chg(c, 'st', 2 - d, {why:'the barbed tails'}); F0(c)._venom = num(F0(c)._venom) + d; f._tail = d; h.say(c, `The tails sting you for ${d} in place of the claws’ 2.`); return null; } if(r[0] >= lo){ f._tw = 1; return {label:'The barbed tails: one die of Stamina', n:1}; } return null; },
  drown79(c, st, f, h){ if(f.foes[0].st > 0 && f.rnd >= num(c.sk)) return [end('dead', 'You drown before you can kill the Great White Shark.')]; },
  drown161(c, st, f, h){ if(f.foes[0].st > 0 && f.rnd > num(c.sk)) return [to(190)]; },
  bats80(c, st, f, h){ const a = f.foes.filter(x => x.st > 0).length; if(a > 1) h.chg(c, 'st', -(a - 1), {why:'the bats sucking your blood'}); },
  octo280(c, st, f, r, h){ if(f.lostRow >= 2){ const n = f.lostRow - 1; h.chg(c, 'st', -n, {why:'the Octopus’s crushing grip'}); } return null; },
  cham53(c, st, f, r, h){ const x = f.foes[0], v = f.as && f.as.them ? f.as.them[x.id] : 0; if(v >= 20){ h.chg(c, 'st', -2, {why:'the Chameleon’s tongue and bite'}); h.chg(c, 'sk', -1, {why:'the Chameleon’s bite'}); h.say(c, `An Attack Strength of ${v}: its tongue drags you into its mouth (paragraph 133).`); } return null; },
  armor131(c, st, f, r, h){ if(!r) return {label:'Your blow against the armour: one die (1–3: only 1 point)', n:1}; if(r[0] <= 3){ f.foes[0].st += 1; h.say(c, 'The armour turns your blow: 1 point only.'); } return null; },
  mace131(c, st, f, r, h){ if(!r) return {label:'The mace: one die (5–6: 3 points)', n:1}; if(r[0] >= 5) h.chg(c, 'st', -1, {why:'the heavy mace'}); return null; },
  ramatu139(c, st, f, r, h){ f._rw = num(f._rw) + 1; const n = f._rw;
    if(n === 1){ if(!r){ f._rw--; return {label:'Magical Darts: one die of Stamina', n:1}; } h.chg(c, 'st', 2 - r[0], {why:'Magical Darts'}); return null; }
    if(n === 2){ h.chg(c, 'sk', -1, {why:'Quezkari’s Curse'}); h.chg(c, 'lk', -1, {why:'Quezkari’s Curse'}); h.chg(c, 'st', -1, {why:'Quezkari’s Curse'}); return null; }
    if(n === 3){ h.chg(c, 'st', -2, {why:'Bloodfire'}); return null; }
    if(n === 4 || (n > 4 && c.sf && c.sf.rul && c.sf.rul.r139 === 'b')){ f.skB = num(f.skB) - 1; h.say(c, `The Screaming Dagger: −1 Attack Strength for the rest of the battle (−${-f.skB} in all).`); } return null; },
  scar144(c, st, f, r, h){ if(!r) return {label:'The Scarachna’s sting: one die (6: its venom)', n:1}; if(r[0] === 6){ h.chg(c, 'st', -4, {why:'the Scarachna’s venom (paragraph 380)'}); F0(c)._venom = num(F0(c)._venom) + 6; } return null; },
  scar201(c, st, f, r, h){ if(!r) return {label:'The Scarachna’s sting: one die (6: its venom)', n:1}; if(r[0] === 6){ h.chg(c, 'st', -4, {why:'the Scarachna’s venom (paragraph 112)'}); } return null; },
  scarDown(c, st, f, h){ if(f.foes[0].st > 0 && f.foes[0].st <= 7) return [to(292)]; },
  anchor5(c, st, f, r, h){ if(!r) return {label:'The anchor: one die (5–6: 3 points)', n:1}; if(r[0] >= 5) h.chg(c, 'st', -1, {why:'the anchor'}); return null; },
  parrot182(c, st, f, r, h){ if(!r) return {label:'Jezebel the parrot: one die (5–6: she pecks you)', n:1}; if(r[0] >= 5) h.chg(c, 'st', -1, {why:'Jezebel'}); return null; },
  monkey318(c, st, f, r, h){ if(!r) return {label:'The monkey: one die (even: it bites you)', n:1}; if(r[0] % 2 === 0) h.chg(c, 'st', -1, {why:'the monkey'}); return null; },
  chill353(c, st, f, h){ if(f.rnd % 2 === 0) { f.skB = num(f.skB) - 1; h.say(c, 'The cold deepens: −1 more to your Attack Strength.'); } },
  fall325(c, st, f, r, h){ const y = f.yd || []; if(!r){ if(y.length === 2 && y[0] === y[1]) return {label:'You fall out of the tree: one die of Stamina', n:1}; return null; } h.chg(c, 'st', -r[0], {why:'the fall'}); return {end:[to(300)]}; },
  dart392(c, st, f, r, h){ const third = f.foes[2]; if(!third || third.st <= 0 || f.foes[0].st <= 0 && f.foes[1].st <= 0 || f.rnd % 2) return null; if(!r) return {label:'The third pygmy’s blowpipe: two dice and its Skill of 6', n:2}; const v = r[0] + r[1] + 6, you = f.as ? f.as.you : 0; if(v > you){ h.chg(c, 'st', -2, {why:'a poison dart'}); h.say(c, `${v} to your ${you}: a dart hits you.`); } else h.say(c, `${v} to your ${you}: the dart misses.`); return null; }
};
const book0 = {id:'ff:Bloodbones', sys:'ff', title:'Bloodbones', series:'Fighting Fantasy', start:'start', S, fn:fnx, potion:false, gold0:0, prov0:0,
  rulings:[
    {k:'r346', q:'Paragraph 346: the Arrow of Providence.', why:'The book shows the board but not which way the arrow turns, nor whether a score can fall below nothing.', a:'Clockwise from Start; a score never falls below 0', b:'Clockwise from Start; a score can fall below 0'},
    {k:'r139', q:'Paragraph 139: the Screaming Dagger’s −1 to your Attack Strength “for the rest of the battle”.', why:'The book does not say whether it grows with each later wound.', a:'Once only', b:'Another −1 each time he wins a round from the fourth on'},
    {k:'r52', q:'Paragraph 52: “choosing somewhere you’ve not been yet”.', why:'Once you have been to all six places the book leaves you nowhere to go.', a:'You may search any of them again', b:'You may search any of them again'},
    {k:'r205', q:'Paragraphs 215 and 337: you help one monster to win.', why:'The book does not say how many Stamina points the winner has lost.', a:'The winner fights you at full Stamina', b:'The winner fights you at full Stamina'}],
  kit:['Lantern and tinderbox', 'Backpack'], weapon:(c) => c.sorW ? c.sorW.n : 'No weapon (−3)',
  noWeapon:() => -3,
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, ''], d2st:(c, st) => [st.q, 2, ''], d3st:(c, st) => [st.q, st.dice || 3, ''], jungle192:() => ['A jungle encounter: two dice', 2, ''], r279:() => ['The way through the marsh: one die', 1, ''], doubles295:(c, st) => [`The crumbling path: two dice, roll ${num(st.i) || 1} of 4`, 2, ''], slope114:() => ['The slope: one die', 1, ''], pan339:() => ['Scalding water: one die', 1, ''], spin346:() => ['Spin the arrow: one die', 1, ''], apeLizard:() => ['The ape and the lizard: four dice', 4, ''], piranha256:() => ['How many Piranhas: one die', 1, ''], rig191:() => ['Barge past a pirate: four dice', 4, '']},
  kitText:'Your sword, a lantern and tinderbox, and a backpack. Gold Pieces: two dice plus 12, less 1 for your ale. No Provisions.',
  startLine:'The alley beside the Jolly Roger in the Port of Crabs.',
  onRoll(c){ c.prov = 0; c.sorW = {n:'Sword', atk:0, dmg:2, sword:true, edge:true}; const d = () => 1 + Math.floor(Math.random() * 6); c.gold = d() + d() + 12 - 1; },
  test(c, t){ const F = F0(c);
    if(t === 'antidote') return num(F.antidote) > 0;
    if(t === 'all166') return ['216', '392', '255'].every(k => F['v' + k]);
    if(t === 'all52') return ['67', '146', '150', '355', '83', '181'].every(k => F['v' + k]);
    if(/^[a-zA-Z]\w*$/.test(t)) return !!F[t]; },
  fightStart(c, st, f, h){ const F = F0(c), sec = String(c.g.sec); if(st._init) return; st._init = 1; F._stStart = num(c.st);
    if(F.grogNext){ delete F.grogNext; f.skB = num(f.skB) + 1; h.say(c, 'The Grog: +1 Attack Strength in this fight.'); }
    if(F.giantNext){ delete F.giantNext; f.skB = num(f.skB) + 2; h.say(c, 'The Potion of Giant-Strength: +2 Attack Strength in this fight.'); }
    if(sec === '96' || sec === '177'){ const q = f.foes[0]; if(F.jewel){ q.sk -= 3; q.st -= 6; } if(F.skelUsed){ q.sk += 1; q.st += 3; } q.st0 = q.st; if(hasI(c, 'Wristband of White Feathers')) f.skB = num(f.skB) + 1; if(!hasI(c, 'Ivory Lion Charm')) q.dmg = 3; h.say(c, `Quezkari: Skill ${q.sk}, Stamina ${q.st}.`); }
    if(sec === '182' && F.down102){ delete F.down102; st.youPhase = {rounds:1, mod:-2}; }
    if(sec === '231' && F.down230){ delete F.down230; st.first = null; f._floor = 1; }
    if(sec === '203' && num(F.antidote) > 0){ F.antidote--; f.foes[0].dmg = 2; h.say(c, 'A tot of Poison Antidote keeps each bite to 2 points.'); }
    if(sec === '53') st.onWound = 'cham53';
    if(sec === '144') st.onRound = 'scarDown'; },
  fightWon(c, st, h){ const F = F0(c); F._lostLast = Math.max(0, num(F._stStart) - num(c.st)); },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk'){ let k = v; if(f && f._kd === f.rnd) k -= 2; if(f && f._mask) k -= 2; if(F.useBone && hasI(c, 'Nightdeath') && x && (UNDEAD.test(x.n) || x.zombie)) k += 1; return k; }
    if(kind === 'foe'){ let k = v; if(hasI(c, 'Chainmail Coat')) k -= 1; if(f && f._gas) k -= 2; return k; }
    if(kind === 'dmg' && f && f._floor){ delete f._floor; return 0; }
    return v; },
  fightActs(c, st, f){ const F = F0(c), A2 = [], x0 = f.foes.find(y => y.st > 0); if(!x0) return A2;
    if(f.rnd === 0 && !st._thr){ for(const it of ['Throwing Dagger', 'Bolarang']) if(hasI(c, it)) A2.push({label:`Throw the ${it} at ${x0.n} (Test your Skill: 2 Stamina off)`, n:2, run:(c, f, r, h) => { st._thr = 1; const t = r[0] + r[1] + (hasI(c, 'Chainmail Coat') ? 1 : 0); if(t <= num(c.sk)){ x0.st -= 2; h.say(c, `${t}: a hit. ${x0.n} −2.`); } else h.say(c, `${t}: a miss.`); return null; }}); }
    if(f.rnd === 0 && num(F.globes) > 0 && !f._gas && !UNDEAD.test(x0.n) && !x0.zombie) A2.push({label:`Smash a Gas-Globe (${F.globes} left): −2 to ${x0.n}’s Attack Strength`, noRoll:1, run:(c, f, r, h) => { F.globes--; f._gas = 1; h.say(c, 'The sense-numbing cloud envelops your foe.'); return null; }});
    const Z = f.foes.filter(y => y.st > 0 && y.zombie);
    if(Z.length && f.rnd === 0 && num(F.zdust) > 0 && !st._zd) A2.push({label:`Throw Zombie Dust (${F.zdust} uses left): one Zombie is repelled`, noRoll:1, run:(c, f, r, h) => { st._zd = 1; F.zdust--; Z[0].st = 0; h.say(c, `${Z[0].n} is repelled.`); return null; }});
    if(Z.length && F.sp_vexer && !st._vx) A2.push({label:'Cast Voodoo Vexer (−2 Stamina): one die, halved, of the Zombies are repelled', n:1, run:(c, f, r, h) => { st._vx = 1; h.chg(c, 'st', -2, {why:'casting Voodoo Vexer'}); const n = Math.floor(r[0] / 2); Z.slice(0, n).forEach(z => { z.st = 0; }); h.say(c, `${n} Zombie${n === 1 ? '' : 's'} repelled.`); return null; }});
    if(Z.length && F.masks && !f._mask && Z.some(z => /Mask/.test(z.n))) A2.push({label:'Go for their masks (−2 to your Attack Strength; a won round tears a mask off: −3 Skill to that Zombie)', noRoll:1, run:(c, f) => { f._mask = 1; st.onHit = 'unmask'; return null; }});
    if(f.foes.some(y => y.st > 0 && y.insect) && F.sp_insect && f.rnd === 0) A2.push({label:'Cast Insect Repellent (−2 Stamina): the insects keep away', noRoll:1, run:(c, f, r, h) => { h.chg(c, 'st', -2, {why:'casting Insect Repellent'}); f.foes.forEach(y => { y.st = 0; }); return null; }});
    if(st.chitin && f.last && !f.last.luck && !f.pend) A2.push({label: f.last.t === 'hit' ? 'Test your Luck on that blow: 2 off the Mantis on Lucky, none on Unlucky' : 'Test your Luck on that blow: take 1 less on Lucky, 1 more on Unlucky', n:2, run:(c, f, r, h) => { const L = f.last; L.luck = true; const t = r[0] + r[1] - (hasI(c, 'Lock of Elvin’s Hair') ? 1 : 0), ok = t <= num(c.lk); c.lk = Math.max(0, num(c.lk) - 1); const x = f.foes.find(y => y.id === L.id) || f.foes[0];
      if(L.t === 'hit'){ x.st += ok ? -1 : 1; h.say(c, ok ? `Lucky (${t}): the blow finds a gap in the chitin, 2 points in all. ${x.n} Stamina ${Math.max(0, x.st)}. Luck ${c.lk}.` : `Unlucky (${t}): the blow glances off the chitin. ${x.n} Stamina ${x.st}. Luck ${c.lk}.`); }
      else if(ok){ c.st = num(c.st) + 1; h.say(c, `Lucky (${t}): you take 1 less. Stamina ${c.st}. Luck ${c.lk}.`); } else { h.chg(c, 'st', -1, {quiet:true}); h.say(c, `Unlucky (${t}): a serious blow. Stamina ${c.st}. Luck ${c.lk}.`); } } });
    if(f._tail && num(F.lk) >= 0) A2.push({label:`Test your Luck to avoid the tails’ ${f._tail} points`, n:2, run:(c, f, r, h) => { const d = f._tail; f._tail = 0; const t = r[0] + r[1] + (hasI(c, 'Lock of Elvin’s Hair') ? -1 : 0), ok = t <= num(c.lk); c.lk = Math.max(0, num(c.lk) - 1); if(ok){ h.chg(c, 'st', d, {why:'Lucky: the tails miss'}); F._venom = Math.max(0, num(F._venom) - d); } h.say(c, `${ok ? 'Lucky' : 'Unlucky'} (${t}). Luck ${c.lk}.`); return null; }});
    return A2; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const F = F0(c), o = [], low = num(c.st) < num(c.stI);
    if(low && num(c.prov) > 0) o.push([`Eat a meal (4 Stamina; ${num(c.prov)} left)`, [prov(-1), st(4, 'a meal')]]);
    if(low && hasI(c, 'Bottle of Rum')) o.push(['Drink the Bottle of Rum (4 Stamina)', [drop('Bottle of Rum'), st(4, 'the rum')]]);
    if(low && hasI(c, 'Small bottle of rum')) o.push(['Drink the small bottle of rum (2 Stamina)', [drop('Small bottle of rum'), st(2, 'the rum')]]);
    if(hasI(c, 'Flask of Grog')) o.push(['Drink the Flask of Grog (4 Stamina, +1 in your next fight)', [drop('Flask of Grog'), st(4, 'the grog'), flag('grogNext')]]);
    if(hasI(c, 'Potion of Giant-Strength') && c.g.sec !== '69') o.push(['Drink the Potion of Giant-Strength (Stamina to Initial, +2 in your next fight)', [drop('Potion of Giant-Strength'), {t:'restore', a:['st']}, flag('giantNext')]]);
    if(hasI(c, 'Tiger Palm fronds') && num(F._lostLast) > 1) o.push([`Apply the Tiger Palm fronds (half the ${F._lostLast} Stamina lost in your last battle)`, [drop('Tiger Palm fronds'), st(Math.floor(num(F._lostLast) / 2), 'the Tiger Palm fronds')]]);
    if(F.sp_fortune && num(c.lk) < num(c.lkI) && num(c.st) > 2) o.push(['Cast Fortune’s Favour (−2 Stamina, up to 3 Luck)', [st(-2, 'casting Fortune’s Favour'), lk(3, 'Fortune’s Favour')]]);
    if(F.sp_trueskill && !F.trueskill && num(c.st) > 2) o.push(['Cast Trueskill (−2 Stamina): your next Test of Skill passes', [st(-2, 'casting Trueskill'), flag('trueskill')]]);
    if(!c.sorW){ for(const w of WEAPONS) if(hasI(c, w)){ o.push([`Fight with the ${w.toLowerCase()}`, [fn('wield', {n:w})]]); break; } }
    if(hasI(c, 'Nightdeath')) o.push([F.useBone ? 'Fight with your sword rather than the bone sword' : 'Fight with the bone sword, Nightdeath', [flag('useBone', F.useBone ? 0 : 1)]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['Time Elapsed', `${num(F.hours)} Hour${num(F.hours) === 1 ? '' : 's'}`]];
    const W = Object.keys(F).filter(k => /^w[A-Z]/.test(k) && F[k]).map(k => k.slice(1)); if(W.length) r.push(['Words', W.join(', ')]);
    if(num(F.note)) r.push(['Noted', String(F.note)]); if(num(F.antidote)) r.push(['Poison Antidote', `${F.antidote} tots`]); if(num(F.globes)) r.push(['Gas-Globes', String(F.globes)]); if(num(F.zdust)) r.push(['Zombie Dust', `${F.zdust} uses`]);
    const sp = ['fortune', 'trueskill', 'vexer', 'insect'].filter(k => F['sp_' + k]); if(sp.length) r.push(['Spell', sp.map(k => ({fortune:'Fortune’s Favour', trueskill:'Trueskill', vexer:'Voodoo Vexer', insect:'Insect Repellent'})[k]).join(', ')]);
    return r; }
};
fnx.unmask = (c, st, f, r, h) => { const x = f.foes.find(y => String(y.id) === String((f.last || {}).id)) || f.foes.find(y => y.st > 0); if(x && x.zombie && !x.unmasked){ x.unmasked = 1; x.sk -= 3; h.say(c, `You tear off ${x.n}’s mask: Skill ${x.sk}.`); } return null; };
for(const k of Object.keys(S)) S[k].s.unshift(flag('v' + k));
const T2M = {shop42:['301', '170', '59', '374', '165', '399', '200'], noted:NOTED, words83:['119', '40', '27'], info334:['150', '303', '365', '315', '103', '51'], jungle192:['53', '371', '320', '2', '245', '332', '37', '85', '198'].concat(NOTED), r279:['192', '359'], doubles295:['272', '363'], arrow346:['260'], spin346:['260'], winner205:['330', '278'], ape330:NOTED, lizard278:NOTED, piranha256:NOTED, rig191:['155', '79'], scar237:['30'], t142:['23', '234'], bone177:['96', '345'], pass247:['129', '269', '92'], coord257:['90'], lion248:['82', '62'], bribe61:['22', '195'], sword371:[], spell5:[]};
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = x.f === 'pz' ? [PZA[x.key], PZF[x.key]].filter(v => v != null).map(String) : [...(T2M[x.f] || [])];
    for(const k of ['y', 'n', 'to']){ if(k === 'n' && x.y === undefined) continue; const v = x[k]; if(typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); else if(Array.isArray(v)) v.forEach(z => { if(z && z.t === 'goto') o.push(String(z.to)); }); else if(v && v.t === 'goto') o.push(String(v.to)); }
    if(o.length) x.to2 = [...new Set(o)]; }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
window.BOOKS.ffe26 = book0;
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), to(1));
})();
