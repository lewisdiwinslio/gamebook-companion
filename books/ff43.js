/* Dave Morris and Jamie Thomson, The Keep of the Lich-Lord (Fighting Fantasy 43, Puffin, 1990). Sections 1 to 400.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by sorg.js in Fighting Fantasy mode. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.flat(9).map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const st = (n, why) => ({t:'st', n, why}), lk = (n, why) => ({t:'lk', n, why}), sk = (n, why, o) => Object.assign({t:'sk', n, why}, o||{});
const gold = (n, q) => ({t:'gold', n, q});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const luck = (y, n, q) => ({t:'luck', y:A(y), n:A(n), q});
const foe = (n, sk, st, o) => Object.assign({n, sk, st}, o||{});
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes: Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','lose','after','lowTo','loseRowTo','winRowTo','lowFoeTo']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); return f; };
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
const dz = (k, d, q) => ({t:'dice', d, k, q});
const W = n => fn('wall', {n:n || 1});
const K = (f, o) => fn(f, o);
const RING = 'n:ring>=1';
const RES = (y, n, q, mod) => fn('resT', {y:A(y), n:A(n), q, mod:mod || 0});
const AL = n => fn('al', {n});
def(1, ch('Siltport, a silted, half-empty town.', ['Go to a tavern for rumors', 41], ['Leave Siltport at once', 21]));
def(2, ch('The keep stands in a muddy, stagnant moat.', ['Report to General Chaideshu with the Ring', 126, RING], ['Make for the gatehouse', 228]));
def(3, to(61));
def(4, st(-4, 'Mortis\u2019s blow'), to(250));
def(5, ch('The Dead Men Inn: a merchant beckons you over.', ['Talk to the merchant', 64], ['Talk to the farmers', 135], ['Ask the innkeeper', 34]));
def(6, fight([foe('Chaos Pirate Ogre', 7, 10), foe('Chaos Pirate Orc', 7, 7)], {mode:'all', win:62}));
def(7, ch('You are on the poop deck unseen.', ['Look for the captain', 119], ['Get into the hold and free the prisoners', 314]));
def(8, to(303));
def(9, ch('A stableboy scrubs blood off the stones.', ['Walk straight up to him', 24], ['Creep up on him', 122]));
def(10, ch('The Skull Beast passes without seeing you.', ['Attack it from behind', 342], ['Stay hidden until it has gone', 217]));
def(11, ch('Keladon has been sacked; pirates remain.', ['Investigate the cove', 383], ['Search the larger houses', 51], ['The village hall', 131], ['The temple', 171]));
def(12, to(361));
def(13, ch('Three wolves hound an exhausted Centaur.', ['Throw them food (3 Provisions)', [prov(-3), to(102)], 'prov:3'], ['Fight the wolves', 263]));
def(14, st(-4, 'the gunpowder trap'), to(294));
def(15, end('dead', 'Too many pirates and Chaos Knights cut you down.'));
def(16, ch('You wake alone in the alchemist\u2019s chamber.', ['Climb out and leave Benari', 116], ['Take the torch: the left tunnel', 162], ['The middle tunnel', 323], ['The right-hand tunnel', 287]));
def(17, ch('The buried Temple of Lhyss.', ['Walk up the central passage', 103], ['The left colonnade', 74], ['The right colonnade', 138], ['Leave the temple', 94]));
def(18, end('dead', 'Kandogor murders you in your sleep.'));
def(19, ch('Wolves that are not quite wolves close on your camp.', ['Run for it', 55], ['Build up the fire and stand', 95]));
def(20, ch('The southwest of the graveyard: nothing.', ['Search the northeast', 60], ['Search the northwest', 170]));
def(21, ch('Outside the gate of Siltport.', ['North on the road to Menela', 181], ['South through the hills', 61], ['Use your Ring to call General Chaideshu', 101, RING]));
def(22, end('fail', 'You took too long: the Chaos fleet has come and gone.'));
def(23, ch('Elindora offers a spell against the Undead.', ['Let her cast it', 108], ['Refuse', 129]));
def(24, ch('The stableboy flees; the stables hold only horses.', ['Cross to the barracks', 42], ['Make for the inner gate', 379]));
def(25, ch('Hlassamon offers a Potion of Resolve for 35 Gold Pieces.', ['Pay him', 225, 'afford:35'], ['Show him your items', 173], ['Attack him for it', 200], ['Decline and leave Benari', 116]));
def(26, to(186));
def(27, to(202));
def(28, fight(foe('Lord Mortis', 11, 20), {win:400}));
def(29, luck(44, 204));
def(30, ch('Borgos is deserted; a clicking noise at the far end.', ['Hide in a house and camp', 242], ['Investigate the noise', 337]));
def(31, ch('A vestibule: three doors and a sleeping jester.', ['Wake him roughly at sword-point', 77], ['Wake him quietly and ask the way', 233], ['The serpent door', 172], ['The sword door', 376], ['The oak door', 100]));
def(32, K('ring'), to(3));
def(33, item('Shadow Cloak'), to(350));
def(34, ch('The innkeeper nods nervously.', ['Ask about the garlic', 360], ['Ask why he means to run', 390]));
def(35, R6([[1, 2, 154], [3, 4, 308], [5, 6, 275]], 'Roll one die for the Elixir of Lhyss'));
def(36, fight([foe('Baldy', 6, 8), foe('Tusker', 6, 9), foe('Shortstuff', 9, 6)], {mode:'all', win:351}));
def(37, ch('Pirates bet on a wrestling match in the village hall.', ['Sneak round the back', 67], ['Mingle with the pirates', 97]));
def(38, ch('A goat-headed shaman desecrates the temple.', ['Attack him', 118], ['Leave', 255]));
def(39, st(-2, 'falling'), to(303));
def(40, ch('Elindora asks your help against Lady Lotmora.', ['Agree to help her', 47], ['Refuse: Mortis comes first', 70]));
def(41, ch('The old sailor asks your business.', ['Tell them of your mission', 121], ['Say you are passing through', 81]));
def(42, st(-2, 'the Werewight\u2019s blow'), fight(foe('Werewight', 7, 12), {rounds:10, after:178, win:[K('rnd42')]}));
def(43, ch('Garond knows of the Charm but not its words.', ['Ask about the Spear of Qadarnai', 280, '!seen:280'], ['Ask about the Finger of Lhyss', 300, '!seen:300'], ['Take your leave towards Keladon', 165]));
def(44, to(184));
def(45, st(-2, 'the pirates\u2019 whips'), ch('A low door in the corridor below decks.', ['Dart through the door', 174], ['Wait for a better chance', 53]));
def(46, ch('A caged soldier hangs from a gibbet at the crossroads.', ['Get the cage down', 142], ['On towards Borgos', 85], ['On to Benari', 223]));
def(47, ch('Elindora offers her spell; Kandogor protests.', ['Let her cast it', 214], ['Refuse', 244]));
def(48, ch('Lord Mortis waits on his throne.', ['Hurl the Ivory Spear', [SK(208, 28, 'Roll two dice against your Skill: does the spear hit?')], 'has:Ivory Spear of Qadarnai'], ['Fight him hand to hand', 28]));
def(49, to(68));
def(50, iff('has:Iron mace', 182, 115));
def(51, iff('khall', 91, 211));
def(52, ch('The blacksmith offers to sharpen your sword for two Provisions.', ['Pay him', [prov(-2), to(392)], 'prov:2'], ['Get on with your task', 192]));
def(53, luck(90, 59));
def(54, ch('He offers you a box of gold.', ['Accept it', 345], ['Refuse it', 240]));
def(55, luck(75, 136));
def(56, end('dead', 'Mortis\u2019s grave-gas engulfs you.'));
def(57, ch('The Spirits\u2019 message.', ['Walk on', 89], ['Turn round', 109], ['Wait', 179]));
def(58, fight(foe('Chaos Shaman', 8, 9), {postRound:'drain1', win:305, note:'His staff drains 1 extra Stamina from you every round'}));
def(59, end('dead', 'An arrow brings you down on the sand.'));
def(60, RES(150, 120));
def(61, iff('f:PIRATE', 201, 141));
def(62, gold(10), prov(1), ch('The Ogre\u2019s body searched.', ['Search the large house', 251, '!seen:251'], ['Search the bungalow', 71, '!seen:71'], ['Investigate the temple', 171, '!seen:171'], ['The village hall', 131, '!seen:131'], ['Go to the cove', 311]));
def(63, ch('The alchemist\u2019s cellar is still empty.', ['Climb out and leave Benari', 116], ['The left-hand tunnel', 162], ['The middle tunnel', 323]));
def(64, K('shop64'));
def(65, iff('has:Ivory Spear of Qadarnai', 22, 353));
def(66, ch('The skeletons\u2019 crossbows are leveled at you.', ['Invoke the Charm of Disruption', [K('charm', {from:'66'})], 'has:Charm of Disruption'], ['Throw yourself flat', []]), st(-3, 'crossbow bolts'), st(-1, 'a sword cut'), AL(3), to(302));
def(67, ch('Pirates lead a mule of booty to the cove.', ['Search the larger houses', 51, '!seen:51'], ['Investigate the temple', 171, '!seen:171'], ['Go to the cove', 311]));
def(68, ch('The boy flees back to the stables.', ['Investigate the barracks', 42], ['Go to the great gate of the keep', 379]));
def(69, ch('The skeletons crumble to dust.', ['Climb the steps to the roof', 279], ['Back to the landing and out to the battlements', 302]));
def(70, end('dead', 'Kandogor murders you in your sleep.'));
def(71, ch('Only a murdered fisherman in the bungalow.', ['Search the large house', 251, '!seen:251'], ['Search the stables', 291, '!seen:291'], ['Investigate the temple', 171, '!seen:171'], ['The village hall', 131, '!seen:131'], ['Go to the cove', 311]));
def(72, st(-2, 'the bear'), to(132));
def(73, iff('has:Ring of Fays', 153, 243));
def(74, RES(8, 39, 'Test your Resolve, taking 1 off the roll', -1));
def(75, st(-1, 'your headlong flight'), to(216));
def(76, fight([foe('First Wight', 8, 10, {u:1}), foe('Second Wight', 9, 9, {u:1})], {mode:'all', win:[AL(3), to(315)]}));
def(77, ch('The jester clouts you and runs off.', ['The snake door', 172], ['The sword door', 376], ['The tree door', 100]));
def(78, st(-2, 'the shaman\u2019s staff'), K('res', {n:1}), ch('The White Queen\u2019s temple is restored.', ['Search the larger houses', 51, '!seen:51'], ['Investigate the village hall', 131, '!seen:131'], ['Go to the cove', 311]));
def(79, iff('f:pazCellar', 348, 398));
def(80, ch('A voice below asks who you are.', ['Give your name and come in peace', 25], ['Climb on down without a word', 16]));
def(81, to(21));
def(82, luck(357, 393));
def(83, ch('A doorway two-thirds of the way up the tower.', ['Open the door', 245], ['Go back down to the battlements', 302], ['Back to the entrance of the inner keep', 313]));
def(84, ch('The skeletons crumble to ash.', ['Go up the stairs', 163], ['Investigate the locked door first', 343]));
def(85, ch('Port Borgos is silent; its gates are broken.', ['Enter Borgos', 30], ['Take the path to the beach', 193], ['Camp here and go on to Bloodrise Keep tomorrow', 329]));
def(86, ch('A cellar where the boy hid: nothing else.', ['Search the bungalow', 71, '!seen:71'], ['Search the stables', 291, '!seen:291'], ['Investigate the temple', 171, '!seen:171'], ['The village hall', 131, '!seen:131'], ['Go to the cove', 311]));
def(87, ch('Hlassamon wants 35 Gold Pieces.', ['Pay him', 225, 'afford:35'], ['Attack him for the potion', 200], ['Decline and leave Benari', 116]));
def(88, to(400));
def(89, st(-4, 'the thing behind you'), K('resI', {n:-2}), ch('Back at the gates of Borgos.', ['Enter Port Borgos', 30], ['Camp here and go on tomorrow', 329]));
def(90, st(-1, 'an arrow graze'), to(186));
def(91, to(391));
def(92, gold(50), K('heal', {n:2}), to(352));
def(93, K('ring'), ch('Chaideshu sends you to Keladon.', ['North to Port Borgos', 46], ['Southeast to Shamdabag Wood and Keladon', 325]));
def(94, K('heal', {n:3}), ch('The inn Down among the Dead Men, by the cemetery.', ['Enter the inn', 5], ['South to Shamdabag Wood and Keladon', 325], ['West towards Port Borgos', 46]));
def(95, fight([foe('First Whipperwolf', 7, 8), foe('Second Whipperwolf', 8, 7), foe('Third Whipperwolf', 8, 9)], {postRound:'whip', win:196, note:'Whenever a Whipperwolf rolls 11 or 12, its tail lashes you for 1'}));
def(96, K('ring'), to(382));
def(97, ch('Baracas against Grom the Ogre.', ['Place a bet', 137], ['Do not bet', 277]));
def(98, to(385));
def(99, to(194));
def(100, iff('!f:door31', lk(1, 'the right door first time')), to(330));
def(101, K('ring'), ch('Chaideshu sends you north.', ['North towards Menela', 181], ['South through the hills', 61]));
def(102, to(27));
def(103, luck(238, 207));
def(104, AL(5), ch('The skeletons are destroyed.', ['Head up the stairs', 163], ['Go down to the padlocked door', 343]));
def(105, K('shop105'));
def(106, AL(3), to(302));
def(107, ch('You leave the inn in the morning.', ['Northeast to Port Borgos', 46], ['South to Shamdabag Wood', 325]));
def(108, K('resI', {n:1}), ch('Which part of the cemetery?', ['The northwest corner', 269], ['The southwest corner', 249], ['The northeast corner', 149], ['The southeast corner', 209]));
def(109, K('resI', {n:-2}), ch('Back at the gates of Port Borgos.', ['Enter Borgos', 30], ['Camp here and go on tomorrow', 329]));
def(110, SK(304, 155, 'Roll two dice against your Skill: does the spear hit Kandogor?'));
def(111, st(-2, 'a burning timber'), to(6));
def(112, luck(132, 72));
def(113, ch('The northwest: nothing.', ['Search the northeast', 60], ['Search the southwest', 170]));
def(114, luck(90, 59));
def(115, K('sb', {mace:0}));
def(116, ch('Leaving Benari.', ['Northeast to Port Borgos', 85], ['East to the ancient battle-site on your map', 370]));
def(117, ch('The Zombie in the cage is destroyed; an iron mace lies there.', ['Take the iron mace and go on to Borgos', [item('Iron mace'), to(85)]], ['Take the mace and visit Benari first', [item('Iron mace'), to(223)]], ['Leave it: on to Borgos', 85], ['Leave it: visit Benari', 223]));
def(118, SK(215, 158, 'Roll two dice against your Skill: dodge the shaman\u2019s ball?'));
def(119, ch('Captain Jarmesh\u2019s cabin.', ['Burst in', 14], ['Knock with a message from the Chaos Knights', 187]));
def(120, K('lotFight', {pen:2, set:'weak', rounds:9}));
def(121, flag('PIRATE'), to(21));
def(122, ch('The stableboy will help you.', ['Ask about the barracks', 49], ['Ask about the Great Keep', 210]));
def(123, item('Charm of Disruption'), note('Once, and only once, you may invoke the Charm of Disruption: the guide offers it where the book lets you use it.'), to(31));
def(124, ch('A rotting siege-tower leans against the wall.', ['Climb down it', 358], ['Go through the door to the east tower', 377]));
def(125, ch('Jarmesh grovels for mercy.', ['Finish him off', 99], ['Spare his life', 254]));
def(126, K('ring'), to(228));
def(127, ch('Garond is happy to talk.', ['Ask about the Charm', 43], ['Ask about the Finger of Lhyss', 268], ['Ask about the ivory spear of Qadarnai', 218]));
def(128, ch('A dusty corridor inside the wall.', ['Walk on', 203], ['Head back to the entrance', 313]));
def(129, ch('Which part of the cemetery?', ['The northwest corner', 269], ['The southwest corner', 249], ['The northeast corner', 149], ['The southeast corner', 209]));
def(130, ch('He will take the amulet or the gold.', ['Give him the Amulet of Ages', 307, 'has:Amulet of Ages'], ['Pay 35 Gold Pieces', 225, 'afford:35'], ['Attack him for the potion', 200], ['Decline and leave Benari', 116]));
def(131, iff('khall', 91, 37));
def(132, to(3));
def(133, ch('Two hundred undead knights sit in the hall below.', ['Creep along the gallery to the door', 29], ['Climb on up the stairs', 377]));
def(134, ch('The whistle and the Finger of Lhyss.', ['Set off for the tor', 19], ['Go straight to Keladon', 165]));
def(135, ch('The farmers greet you grudgingly.', ['Ask about the graffiti', 183], ['Ask about the black-robed figure', 213]));
def(136, end('dead', 'The creature brings you down in the forest.'));
def(137, K('bet137'));
def(138, SK(189, 166, 'Roll two dice against your Skill: parry the traps?'));
def(139, ch('Kandogor attacks.', ['Use the Ivory Spear of Qadarnai', 110, 'has:Ivory Spear of Qadarnai'], ['Use a Puffball', 346, 'has:Puffball'], ['Use the Ring of Fays', 270, 'has:Ring of Fays'], ['You have none of these', 155, ['!has:Ivory Spear of Qadarnai','!has:Puffball','!has:Ring of Fays']]));
def(140, luck(164, 288));
def(141, ch('A fissure in an old quarry face.', ['Enter the cave', 17], ['Press on', 94]));
def(142, fight(foe('A Murder of Crows', 7, 9), {win:237}));
def(143, K('resPot', {n:2}), to(116));
def(144, ch('The bailey of Bloodrise Keep.', ['Keep to the shadows to the stables', 9], ['Make for the barracks', 42], ['Stride across to the inner keep', 379]));
def(145, ch('Mortis comes at you.', ['Use the Ivory Spear of Qadarnai', 234, 'has:Ivory Spear of Qadarnai'], ['Use the Ring of Fays', 4, 'has:Ring of Fays'], ['Use the Charm of Disruption', 338, 'has:Charm of Disruption'], ['You have none of these', [st(-3, 'Mortis\u2019s mace'), to(250)], ['!has:Ivory Spear of Qadarnai','!has:Ring of Fays','!has:Charm of Disruption']]));
def(146, flag('damPlan'), ch('The castellan tells you of the dam.', ['Ascend the tower', 163], ['Head back outside to break the dam', 396]));
def(147, K('res', {n:1}), fight([foe('First Undead Archer', 7, 5, {u:1}), foe('Second Undead Archer', 7, 4, {u:1}), foe('Third Undead Archer', 7, 4, {u:1})], {postRound:'archers', rounds:8, after:247, win:365, note:'While you fight one archer, each other archer shoots: 7 or less hits you for 1, 8 or more hits the archer you fight'}));
def(148, AL(4), to(379));
def(149, K('res', {n:1}), to(386));
def(150, K('lotFight', {pen:0, set:'weak', rounds:9}));
def(151, fight([foe('First Chaos Pirate', 6, 7), foe('Second Chaos Pirate', 8, 6)], {mode:'all', win:231}));
def(152, ch('The Thrasher\u2019s tail sweeps you off your feet.', ['Test your Luck on the blow', [luck([st(-1, 'the tail, softened')], [st(-3, 'the tail, full force')])]], ['Take the blow', [st(-2, 'the Thrasher\u2019s tail')]]), to(192));
def(153, item('Polished Shield'), ch('Pelagon gives you the Polished Shield.', ['Stay to hear Garond sing', 333], ['Carry on towards Keladon', 165]));
def(154, st(-4, 'the poison'), ret);
def(155, end('dead', 'Kandogor\u2019s ballista bolt strikes you down.'));
def(156, gold(-2), ch('Bloodfang stalks the cemetery.', ['Talk to the innkeeper', 34], ['Talk to the merchant', 64], ['You have done talking', 273]));
def(157, to(109));
def(158, st(-4, 'the exploding ball'), to(58));
def(159, AL(7), to(239));
def(160, iff('f:morlak', 50, 115));
def(161, to(141));
def(162, to(116));
def(163, to(239));
def(164, AL(-1), to(324));
def(165, ch('Keladon is burning.', ['Enter the village', 11], ['Head for the cove', 383]));
def(166, st(-3, 'the traps'), to(303));
def(167, K('wrestle'));
def(168, ch('Refugees in a clearing of Shamdabag Wood.', ['See what the merchant sells', 105], ['Go over to the Elves', 73]));
def(169, ch('Kandogor holds the black-robed intruder at sword-point.', ['Stop him killing them', 40], ['Let him finish the job', 18]));
def(170, RES(190, 220, 'Test your Resolve, adding 2 to the roll', 2));
def(171, iff('khall', 91, 38));
def(172, stDieS('the poisoned needle'), flag('door31'), ch('A false door.', ['The sword door', 376], ['The tree door', 100]));
def(173, iff('has:Amulet of Ages', 130, 87));
def(174, ch('You hide in a storeroom until all is quiet.', ['Make for the captain\u2019s cabin', 119], ['Free the prisoners', 314]));
def(175, K('dropWeapon'), luck(106, 195));
def(176, ch('A forgotten storeroom.', ['Hide here a while', 318], ['Open the door opposite', 199], ['Go on down the corridor', 140]));
def(177, st(-2, 'the bolt grazes you'), to(366));
def(178, luck(148, 364));
def(179, ch('Something is close behind you.', ['Turn round', 109], ['Use the Spear of Qadarnai', 157, 'has:Ivory Spear of Qadarnai'], ['Use the Polished Shield', 283, 'has:Polished Shield'], ['Use an iron mace', 375, 'has:Iron mace']));
def(180, luck(258, 155));
def(181, ch('The guards at the gate of Menela demand your business.', ['Tell them to mind their own business', 221], ['Tell them of your mission for General Chaideshu', 281]));
def(182, K('sb', {mace:1}));
def(183, ch('The farmers know nothing of the graffiti.', ['Offer two Gold Pieces for more', 156, 'afford:2'], ['Talk to the innkeeper', 34], ['Talk to the merchant', 64], ['You have done talking', 273]));
def(184, ch('A door onto the east battlements.', ['Go out onto the battlements', 124], ['Back to the east tower and climb on', 377]));
def(185, ch('The northwest: nothing.', ['Search the northeast', 60], ['Search the southeast', 170]));
def(186, ch('A rider pursued by wolves, off to the south.', ['Press on', 65], ['Run to help the rider', 13]));
def(187, to(294));
def(188, AL(2), ch('The undead guards are slain.', ['Out into the courtyard', 286], ['The door to your right', 230], ['The door to your left', 128]));
def(189, to(303));
def(190, K('lotFight', {pen:0, set:'strong'}));
def(191, ch('A boy runs from the house.', ['Chase him', 36], ['Carry on searching the house', 86]));
def(192, K('thrFight'));
def(193, RES(57, 82));
def(194, ch('Captain Jarmesh is dead; you find his keys and Mortis\u2019s letter.', ['Escape from the ship and pursue your quest', 26], ['Rescue the villagers from the hold', 354]), item('Captain\u2019s keys'));
def(195, st(-3, 'crossbow bolts'), AL(3), to(302));
def(196, to(216));
def(197, ch('The pirates flee.', ['Search the larger houses', 51, '!seen:51'], ['Investigate the temple', 171, '!seen:171'], ['Go to the cove', 311]));
def(198, RES(309, 399, 'Test your Resolve, adding 2 to the roll', 2));
def(199, RES(147, 397));
def(200, ch('Hlassamon flees down the tunnels.', ['Abandon him and leave Benari', 116], ['After him: the left-hand tunnel', 143], ['The middle tunnel', 323], ['The right-hand tunnel', 287]));
def(201, st(-1, 'an arrow'), ch('Archers shoot at you from the pass.', ['Charge up the hill at them', 261], ['Run down the pass', 161]));
def(202, to(46));
def(203, ch('An armory: a fine halberd of Hachiman.', ['Take the halberd in place of your weapon', [K('halberd')]], ['Leave it', []]), ch('Where now?', ['Back east', 313], ['Up the stairs to the west tower', 362]));
def(204, ch('Two Knights of Alptraum bar the door.', ['Invoke the Charm of Disruption', [K('charm', {from:'204'})], 'has:Charm of Disruption'], ['Fight them', []]), fight([foe('First Knight of Alptraum', 10, 9, {u:1}), foe('Second Knight of Alptraum', 10, 9, {u:1})], {win:385}));
def(205, flag('morlak'), ch('Morlak dies; you bury him.', ['Leave Benari', 116], ['Investigate the ruined buildings', 335]));
def(206, to(6));
def(207, st(-3, 'the spiked pit'), to(303));
def(208, to(400));
def(209, ch('The southeast: nothing.', ['Search the northwest', 113], ['Search the southwest', 20], ['Search the northeast', 60]));
def(210, to(68));
def(211, ch('Three larger houses.', ['The bungalow', 71, '!seen:71'], ['The brick house', 251, '!seen:251'], ['The stables', 291, '!seen:291'], ['Investigate the temple', 171, ['seen:71','seen:251','seen:291','!seen:171']], ['The village hall', 131, ['seen:71','seen:251','seen:291','!seen:131']], ['Go to the cove', 311, ['seen:71','seen:251','seen:291']]));
def(212, RES(312, 292, 'Test your Resolve, taking 2 off the roll', -2));
def(213, ch('The farmers know nothing of the figure.', ['Ask about the graffiti', 183], ['You have asked enough', 273]));
def(214, K('resI', {n:1}), to(198));
def(215, to(58));
def(216, K('golemFight'));
def(217, to(329));
def(218, ch('Garond tells of Qadarnai\u2019s spear.', ['Ask about the Charm of Unbinding', 320], ['Ask about the Finger of Lhyss', 300]));
def(219, RES(262, 282));
def(220, end('dead', 'You surrender to Lady Lotmora.'));
def(221, st(-2, 'an arrow'), to(3));
def(222, fight([foe('First Undead Guard', 6, 5, {u:1}), foe('Second Undead Guard', 5, 7, {u:1}), foe('Third Undead Guard', 6, 6, {u:1}), foe('Fourth Undead Guard', 6, 6, {u:1})], {win:[AL(2), to(133)]}));
def(223, ch('Benari has been burnt to the ground.', ['Examine the bodies', 369], ['Investigate the ruined buildings', 335], ['Leave the village', 116]));
def(224, drop('Ring of Fays'), ch('Invisible, you walk onto the Merciless.', ['Go in search of the captain', 119], ['Go below and free the villagers', 314]));
def(225, gold(-35), K('resPot', {n:2}), to(116));
def(226, lk(1, 'a quick kill'), AL(2), ch('The Werewight is dead.', ['Along the hall to the archway', 219], ['Back out and make for the inner keep', 379]));
def(227, K('wrestleWin'), to(297));
def(228, iff('has:Copper coin', 285, 388));
def(229, ch('The figure flees; morning comes.', ['Northeast to Port Borgos', 46], ['South to Shamdabag Wood', 325]));
def(230, ch('A torch-lit corridor along the outer wall.', ['The left-hand door', 176], ['The right-hand door', 199], ['Straight ahead', 140]));
def(231, ch('The pirates are dead; the boy escaped.', ['Search the bungalow', 71, '!seen:71'], ['Search the stables', 291, '!seen:291'], ['Investigate the temple', 171, '!seen:171'], ['The village hall', 131, '!seen:131'], ['Go to the cove', 311]));
def(232, to(3));
def(233, ch('The jester asks for a password.', ['The snake door', 172], ['The sword door', 376], ['The tree door', 100]));
def(234, SK(88, [drop('Ivory Spear of Qadarnai'), K('dropWeapon'), flag('unarmed'), to(250)], 'Roll two dice against your Skill: does the spear strike Mortis?'));
def(235, ch('The innkeeper begs you not to leave tonight.', ['Laugh and leave anyway', 339], ['Take his advice and go to your room', 298]));
def(236, to(216));
def(237, RES(117, 322));
def(238, to(303));
def(239, K('alarmRoll'));
def(240, fight(foe('Captain Jarmesh', 8, 4), {winRow:1, winRowTo:125}));
def(241, gold(25), to(141));
def(242, ch('A small house to spend the night.', ['Light a fire and cook', 310], ['Cold food and no fire', 373]));
def(243, ch('The Elves are polite but distant.', ['Stay to hear Garond sing', 333], ['Walk on towards Keladon', 165]));
def(244, to(198));
def(245, ch('A dozen crossbows are leveled at your chest.', ['Invoke the Charm of Disruption', [K('charm', {from:'245'})], 'has:Charm of Disruption'], ['Hold your nerve', [RES(66, 175)]]));
def(246, ch('Iron keys on the traitor\u2019s belt.', ['Take them', [item('Iron keys'), to(144)]], ['Leave them', 144]));
def(247, AL(4), gold(10), item('Iron key'), to(140));
def(248, K('betWin'), to(297));
def(249, ch('The southwest: nothing.', ['Search the northwest', 185], ['Search the southeast', 374], ['Search the northeast', 149]));
def(250, K('mortisDam'));
def(251, ch('A simple hallway, stairs up and doors either side.', ['Search the ground floor', 331], ['Search upstairs', 191]));
def(252, ch('The tomb-robber is truly dead.', ['Report to General Chaideshu with the Ring', 32, RING], ['Take the road to Siltport', 3]));
def(253, K('charmGo'));
def(254, st(-3, 'Jarmesh\u2019s dagger'), fight(foe('Captain Jarmesh', 8, 2), {win:194}));
def(255, lk(-1, 'the White Queen\u2019s curse'), ch('You leave the temple.', ['Search the larger houses', 51, '!seen:51'], ['Investigate the village hall', 131, '!seen:131'], ['Go to the cove', 311]));
def(256, st(-5, 'a bolt of plasma'), to(216));
def(257, iff('has:Ivory Spear of Qadarnai', 326, 296));
def(258, to(366));
def(259, end('dead', 'The Giant Ants overwhelm you.'));
def(260, to(116));
def(261, luck(341, 301));
def(262, K('res', {n:1}), to(379));
def(263, fight(foe('Wolfpack', 8, 13), {postRound:'centaur', win:27, note:'Each round the Centaur throws a javelin: roll a die, 1 hits you for 2, 4 to 6 hits the wolves for 2'}));
def(264, ch('Braxis lies in a pit beneath a grating.', ['Unlock the grating and haul him out', 278], ['First let him speak', 336]));
def(265, ch('The Skull Beast scuttles into the plaza.', ['Stay hidden', 10], ['Show yourself and attack', 160]));
def(266, to(123));
def(267, lk(1, 'the Skull Beast destroyed'), ch('Its shadow lies on the floor.', ['Take it', 33], ['Leave it', 350]));
def(268, ch('The Finger of Lhyss may be Whistlestone Tor.', ['Ask about the Charm of Unbinding', 340, '!seen:340'], ['Ask about the Spear of Qadarnai', 380, '!seen:380'], ['Continue to Keladon', 165]));
def(269, ch('The northwest: nothing.', ['Search the southeast', 289], ['Search the southwest', 359], ['Search the northeast', 149]));
def(270, drop('Ring of Fays'), to(366));
def(271, iff('prov:1', prov(-1)), flag('pazCellar'), ch('Paz stays hidden in the cellar.', ['Search the bungalow', 71, '!seen:71'], ['Search the stables', 291, '!seen:291'], ['Investigate the temple', 171, '!seen:171'], ['The village hall', 131, '!seen:131'], ['Go to the cove', 311]));
def(272, item('Ivory Spear of Qadarnai'), K('spearW'), fight(foe('Undead Tomb-Robber', 6, 8, {u:1}), {win:252}));
def(273, ch('Night falls over the inn.', ['Leave and carry on', 235], ['Go up to your room', 298]));
def(274, luck(7, 394));
def(275, sk(1, 'the Elixir of Lhyss', {init:1}), ret);
def(276, luck(236, 256));
def(277, ch('Baracas challenges any of them for 25 Gold Pieces.', ['Take up the challenge', 167], ['Leave', 328]));
def(278, AL(2), to(146));
def(279, fight(foe('Nycterin', 9, 15), {win:[K('alRounds'), to(302)], note:'Every Attack Round you spend on it is added to your Alarm Value'}));
def(280, to(165));
def(281, to(321));
def(282, end('dead', 'Your scream brings the Undead upon you.'));
def(283, lk(1, 'the thing fled'), ch('You leave the beach.', ['Enter Port Borgos', 30], ['Camp outside and go on tomorrow', 329]));
def(284, AL(4), ch('The Werewight crashes down.', ['Along the hall to the archway', 219], ['Back out and make for the inner keep', 379]));
def(285, ch('Kandogor levels the ballista at you.', ['Use the Polished Shield', 177, 'has:Polished Shield'], ['Use another item', 139, '!has:Polished Shield'], ['Rush forward', 317, '!has:Polished Shield']));
def(286, end('dead', 'A torrent of arrows rains down in the inner courtyard.'));
def(287, fight(foe('Giant Ant', 7, 8), {win:299}));
def(288, AL(2), RES([fight([foe('First Undead Guard', 6, 7, {u:1}), foe('Second Undead Guard', 7, 6, {u:1})], {mode:'all', rounds:4, after:349, win:306})], [st(-4, 'a free blow while you stand paralyzed'), fight([foe('First Undead Guard', 6, 7, {u:1}), foe('Second Undead Guard', 7, 6, {u:1})], {mode:'all', rounds:4, after:349, win:306})]));
def(289, ch('The southeast: nothing.', ['Search the northeast', 60], ['Search the southwest', 170]));
def(290, ch('The stairwell: a corridor, the stairs, and a locked door below.', ['Go up the tower', 163], ['Go down to the locked door', 343], ['Lie low here a while', 293]));
def(291, gold(6), luck(206, 111));
def(292, luck(132, 72));
def(293, ch('Two skeleton warriors come at you.', ['Invoke the Charm of Disruption', [K('charm', {from:'293'})], 'has:Charm of Disruption'], ['Fight them', [fight([foe('First Skeleton Warrior', 9, 8, {u:1}), foe('Second Skeleton Warrior', 9, 9, {u:1})], {rounds:6, after:[K('skel6')], win:355, flee:{to:[to(159)]}})]], ['Flee up the stairs', 159]));
def(294, fight(foe('Captain Jarmesh', 8, 11), {downAt:5, win:54}));
def(295, end('dead', 'Lost in the dark tunnels, your torch goes out.'));
def(296, gold(10), item('Copper coin'), to(386));
def(297, fight([foe('First Pirate', 6, 8), foe('Second Pirate', 7, 7), foe('Third Pirate', 8, 6), foe('Fourth Pirate', 7, 9)], {mode:'all', preRound:'two', win:197, note:'Your back is to the wall: only two can reach you at a time'}));
def(298, ch('Kandogor of Bloodrise Keep sits down with you.', ['Tell him the truth of your mission', 327], ['Pass yourself off as a stranded adventurer', 367]));
def(299, ch('A great clicking and buzzing ahead.', ['Back to the chamber you came from', 63], ['Press on towards the noise', 259]));
def(300, iff('has:Golden whistle', 134, 165));
def(301, st(-2, 'an arrow'), to(381));
def(302, AL(-1), to(124));
def(303, ch('On the altar: a scroll case, a golden whistle and the Elixir of Lhyss.', ['Take one of them', 334], ['Leave without taking anything', 382]));
def(304, luck(319, 344));
def(305, ch('The staff still drains you.', ['Leave at once', 356], ['Restore the altar of the White Queen', 78]));
def(306, to(324));
def(307, drop('Amulet of Ages'), K('resPot', {n:2}), to(116));
def(308, K('heal', {n:6}), ret);
def(309, K('lotFight', {pen:0, set:'kando'}));
def(310, iff('f:morlak', 50, 115));
def(311, iff('khall3', 391, 383));
def(312, ch('Mortis\u2019s tomb lies empty; a dead tomb-robber holds an ivory spear.', ['Leave the tomb', 372], ['Take the spear', 272]));
def(313, lk(1, 'the patrol goes out'), K('res', {n:1}), AL(-2), to(230));
def(314, luck(90, 59));
def(315, ch('Double doors marked with a horned skull.', ['Flee down the stairs and out of the castle', 396], ['Throw open the doors', 378]));
def(316, K('golemWin'), to(165));
def(317, ch('Kandogor will get one shot.', ['Charge straight forward', 155], ['Run in a zig-zag', 180]));
def(318, AL(-2), ch('You wait in hiding.', ['The right-hand door', 199], ['Straight ahead', 140]));
def(319, lk(1, 'the bolt held'), to(246));
def(320, to(165));
def(321, ch('Belar offers fifty Gold Pieces to kill the beast in the hills.', ['Ask more about the beast', 361], ['Ask where Mortis\u2019s tomb lies', 12]));
def(322, ch('You flee the Zombie and will not go back.', ['Towards Borgos', 85], ['To Benari village', 223]));
def(323, luck(260, 295));
def(324, ch('A door marked \u201cChapel of the White Queen\u201d.', ['Enter the chapel', 266], ['Keep on along the corridor', 31]));
def(325, ch('A clearing with a fire in Shamdabag Wood.', ['Investigate the clearing', 168], ['Continue towards Keladon', 165]));
def(326, SK([item('Iron keys'), to(386)], 296, 'Roll two dice against your Skill: does the spear strike Kandogor?'));
def(327, flag('kandogor'), to(169));
def(328, to(297));
def(329, to(2));
def(330, RES([], [AL(2)]), fight(foe('Davmori the Undead', 7, 8, {u:1}), {win:290}));
def(331, ch('A cellar door barred from inside.', ['Break into the cellar', 371], ['Search upstairs', 191], ['Search the bungalow', 71, '!seen:71'], ['Search the stables', 291, '!seen:291'], ['Investigate the temple', 171, '!seen:171'], ['The village hall', 131, '!seen:131'], ['Go to the cove', 311]));
def(332, ch('The villagers shun you.', ['South back towards Siltport', 3], ['Look for the tomb yourself in the hills', 112]));
def(333, ch('Garond\u2019s lay of Mortis and Qadarnai.', ['Talk to Garond', 127], ['Press on to Keladon', 165]));
def(334, fight(foe('Temple Guardian', 9, 10), {onHit:'guardian', win:368, note:'Each time you wound it, roll a die: 1 to 4 takes 1 off your damage, 5 or 6 adds 1'}));
def(335, ch('A trapdoor in a burnt building.', ['Lift it and go down', 80], ['Leave the village', 116]));
def(336, to(146));
def(337, ch('A courtyard with a well; the clacking is close.', ['Climb down the well and hide', 265], ['Head straight for the noise', 389]));
def(338, drop('Charm of Disruption'), to(400));
def(339, end('dead', 'Vampires take you outside the inn.'));
def(340, iff('has:Golden whistle', 134, 165));
def(341, to(381));
def(342, flag('free2'), iff('f:morlak', 50, 115));
def(343, iff('has:Iron key|has:Iron keys', 264, 163));
def(344, st(-3, 'the ballista bolt'), to(246));
def(345, st(-4, 'the exploding box'), fight(foe('Captain Jarmesh', 8, 4), {winRow:1, winRowTo:125}));
def(346, drop('Puffball'), to(366));
def(347, end('fail', 'Chained to an oar as a galley-slave, you have failed.'));
def(348, item('Amulet of Ages'), to(398));
def(349, AL(3), to(324));
def(350, to(2));
def(351, gold(7), ch('The pirates are dead.', ['Search the bungalow', 71, '!seen:71'], ['Search the stables', 291, '!seen:291'], ['Investigate the temple', 171, '!seen:171'], ['The village hall', 131, '!seen:131'], ['Go to the cove', 311]));
def(352, to(212));
def(353, to(46));
def(354, ch('The villagers are chained to their oars.', ['Free them all now with the keys', 114], ['Free one and fetch weapons from the armory', 79]));
def(355, K('al355'), ch('The skeletons are destroyed.', ['Head up the stairs', 163], ['Go down to the padlocked door', 343]));
def(356, ch('You run from the temple.', ['Search the larger houses', 51, '!seen:51'], ['Investigate the village hall', 131, '!seen:131'], ['Go to the cove', 311]));
def(357, to(30));
def(358, ch('Mortis rides out to the dam of bones.', ['Invoke the Charm of Disruption', [K('charm', {from:'358'})], 'has:Charm of Disruption'], ['Climb the dam to face him', 250]));
def(359, ch('The southwest: nothing.', ['Search the northeast', 60], ['Search the southeast', 170]));
def(360, ch('The innkeeper mutters \u201cprotection\u201d and flees.', ['Talk to the farmers', 135], ['Talk to the merchant', 64], ['You have finished talking', 273]));
def(361, ch('The Thrasher.', ['Accept the task', 52], ['Decline', 332]));
def(362, ch('A narrow door onto the battlements.', ['Go through it', 302], ['Continue up to the top of the tower', 83]));
def(363, K('lotNight'));
def(364, end('dead', 'The Vampire women make you one of them.'));
def(365, AL(1), gold(10), item('Iron key'), to(140));
def(366, fight(foe('Kandogor', 8, 8), {win:246}));
def(367, ch('The black-cowled figure opens your door.', ['Attack at once', 229], ['Wait and see', 395]));
def(368, item('Golden whistle'), item('Elixir of Lhyss'), gold(25), ch('The Temple Guardian is gone.', ['Ask General Chaideshu about the Finger of Lhyss', 96, RING], ['Leave the temple', 382]));
def(369, ch('Destroyed Undead lie about; a body by the shrine.', ['Investigate the body', 205], ['Leave Benari', 116], ['Look over the ruined buildings', 335]));
def(370, ch('The old battle-site.', ['North to Port Borgos', 85], ['Northeast into the hills to Bloodrise Keep', 2]));
def(371, ch('Paz, a frightened boy, hides in the cellar.', ['Tell him to stay hidden', 271], ['Take him with you', 151]));
def(372, ch('Nothing else here.', ['Take the spear', 272], ['Return to Siltport', 232]));
def(373, to(2));
def(374, ch('The southeast: nothing.', ['Search the northeast', 60], ['Search the northwest', 170]));
def(375, to(109));
def(376, sk(-1, 'your gashed hand', {init:1}), flag('door31'), ch('A blank wall behind the door.', ['The serpent door', 172], ['The tree door', 100]));
def(377, K('alarm377'));
def(378, iff('n:alarm>=9', 56, 48));
def(379, AL(1), RES([K('z379', {pen:0})], [K('z379', {pen:1})]));
def(380, iff('has:Golden whistle', 134, 165));
def(381, fight([foe('First Chaos Pirate', 6, 6), foe('Second Chaos Pirate', 7, 5)], {mode:'all', win:[fight(foe('Third Chaos Pirate', 8, 7), {win:241, note:'The third pirate waited for the outcome; now he fights you alone'})], note:'The first two fight you together; the third waits for the outcome'}));
def(382, lk(1, 'Lhyss\u2019s favor', {init:1}), to(94));
def(383, ch('The Merciless loads the villagers of Keladon.', ['Leave Keladon', 186], ['Attack now', 15], ['Join the column disguised as a prisoner', 45], ['Swim round to the far side', 274], ['Use the Ring of Fays', 224, 'has:Ring of Fays']));
def(384, ch('The Zombies fall quietly.', ['Out into the courtyard', 286], ['The door to the right', 230], ['The door to the left', 128]));
def(385, AL(2), ch('The knights below did not stir.', ['Through the door the knights came from', 184], ['Back along the gallery and up the main stairs', 377]));
def(386, item('Ring of Fays'), ch('Elindora gives you the Ring of Fays.', ['Northeast to Port Borgos', 46], ['Southeast to Shamdabag Wood and Keladon', 325], ['Consult General Chaideshu with the Ring', 93, RING]));
def(387, K('betLose'), to(297));
def(388, to(144));
def(389, iff('f:morlak', 50, 115));
def(390, ch('The innkeeper runs off to the kitchen.', ['Talk to the farmers', 135], ['Talk to the merchant', 64], ['You have finished talking', 273]));
def(391, to(186));
def(392, K('sharpen'), to(192));
def(393, end('dead', 'You drown among the Spirits of the Drowned.'));
def(394, st(-3, 'arrows'), to(186));
def(395, ch('Elindora asks your help against Lady Lotmora.', ['Agree to help her', 23], ['Refuse: Mortis comes first', 107]));
def(396, to(358));
def(397, st(-2, 'black-fletched arrows'), fight([foe('First Undead Archer', 7, 5, {u:1}), foe('Second Undead Archer', 7, 4, {u:1}), foe('Third Undead Archer', 7, 4, {u:1})], {postRound:'archers', rounds:8, after:247, win:365, note:'While you fight one archer, each other archer shoots: 7 or less hits you for 1, 8 or more hits the archer you fight'}));
def(398, gold(10), item('Healing herbs'), to(186));
def(399, end('dead', 'You surrender to Lady Lotmora and Kandogor.'));
def(400, end('win', 'Mortis is destroyed; the Varadian Alliance is saved.'));
const PG0 = 9, PGN = 260;
const PG = [0, 24, 25, 26, 26, 28, 29, 30, 30, 30, 31, 31, 32, 34, 34, 35, 35, 36, 36, 37, 38, 38, 39, 39, 40, 42, 43, 43, 44, 44, 45, 45, 46, 47, 48, 48, 50, 50, 51, 52, 52, 54, 55, 56, 57, 58, 60, 60, 62, 63, 63, 63, 64, 64, 65, 65, 66, 66, 67, 67, 67, 68, 68, 69, 69, 70, 70, 72, 72, 73, 73, 74, 74, 75, 75, 76, 78, 79, 79, 80, 80, 81, 81, 81, 82, 82, 83, 83, 83, 84, 85, 85, 85, 87, 87, 90, 91, 91, 92, 92, 92, 93, 93, 93, 94, 94, 94, 95, 95, 96, 98, 98, 98, 98, 99, 99, 99, 99, 100, 100, 101, 102, 102, 103, 103, 104, 106, 106, 107, 107, 108, 108, 108, 110, 110, 111, 111, 111, 111, 112, 112, 112, 113, 114, 116, 116, 117, 117, 118, 119, 120, 121, 121, 122, 123, 123, 123, 124, 124, 124, 125, 125, 125, 126, 126, 126, 127, 127, 128, 129, 129, 130, 130, 131, 131, 131, 132, 132, 133, 133, 133, 133, 134, 134, 134, 136, 136, 138, 138, 139, 139, 140, 142, 144, 144, 145, 146, 146, 148, 149, 149, 150, 150, 151, 152, 152, 153, 154, 154, 155, 155, 156, 156, 156, 158, 158, 158, 159, 160, 161, 161, 161, 162, 162, 163, 163, 164, 164, 165, 165, 166, 166, 166, 167, 168, 168, 168, 169, 169, 169, 170, 170, 170, 170, 171, 171, 171, 172, 172, 174, 174, 175, 175, 175, 176, 177, 177, 177, 177, 178, 178, 178, 179, 179, 180, 182, 182, 183, 183, 184, 185, 186, 188, 188, 189, 189, 189, 189, 190, 191, 191, 192, 193, 193, 194, 196, 196, 196, 259, 260, 260, 197, 198, 198, 199, 199, 199, 200, 200, 201, 201, 202, 202, 203, 203, 203, 203, 203, 204, 204, 255, 256, 256, 206, 206, 207, 207, 208, 208, 208, 209, 210, 211, 211, 212, 212, 213, 213, 214, 258, 258, 253, 253, 254, 216, 216, 217, 217, 217, 219, 219, 220, 220, 220, 221, 221, 221, 222, 222, 222, 222, 223, 223, 224, 224, 224, 226, 226, 226, 227, 228, 228, 228, 228, 229, 229, 229, 230, 230, 231, 231, 232, 233, 233, 233, 234, 234, 235, 235, 236, 237, 238, 238, 240, 241, 241, 241, 242, 251, 251, 252, 252, 243, 243, 244, 246, 247, 247, 248, 248, 249];
const PE = [0, 25, 26, 26, 28, 29, 30, 30, 30, 31, 31, 32, 34, 34, 35, 35, 36, 36, 37, 38, 38, 39, 39, 40, 42, 43, 43, 44, 44, 45, 45, 46, 47, 48, 48, 50, 50, 51, 52, 52, 54, 55, 56, 57, 58, 60, 60, 62, 63, 63, 63, 64, 64, 65, 65, 66, 66, 67, 67, 67, 68, 68, 69, 69, 70, 70, 72, 72, 73, 73, 74, 74, 75, 75, 76, 78, 79, 79, 80, 80, 81, 81, 81, 82, 82, 83, 83, 83, 84, 85, 85, 85, 87, 87, 87, 91, 91, 92, 92, 92, 93, 93, 93, 94, 94, 94, 95, 95, 96, 98, 98, 98, 98, 99, 99, 99, 99, 100, 100, 101, 102, 102, 103, 103, 104, 106, 106, 107, 107, 108, 108, 108, 110, 110, 111, 111, 111, 111, 112, 112, 112, 113, 114, 116, 116, 117, 117, 118, 119, 120, 121, 121, 122, 123, 123, 123, 124, 124, 124, 125, 125, 125, 126, 126, 126, 127, 127, 128, 129, 129, 130, 130, 131, 131, 131, 132, 132, 133, 133, 133, 133, 134, 134, 134, 136, 136, 138, 138, 139, 139, 140, 142, 144, 144, 145, 146, 146, 148, 149, 149, 150, 150, 151, 152, 152, 153, 154, 154, 155, 155, 156, 156, 156, 158, 158, 158, 159, 160, 161, 161, 161, 162, 162, 163, 163, 164, 164, 165, 165, 166, 166, 166, 167, 168, 168, 168, 169, 169, 169, 170, 170, 170, 170, 171, 171, 171, 172, 172, 174, 174, 175, 175, 175, 176, 177, 177, 177, 177, 178, 178, 178, 179, 179, 180, 182, 182, 183, 183, 184, 185, 186, 188, 188, 189, 189, 189, 189, 190, 191, 191, 192, 193, 193, 194, 196, 196, 196, 196, 260, 260, 260, 198, 198, 199, 199, 199, 200, 200, 201, 201, 202, 202, 203, 203, 203, 203, 203, 204, 204, 204, 256, 256, 256, 206, 207, 207, 208, 208, 208, 209, 210, 211, 211, 212, 212, 213, 213, 214, 214, 258, 258, 253, 254, 254, 216, 217, 217, 217, 219, 219, 220, 220, 220, 221, 221, 221, 222, 222, 222, 222, 223, 223, 224, 224, 224, 226, 226, 226, 227, 228, 228, 228, 228, 229, 229, 229, 230, 230, 231, 231, 232, 233, 233, 233, 234, 234, 235, 235, 236, 237, 238, 238, 240, 241, 241, 241, 242, 242, 251, 252, 252, 252, 243, 244, 246, 247, 247, 248, 248, 249, 249];
const RULINGS = [
  ['Resolve', 'Your RESOLVE (one die plus 5) is rolled for you as you set out. Testing it is like Testing your Luck: roll two dice, and succeed on your RESOLVE or less. A success adds 1 to it and a failure takes 1 off; it never goes below 2 or above 12. A Potion of Resolve makes your next two tests succeed without a roll, and without the point.'],
  ['Alarm Value', 'The guide keeps your Alarm Value from 0. The Shadow Cloak takes 1 off every addition of 2 or more.'],
  ['The Ring of Communing', 'It has three charges; the guide offers it only while one is left and counts each one used.'],
  ['The Ivory Spear of Qadarnai', 'Once you take it, you fight with it; it doubles the damage you do to the Undead, but not to the Skull Beast. Thrown, it can strike Mortis or Kandogor where the book says.'],
  ['Items used at any time', 'The Elixir of Lhyss, the Potions of Healing and the healing herbs are offered on any choice. So is the Charm of Disruption, as the book allows: spoken at the wrong moment it is wasted, and you go back to where you were.'],
  ['The Polished Shield', 'It takes 1 off the Skill of one undead opponent at a time: the first of them still standing.'],
  ['The quiet night (94)', 'The number of Stamina points restored is lost in the binding of this scan; the guide restores 3.'],
  ['Wrestling Baracas (167)', 'You lose 5 when he has you in a hold and you fail to break it; he loses 5 when he fails to get a hold and you succeed. Otherwise nothing happens that round.'],
  ['Lord Mortis\u2019s Stamina (250)', 'The last digit of his Stamina is lost in the binding of this scan; only a leading 2 shows. The guide gives him 20.'],
  ['Fighting Mortis bare-handed (234)', 'If the spear misses, the book says you fight him without a weapon but gives no penalty for it; the guide adds none beyond the Resolve result.'],
  ['Two at a time', 'Where only two foes can reach you at once (297, 381), the others wait, harmless, until one of the first two falls.']
];
const res = c => num(F0(c).res);
const NKEYS = ['Ivory Spear of Qadarnai'];
const undeadOf = (f) => f.foes.find(x => x.u && x.st > 0);
const fnx = {
  setup43(c, s, h){ const F = F0(c); if(F.res == null || F.resNew){ delete F.resNew; const r = h.roll(1); F.res = r[0] + 5; F.resI = F.res; h.rec('RESOLVE: one die plus 5', r, 6, 5, String(F.res)); }
    if(F.ring == null) F.ring = 3; F.alarm = num(F.alarm); h.say(c, `Your RESOLVE is ${F.res}. The Ring of Communing has ${F.ring} charges.`); return []; },
  ring(c, s, h){ const F = F0(c); F.ring = Math.max(0, num(F.ring) - 1); h.say(c, `One charge of the Ring of Communing used: ${F.ring} left.`); if(!F.ring) return [drop('Ring of Communing')]; return []; },
  resT(c, s, h){ const F = F0(c);
    if(num(F.resPot) > 0){ F.resPot--; h.say(c, `The Potion of Resolve: you succeed without a roll (${F.resPot} left).`); return s.y; }
    const r = h.roll(2), t = r[0] + r[1] + num(s.mod), ok = t <= res(c);
    h.rec(s.q || 'Test your Resolve', r, 6, num(s.mod), ok ? 'Success' : 'Failure');
    if(ok) F.res = Math.min(12, res(c) + 1); else F.res = Math.max(2, res(c) - 1);
    h.say(c, `${t} against your RESOLVE: ${ok ? 'you hold your nerve' : 'fear grips you'}. RESOLVE ${F.res}.`); return ok ? s.y : s.n; },
  res(c, s, h){ const F = F0(c); F.res = Math.max(2, Math.min(12, res(c) + num(s.n))); h.say(c, `RESOLVE ${s.n > 0 ? '+' : ''}${s.n}: ${F.res}.`); return []; },
  resI(c, s, h){ const F = F0(c); F.res = Math.max(2, Math.min(12, res(c) + num(s.n))); F.resI = num(F.resI) + num(s.n); h.say(c, `RESOLVE ${s.n > 0 ? '+' : ''}${s.n} for good: ${F.res}.`); return []; },
  resPot(c, s, h){ F0(c).resPot = num(s.n); h.say(c, `The Potion of Resolve: your next ${s.n} tests of Resolve succeed.`); return []; },
  al(c, s, h){ const F = F0(c); let n = num(s.n); if(n > 1 && h.has(c, 'Shadow Cloak')) n -= 1; F.alarm = Math.max(0, num(F.alarm) + n); h.say(c, `Alarm Value ${n >= 0 ? '+' : ''}${n}${num(s.n) > 1 && n !== num(s.n) ? ' (the Shadow Cloak muffles you)' : ''}: ${F.alarm}.`); return []; },
  alRounds(c, s, h){ return [AL(num(F0(c)._fRounds))]; },
  al355(c, s, h){ const r = h.roll(2), d = r[0] - r[1]; h.rec('Roll one die twice: the first less the second', r, 6, 0, d > 0 ? '+' + d : 'nothing'); return d > 0 ? [AL(d)] : [note('No noise carried.')]; },
  alarmRoll(c, s, h){ const r = h.roll(2), t = r[0] + r[1] + 3, F = F0(c), hit = t <= num(F.alarm); h.rec('Roll two dice and add 3, against your Alarm Value', r, 6, 3, hit ? 'Heard' : 'Unnoticed'); h.say(c, `${t} against your Alarm Value of ${num(F.alarm)}.`); return [to(hit ? 222 : 133)]; },
  alarm377(c, s, h){ const r = h.roll(2), t = r[0] + r[1] + 4, F = F0(c), hit = t <= num(F.alarm); h.rec('Roll two dice and add 4, against your Alarm Value', r, 6, 4, hit ? 'Heard' : 'Unnoticed'); h.say(c, `${t} against your Alarm Value of ${num(F.alarm)}.`); return [to(hit ? 76 : 315)]; },
  heal(c, s, h){ const g = Math.min(num(s.n), Math.max(0, num(c.stI) - num(c.st))); c.st = num(c.st) + g; h.say(c, `+${g} Stamina: ${c.st}.`); return []; },
  charm(c, s, h){ F0(c).charmFrom = String(s.from || c.g.sec); return [drop('Charm of Disruption'), to(253)]; },
  charmGo(c, s, h){ const M = {'66':69, '204':98, '245':69, '250':338, '293':84, '358':338}, f = F0(c).charmFrom, t = M[f];
    if(t) return [to(t)]; return [note('The Charm has no effect here: it is spent for nothing. You go back to where you were.'), to(f || 1)]; },
  spearW(c, s, h){ return [{t:'wpnAdd', w:{n:'Ivory Spear of Qadarnai', dmg:2, spear:true}}]; },
  halberd(c, s, h){ c.sorW = {n:'Hachiman halberd', dmg:2}; h.say(c, 'You take up the halberd and leave your old weapon.'); return []; },
  dropWeapon(c, s, h){ if(c.sorW) h.say(c, `You drop your ${c.sorW.n}.`); c.sorW = null; return []; },
  sharpen(c, s, h){ const w = c.sorW; if(w && !w.spear){ w.dmg = 3; w.n = 'Sharpened sword'; h.say(c, 'Your sword is sharpened: 3 damage a wound from now on.'); } return []; },
  rnd42(c, s, h){ return [to(num(F0(c)._fRounds) <= 7 ? 226 : 284)]; },
  skel6(c, s, h){ const F = F0(c), L = F._foeSts || [], foes = [foe('First Skeleton Warrior', 9, 8, {u:1}), foe('Second Skeleton Warrior', 9, 8, {u:1})].map((x, i) => Object.assign(x, {st:L[i] != null ? L[i] : x.st})).filter(x => x.st > 0);
    if(!foes.length) return [to(104)]; return [note('Six Attack Rounds are gone: fight on.'), fight(foes, {win:104, flee:{to:[to(159)]}})]; },
  z379(c, s, h){ return [fight([foe('First Undead Guard', 7, 9, {u:1}), foe('Second Undead Guard', 6, 10, {u:1})], {skMod:-num(s.pen), win:[K('w379')], note:num(s.pen) ? 'You are trembling: Skill \u22121 in this fight' : ''})]; },
  w379(c, s, h){ const L = c.g.lastFight || {}; return [to(num(L.lost) >= 2 ? 188 : 384)]; },
  /* shops and bets */
  shop64(c, s, h){ const F = F0(c), o = [];
    if(!h.has(c, 'Puffball') && num(c.gold) >= 45) o.push(['A Puffball: 45 Gold Pieces', [gold(-45), item('Puffball'), fn('shop64')]]);
    if(num(F.heal64) < 2 && num(c.gold) >= 30) o.push(['A Potion of Healing: 30 Gold Pieces', [gold(-30), fn('buyHeal'), fn('shop64')]]);
    if(!h.has(c, 'Ring of Skill') && num(c.gold) >= 70) o.push(['The Ring of Skill: 70 Gold Pieces', [gold(-70), item('Ring of Skill'), sk(1, 'the Ring of Skill', {init:1}), fn('shop64')]]);
    if(!h.has(c, 'Fine armor') && num(c.gold) >= 65) o.push(['The suit of fine armor: 65 Gold Pieces', [gold(-65), item('Fine armor'), fn('shop64')]]);
    o.push(['Talk to the innkeeper', [to(34)]], ['Talk to the farmers', [to(135)]], ['You have done talking', [to(273)]]);
    return [ch(`The merchant\u2019s goods. Gold ${num(c.gold)}.`, ...o)]; },
  buyHeal(c, s, h){ const F = F0(c); F.heal64 = num(F.heal64) + 1; F.healPot = num(F.healPot) + 1; return [item('Potion of Healing')]; },
  shop105(c, s, h){ const o = [];
    if(!F0(c).p105 && num(c.gold) >= 15) o.push(['Three Provisions: 15 Gold Pieces', [gold(-15), prov(3), flag('p105'), fn('shop105')]]);
    if(!F0(c).s105 && num(c.gold) >= 50) o.push(['The Potion of Skill: 50 Gold Pieces', [gold(-50), flag('s105'), sk(1, 'the Potion of Skill', {init:1}), fn('shop105')]]);
    o.push(['Stay to hear Garond sing', [to(333)]], ['Carry on towards Keladon', [to(165)]]);
    return [ch(`The merchant\u2019s cart. Gold ${num(c.gold)}.`, ...o)]; },
  bet137(c, s, h){ return [{t:'num', q:'How many Gold Pieces will you bet?', min:0, max:num(c.gold), k:'bet', btn:'Bet', simAns:Math.min(5, num(c.gold))}, fn('bet137b')]; },
  bet137b(c, s, h){ const F = F0(c), b = Math.min(num(F.bet), num(c.gold)); F.bet = b; c.gold = num(c.gold) - b; h.say(c, `You stake ${b} Gold Pieces.`); return [ch('Which fighter do you back?', ['Grom the Ogre', [to(387)]], ['Baracas', [to(248)]])]; },
  betWin(c, s, h){ const F = F0(c), b = num(F.bet); delete F.bet; c.gold = num(c.gold) + 2 * b; h.say(c, `You collect ${2 * b} Gold Pieces.`); return []; },
  betLose(c, s, h){ delete F0(c).bet; return []; },
  wrestle(c, s, h){ F0(c).wr = {you:num(c.st), him:15, rnd:0}; h.say(c, 'You wrestle Baracas (Skill 10, Stamina 15). Weapons do not count, and Stamina lost here comes back afterwards.'); return [fn('wrR')]; },
  wrR(c, s, h){ const W = F0(c).wr; W.rnd++; const b = h.roll(2), y = h.roll(2), B = b[0] + b[1] <= 10, Y = y[0] + y[1] <= num(c.sk);
    h.rec(`Wrestling round ${W.rnd}: Baracas, then you`, b.concat(y), 6, 0, (B ? 'hold' : 'no hold') + ', ' + (Y ? 'you succeed' : 'you fail'));
    if(B && !Y){ W.you -= 5; h.say(c, `He has you in a hold and you cannot break it: \u22125, your wrestling Stamina ${W.you}.`); }
    else if(!B && Y){ W.him -= 5; h.say(c, `You get him in a lock: Baracas \u22125, ${Math.max(0, W.him)}.`); }
    else h.say(c, B ? 'He gets a hold, but you break it.' : 'Neither of you gets a grip.');
    if(W.you <= 0){ delete F0(c).wr; return [note('Baracas beats you.'), to(347)]; }
    if(W.him <= 0){ delete F0(c).wr; return [to(227)]; }
    return [fn('wrR')]; },
  wrestleWin(c, s, h){ c.gold = num(c.gold) + 25; h.say(c, 'You collect 25 Gold Pieces.'); return []; },
  /* fights that stop and go on */
  thrFight(c, s, h){ const F = F0(c), stv = F.thrSt != null ? F.thrSt : 13; return [fight(foe('Thrasher', 7, stv), {onRound:'thrash', win:[fn('thrClr'), to(92)], note:'If the Thrasher rolls 11 or 12 for its Attack Strength, its tail sweeps you down'})]; },
  thrClr(c, s, h){ delete F0(c).thrSt; return []; },
  thrash(c, st, f, h){ const d = (f.fd || {})[0] || []; if(d.length === 2 && d[0] + d[1] >= 11 && f.foes[0].st > 0){ F0(c).thrSt = f.foes[0].st; return [to(152)]; } },
  golemFight(c, s, h){ const F = F0(c), stv = F.golSt != null ? F.golSt : 17; return [fight(foe('Rock Golem', 9, stv), {onHit:'golem', win:[fn('golClr'), to(316)], note:'Each time you hit it, roll a die: on a 1 it strikes back with lightning'})]; },
  golClr(c, s, h){ delete F0(c).golSt; return []; },
  golem(c, st, f, r, h){ if(!r) return {label:'Roll one die after your blow', n:1}; if(r[0] === 1 && f.foes[0].st > 0){ F0(c).golSt = f.foes[0].st; h.say(c, 'A 1: the Golem\u2019s eyes blaze.'); return {end:[to(276)]}; } h.say(c, `${r[0]}: fight on.`); },
  lotFight(c, s, h){ const F = F0(c); F.bite = 0; F.lotSet = s.set; F.lotPen = num(s.pen);
    const V = s.set === 'weak' ? [foe('First Vampire', 5, 5, {u:1}), foe('Second Vampire', 5, 5, {u:1}), foe('Lady Lotmora', 9, 11, {u:1, lot:1})] : [foe('First Vampire', 7, 9, {u:1}), foe('Second Vampire', 6, 8, {u:1}), foe('Lady Lotmora', 11, 18, {u:1, lot:1})];
    if(s.set === 'kando') V.push(foe('Kandogor', 7, 7, {kando:1}));
    const o = {mode:'all', lot:1, skMod:-num(s.pen), onWound:'bite', win:s.set === 'kando' ? 257 : 386, note:'Whenever Lady Lotmora wounds you, roll a die: on 1 or 2 her bite costs you 1 Skill until the fight is won'};
    if(s.set === 'kando') o.postRound = 'kando';
    if(s.rounds){ o.rounds = s.rounds; o.after = 363; }
    return [fight(V, o)]; },
  bite(c, st, f, r, h){ const x = f.foes.find(y => y.id === (f.pend || {}).from); if(!x || !x.lot) return; if(!r) return {label:'Roll one die: does Lady Lotmora bite?', n:1};
    if(r[0] <= 2){ F0(c).bite = num(F0(c).bite) + 1; h.say(c, `${r[0]}: her fangs pierce you: Skill \u22121 for this fight (\u2212${F0(c).bite} in all).`); } else h.say(c, `${r[0]}: no bite.`); },
  kando(c, st, f, r, h){ const k = f.foes.find(x => x.kando); if(k && k.st > 0 && k.st <= 3){ k.st = 0; h.say(c, 'Kandogor, down to 3 Stamina or less, steps back to watch.'); } },
  lotNight(c, s, h){ const F = F0(c), L = F._foeSts || [], base = [foe('First Vampire', 5, 5, {u:1}), foe('Second Vampire', 5, 5, {u:1}), foe('Lady Lotmora', 9, 11, {u:1, lot:1})];
    const foes = base.map((x, i) => Object.assign(x, {st:L[i]})).filter(x => num(x.st) > 0).map(x => Object.assign(x, {sk:x.sk + 2, st:x.st + 5}));
    if(!foes.length) return [to(386)];
    return [fight(foes, {mode:'all', lot:1, skMod:-num(F.lotPen), onWound:'bite', win:386, note:'Night has fallen: each Vampire has +2 Skill and +5 Stamina'})]; },
  mortisDam(c, s, h){ return [ch('Lord Mortis climbs the dam towards you.', ['Use an item against him', [to(145)]], ['Invoke the Charm of Disruption', [K('charm', {from:'250'})], 'has:Charm of Disruption'], ['Face him', [RES([fn('mortis', {fail:0})], [fn('mortis', {fail:1})])]])]; },
  mortis(c, s, h){ return [fight(foe('Lord Mortis', 10, 20, {u:1}), Object.assign({skMod:-1, win:400, note:num(s.fail) ? 'Your fear takes 1 off your Skill, and every blow you land does only 1 damage' : 'Your fear takes 1 off your Skill'}, num(s.fail) ? {dmg:1} : {}))]; },
  /* round hooks */
  drain1(c, st, f, r, h){ if(f.foes.some(x => x.st > 0) || true){ h.chg(c, 'st', -1, {quiet:true}); h.say(c, `The staff drains you: \u22121, Stamina ${num(c.st)}.`); } },
  whip(c, st, f, r, h){ const fd = f.fd || {}; for(const x of f.foes){ const d = fd[x.id]; if(x.st > 0 && d && d.length === 2 && d[0] + d[1] >= 11){ h.chg(c, 'st', -1, {quiet:true}); h.say(c, `${x.n} rolled ${d[0] + d[1]}: its tail lashes you, \u22121.`); } } },
  archers(c, st, f, r, h){ const live = f.foes.filter(x => x.st > 0), tgt = live[0], sh = live.slice(1); if(!sh.length || !tgt) return;
    if(!r) return {label:`Roll two dice for each archer who shoots (${sh.length})`, n:2 * sh.length};
    for(let i = 0; i < sh.length; i++){ const t = r[2 * i] + r[2 * i + 1]; if(t <= 7){ h.chg(c, 'st', -1, {quiet:true}); h.say(c, `${t}: an arrow hits you, \u22121.`); } else { tgt.st -= 1; h.say(c, `${t}: the arrow hits ${tgt.n}, \u22121.`); } } },
  centaur(c, st, f, r, h){ if(!f.foes.some(x => x.st > 0)) return; if(!r) return {label:'Roll one die for the Centaur\u2019s javelin', n:1};
    const v = r[0]; if(v === 1){ h.chg(c, 'st', -2, {quiet:true}); h.say(c, '1: the javelin hits you, \u22122.'); } else if(v >= 4){ f.foes[0].st -= 2; h.say(c, `${v}: the javelin hits the wolves, \u22122.`); } else h.say(c, `${v}: the javelin misses.`); },
  guardian(c, st, f, r, h){ if(!r) return {label:'Roll one die for the luck of your blow', n:1}; const x = f.foes[0];
    if(r[0] <= 4){ x.st += 1; h.say(c, `${r[0]}: a ludicrous mischance: 1 less damage.`); } else { x.st -= 1; h.say(c, `${r[0]}: a preposterous stroke of fortune: 1 more damage.`); } },
  two(c, st, f, h){ const live = f.foes.filter(x => x.st > 0); live.forEach((x, i) => { x.skNow = i < 2 ? null : -50; }); }
};
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), fn('setup43'), to(1));
const book0 = {id:'ff:43', sys:'ff', title:'The Keep of the Lich-Lord', series:'Fighting Fantasy', start:'start', S, fn:fnx, rulings:[], prov0:10, gold0:0, potion:false, kit:['Sword', 'Leather armor', 'Backpack', 'Map of Stayng Island', 'Ring of Communing'],
  fnDice:{resT:(c, st) => [num(F0(c).resPot) > 0 ? 'The Potion of Resolve: tap to pass this test' : (st.q || 'Test your Resolve'), 2, ''], alarmRoll:() => ['Roll two dice against your Alarm Value', 2, ''], alarm377:() => ['Roll two dice against your Alarm Value', 2, ''], al355:() => ['Roll one die twice', 2, ''], wrR:() => ['Roll for this round of wrestling', 4, '']},
  kitText:'A sword, leather armor, a backpack with Provisions for ten meals, a map of Stayng Island, and the Ring of Communing with three charges.',
  startLine:'Lord Mortis has risen from his tomb and taken Bloodrise Keep: you must destroy him.',
  begin(c){ const F = F0(c); if(F.res == null){ F.res = F.resI = 8; F.resNew = 1; } if(F.ring == null) F.ring = 3; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'dmg' && x && x.u && c.sorW && c.sorW.spear && !st.noSpear) return v * 2;
    if(kind === 'dmg' && st.dmg != null) return num(st.dmg) * (x && x.u && c.sorW && c.sorW.spear && !st.noSpear ? 2 : 1);
    if(kind === 'foeDmg' && hasI(c, 'Fine armor')) return Math.max(1, v - 1);
    if(kind === 'foe' && x && x.u && hasI(c, 'Polished Shield') && f && undeadOf(f) === x) return v - 1;
    if(kind === 'sk' && st.lot) return v - num(F.bite);
    return v; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const o = [];
    if(hasI(c, 'Elixir of Lhyss')) o.push(['Drink the Elixir of Lhyss', [drop('Elixir of Lhyss'), callTo(35)]]);
    if(hasI(c, 'Potion of Healing') && num(c.st) < num(c.stI)) o.push(['Drink a Potion of Healing', [fn('drinkHeal')]]);
    if(hasI(c, 'Healing herbs') && num(c.st) < num(c.stI)) o.push(['Use the healing herbs', [drop('Healing herbs'), fn('heal', {n:6})]]);
    if(hasI(c, 'Charm of Disruption')) o.push(['Invoke the Charm of Disruption', [fn('charm')]]);
    return o; },
  test(c, t){ const F = F0(c), seen = n => !!(c.g && c.g.seen && c.g.seen[n]);
    if(t === 'khall' || t === 'khall3') return ['37', '38', '71', '251', '291'].every(n => sTest(c, 'seen:' + n));
    let m = /^prov:(\d+)$/.exec(t); if(m) return num(c.prov) >= +m[1]; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c); const r = [['RESOLVE', String(num(F.res))], ['Alarm Value', String(num(F.alarm))], ['Ring of Communing', `${num(F.ring)} charge${num(F.ring) === 1 ? '' : 's'}`]];
    if(num(F.resPot)) r.push(['Potion of Resolve', `${F.resPot} test${F.resPot === 1 ? '' : 's'} left`]); return r; }
};
fnx.golemWin = (c, s, h) => [lk(3, 'the favor of Lhyss', {init:1}), sk(1, 'the favor of Lhyss'), st(4, 'the favor of Lhyss')];
fnx.sb = (c, s, h) => { const F = F0(c), d = num(s.mace) ? 2 : 1; let stv = 10; if(F.free2){ delete F.free2; stv -= 2 * d; h.say(c, `You took it by surprise: the first two Attack Rounds are yours (\u2212${2 * d}).`); }
  return [fight(foe('Skull Beast', 9, stv), num(s.mace) ? {win:267, note:'The iron mace smashes its brittle shell: normal damage'} : {noLuck:true, dmg:1, noSpear:true, win:267, note:'Its shell is so hard you do only 1 damage, and Luck cannot add to it'})]; };
fnx.drinkHeal = (c, s, h) => { const F = F0(c); F.healPot = Math.max(0, num(F.healPot) - 1); c.st = num(c.stI); h.say(c, `The Potion of Healing: Stamina ${c.st}.`); return [drop('Potion of Healing')]; };
fnx.charmGo253 = fnx.charmGo;
const sTest = (c, t) => { const m = /^seen:(\S+)$/.exec(t); return !!(m && c.g && ((c.maps||{})[c.g.book]||{n:{}}).n[m[1]]); };
window.BOOKS.ff43 = book0;
})();
