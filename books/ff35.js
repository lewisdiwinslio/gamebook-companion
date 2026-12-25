/* Luke Sharp, Daggers of Darkness (Fighting Fantasy 35, Puffin, 1988). Sections 1 to 400.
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
const luck = (y, n, q) => ({t:'if', c:'f:ab_fortune', y:[{t:'note', x:'Power of Fortune: you are Lucky without rolling.'}, ...A(y)], n:[{t:'luck', y:A(y), n:A(n), q}]});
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
const luckM = (y, n, mod, q) => ({t:'if', c:'f:ab_fortune', y:[{t:'note', x:'Power of Fortune: you are Lucky without rolling.'}, ...A(y)], n:[{t:'luck', y:A(y), n:A(n), q, mod}]});
const R6 = (tbl, q) => roll('1d6', tbl, q);
const stDieS = (why, plus) => ({t:'stD', d:'1d6' + (plus ? '+' + plus : ''), why});
const callTo = n => ({t:'call', to:String(n)}), ret = {t:'ret'};
const hasI = (c, n) => inv(c).includes(n);
const PS = n => fn("psn", {n});
def(1, PS(2), st(-1, 'the climb'), ch('A body, a dagger in its chest, and an open backpack by the obelisk.', ['Take any of the objects scattered around the backpack', 233], ['Inspect the body first', 89]));
def(2, luck([], [st(-4, 'landing badly')]), to(275));
def(3, fight(foe('Dark Monster', 6, 8), {skMod:'darkfight', win:[PS(1), fn('maze')], note:'Without the Ability of Darkfight you fight at \u22122 Skill.'}));
def(4, ch('A horseman offers a ride into Sharrabbas for 2 gold coins.', ['Accept the offer', 352, 'gold>=2'], ['Refuse and walk on', 23]));
def(5, ch('You lose Mandrake at the meeting of three lanes.', ['Street of the Forty Guilds', 98], ['Street of the Stonemasons', 164], ['Street of the Swordsmiths', 328]));
def(6, fight(foe('Executioner Orc', 7, 6), {win:[lk(1, 'saving the Dwarf'), to('6b')]}));
def('6b', ch('\u2018You must contact Mandrake Wolfsbane.\u2019', ['Via the perimeter walls', 129], ['Through the thieves\u2019 quarter', 306]));
def(7, ch('A wrapped figure topples over ahead.', ['Rush over to help', 267], ['Pass by and carry on down the valley', 81]));
def(8, fight([foe('First Troll', 8, 9), foe('Second Troll', 9, 9)], {win:[PS(2), to(391)], note:'One at a time.'}));
def(9, fn('vsStam', {d:'2d6', q:'Roll two dice: the power of the spell (your Stamina must equal or beat it)', y:108, n:[end('dead', 'The Assassin\u2019s poisoned dagger.')]}));
def(10, fn('treff', {n:-2}), st(-4, 'the spell'), to(88));
def(11, luck([], [st(-3, 'a bad fall')]), ch('Footsteps approach in the dark.', ['Stand and fight in utter darkness', 317], ['Run away', 214]));
def(12, ch('Gimcrak offers 10 gold coins for the Yellow Gem.', ['Accept', [drop('Yellow Gem'), gold(10)], has('Yellow Gem')], ['Decline', []]), fight([foe('First Ruffian', 5, 8), foe('Second Ruffian', 6, 7), foe('Third Ruffian', 6, 6)], {win:[PS(2), to(391)], note:'One at a time.'}));
def(13, to(286));
def(14, fight(foe('Mamlik', 8, 10), {win:[PS(1), st(-2, 'climbing aboard'), fn('passage25'), to(189)]}));
def(15, st(-2, 'the evil storm'), PS(2), fn('vsStam', {d:'2d6', q:'Roll two dice: the Evil Power of the storm (your Stamina must equal or beat it)', y:169, n:[end('dead', 'Covered by the snow.')]}));
def(16, to(348));
def(17, st(-1, 'the forge sparks'), fn('maze'));
def(18, fight([foe('First Bandit', 7, 8), foe('Second Bandit', 6, 6)], {win:[PS(2), to('18b')], note:'One at a time.'}));
def('18b', ch('A large band of rogues emerges.', ['Run', 326], ['Surrender', 127]));
def(19, sk(-1, 'landing on your sword-arm'), st(-1, 'the nightmare'), PS(1), to(176));
def(20, ch('Torchlit tunnels in the Bogomil Maze.', ['Go west', 165], ['Go east', 281], ['Go north', 236]));
def(21, iff(has('Grey Talon of Sakar'), 345, 171));
def(22, fight([foe('First Hellhound', 7, 6), foe('Second Hellhound', 7, 6)], {win:[PS(2), to('22b')], note:'One at a time.'}));
def('22b', ch('The chest is full of gold coins.', ['Help yourself', 105], ['Let the old hag have it and pay you your due', 241]));
def(23, ch('Two Trolls collect a toll.', ['Offer them a bribe', [fn('bribe23')]], ['Do not encourage their venality', 274]));
def(24, iff('f:ab_necro', 99, 334));
def(25, fight(foe('Bollema', 9, 10), {win:207}));
def(26, to(98));
def(27, {t:'dice', d:'2d6', k:'brA', q:'Roll two dice: the strength of the bridge'}, {t:'dice', d:'2d6', k:'brB', q:'Roll two dice: your weight'}, fn('cmp', {a:'brB', b:'brA', le:310, gt:[end('dead', 'The bridge collapses beneath you.')]}));
def(28, ch('The Maze entrance and its Minotaurs; a Gryphawk gazes at you.', ['Whisper the Spell of the Grey Talon of Sakar and turn to its numbers', [{t:'num', k:'tal', q:'Note the numbers of the Talon\u2019s Spell in sequence and turn to that paragraph', min:1, max:400, goto:true, simAns:237}], has('Grey Talon of Sakar')], ['Otherwise', 366]));
def(29, fight(foe('Giant Spider', 7, 10), {win:[PS(1), to(76)]}));
def(30, to(250));
def(31, to(287));
def(32, st(-1, 'the sting'), luck(294, [end('dead', 'Pulled under and drowned.')]));
def(33, st(-2, 'running barefoot'), lk(1, 'escaping the oak'), ch('Two routes in the gloom.', ['Head left', 311], ['The right-hand path', 257]));
def(34, PS(2), ch('A dark figure against the snow.', ['Approach this figure', 387], ['Pass it carefully by', 18]));
def(35, to(157));
def(36, fn('stakes', {w:153}));
def(37, st(-1, 'the climb'), PS(2), ch('A Dwarf singing in a new tunnel.', ['Enter the tunnel and investigate', 112], ['Press on up the path', 245]));
def(38, end('dead', 'The Mamlik\u2019s dagger: the poison fills your whole body.'));
def(39, luck([], [st(-4, 'the spikes'), PS(2)]), to(349));
def(40, ch('Horizontal ridges carved into the walls.', ['Clamber up from ridge to ridge', [fn('ridges', {i:1})]], ['Return to the other chamber', 265]));
def(41, fn('heal', {n:2}), to(372));
def(42, fn('joust'));
def(43, to(381));
def(44, luck([], [st(-2, 'the dagger graze'), PS(2), flag('psnDouble')]), to(18));
def(45, ch('Choose one bottle and one jar to mix and drink.', ['Volcano Dust and Eye of Newt', 63], ['1000-Fathom Seawater and Eye of Newt', 93], ['Mist from the Mithrir Forest and Eye of Newt', 142], ['Volcano Dust and Viper\u2019s Tongue', 166], ['1000-Fathom Seawater and Viper\u2019s Tongue', 284], ['Mist from the Mithrir Forest and Viper\u2019s Tongue', 330], ['Volcano Dust and Ground Dragon\u2019s Claw', 356], ['1000-Fathom Seawater and Ground Dragon\u2019s Claw', 376], ['Mist from the Mithrir Forest and Ground Dragon\u2019s Claw', 384]));
def(46, fight([foe('First Goblin', 5, 5), foe('Second Goblin', 5, 5), foe('Third Goblin', 6, 6)], {win:[PS(2), to('46b')], note:'One at a time.'}));
def('46b', ch('Two wooden doors.', ['The one on the left', 212], ['The one on the right', 187]));
def(47, ch('Two doors.', ['The door marked with the sign of Segrek', 158], ['The door with the sign of a panther', 325]));
def(48, {t:'dice', d:'3d6', k:'run', q:'Roll three dice: your Stamina must equal or beat the total'}, fn('vsStam2', {k:'run', y:368, n:[end('dead', 'The huntresses catch and behead you.')]}));
def(49, ch('Adana-Broussah brings word from Astragal.', ['Accompany Adana-Broussah to Beshbalik\u2019s camp', 200], ['A lonely path', 116]));
def(50, ch('A bubbling fountain of stone.', ['Drink some of the water', 238], ['Make straight for the door', 292]));
def(51, to(294));
def(52, fn('trade52'));
def(53, fn('heal', {n:2}), ch('A road-block ahead.', ['Run to the left-hand side of the road and hide', 261], ['Go to the right', 300]));
def(54, st(-4, 'smashing the door'), item('Statue of Segrek'), to(363));
def(55, fn('rob55'), to(98));
def(56, fight([foe('First Panther', 5, 6), foe('Second Panther', 6, 7)], {win:[PS(2), to('56b')], note:'One at a time.'}));
def('56b', ch('The Medallion has been taken.', ['Make for the forested valley', 257], ['Make for the mountains', 275]));
def(57, fight([foe('First Mamlik', 7, 10), foe('Second Mamlik', 6, 8), foe('Third Mamlik', 7, 9)], {win:[PS(2), to(378)], note:'One at a time.'}));
def(58, fight([foe('Gryphawk', 5, 4), foe('Goblin', 5, 5)], {win:[PS(2), to('58b')], note:'One at a time.'}));
def('58b', ch('A dark figure in the snowscape.', ['Approach this figure', 387], ['Hide and let it pass', 18]));
def(59, luck(252, [st(-4, 'the fall down the ice-track'), to(234)]));
def(60, fight([foe('Grypfalcon', 6, 6), foe('First Fangtiger', 7, 6), foe('Second Fangtiger', 6, 8)], {win:[PS(2), lk(1, 'escaping Beshbalik'), to(88)], note:'One at a time.'}));
def(61, fight(foe('Black Bull', 7, 8), {win:ch('Two doors.', ['The left-hand door', 223], ['The right-hand door', 152])}));
def(62, flag('ab_darkfight'), note('You have the Ability of Darkfight: in any fight held in darkness you keep your normal Skill.'), ch('The Snorting Stallion tavern: two barrels.', ['The one marked with a Scimitar', 357], ['The Dragon brand', 149]));
def(63, end('dead', 'The mixture brings madness and death.'));
def(64, ch('Sealed doors and two tunnels.', ['The tunnel to the north', 133], ['The tunnel leading west', 196]));
def(65, fight([foe('First Khomatad', 7, 8), foe('Second Khomatad', 8, 9)], {win:[PS(2), to(276)], note:'One at a time.'}));
def(66, ch('A Mamlik goes through the door.', ['Follow him through the door', 324], ['Drop down into the tunnel', 141]));
def(67, PS(1), ch('A Mamlik pushes through the crowd towards you.', ['Rush into a nearby hut', 135], ['Stay where you are in the crowd', 251]));
def(68, ch('Vetch tells you to wait in a room.', ['Sit and wait patiently', 216], ['Follow him to see where he has gone', 259]));
def(69, ch('Outside the fortress of Korkut.', ['Walk down to the port', 239], ['Enter the tavern across the street', 117]));
def(70, fight(foe('Khomatad', 8, 8), {win:[PS(1), to(4)]}));
def(71, to(23));
def(72, ch('Two corridors with obelisks.', ['Go north', 235], ['Go west', 389]));
def(73, luck(fight(foe('First Stone Troll', 8, 9), {win:[PS(2), fn('maze')]}), fight([foe('First Stone Troll', 8, 9), foe('Second Stone Troll', 7, 10), foe('Third Stone Troll', 7, 10)], {win:[PS(2), fn('maze')], note:'One at a time.'})));
def(74, iff('f:ab_invuln', [], [st(-4, 'the Mamlik\u2019s longsword'), PS(1)]), ch('The Mamliks sound the alarm.', ['Go to the left', 269], ['Go to the right', 369]));
def(75, ch('A black horse charges down the tunnel.', ['Stand in front of it, sword at the ready', 194], ['Flatten yourself against the wall', 39]));
def(76, drop('Claws'), to(332));
def(77, fn('grid77'));
def(78, lk(1, 'unseen by the Orcs'), to(21));
def(79, luck([], [sk(-1, 'the stake'), st(-4, 'the stake'), PS(1)]), to(263));
def(80, gold(-25), ch('Two chamber entrances in the dark cave.', ['The one to the left', 265], ['The one to the right', 40]));
def(81, ch('The path forks.', ['The left fork', 379], ['The right fork', 122]));
def(82, fn('vsStam', {d:'2d6', q:'Roll two dice: the strength of the wall (your Stamina must equal or beat it)', y:140, n:[end('dead', 'You choke to death in the smoke.')]}));
def(83, luck([st(-4, 'the fall'), sk(-1, 'the fall'), PS(1), to(381)], [end('dead', 'You fall all the way to the ground.')]));
def(84, fn('heal', {n:2}), ch('A Mamlik Assassin\u2019s dagger above you.', ['Roll away', 131], ['Hold off the dagger by main force', 301]));
def(85, ch('Four knights try to replace a cart wheel.', ['Go over to help them', 180], ['Ignore them and carry on', 122]));
def(86, fn('eat4'), luck([], [sk(-1, 'the arrow'), st(-4, 'the arrow'), PS(1)]), to(395));
def(87, ch('A Horned Devil blocks the corridor.', ['Run back and go the other way', [st(-2, 'running'), to(36)]], ['Fight the creature', [fight(foe('Horned Devil', 8, 6), {win:221})]]));
def(88, ch('A fishing line tugged from below.', ['Grab the rod', 270], ['Leave it alone and continue', 167]));
def(89, ch('Another fork in the track.', ['The left path', 314], ['The right', 120]));
def(90, st(-1, 'bruises'), lk(1, 'landing well'), fn('vsStam', {d:'2d6', q:'Roll two dice: the speed of the bull (your Stamina must equal or beat it)', y:176, n:[st(-4, 'the bull\u2019s horns'), PS(2), to(176)]}));
def(91, fn('stallion'));
def(92, ch('The Orcs wait for the Mamlik to return.', ['Show the Mamlik ring and bluff your way out', 255, has('Mamlik Ring')], ['Make your escape and fight', [fight([foe('First Orc', 7, 6), foe('Second Orc', 6, 5), foe('Third Orc', 6, 5)], {win:[PS(2), to(397)], note:'One at a time.'})]]));
def(93, flag('ab_invuln'), fn('alch'));
def(94, st(-3, 'slammed into the cliff'), to(275));
def(95, fight(foe('Minotaur', 9, 9), {win:ch('Two tunnels.', ['The one to the west', 355], ['The one to the south', 380])}));
def(96, ch('Four riders follow your tracks to the cave.', ['Fight', 201], ['Go further into the cave', 44]));
def(97, fn('heal', {n:2}), fn('maze'));
def(98, ch('Four guild shops are open.', ['Cross Keys', 341, '!seen:341'], ['Frying Pan', 26, '!seen:26'], ['Hammer and Anvil', 246, '!seen:246'], ['Prancing Pony', 185, '!seen:185']));
def(99, fight(foe('Necromancer', 9, 10), {skSet:'necro', win:[PS(2), to('99b')], note:'You use your Necromancer fighting level as your Skill.'}));
def('99b', ch('The path divides.', ['The left', 379], ['The right', 122]));
def(100, {t:'dice', d:'2d6', k:'pA', q:'Roll two dice: the height of the poles'}, {t:'dice', d:'2d6', k:'pB', q:'Roll two dice: the jump of the horse'}, fn('cmp', {a:'pA', b:'pB', le:295, gt:[end('dead', 'You crash into the spikes.')]}));
def(101, st(-2, 'walking'), to(397));
def(102, st(-2, 'touching the Talon'), to(167));
def(103, ch('The stone bulls charge.', ['The tunnel heading south', 50], ['The tunnel heading east', 337]));
def(104, end('dead', 'The Kalamite crushes you to death.'));
def(105, sk(-1, 'the golden snake\u2019s bite'), st(-2, 'the golden snake\u2019s bite'), PS(2), gold(5), to(115));
def(106, to(155));
def(107, ch('A dice game: double your stake if you win.', ['Risk your one remaining gold coin', 125, 'gold>=1'], ['Turn your back on the game', 213]));
def(108, fight(foe('Mamlik Assassin', 8, 10), {win:286}));
def(109, fight([foe('First Panther', 6, 5), foe('Second Panther', 6, 6)], {win:[PS(1), item('Claws'), to('109b')], note:'One at a time.'}));
def('109b', ch('The wizard\u2019s legs collapse.', ['Carry him', 144], ['Give up on him and carry on alone', 222]));
def(110, gold(20), to(280));
def(111, to(391));
def(112, item('Metal Ball on a Wire'), to(245));
def(113, lk(1, 'the purring creatures'), to(342));
def(114, fight(foe('Gnarled Oak', 7, 8), {win:[PS(1), to('114b')]}));
def('114b', ch('Two possible paths.', ['Straight ahead', 311], ['The one to the right', 257]));
def(115, ch('A fanged worm with a bird-like creature in its mouth.', ['Help', 374], ['Keep a low profile', 18]));
def(116, st(-1, 'the deep snow'), PS(1), ch('Two snow-bridges across the chasm.', ['The one on the left', 27], ['The one on the right', 226]));
def(117, ch('The Dead Man\u2019s Chest Tavern: rest and eat.', ['Eat some Provisions', [prov(-1), fn('heal', {n:4}), to('117b')], 'prov>=1'], ['Pay 1 gold coin for a meal', [gold(-1), fn('heal', {n:4}), to('117b')], 'gold>=1'], ['Neither', '117b']));
def('117b', ch('Sailors play Snakes\u2019 Eyes.', ['Gamble', 354], ['Just leave', 168]));
def(118, luck([], st(-3, 'the arrow')), fight([foe('First Orc', 6, 5), foe('Second Orc', 7, 6)], {win:[PS(2), to('118b')], note:'One at a time.'}));
def('118b', ch('Separated from the others in the dark.', ['Toward the noise to your left', 11], ['Toward something straight ahead', 272]));
def(119, {t:'dice', d:'2d6', k:'blW', q:'Roll two dice: the weight of the blocks'}, {t:'dice', d:'2d6', k:'blS', q:'Roll two dice: the strength of the bridge'}, fn('cmp', {a:'blW', b:'blS', le:[lk(1, 'the bridge holds'), fn('maze')], gt:[end('dead', 'The bridge collapses into the bottomless pit.')]}));
def(120, ch('Hoofbeats on the soft snow.', ['Hide behind some rocks', 353], ['Stand your ground', 30]));
def(121, fight([foe('First Goblin', 5, 5), foe('Second Goblin', 5, 6)], {win:[PS(2), item('Segrek\u2019s Horn'), to('121b')], note:'One at a time.'}));
def('121b', ch('A room with a large fireplace.', ['The chimney', 82], ['The staircase', 260]));
def(122, ch('A small boat with no oars.', ['Get into the boat', 51], ['Walk along the riverbank', 229]));
def(123, fn('bronco'));
def(124, to(361));
def(125, fn('dice125'));
def(126, fn('pow126'));
def(127, ch('Buy information from the bandit leader?', ['Pay 10 gold coins', [gold(-10), to(279)], 'gold>=10'], ['No', 383]));
def(128, ch('Passage to Kazilik: 20 gold coins.', ['Accept', [gold(-20), flag('paid'), to(299)], 'gold>=20'], ['Walk on along the harbor', 339]));
def(129, fight([foe('First Wolfhound', 7, 6), foe('Second Wolfhound', 6, 6), foe('Third Wolfhound', 6, 7)], {win:[PS(2), to(98)], note:'One at a time.'}));
def(130, fn('treff', {n:6}), note('Treffilli: crush one sprig and whisper the spell to put an adversary to sleep; crush two for several minutes of invisibility. Each sprig used costs 3 Stamina.'), ch('A carved-stone obelisk at the fork.', ['The way of the Bull', 278], ['The way of the Horse', 225]));
def(131, luck([], [st(-2, 'the dagger graze'), flag('psnDouble')]), fn('lose5'), to(150));
def(132, st(-2, 'the illusory Dagger of Darkness'), fn('maze'));
def(133, luck([], [st(-3, 'the hoofs'), fn('loseValu')]), PS(1), to(295));
def(134, ch('The Orc runs upstairs.', ['Rush after the Orc', 46], ['Proceed carefully and cautiously', 218]));
def(135, fight(foe('Mamlik', 6, 10), {dark:true, win:[PS(1), to(319)]}));
def(136, fight(foe('Dungeon Delver', 7, 8), {win:292}));
def(137, ch('A Red Gem on the floor.', ['Take it', [item('Red Gem'), to(70)]], ['Leave it', 70]));
def(138, st(-1, 'running behind the horses'), fight(foe('Bandit Troll', 9, 9), {win:[PS(1), ch('After the battle.', ['Join the group dividing the spoils', 67], ['Stay in the shadows of the Troll huts', 319])]}));
def(139, ch('A Blue Gem and two sprigs of Treffilli.', ['Keep both', [item('Blue Gem'), fn('treff', {n:2})]], ['Keep only the Blue Gem', [item('Blue Gem')]], ['Keep only the Treffilli', [fn('treff', {n:2})]], ['Keep neither', []]), fight([foe('First Bonecrusher', 7, 8), foe('Second Bonecrusher', 8, 6)], {win:[PS(2), to(295)], note:'One at a time.'}));
def(140, ch('A ladder, and a rat vanishing into a hole.', ['Climb up the ladder', 57], ['Follow the rat into the hole', 378]));
def(141, st(-1, 'the bite'), {t:'dice', d:'2d6', k:'airH', q:'Roll two dice: the air in your lungs'}, {t:'dice', d:'2d6', k:'airN', q:'Roll two dice: the air you need'}, fn('cmp', {a:'airN', b:'airH', le:377, gt:[end('dead', 'You suffocate in the cave-in.')]}));
def(142, end('dead', 'The fatal mixture of the Luckless.'));
def(143, {t:'dice', d:'1d6', k:'bites', q:'Roll one die: the number of snake bites (2 Stamina each)'}, fn('bites143'), fn('maze'));
def(144, lk(1, 'meeting Saxifragus'), {t:'dice', d:'2d6', k:'w1', q:'First throw: strands cut'}, {t:'dice', d:'2d6', k:'w2', q:'Second throw'}, {t:'dice', d:'2d6', k:'w3', q:'Third throw'}, {t:'dice', d:'2d6', k:'w4', q:'Fourth throw'}, fn('web144'));
const SEQ = (k, n, q) => Array.from({length:n}, (_, i) => ({t:'dice', d:'1d6', k:k + (i + 1), q:q + ' ' + (i + 1) + ' of ' + n}));
def(145, SEQ('fa', 6, 'Falling rocks: throw'), SEQ('ru', 6, 'Your run for cover: throw'), fn('seqHit', {a:'fa', b:'ru', n:6, hit:[st(-4, 'the falling rock'), sk(-1, 'the falling rock'), PS(1)], miss:[lk(1, 'unscathed')]}), ch('Two paths down the dry river valley.', ['The left-hand path', 7], ['The right-hand path', 81]));
def(146, fn('treff', {n:-2}), st(-6, 'the Treffilli'), iff('prov>=1', [prov(-1), fn('heal', {n:4})], []), to(122));
def(147, st(-1, 'the stifling air'), ch('Tunnels west and north.', ['West', 232], ['North', 305]));
def(148, luck([], st(-2, 'the fall')), to(399));
def(149, fn('heal', {n:4}), to(210));
def(150, ch('A fork in the road; an obelisk with a horse.', ['The left-hand way', 391], ['The right-hand fork', 275]));
def(151, fight(foe('Necromancer', 9, 10), {skSet:'necro', win:[PS(1), to(197)], note:'You use your Necromancer fighting level as your Skill.'}));
def(152, fight([foe('First Fangtiger', 6, 8), foe('Second Fangtiger', 7, 10)], {win:[PS(2), ch('Two doors.', ['The door to the left', 254], ['The door to the right', 392])], note:'One at a time.'}));
def(153, ch('A crossroads.', ['Go north', 221], ['Go west', 240]));
def(154, to(400));
def(155, ch('The road forks.', ['To the left', 343], ['To the right', 249]));
def(156, SEQ('fb', 3, 'Falling blocks: throw'), SEQ('rd', 3, 'Your run to the door: throw'), fn('seqHit', {a:'fb', b:'rd', n:3, hit:[st(-4, 'the falling block')], miss:[]}), to(264));
def(157, fn('maze'));
def(158, fight([foe('First Gremlin', 4, 4), foe('Second Gremlin', 4, 6), foe('Third Gremlin', 4, 6)], {swordStrike:-1, win:[PS(2), iff('f:ab_persuade', 347, 54)], note:'One at a time. Without the Power of Invulnerability to Sword-Strike you fight at \u22121 Skill.'}));
def(159, fight(foe('Grypvulture', 6, 6), {win:luck(308, 92)}));
def(160, fn('maze'));
def(161, ch('The edge of a huge forest.', ['Stop now to rest', 86], ['Carry on quickly into the dark forest', 368]));
def(162, ch('Twenty-five gold coins to get into the Fortress.', ['Trust her and pay', [gold(-25), to(375)], 'gold>=25'], ['Carry on alone', 276]));
def(163, st(-1, 'tired arms'), to(391));
def(164, ch('The stonemasons offer 2 gold coins for work.', ['Help the stonemasons', 296], ['Refuse and carry on walking', 350]));
def(165, ch('A door shuts firmly behind you.', ['Continue west', 75], ['The tunnel north', 273]));
def(166, flag('ab_wisdom'), fn('alch'));
def(167, fn('heal', {n:4}), lk(1, 'arriving late'), note('The parchment reads: The Wolfsbane at the Street of the Forty Guilds\u2026'), ch('The path splits into two.', ['The left-hand path', 23], ['The one to the right', 4]));
def(168, ch('A cart passes.', ['Approach the cart-driver', 13], ['Head down to the harbor', 239]));
def(169, st(-1, 'crawling on'), PS(2), fight(foe('Snow Leech', 5, 7), {win:370}));
def(170, fight(foe('Bonecrusher Beast', 6, 8), {win:295}));
def(171, fight([foe('First Sniffer Orc', 7, 6), foe('Second Sniffer Orc', 7, 6)], {win:[PS(2), to(399)], note:'One at a time.'}));
def(172, item('Grey Talon of Sakar'), note('Grey Talon of Sakar: if you ever need help from a winged creature, hold it and call for assistance. At the Maze at Uruz, the Spell is \u2018Two Wings, Three Talons and Seven Lives\u2019.'), ch('Which land first?', ['The land of the Bogomil', 225], ['The land of the Uruz', 278]));
def(173, ch('Flowers protected by cruel thorns.', ['Pick a flower', [{t:'count', k:'flowers'}, st(-2, 'the thorns'), fn('maze')]], ['Leave them', [fn('maze')]]));
def(174, item('Ring'), luck([], [flag('psnDouble')]), ch('An eerie chanting: you must hide.', ['Rush behind the screen in the far corner', 137], ['Dive behind the padded chair', 394]));
def(175, fn('vsStam', {d:'2d6', q:'Roll two dice: the strength needed to ring the bell (it must not exceed your Stamina)', y:'175b', n:'175c'}));
def('175b', luck([gold(10)], [st(-4, 'the daggers'), PS(2)]), to(280));
def('175c', note('You fail to ring the bell.'), to(280));
def(176, ch('The Test of Uruz?', ['Agree', 258], ['Refuse', 225]));
def(177, ch('A steaming snow-covered mound.', ['Walk on and leave it alone', 329], ['Investigate', 58]));
def(178, end('dead', 'The Mamlik Assassin\u2019s lethal dagger.'));
def(179, fn('treff', {n:-1}), st(-1, 'the Treffilli'), to(95));
def(180, ch('The knights need a fourth entrant for the joust.', ['Enter the tournament', 42], ['Thank them and carry on alone', 4]));
def(181, ch('Choose your horse.', ['The white stallion', 290], ['The grey mare', 41]));
def(182, fn('goldZero'), to(318));
def(183, st(-1, 'the club'), to(91));
def(184, luck([st(-4, 'the blast'), sk(-1, 'the blast'), PS(2), to(293)], [end('dead', 'The fiery power of the magic.')]));
def(185, to(321));
def(186, SEQ('sn', 3, 'Snake locations: throw'), SEQ('lp', 3, 'Your leaps: throw'), fn('seqHit', {a:'sn', b:'lp', n:3, per:true, hit:[st(-4, 'a snake-bite'), PS(1)], miss:[]}), to(359));
def(187, luck([], [st(-3, 'the stab'), PS(2)]), {t:'dice', d:'2d6', k:'orcS', q:'Roll two dice: the speed of the Orc'}, {t:'dice', d:'2d6', k:'yuS', q:'Roll two dice: your own speed'}, fn('cmp', {a:'orcS', b:'yuS', le:94, gt:'187b'}));
def('187b', note('The Grypvulture takes off with the Medallion; you are too late.'), ch('You leave the town.', ['Head down into the forested valley', 257], ['Up on to a mountain track', 275]));
def(188, st(-1, 'tired arms'), to(278));
def(189, iff('f:paid', fn('heal', {n:4}), []), ch('Two Kazilik Dragons fly towards the ship.', ['Man one of the crossbows', 204], ['Climb to the crow\u2019s nest with your sword', 313]));
def(190, ch('A Treffilli bush.', ['Pick some sprigs', 248], ['Leave it and go through the next door', 393]));
def(191, fight(foe('Urgenj', 10, 12), {downAt:4, lowSt:4, lowTo:31, win:31, note:'The fight ends when either of you drops to 4 Stamina.'}));
def(192, ch('A Dagger of Darkness under her cloak.', ['Stay on the road', 53], ['Travel on the plain', 333]));
def(193, fight(foe('Maze Warrior', 7, 9), {win:[fn('maze')]}));
def(194, st(-1, 'fear'), to(349));
def(195, PS(1), ch('She says she has something to tell you.', ['Stay and hear her out', 49], ['Bid her farewell and carry on alone', 399]));
def(196, gold(5), to(72));
def(197, ch('Beshbalik will not enter Sharrabbas.', ['Stay on the road', 85], ['Take to the rough, wooded ground', 167]));
def(198, fight([foe('First Orc', 7, 6), foe('Second Orc', 7, 6)], {win:[PS(2), to(168)], note:'One at a time.'}));
def(199, gold(-10), item('Medallion (marked 1000)'), lk(1, 'the correct weight'), to(295));
def(200, fight([foe('First Marauder', 7, 8), foe('Second Marauder', 8, 8)], {downAt:4, lowSt:4, lowTo:116, win:[PS(1), to(138)], note:'One at a time. Each bout ends when either combatant drops to 4 Stamina.'}));
def(201, fight([foe('First Orc', 6, 5), foe('Second Orc', 6, 5), foe('Third Orc', 7, 6)], {win:[PS(2), ch('A draught and a gleam of daylight.', ['Try to find a rear exit', 44], ['Go out the way you entered', 34])], note:'One at a time.'}));
def(202, ch('The rider trots away.', ['Carry on along the road', 53], ['Travel on the plain', 333]));
def(203, ch('Two obelisks at the fork.', ['The way of the Stallion', 391], ['The way of the Tiger', 209]));
def(204, {t:'dice', d:'1d6', k:'drP', q:'Roll one die: the position of the Dragon'}, {t:'dice', d:'1d6', k:'drS', q:'Roll one die: your shot'}, fn('eq', {a:'drP', b:'drS', y:16, n:[st(-4, 'the dragon fire'), PS(2), to(348)]}));
def(205, luck([], [st(-4, 'the horns'), PS(2)]), to(95));
def(206, {t:'dice', d:'2d6', k:'cand', q:'Roll two dice: the time for the candle to burn through the twine'}, {t:'dice', d:'2d6', k:'axe', q:'Roll two dice: the time to cut through the three logs'}, fn('cmp', {a:'axe', b:'cand', le:303, gt:[end('dead', 'Peppered with poisonous darts.')]}));
def(207, ch('Exits south and east.', ['South', 66], ['East', 283]));
def(208, PS(2), to(321));
def(209, fn('heal', {n:4}), st(-1, 'the chase'), ch('The Imp drops your boots.', ['Put your boots on straight away', 114], ['Run across the prickly ground with them in your hand', 33]));
def(210, st(-1, 'the blow to the head'), ch('Battle-slaves of Korkut.', ['Fight Urgenj for your freedom', 191], ['Reveal that you are one of Segrek\u2019s Select', 385]));
def(211, fight(foe('Yigenik Rider', 7, 8), {win:[PS(1), to(18)]}));
def(212, st(-4, 'the Dark Elf\u2019s dagger'), fight(foe('Dark Elf', 8, 6), {win:[PS(2), to(187)]}));
def(213, ch('A Test of Strength and Bravery: the prize is 10 gold coins.', ['Risk entering this test', 175], ['Wander about the market', 344]));
def(214, PS(2), to(275));
def(215, fight(foe('Mamlik Assassin', 8, 10), {win:[PS(2), note('An elaborately carved wall with the word \u2018TEN\u2019 inscribed on its center.'), to(64)]}));
def(216, fight([foe('First Ogre', 8, 10), foe('Second Ogre', 8, 10)], {win:[PS(2), ch('No sign of Vetch.', ['Venture down a dark lane straight away', 271], ['Enter a larger, busier street to your left', 328])], note:'One at a time.'}));
def(217, ch('An Orc guards the raiding party\u2019s horses.', ['Attack the Orc to take a horse', 331], ['Creep past', 21]));
def(218, to(56));
def(219, ch('A Maze Fiend rushes towards you.', ['Present one of your flowers to the Fiend', [{t:'count', k:'flowers', n:-1}, fn('maze')], 'n:flowers>=1'], ['Fight', [fight(foe('Maze Fiend', 6, 8), {win:[fn('maze')]})]]));
def(220, ch('The horse-trader consults his partner.', ['Sit down on a bench and wait', 14], ['Get suspicious and leave', 388]));
def(221, ch('Tunnels north and west.', ['North', 351], ['West', 268]));
def(222, end('dead', 'A bed of spiked stakes.'));
def(223, fight([foe('First Greyeagle', 6, 11), foe('Second Greyeagle', 6, 11)], {win:ch('Two more doors.', ['The door on the right', 254], ['The door on the left', 186]), note:'One at a time.'}));
def(224, to(278));
def(225, item('Yellow Gem'), lk(1, 'sheer chance'), ch('Honest Gimcrak\u2019s Trading Post.', ['Go inside to trade', 12], ['Carry on along the road', 391]));
def(226, {t:'dice', d:'2d6', k:'wt', q:'Roll two dice: your weight (+2 if you carry more than 10 gold coins)'}, {t:'dice', d:'2d6', k:'brg', q:'Roll two dice: the strength of the bridge'}, fn('bridge226'));
def(227, lk(1, 'a soft landing'), to(322));
def(228, item('Medallion of Uruz (marked 1000)'), ch('A Mamlik Assassin drops on to your back.', ['Use your Treffilli to escape', 179, 'n:treff>=1'], ['Fight', [fight(foe('Mamlik Assassin', 9, 10), {win:[PS(2), to(95)]})]]));
def(229, ch('A Necromancer with two Mamliks.', ['Dive into the water', 32], ['Rush back to the boat', 51]));
def(230, fn('vsStam', {d:'2d6', q:'Roll two dice: the strength needed to swim to safety (your Stamina must equal or beat it)', y:[st(-2, 'the torrent'), to(23)], n:[end('dead', 'Dragged under by your sodden clothing.')]}));
def(231, to(382));
def(232, ch('Metal spikes on the tunnel roof.', ['Retrace your steps', 305], ['Continue', '232b']));
def('232b', luck([], [st(-4, 'a spike'), sk(-1, 'a spike'), PS(1)], 'Test your Luck: first spike'), luck([], [st(-4, 'a spike'), sk(-1, 'a spike'), PS(1)], 'Test your Luck: second spike'), to(100));
def(233, ch('Two paths away from Drago\u2019s Gate.', ['The one on the left', 177], ['The one on the right', 314]));
def(234, ch('The path divides.', ['The left fork', 379], ['The right fork', 122]));
def(235, ch('Replace the Medallion with its weight in gold?', ['5 gold coins', 307, 'gold>=5'], ['10 gold coins', 199, 'gold>=10'], ['Just grab the Medallion', 291]));
def(236, ch('A small furry creature purrs.', ['Stroke it', 113], ['Avoid it', 362]));
def(237, to(366));
def(238, fn('heal', {n:4}), flag('psnSkip'), to(292));
def(239, ch('A ship bound for the Dragon coast of Kazilik.', ['Ask about passage', 128], ['Carry on along the harbor', 339]));
def(240, {t:'dice', d:'2d6', k:'blk', q:'Roll two dice: 9 to 12 adds 1 Luck'}, fn('ge', {k:'blk', v:9, y:[lk(1, 'the falling blocks miss')], n:[]}), note('The word \u2018WEIGHS\u2019 is carved on the wall.'), to(349));
def(241, gold(15), ch('The old woman disappears down the path.', ['The left-hand path', 115], ['Keep on the path she indicated', 161]));
def(242, iff('n:necro>=1', [fight(foe('Necromancer', 9, 8), {skSet:'necro', win:[PS(2), to(174)], note:'You use your Necromancer fighting level as your Skill.'})], [end('dead', 'Without Necromancer fighting ability you are put under a spell.')]));
def(243, ch('The Necromancer offers gold for you.', ['Ride off', 60], ['Use two sprigs of Treffilli to become invisible', 10, 'n:treff>=2']));
def(244, lk(1, 'the great hand'), to(381));
def(245, ch('A raised drawbridge and an obelisk with a hole.', ['Throw the metal ball into the hole', 315, has('Metal Ball on a Wire')], ['Turn back down the mountain', [PS(2), st(-4, 'the long way round'), to(88)]]));
def(246, to(98));
def(247, luck([st(-1, 'a dart')], [{t:'stD', d:'2d6', why:'the poisoned darts'}]), PS(1), fn('maze'));
def(248, fn('treff', {n:3}), to(393));
def(249, ch('A Dwarf flees an Orc.', ['Help the Dwarf', 6], ['Keep a low profile and walk away', 208]));
def(250, ch('The Yigenik riders demand you bow.', ['Tell them you are one of Segrek\u2019s Select', 181], ['Bow down and mutely take the consequences', 304], ['Prepare to fight the warrior', 211]));
def(251, to(319));
def(252, ch('The Orcs want a pip-spitting target.', ['Agree', 24], ['Draw your sword and attack them', 320]));
def(253, gold(-5), note('The secret of the Maze at Bogomil: on entering, turn west, then north, then west, and so on until you get out.'), ch('He asks if you wish to rest.', ['Rest in the hut', 84], ['Go out straight away', 150]));
def(254, SEQ('pa', 6, 'Your path between the stallions: throw'), SEQ('sm', 6, 'Where the stallions stamp: throw'), fn('seqHit', {a:'pa', b:'sm', n:6, per:true, hit:[st(-4, 'a stallion\u2019s hoof')], miss:[]}), to(359));
def(255, fn('goldZero'), ch('The market of Torrez.', ['Go to the left', 107], ['Go right', 213]));
def(256, st(-2, 'the Black Poison of Lisz'), sk(-1, 'the Black Poison of Lisz'), PS(2), iff('n:necro>=1', 365, [end('dead', 'Without Necromancer fighting ability you die in agony.')]));
def(257, st(-2, 'the undergrowth'), to(86));
def(258, {t:'dice', d:'3d6', k:'bul', q:'Roll three dice: the strength of the bulls'}, {t:'dice', d:'2d6', k:'pul', q:'Roll two dice: added to your Stamina for the power of your attempt'}, fn('pull258'));
def(259, fight(foe('Gargoyle', 9, 10), {win:[PS(1), ch('You leave the building.', ['The dark lane in front of you', 271], ['The busier, well-lit street to the left', 328])]}));
def(260, fight(foe('Kazanid Guard', 7, 10), {win:[PS(1), to(82)]}));
def(261, fn('heal', {n:2}), ch('Bhoriss Canterstrike demands your business.', ['Reveal that you are one of Segrek\u2019s Select', 91], ['Say you are a travelling merchant', 183]));
def(262, lk(1, 'the dead Mamlik'), fn('maze'));
def(263, ch('Two Trolls draw short-swords.', ['Dash to the right', 8], ['Escape to the left', 111]));
def(264, ch('Two ways out of the crumbling Maze.', ['Prise loose a block on the left', 78], ['Scramble through the large hole ahead', 217]));
def(265, {t:'stD', d:'1d6', why:'the heat of the Cauldron'}, PS(2), to(360));
def(266, fn('stair266'));
def('266b', ch('Geronicus summons three eagles.', ['The Black Eagle', 163], ['The White Eagle', 188], ['The Golden Eagle', 2]));
def(267, item('Hulugu Medallion (marked 1000)'), lk(2, 'Barabba\u2019s gift'), note('Barabba: At Sharrabbas, seek the Wolfsbane at the Cross Keys.'), to(81));
def(268, fight(foe('Screecher', 7, 8), {win:64}));
def(269, iff('f:ab_storm', 47, 369));
def(270, fight(foe('Elkiem', 7, 8), {skAdj:-1, onRound:'dbl1', win:[PS(1), to(167)], note:'\u22121 Skill for this fight. A double 1 in your Attack Roll drowns you.'}));
def(271, ch('A woman by an obelisk with a basket of flowers.', ['Approach her', 162], ['Look for another way into the stronghold', 276]));
def(272, ch('The Test of the Yigenik?', ['Undergo the Test', 346], ['Leave now to build up your powers and abilities', 209]));
def(273, note('The word \u2018MEDALLION\u2019 is carved on the stone wall.'), fn('heal', {n:3}), to(153));
def(274, fight([foe('First Troll', 8, 9), foe('Second Troll', 9, 10)], {win:[PS(2), to(155)], note:'One at a time.'}));
def(275, st(-2, 'the storm'), ch('A figure whispers to you to sit and rest.', ['Obey the soothing voice', 15], ['Force yourself on through the storm', 169]));
def(276, note('Astragal\u2019s message: contact Mandrake Wolfsbane and no other, smoking at the Dragon\u2019s Wings Tavern, where Geronicus signals with puffs of smoke.'), to(298));
def(277, to(76));
def(278, ch('A road-block ahead.', ['Get off the road', 159], ['Stay with the crowd', 308]));
def(279, gold(-10), note('The bandit leader: in the Maze of the Bogomil, turn west when you first enter, then north and west alternately, until you reach the Medallion. It may already have been taken.'), lk(1, 'the bandit\u2019s advice'), to(383));
def(280, ch('A cart ride for 2 gold coins.', ['Ride on the cart', [gold(-2), to(364)], 'gold>=2'], ['Walk', 101]));
def(281, fight(foe('Lifesucker', 7, 8), {win:[PS(2), to(342)]}));
def(282, st(-2, 'the Serpent\u2019s bite'), to(97));
def(283, st(-3, 'the sapping lights'), {t:'dice', d:'2d6', k:'spd', q:'Roll two dice: your speed'}, {t:'dice', d:'2d6', k:'mag', q:'Roll two dice: the speed of the magic'}, fn('cmp', {a:'mag', b:'spd', le:393, gt:[end('dead', 'All your Stamina is sapped.')]}));
def(284, end('dead', 'The potion of the exploding death.'));
def(285, ch('The Ogres are released from their chains.', ['Fight them', 335], ['Put your sword away and walk straight to the Throne', 154]));
def(286, ch('A Grypvulture carries you high over the reeds.', ['Risk stabbing it', 309], ['Wait for it to put you down', 227]));
def(287, fn('heal', {n:4}), to(77));
def(288, fight(foe('Goblin', 5, 5), {win:96}));
def(289, fn('heal', {n:1}), ch('Alone for a precious moment.', ['Roll over to the fire and burn off your bonds', 371], ['Do not risk an escape attempt yet', 178]));
def(290, st(-2, 'the fiery stallion'), to(372));
def(291, {t:'dice', d:'1d6', k:'arr', q:'Roll one die: the number of arrow hits (3 Stamina each)'}, fn('perHit', {k:'arr', n:3, why:'an arrow'}), PS(2), item('Medallion (marked 1000)'), to(295));
def(292, ch('Tunnels east and south.', ['The tunnel to the east', 25], ['The one to the south', 205]));
def(293, to(264));
def(294, ch('A room of phials, jewels, rings and coins.', ['Climb in through the window', 174], ['Carry on along the side of the wall', 242]));
def(295, to(399));
def(296, st(-2, 'hard labor'), PS(1), gold(2), to(350));
def(297, ch('Mountains or forest?', ['Up into the mountains', 37], ['Down into the forest', 88]));
def(298, ch('Look into your heart and choose a phial.', ['The Dagger', 361], ['The Half-Moon', 338], ['The Cross', 256], ['The Holy Triangle', 124]));
def(299, sk(1, 'a comfortable hammock'), fn('heal', {n:4}), to(189));
def(300, fight(foe('Grypvulture', 6, 8), {win:[fight([foe('First Orc', 7, 6), foe('Second Orc', 7, 6), foe('Third Orc', 7, 6)], {win:[PS(3), to(261)], note:'One at a time.'})]}));
def(301, item('Ring'), to(150));
def(302, fn('odd302'), fn('maze'));
def(303, ch('The old woman invites you to accompany her.', ['Accept her offer', 130], ['Leave her and carry on alone', 368]));
def(304, to(18));
def(305, luck(72, [end('dead', 'Trapped by the portcullis: the poison spreads through your whole body.')]));
def(306, ch('A Gryphawk attacks a small girl.', ['Stop to help her', 55], ['Take no notice', 373]));
def(307, gold(-5), {t:'dice', d:'1d6', k:'arr', q:'Roll one die: the number of arrows that hit you (3 Stamina each)'}, fn('perHit', {k:'arr', n:3, why:'an arrow'}), item('Medallion (marked 1000)'), to(295));
def(308, luck(255, 92));
def(309, luck([], [sk(-2, 'the fall'), st(-4, 'the fall'), PS(2)]), to(322));
def(310, to(289));
def(311, ch('The old wizard wanders off.', ['Follow him', 266], ['Carry on alone', 257]));
def(312, to(184));
def(313, fight(foe('Kazilik Dragon', 10, 12), {win:348}));
def(314, ch('Gehlehna offers you a little job for gold.', ['Agree to help her', 22], ['Ignore her request and carry on alone', 115]));
def(315, to('315r'));
def('315r', {t:'dice', d:'1d6', k:'ba', q:'Throw the ball: first die'}, {t:'dice', d:'1d6', k:'bb', q:'Second die: it must match the first'}, fn('eq', {a:'ba', b:'bb', y:'315b', n:[st(-1, 'a missed throw'), ch('The ball misses.', ['Try again', '315r'], ['Give up and take the much longer route', 88])]}));
def('315b', ch('The drawbridge lowers; the path forks.', ['To the right', 81], ['To the left', 145]));
def(316, {t:'dice', d:'2d6', k:'ice', q:'Roll two dice: the speed at which the ice grows'}, {t:'dice', d:'2d6', k:'hak', q:'Roll two dice: the speed of your hacking'}, fn('cmp', {a:'ice', b:'hak', le:[st(-2, 'the ice'), fn('maze')], gt:[end('dead', 'Suffocated and frozen in the ice.')]}));
def(317, fight(foe('Dark Warrior', 6, 8), {dark:true, win:214}));
def(318, ch('A crowd watches a procession.', ['Push through the crowd', 396], ['Ignore it and head for the Fortress', 271]));
def(319, ch('Beshbalik will rampage as a free agent.', ['Slip away and travel on your own', 88], ['Stay with the Marauders', 386]));
def(320, fight([foe('First Orc', 7, 6), foe('Second Orc', 7, 6)], {win:[PS(2), to(122)], note:'One at a time.'}));
def(321, fn('opts321'));
def(322, ch('A Kalamite encircles you with its giant hand.', ['Go for your sword now', 104], ['Play dead', 195]));
def(323, st(-1, 'the awful brew'), ch('Lightfinger sells information for 10 gold coins.', ['Pay', [gold(-10), to(71)], 'gold>=10'], ['Thank him and carry on along the road', 23]));
def(324, fight(foe('Uruz Minotaur', 9, 9), {win:ch('Two tunnels.', ['The one leading south', 156], ['The other heading east', 190])}));
def(325, luck([], [{t:'stD', d:'2d6', why:'the small knives'}]), fight(foe('Zizzadek', 11, 14), {win:[PS(2), ch('Two doors.', ['The left-hand one', 158], ['The right-hand one', 54])]}));
def(326, st(-1, 'the weighted thong'), to(127));
def(327, st(-2, 'the fall'), to(157));
def(328, luck([fn('swap328'), to(65)], 321));
def(329, ch('A Goblin releases a Gryphawk.', ['Return to attack the Goblin', 288], ['Continue your journey', 96]));
def(330, flag('ab_metal'), fn('alch'));
def(331, fight(foe('Guardian Orc', 7, 6), {win:[PS(1), to(148)]}));
def(332, fn('medal332'));
def(333, fight(foe('Marsh Goblin', 6, 6), {win:[PS(2), gold(25), ch('Riders approach.', ['Hide until they have passed', 261], ['Run back to the road', 53])]}));
def(334, ch('The tombs begin to open.', ['The Grey Talon of Sakar', 102, has('Grey Talon of Sakar')], ['Two sprigs of Treffilli', 146, 'n:treff>=2'], ['Neither', [end('dead', 'The death of One Thousand Cuts.')]]));
def(335, end('dead', 'No weapon may be drawn near the Throne of Kazan.'));
def(336, to(234));
def(337, luck([st(-2, 'bruising')], [{t:'dice', d:'2d6', k:'bh', q:'Roll two dice: the number of times the bulls strike you (2 Stamina each)'}, fn('perHit', {k:'bh', n:2, why:'the bulls'})]), to(207));
def(338, to(361));
def(339, ch('A horse-trader on the quay.', ['Try and hire a horse', 220], ['Leave Korkut on foot', 388]));
def(340, luck([], [{t:'stD', d:'1d6', why:'the giant Grypvulture'}]), fn('maze'));
def(341, ch('You leave by a back door into a narrow alley.', ['Turn left', 65], ['Turn right', 276]));
def(342, ch('Corridors north and west.', ['North', 87], ['West', 36]));
def(343, ch('The lane divides.', ['Head for the trading-post', 52], ['Carry straight on down the lane', 208], ['Turn left into another road', 318]));
def(344, ch('A Gorak merchant longs for truffles.', ['You know someone with truffles: turn to the number of kazanweights he has', [{t:'num', k:'kw', q:'How many kazanweights of truffles does he have? Turn to that paragraph', min:1, max:400, goto:true, simAns:110}], 'seen:308'], ['You know no truffle importers', 280]));
def(345, to(399));
def(346, SEQ('ys', 10, 'Your speed: throw'), SEQ('yb', 10, 'The blow: throw'), fn('seqHit', {a:'ys', b:'yb', n:10, per:true, hit:[st(-2, 'a warrior\u2019s blow')], miss:[]}), to(134));
def(347, to(363));
def(348, to(399));
def(349, ch('A woman sitting on the floor to the north.', ['Head for her', 215], ['Go west', 147]));
def(350, fight(foe('Troll', 6, 9), {win:[PS(1), ch('Two lanes.', ['The one to the left', 65], ['The one on the right', 276])]}));
def(351, ch('The body of a woman of the Select.', ['Search the body for a Medallion', 139], ['Run to the door outside', 170], ['Head back to the tunnel leading west', 268]));
def(352, gold(-2), end('dead', 'Spellbound to the saddle, stabbed in the back.'));
def(353, st(-2, 'the Gryphawk'), to(250));
def(354, fn('snake354'));
def('354b', ch('A Goblin scrutinizes you.', ['Go outside through the front door', 168], ['Leave through a small back door', 198]));
def(355, fight([foe('First Orc', 7, 6), foe('Second Orc', 7, 6)], {win:[PS(2), to(264)], note:'One at a time.'}));
def(356, flag('ab_persuade'), fn('alch'));
def(357, sk(-1, 'the Scimitar brew'), st(-2, 'the Scimitar brew'), to(210));
def(358, fn('fiend358'));
def('358b', PS(2), item('Medallion of Korkut (marked 1000)'), to(69));
def(359, fn('medal359'));
def(360, ch('Two Goblins try to Spellbreak Segrek\u2019s tomb.', ['Attack them', 121], ['Sneak out again', 38]));
def(361, to(332));
def(362, st(-2, 'the bite'), {t:'dice', d:'2d6', k:'fa', q:'Roll two dice: the number of furry creatures that attack you'}, {t:'dice', d:'2d6', k:'fw', q:'Roll two dice: the number you ward off'}, fn('excess', {a:'fa', b:'fw', n:2, why:'a bite'}), to(342));
def(363, fn('heal', {n:4}), flag('psnStop'), note('From now on you mark off no more Poison units.'), to(285));
def(364, gold(-2), fight(foe('Mamlik Assassin', 7, 8), {win:[PS(1), ch('You must get off the cart.', ['Leap to the left', 19], ['Leap to the right', 90])], lose:[end('dead', 'You fall off the cart and are crushed under its wheels.')], note:'Unarmed combat on the cart.'}));
def(365, fight([foe('First Mamlik', 8, 10), foe('Second Mamlik', 9, 10), foe('Panther', 8, 9)], {win:[PS(2), to(321)], note:'One at a time.'}));
def(366, ch('A tunnel heading east.', ['Take this', 103], ['Continue south', 136]));
def(367, st(-2, 'the Serpent'), to(17));
def(368, ch('A heavily armed Troll gazes at a tree.', ['Circle round past the Troll', 79], ['Approach him', 263]));
def(369, ch('Four Orcs guard a door.', ['Use the Power to Change Metal Objects', [PS(3), to(325)], 'f:ab_metal'], ['Use the Power of Persuasion', [PS(3), to(325)], 'f:ab_persuade'], ['Fight each Orc in turn', [fight([foe('First Orc', 7, 6), foe('Second Orc', 7, 6), foe('Third Orc', 7, 6), foe('Fourth Orc', 7, 6)], {win:[PS(3), to(325)], note:'One at a time.'})], ['!f:ab_metal', '!f:ab_persuade']]));
def(370, fight(foe('Goblin', 5, 5), {win:[lk(1, 'beating off the Goblins'), ch('Alkis Fearslicer asks your business.', ['Trust him and tell all', 62], ['Mumble a few lies', 224])]}));
def(371, st(-2, 'the flames'), PS(1), fight(foe('Kazanid Guard', 6, 7), {win:ch('An icy track down the mountain.', ['Try the plank', 336], ['Too risky', 59])}));
def(372, fn('heal', {n:1}), ch('A phalanx of Orcs charges.', ['Stay and fight', 118], ['Escape into the darkness', 203]));
def(373, to(98));
def(374, fight(foe('Skuluggi', 6, 8), {win:[PS(1), lk(2, 'saving the young birdman'), ch('The Boulyanthrops offer aid.', ['Tell them you are one of Segrek\u2019s Select', 172], ['Ask them to carry you back to the road', 161])]}));
def(375, ch('A Mamlik watches you in the cellar.', ['Run away up the stairs and out', 65], ['Face up to the Mamlik', 80]));
def(376, flag('ab_storm'), fn('alch'));
def(377, ch('Three Medallions in a row between the bulls\u2019 heads.', ['The first', 184], ['The second', 312], ['The third', 228]));
def(378, iff(has('Segrek\u2019s Horn'), [note('You blow Segrek\u2019s horn.')], [st(-3, 'digging'), PS(1)]), to(332));
def(379, ch('An Elf calls out to you at the road-block.', ['Stop and turn round to talk to him', 323], ['Hide among the milling throng', 230]));
def(380, luck([], st(-2, 'a stone block')), fight(foe('Orc', 7, 6), {win:[PS(1), to(264)]}));
def(381, {t:'dice', d:'1d6', k:'bp', q:'Roll one die: your position'}, {t:'dice', d:'1d6', k:'bh', q:'Roll one die: where the boulder hits'}, fn('eq', {a:'bp', b:'bh', y:[end('dead', 'Hit by the boulder, you fall to your death.')], n:'381b'}));
def('381b', {t:'stD', d:'1d6', why:'the boiling oil'}, ch('Two chambers.', ['The entrance on the left', 265], ['The one on the right', 40]));
def(382, ch('A jar of Treffilli.', ['Take two sprigs', [fn('treff', {n:2}), to(398)]], ['Leave them', 398]));
def(383, ch('Two obelisks where the path divides.', ['The stallion', 391], ['The Fangtiger', 209]));
def(384, flag('ab_fortune'), fn('alch'));
def(385, fight(foe('Kazanid Guard', 7, 8), {win:[PS(1), to(31)]}));
def(386, ch('A Necromancer stops the horde.', ['Urge your horse forward', 151, 'n:necro>=1'], ['Remain where you are', 243]));
def(387, ch('The beggar will help for five gold coins.', ['Accept the offer', 253, 'gold>=5'], ['Refuse his help', 150]));
def(388, st(-1, 'the hot road'), ch('A hurdy-gurdy man asks to play you a tune.', ['Let him play for you', 9], ['Refuse', 108]));
def(389, fight(foe('Dungeon Delver', 7, 6), {win:100}));
def(390, ch('A demented Dwarf screams a warning.', ['Release the prisoner', 109], ['Leave the room and go south', 360]));
def(391, ch('A rider on the road behind you.', ['Lie down in the grass', 202], ['Carry on like a normal traveller', 192]));
def(392, fn('gem392'));
def(393, ch('Two tunnels.', ['The one heading east', 205], ['The other heading south', 377]));
def(394, ch('Two paths away from the building.', ['The left-hand path', 23], ['The path to the right', 70]));
def(395, ch('Run the Arrow, or the Test of the Three Cuts?', ['The Run', 48], ['The Test', 206]));
def(396, ch('Vetch and Wolfsbane separate.', ['Follow Vetch', 68], ['Follow Wolfsbane', 5], ['Carry on to the Fortress', 271]));
def(397, to(391));
def(398, to(69));
def(399, iff('prov>=1', [prov(-1), fn('heal', {n:4})], [note('You have no Provisions to eat.')]), ch('A fork in the road.', ['The one on the left', 297], ['The one on the right', 116]));
def(400, end('win', 'You sit upon the throne of Kazan.'));
const PG0 = 11, PGN = 140;
const PG = [0, 15, 16, 16, 16, 16, 17, 17, 17, 18, 18, 18, 19, 19, 20, 21, 21, 21, 21, 22, 22, 22, 23, 23, 24, 24, 24, 24, 25, 25, 26, 26, 26, 26, 27, 27, 27, 27, 28, 28, 28, 28, 29, 29, 30, 30, 31, 31, 31, 32, 32, 32, 32, 33, 33, 33, 34, 35, 35, 35, 36, 36, 37, 37, 37, 37, 38, 38, 38, 38, 39, 39, 40, 40, 40, 40, 41, 41, 41, 42, 42, 42, 42, 42, 43, 43, 44, 44, 44, 45, 45, 46, 46, 46, 47, 47, 47, 47, 48, 48, 49, 49, 49, 50, 50, 50, 50, 51, 51, 51, 52, 52, 52, 52, 53, 53, 54, 54, 54, 55, 55, 55, 56, 56, 56, 56, 56, 57, 57, 57, 58, 59, 59, 59, 59, 60, 60, 60, 60, 61, 61, 61, 61, 62, 62, 63, 63, 63, 64, 64, 64, 64, 65, 65, 65, 66, 66, 67, 67, 67, 68, 68, 68, 68, 69, 69, 69, 69, 69, 70, 70, 70, 71, 72, 72, 72, 72, 73, 73, 73, 73, 73, 74, 74, 74, 74, 74, 75, 75, 76, 76, 76, 76, 77, 77, 77, 77, 78, 78, 78, 79, 80, 80, 80, 80, 81, 81, 81, 82, 82, 82, 83, 83, 83, 83, 84, 84, 85, 85, 85, 85, 86, 86, 86, 86, 86, 87, 87, 87, 87, 88, 88, 89, 89, 89, 89, 90, 90, 90, 90, 90, 90, 91, 91, 91, 92, 92, 92, 93, 93, 93, 93, 94, 94, 94, 94, 95, 95, 95, 95, 96, 97, 97, 97, 98, 98, 98, 99, 99, 99, 100, 100, 101, 101, 101, 101, 102, 102, 102, 102, 103, 103, 103, 103, 103, 104, 105, 105, 105, 106, 106, 106, 106, 106, 107, 107, 107, 107, 108, 109, 109, 109, 109, 110, 110, 110, 111, 111, 111, 111, 112, 112, 112, 113, 113, 113, 113, 113, 114, 114, 114, 114, 115, 116, 116, 116, 116, 117, 117, 117, 117, 118, 118, 118, 119, 119, 120, 120, 120, 120, 120, 120, 121, 121, 121, 121, 122, 122, 122, 123, 123, 123, 123, 123, 124, 124, 124, 124, 125, 125, 126, 126, 126, 126, 127, 127, 127, 128, 128, 128, 129, 130, 130, 130, 130, 131, 131, 131, 131, 132, 132, 133, 133, 134, 134, 134, 134, 134, 135, 135, 135, 135, 136, 136, 136, 136, 137, 138, 138, 138, 140];
const PE = [0, 15, 16, 16, 16, 16, 17, 17, 17, 18, 18, 18, 19, 20, 20, 21, 21, 21, 21, 22, 22, 22, 23, 23, 24, 24, 24, 25, 25, 25, 26, 26, 26, 26, 27, 27, 27, 27, 28, 28, 28, 29, 29, 29, 30, 30, 31, 31, 31, 32, 32, 32, 32, 33, 33, 34, 34, 35, 35, 35, 36, 36, 37, 37, 37, 37, 38, 38, 38, 39, 39, 39, 40, 40, 40, 40, 41, 41, 41, 42, 42, 42, 42, 43, 43, 44, 44, 44, 44, 45, 45, 46, 46, 46, 47, 47, 47, 48, 48, 48, 49, 49, 49, 50, 50, 50, 51, 51, 51, 52, 52, 52, 52, 53, 53, 53, 54, 54, 54, 55, 55, 55, 56, 56, 56, 56, 56, 57, 57, 58, 58, 59, 59, 59, 59, 60, 60, 60, 61, 61, 61, 61, 62, 62, 62, 63, 63, 63, 64, 64, 64, 65, 65, 65, 66, 66, 67, 67, 67, 67, 68, 68, 68, 68, 69, 69, 69, 69, 69, 70, 70, 71, 71, 72, 72, 72, 72, 73, 73, 73, 73, 73, 74, 74, 74, 74, 75, 75, 75, 76, 76, 76, 77, 77, 77, 77, 77, 78, 78, 79, 79, 80, 80, 80, 81, 81, 81, 81, 82, 82, 83, 83, 83, 83, 84, 84, 85, 85, 85, 85, 85, 86, 86, 86, 86, 86, 87, 87, 87, 88, 88, 88, 89, 89, 89, 89, 90, 90, 90, 90, 90, 91, 91, 91, 92, 92, 92, 93, 93, 93, 93, 93, 94, 94, 94, 94, 95, 95, 95, 96, 96, 97, 97, 97, 98, 98, 99, 99, 99, 100, 100, 100, 101, 101, 101, 101, 102, 102, 102, 102, 103, 103, 103, 103, 104, 105, 105, 105, 105, 106, 106, 106, 106, 106, 107, 107, 107, 108, 109, 109, 109, 109, 109, 110, 110, 110, 111, 111, 111, 112, 112, 112, 112, 113, 113, 113, 113, 114, 114, 114, 114, 115, 115, 116, 116, 116, 116, 117, 117, 117, 117, 118, 118, 119, 119, 119, 120, 120, 120, 120, 120, 120, 121, 121, 121, 122, 122, 122, 122, 123, 123, 123, 123, 123, 124, 124, 124, 125, 125, 125, 126, 126, 126, 126, 127, 127, 127, 128, 128, 129, 129, 130, 130, 130, 130, 131, 131, 131, 131, 132, 133, 133, 133, 134, 134, 134, 134, 134, 135, 135, 135, 135, 136, 136, 136, 137, 137, 138, 138, 139, 140];
const RULINGS = [
  ['Poison', 'The outline figure on the Adventure Sheet has 22 areas. The guide counts the Poison units you mark off; when all 22 are filled, your adventure is over. After an Unlucky Test at 44, 131 or 174 every later mark counts double. The fountain at 238 cancels the next mark; after 363 no more are marked.'],
  ['Your lucky piece', 'You start with 6 gold coins; one is sewn into your boot. The guide counts it in your gold. Thefts (55, 131, 182, 255) never take it, and you should only spend it where a section asks for your last coin.'],
  ['Medallions', 'Each Medallion lets you walk away from three lost fights. When a fight would kill you and you hold a Medallion with uses left, the guide uses one: your Stamina becomes 4, you lose 1 Skill and 1 Luck, mark 3 Poison units, and the fight counts as won.'],
  ['The magic die in the Mazes (160)', 'The guide keeps your place on the chart. Chambers that say "return to 160 and throw" roll from where you stand; a Serpent or Stairway that sends you elsewhere moves your marker to that square. A throw past 398 lands on 398.'],
  ['Powers (45, 126)', 'Each Power is kept as an ability. The Power of Fortune makes every Test your Luck in a section succeed without a roll; optional Luck tests in combat still roll. At 126 you choose two Powers from the list without reading their paragraphs.'],
  ['Necromancer fighting (266)', 'The level you reach on the staircase (6, 7 or 8) is your Skill whenever a section says to use it. Below 6 you gain nothing.'],
  ['Darkfight and Sword-Strike', 'In fights the book marks as dark you lose 2 Skill without Darkfight; at 158 you lose 1 Skill without the Power of Invulnerability to Sword-Strike.'],
  ['Matching dice (36, 91, 145, 156, 186, 254, 346)', 'Each pair is compared in order. Where the book speaks of a single hit (145, 156) one or more matches count as one hit; where it says "for every" bite or blow, each match counts.'],
  ['Gambling (107, 125, 354)', 'At 125 your stake is the one coin you risk; winnings stop at 9 gold. At 354 you stake 1 to 5 coins for each of up to three games, and each game gives three tries at a double.'],
  ['The bell (175)', 'If you fail to ring the bell there are no daggers and no prize; you leave the fair.'],
  ['Paying the woman (162)', 'She asked 25 gold coins, so the guide takes them when you go with her.'],
  ['Gems for the Dragons (392)', 'The gems you use to placate the Dragons are handed over. With no gems you fight all three.'],
  ['Medallion niches (332, 359)', 'You may place any Medallion you hold; the number on its back decides where you go. The Medallion stays in the niche.']
];
const PSN_MAX = 22;
const POW = {invuln:['Invulnerability to Sword-Strike', 93], wisdom:['Great Wisdom', 166], metal:['Power to Change Metal Objects', 330], persuade:['Power of Persuasion', 356], storm:['Power of Stormbringing', 376], fortune:['Power of Fortune', 384]};
const MAZE = [160, 3, 17, 35, 73, 97, 119, 132, 143, 157, 173, 193, 219, 231, 247, 262, 282, 302, 316, 327, 340, 358, 367, 382, 398];
const medals = c => inv(c).filter(x => /Medallion/.test(x));
const medNum = x => { const m = String(x).match(/marked (\d+)/); return m ? +m[1] : 0; };
const gems = c => inv(c).filter(x => /Gem$/.test(x));
const Y = x => A(x);
const dz = (k, d, q) => ({t:'dice', d, k, q});
const fnx = {
  psn(c, s, h){ const F = F0(c); if(F.psnStop) return []; if(F.psnSkip){ delete F.psnSkip; h.say(c, 'The fountain\u2019s water: you mark off no Poison this time.'); return []; }
    const n = num(s.n) * (F.psnDouble ? 2 : 1); F.psn = num(F.psn) + n; h.say(c, `Poison: mark off ${n} unit${n === 1 ? '' : 's'} (${Math.min(F.psn, PSN_MAX)} of ${PSN_MAX}).`);
    return F.psn >= PSN_MAX ? [end('dead', 'The poison has covered your whole body.')] : []; },
  heal(c, s, h){ const b = num(c.st); c.st = Math.min(num(c.stI), b + num(s.n)); if(c.st > b) h.say(c, `+${num(c.st) - b} Stamina.`); return []; },
  eat4(c, s, h){ if(num(c.prov) <= 0){ h.say(c, 'You have no Provisions to eat.'); return []; } return [prov(-1), fn('heal', {n:4})]; },
  treff(c, s, h){ const F = F0(c); F.treff = Math.max(0, num(F.treff) + num(s.n)); h.say(c, `Treffilli sprigs: ${F.treff}.`); return []; },
  goldZero(c, s, h){ const g = num(c.gold); if(g > 1){ c.gold = 1; h.say(c, `You lose ${g - 1} gold coins; only your lucky piece is left.`); } return []; },
  lose5(c, s, h){ const g = num(c.gold), keep = g > 0 ? 1 : 0, n = Math.min(5, g - keep); if(n > 0){ c.gold = g - n; h.say(c, `${n} gold coins are missing.`); } return []; },
  rob55(c, s, h){ const g = num(c.gold), n = Math.min(Math.floor(g / 2), Math.max(0, g - 1)); c.gold = g - n; const gone = inv(c).filter(x => /Phial|Potion|Ring|Gem/.test(x) && !/Medallion/.test(x)); c.inv = inv(c).filter(x => !gone.includes(x)); h.say(c, `She took ${n} gold coins${gone.length ? ' and ' + gone.join(', ') : ''}.`); return []; },
  loseValu(c, s, h){ const gone = inv(c).filter(x => /Potion|Ring|Gem/.test(x) && !/Medallion/.test(x)); c.inv = inv(c).filter(x => !gone.includes(x)); if(gone.length) h.say(c, `You lose ${gone.join(', ')}.`); return []; },
  vsStam(c, s, h){ return [dz('vs', s.d, s.q), fn('vsStam2', {k:'vs', y:s.y, n:s.n})]; },
  vsStam2(c, s, h){ return num(F0(c)[s.k]) <= num(c.st) ? Y(s.y) : Y(s.n); },
  cmp(c, s, h){ const F = F0(c); return num(F[s.a]) <= num(F[s.b]) ? Y(s.le) : Y(s.gt); },
  eq(c, s, h){ const F = F0(c); return num(F[s.a]) === num(F[s.b]) ? Y(s.y) : Y(s.n); },
  ge(c, s, h){ return num(F0(c)[s.k]) >= num(s.v) ? Y(s.y) : Y(s.n); },
  seqHit(c, s, h){ const F = F0(c); let m = 0; for(let i = 1; i <= num(s.n); i++) if(num(F[s.a + i]) === num(F[s.b + i])) m++;
    h.say(c, m ? `${m} match${m === 1 ? '' : 'es'}.` : 'No numbers match.'); if(!m) return Y(s.miss); const hit = Y(s.hit); return s.per ? Array.from({length:m}, () => hit).flat() : hit; },
  perHit(c, s, h){ const n = num(F0(c)[s.k]) * num(s.n); return n ? [st(-n, s.why)] : []; },
  excess(c, s, h){ const F = F0(c), x = Math.max(0, num(F[s.a]) - num(F[s.b])); h.say(c, x ? `${x} get through.` : 'You ward them all off.'); return x ? [st(-x * num(s.n), s.why)] : []; },
  bites143(c, s, h){ const n = num(F0(c).bites); return [st(-2 * n, 'snake bites')]; },
  web144(c, s, h){ const F = F0(c), t = num(F.w1) + num(F.w2) + num(F.w3) + num(F.w4); h.say(c, `You cut ${t} strands.`); return t >= 24 ? [to(277)] : [to(29)]; },
  bridge226(c, s, h){ const F = F0(c), w = num(F.wt) + (num(c.gold) > 10 ? 2 : 0); h.say(c, `Your weight ${w}, the bridge ${num(F.brg)}.`); return w <= num(F.brg) ? [to(310)] : [end('dead', 'The snow-bridge collapses into the chasm.')]; },
  pull258(c, s, h){ const F = F0(c), p = num(F.pul) + num(c.st); h.say(c, `Your power ${p}, the bulls ${num(F.bul)}.`); return p > num(F.bul) ? [to(28)] : [end('dead', 'Torn asunder by the bulls.')]; },
  odd302(c, s, h){ if(num(c.st) % 2){ h.say(c, 'Your Stamina is odd: you upset the balance.'); return [gold(10)]; } h.say(c, 'Your Stamina is even: nothing happens.'); return []; },
  passage25(c, s, h){ const g = num(c.gold); if(g >= 25) return [gold(-25), flag('paid')]; const short = 25 - g, n = 2 * Math.ceil(short / 3); c.gold = 0; h.say(c, `You give the captain all ${g} gold coins and work off the other ${short}.`); return [st(-n, 'working your passage')]; },
  swap328(c, s, h){ c.inv = inv(c).filter(x => x !== 'Sword').concat(['Kazan Surefighter']); return [sk(1, 'the Kazan Surefighter')]; },
  alch(c, s, h){ const F = F0(c); F.alchN = num(F.alchN) + 1; return F.alchN >= 2 ? [to(74)] : [note('Your first mixture: choose again.'), to(45)]; },
  pow126(c, s, h){ const F = F0(c), n = num(F.pow126); if(n >= 2) return [to(74)];
    const o = Object.keys(POW).filter(k => !F['ab_' + k]).map(k => [`${POW[k][0]} (${POW[k][1]})`, [flag('ab_' + k), {t:'count', k:'pow126'}, fn('pow126')]]);
    return [ch(`Choose a Power for the Throne (${n} of 2 chosen).`, ...o)]; },
  maze(c, s, h){ const i = Math.max(0, MAZE.indexOf(parseInt(c.g.sec, 10))); return [dz('mz', '1d6', i ? 'Throw the magic die to move on through the Maze' : 'You are at Start: throw the magic die'), fn('maze2', {i})]; },
  maze2(c, s, h){ const j = Math.min(MAZE.length - 1, num(s.i) + num(F0(c).mz)); h.say(c, `You move to ${MAZE[j]}.`); return [to(MAZE[j])]; },
  stakes(c, s, h){ const o = []; for(let i = 1; i <= 3; i++) o.push(dz('sp', '1d6', `Stake ${i} of 3: your position`), dz('sk', '1d6', `Stake ${i} of 3: where it shoots out`), fn('eq', {a:'sp', b:'sk', y:[end('dead', 'Speared to the ceiling.')], n:[]})); return o.concat([to(s.w)]); },
  ridges(c, s, h){ return [dz('rd', '2d6', `Roll two dice: the leap to the top (attempt ${s.i} of 3; your Stamina must equal or beat it)`), fn('ridges2', {i:s.i})]; },
  ridges2(c, s, h){ if(num(F0(c).rd) <= num(c.st)) return [ch('You reach the top: a tunnel north and south.', ['North', 390], ['South', 360])];
    const out = [st(-1, 'the fall')]; return num(s.i) >= 3 ? out.concat([note('Three falls: you return to the other chamber.'), to(265)]) : out.concat([fn('ridges', {i:num(s.i) + 1})]); },
  joust(c, s, h){ return [dz('jo', '1d6', 'Joust: roll one die for your opponent'), dz('jy', '1d6', 'Roll one die for yourself'), fn('joust2')]; },
  joust2(c, s, h){ const F = F0(c), a = num(F.jy), b = num(F.jo); if(a === b){ h.say(c, 'Neither of you is unhorsed: charge again.'); return [fn('joust')]; }
    if(a > b) return [gold(5), ch('You unhorse your opponent: a purse of 5 gold coins.', ['Joust with another opponent', [fn('joust')]], ['Stop', 4])];
    return [st(-4, 'being unhorsed'), sk(-1, 'being unhorsed'), to(4)]; },
  bribe23(c, s, h){ const g = Math.min(12, num(c.gold)); const o = []; for(let n = 1; n <= g; n++) o.push([`${n} gold coin${n === 1 ? '' : 's'}`, [gold(-n), flag('bribe', n), dz('dem', '2d6', 'Roll two dice: the amount they would regard as sufficient'), fn('bribe2')]]);
    return o.length ? [ch('How much do you offer?', ...o)] : [note('You have no gold to offer.'), to(274)]; },
  bribe2(c, s, h){ const F = F0(c); return num(F.bribe) >= num(F.dem) ? [to(106)] : [to(274)]; },
  trade52(c, s, h){ const P = {'Yellow Gem':2, 'Red Gem':5, 'Green Gem':10, 'Blue Gem':15}; const o = [];
    inv(c).forEach(x => { const p = P[x] != null ? P[x] : (/Ring/.test(x) ? 5 : null); if(p != null && !o.some(y => y[2] === x)) o.push([`Sell the ${x} (${p} gold coins)`, [drop(x), gold(p), fn('trade52')], undefined, x]); });
    return [ch('The trading-post buys anything.', ...o.map(y => [y[0], y[1]]), ['Done trading', [fn('trade52b')]])]; },
  trade52b(c, s, h){ return [ch('A boy offers his services as a guide for 2 gold coins.', ['Accept', [gold(-2), to(182)], 'gold>=2'], ['Refuse', 318])]; },
  bronco(c, s, h){ const o = []; for(let i = 1; i <= 5; i++) o.push(dz('bz', '1d6', `Bucephax, throw ${i} of 5: 1 or 2 and you are unseated`), fn('bronco2')); return o.concat([PS(1), to(20)]); },
  bronco2(c, s, h){ const F = F0(c); if(num(F.bz) > 2) return []; F.bzN = num(F.bzN) + 1; if(F.bzN >= 3) return [end('dead', 'Thrown a third time, you are killed by a blow from its hoof.')]; return [st(-2, 'being unseated')]; },
  stallion(c, s, h){ const L = ['your right arm', 'your left arm', 'your left leg', 'your right leg'], o = [];
    L.forEach(l => o.push(dz('lp', '1d6', `Roll one die: the position of ${l}`), dz('hp', '1d6', 'Roll one die: where the hoofs hit'), fn('stallion2')));
    return o.concat([to(123)]); },
  stallion2(c, s, h){ const F = F0(c); if(num(F.lp) !== num(F.hp)) return []; F.hoof = num(F.hoof) + 1; if(F.hoof >= 2) return [end('dead', 'Hit a second time by the stallion.')]; return [st(-4, 'the hoofs'), PS(2)]; },
  dice125(c, s, h){ const F = F0(c); F.stk = 1; return [fn('dice125r')]; },
  dice125r(c, s, h){ return [dz('dy', '2d6', 'Roll two dice for your turn'), dz('dh', '2d6', 'Roll two dice for the gambler'), fn('dice125b')]; },
  dice125b(c, s, h){ const F = F0(c), a = num(F.dy), b = num(F.dh); if(a === b){ h.say(c, 'Equal: throw again.'); return [fn('dice125r')]; }
    if(a < b){ h.say(c, 'You lose your stake.'); return [gold(-1), to(213)]; }
    F.stk = num(F.stk) * 2; if(F.stk - 1 >= 9){ h.say(c, 'You win the maximum of 9 gold coins.'); return [gold(9), to(213)]; }
    h.say(c, `The stake doubles to ${F.stk}.`); return [fn('dice125r')]; },
  snake354(c, s, h){ const F = F0(c), n = num(F.snk); if(n >= 3 || num(c.gold) < 1) return [to('354b')];
    const o = []; for(let k = 1; k <= Math.min(5, num(c.gold)); k++) o.push([`Stake ${k} gold coin${k === 1 ? '' : 's'}`, [flag('sstk', k), flag('stry', 0), {t:'count', k:'snk'}, fn('snake2')]]);
    return [ch(`Snakes\u2019 Eyes: game ${n + 1} of 3.`, ...o, ['Stop playing', '354b'])]; },
  snake2(c, s, h){ const t = num(F0(c).stry) + 1; return [dz('se1', '1d6', `Try ${t} of 3: first die`), dz('se2', '1d6', 'Second die: a double wins'), fn('snake4')]; },
  snake4(c, s, h){ const F = F0(c), a = num(F.se1), b = num(F.se2), d = a === b ? a : 0; F.stry = num(F.stry) + 1; const k = num(F.sstk);
    if(d === 1){ h.say(c, 'Snakes\u2019 eyes: three times your stake.'); return [gold(2 * k), fn('snake354')]; }
    if(d){ h.say(c, 'A double: double your stake.'); return [gold(k), fn('snake354')]; }
    if(F.stry >= 3){ h.say(c, 'No double: you lose your stake.'); return [gold(-k), fn('snake354')]; }
    return [fn('snake2')]; },
  stair266(c, s, h){ const F = F0(c); F.sx = 0; F.sy = 0; F.stTry = num(F.stTry) + 1; return [fn('stair2')]; },
  stair2(c, s, h){ return [dz('sd', '1d6', `Staircase (attempt ${F0(c).stTry}): 5\u20136 up, 2\u20134 right, 1 lose 1 Stamina`), fn('stair3')]; },
  stair3(c, s, h){ const F = F0(c), r = num(F.sd); if(r === 1) return [st(-1, 'a slip on the staircase'), fn('stair2')];
    if(r >= 5) F.sy = num(F.sy) + 1; else F.sx = num(F.sx) + 1;
    if(num(F.sx) + num(F.sy) < 7) return [fn('stair2')];
    const lv = num(F.sy) + 1; h.say(c, `You reach level ${lv}.`);
    if(lv >= 6){ F.necro = lv; F.ab_necro = 1; return [note(`Necromancer Fighting Skill ${lv}.`), to('266b')]; }
    if(num(F.stTry) < 2) return [ch('Below level six.', ['Make a second attempt (\u22121 Luck)', [lk(-1, 'a second attempt'), fn('stair266')]], ['Give up', '266b'])];
    return [to('266b')]; },
  grid77(c, s, h){ const F = F0(c); F.gx = 0; F.gy = 6; F.gv = '0,6'; F.gb = 0; return [fn('grid2')]; },
  grid2(c, s, h){ return [dz('gd', '1d6', 'Throw the die: 5\u20136 up or down, 3\u20134 left or right, 1\u20132 stay and lose 1 Stamina'), fn('grid3')]; },
  grid3(c, s, h){ const F = F0(c), r = num(F.gd); if(r <= 2) return [st(-1, 'no move'), fn('grid2')];
    const V = String(F.gv).split(';'), mv = r >= 5 ? [['Up', 0, -1], ['Down', 0, 1]] : [['Left', -1, 0], ['Right', 1, 0]];
    const o = mv.map(([n, dx, dy]) => [n, num(F.gx) + dx, num(F.gy) + dy]).filter(([n, x, y]) => x >= 0 && x < 7 && y >= 0 && y < 7 && !V.includes(x + ',' + y));
    if(!o.length){ h.say(c, 'You cannot move that way.'); return [st(-1, 'unable to move'), fn('grid2')]; }
    return [ch(`You stand on row ${7 - num(F.gy)}, column ${num(F.gx) + 1} (counting from A).`, ...o.map(([n, x, y]) => [`Move ${n.toLowerCase()}${GS.has(x + ',' + y) ? ' (a snake block)' : ''}`, [fn('grid4', {x, y})]]))]; },
  grid4(c, s, h){ const F = F0(c), x = num(s.x), y = num(s.y); F.gx = x; F.gy = y; F.gv = F.gv + ';' + x + ',' + y;
    if(x === 6 && y === 0) return [note('You reach B.'), to(160)];
    if(GS.has(x + ',' + y)){ F.gb = num(F.gb) + 1; if(F.gb >= 3) return [end('dead', 'A third snake-bite.')]; return [st(-3, 'a snake-bite'), fn('grid2')]; }
    return [fn('grid2')]; },
  fiend358(c, s, h){ const F = F0(c), n = num(F.flowers);
    if(n >= 2){ F.flowers = n - 2; h.say(c, 'You hand over two flowers to placate the Fiends.'); return [to('358b')]; }
    const foes = [foe('First Maze Fiend', 6, 8), foe('Second Maze Fiend', 7, 7)];
    if(n === 1){ F.flowers = 0; h.say(c, 'One flower placates one Fiend.'); return [fight(foes.slice(0, 1), {onRound:'med_none', win:'358b'})]; }
    return [fight(foes, {onRound:'med_none', win:'358b', note:'One at a time.'})]; },
  gem392(c, s, h){ const g = gems(c), n = g.length; const D = [foe('First Kazilik Dragon', 10, 12), foe('Second Kazilik Dragon', 10, 14), foe('Third Kazilik Dragon', 11, 16)];
    c.inv = inv(c).filter(x => !g.slice(0, 3).includes(x));
    if(n >= 3){ h.say(c, 'Three gems placate the Dragons.'); return [to(359)]; }
    if(n) h.say(c, `You hand over ${n} gem${n === 1 ? '' : 's'}.`);
    return [fight(D.slice(0, 3 - n), {onRound:'med_none', win:359, note:'One at a time.'})]; },
  medal332(c, s, h){ const m = medals(c); if(!m.length) return [to(61)];
    return [ch('Place a Medallion in its niche.', ...m.map(x => [`The ${x}`, [drop(x), note(`${medNum(x)} \u2212 641 = ${medNum(x) - 641}.`), to(medNum(x) - 641)]]))]; },
  medal359(c, s, h){ const m = medals(c); if(!m.length) return [to(45)];
    return [ch('Place a second Medallion on the obelisk?', ...m.map(x => [`The ${x}`, [drop(x), note(`${medNum(x)} \u2212 874 = ${medNum(x) - 874}.`), to(medNum(x) - 874)]]))]; },
  opts321(c, s, h){ const o = []; if(hasI(c, 'Grey Talon of Sakar')) o.push(['Use the Grey Talon of Sakar', 43]); if(medals(c).length) o.push(['Call on your Medallion', 244]);
    return o.length ? [ch('You are thrown into space.', ...o)] : [to(83)]; },
  /* fight hooks */
  dbl1(c, st, f, h){ if(f.yd && f.yd[0] === 1 && f.yd[1] === 1) return [end('dead', 'A double 1: the Elkiem drowns you.')]; }
};
const GS = new Set(['1,0', '4,1', '0,2', '2,2', '3,3', '1,4', '3,5', '5,5']);
const MED = (c, st, f, h) => { const F = F0(c); if(num(c.st) > 0) return; const left = medals(c).length * 3 - num(F.medUsed); if(left <= 0) return;
  F.medUsed = num(F.medUsed) + 1; c.st = 4; c.sk = Math.max(1, num(c.sk) - 1); c.lk = Math.max(0, num(c.lk) - 1); f.foes.forEach(x => { x.st = 0; });
  h.say(c, `Your Medallion: you walk away from the lost fight with Stamina 4, \u22121 Skill, \u22121 Luck (${left - 1} use${left - 1 === 1 ? '' : 's'} left).`);
  const r = fnx.psn(c, {n:3}, h); if(r.length) return r; };
const HOOKS = {};
fnx.med_none = (c, st, f, h) => MED(c, st, f, h);
(function wrap(x){ if(Array.isArray(x)) return x.forEach(wrap); if(!x || typeof x !== 'object') return; if(x.t === 'fight' && !/^med_/.test(x.onRound || '')){ const base = x.onRound; const name = 'med_' + (base || 'none'); if(!fnx[name]) fnx[name] = (c, st, f, h) => { if(base){ const r = fnx[base](c, st, f, h); if(Array.isArray(r)) return r; } return MED(c, st, f, h); }; x.onRound = name; } for(const k in x) if(k !== 't') wrap(x[k]); })(Object.values(S).map(v => v.s));
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), note('You carry a sword, leather armor, a backpack with Provisions for ten meals, 6 gold coins (one of them your lucky piece) and a potion of your choice.'), to(1));
const book0 = {id:'ff:35', sys:'ff', title:'Daggers of Darkness', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice:{}, rulings:[], eatAny:4, prov0:10, gold0:6,
  kit:['Sword', 'Leather Armor', 'Backpack'],
  kitText:'A sword, leather armor, a backpack with Provisions for ten meals, 6 gold coins (one sewn into your boot as your lucky piece) and one potion.',
  startLine:'Scratched by a Death Spell Dagger, you must cross Kazan, win the Clan Medallions and sit upon the Throne at Sharrabbas before the poison of Chingiz spreads through your body.',
  test(c, t){},
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk'){ if(st && st.skSet === 'necro' && num(F.necro)) return num(F.necro); let k = v;
      if(st && (st.dark || st.skMod === 'darkfight') && !F.ab_darkfight) k -= 2;
      if(st && st.swordStrike && !F.ab_invuln) k += num(st.swordStrike);
      if(st && st.skAdj) k += num(st.skAdj); return k; }
    return v; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [];
    r.push(['Poison', `${Math.min(num(F.psn), PSN_MAX)} of ${PSN_MAX}${F.psnDouble ? ' (doubled)' : ''}${F.psnStop ? ' (stopped)' : ''}`]);
    if(num(F.treff)) r.push(['Treffilli', String(F.treff)]);
    if(num(F.flowers)) r.push(['Flowers', String(F.flowers)]);
    const m = medals(c).length; if(m) r.push(['Medallion escapes', String(m * 3 - num(F.medUsed))]);
    const ab = []; if(F.ab_darkfight) ab.push('Darkfight'); if(num(F.necro)) ab.push(`Necromancer fighting ${F.necro}`); Object.keys(POW).forEach(k => { if(F['ab_' + k]) ab.push(POW[k][0]); });
    if(ab.length) r.push(['Abilities', ab.join(', ')]);
    return r; }
};
window.BOOKS.ff35 = book0;
})();
