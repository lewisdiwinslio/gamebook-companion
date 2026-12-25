/* Ian Livingstone, Armies of Death (Fighting Fantasy 36, Puffin, 1988). Sections 1 to 400.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by sorg.js in Fighting Fantasy mode. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.flat(9).map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const st = (n, why) => ({t:'st', n, why}), lk = (n, why) => ({t:'lk', n, why}), sk = (n, why) => ({t:'sk', n, why});
const gold = (n, q) => ({t:'gold', n, q});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const luck = (y, n, q) => ({t:'luck', y:A(y), n:A(n), q});
const foe = (n, sk, st, o) => Object.assign({n, sk, st}, o||{});
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes: Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','lose','after','lowTo','loseRowTo','winRowTo']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); return f; };
const fn = (f, o) => Object.assign({t:'fn'}, o||{}, {f});
const end = (k, x) => ({t:'end', k, x});
const restore = a => ({t:'restore', a});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const F0 = c => (c.sf = c.sf || {});
const inv = c => c.inv || [];
const num = v => +v || 0;
const SK = (y, n, q, mod) => ({t:'skill', y:A(y), n:A(n), q, mod});
const roll = (d, tbl, q) => ({t:'roll', d, q, tbl:tbl.map(([a, b, s]) => [a, b, A(s)])});
const prov = n => ({t:'prov', n});
const pay = n => ({t:'pay', n});
const has = x => 'has:' + x;
const luckM = (y, n, mod, q) => Object.assign(luck(y, n, q), {mod});
const R6 = (tbl, q) => roll('1d6', tbl, q);
const stDieS = (why, plus) => ({t:'stD', d:'1d6' + (plus ? '+' + plus : ''), why});
const callTo = n => ({t:'call', to:String(n)}), ret = {t:'ret'};
const hasI = (c, n) => inv(c).includes(n);
const TR = (k, n, why) => fn("troops", {k, n, why});
const SKB = (e, name, w, o) => fn("skirm", Object.assign({e, name, w:A(w)}, o||{}));
def(1, ch('Captain Barnock offers passage up the River Kok to Zengis for 50 Gold Pieces.', ['Sail on the Flying Toucan', 37], ['Continue marching', 225]));
def(2, luck(396, 140));
def(3, ch('The rogue tells you to go away.', ['Do as he says and move to the vagabonds\u2019 table', 18], ['Continue talking', 152]));
def(4, fn('imps4'));
def(5, ch('The Elf offers you her ring as a token of gratitude.', ['Take the ring', 270], ['Refuse her gift and rejoin your men', 211]));
def(6, ch('Skulls skewered on spears in a clearing.', ['Walk through the clearing', 48], ['Walk around it under cover of the trees', 389]));
def(7, TR('W', -10, 'drowned'), TR('E', -10, 'drowned'), TR('D', -5, 'drowned'), TR('K', -15, 'drowned'), lk(-1, 'the losses'), to(366));
def(8, ch('Make yourself invisible!', ['You own a pet Hopper', 224, has('Hopper')], ['You do not', 108]));
def(9, to(220));
def(10, fn('numItem', {it:'Green Vase', q:'Give the green vase: turn to the number of Gold Pieces it cost', n:297}));
def(11, to(221));
def(12, SK(246, 267, 'Roll two dice: equal to or less than your Skill'));
def(13, fight(foe('Hill Troll', 9, 10), {win:142}));
def(14, gold(-10), fn('pie14'));
def(15, ch('The entrance to a small cave.', ['Look inside the cave', 87], ['March on', 181]));
def(16, ch('The fork in the river.', ['Follow the north branch', 350], ['Cross the new branch and follow the main river eastwards', 49]));
def(17, end('dead', 'Turned to stone by the Medusa\u2019s stare.'));
def(18, ch('Enk, Laz and Jip ask what you are doing in Zengis.', ['Tell them about your mission', 395], ['Say you are visiting your cousin', 35]));
def(19, ch('A tip for the girl?', ['Toss her a Gold Piece', 347, 'gold>=1'], ['Leave the gambling-hall at once', 212]));
def(20, luck(341, 263));
def(21, luck(159, 74));
def(22, fight(foe('Shapechanger', 10, 10), {win:361}));
def(23, end('dead', 'Struck by the hurled rock; your army turns and flees.'));
def(24, ch('A bone pendant with the number 8.', ['Keep the pendant', [item('Bone Pendant (8)'), to(220)]], ['Leave it', 220]));
def(25, ch('A tunnel leads away from the cavern.', ['Send the Elf down the tunnel', 198], ['Tell him to climb back up', 315]));
def(26, TR('W', 15, 'the fighters of the Black Dragon'), gold(-150), to(382));
def(27, to(319));
def(28, ch('Eleven wooden cages hang in the wood.', ['Make yourself known to the men in the cages', 182], ['Retreat quietly and rejoin your troops', 143]));
def(29, to(130));
def(30, gold(-100), TR('N', 10, 'Laas and his Northmen'), flag('laas'), ch('Laas offers you a gift.', ['Take the gift', 358], ['Refuse politely', 390]));
def(31, ch('A candle flickers down the sewer.', ['Walk down the sewer', 232], ['Climb back up the ladder', 300]));
def(32, to(280));
def(33, SK(392, 256, 'Roll two dice: equal to or less than your Skill'));
def(34, end('dead', 'The rope bridge snaps beneath you.'));
def(35, ch('Where does your cousin live?', ['Rubble Street', 92], ['That it is none of their business', 223], ['That you must be on your way', 311]));
def(36, to(180));
def(37, gold(-50), ch('A sealed barrel bobs in the river.', ['Order one of your men to haul it in', 145], ['Sail on without stopping', 346]));
def(38, ch('A signpost: Karn 5 miles.', ['Keep heading south towards Karn', 266], ['Head south-east', 331]));
def(39, fight(foe('Elite Fanatic', 10, 10), {win:254}));
def(40, TR('W', 15, 'the best fighters in town'), gold(-150), to(382));
def(41, fight(foe('Max', 11, 7), {winWounds:1, loseWounds:1, win:195, lose:385, note:'Whoever strikes the first blow decides it.'}));
def(42, fn('numItem', {it:'Brass Owl', q:'Give the brass owl: turn to the number of Gold Pieces you paid', n:206}));
def(43, to(188));
def(44, fn('numItem', {it:'Green Vase', q:'Give the green vase: turn to the number of Gold Pieces it cost', n:297}));
def(45, item('Crystal of Light'), to(130));
def(46, end('dead', 'The deadly gas from the keyhole.'));
def(47, ch('Billy the crow, for 10 Gold Pieces.', ['Buy the crow', 245, 'gold>=10'], ['Leave the shop without buying', 218]));
def(48, ch('A mound of freshly turned earth and a shovel.', ['Dig into the mound', 98], ['Keep walking', 315]));
def(49, iff(has('Beetle Amulet'), 128, 279));
def(50, to(219));
def(51, end('dead', 'The Werewolf\u2019s fever: your troops put you out of your misery.'));
def(52, ch('Where will you sit in the Black Dragon?', ['At the bar', 197], ['With a drunken rogue', 378], ['With three vagabonds', 18]));
def(53, end('dead', 'Trapped inside the tunnel by the stone teeth.'));
def(54, st(-2, 'the apples'), sk(-1, 'the apples'), fn('lose', {n:5, why:'the apples'}), lk(-1, 'your regret'), to(209));
def(55, to(114));
def(56, gold(-100), note('Laz\u2019s map: Zengis in the middle, Karn to the south, the Starstone Caves south-east, the Forest of Fiends to the east from where the River Kok splits; a black cross on the eastern edge marks Agglax. Your only hope is the Oracle in the Starstone Caves.'), to(382));
def(57, ch('Another foolish person who wishes to see the Oracle?', ['Reply Yes', 144], ['Reply No', 27]));
def(58, gold(10), to(274));
def(59, end('dead', 'Your troops flee; you are led in chains to Agglax for execution.'));
def(60, gold(100), ch('The purse of 100 Gold Pieces.', ['Make a speech and hire ten fighters for the gold', 165], ['Leave with the gold', 95]));
def(61, st(-1, 'the drink'), R6([[1, 3, 378], [4, 6, 18]], 'Roll one die: 1\u20133 the drunken rogue, 4\u20136 the vagabonds'));
def(62, iff('f:max', 153, 339));
def(63, ch('Max\u2019s boys: 200 Gold Pieces for all ten.', ['Pay Max the price she wants', 124], ['Haggle over the price', 255], ['Refuse the offer and leave', 314]));
def(64, to(52));
def(65, to(113));
def(66, fight(foe('Nandibear', 9, 11), {win:362}));
def(67, to(213));
def(68, ch('A clearing with a blood-spattered boulder.', ['Wait on the edge of the clearing with your army', 252], ['Walk through the clearing', 312]));
def(69, TR('W', -10, 'the Harpoon Flies'), lk(-1, 'the losses'), to(188));
def(70, to(323));
def(71, fight(foe('Barman', 9, 7), {winWounds:3, win:26, loseWounds:3, lose:227, note:'Whoever is first to win three Attack Rounds wins the fight.'}));
def(72, to(284));
def(73, ch('The Blog runs away into the bushes.', ['Give chase', 171], ['Call your troops back and march on', 130]));
def(74, fn('lose', {n:5, why:'the fireball'}), to(192));
def(75, ch('A group of wooden huts in the Forest of Fiends.', ['Go with ten men to the village', 238], ['March on with your army', 180]));
def(76, ch('Three tunnels carved like open mouths, with numbers on their teeth.', ['The tunnel marked 204', 204], ['The tunnel marked 273', 273], ['The tunnel marked 354', 354]));
def(77, ch('Will you save the Elf?', ['Run in to grab the sword', 154], ['Throw your backpack at the sword', 205], ['Leave the Elf and march on', 320]));
def(78, luck(253, 240));
def(79, to(301));
def(80, lk(1, 'the bluebottle\u2019s choice'), item('Gold Brooch (89)'), ch('The rogue hands you his brooch.', ['Ask the rogue his name', 3], ['Move to sit with the three vagabonds', 18]));
def(81, to(376));
def(82, to(130));
def(83, TR('W', -5, 'the Harpoon Flies'), lk(-1, 'the losses'), to(188));
def(84, ch('The Forest of Fiends grows dense.', ['Press on', 155], ['Send out a scout to find an easier way', 120]));
def(85, SKB(10, 'Centaurs', 299));
def(86, SKB(15, 'Hill Men', 340));
def(87, fight(foe('Giant Spider', 7, 8), {win:275}));
def(88, SKB(10, 'Garks', 259));
def(89, flag('voidSpell'), note('The Oracle: battle your way to Agglax along the trail of destruction east of the Forest of Fiends. Within six feet of him, hold the Crystal of Light in both hands and say \u2018Three, two, one \u2013 begone.\u2019'), to(280));
def(90, ch('The Elf offers you her ring.', ['Take the ring', 270], ['Refuse politely and rejoin your men', 211]));
def(91, fn('zero', {k:'D', why:'the Chaos Warriors'}), to(178));
def(92, fight([foe('Enk', 8, 7), foe('Laz', 7, 7), foe('Jip', 7, 8)], {win:133, note:'One at a time.'}));
def(93, ch('Another junction.', ['Go left', 235], ['Go right', 381]));
def(94, to(234));
def(95, ch('An alleyway with a pile of barrels.', ['Go down the alley to investigate', 352], ['Walk on up the street', 177]));
def(96, ch('A stone slab bridge across the chasm.', ['Send your army across the stone bridge', 138], ['March on', 310]));
def(97, end('dead', 'Consumed by the fireball.'));
def(98, ch('Flat iron beneath the earth.', ['Dig on', 184], ['Fill up the hole and leave the clearing', 315]));
def(99, ch('The bounty-hunter leaves to collect his evidence.', ['Inspect the barrels', 137, '!seen:137'], ['Walk back down the alley and turn left into the street', 177]));
def(100, fn('hilo'));
def(101, ch('Two town guards run up the street.', ['Open the pouch and risk being caught', 281], ['Run off with only the gold ring', 64]));
def(102, to(113));
def(103, end('dead', 'Torn apart by the Nandibear.'));
def(104, to(49));
def(105, end('dead', 'The dagger of the trap pierces your heart.'));
def(106, fn('lose', {n:40, why:'the battle'}), ch('Two Warriors in trouble.', ['Help the Warrior on your left', 269], ['Help the Warrior on your right', 62]));
def(107, to(209));
def(108, to(280));
def(109, luck(24, 135));
def(110, to(50));
def(111, fn('numItem', {it:'Gold Brooch', q:'Give the gold brooch: turn to the number inscribed on it', n:297}));
def(112, ch('Pets and familiars for sale.', ['A talking familiar like the crow', 47], ['A special creature', 369]));
def(113, ch('You give the order to march.', ['Cross the River Kok and march south', 262], ['March east towards the Forest of Fiends', 84]));
def(114, ch('A long, deep chasm.', ['Follow it north', 241], ['Follow it south', 327]));
def(115, ch('Cries for help from the wood.', ['See who is calling out', 28], ['Continue marching east', 295]));
def(116, to(85));
def(117, to(213));
def(118, to(178));
def(119, ch('A gold key on a string round the dead man\u2019s neck.', ['Take the key', 318], ['Leave the man and the key alone', 94]));
def(120, ch('A village of wooden huts to the south.', ['Go with ten men to the village', 238], ['March on eastwards with your army', 180]));
def(121, ch('Three skulls with keys and numbers on their foreheads.', ['Try the key marked 334', 334], ['Try the key marked 93', 93], ['Try the key marked 46', 46], ['Walk back to the junction and try the other passageway', 17]));
def(122, luck(190, 272));
def(123, ch('A gold pendant with the number 10.', ['Keep the pendant', [item('Gold Pendant (10)'), to(220)]], ['Leave it', 220]));
def(124, gold(-200), flag('max'), TR('M', 10, 'Max\u2019s Marauders'), to(314));
def(125, to(166));
def(126, luck(371, 302));
def(127, st(-2, 'the belladonna'), flag('cured'), to(323));
def(128, end('dead', 'The beetle amulet comes alive in the night.'));
def(129, end('dead', 'The Sewer Goblin\u2019s dagger exacts revenge.'));
def(130, to(114));
def(131, fn('lose', {n:5, why:'the fireball'}), to(21));
def(132, fight(foe('Calacorm', 9, 8), {win:377}));
def(133, gold(10), ch('A glass phial of green, odorless liquid.', ['Drink the green liquid', 264], ['Leave it and explore Zengis further', 382]));
def(134, fight(foe('Rock Man', 10, 6), {loseWounds:1, lose:202, win:55, note:'If you lose any Attack Round, the fight is over.'}));
def(135, to(220));
def(136, end('dead', 'The fever: your body gives in to the virus.'));
def(137, ch('A squeaky voice from the third barrel.', ['Pull back the sacking', 328], ['Walk back down the alley and turn left into the street', 177], ['Descend into the tunnel to the sewers', 31, '!seen:31']));
def(138, TR('W', -10, 'the Boulder Beast bridge'), end('dead', 'The slab rolls over: it was a Boulder Beast.'));
def(139, luck(384, 215));
def(140, end('dead', 'The Blog\u2019s poisoned dart.'));
def(141, ch('Pie-eating competition: five Gold Pieces to go in.', ['Pay the entrance fee and go in', [gold(-5), to(217)], 'gold>=5'], ['Walk on', 95]));
def(142, fight(foe('Mountain Orc', 8, 7), {win:208}));
def(143, SKB(15, 'Orcs', 242));
def(144, gold(-30), flag('thog'), note('Thog: always turn right at every junction, and if you have to choose a number you can see, don\u2019t choose one with a four in it.'), to(219));
def(145, ch('The barrel is half filled with apples.', ['Hand them round to your men', 329], ['Toss them overboard', 107]));
def(146, fight([foe('First Robber', 7, 6), foe('Second Robber', 7, 7), foe('Third Robber', 8, 6)], {win:368, note:'One at a time.'}));
def(147, to(220));
def(148, end('dead', 'Slain by the White Knight\u2019s burning blade at the Twisted Bridge.'));
def(149, to(113));
def(150, fight(foe('Axeman', 8, 8), {win:101}));
def(151, to(280));
def(152, fight(foe('Rogue', 7, 8), {win:276}));
def(153, TR('M', -1, 'Max'), unflag('max'), fight([foe('First Goblin', 5, 5), foe('Second Goblin', 5, 6)], {win:379, note:'One at a time.'}));
def(154, luck(90, 387));
def(155, fight([foe('Tree Man: first branch', 8, 8), foe('Tree Man: second branch', 8, 8)], {mode:'all', win:290, note:'Both branches attack each round; you choose which one to fight, and only defend against the other.'}));
def(156, note('The old woman: make sure you drink the Water of the Gods. Death awaits you if you don\u2019t.'), to(38));
def(157, fn('loseJewels'), lk(-1, 'the thieves'), to(382));
def(158, ch('A village of wooden huts.', ['Go with ten men to the village', 238], ['March on with your army', 180]));
def(159, to(192));
def(160, end('dead', 'Death by radiation.'));
def(161, R6([[1, 3, 231], [4, 6, 80]], 'Roll one die: 1\u20133 or 4\u20136'));
def(162, to(315));
def(163, to(78));
def(164, to(278));
def(165, SK(293, 122, 'Roll two dice: equal to or less than your Skill'));
def(166, fn('numItem', {it:'Gold Seal', q:'Give the gold seal: turn to the number inscribed on it', n:132}));
def(167, ch('A rusty iron box: DO NOT OPEN. PROPERTY OF UNMOU.', ['Open the box', 229], ['Respect the owner\u2019s wishes and march on', 399]));
def(168, luck(365, 105));
def(169, to(130));
def(170, st(-2, 'the trident'), luck(43, 375));
def(171, ch('The creature scampers up a tree.', ['Climb the tree', 2], ['Chop the tree down', 257, has('Axe')], ['Call the troops back to the path and march on', 130]));
def(172, ch('The drinks are on the barman if you can do it again.', ['Accept the challenge', 249], ['Get on with your business', 40]));
def(173, to(50));
def(174, TR('X', 5, 'the White Knights'), to(278));
def(175, ch('A gold ring lies in the gutter.', ['Pick it up', 292], ['Carry on looking for a tavern', 52]));
def(176, fight(foe('Giant Lizard', 8, 9), {rounds:3, after:196, win:196, note:'If you are still alive after three Attack Rounds, the Dwarfs come to help.'}));
def(177, ch('Max\u2019s Marauders \u2013 Swords for Hire.', ['Enter the building', 63], ['Keep walking round the corner to the left', 314]));
def(178, fn('war178'));
def(179, st(-4, 'the apples'), sk(-1, 'the apples'), fn('lose', {n:15, why:'the apples'}), lk(-2, 'your regret'), to(209));
def(180, ch('A wooden box in a stagnant pool.', ['Wade in to retrieve the box', 325], ['March on', 68]));
def(181, to(114));
def(182, TR('W', 10, 'the freed Warriors'), to(143));
def(183, ch('Obigee asks if you would like to see a drawing of the crew.', ['See the drawing', 230], ['Ask for your room key', 81]));
def(184, fn('numItem', {it:'Gold Key', q:'Open the door: turn to the number inscribed on the gold key', n:315, nq:'You have no key: leave the clearing'}));
def(185, TR('W', -5, 'the Giant Fire Ants'), to(274));
def(186, to(278));
def(187, fn('loseGoldItems'), lk(-2, 'the Leprechaun\u2019s lesson'), luck(72, 129));
def(188, ch('River Pirates bear down on you.', ['Order Captain Barnock to raise a flag of surrender', 277], ['Turn the Flying Toucan towards the north bank', 353], ['Turn about and out-run the pirate ship', 139]));
def(189, to(130));
def(190, st(-2, 'the dagger'), gold(-100), TR('W', 10, 'the ten Warriors hired in the crowd'), to(95));
def(191, TR('D', 2, 'the freed Dwarfs'), item('Gold Necklace', 'War-banner'), to(312));
def(192, ch('The River Raiders close in.', ['Order the Elves to loose their arrows', 380], ['Let the Raiders climb aboard', 258]));
def(193, end('dead', 'A spear in your side: the enemy has won.'));
def(194, SK(373, 117, 'Roll two dice: equal to or less than your Skill'));
def(195, gold(-100), flag('max'), TR('M', 10, 'Max\u2019s Marauders'), to(314));
def(196, to(15));
def(197, ch('Devil\u2019s Brew or apple juice?', ['Drink a pint of Devil\u2019s Brew', 172], ['Insist on apple juice and tell the barman to mind his manners', 71]));
def(198, lk(-1, 'the Elf\u2019s death'), TR('E', -1, 'the Elf in the hole'), ch('Avenge the Elf?', ['Be lowered down the rope yourself', 239], ['Leave the clearing', 315]));
def(199, TR('W', -5, 'the Mudgrinder'), fight(foe('Mudgrinder', 11, 12), {rounds:5, after:33, win:33, note:'After five Attack Rounds, the men come to help.'}));
def(200, luck(164, 34));
def(201, gold(-5), item('Helmet'), sk(1, 'the helmet'), ch('The bounty-hunter leaves to collect his evidence.', ['Inspect the barrels', 137, '!seen:137'], ['Walk back down the alley and turn left into the street', 177]));
def(202, sk(-1, 'cracked ribs'), st(-2, 'cracked ribs'), iff('n:tD>=1', 336, 244));
def(203, ch('Sleep on deck or ashore?', ['Sleep on deck', 12], ['Go ashore and sleep in the long grass', 337]));
def(204, to(53));
def(205, SK(5, 306, 'Roll two dice: equal to or less than your Skill'));
def(206, luck(44, 151));
def(207, st(-2, 'the fireball'), R6([[1, 1, 304], [2, 4, 344], [5, 5, 147], [6, 6, 283]], 'Roll one die for the Goblin rider\u2019s arrow'));
def(208, R6([[1, 2, 106], [3, 4, 216], [5, 6, 356]], 'Roll one die: how is your army coping?'));
def(209, luck(286, 131));
def(210, to(68));
def(211, to(115));
def(212, fight(foe('Ogre', 8, 10), {win:50}));
def(213, TR('W', -10, 'left with the Hill Men'), lk(-2, 'leaving your men'), to(49));
def(214, luck(116, 383));
def(215, end('dead', 'Chained to an oar as a galley-slave.'));
def(216, fn('lose', {n:30, why:'the battle'}), ch('Two Warriors in trouble.', ['Help the Warrior on your left', 269], ['Help the Warrior on your right', 62]));
def(217, ch('Big Belly Man will challenge anybody to a pie-eating contest.', ['Enter the competition', 14, 'gold>=10'], ['Leave', 95]));
def(218, ch('A pawnbroker\u2019s shop.', ['Enter the shop', 287], ['Walk on', 141]));
def(219, ch('A junction in the dark passage.', ['Go left', 17], ['Go right', 121]));
def(220, ch('The village of Claw, apparently deserted.', ['Call out again', 261], ['Order your Warriors to draw their swords', 86]));
def(221, ch('A box marked GIVE GENEROUSLY.', ['Put 1 Gold Piece in the box', [gold(-1), to(76)], 'gold>=1'], ['Put 10 Gold Pieces in the box', [gold(-10), to(76)], 'gold>=10'], ['Put nothing in', 76]));
def(222, ch('Pitch-black beyond the door.', ['Lower yourself down on a rope', 285], ['Lower a volunteer down', 25], ['Close the door and leave the clearing', 315]));
def(223, ch('Can you trust a vagabond?', ['Tell them about your true mission after all', 395], ['Tell them that you must be on your way', 311]));
def(224, fn('numItem', {it:'Hopper', q:'Turn to the number that triggers the Hopper\u2019s invisibility', n:303, nq:'You do not know the number'}));
def(225, luck(58, 185));
def(226, st(-2, 'the red gas'), TR('W', -5, 'the red gas'), to(134));
def(227, fn('loseJewels'), lk(-1, 'the thieves'), to(382));
def(228, luck(364, 260));
def(229, ch('A copper amulet in the shape of a beetle.', ['Place it round your neck', [item('Beetle Amulet'), to(399)]], ['Leave it', 399]));
def(230, item('Magnificent Sword'), sk(1, 'Obigee\u2019s sword'), to(376));
def(231, lk(-1, 'the lost bet'), gold(-50), ch('You lost the bet.', ['Ask the rogue his name', 3], ['Move to sit with the three vagabonds', 18]));
def(232, ch('The bounty-hunter offers a favor.', ['Ask about the Starstone Caves', 99], ['Ask him to sell you his helmet for 5 Gold Pieces', 201, 'gold>=5']));
def(233, ch('A thrashing in the bushes.', ['Investigate', 176], ['March on', 15]));
def(234, ch('A ragged man in furs waves from the north bank.', ['Sail over to investigate', 298], ['Sail on', 203]));
def(235, end('dead', 'A trapdoor drops you on to a bed of iron spikes.'));
def(236, end('dead', 'Frozen by the gas from Agglax\u2019s mouth.'));
def(237, TR('H', 15, 'the Hill Men'), to(104));
def(238, ch('A small bronze statue on a plinth.', ['Take the statue', 168], ['Go back to your army', 88]));
def(239, fight(foe('Nandibear', 9, 11), {win:362}));
def(240, st(-4, 'the scorpion\u2019s sting'), sk(-1, 'the scorpion\u2019s sting'), to(52));
def(241, ch('Five Knights guard the Twisted Bridge.', ['Hear the question', 248], ['Attack the Knights', 148]));
def(242, gold(10), to(295));
def(243, ch('The Elf offers you her ring.', ['Take the ring', 270], ['Refuse her gift politely and rejoin your men', 211]));
def(244, end('dead', 'Crushed by the Rock Man.'));
def(245, gold(-10), to(218));
def(246, luck(43, 375));
def(247, fn('numItem', {it:'Gold Ring', q:'Put the gold ring on the finger: turn to the number inscribed on it', n:189, nq:'You have no ring, or do not wish to use it'}));
def(248, ch('Which of the three star pupils of the Grand Wizard of Yore was the son of a priest from Salamonis?', ['Yaztromo', 174], ['Nicodemus', 291], ['Pen Ty Kora', 391]));
def(249, SK(61, 157, 'Roll two dice: equal to or less than your Skill'));
def(250, ch('Make yourself invisible!', ['You own a Hopper', 224, has('Hopper')], ['You do not', 108]));
def(251, ch('Nothing of interest on the Sewer Goblins.', ['Descend via the tunnel into the sewers', 31], ['Inspect the barrels', 137, '!seen:137']));
def(252, SKB(15, 'Hobgoblins', 191, {use:{W:25}}));
def(253, to(52));
def(254, ch('You must chant the rhyme to activate the crystal.', ['Chant the rhyme: turn to the number spoken in it', [{t:'num', k:'rh', q:'Turn to the number spoken in the rhyme', min:1, max:400, goto:true, simAns:321}], 'f:voidSpell'], ['You do not know it', 79]));
def(255, ch('Max will haggle with wooden swords.', ['Fight Max', 41], ['Pay the original asking price', 124, 'gold>=200']));
def(256, end('dead', 'Flattened and drowned by the Mudgrinder.'));
def(257, ch('The Blog is tied with vine.', ['Kill the Blog', 29], ['Gesture that you want treasure', 247], ['Set the Blog free', 169]));
def(258, TR('R', 10, 'the captured River Raiders'), item('Fine Shield'), sk(1, 'the fine shield'), lk(1, 'the new recruits'), to(309));
def(259, to(180));
def(260, luck(127, 51));
def(261, ch('Vine, leader of the Hill Men, challenges you to wrestle.', ['Wrestle Vine', 307], ['Order swords drawn to show you have no time for this', 86]));
def(262, ch('Half your Warriors fall sick from the poisoned water.', ['Wait for them to recover', 75], ['Head south with fifteen hand-picked Warriors who are still well', 296]));
def(263, ch('How many crew sail on board the Harem?', ['You know the answer: turn to that number', [{t:'num', k:'hm', q:'How many crew sail on the Harem? Turn to that number', min:1, max:400, goto:true, simAns:8}], 'seen:230'], ['You do not know the answer', 108]));
def(264, sk(-2, 'the Potion of Weakness'), st(-3, 'the Potion of Weakness'), lk(-1, 'the Potion of Weakness'), to(382));
def(265, iff(has('Shield'), 73, 330));
def(266, ch('The village of Karn.', ['Enter the Blue Pig tavern to find a guide', 357], ['Go to the gambling-house', 100]));
def(267, R6([[1, 3, 397], [4, 6, 170]], 'Roll one die: 1\u20133 or 4\u20136'));
def(268, ch('Another junction in the street.', ['Turn left', 338], ['Walk straight on', 102]));
def(269, iff('f:laas', 288, 23));
def(270, end('dead', 'The Trickster Hag\u2019s bite.'));
def(271, lk(1, 'the jailer\u2019s release'), to(78));
def(272, end('dead', 'Agglax\u2019s assassin\u2019s poisoned dagger.'));
def(273, ch('Another junction.', ['Go left', 372], ['Go right', 393]));
def(274, ch('A marsh ahead.', ['Walk on into the marsh', 199], ['Walk the long way round the marsh', 342]));
def(275, ch('A silver box with a shooting star etched on its lid.', ['Open the box', 398], ['Leave it and march on', 181]));
def(276, to(382));
def(277, luck(384, 215));
def(278, iff(has('Tooth of the Yeti'), 70, 374));
def(279, ch('A gold ring lies in the gutter.', ['Pick it up', 292], ['Ignore it and head for a tavern', 52]));
def(280, ch('A piece of paper on the tunnel floor.', ['Pick it up and read it', 343], ['Just walk on', 166]));
def(281, luck(163, 324));
def(282, TR('W', -5, 'the pit trap'), to(278));
def(283, R6([[1, 2, 109], [3, 5, 9], [6, 6, 326]], 'Roll one die for the six Archers\u2019 arrows'));
def(284, ch('What next?', ['Climb down into the sewer', 31, '!seen:31'], ['Walk back down the alley and turn left into the street', 177]));
def(285, ch('A tunnel leads off the empty chamber.', ['Go down the tunnel', 345], ['Climb back up the rope and leave the clearing', 315]));
def(286, to(21));
def(287, fn('shop287'));
def(288, fight(foe('Hill Troll', 9, 8), {win:379}));
def(289, to(220));
def(290, to(180));
def(291, ch('You are wrong, says the Knight.', ['Turn your army round and march south along the chasm', 327], ['Attack the Knights', 148]));
def(292, item('Gold Ring (45)'), ch('The Axeman claims the ring.', ['Give him the ring', [drop('Gold Ring (45)'), to(333)]], ['Run away down the street', 126], ['Fight the Axeman', 150]));
def(293, gold(-100), TR('W', 10, 'the ten Warriors hired in the crowd'), to(95));
def(294, to(166));
def(295, fight(foe('Fish Man', 7, 7), {win:16}));
def(296, ch('An old woman asks for a Gold Piece.', ['Give her a Gold Piece', [gold(-1), to(156)], 'gold>=1'], ['March on without stopping', 38]));
def(297, to(280));
def(298, ch('Ten Northmen will fight for 10 Gold Pieces a man.', ['Hire the Northmen', 30, 'gold>=100'], ['Refuse and sail on without them', 203]));
def(299, iff('f:thog', 36, 158));
def(300, ch('Back in the alley.', ['Inspect the barrels', 137, '!seen:137'], ['Walk back to the street and turn left', 177]));
def(301, end('dead', 'Frozen by the gas from Agglax\u2019s mouth.'));
def(302, st(-2, 'the throwing-axe'), fight(foe('Axeman', 8, 8), {skAdj:-1, win:101, note:'\u22121 Skill for this fight because of your injury.'}));
def(303, to(108));
def(304, end('dead', 'The Goblin\u2019s arrow at short range.'));
def(305, to(323));
def(306, ch('The Elf begs to be untied.', ['Untie her', 243], ['Leave her, retrieve your backpack and rejoin your men', 320]));
def(307, ch('Vine circles you.', ['Make the first move by diving at Vine\u2019s legs', 194], ['Wait and let Vine make the first move', 67]));
def(308, st(-4, 'the snake-bite'), to(162));
def(309, ch('A man lies motionless across a floating log.', ['Rescue him', 119], ['Sail on without stopping', 234]));
def(310, luck(186, 282));
def(311, to(382));
def(312, ch('A path cut through the undergrowth.', ['Continue east', 349], ['Go north along the path', 233], ['Go south along the path', 6]));
def(313, TR('W', -5, 'drowned'), TR('E', -5, 'drowned'), TR('D', -5, 'drowned'), TR('K', -10, 'drowned'), to(366));
def(314, ch('Helen\u2019s House offers rooms for 1 Gold Piece a night.', ['Spend the night at Helen\u2019s House', [gold(-1), to(368)], 'gold>=1'], ['Find somewhere else', 146]));
def(315, {t:'dice', d:'3d6', k:'darts', q:'Roll three dice: the total plus 2 is the number of troops killed by the darts'}, fn('darts315'), ch('Hidden blowpipes.', ['Chase the attackers with ten Warriors', 265], ['March on quickly', 130]));
def(316, ch('The Chaos Warriors advance.', ['Lead your Knights into battle', 359], ['Send in your Dwarfs while you wait', 91]));
def(317, fn('knights5'), st(-4, 'the gash'), fight(foe('Chaos Warrior', 10, 11), {win:351}));
def(318, item('Gold Key (222)'), to(234));
def(319, gold(-20), flag('thog'), to(180));
def(320, lk(-2, 'abandoning the Elf'), to(211));
def(321, to(400));
def(322, gold(-10), note('Laz\u2019s map: Zengis in the middle, Karn to the south, the Starstone Caves south-east, the Forest of Fiends to the east from where the River Kok splits; a black cross on the eastern edge marks Agglax.'), to(382));
def(323, iff('n:tE>=1', 4, 386));
def(324, ch('The guards arrest you.', ['Go peacefully to jail', 271], ['Resist arrest and fight the guards', 363]));
def(325, st(-8, 'malaria'), {t:'dice', d:'3d6', k:'mal', q:'Roll three dice: equal to or less than your Skill'}, fn('vsSk', {k:'mal', y:A(210), n:A(136)}));
def(326, luck(123, 289));
def(327, ch('A rope bridge across the chasm.', ['Send your army across the bridge', 200], ['Call the man back and walk on', 96]));
def(328, ch('A small man in green throws a rotten tomato.', ['Leave him alone', 284], ['Attack him', 187]));
def(329, R6([[1, 2, 179], [3, 4, 367], [5, 6, 54]], 'Roll one die: the mad Hag\u2019s apples'));
def(330, end('dead', 'The Blog\u2019s poisoned dart; a cooking-pot awaits.'));
def(331, SKB(10, 'Rat Men', 110, {use:{W:15}}));
def(332, to(377));
def(333, to(52));
def(334, end('dead', 'The deadly gas from the slot.'));
def(335, gold(-50), item('Hopper (111)'), to(218));
def(336, to(114));
def(337, R6([[1, 3, 69], [4, 6, 83]], 'Roll one die: the Harpoon Flies'));
def(338, ch('A Dwarf fights a Shapechanger in a stable.', ['Help the Dwarf', 22], ['Walk on', 149]));
def(339, end('dead', 'The crossbow bolt at short range; your army flees.'));
def(340, lk(-1, 'the wasted journey'), to(49));
def(341, ch('Who is the goddess whose statue forms part of my fountain?', ['Liriel', 32], ['Libra', 250]));
def(342, ch('A wooden hut beside the marsh.', ['Take a look inside the hut', 77], ['Keep on marching', 211]));
def(343, iff(has('Hopper'), 125, 294));
def(344, st(-2, 'the arrow'), to(220));
def(345, st(-2, 'the Nandibear\u2019s claws'), SK(66, 103, 'Roll two dice: equal to or less than your Skill'));
def(346, to(209));
def(347, gold(-1), to(50));
def(348, ch('Bet 50 Gold Pieces against the gold brooch?', ['Bet 50 Gold Pieces', 161, 'gold>=50'], ['Abandon the bet and ask the man his name', 3]));
def(349, ch('Clay dolls half buried in the earth.', ['Take one of the dolls', 226], ['Leave them and press on', 134]));
def(350, ch('A dead oak with a door in its trunk.', ['Open the door', 167], ['Keep going towards Claw', 399]));
def(351, to(178));
def(352, fight([foe('First Sewer Goblin', 6, 5), foe('Second Sewer Goblin', 6, 5)], {win:251, note:'One at a time.'}));
def(353, lk(1, 'out-witting the pirates'), to(175));
def(354, to(53));
def(355, to(213));
def(356, fn('lose', {n:20, why:'the battle'}), ch('Two Warriors in trouble.', ['Help the Warrior on your left', 269], ['Help the Warrior on your right', 62]));
def(357, ch('Where do you want to go?', ['Through the Forest of Fiends', 319, 'gold>=20'], ['To the Starstone Caves', 57]));
def(358, item('Tooth of the Yeti'), to(203));
def(359, iff('n:tX>=5', 118, 317));
def(360, R6([[1, 1, 304], [2, 4, 344], [5, 5, 147], [6, 6, 283]], 'Roll one die for the Goblin rider\u2019s arrow'));
def(361, item('Green Pill'), note('The green pill: use it at any time except during combat to restore 8 Stamina.'), item('Gold Seal (332)'), to(149));
def(362, to(315));
def(363, fight([foe('First Town Guard', 8, 7), foe('Second Town Guard', 8, 8)], {win:78, note:'One at a time.'}));
def(364, to(323));
def(365, item('Bronze Statue'), to(88));
def(366, to(279));
def(367, st(-3, 'the apples'), sk(-1, 'the apples'), fn('lose', {n:10, why:'the apples'}), lk(-1, 'your regret'), to(209));
def(368, gold(-2), ch('The man admires the painting of the Harem.', ['Butt in and ask for the key', 81], ['Be patient and listen to his story', 183]));
def(369, ch('Roob the Hopper, for 50 Gold Pieces.', ['Buy the Hopper', 335, 'gold>=50'], ['Leave the shop without buying', 218]));
def(370, ch('The Blog is bound with vine.', ['Kill the Blog', 29], ['Gesture that you want treasure', 247], ['Set the Blog free', 169]));
def(371, item('Axe'), to(52));
def(372, end('dead', 'A slab of ceiling rock crashes down on you.'));
def(373, SK(237, 355, 'Roll two dice: equal to or less than your Skill'));
def(374, fight(foe('Werewolf', 8, 9), {onRound:'wwLost', win:[fn('ww374')]}));
def(375, TR('W', -5, 'the midnight raider'), to(188));
def(376, fn('heal', {n:2}), ch('The street ends at a junction.', ['Go left', 65], ['Turn right', 268]));
def(377, ch('A junction in the tunnel.', ['Go left', 85], ['Go right', 214]));
def(378, ch('A silent man in dark-brown leather armor.', ['Ask him his name', 3], ['Move to the table with the vagabonds', 18], ['Challenge him to a bet', 348]));
def(379, ch('Another enemy steps forward.', ['Continue fighting', 193], ['Throw all your gold into the air to distract the enemy', [fn('goldAll'), to(394)]]));
def(380, to(309));
def(381, ch('A marble fountain of a young goddess, with a plaque reading Libra.', ['Drink some water from the fountain', 11], ['Walk through the cave and down the passage', 221]));
def(382, ch('Pets \u2013 normal and unnatural.', ['Enter the pet shop', 112], ['Keep on walking', 218]));
def(383, end('dead', 'The crossbow bolt in your throat.'));
def(384, R6([[1, 3, 7], [4, 6, 313]], 'Roll one die: the cost of the sinking'));
def(385, gold(-300), flag('max'), TR('M', 10, 'Max\u2019s Marauders'), to(314));
def(386, SKB(50, 'Fire Imps', 316));
def(387, ch('The sword bounces off her stomach.', ['Untie her', 243], ['Leave this strange Elf and return to your men', 320]));
def(388, st(-1, 'the foul pie'), to(95));
def(389, luck(162, 308));
def(390, gold(100), TR('N', -10, 'the Northmen leave'), unflag('laas'), drop('Tooth of the Yeti'), lk(-1, 'the insult'), to(203));
def(391, ch('You are wrong, says the Knight.', ['Turn your army round and march south along the chasm', 327], ['Attack the Knights', 148]));
def(392, to(115));
def(393, iff('seen:11', 42, 160));
def(394, fn('opts394'));
def(395, ch('The vagabonds will sell information.', ['Pay 10 Gold Pieces', [gold(-10), to(322)], 'gold>=10'], ['Pay 100 Gold Pieces', [gold(-100), to(56)], 'gold>=100']));
def(396, ch('The Blog awaits punishment.', ['Kill the Blog', 82], ['Interrogate it', 370]));
def(397, end('dead', 'Slain by a lone Fish Man\u2019s trident.'));
def(398, sk(-6, 'the Blinding Stone'), lk(-2, 'the Blinding Stone'), to(181));
def(399, R6([[1, 1, 97], [2, 5, 207], [6, 6, 360]], 'Roll one die: the Wyvern\u2019s fireball'));
def(400, end('win', 'Agglax is defeated and the Army of Death destroys itself.'));
const PG0 = 6, PGN = 114;
const PG = [0, 14, 15, 15, 15, 15, 16, 16, 16, 17, 17, 17, 17, 17, 18, 18, 18, 19, 19, 20, 20, 20, 20, 20, 20, 21, 21, 21, 22, 22, 22, 23, 23, 23, 23, 23, 24, 24, 24, 25, 25, 26, 26, 26, 26, 26, 27, 27, 27, 27, 27, 27, 28, 28, 29, 29, 29, 29, 29, 30, 30, 30, 30, 31, 31, 31, 32, 32, 32, 32, 32, 33, 33, 33, 33, 33, 34, 34, 35, 35, 35, 35, 35, 35, 36, 36, 36, 37, 37, 37, 38, 38, 38, 39, 39, 39, 39, 39, 39, 39, 40, 40, 41, 41, 41, 41, 41, 41, 42, 42, 42, 42, 43, 43, 44, 44, 44, 44, 44, 44, 44, 45, 45, 45, 46, 46, 46, 46, 46, 47, 47, 47, 47, 47, 48, 48, 48, 48, 49, 49, 49, 49, 49, 50, 50, 51, 51, 51, 51, 52, 52, 52, 52, 52, 52, 53, 54, 54, 54, 54, 54, 55, 55, 55, 55, 55, 56, 56, 57, 57, 57, 57, 57, 57, 58, 58, 58, 58, 59, 60, 60, 60, 60, 60, 61, 61, 61, 61, 62, 62, 62, 63, 63, 63, 63, 64, 64, 64, 64, 65, 65, 65, 66, 66, 66, 66, 66, 66, 66, 67, 67, 67, 67, 68, 68, 68, 68, 69, 70, 70, 70, 70, 71, 71, 71, 71, 71, 72, 72, 72, 73, 74, 74, 74, 74, 74, 75, 75, 75, 75, 75, 76, 76, 76, 77, 77, 77, 77, 78, 78, 78, 78, 79, 79, 79, 79, 80, 80, 80, 80, 80, 81, 81, 81, 81, 82, 82, 83, 83, 83, 83, 83, 84, 84, 84, 84, 84, 84, 85, 85, 86, 86, 86, 86, 86, 86, 86, 87, 87, 87, 87, 87, 88, 88, 89, 89, 89, 89, 90, 90, 90, 90, 90, 91, 91, 91, 91, 92, 92, 92, 93, 93, 93, 93, 93, 93, 94, 94, 94, 94, 95, 95, 95, 96, 96, 96, 97, 97, 97, 97, 97, 97, 98, 98, 98, 98, 98, 98, 99, 99, 99, 100, 100, 100, 100, 100, 100, 100, 101, 101, 101, 101, 102, 102, 103, 103, 103, 103, 103, 104, 104, 104, 104, 105, 105, 105, 105, 105, 106, 106, 107, 107, 107, 107, 107, 107, 108, 108, 108, 108, 108, 109, 109, 109, 109, 110, 110, 110, 110, 110, 111, 111, 111, 111, 112, 112, 113, 113, 113, 113, 114];
const PE = [0, 14, 15, 15, 15, 16, 16, 16, 16, 17, 17, 17, 17, 17, 18, 18, 19, 19, 19, 20, 20, 20, 20, 20, 20, 21, 21, 22, 22, 22, 22, 23, 23, 23, 23, 23, 24, 24, 25, 25, 26, 26, 26, 26, 26, 26, 27, 27, 27, 27, 27, 28, 28, 28, 29, 29, 29, 29, 29, 30, 30, 30, 31, 31, 31, 31, 32, 32, 32, 32, 32, 33, 33, 33, 33, 34, 34, 34, 35, 35, 35, 35, 35, 35, 36, 36, 37, 37, 37, 38, 38, 38, 38, 39, 39, 39, 39, 39, 39, 40, 40, 40, 41, 41, 41, 41, 41, 41, 42, 42, 42, 43, 43, 43, 44, 44, 44, 44, 44, 44, 45, 45, 45, 45, 46, 46, 46, 46, 46, 47, 47, 47, 47, 48, 48, 48, 48, 49, 49, 49, 49, 49, 50, 50, 51, 51, 51, 51, 51, 52, 52, 52, 52, 52, 53, 53, 54, 54, 54, 54, 54, 55, 55, 55, 55, 56, 56, 56, 57, 57, 57, 57, 57, 57, 58, 58, 58, 59, 59, 60, 60, 60, 60, 60, 61, 61, 61, 62, 62, 62, 63, 63, 63, 63, 63, 64, 64, 64, 65, 65, 65, 66, 66, 66, 66, 66, 66, 66, 67, 67, 67, 67, 68, 68, 68, 68, 69, 70, 70, 70, 70, 70, 71, 71, 71, 71, 71, 72, 72, 73, 73, 74, 74, 74, 74, 74, 75, 75, 75, 75, 76, 76, 76, 77, 77, 77, 77, 78, 78, 78, 78, 79, 79, 79, 79, 80, 80, 80, 80, 80, 80, 81, 81, 81, 82, 82, 83, 83, 83, 83, 83, 83, 84, 84, 84, 84, 84, 85, 85, 86, 86, 86, 86, 86, 86, 86, 86, 87, 87, 87, 87, 88, 88, 88, 89, 89, 89, 89, 90, 90, 90, 90, 90, 91, 91, 91, 92, 92, 92, 92, 93, 93, 93, 93, 93, 93, 94, 94, 94, 95, 95, 95, 96, 96, 96, 97, 97, 97, 97, 97, 97, 98, 98, 98, 98, 98, 98, 99, 99, 99, 99, 100, 100, 100, 100, 100, 100, 101, 101, 101, 101, 102, 102, 103, 103, 103, 103, 103, 104, 104, 104, 104, 104, 105, 105, 105, 105, 106, 106, 107, 107, 107, 107, 107, 107, 107, 108, 108, 108, 108, 109, 109, 109, 109, 110, 110, 110, 110, 110, 110, 111, 111, 111, 112, 112, 113, 113, 113, 113, 114, 115];
const RULINGS = [
  ['Your army', 'You start with 100 Warriors, 50 Dwarfs, 50 Elven Archers and 20 Knights, and 700 Gold Pieces. Everyone who joins later is counted by kind on your sheet; Max\u2019s Marauders, the Northmen, the Hill Men, the River Raiders and the White Knights each keep their own line.'],
  ['Skirmish Battles', 'The guide compares the troops you send in (all of your army unless the section names a force) with the enemy, rolls one die on the Skirmish Battle Results table for you, and repeats until one side is wiped out. If your own troops are wiped out, you perish with them.'],
  ['Losses in blocks of five', 'When battle losses fall on more than one kind of soldier, you choose which kind loses each block of five. Losses the book gives as a plain number (the war-machines at 178, the darts at 315) are taken from your Warriors first, then from your other troops.'],
  ['Losses without a kind named (54, 74, 106, 131, 179, 216, 356, 367)', 'These are taken in blocks of five, by your choice, from any of your troops.'],
  ['Knights (317, 359)', 'At 359 the guide looks for the five White Knights among your Knights; at 317 your Knights are cut down to five.'],
  ['Numbers to remember', 'Where the book asks you to turn to a number you were told (the cost of the brass owl or green vase, the number on a ring, brooch, key or seal, the Hopper\u2019s words), the guide keeps the number with the item and offers it.'],
  ['No Provisions, no potion', 'As the book says, you set out without Provisions; there is no potion either. The green pill (361) restores 8 Stamina at any time outside a fight.'],
  ['The gift box (221)', 'Nothing later depends on what you put in the box.'],
  ['The dice game (125, 100)', 'At 100 you bet up to 50 Gold Pieces once; 7 always loses.']
];
const TT = {W:'Warriors', D:'Dwarfs', E:'Elven Archers', K:'Knights', X:'White Knights', N:'Northmen', M:'Max\u2019s Marauders', H:'Hill Men', R:'River Raiders'};
const KEYS = Object.keys(TT);
const T = (c, k) => num(F0(c)['t' + k]);
const ARMY = c => KEYS.reduce((a, k) => a + T(c, k), 0);
const setT = (c, k, v) => { F0(c)['t' + k] = Math.max(0, v); };
const dz = (k, d, q) => ({t:'dice', d, k, q});
const Y = x => A(x);
const TAB = {S:[[5,'A'],[5,'E'],[5,'E'],[5,'E'],[10,'E'],[15,'E']], E:[[10,'A'],[5,'A'],[5,'A'],[5,'E'],[5,'E'],[10,'E']], I:[[15,'A'],[10,'A'],[5,'A'],[5,'A'],[5,'E'],[5,'E']]};
const numIn = x => { const m = String(x).match(/\((\d+)\)/); return m ? +m[1] : 0; };
const takeOrder = (c, n, pool) => { let left = n; const order = pool || ['W', 'D', 'E', 'K', 'M', 'N', 'H', 'R', 'X']; const lost = [];
  for(const k of order){ if(left <= 0) break; const x = Math.min(left, T(c, k)); if(x > 0){ setT(c, k, T(c, k) - x); left -= x; lost.push(`${x} ${TT[k]}`); } } return lost; };
const fnx = {
  heal(c, s, h){ const b = num(c.st); c.st = Math.min(num(c.stI), b + num(s.n)); if(c.st > b) h.say(c, `+${num(c.st) - b} Stamina.`); return []; },
  vsSk(c, s, h){ return num(F0(c)[s.k]) <= num(c.sk) ? Y(s.y) : Y(s.n); },
  troops(c, s, h){ const k = s.k, b = T(c, k); setT(c, k, b + num(s.n)); const d = T(c, k) - b; if(d) h.say(c, `${d > 0 ? '+' : '\u2212'}${Math.abs(d)} ${TT[k]}${s.why ? ' (' + s.why + ')' : ''}: ${T(c, k)} left.`); return []; },
  zero(c, s, h){ const b = T(c, s.k); if(b){ setT(c, s.k, 0); h.say(c, `All ${b} of your ${TT[s.k]} are lost (${s.why}).`); } return []; },
  knights5(c, s, h){ const k = T(c, 'K'); if(k > 5){ setT(c, 'K', 5); h.say(c, `Only five of your Knights are left standing (\u2212${k - 5}).`); } return []; },
  lose(c, s, h){ return [fn('alloc', {left:num(s.n), why:s.why})]; },
  alloc(c, s, h){ let left = num(s.left); const have = KEYS.filter(k => T(c, k) > 0); const use = s.use ? JSON.parse(s.use) : null;
    const pool = use ? have.filter(k => num(use[k]) > 0) : have;
    if(left <= 0 || !pool.length){ if(left > 0) h.say(c, 'No troops are left to lose.'); return []; }
    if(pool.length === 1){ const k = pool[0], x = Math.min(left, use ? num(use[k]) : T(c, k)); setT(c, k, T(c, k) - x); if(use){ use[k] = num(use[k]) - x; F0(c).skUse = JSON.stringify(use); } h.say(c, `\u2212${x} ${TT[k]} (${s.why}).`); return []; }
    return [ch(`Losses (${s.why}): ${left} still to take. Choose who loses the next five.`, ...pool.map(k => [`${TT[k]} (${use ? num(use[k]) : T(c, k)} left)`, [fn('alloc1', {k, left, why:s.why, use:s.use ? 1 : 0})]]))]; },
  alloc1(c, s, h){ const F = F0(c), use = s.use ? JSON.parse(F.skUse || '{}') : null; const k = s.k, avail = use ? num(use[k]) : T(c, k), x = Math.min(5, num(s.left), avail);
    setT(c, k, T(c, k) - x); if(use){ use[k] = num(use[k]) - x; F.skUse = JSON.stringify(use); } h.say(c, `\u2212${x} ${TT[k]}.`);
    return [fn('alloc', {left:num(s.left) - x, why:s.why, use:use ? F.skUse : undefined})]; },
  skirm(c, s, h){ const F = F0(c); const use = {};
    if(s.use){ for(const k in s.use) use[k] = Math.min(num(s.use[k]), T(c, k)); } else KEYS.forEach(k => { if(T(c, k)) use[k] = T(c, k); });
    F.skUse = JSON.stringify(use); F.skE = num(s.e); F.skName = s.name;
    const tot = Object.values(use).reduce((a, b) => a + b, 0);
    if(!tot) return [end('dead', 'You have no troops to fight with, and you perish.')];
    h.say(c, `Skirmish Battle: your ${tot} troops against ${s.e} ${s.name}.`); return [fn('skirmR', {w:s.w})]; },
  skirmR(c, s, h){ const F = F0(c), use = JSON.parse(F.skUse), a = Object.values(use).reduce((x, y) => x + y, 0), e = num(F.skE); const sit = a > e ? 'superior' : a === e ? 'even' : 'inferior';
    return [dz('skd', '1d6', `Skirmish Battle: your ${a} against ${e} ${F.skName} (you are ${sit}). Roll one die`), fn('skirm2', {w:s.w})]; },
  skirm2(c, s, h){ const F = F0(c), use = JSON.parse(F.skUse), a = Object.values(use).reduce((x, y) => x + y, 0), e = num(F.skE);
    const sit = a > e ? 'S' : a === e ? 'E' : 'I', [n, who] = TAB[sit][num(F.skd) - 1];
    const tail = [fn('skirm3', {w:s.w})];
    if(who === 'E'){ F.skE = Math.max(0, e - n); h.say(c, `The ${F.skName} lose ${Math.min(n, e)} (${F.skE} left).`); return tail; }
    h.say(c, `You lose ${Math.min(n, a)} troops.`); return [fn('alloc', {left:Math.min(n, a), why:'the Skirmish Battle', use:F.skUse}), ...tail]; },
  skirm3(c, s, h){ const F = F0(c), use = JSON.parse(F.skUse), a = Object.values(use).reduce((x, y) => x + y, 0);
    if(a <= 0) return [end('dead', 'Your troops are wiped out, and you perish with them.')];
    if(num(F.skE) <= 0){ h.say(c, `The ${F.skName} are wiped out.`); return Y(s.w); }
    return [fn('skirmR', {w:s.w})]; },
  imps4(c, s, h){ return [dz('imp', '2d6', `Roll two dice: the number of misses (your ${T(c, 'E')} Elves fire ${2 * T(c, 'E')} arrows)`), fn('imps4b')]; },
  imps4b(c, s, h){ const shot = Math.max(0, 2 * T(c, 'E') - num(F0(c).imp)), left = Math.max(0, 50 - shot); h.say(c, `${Math.min(50, shot)} Fire Imps are shot down; ${left} remain.`);
    return left ? [fn('skirm', {e:left, name:'Fire Imps', w:[to(316)], use:{W:30}})] : [to(316)]; },
  war178(c, s, h){ return [dz('wm1', '4d6', 'Roll four dice: troops cut down by the first salvo'), fn('war178b', {k:'wm1'}), dz('wm2', '4d6', 'Roll four dice: troops cut down by the second salvo'), fn('war178b', {k:'wm2'}), fn('war178c')]; },
  war178b(c, s, h){ const n = num(F0(c)[s.k]), lost = takeOrder(c, n); h.say(c, `The war-machines cut down ${lost.join(', ') || 'no one'}.`); return []; },
  war178c(c, s, h){ const a = ARMY(c); h.say(c, `Your army now numbers ${a}.`); return a < 100 ? [to(59)] : [to(13)]; },
  darts315(c, s, h){ const n = num(F0(c).darts) + 2, lost = takeOrder(c, n); h.say(c, `The darts kill ${lost.join(', ') || 'no one'}.`); return ARMY(c) ? [] : [end('dead', 'Your whole army falls to the darts.')]; },
  pie14(c, s, h){ return [dz('py', '1d6', 'Roll one die and add it to your Skill'), fn('pie2', {first:1})]; },
  pie2(c, s, h){ const F = F0(c); F.pieY = (s.first ? num(c.sk) : num(F.pieY)) + num(F.py); h.say(c, `Your score: ${F.pieY}.`);
    if(F.pieY >= 40) return [to(60)];
    return [dz('pb', '1d6', 'Roll one die for Big Belly Man'), fn('pie3', {first:s.first})]; },
  pie3(c, s, h){ const F = F0(c); F.pieB = (s.first ? 13 : num(F.pieB)) + num(F.pb); h.say(c, `Big Belly Man: ${F.pieB}.`);
    if(F.pieB >= 40) return [to(388)];
    return [dz('py', '1d6', 'Roll one die and add it to your score'), fn('pie2')]; },
  hilo(c, s, h){ const g = num(c.gold); const st = [1, 5, 10, 20, 50].filter(x => x <= g);
    if(!st.length) return [note('You have no gold to bet.'), to(173)];
    return [ch('How much do you bet?', ...st.map(x => [`${x} Gold Piece${x === 1 ? '' : 's'}`, [flag('hlS', x), ch('High (8\u201312) or low (2\u20136)?', ['High', [flag('hlP', 'h'), fn('hilo2')]], ['Low', [flag('hlP', 'l'), fn('hilo2')]])]]))]; },
  hilo2(c, s, h){ return [dz('hl', '2d6', 'Roll two dice'), fn('hilo3')]; },
  hilo3(c, s, h){ const F = F0(c), r = num(F.hl), x = num(F.hlS), win = (F.hlP === 'h' && r >= 8) || (F.hlP === 'l' && r <= 6);
    return win ? [gold(x), to(19)] : [gold(-x), to(173)]; },
  numItem(c, s, h){ const it = inv(c).filter(x => String(x).startsWith(s.it) && numIn(x));
    return [ch('Choose.', ...it.map(x => [`${s.q} (${numIn(x)})`, [to(numIn(x))]]), [s.nq || 'You do not have one', [to(s.n)]])]; },
  loseJewels(c, s, h){ const gone = inv(c).filter(x => /Pendant|Ring/.test(x)); c.inv = inv(c).filter(x => !gone.includes(x)); if(gone.length) h.say(c, `Stolen: ${gone.join(', ')}.`); return []; },
  loseGoldItems(c, s, h){ const gone = inv(c).filter(x => /^Gold /.test(x)); c.inv = inv(c).filter(x => !gone.includes(x)); if(gone.length) h.say(c, `The Leprechaun takes ${gone.join(', ')}.`); return []; },
  goldAll(c, s, h){ c.gold = 0; return []; },
  opts394(c, s, h){ const o = [], p = inv(c).filter(x => /Pendant/.test(x));
    if(p.length) o.push(['Use a pendant', 236]); if(hasI(c, 'Crystal of Light')) o.push(['Use the Crystal of Light', 39]); o.push(['Use your sword', 301]);
    return [ch('Agglax watches you approach from his sedan chair.', ...o)]; },
  shop287(c, s, h){ const W = [['Brass Owl (10)', 10], ['Copper Lantern', 5], ['Helmet (from Bonny\u2019s shop)', 10], ['Ivory Box', 5], ['Green Vase (20)', 20]];
    const o = W.filter(w => !hasI(c, w[0]) && num(c.gold) >= w[1]).map(w => [`Buy the ${w[0].replace(/ \(.*\)/, '')} (${w[1]} Gold Pieces)`, [gold(-w[1]), item(w[0]), fn('shop287')]]);
    return [ch('Bonny\u2019s pawnshop.', ...o, ['Leave the shop', 141])]; },
  wwLost(c, st, f, h){ F0(c).wwL = num(f.lost); },
  ww374(c, s, h){ const l = num(F0(c).wwL); delete F0(c).wwL; return l ? [to(228)] : [to(305)]; }
};
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), TR('W', 100, 'hired in Fang'), TR('D', 50, 'hired in Fang'), TR('E', 50, 'hired in Fang'), TR('K', 20, 'hired in Fang'), note('You carry a sword and shield, leather armor and a backpack, and 700 Gold Pieces in a chest on a mule. There are no Provisions and no potion.'), to(1));
const book0 = {id:'ff:36', sys:'ff', title:'Armies of Death', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice:{}, rulings:[], prov0:0, potion:false, gold0:700,
  kit:['Sword', 'Shield', 'Leather Armor', 'Backpack'],
  kitText:'A sword and shield, leather armor and a backpack; 700 Gold Pieces and an army of 100 Warriors, 50 Dwarfs, 50 Elven Archers and 20 Knights. No Provisions and no potion.',
  startLine:'You lead your army out of Fang to raise more troops and destroy Agglax the Shadow Demon and his growing Army of Death.',
  anyOpts(c){ if(c.g && c.g.fight) return []; const o = []; if(hasI(c, 'Green Pill')) o.push(['Take the green pill (+8 Stamina)', [drop('Green Pill'), fn('heal', {n:8})]]); return o; },
  test(c, t){},
  fightAdj(c, st, kind, x, v, f){ if(kind === 'sk' && st && st.skAdj) return v + num(st.skAdj); return v; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const r = [['Army', String(ARMY(c))]]; KEYS.forEach(k => { if(T(c, k)) r.push([TT[k], String(T(c, k))]); }); return r; }
};
window.BOOKS.ff36 = book0;
})();
