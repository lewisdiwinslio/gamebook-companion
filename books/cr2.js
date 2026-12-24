/* J. Butterfield, D. Honigmann and P. Parker, At the Court of King Minos (The Cretan Chronicles 2, 1985). Paragraphs 1 to 540.
   Game mechanics only: no text from the book is reproduced here; read each paragraph in your copy. Step types are run by crg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const hon = (n, why) => ({t:'hon', n, why}), sh = (n, why) => ({t:'sh', n, why});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const weapon = (n, m, p, o) => Object.assign({t:'weapon', n, m, p}, o||{}), armor = (n, m, p, k) => ({t:'armor', n, m, p, k});
const god = (g, v, o) => Object.assign({t:'god', g, v}, o||{}), patron = g => ({t:'patron', g});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const pat = (g, y, n) => iff('patron:' + g, y, n);
const roll = (q, n, rows, o) => Object.assign({t:'roll', q, n, tbl:(rows||[]).map(r => [r[0], r[1], A(r[2])])}, o||{});
const wound = (n, why, zeus) => ({t:'wound', n, why, zeus});
const strip = k => ({t:'strip', k});
/* a fight: foes [[name, Might, Protection, {human, wd}]...]; o: see crg.js */
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes:foes.map(([n, m, p, x]) => Object.assign({n, m, p}, x||{}))}, o||{});
  for(const k of ['win']) if(f[k]!=null) f[k] = A(f[k]); for(const k of ['retreat','surrender','atSW','atSW1','zeus','youSW']){ if(f[k] === false) delete f[k]; else if(f[k]!=null) f[k] = String(f[k]); } return f; };
const aid = (q, cost, y, n, o) => Object.assign({t:'aid', q, y:A(y), n:A(n)}, typeof cost === 'string' ? {dice:cost} : {cost}, o||{});
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const die = (x, zeus) => ({t:'die', x, zeus:zeus != null ? String(zeus) : undefined});
const nohint = (h, s, back, why) => fn('nohint', {h, s, back:String(back), why});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const hu = {human:true};
const endu = (n, why) => fn('endu', {n, why}), intel = (n, why) => fn('intel', {n, why});
const stash = () => fn('stashAll'), mBon = (n, k) => fn('mBon', {n, k});
const dir = (q, ...o) => ch(q || 'Which way?', ...o);
const lab = {};
def(1, to(38));
def(2, ch('The Cretan guards will take you.', ['Go with them', 271], ['Try to escape', 476]));
def(3, stash(), to(5));
def(4, die('Stabbed in the back.', 51));
def(5, flag('inLab'), iff('has:lamp', to(260), iff('has:torch', to(115), to(399))));
def(6, to(133));
def(7, ch('A lone guard sits at the pit.', ['Try to surprise him', 157], ['Try to fool him into leaving', 269]));
def(8, sh(2, 'neglecting the customs of your ancestors'), to(433));
def(9, fn('stripW'), to(181));
def(10, ch('Where now?', ['The temple, to see Opris and Noa', 520], ['Visit Lactris', 420], ['Polycrates in the gymnasium', 340], ['Your room, to wait', 240]));
def(11, to(379));
def(12, ch('Polycrates limps off.', ['Seek out Princess Ariadne', 462], ['Enlist the support of the guards', 62]));
def(13, to(214));
def(14, item('lamp'), note('Boloris\u2019 small self-lighting lamp, from Daedalus\u2019 workshop.'), endu(-10, 'your wounds'), mBon(-1, 'your wounded shoulders, until the end of this book'), to(213));
def(15, end('dead', 'You sink into the orange sleep of the labyrinth, and do not wake.'));
def(16, dir(null, ['South', 475], ['West', 220], ['East', 343], ['North', 219]));
def(17, ch('Only two guards at the pit.', ['Go to the gymnasium', 340], ['Return to your room', 240]));
def(18, fight([['Lembra the Amazon', 7, 13, hu]], {youWd:1, atSW1:146, zeus:54, note:'Her spear has wounded you already (Might 6, and the spear adds 1). You cannot retreat or surrender.'}));
def(19, ch('Dipthis has told his story.', ['Leave', 526], ['Question him further', 531]));
def(20, dir(null, ['North', 338], ['South', 225], ['West', 273]));
def(21, ch('Opris saw Ariadne at the harbor.', ['Go to the port', 280], ['Try to win Opris over to your cause', 435]));
def(22, ch('Opris will not back you.', ['Strike him', 484], ['Go', 116]));
def(23, ch('Two guards jump down; you cannot fight them both.', ['Surrender', 254], ['Flee back into the labyrinth', 488]));
def(24, item('torch'), ch('Another guard comes along the gallery.', ['Go back the way you came', 390], ['Attack him', 336], ['Bluff your way past', 445]));
def(25, ch('Minos tells you to wait here.', ['Refuse, and insist on going with him', 362], ['Follow him at a distance', 102], ['Wait', 82]));
def(26, dir(null, ['East', 230], ['South', 347]));
def(27, ch('A burly woman with a spear looks up.', ['Back out of the window', 527], ['Run for the door', 187], ['Fight', 392], ['Talk', 486]));
def(28, iff('f:thread', to(257), to(131)));
def(29, to(112));
def(30, dir(null, ['Left', 178], ['Right', 222], ['Straight ahead', 374], ['Down into the pit', 250]));
def(31, sh(2, 'dreaming of stealing the eye of the Grey Sisters'), to(501));
def(32, to(116));
def(33, to(244));
def(34, fight([['Polycrates', 7, 12, hu], ['First guard', 5, 10, hu], ['Second guard', 5, 10, hu]], {atSW:243, surrender:163, retreat:163, zeus:104, keepWd:true}));
def(35, stash(), note('You have no armor and no weapons.'), to(174));
def(36, unflag('inLab'), ch('You are out of the labyrinth, but not yet off Crete.', ['Make for the harbor', 116], ['Search for Ariadne', 216]));
def(37, to(371));
def(38, iff('carried', [note('You have played Bloodfeud of Altheus: this book carries on from it.'), to(467)],
  ch('You have not played the first book: choose your patron god or goddess.', ['Aphrodite, goddess of love', 348], ['Apollo, god of prophecy', 197], ['Ares, god of war', 521], ['Athena, goddess of wisdom', 459], ['Hera, queen of the gods', 404], ['Poseidon, god of the sea', 255])));
def(39, ch('A parchment lies on the ground: perhaps a map.', ['Pick it up', 335], ['West', 342], ['South', 385], ['East', 466]));
def(40, to(327));
def(41, ch('Lactris works at his figurine.', ['Stay', 203], ['Leave for the gymnasium', 340], ['The temple', 17], ['Your room', 240]));
def(42, ch('A burly townsman with a serrated blade.', ['Strike out and catch him off guard', 124], ['Talk your way out', 235]));
def(43, nohint(0, 1, 23, 'hesitating at the labyrinth\u2019s exit'));
def(44, ch('You dangle by your fingertips outside the window.', ['Drop, and try for the ledge below', 506], ['Climb down the outside wall', 55]));
def(45, nohint(0, 1, 25, 'needing help to make up your mind'));
def(46, dir(null, ['North', 230], ['East', 384], ['South', 90]));
def(47, ch('Do you know the Amazon\u2019s name?', ['You do not know it', 486], ['\u2018Ariadne\u2019', 294], ['\u2018Cyron\u2019', 410], ['\u2018Eliduros\u2019', 451], ['\u2018Lembra\u2019', 221], ['\u2018Thaisia\u2019', 325]));
def(48, ch('Minos offers his daughter if you leave Crete.', ['Accept his offer', 25], ['Press your claim to the throne', 322], ['Keep your daughter and your kingdom', 148]));
def(49, fight([['Kremton', 5, 13, hu], ['Miktros', 4, 11, hu]], {atSW:461, rounds:[5, '167'], retreat:false, noZeus:true, endHit:4, note:'Each time you are hit, lose 4 Endurance. No surrender, no retreat; after five rounds the fight is broken up.'}));
def(50, to(240));
def(51, to(116));
def(52, dir(null, ['North', 259], ['East', 86], ['South', 430], ['West', 466]));
def(53, end('dead', 'The labyrinth collapses on top of you.'));
def(54, to(125));
def(55, to(506));
def(56, dir(null, ['North', 466], ['South', 198]));
def(57, nohint(0, 1, 37, 'evil thoughts'));
def(58, die('His sword ends at your neck.'));
def(59, to(244));
def(60, sh(3, 'killing a defenseless man'), iff('f:jailed', to(510), to(481)));
def(61, to(376));
def(62, to(4));
def(63, dir(null, ['North', 96], ['South', 331], ['West', 517]));
def(64, ch('One of Daedalus\u2019 torture machines is brought in.', ['Wait to be tortured', 304], ['Pray to Olympus for deliverance', 536]));
def(65, unflag('inLab'), to(116));
def(66, to(36));
def(67, flag('inLab'), flag('dark'), note('In the dark: \u22122 Might and \u22122 Protection in combat while you are in the labyrinth.'), dir(null, ['Left', 316], ['Right', 30]));
def(68, dir(null, ['West', 90], ['East', 220], ['South', 128]));
def(69, dir(null, ['South', 249], ['North', 276], ['East', 492]));
def(70, ch('Footsteps echo, then fade.', ['Examine the place', 94], ['Press on', 169]));
def(71, ch('\u2018You remember my nickname?\u2019', ['You remember it', 295, 'seen:6'], ['You do not', 341]));
def(72, pat('Apollo', 161, 471));
def(73, hon(-2, 'ringing the bell'), to(501));
def(74, unflag('inLab'), ch('You climb out of the pit into the quiet temple.', ['Search for Minos', 495], ['Search for Ariadne', 216], ['Leave Crete now', 116]));
def(75, die('Polycrates\u2019 sentence is carried out.'));
def(76, ch('Polycrates spins you round.', ['Tell him', 426], ['Invent a story', 450], ['Run for your room', 185]));
def(77, dir(null, ['North', 418], ['East', 300], ['South', 504]));
def(78, ch('The gong sounds and Minos rises.', ['Rise as well', 408], ['Remain seated', 330]));
def(79, ch('A rope ladder up, a stair down.', ['Go up', 412], ['Go down', 187]));
def(80, item('silver bull pin'), endu(2, 'bull-leaping practice'), hon(1, 'learning to leap bulls'), to(337));
def(81, pat('Aphrodite', 407, 21));
def(82, to(488));
def(83, die('The Amazon\u2019s broken spear. Even Zeus will not save you.'));
def(84, ch('Andra bears down on you.', ['Stay and talk to Andra', 519], ['See to other business', 10]));
def(85, ch('Very little stands between you and the throne of Crete.', ['Leave Crete in peace', 116], ['Return to Minos and challenge him', 491]));
def(86, dir(null, ['South', 338], ['West', 52], ['North', 222]));
def(87, iff('god:Poseidon=D', to(145), to(465)));
def(88, ch('Minos knows the way out; you do not.', ['Fight on and kill him', 308], ['Bargain with him', 48]));
def(89, die('The rocks crush you. Zeus cannot save you in the labyrinth.'));
def(90, ch('A ring carved like a bull\u2019s head, set with a sapphire.', ['Pick it up', 432], ['North', 46], ['East', 68], ['South', 281], ['West', 347]));
def(91, sh(1, 'Lactris\u2019 death'), ch('\u2018Go to Polycrates.\u2019', ['Try to persuade Polycrates', 301], ['Do not', 457]));
def(92, to(125));
def(93, to(208));
def(94, fight([['Minos', 10, 16, hu]], {retreat:false, atSW1:88, youSW:369, noZeus:true, note:'Minos (Might 8) has a sword (Might 2). You cannot retreat.'}));
def(95, to(270));
def(96, dir(null, ['North', 411], ['South', 63], ['West', 136]));
def(97, ch('Kremton lies unconscious at your feet.', ['Kill him', 363], ['Let him live', 123]));
def(98, to(408));
def(99, item('ball of wool'), note('A large ball of thin wool wrapped round a bronze comb.'), to(272));
def(100, to(337));
def(101, to(64));
def(102, dir('Minos has vanished round a corner.', ['Left', 314], ['Right', 422]));
def(103, ch('The guard returns with a black iron rod.', ['Pray to your patron for help', 268], ['See what will happen', 75]));
def(104, fight([['Polycrates', 7, 12, hu], ['First guard', 5, 10, hu], ['Second guard', 5, 10, hu]], {atSW:243, surrender:163, retreat:163, carry:true, keepWd:true, note:'Zeus has healed you; the fight goes on.'}));
def(105, ch('A woman in red, and then she is gone.', ['Call out', 258], ['Turn right', 155], ['Turn left', 53], ['Assume you are seeing things', 15]));
def(106, dir(null, ['East', 122], ['South', 436], ['North', 402]));
def(107, to(372));
def(108, fn('sheet', {hon:20, sh:7, endu:30, weap:[['axe', 5, -3]], arm:[['breastplate', 0, 2]], gods:{Hera:'D', Furies:'D', Athena:'F'}, patron:'Apollo'}),
  note('As a client of Apollo you may ignore any Honor or Shame penalties for hints.'),
  roll('Roll a die: on a 6 the letters are lost', 1, [[6, 6, 446], [1, 5, 226]]));
def(109, to(427));
def(110, ch('An opening to the right; the passage goes on ahead.', ['Right', 479], ['Straight on', 360]));
def(111, ch('Handholds climb the south wall into blackness.', ['Banish fear and climb', 219], ['Retrace your steps', 342]));
def(112, ch('\u2018Talk to him. Do what you want.\u2019', ['Plead with Polycrates for Dipthis and Crabia', 61], ['Return to your room', 277]));
def(113, to(213));
def(114, iff('patron:Apollo|patron:Aphrodite', to(29), to(332)));
def(115, fn('torch'), note('Your torch is lit: it lasts for 40 paragraphs (the Labyrinth Track), then it goes out and you fight at \u22122 Might and \u22122 Protection.'), to(406));
def(116, to(473));
def(117, ch('Dipthis prefers his dragons to children.', ['Depart in disgust', 526], ['Stay and listen', 19]));
def(118, to(320));
def(119, item('arm of a statue'), dir(null, ['North', 68], ['East', 276], ['West', 281], ['South', 319]));
def(120, iff('has:arrow', to(533), nohint(0, 2, 337, 'a hint that was not there')));
def(121, to(364));
def(122, dir(null, ['West', 106], ['North', 273], ['East', 225], ['South', 179]));
def(123, to(485));
def(124, weapon('knife', 0, 0), note('The knife adds nothing to your Might.'),
  fight([['First townsman', 9, 12, hu], ['Second townsman', 9, 12, hu]], {win:[to(358)], dieTo:'58', retreat:204, retreatNoSh:true, surrender:444, note:'Each is Might 7 with a shortsword (Might 2).'}));
def(125, to(403));
def(126, nohint(0, 1, 106, 'dread of a dead monster'));
def(127, ch('He draws a shortsword; you are unarmed.', ['Apologize', 190], ['Fight him weaponless', 242]));
def(128, iff('has:arm of a statue', to(396), to(352)));
def(129, endu(-10, 'a long night'), to(100));
def(130, to(251));
def(131, to(417));
def(132, dir(null, ['North', 300], ['West', 504]));
def(133, to(311));
def(134, to(341));
def(135, ch('Footsteps come up the stairs behind you.', ['Open the door', 156], ['Return to your room', 76]));

def(136, dir(null, ['West', 501], ['South', 517], ['East', 96], ['North', 288]));
def(137, endu(10, 'boxing with Polycrates'), to(109));
def(138, sh(2, 'Andra\u2019s death'), to(171));
def(139, fight([['the innkeeper', 9, 12, hu]], {win:[to(327)], dieTo:'205', retreat:40, note:'He is Might 7 with a club (Might 2). You may not surrender.'}));
def(140, endu(-5, 'the poisoned wound'), to(171));
def(141, to(199));
def(142, to(469));
def(143, fight([['Minos', 11, 16, hu]], {win:[to(443)], carry:true, retreat:false, note:'Zeus has raised you, Healthy. Minos (Might 8) swings his axe (Might 3); he will not surrender, nor accept yours.'}));
def(144, dir(null, ['North', 522], ['South', 328]));
def(145, die('Poseidon never forgives.'));
def(146, hon(3, 'besting Lembra'), ch('Ariadne threatens to call thirty guards.', ['Leave and return to your room', 403], ['Strike the blow', 83]));
def(147, to(160));
def(148, ch('You suspect that Minos is lost.', ['Challenge him to admit it', 182], ['Keep quiet and follow him', 65]));
def(149, ch('A bracelet clasping a lock of hair.', ['Take the bracelet', 176], ['Leave it and go back south', 448]));
def(150, to(72));
def(151, iff('has:silver bull pin', to(265), to(113)));
def(152, to(213));
def(153, to(79));
def(154, dir(null, ['North', 300], ['West', 504]));
def(155, to(356));
def(156, die('The arrows from the frogs\u2019 mouths.', 213));
def(157, fn('freeHits', {n:2}), to(214));
def(158, to(130));
def(159, to(327));
def(160, ch('\u2018What are you doing here?\u2019', ['Give Minos the letters', 339, 'has:documents for Minos'], ['Explain instead', 253], ['Mention Eliduros', 431], ['Say you have lost the letters', 59]));
def(161, to(109));
def(162, sh(1, 'retreating'), dir('The Minotaur comes! Go swiftly:', ['North', 470], ['South', 136], ['East', 411], ['West', 186]));
def(163, to(284));
def(164, to(284));
def(165, dir(null, ['North', 279], ['West', 331]));
def(166, fight([['the guard', 7, 12, {human:true, wd:1}]], {atSW1:350, retreat:false, zeus:92, note:'Taken by surprise, he is already Wounded. Might 5 with a sword (Might 2). No retreat, no surrender.'}));
def(167, to(240));
def(168, hon(1, 'trusting the thread'), to(501));
def(169, ch('The roof crumbles at a T-junction.', ['Dash left', 131], ['Dash right', 537]));
def(170, item('ball of wool'), to(72));
def(171, ch('Night falls.', ['Sleep, to be ready for the morning', 213], ['Explore the palace', 400]));
def(172, to(22));
def(173, note('She will not accept your surrender: you must fight on.'), fight([['the Amazon woman', 7, 12, hu]], {first:'foe', carry:true, retreat:false, noZeus:true, win:[to(202)]}));
def(174, to(355));
def(175, hon(3, 'Ares\u2019 approval'), to(35));
def(176, fight([['the Minotaur', 15, 22, {divine:true}]], {first:'foe', atSW1:380, surrender:209, retreat:361, zeus:505, keepMe:true, dark:true, note:'Because you hesitated, it strikes first. (*) It is a divine creature.'}));
def(177, item('torch'), to(5));
def(178, dir(null, ['Left', 456], ['Right', 528]));
def(179, dir(null, ['North', 122], ['South', 366], ['East', 522], ['West', 436]));
def(180, to(71));
def(181, sh(2, 'being thrown out by the Amazon'), to(403));
def(182, ch('Minos leaves you alone in the maze.', ['Follow him at a distance', 102], ['Find your own way out', 488]));
def(183, sh(3, 'cowardice'), to(501));
def(184, ch('The path forks.', ['Left, toward Knossos', 194], ['Right', 285], ['Leave the path', 223]));
def(185, die('A spear strikes you down.', 213));
def(186, dir(null, ['East', 288], ['South', 501], ['West', 249]));
def(187, to(244));
def(188, flag('thread'), to(501));
def(189, to(247));
def(190, sh(3, 'being humiliated before the court'), to(244));
def(191, ch('Your patron hears you.', ['Have 2 Honor', [hon(2, 'your prayer'), to(213)]], ['Add 5 to your Endurance', [endu(5, 'your prayer'), to(213)]]));
def(192, ch('\u2018Leave Crete now.\u2019', ['Persuade him to support your claim', 22], ['Leave', 116]));
def(193, dir(null, ['East', 393], ['West', 230]));
def(194, to(282));
def(195, to(478));
def(196, to(278));
def(197, to(108));
def(198, dir(null, ['North', 56], ['East', 430], ['South', 402], ['West', 385]));
def(199, to(473));
def(200, fn('unstash'), hon(5, 'Demeter\u2019s favor'), to(5));
def(201, ch('Polycrates is tied up.', ['Seek the support of the court', 421], ['Look for Ariadne', 503]));
def(202, to(187));
def(203, ch('Psyche arrives and you leave.', ['The temple', 17], ['The gymnasium', 50], ['Your room', 240]));
def(204, sh(1, 'trying to run'), note('There is nowhere to retreat: the fight goes on.'), fight([['First townsman', 9, 12, hu], ['Second townsman', 9, 12, hu]], {win:[to(358)], dieTo:'58', surrender:444, carry:true, retreat:false}));
def(205, die('The innkeeper\u2019s club.', 327));
def(206, to(376));
def(207, ch('The festival of Demeter, and your fight with Kremton.', ['Go to the throne-room', 477], ['Wait where you are', 315]));
def(208, to(500));
def(209, die('The Minotaur gores you as you surrender.'));
def(210, hon(2, 'striking Lactris'), endu(-5, 'Miktros\u2019 elbow'), pat('Ares', 175, 35));
def(211, sh(1, 'being trussed up'), to(282));
def(212, drop('ring of Minos'), to(116));
def(213, to(207));
def(214, fight([['the guard', 8, 10, hu]], {atSW1:350, surrender:286, retreat:false, noZeus:true, note:'Might 6 with a sword (Might 2). You cannot retreat, and Zeus cannot save you here.'}));
def(215, to(478));
def(216, to(199));
def(217, to(131));
def(218, to(244));
def(219, dir(null, ['West', 384], ['South', 16], ['East', 385]));
def(220, dir(null, ['Through the doorway', 384], ['West', 68], ['East', 16], ['South', 276]));
def(221, to(373));
def(222, dir(null, ['West', 259], ['South', 86]));
def(223, to(211));
def(224, unflag('inLab'), to(199));
def(225, dir(null, ['North', 20], ['South', 522], ['West', 122]));
def(226, item('documents for Minos'), note('You still have the letters from your father to Minos.'), to(467));
def(227, ch('The guard settles by a pillar; Opris and Noa come in.', ['Stay behind the statue', 482], ['Step out and speak with them', 344]));
def(228, pat('Athena', hon(10, 'singing to Athena'), hon(3, 'singing to Athena')), to(3));
def(229, dir(null, ['Left', 488], ['Right', 66]));
def(230, dir(null, ['East', 263], ['West', 26], ['South', 46]));
def(231, end('dead', 'An arrow takes you in the back of the head.'));
def(232, ch('\u2018I could teach you, if you wanted.\u2019', ['Learn bull-leaping', 523], ['Decline', 367]));
def(233, ch('A scurrying slave.', ['Ask where Ariadne\u2019s rooms are', 142], ['Ask the way to the labyrinth', 345], ['Follow her to the slaves\u2019 quarters', 419]));
def(234, sh(1, 'cowardice'), dir('The Minotaur has heard you! Run:', ['North', 179], ['South', 279]));
def(235, ch('\u2018Will you betray me?\u2019', ['Return to Knossos and reveal the plot', 378], ['Keep it a secret', 507]));
def(236, ch('Two stone frogs guard an oak door.', ['Open the door', 156], ['Wait to see if anyone else opens it', 135]));
def(237, ch('You are very tired.', ['Keep on', 131], ['Slump down against a wall', 538]));
def(238, dir(null, ['West', 393], ['East', 342]));
def(239, to(171));
def(240, to(109));
def(241, to(373));
def(242, die('His sword slices into your neck; Zeus is deaf to your prayers.'));
def(243, fight([['Minos', 11, 16, hu]], {win:[to(443)], zeus:143, retreat:false, youWdPrev:true, note:'Minos (Might 8) swings a huge axe (Might 3). Your wounds from the first fight are not healed. No retreat; he will not accept your surrender, nor surrender himself.'}));
def(244, fn('jail'), to(463));
def(245, hon(-1, 'wasting time'), to(144));
def(246, fight([['Lembra the Amazon', 7, 13, hu]], {atSW1:146, zeus:54, retreat:181, surrender:9, noStrip:true, note:'Might 6 with a spear (Might 1).'}));
def(247, to(346));
def(248, iff('rul:rBrooch=a', drop('Antiope\u2019s jeweled brooch')), hon(1, 'the friendship of the Amazons'), to(270));
def(249, dir(null, ['East', 186], ['West', 319], ['North', 69]));
def(250, dir(null, ['Left', 528], ['Right', 428]));
def(251, sh(1, 'falling over in the dance'), ch('\u2018Let\u2019s go outside.\u2019', ['Go with Thaisia', 6], ['Stay at the dance', 449]));
def(252, to(518));
def(253, iff('has:documents for Minos', to(339), to(59)));
def(254, unflag('inLab'), to(101));
def(255, to(539));
def(256, to(14));
def(257, ch('The thread snakes into a pile of rocks.', ['Wait until the air clears', 274], ['Clear a way through the rocks', 365]));
def(258, to(401));
def(259, dir(null, ['West', 359], ['East', 222], ['South', 52]));
def(260, to(406));
def(261, to(381));
def(262, item('torch'), to(336));
def(263, ch('A carved object on a ledge.', ['Pick it up', 176], ['Leave it', 193]));
def(264, to(336));
def(265, endu(5, 'Crabia\u2019s training'), hon(2, 'Crabia\u2019s training'), drop('silver bull pin'), item('gold bull pin'), to(213));
def(266, to(116));
def(267, to(438));
def(268, end('dead', 'Your patron turns you into a plump kitten, and a cat you remain.'));
def(269, iff('patron:Apollo|patron:Aphrodite|honEven', to(351), to(13)));
def(270, to(513));

def(271, ch('\u2018I am Minos.\u2019', ['Present the letters now', 8, 'has:documents for Minos'], ['Wait', 433]));
def(272, to(195));
def(273, dir(null, ['North', 430], ['East', 20], ['South', 122], ['West', 306]));
def(274, ch('The rocks hide your thread.', ['Press on into the gloom', 494], ['Pull on the thread', 516]));
def(275, to(381));
def(276, dir(null, ['West', 220], ['North', 475], ['East', 69], ['South', 128]));
def(277, fn('conceal'), to(174));
def(278, ch('A narrow walkway at the foot of the walls.', ['Along the walkway', 405], ['Down through the trapdoor', 187], ['Climb for a window', 27]));
def(279, dir(null, ['North', 366], ['South', 165]));
def(280, to(199));
def(281, dir(null, ['North', 90], ['East', 128], ['South', 300], ['West', 418]));
def(282, fn('jail'), ch('Your first night in Crete, in prison.', ['Pray to your patron for aid', 33], ['Wait for developments', 244]));
def(283, to(247));
def(284, to(64));
def(285, to(211));
def(286, to(244));
def(287, to(41));
def(288, ch('A broken golden lyre on the floor.', ['Pick up the lyre', 162], ['North', 470], ['South', 136], ['East', 411], ['West', 186]));
def(289, ch('Polycrates\u2019 face says it all.', ['Try to run', 164], ['Fight', 34]));
def(290, ch('\u2018I can be succeeded by whoever I wish.\u2019', ['Go along with Minos\u2019 scheme', 93], ['Refuse to take part', 424]));
def(291, ch('A fiery pit, with room to either side.', ['Pass on beyond it', 154], ['Turn back for a better road', 183]));
def(292, item('ring of Minos'), to(474));
def(293, to(228));
def(294, to(392));
def(295, ch('Is Thaisia\u2019s nickname:', ['Eagle?', 134], ['Kingfisher?', 307], ['Magpie?', 391], ['Swallow?', 437], ['Swan?', 508]));
def(296, dir(null, ['North', 220], ['East', 475], ['South', 69], ['West', 128]));
def(297, to(180));
def(298, to(518));
def(299, to(356));
def(300, dir(null, ['East', 319], ['North', 281], ['West', 77], ['South', 132]));
def(301, to(376));
def(302, ch('You draw level with the gallery.', ['Onto the gallery and left', 24], ['Onto the gallery and right', 262], ['On up into the opening in the roof', 196]));
def(303, iff('god:Dionysus=F', to(129), to(429)));
def(304, end('dead', 'Daedalus\u2019 machine sets to work.'));
def(305, to(488));
def(306, ch('Theseus\u2019 skeleton, and the sword of Hera beside it.', ['Take the sword', 389], ['Trust to your own skill', 394]));
def(307, to(341));
def(308, weapon('Minos\u2019 sword', 2, 0), item('ring of Minos'), hon(6, 'killing Minos'), to(488));
def(309, nohint(0, 2, 289, 'telling Polycrates the truth'));
def(310, dir(null, ['North', 343], ['West', 475], ['South', 470]));
def(311, to(11));
def(312, to(160));
def(313, to(501));
def(314, to(74));
def(315, ch('\u2018Persuade him to let her go.\u2019', ['You will', 206], ['You will not', 382]));
def(316, dir(null, ['Left', 456], ['Right', 178]));
def(317, to(416));
def(318, ch('The earth shakes; you can run no further.', ['Slump down and rest', 538], ['Walk slowly on', 131]));
def(319, dir(null, ['West', 300], ['North', 128], ['East', 249]));
def(320, die('The poisoned blade.', 140));
def(321, to(187));
def(322, item('ring of Minos'), unflag('inLab'), to(440));
def(323, nohint(0, 1, 303, 'Cretan wine'));
def(324, end('dead', 'What is left of you is not worth the attention of Zeus.'));
def(325, to(392));
def(326, to(416));
def(327, to(507));
def(328, ch('An underground river and a pile of bones.', ['Search for a secret door', 245], ['Turn back', 144]));
def(329, ch('Opris\u2019 caique.', ['Go aboard with them', 87], ['Walk around the town', 388]));
def(330, sh(1, 'throwing the watermelon'), to(500));
def(331, dir(null, ['North', 63], ['East', 165]));
def(332, to(247));
def(333, ch('\u2018She speaks to no man.\u2019', ['Show the golden amulet', 18, 'has:golden amulet'], ['Depart', 490, '!has:golden amulet'], ['Refuse to leave', 246, '!has:golden amulet']));
def(334, roll('Roll one die: has Minos seen you?', 1, [[1, 3, 23], [4, 6, 292]]));
def(335, dir('The walls crack; forget the parchment and flee:', ['West', 342], ['East', 466], ['South', 385]));
def(336, fn('torchWeapon'), fight([['the guard', 7, 13, hu]], {atSW1:79, surrender:218, zeus:472, retreat:false, note:'Might 6 with a whip (Might 1), Protection 11 with a leather jerkin (2). Your armor has gone, but the torch is a weapon (Might 2).'}));
def(337, to(377));
def(338, dir(null, ['North', 86], ['South', 20], ['West', 430]));
def(339, to(37));
def(340, ch('Polycrates left a few moments ago.', ['Go back to your room', 240], ['Wait for him', 137]));
def(341, ch('One of the guards goes for the rod.', ['Try to escape', 44], ['Await your fate', 103]));
def(342, ch('A stairway leads into the gloom.', ['Down the stairway', 111], ['West', 238], ['North', 448], ['East', 39]));
def(343, ch('A shallow pool of water.', ['Drink', 460], ['Fill your waterskin', 496, 'has:waterskin'], ['East', 402], ['West', 16], ['South', 310]));
def(344, to(403));
def(345, ch('A guard returns to the pit; you hide behind a statue.', ['Attack him', 166], ['Stay hidden', 227], ['Leave', 370]));
def(346, sh(1, 'doing nothing'), to(91));
def(347, dir(null, ['East', 90], ['South', 418], ['North', 26]));
def(348, to(530));
def(349, sh(1, 'being herded into prison'), to(282));
def(350, stash(), weapon('the guard\u2019s sword', 2, 0), note('You have the sword (Might 2), and no other weapons or armor.'), to(67));
def(351, stash(), note('You have no weapons.'), to(67));
def(352, ch('The white arm of a statue.', ['Pick up the arm', 119], ['North', 68], ['East', 276], ['West', 281], ['South', 319]));
def(353, iff('has:golden amulet', to(18), iff('has:Antiope\u2019s jeweled brooch', to(248), to(333))));
def(354, item('ring of Minos'), to(440));
def(355, fn('boxStart'), {t:'box', win0:'97', winDead:'485'});
def(356, to(224));
def(357, die('Thrown from a high window.', 213));
def(358, hon(5, 'defeating the townsmen'), to(507));
def(359, dir(null, ['East', 259], ['South', 466], ['West', 448]));
def(360, dir(null, ['Right', 105], ['Left', 305]));
def(361, die('The Minotaur. Zeus will not aid you.'));
def(362, unflag('inLab'), ch('\u2018Take my daughter and leave me Crete.\u2019', ['Leave to find Ariadne', 216], ['Go back on your bargain and try to become king', 491]));
def(363, sh(3, 'killing a defenseless man of royal blood'), to(485));
def(364, to(199));
def(365, ch('The thread is free.', ['Follow it back now', 299], ['Rest to recover', 409]));
def(366, ch('A box in an alcove, its latch broken.', ['Pick up the box and open it', 234], ['North', 179], ['South', 279]));
def(367, ch('Crabia goes.', ['The dance', 158], ['Carry on to Dipthis', 117]));
def(368, to(213));
def(369, fight([['Minos', 10, 16, hu]], {atSW1:88, carry:true, youWdPrev:true, retreat:false, noZeus:true, keepMe:true, note:'No surrender: you must fight on, Seriously Wounded. Zeus cannot save you in the labyrinth.'}));
def(370, ch('Away from the temple.', ['Return to your room and rest', 125], ['Look for Ariadne', 469]));
def(371, ch('Back in your room.', ['The festival dance', 158], ['Talk to Dipthis', 489], ['Visit Opris and Lactris', 303], ['Stay in your room and sleep', 100], ['Find your way into the labyrinth and kill the Minotaur', 7]));
def(372, sh(2, 'serving the drunkard'), to(244));
def(373, to(433));
def(374, to(456));
def(375, hon(3, 'defeating the guards'), ch('The path forks.', ['Left, toward Knossos', 194], ['Right', 285], ['Branch out on your own', 223]));
def(376, to(277));
def(377, to(84));
def(378, to(468));
def(379, ch('\u2018Which would you prefer?\u2019', ['Visit Thaisia\u2019s mother', 441], ['Go sailing', 329]));
def(380, fight([['the Minotaur', 15, 22, {divine:true, wd:1}]], {win:[to(442)], surrender:209, retreat:361, zeus:505, youWdPrev:true, keepMe:true, dark:true, note:'It fights as if your last hit had not landed: it is only Wounded, and needs two more hits.'}));
def(381, ch('A commotion at the far end of the hall.', ['Investigate', 454], ['Sit still and see', 298], ['Slip out and look for the labyrinth', 7]));
def(382, sh(2, 'refusing to help Psyche'), to(277));
def(383, ch('Lactris looks frightened.', ['Attack him', 210], ['Do nothing', 283]));
def(384, dir(null, ['South', 220], ['North', 393], ['East', 219], ['West', 46]));
def(385, dir(null, ['West', 219], ['North', 39], ['East', 198]));
def(386, nohint(1, 0, 366, 'hesitating'));
def(387, hon(4, 'standing up for Psyche'), to(206));
def(388, ch('The quayside.', ['Into a tavern', 458], ['Into a storehouse', 42], ['Carry on along the shore', 507]));
def(389, weapon('sword of Hera', 5, 5, {div:8, wield:true}), note('The sword of Hera is divine work: against divine creatures, marked (*), it counts Might 8 and Protection 8.'),
  fight([['the Minotaur', 15, 22, {divine:true}]], {youWd:1, atSW1:380, surrender:209, retreat:361, zeus:505, keepMe:true, dark:true, note:'The blow to your head has already Wounded you.'}));
def(390, to(336));
def(391, to(341));
def(392, fight([['the Amazon woman', 7, 12, hu]], {first:'foe', surrender:173, atSW1:464, retreat:false, noZeus:true, note:'She has a dagger and the first attack. You may not retreat, and Zeus will not save you.'}));
def(393, dir(null, ['East', 238], ['South', 384], ['West', 263]));
def(394, hon(1, 'a last prayer to your patron'), fight([['the Minotaur', 15, 22, {divine:true}]], {atSW1:380, surrender:209, retreat:361, zeus:505, keepMe:true, dark:true}));
def(395, ch('Minos has given Thaisia a gold bracelet.', ['Confront Thaisia', 326], ['Ignore it', 297]));
def(396, dir(null, ['North', 68], ['East', 276], ['West', 281], ['South', 319]));
def(397, fn('sheet', {hon:25, sh:14, endu:40, weap:[['axe', 5, -3]], arm:[['shield', -1, 3], ['breastplate', 0, 2]], inv:['corn-ear brooch', 'onyx brooch'], gods:{Hera:'D', Poseidon:'F', Dionysus:'F', Apollo:'F'}, patron:'Ares'}),
  note('As a client of Ares you have +2 Might and +10 Endurance.'),
  roll('Roll a die: on a 6 the letters are lost', 1, [[6, 6, 446], [1, 5, 226]]));
def(398, die('You fall from the walkway.'));
def(399, flag('dark'), note('No light: \u22122 Might and \u22122 Protection in combat while you are in the labyrinth.'), to(406));
def(400, ch('The sleeping palace.', ['Explore the temple', 368], ['The top rooms of the palace', 236], ['Stay close to your own room', 152]));
def(401, to(224));
def(402, dir(null, ['North', 198], ['South', 106], ['West', 343]));
def(403, iff('patron:Apollo', to(480), iff('god:Dionysus=F', to(239), to(118))));
def(404, to(499));
def(405, ch('Guards advance along the walkway.', ['Rush into the attack', 398], ['Climb for a window', 27], ['Work your way back', 321]));

def(406, iff('has:ball of wool|has:map of the labyrinth|has:bell|has:eye of the Graeae', to(487), to(501)));
def(407, to(199));
def(408, to(500));
def(409, to(525));
def(410, to(392));
def(411, dir(null, ['North', 436], ['South', 96], ['West', 288]));
def(412, ch('The trapdoor opens onto a walkway.', ['Venture along it', 278], ['Go back inside', 187]));
def(413, ch('Back in the empty temple.', ['Find Ariadne and leave Crete', 216], ['Seek someone at court to help your claim', 421], ['Try to find Minos', 495]));
def(414, nohint(1, 0, 394, 'quaking so close to your quarry'));
def(415, ch('Polycrates is in your power.', ['Bind him', 201], ['Kill him', 60], ['Release him and order him out of Knossos', 12]));
def(416, to(109));
def(417, ch('The dust clears.', ['Turn left', 70], ['Press straight on', 512]));
def(418, dir(null, ['East', 281], ['South', 77], ['North', 347]));
def(419, to(403));
def(420, ch('Kremton and Miktros pin you to the wall.', ['Fight them both', 49], ['Talk your way out', 287]));
def(421, iff('f:jailed', to(510), to(172)));
def(422, to(488));
def(423, sh(1, 'trusting a useless map'), to(501));
def(424, to(78));
def(425, item('arrow'), ch('The guards advance.', ['Attack the guards', 398], ['Work your way back to the trapdoor', 321], ['Climb for a window', 27]));
def(426, to(213));
def(427, to(290));
def(428, to(456));
def(429, sh(1, 'drinking during the festival'), to(244));
def(430, dir(null, ['North', 52], ['East', 338], ['West', 198], ['South', 273]));
def(431, to(493));
def(432, sh(1, 'panic'), dir('You drop the ring. Go quickly:', ['North', 46], ['East', 68], ['West', 347], ['South', 281]));
def(433, to(515));
def(434, sh(1, 'your half-brother'), hon(3, 'unraveling the family tree'), to(394));
def(435, ch('Ariadne has fled in the confusion.', ['Keep talking to Opris', 22], ['Take his advice and leave Crete', 116]));
def(436, dir(null, ['North', 106], ['East', 179], ['West', 470], ['South', 411]));
def(437, to(125));
def(438, ch('\u2018Do something.\u2019', ['Do as Opris suggests', 387], ['Refuse', 457]));
def(439, intel(4, 'what you overheard'), to(403));
def(440, ch('\u2018Arrest this Athenian thief.\u2019', ['Fight the guards', 34], ['Go quietly', 502], ['Claim that Minos gave you the ring', 289]));
def(441, to(150));
def(442, fn('waterOff'), hon(15, 'killing the Minotaur'), to(452));
def(443, hon(5, 'killing Minos'), sh(3, 'killing the king'), ch('\u2018Secure your claim: wed Ariadne.\u2019', ['Take his advice and seek out Ariadne', 503], ['Refuse, and secure the throne alone', 415]));
def(444, to(58));
def(445, iff('patron:Apollo|patron:Aphrodite', [note('Your patron needs no Honor from you.'), to(153)],
  [fn('bluff')]));
def(446, note('The letters for Minos were lost on the journey.'), to(467));
def(447, nohint(0, 1, 427, 'wandering attention'));
def(448, dir(null, ['South', 342], ['North', 149], ['East', 359]));
def(449, ch('The dance is ending.', ['Visit Opris and Lactris', 303], ['Your room, to sleep', 100]));
def(450, sh(2, 'a feeble lie'), ch('Polycrates\u2019 fist in your stomach.', ['Stick to your story', 357], ['Tell the truth', 426]));
def(451, to(392));
def(452, pat('Poseidon', 28, 535));
def(453, nohint(1, 0, 515, 'standing and staring'));
def(454, ch('\u2018Bring me a goblet of wine.\u2019', ['Get him the wine', 107], ['Ignore him and sit down', 252], ['Tell him you are no servant', 312]));
def(455, to(212));
def(456, die('The Minotaur, on the black disc.'));
def(457, sh(1, 'doing nothing'), to(277));
def(458, ch('You have no Cretan money.', ['Leave', 507], ['Attack the innkeeper', 139]));
def(459, to(509));
def(460, mBon(-1, 'the foul water, until after your fight with the Minotaur'), flag('water'), dir(null, ['East', 402], ['West', 16], ['South', 310]));
def(461, hon(4, 'beating the two bullies'), to(41));
def(462, ch('A sudden commotion behind you.', ['Hurry on to Ariadne', 503], ['Investigate', 4]));
def(463, to(195));
def(464, note('She stands her ground and fights on.'), fight([['the Amazon woman', 7, 12, hu]], {carry:true, keepMe:true, win:[to(202)], surrender:173, retreat:false, noZeus:true}));
def(465, ch('Dipthis beckons from a doorway.', ['Ignore him', 297], ['Stop and speak to him', 395]));
def(466, dir(null, ['North', 359], ['East', 52], ['South', 56], ['West', 39]));
def(467, fn('rules2'), to(2));
def(468, die('A stone from the mob. Even Zeus will not revive you.'));
def(469, iff('f:jailed', to(95), to(333)));
def(470, dir(null, ['North', 310], ['East', 436], ['West', 492], ['South', 288]));
def(471, ch('Dipthis beckons from a doorway.', ['Speak to him', 395], ['Ignore him and carry on', 297]));
def(472, to(244));
def(473, to(540));
def(474, ch('The ladder is hauled up.', ['Try to climb out', 413], ['Back into the labyrinth to find another way', 488]));
def(475, dir(null, ['North', 16], ['East', 310], ['West', 276]));
def(476, fight([['First guard', 6, 13, hu], ['Second guard', 6, 13, hu]], {atSW:375, surrender:349, zeus:184, retreat:false}));
def(477, ch('Tension in the throne-room.', ['Ask Polycrates for training', 189], ['See what ails Psyche', 114], ['Patch up your quarrel with Kremton', 383]));
def(478, to(293));
def(479, ch('A choice of ways over the ruins.', ['Straight on', 89], ['Left', 229]));
def(480, sh(2, 'leaving Andra in the dance'), to(171));
def(481, ch('How will you press your claim to the throne?', ['Marry Ariadne after all', 141], ['Kill her, the last of the House of Minos', 81], ['Enlist prominent members of the court', 172]));
def(482, sh(1, 'spying on the ephors'), to(403));
def(483, ch('Do you have a message for Ariadne?', ['You have', 529], ['You have not', 195]));
def(484, sh(2, 'striking a friend'), to(216));
def(485, iff('god:Demeter=F', to(200), to(177)));
def(486, to(392));
def(487, iff('has:ball of wool', to(168), iff('has:map of the labyrinth', to(423), iff('has:bell', to(73), iff('has:eye of the Graeae', to(31), to(313))))));
def(488, ch('A pile of rocks bars your way.', ['Left', 534], ['Right', 110]));
def(489, ch('An old woman beckons.', ['Talk to her', 232], ['Carry on your way', 117]));
def(490, sh(1, 'invading Ariadne\u2019s privacy'), to(125));
def(491, sh(3, 'breaking your word'), to(354));
def(492, dir(null, ['East', 470], ['West', 69]));
def(493, fn('jail'), to(99));
def(494, ch('A woman in a red robe among the rubble.', ['Call out', 258], ['Turn right', 155], ['Turn left', 53], ['Assume you are seeing things', 15]));
def(495, ch('A sudden din.', ['Investigate the commotion', 4], ['Keep searching for Minos', 266]));
def(496, dir(null, ['West', 16], ['South', 310], ['East', 402]));
def(497, nohint(1, 0, 477, 'missing the excitement'));
def(498, to(293));
def(499, fn('sheet', {hon:22, sh:11, endu:30, weap:[['sword', 3, 0]], arm:[['breastplate', 0, 2]], inv:['Antiope\u2019s jeweled brooch'], gods:{Asclepius:'D', Poseidon:'D', Athena:'F', Dionysus:'F', Hephaestus:'D'}, patron:'Hera'}),
  fn('zeusExtra'), note('As a client of Hera you may pray to Zeus one extra time.'),
  roll('Roll a die: on a 6 the letters are lost', 1, [[6, 6, 446], [1, 5, 226]]));
def(500, ch('The room oppresses you.', ['Rest, to be fresh for the evening', 125], ['Investigate Minos\u2019 fortress while the palace sleeps', 233]));
def(501, dir(null, ['West', 291], ['East', 136], ['North', 186]));
def(502, to(101));
def(503, to(199));
def(504, dir(null, ['East', 132], ['North', 77]));
def(505, die('Zeus snaps your spine: \u2018Expect no aid from me.\u2019'));
def(506, die('You miss the ledge by inches.'));
def(507, to(471));
def(508, to(341));
def(509, fn('sheet', {hon:25, sh:10, endu:30, weap:[['sword', 3, 0]], arm:[['breastplate', 0, 2], ['shield', 0, 2]], inv:['corn-ear brooch'], gods:{Asclepius:'F', Demeter:'F', Hera:'F', Furies:'D'}, patron:'Athena'}),
  note('As a client of Athena you have +1 Protection, and pay no Honor (but do pay Shame) for hints that are not there.'),
  roll('Roll a die: on a 6 the letters are lost', 1, [[6, 6, 446], [1, 5, 226]]));
def(510, to(216));
def(511, ch('Minos will not give up his throne without a fight.', ['Back down and leave Crete with Ariadne', 216], ['Continue with your claim', 354]));
def(512, to(169));
def(513, item('ball of wool'), note('Tie the thread to a rock at the start of the labyrinth.'), to(403));
def(514, to(36));
def(515, ch('\u2018What are you doing here, my lord?\u2019', ['Tell her', 261], ['Try to end the conversation', 275]));
def(516, hon(-2, 'breaking the thread'), to(401));
def(517, dir(null, ['North', 136], ['East', 63]));
def(518, to(160));
def(519, to(109));
def(520, ch('Opris and Noa have gone to the harbor.', ['Visit Lactris', 420], ['Go to the gymnasium', 340]));
def(521, to(397));
def(522, dir(null, ['North', 225], ['South', 144], ['West', 179]));
def(523, flag('crabia'), note('At night you will meet a paragraph in italics: to go to Crabia, take 20 from its number instead of adding it.'), ch('Crabia will teach you at night.', ['The dance', 158], ['Visit Dipthis', 117]));
def(524, fn('hintPay', {h:1, s:1, why:'forgetting your task'}), dir(null, ['East', 132], ['North', 77]));
def(525, fight([['Minos', 10, 16, hu]], {mMod:-1, retreat:false, atSW1:88, youSW:369, noZeus:true, dark:true, note:'Minos (Might 8) has a sword (Might 2). Your hands ache: \u22121 to your Might in this fight. No retreat.'}));
def(526, ch('You leave Dipthis\u2019 room.', ['The dance', 158], ['Visit Opris and Lactris', 303], ['Return to your room', 100]));
def(527, ch('Guards on both sides.', ['Surrender', 187], ['Fight the guards', 398]));
def(528, to(456));
def(529, to(99));
def(530, fn('sheet', {hon:18, sh:8, endu:30, weap:[['sword', 3, 0]], arm:[['shield', 0, 2], ['breastplate', 0, 2]], inv:['golden amulet'], gods:{Hera:'D', Athena:'F', Hecate:'D'}, patron:'Aphrodite'}),
  note('Queen Antiope\u2019s amulet is the golden amulet of Hera.'),
  roll('Roll a die: on a 6 the letters are lost', 1, [[6, 6, 446], [1, 5, 226]]));
def(531, intel(4, 'Dipthis\u2019 account of the court'), to(526));
def(532, nohint(2, 0, 169, 'fear of the dark'));
def(533, intel(2, 'the new arrow'), to(337));
def(534, to(360));
def(535, god('Poseidon', 'D'), to(28));
def(536, end('dead', 'Zeus turns you into a tree.'));
def(537, ch('A crossroads.', ['Right', 488], ['Left', 217], ['Straight on', 318]));
def(538, to(401));
def(539, fn('sheet', {hon:24, sh:14, endu:30, weap:[['sword', 3, 0]], arm:[['wolfskin', 0, 1], ['helmet', 0, 2]], inv:['Antiope\u2019s jeweled brooch'], gods:{Hera:'D', Athena:'D'}, patron:'Poseidon'}),
  roll('Roll a die: on a 6 the letters are lost', 1, [[6, 6, 446], [1, 5, 226]]));
def(540, end('win', 'You sail from Crete a prince and a husband, Altheus the Avenger. The adventure goes on in The Return of the Wanderer.'));

/* ---------- the book's own procedures ---------- */
const PG = {"1": 11, "2": 11, "3": 12, "4": 12, "5": 12, "6": 12, "7": 13, "8": 13, "9": 13, "10": 13, "11": 13, "12": 13, "13": 13, "14": 14, "15": 15, "16": 15, "17": 15, "18": 15, "19": 15, "20": 16, "21": 16, "22": 16, "23": 17, "24": 17, "25": 17, "26": 17, "27": 18, "28": 18, "29": 18, "30": 18, "31": 19, "32": 19, "33": 19, "34": 19, "35": 19, "36": 19, "37": 19, "38": 20, "39": 20, "40": 20, "41": 20, "42": 21, "43": 21, "44": 21, "45": 22, "46": 22, "47": 22, "48": 22, "49": 22, "50": 23, "51": 23, "52": 23, "53": 23, "54": 23, "55": 24, "56": 24, "57": 24, "58": 24, "59": 24, "60": 24, "61": 25, "62": 25, "63": 25, "64": 26, "65": 26, "66": 26, "67": 26, "68": 27, "69": 27, "70": 27, "71": 27, "72": 28, "73": 28, "74": 28, "75": 28, "76": 28, "77": 28, "78": 28, "79": 28, "80": 29, "81": 30, "82": 30, "83": 30, "84": 30, "85": 30, "86": 30, "87": 31, "88": 31, "89": 32, "90": 32, "91": 32, "92": 32, "93": 32, "94": 33, "95": 33, "96": 34, "97": 34, "98": 34, "99": 34, "100": 34, "101": 34, "102": 34, "103": 35, "104": 35, "105": 35, "106": 35, "107": 35, "108": 35, "109": 36, "110": 36, "111": 36, "112": 37, "113": 37, "114": 37, "115": 37, "116": 37, "117": 38, "118": 39, "119": 39, "120": 39, "121": 39, "122": 39, "123": 40, "124": 40, "125": 40, "126": 41, "127": 41, "128": 41, "129": 41, "130": 42, "131": 43, "132": 43, "133": 43, "134": 43, "135": 43, "136": 43, "137": 43, "138": 43, "139": 44, "140": 44, "141": 44, "142": 45, "143": 45, "144": 45, "145": 45, "146": 45, "147": 46, "148": 46, "149": 46, "150": 47, "151": 47, "152": 47, "153": 47, "154": 48, "155": 48, "156": 48, "157": 48, "158": 48, "159": 48, "160": 48, "161": 49, "162": 49, "163": 50, "164": 50, "165": 50, "166": 50, "167": 51, "168": 51, "169": 51, "170": 51, "171": 51, "172": 52, "173": 52, "174": 52, "175": 53, "176": 53, "177": 53, "178": 53, "179": 53, "180": 54, "181": 55, "182": 55, "183": 55, "184": 55, "185": 55, "186": 56, "187": 56, "188": 56, "189": 57, "190": 57, "191": 57, "192": 57, "193": 57, "194": 57, "195": 57, "196": 57, "197": 58, "198": 58, "199": 58, "200": 59, "201": 59, "202": 59, "203": 60, "204": 60, "205": 60, "206": 60, "207": 60, "208": 61, "209": 61, "210": 61, "211": 62, "212": 62, "213": 62, "214": 62, "215": 62, "216": 62, "217": 63, "218": 63, "219": 63, "220": 63, "221": 63, "222": 63, "223": 63, "224": 64, "225": 64, "226": 64, "227": 64, "228": 65, "229": 65, "230": 65, "231": 66, "232": 66, "233": 66, "234": 66, "235": 66, "236": 67, "237": 67, "238": 67, "239": 68, "240": 68, "241": 68, "242": 68, "243": 68, "244": 68, "245": 68, "246": 68, "247": 69, "248": 69, "249": 69, "250": 70, "251": 70, "252": 70, "253": 70, "254": 70, "255": 71, "256": 71, "257": 71, "258": 71, "259": 72, "260": 72, "261": 73, "262": 73, "263": 73, "264": 73, "265": 73, "266": 74, "267": 74, "268": 74, "269": 74, "270": 75, "271": 76, "272": 76, "273": 76, "274": 76, "275": 76, "276": 76, "277": 77, "278": 77, "279": 77, "280": 77, "281": 77, "282": 78, "283": 78, "284": 78, "285": 79, "286": 79, "287": 79, "288": 79, "289": 79, "290": 79, "291": 79, "292": 80, "293": 80, "294": 80, "295": 81, "296": 81, "297": 81, "298": 81, "299": 81, "300": 81, "301": 81, "302": 82, "303": 82, "304": 82, "305": 82, "306": 83, "307": 83, "308": 83, "309": 84, "310": 84, "311": 84, "312": 84, "313": 84, "314": 84, "315": 85, "316": 85, "317": 85, "318": 85, "319": 85, "320": 86, "321": 86, "322": 86, "323": 86, "324": 87, "325": 87, "326": 87, "327": 87, "328": 87, "329": 87, "330": 88, "331": 88, "332": 88, "333": 89, "334": 89, "335": 89, "336": 89, "337": 89, "338": 90, "339": 90, "340": 90, "341": 90, "342": 90, "343": 91, "344": 91, "345": 92, "346": 92, "347": 92, "348": 92, "349": 93, "350": 93, "351": 93, "352": 93, "353": 93, "354": 93, "355": 94, "356": 94, "357": 95, "358": 95, "359": 95, "360": 95, "361": 95, "362": 95, "363": 95, "364": 95, "365": 96, "366": 96, "367": 96, "368": 96, "369": 97, "370": 97, "371": 97, "372": 97, "373": 97, "374": 97, "375": 98, "376": 98, "377": 98, "378": 98, "379": 98, "380": 98, "381": 99, "382": 99, "383": 100, "384": 100, "385": 100, "386": 100, "387": 100, "388": 101, "389": 102, "390": 102, "391": 102, "392": 102, "393": 102, "394": 103, "395": 104, "396": 104, "397": 104, "398": 104, "399": 104, "400": 105, "401": 105, "402": 105, "403": 105, "404": 106, "405": 106, "406": 106, "407": 107, "408": 107, "409": 108, "410": 108, "411": 108, "412": 108, "413": 108, "414": 109, "415": 109, "416": 109, "417": 109, "418": 109, "419": 110, "420": 111, "421": 111, "422": 111, "423": 111, "424": 111, "425": 111, "426": 111, "427": 111, "428": 111, "429": 112, "430": 112, "431": 112, "432": 113, "433": 113, "434": 113, "435": 113, "436": 114, "437": 114, "438": 114, "439": 114, "440": 115, "441": 115, "442": 116, "443": 116, "444": 116, "445": 117, "446": 117, "447": 117, "448": 117, "449": 117, "450": 117, "451": 117, "452": 118, "453": 118, "454": 119, "455": 119, "456": 119, "457": 119, "458": 119, "459": 120, "460": 120, "461": 120, "462": 120, "463": 121, "464": 121, "465": 121, "466": 122, "467": 122, "468": 122, "469": 122, "470": 122, "471": 122, "472": 122, "473": 123, "474": 123, "475": 123, "476": 123, "477": 124, "478": 124, "479": 124, "480": 124, "481": 124, "482": 125, "483": 125, "484": 125, "485": 125, "486": 126, "487": 126, "488": 126, "489": 126, "490": 126, "491": 126, "492": 126, "493": 126, "494": 127, "495": 127, "496": 127, "497": 127, "498": 127, "499": 128, "500": 128, "501": 128, "502": 128, "503": 128, "504": 129, "505": 129, "506": 129, "507": 129, "508": 129, "509": 130, "510": 130, "511": 130, "512": 130, "513": 131, "514": 131, "515": 131, "516": 131, "517": 131, "518": 132, "519": 133, "520": 133, "521": 133, "522": 134, "523": 134, "524": 134, "525": 134, "526": 134, "527": 134, "528": 134, "529": 134, "530": 135, "531": 135, "532": 136, "533": 136, "534": 136, "535": 136, "536": 136, "537": 136, "538": 136, "539": 136, "540": 137, "start": 3};
/* where the labyrinth ends: once you are out, the dark no longer counts against you */
const EXITS = ['36', '65', '74', '224', '254', '322', '362', '413', '199', '216'];
const BOX = {1:{att:'head', def:'body'}, 2:{att:'groin', def:'groin'}, 3:{att:'groin', def:'groin'}, 4:{att:'body', def:'head'}, 5:{att:'body', def:'head'}, 6:{att:'body', def:'head'}};
const DMG = {body:1, groin:2, head:3};
const rul = (c, k) => ((c.sf.rul || {})[k] || 'a');
const FN = {
  /* a hint that is not there: Athena spares the Honor (not the Shame), Apollo spares all */
  nohint(c, st, H){ const F = H.F(c), p = H.patron(c); let h = H.num(st.h), s = H.num(st.s);
    if(F.hintFrom){ if(F.noHintPen){ if(h || s) H.say(c, 'You pay no penalty for hints.'); h = 0; s = 0; }
      else if(p === 'Apollo' && !F.patronLost){ if(h || s) H.say(c, 'Apollo\u2019s gift: you pay no penalty for this hint.'); h = 0; s = 0; }
      else if(p === 'Athena' && !F.noAthena && !F.patronLost){ if(h) H.say(c, 'Athena spares you the Honor penalty.'); h = 0; } }
    delete F.hintFrom; if(h) H.setHon(c, -h, st.why || 'a hint that was not there'); if(s) H.setSh(c, s, st.why || 'a hint that was not there');
    return st.back == null ? [] : [{t:'goto', to:String(st.back)}]; },
  hintPay(c, st, H){ return FN.nohint(c, Object.assign({}, st, {back:null}), H); },
  /* Endurance and Intelligence: this book's two extra values */
  endu(c, st, H){ const b = H.num(c.endu); c.endu = b + H.num(st.n); H.say(c, `Endurance ${b} \u2192 ${c.endu}${st.why ? ' \u00b7 ' + st.why : ''}.`); },
  intel(c, st, H){ const b = H.num(c.intel); c.intel = b + H.num(st.n); H.say(c, `Intelligence ${b} \u2192 ${c.intel}${st.why ? ' \u00b7 ' + st.why : ''}: you may trade it for Honor in Athens.`); },
  mBon(c, st, H){ const F = H.F(c); F.mBonus = H.num(F.mBonus) + H.num(st.n); H.say(c, `Your Might is ${st.n < 0 ? 'lowered' : 'raised'} by ${Math.abs(st.n)}${st.k ? ': ' + st.k : ''}.`); },
  waterOff(c, st, H){ const F = H.F(c); if(F.water){ delete F.water; F.mBonus = H.num(F.mBonus) + 1; H.say(c, 'The foul water no longer weakens you.'); } },
  /* arms taken from you, kept in your room or the guardhouse; Demeter has them brought back (200) */
  stashAll(c, st, H){ const F = H.F(c); F.stash = F.stash || {w:[], a:[]}; F.stash.w.push(...H.weap(c)); F.stash.a.push(...H.arm(c)); if(H.weap(c).length || H.arm(c).length) H.say(c, 'Your weapons and armor are taken from you.'); c.weap = []; c.arm = []; c.wield = ''; },
  unstash(c, st, H){ const F = H.F(c); if(F.stash && (F.stash.w.length || F.stash.a.length)){ c.weap = H.weap(c).concat(F.stash.w); c.arm = H.arm(c).concat(F.stash.a); F.stash = {w:[], a:[]}; H.say(c, 'All your weapons and armor are brought to you.'); } },
  jail(c, st, H){ const F = H.F(c); F.jailed = true; FN.stashAll(c, st, H); },
  conceal(c, st, H){ const W = H.weap(c), A = H.arm(c), steps = [];
    if(W.length) steps.push({t:'pick', q:'Which one weapon do you hide about you?', o:W.map(w => [w.n, [{t:'fn', f:'hideKeep', k:'w', n:w.n}]]).concat([['None', [{t:'fn', f:'hideKeep', k:'w', n:''}]]])});
    if(A.length) steps.push({t:'pick', q:'Which one piece of armor do you hide about you?', o:A.map(a => [a.n, [{t:'fn', f:'hideKeep', k:'a', n:a.n}]]).concat([['None', [{t:'fn', f:'hideKeep', k:'a', n:''}]]])});
    if(!steps.length) H.say(c, 'You have no arms to hide.'); return steps; },
  hideKeep(c, st, H){ const F = H.F(c); F.stash = F.stash || {w:[], a:[]};
    if(st.k === 'w'){ F.stash.w.push(...H.weap(c).filter(w => w.n !== st.n)); c.weap = H.weap(c).filter(w => w.n === st.n); c.wield = st.n || ''; }
    else { F.stash.a.push(...H.arm(c).filter(a => a.n !== st.n)); c.arm = H.arm(c).filter(a => a.n === st.n); }
    H.say(c, st.n ? `You hide the ${st.n}; the rest stays in your room.` : `You leave all your ${st.k === 'w' ? 'weapons' : 'armor'} in your room.`); },
  stripW(c, st, H){ const W = H.weap(c).slice().sort((a, b) => (b.m + b.p) - (a.m + a.p))[0]; if(W){ c.weap = H.weap(c).filter(x => x !== W); if(c.wield === W.n) c.wield = ''; H.say(c, `The Amazon takes your ${W.n}.`); } },
  torch(c, st, H){ const F = H.F(c); F.torch = 40; delete F.dark; },
  torchWeapon(c, st, H){ if(H.has(c, 'torch') && !H.weap(c).some(w => w.n === 'torch')){ H.weap(c).push({n:'torch', m:2, p:0}); c.wield = 'torch'; H.say(c, 'You fight with the torch (Might 2).'); } },
  freeHits(c, st, H){ H.F(c).freeHits = H.num(st.n); H.say(c, `You have ${st.n} free attacks.`); },
  zeusExtra(c, st, H){ const F = H.F(c); F.zeusExtra = H.num(F.zeusExtra) + 1; },
  /* a new Altheus: the Chronicle Sheet the book gives for each patron */
  sheet(c, st, H){ const F = H.F(c); c.hon = st.hon; c.sh = st.sh; c.endu = st.endu; c.intel = 0; F.enduSet = true; c.wd = 0;
    c.weap = st.weap.map(([n, m, p]) => ({n, m, p})); c.arm = st.arm.map(([n, m, p]) => ({n, m, p, k:n})); c.inv = (st.inv || []).slice(); c.wield = '';
    c.gods = Object.assign({}, st.gods); c.patron = st.patron; if(st.patron === 'Ares') F.ares = true; if(st.patron === 'Athena') F.athena = true;
    H.say(c, `Your Chronicle Sheet: Honor ${st.hon}, Shame ${st.sh}, Endurance ${st.endu}; ${st.patron} is your patron.`); },
  /* 467: the two rules of this book, and Zeus once more */
  rules2(c, st, H){ const F = H.F(c);
    if(!F.enduSet){ c.endu = 30 + (H.patron(c) === 'Ares' && rul(c, 'rAresEnd') === 'a' ? 10 : 0); F.enduSet = true; H.say(c, `Your Endurance is ${c.endu}.`); }
    c.intel = H.num(c.intel);
    if(F.carried && H.patron(c) === 'Hera' && rul(c, 'rHeraZeus') === 'a' && !H.num(F.zeusExtra)) F.zeusExtra = 1;
    H.say(c, 'You may call on Zeus once in this book' + (H.num(F.zeusExtra) ? `, and ${F.zeusExtra} more time${F.zeusExtra > 1 ? 's' : ''}` : '') + '.'); },
  /* 445: bluff the guard with Honor */
  bluff(c, st, H){ return [{t:'bluff'}]; },
  bluffAct(c, H){ const st = c.g.q[0]; if(!st || st.t !== 'bluff') return; const el = typeof document !== 'undefined' && document.getElementById('xspend');
    const v = Math.max(0, Math.min(H.num(c.hon), H.num(el ? el.value : c._spend))); c._spend = 0;
    if(v) H.setHon(c, -v, 'spent on the bluff'); const d = H.roll(2), t = H.sum(d); H.rec('The bluff', d, 6, 0, `more than ${v} and he sees through you`);
    H.say(c, `You spend ${v} Honor and roll ${d.join(' + ')} = ${t}.`); c.g.q.shift(); H.enter(c, t > v ? '264' : '153'); },
  /* 355: the pankration */
  boxStart(c, st, H){ H.F(c).box = {k:50, turn:'you', area:''}; H.say(c, `The pankration: your Endurance ${H.num(c.endu)}, Kremton\u2019s 50.`); },
  boxAct(c, v, H){ const st = c.g.q[0], B = H.F(c).box; if(!st || st.t !== 'box' || !B) return;
    if(/^(head|groin|body)$/.test(v)){ B.area = v; return; }
    if(v !== 'roll' || !B.area) return;
    const d = H.roll(1)[0], row = BOX[d];
    if(B.turn === 'you'){ H.rec(`Kremton guards`, [d], 6, 0, `1 body, 2\u20133 groin, 4\u20136 head`);
      if(row.def === B.area){ B.last = `You punch at the ${B.area}; he rolls ${d} and blocks it. His turn.`; B.turn = 'him'; }
      else { B.k -= DMG[B.area]; B.last = `You punch at the ${B.area}; he rolls ${d} and guards his ${row.def}: ${DMG[B.area]} to Kremton (now ${B.k}).`; } }
    else { H.rec(`Kremton strikes`, [d], 6, 0, `1 head, 2\u20133 groin, 4\u20136 body`);
      if(row.att === B.area){ B.last = `He swings at your ${row.att}, and you block it. Your turn.`; B.turn = 'you'; }
      else { const n = rul(c, 'rBox') === 'a' ? DMG[row.att] : 1; c.endu = H.num(c.endu) - n; B.last = `He swings at your ${row.att} and lands it: ${n} off your Endurance (now ${c.endu}).`; } }
    H.say(c, B.last); B.area = '';
    if(H.num(c.endu) <= 0){ c.g.q = []; return H.finish(c, 'dead', 'Kremton beats you to death in the ring; Zeus will not save you.'); }
    if(B.k <= 0){ c.g.q.shift(); delete H.F(c).box; return H.enter(c, B.k === 0 ? st.win0 : st.winDead); } },
  bookAct(c, v, H){ if(v === 'crabia'){ const to = {'100':'80', '171':'151'}[String(c.g.sec)]; if(!to || !H.F(c).crabia || (c.g.q[0] && !['goto','choose'].includes(c.g.q[0].t))) return; H.say(c, 'You go to Crabia instead.'); c.g.q = []; return H.enter(c, to); }
    if(v === 'bluff') return FN.bluffAct(c, H);
    if(v.startsWith('box:')) return FN.boxAct(c, v.slice(4), H); }
};
const VIEWS = {
  box(c, st, K){ const B = c.sf.box || {k:50, turn:'you'}; const me = K.num(c.endu);
    const head = `<div class="gsum"><div class="crow"><span class="ck">Your Endurance</span><span class="cv">${me}</span></div><div class="crow"><span class="ck">Kremton\u2019s Endurance</span><span class="cv">${B.k}</span></div></div>${B.last ? `<p class="hint">${K.esc(B.last)}</p>` : ''}`;
    const areas = a => ['head','groin','body'].map(x => `<button class="chip${B.area === x ? ' on' : ''}" data-a="xbook" data-v="box:${x}" aria-pressed="${B.area === x}">${x[0].toUpperCase() + x.slice(1)}${a ? ` (${DMG[x]})` : ''}</button>`).join('');
    if(B.turn === 'you') return `${K.L('Your punch: choose a target', 'Body 1, groin 2, head 3. If he guards the place you strike, he takes over.')}${head}<div class="chips">${areas(true)}</div>${B.area ? K.diceBtn('xbook', 'Roll: is he guarding it?', 1, 'box:roll', '1 body, 2\u20133 groin, 4\u20136 head') : ''}`;
    return `${K.L('Kremton punches: choose what to block', 'If you block the place he strikes, you take over.')}${head}<div class="chips">${areas(false)}</div>${B.area ? K.diceBtn('xbook', 'Roll: where does he strike?', 1, 'box:roll', '1 head, 2\u20133 groin, 4\u20136 body') : ''}`; },
  bluff(c, st, K){ return `${K.L('Bluff your way past', 'Spend as much Honor as you dare, then roll two dice: more than the Honor you spent, and he sees through you. The Honor is lost either way.')}${K.num(c.hon) > 0 ? `<div class="acts"><label class="fld" style="max-width:16em"><span>Honor to spend</span><input type="number" id="xspend" min="0" max="${K.num(c.hon)}" value="0" inputmode="numeric"></label></div>` : ''}${K.diceBtn('xbook', 'Roll two dice', 2, 'bluff')}`; }
};
const RULINGS = [
  {k:'rBox', q:'The pankration (355) gives the damage of your punches (body 1, groin 2, head 3) but not of Kremton\u2019s. What do his punches cost you?', a:'The same as yours: body 1, groin 2, head 3', b:'1 Endurance for every punch that lands'},
  {k:'rEndHit', q:'In the fight with Kremton and Miktros (49), \u201ceach time you are hit, subtract 4 points from your Endurance\u201d. Do the hits also wound you?', a:'Yes: a hit wounds you as usual and costs 4 Endurance', b:'No: a hit costs 4 Endurance only'},
  {k:'rHeraZeus', q:'\u201cAs a client of Hera, you can pray to Zeus one extra time\u201d is printed on the new hero\u2019s sheet (499). Does an Altheus carried on from the first book, with Hera as patron, have it too?', a:'Yes, every client of Hera', b:'No, only the new Altheus of 499'},
  {k:'rBrooch', q:'At 248 Lembra \u201cunpins the brooch from your shoulder\u201d and becomes friendly. Does she keep Antiope\u2019s brooch?', a:'She keeps it', b:'She gives it back'},
  {k:'rAresEnd', q:'\u201cAs a client of Ares, you are entitled to +2 Might and +10 Endurance\u201d is printed on the new hero\u2019s sheet (397). Does an Altheus carried on from the first book, with Ares as patron, start with 40 Endurance?', a:'Yes, 40 Endurance', b:'No, 30 like everyone else'}
];
window.BOOKS['cr2'] = {id:'cr:2', sys:'cr', title:'At the Court of King Minos', series:'The Cretan Chronicles', start:'1', kit:[], S, fn:FN, views:VIEWS, rulings:RULINGS,
  italic:["12", "23", "25", "27", "37", "65", "78", "100", "101", "106", "107", "118", "127", "139", "150", "168", "171", "172", "192", "195", "211", "217", "221", "236", "247", "276", "282", "289", "297", "303", "304", "314", "333", "358", "366", "394", "405", "414", "419", "427", "433", "435", "462", "463", "477", "478", "491", "494", "504", "512"], unreachable:[],
  begin(c){ c.endu = 0; c.intel = c.intel || 0; },
  test(c, t){ if(t === 'honEven') return (+c.hon || 0) % 2 === 0; return undefined; },
  onEnter(c, id, H){ const F = H.F(c);
    if(EXITS.includes(String(id)) && F.inLab){ delete F.inLab; }
    if(F.inLab && H.num(F.torch) > 0 && String(id) !== '115'){ F.torch--; if(F.torch === 0){ F.dark = true; H.say(c, 'Your torch gutters and goes out: from now on you fight at \u22122 Might and \u22122 Protection in the labyrinth.'); } } },
  fightMod(c, st){ const F = c.sf; if(F.inLab && F.dark) return {m:-2, p:-2}; return null; },
  sheetRows(c){ const F = c.sf, R = [['Endurance', String(+c.endu || 0)], ['Intelligence', String(+c.intel || 0)]];
    if(F.inLab) R.push(['Light', F.dark ? 'none: \u22122 Might, \u22122 Protection in combat' : F.torch > 0 ? `your torch: ${F.torch} of 40 paragraphs left` : 'your lamp']);
    if(F.stash && (F.stash.w.length || F.stash.a.length)) R.push(['Left behind', [...F.stash.w, ...F.stash.a].map(x => x.n).join(', ')]);
    return R; },
  extraBtn(c){ const to = {'100':'80', '171':'151'}[String(c.g.sec)]; if(!to || !c.sf.crabia) return ''; return `<div class="gopts"><button data-a="xbook" data-v="crabia"><span>Go to Crabia (turn to ${to})</span></button></div>`; },
  startLine:'You begin At the Court of King Minos at paragraph 1.',
  pdfPage(sec, np){ const n = PG[String(sec)] || 4; return Math.min(np || 999, n); }};
})();
