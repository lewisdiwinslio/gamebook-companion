/* Keith Martin, Vault of the Vampire (Fighting Fantasy 38, Puffin, 1989). Sections 1 to 400.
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
const dz = (k, d, q) => ({t:'dice', d, k, q});
const FT = (add, y, n) => [dz('ft', '1d6', `Test your Faith: roll one die and add ${add}`), fn('ftest', {add, y:A(y), n:A(n)})];
const FA = (n, why) => fn('faith', {n, why});
const AF = k => fn('afflict', {k});
const SP = k => 'f:sp_' + k;
const COF = fn('coffin');
const gp = (n, what) => gold(n);
def(1, ch('The headless coachman beckons you to the black coach.', ['Attack the Headless Horseman', 201], ['Get in the coach', 174], ['Ignore the coach and ask the villagers the way to the Castle', 148]));
def(2, ch('A deserted entrance hall in black and red.', ['Leave by the north door', 101], ['Take the corridor east', 256], ['Leave by the west door', 60]));
def(3, iff(has('Magic Sword'), 173, 208));
def(4, FA(-1, 'the blood-filled biscuits'), to(45));
def(5, fight(foe('Demon Steed', 8, 10), {skMod:-2, note:'Its choking breath: \u22122 Skill for this fight.', win:'5w'}));
def('5w', ch('Nothing of interest in the stable.', ['Head for the Crypt', 90], ['Open the brass doors to the north', 2], ['Open the south-facing door', 18]));
def(6, flag('bleed', 1), to(42));
def(7, st(-3, 'the painful change'), AF('lycM'), to(51));
def(8, ch('A row of plain tombs; a pale ghostly woman drifts towards you, beckoning.', ['Flee', 59], ['Walk towards her', 102]));
def(9, to(118));
def(10, COF, to('10b'));
def('10b', ch('You leave the coffin chamber.', ['Open the door at the west end of the corridor', 34], ['Follow the corridor round to the south', 31]));
def(11, ch('The Zombies are destroyed.', ['Go into the main kitchen to the east', 282], ['Go to the north door in the corridor', 332], ['Open the west door in the corridor', 221], ['Follow the eastern side-passage', 353]));
def(12, restore(['st']), to(35));
def(13, iff('f:vald', 64, '13b'));
def('13b', ch('The Gnome ferryman asks 2 Gold Pieces, or offers you a bed in his hut.', ['Attack the Gnome', 113], ['Accept a place to sleep', 211], ['Pay him and cross the river', 162, 'afford:2']));
def(14, iff(has('Magic Sword') + '|' + 'has:Nightstar', 82, 61));
def(15, fn('heal', {n:4}), item('Crucifix'), ch('Gunthar gives you his silver crucifix.', ['Leave and open the west door on the landing', 294], ['Ask Gunthar for help with an Affliction', 48, 'anyAff'], ['Show Gunthar a book', 317, 'has:Book of Healers|has:Book of Swords (188)']));
def(16, st(-2, 'her bite'), dz('thr', '1d6', 'Roll one die: the rounds your throat bleeds'), to(150));
def(17, iff(has('Silver Mirror'), [flag('mirStrike'), ch('Reiner recoils from the Silver Mirror.', ['Throw Holy Water', 216, 'has:Holy Water'], ['Cast a spell', 158], ['Attack him with your sword now', 26])], 26));
def(18, ch('A dark storeroom of grain sacks and rats, with a door in its west wall.', ['Go to the west door', 67], ['Leave and approach the Crypt', 90, '!seen:90'], ['Leave and go to the north doors', 2]));
def(19, iff([has('Crucifix') + '|has:Shield of Faith', 'has:Silvered Stake|has:Nightstar'], 32, 69));
def(20, flag('katHit'), to('106f'));
def(21, ch('Wilhelm\u2019s cluttered rooms.', ['Search these rooms', 78], ['Open the east door opposite', 118, '!seen:118'], ['Open the door at the south end of the corridor', 252], ['Return to the entrance hall and open the north door', 101]));
def(22, fight(foe('Major Thassaloss', 10, 15), {key:'th22', bones:1, postRound:'thMajor', casts:[['sh', 109], ['jb', 125]], win:224, note:'Each round its green ray costs you 1 Stamina unless you roll a 6.'}));
def(23, to('106f'));
def(24, R6([[1, 2, 362], [3, 6, 73]], 'Roll one die: 1\u20132 or 3\u20136'));
def(25, item('Silvered Stake'), item('Castellan\u2019s Keys'), ch('A hidden alcove in Lothar\u2019s rooms.', ['Take the Book of Swords to Katarina', 41, ['f:kat', 'has:Book of Swords (188)']], ['Leave for the door at the south end of the corridor', 319]));
def(26, iff(has('Magic Sword') + '|has:Nightstar', 372, 284));
def(27, st(-2, 'his knife'), ch('The forester is awake.', ['Attack him', 77], ['Try to talk with him', 126]));
def(28, ch('The Count turns into a cloud of gas and floats away.', ['Cast Forcewall', [unflag('sp_fw'), to(111)], SP('fw')], ['Let him go', 63]));
def(29, ch('Which spell?', ['Forcewall', [unflag('sp_fw'), to(155)], SP('fw')], ['Greatstrike', [unflag('sp_gs'), to(112)], SP('gs')], ['Jandor\u2019s Bolt', [unflag('sp_jb'), to(395)], SP('jb')], ['None of these', 164]));
def(30, ch('The huge Ghoul backs away from you.', ['Climb the stone stairs', 159], ['Attack the retreating Ghoul', 107]));
def(31, ch('Four doors where the corridor turns south.', ['The first door to the east', 58], ['The second door to the east', 227], ['The door at the south end', 319], ['The door to the west', 114]));
def(32, FA(2, 'destroying the Count'), lk(2, 'destroying the Count'), to(132));
def(33, luck(86, 133));
def(34, flag('kat'), ch('Katarina Heydrich receives you in her rooms.', ['Attack her', 71], ['Talk with her', 363]));
def(35, iff(has('Book of Swords (188)'), ch('The Book of Swords: turn to half the number of its magic page.', ['Turn to half of 188', 94]), 14));
def(36, luck(134, 183));
def(37, st(-1, 'rat-bites'), ch('The organ keeps droning.', ['Find the bellows', 65], ['Silence it with something nearby', 149], ['Dash for the north door', 335]));
def(38, FA(-1, 'the pleading head'), ch('You abandon the search.', ['Open the south door at the T-junction', 8], ['Open the east door', 371]));
def(39, prov(-2), ch('The wolves eat the food.', ['Head for the Crypt', 90], ['Open the brass doors to the north', 2], ['Open the door to the south', 18]));
def(40, fight(foe('Mastiff', 7, 7), {win:'40w'}));
def('40b', fight(foe('Mastiff', 7, 5), {win:'40w', note:'Your free strike: \u22122 Stamina to it before the fight.'}));
def('40w', gold(4), prov(4), ch('Gold from the table and food from the larder.', ['Get into the boat', 138], ['Wade across the river', 187]));
def(41, ch('Katarina\u2019s countermagic fails and her rage frightens you; you run.', ['Run for the door at the south end of the corridor', 319]));
def(42, fight(foe('Vampire Mist', 7, 9), {key:'mist', undead:1, vampW:1, skMod:1, postRound:'mist', onRound:'mist2', win:10, note:'+1 Skill: the mist is all round you.'}));
def(43, luck(147, 91));
def(44, ch('Your Faith holds the Wraith back; a spiral staircase leads up.', ['Attack the Wraith', 83], ['Climb the staircase up the tower', 316], ['Return to the entrance hall and open the north door', 101]));
def(45, fight(foe('Horned Vampire Bat', 8, 7), {key:'bat', vampW:1, postRound:'weasel', onRound:'bat2', win:[fn('weaselEnd'), to(135)], note:'Each round roll a die for the Vampire Weasel: on 5 or 6 it bites (\u22122), then it drains 1 Stamina every round.'}));
def(46, iff(has('Magic Sword') + '|has:Nightstar', 298, 208));
def(47, fight([foe('First Zombie', 6, 6), foe('Second Zombie', 7, 6)], {undead:1, win:348, note:'One at a time in the doorway.'}));
def(48, iff(has('Book of Healers'), 375, ch('Gunthar is reluctant to use his magic.', ['Open the west door on the landing', 294], ['Show him the Book of Swords: turn to the number of its magic page', 188, 'has:Book of Swords (188)'])));
def(49, iff('f:lyc', 95, 144));
def(50, FT(3, 99, 326));
def(51, item('Shield of Faith'), FA(1, 'the Shield of Faith'), lk(1, 'the Shield of Faith'), to(101));
def(52, flag('thMinor'), fight(foe('Minor Thassaloss', 8, 11), {key:'th52', bones:1, skMod:-2, postRound:'thMinor', win:'52w', note:'Half blinded: \u22122 Skill. Each round its ray costs you 1 Stamina on a roll of 1\u20133.'}));
def('52w', ch('The Minor Thassaloss is destroyed.', ['Search this chamber', 352], ['Leave', 320]));
def(53, fn('heal', {n:4}), flag('_skNext', -1), ch('Fine white wine; but \u22121 Skill in your next fight.', ['Try the biscuits', 4], ['Make for the west door', 45]));
def(54, ch('A pen with two large wolves.', ['Attack the wolves', 103], ['Shut the door and get away', 152], ['Look for something other than your sword to use', 299]));
def(55, to(123));
def(56, fn('heal', {n:3}), to(35));
def(57, st(-5, 'boiling acid'), to(252));
def(58, ch('A poisonous spider in the linen store; you shut the door.', ['Open the second door to the east', 227], ['Open the door at the south end of the corridor', 319], ['Open the door to the west', 114]));
def(59, to(371));
def(60, ch('A dusty lumber room.', ['Search it', 110], ['Leave and open the north door', 101], ['Leave and follow the east passage', 256]));
def(61, to(108));
def(62, FT(4, 150, 195));
def(63, fn('act63', {left:4}));
def(64, to(383));
def(65, st(-3, 'rat-bites'), to(335));
def(66, flag('kat'), to(264));
def(67, ch('The rats rush at you.', ['Open the west door and go through', 115], ['Retreat to the courtyard', 163]));
def(68, flag('kch'), flag('ktry'), flag('ktryOk'), flag('kagree'), to(227));
def(69, end('fail', 'The Count lives on: you have failed.'));
def(70, fight(foe('Huge Ghoul', 8, 11), {undead:1, loseWounds:3, lose:127, win:159}));
def('70b', fight(foe('Huge Ghoul', 8, 9), {undead:1, loseWounds:3, lose:127, win:159, note:'Your free hit: \u22122 Stamina to it.'}));
def(71, flag('kat'), flag('kfoe'), iff(has('Magic Sword') + '|has:Nightstar', 199, 143));
def(72, end('dead', 'The Count drinks your blood; you will rise as his servant.'));
def(73, ch('Two wolves bound towards you through the moonlit fog.', ['Attack the wolves', 121], ['Throw food to them', 218, 'prov>=1'], ['Try to run away', 170]));
def(74, item('Crucifix'), to(104));
def(75, fn('sage75'));
def(76, dz('jb76', '1d6', 'Jandor\u2019s Bolt: roll one die (5\u20136, only 3 damage)'), fn('cntBolt'), ch('The Bolt strikes the Count.', ['Cast Greatstrike', [unflag('sp_gs'), to(346)], SP('gs')], ['Fight him with your sword', 26]));
def(77, fight(foe('Forester', 10, 7), {win:[iff('!f:gsleep', fn('heal', {n:4})), to('77w')]}));
def('77w', ch('The cottage is yours.', ['Search the cottage', 177], ['Continue your journey', 228]));
def(78, gold(4), fight(foe('Giant Raven', 7, 6), {loseWounds:1, lose:360, win:252}));
def(79, pay(8), to('79c'));
def('79c', st(-4, 'the vile potion'), fn('cure', {k:'lyc'}), fn('cure', {k:'lycM'}), to(373));
def(80, flag('ktry'), to(31));
def(81, fight([foe('First Zombie', 6, 5), foe('Second Zombie', 7, 5), foe('Third Zombie', 6, 6)], {undead:1, win:11, note:'One at a time, in order.'}));
def('81b', fight([foe('Second Zombie', 7, 5), foe('Third Zombie', 6, 6)], {undead:1, win:11, note:'One at a time, in order.'}));
def(82, ch('You leave the Undertomb and climb to the T-junction.', ['Go down the east stairs', fn('lurk', {to:A(108)})], ['Go down the southern stairs', fn('lurk', {to:A(161)})]));
def(83, iff(has('Magic Sword') + '|has:Nightstar', 129, 231));
def(84, FA(-2, 'slaying Lothar needlessly'), lk(-1, 'slaying Lothar'), to(25));
def(85, iff('f:cHealer', 186, 206));
def(86, FT(3, 179, 233));
def(87, ch('A stone balcony over the courtyard, with three doors.', ['The door to your right, by the south-west tower', 128], ['The door halfway along the southern spur', 302], ['The door at the far south of the balcony', 244]));
def(88, st(-2, 'the Stench Ghoul'), to(122));
def(89, SK('89y', 40, 'Roll two dice: equal to or less than your Skill to tiptoe past'));
def('89y', gold(4), prov(4), ch('You take the gold and the food without waking the dog.', ['Get into the boat', 138], ['Wade across the river', 187]));
def(90, ch('The locked iron-railing gates of the Crypt.', ['Try to force the gates', 141], ['Open the southern door', 18, '!seen:18'], ['Head for the brass doors to the north', 2]));
def(91, st(-4, 'the pit trap'), fn('dropAll', {it:'Holy Water'}), fn('dropAll', {it:'Brandy'}), to(157));
def(92, st(-3, 'Gunthar\u2019s curse'), AF('cHealer'), gold(3), to(294));
def(93, ch('Which spell?', ['Forcewall', [unflag('sp_fw'), to(194)], SP('fw')], ['Jandor\u2019s Bolt', [unflag('sp_jb'), to(125)], SP('jb')], ['Shatter', [unflag('sp_sh'), to(109)], SP('sh')], ['You have none of these: fight it', 22]));
def(94, ch('Nightstar can be freed with your blood.', ['Give your blood', 328], ['Ask Siegfried for another way', 374, '!has:Silvered Stake'], ['Ask Siegfried for another way (you have a Stake)', 14, 'has:Silvered Stake']));
def(95, FA(-1, 'the change'), lk(-1, 'the change'), AF('lycM'), ch('You flee.', ['Open the door at the east end of the corridor', 351], ['Run south along the corridor', 166]));
def(96, FA(-1, 'the weeping head'), lk(-1, 'the weeping head'), ch('You flee to the junction.', ['Open the east door', 371], ['Open the south door', 8]));
def(97, to(47));
def(98, ch('A Spectre takes form in the doorway; you have time for one action.', ['Strike at it with your sword', 3], ['Do something else (eat, drink or use an item from the list below), then go on', 117]));
def(99, to(326));
def(100, st(-2, 'the tentacles'), flag('bleed', 2), to(42));
def(101, ch('A bright corridor north of the entrance hall.', ['Open the north door', 332], ['Open the east door', 172], ['Open the west door', 221], ['Go down the eastern side-passage', 353]));
def(102, fn('ring102'));
def(103, fight([foe('First Wolf', 6, 5), foe('Second Wolf', 7, 6)], {win:'103w', note:'One at a time in the doorway.'}));
def('103w', ch('Nothing of value in the pen.', ['Head for the Crypt', 90], ['Open the southern doors', 18], ['Open the brass doors to the north', 2]));
def(104, FT(4, 12, 56));
def(105, lk(1, 'killing the first Zombie at a stroke'), to('81b'));
def('106', ch('Katarina, dagger in hand. How will you make your first attack?', ['With your sword', 164], ['With a spell', 29], ['Throw Holy Water at her', 23, 'has:Holy Water'], ['Hold up a Silver Mirror', 145, 'has:Silver Mirror']));
def('106f', fn('kat106'));
def(107, to('70b'));
def(108, ch('The tomb of Adolf: a sarcophagus with a stone warrior on its lid.', ['Try to open the sarcophagus', 213], ['Climb the stairs and go south', fn('lurk', {to:A(161)})], ['Climb the stairs and go north', fn('lurk', {to:A(257)}), '!seen:257']));
def(109, to(224));
def(110, SK(156, 214, 'Roll two dice: equal to or less than your Skill'));
def(111, to(212));
def(112, flag('gsFirst'), to(164));
def(113, fight(foe('Gnome', 8, 6, {dmg:4}), {win:'113w', note:'His poisoned dagger: \u22124 Stamina when he hits you.'}));
def('113w', ch('Snivel the Gnome is dead.', ['Search his house', 358], ['Take the boat across', 138], ['Wade across the shallow river', 187]));
def(114, fight(foe('Wood Golem', 8, 6), {win:168}));
def(115, FT(2, 217, 265));
def(116, item('Castellan\u2019s Keys'), item('Silvered Stake'), flag('fwdBack'), to(319));
def(117, iff(has('Magic Sword') + '|has:Nightstar', 298, 208));
def(118, ch('Karl-Heinz Matthaus, the Alchemist, among his charts and herbs.', ['Attack him', 251], ['Talk with him', 205], ['Leave by the west door', 373]));
def(119, ch('Katarina asks you to kill Lothar the Castellan for the blessed Stake.', ['Agree to kill Lothar', 198], ['Refuse', 248]));
def(120, note('Trueheal: once, outside a fight, it restores up to half your Initial Stamina (rounded up).'), fn('ring102'));
def(121, fight([foe('First Wolf', 6, 5), foe('Second Wolf', 7, 8)], {mode:'all', onRound:'wolf2', win:[iff('n:w2bit>=1', 266, 314)], note:'Both wolves attack together.'}));
def('121b', fight(foe('Second Wolf', 7, 8), {onRound:'wolf2s', win:[iff('n:w2bit>=1', 266, 314)]}));
def(122, fight(foe('Stench Ghoul', 8, 9), {undead:1, skMod:-2, loseWounds:3, lose:127, win:180, note:'The stench: \u22122 Skill for this fight.'}));
def(123, ch('A coded plaque on the chest. Decode it, then whisper the name it gives and turn to the number it gives.', ['You have worked it out: turn to the number', 350], ['Give up and head for the Crypt', 191]));
def(124, iff(has('Magic Sword') + '|has:Nightstar', 200, 231));
def(125, to(22));
def(126, fn('heal', {n:4}), item('Garlic'), iff('!f:gsleep', fn('heal', {n:4})), to(228));
def(127, end('dead', 'Paralysed by the Ghoul and eaten alive.'));
def(128, ch('Old armor and trophies; one suit of plate mail trundles at you.', ['Stand and fight it', 153], ['Slam the door and lock it', 215]));
def(129, to('200b'));
def(130, item('Holy Water'), gold(7), to(271));
def(131, flag('gun'), ch('Gunthar Heydrich greets you.', ['Talk to him', 15], ['Attack him', 92]));
def(132, fn('heal', {n:4}), iff('f:kat', 176, 66));
def(133, ch('The bats drive you back down the stairs.', ['Climb to the bell tower again', 33], ['Go back to the main courtyard', 380]));
def(134, fn('goldAll'), to('79c'));
def(135, gold(4), luck(315, 253));
def(136, fight(foe('Great Rat', 7, 8), {win:97}));
def(137, FA(-1, 'the warm blood'), to(45));
def(138, to(187));
def(139, SK(320, 52, 'Roll two dice and add 3: equal to or less than your Skill', 3));
def(140, st(-2, 'his frustrated blow'), ch('The charm is broken.', ['Cast Greatstrike', [unflag('sp_gs'), to(346)], SP('gs')], ['Attack with your sword', 26]));
def(141, FT(2, 192, 243));
def(142, ch('An arm on the shelves grips yours.', ['Hack at it with your sword', 96], ['Stay put and see what happens', 38]));
def(143, end('dead', 'Your sword cannot harm Katarina; she bleeds you into her copper bowl.'));
def(144, ch('Blood seeps from the portrait.', ['Search this room', 193], ['Open the door at the east end of the corridor', 351], ['Follow the corridor round to the south', 166]));
def(145, st(-2, 'her dagger'), to(164));
def(146, item('Silver Key (378)'), to(75));
def(147, to(157));
def(148, gold(2), ch('An archer and a bear in the forest dawn.', ['Attack the archer', 246], ['Attack the bear', 295], ['Parley with the archer', 344], ['Run for it', 197]));
def(149, ch('What will you strike the organ with?', ['Your sword', 175], ['The heavy candlesticks', 203], ['Something else', 261]));
def(150, fn('bs150'));
def(151, to(252));
def(152, SK(250, 103, 'Roll two dice: equal to or less than your Skill'));
def(153, fight(foe('Animated Armor', 8, 9), {win:'153w'}));
def('153w', ch('Nothing of value here.', ['The door on the east side of the balcony', 302], ['The door at the far southern end', 244]));
def(154, ch('A bare chamber with two doors.', ['The door in the south corner of the west wall', 294], ['The silver-handled door in the south wall', 131]));
def(155, st(-2, 'her dagger'), to(164));
def(156, gold(4), ch('You return to the entrance hall.', ['Open the north door', 101], ['Take the east passage', 256]));
def(157, ch('Two tombs face each other: Boris the Drunkard and Chancellor Schmidt.', ['Enter the tomb of Boris the Drunkard', 210], ['Enter the tomb of Chancellor Schmidt', 359], ['Go on to the T-junction', 230]));
def(158, ch('Which spell?', ['Greatstrike', [unflag('sp_gs'), to(346)], SP('gs')], ['Jandor\u2019s Bolt', [unflag('sp_jb'), to(76)], SP('jb')], ['You have neither: choose another way', 274]));
def(159, FT(4, 225, 269));
def(160, note('Greatstrike: cast it before an Attack Round; if you win that round your blow does 4 extra damage, otherwise it is wasted.'), fn('ring102'));
def(161, R6([[1, 2, 279], [3, 4, 325], [5, 6, 356]], 'Roll one die'));
def(162, gold(-2), to(383));
def(163, st(-2, 'rat-bites'), ch('You shut the rats in.', ['Head for the Crypt', 90, '!seen:90'], ['Head for the brass doors to the north', 2]));
def(164, to('106f'));
def(165, iff('f:cHealer', 100, 6));
def(166, ch('Doors halfway down the corridor and at its end.', ['The first east door', 118], ['The east door at the end', 252], ['The west door', 240]));
def(167, iff(has('Garlic'), 140, 72));
def(168, gold(3), luck(385, 270));
def(169, st(-4, 'the potion'), fn('cure', {k:'lyc'}), fn('cure', {k:'lycM'}), unflag('jar'), ch('The Alchemist\u2019s potion cures you.', ['Open the north door', 332], ['Open the west door', 221], ['Go down the eastern side-passage', 353]));
def(170, st(-1, 'your fall'), st(-2, 'the first wolf\u2019s bite'), to(121));
def(171, st(-3, 'rat-bites'), to(244));
def(172, FT(2, 238, 275));
def(173, to('298b'));
def(174, FT(2, 223, 362));
def(175, st(-2, 'rat-bites'), to(335));
def(176, iff('f:ktry', iff('f:ktryOk', 276, 20), 293));
def(177, fn('heal', {n:4}), gold(5), AF('poison'), to(228));
def(178, fn('cnt178'));
def(179, to(280));
def(180, gold(5), ch('A bag of gold in the sarcophagus.', ['Open the tomb of Boris the Drunkard', 210, '!seen:210'], ['Go down the corridor to the T-junction', 230]));
def(181, R6([[1, 2, 136], [3, 6, 47]], 'Roll one die'));
def(182, st(-4, 'the magical flash'), ch('A four-armed skeleton with a scythe comes at you.', ['Fight it', 52], ['Shut the door and flee', 139]));
def(183, flag('jar'), ch('Karl-Heinz wants jar number 169 from the kitchens.', ['Open the door opposite in the west wall', 240, '!seen:240'], ['Open the door in the east wall at the south end', 252], ['Return to the entrance hall and open the north door', 101]));
def(184, ch('Doktor Faustus is destroyed.', ['Finish searching this room', 142], ['Open the eastern door', 371], ['Open the southern door', 8]));
def(185, to(75));
def(186, end('dead', 'The bat tears open your throat.'));
def(187, ch('A River Snake swims at you as you wade.', ['Stand and fight it', 236], ['Try to reach the bank first', 285]));
def(188, ch('Gunthar recognizes Siegfried\u2019s sword in the book.', ['Return to the landing and open the west door', 294]));
def(189, iff(has('Crucifix') + '|has:Shield of Faith', 220, 259));
def(190, to(81));
def(191, iff('f:lycM', 204, 43));
def(192, ch('A Shadow drifts up the Crypt steps.', ['Fight the Shadow', 292], ['Run to the south doors', 18, '!seen:18'], ['Run to the brass doors to the north', 2]));
def(193, SK(249, 300, 'Roll two dice: equal to or less than your Skill'));
def(194, flag('thLurk'), to(224));
def(195, end('dead', 'The Baobhan Sith\u2019s scream paralyses you.'));
def(196, to(116));
def(197, prov(-2), SK(13, '197b', 'Roll two dice and add 3: equal to or less than your Skill', 3));
def('197b', ch('The bear and the archer catch you.', ['Attack them', 295], ['Parley with the young woman', 344]));
def(198, flag('kagree'), to(227));
def(199, fight(foe('Katarina Heydrich', 10, 99), {winWounds:4, win:226, note:'Hit her four times.'}));
def(200, fight(foe('Wraith', 8, 9), {undead:1, win:[iff('wasHit', 290, 316)]}));
def('200b', fight(foe('Wraith', 8, 7), {undead:1, win:[iff('wasHit', 290, 316)], note:'Your first strike: \u22122 Stamina to it.'}));
def(201, FA(-1, 'your blade passing through him'), to(148));
def(202, to(252));
def(203, st(-1, 'rat-bites'), ch('The organ falls silent and the rats mill about.', ['Go through the north door', 361], ['Leave and open the door at the south end of the balcony', 244]));
def(204, end('dead', 'You become the Count\u2019s werewolf pet: a fate worse than death.'));
def(205, iff('f:lyc|f:lycM', 318, 373));
def(206, AF('cBat'), to(45));
def(207, st(-3, 'her green shards'), fn('bsCurse'), to(263));
def(208, st(-2, 'the Spectre'), Object.assign(R6([[6, 6, 310], [1, 5, 365]], 'Roll one die'), {k:'sp208'}));
def(209, to(75));
def(210, ch('A bare chamber with a plain sarcophagus.', ['Look inside the sarcophagus', 262], ['Open the Chancellor\u2019s tomb', 359, '!seen:359'], ['Head down the corridor to the T-junction', 230]));
def(211, flag('gsleep'), fn('heal', {n:4}), ch('A huge wolf forms out of gas in the hut.', ['Grab your things and run for the door', 309], ['Stay and fight it', 260]));
def(212, fn('cnt212'));
def(213, iff(has('Magic Sword') + '|has:Nightstar', [], item('Magic Sword')), ch('You climb the stairs.', ['Go down the northern stairs', fn('lurk', {to:A(257)}), '!seen:257'], ['Go down the southern stairs', fn('lurk', {to:A(161)})]));
def(214, ch('Nothing here; you return to the entrance hall.', ['Open the north door', 101], ['Follow the east passage', 256]));
def(215, SK(283, 153, 'Roll two dice: equal to or less than your Skill'));
def(216, fn('hw216'));
def(217, to(311));
def(218, prov(-2), to('121b'));
def(219, luck(130, 387));
def(220, iff(has('Book of Swords (188)'), ch('The Book of Swords: turn to half the number of its magic page.', ['Turn to half of 188', 94]), 259));
def(221, fight(foe('Tigerskin Rug', 7, 7), {win:[gold(4), to(364)]}));
def(222, note('Shatter: in a fight with a creature made almost all of bones, it destroys it at once.'), fn('ring102'));
def(223, FT(4, 321, 272));
def(224, ch('Three sets of steps lead down.', ['The northern steps', 257], ['The eastern steps', 108], ['The southern steps', 161]));
def(225, to(269));
def(226, FT(4, 286, 331));
def(227, iff('f:kch', ch('You are charmed: you must attack the man.', ['Attack him', 369]), ch('A tall, well-built man greets you from his writing-desk.', ['Attack him', 369], ['Talk with him', 397])));
def(228, SK(362, 277, 'Roll two dice: equal to or less than your Skill'));
def(229, item('Holy Water'), iff(has('Silvered Stake'), 304, 189));
def(230, ch('A black iron-banded door east, and two side doors.', ['The north door (Doktor Faustus)', 255], ['The east door', 371], ['The south door', 8]));
def(231, fn('wraithRun'));
def(232, note('Forcewall: a sphere of force round you that moves with you; the book asks when you can use it.'), fn('ring102'));
def(233, ch('Ring the silver bell?', ['Ring it', 280], ['Go back down to the courtyard', 380]));
def(234, iff('f:kch', 25, 84));
def(235, item('Potion of Healing'), to(294));
def(236, fight(foe('River Snake', 6, 6), {key:'snake', skMod:-2, onRound:'snake2', postRound:'snakeCoil', win:383, note:'Up to your knees in water: \u22122 Skill.'}));
def(237, fn('kat237'));
def(238, ch('The Zombies keep their distance with knives and cleavers.', ['Slip past them into the main kitchen', 282], ['Attack the Zombies', 105], ['Go to the north door in the corridor', 332], ['Open the west door in the corridor', 221], ['Take the eastern side-passage', 353]));
def(239, sk(-1, 'the wasting disease'), to(313));
def(240, ch('A cluttered suite; a young man in a blue uniform marches up and down.', ['Attack him', [flag('wAtk'), to(322)]], ['Talk with him', 288], ['Open the east door opposite', 118, '!seen:118'], ['Open the door at the south end of the corridor', 252]));
def(241, st(-4, 'the magical flash'), flag('thMinor'), fight(foe('Minor Thassaloss', 8, 11), {key:'th241', bones:1, skMod:-2, postRound:'thMinor', win:55, note:'Half blinded: \u22122 Skill. Each round its ray costs you 1 Stamina on a roll of 1\u20133.'}));
def(242, end('dead', 'The Sage\u2019s dragon-headed crystal ball burns you down.'));
def(243, ch('A flare of light from under the brass doors.', ['Investigate the brass doors', 2], ['Run to the south door', 18, '!seen:18']));
def(244, ch('A comfortable reception room with wine and biscuits.', ['Try the red wine', 137], ['Try the white wine', 53], ['Try the biscuits', 4], ['Head for the west door', 45]));
def(245, end('dead', 'The mist smothers you.'));
def(246, ch('A young woman with a longbow; her bear blocks your way.', ['Fight the bear', 295], ['Talk your way out', 344]));
def(247, to(116));
def(248, FT(4, 80, 68));
def(249, gold(3), ch('You return to the corridor.', ['Open the door at the east end', 351], ['Follow the corridor round to the south', 166]));
def(250, ch('You slam the door on the wolves.', ['Head for the northern doors', 2], ['Open the door to the south', 18, '!seen:18']));
def(251, FA(-2, 'killing the harmless Alchemist'), lk(-2, 'killing the Alchemist'), to(373));
def(252, FT(3, 330, 316));
def(253, sk(-1, 'the blade in the frame'), st(-2, 'the blade'), to(382));
def(254, to(75));
def(255, ch('A mausoleum of surgical instruments, specimens and severed limbs.', ['Search this chamber', 313], ['Leave and open the east door', 371], ['Leave and open the south door', 8]));
def(256, ch('The eastern passageway.', ['Open the north door', 305], ['Open the door facing you', 351], ['Follow the corridor round to the south', 166]));
def(257, ch('An unmarked, scratched door.', ['Open this door', 338], ['Go back and head east', fn('lurk', {to:A(108)})], ['Go back and go south', fn('lurk', {to:A(161)})]));
def(258, ch('Doktor Karl Adenauer, the Sage, behind his crystal ball.', ['Attack him', 242], ['Talk to him', 75], ['Leave and return to the corridor', 181]));
def(259, end('fail', 'You lack the means to destroy the Count; he waits for you at the top of the Crypt steps.'));
def(260, st(-2, 'the wolf\u2019s bite'), to(309));
def(261, st(-2, 'rat-bites'), to(335));
def(262, ch('A skeleton, and a sealed brass bottle.', ['Open the bottle', 306], ['Open the Chancellor\u2019s tomb opposite', 359, '!seen:359'], ['Head east towards the T-junction', 230]));
def(263, fn('bs263'));
def(264, FT(4, 343, 381));
def(265, fight([foe('First Zombie', 6, 5), foe('Second Zombie', 7, 7)], {undead:1, win:311, note:'One at a time.'}));
def(266, AF('lyc'), to(314));
def(267, iff(has('Magic Sword') + '|has:Nightstar', 42, 245));
def(268, end('dead', 'The Count\u2019s fangs bite deep.'));
def(269, ch('The sleeping girl.', ['Try to wake her', 301], ['Search the room', 368], ['Leave, return to the entrance hall and open the north door', 101]));
def(270, ch('Nothing else of note.', ['Open the east door down the corridor', 227], ['Open the south door at its end', 319]));
def(271, item('Crypt Key'), FT(3, 98, 46));
def(272, st(-2, 'the fall from the coach'), luck(24, 370));
def(273, note('Jandor\u2019s Bolt: once, at any time in a fight, 6 damage to one undead creature.'), fn('ring102'));
def(274, ch('You resist the Count\u2019s charm.', ['Run at him with your sword', 26], ['Throw Holy Water at him', 216, 'has:Holy Water'], ['Cast a spell', 158], ['Take an item out of your backpack', 17]));
def(275, ch('The Zombies come at you with knives and cleavers.', ['Retreat and slam the door', 347], ['Fight in the doorway', 81]));
def(276, FT(6, 343, 381));
def(277, st(-1, 'a turned ankle'), to(362));
def(278, flag('jbleed'), to(239));
def(279, st(-1, 'the stone rat'), to(341));
def(280, to(337));
def(281, to(71));
def(282, prov(6), ch('Good food in the kitchen.', ['Turn to the number of the jar the Alchemist wants (169)', 169, 'f:jar'], ['Open the north door', 332], ['Open the west door', 221], ['Follow the eastern side-passage', 353]));
def(283, ch('You lock the armor in.', ['The door on the east side of the balcony', 302], ['The door at the far southern end', 244]));
def(284, end('dead', 'Without a magic weapon you cannot defeat the Count.'));
def(285, SK(383, 236, 'Roll two dice and add 2: equal to or less than your Skill', 2));
def(286, gold(7), item('Potion of Healing'), to(31));
def(287, st(-3, 'the electric shock'), to(229));
def(288, R6([[1, 1, 151], [6, 6, 322], [2, 5, 202]], 'Roll one die'));
def(289, to(244));
def(290, R6([[1, 4, [sk(-1, 'the Wraith\u2019s drain'), to(316)]], [5, 6, 316]], 'Roll one die: 1\u20134, the Wraith drains 1 Skill'));
def(291, to(196));
def(292, iff(has('Magic Sword') + '|has:Nightstar', 388, 340));
def(293, to(264));
def(294, ch('A carpeted corridor west from the landing.', ['Close this door and open the south one on the landing', 131, '!seen:131'], ['Open the north door nearest you', 182], ['Open the second north door', 267], ['Open the west door facing you', 34], ['Follow the corridor round to the south', 31]));
def(295, fight([foe('Brown Bear', 7, 8), foe('Forest Ranger', 10, 9)], {mode:'all', win:393, note:'After one round of the bear alone, the Ranger joins in. You must kill the bear first.'}));
def(296, ch('A crunching sound behind a door on the north side.', ['Open it', 241], ['Go straight to the landing', 191]));
def(297, st(-3, 'the change'), AF('lycM'), to(154));
def(298, fight(foe('Spectre', 10, 14), {undead:1, win:'298w'}));
def('298b', fight(foe('Spectre', 10, 12), {undead:1, win:'298w', note:'Your first blow: \u22122 Stamina to it.'}));
def('298w', R6([[6, 6, 389], [1, 5, 354]], 'Roll one die'));
def(299, ch('What will you use against the wolves?', ['Garlic', 349, 'has:Garlic'], ['The Count\u2019s Amulet', 398, 'has:Count\u2019s Amulet (worth 3 gold)'], ['Throw food to them', 39, 'prov>=1']));
def(300, ch('Nothing here.', ['Open the door at the east end', 351], ['Follow the corridor round to the south', 166]));
def(301, ch('The girl will not wake.', ['Kiss her to wake her', 327], ['Search the room instead', 368], ['Leave, return to the entrance hall and open the north door', 101]));
def(302, ch('A music room with a pipe-organ droning by itself; rats swarm on the balcony.', ['Close this door and stay inside', 391], ['Run for the north door', 335], ['Try to silence the organ', 37], ['Run for the door at the south end of the balcony', 171]));
def(303, to(75));
def(304, iff(has('Crucifix') + '|has:Shield of Faith', 104, 74));
def(305, iff(has('Magic Sword') + '|has:Nightstar', 355, 49));
def(306, ch('Fine old brandy: 4 Stamina.', ['Drink it now', fn('heal', {n:4})], ['Keep it for later', item('Brandy')]), ch('Boris knew a good pick-me-up.', ['Open the Chancellor\u2019s tomb', 359, '!seen:359'], ['Head for the T-junction', 230]));
def(307, ch('Gunthar\u2019s book of holy men and healers lies on a chair.', ['Take the Book of Healers', item('Book of Healers')], ['Leave it', []]), to(258));
def(308, end('dead', 'The slime turns you into a bat, awaiting your new master.'));
def(309, {t:'stD', d:'1d6+1', mul:2, why:'the wolf\u2019s bites', q:'Roll one die and add 1: the wolf bites you that many times (\u22122 each)'}, ch('The wolf turns to gas, then a bat, and flies to the Castle.', ['Get in the boat and cross', 138], ['Wade across the river', 187]));
def(310, end('dead', 'The Spectre drains the last of your life.'));
def(311, ch('A talking door with a claw for a handle tells you to leave.', ['Try to get past it', 342], ['Give up and go back to the courtyard', 380]));
def(312, COF, to(289));
def(313, fight(foe('Necrotic Jelly', 7, 9), {key:'jelly', onRound:'jelly2', postRound:'jellyBleed', win:184}));
def(314, ch('A golden amulet on the larger wolf\u2019s neck.', ['Take the Count\u2019s Amulet', item('Count\u2019s Amulet (worth 3 gold)')], ['Leave it', []]), to(362));
def(315, lk(1, 'the blade that missed'), to(382));
def(316, ch('A barred door with warding glyphs; something scratches beyond.', ['Open the door', 390], ['Retreat, go back and open the north door in the entrance hall', 101]));
def(317, iff(has('Book of Healers'), iff('anyAff', 375, 235), iff(has('Book of Swords (188)'), ch('Show Gunthar the Book of Swords.', ['Turn to the number of its magic page', 188]), 294)));
def(318, ch('The Alchemist will brew a cure for 8 Gold Pieces.', ['Pay 8 Gold Pieces', 79, 'afford:8'], ['You have some Treasure but not 8 Gold Pieces', 36, ['!afford:8', 'gold>=1']], ['Leave by the west door', 373]));
def(319, iff(has('Castellan\u2019s Keys'), 87, ch('The door is locked.', ['Try the east door nearby', 227])));
def(320, ch('Back in the corridor.', ['Open the north door', 267], ['Open the west door', 34], ['Follow the corridor round to the south', 31]));
def(321, FA(1, 'your Faith protected you'), to(362));
def(322, fight(foe('Wilhelm Heydrich', 8, 7), {win:[iff('f:wAtk', 379, 21)]}));
def(323, note('Luckspell: once, outside a fight, it restores 3 Luck.'), fn('ring102'));
def(324, iff('f:lyc', 7, iff('f:lycM', 386, 51)));
def(325, st(-2, 'the stone bat'), to(341));
def(326, ch('The courtyard of Castle Heydrich.', ['Head for the brass doors to the north', 2], ['Open the door in the south', 18], ['Open the upper west door', 377], ['Open the lower west door', 54], ['Head for the Crypt', 90]));
def(327, FT(5, 62, 16));
def(328, fn('heal', {n:4}), item('Nightstar'), FA(1, 'Nightstar'), lk(2, 'Nightstar'), to(82));
def('328b', item('Nightstar'), to(82));
def(329, ch('Katarina is annoyed.', ['Attack her', 71], ['Agree after all to kill her brother', 399]));
def(330, FT(3, 44, 124));
def(331, flag('ktry'), flag('ktryOk'), flag('kch'), flag('kagree'), to(227));
def(332, iff(has('Silver Key (378)'), ch('A small silvered lock.', ['Turn to the number on the Silver Key', 378]), ch('A small silvered lock; you have no key.', ['Open the west door', 221, '!seen:221'], ['Go down the eastern side-passage', 353])));
def(333, to(123));
def(334, flag('coil'), to(236));
def(335, R6([[1, 2, [st(-1, 'a rat-bite'), to(361)]], [3, 4, [st(-2, 'two rat-bites'), to(361)]], [5, 6, [st(-3, 'three rat-bites'), to(361)]]], 'Roll one die for the rat-bites'));
def(336, ch('The second drawer is locked and may be trapped.', ['Unlock it with a key', 219], ['Open the first drawer', 392, '!seen:392'], ['Open the coffer', 271]));
def(337, FA(1, 'renewed faith'), lk(1, 'renewed faith'), item('Magic Sword'), to(380));
def(338, ch('Siegfried lies in a crystal coffin.', ['Try to open the coffin', 384], ['Wait to see if anything happens', 229], ['Take the steps back up', fn('lurk', {to:A(224)})]));
def(339, iff('n:coffins>=2', 19, 357));
def(340, st(-2, 'the Shadow'), to(2));
def(341, FT(6, 274, 167));
def(342, stDieS('the door\u2019s blows'), ch('The door is broken; squeaking comes from above.', ['Press on upwards', 33], ['Go back down to the courtyard', 380]));
def(343, flag('ktry'), flag('katHit'), to('106f'));
def(344, st(-2, 'her arrow'), flag('vald'), prov(2), to(13));
def(345, st(-4, 'the broken promise'), to(196));
def(346, flag('gsFirst'), to(26));
def(347, SK(396, 190, 'Roll two dice: equal to or less than your Skill'));
def(348, iff('f:lyc', 297, iff('f:lycM', 204, 154)));
def(349, st(-2, 'the wolves'), to(103));
def(350, FA(1, 'the silvered chainmail'), lk(1, 'the silvered chainmail'), item('Silvered Chainmail'), to(191));
def(351, ch('A laboratory; a small green winged creature plays with a wand.', ['Attack it', 366], ['Talk to it', 9]));
def(352, flag('chest352'), to(320));
def(353, ch('A side-passage with a north door and a door at its end.', ['Open the north door', 307], ['Open the door at the end', 258]));
def(354, sk(-1, 'the Spectre\u2019s drain'), to(389));
def(355, ch('You storm out of the room.', ['Open the door at the junction', 351], ['Follow the corridor south', 166]));
def(356, to(341));
def(357, end('fail', 'The Count escapes to a secret coffin. You bring Nastassia home, but his reign of terror goes on.'));
def(358, ch('A sleeping dog by the stove, gold on the table and food.', ['Attack the dog', '40b'], ['Sneak past the dog', 89], ['Wade across the river', 187], ['Get into the boat', 138]));
def(359, ch('A half-rotten thing gnaws a bone by the door.', ['Fight it', 122], ['Get out and lock it in', 88]));
def(360, sk(-2, 'the Raven pecks out an eye'), AF('cRaven'), to(252));
def(361, gold(2), item('Ring of Regeneration'), iff('f:gun', SK(312, 289, 'Roll two dice and add 2: equal to or less than your Skill', 2), 289));
def(362, ch('Castle Heydrich in the moonlight.', ['Walk up and enter the front gates', 326], ['Walk round the outside', 50]));
def(363, ch('Katarina asks if you are here to kill Reiner.', ['Say yes', 399], ['Deny it', 329], ['Say you are here to rescue Nastassia', 281]));
def(364, ch('Two measures of brandy (4 Stamina each).', ['Drink both now', fn('heal', {n:8})], ['Drink one now and keep one', [fn('heal', {n:4}), item('Brandy')]], ['Keep both', [item('Brandy'), item('Brandy')]]), ch('A small silver mirror behind a drape.', ['Take the Silver Mirror', item('Silver Mirror')], ['Leave it', []]), to('364b'));
def('364b', ch('A slam and a shout from the east door opposite.', ['Open the northern door', 332], ['Go down the eastern side-passage', 353]));
def(365, fn('spectreRun'));
def(366, fight(foe('Homunculus', 8, 5, {dmg:3}), {win:57, note:'Its wand: \u22123 Stamina when it hits you.'}));
def(367, iff('f:cBat', 308, iff('f:cHealer', 278, 239)));
def(368, to(62));
def(369, fight(foe('Lothar', 9, 10), {win:234}));
def(370, end('dead', 'You fall over the precipice.'));
def(371, ch('A Major Thassaloss comes down the dank corridor.', ['Fight it', 22], ['Cast a spell at it', 93, 'f:sp_fw|f:sp_jb|f:sp_sh']));
def(372, fn('cnt372'));
def(373, ch('Back in the corridor.', ['Open the west door opposite the Alchemist\u2019s room', 240, '!seen:240'], ['Open the door at the far southern end', 252]));
def(374, ch('Siegfried says you must take the sword.', ['Agree', '328b'], ['Still refuse', 259]));
def(375, fn('cureOne'), ch('Gunthar has his book back.', ['Leave and open the west door on the landing', 294], ['Show him the Book of Swords: turn to the number of its magic page', 188, 'has:Book of Swords (188)']));
def(376, ch('Katarina will free the sword if you kill Lothar for her.', ['Agree to kill Lothar', 198], ['Refuse', 248]));
def(377, ch('A bare stable smelling of wolves.', ['Search this room', 5], ['Head for the Crypt', 90], ['Head for the brass northern doors', 2], ['Open the southern door', 18]));
def(378, item('Book of Swords (188)'), to(47));
def(379, FA(-2, 'killing Wilhelm'), lk(-2, 'killing Wilhelm'), to(21));
def(380, ch('Back in the courtyard.', ['Investigate the Crypt', 90, '!seen:90'], ['Head for the main north doors', 2]));
def(381, end('dead', 'Katarina\u2019s smile captivates you; you are her servant for ever.'));
def(382, COF, ch('The Count\u2019s bedroom: a safe and a writing-desk.', ['Open the safe', 271], ['Open the first desk drawer', 392], ['Open the second desk drawer', 336]));
def(383, iff('f:gsleep', ch('A forester dozes in his cottage.', ['Attack him', 27], ['Go in and talk with him', 126], ['Leave him and go on', 228]), ch('A forester dozes in his cottage; you must sleep here.', ['Attack him', 27], ['Go in and talk with him', 126])));
def(384, FT(5, 229, 287));
def(385, lk(1, 'the elven amulet'), ch('A lucky charm.', ['Try the east door along the corridor', 227], ['Try the south door at its end', 319]));
def(386, end('dead', 'You become a werewolf servant of the Count.'));
def(387, end('dead', 'Poisonous vapors; you pass out as the Count walks in.'));
def(388, fight(foe('Shadow', 8, 6), {undead:1, win:'388w'}));
def('388w', ch('The Shadow is destroyed.', ['The door to the south', 18, '!seen:18'], ['The brass doors to the north', 2]));
def(389, iff('f:thMinor', 333, 296));
def(390, FT(4, 30, 70));
def(391, st(-1, 'a rat-bite'), to(335));
def(392, gold(4), ch('Four Gold Pieces in the first drawer.', ['Open the second drawer', 336], ['Open the safe', 271]));
def(393, FA(-1, 'killing the forest guardian'), lk(-1, 'killing the Ranger'), prov(4), gold(3), st(-2, 'the cold rain'), to(13));
def(394, to(75));
def(395, st(-2, 'her dagger'), to('106f'));
def(396, ch('You get away.', ['Open the door opposite in the west wall', 221], ['Go to the north door at the end of the passage', 332], ['Go down the eastern side-passage', 353]));
def(397, iff('f:kat', iff('f:kagree', 345, 291), 247));
def(398, ch('The wolves cower from the amulet.', ['Open the brass northern doors', 2], ['Approach the Crypt', 90], ['Open the south door', 18]));
def(399, iff(has('Book of Swords (188)'), ch('Show Katarina the Book of Swords?', ['Turn to twice the number of its magic page', 376], ['Keep it to yourself', 119]), 119));
def(400, end('win', 'Katarina is dead and Castle Heydrich is cleansed. You lead Nastassia home.'));
const PG0 = 5, PGN = 122;
const PG = [0, 14, 14, 14, 14, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 18, 18, 18, 19, 19, 19, 19, 20, 20, 21, 21, 21, 21, 21, 21, 22, 22, 22, 22, 23, 24, 24, 24, 24, 25, 25, 25, 25, 26, 26, 27, 28, 28, 28, 28, 29, 29, 29, 29, 30, 30, 30, 31, 31, 31, 31, 31, 32, 32, 32, 32, 33, 33, 33, 33, 34, 34, 34, 35, 35, 35, 36, 36, 37, 37, 38, 38, 38, 38, 38, 38, 39, 39, 39, 39, 40, 40, 41, 41, 41, 41, 41, 42, 42, 42, 42, 42, 43, 44, 44, 44, 45, 45, 45, 45, 46, 46, 46, 46, 47, 47, 48, 48, 48, 49, 49, 49, 49, 50, 50, 50, 51, 51, 51, 51, 52, 52, 53, 53, 53, 53, 54, 54, 54, 55, 55, 55, 55, 55, 56, 56, 56, 56, 57, 58, 58, 58, 58, 59, 59, 59, 59, 59, 59, 60, 60, 61, 61, 61, 61, 61, 61, 61, 62, 62, 62, 62, 63, 63, 63, 64, 64, 64, 64, 65, 65, 65, 65, 65, 65, 66, 66, 66, 67, 67, 67, 67, 67, 67, 68, 68, 68, 68, 68, 68, 69, 69, 69, 70, 70, 70, 70, 71, 71, 71, 71, 72, 72, 73, 73, 73, 73, 74, 74, 74, 74, 75, 75, 76, 76, 76, 76, 76, 76, 77, 77, 77, 78, 78, 78, 78, 78, 79, 79, 79, 80, 81, 81, 81, 81, 82, 82, 82, 82, 82, 82, 83, 83, 83, 83, 84, 84, 85, 85, 85, 85, 85, 86, 86, 86, 86, 87, 87, 88, 88, 88, 88, 88, 88, 89, 89, 89, 89, 89, 89, 90, 91, 91, 91, 91, 91, 91, 92, 92, 92, 92, 92, 92, 92, 92, 93, 93, 93, 93, 93, 93, 93, 94, 94, 94, 95, 95, 95, 96, 96, 96, 96, 96, 97, 97, 98, 98, 98, 98, 98, 98, 99, 99, 99, 99, 99, 99, 100, 100, 100, 100, 100, 101, 101, 101, 101, 101, 102, 102, 102, 102, 103, 104, 104, 104, 105, 105, 105, 105, 105, 105, 106, 106, 107, 107, 107, 107, 107, 108, 109, 109, 109, 110, 110, 110, 111, 111, 111, 111, 111, 111, 112, 112, 112, 112, 113, 113, 113, 114, 114, 114, 114, 115, 116, 116, 116, 116, 116, 117, 117, 117, 117, 117, 117, 117, 118, 118, 118, 118, 118, 119];
const PE = [0, 14, 14, 14, 15, 15, 15, 16, 16, 16, 16, 16, 17, 17, 17, 18, 18, 19, 19, 19, 19, 20, 20, 20, 21, 21, 21, 21, 21, 22, 22, 22, 22, 23, 24, 24, 24, 24, 24, 25, 25, 25, 25, 26, 27, 27, 28, 28, 28, 28, 29, 29, 29, 30, 30, 30, 30, 31, 31, 31, 31, 31, 32, 32, 32, 32, 33, 33, 33, 34, 34, 34, 34, 35, 35, 36, 36, 37, 37, 37, 38, 38, 38, 38, 38, 38, 39, 39, 39, 40, 40, 41, 41, 41, 41, 41, 41, 42, 42, 42, 42, 43, 44, 44, 44, 44, 45, 45, 45, 45, 46, 46, 46, 47, 47, 47, 48, 48, 48, 49, 49, 49, 50, 50, 50, 51, 51, 51, 51, 51, 52, 52, 53, 53, 53, 54, 54, 54, 55, 55, 55, 55, 55, 55, 56, 56, 56, 57, 57, 58, 58, 58, 58, 59, 59, 59, 59, 59, 60, 60, 60, 61, 61, 61, 61, 61, 61, 61, 62, 62, 62, 63, 63, 63, 64, 64, 64, 64, 64, 65, 65, 65, 65, 65, 66, 66, 66, 66, 67, 67, 67, 67, 67, 67, 68, 68, 68, 68, 68, 69, 69, 69, 69, 70, 70, 70, 71, 71, 71, 71, 72, 72, 72, 73, 73, 73, 74, 74, 74, 74, 75, 75, 75, 76, 76, 76, 76, 76, 76, 77, 77, 77, 78, 78, 78, 78, 79, 79, 79, 80, 80, 81, 81, 81, 81, 82, 82, 82, 82, 82, 82, 83, 83, 83, 84, 84, 84, 85, 85, 85, 85, 85, 86, 86, 86, 87, 87, 87, 88, 88, 88, 88, 88, 88, 89, 89, 89, 89, 89, 90, 90, 91, 91, 91, 91, 91, 91, 92, 92, 92, 92, 92, 92, 92, 92, 93, 93, 93, 93, 93, 93, 94, 94, 94, 94, 95, 95, 95, 96, 96, 96, 96, 97, 97, 97, 98, 98, 98, 98, 98, 98, 99, 99, 99, 99, 99, 99, 100, 100, 100, 100, 100, 101, 101, 101, 101, 101, 102, 102, 102, 103, 103, 104, 104, 104, 105, 105, 105, 105, 105, 106, 106, 107, 107, 107, 107, 107, 108, 108, 109, 109, 109, 110, 110, 111, 111, 111, 111, 111, 111, 111, 112, 112, 112, 113, 113, 113, 113, 114, 114, 114, 115, 116, 116, 116, 116, 116, 116, 117, 117, 117, 117, 117, 117, 117, 118, 118, 118, 118, 119, 120];
const RULINGS = [
  ['Faith', 'Your Initial Faith is one die plus 3, rolled with your other scores. Where the book says to roll one die and add a number, the guide rolls it for you to tap and compares the total with your current Faith. Faith may rise above its Initial score.'],
  ['Treasure', 'Coins and small valuables are added to your Gold Pieces at the value the book gives. The Count\u2019s Amulet is kept as an item worth 3 Gold Pieces, because the wolf pen asks for it; it can also be spent as payment.'],
  ['Jandor\u2019s ring (102)', 'You roll three different spells. Greatstrike and Jandor\u2019s Bolt appear as buttons in fights (the Bolt only against undead foes); Trueheal and Luckspell can be cast between fights; Forcewall and Shatter are offered where the book asks for them. Each spell works once.'],
  ['Numbers you must remember', 'The Silver Key (378), the magic page of the Book of Swords (188, so half is 94 and twice is 376), the Alchemist\u2019s jar (169) and the coded plaque: the guide offers these numbers when the book asks for them.'],
  ['Fights where only the highest Attack Strength strikes (121, 237, 295)', 'The guide fights these as ordinary fights against several foes at once: each foe attacks you and you strike the one you choose (strike the bear first at 295). At 237 Nastassia strikes at Katarina, who ignores her.'],
  ['Returning past the Major Thassaloss (194)', 'If you held it off with Forcewall, then whenever you climb back up to the junction it is waiting, and you fight it (22) before you go on.'],
  ['The four actions (63)', 'The guide lists what you can do and counts the actions: a meal takes two, each drink or spell one, freeing Nastassia two, taking out an item one.'],
  ['The Count\u2019s Stamina', 'Damage from Holy Water, Jandor\u2019s Bolt and a free strike after the Silver Mirror comes off his 21 before the swordfight, and his Stamina carries through 28, 178 and 212.'],
  ['Afflictions', 'Slow-acting Poison takes 1 Stamina and 1 Initial Stamina at the start of every fight; the Curse of the Raven\u2019s lost 2 Skill comes back if it is cured; the Baobhan Sith\u2019s \u22122 Skill lasts three fights. Gunthar cures the one you choose.'],
  ['Magic arms and armor', 'Nightstar adds 1 to your Skill in fights (2 against the Count, the Vampire Mist and the Vampire Bat); the silvered chainmail adds 1 in fights. The Ring of Regeneration restores 2 Stamina after each fight you win.']
];
const dz2 = (k, d, q) => ({t:'dice', d, k, q});
const SPN = {fw:'Forcewall', gs:'Greatstrike', jb:'Jandor\u2019s Bolt', ls:'Luckspell', sh:'Shatter', th:'Trueheal'};
const SPSEC = {1:['fw', 232], 2:['gs', 160], 3:['jb', 273], 4:['ls', 323], 5:['sh', 222], 6:['th', 120]};
const AFN = {lyc:'Lycanthropy', lycM:'Major Lycanthropy', cHealer:'Curse of the Healer', cBat:'Curse of the Bat', poison:'Slow-acting Poison', cRaven:'Curse of the Raven'};
const magicW = c => hasI(c, 'Magic Sword') || hasI(c, 'Nightstar');
const midSave = (c, st, f) => { F0(c)._mid2 = {key:st.key, v:{foes:f.foes.map(x => x.st), champs:[], allies:(f.allies||[]).map(x => x.st), rnd:f.rnd}}; return fn('midRestore'); };
const fnx = {
  heal(c, s, h){ const b = num(c.st); c.st = Math.min(num(c.stI), b + num(s.n)); if(c.st > b) h.say(c, `+${num(c.st) - b} Stamina.`); return []; },
  faith(c, s, h){ const F = F0(c), b = num(F.faith); F.faith = Math.max(0, b + num(s.n)); h.say(c, `${s.n > 0 ? '+' : '\u2212'}${Math.abs(s.n)} Faith${s.why ? ' (' + s.why + ')' : ''}: Faith ${F.faith}.`); return []; },
  ftest(c, s, h){ const F = F0(c), t = num(F.ft) + num(s.add), ok = t <= num(F.faith); h.say(c, `${num(F.ft)} + ${s.add} = ${t} against your Faith of ${num(F.faith)}: ${ok ? 'your Faith holds' : 'your Faith fails'}.`); return ok ? s.y : s.n; },
  afflict(c, s, h){ const F = F0(c); if(s.k === 'lycM') delete F.lyc; if(s.k === 'poison' && F.stI0 == null) F.stI0 = num(c.stI); F[s.k] = 1; h.say(c, `Affliction: ${AFN[s.k]}.`); return []; },
  cure(c, s, h){ const F = F0(c); if(!F[s.k]) return []; delete F[s.k];
    if(s.k === 'cRaven'){ c.sk = num(c.sk) + 2; } if(s.k === 'poison' && F.stI0 != null){ c.stI = num(F.stI0); delete F.stI0; }
    h.say(c, `You are cured of ${AFN[s.k]}.`); return []; },
  cureOne(c, s, h){ const F = F0(c), have = Object.keys(AFN).filter(k => F[k]); if(!have.length) return [];
    if(have.length === 1) return [fn('cure', {k:have[0]})];
    return [ch('Gunthar will cure one Affliction. Which?', ...have.map(k => [AFN[k], [fn('cure', {k})]]))]; },
  coffin(c, s, h){ const F = F0(c); F.coffins = num(F.coffins) + 1; h.say(c, `Coffins destroyed: ${F.coffins}.`); return [fn('faith', {n:1, why:'destroying a coffin'})]; },
  lurk(c, s, h){ const F = F0(c); if(F.thLurk){ delete F.thLurk; h.say(c, 'The Major Thassaloss is waiting at the top of the steps.'); return [to(22)]; } return s.to; },
  act63(c, s, h){ const left = num(s.left); if(left <= 0) return [to(178)];
    const o = [], F = F0(c), nx = n => fn('act63', {left:left - n});
    if(left >= 2 && num(c.prov) > 0) o.push(['Eat a meal (two actions, +4 Stamina)', [prov(-1), fn('heal', {n:4}), nx(2)]]);
    if(hasI(c, 'Potion of Healing')) o.push(['Drink a Potion of Healing (+4)', [drop('Potion of Healing'), fn('heal', {n:4}), nx(1)]]);
    if(hasI(c, 'Brandy')) o.push(['Drink a measure of brandy (+4)', [drop('Brandy'), fn('heal', {n:4}), nx(1)]]);
    if(left >= 2 && hasI(c, 'Castellan\u2019s Keys') && !F.freed) o.push(['Free Nastassia with your keys (two actions)', [flag('freed'), nx(2)]]);
    if(F.sp_th) o.push(['Cast Trueheal', [fn('trueheal'), nx(1)]]);
    if(F.sp_ls) o.push(['Cast Luckspell', [fn('luckspell'), nx(1)]]);
    o.push(['Take an item out of your backpack (one action)', [nx(1)]]);
    o.push(['Do nothing more', [to(178)]]);
    return [ch(`${left} action${left === 1 ? '' : 's'} left before the Count returns.`, ...o)]; },
  trueheal(c, s, h){ delete F0(c).sp_th; return [fn('heal', {n:Math.ceil(num(c.stI) / 2)})]; },
  luckspell(c, s, h){ delete F0(c).sp_ls; const b = num(c.lk); c.lk = Math.min(num(c.lkI), b + 3); h.say(c, `Luckspell: +${num(c.lk) - b} Luck.`); return []; },
  sage75(c, s, h){ const F = F0(c), Q = [[146, 6, 'How to get into the library'], [254, 3, 'Where the Count can be found'], [209, 3, 'The Count\u2019s relatives in the Castle'], [185, 2, 'Nastassia, the missing girl'], [303, 2, 'What is in the Crypt'], [394, 2, 'Your Afflictions']];
    const o = Q.filter(q => !F['sq' + q[0]]).map(q => [`Ask about ${q[2]} (${q[1]} Gold Pieces)`, [pay(q[1]), flag('sq' + q[0]), to(q[0])], 'afford:' + q[1]]);
    o.push(['Leave the Sage', [iff(has('Silver Key (378)'), 332, 47)]]);
    return [ch('The Sage answers for payment in advance.', ...o)]; },
  ring102(c, s, h){ const F = F0(c), n = Object.keys(SPN).filter(k => F['sp_' + k] || F['spu_' + k]).length;
    if(num(F.ringN) >= 3) return [to(59)];
    return [dz2('rg', '1d6', `Roll one die for spell ${num(F.ringN) + 1} of 3 in the ring`), fn('ring2')]; },
  ring2(c, s, h){ const F = F0(c), r = num(F.rg), [k, sec] = SPSEC[r]; F.ringGot = F.ringGot || {};
    if(F.ringGot[r]){ h.say(c, `${SPN[k]} again: roll again.`); return [fn('ring102')]; }
    F.ringGot[r] = 1; F.ringN = num(F.ringN) + 1; F['sp_' + k] = 1; h.say(c, `The ring holds ${SPN[k]}.`);
    return [to(sec)]; },
  midRestore(c, s, h){ const F = F0(c), m = F._mid2; if(m){ F._mid = F._mid || {}; F._mid[m.key] = m.v; delete F._mid2; } return []; },
  kat106(c, s, h){ const F = F0(c), hit = !!F.katHit; delete F.katHit;
    return [fight(foe('Katarina Heydrich', 10, hit ? 8 : 10), {lowSt:5, lowTo:237, win:400, note:hit ? 'Your blow already cost her 2 Stamina. If your Stamina falls to 5 or less, Nastassia comes to your aid.' : 'If your Stamina falls to 5 or less, Nastassia comes to your aid.'})]; },
  kat237(c, s, h){ const k = Math.max(1, num(F0(c)._foeSt));
    return [fight(foe('Katarina Heydrich', 10, k), {mode:'all', allies:[{n:'Nastassia', sk:6, st:20}], win:400, note:'Nastassia fights at your side; Katarina strikes only at you.'})]; },
  bs150(c, s, h){ return [dz2('bsY', '2d6', 'Your Attack Strength roll'), dz2('bsB', '2d6', 'The Baobhan Sith\u2019s roll (her Skill is 9)'), fn('bs150b')]; },
  bs150b(c, s, h){ const F = F0(c), y = num(F.bsY) + num(c.sk), b = num(F.bsB) + 9;
    h.say(c, `Your Attack Strength ${y}, hers ${b}.`);
    if(y > b) return [flag('bsHit'), to(263)]; if(b > y) return [to(207)]; h.say(c, 'Equal: roll again.'); return [fn('bs150')]; },
  bsCurse(c, s, h){ F0(c).bsN = 3; h.say(c, '\u22122 Skill for this fight and the next two.'); return []; },
  bs263(c, s, h){ const F = F0(c), hit = !!F.bsHit; delete F.bsHit;
    return [fight(foe('Baobhan Sith', 9, hit ? 7 : 9), {undead:1, postRound:'thr', win:324, note:hit ? 'Your blow spoiled her spell: \u22122 Stamina to her.' : ''})]; },
  hw216(c, s, h){ return [dz2('hw', '1d6', 'Holy Water: roll one die and add 1 for the damage'), fn('hw216b')]; },
  hw216b(c, s, h){ const F = F0(c), d = num(F.hw) + 1; F.cntDmg = num(F.cntDmg) + d; c.inv = inv(c); const i = c.inv.indexOf('Holy Water'); if(i >= 0) c.inv.splice(i, 1);
    h.say(c, `The Holy Water burns the Count: \u2212${d} Stamina (${21 - F.cntDmg} left of 21).`);
    return [ch('What now?', ['Throw another vial of Holy Water', 216, 'has:Holy Water'], ['Attack with your sword', 26], ['Cast a spell', 158])]; },
  cntBolt(c, s, h){ const F = F0(c), d = num(F.jb76) >= 5 ? 3 : 6; F.cntDmg = num(F.cntDmg) + d; h.say(c, `Jandor\u2019s Bolt: \u2212${d} Stamina to the Count (${21 - F.cntDmg} left of 21).`); return []; },
  cnt372(c, s, h){ const F = F0(c); let d = num(F.cntDmg); if(F.mirStrike){ d += 2; delete F.mirStrike; h.say(c, 'Your free strike while he hesitates before the mirror: \u22122 Stamina.'); }
    return [fight(foe('Count Reiner Heydrich', 13, Math.max(1, 21 - d)), {vamp:1, undead:1, onRound:'cnt4', win:28, note:'If his Stamina falls to 4 or less, the fight stops.'})]; },
  cnt4(c, st, f, h){ const x = f.foes[0]; if(x.st <= 4){ F0(c).cntSt = Math.max(1, x.st); return [to(28)]; } },
  cnt178(c, s, h){ const F = F0(c), v = num(F.cntSt) + 8; F.cntSt = v;
    return [fight(foe('Count Reiner Heydrich', 13, v), {vamp:1, undead:1, onRound:'cnt4b', win:212, note:'He has regained 8 Stamina. If it falls to 4 or less again, he turns to biting.'})]; },
  cnt4b(c, st, f, h){ const x = f.foes[0]; if(x.st <= 4){ F0(c).cntSt = Math.max(1, x.st); return [to(212)]; } },
  cnt212(c, s, h){ const F = F0(c), d = F.cHealer ? 4 : 2;
    return [fight(foe('Count Reiner Heydrich', 11, Math.max(1, num(F.cntSt)), {dmg:d}), {vamp:1, undead:1, loseWounds:2, lose:268, win:[flag('cntDead'), to(339)], note:`He tries to bite your throat (Skill 11 for this). His bite costs ${d} Stamina; a second bite is fatal.`})]; },
  wraithRun(c, s, h){ return [dz2('wr', '1d6', 'Roll one die: the Wraith strikes your back that many times (\u22122 each)'), fn('wr2')]; },
  wr2(c, s, h){ const n = num(F0(c).wr); return [st(-2 * n, 'the Wraith'), R6([[1, 4, [sk(-1, 'the Wraith drains your life'), to(101)]], [5, 6, to(101)]], 'Roll one die: 1\u20134, the Wraith drains 1 Skill')]; },
  spectreRun(c, s, h){ const n = num(F0(c).sp208); return [st(-2 * n, 'the Spectre\u2019s blows'), sk(-1, 'the Spectre drains your life'), to(389)]; },
  goldAll(c, s, h){ c.gold = 0; c.inv = inv(c).filter(x => !/worth \d+ gold/i.test(x)); h.say(c, 'He takes all your Treasure.'); return []; },
  dropAll(c, s, h){ const b = inv(c).length; c.inv = inv(c).filter(x => x !== s.it); if(inv(c).length < b) h.say(c, `Your ${s.it} is lost.`); return []; },
  thMajor(c, st, f, r, h){ if(f.foes[0].st <= 0) return; if(!r) return {label:'The green ray: roll one die (6, you dodge it)', n:1};
    if(r[0] <= 5){ h.chg(c, 'st', -1, {why:'the freezing ray'}); if(num(c.st) <= 0) return 'dead'; } else h.say(c, 'You dodge the ray.'); },
  thMinor(c, st, f, r, h){ if(f.foes[0].st <= 0) return; if(!r) return {label:'The green ray: roll one die (4\u20136, you dodge it)', n:1};
    if(r[0] <= 3){ h.chg(c, 'st', -1, {why:'the numbing ray'}); if(num(c.st) <= 0) return 'dead'; } else h.say(c, 'You dodge the ray.'); },
  thr(c, st, f, r, h){ const F = F0(c); if(num(F.thr) > 0 && f.foes[0].st > 0){ F.thr = num(F.thr) - 1; h.chg(c, 'st', -1, {why:'your bleeding throat'}); if(num(c.st) <= 0) return 'dead'; } },
  mist(c, st, f, r, h){ const F = F0(c); if(num(F.bleed) > 0 && f.foes[0].st > 0){ h.chg(c, 'st', -num(F.bleed), {why:'the blood drain'}); if(num(c.st) <= 0) return 'dead'; } },
  mist2(c, st, f, h){ const F = F0(c); if(!F.mist165 && f.lost >= 2 && f.foes[0].st > 0){ F.mist165 = 1; return [midSave(c, st, f), to(165)]; } },
  weasel(c, st, f, r, h){ const F = F0(c); if(f.foes[0].st <= 0) return;
    if(F.wsBit){ h.chg(c, 'st', -1, {why:'the weasel\u2019s blood drain'}); return num(c.st) <= 0 ? 'dead' : undefined; }
    if(!r) return {label:'The Vampire Weasel: roll one die (5\u20136, it bites)', n:1};
    if(r[0] >= 5){ F.wsBit = 1; h.chg(c, 'st', -2, {why:'the weasel\u2019s bite'}); if(num(c.st) <= 0) return 'dead'; } else h.say(c, 'The weasel misses you.'); },
  bat2(c, st, f, h){ const F = F0(c); if(!F.bat85 && f.lost >= 2 && f.foes[0].st > 0){ F.bat85 = 1; return [midSave(c, st, f), to(85)]; } },
  weaselEnd(c, s, h){ const F = F0(c); if(F.wsBit){ delete F.wsBit; return [st(-3, 'the weasel\u2019s bite bleeding')]; } return []; },
  wolf2(c, st, f, h){ F0(c).w2bit = num(f.foes[1].wins); },
  wolf2s(c, st, f, h){ F0(c).w2bit = num(f.foes[0].wins); },
  snake2(c, st, f, h){ const F = F0(c); if(!F.coil && f.lost >= 2 && f.foes[0].st > 0){ return [midSave(c, st, f), to(334)]; } },
  snakeCoil(c, st, f, r, h){ const F = F0(c); if(F.coil && f.foes[0].st > 0){ h.chg(c, 'st', -1, {why:'the coils'}); if(num(c.st) <= 0) return 'dead'; } },
  jelly2(c, st, f, h){ const F = F0(c); if(!F.jel && f.lost >= 1 && f.foes[0].st > 0){ F.jel = 1; return [midSave(c, st, f), to(367)]; } },
  jellyBleed(c, st, f, r, h){ const F = F0(c); if(F.jbleed && f.foes[0].st > 0){ h.chg(c, 'st', -1, {why:'your reopened wound'}); if(num(c.st) <= 0) return 'dead'; } }
};
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), note('You carry a sword, a shield, leather armor, a lantern and a backpack with ten meals of Provisions. You have no gold.'), to(1));
const book0 = {id:'ff:38', sys:'ff', title:'Vault of the Vampire', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice:{}, rulings:[], prov0:10, potion:false, gold0:0,
  kit:['Sword', 'Shield', 'Leather Armor', 'Lantern', 'Backpack'],
  kitText:'A sword, a shield, leather armor, a lantern and a backpack with ten meals of Provisions. No gold and no potion. Your Faith is rolled as one die plus 3.',
  startLine:'The headless coachman of Count Reiner Heydrich has come for you; you mean to rescue Nastassia and destroy the Vampire.',
  onRoll(c){ const F = F0(c); F.faith = 1 + Math.floor(Math.random() * 6) + 3; F.faithI = F.faith; },
  begin(c){ const F = F0(c); if(F.faith == null){ F.faith = 1 + Math.floor(Math.random() * 6) + 3; F.faithI = F.faith; } F.coffins = num(F.coffins); },
  setupRows(c){ const F = F0(c); return F.faith != null ? [['Faith', String(F.faith) + ' (one die plus 3)']] : []; },
  onEnter(c, id){ const lf = c.g && c.g.lastFight; if(lf && lf.won > 0 && !lf.ring && num(F0(c)._foeSt) <= 0 && hasI(c, 'Ring of Regeneration')){ lf.ring = 1; return [note('The Ring of Regeneration surges with power.'), fn('heal', {n:2})]; } return []; },
  anyOpts(c){ if(c.g && c.g.fight) return []; const o = [], F = F0(c);
    if(hasI(c, 'Potion of Healing')) o.push(['Drink a Potion of Healing (+4 Stamina)', [drop('Potion of Healing'), fn('heal', {n:4})]]);
    if(hasI(c, 'Brandy')) o.push(['Drink a measure of brandy (+4 Stamina)', [drop('Brandy'), fn('heal', {n:4})]]);
    if(F.sp_th) o.push(['Cast Trueheal', [fn('trueheal')]]);
    if(F.sp_ls) o.push(['Cast Luckspell (+3 Luck)', [fn('luckspell')]]);
    return o; },
  fightStart(c, st, f, h){ const F = F0(c);
    if(F.poison){ c.st = num(c.st) - 1; c.stI = num(c.stI) - 1; h.say(c, 'The slow-acting poison: \u22121 Stamina and \u22121 Initial Stamina.'); }
    if(num(F.bsN) > 0){ f.skB = num(f.skB) - 2; F.bsN = num(F.bsN) - 1; h.say(c, 'The Baobhan Sith\u2019s spell: \u22122 Skill this fight.'); }
    if(F.gsFirst){ delete F.gsFirst; f.gsR = 1; h.say(c, 'Greatstrike is cast for your first blow.'); } },
  fightActs(c, st, f){ const F = F0(c), a = [];
    for(const [k, n] of (st.casts || [])) if(F['sp_' + k]) a.push({noRoll:true, label:`Cast ${SPN[k]}`, run(c2, f2, r, H){ delete F0(c2)['sp_' + k]; return [midSave(c2, st, f2), to(n)]; }});
    if(F.sp_gs && f.gsR !== f.rnd + 1) a.push({noRoll:true, label:'Cast Greatstrike for the next Attack Round (+4 damage if you win it)', run(c2, f2, r, H){ delete F0(c2).sp_gs; f2.gsR = f2.rnd + 1; H.say(c2, 'Greatstrike is cast.'); }});
    if(F.sp_jb && st.undead && !(st.casts || []).some(x => x[0] === 'jb')) a.push({n:1, label:'Cast Jandor\u2019s Bolt at it (6 damage to an undead foe)', hint:st.vamp ? 'The Count resists: on 5 or 6 only 3 damage' : 'Roll one die', run(c2, f2, r, H){ delete F0(c2).jb; delete F0(c2).sp_jb; const x = f2.foes.find(y => y.st > 0); if(!x) return; const d = st.vamp && r[0] >= 5 ? 3 : 6; x.st -= d; H.say(c2, `Jandor\u2019s Bolt strikes ${x.n}: \u2212${d}, Stamina ${Math.max(0, x.st)}.`); }});
    return a; },
  test(c, t){ const F = F0(c);
    if(t === 'anyAff') return Object.keys(AFN).some(k => F[k]);
    if(t === 'wasHit') return !!(c.g && c.g.lastFight && c.g.lastFight.lost > 0); },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk'){ let k = v; if(hasI(c, 'Nightstar')) k += st && (st.vamp || st.vampW) ? 2 : 1; if(hasI(c, 'Silvered Chainmail')) k += 1; if(st && st.key === 'snake' && F.coil) k -= 2; return k; }
    if(kind === 'dmg' && f && f.gsR === f.rnd){ f.gsR = -1; return v + 4; }
    return v; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['Faith', String(num(F.faith))]];
    const af = Object.keys(AFN).filter(k => F[k]).map(k => AFN[k]); if(af.length) r.push(['Afflictions', af.join(', ')]);
    const sp = Object.keys(SPN).filter(k => F['sp_' + k]).map(k => SPN[k]); if(sp.length) r.push(['Spells', sp.join(', ')]);
    if(num(F.coffins)) r.push(['Coffins destroyed', String(F.coffins)]);
    return r; }
};
window.BOOKS.ff38 = book0;
})();
