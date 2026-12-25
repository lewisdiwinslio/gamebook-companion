/* Robin Waterfield, Phantoms of Fear (Fighting Fantasy 28, Puffin, 1987). Sections 1 to 400.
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
const pw = (n, why) => fn('pwChg', {n, why});
const cast = (lab, n) => [`Cast ${lab} (1 Power)`, [pw(-1, lab), to(n)], 'n:pw>=1'];
def(1, ch('The statue points down two ways.', ['Look on', 2]));
def(2, ch('Two swords stick in the turf.', ['Take the left-hand sword, towards the forest\u2019s health', 306], ['Take the right-hand sword, towards the blight', 67]));
def('2b', lk(1, 'sowing discontent'), ch('A junction east down the passage.', ['Turn right', 123], ['Turn left', 310]));
def(3, ch('A taut rope into the mist.', ['Use the rope to cross', 26], ['Wait a while', 345]));
def(4, ch('A black squirrel.', ['Follow it to find nuts', 339], ['Carry on north', 275]));
def(5, SK(337, 374, 'Roll two dice: your Skill or less'));
def(6, ch('A trail tending to your left.', ['Follow the trail', 69], ['Continue through the trackless trees', 321]));
def(7, fight(foe('Bhorket', 8, 11), {onRound:'bhorket', win:373, note:'If the Bhorket wins two Attack Rounds in a row, you tumble down the slope: 1 extra Stamina.'}));
def(8, to(27));
def(9, ch('A huge crowd of faces.', ['Talk to somebody', 254], ['Do not', 235]));
def(10, flag('itch'), sk(-1, 'the itching spores'), note('Skill -1 until you find a way to rid yourself of the spores.'), to(311));
def(11, lk(-1, 'the wrong door'), ch('The door is locked.', ['Try another door (as before)', 'dblRoom'], ['Walk on up the corridor', 217]));
def(12, fight(foe('Giant Scorpions', 6, 6), {onRound:'lostCount', win:[fn('scorpions'), to(376)], note:'For every Attack Round you lose: after the fight, cut out the poison (2 Stamina) or find Alaba root (1 Luck).'}));
def(13, ch('The door does not seem locked.', ['Barge it down', 43], ['Creep quietly in', 70]));
def(14, fight([foe('First Orc', 7, 6), foe('Second Orc', 6, 6)], {win:92}));
def(15, ch('A fordable creek.', ['Wade through and continue north', 268], ['Follow the creek upstream to the west', 111]));
def(16, end('dead', 'Shot down with crossbow bolts in the tunnel.'));
def(17, end('dead', 'You fall into the Demonic Planes.'));
def(18, callTo(50), to(399));
def(19, fight([foe('Dark Elf', 8, 7), foe('Wounded Dark Elf', 5, 4)], {mode:'all', win:392}));
def(20, to(360));
def(21, SK(102, 140, 'Roll two dice: your Skill or less'));
def(22, ch('The door is locked.', ['Try a key', 359, 'has:Key'], ['Try another door (roll another double)', 'dblRoom'], ['Walk on up the passage', 217]));
def(23, fn('dreamEnd', {win:1}), iff('f:wildAlive', to(215), to(116)));
def(24, ch('A stout wooden door on your right.', ['Carry on north', 274], ['Find out what is beyond the door', 13]));
def(25, ch('Dawn is a couple of hours away.', ['Go back to sleep', 120], ['Climb down and resume your journey', 169]));
def(26, R6([[1, 2, 82], [3, 4, 312], [5, 6, 353]], 'Your grip is going: roll one die'));
def(27, lk(1, 'traces of Good'), to(84));
def(28, item('Antler-horn (twelve branches)'), lk(1, 'the stags\u2019 gift'), to(383));
def(29, fight(foe('Giant Bloodhawk', 7, 12), {win:332}));
def(30, end('dead', 'The Goblins make short work of you.'));
def(31, item('Silver Branch (twenty-two branches)'), to(259));
def(32, ch('The Riddling Reaver lets you take one item.', ['A pouch of medicinal herbs', [item('Pouch of Herbs'), to(109)]], ['A twelve-branched antler-horn', [item('Antler-horn (twelve branches)'), to(109)]], ['A net', [item('Net'), to(109)]], ['A pair of boar\u2019s tusks', [item('Boar\u2019s Tusks'), to(109)]]));
def(33, flag('ice33'), ch('The cook\u2019s freezer.', ['Take a lump of ice', [item('Lump of Ice'), 'dblRoom']], ['Try another door', 'dblRoom'], ['Walk on up the corridor', 217]));
def(34, end('dead', 'Cut to pieces while invisible.'));
def(35, ch('An unknown tunnel.', cast('Finding', 218), ['Risk it without a spell', 279]));
def(36, ch('The Goblin lets you pass.', ['The door to your right', 119], ['The door to your left', 330]));
def(37, pw(-1, 'Levitation'), to(308));
def(38, to(369));
def(39, ch('Nothing useful among the instruments.', ['Take the passage north', 351], ['Turn right and walk east', 255]));
def(40, pw(1, 'the vision'), to(231));
def(41, pw(-2, 'a spell in a dream'), to(380));
def(42, fight(foe('Ferryman', 8, 10), {onRound:'ogreDbl6', win:100, note:'If the Ogre ever rolls a double 6, he knocks you off the boat.'}));
def(43, iff('st>=15', to(189), [st(-1, 'a bruised shoulder'), to(14)]));
def(44, ch('The door is locked.', ['Try a key', 280, 'has:Key'], ['Roll for another room', 'dblRoom'], ['Continue up the passage', 217]));
def(45, pw(-1, 'the storm'), to(164));
def(46, fn('dream', {foe:'Hoatzin', p:12, y:340, n:293}));
def(47, ch('A heavy foot on your neck.', ['Throw your sword away', 375], ['Resist', 125]));
def(48, ch('The path forks round a hill.', ['Go left', 208], ['Go right', 186]));
def(49, to(144));
def(50, R6([[1, 1, '50f'], [2, 2, [fight(foe('Wolf', 7, 6), {win:'50f'})]], [3, 3, [fight(foe('Moose', 6, 12), {win:'50f'})]], [4, 4, [fight(foe('Bear', 7, 14), {win:'50f'})]], [5, 5, [fight(foe('Forest Giant', 9, 9), {win:'50f'})]], [6, 6, '50f']], 'Roll one die for a forest creature'));
def('50f', {t:'dice', d:'2d6', k:'food', q:'Roll two dice for meals of Provisions'}, fn('foodAdd'), ret);
def(51, ch('Signs of another humanoid.', cast('Finding westward', 148), ['Press on regardless', 349], ['Turn back north', 227]));
def(52, end('dead', 'The Angaroc drains your life-force.'));
def(53, fn('morpheus'));
def(54, end('dead', 'Cut to pieces by the Lizard Man platoon.'));
def(55, st(4, 'the larder'), ch('A larder.', ['Try another door', 'dblRoom'], ['Carry on up the passage', 217]));
def(56, ch('Three Wolves circle you.', cast('Levitation', 103), cast('Fire', 273), ['Fight them without a spell', 79]));
def(57, to(239));
def(58, end('dead', 'Your body is obliterated while you dream.'));
def(59, pw(1, 'the stuff of legends'), ch('The travellers from Kalagar.', ['Tell them of your mission', 209], ['Do not', 236]));
def(60, to(193));
def(61, to(386));
def(62, to(161));
def(63, lk(1, 'hiding your intrusion'), drop('Key'), to(274));
def(64, ch('Rivers through a dream landscape.', ['Follow the river west', 313], ['East', 226], ['North', 365], ['North-east', 9]));
def(65, fn('dreamEnd', {win:1}), to(172));
def(66, end('dead', 'Frogmarched to Ishtra\u2019s dungeons.'));
def(67, ch('The stench of the pit.', ['Continue with the dream', 395], ['Choose to wake up', 380]));
def(68, to(320));
def(69, ch('A fenced-off holly thicket.', ['Go in', 122], ['Avoid it', 321]));
def(70, luck(189, 14));
def(71, pw(-1, 'Illusion'), luck(185, 157));
def(72, st(-2, 'the Golem\u2019s surprise'), fight(foe('Quartz Golem', 10, 18), {flee:{to:180, after:2}, win:121}));
def(73, fn('morpheusDrain'));
def(74, ch('The stags will not respond.', ['Carry on up the valley', 383], ['Investigate the pile of bones', 135]));
def(75, pw(2, 'the underwater realm'), to(105));
def(76, pw(2, 'the eye of the storm'), to(25));
def(77, fight(foe('Goblin', 5, 5), {win:[ch('A junction east down the passage.', ['Turn right', 123], ['Turn left', 310])]}));
def(78, end('dead', 'The portcullis smashes down on you.'));
def(79, fight([foe('First Wolf', 7, 6), foe('Second Wolf', 6, 6), foe('Third Wolf', 6, 8)], {win:314}));
def(80, to(338));
def(81, stDieS('the stake trap'), ch('Dusk: make camp.', ['Sleep in a hollow under a fallen tree', 335], ['Climb another vast tree', 133]));
def(82, st(-1, 'the polluted water'), SK(353, 161, 'Roll two dice: your Skill or less'));
def(83, lk(-1, 'the wrong direction'), to(171));
def(84, ch('Four tunnels to choose from.', ['The northern tunnel', 281], ['The western one', 333]));
def(85, fn('angaroc', {y:168}));
def(86, fn('dream', {foe:'Tree', p:16, y:23, n:287}));
def(87, ch('The Weevil Man.', ['A spell to fight the Weevil Man', 352, 'n:pw>=1'], ['A spell to avoid a fight', 271, 'n:pw>=1']));
def(88, ch('A glade to your left.', ['Turn left towards the glade', 141], ['Carry on north', 4]));
def(89, ch('A peaceful deer in a clearing.', ['Investigate', 240], ['Do not', 146]));
def(90, ch('A door with no keyhole.', ['Go along the east passage', 179], ['Return and take the more northerly eastward passage', 132]));
def(91, ch('The eye of the storm.', ['Run for your life', 45], ['Stay where you are', 164]));
def(92, ch('A bowl numbered 9, and a key behind the door.', ['Take the bowl', [item('Wooden Bowl (9)')]], ['Leave it', []]), ch('The key behind the door.', ['Take the key', [item('Key')]], ['Leave it', []]), ch('Leaving the room.', ['Lock the door behind you', 63, 'has:Key'], ['Make your way north', 274]));
def(93, pw(-1, 'the evil blast'), sk(-1, 'the evil blast'), st(-2, 'the evil blast'), to(57));
def(94, R6([[1, 3, 52], [4, 6, 242]], 'Struggle to change your dream: roll one die'));
def(95, pw(-1, 'Finding'), ch('A neutral animal aura.', ['Carry on through the valley', 282], ['Retreat and find another route', 383]));
def(96, end('dead', 'The poisoned dart kills you.'));
def(97, pw(-1, 'Protect'), luck(185, 157));
def(98, fn('riddle', {q:'The number is in the words of the rhyme. Which paragraph?', k:'pix', ok:32, bad:'98b'}));
def('98b', note('You cannot find the number, so you stay dangling over the pool. The Pixies tire of the game at last.'), to(32));
def(99, ch('Morpheus squats in his cavern.', ['Attack him', 343], ['Do not', 285]));
def(100, ch('A junction west of the river.', ['Go north', 317], ['Go west', 130]));
def(101, ch('The stags may grant you one boon.', ['Their company and protection', 74], ['A gift', 28], ['How to defeat Ishtra', 248], ['The best route to Ishtra\u2019s pit', 225]));
def(102, fight(foe('Banshee', 9, 8), {win:[ch('The Banshee is dead.', ['See where its cavern leads', 195], ['Return to the junction and head east', 388])]}));
def(103, pw(-1, 'Levitation'), note('Your prods cost two of the Wolves 2 Stamina each.'), fight([foe('First Wolf', 7, 4), foe('Second Wolf', 6, 4), foe('Third Wolf', 6, 8)], {win:314}));
def(104, fight(foe('Squirrels', 7, 8), {win:332}));
def(105, ch('The river goes underground.', ['Follow it underground', 196], ['Remain overground', 368]));
def(106, st(2, 'the clear water'), to(160));
def(107, ch('Which Dark Elf clan?', ['Mirisgroth', 155], ['Tesarath', 223], ['Camcarneyar', 8]));
def(108, luck(38, 96));
def(109, fn('pixieItem'), {t:'dice', d:'1d6', k:'wet', q:'Roll one die: the dunking spoils your Provisions'}, fn('wetFood'), to(171));
def(110, ch('A pendant with a green stone.', ['Put on the pendant', [item('Green Pendant')]], ['Leave it', []]), ch('Next?', ['Roll away the boulder after all', 370], ['Carry on across the cavern', 61]));
def(111, ch('The creek becomes a bog.', ['Plough on through the mire', 246], ['Turn south for a while', 284]));
def(112, to(258));
def(113, fight(foe('Cook', 6, 10), {win:379}));
def(114, to(386));
def(115, luck(210, 177));
def(116, to(89));
def(117, ch('Not enough Power to change.', ['Continue down the mountain', 219], ['Enter the mouth of the volcano', 174], ['Force yourself to wake up', 3]));
def(118, ch('Dusk: make camp.', ['Sleep in a hollow under a fallen tree', 335], ['Climb another vast tree', 133]));
def(119, ch('A passage to the kitchen.', ['Wait a while, then return to the dining-hall', 221], ['Enter the kitchen', 233]));
def(120, to(169));
def(121, iff('has:Two-handed Axe', [], [flag('blunt'), note('Your sword is notched: Attack Strength -1 for the rest of the adventure.')]), to(68));
def(122, ch('Crawl under the holly?', ['Make the attempt', 277], ['Avoid the area', 321]));
def(123, ch('Imposing double doors.', ['Open them and step in', 176], ['Walk back past the junction', 310]));
def(124, ch('A skeleton under your entrance.', ['Examine the corpse', 295], ['Do not', 61]));
def(125, end('dead', 'The two-handed axe descends on your skull.'));
def(126, ch('Arrange the six objects.', ['Like next to like', 367], ['Like opposite like', 173]));
def(127, {t:'dice', d:'2d6', k:'fb', q:'Roll two dice: less than your Skill hits'}, iff('fbHit', to(332), to(29)));
def(128, end('dead', 'Ishtra sucks out your Power: you join his army as an Undead Elf.'));
def(129, to(298));
def(130, fight([foe('First Prowler', 8, 7), foe('Second Prowler', 7, 6)], {win:[ch('The breeding-pens.', ['Destroy as many grubs as you can', 276], ['Walk back and turn north', 317])]}));
def(131, iff('n:pw>=14', to(49), to(20)));
def(132, ch('A junction.', ['Turn right', 123], ['Turn left', 310]));
def(133, R6([[1, 3, [st(-1, 'a winding fall')]], [4, 6, [st(-4, 'cracked ribs')]]], 'A branch breaks: roll one die'), to(335));
def(134, ch('The beast is about to dive.', ['Stay on its back', 391], ['Jump off', 147]));
def(135, st(-4, 'the stags\u2019 anger'), lk(-1, 'a foolish act'), to(383));
def(136, R6([[1, 4, 220], [5, 6, 316]], 'Roll one die'));
def(137, st(-1, 'a crack on the head'), fn('dreamEnd'), to(372));
def(138, end('dead', 'The green stone stops your heart.'));
def(139, lk(1, 'Galana\u2019s message'), pw(1, 'Galana\u2019s message'), to(303));
def(140, st(-2, 'the Banshee\u2019s claws'), fight(foe('Banshee', 9, 8), {win:[ch('The Banshee is dead.', ['See where its cavern leads', 195], ['Return to the junction and head east', 388])]}));
def(141, st(4, 'a single meal'), ch('Rest against a log.', ['Stay awake', 363], ['Drift into the dream world', 203]));
def(142, to(188));
def(143, iff('has:Two-handed Axe', to(16), to(381)));
def(144, ch('Alone on the featureless plain.', ['Wait to see what happens', 341], ['Start walking', 91]));
def(145, to(310));
def(146, iff('f:eric', to(323), to(229)));
def(147, to(371));
def(148, pw(-1, 'Finding'), ch('An impersonal danger ahead.', ['Continue west, cautiously', 187], ['Turn back north', 227]));
def(149, pw(-1, 'the tidal wave'), to(105));
def(150, ch('A special valley.', cast('Finding', 95), ['Continue through the valley', 282], ['Retreat and find another route north-west', 383]));
def(151, ch('A cavern with a pile of ancient bones.', ['Go over to the bones', 27], ['Carry on watching', 304]));
def(152, item('Amber (20)'), ch('The Wild Man invites you to stay.', ['Accept', 86], ['Decline and leave through the hollies', 321]));
def(153, pw(-1, 'striking at your family'), to(231));
def(154, pw(-1, 'Protect'), to(332));
def(155, end('dead', 'Executed on the spot as a spy.'));
def(156, fight(foe('Shikara', 8, 8), {dmg:1, win:73, note:'Her scaly skin takes only 1 Stamina from each wound.'}));
def(157, st(-2, 'the hatchet'), to(308));
def(158, fight(foe('Slime Monster', 7, 13), {win:6}));
def(159, iff('n:pw>=18', to(260), to(283)));
def(160, R6([[1, 5, 31], [6, 6, 296]], 'The fairies\u2019 temptation: roll one die'));
def(161, end('dead', 'Swept downstream into the river.'));
def(162, ch('The Weevil Man\u2019s hatchet.', ['Take it', [item('Hatchet'), to(383)]], ['Leave it', 383]));
def(163, to(143));
def(164, pw(2, 'the eye of the storm'), to(253));
def(165, luck(190, 62));
def(166, end('dead', 'The Wild Man lops off your arm.'));
def(167, iff('n:pw>=22', to(201), to(292)));
def(168, iff('n:pw>=18', to(242), to(94)));
def(169, ch('Lake Nekros lies to the east.', ['Head west', 10], ['Head south-west', 366]));
def(170, ch('The lone Goblin.', ['Fight him', 77], ['Do not', '2b']));
def(171, ch('An Arctolyce charges you.', ['Spend 1 Power on Fire or Weaken (its Stamina -4)', [pw(-1, 'Fire or Weaken'), fight(foe('Arctolyce', 9, 12), {win:383})], 'n:pw>=1'], ['Fight it', [fight(foe('Arctolyce', 9, 16), {win:383})]]));
def(172, ch('Which way?', ['North-west', 150], ['South-west', 83]));
def(173, iff('pwUp', to(234), to(367)));
def(174, pw(1, 'the lava'), to(80));
def(175, to(57));
def(176, ch('A Goblin demands your business.', ['On your way to the kitchen', 299], ['Coming from the kitchen', 30]));
def(177, pw(-2, 'the jaws'), to(288));
def(178, ch('Yaztromo\u2019s message.', ['Go west', 300], ['Go north-west', 18]));
def(179, lk(-1, 'walking in circles'), ch('A crossroads you recognize.', ['Head directly east', 112], ['Take the narrow tunnel and the more northerly passage', 315]));
def(180, to(68));
def(181, ch('A cave with gnawed bones.', ['Spend the night here', 357], ['Look elsewhere', 261]));
def(182, fight(foe('Skeleton Spirit', 8, 6), {win:61}));
def(183, lk(2, 'vital information'), to(89));
def(184, fight([foe('First N\u2019yadach', 6, 8), foe('Second N\u2019yadach', 6, 7)], {mode:'all', win:24}));
def(185, to(308));
def(186, fn('chasms', {y:397, n:17}));
def(187, luckM(118, 81, -2));
def(188, ch('A sign: DANGER.', ['Go straight ahead', 21, '!seen:21'], ['Go right', 388]));
def(189, fight(foe('Orc Guard', 7, 6), {firstSk:6, win:92}));
def(190, pw(1, 'clearing the lava'), to(80));
def(191, fight(foe('Roots', 6, 12), {hatchet:true, win:6}));
def(192, ch('A sabre-toothed monster.', ['Fight it', 40], ['Do not', 153]));
def(193, fight([foe('Troll', 9, 9), foe('Ogre', 8, 10)], {mode:'all', win:39}));
def(194, end('dead', 'Poison splashes on your hand.'));
def(195, item('Crystal Ball (30)'), ch('A crystal ball: Ride the winds of time.', ['Look in it now', 318], ['Pack it and walk east', 388]));
def(196, ch('A horrible oppression ahead.', ['Run back', 272], ['Persevere', 85]));
def(197, stDieS('the stakes'), to(265));
def(198, ch('A Tree Devil reaches for your eyes.', ['Struggle against your bonds', 389], ['Do not', 289]));
def(199, lk(2, 'the clear water'), st(2, 'the clear water'), iff('f:itch', [unflag('itch'), sk(1, 'washing off the spores')], []), to(160));
def(200, pw(-1, 'the acid nightmare'), to(310));
def(201, fn('duel', {foe:'Ishtra', sk:10, p:21, y:400, n:'201d'}));
def('201d', end('dead', 'Ishtra drains the last of your Power in the dream world.'));
def(202, end('dead', 'The parasite drains your Power.'));
def(203, sk(-1, 'the Bloodhawk\u2019s talons'), st(-2, 'the Bloodhawk\u2019s talons'), to(29));
def(204, R6([[1, 3, 388], [4, 6, 170]], 'Roll one die'));
def(205, pw(2, 'surviving the Trial'), lk(2, 'surviving the Trial'), to(48));
def(206, ch('A ramshackle hut inside the hollies.', ['Go up to the hut', 378], ['Lie here and watch', 47]));
def(207, pw(-1, 'Fire'), fight(foe('Weevil Man', 8, 7), {onRound:'weevil', win:[ch('The Weevil Man\u2019s hatchet.', ['Take it', [item('Hatchet'), to(308)]], ['Leave it', 308])], note:'The fireball has already cost him 4 Stamina.'}));
def(208, ch('A table of good things.', ['Believe the first man and eat', 270], ['Believe the second and refuse', 247]));
def(209, flag('traps'), to(298));
def(210, pw(1, 'escaping the jaws'), iff('n:pw>=18', to(260), to(283)));
def(211, fight(foe('Skeleton Spirit', 8, 6), {win:61}));
def(212, end('dead', 'Ishtra blasts you into oblivion.'));
def(213, fn('eagle', {y:278}));
def(214, ch('A featureless plain.', ['Wait to see what happens', 120], ['Start walking', 329]));
def(215, ch('Eric Rune-axe wants to come with you.', ['Accept his company', [flag('eric'), to(183)]], ['Refuse and go on alone', 116]));
def(216, pw(1, 'the Drake\u2019s flight'), to(48));
def(217, ch('Laughter ahead, doom to the left.', ['Turn left', 73], ['Carry straight on', 156]));
def(218, pw(-1, 'Finding'), to(279));
def(219, pw(1, 'crossing the lava'), to(80));
def(220, to(86));
def(221, lk(1, 'passing the Goblins'), to(310));
def(222, ch('The squirrels attack.', ['Run', 275], ['Fight', 104]));
def(223, end('dead', 'Executed on the spot as a spy.'));
def(224, ch('A fork in the gullet.', ['Continue along the gullet', 115], ['Try the windpipe', 163]));
def(225, lk(1, 'the stags\u2019 answer'), ch('The stags will say no more.', ['Carry on up the valley', 383], ['Investigate the pile of bones', 135]));
def(226, fight(foe('Pygmy Orc', 7, 7), {rounds:3, win:369, after:[to(108)], note:'Defeat him within three Attack Rounds.'}));
def(227, ch('The ground gets boggy at nightfall.', ['Plough on through the mire', 246], ['Turn back south for a while', 284]));
def(228, ch('The Goblin leader in the dining-hall.', ['Say you have come to eat your own food', 263], ['Say you are taking food to Ishtra', 325]));
def(229, ch('Six Dark Elves close in.', ['Stand and fight', 257], ['Run to break through their circle', 336]));
def(230, pw(-1, 'Weaken'), fight(foe('Weevil Man', 8, 7), {onRound:'weevil', win:[ch('The Weevil Man\u2019s hatchet.', ['Take it', [item('Hatchet'), to(308)]], ['Leave it', 308])], note:'Weaken has already cost him 4 Stamina.'}));
def(231, ch('Yellow eyes suggest you stay.', ['Give in', 371], ['Press on', 60]));
def(232, luck([], [prov(-2)], 'Test your Luck again for your Provisions'), ch('Which way?', ['Continue north', 15], ['Veer somewhat west', 51]));
def(233, fight(foe('Cook', 6, 10), {win:221}));
def(234, to(400));
def(235, to(309));
def(236, to(298));
def(237, item('Crystal Ball (30)'), ch('A crystal ball: Ride the winds of time.', ['Look in it now', 318], ['Pack it and take the new south tunnel', 90], ['Pack it and go back along the well-lit tunnel', 132]));
def(238, ch('A beach and the sea.', ['Walk into the sea', 75], ['Explore the beach', 149]));
def(239, ch('A pool fed by a brook.', ['Drink from the pool', 106], ['Bathe in it', 199], ['Avoid it', 355]));
def(240, iff('f:eric', to(396), to(307)));
def(241, ch('A thicket closes in.', ['Use a Fire spell to force a way through', [pw(-1, 'Fire'), to(41)], 'n:pw>=1'], ['Do not', 290]));
def(242, to(377));
def(243, fight(foe('Wild Man', 8, 12), {win:[ch('The Wild Man\u2019s magnificent axe.', ['Take the axe and leave Telessa', [item('Two-handed Axe'), flag('axe'), to(136)]], ['Keep Telessa', 136])]}));
def(244, luck(134, 297));
def(245, to(27));
def(246, end('dead', 'Suffocated by Slime Suckers in the mire.'));
def(247, to(85));
def(248, ch('The stags will say no more.', ['Carry on up the valley', 383], ['Investigate the pile of bones', 135]));
def(249, to(310));
def(250, fn('dreamEnd'), iff('has:Green Pendant', to(128), ch('Face Ishtra where?', ['In the dream world', 167], ['In the real world', 346])));
def(251, to(224));
def(252, pw(-1, 'the useless struggle'), to(99));
def(253, ch('Dawn is a couple of hours away.', ['Go back to sleep', 341], ['Resume your journey', 172]));
def(254, pw(-1, 'the Dwarf\u2019s tongue'), to(309));
def(255, ch('A quartz door to an armoury.', ['Try the door', 72], ['Walk on east down the tunnel', 68]));
def(256, pw(-1, 'Weaken'), fight(foe('Giant Bloodhawk', 7, 8), {win:332}));
def(257, end('dead', 'Overwhelmed by the Dark Elves.'));
def(258, ch('The Goblin leader demands your business.', ['On your way to the kitchen', 36], ['Coming from the kitchen', 30]));
def(259, flag('noSpells'), note('From here on you cannot cast any spells.'), ch('A bare clearing.', ['Cross it', 158], ['Walk around it in the trees', 191]));
def(260, ch('The Drake obeys you.', ['Somewhere to gain more Power', 46], ['A place of safety', 142]));
def(261, lk(-1, 'a cloudy night'), ch('Nowhere else to rest.', ['Return to the cave', 357], ['Journey all night', 390]));
def(262, fn('dreamEnd', {win:1}), to(372));
def(263, st(-1, 'the stew'), ch('Which way out?', ['The small door in the west wall', 54], ['The double doors in the north wall', 145]));
def(264, fn('dream', {foe:'Hoatzin', p:12, y:340, n:293}));
def(265, ch('Two places to spend the night.', ['Under bracken in a little dell', 131], ['In the crook of a mighty oak', 198]));
def(266, pw(-1, 'the gallows dream'), to(192));
def(267, ch('A Weevil Man swings his hatchet.', ['Cast a spell', 87, 'n:pw>=1'], ['Do not', 394]));
def(268, st(-2, 'the lampreys'), pw(-1, 'Weaken'), to(214));
def(269, ch('A passage to the kitchen.', ['Wait, then return to the dining-hall', 379], ['Enter the kitchen', 113]));
def(270, to(258));
def(271, ch('Avoid a fight with a spell.', ['Protect', 97, 'n:pw>=1'], ['Illusion', 71, 'n:pw>=1'], ['Levitation', 37, 'n:pw>=1']));
def(272, pw(-1, 'your flight'), to(368));
def(273, pw(-1, 'Fire'), fight([foe('First Wolf', 7, 6), foe('Second Wolf', 6, 6)], {win:314}));
def(274, ch('A crossroads.', ['Go left', 288], ['Go right', 112], ['Go straight ahead', 143]));
def(275, st(-1, 'too little food'), to(332));
def(276, lk(1, 'destroying the grubs'), to(317));
def(277, luck([], [st(-2, 'the holly\u2019s poison')]), to(206));
def(278, iff('n:pw>=17', to(165), to(117)));
def(279, ch('A dim glow ahead.', ['Carry on', 124], ['Return and walk up the outside of the hill', 114]));
def(280, pw(-1, 'the spell on the lock'), ch('A protected door.', ['Try another door', 'dblRoom'], ['Carry on up the corridor', 217]));
def(281, ch('A Troll and an Ogre start fighting.', ['Sneak past', 193], ['Wait to see what happens', 385]));
def(282, ch('Two majestic stags guard a pile of bones.', ['Cross the valley to give them a wide berth', 383], ['Approach the death-ground', 101]));
def(283, ch('The Drake ignores you.', ['Prod it with your sword', 264], ['Sit tight', 216]));
def(284, ch('Dusk: make camp.', ['In the hollow of a fallen tree\u2019s roots', 335], ['Climb another vast tree', 133]));
def(285, pw(1, 'a wise decision'), to(116));
def(286, fn('dreamEnd', {half:1}), ch('A Giant Sandworm passes.', ['Leap on to its back', 244], ['Do not', 297]));
def(287, fn('dreamEnd', {minus:1}), st(-2, 'the throttling tree'), iff('f:wildAlive', to(215), to(116)));
def(288, to(188));
def(289, iff('n:pw>=14', to(49), to(20)));
def(290, to(380));
def(291, ch('The mist has cleared.', ['Continue south', 178], ['Turn west', 300], ['Turn north-west', 18]));
def(292, to(346));
def(293, fn('dreamEnd', {minus:1}), to(361));
def(294, ch('Frightened travellers under a cart.', ['Persevere in being friendly', 129], ['Leave them be', 298]));
def(295, ch('The boulder on the hand.', ['The lichen is deadly: avoid the boulder', 110], ['Someone put it there: roll it away', 182]));
def(296, end('dead', 'You stay to tend the fairy glade: your quest is over.'));
def(297, ch('The sea spreads before you.', ['Walk into the sea', 75], ['Explore the beach', 149]));
def(298, callTo(50), to(376));
def(299, ch('The Goblin lets you pass.', ['The door on your right', 330], ['The one straight ahead', 269]));
def(300, callTo(50), to(382));
def(301, iff('n:pw>=17', to(152), to(324)));
def(302, pw(-1, 'the storm'), to(76));
def(303, fn('parasites', {y:224, n:356}));
def(304, luck(245, 107));
def(305, to(188));
def(306, pw(1, 'the sacred spot'), to(380));
def(307, fight(foe('Shapechanger', 10, 10), {win:146}));
def(308, st(-2, 'the weary climb'), to(386));
def(309, {t:'dice', d:'1d6', k:'ghS', q:'Roll one die: the square you start on in the Trial of Ghosts'}, fn('riddle', {q:'Your route through the Trial of Ghosts: five squares from your starting square to the judges. Turn to its total.', k:'ghost', ok:205, bad:'309d'}));
def('309d', end('dead', 'Hanged on the gallows in the Trial of Ghosts.'));
def(310, ch('A corridor of numbered doors.', ['Roll for a door', 'dblRoom'], ['Ignore the doors and walk on', 217]));
def('dblRoom', fn('dbl'));
def(311, st(-2, 'weakness'), fight([foe('Female Sciacall', 6, 6), foe('Male Sciacall', 6, 8)], {win:267}));
def(312, {t:'dice', d:'3d6', k:'r3', q:'Roll three dice: your Stamina or less'}, iff('r3st', to(353), to(161)));
def(313, ch('You are a salamander.', ['Explore over the lip of the volcano', 213], ['Go deeper into the volcano\u2019s mouth', 174]));
def(314, to(181));
def(315, ch('A junction.', ['Turn right', 123], ['Turn left', 310]));
def(316, item('Amber (20)'), to(86));
def(317, ch('A junction.', ['Continue north', 393], ['Turn east down a darker tunnel', 184]));
def(318, end('dead', 'The Orc\u2019s scimitar falls while you gaze into the ball.'));
def(319, ch('A narrow tunnel at the back of the cave.', ['Explore the tunnel', 35], ['Continue up the hillside', 114]));
def(320, fight(foe('Cook', 6, 10), {win:[item('Tray of Food'), to(228)]}));
def(321, fight(foe('Komodo Lizard', 6, 8), {win:384}));
def(322, pw(-2, 'Finding and Levitation'), ch('Dusk: make camp.', ['In the hollow under a fallen tree\u2019s roots', 335], ['Climb another vast tree', 133]));
def(323, note('Eric fights three of them.'), fight([foe('First Dark Elf', 8, 6), foe('Second Dark Elf', 7, 6), foe('Third Dark Elf', 7, 8)], {win:19}));
def(324, ch('The Wild Man rolls with laughter.', ['Grab your sword and fight', 243], ['Sit and watch', 166]));
def(325, end('dead', 'Your bluff is exposed: you become Ishtra\u2019s next meal.'));
def(326, ch('A sapling fixed to the ground.', ['Leave it on your right', 265], ['Leave it on your left', 197]));
def(327, fight(foe('Wild Man', 8, 12), {win:[ch('The Wild Man\u2019s magnificent axe.', ['Take the axe and leave Telessa', [item('Two-handed Axe'), flag('axe'), to(136)]], ['Keep Telessa', 136])]}));
def(328, st(-2, 'the Orc\u2019s mace'), to(348));
def(329, ch('The eye of the storm.', ['Run for your life', 302], ['Stay where you are', 76]));
def(330, end('dead', 'The Goblins make short work of you.'));
def(331, ch('A peaceful garden.', ['Explore it', 139], ['Leave it', 303]));
def(332, callTo(50), to(347));
def(333, ch('A taut rope into the mist.', ['Use the rope to cross', 26], ['Wait a while', 345]));
def(334, fn('dreamEnd', {minus:1}), to(172));
def(335, fn('dream', {foe:'Snow Ghost', p:14, y:262, n:137}));
def(336, fn('running', {y:392}));
def(337, fight(foe('Banshee', 9, 8), {win:[ch('The Banshee is dead.', ['See where its cave leads', 237], ['Take the new tunnel south', 90], ['Return east', 132])]}));
def(338, fn('dream', {foe:'Your double', p:'same', y:286, n:'338d'}));
def('338d', end('dead', 'Defeated by your double, you have killed yourself.'));
def(339, ch('The nut trees are stripped.', ['Look for the store of nuts', 222], ['Return to a northerly route', 275]));
def(340, fn('dreamEnd', {win:1}), to(361));
def(341, to(172));
def(342, lk(-1, 'the magical barriers'), to(362));
def(343, end('dead', 'Killing Morpheus in a nightmare kills your dream body.'));
def(344, ch('Voices to your left.', ['Seek their company', 387], ['Press on', 298]));
def(345, iff('has:Boar\u2019s Tusks', to(100), to(42)));
def(346, fn('artefacts', {y:126, n:212}));
def(347, luck(232, 194));
def(348, fight(foe('Chaotic Orc', 7, 6), {win:[ch('A junction: DANGER to the right.', ['Go right', 5], ['Go left', 90])]}));
def(349, luck(118, 81));
def(350, to(362));
def(351, ch('A stout wooden door on your right.', ['Carry on north', 274], ['Find out what is behind the door', 13]));
def(352, ch('Which spell?', ['Fire', 207, 'n:pw>=1'], ['Weaken', 230, 'n:pw>=1']));
def(353, to(42));
def(354, to(380));
def(355, to(259));
def(356, iff('n:pw>=18', to(251), to(202)));
def(357, pw(2, 'the vision of six pools'), to(319));
def(358, luck([st(-2, 'the spike')], [st(-2, 'the spike'), sk(-1, 'the spike in your sword-hand')]), to(305));
def(359, fight(foe('Prisoner', 7, 6), {win:[ch('Next?', ['Try another door', 'dblRoom'], ['Walk on up the corridor', 217])]}));
def(360, fn('dream', {foe:'Vampire Bat', p:16, y:65, n:334}));
def(361, ch('A smoking river.', ['Walk left along the river', 238], ['Walk right', 105]));
def(362, ch('The Crio-Sphinx: the left leads further, the right to sudden death.', ['Take the path to your left', 78], ['Take the path to your right', 151]));
def(363, ch('A Giant Bloodhawk dives.', ['Fire', 127, '!f:noSpells'], ['Protect', 154, '!f:noSpells'], ['Weaken', 256, '!f:noSpells'], ['Fight it normally', 29]));
def(364, fn('morph'));
def(365, ch('A silver tower.', ['Go over towards the tower', 266], ['Carry on along the river', 192]));
def(366, ch('A boggy source of springs.', ['Go south-west through the marsh', 322], ['Go west', 10]));
def(367, end('dead', 'Ishtra blasts you into oblivion.'));
def(368, to(85));
def(369, fight(foe('Pygmy Orc', 6, 5), {win:[ch('A patrol is coming.', ['The northern tunnel', 281], ['The western one', 333])]}));
def(370, iff('has:Green Pendant', to(138), to(211)));
def(371, to(331));
def(372, fight(foe('Weevil Man', 8, 11), {onRound:'weevil', win:162, note:'Each time you wound him, roll one die: on 1-3 his armour takes the blow and he loses only 1 Stamina.'}));
def(373, luck(175, 93));
def(374, st(-2, 'the Banshee\u2019s claws'), fight(foe('Banshee', 9, 8), {win:[ch('The Banshee is dead.', ['See where its cavern leads', 237], ['Take the new tunnel south', 90], ['Return east', 132])]}));
def(375, ch('A wild man with a two-handed axe.', ['Put him off his guard, then seize Telessa', 327], ['Bide your time', 301]));
def(376, fight(foe('Wild Boar', 6, 5), {win:[ch('The boar\u2019s tusks.', ['Take its tusks', [item('Boar\u2019s Tusks'), to(326)]], ['Leave them', 326])]}));
def(377, ch('Screaming trees beg for release.', ['Try to help', 200], ['Block your ears and press on', 249]));
def(378, fight(foe('Wild Man', 8, 12), {win:[ch('The Wild Man\u2019s magnificent axe.', ['Take the axe and leave your sword', [item('Two-handed Axe'), flag('axe'), to(136)]], ['Keep your sword', 136])]}));
def(379, lk(1, 'convincing the Goblins'), to(310));
def(380, ch('Which way from the village?', ['Roughly north', 88], ['South', 398], ['West', 344]));
def(381, ch('A T-junction.', ['Follow the Goblins east', 204], ['Turn west', 348]));
def(382, pw(-1, 'Fire against the hornets'), to(98));
def(383, lk(1, 'getting this far'), ch('Small caves in the hills.', ['Find one to spend the night', 181], ['Do not', 56]));
def(384, ch('Drawn into the gaping maw.', ['Let yourself go', 99], ['Struggle', 252]));
def(385, fight(foe('Troll', 8, 7), {win:39}));
def(386, ch('A harsh cry rips the air.', ['Run and hide', 7], ['Stay where you are', 373]));
def(387, ch('Worried human voices.', ['Step into the clearing', 59], ['Call out first', 294]));
def(388, ch('A junction.', ['Turn right', 123], ['Turn left', 310]));
def(389, st(-4, 'a heavy fall'), to(360));
def(390, st(-2, 'lack of rest'), to(114));
def(391, lk(1, 'a brave choice'), to(331));
def(392, lk(2, 'surviving the Dark Elves'), item('Dark Elf Clothing'), to(350));
def(393, iff('f:ateUnder', [], [st(-2, 'hunger')]), ch('A door with a lever.', ['Push the lever up', 305], ['Push it down', 358]));
def(394, fight(foe('Weevil Man', 8, 11), {onRound:'weevil', win:[ch('The Weevil Man\u2019s hatchet.', ['Take it', [item('Hatchet'), to(308)]], ['Leave it', 308])], note:'Each time you wound him, roll one die: on 1-3 his armour takes the blow and he loses only 1 Stamina.'}));
def(395, iff('n:pw>=14', to(241), to(354)));
def(396, fight(foe('Shapechanger', 10, 10), {allies:[{n:'Eric Rune-axe', sk:8, st:12}], win:146}));
def(397, lk(1, 'surviving the chasms'), to(85));
def(398, fight(foe('Fog Devil', 8, 6), {skMod:-2, win:291}));
def(399, ch('Thickets force you west.', ['Accept the change of direction', 376], ['Push through north-west', 12]));
def(400, end('win', 'You have rid Titan of Ishtra.'));
const PG0 = 16, PGN = 140;
const PG = [0, 16, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 22, 22, 22, 23, 23, 23, 23, 24, 24, 24, 24, 25, 25, 26, 26, 26, 26, 26, 27, 27, 27, 27, 27, 27, 27, 28, 28, 28, 28, 29, 29, 29, 30, 30, 30, 30, 31, 31, 31, 32, 32, 33, 33, 33, 33, 34, 34, 34, 34, 34, 34, 35, 35, 35, 35, 36, 36, 37, 37, 37, 37, 38, 38, 38, 38, 39, 39, 39, 40, 41, 41, 41, 42, 42, 42, 43, 43, 43, 43, 43, 43, 44, 45, 45, 45, 46, 46, 47, 47, 47, 47, 47, 48, 48, 48, 48, 49, 50, 50, 50, 50, 51, 51, 51, 52, 52, 52, 52, 52, 53, 53, 53, 53, 54, 55, 55, 55, 56, 56, 56, 56, 56, 56, 57, 57, 58, 58, 59, 59, 59, 59, 60, 60, 60, 60, 61, 61, 61, 61, 62, 63, 63, 63, 63, 63, 64, 64, 64, 64, 65, 65, 65, 65, 65, 66, 66, 67, 67, 67, 67, 68, 68, 68, 68, 69, 69, 69, 70, 70, 71, 71, 71, 71, 71, 71, 72, 72, 73, 73, 73, 73, 74, 74, 74, 75, 75, 75, 75, 76, 76, 76, 76, 77, 77, 77, 78, 79, 79, 80, 80, 80, 80, 80, 80, 81, 81, 81, 81, 81, 82, 82, 83, 83, 83, 83, 84, 84, 84, 85, 85, 85, 86, 86, 87, 87, 88, 88, 88, 88, 89, 89, 89, 89, 90, 90, 90, 90, 91, 91, 92, 92, 92, 92, 93, 93, 93, 94, 94, 94, 94, 95, 95, 96, 96, 96, 96, 96, 97, 97, 97, 97, 97, 97, 97, 98, 98, 99, 99, 99, 99, 99, 100, 100, 100, 100, 100, 100, 100, 101, 101, 101, 102, 103, 103, 103, 103, 104, 104, 104, 104, 105, 105, 105, 106, 107, 107, 107, 107, 108, 108, 108, 108, 108, 109, 109, 109, 110, 110, 111, 111, 111, 112, 112, 112, 112, 112, 113, 113, 114, 115, 115, 115, 116, 116, 116, 117, 117, 117, 118, 118, 118, 119, 119, 120, 120, 120, 121, 121, 121, 122, 122, 123, 123, 123, 123, 124, 124, 125, 125, 125, 125, 126, 126, 126, 126, 127, 127, 127, 129, 130, 130, 130, 130, 131, 131, 131, 132, 132, 132, 133, 133, 134, 134, 134, 134, 134, 135, 135, 135, 135, 135, 136, 136, 137];
const PE = [0, 17, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 22, 22, 22, 23, 23, 23, 23, 23, 24, 24, 24, 25, 25, 25, 26, 26, 26, 26, 27, 27, 27, 27, 27, 27, 27, 28, 28, 28, 28, 28, 29, 29, 29, 30, 30, 30, 30, 31, 31, 32, 32, 33, 33, 33, 33, 33, 34, 34, 34, 34, 34, 35, 35, 35, 35, 36, 36, 37, 37, 37, 37, 38, 38, 38, 38, 39, 39, 39, 40, 41, 41, 41, 41, 42, 42, 42, 43, 43, 43, 43, 43, 44, 45, 45, 45, 46, 46, 46, 47, 47, 47, 47, 48, 48, 48, 48, 49, 50, 50, 50, 50, 50, 51, 51, 51, 52, 52, 52, 52, 52, 53, 53, 53, 54, 54, 55, 55, 55, 56, 56, 56, 56, 56, 57, 57, 58, 58, 59, 59, 59, 59, 59, 60, 60, 60, 60, 61, 61, 61, 62, 62, 63, 63, 63, 63, 64, 64, 64, 64, 65, 65, 65, 65, 65, 66, 66, 67, 67, 67, 67, 68, 68, 68, 68, 68, 69, 69, 70, 70, 70, 71, 71, 71, 71, 71, 72, 72, 73, 73, 73, 73, 74, 74, 74, 74, 75, 75, 75, 75, 76, 76, 76, 76, 77, 77, 78, 78, 79, 79, 80, 80, 80, 80, 80, 80, 81, 81, 81, 81, 82, 82, 82, 83, 83, 83, 83, 84, 84, 85, 85, 85, 86, 86, 87, 87, 88, 88, 88, 88, 89, 89, 89, 89, 89, 90, 90, 90, 91, 91, 92, 92, 92, 92, 93, 93, 93, 93, 94, 94, 94, 95, 95, 96, 96, 96, 96, 96, 96, 97, 97, 97, 97, 97, 97, 98, 98, 99, 99, 99, 99, 99, 99, 100, 100, 100, 100, 100, 100, 101, 101, 101, 102, 102, 103, 103, 103, 103, 104, 104, 104, 105, 105, 105, 106, 106, 107, 107, 107, 107, 108, 108, 108, 108, 109, 109, 109, 110, 110, 111, 111, 111, 111, 112, 112, 112, 112, 113, 113, 114, 114, 115, 115, 115, 116, 116, 117, 117, 117, 117, 118, 118, 119, 119, 119, 120, 120, 121, 121, 121, 122, 122, 122, 123, 123, 123, 124, 124, 124, 125, 125, 125, 126, 126, 126, 126, 126, 127, 127, 129, 129, 130, 130, 130, 130, 131, 131, 132, 132, 132, 133, 133, 133, 134, 134, 134, 134, 134, 135, 135, 135, 135, 136, 136, 136, 137];
const hasI = (c, n) => inv(c).includes(n);
const RULINGS = [
  ['Power', 'Rolled at the start: two dice plus 6. It may rise above its Initial score. Each spell costs 1 Power, and spells are offered only where the book offers them; after you enter the blighted forest (259) you can cast none.'],
  ['Dream combat', 'Roll two dice each round: 2-7 and the foe takes 2 from your Power, 8-12 and you take 2 from its Power, until one of you reaches zero. Where the book says to restore your Power afterwards, the guide does so.'],
  ['Flipping between worlds', 'Inside Ishtra\u2019s domain a real-world paragraph marked * lets you flip to the dream world (the paragraph number less 20), and a dream paragraph marked # lets you flip to the real world (the number plus 50). The guide offers these flips beside the book\u2019s own choices.'],
  ['Two paragraphs numbered 2', 'The book prints two paragraphs numbered 2. The second, the Goblin and the rumour about the ale, is the one reached from 170; the guide calls it 2b.'],
  ['Provisions', 'You start with none. When the book tells you to note a paragraph and go to 50 to forage, the guide returns you to that paragraph afterwards.'],
  ['The Pixies\u2019 net (109)', 'If you chose the net, you may use it once in any fight to win it outright.']
];
const pwNow = c => num(F0(c).pw);
const say = (h, c, x) => h.say(c, x);
const fnx = {
  pwRoll(c, s, h){ return [{t:'dice', d:'2d6', k:'pwr', q:'Roll two dice for your Power (add 6)'}, fn('pwSet')]; },
  pwSet(c, s, h){ const F = F0(c); F.pw = F.pwI = 6 + num(F.pwr); h.say(c, `Power ${F.pw}.`); return []; },
  pwChg(c, s, h){ const F = F0(c); F.pw = Math.max(0, pwNow(c) + num(s.n)); h.say(c, `Power ${num(s.n) >= 0 ? '+' : ''}${s.n}${s.why ? ' (' + s.why + ')' : ''}: ${F.pw}.`); return []; },
  dream(c, s, h){ const F = F0(c); if(F.dPre == null) F.dPre = pwNow(c); F.dFoe = s.p === 'same' ? pwNow(c) : num(s.p); h.say(c, `Dream combat with the ${s.foe}: its Power ${F.dFoe}, yours ${pwNow(c)}.`); return [fn('dream1', s)]; },
  dream1(c, s, h){ return [{t:'dice', d:'2d6', k:'dr', q:`Dream combat with the ${s.foe} (its Power ${num(F0(c).dFoe)}, yours ${pwNow(c)}): 2-7 it hurts you, 8-12 you hurt it`}, fn('dream2', s)]; },
  dream2(c, s, h){ const F = F0(c); if(num(F.dr) <= 7){ F.pw = Math.max(0, pwNow(c) - 2); h.say(c, `The ${s.foe} takes 2 of your Power: ${F.pw}.`); } else { F.dFoe = num(F.dFoe) - 2; h.say(c, `You take 2 of its Power: ${Math.max(0, F.dFoe)}.`); }
    if(num(F.dFoe) <= 0) return [to(s.y)]; if(pwNow(c) <= 0) return [to(s.n)]; return [fn('dream1', s)]; },
  dreamEnd(c, s, h){ const F = F0(c); if(F.dPre == null) return []; const pre = num(F.dPre), cur = pwNow(c); delete F.dPre;
    F.pw = s.half ? cur + Math.floor((pre - cur) / 2) : pre + (s.win ? 1 : 0) - (s.minus ? 1 : 0); h.say(c, `Your Power returns to ${F.pw}.`); return []; },
  morpheus(c, s, h){ const F = F0(c); F.mI = 0; F.mWon = 0; F.mStart = pwNow(c); return [fn('morph1')]; },
  morph1(c, s, h){ const F = F0(c), M = [['Harpy', 10], ['Clawbeast', 12], ['Wraith', 14]], i = num(F.mI);
    if(i >= 3){ return [to(num(F.mWon) ? 364 : '73d')]; } F.mPre = pwNow(c); F.dFoe = M[i][1]; return [fn('dream1', {foe:M[i][0], y:'morphW', n:'morphL'})]; },
  morph2(c, s, h){ const F = F0(c); if(s.w) F.mWon = num(F.mWon) + 1; F.pw = Math.max(0, num(F.mPre) - 1); F.mI = num(F.mI) + 1; h.say(c, `Your Power is restored to 1 less than before that fight: ${F.pw}.`); return [fn('morph1')]; },
  morph(c, s, h){ const F = F0(c); F.dPre = F.mStart != null ? F.mStart : pwNow(c); delete F.mStart; F.dFoe = MORPH_P; return [fn('duel1', {foe:'Morpheus', sk:MORPH_SK, y:343, n:'364d', stop:250})]; },
  duel(c, s, h){ const F = F0(c); F.dFoe = num(s.p); return [fn('duel1', s)]; },
  duel1(c, s, h){ const F = F0(c); const o = [{t:'dice', d:'2d6', k:'dA', q:`${s.foe} (Skill ${s.sk}, Power ${num(F.dFoe)}): roll for its Attack Strength`}, {t:'dice', d:'2d6', k:'dB', q:`Your Attack Strength (Skill ${num(c.sk)}, Power ${pwNow(c)})`}, fn('duel2', s)];
    if(s.stop && num(F.dFoe) <= 2 && num(F.dFoe) > 0) return [ch(`${s.foe} is down to ${num(F.dFoe)} Power.`, ['Stop fighting him now', [to(s.stop)]], ['Finish him off', o])]; return o; },
  duel2(c, s, h){ const F = F0(c), a = num(F.dA) + num(s.sk), b = num(F.dB) + num(c.sk);
    if(b > a){ F.dFoe = num(F.dFoe) - 2; h.say(c, `${b} beats ${a}: ${s.foe} loses 2 Power (${Math.max(0, F.dFoe)}).`); } else if(a > b){ F.pw = Math.max(0, pwNow(c) - 2); h.say(c, `${a} beats ${b}: you lose 2 Power (${F.pw}).`); } else h.say(c, `${a} each: no blow lands.`);
    if(num(F.dFoe) <= 0) return [to(s.y)]; if(pwNow(c) <= 0) return [to(s.n)]; return [fn('duel1', s)]; },
  angaroc(c, s, h){ F0(c).ang = 0; return [fn('ang1', s)]; },
  ang1(c, s, h){ return [{t:'dice', d:'2d6', k:'ag', q:`The Angaroc drains you (Power ${pwNow(c)}): 2-7 lose 2 Power; 8-12 three times running and you may escape`}, fn('ang2', s)]; },
  ang2(c, s, h){ const F = F0(c); if(num(F.ag) <= 7){ F.ang = 0; F.pw = Math.max(0, pwNow(c) - 2); h.say(c, `Power ${F.pw}.`); if(F.pw <= 0) return [to('85d')]; } else { F.ang = num(F.ang) + 1; h.say(c, `${F.ang} in a row.`); if(F.ang >= 3) return [to(s.y)]; } return [fn('ang1', s)]; },
  chasms(c, s, h){ F0(c).chI = 1; return [fn('ch1', s)]; },
  ch1(c, s, h){ const i = num(F0(c).chI); if(i > 6) return [to(s.y)]; return [{t:'dice', d:'1d6', k:'chr', q:`Chasm ${i} of 6: a ${i} and you fall`}, fn('ch2', s)]; },
  ch2(c, s, h){ const F = F0(c); if(num(F.chr) === num(F.chI)) return [to(s.n)]; F.chI = num(F.chI) + 1; return [fn('ch1', s)]; },
  eagle(c, s, h){ F0(c).eg = 0; return [fn('eg1', s)]; },
  eg1(c, s, h){ return [{t:'dice', d:'1d6', k:'egr', q:`The eagle swoops (Power ${pwNow(c)}): 1-2 lose 3 Power, 3-4 dodge, 5-6 flames (twice running and it gives up)`}, fn('eg2', s)]; },
  eg2(c, s, h){ const F = F0(c), r = num(F.egr); if(r <= 2){ F.eg = 0; F.pw = Math.max(0, pwNow(c) - 3); h.say(c, `Power ${F.pw}.`); if(F.pw <= 0) return [to('213d')]; } else if(r <= 4){ F.eg = 0; } else { F.eg = num(F.eg) + 1; if(F.eg >= 2) return [to(s.y)]; } return [fn('eg1', s)]; },
  parasites(c, s, h){ return [{t:'dice', d:'2d6', k:'paA', q:'Roll two dice for the parasites'}, {t:'dice', d:'2d6', k:'paB', q:'Roll two dice for yourself'}, fn('pa2', s)]; },
  pa2(c, s, h){ const F = F0(c), a = num(F.paA), b = num(F.paB); if(a === b){ h.say(c, 'Equal: roll again.'); return [fn('parasites', s)]; } return [to(a > b ? s.n : s.y)]; },
  dbl(c, s, h){ return [{t:'dice', d:'1d6', k:'d1', q:'Roll two dice until you roll a double: first die'}, {t:'dice', d:'1d6', k:'d2', q:'Second die'}, fn('dbl2')]; },
  dbl2(c, s, h){ const F = F0(c); if(num(F.d1) === num(F.d2)) return [to(11 * num(F.d1))]; h.say(c, 'Not a double: roll again.'); return [fn('dbl')]; },
  foodAdd(c, s, h){ c.prov = num(c.prov) + num(F0(c).food); h.say(c, `You gather ${num(F0(c).food)} meals of Provisions.`); return []; },
  wetFood(c, s, h){ const n = num(F0(c).wet) <= 3 ? 1 : 2; c.prov = Math.max(0, num(c.prov) - n); h.say(c, `The dunking ruins ${n} meal${n > 1 ? 's' : ''} of Provisions.`); return []; },
  pixieItem(c, s, h){ return []; },
  scorpions(c, s, h){ const n = num(F0(c).lost); F0(c).lost = 0; const o = []; for(let i = 0; i < n; i++) o.push(ch(`Poison from lost round ${i + 1} of ${n}.`, ['Cut it out with your blade (2 Stamina)', [st(-2, 'cutting out the poison')]], ['Search for Alaba root (1 Luck)', [lk(-1, 'searching for Alaba root')]])); return o; },
  running(c, s, h){ F0(c).runI = 0; return [fight([foe('First Dark Elf', 8, 6), foe('Second Dark Elf', 7, 6), foe('Third Dark Elf', 7, 8), foe('Fourth Dark Elf', 8, 7), foe('Fifth Dark Elf', 6, 6), foe('Sixth Dark Elf', 6, 8)], {onRound:'runHook', win:s.y, note:'If a fight lasts longer than four Attack Rounds, the next Dark Elf arrives and strikes you for 2 Stamina each further round.'})]; },
  artefacts(c, s, h){ const tot = inv(c).reduce((a, x) => { const m = String(x).match(/\((\d+)\)/); return a + (m ? +m[1] : 0); }, 0) + (hasI(c, 'Lump of Ice') && F0(c).ice33 ? 33 : 0);
    F0(c).artTot = tot; return [{t:'num', q:'Add the numbers of all your numbered artefacts and turn to that paragraph', min:1, max:400, k:'artA', btn:'Turn to it', simAns:tot}, fn('art2', s)]; },
  art2(c, s, h){ const F = F0(c); return num(F.artA) === s.y && num(F.artTot) === s.y ? [to(s.y)] : [note('That paragraph does not make sense here.'), to(s.n)]; },
  riddle(c, s, h){ return [{t:'num', q:s.q, min:1, max:400, k:s.k, btn:'Turn to it', simAns:s.ok}, fn('riddle2', {k:s.k, ok:s.ok, bad:s.bad})]; },
  riddle2(c, s, h){ return num(F0(c)[s.k]) === s.ok ? [to(s.ok)] : [to(s.bad)]; },
  robbed(c, s, h){ c.prov = 0; c.gold = 0; c.inv = inv(c).filter(x => !/Crystal Ball|Talisman|Emerald|Green Globe/.test(x)); h.say(c, 'She takes your food, your gold, and anything of value she finds.'); return []; },
  bhorket(c, st, f, h){ const F = F0(c); if(f.last && f.last.t === 'wound'){ F.bh = num(F.bh) + 1; if(F.bh === 2){ c.st = num(c.st) - 1; h.say(c, 'Two rounds running: you tumble down the slope, 1 extra Stamina.'); } } else F.bh = 0; },
  lostCount(c, st, f, h){ if(f.last && f.last.t === 'wound') F0(c).lost = num(F0(c).lost) + 1; },
  ogreDbl6(c, st, f, h){ const x = f.foes[0], r = f.fd && f.fd[x.id]; if(r && r.length === 2 && r[0] === 6 && r[1] === 6){ h.say(c, 'The Ogre rolls a double 6 and knocks you off the boat.'); return [to(262)]; } },
  weevil(c, st, f, h){ if(f.last && f.last.t === 'hit'){ const r = 1 + Math.floor(Math.random() * 6); if(r <= 3){ f.foes[0].st += 1; h.say(c, `His armour takes the blow (${r}): only 1 Stamina.`); } } },
};
const MORPH_SK = 8, MORPH_P = 20;
const fightRun = {
  running(c, st, f, h){ const F = F0(c), i = f.foes.findIndex(y => y.st > 0); if(i !== F.runI){ F.runI = i; F.runR = 0; } F.runR = num(F.runR) + 1; if(F.runR > 4 && i >= 0 && i < f.foes.length - 1){ c.st = num(c.st) - 2; h.say(c, 'The next Dark Elf strikes you: 2 Stamina.'); } }
};
const hooks = {runHook:fightRun.running};
const HERB = 4;
def('morphW', fn('morph2', {w:1}));
def('morphL', fn('morph2', {w:0}));
def('73d', end('dead', 'Your Power drains away in the cave of nightmares.'));
def('364d', end('dead', 'Morpheus absorbs you.'));
def('85d', end('dead', 'The Angaroc drains the last of your Power.'));
def('213d', end('dead', 'The eagle carries off the salamander.'));
def(73, ch('Your Power drains away in the cave of nightmares.', ['Struggle on in the real world', '73d']));
const FLIP = {};
for(const k of [54, 68, 73, 78, 84, 100, 179, 228, 237, 317, 333, 348, 351, 362, 381, 388]) FLIP[k] = k - 20;
for(const k of [80, 134, 139, 205, 208, 224, 231, 238]) FLIP[k] = k + 50;
for(const k in FLIP){ const sec = S[k]; if(!sec || !S[FLIP[k]]) continue; const dream = FLIP[k] < k; const opt = [dream ? `Flip to the dream world (turn to ${FLIP[k]})` : `Flip to the real world (turn to ${FLIP[k]})`, [to(FLIP[k])]];
  const last = sec.s[sec.s.length - 1]; if(last && last.t === 'choose') last.o.push(opt); else if(last && last.t === 'end'){ sec.s[sec.s.length - 1] = ch(last.x, ['Accept your fate', [last]], opt); } else sec.s.push(ch('You may flip between worlds here.', ['Go on', []], opt)); }
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), note('You have your sword Telessa, leather armor and a backpack, no Provisions, and one potion. Roll for your Power. You go back to sleep, to see what the dream holds.'), fn('pwRoll'), to(1));
const book0 = {id:'ff:28', sys:'ff', title:'Phantoms of Fear', series:'Fighting Fantasy', start:'start', S, fn:Object.assign(fnx, hooks), fnDice:{}, rulings:[], eatAny:4, potDoses:1,
  prov0:0, kit:['Leather Armor', 'Backpack'], kitText:'Your sword Telessa, leather armor and a backpack; no Provisions. Choose one potion. Roll for Power when you begin (two dice plus 6).',
  startLine:'A dream wakes you in your hut deep in Affen Forest: the Demon Prince Ishtra is gathering an army beneath the forest.',
  use:{'Pouch of Herbs':{fight:false, x:'You take one dose of the medicinal herbs', st:3, keep:'Pouch of Herbs (last dose)'}, 'Pouch of Herbs (last dose)':{fight:false, x:'You take the last dose of the herbs', st:3}},
  test(c, t){ const F = F0(c); if(t === 'fbHit') return num(F.fb) < num(c.sk); if(t === 'r3st') return num(F.r3) <= num(c.st); if(t === 'pwUp') return pwNow(c) > num(F.pwI); },
  fightActs(c, st, f){ return hasI(c, 'Net') ? [{label:'Throw the Pixies\u2019 net (wins this fight; the net is then spent)', noRoll:true, run:(c, f, r, H) => { H.dropItem(c, 'Net'); f.foes.forEach(x => { x.st = 0; }); return st.win || []; }}] : []; },
  fightStart(c, st, f, h){ if(st.firstSk) f._firstSk = st.firstSk; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk'){ if(F.blunt && !F.axe) v -= 1; if(st && st.hatchet && hasI(c, 'Hatchet')) v += 1; }
    if(kind === 'foe' && f && f._firstSk && num(f.rnd) <= 1) v = f._firstSk;
    return v; },
  pdfPage:(s) => s==='start' ? PG0 : PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => s==='start' ? PG0 : PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [];
    r.push(['Power', `${pwNow(c)} (Initial ${num(F.pwI)})`]);
    if(F.noSpells) r.push(['Spells', 'none can be cast here']);
    if(F.eric) r.push(['Companion', 'Eric Rune-axe']);
    return r; }
};
window.BOOKS.ff28 = book0;
})();
