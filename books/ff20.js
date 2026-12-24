/* Mark Smith and Jamie Thomson, Sword of the Samurai (Fighting Fantasy 20, Puffin, 1986). Sections 1 to 400.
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
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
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
const ROD = 'Wooden Rod carved with a Serpent';
const TOAD = [['The Ki-Rin', 146, 'f:aKirin'], ['The Sabre-toothed Tiger', 172, 'f:aTiger'], ['Eleanor the Enchantress', 162, 'f:aEleanor'], ['The Golden Company', 184, 'f:aGolden'], ['The Phoenix', 194, 'f:aPhoenix'], ['The Tatsu', 208, 'f:aTatsu'], ['The wooden rod engraved with a serpent', 228, 'has:' + ROD]];
const I = {seal:'Seal of the Shogun', bow:'Bow', wak:'Wakizashi'};
/* Honour: starts at 3; at 0 you turn to 99 wherever you are */
const hon = (n, why) => fn('hon', {n, why});
/* Kyujutsu: fire one arrow. k = the kind the book names (W willow-leaf, B bowel-raker, A armour-piercer, H humming-bulb), or null for your choice.
   The shot hits on two dice less than your Skill. */
const shoot = (k, hit, miss, q) => fn('shoot', {k, hit:A(hit), miss:A(miss), q});
def(1, ch('A fork in the road.', ['Go west and north, to the Forest of Shadows, Hagakure Bridge and the Shios\u2019ii Mountains', 10], ['Go east, to the ford, through the Mizokumo Fens and on to the mountains', 29]));
def(2, fn('riddle', {k:'r2', q:'The Tatsu\u2019s first riddle', ok:19}));
def(3, fn('loseKatana'), to(245));
def(4, luck(16, 38));
def(5, ch('The village looks peaceful.', ['Ask one of the peasants for hospitality', 71], ['Join the elders at the headman\u2019s house', 319]));
def(6, luck(14, 28));
def(7, st(-2, 'a burning brand'), hon(2, 'defending the Shogun\u2019s honour'), to(195));
def(8, fn('hub'));
def(9, lk(1, 'surviving the Village of the Undead'), to(397));
def(10, ch('A burning village lies off the road.', ['Investigate the village', 34], ['Press on: your mission is too important', 24]));
def(11, to(15));
def(12, flag('aTatsu'), note('The Tatsu will fight for you at the Place of Battle.'), to(8));
def(13, fight([foe('First Kappa', 8, 14), foe('Second Kappa', 8, 12), foe('Third Kappa', 7, 13)], {mode:'all', onRound:'lowFoe', lowFoe:4, lowFoeTo:31, note:'If you reduce any Kappa to 4 Stamina or less, the fight ends.'}));
def(14, ch('Two Shikome guard the palace doors.', ['Shoot both guards with two bow-shots (Kyujutsu)', 46, 'f:kyu'], ['Walk casually towards them, then attack', 64], ['Say you have an important message for Lord Tsietsin', 84], ['Stride past them as if they were not there', 100]));
def(15, st(-2, 'black poison'), fight(foe('Rokuro-Kubi', 7, 8), {win:153}));
def(16, to(50));
def(17, iff('has:Map of the Scarlet Pagoda', to(107), ch('A junction in the fog.', ['Head north, past the sign to the Well of Souls', 285], ['Head west along the dyke', 125], ['Head north-east on the paved road', 249])));
def(18, end('dead', 'You are overwhelmed in Tsietsin\u2019s palace and hacked to pieces.'));
def(19, fn('riddle', {k:'r19', q:'The Tatsu\u2019s second riddle', ok:52}));
def(20, luck(282, 296));
def(21, fn('arrowUse', {k:'H', n:1}), st(-3, 'the Kappa'), to(49));
def(22, note('Eleanor\u2019s bolt fells Gargantus. Now the Dai-Oni comes for you.'), iff('f:aKirin', ch('The Dai-Oni advances with its iron club.', ['Send the Ki-Rin against the Dai-Oni', 394], ['Fight the Dai-Oni yourself', 292]), to(292)));
def(23, st(-5, 'burns and a blow to the head'), hon(1, 'defending the Shogun\u2019s honour'), to(195));
def(24, iff('f:metTs', to(314), to(326)));
def(25, iff('st<=12', to(353), to(313)));
def(26, fight(foe('Tatsu', 11, 13), {win:42}));
def(27, lk(-2, 'Ikiru\u2019s black bolts'), st(-4, 'Ikiru\u2019s black bolts'), sk(-2, 'Ikiru\u2019s black bolts'), fight(foe('Ikiru', 12, 12), {win:400, onWound:'ikiruLuck', note:'Each time Ikiru wounds you, Test your Luck: if you are Unlucky, the fight ends.'}));
def(28, hon(-1, 'the loss of your swords'), fn('captured'), to(316));
def(29, to(43));
def(30, iff('f:metTatsu', to(144), to(156)));
def(31, to(41));
def(32, fight(foe('Undead Samurai', 9, 5), {kept:'undead', skMod:-2, noIai:true, winWounds:1, win:58, note:'It is almost invisible: \u22122 to your Skill until you hit it. No Iaijutsu.'}));
def(33, end('dead', 'The rain and the rising water drown you in the fens.'));
def(34, ch('A Samurai horseman gallops towards you.', ['Run towards him, show the Shogun\u2019s seal and order him to tell you what is going on', 44], ['Wait for him to come to you', 56]));
def(35, note('From the air you see that the Kappa\u2019s flat heads are basins, each holding a small pool of water.'), flag('kappaSeen'), ch('The Kappa turn towards you.', ['Run', 173], ['Put your back against a tree and fight', 183]));
def(36, to(8));
def(37, ch('The charcoal-burners mean to bury you alive.', ['Tell them of the importance of your mission', 89], ['Warn them they will be haunted if they kill the Shogun\u2019s champion', 101]));
def(38, st(-4, 'the falling portcullis'), to(50));
def(39, end('dead', 'The Kappa drag you into the depths of the river.'));
def(40, ch('The gaoler returns with three soldiers.', ['Pretend to be wounded, then suddenly attack them', 370], ['Pretend to be wounded; once outside the cell, grab a weapon and run', 380]));
def(41, iff('f:karu', ch('Your assailants press in.', ['Leap over their heads (Karumijutsu)', 35], ['Stand and defend yourself', [st(-2, 'a raking claw'), to(129)]]), [st(-2, 'a raking claw'), to(129)]));
def(42, to(82));
def(43, ch('A young charcoal-burner insults you and the Shogun.', ['Punish the youth', 59], ['Walk on as if you had not noticed', 77]));
def(44, st(-3, 'the Samurai\u2019s spear'), fight(foe('Samurai Horseman', 8, 9), {win:72}));
def(45, fight(foe('Rokuro-Kubi', 8, 8), {win:9}));
def(46, fn('arrowUse', {k:'B', n:2}), SK(236, 248, 'Bow-shots: two dice, less than your Skill', 1));
def(47, sk(-1, 'the black runesword'), lk(-1, 'the black runesword'), to(199));
def(48, ch('Which item will you try?', ['A horn', 86, has('Horn')], ['A Potion of the Waters of Knowledge', 96, has('Potion of the Waters of Knowledge')], ['A Helmet of Befuddlement', 114, has('Helmet of Befuddlement')], ['You have none of these', 130]));
def(49, st(-7, 'the hidden stakes'), to(395));
def(50, fn('mukade'));
def(51, fight(Array.from({length:10}, (_, i) => foe(`Shadow ${i + 1}`, 9, 1)), {win:121, note:'Ten Shadows, one at a time: each blow of Singing Death destroys one.'}));
def(52, item('Jade Dragon Talisman'), lk(2, 'the Talisman of Fortuitous Circumstance'), flag('jizo'), note('The Tatsu\u2019s words: if you slay the Dai-Oni, invoke the Jizo of Demons: \u201cA Shura is here, O Jizo. Come and execute your purpose.\u201d'), to(82));
def(53, st(-4, 'the Kappa\u2019s claws'), st(-4, 'the hidden stakes'), to(395));
def(54, ch('The dying Dai-Oni must grant you one request.', ['\u2018What is the Secret of Singing Death?\u2019', 206], ['\u2018How do I slay Ikiru, Master of Shadows?\u2019', 188], ['\u2018Help me in my quest to slay Ikiru.\u2019', 150]));
def(55, end('dead', 'The Sea Dragon swallows you whole.'));
def(56, flag('metTs'), iff('f:kyu', ch('The traitor Samurai charges at you.', ['Fire arrows at him', 80], ['Receive his charge', 92]), to(92)));
def(57, end('dead', 'The Rokuro-Kubi strip the flesh from your bones.'));
def(58, iff('f:kyu', ch('Six skeletons climb on to the bridge.', ['Shoot the undead Samurai', 134], ['Face the skeletons', 242]), to(242)));
def(59, ch('The charcoal-burners stand among their smoking mounds.', ['Order them to abase themselves at your feet', 111], ['Send an arrow at the youth (Kyujutsu)', 123, 'f:kyu'], ['Draw your swords', 135], ['Leap heroically among them (Karumijutsu)', 147, 'f:karu']));
def(60, st(-2, 'a bolt of blue energy'), ch('She is gone.', ['Follow her', 70], ['Step back through the door to the Hub', 8]));
def(61, end('dead', 'You are impaled on the Kappa\u2019s hidden stakes.'));
def(62, gold(15), fn('mukadeLoot'));
def(63, drop('Singing Death'), fn('wieldBest'), st(-4, 'the loss of Singing Death'), sk(-2, 'the loss of Singing Death'), lk(-2, 'the loss of Singing Death'), to(260));
def(64, fn('captured'), hon(-1, 'the loss of your swords'), to(316));
def(65, ch('A great beast prowls in the dark.', ['Cut off your own leg to free yourself', 119], ['Flail your sword blindly and hope it does not attack', 139]));
def(66, iff('n:hon>=5', to(340), to(352)));
def(67, st(-4, 'the trident'), to(335));
def(68, ch('A sabre-toothed tiger charges at you.', ['Hold up the Phoenix Ruby', 214, has('Phoenix Ruby')], ['Fire arrows at the tiger', 224, 'f:kyu'], ['Blow the horn', 234, has('Ivory Horn')], ['Step back through the door to the Hub', 8]));
def(69, to(25));
def(70, end('dead', 'You are lost in the Enchanted Wood for ever.'));
def(71, ch('The woman gives you a mattress and hot gruel.', ['Mend her house', 215], ['Eat the gruel and settle down to sleep', 203]));
def(72, ch('Tsietsin\u2019s Samurai are looting the village.', ['Leave the village to its fate', 104], ['Run into the village and attack the nearest Samurai', 116], ['Shout your challenge to an honorable duel', 128], ['Dodge from house to house, picking off the raiders with arrows (Kyujutsu)', 140, 'f:kyu']));
def(73, ch('Two Kappa climb on to the pier of rock.', ['Hurl yourself into the white water', 49], ['Retreat from the ford and run', 105], ['Scare them off with a humming-bulb arrow (Kyujutsu)', 21, ['f:kyu', 'n:aH>=1']]));
def(74, fn('restore74'), ch('The dying Dai-Oni must grant you one request.', ['\u2018What is the Secret of Singing Death?\u2019', 206], ['\u2018How do I slay Ikiru, Master of Shadows?\u2019', 188], ['\u2018Help me in my quest to slay Ikiru.\u2019', 150]));
def(75, to(95));
def(76, iff('f:secret', to(152), to(94)));
def(77, hon(-1, 'failing to defend the Shogun\u2019s good name'), to(93));
def(78, iff(has('Phoenix Ruby'), to(348), to(360)));
def(79, fight([foe('Trap-door Spider', 10, 12), foe('Water Spider', 8, 10)], {mode:'all', win:87}));
def(80, fn('volley', {n:2, k:'A', foe:'Samurai Warrior', then:A(92)}));
def(81, flag('silverAlly'), ch('The silver Samurai walks beside you.', ['Take the path to the priestess and the demon', 185], ['Take the path to Hammurabi, Lord of the Flies', 165]));
def(82, fight(foe('Undead Samurai', 9, 11), {onRound:'undead', note:'When you have reduced it to 5 Stamina or less, the fight changes.'}));
def(83, luckM(97, 61, 4, 'Test your Luck, adding 4: you dash heedlessly across'));
def(84, iff('f:iai', to(252), to(268)));
def(85, luck(45, 57));
def(86, ch('The woman flees into the forest.', ['Follow her', 70], ['Step back through the door to the Hub', 8]));
def(87, to(8));
def(88, fn('oneSword'), ch('The corridor ends at a stairwell.', ['Go up', 108], ['Go down', 122]));
def(89, end('dead', 'The peasants empty a cart of glowing charcoal over you.'));
def(90, st(-2, 'the Dai-Oni\u2019s lightning'), fn('back292'));
def(91, end('dead', 'Three giant spiders guard the Nushi\u2019s cave. Your adventure ends here.'));
def(92, SK([], [st(-3, 'the spear')], 'Parry the spear: two dice, your Skill or less'), fight(foe('Samurai Warrior', 8, 9), {pre:true, win:72}));
def(93, fight([foe('First Charcoal-burner', 6, 10), foe('Second Charcoal-burner', 7, 9)], {mode:'all', onRound:'burners', note:'Kill the first of them without being hurt, or be hurt before one falls: the fight then ends.'}));
def(94, fight(foe('Shadow Demon', 9, 10), {win:260, onHit:'shadowHit', note:'Each time you hit it, roll one die: even, it loses 2 Stamina; odd, only 1.'}));
def(95, ch('The fountain of clear water.', ['Drink from it', 161], ['Fill the silver ewer', 243]));
def(96, drop('Ewer of the Waters of Knowledge'), flag('aEleanor'), note('Eleanor the Enchantress will fight beside you at the Place of Battle.'), to(8));
def(97, flag('noArmor'), note('The Kappa throw your armor into the river. Their claws do 3 Stamina each hit.'), fight([foe('First Kappa', 8, 14), foe('Second Kappa', 8, 12), foe('Third Kappa', 7, 13)], {mode:'all', foeDmg:3, onRound:'lowFoe', lowFoe:4, lowFoeTo:31}));
def(98, ch('A great serpent rears up from the swamp.', ['Fight the serpent', 246], ['Try to use an item to calm it', 258]));
def(99, end('dead', 'Without Honor, you commit seppuku. At least in this you act as a Samurai.'));
def(100, to(158));
def(101, ch('The charcoal-burners set you free and beg your pardon.', ['Make them swear an oath of allegiance', 163], ['Command the old man to show you to the village', 179]));
def(102, lk(-1, 'the Spell of Misfortune'), fn('back292'));
def(103, to(273));
def(104, hon(-1, 'your callous action'), to(24));
def(105, flag('noArmor'), note('Without armor you lose 4 Stamina instead of 2 each time you are hit in battle.'), hon(-2, 'deserting your armor'), to(263));
def(106, to(124));
def(107, ch('The map shows the westerly path along the dyke.', ['Follow the route all the way to the scarlet pagoda', 317], ['Go back and choose again', 17]));
def(108, ch('A storeroom: one door to the courtyard, one into the palace.', ['Go into the palace in search of Tsietsin', 158], ['Put on the dead guard\u2019s armor and bluff your way out through the gates', 168]));
def(109, end('dead', 'Ikiru\u2019s web of shadow crushes the life from you.'));
def(110, iff(has('Iron War-fan'), to(186), to(200)));
def(111, ch('The eldest begs your pardon.', ['Make them swear an oath of allegiance', 163], ['Command the old man to show you to the village', 179]));
def(112, flag('metTatsu'), to(2));
def(113, end('dead', 'The Kraken rises and swallows you.'));
def(114, ch('She flees into the woods.', ['Follow her', 70], ['Step back through the door to the Hub', 8]));
def(115, luck(69, 57));
def(116, fight([foe('First Samurai', 6, 7), foe('Second Samurai', 8, 8), foe('Third Samurai', 7, 6)], {mode:'all', karuDodge:true, win:154}));
def(117, end('dead', 'The Kappa drag you below the surface.'));
def(118, sk(-1, 'the Spell of Confusion'), fn('back292'));
def(119, st(-7, 'cutting off your own leg'), end('fail', 'It was only a hyena. Crippled, you must turn back in disgrace.'));
def(120, fn('captured'), unflag('moichi'), hon(-1, 'the loss of your swords'), to(316));
def(121, iff('n:hon>=6', to(189), to(131)));
def(122, luck(16, 38));
def(123, fn('shootAny', {hit:A(207), miss:A(351), q:'Your arrow at the youth: two dice, less than your Skill'}));
def(124, to(112));
def(125, ch('A winding path leads off into the marsh.', ['Turn aside on to the path', 339], ['Continue along the dyke', 387]));
def(126, ch('A young woman in green robes, crackling with blue energy.', ['Attack her and try to force her to help you', 60], ['Try to use an item', 48]));
def(127, ch('Kappa climb the bank where your armor lies.', ['Run away and look for a safer crossing', 105], ['Move slowly across the pier of rock', 73], ['Race across to where they are picking up your armor', 83]));
def(128, fight([foe('First Samurai', 7, 9), foe('Second Samurai', 9, 8), foe('Third Samurai', 7, 9)], {win:190}));
def(129, ch('Desperate measures.', ['Try a trick suggested by the element brimstone', 231], ['Think about their flat-topped heads', 255], ['Pretend to cast a spell on them', 277]));
def(130, ch('There seems nothing you can do for her.', ['Try to force her to help you', 60], ['Step back through the door to the Hub', 8]));
def(131, sk(-1, 'Ikiru\u2019s bolts'), lk(-1, 'Ikiru\u2019s bolts'), st(-4, 'Ikiru\u2019s bolts'), to(199));
def(132, fight(foe('Guard', 7, 9), {win:142}));
def(133, fight(foe('Rokuro-Kubi', 11, 17), {win:115}));
def(134, iff(has('Tsunewara\u2019s White-feathered Arrow'), ch('Which arrow?', ['Fire Tsunewara\u2019s white-feathered arrow', 192], ['Loose an ordinary arrow', 164]), to(164)));
def(135, luck(293, 307));
def(136, ch('Two Shikome guard the palace doors.', ['Wear the guard\u2019s armor and approach them with Moichi', 148], ['Pretend to be Moichi\u2019s prisoner', 160], ['Pick off the guards with arrows (Kyujutsu)', 170, 'f:kyu']));
def(137, ch('Paths lead past the statues to the fountain.', ['The path to the silver Samurai', 379], ['The path to the priestess and the demon', 349]));
def(138, note('The Place of Battle. Graalsch the Toad Demon hops forward.'), iff('allies', ch('Who will you send against the toad?', ...TOAD), to(254)));
def(139, st(-2, 'a sleepless night'), to(151));
def(140, hon(-1, 'an unheroic decision'), fn('arrowUse', {k:'W', n:1}), SK(226, 240, 'Your willow-leaf arrow: two dice, less than your Skill', 1));
def(141, end('dead', 'The Kappa drag you down into the murky depths.'));
def(142, ch('The corridor ends at a stairwell.', ['Go up', 108], ['Go down', 122]));
def(143, ch('More giant webs and burrows; a cave to the right.', ['Enter the cave', 91], ['Hack your way through the webs', 79]));
def(144, iff(has('Jade Dragon Talisman'), to(12), to(166)));
def(145, fight(foe('Rokuro-Kubi', 11, 17), {win:85}));
def(146, unflag('aKirin'), note('Graalsch bites the Ki-Rin in two.'), iff('allies', ch('Who will you send against the toad now?', ['The Sabre-toothed Tiger', 172, 'f:aTiger'], ['Eleanor the Enchantress', 162, 'f:aEleanor'], ['The Golden Company', 184, 'f:aGolden'], ['The Phoenix', 194, 'f:aPhoenix'], ['The Tatsu', 208, 'f:aTatsu'], ['The wooden rod engraved with a serpent', 228, has('Wooden Rod carved with a Serpent')]), to(254)));
def(147, ch('The charcoal-burners cower before you.', ['Make them swear an oath of allegiance', 163], ['Command the old man and his son to show you to the village', 179]));
def(148, ch('Three Shikome lead you into the palace.', ['Attack them now', 256], ['Let them take you to Lord Tsietsin', 180]));
def(149, fight(foe('Trap-door Spider', 10, 14), {win:143}));
def(150, lk(2, 'the Spell of Fortune'), iff(has('Jade Dragon Talisman'), to(220), to(270)));
def(151, ch('The charcoal-burners have returned.', ['Tell them of the importance of your mission', 89], ['Warn them they will be haunted if they kill the Shogun\u2019s champion', 101]));
def(152, fn('singingDeath'), iff('n:hon>=5', to(274), to(174)));
def(153, lk(1, 'surviving the Village of the Undead'), to(397));
def(154, to(176));
def(155, ch('The elders\u2019 jaws clack open and shut.', ['Flee in terror', 145], ['Wait to see if the fit passes', 133]));
def(156, st(-4, 'the Tatsu\u2019s flame'), to(8));
def(157, end('dead', 'The quagmire swallows you.'));
def(158, to(302));
def(159, luckM(283, 323, 1, 'Test your Luck, adding 1: you cross heedlessly'));
def(160, st(-2, 'a Shikome\u2019s kick'), ch('You are led into the palace.', ['Wait until you are taken before Tsietsin', 180], ['Have Moichi let you go so that you both attack the Shikome', 204]));
def(161, end('dead', 'Drunk on knowledge, you drown in the pool.'));
def(162, unflag('aEleanor'), note('Graalsch swallows Eleanor.'), iff('allies', ch('Who will you send against the toad now?', ['The Ki-Rin', 146, 'f:aKirin'], ['The Phoenix', 194, 'f:aPhoenix'], ['The wooden rod engraved with a serpent', 228, has(ROD)]), to(254)));
def(163, hon(1, 'sparing their lives'), ch('They have sworn allegiance.', ['Command the old man to show you to the village', 179], ['Journey on alone', 195]));
def(164, fn('arrowAny', {n:2}), to(242));
def(165, end('dead', 'Hammurabi strikes, and you are powerless to stop him.'));
def(166, st(-4, 'the Tatsu\u2019s flame'), to(8));
def(167, flag('noArmor'), note('A Kappa catches your breastplate: without it you lose 4 Stamina instead of 2 each time you are hit.'), ch('Your breastplate is gone.', ['Plunge into the river to try to get it back', 141], ['Race to the pier of rock, keeping to the white-water side', 127]));
def(168, to(386));
def(169, to(149));
def(170, fn('arrowUse', {k:'B', n:2}), SK(232, 244, 'Your bowel-rakers: two dice, less than your Skill', 1));
def(171, to(395));
def(172, unflag('aTiger'), note('The tiger tears Graalsch to shreds and vanishes. K\u2019rilk the Mantis Demon scuttles forward.'), iff('allies', ch('Who will you send against the Mantis?', ['The Ki-Rin', 278, 'f:aKirin'], ['The Golden Company', 304, 'f:aGolden'], ['The Tatsu', 294, 'f:aTatsu']), to(266)));
def(173, luck(225, 257));
def(174, fight(foe('Shadow Demon', 9, 10), {win:212}));
def(175, ch('\u2018Go\u2026 Leave the village.\u2019', ['Stay, eat the gruel and sleep', 203], ['Leave the village', 15]));
def(176, item('Headband of Shinmen'), hon(1, 'the headband of Shinmen'), lk(1, 'the headband of Shinmen'), ch('The villagers drag a wounded raider before you.', ['Kill the Samurai as the villagers wish', 238], ['Spare his life', 250]));
def(177, ch('The elders are meeting outside the headman\u2019s house.', ['Quit the village', 15], ['Join the elders', 319]));
def(178, st(-3, 'Tsietsin\u2019s thrown dagger'), fight(foe('Lord Tsietsin', 7, 11), {win:322}));
def(179, to(5));
def(180, end('dead', 'Tsietsin\u2019s sixty Samurai slice you and Moichi to ribbons.'));
def(181, luck(169, 157));
def(182, item('Iron War-fan'), flag('fanDone'), fn('mukadeLoot'));
def(183, ch('Desperate measures.', ['Try a trick suggested by the element brimstone', 231], ['Think about their flat-topped heads', 255], ['Pretend to cast a spell on them', 277]));
def(184, unflag('aGolden'), note('Graalsch bites the knights in two.'), iff('allies', ch('Who will you send against the toad now?', ['The Tatsu', 208, 'f:aTatsu'], ['The Sabre-toothed Tiger', 172, 'f:aTiger'], ['The Ki-Rin', 146, 'f:aKirin']), to(254)));
def(185, flag('priestess'), ch('The priestess puts her hand in yours.', ['The path to the statue of the Sea Dragon', 55], ['The path to Hammurabi, Lord of the Flies', 75]));
def(186, drop('Iron War-fan'), flag('aGolden'), note('The Knights of the Golden Company will fight beside you at the Place of Battle.'), to(8));
def(187, st(-2, 'black poison'), fight(foe('Rokuro-Kubi', 7, 8), {win:153}));
def(188, iff(has('Jade Dragon Talisman'), to(220), to(270)));
def(189, to(199));
def(190, hon(1, 'your challenge and your defense of the village'), to(176));
def(191, ch('She points you to the gruel and the mattress.', ['Leave the house', 177], ['Eat and sleep', 203]));
def(192, drop('Tsunewara\u2019s White-feathered Arrow'), item('Ivory Horn'), to(211));
def(193, ch('The river is too deep to swim in armor.', ['Hurl your armor to the other side, then plunge in', 167], ['Cross the ford near the white water', 213], ['Cross near the green depths', 201]));
def(194, unflag('aPhoenix'), note('Graalsch swallows the Phoenix.'), iff('allies', ch('Who will you send against the toad now?', ['The Ki-Rin', 146, 'f:aKirin'], ['Eleanor the Enchantress', 162, 'f:aEleanor'], ['The wooden rod engraved with a serpent', 228, has(ROD)]), to(254)));
def(195, to(209));
def(196, fn('ichor'), flag('ichorDone'), fn('mukadeLoot'));
def(197, ch('You have leapt clear of the Groundhog.', ['Run into the cave', 265], ['Climb to the crest and escape', 259]));
def(198, unflag('aGolden'), note('The Golden Company topple Gargantus and depart. The Dai-Oni advances with its iron club.'), iff('f:aKirin', ch('The Dai-Oni comes for you.', ['Send the Ki-Rin against the Dai-Oni', 394], ['Fight the Dai-Oni yourself', 292]), to(292)));
def(199, fight(foe('Ikiru', 12, 12), {kept:'ikiru', win:400, onHit:'ikiruHit', onWound:'ikiruDrain', note:'Each time you hit him, Test your Luck. Each time he hits you, roll two dice against your Stamina.'}));
def(200, to(8));
def(201, ch('Two Kappa surge towards the ford.', ['Lunge your sword at the nearest', 233], ['Dash for the far bank', 159]));
def(202, fight([foe('First Samurai', 6, 7), foe('Second Samurai', 8, 8), foe('Third Samurai', 7, 6)], {mode:'all', karuDodge:true, win:154}));
def(203, st(-3, 'the Rokuro-Kubi'), fight(foe('Rokuro-Kubi', 8, 8), {win:187}));
def(204, fight([foe('First Shikome', 6, 6), foe('Second Shikome', 7, 5)], {mode:'all', free2:true, rounds:6, after:218, win:336, note:'They cannot fight back for the first two rounds. Moichi takes on the third.'}));
def(205, end('dead', 'A hundred tons of slate fall on you.'));
def(206, flag('secret'), note('The Secret of Singing Death is the word \u201cHarmony\u201d.'), iff(has('Jade Dragon Talisman'), to(220), to(270)));
def(207, fn('which207'));
def(208, unflag('aTatsu'), note('Graalsch bites off the Tatsu\u2019s head.'), iff('allies', ch('Who will you send against the toad now?', ['The Ki-Rin', 146, 'f:aKirin'], ['The Golden Company', 184, 'f:aGolden'], ['The Sabre-toothed Tiger', 172, 'f:aTiger']), to(254)));
def(209, ch('Ginsei the ronin swaggers towards you.', ['Hide among the trees', 221], ['Wait to see what Ginsei will do', 241]));
def(210, sk(-1, 'the Helmet of Befuddlement'), flag('helmDone'), ch('Take the helmet?', ['Take it with you', [item('Helmet of Befuddlement')]], ['Leave it', []]), fn('mukadeLoot'));
def(211, fn('heal', {n:2}), to(8));
def(212, ch('A phalanx of shadows forms around Ikiru.', ['Throw Singing Death into the pit', 312], ['Wait to see what happens', 51], ['Walk around the pit and stride through the shadows', 298], ['Throw Singing Death like a spear at Ikiru', 63]));
def(213, ch('Two Kappa wade towards the ford.', ['Dash for the far bank', 159], ['Draw back and look for a safer crossing', 245], ['Give battle on the ford', 315]));
def(214, fight(foe('Sabre-toothed Tiger', 10, 12), {win:8}));
def(215, ch('The old woman\u2019s teeth chatter like castanets.', ['Ignore her and finish the work', 191], ['Ask her what is wrong', 175]));
def(216, fn('arrowLose', {W:1, A:1, B:1}), to(176));
def(217, ch('Still no sign of the scarlet pagoda.', ['Turn back to the giant\u2019s causeway', 113], ['Press on', 369]));
def(218, unflag('moichi'), fn('captured'), hon(-1, 'the loss of your swords'), to(316));
def(219, to(5));
def(220, note('The Jizo of Demons strikes down the Shura.'), to(76));
def(221, hon(-2, 'not daring to challenge the enemy of your lord'), to(371));
def(222, to(386));
def(223, ch('The father begs for his son\u2019s life.', ['Command him to take you to the village', 253], ['Walk on alone', 195]));
def(224, fn('volley', {n:3, foe:'Sabre-toothed Tiger', then:[fight(foe('Sabre-toothed Tiger', 10, 12), {pre:true, win:8})]}));
def(225, to(245));
def(226, luck(216, 202));
def(227, ch('The ford: a pier of rock under the water.', ['Cross near the white water', 213], ['Cross near the green depths', 201], ['Plunge in above the weir and swim', 193]));
def(228, drop(ROD), note('The serpent crushes Graalsch and vanishes. K\u2019rilk the Mantis Demon scuttles forward.'), iff('allies', ch('Who will you send against the Mantis?', ['The Ki-Rin', 278, 'f:aKirin'], ['The Phoenix', 320, 'f:aPhoenix'], ['Eleanor the Enchantress', 330, 'f:aEleanor']), to(266)));
def(229, end('dead', 'You swim until you sink exhausted and drown.'));
def(230, fight(foe('Tsietsin\u2019s Bodyguard', 9, 8), {win:354, note:'Moichi engages the other bodyguard.'}));
def(231, end('dead', 'You have no brimstone. The Kappa drag you into the river.'));
def(232, to(230));
def(233, iff('f:iai', to(357), [{t:'dice', d:'2d6', k:'r233', q:'Two dice, adding 2 for the slime: less than your Skill to cut the net'}, fn('r233')]));
def(234, flag('aTiger'), note('The sabre-toothed tiger will wait for you at the Place of Battle.'), to(8));
def(235, to(400));
def(236, to(158));
def(237, to(227));
def(238, gold(6), to(24));
def(239, ch('The youth dies. The charcoal-burners take up staves.', ['Flee', 269], ['Fight', 281]));
def(240, fight([foe('First Samurai', 6, 7), foe('Second Samurai', 8, 8), foe('Third Samurai', 7, 6)], {mode:'all', karuDodge:true, win:154}));
def(241, ch('Ginsei challenges you to single combat to the death.', ['Draw and strike in one motion (Iaijutsu)', 275, 'f:iai'], ['Use your bow (Kyujutsu)', 289, 'f:kyu'], ['Fight him sword to sword', 301]));
def(242, iff('f:karu', ch('The skeletons heave themselves on to the bridge.', ['Sprint and leap over the undead Samurai (Karumijutsu)', 262], ['Face the skeletons', 358]), to(358)));
def(243, item('Ewer of the Waters of Knowledge'), lk(1, 'the Waters of Knowledge'), to(8));
def(244, unflag('moichi'), fn('captured'), hon(-1, 'the loss of your swords'), to(316));
def(245, hon(-1, 'leaving the ford unsafe'), to(263));
def(246, fight(foe('Great Serpent', 10, 10), {win:272}));
def(247, end('dead', 'The demon turns you to stone.'));
def(248, fn('captured'), hon(-1, 'the loss of your swords'), to(316));
def(249, ch('The sunken path nears the estuary.', ['Return to the edge of the fen and choose again', 17], ['Continue to the estuary', 33]));
def(250, ch('The Samurai pledges his sword to you.', ['Take him with you', 276], ['Tell him to go back to Tsietsin', 264]));
def(251, item('Brass Key'), item('Map of the Scarlet Pagoda'), note('The parchment is a map of the Spider Fens, showing a safe route to a scarlet seven-tiered pagoda.'), to(371));
def(252, fight(foe('Shikome Guard', 8, 7), {win:280}));
def(253, to(5));
def(254, end('dead', 'Alone, you slay the toad and the mantis, but the Bronze Man tears you limb from limb.'));
def(255, to(393));
def(256, fight([foe('First Shikome', 8, 9), foe('Second Shikome', 7, 8)], {mode:'all', rounds:9, after:218, win:336, note:'Moichi deals with the third. Kill them within nine rounds.'}));
def(257, iff('!f:noArmor', to(67), to(39)));
def(258, ch('What will you try?', ['Touch the serpent with an antler', 290, has('Black Elk Antler')], ['Blow a horn', 318, has('Ivory Horn')], ['Use the Phoenix Ruby', 328, has('Phoenix Ruby')], ['You have none of these', 246]));
def(259, to(17));
def(260, iff('n:hon>=5', to(27), to(324)));
def(261, to(149));
def(262, luck(286, 334));
def(263, ch('The slate shelf trembles.', ['Crawl into the low cave under the overhang', 205], ['Lie prone where you are', 103]));
def(264, to(24));
def(265, fight(foe('Groundhog', 8, 22), {win:355}));
def(266, fight(foe('Mantis Demon', 8, 10), {dmg:1, noLuck:true, mantisLuck:true, win:346, note:'Its chitin armor: your blows do only 1 Stamina; a successful Luck roll makes it 2.'}));
def(267, sk(1, 'your eye settles'), to(371));
def(268, fn('captured'), hon(-1, 'the loss of your swords'), to(316));
def(269, hon(-2, 'fleeing from peasants'), to(195));
def(270, fight(foe('Shura', 9, 8), {win:76}));
def(271, st(-3, 'a heavy blow from behind'), to(375));
def(272, to(8));
def(273, ch('The ground trembles again.', ['Run into the cave', 329], ['Lie prone again', 385]));
def(274, to(212));
def(275, fight(foe('Ginsei the Ronin', 9, 14), {win:399, noIai:true}));
def(276, flag('moichi'), ch('Lord Tsietsin\u2019s castle stands off the road.', ['Press on with your mission', 288], ['Uphold the Shogun\u2019s honor: enter the castle and slay the traitor', 300]));
def(277, end('dead', 'The Kappa drag you into the river.'));
def(278, unflag('aKirin'), note('The Mantis bites off the Ki-Rin\u2019s head.'), iff('allies', ch('Who will you send against the Mantis now?', ['The Tatsu', 294, 'f:aTatsu'], ['The Golden Company', 304, 'f:aGolden'], ['The Phoenix', 320, 'f:aPhoenix'], ['Eleanor the Enchantress', 330, 'f:aEleanor']), to(266)));
def(279, ch('The water rises; the path is lost between the bulrushes.', ['Forge on', 229], ['Try to find the route to the low hill', 181]));
def(280, to(158));
def(281, fight([foe('First Charcoal-burner', 6, 10), foe('Second Charcoal-burner', 7, 9)], {mode:'all', parry2:true, onRound:'burners', note:'They have the initiative: your first two Attack Rounds only parry.'}));
def(282, fight(foe('Gaoler', 7, 7), {rounds:4, after:332, win:308, note:'Kill him within four rounds.'}));
def(283, to(297));
def(284, ch('Two Shikome guard the palace doors.', ['Shoot both guards with two bow-shots (Kyujutsu)', 46, 'f:kyu'], ['Walk casually towards them, then attack', 64], ['Say you have an important message for Lord Tsietsin', 84], ['Stride past them as if they were not there', 100]));
def(285, ch('You have lost all sense of direction.', ['Return to the edge of the fen and choose again', 17], ['Forge ahead', 309]));
def(286, to(211));
def(287, sk(-2, 'your wandering eye'), ch('You are out of the hovel, half-blind.', ['Leave the key and the parchment', 267], ['Look at them as best you can', 251]));
def(288, luck(106, 120));
def(289, hon(-1, 'using your bow in single combat'), to(301));
def(290, drop('Black Elk Antler'), item(ROD), to(8));
def(291, ch('Your sword makes no impression on him.', ['Flee along the path to the priestess and the demon', 247], ['Refuse to tarnish your honor through flight', 81]));
def(292, fight(foe('Dai-Oni', 10, 10), {kept:'daioni', win:74, onWound:'daiOni', note:'Each time it hits you, roll one extra die for its magic.'}));
def(293, ch('The peasants flee.', ['You have done enough: continue on your way', 195], ['Teach them a lesson', 331]));
def(294, unflag('aTatsu'), note('The Tatsu burns K\u2019rilk to ashes and departs. Gargantus the Bronze Man lumbers forward.'), iff('allies', ch('Who will you send against Gargantus?', ['The Ki-Rin', 382, 'f:aKirin'], ['The Golden Company', 198, 'f:aGolden']), to(364)));
def(295, to(17));
def(296, ch('The gaoler returns with three soldiers.', ['Pretend to be wounded, then suddenly attack them', 370], ['Pretend to be wounded; once outside the cell, grab a weapon and run', 380]));
def(297, ch('Kappa converge on you.', ['Leap over their heads to safety (Karumijutsu)', 35, 'f:karu'], ['Stand your ground and fight', 13], ['Surrender', 3]));
def(298, to(121));
def(299, to(137));
def(300, hon(1, 'your brave decision'), to(136));
def(301, fight(foe('Ginsei the Ronin', 10, 16), {win:399}));
def(302, fight([foe('First Samurai', 7, 9), foe('Second Samurai', 8, 7)], {mode:'all', win:310}));
def(303, item('Brass Key'), item('Map of the Scarlet Pagoda'), to(287));
def(304, unflag('aGolden'), note('The Mantis bites the knights in two.'), iff('allies', ch('Who will you send against the Mantis now?', ['The Tatsu', 294, 'f:aTatsu'], ['The Ki-Rin', 278, 'f:aKirin']), to(266)));
def(305, fn('newArmor', {n:'Armor of the Legion of the Seventh Seal'}), to(295));
def(306, fn('captured'), hon(-1, 'the loss of your swords'), to(316));
def(307, fight([foe('First Charcoal-burner', 6, 10), foe('Second Charcoal-burner', 7, 9)], {mode:'all', onRound:'burners', note:'Kill the first of them without being hurt, or be hurt before one falls: the fight then ends.'}));
def(308, ch('A long cell-lined corridor.', ['Turn left', 344], ['Turn right', 356]));
def(309, ch('A low hill rises in the fens to the east.', ['Take the path to the hill', 261], ['Press on', 279]));
def(310, to(178));
def(311, ch('Kappa converge on you.', ['Leap over their heads to safety (Karumijutsu)', 35, 'f:karu'], ['Stand your ground and fight', 13], ['Surrender', 3]));
def(312, end('fail', 'Ikiru is destroyed, but Singing Death is lost for ever and Hachiman falls into a new dark age.'));
def(313, flag('noArmor'), note('Your armor is lost: every hit in battle now costs 4 Stamina instead of 2.'), to(363));
def(314, ch('Tsietsin\u2019s castle lies ahead.', ['Try to skirt past it unseen', 338], ['Get into the castle and slay Lord Tsietsin', 350]));
def(315, iff('f:kyu', ch('A Kappa attacks.', ['Scare them off with a humming-bulb arrow', 21, 'n:aH>=1'], ['Swing your sword', 53]), to(53)));
def(316, ch('The gaoler rattles your cell door.', ['Moan loudly as if ill or wounded', 20], ['Wait until he returns', 40]));
def(317, ch('The path forks at the lake.', ['Brave the giant\u2019s causeway', 113], ['Brave the bog', 217]));
def(318, to(246));
def(319, ch('The elders talk of village matters as the sun sets.', ['Leave the village and walk off into the sunset', 11], ['Wait for them to finish', 155]));
def(320, unflag('aPhoenix'), note('The Phoenix burns K\u2019rilk to ash and soars away. Gargantus the Bronze Man lumbers forward.'), iff('allies', ch('Who will you send against Gargantus?', ['The Ki-Rin', 382, 'f:aKirin'], ['Eleanor the Enchantress', 22, 'f:aEleanor']), to(364)));
def(321, hon(-2, 'refusing a Samurai\u2019s challenge'), fight(foe('Silver Samurai', 10, 12), {winWounds:3, win:291}));
def(322, hon(1, 'ridding the land of Lord Tsietsin'), gold(100), fn('newArmor', {n:'Tsietsin\u2019s Light Armor'}), fn('tsunewara'), to(122));
def(323, st(-5, 'the hidden spikes'), to(311));
def(324, end('dead', 'You swear yourself to Ikiru, and he bids you die.'));
def(325, luck(367, 373));
def(326, ch('Lord Tsietsin\u2019s castle lies ahead.', ['Carry on down the road', 362], ['Visit Lord Tsietsin and ask for his help', 376]));
def(327, sk(-1, 'the puppet dragon\u2019s curse'), to(371));
def(328, to(246));
def(329, ch('A suit of lacquered armor lies on the chalcedony flowers.', ['Take the armor', 271], ['Leave straight away', 375]));
def(330, unflag('aEleanor'), note('The Mantis gobbles Eleanor up.'), iff('allies', ch('Who will you send against the Mantis now?', ['The Phoenix', 320, 'f:aPhoenix'], ['The Ki-Rin', 278, 'f:aKirin']), to(266)));
def(331, st(-3, 'the iron trap'), ch('You are caught fast in an iron trap.', ['Cry out to the charcoal-burners for help', 37], ['Lie low and wait', 65]));
def(332, end('dead', 'A guard spears you in the chest.'));
def(333, st(-2, 'the trident'), ch('The trident has broken one of your ribs.', ['Leave at once', 335], ['Drag out the trident and threaten the Kappa with it', 361]));
def(334, to(358));
def(335, ch('The slate shelf trembles.', ['Crawl into the low cave under the overhang', 205], ['Lie prone where you are', 103]));
def(336, fight(foe('Tsietsin\u2019s Bodyguard', 9, 8), {win:354, note:'Moichi engages the other bodyguard.'}));
def(337, fight(foe('Groundhog', 8, 22), {skMod:-1, win:355, note:'Balanced on its back: \u22121 to your Skill for this battle.'}));
def(338, luck(386, 306));
def(339, end('dead', 'Lost in the mist and the rain, you drown in the Spider Fens.'));
def(340, flag('aKirin'), note('The Ki-Rin will fight beside you at the Place of Battle.'), to(8));
def(341, fight(foe('Silver Samurai', 10, 12), {winWounds:3, win:291}));
def(342, end('dead', 'Trapped in the weapons room, you are cut down in the corridor.'));
def(343, item('Silk Screens'), to(371));
def(344, fight(foe('Guard', 7, 9), {win:88}));
def(345, lk(1, 'surviving the Village of the Undead'), to(397));
def(346, to(364));
def(347, ch('The charcoal-burners beg for mercy.', ['Tell the oldest to lead on', 179], ['Demand that they swear an oath of allegiance to the Shogun', 163]));
def(348, flag('aPhoenix'), note('The Phoenix will aid you at the Place of Battle.'), to(8));
def(349, end('dead', 'The demon turns you to stone.'));
def(350, hon(1, 'your brave decision'), ch('Soldiers line the castle walls.', ['Walk boldly up to the entrance and bluff your way in', 374], ['Skirt the walls and look for a place to climb', 388]));
def(351, to(179));
def(352, to(8));
def(353, end('dead', 'You drown before you can free yourself from your armor.'));
def(354, st(-3, 'Tsietsin\u2019s thrown dagger'), to(366));
def(355, fn('newArmor', {n:'Armor of the Legion of the Seventh Seal'}), to(295));
def(356, fn('reclaim'), lk(1, 'reclaiming your swords'), to(132));
def(357, to(395));
def(358, fight([foe('First Skeleton', 6, 7), foe('Second Skeleton', 7, 6), foe('Third Skeleton', 7, 7)], {mode:'all', win:[fight([foe('Fourth Skeleton', 7, 6), foe('Fifth Skeleton', 6, 7), foe('Sixth Skeleton', 8, 9)], {mode:'all', win:368})], note:'Three at a time; then the next three.'}));
def(359, ch('A puppet dragon has bathed your eyes in orange smoke.', ['Throw down the chest and leave', 327], ['Look at what lies beneath the puppet', 303]));
def(360, st(-2, 'the Phoenix\u2019s flames'), ch('The Phoenix circles you.', ['Fight the Phoenix', 372], ['Run back through the door', 390]));
def(361, item('Phoenix Ruby'), to(335));
def(362, luck(386, 396));
def(363, st(-3, 'acid'), fight(foe('Forsaken One', 7, 9), {skMod:-2, win:345, note:'In the pitch-black: \u22122 to your Skill.'}));
def(364, fight(foe('Gargantus', 9, 12), {postRound:'gargBolt', win:292, note:'Every third round he fires ruby bolts from his eyes.'}));
def(365, fight(foe('Fire-wielder', 10, 10), {rounds:5, after:377, win:389}));
def(366, hon(1, 'ridding the land of Lord Tsietsin'), gold(100), fn('newArmor', {n:'Tsietsin\u2019s Light Armor'}), fn('tsunewara'), to(378));
def(367, ch('The Kappa shrink back into the depths.', ['Leave now', 335], ['Speak to them', 361]));
def(368, fight(foe('Undead Samurai', 9, 3), {kept:'undead', win:[item('Ivory Horn'), to(211)]}));
def(369, ch('The scarlet pagoda looms out of the mist.', ['Cross the threshold', 299], ['Go back and brave the giant\u2019s causeway', 113]));
def(370, end('dead', 'Without your swords you are overwhelmed in the cell.'));
def(371, fn('heal', {n:3}), ch('Which way now?', ['Due north through the Longhills', 237], ['North-west towards the villages and dales of Kanshuro', 219]));
def(372, fight(foe('Phoenix', 9, 7), {onWound:'phoenix', win:36, note:'Its flames: each time it hits you, roll one die and subtract 1 for the Stamina you lose.'}));
def(373, iff('!f:noArmor', to(333), to(39)));
def(374, fn('captured'), hon(-1, 'the loss of your swords'), to(316));
def(375, fight(foe('Groundhog', 8, 22), {win:305}));
def(376, fn('captured'), hon(-1, 'the loss of your swords'), to(316));
def(377, luck(7, 23));
def(378, unflag('moichi'), note('The Mukade bites Moichi.'), fn('mukade', {win:384}));
def(379, ch('The silver Samurai challenges you to single combat.', ['Accept', 341], ['Decline', 321]));
def(380, ch('You have a guard\u2019s sword.', ['Run left', 392], ['Run right', 342]));
def(381, to(227));
def(382, unflag('aKirin'), note('Gargantus\u2019s ruby bolts kill the Ki-Rin.'), iff('f:aEleanor', to(22), iff('f:aGolden', to(198), to(364))));
def(383, ch('A secret cupboard holds a black chest: \u2018Beware the breath of the dragon.\u2019', ['Open the chest', 359], ['Just take the silk screens and leave', 343]));
def(384, gold(15), fn('mukadeLoot'));
def(385, iff('f:karu', ch('It is a Groundhog.', ['Leap clear (Karumijutsu)', 197], ['Fight it', 337]), to(337)));
def(386, to(112));
def(387, to(113));
def(388, ch('The walls are dressed stone with no footholds.', ['Leap for the battlements (Karumijutsu)', 284, 'f:karu'], ['Approach the gate and bluff your way in', 374], ['Abandon the attempt and press on', 338], ['Wait near the entrance for a chance', 398]));
def(389, hon(1, 'defending the honor of your lord'), to(195));
def(390, to(8));
def(391, prov(2), item('Black Elk Antler'), to(381));
def(392, fn('oneSword'), ch('The guards are catching up at a stairwell.', ['Go up', 18], ['Go down', 4]));
def(393, ch('The Kappa glare at you from below the surface.', ['Leave at once', 335], ['Try to talk to them', 325]));
def(394, note('The Ki-Rin strips the Dai-Oni of its magic.'), fight(foe('Dai-Oni', 10, 10), {win:54}));
def(395, ch('Kappa converge on you.', ['Leap over their heads to safety (Karumijutsu)', 35, 'f:karu'], ['Stand your ground and fight', 13], ['Surrender', 3]));
def(396, fn('captured'), hon(-1, 'the loss of your swords'), to(316));
def(397, fn('heal', {n:4}), fight(foe('Black Elk', 9, 18), {win:391}));
def(398, ch('A hay cart trundles towards the castle.', ['Hide in the hay', 6], ['Abandon this and press on', 338], ['Try to bluff your way through the gates', 374]));
def(399, ch('Ginsei lies dead.', ['Investigate the hut', 383], ['Find a dry spot to sleep in the woods', 371]));
def(400, end('win', 'Ikiru is no more. Singing Death returns to Konichi, and an age of peace lies ahead for Hachiman.'));
const PG0 = 6, PGN = 131;
const PG = [12, 12, 12, 13, 13, 13, 13, 13, 14, 15, 15, 15, 16, 16, 16, 17, 17, 17, 18, 18, 18, 18, 19, 19, 20, 20, 20, 20, 21, 21, 22, 23, 23, 23, 24, 24, 25, 25, 25, 26, 26, 26, 26, 26, 27, 27, 27, 27, 27, 27, 28, 28, 29, 29, 30, 30, 30, 30, 31, 31, 31, 31, 31, 32, 32, 33, 33, 34, 34, 35, 35, 35, 36, 36, 36, 37, 38, 39, 39, 40, 40, 40, 41, 41, 42, 42, 42, 42, 42, 43, 43, 43, 43, 44, 44, 45, 45, 46, 46, 47, 47, 47, 47, 47, 48, 48, 48, 48, 48, 48, 49, 49, 50, 50, 50, 51, 51, 51, 51, 51, 52, 53, 53, 53, 53, 54, 54, 55, 55, 55, 55, 55, 56, 56, 56, 56, 57, 57, 58, 59, 59, 59, 59, 60, 60, 60, 60, 60, 61, 61, 62, 62, 62, 62, 63, 63, 63, 64, 64, 65, 65, 65, 65, 66, 66, 66, 66, 66, 67, 67, 67, 67, 68, 68, 68, 68, 68, 69, 69, 69, 69, 70, 70, 70, 70, 71, 71, 72, 72, 72, 72, 73, 73, 73, 73, 74, 74, 75, 75, 75, 75, 76, 76, 77, 77, 77, 77, 78, 78, 78, 78, 78, 79, 79, 79, 79, 79, 80, 80, 80, 81, 81, 82, 82, 82, 82, 82, 82, 83, 83, 83, 83, 84, 84, 84, 84, 84, 84, 86, 86, 86, 86, 87, 87, 87, 87, 87, 88, 88, 88, 89, 89, 90, 90, 90, 90, 90, 91, 91, 91, 91, 91, 91, 91, 92, 92, 92, 92, 92, 92, 93, 93, 93, 93, 93, 94, 94, 94, 95, 95, 95, 95, 95, 96, 96, 96, 97, 97, 97, 97, 98, 98, 98, 99, 99, 100, 100, 100, 100, 100, 101, 101, 101, 102, 102, 102, 102, 103, 103, 103, 103, 103, 103, 104, 104, 104, 104, 104, 105, 105, 105, 106, 106, 106, 107, 107, 107, 107, 107, 107, 107, 108, 108, 108, 108, 108, 108, 109, 109, 109, 110, 110, 110, 110, 110, 111, 111, 111, 111, 112, 112, 112, 112, 113, 113, 113, 114, 114, 115, 115, 116, 116, 116, 116, 117, 117, 117, 118, 118, 119, 119, 119, 120, 120, 120, 121, 121, 121, 122, 123, 123, 124, 124, 124, 124, 125, 125, 125, 126, 126, 126, 127, 127, 127, 127, 128, 128, 129, 129, 130, 130];
const PE = [12, 12, 13, 13, 13, 13, 13, 14, 15, 15, 15, 15, 16, 16, 16, 17, 17, 17, 18, 18, 18, 19, 19, 20, 20, 20, 20, 21, 21, 22, 23, 23, 23, 24, 24, 24, 25, 25, 25, 26, 26, 26, 26, 26, 27, 27, 27, 27, 27, 27, 28, 28, 29, 29, 30, 30, 30, 30, 31, 31, 31, 31, 32, 32, 33, 33, 34, 34, 35, 35, 35, 36, 36, 36, 37, 38, 39, 39, 40, 40, 40, 41, 41, 42, 42, 42, 42, 42, 42, 43, 43, 43, 43, 44, 45, 45, 46, 46, 47, 47, 47, 47, 47, 47, 48, 48, 48, 48, 48, 49, 49, 50, 50, 50, 50, 51, 51, 51, 51, 52, 53, 53, 53, 53, 54, 54, 54, 55, 55, 55, 55, 55, 56, 56, 56, 57, 57, 58, 59, 59, 59, 59, 60, 60, 60, 60, 60, 61, 61, 62, 62, 62, 62, 63, 63, 63, 64, 64, 65, 65, 65, 65, 66, 66, 66, 66, 66, 67, 67, 67, 67, 68, 68, 68, 68, 68, 69, 69, 69, 69, 70, 70, 70, 70, 71, 71, 72, 72, 72, 72, 72, 73, 73, 73, 74, 74, 74, 75, 75, 75, 76, 76, 77, 77, 77, 77, 77, 78, 78, 78, 78, 78, 79, 79, 79, 79, 79, 80, 80, 81, 81, 81, 82, 82, 82, 82, 82, 82, 83, 83, 83, 84, 84, 84, 84, 84, 84, 86, 86, 86, 86, 86, 87, 87, 87, 87, 87, 88, 88, 89, 89, 89, 90, 90, 90, 90, 90, 91, 91, 91, 91, 91, 91, 92, 92, 92, 92, 92, 92, 93, 93, 93, 93, 93, 94, 94, 94, 94, 95, 95, 95, 95, 95, 96, 96, 96, 97, 97, 97, 98, 98, 98, 99, 99, 99, 100, 100, 100, 100, 101, 101, 101, 101, 102, 102, 102, 102, 103, 103, 103, 103, 103, 104, 104, 104, 104, 104, 105, 105, 105, 105, 106, 106, 106, 107, 107, 107, 107, 107, 107, 108, 108, 108, 108, 108, 108, 109, 109, 109, 109, 110, 110, 110, 110, 110, 111, 111, 111, 111, 112, 112, 112, 113, 113, 113, 114, 114, 115, 115, 116, 116, 116, 116, 117, 117, 117, 118, 118, 119, 119, 119, 120, 120, 120, 120, 121, 121, 122, 123, 123, 123, 124, 124, 124, 125, 125, 125, 126, 126, 126, 126, 127, 127, 127, 127, 128, 129, 129, 129, 130, 130];

const KAT = {n:'Katana', atk:0, dmg:2, sword:true, edge:true};
const WAK = {n:'Wakizashi', atk:-1, dmg:2, sword:true, edge:true};
const hasI = (c, n) => inv(c).includes(n);
const ARROWS = {W:['willow-leaf', 2], B:['bowel-raker', 3], A:['armor-piercer', 2], H:['humming-bulb', 1]};
const arrowsLeft = c => { const F = F0(c); return ['W', 'B', 'A', 'H'].map(k => num(F['a' + k])).reduce((a, b) => a + b, 0); };
const canShoot = c => !!F0(c).kyu && hasI(c, I.bow);
const ALLIES = ['aTatsu', 'aKirin', 'aEleanor', 'aGolden', 'aPhoenix', 'aTiger'];
const RULINGS = [
  {k:'nito', q:'Ni-to-Kenjutsu: what is the second attack?', why:'The book says a roll of 9 or more lets you make another attack before your enemy can fight back.', a:'Roll again against the Attack Strength your enemy rolled this round; only you can wound', b:'The second attack hits without a roll'},
  {k:'armor', q:'Superior armor: how long does its +1 Skill last?', why:'The book says you may add 1 to your Skill while wearing it.', a:'For the rest of the adventure (you keep wearing it; Initial Skill rises by 1 once)', b:'Your current Skill only, as an ordinary bonus'}
];
const DOORS = [[30, 'The Pinnacle of Ultimate Height'], [68, 'The Elder Plains'], [66, 'The Mountain of Ineffable Holiness'], [78, 'The Endless Sands of Akhon'], [98, 'The Swamps of Primordial Mire'], [110, 'The Eternal Tower'], [126, 'The Enchanted Wood']];
const fnx = {
  hon(c, s, h){ const F = F0(c); F.hon = num(F.hon) + s.n; h.say(c, `Honor ${s.n > 0 ? '+' : ''}${s.n}${s.why ? ' for ' + s.why : ''}: now ${F.hon}.`); return F.hon <= 0 ? [to(99)] : []; },
  quiver(c, s, h){ const F = F0(c); F.aW = 3; F.aB = 3; F.aA = 3; F.aH = 3; return []; },
  riddle(c, s, h){ return [{t:'num', q:`${s.q}: take each letter of your answer as its number in the alphabet (a = 1 to z = 26), add them up and enter the total`, min:1, max:400, k:s.k, btn:'Turn to it', simAns:s.ok}, fn('riddle2', {k:s.k, ok:s.ok})]; },
  riddle2(c, s, h){ return num(F0(c)[s.k]) === s.ok ? [to(s.ok)] : [note('That paragraph would not make sense.'), to(26)]; },
  loseKatana(c, s, h){ const F = F0(c); F.noKat = 1; c.sorW = Object.assign({}, WAK); h.say(c, 'You give up your katana and fight with your wakizashi: \u22121 Attack Strength until you find another katana.'); return []; },
  hub(c, s, h){ const F = F0(c); const o = DOORS.filter(([n]) => !F['d' + n]).map(([n, t]) => [t, [flag('d' + n), to(n)]]); o.push(['The Place of Battle', [to(138)]]); return [ch('Eight doors surround you in the Hub. Which will you go through?', ...o)]; },
  captured(c, s, h){ const F = F0(c); c.sorW = null; c.sorWs = []; if(hasI(c, I.bow)){ c.inv = inv(c).filter(x => x !== I.bow); F.bowTaken = 1; } F.unarmed = 1; h.say(c, 'They take your swords' + (F.bowTaken ? ' and your bow.' : '.')); return []; },
  reclaim(c, s, h){ const F = F0(c); c.sorW = Object.assign({}, F.noKat ? WAK : KAT); c.sorWs = []; delete F.unarmed; delete F.noWak; if(F.bowTaken){ c.inv = inv(c).concat([I.bow]); delete F.bowTaken; } if(F.kyu){ F.aW = 3; F.aB = 3; F.aA = 3; F.aH = 3; h.say(c, 'You fill your quiver again: three of each kind of arrow.'); } return []; },
  oneSword(c, s, h){ const F = F0(c); c.sorW = Object.assign({}, KAT); delete F.unarmed; F.noWak = 1; h.say(c, 'You have one sword: no Ni-to-Kenjutsu until you find a shortsword, and no Kyujutsu until you have a bow again.'); return []; },
  arrowUse(c, s, h){ const F = F0(c); F['a' + s.k] = Math.max(0, num(F['a' + s.k]) - (s.n || 1)); return []; },
  arrowAny(c, s, h){ const F = F0(c); let n = s.n || 1; for(const k of ['W', 'A', 'B', 'H']) while(n > 0 && num(F['a' + k]) > 0){ F['a' + k]--; n--; } return []; },
  arrowLose(c, s, h){ const F = F0(c); for(const k of ['W', 'A', 'B', 'H']) if(s[k]) F['a' + k] = Math.max(0, num(F['a' + k]) - s[k]); return []; },
  shootAny(c, s, h){ const F = F0(c); const o = ['W', 'B', 'A', 'H'].filter(k => num(F['a' + k]) > 0).map(k => [`A ${ARROWS[k][0]} arrow (${num(F['a' + k])} left)`, [fn('arrowUse', {k, n:1}), flag('lastArrow', k), SK(s.hit, s.miss, s.q, 1)]]);
    return o.length ? [ch('Which arrow will you fire?', ...o)] : [note('You have no arrows left.')].concat(s.miss); },
  which207(c, s, h){ return F0(c).lastArrow === 'B' ? [to(239)] : [to(223)]; },
  volley(c, s, h){ const out = []; F0(c).pre = 0;
    for(let i = 0; i < s.n; i++) out.push(fn('shot', {k:s.k, i:i + 1, n:s.n, foe:s.foe}));
    return out.concat(s.then || []); },
  shot(c, s, h){ const F = F0(c); if(!canShoot(c) || !arrowsLeft(c)) return [];
    const kinds = s.k ? [s.k] : ['W', 'B', 'A', 'H']; const ok = kinds.filter(k => num(F['a' + k]) > 0); if(!ok.length) return [];
    const go = k => [fn('arrowUse', {k, n:1}), {t:'dice', d:'2d6', k:'shotR', q:`Arrow ${s.i} of ${s.n} at the ${s.foe}: less than your Skill hits`}, fn('shotRes', {k, foe:s.foe})];
    return ok.length === 1 ? go(ok[0]) : [ch(`Arrow ${s.i} of ${s.n}: which kind?`, ...ok.map(k => [`A ${ARROWS[k][0]} arrow (${ARROWS[k][1]} Stamina, ${num(F['a' + k])} left)`, go(k)]))]; },
  shotRes(c, s, h){ const F = F0(c); if(num(F.shotR) < num(c.sk)){ F.pre = num(F.pre) + ARROWS[s.k][1]; h.say(c, `A hit: the ${s.foe} loses ${ARROWS[s.k][1]} Stamina.`); } else h.say(c, 'The arrow misses.'); return []; },
  mukade(c, s, h){ const win = s.win || 62; const fightIt = [fight(foe('Mukade', 7, 20), {pre:true, win})];
    if(canShoot(c) && arrowsLeft(c)) return [ch('The Mukade ripples towards you.', ['Fire two arrows before it reaches you', [fn('volley', {n:2, foe:'Mukade'})].concat(fightIt)], ['Draw your sword', fightIt])];
    return fightIt; },
  mukadeLoot(c, s, h){ const F = F0(c); const o = [];
    if(!F.fanDone) o.push(['Pick up the war-fan and open it', [to(182)]]);
    if(!F.ichorDone) o.push(['Drink some of the liquid', [to(196)]]);
    if(!F.helmDone) o.push(['Put on the helmet', [to(210)]]);
    o.push(['Leave the cavern through the exit', [to(222)]]);
    return [ch('In the Mukade\u2019s treasure: a silver helmet, a bottle of greenish-black liquid and an iron war-fan.', ...o)]; },
  ichor(c, s, h){ const v = Math.min(num(c.stI), num(c.st) + 3); h.say(c, `The ichor heals you: Stamina ${v}.`); c.st = v; c.inv = inv(c).concat(['Bottle of Ichor (one drink: up to 5 Stamina)']); return []; },
  wieldBest(c, s, h){ const F = F0(c); c.sorW = Object.assign({}, F.noKat ? WAK : KAT); return []; },
  singingDeath(c, s, h){ c.lk = num(c.lk) + 2; c.sk = num(c.sk) + 2; c.st = num(c.st) + 4; c.inv = inv(c).concat(['Singing Death']); c.sorW = {n:'Singing Death', atk:0, dmg:2, sword:true, edge:true}; h.say(c, `Singing Death is in your hands: Luck ${c.lk}, Skill ${c.sk}, Stamina ${c.st}.`); return []; },
  restore74(c, s, h){ const o = []; if(num(c.sk) < num(c.skI)) o.push(['Restore 1 Skill point', [sk(1, 'the Dai-Oni\u2019s fading magic')]]); if(num(c.lk) < num(c.lkI)) o.push(['Restore 1 Luck point', [lk(1, 'the Dai-Oni\u2019s fading magic')]]); if(num(c.st) < num(c.stI)) o.push(['Restore 2 Stamina points', [fn('heal', {n:2})]]); return o.length ? [ch('The Dai-Oni\u2019s magic fades: restore one of these.', ...o)] : []; },
  back292(c, s, h){ return [to(292)]; },
  heal(c, s, h){ const v = Math.min(num(c.stI), num(c.st) + s.n); if(v > num(c.st)) h.say(c, `Stamina restored to ${v}.`); c.st = Math.max(num(c.st), v); return []; },
  r233(c, s, h){ return num(F0(c).r233) + 2 < num(c.sk) ? [to(171)] : [to(117)]; },
  newArmor(c, s, h){ const F = F0(c); delete F.noArmor; c.inv = inv(c).concat([s.n]); if(!F.armB){ F.armB = 1; if(h.rul(c, 'armor') !== 'b') c.skI = num(c.skI) + 1; c.sk = num(c.sk) + 1; h.say(c, `You put on the ${s.n}: Skill +1.`); } else h.say(c, `You put on the ${s.n}.`); return []; },
  tsunewara(c, s, h){ if(F0(c).kyu){ c.inv = inv(c).concat(['Tsunewara\u2019s White-feathered Arrow']); h.say(c, 'The arrow, fletched with white eagle feathers, was made by Tsunewara: it should dispel evil spirits.'); } return []; },
  lowFoe(c, st, f, h){ if(f.foes.some(x => x.st > 0 && x.st <= st.lowFoe)) return [to(st.lowFoeTo)]; },
  burners(c, st, f, h){ if(f.foes.some(x => x.st <= 0)) return f.lost === 0 ? [to(347)] : [to(365)]; },
  undead(c, st, f, h){ const x = f.foes[0]; if(x && x.st <= 5){ F0(c).k_undead = Math.max(1, x.st); return [to(32)]; } },
  gargBolt(c, st, f, r, h){ if(f.rnd % 3 !== 0 || f.foes[0].st <= 0) return; if(!r) return {label:'Gargantus fires ruby bolts from his eyes: roll one die (even, you dodge; odd, \u22124 Stamina)', n:1};
    if(r[0] % 2){ h.chg(c, 'st', -4, {why:'the ruby bolts'}); if(num(c.st) <= 0) return 'dead'; } else h.say(c, 'You dodge the ruby bolts.'); },
  daiOni(c, st, f, r, h){ if(!r) return {label:'The Dai-Oni\u2019s magic: roll one die', n:1}; F0(c).k_daioni = Math.max(1, f.foes[0].st); return {end:[to(r[0] <= 2 ? 90 : r[0] <= 4 ? 102 : 118)]}; },
  ikiruHit(c, st, f, r, h){ if(!r) return {label:'Test your Luck: Lucky, Singing Death strikes Ikiru with lightning', n:2}; const ok = r[0] + r[1] <= num(c.lk); c.lk = num(c.lk) - 1; if(ok) return {end:[to(235)]}; h.say(c, 'Unlucky: fight on.'); },
  ikiruDrain(c, st, f, r, h){ if(!r) return {label:'Ikiru\u2019s runesword surges: roll two dice (more than your Stamina and it drains you)', n:2}; if(r[0] + r[1] > num(c.st)){ F0(c).k_ikiru = Math.max(1, f.foes[0].st); return {end:[to(47)]}; } h.say(c, 'You resist the runesword.'); },
  ikiruLuck(c, st, f, r, h){ if(!r) return {label:'Test your Luck: Unlucky, and Ikiru\u2019s web of shadow takes you', n:2}; const ok = r[0] + r[1] <= num(c.lk); c.lk = num(c.lk) - 1; if(!ok) return {end:[to(109)]}; h.say(c, 'Lucky: fight on.'); },
  shadowHit(c, st, f, r, h){ if(!r) return {label:'Your blow: roll one die (even, 2 Stamina; odd, only 1)', n:1}; if(r[0] % 2){ const x = f.foes.find(y => y.id === f.last.id) || f.foes[0]; x.st += 1; h.say(c, 'Your blow passes partly through it: only 1 Stamina.'); } },
  phoenix(c, st, f, r, h){ if(!r) return {label:'The Phoenix\u2019s flames: roll one die and subtract 1', n:1}; const d = Math.max(0, r[0] - 1); c.st = num(c.st) + f.last.d - d; h.say(c, `The flames cost you ${d} Stamina: Stamina ${num(c.st)}.`); if(num(c.st) <= 0) return 'dead'; }
};
const fnDice = {};
def('start', note('You carry your katana (longsword), your wakizashi (shortsword), your battle armor, Provisions for ten meals (eat one at any time except in a battle for 4 Stamina) and the Seal of the Shogun. You begin with 3 Honor points; if your Honor ever falls to 0, you turn to 99.'), flag('hon', 3), {t:'wpn', w:KAT},
  ch('Choose your special skill', ['Kyujutsu (archery): a bow and twelve arrows', [flag('kyu'), item(I.bow), fn('quiver')]], ['Iaijutsu (fast draw): in the first round of every fight you hit without rolling, for 3 Stamina', [flag('iai')]],
    ['Karumijutsu (heroic leaping): the book tells you when you can use it', [flag('karu')]], ['Ni-to-Kenjutsu (two swords): an attack roll of 9 or more lets you strike again', [flag('nito')]]), to(1));
const book0 = {id:'ff:20', sys:'ff', title:'Sword of the Samurai', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice, rulings:RULINGS, eatAny:4, potion:false,
  kit:['Battle Armor', I.seal, I.wak], gold0:0,
  kitText:'You carry your katana and wakizashi, your battle armor, Provisions for ten meals and the Seal of the Shogun. There is no potion in this book.',
  startLine:'The Shogun sends you to bring back Singing Death.',
  noWeapon:c => -2, bareLabel:'bare hands <small>(\u22122 Attack Strength without your swords)</small>',
  test(c, t){ const F = F0(c);
    if(t === 'allies') return ALLIES.some(a => F[a]) || hasI(c, ROD);
  },
  use:{
    'Bottle of Ichor (one drink: up to 5 Stamina)':{fight:false, x:'You drink the last of the ichor', fn:(c, h) => { c.st = Math.min(num(c.stI), num(c.st) + 5); h.dropItem(c, 'Bottle of Ichor (one drink: up to 5 Stamina)'); }}
  },
  fightStart(c, st, f, h){ const F = F0(c);
    if(st.pre && num(F.pre)){ f.foes[0].st -= num(F.pre); h.say(c, `Your arrows have already cost the ${f.foes[0].n} ${F.pre} Stamina.`); F.pre = 0; }
    if(st.kept && F['k_' + st.kept] != null){ f.foes[0].st = F['k_' + st.kept]; delete F['k_' + st.kept]; } },
  firstRound(c, st, f){ return F0(c).iai && !st.noIai && !F0(c).unarmed ? {r:'win', why:'Iaijutsu: your fast draw hits for 3.'} : null; },
  fightActs(c, st, f){ const A = [], F = F0(c), L = f.last, x = f.foes.find(y => y.st > 0);
    if(F.nito && !F.noWak && !F.unarmed && f.yd && f.as && f.as.rnd === f.rnd && f.yd[0] + f.yd[1] >= 9 && f._nito !== f.rnd && x && !st.noNito){
      A.push({label:'Ni-to-Kenjutsu: strike again with your second sword', n:2, run:(c, f, r, h) => { f._nito = f.rnd; const t = f.foes.find(y => y.st > 0); if(!t) return; const ys = f.as.you - f.yd[0] - f.yd[1], fa = f.as.them[t.id] || 0;
        if(h.rul(c, 'nito') === 'b' || r[0] + r[1] + ys > fa){ t.st -= (st.dmg || 2); h.say(c, `Your second sword wounds ${t.n}: Stamina ${Math.max(0, t.st)}.`); } else h.say(c, `Your second blow is parried (${r[0] + r[1] + ys} to ${fa}).`); }}); }
    if(st.mantisLuck && L && !L.luck && L.t === 'hit') A.push({label:'Test your Luck on this blow (Lucky: 2 Stamina instead of 1)', n:2, run:(c, f, r, h) => { L.luck = true; const ok = r[0] + r[1] <= num(c.lk); c.lk = num(c.lk) - 1; const y = f.foes.find(z => z.id === L.id); if(ok){ y.st -= 1; h.say(c, 'Lucky: 2 Stamina.'); } else h.say(c, 'Unlucky: only 1.'); }});
    return A; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'foeDmg' && F.noArmor && !st.foeDmg && v === 2) v = 4;
    if(kind === 'foeDmg' && st.free2 && f && f.rnd <= 2) v = 0;
    if(kind === 'dmg' && st.parry2 && f && f.rnd <= 2) v = 0;
    if(kind === 'dmg' && f && f.rnd === 1 && F.iai && !st.noIai && !F.unarmed) v = 3;
    if(kind === 'foe' && st.karuDodge && F.karu) v -= 1;
    return v; },
  pdfPage:(s) => s==='start' ? PG0 : PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => s==='start' ? PG0 : PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [];
    r.push(['Honor', String(num(F.hon))]);
    const sk = F.kyu ? 'Kyujutsu' : F.iai ? 'Iaijutsu' : F.karu ? 'Karumijutsu' : F.nito ? 'Ni-to-Kenjutsu' : '';
    if(sk) r.push(['Special skill', sk]);
    if(F.kyu) r.push(['Arrows', `willow-leaf ${num(F.aW)}, bowel-raker ${num(F.aB)}, armor-piercer ${num(F.aA)}, humming-bulb ${num(F.aH)}`]);
    const al = [['aTatsu', 'the Tatsu'], ['aKirin', 'the Ki-Rin'], ['aEleanor', 'Eleanor'], ['aGolden', 'the Golden Company'], ['aPhoenix', 'the Phoenix'], ['aTiger', 'the Sabre-toothed Tiger']].filter(([k]) => F[k]).map(([, n]) => n);
    if(al.length) r.push(['Allies', al.join(', ')]);
    if(F.moichi) r.push(['With you', 'Moichi']);
    if(F.noArmor) r.push(['Armor', 'none: 4 Stamina per hit']);
    return r; }
};
window.BOOKS.ff20 = book0;
})();
