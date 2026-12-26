/* Jonathan Green, Howl of the Werewolf (Fighting Fantasy, Wizard Books 29, 2007). Sections 1 to 515.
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
const cw = w => flag('w' + w);
const chg = (n, why) => fn('chg', {n, why});
const chgR = (y, n, q, dice, add, lt) => fn('chgR', {y:A(y), n:A(n), q, dice:dice || 2, add:add || 0, lt:lt || 0});
const d3 = (y, n, q, dice, add) => fn('d3st', {y:A(y), n:A(n), q, dice:dice || 3, add:add || 0});
const note2 = n => flag('note', n);
const noted = () => K('noted');
def(1, ch('The pack closes in.', ['Turn your back on the wolf and run', 43], ['Stand your ground', 66], ['Charge the wolf', 147]));
def(2, ch('‘My sharpness! My pretty silverness!’', ['Throw the monster the Silver Dagger', 67], ['Keep a tight hold of it', 162]));
def(3, chg(1, 'the wolf inside you'), ch('‘We might have a place for you within our Carnivale.’', ['Accept the Master’s offer', 15], ['Decline his invitation', 509]));
def(4, ch('The Carnivale Hans spoke of.', ['Pay the entrance fee and go in now', 134], ['Wait until after dark and go in then', 238], ['Have nothing to do with the place', 26]));
def(5, ch('An evil presence lingers in the ruins.', ['Depart the ruins without delay', 38], ['Persist with your investigations', 249]));
def(6, ch('The Gibbet Tree.', ['Spend what remains of the night here', 131], ['Risk a night out on the moors', 466]));
def(7, ch('Which floor will you explore? (Not one you have already been to.)', ['The crypt', 297, '!v297'], ['The cellar', 138, '!v138'], ['The ground floor', 126, '!v126'], ['The first floor', 187, '!v187'], ['The second floor', 217, '!v217'], ['The third floor', 348, '!v348'], ['The fourth floor', 284, '!v284'], ['The fifth floor', 408, '!v408'], ['The sixth floor', 435, '!v435'], ['The seventh floor', 273, '!v273']));
def(8, chgR(64, 161, 'The singing over the pool: two dice against your Change score'));
def(9, ch('Three routes on from the small cave.', ['The tunnel with the musky animal smell', 433], ['The cobweb-plastered passageway', 415], ['The white quartz tunnel', 70]));
def(10, item('Silver Dagger'), cw('Deliugeb'), K('silverDagger'), to(350));
def(11, ch('A sturdy oak door, a lamp and a bell pull.', ['Ring the bell', 58], ['Look for another way in first', 23]));
def(12, st(-2, 'the belladonna'), chg(-1, 'the belladonna'), ch('The belladonna has slowed the curse.', ['Set off after the wolf pack', 473], ['Go in search of Grandmother Zekova', 302]));
def(13, chg(1, 'a restless night'), to(69));
def(14, K('hatch14'), ch('Which way out of the hatchery?', ['A wide, circular funnel', 122], ['A tunnel with its walls running with water', 405], ['A steeply inclined cleft', 31], ['A narrow, twisting passage', 415]));
def(15, st(4, 'two days’ rest'), lk(1, 'two days’ rest'), to(500));
def(16, fight([foe('First Giant Cockroach', 7, 6, {insect:1}), foe('Second Giant Cockroach', 6, 6, {insect:1})], {mode:'all', win:[ch('A passage runs left; another runs straight ahead.', ['Follow it left', 421], ['Take the passage straight ahead', 282])]}));
def(17, to(245));
def(18, fight(foe('Shuck', 7, 7), {fightStart:'shuck18', loseRow:3, loseRowTo:30, rounds:6, after:99, win:113}));
def(19, ch('‘Stranger, if you want to live, come with me.’', ['Follow the mangy beggar', 59], ['Prepare to face whatever is coming', 172], ['Try to hide without the beggar’s help', 204]));
def(20, sk(1, 'the curse', {init:true}), st(2, 'the curse', {init:true}), chg(1, 'the curse'), K('abil20'));
def(21, end('dead', 'You serve the Countess Isolde as her wolf-thrall.'));
def(22, lk(1, 'defeating the golem without a fight'), to(169));
def(23, ch('A grilled culvert at the foot of the wall.', ['Try the culvert', 39], ['Ring the bell', 58]));
def(24, luck(221, 121, 'Climb down the pit: Test your Luck'));
def(25, lk(-2, 'the change'), sk(1, 'the change', {init:true}), st(2, 'the change', {init:true}), K('wolfForm'), cw('Degnahc'), to(189));
def(26, chgR(134, 90, 'The Master’s gaze: two dice against your Change score'));
def(27, d3(128, 84, 'The peat bog: three dice against your Stamina'));
def(28, ch('A storm breaks over the farmstead.', ['Seek shelter at the farm', 53], ['Turn back to Vargenhof', 483]));
def(29, ch('Two routes east from Balci.', ['The open road to Vargenhof', 144], ['The track south-east into the forest', 508]));
def(30, end('dead', 'You fall from the escarpment.'));
def(31, ch('A pool of clear water.', ['Drink from the pool', 185, '!v185'], ['The tunnel through the hole in the floor', 97], ['The steeply inclined cleft', 14], ['The tunnel with the triangular entrance', 142], ['The winding corkscrew tunnel', 159], ['The green crystal-riven passage', 70]));
def(32, fight(foe('Black Werewolf', 7, 7, {were:1}), {win:229}));
def(33, to(214));
def(34, stDieS('the Curse of the Mirror'), chg(1, 'the Curse of the Mirror'), to(321));
def(35, st(-2, 'the bear’s paw'), fight(foe('Werebear', 8, 10, {were:1}), {onWound:'bear35', win:200}));
def(36, K('fall36'));
def(37, K('wolves37'));
def(38, K('vermin38'));
def(39, to(194));
def(40, ch('Ask Konrad about…', ['The Headless Highwayman', 179, '!v179'], ['The Shuck', 157, '!v157'], ['Strigoiva’s neighboring settlements', 132, '!v132'], ['The Howling', 109, '!v109'], ['Another matter (the codeword Avokez)', 61, 'wAvokez']));
const cave = (k, enc, exits) => def(k, iff('cv' + k, [], [flag('cv' + k)].concat(enc)), exits);
const lowGo = (at, go) => ({onRound:'foeLow', lowAt:at, lowGo:A(go)});
const woundCh = (n) => ({onWound:'wch', wchN:n});
def(41, cw('Egnarts'), to(167));
def(42, SK(208, 447, 'Approach the scything blade: Test your Skill'));
def(43, SK(191, 254, 'Spin away from the wolf: Test your Skill'));
def(44, ch('The cloistered courtyard.', ['Enter the Abbey church', 156], ['Try the door in the left-hand wall', 356], ['Turn right and escape the Abbey', 98]));
def(45, end('dead', 'The spiders overwhelm you.'));
def(46, ch('The crossroads in the forest.', ['North-east to Vargenhof', 490], ['South-east on the Maun path', 438]));
def(47, ch('The Dire Wolves pad towards you.', ['Use the Call of the Wild', 247, 'ab_call'], ['Fight them', [fight([foe('First Dire Wolf', 8, 8), foe('Second Dire Wolf', 5, 9)], {mode:'all', win:513})]]));
def(48, flag('tookFork'), to(239));
def(49, to(480));
def(50, lk(1, 'killing the crone'), ch('The crone’s kitchen.', ['Look at the crone’s book', 338, '!v338'], ['Sample the concoction', 119, '!v119'], ['Take the other passage from the entrance hall', 340], ['Climb the grand staircase to the double doors', 146]));
def(51, flag('ab_call'), note('Special ability: the Call of the Wild.'), noted());
def(52, fight(foe('Werebat', 8, 8, {were:1}), Object.assign({loseRow:2, loseRowTo:36, key:'bat52', win:68}, woundCh(2))));
def(53, ch('The neglected farm.', ['Straight along the muddy track to the farmyard', 420], ['Through the wheat-field to your left', 460], ['Across the muddy pasture to the right', 392], ['Turn back and leave', 483]));
def(54, K('shop54'), ch('When you have finished here:', ['Look around the market for practical equipment', 170], ['Join the hunting party outside the meeting hall', 201], ['Leave the town', 507]));
def(55, luck(272, 27, 'Lost on the moors: Test your Luck'));
def(56, ch('Two Fang Hounds bound at you.', ['Use the Call of the Wild', 71, 'ab_call'], ['Fight them', [fight([foe('First Fang Hound', 7, 6), foe('Second Fang Hound', 6, 7)], Object.assign({mode:'all', win:[K('hounds56'), to(102)]}, woundCh(3)))]]));
def(57, chg(1, 'the wolf-bite'), ch('‘Leave Strigoiva now!’', ['Do as he says', 202], ['Try to persuade him you mean no harm', 246]));
def(58, ch('A black-robed monk: ‘What brings you here this night?’', ['A lone traveler in need of shelter', 129], ['Admit you seek a cure for lycanthropy', 75]));
def(59, fight(foe('Wererat', 8, 6, {were:1}), Object.assign({win:390}, woundCh(2))));
def(60, st(-2, 'the flint'), to(6));
def(61, ch('Ask the headman about…', ['The House of Wulfen and Mad Prince Garoul', 283], ['The village of Wulfenstein', 318], ['Werewolves roaming the countryside', 339]));
def(62, ch('A fork curving sharply to the right.', ['Urge Katya to take it', 48], ['Keep to the main highway', 166]));
def(63, chgR(92, 78, 'The Hall of Mirrors: two dice against your Change score'));
def(64, SK(388, 213, 'The Daughters of the Drowned: Test your Skill, adding 2', 2));
def(65, fight(foe('Crone', 6, 6), Object.assign({onWound:'crone65'}, lowGo(2, 359))));
def(66, fight(foe('Black Wolf', 8, 9, {were:1}), Object.assign({rounds:2, after:271}, lowGo(7, 271))));
def(67, ch('The spider-creature fusses over the dagger.', ['Set fire to her webs (your lantern must work)', 125, 'lamp'], ['Turn tail and run', 498], ['Charge her', 252]));
def(68, ch('The Countess in her true form.', ['Use a Silver Cross or the Silver Candlesticks', 17, 'has:Silver Cross|has:Pair of Silver Candlesticks'], ['Defend yourself', 141]));
def(69, ch('The Carnivale at Balci: entry 2 Gold Pieces.', ['You have the codeword Retsis', 4, 'wRetsis'], ['Pay 2 Gold Pieces and go in', 134, ['!wRetsis', 'gold>=2']], ['Pass by into Balci', 26, '!wRetsis']));
cave(70, [], ch('The gallery of four tunnels.', ['The white quartz tunnel', 9], ['The blue crystal passage', 415], ['The green crystal path', 31], ['The narrower yellow crystal tunnel', 159], ['The wider tunnel with daylight at its end', 331]));
def(71, ch('The Fang Hounds flee.', ['You have the codeword Nethcir', 89, 'wNethcir'], ['You have not', 102, '!wNethcir']));
def(72, ch('Someone is moving about the inn.', ['Investigate', 429], ['Stay where you are', 13]));
def(73, K('vanRichten'), flag('alarm', 1), unflag('wNethcir'), to(56));
def(74, fight(foe('Werewarg', 7, 7, {were:1, undead:1}), Object.assign({win:[ch('The dungeons hold nothing more.', ['Take the other passage from the hall', 319], ['Climb the staircase to the second double doors', 146])]}, woundCh(2))));
def(75, ch('The herbalist’s elixir.', ['Down it in one go, as he says', 91], ['Do not', 108]));
def(76, lk(1, 'banishing the Highwayman'), luck(69, 466, 'A night on the moors: Test your Luck'));
def(77, SK(22, 152, 'Hurl the Iron Rod: Test your Skill'));
def(78, chg(1, 'paranoia'), cw('Eyuirts'), to(167));
def(79, flag('varcUp'), lk(-1, 'the spell’s failure'), to(150));
def(80, fight([foe('Mandibled Monk', 7, 7), foe('Mantis Monk', 8, 6)], {mode:'all', win:262}));
def(81, flag('wulfenVs'), lk(1, 'the Wulfen Sword’s power'), to(150));
def(82, ch('The market square.', ['Peruse the alchemist’s stall', 54], ['Look for practical equipment', 170], ['Join the hunting party outside the meeting hall', 201], ['Quit the town', 507]));
def(83, fight([foe('First Grinnygog', 6, 5, {construct:1}), foe('Second Grinnygog', 5, 6, {construct:1}), foe('Third Grinnygog', 7, 6, {construct:1}), foe('Fourth Grinnygog', 6, 5, {construct:1})], {mode:'all', win:143}));
def(84, end('dead', 'The bog swallows you.'));
def(85, gold(8), ch('A Silver Dagger in the goblin’s pack.', ['Take it', [item('Silver Dagger'), cw('Snilbog'), K('silverDagger')]], ['Leave it', []]), to(368));
def(86, K('cadaver86'));
def(87, chgR(363, 55, 'Lost on Fenmoor: two dice against your Change score'));
def(88, to(156));
def(89, fight(foe('Van Richten', 10, 9), {win:[lk(-1, 'killing the Vampire Hunter'), K('alarmUp'), ch('Van Richten is dead.', ['Go on with his mission against the Vampiress', 102], ['Return to your own quest', 240])]}));
def(90, ch('The village of Balci.', ['Buy a meal and a flagon of ale (2 Gold Pieces: up to 4 Stamina)', [gold(-2), flag('ate90'), st(4, 'a meal at Balci'), to(90)], ['gold>=2', '!f:ate90']], ['The road east to Vargenhof', 144], ['The track south-east to the forest', 508]));
def(91, to(16));
def(92, chg(1, 'the shock'), to(281));
def(93, end('dead', 'The Highwayman’s sabre finds your heart.'));
def(94, lk(1, 'Saint Crucius'), flag('maggotHalf'), to(426));
def(95, fight([foe('First Death’s Head Beetle', 6, 5, {insect:1}), foe('Second Death’s Head Beetle', 5, 5, {insect:1}), foe('Third Death’s Head Beetle', 6, 6, {insect:1}), foe('Fourth Death’s Head Beetle', 7, 6, {insect:1})], {mode:'all', front:2, win:136}));
def(96, st(-6, 'the phantom wolf'), ch('A parting of the ways beyond Strigoiva.', ['North', 160], ['East', 478], ['The track into the forest', 8]));
cave(97, [fight([foe('First Giant Jumping Spider', 7, 4, {insect:1}), foe('Second Giant Jumping Spider', 6, 5, {insect:1})], {fightStart:'jump97', onWound:'jumpW'})], ch('Which way out of the chimney-cave?', ['The tunnel with the moist breeze', 368], ['A narrow crawl-space', 122], ['A passage strewn with broken stones', 207], ['A pit-like hole in the floor', 31]));
def(98, fight(foe('Moth-Man', 7, 7), {win:500}));
def(99, to(367));
def(100, K('silent100'));
def(101, chgR(33, 214, 'The vault of the pit: two dice against your Change score'));
def(102, ch('The Tower of Maun: which floor will you explore?', ['The crypt', 297, '!v297'], ['The cellar', 138, '!v138'], ['The ground floor', 126, '!v126'], ['The first floor', 187, '!v187'], ['The second floor', 217, '!v217'], ['The third floor', 348, '!v348'], ['The fourth floor', 284, '!v284'], ['The fifth floor', 408, '!v408'], ['The sixth floor', 435, '!v435'], ['The seventh floor', 273, '!v273']));
def(103, ch('The ice sprite blocks your way.', ['You think you know its name', 118], ['Threaten it', 218], ['Try a less aggressive approach', 265]));
def(104, K('arrows104'));
def(105, chgR(225, 421, 'The spectral music: two dice against your Change score'));
def(106, flag('ab_vigour'), note('Special ability: Unnatural Vigour.'), noted());
def(107, fight(foe('Werebear', 8, 10, {were:1}), Object.assign({win:200}, woundCh(2))));
def(108, st(-2, 'the blow to your head'), to(16));
def(109, to(395));
def(110, end('dead', 'You fall into the Garou Gorge.'));
def(111, ch('The changing hand.', ['Throw it into the fire at once', 290], ['Take a closer look at it first', 139]));
def(112, ch('The Werebeast leaps at you.', ['Fire your crossbow or pistol', 49, 'shoot'], ['You cannot', 206, '!shoot']));
def(113, lk(1, 'the priest’s blessing'), chg(-2, 'the priest’s blessing'), cw('Nomed'), to(367));
def(114, lk(1, 'purging the Abbey'), to(500));
def(115, ch('‘You cannot kill what does not live!’', ['Destroy the symbol on the stable floor', 241], ['Snatch up the skull', 295], ['Run for it', 93]));
def(116, ch('‘Where are you from and what can we do for you?’', ['The truth: attacked by wolves in the backwoods', 57], ['Traveling from Pritzbad to Saarven and lost', 135], ['A sword-for-hire seeking an employer', 268]));
def(117, lk(1, 'reuniting Leisel and Hans'), to(167));
def(118, ch('Name the winter elemental.', ['Turn to its name as a number', [K('pz', {key:118, q:'The name as a number'})]], ['Threaten it', 218], ['Try something else', 265]));
def(119, K('heal119'), chg(-4, 'the healing broth'), ch('Hope yet for your cause.', ['Look at the book', 338, '!v338'], ['Take the other passage from the entrance hall', 340], ['Pass through the double doors at the top of the staircase', 146]));
def(120, ch('The golem lumbers at you.', ['Use your Iron Rod', 77, 'has:Iron Rod'], ['Rely on cold steel', 152]));
def(121, st(-3, 'the fall'), sk(-1, 'the fall'), to(221));
cave(122, [], ch('The dead Dwarf prospector.', ['Search his body', 266, '!v266'], ['The narrow crawl-space', 97], ['The wide circular tunnel', 14], ['The stalactite-hung passage', 442, '!web442']));
def(123, to(465));
def(124, fight(foe('Black Werewolf', 7, 7, {were:1}), {win:229}));
def(125, flag('web442'), ch('The cavern burns.', ['The tunnel of stalactites', 122], ['The stalagmite tunnel', 405], ['Quit the caves altogether', 331]));
def(126, prov(3), ch('The banqueting hall.', ['Take the pair of Silver Candlesticks', [item('Pair of Silver Candlesticks')], '!has:Pair of Silver Candlesticks'], ['Leave them', []]), to(7));
def(127, lk(1, 'the mirror’s gift'), item('Silver Dagger'), flag('castleDagger'), K('silverDagger'), to(321));
def(128, fight(foe('Will-o’-the-Wisp', 10, 6, {magic:1, dmg:3}), {win:342}));
def(129, ch('A bowl of broth from the monk.', ['Eat it', 145], ['Eat your own Provisions, or nothing, and settle down', 164]));
def(130, ch('A secret door in the map.', ['Climb the hidden staircase', 512], ['Leave the Map Room by the far door', 321]));
def(131, ch('‘Three Gold Pieces half board, one for just the room.’', ['Half board (3 Gold Pieces: up to 4 Stamina)', [gold(-3), st(4, 'ale and a cold chicken'), flag('room131')], 'gold>=3'], ['Just the room (1 Gold Piece)', [gold(-1), flag('room131')], 'gold>=1']), ch('The bar of The Gibbet Tree.', ['Retire to your room', 258], ['Speak to the landlord', 155, '!v155'], ['Speak to the barmaid', 188, '!v188'], ['Speak to the intense young man', 220, '!v220']));
def(132, to(395));
def(133, ch('The demon would raise Count Varcolac again.', ['You killed the Arch-Lycanthrope with the Wulfen Sword', 464, 'wulfenKill'], ['You did not', [end('dead', 'The Werewarg Prince of Lupravia rises and slays you.')], '!wulfenKill']));
def(134, gold(-2), ch('Which exhibit will you visit?', ['Madame Zelda, Mistress of Mystery', 149, '!v149'], ['The Hall of Mirrors', 63, '!v63'], ['The Cage', 445, '!v445'], ['Archer’s Arrows', 104, '!v104'], ['The puppet show', 430, '!v430'], ['Crookshanks’ Cabinet of Curiosities', 41, '!v41']));
def(135, luck(268, 57, 'Economical with the truth: Test your Luck'));
def(136, ch('A dagger hilt in a bowl of Leechworms.', ['Reach in and pull it out', 482], ['Return to the junction', 181]));
def(137, fight(foe('Changeling', 6, 5), Object.assign({win:493}, woundCh(1))));
def(138, ch('The wine cellar.', ['Drink some of the red wine', 153], ['Drink some of the clear spirit', 171], ['Leave and look elsewhere', 7]));
def(139, ch('A gold Signet Ring on the hand.', ['Keep the Signet Ring', [item('Signet Ring')]], ['Leave it', []]), to(290));
def(140, ch('Wulfenstein.', ['You have the codeword Aytak', 196, 'wAytak'], ['You have not', 19, '!wAytak']));
def(141, ch('The Vampiress attacks.', ['Fight with a Silver Dagger', 192, 'has:Silver Dagger'], ['You have no such weapon', 173, '!has:Silver Dagger']));
def(142, iff('cv142', [to(236)], [flag('cv142'), SK(292, 383, 'Creep through the meeting of tunnels: Test your Skill')]));
def(143, ch('Back on the road at twilight.', ['Make for the sanctuary among the peaks to the east', 12], ['Press on north towards Vargenhof and camp out', 98]));
def(144, note2(176), to(20));
def(145, st(4, 'the broth'), to(16));
def(146, ch('Two doors: the Map Room and the Music Room.', ['The Map Room', 180], ['The Music Room', 105]));
def(147, fight(foe('Black Wolf', 7, 8, {were:1}), Object.assign({first:'win', firstWhy:'You land the first blow.', rounds:2, after:271}, lowGo(7, 271))));
def(148, K('acid148'), to(426));
def(149, ch('‘Cross my palm with gold.’', ['Pay her', 224, 'gold>=1'], ['Leave the tent', 167]));
def(150, K('arch150'));
def(151, lk(-1, 'the Beast’s escape'), chg(1, 'the Beast’s escape'), to(507));
def(152, fight(foe('Golem Hulk', 9, 11, {construct:1}), {onWound:'golem152', win:169}));
def(153, chg(1, 'the taste of blood'), lk(-1, 'the taste of blood'), to(7));
def(154, fight(foe('The Malice', 8, 9, {magic:1}), {win:143}));
def(155, ch('‘Quiet night?’', ['Speak to the barmaid', 188, '!v188'], ['Speak to the young man', 220, '!v220'], ['Retire to your room', 258]));
def(156, luck(80, 439, 'Creep towards the sanctuary: Test your Luck'));
def(157, cw('Enirhs'), to(395));
def(158, ch('Three short corridors to three doors.', ['The door to your left', 428], ['The door straight ahead', 496], ['The door to your right', 310]));
cave(159, [], ch('A parting of the ways.', ['The winding corkscrew tunnel', 31], ['The pebble-strewn passage', 142], ['The yellow quartz shaft', 70]));
def(160, ch('The moors north of Strigoiva.', ['You have the codeword Enirhs', 511, 'wEnirhs'], ['You have not', 190, '!wEnirhs']));
def(161, SK(46, 64, 'The sorrowful song: Test your Skill'));
def(162, flag('widowDagger'), to(252));
def(163, fight(foe('Hunchback', 6, 7), Object.assign({skMod:-1, loseRow:2, loseRowTo:393, key:'igor'}, lowGo(5, 422))));
def(164, to(194));
def(165, to(260));
def(166, luck(239, 223, 'The wolves close in: Test your Luck'));
def(167, ch('Choose somewhere you have not been yet.', ['Madame Zelda, Mistress of Mystery', 149, '!v149'], ['The Hall of Mirrors', 63, '!v63'], ['The Cage', 445, '!v445'], ['Archer’s Arrows', 104, '!v104'], ['The puppet show', 430, '!v430'], ['Crookshanks’ Cabinet of Curiosities', 41, '!v41'], ['Leave the Carnivale', 186]));
def(168, lk(1, 'naming Shiversprite'), to(314));
def(169, K('igor169'));
def(170, K('shop170'), ch('When you have finished here:', ['Visit the alchemist’s stand', 54], ['Join the hunting party before the town hall', 201], ['Leave Vargenhof', 507]));
def(171, st(3, 'the vodka'), flag('vodkaSk'), flag('vodkaAS'), ch('The wine cellar.', ['Drink some of the red wine', 153, '!v153'], ['Leave the cellar', 7]));
def(172, fight([foe('First Werewarg', 7, 8, {were:1, undead:1}), foe('Second Werewarg', 8, 7, {were:1, undead:1})], Object.assign({mode:'all', win:390}, woundCh(2))));
def(173, end('dead', 'The Vampiress tears you apart.'));
def(174, ch('The Silver Sword in the water.', ['Reach in and take it', 267], ['Climb out of the well-pit', 154]));
def(175, chg(1, 'the Howling'), ch('A parting of the ways beyond Strigoiva.', ['North', 160], ['East', 478], ['The track into the forest', 8]));
def(176, ch('A storm is coming; a derelict windmill stands up a track.', ['Seek shelter in the windmill', 235], ['Brave the elements in the open', 198]));
def(177, ch('‘Will you take up that quest?’', ['Take it up', [flag('alarm', 0), flag('alarmOn'), to(56)]], ['Quit the village', 350]));
def(178, chg(-4, 'Vereticus’s potion'), lk(1, 'Vereticus’s potion'), prov(3), to(46));
def(179, to(395));
def(180, ch('The Map Room.', ['Look for the secret door (the paragraph less 50)', 130, 'secret183'], ['Pass through the door in the far wall', 321]));
def(181, to(356));
def(182, lk(-1, 'killing Van Richten'), gold(10), K('pick', {items:['Charm Necklace', 'Rapier', 'Flintlock Pistol']}), ch('A pouch of six Silver Bullets.', ['Take them', [fn('bullets', {k:'silverShot'})]], ['Leave them', []]), to(250));
def(183, lk(1, 'the crone’s secret'), flag('secret183'), ch('‘Now leave me in peace!’', ['Leave, as she demands', 467], ['Finish her first', 50]));
def(184, fight(foe('Arcanum Unbound', 10, 9), {win:197}));
def(185, st(3, 'the mineral water'), to(31));
def(186, ch('Leaving the Carnivale.', ['You have the codeword Retsis or Egnarts', 209, 'wRetsis|wEgnarts'], ['You have neither', 90, '!wRetsis|wEgnarts']));
def(187, ch('A corridor lined with armor and weapons.', ['Take a mace', 278, '!v278'], ['Take one of the shields', 203, '!v203'], ['Explore the rest of the tower', 7]));
def(188, to(258));
def(189, K('arch189'));
def(190, ch('A headless rider bears down on you.', ['Run for the inn', 60], ['Stand and face the rider', 462]));
def(191, K('wolves191'));
def(192, fight(foe('Vampiress', 10, 13, {undead:1}), Object.assign({loseRow:2, loseRowTo:228}, lowGo(4, 245))));
def(193, to(46));
def(194, ch('A flooded cave-chamber.', ['The pipe straight ahead', 227], ['The pipe to your left', 242], ['Explore this cave first', 211, '!v211']));
def(195, luck(12, 233, 'Into the night with Ulrich: Test your Luck'));
def(196, fight(foe('Werewarg', 7, 8, {were:1, undead:1}), Object.assign({win:387}, woundCh(2))));
def(197, ch('A shelf of bottled potions, untouched by the flames.', ['Take a closer look at them', 212], ['Flee', 291]));
def(198, ch('Two Lightning Sprites leap at you.', ['Fight them with your weapon (each hit you strike shocks you for 2 Stamina)', [fight([foe('First Lightning Sprite', 7, 4, {magic:1}), foe('Second Lightning Sprite', 6, 4, {magic:1})], {mode:'all', onHit:'shock198', win:500})]], ['Fight them unarmed (−1 Attack Strength)', [fight([foe('First Lightning Sprite', 7, 4, {magic:1}), foe('Second Lightning Sprite', 6, 4, {magic:1})], {mode:'all', unarmed:1, unarmedOk:1, win:500})]]));
def(199, st(-2, 'the mastiff'), sk(-1, 'the mastiff'), lk(-1, 'the mastiff'), to(62));
def(200, ch('Strigoiva lies ahead.', ['Enter the village', 116], ['Skirt round it by the road north', 160], ['By the road east', 478], ['By the track north-east into the forest', 8]));
def(201, ch('The Beast Hunt.', ['Join the hunt alone', 456], ['Join the larger party', 259], ['Explore the market square', 82, '!v82'], ['Leave the town', 507]));
def(202, ch('Beyond Strigoiva once more.', ['North', 160], ['East', 478], ['The track into the forest, north-east', 8]));
def(203, item('Shield'), ch('The armored corridor.', ['Take a mace', 278, '!v278'], ['Look elsewhere', 7]));
def(204, chgR(172, 345, 'Hiding in the doorway: two dice against your Change score'));
def(205, ch('Meg shrieks as you burst in.', ['Attack the witch', 274], ['Wipe out the markings on the floor', 241], ['Grab the skull', 295]));
def(206, fight(foe('Werebeast', 8, 11, {were:1}), Object.assign({quickSk:-1, onWound:'beast206', rounds:6, after:480}, lowGo(4, 480))));
cave(207, [], ch('Another junction.', ['The passage with puddles of water', 468], ['The passage of rough, broken stones', 97], ['The sandy-floored passage', 433]));
def(208, ch('A wax golem heaves towards you.', ['Escape, slamming the door', 321], ['Fight it', [fight(foe('Wax Golem', 8, 10, {construct:1}), {onHit:'wax208', win:264})]]));
def(209, ch('Something strange is going on in the Carnivale.', ['Sneak back after dark', 238], ['Do not', 90]));
def(210, ch('The Cadre Infernal.', ['You have a Silver Dagger', 165, 'has:Silver Dagger'], ['You have not', 260, '!has:Silver Dagger']));
def(211, fight(foe('Giant Tapeworm', 7, 6), {win:[ch('The detritus chamber.', ['The tunnel straight ahead', 227], ['The tunnel to your left', 242])]}));
def(212, ch('Three potions on the shelf.', ['The deep red, smoking potion', 231, '!v231'], ['The lurid green syrup', 253, '!v253'], ['The bottle that changes its hue', 277, '!v277'], ['Flee the burning building', 291]));
def(213, end('dead', 'The Daughters of the Drowned lure you to a watery grave.'));
def(214, ch('Something moves in the depths of the pit.', ['Climb down into the pit', 24], ['Leave these malign ruins', 83]));
def(215, fight(foe('Havoc Horse', 9, 9), {win:[ch('Out of the barn.', ['Into the farmhouse', 324], ['Away from this farm', 244])]}));
def(216, ch('The five daggers in a pentacle.', ['You have the codeword Deliugeb', 21, 'wDeliugeb'], ['You have not', 515, '!wDeliugeb']));
def(217, ch('A room of statues and a wall-length mirror.', ['Examine the mirror', 232, '!v232'], ['Leave the second floor', 7]));
def(218, fight(foe('Ice Sprite', 11, 6, {magic:1}), Object.assign({onWound:'ice218'}, lowGo(2, 237))));
def(219, ch('The Spider-Queen leaps at you.', ['Defend yourself with your sword', 252], ['Set fire to her webs with your lantern', 304, 'lamp'], ['Run for it', 45]));
def(220, cw('Retsis'), ch('Hans goes to bed.', ['Go to your own bed', 258], ['Talk to the landlord', 155, '!v155'], ['Talk to the barmaid', 188, '!v188']));
def(221, fight(foe('Lurking Horror', 9, 10), {win:174}));
def(222, chgR(251, 342, 'A demonic howl: two dice against your Change score'));
def(223, fight(foe('Gray Wolf', 7, 6), {quickSk:-1, win:239}));
def(224, gold(-1), cw('Dioterof'), to(167));
def(225, chg(1, 'the spectral music'), lk(-1, 'the spectral music'), to(321));
def(226, ch('Meg’s ritual in the stable.', ['Wait for her to finish', 308], ['Burst in now', 205]));
def(227, fight([foe('First Giant Centipede', 8, 7, {insect:1}), foe('Second Giant Centipede', 9, 7, {insect:1})], {win:341}));
def(228, st(-3, 'the Vampiress’s bite'), chg(1, 'the Vampiress’s bite'), K('vamp228'));
def(229, ch('Is the beast really dead?', ['Inspect the corpse more closely', 35], ['Go straight to Ulrich’s aid', 107]));
def(230, ch('The demon rises from the Count.', ['Your sword bears a name: turn to it as a number (A = 1 … Z = 26)', [K('pz', {key:230, q:'The name as a number'})], 'has:Wulfen Sword'], ['You have no such weapon', 150]));
def(231, st(6, 'the potion'), lk(1, 'the potion'), chg(-4, 'the potion'), ch('The flames spread.', ['Try one of the other potions', 337], ['Escape the blazing windmill', 291]));
def(232, fight(foe('Stone Griffin', 8, 9, {construct:1}), {fightStart:'griffin232', win:[K('alarmUp'), SK(269, 7, 'Inspect the mirror: Test your Skill')]}));
def(233, chg(1, 'the fever'), ch('No belladonna to be found.', ['Set off after the wolf pack', 473], ['Go in search of Grandmother Zekova', 302]));
def(234, ch('Music and firelight through the forest.', ['Go towards the music', 288], ['Keep on your way and camp elsewhere', 275]));
def(235, ch('The base of the windmill.', ['Search this level before sleeping', 256], ['Climb the staircase', 163], ['Settle down to sleep at once', 279]));
def(236, ch('Three exits.', ['The triangular tunnel', 31], ['The tunnel with green algae on its walls', 405], ['The pebble-strewn passage', 159]));
def(237, st(-3, 'the freezing whirlwind'), sk(-1, 'the freezing whirlwind'), to(314));
def(238, ch('A day in Balci.', ['A meal at the tavern (2 Gold Pieces: up to 4 Stamina)', [gold(-2), flag('ate238'), st(4, 'a meal at Balci'), to(238)], ['gold>=2', '!f:ate238']], ['Return to the Carnivale after dark', [ch('Voices approach: someone has broken in.', ['Stand your ground', 257], ['Hide in the large tent to your left', 370], ['Hide in the painted caravan to your right', 316])]]));
def(239, K('bridge239'));
def(240, fight(foe('Harpy', 7, 6), {win:350}));
def(241, to(76));
def(242, fight([foe('First Giant Fly', 6, 5, {insect:1}), foe('Second Giant Fly', 5, 6, {insect:1})], {mode:'all', win:261}));
def(243, gold(8), prov(2), fight(foe('Murder of Crows', 6, 12), {win:69}));
def(244, fight(foe('Werebeast', 8, 11, {were:1}), Object.assign({rounds:5, after:334}, woundCh(2), lowGo(5, 334))));
def(245, ch('The Countess dissolves into black mist.', ['You have destroyed two coffins in the tower', 263, 'n:coffins>=2'], ['You have destroyed one or none', 286, '!n:coffins>=2']));
def(246, fight(foe('Angry Mob', 7, 99), {dmg:0, winRow:2, winRowTo:202, rounds:6, after:202}));
def(247, to(513));
def(248, flag('ab_claw'), note('Special ability: Red in Tooth and Claw.'), noted());
def(249, ch('Steps down into a domed chamber.', ['Light your lantern, or see in the dark', 101, 'lamp|ab_night'], ['You cannot see your way', 38, '!lamp|ab_night']));
def(250, ch('Maun lies under a shadowy pall.', ['You have the codeword Nethcir', 391, 'wNethcir'], ['You have not', 413, '!wNethcir']));
def(251, d3(128, 84, 'The bog: three dice against your Stamina'));
def(252, fight(foe('Aranaea the Spider-Queen', 10, 12, {silverHurt:1}), {onWound:'spider252', fightStart:'widow252', win:364}));
def(253, chg(2, 'the green potion'), ch('The flames spread.', ['Try another of the potions', 337], ['Flee the building', 291]));
def(254, st(-4, 'the wolf’s teeth and claws'), to(111));
def(255, chgR(20, 52, 'The Countess’s piercing stare: two dice against your Change score'));
def(256, ch('A gleaming Iron Rod among the clutter.', ['Take it', [item('Iron Rod')]], ['Leave it', []]), ch('The base of the windmill.', ['Settle down to sleep', 279], ['Climb the staircase', 163]));
def(257, ch('‘You should think about giving yourself up.’', ['Give up', 281], ['Take on all three of them', 294]));
def(258, fight([foe('Table', 5, 6, {construct:1}), foe('Chair', 6, 4, {construct:1})], {mode:'all', win:72}));
def(259, ch('Alone in the darkening forest.', ['You have the Night Creature ability', 410, 'ab_night'], ['Test your Luck', [luck(410, 489, 'Test your Luck')], '!ab_night']));
def(260, ch('Vereticus’s elixir.', ['Ask him about the Cadre Infernal (the paragraph less 50)', 210, ['cadre328', '!v210']], ['Drink it', 178], ['Politely decline', 193]));
def(261, ch('A pool of Giant Maggots.', ['Risk crossing the maggot-pool', 293], ['Retrace your steps and take the other path', 227]));
def(262, ch('The Abbot-Maggot.', ['You have the word Stoggam', 365, ['wStoggam', '!v365']], ['Deal with it by cold steel', 426], ['You know a name: turn to it as a number (A = 1 … Z = 26)', [K('pz', {key:262, q:'The name as a number'})]], ['Run from it and the Abbey', 148]));
def(263, lk(2, 'destroying the Countess'), flag('isoldeDead'), ch('The Countess is destroyed.', ['Search her chambers for treasure', 325], ['Quit this place of evil', 346]));
def(264, ch('The black mirror’s inscription.', ['Ask for what you seek: turn to its name as a number (A = 1 … Z = 26)', [K('pz', {key:264, q:'What you seek, as a number'})]], ['Smash the mirror', 34], ['Return to the Map Room and go on', 321]));
def(265, ch('How will you rid yourself of the sprite?', ['Test your Skill', [SK(287, 218, 'Test your Skill')]], ['Test your Luck', [luck(299, 218, 'Test your Luck')]]));
def(266, item('Potion of Fortune'), to(122));
def(267, lk(1, 'finding the Wulfen Sword'), item('Wulfen Sword'), K('wulfenSword'), ch('The Wulfen Sword is yours.', ['Search the pool for more', 432], ['Climb out of the pit', 154]));
def(268, st(4, 'the mutton stew'), ch('‘Will you help rid us of our spectral tormentors?’', ['Stay and help against the Howling', 40], ['Do not', 434]));
def(269, {t:'count', k:'coffins', n:1}, K('alarmUp'), to(7));
def(270, K('bauer270'));
def(271, st(-2, 'the wolf’s fangs'), to(111));
def(272, chg(1, 'the screaming in the fog'), fight([foe('First Fog Devil', 8, 6, {magic:1}), foe('Second Fog Devil', 7, 6, {magic:1})], {mode:'all', win:222}));
def(273, chg(1, 'the moon'), K('bats273'));
def(274, fight(foe('Headless Highwayman', 8, 8, {undead:1}), {win:115}));
def(275, fight([foe('First Vampire Bat', 5, 4), foe('Second Vampire Bat', 6, 5)], {mode:'all', onWound:'rabies275', win:500}));
def(276, lk(1, 'the holy water'), fight(foe('Spectral Wolf', 7, 8, {undead:1}), {win:443}));
def(277, K('hue277'), ch('The flames spread.', ['Drink one of the other potions', 337], ['Leave the burning building', 291]));
def(278, item('Mace'), K('alarmUp'), fight(foe('Animated Armor', 8, 8, {construct:1, dmg:3}), {flee:{after:2, free:1, label:'Escape the suit of armor', to:7}, win:[ch('The armor lies in pieces.', ['Take down a shield', 203, '!v203'], ['Explore elsewhere', 7])]}));
def(279, st(-2, 'the cosh'), to(476));
def(280, fight(foe('Giant Toad', 6, 7), {onWound:'toad280', win:65}));
def(281, ch('‘What kind of person are you, to think the worst of us?’', ['You have the codeword Rellik', 418, 'wRellik'], ['Two dice and 2 against your Change score', [chgR(3, 509, 'Two dice and 2 against your Change score', 2, 2)], '!wRellik']));
def(282, fight(foe('Ghoul Rats', 6, 10, {undead:1}), {onWound:'plague282', win:362}));
def(283, to(395));
def(284, K('alarmUp'), cw('Dehctaw'), to(7));
def(285, lk(1, 'mastering the beast'), to(189));
def(286, lk(-1, 'the Countess’s escape'), cw('Daednu'), ch('Alone at the top of the tower.', ['Search the Countess’s chambers', 325], ['Quit this place of evil', 346]));
def(287, lk(1, 'driving off the sprite'), to(314));
def(288, chgR(336, 323, 'The gypsies’ music: two dice and 2 against your Change score', 2, 2));
def(289, ch('‘Tell me again about the creature that attacked you.’', ['You have a Signet Ring', 369, 'has:Signet Ring'], ['You have not', 326, '!has:Signet Ring']));
def(290, chg(3, 'despair'), ch('‘We could hunt the wolf, find belladonna, or seek Grandmother Zekova.’', ['Pursue the wolves', 473], ['Search the woods for belladonna', 195], ['Go in search of Grandmother Zekova', 302]));
def(291, to(500));
def(292, ch('The Giant Trapdoor Spider retreats into its hole.', ['Heave the stone aside and fight it', 514], ['Get away from here', 236]));
def(293, ch('Something under the slime knocks your foot.', ['Reach in and pick it up', 307], ['Keep going', 322]));
def(294, K('circus294'));
def(295, fight(foe('Headless Highwayman', 8, 8, {undead:1}), {win:76}));
def(296, ch('‘Try the Countess Isolde, or the Black Monks.’', ['Seek an audience with the Lady of Maun', 255], ['Press on and quit the village', 350]));
def(297, ch('The pitch-black crypt.', ['Enter with a lantern, the Night Creature ability or the codeword Nethcir', 320, 'lamp|ab_night|wNethcir'], ['Risk entering without', 309], ['Choose another floor', 7]));
def(298, ch('The leader of the spectral pack.', ['You dipped your sword in the water earlier', 276, 'holyDip'], ['You did not', 96, '!holyDip']));
def(299, to(314));
def(300, K('varc300'));
def(301, flag('knowShiver'), to(260));
def(302, ch('‘I would like to bleed you first.’', ['Let her bleed you first', 335], ['Refuse: just the belladonna potion', 358]));
def(303, st(-4, 'the lightning'), flag('mill303'), to(152));
def(304, SK(125, 252, 'Run for the webs: Test your Skill'));
def(305, flag('ab_night'), note('Special ability: Night Creature.'), noted());
def(306, fight([foe('First Wolf Bride', 7, 7, {were:1}), foe('Second Wolf Bride', 6, 7, {were:1}), foe('Third Wolf Bride', 7, 8, {were:1})], Object.assign({win:352}, woundCh(3))));
def(307, ch('A Silver Dagger in the slime.', ['Take it', [item('Silver Dagger'), cw('Stoggam'), K('silverDagger')]], ['Leave it', []]), st(-1, 'the acid slime'), to(322));
def(308, fight(foe('Headless Highwayman', 8, 8, {undead:1}), {win:115}));
def(309, end('dead', 'The ghouls of the crypt feast on you.'));
def(310, ch('A brass replica of a man with a keyhole over its heart.', ['Turn a Brass Key in the keyhole', 452, 'has:Brass Key'], ['Take the door ahead of you', 428], ['Take the door to your right', 496]));
def(311, to(465));
def(312, {t:'lose', n:1, q:'Give the brides something pretty'}, ch('‘Now, be on your way.’', ['Depart, as instructed', 352], ['Turn on the brides', 306]));
def(313, chg(-1, 'the book’s knowledge'), to(260));
def(314, to(250));
def(315, st(-2, 'the werewolf’s claws'), to(150));
def(316, fight(foe('Puppets', 6, 12, {construct:1}), {rounds:10, after:344, win:329}));
def(317, lk(1, 'stopping the automaton'), ch('Back to the junction.', ['The door now ahead of you', 428], ['The door to your right', 496]));
def(318, to(395));
def(319, ch('The castle kitchens and the crone.', ['Call out to her', 280], ['Enter and attack her', 65], ['Take the other passage from the entrance hall', 74], ['Climb the grand staircase to the double doors', 146]));
def(320, ch('Four zombies shamble towards you.', ['Leave the crypt at once', 7], ['Fight them', [fight([foe('First Zombie', 5, 6, {undead:1}), foe('Second Zombie', 6, 5, {undead:1}), foe('Third Zombie', 5, 5, {undead:1}), foe('Fourth Zombie', 6, 6, {undead:1})], {win:[K('alarmUp'), to(333)]})]]));
def(321, chgR(485, 158, 'The portrait of Count Varcolac: two dice against your Change score'));
def(322, to(341));
def(323, st(4, 'roast rabbit and vodka'), R6([[1, 2, 353], [3, 4, 366], [5, 6, 378]], 'Your backpack feels different: one die'));
def(324, st(3, 'turnip soup'), ch('The Changeling in the cradle.', ['Challenge it outright', 270], ['Use cunning', 468]));
def(325, gold(20), K('pick', {items:['Gilt Mirror', 'Brass telescope', 'Lodestone', 'Silver Dagger']}), to(346));
def(326, to(124));
def(327, st(-2, 'the werewolf’s claws'), to(150));
def(328, flag('cadre328'), ch('Vereticus has not yet returned.', ['Lycanthropy: The Curse of the Werewolf', 313], ['Grymm’s Folk-lore of Lupravia', 301]));
def(329, ch('Out under the moon again.', ['Flee the Carnivale', 29], ['Persist in your investigation', 281]));
def(330, ch('A slanting cave mouth below Sundered Peak.', ['Turn back', 244], ['Enter now with your lantern', 70, 'lamp|ab_night'], ['Wait for nightfall to surprise the creature', 45, 'lamp|ab_night']));
def(331, to(244));
def(332, ch('‘Will you join me in my quest?’', ['Agree to help Van Richten', 379], ['Decline', 419]));
def(333, ch('An empty blackwood coffin on a granite plinth.', ['Destroy it', [{t:'count', k:'coffins', n:1}]], ['Leave it', []]), to(7));
def(334, cw('Aytak'), ch('Which of the five men is the Werebeast?', ['Veteran hunter Johannes', 453], ['Gregor the blacksmith', 377], ['Trapper Sorn', 504], ['Burgomaster Straub', 62], ['Piotr, Master of the Hounds', 199]));
def(335, st(-3, 'the bleeding'), chg(-2, 'Zekova’s potion'), to(382));
def(336, to(323));
def(337, end('dead', 'The floor burns through and you fall into the fire.'));
def(338, item('Cook Book'), ch('The crone’s Cook Book: a Transfiguration Spell on page 79.', ['Sample her concoction', 119, '!v119'], ['Take the other passage from the entrance hall', 340], ['Climb the grand staircase to the double doors', 146]));
def(339, luck(395, 355, 'Fob Konrad off: Test your Luck'));
def(340, ch('An animal’s den of a castle.', ['Go down the steps', 74], ['Return to the hall and take the left-hand passage', 319], ['Return to the hall and climb the staircase', 146]));
def(341, ch('A junction past the grate.', ['The passage to the right', 282], ['Straight ahead along the torch-lit tunnel', 421]));
def(342, chgR(389, 18, 'The demon dog: two dice against your Change score'));
def(343, to(260));
def(344, end('dead', 'You become a puppet in the Puppetmaster’s show.'));
def(345, to(390));
def(346, ch('Out of the Tower of Maun.', ['You have the codeword Daednu', 360, 'wDaednu'], ['You have not', 373, '!wDaednu']));
def(347, ch('Gold glints among the bones in the pool.', ['Dive back down for the treasure', 414], ['Climb out and go on through the woods', 499]));
def(348, ch('A scratching behind a door on the third floor.', ['Open it', 361], ['Leave well alone', 7]));
def(349, K('gift349'));
def(350, ch('The road splits in the hills.', ['Seek shelter at the citadel to the east', 11], ['Investigate the ruins to the west', 5], ['Keep on towards Vargenhof', 98]));
def(351, end('dead', 'You fall into the Garou Gorge.'));
def(352, ch('Count Varcolac: ‘Bow before me.’', ['Bow, hoping to strike when his guard is down', 441], ['Draw your weapon', 47]));
def(353, flag('vodkaTots', 3), prov(2), lk(1, 'the gypsies’ gifts'), to(500));
def(354, flag('ab_cursed'), st(-4, 'the Cursed Bloodline'), chg(1, 'the Cursed Bloodline'), note('Special ability: the Cursed Bloodline.'), noted());
def(355, chg(1, 'the wolf-bite'), to(246));
def(356, ch('The Abbey’s archive.', ['Leave by the other door', 88], ['Linger a while among the records', 401]));
def(357, ch('Four tomes catch your attention.', ['The Fall of the House of Wulfen', 343], ['Evil and Excess: A History of the Cadre Infernal', 328], ['Lycanthropy: The Curse of the Werewolf', 313], ['Grymm’s Folk-lore of Lupravia', 301]));
def(358, chg(-1, 'Zekova’s potion'), to(382));
def(359, ch('‘Spare me and I can help you!’', ['Let the witch live', 183], ['Finish her now', 50]));
def(360, fight(foe('Vampire-Wraith', 8, 6, {undead:1}), {noLossTo:397, win:[lk(1, 'an unscathed victory'), to(373)]}));
def(361, ch('Something glints in the ravens’ roost.', ['Risk entering to claim it', 375], ['Leave the third floor', 7]));
def(362, ch('A passage leads left and right from the stairs.', ['Left', 44], ['Right', 406]));
def(363, to(342));
def(364, K('hoard364'), lk(1, 'the Spider-Queen’s hoard'), ch('A king’s ransom.', ['Leave the caves altogether', 331], ['The stalactite-hung tunnel', 122], ['The stalagmite tunnel', 405]));
def(365, flag('stoggamDagger'), to(262));
def(366, K('robbed366'), lk(-1, 'the gypsies’ theft'), to(500));
def(367, st(3, 'the priest’s broth'), ch('‘What brings you to the shrine?’', ['You are cursed with lycanthropy and seek a cure', 386], ['You quest to rid the land of evil and seek holy aid', 404]));
cave(368, [], ch('A chamber of cobwebs and two web-wrapped bodies.', ['Search the bodies', 85, '!v85'], ['The tunnel with a damp breeze', 97], ['The tunnel with a seam of black stone', 433], ['The puddle-floored passage', 207]));
def(369, cw('Avokez'), to(124));
def(370, fight(foe('Serpensa the Snakewoman', 9, 9), {onWound:'snake370', fightStart:'coils370', win:385}));
def(371, ch('Which book will you peruse?', ['Evil and Excess: A History of the Cadre Infernal', 328], ['Lycanthropy: The Curse of the Werewolf', 313], ['Grymm’s Folk-lore of Lupravia', 301]));
def(372, SK([K('bolt372')], [], 'Shoot the crossbow at Varcolac: Test your Skill'), to(150));
def(373, to(350));
def(374, st(-2, 'the ghostly bullet'), to(501));
def(375, fight(foe('Unkindness of Ravens', 7, 8), {win:[K('alarmUp'), gold(10), ch('A closed Silver Locket among the filth.', ['Open the locket', 394], ['Take the locket and leave', [item('Silver Locket'), to(7)]])]}));
def(376, st(-4, 'the silver bullet'), sk(-1, 'the silver bullet'), lk(-1, 'the silver bullet'), to(398));
def(377, lk(-1, 'striking the wrong man'), st(-2, 'the Beast’s talons'), to(62));
def(378, ch('A Moonstone Amulet in your pack.', ['Keep it', [item('Moonstone Amulet')]], ['Leave it', []]), to(500));
def(379, lk(1, 'Van Richten’s renewed hope'), item('Flintlock Pistol'), flag('silverShot', 6), cw('Nethcir'), to(250));
def(380, end('dead', 'The coach plunges into the chasm.'));
def(381, st(-2, 'the bride’s bite'), sk(-1, 'the bride’s bite'), to(306));
def(382, chgR(416, 37, 'The voice at the door: two dice against your Change score'));
def(383, st(-2, 'the spider’s fangs'), fight(foe('Giant Trapdoor Spider', 7, 8, {insect:1}), {win:236}));
def(384, ch('Which book from Vereticus’s library?', ['The Fall of the House of Wulfen', 343], ['Lycanthropy: The Curse of the Werewolf', 313], ['Grymm’s Folk-lore of Lupravia', 301]));
def(385, lk(1, 'slaying Serpensa'), cw('Rellik'), ch('Someone must have heard the struggle.', ['Flee the Carnivale now', 29], ['Search the tent first', 402]));
def(386, st(-2, 'the banishing curse'), lk(-1, 'the banishing curse'), chg(1, 'the banishing curse'), ch('Blackbirds circle to the north.', ['Take a diversion north', 243], ['Continue east to the road', 69]));
def(387, ch('Katya’s crossbow and six silver-tipped quarrels.', ['Take them', [item('Crossbow'), flag('quarrels', 6), flag('silverQuarrels', 1)]], ['Leave them', []]), to(510));
def(388, fight(foe('Water-Wyrd', 7, 7), {fightStart:'wyrd388', onRound:'drown388', win:347}));
def(389, flag('shuckWeak'), to(18));
def(390, to(510));
def(391, ch('Van Richten waits at Doktor Kafka’s house.', ['Look for the house of Doktor Kafka', 412], ['Pass through Maun and go on', 350]));
def(392, fight(foe('Bovine Beast', 8, 9), {quickSk:-1, vigourOk:1, win:420}));
def(393, st(-2, 'the fall down the stairs'), to(476));
def(394, K('alarmUp'), cw('Dehctaw'), to(7));
def(395, ch('The villagers dip their weapons in the stone bowl.', ['Dip the tip of your sword in the water', 407], ['Splash some of the water on your face', 437], ['Do neither and follow the others', 497]));
def(396, lk(1, 'the falling stalactite'), ch('The Spider-Queen is dead.', ['Return to search her chamber', 364], ['Go on', 122]));
def(397, R6([[1, 4, [sk(-1, 'the wraith’s touch'), to(373)]], [5, 6, 373]], 'The wraith’s chilling touch: one die'));
def(398, fight(foe('Vampire Hunter', 10, 9), {win:182}));
def(399, end('dead', 'The demon takes you as its new host.'));
def(400, note('The Flintlock Pistol rules: the guide offers your shots before each fight.'), end('dead', 'This paragraph is a rule, not a place in the story.'));
def(401, flag('crucius'), fight([foe('First Vermis Libris', 7, 7), foe('Second Vermis Libris', 8, 6)], {win:88}));
def(402, ch('A Silver Dagger in the Snakewoman’s cage.', ['Take it', [item('Silver Dagger'), K('silverDagger')]], ['Leave it', []]), ch('You leave the tent.', ['Leave the Carnivale', 29], ['Explore further', 281]));
def(403, ch('Vereticus’s library.', ['You have both Avokez and Dioterof', 357, ['wAvokez', 'wDioterof']], ['You have the codeword Avokez', 384, ['wAvokez', '!wDioterof']], ['You have the codeword Dioterof', 371, ['wDioterof', '!wAvokez']], ['Lycanthropy: The Curse of the Werewolf', 313, '!wAvokez|wDioterof'], ['Grymm’s Folk-lore of Lupravia', 301, '!wAvokez|wDioterof']));
def(404, chgR(386, 425, 'Corran senses your aura: two dice, under your Change score', 2, 0, 1));
def(405, K('swarm405'), ch('Another junction in the spider tunnels.', ['The stalagmite-filled tunnel', 442, '!web442'], ['The tunnel covered with green algae', 142], ['The tunnel with its walls running with water', 14], ['The subterranean tunnel under one wall', 433]));
def(406, fight(foe('Cockroach Monk', 8, 8), {win:44}));
def(407, flag('holyDip'), ch('Your blade in the icy water.', ['Splash some of the water on your face', 437], ['Follow Konrad and the villagers', 497]));
def(408, ch('A chapel and a jewelled chalice of water.', ['Drink from the chalice', 424, '!v424'], ['Leave the chapel', 7]));
def(409, luck(289, 32, 'The old woman lies on the floor: Test your Luck'));
def(410, ch('A wolfhound leaps at you.', ['Terrify it with the Call of the Wild', 151, 'ab_call'], ['Fight it', [fight(foe('Wolfhound', 7, 6), {win:151})]]));
def(411, lk(-1, 'the Highwayman’s mockery'), to(6));
def(412, ch('‘Which Order was he a member of?’', ['You know: turn to its name as a number (A = 1 … Z = 26)', [K('pz', {key:412, q:'The Order’s name as a number'})]], ['You have no idea', 350]));
def(413, ch('The sad village of Maun.', ['Talk to the blacksmith', 296], ['Talk to the priest', 177], ['Press on and leave Maun', 350]));
def(414, K('gold414'), luck(499, 431, 'Back to the surface: Test your Luck'));
cave(415, [K('tangle415')], ch('Which way out of the cavern of wonder?', ['The narrow twisting tunnel', 14], ['The heavily cobwebbed passage', 9], ['The wide cleft with a seam of blue crystal', 70]));
def(416, fight(foe('Lunatic', 7, 9, {were:1}), Object.assign({rounds:3, after:457}, lowGo(6, 457))));
def(417, lk(-1, 'the scholar’s death'), to(46));
def(418, end('dead', 'Carnivale justice: the knife-thrower does not miss.'));
def(419, lk(-1, 'letting Van Richten down'), chg(1, 'letting Van Richten down'), to(250));
def(420, ch('The farmyard.', ['The farmhouse', 324], ['The barn', 215]));
def(421, ch('A room carpeted with fungi.', ['Run across', 446], ['Creep carefully across', 461], ['Return to the last junction and go the other way', 282]));
def(422, luck(120, 454, 'The lightning strikes: Test your Luck'));
def(423, end('dead', 'You become Count Varcolac’s wolf-thrall.'));
def(424, {t:'restore', a:['st', 'sk', 'lk']}, chg(-2, 'the Elixir of Life'), fight(foe('Glass Knight', 9, 7, {construct:1}), {onHit:'glass424', win:[K('alarmUp'), to(7)]}));
def(425, st(-2, 'the holy water'), K('well425'), lk(1, 'the saint’s blessing'), ch('Corran eyes you suspiciously.', ['You have the codeword Nomed', 455, 'wNomed'], ['You have not', 484, '!wNomed']));
def(426, K('maggot426'));
def(427, chgR(123, 506, 'Under the pistol: two dice against your Change score'));
def(428, ch('Castle Wulfen’s library.', ['Open the book of demons', 100, '!v100'], ['The door now to your left', 496], ['The door ahead of you', 310]));
def(429, ch('An empty room, a candle, a chest.', ['Enter and explore', 449], ['Follow the midnight wanderer', 226]));
def(430, cw('Egnarts'), to(167));
def(431, end('dead', 'The Drowning Pool claims you.'));
def(432, K('pick', {items:['Silver Mirror', 'Ebon Wand', 'Bloodstone Amulet', 'Garnet Ring']}), fight(foe('Regenerating Tentacle', 7, 4), {win:154}));
cave(433, [fight(foe('Giant Wolf Spider', 8, 7, {insect:1}), {})], ch('Which way out of the rocky chamber?', ['The tunnel with a seam of black stone', 368], ['The sandy-floored tunnel', 207], ['The subterranean tunnel under one wall', 405], ['The musky-smelling tunnel', 9]));
def(434, gold(-3), chg(1, 'the eerie howling'), ch('Leaving Strigoiva.', ['North', 160], ['East', 478], ['The track into the forest', 8]));
def(435, R6([[1, 1, [K('alarmVs', {n:1})]], [2, 2, [K('alarmVs', {n:2})]], [3, 3, [K('alarmVs', {n:3})]], [4, 4, [K('alarmVs', {n:4})]], [5, 5, [K('alarmVs', {n:5})]], [6, 6, [K('alarmVs', {n:6})]]], 'The lair of the Lady of Maun: one die against your Alarm score'));
def(436, chg(2, 'the father’s curse'), st(-2, 'the father’s curse'), lk(-1, 'the father’s curse'), chgR(417, 46, 'Two dice against your Change score'));
def(437, st(-2, 'the holy water'), lk(-1, 'the holy water'), to(497));
def(438, note2(103), to(20));
def(439, chgR(491, 474, 'The Abbot’s sacrament: two dice against your Change score'));
def(440, ch('‘I would like to bleed you first.’', ['Let her bleed you first', 335], ['Refuse: just the potion', 358]));
const loseD = (add, go, q) => R6([1, 2, 3, 4, 5, 6].map(n => [n, n, [st(-(n + add), q), to(go)]]), 'Roll one die and add ' + add);
def(441, chgR(423, 247, 'Reveal your true form: three dice against your Change score', 3));
def(442, ch('‘Did you take it, my precious sharpness?’', ['You have the codeword Snilbog', 2, 'wSnilbog'], ['You have not', 219, '!wSnilbog']));
def(443, lk(1, 'banishing the Howling'), st(4, 'a brace of wood pigeon'), ch('Leaving Strigoiva.', ['North', 160], ['East', 478], ['The track into the forest', 8]));
def(444, end('dead', 'The stagecoach goes over the edge of the gorge.'));
def(445, ch('‘Who will face the challenge of the Cage?’', ['Pay 2 Gold Pieces and take the challenge', [gold(-2), to(458)], 'gold>=2'], ['Leave it to some other mug', 167]));
def(446, st(-3, 'the spores'), chg(1, 'the spores'), to(492));
def(447, loseD(2, 208, 'the pendulum blade'));
def(448, ch('Shadow-born creatures circle you.', ['You have the codeword Nethcir', 463, ['wNethcir', '!v463']], ['Fight them', [fight([foe('First Tenebrae', 7, 7), foe('Second Tenebrae', 7, 6), foe('Third Tenebrae', 8, 7)], {fightStart:'ten448', win:477})]]));
def(449, ch('An ornate box with a brass lock.', ['Force the lock', 481], ['Leave and follow Meg', 226]));
def(450, K('pistol450'), to(150));
def(451, ch('‘I suggest you leave.’', ['Leave as Vereticus asks', 46], ['Do away with the Wolf-Were', 436]));
def(452, ch('The Clockwork Automaton lurches at you.', ['Fight it', [fight(foe('Clockwork Automaton', 9, 9, {construct:1}), {win:[]})]], ['Try to knock out the key', [fight(foe('Clockwork Automaton', 9, 9, {construct:1}), {skMod:-2, winRow:2, winRowTo:317, win:[]})]]), ch('Back at the junction.', ['The door now ahead of you', 428], ['The door now to your right', 496]));
def(453, to(62));
def(454, st(-4, 'the lightning bolt'), flag('windmillSk'), to(120));
def(455, item('Silver Cross'), to(484));
def(456, ch('Where will you look for the Beast?', ['In the eastern hills', 28], ['In the crags to the north', 330]));
def(457, ch('‘Tell me again about the creature that attacked you.’', ['You have a Signet Ring', 369, 'has:Signet Ring'], ['You have not', 326, '!has:Signet Ring']));
def(458, fight(foe('Grendel', 8, 99), {noDmg:1, noHurt:1, unarmed:1, winRow:2, winRowTo:470, loseRow:2, loseRowTo:488, note:'Subdue the Grendel: win two Attack Rounds in a row. No Stamina is lost on either side.'}));
def(459, ch('Back at the junction.', ['The door now to your left', 496], ['The door directly ahead', 310]));
def(460, fight([foe('First Scarecrow', 7, 5), foe('Second Scarecrow', 6, 5)], {mode:'all', win:420}));
def(461, K('skill3', {y:475, n:446}));
def(462, K('foeSk', {sk:8, y:374, n:501, who:'the Headless Highwayman'}));
def(463, K('ten463'), to(448));
def(464, fight(foe('Wolf Demon', 10, 14, {demon:1}), {fightStart:'demon464', win:[iff('wDeliugeb', [to(21)], [to(515)])]}));
def(465, K('foeSk', {sk:10, y:376, n:398, who:'the Vampire Hunter'}));
def(466, fight(foe('Ghoul Hound', 7, 6, {undead:1}), Object.assign(woundCh(3), {win:69})));
def(467, end('dead', 'You run on all fours into the night.'));
def(468, luck(137, 270, 'By the fire with the Changeling: Test your Luck'));
def(469, flag('ab_quick'), sk(1, 'the Quickening', {init:true}), note('Special ability: the Quickening.'), noted());
def(470, gold(10), to(167));
def(471, luck(42, 110, 'The swinging blade: Test your Luck'));
def(472, ch('‘What are you doing on my land?’', ['Say you quest to rid the land of evil', 451], ['Tell him the truth: you seek a cure', 403], ['Finish the Wolf-Were', 436]));
def(473, fight(foe('Wolf Pack', 7, 14), {postRound:'ulrich473', win:[K('rounds473')]}));
def(474, st(-2, 'the slime'), chg(1, 'the slime'), fight([foe('Mandibled Monk', 7, 7, {insect:1}), foe('Mantis Monk', 8, 6, {insect:1})], {mode:'all', win:262}));
def(475, lk(1, 'crossing unharmed'), to(492));
def(476, luck(303, 495, 'The lightning strikes: Test your Luck'));
def(477, iff('wNethcir', [to(494)], [K('lady477')]));
def(478, prov(-1), ch('‘Are you friend or foe?’', ['Unsheathe your sword', 465], ['Raise your hands', 427]));
def(479, flag('silverVarc'), to(150));
def(480, lk(2, 'the end of the Beast of Vargenhof'), note2(140), to(20));
def(481, item('Flintlock Pistol'), to(226));
def(482, loseD(0, 181, 'the Leechworms'));
def(483, fight([foe('First Savage Swine', 6, 5), foe('Second Savage Swine', 5, 4), foe('Third Savage Swine', 5, 5)], {mode:'all', front:2, win:[]}), ch('The swine are dead.', ['Return to the farm', 420], ['Return to Vargenhof', 244]));
def(484, ch('Blackbirds circle to the north.', ['Take a diversion north', 243], ['Continue east to the road', 69]));
def(485, chg(1, 'the Count’s portrait'), to(158));
def(486, fight(foe('Lunatic', 7, 9, {were:1}), Object.assign({rounds:3, after:409}, lowGo(6, 409))));
def(487, fight(foe('Wolf-Were', 8, 8, {were:1}), Object.assign(woundCh(2), lowGo(4, 472), {flee:{after:3, free:1, label:'Run back over the wall', to:46}})));
def(488, st(-4, 'the bars of the Cage'), to(167));
def(489, K('pit489'), to(151));
def(490, note2(234), to(20));
def(491, end('dead', 'You become one of the vermin beneath the Abbey.'));
def(492, ch('Death’s Head Beetles feed on a rat.', ['Take the right-hand turn', 181], ['Continue straight ahead past the beetles', 505]));
def(493, prov(2), lk(1, 'freeing the Bauers'), to(244));
def(494, flag('vr', 0), ch('The Vampiress throws herself at you.', ['Use the Silver Cross', 17, 'has:Silver Cross'], ['Improvise with the Silver Candlesticks', 17, 'has:Pair of Silver Candlesticks'], ['Fight her without them', 141]));
def(495, end('dead', 'The lightning burns you to charcoal.'));
def(496, ch('‘Are you the next course?’', ['Ready your weapon and fight', 306], ['Offer something from your possessions', 349]));
def(497, chgR(175, 298, 'The Howling: two dice against your Change score'));
def(498, luck(396, 252, 'The Spider-Queen gives chase: Test your Luck'));
def(499, K('wet499'), to(46));
def(500, ch('Vargenhof.', ['Use the town’s services', 82], ['Join the hunters', 201], ['Leave the town', 507]));
def(501, fight(foe('Headless Highwayman', 8, 8, {undead:1}), {skMod:-1, win:411}));
def(502, SK(112, 444, 'Seize the reins: Test your Skill'));
def(503, K('moon503'));
def(504, lk(-2, 'striking the wrong man'), st(-3, 'the Beast’s claws'), to(62));
def(505, luck(136, 95, 'Past the Death’s Heads: Test your Luck'));
def(506, ch('‘What brings you out on such a night?’', ['The truth: you seek a cure', 311], ['A quest to rid Lupravia of its evils', 332]));
def(507, note2(140), to(20));
def(508, ch('A locked estate: ‘Beware of the Dog.’', ['Climb the wall', 487], ['Go on without trespassing', 46]));
def(509, K('rob509'), lk(-2, 'the robbery'), ch('A crossroads in the woods.', ['Towards Vargenhof', 490], ['The path to Maun', 438]));
def(510, ch('The entrance hall of Castle Wulfen.', ['The passage to the left', 319], ['The corridor to the right', 340], ['Up the grand staircase', 146]));
def(511, ch('The Healing Well of Saint Crucius.', ['Set off in search of the shrine', 87], ['Camp under the stars', 466]));
def(512, ch('A swinging pendulum blade.', ['Try to dodge it', 471], ['Go back down and take the other exit from the Map Room', 321]));
def(513, ch('Now is your moment to strike.', ['You know a spell: turn to its page number', [K('pz', {key:513, q:'The page number'})]], ['A Silver Cross', 315, 'has:Silver Cross'], ['A Silver Mirror', 327, 'has:Silver Mirror'], ['A Crossbow', 372, 'has:Crossbow'], ['A Flintlock Pistol', 450, 'has:Flintlock Pistol'], ['A Silver Dagger', 479, 'has:Silver Dagger'], ['Some other weapon', 230]));
def(514, end('dead', 'The Trapdoor Spider drags you into its hole.'));
def(515, end('win', 'You are entirely human again. The curse of the werewolf is lifted.'));
const PG0 = 10, PGN = 195;
const PG = [0, 10, 10, 10, 11, 11, 11, 12, 12, 13, 13, 13, 13, 14, 14, 15, 15, 15, 16, 16, 17, 17, 17, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 21, 22, 22, 25, 25, 23, 23, 23, 24, 24, 24, 24, 26, 26, 26, 27, 27, 27, 27, 28, 29, 29, 30, 30, 31, 31, 31, 32, 32, 32, 33, 33, 34, 34, 34, 34, 35, 36, 36, 36, 36, 37, 37, 37, 38, 38, 38, 38, 39, 39, 39, 40, 40, 41, 42, 43, 43, 43, 43, 44, 44, 44, 44, 45, 45, 46, 46, 46, 47, 47, 48, 49, 49, 49, 49, 50, 50, 50, 51, 52, 52, 53, 53, 53, 54, 54, 54, 55, 55, 56, 56, 56, 57, 57, 57, 58, 58, 58, 59, 59, 59, 59, 59, 60, 60, 61, 61, 61, 61, 61, 61, 62, 62, 62, 62, 62, 62, 63, 63, 63, 63, 64, 65, 65, 65, 65, 65, 66, 66, 66, 66, 67, 67, 67, 68, 68, 68, 68, 69, 69, 70, 70, 70, 71, 71, 71, 71, 71, 72, 72, 73, 73, 74, 74, 74, 74, 74, 75, 76, 76, 76, 76, 77, 77, 78, 78, 78, 79, 80, 81, 81, 81, 81, 81, 81, 82, 83, 83, 83, 83, 84, 84, 84, 84, 85, 85, 85, 85, 86, 87, 87, 87, 87, 88, 89, 89, 89, 89, 90, 90, 90, 90, 91, 91, 91, 92, 92, 93, 93, 93, 93, 94, 95, 95, 95, 96, 96, 96, 96, 97, 97, 97, 120, 98, 98, 98, 99, 99, 99, 100, 100, 101, 101, 101, 101, 102, 103, 103, 104, 104, 105, 105, 105, 106, 106, 106, 107, 107, 108, 108, 109, 109, 109, 109, 109, 110, 110, 111, 112, 112, 112, 112, 113, 113, 113, 114, 114, 115, 115, 116, 117, 117, 117, 117, 118, 118, 118, 119, 119, 119, 119, 119, 121, 121, 122, 122, 122, 122, 123, 123, 123, 124, 125, 125, 125, 126, 126, 126, 127, 127, 127, 128, 129, 129, 129, 130, 130, 130, 130, 131, 131, 131, 132, 132, 132, 133, 133, 133, 133, 134, 135, 135, 135, 136, 136, 136, 136, 136, 137, 137, 137, 138, 138, 138, 138, 139, 139, 140, 141, 141, 141, 142, 142, 142, 142, 142, 143, 143, 143, 143, 144, 144, 144, 145, 145, 146, 147, 147, 147, 147, 148, 148, 148, 148, 149, 149, 149, 149, 150, 150, 151, 152, 152, 153, 153, 154, 154, 154, 154, 155, 155, 155, 156, 156, 157, 157, 157, 157, 157, 158, 158, 159, 160, 160, 161, 161, 161, 161, 162, 162, 162, 163, 163, 163, 164, 164, 164, 165, 165, 166, 167, 168, 168, 168, 168, 168, 169, 169, 170, 170, 170, 170, 170, 171, 171, 171, 171, 172, 173, 173, 173, 173, 173, 174, 174, 174, 174, 174, 175, 175, 175, 176, 176, 177, 177, 178, 179, 179, 179, 180, 180, 180, 181, 181, 182, 182, 182, 184, 184, 184, 184, 185, 185, 186, 187, 187, 187, 188, 188, 188, 189, 189, 189, 189, 189, 189, 190, 190, 190, 190, 191, 192, 192];
const PE = {"3": 11, "6": 12, "12": 14, "14": 15, "17": 16, "22": 18, "32": 21, "33": 22, "35": 25, "40": 24, "51": 28, "52": 29, "54": 30, "56": 31, "59": 32, "62": 33, "64": 34, "68": 35, "73": 37, "76": 38, "80": 39, "83": 40, "85": 41, "86": 42, "100": 47, "102": 48, "103": 49, "107": 50, "110": 51, "111": 52, "116": 54, "119": 55, "121": 56, "124": 57, "127": 58, "130": 59, "135": 60, "149": 63, "153": 64, "154": 65, "159": 66, "170": 69, "172": 70, "180": 72, "184": 74, "189": 75, "190": 76, "200": 80, "207": 82, "212": 84, "220": 86, "225": 88, "226": 89, "230": 90, "243": 94, "244": 95, "251": 97, "254": 120, "255": 98, "258": 99, "261": 100, "263": 101, "267": 102, "275": 106, "278": 107, "280": 108, "287": 110, "294": 113, "297": 114, "299": 115, "301": 116, "302": 117, "306": 118, "314": 121, "316": 122, "320": 123, "323": 124, "324": 125, "330": 127, "333": 128, "334": 129, "337": 130, "341": 131, "344": 132, "347": 133, "351": 134, "352": 135, "355": 136, "360": 137, "369": 140, "370": 141, "382": 144, "385": 145, "387": 146, "400": 150, "402": 151, "403": 152, "405": 153, "411": 155, "416": 157, "421": 158, "423": 159, "424": 160, "426": 161, "433": 163, "436": 164, "439": 165, "441": 166, "442": 167, "448": 169, "455": 171, "459": 172, "470": 175, "473": 176, "477": 178, "478": 179, "484": 181, "493": 185, "495": 186, "496": 187, "499": 188, "508": 190, "512": 191, "513": 192};
const RULINGS = [
  ['Your hero', 'Skill is one die, halved (rounding up), plus 7; Stamina two dice plus 10; Luck one die plus 6. You start with a sword, leather armor, a backpack, a lantern and tinderbox, Provisions for 10 meals, and Gold Pieces equal to two dice plus 6. You may eat a meal (4 Stamina) at any time except in a fight.'],
  ['Change', 'Your CHANGE score starts at 0 and shows how far the curse of the werewolf has taken hold. Once it has risen to 1 it can never fall below 1 again. Where the book has you roll against it, the guide rolls and compares for you.'],
  ['Alarm', 'From the moment Van Richten tells you, the guide keeps your ALARM rating in the Tower of Maun.'],
  ['Two printed numbers', 'Paragraph 7 prints 167 and 264 for the first and fourth floors of the tower, where paragraph 102 and the floors themselves give 187 and 284; paragraph 310 prints 459 for the right-hand door, where paragraphs 452 and 459 give 496. The guide follows the numbers that lead to the places the book describes.'],
  ['Words and numbers', 'The guide notes each codeword and each number you are told to write down; where the book sends you to that number, the guide offers it.'],
  ['Hidden numbers', 'Where the book asks you to work out a number (a name, a page) and turn to it, the guide asks you to type it once you have what it needs.'],
  ['Weapons and gear', 'Your weapon, the Silver Dagger, the Wulfen Sword, the crossbow, the Flintlock Pistol and the potions are offered where they apply: before a fight, in it, or among your choices.']
];
const PZA = {118:168, 262:94, 264:127, 230:81, 412:86, 513:79, 300:216};
const PZF = {118:'back', 262:'back', 264:'back', 230:150, 412:350, 513:'back', 300:464};
const NOTED = ['103', '140', '176', '234'];
const ABIL = {1:51, 2:248, 3:469, 4:106, 5:305, 6:354};
const ABN = {ab_call:'Call of the Wild', ab_claw:'Red in Tooth and Claw', ab_quick:'the Quickening', ab_vigour:'Unnatural Vigour', ab_night:'Night Creature', ab_cursed:'the Cursed Bloodline'};
const SILVER = ['Silver Dagger', 'Silver Cross', 'Pair of Silver Candlesticks', 'Silver Mirror', 'Silver Locket', 'Silver Crown', 'Charm Necklace'];
const LAMPSECS = new Set(['67', '219', '249', '297', '330', '463']);
const SHOP54 = [['Healing Potion', 4], ['Elixir of Expertise', 6], ['Fare-Thee-Well', 5], ['Lead Bullets', 4], ['Silver Bullets', 6], ['Iron Padlock', 5], ['Brass Key', 4]];
const SHOP170 = [['Sword', 10], ['Dagger', 6], ['Rope and grapple', 3], ['Crossbow', 12], ['Breastplate', 8], ['Lantern and tinderbox', 3]];
const WPN = {'Sword':{atk:0}, 'Dagger':{atk:-1}, 'Silver Dagger':{atk:-1, silver:1}, 'Wulfen Sword':{atk:1, magic:1}, 'Mace':{atk:-1, dmg:3, blunt:1}, 'Rapier':{atk:1}};
const d6 = () => 1 + Math.floor(Math.random() * 6);
const chgN = (c, n, h, why) => { const F = F0(c), v0 = num(F.change); let v = v0 + n; if(F.chgBegun) v = Math.max(1, v); v = Math.max(0, v); F.change = v; if(v >= 1) F.chgBegun = 1; h.say(c, `${why ? why.charAt(0).toUpperCase() + why.slice(1) + ': ' : ''}Change ${n >= 0 ? '+' : ''}${n}, now ${v}.`); };
const hurtN = (c, n, h, why) => { h.chg(c, 'st', -n, {why}); return num(c.st) <= 0 ? [end('dead', 'Your Stamina is gone. Your adventure ends here.')] : []; };
const isWere = x => x && (x.were || /Were/.test(x.n));
const wpnN = c => c.sorW ? c.sorW.n : '';
const fnx = {
  pick(c, s){ const L = (s.items || []).filter(n => !hasI(c, n)); if(!L.length) return []; return [ch('Which of these do you take?', ...L.map(n => [`Take the ${n.charAt(0).toLowerCase() + n.slice(1)}`, [item(n)].concat(n === 'Silver Dagger' ? [fn('silverDagger')] : [], [fn('pick', {items:L.filter(x => x !== n)})])]), ['Take nothing more', []])]; },
  lkT(c, s, h){ const F = F0(c); if(F.fareWell){ delete F.fareWell; h.say(c, 'Fare-Thee-Well: you are Lucky without rolling, and lose no Luck.'); return A(s.y); } const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1); h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? A(s.y) : A(s.n); },
  skT(c, s){ return [fn('skR', s)]; },
  skR(c, s, h){ const F = F0(c), vk = F.vodkaSk ? 1 : 0; delete F.vodkaSk; const mod = num(s.mod) + vk, r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure'); h.say(c, `${t} against your Skill of ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? A(s.y) : A(s.n); },
  d3st(c, s, h){ const n = s.dice || 3, r = h.roll(n), t = r.reduce((a, b) => a + b, 0) + num(s.add), ok = t <= num(c.st); h.rec(s.q, r, 6, num(s.add), ok ? 'Strong enough' : 'Too much'); h.say(c, `${t} against your Stamina of ${num(c.st)}.`); return ok ? A(s.y) : A(s.n); },
  noted(c, s, h){ const n = num(F0(c).note); if(!n){ h.say(c, 'You have no number noted.'); return [ch('Where were you when the change came?', ...NOTED.map(x => [`Turn to ${x}`, x]))]; } return [to(n)]; },
  pz(c, s){ const a = PZA[s.key], f = PZF[s.key]; return [{t:'num', q:s.q, k:'pzv', min:1, max:600, btn:'Turn to it', simAns:a}, fT('pz2', s, [String(a), String(f === 'back' ? s.key : f)])]; },
  pz2(c, s, h){ const v = num(F0(c).pzv), a = PZA[s.key]; if(v === a) return [to(a)]; h.say(c, `Paragraph ${v} makes no sense here.`); const f = PZF[s.key]; return [to(f === 'back' ? s.key : f)]; },
  /* the curse */
  chg(c, s, h){ chgN(c, num(s.n), h, s.why); return []; },
  chgR(c, s, h){ const F = F0(c), n = s.dice || 2, r = h.roll(n), t = r.reduce((a, b) => a + b, 0) + num(s.add), v = num(F.change), ok = s.lt ? t < v : t <= v; h.rec(s.q, r, 6, num(s.add), ok ? 'The wolf stirs' : 'You hold firm'); h.say(c, `${t} against your Change score of ${v}.`); return ok ? A(s.y) : A(s.n); },
  abil20(c, s, h){ const F = F0(c), got = F.abil || (F.abil = {}); if(Object.keys(ABIL).every(k => got[k])) return [fT('noted', {}, NOTED)]; return [fT('abilR', {}, Object.values(ABIL).map(String))]; },
  abilR(c, s, h){ const F = F0(c), got = F.abil || (F.abil = {}); for(let i = 0; i < 40; i++){ const r = h.roll(1); h.rec('A new change: one die', r, 6, 0); if(!got[r[0]]){ got[r[0]] = 1; return [to(ABIL[r[0]])]; } h.say(c, `${r[0]}: rolled before; you roll again.`); } return [fn('noted')]; },
  wolfForm(c, s, h){ F0(c).wolf = 1; c.sorW = {n:'Claws and fangs', atk:0, dmg:2}; h.say(c, 'You fight as a wolf now, with claws and fangs.'); return []; },
  /* gear */
  silverDagger(c, s, h){ const F = F0(c); F.daggers = num(F.daggers) + 1; h.say(c, `Silver Daggers found: ${F.daggers}.`); return []; },
  wulfenSword(c, s, h){ return fnx.wield(c, {n:'Wulfen Sword'}, h); },
  wield(c, s, h){ const w = WPN[s.n] || {atk:0}; c.sorW = Object.assign({n:s.n, dmg:2, sword:/Sword/.test(s.n), edge:!w.blunt}, w); h.say(c, `You fight with the ${s.n} now${w.atk ? ` (${w.atk > 0 ? '+' : ''}${w.atk} Attack Strength)` : ''}.`); return []; },
  shop54(c){ const F = F0(c), L = SHOP54.filter(([n]) => !F['b54' + n]); return [ch('Plumbus Gelt’s wares: one of each.', ...L.map(([n, p]) => [`Buy the ${n} (${p} Gold Pieces)`, [gold(-p), flag('b54' + n)].concat(n === 'Lead Bullets' ? [fn('bullets', {k:'lead'})] : n === 'Silver Bullets' ? [fn('melt54')] : [item(n)], [fn('shop54')]), n === 'Silver Bullets' ? ['gold>=' + p, () => SILVER.some(x => hasI(c, x))] : 'gold>=' + p]), ['Buy nothing more', []])]; },
  bullets(c, s, h){ const F = F0(c); F[s.k] = num(F[s.k]) + 6; h.say(c, `Six ${s.k === 'lead' ? 'lead' : 'silver'} bullets. You have ${num(F.lead)} lead and ${num(F.silverShot)} silver.`); return []; },
  melt54(c){ const L = SILVER.filter(x => hasI(c, x)); return [ch('Which silver item will Plumbus melt down?', ...L.map(n => [`The ${n}`, [drop(n), fn('bullets', {k:'silverShot'})].concat(L.length > 1 ? [ch('A second item (twelve bullets at most)?', ...L.filter(x => x !== n).map(m => [`The ${m} too (no more cost)`, [drop(m), fn('bullets', {k:'silverShot'})]]), ['No', []])] : [])]))]; },
  shop170(c){ const L = SHOP170; return [ch('The stalls around the square.', ...L.map(([n, p]) => [`Buy ${n === 'Crossbow' ? 'a crossbow and six quarrels' : 'the ' + n.charAt(0).toLowerCase() + n.slice(1)} (${p} Gold Pieces)`, [gold(-p), item(n)].concat(n === 'Crossbow' ? [fn('quarrels', {n:6})] : [], [fn('shop170')]), ['gold>=' + p, '!has:' + n]]), ['Buy a meal of Provisions (1 Gold Piece)', [gold(-1), prov(1), fn('shop170')], 'gold>=1'], ['Buy nothing more', []])]; },
  quarrels(c, s, h){ const F = F0(c); F.quarrels = num(F.quarrels) + num(s.n); return []; },
  wet499(c, s, h){ const F = F0(c), r = h.roll(1); h.rec('Spoiled Provisions: one die', r, 6, 0); const n = Math.min(num(c.prov), r[0]); c.prov = num(c.prov) - n; F.wetTinder = 1; h.say(c, `${n} meal${n === 1 ? '' : 's'} spoiled; Provisions ${c.prov}. Your tinder is wet: the next time a choice needs your lantern lit, you cannot take it.`); return []; },
  rob509(c, s, h){ c.gold = 0; for(const x of inv(c).filter(n => /Silver/.test(n) || n === 'Charm Necklace')) c.inv.splice(c.inv.indexOf(x), 1); if(c.sorW && /Silver/.test(c.sorW.n)) c.sorW = {n:'Sword', atk:0, dmg:2, sword:true, edge:true}; h.say(c, 'All your Gold Pieces and silver are gone.'); return []; },
  robbed366(c, s, h){ c.gold = 0; h.say(c, 'Your purse is gone: Gold 0.'); return []; },
  hoard364(c, s, h){ const r = h.roll(2); h.rec('The Spider-Queen’s gold: two dice and 12', r, 6, 12); c.gold = num(c.gold) + r[0] + r[1] + 12; c.inv.push('String of pearls (worth 6 Gold Pieces)', 'Silver Crown', 'Gemstones (worth 12 Gold Pieces)'); h.say(c, `${r[0] + r[1] + 12} Gold Pieces, a string of pearls, a Silver Crown and gemstones. Gold ${c.gold}.`); return []; },
  gold414(c, s, h){ const r = h.roll(1); h.rec('The treasure: one die and 6', r, 6, 6); c.gold = num(c.gold) + r[0] + 6; h.say(c, `${r[0] + 6} Gold Pieces. Gold ${c.gold}.`); return []; },
  gift349(c){ const A1 = ['Garnet Ring', 'Gilt Mirror', 'Bloodstone Amulet', 'Moonstone Amulet'].filter(x => hasI(c, x)), A2 = ['Silver Mirror', 'Charm Necklace', 'Silver Locket', 'Silver Crown', 'Silver Dagger'].filter(x => hasI(c, x));
    return [ch('What can you offer the brides?', ...A1.map(n => [`The ${n}`, [drop(n), to(312)]]), ...A2.map(n => [`The ${n}`, [drop(n), to(381)]]), ['You have none of these', 306, () => !A1.length && !A2.length])]; },
  /* tests and rolls */
  alarmUp(c, s, h){ const F = F0(c); F.alarm = num(F.alarm) + 1; h.say(c, `Alarm ${F.alarm}.`); return []; },
  alarmVs(c, s, h){ const v = num(F0(c).alarm); h.say(c, `${s.n} against your Alarm of ${v}.`); return s.n <= v ? [to(448)] : [to(477)]; },
  foeSk(c, s, h){ const r = h.roll(2), t = r[0] + r[1], ok = t <= s.sk; h.rec(`Test ${s.who}’s Skill of ${s.sk}`, r, 6, 0, ok ? 'He hits' : 'He misses'); h.say(c, `${t} against ${s.who}’s Skill of ${s.sk}.`); return ok ? A(s.y) : A(s.n); },
  skill3(c, s, h){ const i = num(s.i) || 1, r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.sk); h.rec(`Watch your step: Test your Skill, ${i} of 3`, r, 6, 0, ok ? 'Success' : 'Failure'); h.say(c, `${t} against your Skill of ${num(c.sk)}.`); if(!ok) return [to(s.n)]; return i < 3 ? [fT('skill3', {y:s.y, n:s.n, i:i + 1}, [String(s.y), String(s.n)])] : [to(s.y)]; },
  lady477(c, s, h){ const F = F0(c), r = h.roll(2), m = F.wDehctaw ? -2 : 0, t = r[0] + r[1] + m, v = num(F.change), ok = t <= v; h.rec('Her cold-eyed stare: two dice against your Change score', r, 6, m, ok ? 'The wolf stirs' : 'You hold firm'); h.say(c, `${t} against your Change score of ${v}.`); return ok ? [to(10)] : [to(52)]; },
  moon503(c, s, h){ const F = F0(c), r = h.roll(3), m = hasI(c, 'Moonstone Amulet') ? -3 : 0, t = r[0] + r[1] + r[2] + m, v = num(F.change), ok = t <= v; h.rec('The full moon: three dice against your Change score', r, 6, m, ok ? 'The wolf breaks free' : 'You hold it back'); h.say(c, `${t}${m ? ' (the Moonstone Amulet takes 3)' : ''} against your Change score of ${v}.`); return ok ? [to(25)] : [to(285)]; },
  bridge239(c){ return F0(c).tookFork ? [fT('bridgeR', {}, ['502', '380'])] : [to(502)]; },
  bridgeR(c, s, h){ const a = h.roll(1), b = h.roll(4), hs = a[0] + 12, t = b.reduce((x, y) => x + y, 0); h.rec('The horses’ Stamina (one die and 12), then four dice', a.concat(b), 6, 0, t <= hs ? 'They make it' : 'Too tired'); h.say(c, `The horses’ Stamina ${hs}; you roll ${t}.`); return t <= hs ? [to(502)] : [to(380)]; },
  well425(c, s, h){ const r = h.roll(1), n = Math.ceil(r[0] / 2) + 1; h.rec('The holy water: one die, halved and 1 added', r, 6, 0); chgN(c, -n, h, 'the healing well'); return []; },
  heal119(c, s, h){ const n = Math.ceil(num(c.stI) / 2); h.chg(c, 'st', n, {why:'the healing broth'}); return []; },
  hue277(c, s, h){ const r = h.roll(1); h.rec('The changing potion: one die', r, 6, 0); const k = r[0] <= 2 ? 'sk' : r[0] <= 4 ? 'st' : 'lk'; c[k] = Math.max(num(c[k]), num(c[k + 'I'])); h.say(c, `${r[0]}: your ${({sk:'Skill', st:'Stamina', lk:'Luck'})[k]} is restored to ${c[k]}.`); return []; },
  acid148(c, s, h){ const r = h.roll(1), n = Math.ceil(r[0] / 2) + 3; h.rec('The acidic slime: one die, halved and 3 added', r, 6, 0); return hurtN(c, vig(c, n), h, 'the acid slime'); },
  pit489(c, s, h){ const r = h.roll(1); let n = r[0] + 1; if(F0(c).ab_quick) n = Math.ceil(n / 2); h.rec('The pit-trap: one die and 1', r, 6, 1); return hurtN(c, vig(c, n), h, 'the pit-stakes'); },
  swarm405(c, s, h){ const r = h.roll(1), n = r[0] + 1; h.rec('The blood-red spiders: one die and 1', r, 6, 1); const out = hurtN(c, vig(c, n), h, 'the spiders’ bites'); if(n >= 5) chgN(c, 1, h, 'the spiders’ bites'); return out; },
  hurtV(c, s, h){ return hurtN(c, vig(c, num(s.n)), h, s.why); },
  dryTinder(c, s, h){ return []; },
  arrows104(c){ const F = F0(c); F.arr = num(F.arr); return [ch(`Archer’s Arrows: 1 Gold Piece for three arrows (${3 - F.arr} go${3 - F.arr === 1 ? '' : 'es'} left).`, ['Play (1 Gold Piece)', [gold(-1), fT('arrow104', {i:1}, ['167', '117'])], ['gold>=1', () => F.arr < 3]], ['Stop playing', [fT('done104', {}, ['167', '117'])]])]; },
  arrow104(c, s, h){ const F = F0(c), i = num(s.i), r = h.roll(2), t = r[0] + r[1] + (i - 1), ok = t <= num(c.sk); h.rec(`Arrow ${i}: Test your Skill${i > 1 ? `, adding ${i - 1}` : ''}`, r, 6, i - 1, ok ? 'A hit' : 'A miss'); h.say(c, `${t} against your Skill of ${num(c.sk)}: ${ok ? 'a hit' : 'a miss'}.`);
    if(!ok){ F.arr++; return [fn('arrows104')]; } if(i < 3) return [fT('arrow104', {i:i + 1}, ['167', '117'])]; F.arr = 3; c.gold = num(c.gold) + 5; h.say(c, `All three targets: you win 5 Gold Pieces. Gold ${c.gold}.`); return [fT('done104', {}, ['167', '117'])]; },
  done104(c){ return F0(c).wRetsis ? [to(117)] : [to(167)]; },
  pistol450(c, s, h){ const F = F0(c); if(!(num(F.lead) + num(F.silverShot))){ h.say(c, 'Your pistol is not loaded.'); return []; } F.p450 = Math.floor(num(c.sk) / 4); h.say(c, `${F.p450} shot${F.p450 === 1 ? '' : 's'} before he is on you.`); return [fn('shot450')]; },
  shot450(c, s, h){ const F = F0(c); if(num(F.p450) <= 0 || !(num(F.lead) + num(F.silverShot))) return []; F.p450--; const sv = num(F.silverShot) > 0; if(sv) F.silverShot--; else F.lead--; const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.sk); h.rec(`A ${sv ? 'silver' : 'lead'} bullet: Test your Skill`, r, 6, 0, ok ? 'A hit' : 'A miss'); if(ok){ F.varcDmg = num(F.varcDmg) + (sv ? 3 : 2); h.say(c, `${t}: a hit, ${sv ? 3 : 2} Stamina off the Werewolf.`); } else h.say(c, `${t}: a miss.`); return num(F.p450) > 0 ? [fn('shot450')] : []; },
  bolt372(c, s, h){ const F = F0(c), n = F.silverQuarrels ? 3 : 2; F.varcDmg = num(F.varcDmg) + n; F.quarrels = Math.max(0, num(F.quarrels) - 1); h.say(c, `The bolt strikes: ${n} Stamina off the Werewolf.`); return []; },
  ten463(c, s, h){ const F = F0(c); if(!hasI(c, 'Lantern and tinderbox') || F.wetSec === String(c.g.sec)){ h.say(c, 'You cannot light your lantern.'); return []; } F.tenLit = 1; return [fn('ten463r')]; },
  ten463r(c, s, h){ const r = h.roll(2), y = r[0] + 7; h.rec('Lighting the lantern: the first Tenebrae’s attack (two dice and 7) against your defense', r, 6, 7); h.chg(c, 'st', -2, {why:'the Tenebrae’s claws while you light the lantern'}); return num(c.st) <= 0 ? [end('dead', 'The Tenebrae tear you apart.')] : []; },
  /* fights built in code */
  hatch14(c, s, h){ const r = h.roll(1), n = r[0] + 1; h.rec('How many hatchlings: one die and 1', r, 6, 1); return [fight(Array.from({length:n}, (_, i) => foe(`Spider Hatchling ${i + 1}`, 6, 2, {insect:1})), {})]; },
  vermin38(c, s, h){ const r = h.roll(1); h.rec('The Vermin-Host’s Stamina: one die and 5', r, 6, 5); return [fight(foe('Vermin-Host', 6 + (r[0] === 6 ? 1 : 0), r[0] + 5), {win:143})]; },
  wolves37(c){ return [ch('Who covers which way in? Choose the one you guard.', ['You guard the door', [fn('wolves37r', {me:'door'})]], ['You guard the first window', [fn('wolves37r', {me:'w1'})]], ['You guard the second window', [fn('wolves37r', {me:'w2'})]])]; },
  wolves37r(c, s, h){ const F = F0(c), i = num(s.i) || 1, W = F.w37 || (F.w37 = {door:0, w1:0, w2:0}); const r = h.roll(1), k = r[0] <= 2 ? 'door' : r[0] <= 4 ? 'w1' : 'w2'; W[k]++; h.rec(`Wolf ${i} of 8: one die`, r, 6, 0, ({door:'The door', w1:'The first window', w2:'The second window'})[k]); if(i < 8) return [fn('wolves37r', {me:s.me, i:i + 1})];
    const other = ['door', 'w1', 'w2'].filter(x => x !== s.me), ul = other[0], gz = other[1], at = x => Math.max(0, W[x] - (x === 'door' ? 1 : 0)); const mine = at(s.me), extra = Math.max(0, at(ul) - 2) + Math.max(0, at(gz) - 1); delete F.w37;
    h.say(c, `${mine} wolf${mine === 1 ? '' : 'ves'} at your post; ${extra} more get past Ulrich and Grandmother Zekova.`); const n = mine + extra; if(!n) return [fT('ring37', {}, ['369', '326'])];
    return [fight(Array.from({length:n}, (_, j) => foe(`Wolf ${j + 1}`, 6, 5)), {skMod:1, note:'You defend a narrow opening: +1 Attack Strength (the wolves that got past are fought without it in the book; the guide keeps it).', win:[fT('ring37', {}, ['369', '326'])]})]; },
  ring37(c){ return hasI(c, 'Signet Ring') ? [to(369)] : [to(326)]; },
  wolves191(c){ return [fight([foe('First Wolf', 7, 6), foe('Second Wolf', 6, 5)], {mode:'all', rounds:2, after:[fT('wolves191b', {}, ['271'])], win:[fT('wolves191b', {}, ['271'])]})]; },
  wolves191b(c){ const F = F0(c), S0 = F._foeSts || [6, 5], L = [foe('Black Wolf', 8, 9, {were:1})]; if(S0[0] > 0) L.push(foe('First Wolf', 7, S0[0])); if(S0[1] > 0) L.push(foe('Second Wolf', 6, S0[1])); return [fight(L, Object.assign({mode:'all', rounds:2, after:271, win:271}, lowGo(7, 271)))]; },
  cadaver86(c, s, h){ const r = h.roll(1); h.rec('What Doktor Kafka has removed: one die', r, 6, 0); let sk = 8, st = 9; if(r[0] <= 2 || r[0] === 5) sk -= 1; if((r[0] >= 3 && r[0] <= 4) || r[0] === 5) st -= 2; h.say(c, `${r[0]}: ${['', 'the brain', 'the brain', 'the heart', 'the heart', 'the brain and heart', 'only the intestines'][r[0]]}. Cadaver Skill ${sk}, Stamina ${st}.`);
    return [fight(foe('Cadaver', sk, st, {undead:1}), {vrLate:2, noVR:1, onRound:'cad86', win:73})]; },
  cad86(c, st, f, h){ if(f.rnd === 2 && !f._vr){ f._vr = 1; f.allies = (f.allies || []).concat([{n:'Van Richten', sk:10, st:99, st0:99, id:'a0'}]); h.say(c, 'Van Richten joins the fight: two attacks to the Cadaver’s one. Its blows fall on you.'); } if(f.lostRow >= 2 && f._thr !== f.rnd){ f._thr = f.rnd; h.chg(c, 'st', -2, {why:'the Cadaver’s throttling grip'}); } },
  bauer270(c){ return [fight([foe('Farmer Bauer', 6, 4), foe('Mistress Bauer', 5, 4)], {mode:'all', skMod:-1, note:'Disarm them: two won Attack Rounds against each. Their blows hurt you as normal.', win:[fT('bauer270b', {}, ['137'])]})]; },
  bauer270b(c, s, h){ const F = F0(c); F.chgBoost = Math.max(4, num(F._fRounds)); h.say(c, `It took ${F.chgBoost} Attack Rounds: the Changeling grows.`); return [to(137)]; },
  circus294(c){ return [fight([foe('Grendel', 8, 10), foe('Strongman', 9, 8), foe('Fire-Eater', 7, 6)], {mode:'all', front:2, onWound:'grendel294', postRound:'fire294', win:[cw('Rellik'), ch('All three are beaten.', ['Flee the Carnivale', 29], ['Go on searching the camp', 281])]})]; },
  grendel294(c, st, f, r, h){ const p = f.pend; if(!p || String(p.from) !== '0') return null; if(!r) return {label:'The Grendel’s club-fist: one die (6: 3 points)', n:1}; if(r[0] === 6) h.chg(c, 'st', -1, {why:'the Grendel’s club-fist'}); return null; },
  fire294(c, st, f, r, h){ if(f.lostRow === 2 && f._fire !== f.rnd && f.foes[2].st > 0){ f._fire = f.rnd; h.chg(c, 'st', -2, {why:'the Fire-Eater’s flame'}); } return null; },
  bats273(c){ const n = Math.max(1, 15 - num(c.sk)); return [fight(foe('Flock of Bats', 5, 10), {rounds:n, after:7, win:7, note:`Survive ${n} Attack Rounds (15 less your Skill) to escape.`})]; },
  igor169(c){ const F = F0(c), n = F._igorSt != null ? Math.max(1, F._igorSt) : 7; return [fight(foe('Hunchback', 6, n), {winBy:{rounds:5, late:[to(184)]}, win:197})]; },
  silent100(c, s, h){ const ok = hasI(c, 'Silver Dagger') || hasI(c, 'Wulfen Sword'); if(!ok) return [end('dead', 'Only magic or silver can harm the Silent Death, and you have neither. It slays you where you stand.')];
    return [ch('Only magic or silver can harm the Silent Death.', ['Fight with the Wulfen Sword', [fn('wield', {n:'Wulfen Sword'}), fight(foe('Silent Death', 10, 10, {demon:1}), {win:459})], 'has:Wulfen Sword'], ['Fight with the Silver Dagger', [fn('wield', {n:'Silver Dagger'}), fight(foe('Silent Death', 10, 10, {demon:1}), {win:459})], 'has:Silver Dagger'])]; },
  vanRichten(c, s, h){ F0(c).vr = 9; h.say(c, 'Van Richten fights at your side (Skill 10, Stamina 9).'); return []; },
  maggot426(c){ const F = F0(c); return [fight(foe('Maggot', F.maggotHalf ? 3 : 6, F.maggotHalf ? 8 : 16, {silverHurt:1}), {onWound:'acid426', win:114})]; },
  acid426(c, st, f, r, h){ if(!r) return {label:'The maggot’s bite: one die (6: acid slime, 3 points)', n:1}; if(r[0] === 6) h.chg(c, 'st', -1, {why:'the acidic slime'}); return null; },
  vamp228(c, s, h){ const F = F0(c), n = Math.max(1, (num(F._foeSt) || 13) - (F.ab_cursed ? 3 : 0)); if(F.ab_cursed) h.say(c, 'The Cursed Bloodline: 3 Stamina off the Vampiress.'); return [fight(foe('Vampiress', 10, n, {undead:1}), Object.assign({}, lowGo(4, 245)))]; },
  fall36(c, s, h){ const F = F0(c); if(F.ab_quick) h.chg(c, 'st', -3, {why:'the fall'}); else { h.chg(c, 'st', -4, {why:'the fall'}); h.chg(c, 'sk', -1, {why:'the fall'}); } if(num(c.st) <= 0) return [end('dead', 'The fall kills you.')]; return [fight(foe('Werebat', 8, Math.max(1, num(F._foeSt) || 8), {were:1}), {win:68})]; },
  arch150(c, s, h){ const F = F0(c); let sk = 12, st = 16; if(F.varcUp){ sk += 1; st += 3; } if(F.wulfenVs && wpnN(c) === 'Wulfen Sword') sk -= 1; if(F.silverVarc && wpnN(c) === 'Silver Dagger' && F.castleDagger) sk -= 1; st -= num(F.varcDmg); delete F.varcDmg; st = Math.max(1, st);
    return [fight(foe('Arch-Lycanthrope', sk, st, {were:1}), Object.assign({onWound:'varcW', rounds:7, after:503, win:[fn('varcWin'), to(300)]}, lowGo(6, 503), F.wulfenVs && wpnN(c) === 'Wulfen Sword' ? {first:'win', firstWhy:'The Wulfen Sword: an uncontested strike.'} : {}))]; },
  arch189(c, s, h){ const F = F0(c), n = Math.max(1, num(F._foeSt)) + 4; h.say(c, 'The moonlight works on him: +4 Stamina.'); return [fight(foe('Arch-Lycanthrope', 12 + (F.varcUp ? 1 : 0), n, {were:1}), {onWound:'varcW', win:[fn('varcWin'), to(300)]})]; },
  varcWin(c){ const F = F0(c); if(wpnN(c) === 'Wulfen Sword') F.wulfenKill = 1; return []; },
  varcW(c, st, f, r, h){ if(!f._ch){ f._ch = 1; chgN(c, 1, h, 'the Werewolf’s wound'); } return null; },
  varc300(c){ const F = F0(c); if(F.wDegnahc) return [to(399)]; if(!num(F.daggers)) return [to(133)]; return [ch('The demon raises Count Varcolac again.', ['You have five daggers and know what to do: turn to the page you noted', [fT('pz', {key:300, q:'The page number'}, ['216', '464'])], 'n:daggers>=5'], ['You have fewer than five, or do not know', 464])]; },
  /* in fights */
  foeLow(c, st, f, h){ const x = f.foes[0]; if(st.key === 'igor' && x) F0(c)._igorSt = Math.max(0, x.st); if(x && x.st <= num(st.lowAt) && st.lowGo) return st.lowGo; },
  wch(c, st, f, r, h){ f._w = num(f._w) + 1; if(f._w === num(st.wchN) + 1) chgN(c, 1, h, 'the wounds'); return null; },
  bear35(c, st, f, r, h){ f._w = num(f._w) + 1; if(f._w === 3) chgN(c, 1, h, 'the Werebear’s wounds'); return null; },
  rabies275(c, st, f, r, h){ if(!f._rb){ f._rb = 1; chgN(c, 1, h, 'the rabid bite'); } return null; },
  plague282(c, st, f, r, h){ f._w = num(f._w) + 1; if(f._w === 3){ h.chg(c, 'sk', -1, {why:'the Yellow Death'}); chgN(c, 1, h, 'the Yellow Death'); } return null; },
  crone65(c, st, f, r, h){ if(!r) return {label:'The Crone’s wand: one die', n:1}; const d = r[0]; if(d >= 3 && d <= 4) h.chg(c, 'st', -1, {why:'the wand'}); if(d === 5) h.chg(c, 'sk', -1, {why:'the wand'}); if(d === 6){ h.chg(c, 'lk', -1, {why:'the wand'}); chgN(c, 1, h, 'the wand'); } return null; },
  golem152(c, st, f, r, h){ if(!r) return {label:'The Golem’s grip: one die (5–6: an electric shock, 3 points)', n:1}; if(r[0] >= 5) h.chg(c, 'st', -1, {why:'the electric shock'}); return null; },
  toad280(c, st, f, r, h){ if(!r) return {label:'The toad’s tongue: one die (5–6: 4 points)', n:1}; if(r[0] >= 5) h.chg(c, 'st', -2, {why:'the poisonous tongue'}); return null; },
  ice218(c, st, f, r, h){ if(!r) return {label:'The sprite’s touch: one die (5–6: you are numbed)', n:1}; if(r[0] >= 5){ f.skB = num(f.skB) - 1; h.say(c, 'Numbed: −1 to your Attack Strength.'); } return null; },
  beast206(c, st, f, r, h){ if(!r) return {label:'The Werebeast’s wound: one die (6: you fall from the roof)', n:1}; if(r[0] === 6) return {end:[to(351)]}; return null; },
  shock198(c, st, f, r, h){ h.chg(c, 'st', -2, {why:'the electric shock'}); return null; },
  wax208(c, st, f, r, h){ if(!(c.sorW && c.sorW.edge)) return null; if(!r) return {label:'Your blade in the wax: one die (6: it sticks)', n:1}; if(r[0] === 6){ f._stuck = f.rnd + 1; h.say(c, 'Your blade sticks: −2 to your Attack Strength next round.'); } return null; },
  glass424(c, st, f, r, h){ if(!(c.sorW && c.sorW.blunt)) return null; if(!r) return {label:'Your mace against the glass: one die (6: it shatters)', n:1}; if(r[0] === 6){ f.foes[0].st = 0; h.say(c, 'The Glass Knight shatters.'); } return null; },
  spider252(c, st, f, r, h){ const p = f.pend; if(p && p.swarm){ h.chg(c, 'st', -r[0], {why:'the spider-swarm'}); f.foes[0].st -= 2; h.say(c, 'The swarm costs Aranaea 2 Stamina.'); return null; } if(!r) return {label:'Aranaea’s attack: one die', n:1}; const d = r[0];
    if(d === 3){ f._down = f.rnd + 1; h.say(c, 'Knocked down: −1 to your Attack Strength next round.'); } if(d === 4){ c.st = num(c.st) + 2; f._web = f.rnd + 1; h.say(c, 'Web-spit: no wound, but you cannot defend yourself next round.'); } if(d === 5) h.chg(c, 'st', -2, {why:'the venomous bite'}); if(d === 6){ c.st = num(c.st) + 2; return {label:'The spider-swarm: one die of Stamina', n:1, swarm:1}; } return null; },
  snake370(c, st, f, r, h){ const n = f.rnd; if(n <= 2) h.chg(c, 'st', -1, {why:'the constricting coils'}); else if(n === 3){ h.chg(c, 'st', -2, {why:'the cobra’s kiss'}); h.chg(c, 'sk', -1, {why:'the cobra’s kiss'}); } else if(n === 4){ f._down = f.rnd + 1; h.say(c, 'Knocked off your feet: −1 next round.'); } return null; },
  drown388(c, st, f, h){ if(f.foes[0].st > 0 && f.rnd + 1 >= num(c.sk)) return [end('dead', 'You drown in the cold embrace of the Water-Wyrd.')]; },
  ulrich473(c, st, f, r, h){ if(f.foes[0].st <= 0) return null; if(!r) return {label:'Ulrich’s Attack Strength: two dice and 8', n:2}; const u = r[0] + r[1] + 8, w = f.as && f.as.them ? f.as.them[0] : 0; if(u > w){ f.foes[0].st -= 2; h.say(c, `Ulrich ${u} to the pack’s ${w}: he wounds them, Stamina ${Math.max(0, f.foes[0].st)}.`); } else h.say(c, `Ulrich ${u} to the pack’s ${w}: no wound.`); return null; },
  rounds473(c){ return num(F0(c)._fRounds) <= 7 ? [to(440)] : [to(486)]; },
  vrSplit(c, st, f, r, h){ if(!r) return {label:'Whose wound? One die (1–3: yours, 4–6: Van Richten’s)', n:1}; if(r[0] >= 4){ c.st = num(c.st) + num(f.pend.d); const F = F0(c); F.vr = num(F.vr) - 2; h.say(c, `Van Richten takes the wound: his Stamina ${Math.max(0, F.vr)}.`); if(F.vr <= 0) h.say(c, 'Van Richten falls: you go on alone.'); } return null; }
};
const vig = (c, n) => F0(c).ab_vigour ? Math.max(0, n - 1) : n;
const book0 = {id:'ff:Howl of the Werewolf', sys:'ff', title:'Howl of the Werewolf', series:'Fighting Fantasy', start:'start', S, fn:fnx, potion:false, gold0:0, prov0:10,
  rulings:[
    {k:'r37', q:'Paragraph 37: the wolves that get past Ulrich or Grandmother Zekova.', why:'The book gives +1 for defending a narrow opening against the wolves at your post, and does not say whether the ones inside are fought with it.', a:'+1 against every wolf', b:'+1 against every wolf'},
    {k:'r73', q:'Paragraph 73: Van Richten at your side.', why:'The book gives you two attacks against one foe and has its wounds fall on you only on 1–3.', a:'He rolls his own attack; a die decides whose each wound is', b:'He rolls his own attack; a die decides whose each wound is'},
    {k:'r463', q:'Paragraph 463: the Attack Round spent lighting the lantern.', why:'The book says you are vulnerable to attack but not what that costs.', a:'You take one wound (2 Stamina)', b:'You take one wound (2 Stamina)'}],
  kit:['Leather Armor', 'Backpack', 'Lantern and tinderbox'], weapon:(c) => c.sorW ? c.sorW.n : 'No weapon (−3)',
  noWeapon:(c) => F0(c).ab_claw ? 0 : -3,
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, ''], d3st:(c, st) => [st.q, st.dice || 3, ''], chgR:(c, st) => [st.q, st.dice || 2, ''], abilR:() => ['A new change: one die', 1, ''], foeSk:(c, st) => [`Test ${st.who}’s Skill`, 2, ''], skill3:(c, st) => [`Test your Skill, ${num(st.i) || 1} of 3`, 2, ''], lady477:() => ['Her stare: two dice against your Change', 2, ''], moon503:() => ['The full moon: three dice against your Change', 3, ''], bridgeR:() => ['The horses’ Stamina (one die) and four dice', 5, ''], well425:() => ['The holy water: one die', 1, ''], hue277:() => ['The changing potion: one die', 1, ''], acid148:() => ['The acid slime: one die', 1, ''], pit489:() => ['The pit-trap: one die', 1, ''], swarm405:() => ['The spiders: one die', 1, ''], arrow104:(c, st) => [`Arrow ${num(st.i)}: Test your Skill`, 2, ''], shot450:() => ['A pistol shot: Test your Skill', 2, ''], ten463r:() => ['Lighting the lantern', 2, ''], hatch14:() => ['How many hatchlings: one die', 1, ''], vermin38:() => ['The Vermin-Host’s Stamina: one die', 1, ''], wolves37r:(c, st) => [`Wolf ${num(st.i) || 1} of 8: one die`, 1, ''], cadaver86:() => ['What has been removed: one die', 1, ''], hoard364:() => ['The hoard: two dice', 2, ''], gold414:() => ['The treasure: one die', 1, ''], wet499:() => ['Spoiled Provisions: one die', 1, '']},
  kitText:'Your sword, leather armor, a backpack, a lantern and tinderbox, and Provisions for 10 meals. Gold Pieces: two dice plus 6.',
  startLine:'Night falls on the forests of Lupravia.',
  onRoll(c){ c.sk = c.skI = Math.ceil(d6() / 2) + 7; c.st = c.stI = d6() + d6() + 10; c.lk = c.lkI = d6() + 6; c.prov = 10; c.gold = d6() + d6() + 6; c.sorW = {n:'Sword', atk:0, dmg:2, sword:true, edge:true}; },
  onEnter(c, id){ const F = F0(c); if(F.wetSec && F.wetSec !== String(id)) delete F.wetSec; if(F.wetTinder && LAMPSECS.has(String(id))){ delete F.wetTinder; F.wetSec = String(id); } return []; },
  test(c, t){ const F = F0(c);
    if(t === 'shoot') return (hasI(c, 'Crossbow') && num(F.quarrels) > 0) || (hasI(c, 'Flintlock Pistol') && num(F.lead) + num(F.silverShot) > 0);
    if(t === 'lamp') return hasI(c, 'Lantern and tinderbox') && F.wetSec !== String(c.g.sec);
    if(/^[a-zA-Z]\w*$/.test(t)) return !!F[t]; },
  fightStart(c, st, f, h){ const F = F0(c), sec = String(c.g.sec); if(st._init) return; st._init = 1; F._stStart = num(c.st);
    if(F.vodkaAS){ delete F.vodkaAS; f.skB = num(f.skB) + 1; h.say(c, 'The vodka fortifies you: +1 Attack Strength in this fight.'); }
    if(sec === '18' && F.shuckWeak){ delete F.shuckWeak; const q = f.foes[0]; q.sk -= 1; q.st -= 2; q.st0 = q.st; h.say(c, 'The Shuck cowers: Skill 6, Stamina 5.'); }
    if(F.expertNext){ delete F.expertNext; f.skB = num(f.skB) + 1; h.say(c, 'The Flask of Expertise: +1 Attack Strength in this fight.'); }
    if(sec === '137' && num(F.chgBoost)){ const q = f.foes[0], n = num(F.chgBoost); q.st += n; q.sk += Math.ceil(n / 2); q.st0 = q.st; delete F.chgBoost; h.say(c, `The Changeling has grown: Skill ${q.sk}, Stamina ${q.st}.`); }
    if(st.fightStart === 'ten448' && F.tenLit){ f.foes.forEach(q => { q.sk -= 1; q.st -= 2; q.st0 = q.st; }); h.say(c, 'The lantern’s light: each Tenebrae −1 Skill, −2 Stamina.'); }
    if(st.fightStart === 'demon464' && num(F.daggers)){ const q = f.foes[0]; q.st = Math.max(1, q.st - 2 * num(F.daggers)); q.st0 = q.st; h.say(c, `Your Silver Daggers: the Wolf Demon’s Stamina ${q.st}.`); }
    if(st.fightStart === 'coils370') f._coil = 1;
    if(st.fightStart === 'jump97') f._jump = 1;
    if(st.fightStart === 'griffin232') f._griffin = 1;
    if(sec === '415' && F._tangled){ delete F._tangled; f._tangle = 2; }
    if(num(F.vr) > 0 && !st.noVR && sec !== '89'){ if(f.foes.length > 1 && f.mode !== 'all'){ f.foes.slice(1).forEach(q => { q.st = 0; }); h.say(c, 'Van Richten deals with the others; you need only fight the first.'); } else if(f.foes.length === 1){ f.allies = (f.allies || []).concat([{n:'Van Richten', sk:10, st:F.vr, st0:9, id:'a0'}]); f._vrOn = 1; } } },
  onWoundAll(c, st){ const F = F0(c), f = c.g.fight; if(f && f._vrOn && num(F.vr) > 0) return 'vrSplit'; if(hasI(c, 'Breastplate')) return 'breast'; return null; },
  fightWon(c, st, h){ const F = F0(c), lost = Math.max(0, num(F._stStart) - num(c.st)); if(F.ab_vigour && lost > 1){ const n = Math.floor(lost / 2); c.st = Math.min(num(c.stI), num(c.st) + n); h.say(c, `Unnatural Vigour: you recover ${n} Stamina.`); } const f = c.g.fight; if(f && f._vrOn && f.allies && f.allies[0]) F.vr = Math.max(0, Math.min(num(F.vr), f.allies[0].st));  },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c), w = c.sorW || {};
    if(kind === 'sk'){ let k = v; if(f){ if(f._stuck === f.rnd) k -= 2; if(f._down === f.rnd) k -= 1; if(f._web === f.rnd) k -= 99; if(f._coil && f.won < 2) k -= 1; if(f._jump && f._jumpAt === f.rnd) k -= 1; } if(st.unarmed){ k -= num((c.sorW || {}).atk); if(!F.ab_claw) k -= 1; } if(st.quickSk && !(F.ab_quick || (st.vigourOk && F.ab_vigour))) k += num(st.quickSk); if(F.windmillSk && ['120', '152', '169', '197'].includes(String(c.g.sec))) k -= 1; return k; }
    if(kind === 'foe'){ let k = v; if(hasI(c, 'Shield')) k -= 1; if(F.ab_call && x && !(x.magic || x.construct || x.undead)) k -= 1; return k; }
    if(kind === 'dmg'){ let d = v; if(f && f._tangle && f.rnd <= 2) return 0; if(f && f._griffin) return w.blunt ? 2 : 1; if(x && x.demon && !(w.silver || w.magic)) return 0; if(isWere(x) && (w.silver || w.magic)) d = 3; if(x && x.silverHurt && w.silver) d = 3; return d; }
    if(kind === 'foeDmg'){ return v; }
    return v; },
  fightActs(c, st, f){ const F = F0(c), A2 = [], x0 = f.foes.find(y => y.st > 0); if(!x0) return A2;
    if(f.rnd === 0 && !st._xb && hasI(c, 'Crossbow') && num(F.quarrels) > 0) A2.push({label:`Shoot the crossbow at ${x0.n} (${F.quarrels} quarrels): Test your Skill, 2 Stamina off`, n:2, run:(c, f, r, h) => { st._xb = 1; F.quarrels--; const t = r[0] + r[1]; if(t <= num(c.sk)){ x0.st -= F.silverQuarrels && isWere(x0) ? 3 : 2; h.say(c, `${t}: a hit. ${x0.n} Stamina ${Math.max(0, x0.st)}.`); } else h.say(c, `${t}: a miss.`); return null; }});
    const shots = num(F.lead) + num(F.silverShot); if(hasI(c, 'Flintlock Pistol') && shots > 0 && f.rnd === 0 && !st.noPistol){ const diff = num(c.sk) - num(x0.sk), allowed = diff < 0 ? 0 : diff === 0 ? 1 : diff; if(num(st._shots) < allowed) A2.push({label:`Fire the Flintlock Pistol at ${x0.n} (${num(st._shots) + 1} of ${allowed}; ${num(F.silverShot)} silver, ${num(F.lead)} lead): Test your Skill, then one die (6 kills)`, n:3, run:(c, f, r, h) => { st._shots = num(st._shots) + 1; const sv = num(F.silverShot) > 0 && (isWere(x0) || x0.undead || x0.demon || !num(F.lead)); if(sv) F.silverShot--; else F.lead--; const t = r[0] + r[1];
      if(t > num(c.sk)){ h.say(c, `${t}: the shot misses.`); return null; } if(r[2] === 6){ x0.st = 0; h.say(c, `${t}, then a 6: a kill shot. ${x0.n} is dead.`); return null; } if(!sv && (x0.undead || x0.demon)){ h.say(c, 'A lead bullet cannot hurt it.'); return null; } const d = sv && isWere(x0) ? 3 : 2; x0.st -= d; h.say(c, `${t}: a hit, ${d} Stamina off. ${x0.n} Stamina ${Math.max(0, x0.st)}.`); return null; }}); }
    return A2; },
  anyOpts(c){ const F = F0(c), o = []; if(c.g && c.g.fight) return o;
    if(hasI(c, 'Healing Potion')) o.push(['Drink the Healing Potion (Stamina to Initial, Change −2)', [drop('Healing Potion'), {t:'restore', a:['st']}, fn('chg', {n:-2, why:'the Healing Potion'})]]);
    if(hasI(c, 'Elixir of Expertise')) o.push(['Drink the Elixir of Expertise (Skill to Initial, +1 in your next fight)', [drop('Elixir of Expertise'), {t:'restore', a:['sk']}, flag('expertNext')]]);
    if(hasI(c, 'Potion of Fortune')) o.push(['Drink the Potion of Fortune (Luck to Initial)', [drop('Potion of Fortune'), {t:'restore', a:['lk']}]]);
    if(hasI(c, 'Fare-Thee-Well')) o.push(['Drink the Fare-Thee-Well (Luck to Initial; your next Test of Luck is Lucky)', [drop('Fare-Thee-Well'), {t:'restore', a:['lk']}, flag('fareWell')]]);
    if(F.vodkaTots && num(c.st) < num(c.stI)) o.push([`Drink a tot of vodka (${F.vodkaTots} left)`, [fn('vodka')]]);
    if(!F.wolf) for(const w of ['Wulfen Sword', 'Sword', 'Rapier', 'Silver Dagger', 'Dagger', 'Mace']) if(hasI(c, w) || (w === 'Sword' && !hasI(c, 'Sword') && false)) if(wpnN(c) !== w) o.push([`Fight with the ${w}${WPN[w].atk ? ` (${WPN[w].atk > 0 ? '+' : ''}${WPN[w].atk})` : ''}`, [fn('wield', {n:w})]]);
    if(!F.wolf && wpnN(c) !== 'Sword' && !hasI(c, 'Sword') && c.sorW0 !== false) {}
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['Change', String(num(F.change))]]; if(F.alarm != null) r.push(['Alarm', String(num(F.alarm))]);
    const ab = Object.keys(ABN).filter(k => F[k]).map(k => ABN[k]); if(ab.length) r.push(['Abilities', ab.join(', ')]);
    const W = Object.keys(F).filter(k => /^w[A-Z]/.test(k) && F[k]).map(k => k.slice(1)); if(W.length) r.push(['Codewords', W.join(', ')]);
    if(num(F.note)) r.push(['Noted', String(F.note)]); if(num(F.daggers)) r.push(['Silver Daggers found', String(F.daggers)]); if(num(F.vr) > 0) r.push(['Van Richten', `Stamina ${F.vr}`]);
    if(num(F.lead) + num(F.silverShot)) r.push(['Bullets', `${num(F.silverShot)} silver, ${num(F.lead)} lead`]); if(num(F.quarrels)) r.push(['Quarrels', String(F.quarrels)]); if(num(F.coffins)) r.push(['Coffins destroyed', String(F.coffins)]);
    return r; }
};
fnx.vodka = (c, s, h) => { const F = F0(c); F.vodkaTots--; F.vodkaSk = 1; F.vodkaAS = 1; h.chg(c, 'st', 3, {why:'a tot of vodka'}); return []; };
fnx.breast = (c, st, f, r, h) => { if(!r) return {label:'Your Breastplate: one die (1–3: 1 point less)', n:1}; if(r[0] <= 3){ c.st = num(c.st) + 1; h.say(c, 'The Breastplate takes 1 point.'); } return null; };
fnx.coils370 = () => null; fnx.jump97 = () => null; fnx.griffin232 = () => null; fnx.ten448 = () => null; fnx.demon464 = () => null; fnx.widow252 = () => null; fnx.wyrd388 = () => null;
fnx.tangle415 = (c, s, h) => { const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.sk); h.rec('The Tangleweb’s net: Test your Skill', r, 6, 0, ok ? 'You evade it' : 'Ensnared'); if(!ok){ F0(c)._tangled = 1; h.say(c, `${t}: ensnared. For two Attack Rounds you cannot hurt the spider.`); } else h.say(c, `${t}: you evade the net.`); return [fight(foe('Tangleweb Spider', 6, 7, {insect:1}), {})]; };
book0.fnDice.tangle415 = () => ['The Tangleweb’s net: Test your Skill', 2, ''];
fnx.hounds56 = (c, s, h) => { if(num(F0(c)._fRounds) > 6) return fnx.alarmUp(c, s, h); return []; };
/* the jumping spiders knock you down when they win their first round */
fnx.jumpW = (c, st, f, r, h) => { const x = f.foes.find(y => String(y.id) === String((f.pend || {}).from)); if(x && x.wins === 1 && !F0(c).ab_quick){ f._jumpAt = f.rnd + 1; h.say(c, `${x.n} knocks you down: −1 next round.`); } return null; };
/* non-combat wounds go through Unnatural Vigour */
const VW = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach((y, i) => { if(y && y.t === 'st' && y.n < 0 && !y.init) x[i] = fn('hurtV', {n:-y.n, why:y.why}); else VW(y); }); return; } if(x.t === 'fight') { for(const k of ['win', 'lose', 'after', 'lowTo', 'loseRowTo', 'winRowTo', 'noLossTo']) VW(x[k]); return; } for(const k in x) if(k !== 't') VW(x[k]); };
for(const k of Object.keys(S)) VW(S[k].s);
for(const k of Object.keys(S)) S[k].s.unshift(flag('v' + k));
const T2M = {shop54:[], shop170:[], noted:NOTED, abil20:Object.values(ABIL).map(String).concat(NOTED), abilR:Object.values(ABIL).map(String), wolves37:['369', '326'], wolves37r:['369', '326'], ring37:['369', '326'], wolves191:['271'], wolves191b:['271'], cadaver86:['73'], bauer270:['137'], bauer270b:['137'], circus294:['29', '281'], bats273:['7'], igor169:['197', '184'], silent100:['459'], maggot426:['114'], vamp228:['245'], fall36:['68'], arch150:['503', '300'], arch189:['300'], varc300:['399', '133', '216', '464'], gift349:['312', '381', '306'], alarmVs:['448', '477'], lady477:['10', '52'], moon503:['25', '285'], bridge239:['502', '380'], arrows104:['167', '117'], done104:['167', '117'], hatch14:[], vermin38:['143'], rounds473:['440', '486'], tangle415:[]};
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = x.f === 'pz' ? [PZA[x.key], PZF[x.key] === 'back' ? x.key : PZF[x.key]].filter(v => v != null).map(String) : [...(T2M[x.f] || [])];
    for(const k of ['y', 'n', 'to']){ if(k === 'n' && x.y === undefined) continue; const v = x[k]; if(typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); else if(Array.isArray(v)) v.forEach(z => { if(z && z.t === 'goto') o.push(String(z.to)); }); else if(v && v.t === 'goto') o.push(String(v.to)); }
    if(o.length) x.to2 = [...new Set(o)]; }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
window.BOOKS.ffe29 = book0;
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), to(1));
})();
