/* Andrew Chapman, Seas of Blood (Fighting Fantasy 16, Puffin, 1985). Sections 1 to 400.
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
const SK = (y, n, q, mod, lt) => ({t:'skill', y:A(y), n:A(n), q, mod:(+mod || 0) + (lt ? 1 : 0)});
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
const LOG = n => fn('log', {n});
const CR3 = (y, n) => fn('cr3', {y:A(y), n:A(n)});
const CREW = (n, why) => fn('crew', {n, why});
const CSK = (n, why, raise) => fn('csk', {n, why, raise});
const SLV = n => fn('slv', {n});
const CYC = (a, b) => fn('cyc', {a, b});
const CFIGHT = (name, strike, strength, o) => fn('cf0', Object.assign({name, strike, strength}, o || {}, {win:o && o.win != null ? A(o.win) : []}));
const stDie2 = why => ({t:'stD', d:'2d6', why});
def(1, ch('Abdul\u2019s Haveldar sails beside you out of Tak.', ['Raid the coastal shipping of Lagash', 55], ['Plunder the caravans of the Scythera Desert', 20], ['Patrol the Inland Sea by the isle of Enraki', 76]));
def(2, end('dead', 'The wheel of scythes crashes into you.'));
def(3, end('dead', 'Your creditor takes the Banshee; without a ship you cannot go on.'));
def(4, LOG(1), ch('Shurrupak and Marad war galleys close in from both sides.', ['Break through the Marad lines', 43], ['Break through the Shurrupak lines', 127]));
def(5, end('dead', 'The corridor collapses on you.'));
def(6, end('dead', 'The block crashes down on you.'));
def(7, CR3(387, 356));
def(8, end('dead', 'The monster\u2019s spiked tail crushes you.'));
def(9, end('dead', 'The poison eats into your brain.'));
def(10, CR3(LOG(5), LOG(6)), ch('A phosphorescent wreck lies in shallow water, holed at stern and bow.', ['Swim into the hole in the stern', 44], ['Swim into the hole in the bow', 33]));
def(11, end('dead', 'The skeleton\u2019s grip holds you until you starve.'));
def(12, to(90));
def(13, ch('The storm has carried you past the Shoals to Trysta.', ['Land on the island', 152], ['Sail south-east towards the Channel of Goth', 191], ['Sail south-west towards Kish', 223], ['Sail south-west towards the Roc', 27]));
def(14, lk(-2, 'the ghost\u2019s curse'), sk(-1, 'the ghost\u2019s curse'), to(210));
def(15, ch('In the Southern Sea:', ['Sell slaves and recruit crew at Shurrupak', 301], ['Go up the Kish Delta to the Dead City', 140], ['Sail across the Southern Sea for Nippur', 340]));
def(16, end('dead', 'The crypt fills with water and you drown.'));
def(17, end('dead', 'The great ball of snow crushes you.'));
def(18, CYC(0, -1), ch('The Cyclops lifts you by the left hand.', ['Chop the back of its elbow', 187], ['Kick it in the shoulder', 251], ['Back-hand it in the elbow', 145]));
def(19, ch('You aim for the space between the two nearest galleys.', ['Run exactly between them', 296], ['Veer off and shear a galley\u2019s oars', 275]));
def(20, CR3(LOG(5), LOG(6)), ch('An oasis village on the caravan routes.', ['Attack the village', 143], ['Lie in ambush in the dunes for a caravan', 79]));
def(21, end('dead', 'The Anemone\u2019s poison is fatal.'));
def(22, gold(27), SLV(3), to(376));
def(23, CREW(-2, 'the slime creatures on the beach'), ch('Your crew want to go back to the ship.', ['Force them on along the beach', 86], ['Head inland instead', 42]));
def(24, LOG(3), to(35));
def(25, end('dead', 'The Banshee runs aground and the Kishians capture you.'));
def(26, end('dead', 'The witch turns you into a parrot.'));
def(27, LOG(2), luck(67, 92));
def(28, K('recruit', {p:20, to:'180'}));
def(29, CYC(-2, -2), ch('The Cyclops lifts you by the arm.', ['Kick it in the shoulder', 251], ['Kick it in the armpit', 305], ['Back-hand it in the elbow', 145]));
def(30, ch('The cry rolls down the slopes again.', ['Take your crew up the ravine', 160], ['Creep up alone', 138]));
def(31, lk(-2, 'the ghost\u2019s curse'), sk(-1, 'the ghost\u2019s curse'), to(210));
def(32, CR3(LOG(4), LOG(5)), iff('log>50', 342, 213));
def(33, ch('A tentacled creature blocks your way out of the wreck.', ['Fight your way past it', 21], ['Find a way out through the ship', 57]));
def(34, to(19));
def(35, ch('Back aboard the Banshee:', ['Recruit men at Assur', 171], ['Gamble at Calah', 211], ['Raid the isle of Enraki', 76]));
def(36, K('final'));
def(37, K('stI', {n:-2}), K('loseBet'), ch('You come to some hours later.', ['Try the Bataar races', 270, '!seen:270'], ['Try the dice', 236, '!seen:236'], ['Leave Calah', 262]));
def(38, luck(133, 120));
def(39, ch('Your crew are turning into animals and the witch has fled into the house.', ['Go into the feasting-hall', 216], ['Take the side-door', 227]));
def(40, SLV(4), to(15));
def(41, to(176));
def(42, ch('A monster twice as long as the Banshee.', ['Run', 54], ['Fight', 70]));
def(43, CFIGHT('Marad Galley', 8, 12, {win:'208'}));
def(44, ch('Sea Sprites ask your help to recover a treasure.', ['Help them', 75], ['Do not', 383]));
def(45, CR3(LOG(5), LOG(6)), ch('Off Mount Martu-Amurru and the town of Kirkuk.', ['Frighten Kirkuk into handing over its gold', 102], ['Sail on down the coast towards Kish', 223], ['Raid the shipping lanes round the Shoals of Trysta', 66]));
def(46, CYC(-2, 0), ch('The Cyclops crashes onto sharp rocks.', ['Kick it in the ribs', 266], ['Kick it in the groin', 224], ['Punch it in the jaw', 196]));
def(47, CFIGHT('Town Militia', 6, 10, {win:'80'}));
def(48, K('ogre'));
def(49, ch('A steamy volcanic jungle.', ['Head for the higher slopes', 151], ['Search the lowland jungle', 184]));
def(50, end('fail', 'Abdul\u2019s pile of gold is far bigger: you have lost the wager.'));
def(51, end('dead', 'A war galley rams and breaks the Banshee.'));
def(52, ch('A cry of anguish comes from a snow-filled ravine.', ['Go into the ravine', 30], ['Go on down to the temple-castle', 111]));
def(53, ch('A stone door, and a gargoyle statue beside it.', ['Try to open the door', 69], ['Look closely at the statue', 88]));
def(54, ch('You flee back to the Banshee.', ['Sail to the neat-looking island', 386, '!seen:386'], ['Sail to the palm-covered island', 354, '!seen:354']));
def(55, CR3([LOG(5), to(68)], [LOG(6), to(181)]));
def(56, CSK(3, 'Mog and Ogmog join you', true), to(272));
def(57, to(44));
def(58, CREW(-4, 'boiling oil'), to(123));
def(59, K('slaveSell', {p:5}), to(279));
def(60, CYC(-2, -2), ch('The Cyclops dangles you upside down.', ['Kick it in the elbow', 235], ['Upper-cut to the groin', 177], ['Punch it in the stomach', 139]));
def(61, to(15));
def(62, K('recruit', {p:10, to:'180'}));
def(63, fight(foe('Awkmute', 8, 8), {onWound:'awk', win:125}));
def(64, ch('A great iron chain across the river halts the Banshee at the walls of Kish.', ['Send crewmen to unshackle the chain', 268], ['Turn back to the sea', 207]));
def(65, to(225));
def(66, CR3(LOG(4), LOG(5)), ch('A squall blows up near the Shoals of Trysta.', ['Run south with the storm', 103], ['Tack north into the wind', 142]));
def(67, CFIGHT('Roc', 10, 4, {win:'117'}));
def(68, CR3(87, 175));
def(69, luck(99, 6));
def(70, iff('has:Crossbow of Axillon', 163, 110));
def(71, item('Letter of free passage to Shurrupak'), ch('El-Shazar lets you go.', ['Head for Shurrupak', 301], ['Sail across the Southern Sea for Nippur', 340]));
def(72, K('slaveSell', {p:10}), to(279));
def(73, ch('The Bataar races are over for the day.', ['Try punch-out', 48, '!seen:48'], ['Try the dice', 236, '!seen:236'], ['Leave Calah', 262]));
def(74, CYC(0, -2), ch('The Cyclops dangles you upside down.', ['Kick it in the elbow', 235], ['Knee it in the chest', 122], ['Butt it in the ribs', 372]));
def(75, ch('The Krell\u2019s cave: the tunnel walls are pocked with holes.', ['Swim on down into the cave', 105], ['Look in one of the holes', 89]));
def(76, CR3(LOG(4), LOG(5)), ch('The isle of Enraki and the rich fortress of the warrior priests.', ['A direct assault on the fortress', 231], ['Get in by a deception and pilfer', 315], ['Go over the mountains to attack the rear', 188]));
def(77, ch('The King of the Four Winds invites you to his table.', ['Follow the herald to the King', 215], ['Return to your ship', 176]));
def(78, ch('Half a dozen men, mauled by the Roc.', ['Search their bodies', 229], ['Go on down the tunnel', 240]));
def(79, LOG(3), ch('Supplies are running low in the dunes.', ['Wait a few more days', 194], ['Give up and return to the Banshee', 35]));
def(80, fight(foe('Sith Orb', 10, 10), {win:97}));
def(81, fight([foe('First Pirate', 8, 4), foe('Second Pirate', 8, 6), foe('Third Pirate', 7, 6), foe('Jamil el-Fazouk', 9, 6)], {win:397}));
def(82, CYC(0, -1), ch('The Cyclops comes at you in a crouch.', ['A flying kick at its midriff', 60], ['A flying kick at its legs', 319], ['A flying kick at its head', 290]));
def(83, ch('The Banshee breaks into the open sea.', ['Head for Shurrupak', 301], ['Sail across the Southern Sea for Nippur', 340]));
def(84, ch('Nestafa is dead. You leave the docks.', ['Look for crew in the markets', 253], ['Look in the slums', 293]));
def(85, fight(foe('Giant Leech', 8, 8), {postRound:'leech', win:162, note:'The Leech sucks 2 Stamina every round it lives'}));
def(86, luck(230, 182));
def(87, CFIGHT('Warship', 10, 8, {win:'135', esc:'12'}));
def(88, ch('The gargoyle stands on rollers; wear-marks only on its left.', ['Push it to the left', 114], ['Push it to the right', 165]));
def(89, sk(-1, 'the eel'), to(105));
def(90, ch('The warship is left far behind.', ['Back into the Inland Sea towards Enraki', 76], ['Down the coast towards the Rivers of the Dead', 197]));
def(91, CYC(0, -2), ch('The Cyclops lifts you by the forearm.', ['Kick it in the armpit', 305], ['Bite it on the wrist', 276], ['Chop the back of its elbow', 187]));
def(92, fight(foe('Roc', 11, 10), {win:124}));
def(93, ch('The creature is half as high as the pit.', ['Leap off its back out of the pit', 352], ['Run round it for the door', 8]));
def(94, K('slaveSell', {p:15}), to(279));
def(95, to(7));
def(96, end('dead', 'El-Shazar\u2019s marines take the Banshee and you are sold as a slave.'));
def(97, gold(130), ch('The vault is yours.', ['Let your men sack the town', 141], ['Retreat to the Banshee', 113]));
def(98, SLV(1), luck(194, 24));
def(99, to(179));
def(100, to(50));
def(101, K('winBet', {m:1}), ch('You collect your stake from the wild man.', ['Try the Bataar races', 270, '!seen:270'], ['Try the dice', 236, '!seen:236'], ['Leave Calah', 262]));
def(102, CFIGHT('Kishian Soldiers', 8, 8, {win:'121'}));
def(103, luck(13, 172));
def(104, gold(68), SLV(3), ch('Lagash is too dangerous.', ['Back into the Inland Sea towards Enraki', 76], ['Down the coast towards the Rivers of the Dead', 197]));
def(105, ch('A side-tunnel leads off into the murk.', ['Take the side-passage', 136], ['Keep going down', 148]));
def(106, K('raceRes', {win:'Basilisk'}), to(73));
def(107, CFIGHT('Kishian Warship', 10, 8, {win:'287', esc:'332'}));
def(108, CR3(LOG(4), LOG(5)), ch('A beautiful woman feeds your crew at her farm.', ['Accept her offer and eat', 26], ['Decline and take what you need', 39]));
def(109, CFIGHT('Barge', 10, 8, {win:'395'}));
def(110, CFIGHT('The Horror', 12, 12, {win:'219'}));
def(111, ch('From a rocky point you can see into the castle.', ['Storm the low wall now', 149], ['Set fire to the temple with fire arrows first', 285]));
def(112, to(130));
def(113, ch('Back at the Banshee:', ['East through the Channel of Goth into the Southern Sea', 246], ['Into the Southern Sea by the Roc', 27]));
def(114, K('r3st', {y:'129', n:'9', q:'Roll three dice against your Stamina: the poison'}));
def(115, CYC(-2, 0), ch('The Cyclops is down.', ['Jump on its back', 361], ['Kick it in the groin', 224], ['Shoulder it in the head', 82]));
def(116, to(7));
def(117, ch('The Roc sinks into the sea.', ['Land on the island', 49], ['Go on through the straits to the Southern Sea', 15]));
def(118, K('raceRes', {win:'none'}), to(73));
def(119, SK(134, 159, 'Roll two dice: less than your Skill to steer through the Shoals', 0, 'lt'));
def(120, K('crewRoll', {d:'2d6', why:'the living island rolls over'}), ch('The sea-monster settles down.', ['Sail south towards the Channel of Goth', 4], ['Sail west towards the Roc', 257]));
def(121, ch('Winged Hussars are mustering down the street.', ['Run for the Banshee', 331], ['Escape through the streets into the forests of Mount Martu-Amurru', 355]));
def(122, CYC(-1, 0), ch('You land and face the Cyclops.', ['Punch it in the shoulder', 91], ['Punch it in the midriff', 18], ['Back-hand it in the armpit', 337]));
def(123, ch('Off the southern tip of Enraki.', ['Patrol the trade routes for merchantmen', 318], ['Recruit men at Assur', 171], ['Gamble at Calah', 211], ['Raid the Eastern Rim', 197]));
def(124, ch('The Roc drops you into its nest; a hole leads into a tunnel.', ['Climb down into the hole', 78], ['Scurry down the mountain to the forests', 61]));
def(125, item('Awkmute\u2019s Staff'), note('From now on, each time you wound an opponent, roll one die: on 1 or 2 its Skill drops 1 instead of its Stamina.'), ch('Two ways out of the ante-chamber.', ['Take the corridor', 173], ['Climb up the chimney', 199]));
def(126, to(322));
def(127, ch('The Shurrupak line comes on.', ['Cut across the front of the line for the coast', 34], ['Speed through the attacking vessels', 19]));
def(128, to(113));
def(129, K('setSt', {n:6}), to(179));
def(130, fight([foe('First Troglodyte', 9, 6), foe('Second Troglodyte', 8, 6), foe('Third Troglodyte', 7, 4), foe('Fourth Troglodyte', 7, 4)], {win:307}));
def(131, K('raceRes', {win:'Wazi Biin'}), to(73));
def(132, CYC(0, -1), ch('The Cyclops crashes to the ground.', ['Jump on its back', 361], ['Kick it in the ribs', 266], ['Shoulder it in the head', 82]));
def(133, ch('Nothing of interest on the island.', ['Sail south towards the Channel of Goth', 4], ['Sail west towards the Roc', 257]));
def(134, ch('The channel through the reefs splits.', ['Follow the wider branch', 170], ['Follow the narrower one', 198]));
def(135, SLV(5), ch('The warship burns.', ['Back into the Inland Sea towards Enraki', 76], ['Down the coast to the Rivers of the Dead', 197]));
def(136, ch('A gleaming white Unicorn\u2019s skull in a wall of bones.', ['Take the Unicorn skull', 201], ['Leave the skulls and go on', 168]));
def(137, K('slaveSell', {p:12}), to(279));
def(138, SK(209, 17, 'Roll two dice: less than your Skill to dodge the great snowball', 0, 'lt'));
def(139, CYC(-2, -2), ch('You face the Cyclops on shaky legs.', ['Punch it in the chest', 18], ['Elbow it in the ribs', 29], ['A flying kick at its chest', 206]));
def(140, CR3(LOG(4), LOG(5)), luck(64, 25));
def(141, CFIGHT('Kishian Cavalry', 11, 6, {win:'128', myMod:-2}));
def(142, R6([[1, 3, LOG(2)], [4, 6, LOG(3)]], 'Roll one die: days beating into the wind'), iff('logEven', 255, 212));
def(143, CFIGHT('Mercenaries', 9, 8, {win:'98'}));
def(144, ch('El-Fazouk claims the Banshee.', ['Hand it over peacefully', 3], ['Fight your way out', 81]));
def(145, CYC(-2, -2), ch('You scuttle behind the Cyclops.', ['Elbow it in the spine', 132], ['Elbow it in the back of the knee', 46], ['Punch it in the kidneys', 347]));
def(146, K('recruit', {p:20, to:null}), ch('New hands tell of a rich shrine to the gods of pestilence upriver.', ['Go upriver to the shrine', 335], ['Patrol south-east into the Inland Sea', 318], ['Sail south down the western coast', 45]));
def(147, to(53));
def(148, ch('A jagged slit, just wide enough to squeeze through.', ['Slide through the slit', 398], ['Go back up to the side-passage', 136]));
def(149, CFIGHT('Enraki Priests', 8, 10, {win:'274'}));
def(150, to(50));
def(151, to(78));
def(152, LOG(1), ch('A herd of cattle in empty, well-tended fields.', ['Let your crew steal the cattle', 41], ['Refuse and explore the island', 77]));
def(153, end('dead', 'Black fire engulfs the Banshee.'));
def(154, gold(112), to(7));
def(155, end('dead', 'One of your own crew shoots you.'));
def(156, CYC(-2, 0), ch('The Cyclops dangles you by one leg.', ['Punch it in the stomach', 139], ['Butt it in the ribs', 372], ['Kick it in the elbow', 235]));
def(157, CR3(LOG(5), LOG(6)), ch('Off Mount Martu-Amurru and the town of Kirkuk.', ['Frighten Kirkuk into handing over its gold', 102], ['Sail south along the coast towards Kish', 223]));
def(158, to(53));
def(159, CFIGHT('Kishian Warship', 10, 8, {win:'234'}));
def(160, CREW(-2, 'the great snowball'), ch('Shaggy white beasts are making more snowballs.', ['Charge them before they finish', 220], ['Retreat and go on along the path', 244]));
def(161, to(307));
def(162, ch('The Leech\u2019s hole has handholds cut in it.', ['Go on down the stairs', 183], ['Climb up the Leech\u2019s hole', 199]));
def(163, to(219));
def(164, CR3(LOG(1), LOG(2)), to(152));
def(165, to(179));
def(166, ch('A galley rests on the ice mountain.', ['Row over to the ice mountain', 221], ['Steer away and sail south', 217]));
def(167, CR3(LOG(4), LOG(5)), ch('The Three Sisters.', ['Land on the neat-looking island', 386], ['Land on the volcanic island', 369], ['Land on the palm-covered island', 354]));
def(168, fight(foe('Krell', 8, 12), {win:374}));
def(169, ch('The wheel misses you. Try another door?', ['The door with a star-burst', 380], ['The door with an upside-down triangle', 327], ['The door with a horizontal crescent', 249]));
def(170, CFIGHT('Reef Lurker', 9, 6, {win:'267'}));
def(171, CR3(LOG(5), LOG(6)), iff('logEven', 357, 376));
def(172, end('dead', 'The storm wrecks the Banshee on the Shoals of Trysta.'));
def(173, luck(289, 5));
def(174, end('dead', 'The parasites devour you.'));
def(175, CFIGHT('Warships', 10, 14, {win:'104'}));
def(176, end('fail', 'The King of the Four Winds blows you back to Tak: you cannot win the wager.'));
def(177, CYC(0, -1), ch('You drop to the ground.', ['Punch it in the chest', 18], ['Back-hand it in the armpit', 337], ['Elbow it in the ribs', 29]));
def(178, ch('An island not on your charts.', ['Land on it', 38], ['Sail on', 4]));
def(179, ch('A hall of alcoves, strewn with grey ovoid stones.', ['Look in an alcove', 218], ['Look closely at the stones', 190], ['Go to the far door', 248]));
def(180, ch('Recruiting done.', ['Sell your slaves', 349, '!seen:349'], ['Return to the Banshee', 238]));
def(181, CFIGHT('Barge', 8, 6, {win:'280'}));
def(182, end('dead', 'Your crew sail off in the Banshee and leave you stranded.'));
def(183, ch('The ghost asks: which way is the wind blowing these days on Enraki?', ['North', 338], ['East', 259], ['South', 31], ['West', 14]));
def(184, CFIGHT('Lizard Men', 7, 8, {win:'40'}));
def(185, LOG(1), luck(283, 146));
def(186, CFIGHT('Militiamen', 8, 10, {win:'128'}));
def(187, CYC(-1, 0), ch('You sprint behind the Cyclops.', ['Punch it in the leg', 115], ['Elbow it in the spine', 132], ['A flying kick into the middle of its back', 384]));
def(188, LOG(2), ch('An Enraki shrine on a ridge howls in the wind.', ['Detour to look at the shrine', 359], ['Keep on along the path', 52]));
def(189, K('slaveSell', {p:8}), to(279));
def(190, st(-2, 'gobs of acid'), fight(foe('Acid Ball', 9, 6), {win:205}));
def(191, CR3(LOG(4), LOG(5)), ch('An island not on your charts.', ['Land on it', 38], ['Go on to the Channel of Goth', 4], ['Head west, south of Trysta, for the Roc', 257]));
def(192, to(314));
def(193, end('dead', 'The Banshee sinks against the ice mountain.'));
def(194, CREW(-2, 'Lizard Men arrows'), CFIGHT('Caravan', 8, 6, {win:[LOG(1), to(329)]}));
def(195, to(240));
def(196, CYC(-2, 0), ch('The Cyclops comes at you in a crouch.', ['Punch it in the eye', 156], ['Step aside and elbow its arm', 74], ['A flying kick at its midriff', 60]));
def(197, CR3(LOG(5), LOG(6)), ch('Steep stony hills full of gullies.', ['Climb over the hills', 239], ['Search the gullies', 226]));
def(198, CR3(277, 341));
def(199, ch('A closet-like room with two doors.', ['The left door', 264], ['The right door', 289]));
def(200, to(50));
def(201, luck(232, 243));
def(202, K('bet', {g:20, sl:2}));
def(203, to(322));
def(204, CR3(LOG(3), LOG(4)), to(27));
def(205, ch('The Acid Ball lies in shreds.', ['Look in an alcove', 218, '!seen:218'], ['Go to the far door', 248]));
def(206, CYC(-2, 0), ch('The Cyclops lifts you by the forearm.', ['Back-hand it in the elbow', 145], ['Kick it in the armpit', 305], ['Bite it on the wrist', 276]));
def(207, ch('Back in the Southern Sea.', ['Search for provisions on Kazallu', 108], ['Sail out into the centre of the Southern Sea', 340]));
def(208, ch('A second line of Marad galleys comes in.', ['Keep trying to break through the Marad lines', 153], ['Try the smaller Shurrupak galleys', 127]));
def(209, to(111));
def(210, to(289));
def(211, CR3(LOG(5), LOG(6)), ch('The wharf-side gambling-pits of Calah.', ['Punch-out', 48], ['Bataar racing', 270], ['Dice', 236]));
def(212, ch('A storm-damaged merchant vessel lies to the south.', ['Board and sack it', 302], ['Frighten the master into handing over his gold', 326]));
def(213, ch('The black-robed creature says one of you must fight the keeper.', ['Agree to fight the keeper', 298], ['Ignore it and go through the break in the wall', 389]));
def(214, item('Crossbow of Axillon'), to(291));
def(215, ch('The King of the Four Winds asks about your journey.', ['Tell him its true nature', 260], ['Do not', 312]));
def(216, ch('A creature in the flames asks you a riddle about Albion.', ['You know the answer', 308, 'f:albion'], ['You do not', 317]));
def(217, ch('You need provisions and water to reach Nippur.', ['Land on Kazallu', 108], ['Land on the Three Sisters', 167]));
def(218, ch('A skeleton in rotting armor wears gold rings.', ['Take the rings', 11], ['Go to the far door', 248], ['Inspect the ovoid stones', 190, '!seen:190']));
def(219, ch('Back aboard the Banshee:', ['Sail to the neat island', 386, '!seen:386'], ['Sail to the palm-covered island', 354, '!seen:354']));
def(220, CREW(-2, 'another great snowball'), luck(244, 373));
def(221, ch('The galley lies in a deep valley of ice.', ['Walk up the middle of the valley', 273], ['Walk close to one side', 288]));
def(222, gold(52), ch('The Hydra is dead.', ['Patrol on towards the Shoals of Trysta', 66], ['Raid the west coast', 157], ['Raid the Eastern Rim', 10]));
def(223, CR3(LOG(5), LOG(6)), SK(263, 242, 'Roll two dice: less than your Skill to scale the cliffs of the Kish Isthmus', 0, 'lt'));
def(224, CYC(0, -2), ch('The Cyclops comes at you in a crouch.', ['A flying kick at its head', 290], ['Punch it in the eye', 156], ['Step aside and elbow its arm', 74]));
def(225, fight(foe('Abbot', 10, 8), {win:390}));
def(226, CFIGHT('Goblin Horde', 9, 12, {win:'147'}));
def(227, luck(278, 247));
def(228, gold(105), ch('You sold the idol in Assur.', ['Raid south down the western seaboard', 45], ['Sail south-east into the Inland Sea', 318]));
def(229, st(-2, 'the Brain-eaters'), iff('has:Helmet of Ut-Napishtim', 195, 174));
def(230, gold(16), ch('A wrecked galleon on the beach.', ['Turn inland', 42], ['Sail to the neat-looking island', 386, '!seen:386'], ['Sail to the palm-covered island', 354, '!seen:354']));
def(231, ch('Twenty-foot walls and iron gates between two towers.', ['Assault the walls', 367], ['Assault the gates', 303]));
def(232, lk(2, 'the Unicorn\u2019s horn'), to(168));
def(233, fight(foe('Shamit Gawel Nestafa', 9, 6), {win:84}));
def(234, SLV(10), ch('The tide lifts the Banshee off the rocks.', ['Sail round the shoals to Trysta', 164], ['South-west towards Kish', 223], ['South-west towards the Roc', 204], ['South-east towards the Channel of Goth', 191]));
def(235, CYC(-2, 0), ch('You face your stricken opponent.', ['Punch it in the shoulder', 91], ['Elbow it in the ribs', 29], ['A flying kick at its chest', 206]));
def(236, roll('2d6', [[2, 6, 144], [7, 7, 330], [8, 12, 144]], 'Roll two dice: a 7 keeps your ship'));
def(237, ch('El-Shazar will let you go for 200 Gold Pieces.', ['Pay the ransom', [gold(-200), to(71)], 'afford:200'], ['Will not or cannot pay', 96]));
def(238, ch('Out of Shurrupak into the Southern Sea.', ['Along the coast to the Three Sisters', 167], ['Out to sea and speed for Nippur', 378]));
def(239, ch('An ancient stone entrance into the hill.', ['Go down the tunnel with your best men', 158], ['Close it up and march on', 316]));
def(240, fight(foe('Invisible Striker', 7, 6), {skMod:-2, win:381, note:'You cannot see it: Skill −2'}));
def(241, to(318));
def(242, CREW(-1, 'fatal falls'), to(304));
def(243, end('dead', 'The tunnel collapses and buries you under the sea-bed.'));
def(244, to(111));
def(245, luck(137, 189));
def(246, unflag('toRoc'), CR3(LOG(5), LOG(6)), iff('logEven', 109, 178));
def(247, end('dead', 'The Basilisk turns you to stone.'));
def(248, ch('To greet Ut-Napishtim you must push (pull?) the handle into (out of?) the door.', ['Push the carved block into the door', 258], ['Pull it away from the door', 281]));
def(249, ch('A gigantic horned beast pulls itself into the pit.', ['Attack it', 399], ['Try something else', 93]));
def(250, to(50));
def(251, CYC(0, -1), ch('You scuttle behind the Cyclops.', ['Punch it in the back of the knee', 115], ['Punch it in the kidneys', 347], ['Elbow it in the spine', 132]));
def(252, gold(120), SLV(2), ch('The merchantman goes on its way.', ['Patrol on towards the Shoals of Trysta', 66], ['Raid the west coast', 157], ['Raid the Eastern Rim', 10]));
def(253, luck(62, 28));
def(254, gold(98), to(291));
def(255, ch('A Kishian warship closes from the north.', ['Run through the Shoals of Trysta', 119], ['Stand and fight', 107]));
def(256, to(322));
def(257, flag('toRoc'), CR3(LOG(3), LOG(4)), iff('logEven', 109, 27));
def(258, stDie2('the exploding block'), to(281));
def(259, flag('ghostBless'), note('From now on, whenever you roll three dice against your CREW STRENGTH, 2 is taken off the roll.'), to(210));
def(260, flag('sacks'), item('Sacks of the North and South Winds'), ch('Your crew think the sacks hold treasure.', ['Give them 100 Gold Pieces to keep quiet', [gold(-100), flag('sacksPaid'), to(368)], 'afford:100'], ['Insist they are being stupid', 396]));
def(261, CR3(83, 51));
def(262, ch('The port pilot speaks of a rich temple of the Priests of the Dead upriver.', ['Raid inland for the temple\u2019s treasure', 335], ['Head to Assur to recruit', 185], ['Hunt merchantmen in the Inland Sea', 318]));
def(263, ch('A small town across the tablelands.', ['Approach under cover of the forest', 353], ['March through the cornfields', 328]));
def(264, st(4, 'the pearly radiance'), lk(2, 'the pearly radiance'), to(289));
def(265, luck(365, 334));
def(266, CYC(-2, -2), ch('The Cyclops comes at you in a crouch.', ['A flying kick at its legs', 319], ['A flying kick at its midriff', 60], ['Punch it in the eye', 156]));
def(267, ch('Through the shoals: Trysta lies ahead.', ['Make for Trysta', 152], ['South-west towards Kish', 223], ['South-west towards the Roc', 27], ['South-east towards the Channel of Goth', 191]));
def(268, CREW(-2, 'the guarded chain'), to(207));
def(269, R6([[1, 2, 94], [3, 4, 72], [5, 6, 59]], 'Roll one die: trade in the bazaar'));
def(270, K('bet', {g:20, sl:2, set:'B'}));
def(271, CFIGHT('Giant Crayfish', 9, 8, {win:'116'}));
def(272, ch('Hoisting sail:', ['Patrol the Inland Sea for merchantmen', 318], ['South down the coast of the Eastern Rim', 10]));
def(273, stDie2('the crevasse'), to(288));
def(274, gold(85), SLV(10), to(123));
def(275, luck(313, 382));
def(276, CYC(0, -2), ch('The Cyclops thinks you are out cold.', ['Elbow it in the back of the knee', 46], ['Punch it in the leg', 115], ['A flying kick into the middle of its back', 384]));
def(277, ch('Through the shoals: Trysta lies ahead.', ['Make for Trysta', 152], ['South-west towards Kish', 223], ['South-west towards the Roc', 27], ['South-east towards the Channel of Goth', 191]));
def(278, to(216));
def(279, ch('Back from the slave-market.', ['Hire more crew', 371, '!seen:371'], ['Return to the Banshee and leave Shurrupak', 238]));
def(280, ch('The barge is burning; two locked doors below.', ['Force the left door', 214], ['Force the right door', 254]));
def(281, ch('UT-NAPISHTIM, KEEPER OF THE WATERS OF RETRIBUTION.', ['Open the sarcophagus', 292], ['Leave it be', 358]));
def(282, ch('Pirates in a lagoon are burying something.', ['Attack them', 393], ['Go back to the beach for provisions', 271]));
def(283, K('recruit', {p:10, to:null}), ch('A slave-dealer mentions a rich shrine upriver.', ['Go upriver to the shrine', 335], ['Patrol south-east into the Inland Sea', 318], ['Head south down the western coast', 45]));
def(284, ch('Four Troglodytes carry a heavy chest up the stairs.', ['Throw pebbles to split them up', 112], ['Charge them', 130], ['Roll your boulder down on them', 161]));
def(285, CFIGHT('Enraki Priests', 10, 16, {win:'274'}));
def(286, CFIGHT('Villagers', 7, 6, {win:'192'}));
def(287, SLV(11), ch('The Kishian warship burns.', ['Sail round the shoals to Trysta', 164], ['South-west towards Kish', 223], ['South-west towards the Roc', 204], ['South-east towards the Channel of Goth', 191]));
def(288, fight(foe('Ice Beast', 9, 10), {win:320}));
def(289, fight([foe('First Acolyte', 8, 6), foe('Second Acolyte', 7, 6)], {win:388}));
def(290, CYC(-1, 0), ch('The Cyclops dangles you upside down.', ['Knee it in the chest', 122], ['Butt it in the ribs', 372], ['Upper-cut to the groin', 177]));
def(291, SLV(3), CR3(90, 309));
def(292, item('Helmet of Ut-Napishtim'), gold(110), to(358));
def(293, K('recruitDie'));
def(294, ch('A large, heavily laden merchantman bound for Kish.', ['Attack it', 391], ['Leave it and patrol for something smaller', 66]));
def(295, to(322));
def(296, end('dead', 'A galley rams the Banshee in two.'));
def(297, luck(169, 2));
def(298, K('cycStart'));
def(299, iff('f:sacksPaid', 32, 379));
def(300, to(50));
def(301, CR3(LOG(5), LOG(6)), ch('In Shurrupak:', ['Sell your slaves first', 349], ['Hire more crew', 371]));
def(302, CFIGHT('Merchant Crew', 6, 6, {win:'392'}));
def(303, CREW(-2, 'arrows, spears and stones'), luck(343, 58));
def(304, ch('Your crew want to go back to the ship.', ['Give in to them', 113], ['Ridicule them and force them on', 155]));
def(305, CYC(-2, 0), ch('You run behind the stricken Cyclops.', ['Punch it in the kidneys', 347], ['Elbow it in the back of the knees', 46], ['A flying kick into the middle of its back', 384]));
def(306, CREW(2, 'an excellent spirit'), ch('Wreckage from some unfortunate vessel.', ['Patrol on towards the Shoals of Trysta', 66], ['Raid the west coast', 157], ['Raid the Eastern Rim', 10]));
def(307, gold(100), to(15));
def(308, to(339));
def(309, CFIGHT('Warship', 10, 8, {win:'135', esc:'12'}));
def(310, to(272));
def(311, K('cycEnd'), to(36));
def(312, iff('f:sacks', [flag('sacks4'), note('From now on, whenever you roll three dice against your CREW STRENGTH, 4 is taken off the roll.')], []), ch('The feast is over.', ['South-east towards the Channel of Goth', 191], ['South-west towards the Roc', 27]));
def(313, CREW(-2, 'volleys of arrows'), ch('A second, smaller squadron follows.', ['Cut in front of them for the shore', 261], ['Break through as before', 237]));
def(314, ch('Back at sea:', ['Sail to the volcanic island', 369], ['Sail to the palm-covered island', 354]));
def(315, st(-2, 'the fall into the pit'), ch('Four doors in the walls of the pit.', ['The star-burst', 380], ['The upside-down triangle', 327], ['The wheel', 297], ['The horizontal crescent', 249]));
def(316, ch('Two Giants block the way.', ['Charge them with your crew', 325], ['Deal with them yourself', 336]));
def(317, fight(foe('Salamander', 10, 6), {win:377}));
def(318, CR3(LOG(4), LOG(5)), iff('logEven', 363, 294));
def(319, CYC(0, -1), ch('Hanging upside down:', ['Upper-cut to the groin', 177], ['Punch it in the stomach', 139], ['Knee it in the chest', 122]));
def(320, item('Flame-red ring'), flag('albion'), note('The ring is inscribed with a riddle about Albion, and with its answer: you now know it.'), to(217));
def(321, K('raceRes', {win:'Awkspeed'}), ch('Awkspeed wins.', ['Bet on the Bataars again', 202], ['Try punch-out', 48, '!seen:48'], ['Try the dice', 236, '!seen:236']));
def(322, st(-4, 'the cats\u2019 claws'), ch('Which cat will you strike next?', ['Black', 295, '!seen:295'], ['White', 256, '!seen:256'], ['Red', 203, '!seen:203'], ['Brown', 126, '!seen:126'], ['Grey', 95]));
def(323, K('stI', {n:-2}), K('loseBet'), ch('The Ogre knocks you out of the ring.', ['Try punch-out against another champion', 385], ['Try the Bataar races', 270, '!seen:270'], ['Try the dice', 236, '!seen:236']));
def(324, luck(286, 345));
def(325, CFIGHT('Giants', 9, 6, {win:'344'}));
def(326, gold(117), ch('The merchant hands over his gold.', ['Round the shoals to Trysta', 164], ['South-west towards Kish', 223], ['South-west towards the Roc', 204], ['South-east towards the Channel of Goth', 191]));
def(327, fight([foe('First Elverine', 8, 6), foe('Second Elverine', 7, 4)], {win:65}));
def(328, luck(47, 186));
def(329, gold(63), SLV(1), to(35));
def(330, ch('Your debt is absolved.', ['Try Bataar racing', 270, '!seen:270'], ['Try punch-out', 48, '!seen:48'], ['Leave Calah', 262]));
def(331, CFIGHT('Winged Hussars', 11, 6, {win:'346'}));
def(332, ch('You sail away.', ['Round the shoals to Trysta', 164], ['South-west towards Kish', 223], ['South-west towards the Roc', 204], ['South-east towards the Channel of Goth', 191]));
def(333, CFIGHT('Hydra', 9, 8, {win:'222'}));
def(334, end('dead', 'You fall onto sharp boulders.'));
def(335, LOG(3), ch('The shrine: a wide corridor and steep stairs down.', ['Take the corridor', 63], ['Take the stairs', 85]));
def(336, ch('Mog will wrestle you.', ['Agree to wrestle', 366], ['Suggest staves instead', 351]));
def(337, CYC(-1, 0), ch('The Cyclops hauls you up by the forearm.', ['Bite it on the wrist', 276], ['Chop the back of its elbow', 187], ['Kick it in the shoulder', 251]));
def(338, lk(-2, 'the ghost\u2019s curse'), sk(-1, 'the ghost\u2019s curse'), to(210));
def(339, ch('The witch sets five floating cats on you.', ['Black', 295], ['White', 256], ['Red', 203], ['Brown', 126], ['Grey', 95]));
def(340, CR3(LOG(2), LOG(3)), to(378));
def(341, end('dead', 'The Banshee is holed on the rocks and sinks.'));
def(342, end('fail', 'You took more than fifty days to reach Nippur: you have lost the wager.'));
def(343, CFIGHT('Enraki Priests', 9, 12, {win:'274'}));
def(344, LOG(3), to(272));
def(345, end('dead', 'The villagers shoot you down in the enclosure.'));
def(346, K('slaveDice'), ch('The town has been stripped of its gold.', ['Down the coast towards Kish', 223], ['Into the Inland Sea towards the Shoals of Trysta', 66]));
def(347, CYC(-2, -2), ch('You both stagger back.', ['Shoulder it in the head', 82], ['Punch it in the jaw', 196], ['Kick it in the ribs', 266]));
def(348, K('raceRes', {win:'Fazima'}), ch('Fazima wins.', ['Bet on the Bataars again', 202], ['Try punch-out', 48, '!seen:48'], ['Try the dice', 236, '!seen:236']));
def(349, ch('Prices are low in the crowded slave-market.', ['Trust the selling to an agent', 245], ['Sell them yourself', 269]));
def(350, end('fail', 'Abdul has the edge by a hair: you have lost the wager.'));
def(351, ch('Staves on sandstone blocks: you have the first hit.', ['Aim at his head', 375], ['Aim at his feet', 394]));
def(352, to(225));
def(353, fight(foe('Bark Biter', 9, 8), {win:47}));
def(354, ch('A wide sandy beach and palms inland.', ['Head along the beach', 271], ['Head inland', 282]));
def(355, ch('The Banshee waits safely offshore.', ['Wait in the mountain forest for the Kishians to leave', 364], ['Sail down the coast towards Kish', 223], ['Sail into the Inland Sea towards the Shoals of Trysta', 66]));
def(356, end('fail', 'Lost in a storm, you never find Nippur in time.'));
def(357, CFIGHT('Kishian Warship', 10, 8, {win:'22', esc:'241'}));
def(358, ch('An archaic inscription circles a stone ring in the ceiling: it is unclear whether it says push or pull.', ['Pull the ring down', 310], ['Push it up', 16]));
def(359, lk(-2, 'the shrine\u2019s dread'), to(52));
def(360, st(-4, 'the razor blades'), sk(-1, 'the razor blades'), to(228));
def(361, CYC(-2, 0), ch('The Cyclops comes at you in a crouch.', ['A flying kick at its head', 290], ['A flying kick at its leg', 319], ['Step aside and elbow its arm', 74]));
def(362, K('raceRes', {win:'fell'}), ch('Your favourite trips and falls.', ['Bet on the Bataars again', 202], ['Try punch-out', 48, '!seen:48'], ['Try the dice', 236, '!seen:236']));
def(363, luck(306, 333));
def(364, LOG(3), K('slaveDice'), ch('The Banshee returns.', ['Down the coast towards Kish', 223], ['Into the Inland Sea towards the Shoals of Trysta', 66]));
def(365, to(284));
def(366, end('dead', 'Mog knocks you clean out of the circle and out of the world.'));
def(367, CFIGHT('Enraki Priests', 11, 16, {win:'274'}));
def(368, to(312));
def(369, ch('A sandy beach round a jungle island.', ['Head along the beach', 23], ['Head into the jungle', 42]));
def(370, K('winBet', {m:1}), ch('The Ogre staggers from the ring.', ['Punch-out again, against another champion', 385], ['Try the Bataar races', 270, '!seen:270'], ['Try the dice', 236, '!seen:236']));
def(371, ch('Where will you look for new crew?', ['In the docks', 233], ['In the market-place', 253], ['In the slums', 293]));
def(372, CYC(0, -2), ch('You regain your feet.', ['Punch it in the shoulder', 91], ['Back-hand it in the armpit', 337], ['A flying kick at its chest', 206]));
def(373, end('dead', 'An avalanche buries you and your crew.'));
def(374, flag('sprites'), note('The Sea Sprites\u2019 blessing: whenever you roll three dice against your CREW STRENGTH, you roll only two.'), ch('Back aboard the Banshee:', ['South towards Marad', 191], ['South-west towards the Shoals of Trysta', 66]));
def(375, stDie2('the Giant\u2019s tree-trunk'), to(272));
def(376, luck(283, 146));
def(377, to(339));
def(378, LOG(2), luck(166, 193));
def(379, end('fail', 'The south wind blows you back to Tak: you have lost the bet.'));
def(380, end('dead', 'Spikes impale you.'));
def(381, ch('A ledge climbs up the cavern; stairs lead down.', ['Inch along the ledge', 265], ['Walk down the stairs', 284]));
def(382, end('dead', 'Shurrupak marines overwhelm your pirates.'));
def(383, flag('spriteCurse'), note('The Sea Sprites\u2019 curse: whenever you must roll three dice against your CREW STRENGTH, the result counts as greater.'), ch('Back aboard the Banshee:', ['Into the Inland Sea towards the Shoals of Trysta', 66], ['South along the Eastern Rim towards Marad', 191]));
def(384, CYC(-2, -2), ch('You crawl out from under the Cyclops.', ['Punch it in the jaw', 196], ['Jump on its back', 361], ['Kick it in the groin', 224]));
def(385, K('wild'));
def(386, ch('Villagers run down to the shore with drums and garlands.', ['Land and ask for provisions', 324], ['Press on to another island', 314]));
def(387, iff('f:sacks', 299, 32));
def(388, ch('A huge ruby in the idol\u2019s maw.', ['Reach in for the jewel', 360], ['Lift the statue and carry it out', 228]));
def(389, end('dead', 'You are hanged between the statues.'));
def(390, gold(110), K('abbotSword'), to(123));
def(391, fight(foe('Shade', 11, 6), {win:252}));
def(392, SLV(5), ch('The merchant ship sinks.', ['Round the shoals to Trysta', 164], ['South-west towards Kish', 223], ['South-west towards the Roc', 204], ['South-east towards the Channel of Goth', 191]));
def(393, CFIGHT('Pirates', 10, 6, {win:'154'}));
def(394, luck(56, 344));
def(395, SLV(5), lk(2, 'the magic tiller'), iff('f:toRoc', 27, 178));
def(396, to(312));
def(397, gold(55), ch('El-Fazouk is dead.', ['Try punch-out', 48, '!seen:48'], ['Try Bataar racing', 270, '!seen:270'], ['Leave Calah', 262]));
def(398, end('dead', 'A giant clam holds you until the potion wears off.'));
def(399, end('dead', 'Your blade shatters and the horned beast kills you.'));
def(400, end('win', 'Your gold is far more than Abdul\u2019s: you are the greatest pirate.'));
const PG0 = 5, PGN = 253;
const PG = [0, 22, 22, 22, 24, 25, 25, 26, 26, 26, 27, 27, 28, 28, 29, 29, 30, 30, 31, 31, 32, 32, 32, 34, 34, 35, 35, 36, 36, 37, 37, 38, 38, 39, 39, 40, 40, 41, 41, 42, 42, 43, 43, 44, 44, 45, 46, 46, 48, 49, 49, 50, 50, 52, 52, 53, 53, 54, 54, 55, 55, 56, 56, 58, 59, 59, 60, 60, 61, 61, 62, 62, 62, 63, 63, 63, 64, 66, 66, 67, 67, 68, 68, 69, 69, 70, 70, 71, 71, 72, 72, 72, 74, 74, 75, 75, 75, 76, 76, 76, 76, 76, 78, 79, 79, 80, 80, 80, 82, 83, 83, 84, 84, 84, 85, 85, 85, 86, 86, 86, 88, 89, 89, 90, 90, 91, 91, 91, 92, 92, 92, 93, 93, 94, 94, 95, 95, 96, 96, 96, 97, 97, 98, 98, 98, 99, 99, 100, 100, 101, 101, 101, 102, 102, 103, 103, 104, 105, 106, 106, 108, 109, 109, 110, 110, 111, 111, 112, 114, 114, 115, 115, 116, 116, 116, 116, 117, 117, 118, 118, 118, 120, 121, 122, 124, 124, 125, 125, 126, 126, 127, 127, 128, 128, 130, 131, 131, 132, 132, 132, 133, 133, 133, 134, 134, 134, 135, 135, 135, 136, 136, 137, 137, 138, 139, 139, 140, 140, 142, 142, 143, 143, 144, 144, 145, 145, 146, 147, 147, 148, 148, 150, 150, 151, 152, 152, 154, 155, 155, 156, 156, 157, 157, 157, 158, 158, 158, 158, 159, 159, 160, 160, 161, 162, 162, 164, 164, 165, 165, 165, 166, 167, 167, 168, 168, 168, 169, 169, 170, 170, 171, 171, 171, 172, 172, 172, 173, 173, 173, 174, 174, 174, 176, 177, 178, 179, 179, 180, 182, 182, 183, 183, 184, 184, 185, 185, 186, 186, 188, 189, 189, 189, 189, 190, 190, 191, 191, 192, 192, 192, 193, 193, 194, 194, 195, 195, 198, 198, 199, 199, 200, 201, 202, 202, 204, 205, 206, 208, 208, 209, 209, 210, 210, 212, 212, 213, 213, 214, 214, 215, 215, 216, 216, 216, 217, 217, 217, 218, 218, 219, 219, 220, 220, 222, 222, 223, 223, 224, 224, 225, 225, 226, 226, 226, 227, 227, 228, 228, 228, 229, 229, 230, 230, 231, 231, 232, 232, 232, 234, 234, 235, 235, 236, 236, 237, 237, 238, 238, 240, 241, 242, 244, 245, 245, 246, 246, 247, 247, 248, 248, 250];
const PE = [0, 22, 22, 24, 25, 25, 26, 26, 26, 27, 27, 28, 28, 29, 29, 30, 30, 31, 31, 32, 32, 32, 34, 34, 35, 35, 36, 36, 37, 37, 38, 38, 39, 39, 40, 40, 41, 41, 42, 42, 43, 43, 44, 44, 45, 46, 46, 48, 49, 49, 50, 50, 52, 52, 53, 53, 54, 54, 55, 55, 56, 56, 58, 59, 59, 60, 60, 61, 61, 62, 62, 62, 63, 63, 63, 64, 66, 66, 67, 67, 68, 68, 69, 69, 70, 70, 71, 71, 72, 72, 72, 74, 74, 75, 75, 75, 76, 76, 76, 76, 76, 78, 79, 79, 80, 80, 80, 82, 83, 83, 84, 84, 84, 85, 85, 85, 86, 86, 86, 88, 89, 89, 90, 90, 91, 91, 91, 92, 92, 92, 93, 93, 94, 94, 95, 95, 96, 96, 96, 97, 97, 98, 98, 98, 99, 99, 100, 100, 101, 101, 101, 102, 102, 103, 103, 104, 105, 106, 106, 108, 109, 109, 110, 110, 111, 111, 112, 114, 114, 115, 115, 116, 116, 116, 116, 117, 117, 118, 118, 118, 120, 121, 122, 124, 124, 125, 125, 126, 126, 127, 127, 128, 128, 130, 131, 131, 132, 132, 132, 133, 133, 133, 134, 134, 134, 135, 135, 135, 136, 136, 137, 137, 138, 139, 139, 140, 140, 142, 142, 143, 143, 144, 144, 145, 145, 146, 147, 147, 148, 148, 150, 150, 151, 152, 152, 154, 155, 155, 156, 156, 157, 157, 157, 158, 158, 158, 158, 159, 159, 160, 160, 161, 162, 162, 164, 164, 165, 165, 165, 166, 167, 167, 168, 168, 168, 169, 169, 170, 170, 171, 171, 171, 172, 172, 172, 173, 173, 173, 174, 174, 174, 176, 177, 178, 179, 179, 180, 182, 182, 183, 183, 184, 184, 185, 185, 186, 186, 188, 189, 189, 189, 189, 190, 190, 191, 191, 192, 192, 192, 193, 193, 194, 194, 195, 195, 198, 198, 199, 199, 200, 201, 202, 202, 204, 205, 206, 208, 208, 209, 209, 210, 210, 212, 212, 213, 213, 214, 214, 215, 215, 216, 216, 216, 217, 217, 217, 218, 218, 219, 219, 220, 220, 222, 222, 223, 223, 224, 224, 225, 225, 226, 226, 226, 227, 227, 228, 228, 228, 229, 229, 230, 230, 231, 231, 232, 232, 232, 234, 234, 235, 235, 236, 236, 237, 237, 238, 238, 240, 241, 242, 244, 245, 245, 246, 246, 247, 247, 248, 248, 250, 250];
const RULINGS = [
  ['Your crew', 'CREW STRIKE (one die plus 6) and CREW STRENGTH (two dice plus 6) are rolled for you when you set out. CREW STRENGTH can never go above its Initial score; if it falls to 0 your crew are wiped out.'],
  ['The LOG', 'The guide keeps your LOG of days. Each day added gives back 1 Stamina, as the rules say, up to your Initial score.'],
  ['Rolls against CREW STRENGTH', 'You roll three dice and need less than your CREW STRENGTH. The ghost\u2019s blessing takes 2 off the roll and the sacks of the winds take 4 off; with the Sea Sprites\u2019 blessing you roll only two dice; under their curse the roll always fails.'],
  ['Crew battles', 'Each round both sides roll two dice and add their STRIKE; the higher wounds the other for 2 STRENGTH. Where the book offers an escape, you may take it after a round your crew win, losing 2 CREW STRENGTH.'],
  ['Bets in Calah', 'A Bataar bet is 20 Gold Pieces or 2 slaves on one lizard; a win pays as much as you staked. At punch-out you name your stake (up to 50 against the Ogre), and the first blow wins the bout.'],
  ['The Cyclops (298)', 'You wrestle it without your sword. The guide keeps its Stamina, starting at 16: the moment it reaches 0 you turn to 311.'],
  ['Your gold at Nippur (36)', 'The guide rounds your gold down to the hundred, halves it and turns you there (400 if more than 400). Slaves count for nothing unless you sold them.']
];
const cs = c => num(F0(c).cs), csI = c => num(F0(c).csI);
const fnx = {
  log(c, s, h){ const F = F0(c); F.log = num(F.log) + num(s.n); const g = Math.min(num(s.n), Math.max(0, num(c.stI) - num(c.st))); if(g) c.st = num(c.st) + g;
    h.say(c, `+${s.n} day${s.n > 1 ? 's' : ''} to your LOG: ${F.log} of 50.${g ? ` Resting: +${g} Stamina, ${c.st}.` : ''}`); return []; },
  cr3(c, s, h){ const F = F0(c); if(F.spriteCurse){ h.say(c, 'The Sea Sprites\u2019 curse: the roll counts as greater than your CREW STRENGTH.'); return s.n; }
    const nd = F.sprites ? 2 : 3, r = h.roll(nd), m = (F.ghostBless ? 2 : 0) + (F.sacks4 ? 4 : 0), t = r.reduce((a, b) => a + b, 0) - m, ok = t < cs(c);
    h.rec(`Roll ${nd === 2 ? 'two' : 'three'} dice against your CREW STRENGTH (${cs(c)})`, r, 6, -m, ok ? 'Less' : 'Not less'); h.say(c, `${t}${m ? ` (after taking off ${m})` : ''}: ${ok ? 'less than' : 'not less than'} your CREW STRENGTH of ${cs(c)}.`);
    return ok ? s.y : s.n; },
  crew(c, s, h){ const F = F0(c); const b = cs(c); F.cs = Math.min(csI(c), Math.max(0, b + num(s.n))); h.say(c, `CREW STRENGTH ${s.n > 0 ? '+' : '\u2212'}${Math.abs(s.n)}${s.why ? ' (' + s.why + ')' : ''}: ${F.cs} of ${csI(c)}.`);
    if(F.cs <= 0) return [end('dead', 'Your crew have been wiped out.')]; return []; },
  csk(c, s, h){ const F = F0(c); F.ck = num(F.ck) + num(s.n); if(s.raise && F.ck > num(F.ckI)) F.ckI = F.ck; h.say(c, `CREW STRIKE +${s.n}${s.why ? ' (' + s.why + ')' : ''}: ${F.ck}.`); return []; },
  slv(c, s, h){ const F = F0(c); F.slaves = Math.max(0, num(F.slaves) + num(s.n)); h.say(c, `${s.n > 0 ? '+' : '\u2212'}${Math.abs(s.n)} slave${Math.abs(s.n) === 1 ? '' : 's'}: ${F.slaves} in your hold.`); return []; },
  slaveSell(c, s, h){ const F = F0(c), n = num(F.slaves), g = n * num(s.p); F.slaves = 0; c.gold = num(c.gold) + g; h.say(c, `${n} slave${n === 1 ? '' : 's'} sold at ${s.p} each: +${g} Gold Pieces.`); return []; },
  slaveDice(c, s, h){ return [dz('sd', '2d6', 'Roll two dice for the slaves you take'), fn('slaveDiceB')]; },
  slaveDiceB(c, s, h){ return [SLV(num(F0(c).sd))]; },
  recruit(c, s, h){ const F = F0(c), room = csI(c) - cs(c), o = [];
    if(room > 0 && num(c.gold) >= num(s.p)) o.push([`Recover 1 point of CREW STRENGTH for ${s.p} Gold Pieces`, [gold(-num(s.p)), CREW(1, 'new hands'), fn('recruit', s)]]);
    o.push([room > 0 ? 'Recruit no more' : 'Your crew are at full strength', s.to ? [to(s.to)] : []]); return [ch(`CREW STRENGTH ${cs(c)} of ${csI(c)}. Gold ${num(c.gold)}.`, ...o)]; },
  recruitDie(c, s, h){ const room = csI(c) - cs(c), o = [];
    if(room > 0 && num(c.gold) >= 50) o.push(['Spend 50 Gold Pieces and roll one die for the points you recover', [gold(-50), dz('rd', '1d6', 'Roll one die: the CREW STRENGTH you recover'), fn('recruitDieB')]]);
    o.push(['Recruit no more', [to(180)]]); return [ch(`CREW STRENGTH ${cs(c)} of ${csI(c)}. Gold ${num(c.gold)}.`, ...o)]; },
  recruitDieB(c, s, h){ return [CREW(num(F0(c).rd), 'men from the slums'), fn('recruitDie')]; },
  stI(c, s, h){ c.stI = Math.max(1, num(c.stI) + num(s.n)); c.st = Math.max(0, Math.min(num(c.stI), num(c.st) + num(s.n))); h.say(c, `Initial Stamina ${s.n} for good: ${c.stI}. Stamina ${c.st}.`); return num(c.st) <= 0 ? [end('dead', 'Your Stamina is gone.')] : []; },
  setSt(c, s, h){ c.st = Math.min(num(c.st), num(s.n)); h.say(c, `Your Stamina is now ${c.st}.`); return []; },
  crewRoll(c, s, h){ return [dz('crr', s.d, `Roll ${s.d === '2d6' ? 'two dice' : s.d}: the CREW STRENGTH you lose`), fn('crewRollB', {why:s.why})]; },
  crewRollB(c, s, h){ return [CREW(-num(F0(c).crr), s.why)]; },
  r3st(c, s, h){ const r = h.roll(3), t = r[0] + r[1] + r[2], ok = t <= num(c.st); h.rec(s.q, r, 6, 0, ok ? 'Survived' : 'Too much'); h.say(c, `${t} against your Stamina of ${num(c.st)}.`); return [to(ok ? s.y : s.n)]; },
  abbotSword(c, s, h){ h.say(c, 'The abbot\u2019s sword of Marad steel: +2 Skill in hand-to-hand combat.'); return [{t:'wpnAdd', w:{n:'Abbot\u2019s sword', atk:2, dmg:2, sword:true}}]; },
  /* bets */
  bet(c, s, h){ const F = F0(c), L = s.set === 'B' ? ['Fazima', 'Awkspeed', 'el-Savak'] : ['Omar Shazi', 'Basilisk', 'Wazi Biin', 'el-Savak'], o = [];
    for(const n of L){ if(num(c.gold) >= num(s.g)) o.push([`${n}: 20 Gold Pieces`, [fn('betSet', {pick:n, k:'gold', amt:num(s.g)}), fn('betRoll', {set:s.set})]]); if(num(F.slaves) >= num(s.sl)) o.push([`${n}: 2 slaves`, [fn('betSet', {pick:n, k:'slaves', amt:num(s.sl)}), fn('betRoll', {set:s.set})]]); }
    if(!o.length) return [note('You have neither 20 Gold Pieces nor 2 slaves to bet.'), to(73)];
    return [ch('Which Bataar will you back?', ...o)]; },
  betSet(c, s, h){ F0(c).bet = {pick:s.pick, k:s.k, amt:s.amt}; return []; },
  betRoll(c, s, h){ return [s.set === 'B' ? R6([[1, 2, 321], [3, 4, 348], [5, 6, 362]], 'Roll one die: the race') : R6([[1, 2, 118], [3, 4, 131], [5, 6, 106]], 'Roll one die: the race')]; },
  raceRes(c, s, h){ const F = F0(c), b = F.bet; if(!b) return []; delete F.bet; const won = b.pick === s.win, d = won ? b.amt : -b.amt;
    if(b.k === 'gold') c.gold = Math.max(0, num(c.gold) + d); else F.slaves = Math.max(0, num(F.slaves) + d);
    h.say(c, `${b.pick} ${won ? 'won' : 'lost'}: ${won ? '+' : '\u2212'}${b.amt} ${b.k === 'gold' ? 'Gold Pieces' : 'slaves'}.`); return []; },
  ogre(c, s, h){ return [{t:'num', q:'How many Gold Pieces will you bet (up to 50)?', min:0, max:Math.min(50, num(c.gold)), k:'betG', btn:'Bet', simAns:Math.min(10, num(c.gold))}, fn('betG'),
    fight(foe('Ogre Champion', 11, 99), {noDmg:true, punch:true, noLuck:true, winRow:1, winRowTo:370, loseRow:1, loseRowTo:323, note:'The first to hit the other wins the bout'})]; },
  wild(c, s, h){ return [{t:'num', q:'How many Gold Pieces will you bet?', min:0, max:num(c.gold), k:'betG', btn:'Bet', simAns:Math.min(10, num(c.gold))}, fn('betG'),
    fight(foe('Wild Man', 12, 99), {noDmg:true, punch:true, noLuck:true, winRow:1, winRowTo:101, loseRow:1, loseRowTo:37, note:'The first to hit the other wins the bout'})]; },
  betG(c, s, h){ F0(c).bet = {k:'gold', amt:Math.min(num(F0(c).betG), num(c.gold))}; return []; },
  winBet(c, s, h){ const F = F0(c), b = F.bet; if(!b) return []; delete F.bet; c.gold = num(c.gold) + b.amt; h.say(c, `You win ${b.amt} Gold Pieces.`); return []; },
  loseBet(c, s, h){ const F = F0(c), b = F.bet; if(!b) return []; delete F.bet; c.gold = Math.max(0, num(c.gold) - b.amt); h.say(c, `You lose your stake of ${b.amt} Gold Pieces.`); return []; },
  /* the Cyclops */
  cycStart(c, s, h){ const F = F0(c); F.cyc = 16; c.sorW = null; c.sorWs = []; h.say(c, 'The Cyclops throws your sword into a niche high in the wall. Its Stamina is 16; when it reaches 0, turn to 311.');
    return [ch('Your opening attack:', ['A flying kick at its chest', 206], ['Punch it in the shoulder', 91], ['Jump in close and elbow it in the ribs', 29])]; },
  cyc(c, s, h){ const F = F0(c); if(F.cyc == null) F.cyc = 16; if(num(s.a)){ F.cyc = num(F.cyc) + num(s.a); h.say(c, `The Cyclops ${s.a}: Stamina ${Math.max(0, F.cyc)}.`); }
    if(num(s.b)) return [st(num(s.b), 'the Cyclops'), fn('cycChk')]; return [fn('cycChk')]; },
  cycChk(c, s, h){ if(num(c.st) <= 0) return [end('dead', 'The Cyclops kills you.')]; if(num(F0(c).cyc) <= 0) return [note('The Cyclops\u2019 Stamina has reached 0.'), to(311)]; return []; },
  cycEnd(c, s, h){ delete F0(c).cyc; return []; },
  final(c, s, h){ const g = Math.floor(num(c.gold) / 100) * 100, n = g / 2; h.say(c, `Your gold, ${num(c.gold)}, rounded down to ${g} and halved: ${n}.`); return [to(n > 400 ? 400 : Math.max(50, n))]; },
  /* crew battles */
  cf0(c, s, h){ F0(c).cf = {name:s.name, sk:num(s.strike), st:num(s.strength), win:s.win, esc:s.esc || null, my:num(s.myMod), rnd:0}; h.say(c, `Your crew must fight: ${s.name} (STRIKE ${s.strike}, STRENGTH ${s.strength}). Your CREW STRIKE ${num(F0(c).ck)}${num(s.myMod) ? ` (${s.myMod} to your rolls)` : ''}, CREW STRENGTH ${cs(c)}.`); return [fn('cfR')]; },
  cfR(c, s, h){ const F = F0(c), B = F.cf; B.rnd++; const yr = h.roll(2), fr = h.roll(2), y = yr[0] + yr[1] + num(F.ck) + B.my, e = fr[0] + fr[1] + B.sk;
    h.rec(`Crew battle round ${B.rnd}`, yr, 6, num(F.ck) + B.my, '', {you:y, name:B.name, dice:fr, adds:B.sk, tot:e});
    if(y > e){ B.st -= 2; B.won = 1; h.say(c, `Round ${B.rnd}: your crew ${y}, ${B.name} ${e}. Your crew wound them: STRENGTH ${Math.max(0, B.st)}.`); }
    else if(e > y){ B.won = 0; F.cs = Math.max(0, cs(c) - 2); h.say(c, `Round ${B.rnd}: your crew ${y}, ${B.name} ${e}. They wound your crew: CREW STRENGTH ${F.cs}.`); }
    else { B.won = 0; h.say(c, `Round ${B.rnd}: both ${y}. No harm done.`); }
    return [fn('cfN')]; },
  cfN(c, s, h){ const F = F0(c), B = F.cf; if(cs(c) <= 0){ delete F.cf; return [end('dead', 'Your crew have been wiped out.')]; }
    if(B.st <= 0){ const w = B.win; delete F.cf; return [note(`Your crew have beaten the ${B.name}.`), ...w]; }
    if(B.esc && B.won) return [ch('Your crew have the upper hand this round.', ['Escape (\u22122 CREW STRENGTH)', [fn('cfEsc')]], ['Fight on', [fn('cfR')]])];
    return [fn('cfR')]; },
  cfEsc(c, s, h){ const F = F0(c), e = F.cf.esc; delete F.cf; return [CREW(-2, 'breaking away'), to(e)]; },
  /* fight hooks */
  awk(c, st, f, r, h){ if(!r) return {label:'Roll one die: what the Awkmute\u2019s blow does', n:1}; const v = r[0];
    if(v <= 2) h.say(c, `${v}: the usual wound.`); else if(v <= 4){ c.st = num(c.st) + 2; c.sk = Math.max(0, num(c.sk) - 1); h.say(c, `${v}: instead of a wound, \u22121 Skill (${c.sk}). Stamina ${c.st}.`); } else { c.st = num(c.st) + 2; c.lk = Math.max(0, num(c.lk) - 1); h.say(c, `${v}: instead of a wound, \u22121 Luck (${c.lk}). Stamina ${c.st}.`); } },
  leech(c, st, f, r, h){ if(f.foes.some(x => x.st > 0)){ h.chg(c, 'st', -2, {quiet:true}); h.say(c, `The Leech sucks 2 Stamina: ${num(c.st)}.`); } },
  staffHit(c, st, f, r, h){ if(!r) return {label:'Roll one die for the Awkmute\u2019s staff: on 1 or 2 the blow saps Skill instead', n:1}; const x = f.foes.find(y => y.id === f.pend.to) || f.foes.find(y => y.st > 0);
    if(r[0] <= 2 && x){ x.st += f.pend.d; x.sk = num(x.sk) - 1; h.say(c, `${r[0]}: ${x.n} loses 1 Skill (${x.sk}) instead of Stamina (${x.st}).`); } else h.say(c, `${r[0]}: the usual wound.`); }
};
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), fn('crewShow'), to(1));
fnx.crewShow = (c, s, h) => { const F = F0(c); if(F.cs == null || F.crewNew){ delete F.crewNew; const a = h.roll(1), b = h.roll(2); F.ck = a[0] + 6; F.ckI = F.ck; F.cs = b[0] + b[1] + 6; F.csI = F.cs; h.rec('CREW STRIKE: one die plus 6', a, 6, 6, String(F.ck)); h.rec('CREW STRENGTH: two dice plus 6', b, 6, 6, String(F.cs)); } h.say(c, `Your crew: CREW STRIKE ${num(F.ck)}, CREW STRENGTH ${cs(c)}. You have 20 Gold Pieces and fifty days to reach Nippur with more gold than Abdul.`); return []; };
const book0 = {id:'ff:16', sys:'ff', title:'Seas of Blood', series:'Fighting Fantasy', start:'start', S, fn:fnx, rulings:[], prov0:0, gold0:20, potion:false, kit:['Scimitar'],
  fnDice:{cr3:(c, st) => ['Roll the dice against your CREW STRENGTH', F0(c).sprites ? 2 : 3, ''], cfR:(c, st) => ['Roll for this round of the crew battle', 4, ''], r3st:(c, st) => [st.q, 3, '']},
  kitText:'A scimitar, the pirate ship Banshee and her crew, and 20 Gold Pieces. Your CREW STRIKE and CREW STRENGTH are rolled with your Skill, Stamina and Luck.',
  startLine:'You and Abdul the Butcher race from Tak to Nippur: fifty days, and the one with the most gold wins.',
  weapon:c => c.sorW ? c.sorW.n : 'Bare hands',
  begin(c){ const F = F0(c); if(F.cs == null){ F.ck = F.ckI = 9; F.cs = F.csI = 13; F.crewNew = 1; } F.log = num(F.log); F.slaves = num(F.slaves); if(!c.sorW || c.sorW.n === 'Sword') c.sorW = {n:'Scimitar', dmg:2, sword:true, edge:true}; },
  setupRows(c){ return [['Crew', 'CREW STRIKE one die + 6 and CREW STRENGTH two dice + 6, rolled as you set sail']]; },
  fightAdj(c, st, kind, x, v, f){ if(st.punch && (kind === 'dmg' || kind === 'foeDmg')) return 0; return v; },
  fightStart(c, st, f){ st.onHit = hasI(c, 'Awkmute\u2019s Staff') && !st.noDmg ? 'staffHit' : undefined; },
  test(c, t){ const F = F0(c);
    if(t === 'logEven') return num(F.log) % 2 === 0;
    if(t === 'log>50') return num(F.log) > 50; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c); const r = [['CREW STRIKE', String(num(F.ck))], ['CREW STRENGTH', `${cs(c)} of ${csI(c)}`], ['LOG', `${num(F.log)} of 50 days`], ['Slaves', String(num(F.slaves))]];
    const b = [F.ghostBless && 'the ghost\u2019s blessing (\u22122)', F.sacks4 && 'the sacks of the winds (\u22124)', F.sprites && 'the Sea Sprites\u2019 blessing (two dice)', F.spriteCurse && 'the Sea Sprites\u2019 curse'].filter(Boolean);
    if(b.length) r.push(['Crew rolls', b.join(', ')]); if(F.cyc != null) r.push(['The Cyclops', `Stamina ${Math.max(0, num(F.cyc))}`]); return r; }
};
window.BOOKS.ff16 = book0;
})();
