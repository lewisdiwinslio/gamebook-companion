/* Steve Jackson's Sorcery! 3: The Seven Serpents (Penguin, 1984). Sections 1 to 498.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by sorg.js. Spell choices list the book's own three-letter codes, real and false alike. */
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
const cost = n => ({t:'st', n:-n, spell:true, why:'the spell'});
const again = (n, x) => ({t:'again', to:String(n), x});
const pay = n => ({t:'pay', n});
/* sections 1 to 45 */
const TAKE = (n, extra) => fn('take', Object.assign({n}, extra||{}));
def('start', note('Libra will answer you once in the Baklands.'), iff('has:Serpent Ring', [call(130)]), to(1));
def(1, ch('Four Nighthawks circle above you.', ['Draw your weapon', 258], ['Use your magic', 178, 'wiz']));
def(2, to(137));
def(3, ch('They will leave you to it.', ['Reconsider and recite the chant', 297], ['Stand by your decision and leave', 133]));
def(4, to(393));
def(5, flag('know_fire'), flag('know_sun'), flag('know_water'), note('The Fire Serpent is put out by sand, the Sun Serpent cannot abide water, the Water Serpent cannot stand oil.'), to(324));
def(6, st(-2, 'the snake\'s fangs and a twisted ankle'), to(263));
def(7, ch('The snake charmer.', ['Ask if he will exchange something for something in your pack', 121], ['Ask about the Seven Serpents', 161]));
def(8, drop('Book (from the caravan)'), {t:'peek'}, note('You destroy the Spell Book.'), to(86));
def(9, ch('All is still.', ['Investigate the trapdoor', 180], ['Leave this place', 309]));
def(10, eat(2, 1), ch('The storm passes.', ['Go on north-west', 73], ['Head north towards the forest', 283]));
def(11, ch('Which way?', ['North-west: a long trek', 47], ['North-north-west', 15], ['North-east', 73]));
def(12, ch('A cowled, skull-faced creature beckons.', ['Approach it', 104], ['Run for cover in the rocks', 185], ['Turn back and run', 174]));
def(13, fn('gather13'));
def(14, drop('Flask of Oil'), flag('s_water'), to(75));
def(15, ch('A wind blows against you.', ['Stop at the boulder to rest and eat', 97], ['Go on regardless', 107]));
def(16, st(3, 'a night\'s rest'), fn('hungry'), to(230));
def(17, {t:'prov', n:4}, note('Vittles: four meals\' worth.'), to(86));
def(18, gold(1), to(231));
def(19, ch('The Klattamen invite you to their fire.', ['Accept their hospitality', 204], ['Walk on through the village to the forest', 173]));
def(20, eat(2, 1), to(264));
def(21, ch('The Air Serpent orders you to put the skin back.', ['Put it back, if the Serpent leaves you alone', 131], ['Rip it apart', 34]));
def(22, item('The Sham\'s Vial'), flag('shamVial'), note('Dintainta: beware the Sleepless Ram at Mampang, and uncork the vial before it. The Earth Serpent is powerful only while he touches the earth.'), flag('know_earth'), to(114));
def(23, chs('A golden snake in the bucket!', 'ZAP 355 RAP 339 FOF 397 HOT 407 YAP 461', ['Draw your weapon and fight it', 52]));
def(24, ch('Stone dust from the Beetle\'s hole.', ['Collect some', [item('Stone Dust')]], ['Leave it', []]), ch('A long trek lies ahead.', ['North-west', 137], ['North-east', 12]));
def(25, chs('A dozen Snattacats surround you.', 'GOB 358 YAZ 398 GUM 451 FOF 383 FAR 423', ['Draw your weapon', 74]));
def(26, to(125));
def(27, fight(foe('Stranglebush', 5, 8), {noHurt:true, rounds:5, after:305, note:'It only holds on. Cut free within five rounds.', win:106}));
def(28, luck(118, 281, 'You are thrown from your seat: Test your Luck'));
def(29, st(-1, 'a jolt through your arm'), ch('Fenestra, in her cave.', ['Ask permission to leave', 68], ['Ask about the forest', 317], ['Ask what she knows of Lake Ilklala', 252]));
def(30, fn('stones30'), to(98));
def(31, drop('Bottle (from the caravan)'), item('Snake-bite Antidote'), to(86));
def(32, fight(foe('Deathwraith', 9, 9), {downAt:3, note:'Your weapon harms it. Bring it down to 3 Stamina or less.', win:205}));
def(33, ch('It already has one of those.', ['Bid it good day and go the other way', 114], ['Shout after it and offer something else', 254], ['Teach it some manners', 327]));
def(34, flag('s_air'), to(213));
def(35, flag('know_moon'), gold(4), item('Sand'), to(273));
def(36, chs('Flying Fish leap at you!', 'NIF 403 FIX 373 RAZ 360 WAL 426 PEP 449', ['Fight them with your weapon', 291]));
def(37, chs('The old Elf has something to show you.', 'HOW 366 MAG 341 TEL 472 GOD 394 NAP 432', ['Follow him', 151], ['Think about leaving', 311]));
def(38, st(-2, 'a thrown stone'), chs('They only grunt.', 'YOB 475 KID 439 GAK 456 KIN 344 GOD 356', ['Draw your weapon', 188]));
def(39, note('The Serpent must tell you: the Archmage is not as he seems; he may be in disguise at Mampang.'), again(53));
def(40, flag('know_moon'), flag('know_earth'), fn('yplague'), to(309));
def(41, to(20));
def(42, iff('f:noFall|f:gale474', [note('You are spared the burns and the fall.')], [sk(-2, 'burns'), st(-6, 'burns and the fall')]), fight(foe('Fire Serpent', 13, 12, {serpent:true}), {win:[flag('s_fire'), to(306)]}));
def(43, ch('The ground cracks, a boulder teeters, a snake grips your ankle.', ['Find safe ground', 6], ['Push the boulder another way', 115], ['Get rid of the snake', 263]));
def(44, fn('wind44'), to(10));
def(45, fight(foe('Moon Serpent', 13, 10, {serpent:true}), {win:62}));
/* sections 46 to 95 */
def(46, ch('Three Gold Pieces for a caravan to sleep in.', ['Pay and follow him', [gold(-3), to(125)], 'gold>=3'], ['Leave the camp', 294]));
def(47, ch('A place to rest.', ['Stop to eat', 152], ['Go on', 95]));
def(48, eat(2, 1), ch('A face in the branches: Shadrack is to the east, by the Fishtail Rock.', ['Head east as it says', 150], ['Keep to the northward trail', 94]));
def(49, chs('The ferryman wants paying.', 'FOG 404 GOD 480 LAW 332 DOC 441 FIX 379', ['Draw your weapon and threaten him', [fight(foe('Ferryman', 7, 8), {downAt:4, note:'At 4 Stamina or less he gives in.', win:110})]]));
def(50, ch('How will it take your gift?', ['Roll one die', [fn('gift50')]]));
def(51, drop('Holy Water'), item('River Water'), note('The water was never blessed: it is ordinary river water.'), to(86));
def(52, fight(foe('Golden Snake', 6, 6), {onWound:'venom52', note:'Its bite is poisonous: each wound it gives you costs a die of Stamina.', win:309}));
def(53, ch('The Serpent moves too fast for you to cast.', ['Use your weapon', 103], ['Recite the chant from the scroll: turn to the number it suggests', [{t:'num', q:'Which number does the chant suggest?', hint:'The chant is drawn on the page facing 410 of the book. Read it and turn to the number it gives you.', min:1, max:498, k:'_nTime', goto:true, btn:'Turn to it'}], 'f:timeChant']));
def(54, fight(foe('Earth Serpent', 12, 14, {serpent:true}), {win:220}));
def(55, eat(2, 1), to(235));
def(56, libra, to(106));
def(57, ch('No answer.', ['Walk along the shore for signs of life', 241], ['Wait for someone to find you', 233]));
def(58, to(287));
def(59, fight(foe('Serpent of Time', 3, 14, {serpent:true}), {win:[flag('s_time'), to(4)]}));
def(60, ch('Seven hooded spirits playing a game.', ['Join them', 116], ['Turn away towards the forest', 82]));
def(61, to(269));
def(62, flag('s_moon'), ch('A small Crystal Orb where the Serpent lay.', ['Take it', [item('Orb of Crystal')]], ['Leave it', []]), to(285));
def(63, ch('A deserted structure on a plinth.', ['Read the hieroglyphics', 272], ['Open the trapdoor', 180], ['Keep looking', 101]));
def(64, to(176));
def(65, to(73));
def(66, fn('lift66'));
def(67, fight(foe('Water Serpent', 10, 11, {serpent:true}), {win:[flag('s_water'), to(75)]}));
def(68, to(92));
def(69, ch('Three Gold Pieces for a caravan.', ['Pay and follow him', [gold(-3), to(125)], 'gold>=3'], ['Talk with them instead', 275], ['Ask to see their wares', 315]));
def(70, ch('Arrows fly at you.', ['Roll three dice', [fn('arrows70')]]));
def(71, fn('fox71'));
def(72, gold(9), item('Chakram', 'Yellow Powder'), flag('chakram'), note('The Chakram: before a fight starts you may throw it, two dice under your Skill to hit for 2.'), to(143));
def(73, ch('A small two-legged creature racing towards you.', ['Go on to meet it', 162], ['Head off another way to avoid it', 239]));
def(74, ch('Snattacats spring at you.', ['Roll one die: how many?', [fn('cats74')]]));
def(75, to(147));
def(76, flag('know_time'), note('The Serpent of Time is the swiftest; only a chant recited before it defeats it. The Marsh Goblins have the chant.'), ch('What next?', ['Prepare to leave', 324], ['Ask her advice on crossing Lake Ilklala', 132]));
def(77, to(305));
def(78, ate(2, 1), to(300));
def(79, fn('barter79'));
def(80, {t:'prov', n:-1}, to(95));
def(81, to(67));
def(82, ch('"Halt!" booms the voice.', ['Stop and hear them', 116], ['Ignore them and walk on', 140]));
def(83, ch('A storm gathers over you.', ['Stop and make what shelter you can', 308], ['Carry on regardless', 247], ['Head north-west towards the clear sky', 128]));
def(84, fight(foe('Deathwraith', 9, 9), {downAt:3, win:205}));
def(85, ch('The ground rumbles and you fall!', ['Test your Luck', [luck([], [lose(1, {q:'Choose the most delicate thing you carry: it breaks'})])]]), ch('A giant Baddu-Beetle crawls out.', ['Fight it with magic', 191, 'wiz'], ['Fight it with your weapon', 286]));
def(86, fn('oolooh86'));
def(87, iff('has:Fur Boots of Borrinskin', 184, 142));
def(88, note('The Crystal Orb: in a fight you may throw it, two dice under your Skill to hit for 2; then a die, odd and it shatters.'), flag('orb'), to(86));
def(89, note('The Serpent must tell you: the Archmage is not as he seems; this will warn you of his presence in Mampang.'), again(103));
def(90, to(25));
def(91, chs('You face the Goblins.', 'GOB 459 NIF 331 POP 484 RAP 396 NIP 347', ['Draw your weapon', 194], ['Try to talk with them', 138]));
def(92, ch('The path splits three ways.', ['The left-hand path', 244], ['The right-hand path', 274], ['The center path', 146]));
def(93, to(86));
def(94, ch('Nearly a day of travel.', ['Sleep for the night', 16], ['Stay awake in case of danger', 122]));
def(95, ch('Night is coming.', ['Sleep for the night', 224], ['Walk on without rest', 302]));
/* sections 96 to 151 */
const RING = (n, x) => [note(x), again(n)];
def(96, chs('Cast your spell quickly!', 'MAG 413 JIG 405 KID 392 HOT 377 FOG 364', ['You know none of these: draw your weapon', [st(-2, 'the Serpent strikes first'), to(45)]], ['You know none of these, but have the means to make fire', [st(-2, 'the Serpent strikes first'), to(155)], 'fire']));
def(97, eat(2, 1), chs('A swirling twist of air in a cove of the rock.', 'RAP 421 HUF 359 MUD 389 HOW 446 YAP 490', ['Try to talk to it', 267], ['Ignore it and leave', 322]));
def(98, st(-1, 'a bite on the hand'), chs('A boiling rock rises in the pit.', 'BAG 418 MUD 371 FOF 486 DOC 348 FIX 406', ['Try again to lift yourself out', 211], ['Wait to see what happens', 276]));
def(99, fn('snattacats', {n:4}));
def(100, to(287));
def(101, ch('Little else of interest.', ['Read the hieroglyphics', 272], ['Investigate the trapdoor', 180], ['Go out and look at the well', 23], ['Leave the area', 309]));
def(102, DEAD);
def(103, ch('The Serpent of Time strikes faster than you can see.', ['Meet your fate', [end('dead', 'The Serpent of Time has claimed another victim.')]]));
def(104, ch('A Deathwraith reaches for you!', ['Draw out a silver weapon', 84, 'silver'], ['Draw out a normal weapon', 32], ['Prepare to cast a spell', 310, 'wiz']));
def(105, to(295));
def(106, ch('A fork in the forest path.', ['The left-hand path', 119], ['The right-hand path', 274]));
def(107, st(-1, 'walking into the wind'), ch('Which way?', ['North-west', 149], ['North-east', 73]));
def(108, chs('He raises his pipe.', 'PEP 427 JIG 353 FAR 450 SUS 408 KID 388', ['Wait to see what happens', 248]));
def(109, ...RING(123, 'The Serpent must tell you: eat nothing from the larder of Throg.'));
def(110, ch('"Take the oars, fool!"', ['Do as he says', 293], ['You will not take orders from him', 223]));
def(111, ch('Baklands Horsemen.', ['Hold your ground', 257], ['Draw your weapon', 313]));
def(112, to(315));
def(113, ch('Which way?', ['Run off north-west', 174], ['Detour round it and go on north', 170]));
def(114, eat(2, 1), ch('Which way now?', ['North-west', 149], ['Northwards', 283]));
def(115, st(-2, 'the snake bite'), chs('Your leg is trapped, and a glowstone is heating your foot!', 'ZAP 462 FAR 438 YOB 362 FOF 390 SUN 375', ['Call on Libra', [libra, to(158)], 'libra'], ['There is only one way out', 186]));
def(116, ch('The Seven Spirits know a protecting chant.', ['Hear the chant', 166], ['Ask them to show their true selves', 323], ['Make plans to leave', 207]));
def(117, ch('A red snake crosses the path and stops.', ['Leave the path and follow it', 226], ['Press on', 306]));
def(118, to(303));
def(119, ch('A wooden door in a hillock, and sounds inside.', ['Creep up to the door', 171], ['Tiptoe past', 92]));
def(120, st(-3, 'the invisible jaws'), to(271));
def(121, ch('Holy Water from Daddu-Yadu for any two things from your pack.', ['Exchange two things for it', [lose(2, {q:'Choose two things to give him'}), item('Holy Water'), to(318)], 'items2'], ['Pretend to leave, then leap on him to rob him', 218], ['Leave', 318]));
def(122, st(-2, 'a night without sleep'), fn('hungry'), to(230));
def(123, dice('1d6', 'r123', 'Roll a die for the flash-fire'), iff('n:r123<=4', [fn('burn123')], [st(-3, 'the fire in your eyes'), sk(-1, 'your eyes')]),
  chs('The snake is now a great winged Serpent.', 'HUF 474 NIF 434 HOT 411 FAL 336 ZAP 460', ['Draw your weapon and climb the tree', 42], ['You have something else in mind', 197]));
def(124, drop('Pearl Ring'), item('Pearl Ring (worth 10 Gold Pieces)'), to(86));
def(125, st(3, 'your rest'), fn('hungry'), ch('Creep off in the early light.', ['A long trek north-west', 47], ['North-north-west', 15], ['North-east', 73]));
def(126, DEAD);
def(127, to(220));
def(128, skill(65, 328, 'Roll two dice: under your Skill and you avoid the storm', 1));
def(129, ...RING(143, 'The Serpent must tell you: four guards protect the entrance to the Fortress of Mampang.'));
def(130, note('The Serpent Ring: when you face one of the Serpents at a section ending in 3, you may hold up the ring and turn to that number less 14 to make it tell you a secret.'), ret);
def(131, DEAD);
def(132, ch('A whistle to summon the ferrymaster, for 2 Gold Pieces or a spell artefact.', ['Pay 2 Gold Pieces', [gold(-2), item('Whistle'), to(324)], 'gold>=2'], ['Give her a spell artefact', [lose(1, {only:'spell', q:'Choose the artefact you give her'}), item('Whistle'), to(324)], 'spellItem'], ['No thank you', 324]));
def(133, ch('Night is coming at the edge of the forest.', ['Camp here', 55], ['Carry on through the night', 159]));
def(134, ch('It asks for a gift of friendship.', ['Give it something valuable', [fn('gift134'), to(50)], 'items'], ['Refuse', 210]));
def(135, st(-2, 'a falling rock'), ch('The building is collapsing!', ['Go back to the hieroglyphics and keep reading', 164], ['Pray to Libra', [libra, to(320)], 'libra'], ['Pray to this new goddess for mercy', 206]));
def(136, ch('Marsh Goblins arrive in the clearing.', ['Wait until they have gone', 292], ['Step forward and show yourself', 91]));
def(137, ch('Arrows land beside you.', ['Hold up your hands', 259], ['Go back and take a wide detour round the camp', 61]));
def(138, note('They cannot understand you, nor you them, without an interpreting spell.'), again(91));
def(139, fight(foe('Wild Bear', 8, 8), {win:20}));
def(140, to(133));
def(141, luck([], [st(-2, 'stones in the storm')], 'Test your Luck in the dust storm'), to(10));
def(142, ch('He is not interested.', ['Stay and watch him, and ask his help', 7], ['Leave the pit', 318]));
def(143, ch('The Moon Serpent hovers above you!', ['Draw your weapon', 45], ['Cast a spell', 96, 'wiz'], ['Use your means of making fire', 155, 'fire']));
def(144, st(-2, 'a night without sleep'), fn('hungry'), to(11));
def(145, ch('Shalla, Throff\'s priest, chained in his own temple.', ['Release him', 40], ['Leave him there', 262]));
def(146, eat(2, 1), to(20));
def(147, iff(c => c.sf.rowing, [sk(1, 'you are ashore; the rowing is over'), unflag('rowing')], []), luck(182, 253, 'Wading through the Vischlami Swamp: Test your Luck'));
def(148, drop('Sand'), fight(foe('Snake (the Fire Serpent, put out)', 5, 6), {win:[flag('s_fire'), to(306)]}));
def(149, ch('A primitive village bars your way.', ['Enter the village', 19], ['Detour north-east round it', 283]));
def(150, ch('Shadrack offers you a meal.', ['Eat with him', [ate(2, 1), to('150b')]], ['Don\'t', '150b']));
S['150b'] = {s:[flag('know_air'), note('The Air Serpent can leave its body as a puff of gas, but dies if it cannot get back in within minutes: destroy its empty body.'), st(3, 'a night in Shadrack\'s cave'), fn('wake'), item('Galehorn'), ch('Where now?', ['Set off northwards', 85], ['Rejoin the main trail', 230])]};
def(151, st(-4, 'hanging on the cross'), ch('They leave you tied high on a cross.', ['Wait for your fate', 102], ['Call on your goddess', [libra, to(243)], 'libra']));
/* sections 152 to 205 */
def(152, ate(2, 1), ch('A red-furred Fox wants your food.', ['Throw it some food', 80, 'prov>=1'], ['Cast a spell', 179, 'wiz'], ['Draw your weapon and attack it', 256]));
def(153, drop('Chainmail Suit'), item('Chainmail Armour'), flag('chainmail'), {t:'sk', n:1, over:true, why:'the chainmail'}, note('While you wear it: +1 Skill, and after each wound a die, 5 or 6 and it costs you only 1.'), to(86));
def(154, ch('4 Gold Pieces, a pouch of fine brown sand and a green-haired wig.', ['Keep them all', [gold(4), item('Sand', 'Green-Haired Wig')]], ['Keep the gold only', [gold(4)]], ['Keep the gold and the sand', [gold(4), item('Sand')]], ['Keep the gold and the wig', [gold(4), item('Green-Haired Wig')]], ['Leave them', []]), to(273));
def(155, ch('Fire is the Moon Serpent\'s weakness.', ['Make a fire and fight it with flame', [fight(foe('Moon Serpent', 7, 6, {serpent:true}), {win:62})], 'fire'], ['You have nothing to make fire with', [again(143)]]));
def(156, to(145));
def(157, ch('A fly is sucked into the whirlwind.', ['Touch it', 126], ['Leave it be and go on', 322]));
def(158, st(-3, 'the heat in your foot'), flag('know_earth'), ch('Libra frees you.', ['Leave this area quickly', 165], ['Look for the Earth Serpent', 307]));
def(159, eat(2, 1), fn('hungry'), st(-2, 'a night without sleep'), to(13));
def(160, to(271));
def(161, to(202));
def(162, ch('"Friend or foe?"', ['Treat it as a friend', 134], ['Treat it as a foe', 210]));
def(163, roll('1d6', 'Roll a die for the Whortle soup', [1,5,231], [6,6,18]));
def(164, ch('Chant the goddess\'s name three times, if you remember it.', ['You remember it: chant it', 9], ['Pray to Libra', [libra, to(320)], 'libra'], ['Ask this goddess for mercy', 206]));
def(165, to(133));
def(166, flag('heardChant'), ch('Repeat the spirits\' verse?', ['Repeat it', 297], ['Don\'t', 3]));
def(167, luck(27, 77));
def(168, to(295));
def(169, note('The Sun Serpent must tell you: beware the breath of the Mucalytics.'), again(183));
def(170, ch('No shelter as night falls.', ['Bed down to rest and eat', 225], ['Keep going through the night', 255]));
def(171, chs('You cannot see through the door.', 'TEL 425 DOP 469 POP 399 ZAP 409 FAR 354', ['Leave the area', 92], ['Open the door', 265]));
def(172, ch('The Water Serpent.', ['Fight it', [fight(foe('Water Serpent', 10, 11, {serpent:true}), {win:[flag('s_water'), to(75)]})]], ['Look in your pack for something to use', 245]));
def(173, to(133));
def(174, to(137));
def(175, ch('Arrows fly at you.', ['Roll three dice', [fn('arrows175')]]));
def(176, ch('A snake charmer in a pit.', ['Shout down to him', 200], ['Leap down with your weapon ready', 218], ['Sneak away', 318]));
def(177, drop('Horn'), iff('has:Galehorn', [], [item('Galehorn')]), note('An ornate Galehorn: its wind answers only to sorcery.'), to(86));
def(178, chs('Which spell?', 'WAL 337 FOG 380 LAW 430 FIX 463 MUD 483', ['You know none of these: draw your weapon', 258]));
def(179, chs('Which spell?', 'GUM 497 NIF 400 FOG 468 HOT 349 YAP 416', ['Throw it some food', 80, 'prov>=1'], ['Draw your weapon', 256]));
def(180, ch('A wild old man at the foot of the steps!', ['Climb down to see who he is', 145], ['Leave the building', 309]));
def(181, to(114));
def(182, eat(2, 1), ch('Something is crashing towards you.', ['Stay and hide', 136], ['Run the other way', 270], ['Wait and see', 316]));
def(183, item('Flask of Oil'), flag('know_water'), flag('know_sun'), ch('Fenestra shows you the Sun Serpent in her Orb.', ['Ask her advice on crossing Lake Ilklala', 132], ['Ask her other advice about the Serpents', 76], ['Leave and rejoin the path', 92]));
def(184, ch('Manata wants your boots for news of the Seven Serpents.', ['Give him the boots', 228], ['Keep them', 108]));
def(185, chs('A Rock Demon rises from the ground!', 'DUD 478 RAZ 372 ROK 352 ZAP 455 KIN 382', ['Draw your sword', 268]));
def(186, end('dead', 'With only one leg you cannot go on with your mission.'));
def(187, to(20));
def(188, fight([foe('First Klattaman', 8, 7), foe('Second Klattaman', 8, 6), foe('Third Klattaman', 7, 7)], {mode:'all', win:251}));
def(189, flag('throffName'), st(-2, 'a twisted ankle'), chs('The temple is shaking!', 'FOF 429 ROK 369 FIX 481 MAG 335 NEP 412', ['Rush for the entrance', 135]));
def(190, ch('A spindly creature at a Glass Orb.', ['Politely announce yourself', 282], ['Draw your weapon and attack', 29]));
def(191, chs('Choose your spell quickly.', 'DUD 370 BIG 440 SUN 334 ZAP 488 MAG 345', ['You know none of these: draw your weapon', 286]));
def(192, ch('The Elves grow hostile.', ['Say you would like to look round their camp first', 112], ['Say you are a trader and will trade for food', 79]));
def(193, st(-2, 'invisible jaws'), ch('Something invisible attacked you.', ['Run away', 271], ['Find out more about your attacker', 90]));
def(194, fight([foe('First Marsh Goblin', 7, 6), foe('Second Marsh Goblin', 6, 5), foe('Third Marsh Goblin', 6, 6), foe('Fourth Marsh Goblin', 5, 6)], {mode:'seq', flee:{to:A(168), free:true, label:'Run away'}, win:277}));
def(195, item('Golden Snake Charm'), note('Wear it once to restore your Luck to its Initial score; then it is worth only 1 Gold Piece.'), to(92));
def(196, to(106));
def(197, ch('Do you have any of these?', ['Sand', 148, 'has:Sand'], ['A tinderbox', 266, 'has:Tinderbox'], ['Borrinskin boots', 319, 'has:Fur Boots of Borrinskin'], ['None: go back and choose again', [again(123)]], ['None: leave without delay', 306]));
def(198, flag('halfPrice'), flag('freeGift'), to(315));
def(199, ch('The ferryman wants 4 Gold Pieces in advance.', ['Pay him', [gold(-4), to(110)], 'gold>=4'], ['You haven\'t that much: fight or trick him', 49, 'gold<4']));
def(200, ch('"Join usss, stranger."', ['Climb down into the pit', 301], ['Leave him to his snakes', 318]));
def(201, flag('pneu', 'new'), note('Pneumonia: tomorrow morning −2 Skill and −2 Stamina, then every morning −1 Skill and −3 Stamina until you are cured.'), to(10));
def(202, fn('bit202a'), fight([foe('First Snake', 7, 3), foe('Second Snake', 6, 1), foe('Third Snake', 6, 4), foe('Fourth Snake', 5, 2), foe('Fifth Snake', 6, 2), foe('Sixth Snake', 7, 1)], {mode:'seq', win:[fn('bit202b'), fight(foe('Snake Charmer', 6, 7), {rounds:5, after:312, win:260})]}));
def(203, drop('Secrets of the Baklands'), flag('knowSham'), note('The parchment: The Sham lives on the Klatta-Bak Steppes to the north-east and likes gifts, but is not what she seems. The deadliest plants of the Snatta forest are affected by Essence of Bark.'), to(86));
def(204, ate(2, 1), ch('Their champion faces you with a club.', ['Use your magic', 229, 'wiz'], ['Draw your weapon', 280]));
def(205, ch('The Deathwraith is only Renfren, a joker.', ['Finish him off', 326], ['Threaten him for information', 72]));
/* sections 206 to 262 */
def(206, ch('Renounce Libra and worship Throff, or perish.', ['Accept, and worship Throff', [flag('noLibra'), note('You may never again call on Libra.'), to(298)]], ['Refuse and take your chances', 238]));
def(207, ch('"This warning shall be your last."', ['Ignore it and go on', 140], ['Stop', 232]));
def(208, note('You cannot understand one another without an interpreting spell.'), again(316));
def(209, note('The Air Serpent must tell you: in the dark chamber of night, do not light your way with the blood candle.'), again(223));
def(210, ch('"Get out of my way!"', ['Stand aside and let it pass', 114], ['You will not be ordered about', 181]));
def(211, skill([luck([st(-1, 'a bite on one hand')], [st(-2, 'bites on both hands')], 'Test your Luck: does it bite one hand or both?'), to(43)], [again(98, 'you cannot get a grip')], 'Roll two dice: under your Skill and you get a grip', 1));
def(212, to(106));
def(213, ch('In the middle of the lake the water bubbles.', ['See what it is', 28], ['Steer wide round it', 36]));
def(214, eat(2, 0), ch('A soft plop from the fallen tree.', ['Investigate the sound', 193], ['Go on', 120]));
def(215, ch('They will feed you, for a price.', ['Go to the kitchen tent', 321], ['Think about escaping', 311]));
def(216, st(-1, 'acid spit'), fn('beetle216'));
def(217, ch('A ruined temple by a dried-up well.', ['Investigate the ruins', 63], ['Check the well', 23], ['Leave', 309]));
def(218, to(202));
def(219, to(10));
def(220, flag('s_earth'), to(165));
def(221, item('Whistle'), note('First thing in the morning on the shore of Lake Ilklala you may blow it: turn to 199.'), lk(3), to(92));
def(222, ch('The cowled spectre watched the fight.', ['Advance towards it', 104], ['Escape from this place', 113]));
def(223, chs('The ferryman shrivels and the Air Serpent rises from him!', 'ZAP 363 KIN 419 SIX 482 DUM 464 HUF 350', ['Draw your weapon', 261], ['Investigate the ferryman\'s body', 21]));
def(224, st(2, 'some sleep'), fn('hungry'), ch('Which way at dawn?', ['North-east', 15], ['North-west', 217]));
def(225, eat(2, 1), ch('The Fire Serpent is lifting your pack!', ['Dive on to your pack and hold on', 100], ['Let it go and follow on foot', 58]));
def(226, ch('The red snake climbs into a tree and looks for you.', ['Walk up to the tree, ready for danger', 123], ['Go back to the path', 306]));
def(227, drop('Axe (from the caravan)'), {t:'wpnAdd', w:{n:'Hewing Axe', atk:-2, dmg:2, edge:true}}, item('Hewing Axe'), note('It fells a tree with one blow; as a weapon it costs 2 from your Attack Strength.'), to(86));
def(228, drop('Fur Boots of Borrinskin'), ch('He can tell you where one of the Serpents is.', ['Follow his directions', 12], ['Climb out and go the way you were going', 318]));
def(229, chs('Which spell?', 'SAP 340 RES 402 DUD 494 GAK 420 LAW 457', ['You know none of these: use your weapon', 280]));
def(230, ch('Three Centaurs ride towards you.', ['Be friendly', 111], ['Be aggressive', 313]));
def(231, {t:'restore', a:['lk']}, ate(2, 1), ch('The old Elf orders more tea.', ['Tell them jokes', 275], ['Say you are tired and would like to rest', 69], ['Ask to see their wares', 315]));
def(232, ch('"A wise move, mortal."', ['Demand their magical chant', 166], ['Ask them for proof of who they are', 323]));
def(233, ch('No one comes.', ['Wander along the shore', 241], ['Call out for help', 57], ['Wait a little longer', 304]));
def(234, ch('She will give you one spell artefact for two of yours.', ['Exchange', [lose(2, {only:'spell', q:'Choose two spell artefacts to give her'}), fn('pickArte'), to(183)], 'spell2'], ['Not now', 183]));
def(235, st(3, 'an undisturbed night'), fn('hungry'), ch('Three paths into the forest.', ['The left-hand path', 13], ['The right-hand path', 329], ['The middle path', 214]));
def(236, st(-1, 'the heat'), to(211));
def(237, eat(2, 1), st(1, 'some sleep'), fn('hungry'), to(11));
def(238, DEAD);
def(239, ch('Which way?', ['North-west', 149], ['A wide detour, then north', 283]));
def(240, to(173));
def(241, ch('Nothing either way along the shore.', ['Shout for attention', 57], ['Sit and wait for help', 233]));
def(242, st(-1, 'a jolt'), st(-1, 'another jolt'), ch('Something magical stops you drawing your weapon.', ['Carry on regardless', 190], ['Leave and go back to the trail', 92]));
def(243, st(-3, 'the crows'), {t:'dropAll'}, {t:'goldAll'}, {t:'prov', n:-99}, note('The Black Elves have taken all your possessions but your weapon and backpack.'), to(269));
def(244, eat(2, 1), chs('A Wild Bear bars your way.', 'LAW 437 SIX 415 YAP 361 DUM 485 FIX 333', ['Draw your weapon', 139]));
def(245, ch('What will you use from your pack?', ['A flask of oil', 14, 'has:Flask of Oil'], ['A lucky talisman', 278, 'has:Lucky Talisman|has:Lucky Charm|has:Talisman'], ['Snake-bite antidote', 81, 'has:Snake-bite Antidote'], ['None of these: choose again', [again(303)]]));
def(246, st(-2, 'the Snattacat\'s teeth'), fight(foe('Snattacat', 7, 9, {invis:true}), {rounds:6, after:99, note:'It is invisible: 2 off your Attack Strength, except in the round after you wound it.', win:41}));
def(247, fn('soak247'), dice('3d6', 'r247', 'Roll three dice against your Stamina'), iff(c => +c.sf.r247 < +c.st, [to(284)], [to(201)]));
def(248, DEAD);
def(249, note('The Earth Serpent must tell you: offer no gold to Valignya.'), again(263));
def(250, ch('You cannot read them.', ['Open the trapdoor', 180], ['Keep searching the ruins', 101], ['Go out to the well', 23]));
def(251, fn('klatta251'), st(1, 'a broken night\'s rest'), fn('hungry'), ch('Which way?', ['North-west', 83], ['North-north-west', 283], ['Straight ahead, north', 60]));
def(252, to(92));
def(253, iff('has:Tinderbox', [note('You burn the leeches off with your tinderbox.')], [st(-2, 'three giant leeches')]), to(182));
def(254, flag('gift2'), fn('gift134'), to(50));
def(255, eat(2, 1), st(-2, 'a night without sleep'), fn('hungry'), ch('The Klatta-Bak Steppes at dawn.', ['North-west', 83], ['North-north-west', 283], ['Northwards', 60]));
def(256, fight(foe('Firefox', 7, 6), {winWounds:1, win:71}));
def(257, ch('The Horsemen will carry you.', ['To Manata the Snake Charmer, north-west', 64], ['To a caravan, north-east', 2]));
def(258, fight([foe('First Nighthawk', 7, 5), foe('Second Nighthawk', 6, 5), foe('Third Nighthawk', 7, 5), foe('Fourth Nighthawk', 7, 4)], {mode:'all', rounds:3, after:314, win:314}));
def(259, ch('Black Elf traders. "What is your purpose?"', ['Say you are a trader and ask to see their wares', 315], ['Tell him of your mission and ask about the Seven Serpents', 37], ['Say you want food and shelter and will pay handsomely', 215]));
def(260, ch('The Snake Charmer\'s Bamboo Pipe and a bottle of Holy Water.', ['Keep them both', [item('Bamboo Flute', 'Holy Water')]], ['Keep the pipe', [item('Bamboo Flute')]], ['Keep the Holy Water', [item('Holy Water')]], ['Leave them', []]), fn('poison260'), to(318));
def(261, fn('air261'));
def(262, ch('On your way out.', ['Look at the well', 23], ['Leave the area', 309]));
/* sections 263 to 320 */
def(263, chs('The Earth Serpent grows before your eyes!', 'DUM 367 HUF 351 DOZ 491 NAP 443', ['Fight it with your weapon', 54], ['Fight it with your bare hands', 66]));
def(264, fn('hungry'), ch('How will you cross the lake?', ['Blow Fenestra\'s whistle (turn to 199)', 199, 'has:Whistle'], ['Follow the shore looking for life', 241], ['Call out for attention', 57], ['Wait for help to arrive', 233]));
def(265, ch('A glowing light and voices ahead.', ['Creep along to see', 190], ['Draw your weapon and march boldly on', 242]));
def(266, fight(foe('Fire Serpent', 13, 12, {serpent:true}), {win:[flag('s_fire'), to(306)]}));
def(267, ch('No clear reaction.', ['Approach it more closely', 157], ['Leave', 322]));
def(268, fn('demon268'));
def(269, ch('Night falls.', ['Bed down for the night', 237], ['Carry on through the night', 144]));
def(270, to(295));
def(271, ch('A fork in the path.', ['Left', 119], ['Right', 329]));
def(272, chs('Try to read the hieroglyphics? You may cast a spell first.', 'POP 489 WAL 417 GUM 374 SUS 401 DOC 465', ['Test your Luck to read them', [luck([chs('Lucky. You may still cast a spell before you turn on.', 'POP 489 WAL 417 GUM 374 SUS 401 DOC 465', ['Turn to 189', 189])], [chs('Unlucky. You may still cast a spell before you turn on.', 'POP 489 WAL 417 GUM 374 SUS 401 DOC 465', ['Turn to 250', 250])], 'Test your Luck to read the hieroglyphics')]], ['Don\'t risk your Luck: choose again', [again(101)]]));
def(273, ch('Across the Baddu-Bak Plains.', ['North-west', 176], ['North-north-east', 137], ['North-east', 85]));
def(274, chs('Invisible Snattacats are advancing!', 'FAR 467 FOF 454 ROK 431 GUM 376 GOB 343', ['Spring up and run off down the path', 246], ['Stand and face them', 99]));
def(275, ch('You are the star of the show.', ['Ask to visit their store', 198], ['Ask for a place to rest', 26]));
def(276, st(-2, 'the heat'), chs('Glowing rocks all round you.', 'BAG 418 MUD 371 FOF 486 DOC 348 FIX 406', ['Risk climbing out', 211]));
def(277, ch('6 Gold Pieces, a parchment scroll, and nuts and berries enough for two meals.', ['Take them all', [gold(6), item('Parchment Scroll'), {t:'prov', n:2}]], ['Take the gold and the food', [gold(6), {t:'prov', n:2}]], ['Take the gold only', [gold(6)]], ['Leave them', []]), iff('war', [to(330)], [to(270)]));
def(278, flag('talismanOn'), to(67));
def(279, note('The Air Serpent must tell you: in the dark chamber of night, do not light your way with the blood candle.'), again(293));
def(280, fight(foe('Klattaman Champion', 9, 8), {win:240}));
def(281, DEAD);
def(282, ch('"I am Fenestra, Elf Sorceress."', ['Ask whether she has magic of use to you', 234], ['Ask how best to cross Lake Ilklala', 132], ['Talk of "strange happenings"', 5]));
def(283, ch('The Forest of the Snatta lies ahead.', ['Eat Provisions here', 78, 'prov'], ['Don\'t eat', 300]));
def(284, st(-1, 'a mild cold'), flag('cold'), to(10));
def(285, ch('Which way?', ['Due north', 170], ['North-west', 137]));
def(286, fight(foe('Baddu-Beetle', 7, 9), {winWounds:1, win:216}));
def(287, chs('Three Klattamen with clubs!', 'YOB 475 KID 439 GAK 456 KIN 344 GOD 356', ['Draw your weapon and fight', 188], ['Try to talk to them', 38]));
def(288, st(-4, 'hanging on the cross'), ch('The caravan leaves you to the crows.', ['Wait for your fate', 102], ['Call on your goddess', [libra, to(243)], 'libra']));
def(289, note('The Water Serpent must tell you: pay respect to Naggamanteh the torture master.'), again(303));
def(290, fn('sham290'), to(114));
def(291, fight(foe('Flying Fish', 8, 8), {win:75}));
def(292, ch('The Goblins hurry on.', ['Wait to see what was following them', 105], ['Leave the area', 270]));
def(293, flag('rowing'), note('Rowing the heavy water: −1 Skill until you reach the shore.'), sk(-1, 'rowing the heavy water'), chs('The ferryman shrivels and the Air Serpent forms above you!', 'ZAP 363 KIN 419 SIX 482 DUM 464 HUF 350', ['Draw your weapon', 261], ['See what has happened to the ferryman', 21]));
def(294, to(269));
def(295, ch('A winged serpent rises from the reeds!', ['Draw your weapon', 103], ['Cast a spell', 53, 'wiz'], ['Recite the chant from the scroll: turn to the number it suggests', [{t:'num', q:'Which number does the chant suggest?', hint:'The chant is drawn on the page facing 410 of the book. Read it and turn to the number it gives you.', min:1, max:498, k:'_nTime', goto:true, btn:'Turn to it'}], 'f:timeChant']));
def(296, drop('Medicinal Potions'), item('Healing Potion (cures any disease)'), lk(2), to(92));
def(297, DEAD);
def(298, flag('noLibra'), to(309));
def(299, to(288));
def(300, st(-1, 'a rolling rock'), chs('The rock erupts like a volcano!', 'DOZ 453 MAG 378 WOK 477 FOG 447 HUF 428', ['Run to avoid the falling rocks', 30]));
def(301, ch('He wants to see your artefacts.', ['Open your pack and show him', 87], ['Refuse and ask about him', 108]));
def(302, st(-2, 'a night without sleep'), fn('hungry'), ch('Which way at dawn?', ['North-east', 15], ['North-west', 217]));
def(303, chs('The Water Serpent rises from the lake!', 'WOK 436 FOF 493 RAZ 414 MUD 473 HOT 385', ['Fight it another way', 172]));
def(304, ch('No one comes to the shore.', ['You have no way to summon the ferryman', [end('dead', 'Without a way to summon the ferryman you cannot cross Lake Ilklala.')]]));
def(305, iff('libra', [ch('Your one hope: a prayer to Libra.', ['Pray to Libra', [libra, to(56)]])], [end('dead', 'You have already called on Libra; the Stranglebush crushes you.')]));
def(306, ch('A fork in the trail.', ['Left fork', 244], ['Right fork', 214]));
def(307, to(263));
def(308, roll('1d6', 'Roll a die in the dust storm', [1,2,44], [3,4,141], [5,6,219]));
def(309, ch('Which way?', ['Due north', 149], ['North-east', 15]));
def(310, chs('Which spell?', 'NAP 470 MAG 452 FIX 433 DIM 487 SUS 424', ['A normal weapon', 32], ['A silver weapon', 84, 'silver']));
def(311, ch('Arrows rain down.', ['Roll one die', [fn('arrows311')]]), to(269));
def(312, to(248));
def(313, ch('Bows are aimed at you.', ['Drop your weapon and cast a spell', 175, 'wiz'], ['Throw yourself into their midst', 70]));
def(314, flag('eagleMsg'), item('Royal Message'), note('The King\'s message: your quest is discovered; the Archmage\'s messengers are carrying the news to Mampang. Find and destroy them before word arrives.'), to(48));
def(315, fn('oolooh315'));
def(316, chs('Three Marsh Goblins.', 'GOB 459 NIF 331 POP 484 RAP 396 NIP 347', ['Draw your sword', 194], ['Talk to them', 208]));
def(317, to(92));
def(318, to(47));
def(319, fight(foe('Fire Serpent', 13, 12, {serpent:true}), {win:[flag('s_fire'), to(306)]}));
def(320, fn('libra320'), st(-1, 'a falling stone'), st(-3, 'a stone on the head'), ch('Libra cannot help you in another god\'s temple.', ['Pray to the goddess of the temple', 206], ['Open the trapdoor', 156]));
/* sections 321 to 380 */
def(321, ch('Whortle soup, Gloister and bread, and herb tea for 6 Gold Pieces.', ['Pay 6 Gold Pieces', [gold(-6), to(163)], 'gold>=6'], ['You can\'t afford it, or don\'t wish to buy', 192]));
def(322, ch('Across the steppes.', ['North-west', 149], ['North-east', 73]));
def(323, sk(-1, 'the shock'), to(133));
def(324, iff('has:Whistle', [note('Fenestra\'s whistle summons the ferryman of Lake Ilklala: first thing in the morning on its shore, blow it (turn to 199).'), lk(3, 'finding the whistle')]), ch('Fenestra offers you one gift.', ['A medicinal potion', 296], ['A lucky charm', 195], ['A calling-whistle', 221]));
def(325, {t:'dropAll'}, {t:'prov', n:-99}, note('The Horsemen take all your artefacts and Provisions.'), to(273));
def(326, to(143));
def(327, st(-3, 'a fall on the rock'), to(114));
def(328, to(247));
def(329, chs('The Stranglebush is wrapping round you!', 'NIP 466 GOB 346 ROK 368 FIX 448 HOT 387', ['Draw your weapon', 167], ['Use your Essence of Bark', 212, 'has:Essence of Bark'], ['Use your Hewing Axe', 196, 'has:Hewing Axe']));
def(330, flag('timeChant'), note('A voice: the scroll holds a chant to make the Serpent of Time powerless. If you meet that Serpent, do not fight it: hold up the scroll and recite the chant, which will suggest a number to turn to. (The chant is drawn on the page facing 410.)'), again(270));
def(331, cost(1), iff('has:Nose Plugs', [ch('You are safe from the stench.', ['Fight the Goblins', 194], ['Run from them', 168])], [st(-3, 'the stench'), to(168)]));
def(332, cost(4), note('The spell works only on unintelligent creatures.'), again(49));
def(333, cost(1), iff('staff', [to(20)], [st(-2, 'the Bear'), to(139)]));
def(334, cost(1), iff('has:Sun Jewel', [to(24)], [st(-3, 'the Beetle'), to(286)]));
def(335, cost(2), st(-2, 'another fall'), to(135));
def(336, cost(2), flag('noFall'), ch('You are safe from falls for a while.', ['Climb the tree with your weapon', 42], ['Search for another means of attack', 197]));
def(337, cost(4), to(258));
def(338, to(498));
def(339, cost(1), to(52));
def(340, cost(2), flag('calm340'), to(280));
def(341, cost(2), ch('You are protected from the Elves\' magical traps.', ['Follow the old man', 151], ['Plan an escape', 311]));
def(342, {t:'restore', a:['st']}, to(498));
def(343, iff('teeth', [cost(2), fn('useTeeth', {n:2}), ch('The Snattacats kill your Goblins.', ['Fight them yourself', 99], ['Run away', 246])], [st(-3, 'Snattacat claws'), to(99)]));
def(344, cost(1), iff('has:Gold-Backed Mirror', [luck(381, 365)], [st(-2, 'their clubs'), to(188)]));
def(345, cost(2), st(-2, 'the Beetle'), to(286));
def(346, fn('teeth346'));
def(347, cost(1), iff('has:Yellow Powder', [to(168)], [to(194)]));
def(348, cost(1), iff('has:Healing Potion|has:Medicinal|has:Blimberry Juice', [{t:'restore', a:['st']}, to(211)], [to(236)]));
def(349, cost(4), to(256));
def(350, cost(1), iff('has:Galehorn', [flag('s_air'), to(213)], [to(395)]));
def(351, cost(1), iff('has:Galehorn', [to(127)], [st(-3, 'the Serpent strikes'), to(54)]));
def(352, cost(1), iff('has:Stone Dust', [drop('Stone Dust'), note('You throw your stone dust on the Demon, but it is made of stone already.')], []), st(-2, 'the Rock Demon'), to(268));
def(353, cost(1), to(248));
def(354, cost(1), iff('has:Orb of Crystal', [to(492)], [again(171)]));
def(355, cost(4), to(309));
def(356, cost(1), iff('has:Jewel of Gold', [st(1, 'a broken night\'s rest'), fn('hungry'), ch('The Klattamen go.', ['North-west', 83], ['North-north-west', 283], ['Northwards', 60])], [st(-2, 'their clubs'), to(188)]));
def(357, fn('seven357'), to(498));
def(358, iff('teeth', [cost(2), fn('useTeeth', {n:2}), to(74)], [st(-3, 'Snattacat claws'), to(74)]));
def(359, cost(1), iff('has:Galehorn', [to(322)], [again(97)]));
def(360, cost(1), iff('has:Beeswax', [flag('wax360'), to(291)], [st(-2, 'the Flying Fish'), to(291)]));
def(361, cost(1), iff('has:Green-Haired Wig', [again(244)], [st(-2, 'the Bear'), to(139)]));
def(362, cost(1), iff('has:Giant\'s Tooth', [to(307)], [again(115)]));
def(363, cost(4), to(395));
def(364, cost(2), st(-2, 'the Serpent'), to(45));
def(365, drop('Gold-Backed Mirror'), to(188));
def(366, cost(2), ch('The old Elf is leading you into a trap.', ['Go along, and slip away when you can', 311], ['Offer to buy Provisions', 215]));
def(367, cost(2), to(54));
def(368, cost(1), iff('has:Stone Dust', [drop('Stone Dust'), to(167)], [to(305)]));
def(369, cost(1), iff('has:Stone Dust', [drop('Stone Dust'), note('You throw the dust and it turns to stone, which does not help you.')], []), st(-3, 'a falling rock'), to(135));
def(370, cost(2), st(-2, 'the Beetle\'s claw'), to(286));
def(371, cost(1), iff('has:Sand', [drop('Sand'), to(43)], [to(236)]));
def(372, cost(1), iff('has:Beeswax', [flag('wax372')], [flag('over372')]), to(268));
def(373, cost(1), iff('staff', [flag('fish373')], [st(-2, 'the Flying Fish')]), to(291));
def(374, cost(1), iff('has:Vial of Glue', [drop('Vial of Glue'), again(272)], [again(272)]));
def(375, cost(1), again(115));
def(376, cost(1), iff('has:Vial of Glue', [drop('Vial of Glue'), luck([flag('cats3')], [], 'Test your Luck: does the glue catch a Snattacat?'), to(99)], [st(-3, 'Snattacat claws'), to(99)]));
def(377, cost(4), to(62));
def(378, cost(2), again(300));
def(379, cost(1), iff('staff', [to(110)], [again(49)]));
def(380, cost(2), st(-1, 'a Nighthawk\'s beak'), to(258));
/* sections 381 to 498 */
def(381, note('The Mirror does not break; you pick it up again later.'), to(188));
def(382, cost(1), iff('has:Gold-Backed Mirror', [flag('demonTwin'), to(268)], [st(-3, 'the Rock Demon'), to(268)]));
def(383, cost(4), to(160));
def(384, to(163));
def(385, cost(4), again(172));
def(386, sk(-2, 'the Serpents\' warning'), st(-1, 'the Serpents\' warning'), lk(-2, 'the Serpents\' warning'), to(498));
def(387, cost(4), to(167));
def(388, cost(1), iff('has:Bracelet of Bone', [to(260)], [to(248)]));
def(389, cost(1), iff('has:Sand', [drop('Sand'), ch('The enigma does not touch the ground.', ['Investigate it more carefully', 157], ['Ignore it and go on', 322])], [again(97)]));
def(390, cost(4), again(115));
def(391, cost(2), flag('dazed391'), to(70));
def(392, cost(1), st(-2, 'the Moon Serpent'), to(45));
def(393, fn('count393'));
def(394, cost(1), iff('has:Jewel of Gold', [to(384)], [to(151)]));
def(395, st(-2, 'the choking gas'), chs('The swirling shape closes round you!', 'DUM 464 KIN 419 SIX 482 HUF 350 ZAP 363', ['Draw your weapon', 261], ['Help the ferryman', 21]));
def(396, cost(1), iff('has:Green-Haired Wig', [to(410)], [ch('The spell will not work.', ['Run away', 168], ['Draw your weapon', 194])]));
def(397, cost(4), to(309));
def(398, cost(1), iff('has:Pearl Ring', [to(271)], [flag('fakeInvis'), to(74)]));
def(399, cost(1), again(171));
def(400, cost(1), iff('has:Nose Plugs', [], [st(-3, 'the stench')]), to(95));
def(401, cost(2), ch('The hieroglyphics conceal a trap.', ['Open the trapdoor', 180], ['Look around a bit more', 101], ['Read them anyway', 189]));
def(402, cost(1), st(-3, 'the Champion\'s club'), to(280));
def(403, cost(1), iff('has:Nose Plugs', [], [st(-3, 'the stench')]), to(291));
def(404, cost(2), again(49));
def(405, cost(1), st(-2, 'the Moon Serpent'), to(45));
def(406, cost(1), st(-2, 'the heat'), to(236));
def(407, cost(4), to(309));
def(408, cost(2), ch('His music is enchanted!', ['Show him your pack', 87], ['Leave the pit quickly', 318], ['Listen to his tune', 248]));
def(409, cost(4), to(265));
def(410, flag('timeChant'), note('The Goblins\' scroll holds the chant against the Serpent of Time (drawn on the page facing 410 of the book). Work out the number it suggests: when you meet the Serpent of Time, you may turn to it.'), to(295));
def(411, cost(4), ch('Your fireball bounces off.', ['Draw your weapon and climb the tree', 42], ['Choose another means of attack', 197], ['Leave it and move on', 306]));
def(412, cost(5), again(189));
def(413, cost(2), st(-2, 'the Moon Serpent'), to(45));
def(414, cost(1), iff('has:Beeswax', [flag('wax414'), to(172)], [st(-3, 'the Water Serpent'), to(172)]));
def(415, cost(2), to(139));
def(416, cost(1), iff('has:Green-Haired Wig', [], [st(-2, 'the Fox')]), to(256));
def(417, cost(2), again(272));
def(418, cost(5), to(236));
def(419, cost(1), to(395));
def(420, cost(1), iff('has:Black Facemask', [to(173)], [st(-2, 'the Champion\'s club'), to(280)]));
def(421, cost(1), again(97));
def(422, cost(2), fight([foe('Third Horseman', 7, 8), foe('Second Horseman', 7, 6)], {mode:'seq', win:[ch('The last Horseman is dazed and helpless.', ['Let him surrender', 35], ['Finish them all off', [fight(foe('First Horseman', 7, 7)), to(154)]])]}));
def(423, cost(1), iff('has:Orb of Crystal', [to(271)], [st(-3, 'Snattacat claws'), to(74)]));
def(424, cost(2), to(32));
def(425, cost(1), again(171));
def(426, cost(4), to(75));
def(427, cost(1), to(248));
def(428, cost(1), iff('has:Galehorn', [], [st(-2, 'falling stones')]), to(30));
def(429, cost(4), to(9));
def(430, cost(4), to(314));
def(431, cost(1), iff('has:Stone Dust', [drop('Stone Dust'), luck([flag('cats1')], [flag('cats3')], 'Test your Luck: how many do you turn to stone?'), to(99)], [st(-3, 'Snattacat claws'), to(99)]));
def(432, cost(1), to(151));
def(433, cost(1), st(-2, 'the Deathwraith\'s fingers'), to(32));
def(434, cost(1), iff('has:Nose Plugs', [], [st(-3, 'the stench')]), again(123));
def(435, {t:'restore', a:['sk', 'st']}, iff(c => !c.sf.s_sun, [to(458)], [to(498)]));
def(436, cost(1), iff('gold>=1|has:coin', [iff('gold>=1', [gold(-1)], [drop('coin')]), note('The coin becomes an invisible shield.'), flag('shield436'), to(172)], [to(172)]));
def(437, cost(4), to(20));
def(438, cost(1), again(115));
def(439, cost(1), iff('has:Bracelet of Bone', [to(251)], [st(-2, 'their clubs'), to(188)]));
def(440, cost(2), flag('big440'), to(286));
def(441, cost(1), iff('has:Healing Potion|has:Medicinal|has:Blimberry Juice', [ch('Who takes the potion?', ['Use it on yourself', [fn('potUse441'), {t:'restore', a:['st']}, again(49)]], ['Give it to the ferryman', [fn('potUse441'), to(110)]])], [again(49)]));
def(442, ch('He means to trap you, but they love gold.', ['Say you want to buy Provisions', 215], ['Say you are a trader and want to see their goods', 315]));
def(443, cost(1), iff('has:Brass Pendulum', [drop('Brass Pendulum'), to(54)], [st(-3, 'the Earth Serpent'), to(54)]));
def(444, sk(-1, 'the Serpents\' warning'), to(498));
def(445, cost(2), ch('An arrow flies at you.', ['Roll one die', [fn('arrow1', {dmg:2})]]), to(70));
def(446, cost(2), to(157));
def(447, cost(2), st(-1, 'falling stones'), to(30));
def(448, cost(1), iff('staff', [to(106)], [to(305)]));
def(449, cost(1), iff('has:Potion of Fire Water', [drop('Potion of Fire Water')], [st(-2, 'the Flying Fish')]), to(291));
def(450, cost(1), to(248));
def(451, cost(1), iff('has:Vial of Glue', [drop('Vial of Glue'), ch('The glue is on the ground. You may Test your Luck to see if it holds one.', ['Test your Luck', [luck([flag('cats1less')], [], 'Test your Luck: does the glue catch one?'), to(74)]], ['Don\'t test your Luck', [to(74)]])], [st(-3, 'Snattacat claws'), to(74)]));
def(452, cost(2), fight(foe('Balding Man', 6, 9), {spare:{at:99, label:'Spare his life', to:A(72)}, win:143}));
def(453, cost(2), to(30));
def(454, cost(4), to(20));
def(455, cost(4), again(185));
def(456, cost(1), iff('has:Black Facemask', [flag('fear456'), to(188)], [st(-2, 'their clubs'), to(188)]));
def(457, cost(4), to(280));
def(458, to(357));
def(459, fn('teeth459'));
def(460, cost(4), again(123));
def(461, cost(1), iff('has:Green-Haired Wig', [again(23)], [to(52)]));
def(462, cost(4), to(307));
def(463, cost(1), st(-2, 'Nighthawk beaks'), to(258));
def(464, cost(2), to(395));
def(465, cost(1), iff('has:Healing Potion|has:Medicinal|has:Blimberry Juice', [fn('potUse441'), {t:'restore', a:['st']}]), again(272));
def(466, cost(1), to(305));
def(467, cost(1), iff('has:Orb of Crystal', [to(41)], [st(-3, 'Snattacat claws'), to(99)]));
def(468, cost(2), st(-2, 'the Fox'), to(256));
def(469, cost(2), to(265));
def(470, cost(1), st(-2, 'the Deathwraith\'s fingers'), to(32));
def(471, cost(1), iff('has:Jewel-Studded Medallion', [to(127)], [st(-3, 'the Earth Serpent'), to(54)]));
def(472, cost(1), iff('has:Cloth Skullcap', [to(442)], [to(151)]));
def(473, cost(1), iff('has:Sand', [drop('Sand')], [st(-3, 'the Water Serpent')]), to(172));
def(474, cost(1), iff('has:Galehorn', [ch('The Galehorn\'s winds hold back its fire.', ['Face it with your weapon', [flag('gale474'), to(42)]], ['Leave it alone', 306])], [to(42)]));
def(475, cost(1), iff('has:Giant\'s Tooth', [drop('Giant\'s Tooth')], [st(-2, 'a club')]), to(188));
def(476, cost(2), ch('An arrow flies at you.', ['Roll one die', [fn('arrow1', {dmg:2})]]), to(70));
def(477, cost(1), iff('gold>=1', [gold(-1), note('The Gold Piece becomes a magical shield.'), flag('shield477')], [st(-2, 'falling rocks')]), to(30));
def(478, cost(2), st(-2, 'the Rock Demon'), again(185));
def(479, sk(-1, 'the Serpents\' warning'), lk(-1, 'the Serpents\' warning'), to(498));
def(480, cost(1), iff('has:Jewel of Gold', [to(110)], [again(49)]));
def(481, cost(1), iff('staff', [to(9)], [st(-2, 'a falling rock'), to(135)]));
def(482, cost(2), to(395));
def(483, cost(1), st(-2, 'Nighthawk beaks'), to(258));
def(484, cost(1), iff('has:Pebbles', [drop('Pebbles'), to(277)], [to(194)]));
def(485, cost(2), st(-2, 'the Bear'), to(139));
def(486, cost(4), to(236));
def(487, cost(2), fn('wraith487'));
def(488, cost(4), flag('rage488'), to(286));
def(489, cost(1), again(272));
def(490, cost(1), iff('has:Green-Haired Wig', [to(157)], [again(97)]));
def(491, cost(2), again(263));
def(492, again(171));
def(493, cost(4), to(172));
def(494, cost(2), st(-2, 'the Champion\'s club'), to(280));
def(495, cost(1), ch('An arrow flies at you.', ['Roll one die', [fn('arrow1', {dmg:2})]]), to(70));
def(496, sk(-2, 'the Serpents\' warning'), st(-2, 'the Serpents\' warning'), lk(-3, 'the Serpents\' warning'), to(498));
def(497, cost(1), iff('has:Vial of Glue', [drop('Vial of Glue'), to(95)], [st(-2, 'the Fox'), to(256)]));
def(498, end('win', 'You have crossed the Baklands. The Fortress of Mampang lies ahead: The Crown of Kings.'));
const PG = [14,14,14,14,15,15,15,15,15,15,15,15,16,16,17,17,17,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,20,20,20,21,21,21,22,22,22,22,22,22,23,23,23,23,24,24,24,24,24,24,24,25,25,25,25,26,26,26,26,27,27,27,27,27,27,27,28,28,29,29,29,29,29,29,29,29,29,30,30,30,30,31,31,31,31,31,31,31,31,31,31,31,32,32,33,33,33,33,33,34,34,34,34,34,34,34,34,35,35,35,35,35,36,36,36,36,36,36,37,37,37,38,38,38,38,38,38,38,38,39,39,39,40,40,40,40,40,40,40,40,41,41,41,41,41,42,42,43,43,43,43,44,44,44,44,44,44,45,45,45,45,46,46,46,46,46,46,46,46,46,46,47,47,47,48,48,48,48,48,48,48,49,49,49,49,50,50,50,51,51,51,51,51,51,52,52,52,53,53,53,54,54,54,54,54,54,55,55,55,55,55,55,56,56,56,56,56,57,57,57,57,57,57,57,57,58,58,58,58,59,59,59,59,59,59,60,60,60,60,60,61,61,62,62,62,62,62,62,63,63,63,63,63,63,63,64,65,65,65,65,65,65,66,66,66,66,66,66,66,67,67,68,68,68,68,68,68,68,68,69,69,69,69,70,70,70,70,71,71,71,71,71,71,71,71,72,72,73,73,73,73,73,73,73,73,73,74,74,74,74,75,76,76,76,76,76,77,77,77,77,77,77,77,77,78,78,78,78,79,79,79,79,79,79,79,79,79,80,80,80,80,80,80,80,81,81,81,81,81,81,81,82,82,82,82,82,82,83,83,83,83,83,84,84,84,84,84,84,84,84,84,84,85,85,85,85,85,85,85,85,86,86,86,86,86,86,86,86,87,87,87,87,87,87,87,87,88,88,88,88,88,88,88,88,88,89,89,89,89,90,90,90,90,90,90,90,90,90,90,90,91,91,91,91,91,91,91,92,92,92,92,92,92,92,92,93,93,93,93,93,93,93,93,94,94,94,94,94,94,94,95,95,95,95,95,96,96,96,96,96,96,96,96,96,96,97,97,97,97,97,97,97,97,97,97,98,98,98,98,98,98,98,98,99,99,99,99,99,99,99,99,99,99,100];
/* ---------- the book's own rules ---------- */
const F0 = c => (c.sf = c.sf || {});
const nGob = c => (c.inv||[]).includes('Goblin Teeth') ? (+F0(c).nGob || 0) : 0;
function setGob(c, h, n){ F0(c).nGob = Math.max(0, n); const has = h.has(c, 'Goblin Teeth'); if(n > 0 && !has) c.inv.push('Goblin Teeth'); if(n <= 0 && has) h.dropItem(c, 'Goblin Teeth'); }
const SERPS = ['s_moon','s_earth','s_fire','s_water','s_air','s_time','s_sun'];
const RINGS = {53:39, 103:89, 123:109, 143:129, 183:169, 223:209, 263:249, 293:279, 303:289};
const BREAK = /potion|juice|water|vial|glue|mirror|bottle|flask|antidote|essence|orb|crystal/i, PAPER = /scroll|parchment|message|map|secrets/i;
const SPELLITEMS = ['Bamboo Flute','Beeswax','Black Facemask','Bracelet of Bone','Brass Pendulum','Cloth Skullcap','Galehorn','Goblin Teeth','Gold-Backed Mirror','Green-Haired Wig','Holy Water','Jewel of Gold','Jewel-Studded Medallion','Medicinal Potion','Orb of Crystal','Pearl Ring','Pebbles','Potion of Fire Water','Ring of Green Metal','Sand','Staff of Oak Sapling','Stone Dust','Sun Jewel','Vial of Glue','Yellow Powder',"Giant's Tooth",'Nose Plugs','Blimberry Juice'];
const isSpellItem = x => SPELLITEMS.some(a => String(x).toLowerCase().replace(/\s*\(.*\)$/,'') === a.toLowerCase());
const SHOP = [[227,'A heavy axe','Axe (from the caravan)',6],[93,'A Brass Pendulum','Brass Pendulum',2],[124,'A fine Pearl Ring','Pearl Ring (worth 10 Gold Pieces)',8],[17,'A bag of Vittles',null,4],
  [8,'A leather-bound book','Book (from the caravan)',10],[177,'A curly horn','Horn',4],[88,'A glass orb','Orb of Crystal',8],[203,'A scroll marked "Secrets of the Baklands"','Secrets of the Baklands',2],
  [31,'A little bottle with a snake on it','Bottle (from the caravan)',2],[51,'A bottle marked with a cross','Holy Water',4],[153,'A suit of chainmail','Chainmail Suit',6]];
const fnx = {
  noop:() => [],
  /* each new day: hunger, the diseases of the Baklands, a cold wearing off */
  day(c, h){ const F = h.F(c);
    if(F.cold){ delete F.cold; h.chg(c, 'st', 1, {why:'your cold has gone'}); }
    if(F.venom){ h.finish(c, 'dead', 'The snake venom does its work: you found no antidote before the day was out.'); return 'stop'; }
    if(F.yp!=null){ if(F.yKnown && !F.yplague){ delete F.yp; delete F.yKnown; h.say(c, 'The Yellow Plague has left you.'); } else { F.yp = +F.yp + 1; h.chg(c, 'st', -3, {why:'the Yellow Plague'}); if(+F.yp >= 2 && !F.yKnown){ F.yKnown = true; F.yplague = true; h.say(c, 'You realize now that you are ill: you have the Yellow Plague.'); } } }
    if(F.pneu==='new'){ F.pneu = 'on'; h.say(c, 'The pneumonia takes hold.'); h.chg(c, 'sk', -2, {why:'pneumonia'}); h.chg(c, 'st', -2, {why:'pneumonia'}); }
    else if(F.pneu==='on'){ h.chg(c, 'sk', -1, {why:'pneumonia'}); h.chg(c, 'st', -3, {why:'pneumonia'}); }
    F.ate = false; if(+c.st <= 0){ h.finish(c, 'dead', 'Your Stamina is gone.'); return 'stop'; } return []; },
  hungry(c, st, h){ const F = h.F(c); if(!F.ate){ h.say(c, 'You did not eat yesterday.'); h.chg(c, 'st', -3, {why:'hunger'}); } return fnx.day(c, h); },
  wake(c, st, h){ return fnx.day(c, h); },
  useTeeth(c, st, h){ setGob(c, h, nGob(c) - st.n); return []; },
  gather13(c, st, h){ const G = c.g._g13 = c.g._g13 || [];
    const L = [['Five small pebbles','Pebbles'],['Green leathery leaves with six lobes','Six-lobed Leaves'],['Some sand','Sand'],['Nuts and berries for two meals','$prov'],['Stone dust','Stone Dust'],['Feathers from a yellow bird','Yellow Feathers']].filter(x => !G.includes(x[1]));
    return [ch('Take any of these, leaving one of your possessions behind for each.', ...L.map(([l, n]) => [l, [fn('take13', {n})], 'items']), ['Take nothing more and go on', [fn('end13')]])]; },
  take13(c, st, h){ c.g._g13.push(st.n); return [lose(1, {q:'Choose what you leave behind'}), fn('get13', {n:st.n})]; },
  get13(c, st, h){ if(st.n==='$prov'){ c.prov = (+c.prov||0) + 2; h.say(c, '+2 meals of Provisions.'); } else h.addItem(c, st.n); return [fn('gather13')]; },
  end13(c){ delete c.g._g13; return [to(117)]; },
  stones30(c, st, h){ const F = h.F(c); if(F.shield477){ delete F.shield477; h.say(c, 'Your magical shield keeps the stones off you.'); return []; } return [dice('1d6', '_s30', 'Roll one die: the Stamina the stones cost you'), ch('Test your Luck to halve it?', ['Test your Luck', [luck([fn('s30', {half:true})], [fn('s30')])]], ['Take the full blow', [fn('s30')]])]; },
  s30(c, st, h){ const n = +h.F(c)._s30, d = st.half ? Math.ceil(n/2) : n; delete h.F(c)._s30; if(h.hurt(c, d, 'falling stones')) return 'stop'; return []; },
  yplague(c, st, h){ const F = h.F(c); if(F.yp==null) F.yp = 0; return []; },
  wind44(c, st, h){ const lost = (c.inv||[]).filter(x => BREAK.test(x) || PAPER.test(x)); c.inv = (c.inv||[]).filter(x => !lost.includes(x)); if(lost.length) h.say(c, 'Lost to the wind: ' + lost.join(', ') + '.'); else h.say(c, 'You gather up everything.'); return []; },
  soak247(c, st, h){ const lost = (c.inv||[]).filter(x => PAPER.test(x)); c.inv = (c.inv||[]).filter(x => !lost.includes(x)); if(lost.length) h.say(c, 'Ruined by the rain: ' + lost.join(', ') + '.'); return []; },
  burn123(c, st, h){ const n = +h.F(c).r123; if(h.hurt(c, n, 'the flash-fire')) return 'stop'; return []; },
  lift66(c, st, h){ return [ch('The Earth Serpent strikes at you while you try to lift it.', ['Try to lift it: Test your Luck, then two dice under your Skill', [luck([skill([to(127)], [fn('miss66')], 'Two dice under your Skill to hoist it up')], [fn('miss66')], 'Test your Luck to get a grip')]], ['Stop trying: back to 263', [again(263)]])]; },
  miss66(c, st, h){ if(h.hurt(c, 3, 'the Serpent strikes')) return 'stop'; return [fn('lift66')]; },
  /* three arrows as you charge: 1 or 2 on a die hits for 2 */
  arrows70(c, st, h){ const r = [h.d6(), h.d6(), h.d6()], hits = r.filter(v => v <= 2).length; h.rec('Three arrows: 1 or 2 is a hit', r, 6, 0, hits + ' hit' + (hits===1?'':'s'));
    if(hits && h.hurt(c, 2*hits, hits + ' arrow' + (hits>1?'s':''))) return 'stop';
    const F = h.F(c), dz = !!F.dazed391; delete F.dazed391; const foes = [foe('First Horseman', 8, 7), foe('Second Horseman', 7, 6), foe('Third Horseman', 7, 8)];
    const out = dz ? foes.slice(0, 2) : foes;
    return [fight(out, {mode:'seq', skMod: hits >= 2 ? -2 : 0, note:(hits >= 2 ? 'Two arrows hit you: −2 to your Attack Strength this fight. ' : '') + (dz ? 'One Horseman stands dazed by your spell: kill him easily afterwards. ' : 'Once two are dead and the third wounded twice, you may let him surrender.'), win: dz ? [to(154)] : [to(154)], onRound:'surr70'})]; },
  surr70(c, st, f){ if(f.foes.length===3 && f.foes[0].st<=0 && f.foes[1].st<=0 && f.foes[2].hits >= 2 && f.foes[2].st > 0 && !f.asked){ f.asked = true; return [ch('The last Horseman is wounded twice. Let him surrender?', ['Let him surrender', [to(35)]], ['Finish him off', [fight(foe('Third Horseman', 7, f.foes[2].st), {win:154})]])]; } },
  arrows175(c, st, h){ const r = [h.d6(), h.d6(), h.d6()], hits = r.filter(v => v <= 3).length; h.rec('Three arrows: 1 to 3 is a hit', r, 6, 0, hits + ' hit' + (hits===1?'':'s'));
    if(hits===3){ h.chg(c, 'st', -9, {why:'three arrows'}); if(+c.st <= 0){ h.finish(c, 'dead'); return 'stop'; } return [to(325)]; }
    if(hits && h.hurt(c, 3*hits, hits + ' arrow' + (hits>1?'s':''))) return 'stop';
    return [chs('Cast your spell.', 'ROK 495 DIM 391 FAL 445 DOP 476 SAP 422', ['You know none of these', [to(70)]])]; },
  arrow1(c, st, h){ const v = h.d6(); h.rec('An arrow: 1 to 3 is a hit', [v], 6, 0, v <= 3 ? 'hit' : 'miss'); if(v <= 3 && h.hurt(c, st.dmg || 2, 'an arrow')) return 'stop'; return []; },
  arrows311(c, st, h){ const n = h.d6(); h.rec('How many arrows do they loose?', [n], 6, 0, n + ''); c.g._a311 = {n, i:0}; return [fn('a311')]; },
  a311(c, st, h){ const A = c.g._a311; if(A.i >= A.n){ delete c.g._a311; return []; } A.i++; const d = A.i <= 3 ? 2 : 1; return [luck([note('Arrow ' + A.i + ' misses.')], [st0(-d, 'arrow ' + A.i)], 'Arrow ' + A.i + ' of ' + A.n + ': Test your Luck'), fn('a311')]; },
  gift134(c, st, h){ const own = (c.inv||[]).filter(x => !/provision/i.test(x)); if(!own.length) return [note('You have nothing valuable to give.'), to(210)];
    return [ch('Choose something valuable to give it (not food, nor anything worthless).', ...own.map(x => [x, [fn('give134', {x})]]))]; },
  give134(c, st, h){ h.dropItem(c, st.x); if(isSpellItem(st.x)) h.F(c).giftSpell = true; return []; },
  gift50(c, st, h){ const F = h.F(c), sp = !!F.giftSpell, b = F.gift2 ? 2 : 0; delete F.giftSpell; delete F.gift2; const v = h.d6(), t = v + b; h.rec('How will it take your gift?' + (b ? ' (+2 for a second gift)' : ''), [v], 6, b);
    const to2 = sp ? (t <= 1 ? 33 : t <= 4 ? 22 : 290) : (t <= 3 ? 33 : t <= 5 ? 22 : 290); return [to(to2)]; },
  pickArte(c, st, h){ return [ch('Choose the spell artefact she gives you.', ...SPELLITEMS.filter(n => n!=='Goblin Teeth').map(n => [n, [item(n)]]), ['A Goblin\'s tooth', [fn('teeth', {n:1})]])]; },
  teeth(c, st, h){ setGob(c, h, nGob(c) + st.n); h.say(c, 'You have ' + nGob(c) + ' Goblin teeth.'); return []; },
  oolooh315(c, st, h){ const F = h.F(c), B = F.bought = F.bought || [], half = F.halfPrice ? 0.5 : 1, gift = F.freeGift && !F.gotGift;
    const left = SHOP.filter(x => !B.includes(x[0])), price = p => Math.ceil(p * half);
    const o = left.map(x => [x[1] + ' (piece ' + x[0] + ', ' + price(x[3]) + ' Gold Pieces)', [fn('buy315', {k:x[0], p:price(x[3])})], 'afford:' + price(x[3])]);
    if(gift) left.forEach(x => o.push([x[1] + ': your free gift', [fn('buy315', {k:x[0], p:0, gift:true})]]));
    if((c.inv||[]).length) o.push(['Barter something of yours (two dice against your Skill)', [fn('bar315')]]);
    if(+F._credit) o.push(['Spend your barter credit of ' + F._credit + ' Gold Pieces', [fn('credit315')]]);
    o.push([B.length ? 'Leave the caravan with what you bought' : 'Buy nothing and leave', [fn('out315')]]);
    return [ch('Oolooh\'s shelves' + (F.halfPrice ? ' (at half price)' : '') + '.', ...o)]; },
  buy315(c, st, h){ const F = h.F(c), x = SHOP.find(y => y[0]===st.k); if(st.p){ if(+c.gold >= st.p) c.gold = +c.gold - st.p; else { const w = (c.inv||[]).find(i => { const m = String(i).match(/worth (\d+) gold/i); return m && +m[1] >= st.p; }); if(w) h.dropItem(c, w); } h.say(c, 'You buy piece ' + x[0] + '.'); }
    if(st.gift){ F.gotGift = true; h.say(c, 'The old Elf gives you piece ' + x[0] + '.'); }
    F.bought.push(x[0]); (F.toRead = F.toRead || []).push(x[0]); if(x[2]) h.addItem(c, x[2]); return [fn('oolooh315')]; },
  bar315(c, st, h){ const own = (c.inv||[]).filter(x => !(F0(c).barTried||[]).includes(x)); if(!own.length) return [note('He has seen everything you have.'), fn('oolooh315')];
    return [ch('What will you offer him?', ...own.map(x => [x, [ch('Offer him the ' + x + '.', ['Roll two dice against your Skill', [fn('barRoll', {x})]], ['Offer something else', [fn('bar315')]])]]), ['Nothing', [fn('oolooh315')]])]; },
  barRoll(c, st, h){ const F = h.F(c), r = h.roll(2), t = r[0]+r[1], k = +c.sk; (F.barTried = F.barTried || []).push(st.x);
    if(t > k){ h.rec('Bartering the ' + st.x, r, 6, 0, 'not interested'); h.say(c, t + ': he is not interested in the ' + st.x + '.'); return [fn('oolooh315')]; }
    const v = 3 + (k - t); h.rec('Bartering the ' + st.x, r, 6, 0, v + ' Gold Pieces'); h.dropItem(c, st.x); F._credit = (+F._credit||0) + v; h.say(c, 'He values the ' + st.x + ' at ' + v + ' Gold Pieces, to spend on his goods.'); return [fn('oolooh315')]; },
  credit315(c, st, h){ const F = h.F(c), B = F.bought, half = F.halfPrice ? 0.5 : 1, left = SHOP.filter(x => !B.includes(x[0])).filter(x => Math.ceil(x[3]*half) <= +F._credit + +c.gold);
    return [ch('Credit ' + F._credit + ' Gold Pieces (gold of your own can make up the rest; there is no change).', ...left.map(x => [x[1] + ' (' + Math.ceil(x[3]*half) + ')', [fn('creditBuy', {k:x[0], p:Math.ceil(x[3]*half)})]]), ['Not now', [fn('oolooh315')]])]; },
  creditBuy(c, st, h){ const F = h.F(c), x = SHOP.find(y => y[0]===st.k), cr = +F._credit, rest = Math.max(0, st.p - cr); F._credit = 0; c.gold = +c.gold - rest; F.bought.push(x[0]); (F.toRead = F.toRead || []).push(x[0]); if(x[2]) h.addItem(c, x[2]); h.say(c, 'Piece ' + x[0] + ' is yours.'); return [fn('oolooh315')]; },
  out315(c, st, h){ const F = h.F(c); delete F._credit; delete F.barTried; return [to((F.toRead||[]).length ? 86 : 299)]; },
  oolooh86(c, st, h){ const F = h.F(c); if((F.toRead||[]).length){ const k = F.toRead.shift(); return [note('Find out what piece ' + k + ' is.'), to(k)]; }
    return [ch('The old Elf greets you outside.', ['Ask him for shelter for the night', [to(46)]], ['Leave the camp', [to(294)]])]; },
  barter79(c, st, h){ const own = (c.inv||[]).filter(x => !(c.g._b79||[]).includes(x)); if(!own.length) return [note('You have nothing left to offer.'), to(288)];
    return [ch('Offer an artefact for a meal.', ...own.map(x => [x, [fn('bar79', {x})]]), ['Strike no bargain', [to(288)]])]; },
  bar79(c, st, h){ const r = h.roll(2), t = r[0]+r[1]; (c.g._b79 = c.g._b79 || []).push(st.x); h.rec('Bartering the ' + st.x, r, 6, 0, t < +c.sk ? 'accepted' : 'refused');
    if(t < +c.sk){ h.dropItem(c, st.x); delete c.g._b79; return [to(163)]; } h.say(c, 'They will not take the ' + st.x + '.'); return [fn('barter79')]; },
  snattacats(c, st, h){ const F = h.F(c); let n = st.n;
    if(n==null){ const v = h.d6(); h.rec('Roll one die: how many Snattacats spring at you?', [v], 6, 0, v + ''); n = v; if(F.cats1less){ n = Math.max(0, n - 1); h.say(c, 'One is stuck fast in your glue.'); } }
    else { if(F.cats1){ n = 1; h.say(c, 'Three stand turned to stone: one is left.'); } else if(F.cats3){ n = 3; h.say(c, 'One is out of the fight: three are left.'); } }
    delete F.cats1; delete F.cats3; delete F.cats1less;
    const win = st.n==null ? 160 : 187; if(n <= 0) return [to(win)];
    const foes = []; for(let i=0;i<n;i++) foes.push(foe('Snattacat ' + (i+1), 7, 9, {invis:true}));
    return [fight(foes, {mode:'seq', note:'They are invisible: 2 off your Attack Strength, except in the round after you wound one.', win})]; },
  beetle216(c, st, h){ const s = +h.F(c)._foeSt || 7; return [fight(foe('Baddu-Beetle', 7, s), {onHit:'acid', win:24})]; },
  acid(c, st, f, r, h){ if(!r) return {label:'You hit the Beetle: roll one die for its acid spit', n:1}; const v = r[0];
    if(v===1){ h.say(c, '1: it hits you in the face. You lose the sight of your left eye.'); h.F(c).leftEye = true; h.chg(c, 'st', -3, {why:'acid'}); }
    else if(v===2){ h.say(c, '2: it hits your sword arm.'); h.chg(c, 'st', -2, {why:'acid'}); h.chg(c, 'sk', -1, {why:'acid on your sword arm'}); }
    else if(v===3){ h.say(c, '3: it hits your other arm.'); h.chg(c, 'st', -2, {why:'acid'}); }
    else if(v===4){ h.say(c, '4: it hits your leg.'); h.chg(c, 'st', -1, {why:'acid'}); }
    else h.say(c, v + ': it misses.');
    return +c.st <= 0 ? 'dead' : null; },
  fox71(c, st, h){ const s = +h.F(c)._foeSt || 4; return [fight(foe('Firefox', 7, s, {fox:true, flame:1}), {onRound:'foxR', note:'In a flaming round its wound costs you 5; after each, it loses 1 Skill and 1 Stamina. Each time you wound it, it flames again next round.', win:95})]; },
  foxR(c, st, f){ const x = f.foes[0]; if(!x || x.st <= 0) return; const flamed = x.flame===f.rnd; const hit = f.last && f.last.t==='hit';
    if(flamed){ x.sk -= 1; x.st -= 1; c.g.log.unshift('The flame power costs the Firefox 1 Skill and 1 Stamina.'); }
    if(hit) x.flame = f.rnd + 1; },
  cats74(c, st, h){ return fnx.snattacats(c, {}, h); },
  venom52(c, st, f, r, h){ if(f.pend.who!=='you') return null; if(!r) return {label:'The Golden Snake\'s bite is poisonous: roll one die for the Stamina it costs', n:1}; c.st = +c.st + f.pend.d; h.chg(c, 'st', -r[0], {why:'the poisonous bite'}); return +c.st <= 0 ? 'dead' : null; },
  mail(c, st, f, r, h){ if(f.pend && f.pend.d < 2) return null; if(!r) return {label:'Your chainmail: roll one die, 5 or 6 and it takes most of the blow', n:1}; if(r[0] >= 5){ c.st = +c.st + 1; h.say(c, r[0] + ': the chainmail takes most of the blow: you lose only 1 (Stamina ' + c.st + ').'); } else h.say(c, r[0] + ': the blow gets through.'); return null; },
  wraith487(c, st, h){ return [fight(foe('Deathwraith', 5, 9, {wraith:true}), {preRoll:'confuse', preRollFrom:2, spare:{at:3, label:'Spare its life', to:A(205)}, win:326})]; },
  confuse(c, st, f, r, h){ const x = f.foes[0]; if(!r) return {label:'Roll one die: will the Deathwraith stay confused?', n:1}; const v = r[0];
    if(v <= 4){ x.sk = 5; h.say(c, v + ': it stays confused.'); } else { x.sk = 9; h.say(c, v + ': it is itself again for this round.'); if(v===6){ h.chg(c, 'st', -2, {why:'a lucky slash'}); if(+c.st <= 0) return 'dead'; } } return null; },
  poison260(c, st, h){ const F = h.F(c); const bit = !!F._bit202; delete F._bit202; if(!bit) return [];
    if(h.has(c, 'Snake-bite Antidote')) return [ch('The snakes\' bites are poisonous.', ['Take your snake-bite antidote', [drop('Snake-bite Antidote'), note('The antidote neutralizes the poison.')]], ['Keep it', [fn('venomOn')]])];
    return [fn('venomOn')]; },
  venomOn(c, st, h){ h.F(c).venom = true; h.say(c, 'The slow poison is in you: until dusk every Stamina loss is doubled, and you die at nightfall unless you find antidote.'); return []; },
  bit202a(c, st, h){ h.F(c)._st202 = +c.st; return []; },
  bit202b(c, st, h){ const F = h.F(c); if(+c.st < +F._st202) F._bit202 = true; delete F._st202; return []; },
  sham290(c, st, h){ h.addItem(c, 'The Sham\'s Vial'); h.F(c).shamVial = true; h.F(c).know_earth = true; h.addItem(c, 'Serpent Staff'); h.chg(c, 'lk', 2, {why:'a lucky encounter'});
    h.say(c, 'The Serpent Staff: −2 to the Skill of any Serpent you fight while you carry it. It is carved from an Oak Sapling and serves your spells as one.'); return []; },
  klatta251(c, st, h){ c.g._k251 = c.g._k251 || []; const L = [['2 Gold Pieces','$gold'],['The spine of a rat','Rat\'s Spine'],['A pouch of sand tied to a stick','Sand-Club'],['The amulet with the Sun Jewel','Sun Jewel']].filter(x => !c.g._k251.includes(x[1]));
    if(c.g._k251.length >= 3 || !L.length){ delete c.g._k251; return []; }
    return [ch('You may take any three (' + c.g._k251.length + ' taken).', ...L.map(([l, n]) => [l, [fn('k251', {n})]]), ['Take nothing more', [fn('k251end')]])]; },
  k251(c, st, h){ c.g._k251.push(st.n); if(st.n==='$gold'){ c.gold = +c.gold + 2; h.say(c, '+2 Gold Pieces.'); } else if(st.n==='Sand-Club'){ h.addItem(c, 'Sand'); h.say(c, 'The pouch of sand on its stick.'); } else h.addItem(c, st.n); return [fn('klatta251')]; },
  k251end(c){ delete c.g._k251; return []; },
  teeth346(c, st, h){ const n = nGob(c); if(!n) return [to(305)]; return [{t:'num', q:'How many Goblin teeth will you use? (1 Stamina each; you have ' + n + ')', min:1, max:n, k:'_ng', btn:'Cast the spell'}, fn('go346')]; },
  go346(c, st, h){ const F = h.F(c), n = Math.min(nGob(c), +F._ng || 1); delete F._ng; setGob(c, h, nGob(c) - n); h.chg(c, 'st', -n, {spell:true, why:'one Stamina a Goblin'}); if(+c.st <= 0){ h.finish(c, 'dead', 'Casting the spell drains the last of your Stamina.'); return 'stop'; } c.g._g346 = n; return [ch('Your Goblins pull at the Stranglebush.', ['Roll one die', [fn('free346')]])]; },
  free346(c, st, h){ const n = c.g._g346, v = h.d6(), t = v + n; h.rec('One die, plus your ' + n + ' Goblin' + (n>1?'s':'') + ': 6 or more and you are free', [v], 6, n, t >= 6 ? 'free' : 'still held');
    if(t >= 6){ delete c.g._g346; return [to(106)]; } if(h.hurt(c, 2, 'the Stranglebush')) return 'stop'; return [ch('Still held.', ['Roll again', [fn('free346')]])]; },
  teeth459(c, st, h){ const n = nGob(c); if(!n) return [to(194)]; return [{t:'num', q:'How many Goblin teeth will you drop? (1 Stamina each; you have ' + n + ')', min:1, max:n, k:'_ng', btn:'Cast the spell'}, fn('go459')]; },
  go459(c, st, h){ const F = h.F(c), n = Math.min(nGob(c), +F._ng || 1); delete F._ng; setGob(c, h, nGob(c) - n); h.chg(c, 'st', -n, {spell:true, why:'one Stamina a Goblin'}); if(+c.st <= 0){ h.finish(c, 'dead', 'Casting the spell drains the last of your Stamina.'); return 'stop'; }
    const foes = [foe('First Marsh Goblin', 7, 6), foe('Second Marsh Goblin', 6, 5), foe('Third Marsh Goblin', 6, 6), foe('Fourth Marsh Goblin', 5, 6)], allies = []; for(let i=0;i<n;i++) allies.push(foe('Your Goblin ' + (i+1), 5, 5));
    return [fight(foes, {mode:'all', allies, note:'Your Goblins each take on a Marsh Goblin; any left over attack you.', win:277})]; },
  /* the Air Serpent: only two wins running hurt it; its gas doubles while it wins */
  air261(c, st, h){ c.g._air = {st:14, my:0, its:0, rnd:0}; return [ch('The Air Serpent attacks.', ['Roll for this Attack Round', [fn('airR')]])]; },
  airR(c, st, h){ const A = c.g._air, sk = +c.sk + (h.F(c).staff ? 0 : 0), yr = h.roll(2), you = yr[0]+yr[1]+sk + (h.has(c, 'Serpent Staff') ? 0 : 0), fr = h.roll(2), fs = 11 - (h.has(c, 'Serpent Staff') ? 2 : 0), fa = fr[0]+fr[1]+fs; A.rnd++;
    h.rec('Air Serpent, round ' + A.rnd + ': your Attack Strength', yr, 6, sk, '', {you, name:'Air Serpent', dice:fr, adds:fs, tot:fa});
    if(you > fa){ A.my++; A.its = 0; if(A.my >= 2){ A.st -= 3; A.my = 0; h.say(c, 'Round ' + A.rnd + ': a second blow running disperses part of it: −3, Stamina ' + Math.max(0, A.st) + '.'); } else h.say(c, 'Round ' + A.rnd + ': your blow passes through it. Strike again next round to hurt it.'); }
    else if(fa > you){ A.its++; A.my = 0; const d = Math.pow(2, A.its - 1); h.say(c, 'Round ' + A.rnd + ': you breathe its gas.'); h.chg(c, 'st', -d, {why:'the choking gas'}); if(+c.st <= 0){ delete c.g._air; h.finish(c, 'dead', 'The Air Serpent\'s gas chokes you.'); return 'stop'; } }
    else { A.my = 0; A.its = 0; h.say(c, 'Round ' + A.rnd + ': neither of you gains.'); }
    if(A.st <= 0){ delete c.g._air; h.F(c).s_air = true; return [to(213)]; } return [ch('The fight goes on.', ['Roll for the next Attack Round', [fn('airR')]])]; },
  /* the Rock Demon: held fast in the rock until two dice come under your Skill */
  demon268(c, st, h){ const F = h.F(c); c.g._dm = c.g._dm || {st:12, held:true, twin:F.demonTwin ? 12 : 0, rnd:0, dmg:F.wax372 ? 4 : 2, skm:F.over372 ? -1 : 0}; delete F.demonTwin; delete F.wax372; delete F.over372; return [fn('demonC')]; },
  demonC(c, st, h){ const D = c.g._dm; const o = [];
    if(D.twin > 0) o.push(['Your duplicate Demon fights a round', [fn('demonTwinR')]]);
    else o.push(['Fight a round' + (D.held ? ' (−2 while you are held)' : ''), [fn('demonR')]]);
    if(D.held) o.push(['Try to free yourself: two dice under your Skill' + (D.twin > 0 ? '' : ' (the Demon gets a free wound on you)'), [fn('demonFree')]]);
    return [ch('Rock Demon: Stamina ' + Math.max(0, D.st) + (D.twin > 0 ? '. Your duplicate: Stamina ' + D.twin : '') + '.', ...o)]; },
  demonFree(c, st, h){ const D = c.g._dm, r = h.roll(2), t = r[0]+r[1], ok = t < +c.sk; h.rec('Free yourself from the rock', r, 6, 0, ok ? 'free' : 'still caught'); if(ok){ D.held = false; h.say(c, 'You pull free of the rock.'); }
    if(!(D.twin > 0)){ if(h.hurt(c, 2, 'the Rock Demon strikes while you struggle')) return 'stop'; } return [fn('demonC')]; },
  demonTwinR(c, st, h){ const D = c.g._dm, a = h.roll(2), b = h.roll(2), ta = a[0]+a[1]+10, tb = b[0]+b[1]+10; h.rec('Your duplicate against the Rock Demon', a, 6, 10, '', {you:ta, name:'Rock Demon', dice:b, adds:10, tot:tb});
    if(ta > tb){ D.st -= 2; h.say(c, 'Your duplicate wounds the Demon: Stamina ' + Math.max(0, D.st) + '.'); } else if(tb > ta){ D.twin -= 2; h.say(c, 'The Demon wounds your duplicate: Stamina ' + Math.max(0, D.twin) + '.'); if(D.twin <= 0) h.say(c, 'Your duplicate crumbles: finish the fight yourself.'); }
    if(D.st <= 0){ delete c.g._dm; return [to(222)]; } return [fn('demonC')]; },
  demonR(c, st, h){ const D = c.g._dm; D.rnd++; const sk = +c.sk + (D.held ? -2 : 0) + D.skm + wAtk(c), yr = h.roll(2), you = yr[0]+yr[1]+sk, fr = h.roll(2), fa = fr[0]+fr[1]+10;
    h.rec('Rock Demon, round ' + D.rnd, yr, 6, sk, '', {you, name:'Rock Demon', dice:fr, adds:10, tot:fa});
    if(you > fa){ D.st -= D.dmg; h.say(c, 'You wound the Rock Demon: −' + D.dmg + ', Stamina ' + Math.max(0, D.st) + '.'); }
    else if(fa > you){ if(h.hurt(c, 2, 'the Rock Demon')) return 'stop'; }
    else h.say(c, 'No harm done.');
    if(D.st <= 0){ delete c.g._dm; return [to(222)]; } return [fn('demonC')]; },
  potUse441(c, st, h){ const x = (c.inv||[]).find(i => /Healing Potion|Medicinal|Blimberry/i.test(String(i))); if(x) h.dropItem(c, x); return []; },
  libra320(c, st, h){ if(h.rul(c, 'libra320')==='b' && c.libra && c.g){ delete c.libra[c.g.book]; h.say(c, 'Ruling: Libra could not help you here, so you may still call on her later in this book.'); } return []; },
  count393(c, st, h){ const F = h.F(c); if(F.know_sun && h.rul(c, 'sun')==='a') F.s_sun = true; const n = SERPS.filter(k => F[k]).length; h.say(c, 'Serpents killed or trapped: ' + n + ' (' + SERPS.filter(k => F[k]).map(k => k.slice(2)).join(', ') + ').');
    return [to([496,386,479,444,338,342,435,357][n])]; },
  seven357(c, st, h){ const F = h.F(c); F.crown237 = true; c.skI = +c.skI + 2; c.sk = +c.skI; c.st = Math.max(+c.st, +c.stI); c.lkI = +c.lkI + 1; c.lk = +c.lkI;
    h.say(c, 'Your Initial Skill is now ' + c.skI + ' and restored; Stamina restored; Initial Luck now ' + c.lkI + ' and restored. You may begin The Crown of Kings at 237.'); return []; }
};
const st0 = (n, why) => ({t:'st', n, why});
const wAtk = c => { const w = c.sorW === undefined ? {atk:0} : c.sorW; return w ? (+w.atk||0) : -4; };
const fnDice = {
  airR:() => ['Fight the Air Serpent: your two dice; the app rolls its', 2, 'Two wins running and you hurt it'],
  demonR:c => ['Fight the Rock Demon: your two dice', 2, ''],
  demonFree:c => ['Two dice: under your Skill of ' + c.sk + ' and you pull free', 2, ''],
  demonTwinR:() => ['Your duplicate fights: tap to roll', 2, ''],
  free346:c => ['One die plus your Goblins: 6 or more frees you', 1, ''],
  barRoll:c => ['Two dice against your Skill of ' + c.sk + ': lower and he values it more', 2, ''],
  bar79:c => ['Two dice: under your Skill of ' + c.sk + ' and they take it', 2, ''],
  arrows70:() => ['Roll a die for each of the three arrows: 1 or 2 hits', 3, ''],
  arrows175:() => ['Roll a die for each of the three arrows: 1 to 3 hits', 3, ''],
  arrow1:() => ['Roll one die for the arrow: 1 to 3 hits', 1, ''],
  arrows311:() => ['Roll one die: how many arrows they loose', 1, ''],
  gift50:c => ['Roll one die: how will it take your gift?', 1, h0(c).gift2 ? '+2 for your second gift' : ''],
  cats74:() => ['Roll one die: how many Snattacats attack?', 1, '']
};
const h0 = c => (c.sf = c.sf || {});
/* Serpent Ring, chainmail, the Serpent Staff and the spells that change a fight */
const MODS = {
  42:{sk:c => c.sf.gale474 ? 2 : 0},
  172:{dmg:c => c.sf.wax414 ? 3 : 0, foe:c => c.sf.shield436 ? -2 : 0},
  67:{foe:c => c.sf.shield436 ? -2 : 0},
  188:{foe:c => c.sf.fear456 ? -2 : 0},
  280:{foe:c => c.sf.calm340 ? -3 : 0},
  286:{mul:c => c.sf.big440 ? 2 : 1, foe:(c, f) => c.sf.rage488 && f && f.rnd <= 1 ? 4 : 0},
  216:{mul:c => c.sf.big440 ? 2 : 1},
  291:{dmg:c => c.sf.wax360 ? 4 : 0, foe:c => c.sf.fish373 ? -1 : 0},
  74:{sk:c => c.sf.fakeInvis ? -2 : 0}
};
const TEMP = {gale474:[42], wax414:[172,67,245,14,81,278], shield436:[172,67,245,14,81,278], fear456:[188], calm340:[280], big440:[286,216], rage488:[286], wax360:[291], fish373:[291], fakeInvis:[74], noFall:[42,197,148,266,319,123], dazed391:[70]};
window.BOOKS.sor3 = {id:'sor:3', sys:'sor', title:'The Seven Serpents', series:'Sorcery!', start:'start', prev:'sor2', next:'sor4', S, fn:fnx, rulings:[{k:'sun', q:'The Sun Serpent trapped in Fenestra\'s Orb, when you count the Serpents (section 393)', a:'It counts: you left it trapped', b:'It does not count: only Serpents you dealt with yourself', why:'At 183 Fenestra holds the Sun Serpent in her Orb. Section 393 asks how many Serpents you have "either killed or left trapped".'}, {k:'libra320', q:'Praying to Libra in Throff\'s temple (section 320)', a:'The prayer uses up your one call on Libra in this book', b:'Libra could not help, so you may still call on her later', why:'At 135 you pray to Libra; at 320 she answers but says she cannot help you in another god\'s temple. The book does not say whether that counts as her one help.'}], fnDice:Object.fromEntries(Object.entries(fnDice).map(([k, f]) => [k, f])), curses:['yplague','pneu','venom','cold'],
  magicItems:SPELLITEMS.concat(['Serpent Staff']),
  startLine:'You leave Kharé by the North Gate, out into the Baklands.',
  begin(c){ const F = F0(c); delete F.bought; delete F.toRead; delete F.halfPrice; delete F.freeGift; delete F.gotGift; for(const k of SERPS) delete F[k]; },
  test(c, t){ if(t==='items2') return (c.inv||[]).length >= 2; const has = n => (c.inv||[]).some(x => String(x).replace(/\s*\(.*\)$/,'').toLowerCase()===n.toLowerCase());
    if(t==='silver') return /silver/i.test(JSON.stringify([c.sorW].concat(c.sorWs||[]))) || (c.inv||[]).some(x => /silver/i.test(x) && /arrow|sword|dagger|weapon/i.test(x));
    if(t==='fire') return has('Tinderbox') || has('Flash-fire Powder') || has('Torch');
    if(t==='spellItem') return (c.inv||[]).some(isSpellItem) || nGob(c) > 0;
    if(t==='spell2') return (c.inv||[]).filter(isSpellItem).length + (nGob(c) > 0 ? 1 : 0) >= 2;
    if(t==='has:Staff of Oak Sapling') return has('Staff of Oak Sapling') || has('Serpent Staff');
    if(t==='has:Goblin Teeth') return nGob(c) > 0;
    if(t==='staff') return has('Staff of Oak Sapling') || has('Serpent Staff');
    if(t==='teeth') return nGob(c) > 0; },
  onEnter(c, id){ const F = F0(c), n = +id;
    for(const k in TEMP) if(F[k] && !TEMP[k].includes(n)) delete F[k];
    if(id==='75' && F.rowing){ delete F.rowing; c.sk = +c.sk + 1; c.g.log.unshift('You are ashore: your Skill comes back (' + c.sk + ').'); }
    if((id==='243' || id==='325') && (c.inv||[]).includes('Chainmail Armour')){ c.sk = +c.sk - 1; delete F.chainmail; }
    if(F.venom && ['16','55','125','224','225','235','237','269','95','133','170','94','122','144','159','255','302'].includes(id)){ /* nightfall */ }
    return []; },
  anyOpts(c){ const F = F0(c), id = c.g && c.g.sec, r = RINGS[+id];
    if(c.g && !c.g.fight && (id==='264' || id==='304') && (c.inv||[]).includes('Whistle')) return [['Blow the ferryman\'s whistle (turn to 199)', [to(199)]]]; if(!c.g || c.g.fight || !r || F['ring' + id] || !(c.inv||[]).includes('Serpent Ring')) return [];
    return [['Hold up the Serpent Ring (turn to ' + r + ')', [flag('ring' + id), to(r)]]]; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c), M = MODS[+c.g.sec] || {};
    if(kind==='sk'){ let k = v; if(M.mul && M.mul(c)!==1) k = v + (+c.sk) * (M.mul(c) - 1); if(M.sk) k += M.sk(c, f);
      const tgt = f ? f.foes.filter(y => y.st > 0)[0] : null; if(tgt && tgt.invis && !(f.last && f.last.t==='hit' && f.last.id===tgt.id)) k -= 2; return k; }
    if(kind==='foe'){ let k = v; if(M.foe) k += M.foe(c, f); if(x && x.serpent && (c.inv||[]).includes('Serpent Staff')) k -= 2; return k; }
    if(kind==='dmg') return M.dmg && M.dmg(c) ? M.dmg(c) : v;
    if(kind==='foeDmg') return x && x.fox && f && x.flame===f.rnd ? 5 : v;
    return v; },
  onWoundAll(c, st){ return (c.inv||[]).includes('Chainmail Armour') ? 'mail' : null; },
  fightActs(c, st, f){ const a = [], x = f.foes.filter(y => y.st > 0)[0]; if(!x) return a;
    if(f.rnd===0 && (c.inv||[]).includes('Chakram') && !f.chak) a.push({label:'Throw the Chakram at ' + x.n + ': two dice under your Skill hit for 2', n:2, run:(c, f, r, h) => { f.chak = true; const t = r[0]+r[1]; if(t < +c.sk){ x.st -= 2; h.say(c, t + ': the Chakram strikes ' + x.n + ': −2.'); } else h.say(c, t + ': the Chakram misses.'); }});
    if((c.inv||[]).includes('Orb of Crystal') && !f.orb) a.push({label:'Hurl the Crystal Orb at ' + x.n + ': two dice under your Skill hit for 2', n:2, run:(c, f, r, h) => { f.orb = true; const t = r[0]+r[1]; if(t < +c.sk){ x.st -= 2; h.say(c, t + ': the Orb strikes ' + x.n + ': −2.'); } else h.say(c, t + ': the Orb misses.'); const b = h.d6(); h.rec('Does the Orb break? Odd and it shatters', [b], 6, 0, b % 2 ? 'shatters' : 'whole'); if(b % 2){ h.dropItem(c, 'Orb of Crystal'); } else h.say(c, 'The Orb is whole: you pick it up again after the fight.'); }});
    return a; },
  use:{'Golden Snake Charm':{x:'You wear the golden snake: your Luck is restored to its Initial level', lk:99, keep:'Gold Snake (worth 1 Gold Piece)'}, 'Healing Potion (cures any disease)':{x:'You drink the healing potion', fn:(c, h) => { const F = F0(c); if(F.yp!=null && !F.yKnown) h.say(c, 'You feel nothing: you have no idea yet that you are ill.'); else { for(const k of ['yplague','pneu']) delete F[k]; h.say(c, 'Any disease you had is cured.'); } }}, 'Snake-bite Antidote':{x:'You drink the snake-bite antidote', fn:c => { if(F0(c).venom){ delete F0(c).venom; c.g.log.unshift('The venom is neutralized.'); } }}},
  sectionLabel:id => String(id).replace(/[a-z]+$/, ''),
  pdfPage:(s, np) => s==='start' ? 14 : PG[parseInt(s, 10)] || 14,
  statusLines(c){ const F = F0(c), r = []; if(nGob(c)) r.push(['Goblin teeth', String(nGob(c))]);
    const k = SERPS.filter(x => F[x] && x!=='s_sun'); if(k.length) r.push(['Serpents killed', k.map(x => x.slice(2)).join(', ')]);
    if(F.yKnown) r.push(['Yellow Plague', '−3 Stamina a day until cured']); if(F.pneu) r.push(['Pneumonia', F.pneu==='new' ? 'takes hold tomorrow' : '−1 Skill, −3 Stamina each morning']); if(F.venom) r.push(['Snake venom', 'Stamina losses doubled; antidote by nightfall or die']); if(F.cold) r.push(['A cold', '−1 Stamina for today']);
    if(F.rowing) r.push(['Rowing', '−1 Skill until you reach the shore']); if(F.timeChant) r.push(['The chant', 'you hold the scroll against the Serpent of Time']); if(F.noLibra) r.push(['Libra', 'renounced']); if((c.libra||{})['sor3']) r.push(['Libra', 'called on in the Baklands']);
    r.push(['Today', F.ate ? 'you have eaten' : 'you have not eaten yet']); return r; }
};
})();
