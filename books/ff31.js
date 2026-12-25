/* Marc Gascoigne, Battleblade Warrior (Fighting Fantasy 31, Puffin, 1988). Sections 1 to 400.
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
def(1, ch('The Queen offers three of your father\u2019s things: you may take two.', ['The bow and three silvered arrows', 13, '!f:o13'], ['The bottle of pale liquid', 388, '!f:o388'], ['The small glass globe of swirling dust', 31, '!f:o31']));
def(2, ch('An old dusty room with a statue or fountain.', ['The dark passage to the left', 255], ['The passage to the right', 271], ['Examine the statue or fountain', 35]));
def(3, fight(foe('Wasp Spider', 6, 2), {onWound:'wasp', wasp:true, win:356, note:'You fight with your knife. Each time it hits you, roll one die and lose that many Stamina instead of 2.'}));
def(4, ch('The far door is locked.', ['Try to force it', 321], ['Look for a key', 264]));
def(5, lk(1, 'escaping the Shadow Ghouls'), to(152));
def(6, end('dead', 'You drown under the galley.'));
def(7, end('dead', 'The legion of the dead claims you.'));
def(8, ch('A Lizard Woman in her tent.', ['Turn and run', 319], ['Say something', 254], ['Attack her', 149]));
def(9, fn('provTo4'), fn('eat'), to(94));
def(10, fight(foe('Hobgoblin Fanatic', 7, 6), {loseRow:2, loseRowTo:306, winRow:2, winRowTo:[R6([[1, 2, 322], [3, 4, 187], [5, 6, 192]])], win:[R6([[1, 2, 322], [3, 4, 187], [5, 6, 192]])], note:'If it scores two hits in a row, turn to 306. If you score two in a row, or kill it, roll one die.'}));
def(11, ch('White-eye will trade. What can you offer?', ['Black lotus essence', 249, has('Black Lotus Essence')], ['Cloth o\u2019 gold', 49, has('Cloth o\u2019 Gold')], ['A mace', 129, has('Mace')], ['An Orc charm', 256, has('Orc Charm')], ['A phial of purple liquid', 344, has('Phial of Purple Liquid')], ['A small panther idol', 389, has('Panther Idol')], ['Nothing to trade', 111]));
def(12, ch('A thin haze of mist on the water.', ['Steer for the north shore', 295], ['Continue in mid-stream', 60]));
def(13, item('Father\u2019s Bow', 'Silvered Arrow', 'Silvered Arrow', 'Silvered Arrow'), flag('o13'), fn('obj2'));
def(14, ch('Catacombs of narrow shelves.', ['Move on', 297], ['Investigate further', 351]));
def(15, to(70));
def(16, to(89));
def(17, to(219));
def(18, ch('A huge Two-headed Lizard Man laughs above the trench.', ['Leap out and attack him', 30], ['Grab his foot and pull him down', 62]));
def(19, ch('Snakes in the dark room.', ['Try to reach the exit', 179], ['Try the rags', 110]));
def(20, to(221));
def(21, iff(has('Father\u2019s Bow'), 284, 98));
def(22, to(247));
def(23, ch('A riding lizard skitters across your path.', ['Ride the lizard', 59], ['Escape on foot', 144]));
def(24, to(247));
def(25, stDieS('the Wasp Spider\u2019s sting'), to(356));
def(26, fight([foe('Lizard Man Champion (axe)', 12, 18), foe('Lizard Man Champion (dagger)', 12, 18)], {mode:'all', shared:true, loseWounds:3, lose:96, win:166, note:'His dagger attacks as a second opponent with the same Skill; he has one Stamina. If he scores three hits, turn to 96.'}));
def(27, ch('Something burns on the horizon of the Axehead Plain.', ['Keep heading north', 331], ['Head directly east', 175]));
def(28, end('dead', 'Laskar parries; the Lizard Men surround you.'));
def(29, ch('A room of stone slabs.', ['The passage straight ahead', 357], ['The passage to the left', 385]));
def(30, st(-2, 'the Lizard Man\u2019s sword'), fight(foe('Two-headed Lizard Man', 9, 8), {win:294}));
def(31, item('Glow-worm Globe'), flag('o31'), fn('obj2'));
def(32, ch('The ancient docks of Vymorna.', ['Keep to the alleyways', 203], ['Sneak through the warehouse ruins', 261]));
def(33, ch('A rickety rope-bridge and a knotted creeper.', ['Take the bridge', 199], ['Climb the rope', 243]));
def(34, to(76));
def(35, ch('The fountain runs with blood.', ['Go left', 255], ['Go right', 271]));
def(36, fn('lm36'));
def(37, ch('The Pterodactyl screeches; shouts from the tents.', ['Leap on the Pterodactyl and fly out', 387], ['Trust a riding lizard', 146]));
def(38, to(82));
def(39, ch('Ghostly warriors in the mist.', ['Command them in the name of Telak', 299], ['In the name of your ancestors', 232], ['Stay where you are and watch', 7]));
def(40, SK(339, 109, 'Roll two dice: equal to or below your Skill'));
def(41, ch('A dead end of rubble.', ['Dig through the wall', 128], ['Take the exit on the left', 125], ['Try the tunnel', 67]));
def(42, {t:'stD', d:'1d6+2', heal:true, why:'the healing balm', q:'Roll one die and add 2: the Stamina the healing balm restores'}, fn('balmUse'), ret);
def(43, fight([foe('First Rat Man', 5, 6), foe('Second Rat Man', 6, 6), foe('Third Rat Man', 6, 5)], {win:ch('Two ways on.', ['Right', 206], ['Left', 277]), note:'One at a time.'}));
def(44, to(356));
def(45, stDieS('the Guursh'), to(161));
def(46, ch('Grab the sword and one of the jewels you threw on the floor.', ['The diamond', 371, 'f:jw_diamond'], ['The emeralds', 228, 'f:jw_emeralds'], ['The jets', 173, 'f:jw_jets'], ['The ruby', 293, 'f:jw_ruby']));
def(47, luck(184, 147));
def(48, fn('kit48'), ch('Laskar leaves you at the courtyard.', ['Descend into the darkness', 289], ['Pause awhile', 367]));
def(49, drop('Cloth o\u2019 Gold'), to(11));
def(50, to(271));
def(51, to(36));
def(52, SK(180, 115, 'Roll two dice: less than or equal to your Skill'));
def(53, to(177));
def(54, ch('A clearing of flowers and fruit.', ['Enter the clearing', 279], ['Return to your original path', 257]));
def(55, R6([[1, 4, [stDieS('the fall')]], [5, 6, []]], 'Roll one die for the fall'), to(32));
def(56, ch('Something crawls along the branch towards you.', ['Attack it', 225], ['Make a light', 143], ['Stay still', 352]));
def(57, end('dead', 'Laskar laughs as you fall among the Lizard Men.'));
def(58, item('Panther Idol'), to(245));
def(59, SK(91, 260, 'Roll two dice: less than or equal to your Skill'));
def(60, SK(136, 6, 'Roll two dice: less than or equal to your Skill'));
def(61, ch('White-eye the trader.', ['Tell him your story', 11], ['Rather not', 108]));
def(62, lk(1, 'the Lizard Man falling on his own sword'), to(294));
def(63, to(89));
def(64, fight([foe('First Panther Warrior', 5, 6), foe('Second Panther Warrior', 5, 6), foe('Third Panther Warrior', 5, 6), foe('Fourth Panther Warrior', 5, 6), foe('Fifth Panther Warrior', 5, 6)], {mode:'all', front:2, loseRow:2, loseRowTo:381, lowSt:4, lowTo:381, win:155, note:'Five warriors, two at a time: as each falls another takes his place. If you take two hits in a row, or your Stamina falls to 4 or less, turn to 381.'}));
def(65, fight(foe('Stegosaurus', 10, 10), {preRoll:'sling', winRow:2, winRowTo:[R6([[1, 2, 187], [3, 4, 144], [5, 6, 47]])], win:[R6([[1, 2, 187], [3, 4, 144], [5, 6, 47]])], note:'Each round a die is rolled: on a 6 a sling-stone hits you for 1 Stamina. Two hits in a row, or a kill, and you can flee.'}));
def(66, ch('\u2018A sacrifice to Lord Hashak!\u2019', ['Try to fight', 265], ['Surrender peacefully', 343]));
def(67, to(19));
def(68, ch('An empty alcove.', ['Investigate the other alcove', 168], ['Leave the room', 274]));
def(69, fight([foe('Commander', 7, 9), foe('First Swamp Goblin', 6, 5)], {mode:'all', win:[fight([foe('Second Swamp Goblin', 6, 5), foe('Third Swamp Goblin', 5, 5)], {mode:'all', win:193})], note:'The Commander and one Goblin first; the other two join only if you beat them.'}));
def(70, fight([foe('First Ishkarim', 9, 8), foe('Second Ishkarim', 8, 9), foe('Third Ishkarim', 7, 8), foe('Fourth Ishkarim', 8, 10)], {mode:'all', front:2, dmg:1, win:[item('Ruby'), to(87)], note:'They fight in twos; each hit you score costs them only 1 Stamina.'}));
def(71, to(104));
def(72, end('dead', 'No help comes.'));
def(73, ch('Mourners must leave teeth-marks on the dead.', ['Attack the nearest Orc', 265], ['Pretend to bite', 250], ['Actually bite the corpse', 392]));
def(74, ch('A ruby on the altar of Telak.', ['Approach the altar', 229], ['Leave by the small door', 87]));
def(75, end('dead', 'You fall among the panthers.'));
def(76, ch('A gypsy caravan in the wilderness.', ['Approach the caravan', 268], ['Wait and watch', 366]));
def(77, iff('gems', [fn('throwGems'), SK(46, 57, 'Roll two dice: your Skill or less')], 57));
def(78, to(385));
def(79, ch('Lecarte\u2019s options.', ['Run for it', 120], ['Stay and fight', 51], ['Set a trap', 349]));
def(80, fn('eat'), ch('Your supplies may be getting low.', ['Hunt out more Provisions', 54], ['Trek on', 257]));
def(81, luck(34, 132));
def(82, ch('The path forks.', ['The right fork', 244], ['The left', 395]));
def(83, lk(1, 'the mutant\u2019s wink'), to(319));
def(84, to(309));
def(85, ch('Lecarte\u2019s wares: take one.', ['A pot of black lotus incense', [item('Black Lotus Essence'), to(223)]], ['A square of cloth o\u2019 gold', [item('Cloth o\u2019 Gold'), to(223)]], ['A small panther idol', [item('Panther Idol'), to(223)]], ['A finely worked mace', [item('Mace'), to(223)]], ['A copper Orc charm', [item('Orc Charm'), to(223)]], ['A phial of purple liquid', [item('Phial of Purple Liquid'), to(223)]]));
def(86, luck(134, 105));
def(87, to(301));
def(88, fight(foe('Pterodactyl', 7, 9), {winWounds:3, win:131, note:'If you score three hits against it, it drops you: turn to 131.'}));
def(89, to(202));
def(90, fight([foe('First Lizard Man', 8, 7), foe('Second Lizard Man', 7, 7), foe('Third Lizard Man', 9, 7), foe('Fourth Lizard Man', 7, 8)], {mode:'all', front:2, win:38, note:'Two at a time.'}));
def(91, R6([[1, 5, 263], [6, 6, 260]], 'Roll one die for the jump over the barricades'));
def(92, st(-2, 'the panther\u2019s claws'), fight(foe('Black Panther', 10, 10), {win:44}));
def(93, ch('The path divides.', ['The right', 206], ['The left path', 296]));
def(94, iff('f:ill161', [sk(2, 'recovering at the symbol [**]'), unflag('ill161')], []), ch('Swampy pools.', ['Make camp where you are', 278], ['Go on a little way', 378]));
def(95, to(153));
def(96, to(144));
def(97, to(204));
def(98, fn('esc98'), to(240));
def(99, fight([foe('Pterodactyl', 7, 9), foe('Lizard Man', 6, 7)], {mode:'all', rounds:6, after:164, win:164, note:'Separate opponents. If they have not killed you after six rounds they fly away; if you kill the Pterodactyl the Lizard Man fights on.'}));
def(100, to(66));
def(101, item('Diamond'), to(312));
def(102, ch('A field of small white bones.', ['Run', 195], ['Stay where you are', 39]));
def(103, to(377));
def(104, ch('A junction of trenches.', ['Left', 18], ['Right, down to the river', 380], ['The central trench', 277]));
def(105, ch('The priest takes you for a mutant Lizard Man.', ['Aid the priest', 283], ['Attack him', 157]));
def(106, lk(2, 'finding the Arm of Telak'), item('Arm of Telak'), ch('You may leave the chamber.', ['Heading left', 385], ['Going straight on', 357]));
def(107, ch('The mangrove swamps of Silur Cha.', ['Sail on your present course', 359], ['Push out for mid-stream', 12]));
def(108, ch('You slump in the chair.', ['Attack him', 285], ['Relax and indulge the old man', 391]));
def(109, fight([foe('First Swamp Goblin', 6, 5), foe('Second Swamp Goblin', 5, 5)], {mode:'all', win:[fight([foe('Third Swamp Goblin', 6, 5), foe('Fourth Swamp Goblin', 5, 5)], {mode:'all', win:[fight([foe('Fifth Swamp Goblin', 6, 5), foe('Sixth Swamp Goblin', 5, 5)], {mode:'all', win:275})]})], note:'A boatload at a time: two Goblins in each boat.'}));
def(110, fight(foe('Tomb Vipers', 7, 6), {win:106, note:'Fight the snakes as one opponent.'}));
def(111, to(9));
def(112, fight(foe('Lizard Man', 9, 10), {loseRow:2, loseRowTo:162, winRow:2, winRowTo:[R6([[1, 2, 192], [3, 4, 322], [5, 6, 187]])], win:[R6([[1, 2, 192], [3, 4, 322], [5, 6, 187]])], note:'If he scores two hits in a row, turn to 162. If you do, or kill him, roll one die.'}));
def(113, flag('katya'), to(272));
def(114, ch('A copse a short way off.', ['Run for the trees', 341], ['Stand and face the enemy', 189]));
def(115, sk(-1, 'a burnt hand'), to(170));
def(116, ch('Three engineers prepare the siege engine.', ['Sneak away again', 363], ['Wait, then leap to the attack', 69], ['Fire a special arrow at the pitch', [drop('Silvered Arrow'), to(222)], has('Silvered Arrow')]));
def(117, to(194));
def(118, luck(100, 66));
def(119, fight(foe('Giant Slug', 7, 10), {win:ch('The slug is dead.', ['Enter this alcove', 68], ['Leave the room', 274])}));
def(120, ch('The Lizard Men ride straight for you.', ['Continue to run', 135], ['Turn and fight', 36]));
def(121, fight(foe('Lizard Man Pilot', 8, 9), {win:368}));
def(122, luck(73, 198));
def(123, to(18));
def(124, ch('The Slug is busy eating.', ['Dart inside the alcove', 211], ['Attack the creature', 375]));
def(125, ch('Row upon row of petrified stone warriors.', ['Enter and explore', 160], ['The narrow tunnel', 67], ['The right-hand archway', 41]));
def(126, fight(foe('Wharf Rat Pack', 9, 11), {flee:{to:203, after:5, free:true}, win:203, note:'Fight them as one. After five rounds you may escape (203).'}));
def(127, to(312));
def(128, ch('You cannot break through.', ['Go left', 125], ['Wriggle down the tunnel', 67]));
def(129, to(11));
def(130, to(220));
def(131, ch('A guard watches over small boats.', ['Rush the guard', 313], ['Throw a pebble to distract him', 174], ['Sneak around him', 158]));
def(132, end('dead', 'Inside the Tyrannosaurus Rex.'));
def(133, iff('gems', [fn('throwGems'), SK(46, 57, 'Roll two dice: your Skill or less')], 57));
def(134, to(319));
def(135, fn('arrows135', {w:89}));
def(136, fn('noProv'), to(376));
def(137, ch('A small metal-bound door.', ['Go through the door', 355], ['Continue round the room', 329]));
def(138, item('Jets'), luck(200, 5));
def(139, to(257));
def(140, iff(has('Arm of Telak'), 373, 77));
def(141, item('Rough Jerkin and Leggings'), flag('disguise'), to(223));
def(142, lk(1, 'being released'), to(155));
def(143, iff('lightOK', 92, ch('Nothing to make a light with.', ['Stay absolutely still', 352], ['Attack the creature', 225])));
def(144, st(-2, 'a heavy blow'), to(162));
def(145, ch('A tired messenger on horseback.', ['Attack them', 384], ['Greet them peacefully', 396]));
def(146, lk(1, 'escaping the city'), to(53));
def(147, ch('Huge claws lift you into the sky.', ['Attack the creature with your sword', 88], ['Wait and see what happens', 270]));
def(148, ch('The animal pens are not guarded.', ['Steal a riding lizard', 350], ['Continue out of the camp', 237]));
def(149, fight(foe('Lizard Woman', 6, 8), {skMod:-1, win:280, note:'The incense fumes: take 1 from your Attack Strength.'}));
def(150, ch('A clump of long vines.', ['Swing on one', 52], ['Climb down to the ground', 170]));
def(151, ch('A deep dark hollow in the panther statue\u2019s jaws.', ['Reach into it', 58], ['Leave this place', 245]));
def(152, ch('Ceremonial robes.', ['Wear the robes', [flag('robes'), to(74)]], ['Leave them', 74]));
def(153, ch('A giant slug chomps at a curtain.', ['Attack the creature', 375], ['Slip round the left wall', 124], ['Slip round the right wall', 137]));
def(154, ch('A small door at the top of the twisted stairs.', ['Enter the room', 311], ['Return and take the other passage', 353]));
def(155, fn('eat'), luck(186, 99));
def(156, fn('heal156'), to(61));
def(157, fight(foe('Lizard Man Priest', 10, 11), {win:319}));
def(158, luck(181, 313));
def(159, SK(386, 55, 'Roll two dice: less than or equal to your Skill'));
def(160, ch('Three stone slabs.', ['The left exit', 385], ['The right', 357]));
def(161, sk(-2, 'a splitting headache'), flag('ill161'), note('You will recover these 2 Skill when you meet the symbol [**] in the text.'), to(185));
def(162, to(333));
def(163, ch('A mug of Guursh, the dreaded Orc ale.', ['Refuse to drink', 66], ['Pretend to drink', 210], ['Drink it all', 45]));
def(164, to('164b'));
def('164b', SK(239, [st(-1, 'terror'), to('164b')], 'Roll two dice: less than or equal to your Skill, or lose 1 Stamina and roll again'));
def(165, ch('A ruby on the altar of Telak.', ['Approach the altar', 229], ['Return to the stairs', 253]));
def(166, to(213));
def(167, to(36));
def(168, ch('Something metallic in a crack in the wall.', ['Reach in and grab it', 188], ['Investigate the other alcove', 68, '!seen:68'], ['Leave the room', 274]));
def(169, ch('Somewhere to sleep.', ['Climb into a low tree', 218], ['Settle down in the bushes', 17]));
def(170, SK(64, 320, 'Roll two dice: less than or equal to your Skill'));
def(171, fight([foe('First Guardian', 6, 4), foe('Second Guardian', 5, 5)], {mode:'all', win:269, note:'They attack together.'}));
def(172, fight(foe('Ogre', 7, 10), {loseRow:2, loseRowTo:306, winRow:2, winRowTo:[R6([[1, 2, 65], [3, 4, 208], [5, 6, 382]])], win:[R6([[1, 2, 65], [3, 4, 208], [5, 6, 382]])], note:'If it scores two hits in a row, turn to 306. If you do, or kill it, roll one die.'}));
def(173, end('dead', 'The jets do not give the Arm of Telak its power.'));
def(174, SK(181, 313, 'Roll two dice: less than or equal to your Skill'));
def(175, ch('A peculiar roaring.', ['Go on', 330], ['Retrace your steps north', 27]));
def(176, ch('Four mounted riders halt at a wary distance.', ['Greet them', 22], ['Attack them', 247], ['Wait for them to make a move', 24]));
def(177, luck(347, 399));
def(178, fight(foe('Marsh Orc', 6, 7), {win:32}));
def(179, fight(foe('Tomb Vipers', 8, 11), {win:29, note:'Fight them as one opponent.'}));
def(180, ch('A wooden platform high in the trees.', ['Follow the narrow walkway', 33], ['Swing down to the ground', 170]));
def(181, lk(2, 'escaping Vymorna'), ch('The broad, slow Vymorn River.', ['Hug the north bank', 314], ['The south bank', 107], ['Travel mid-stream', 12]));
def(182, ch('The far door is locked.', ['Try to force it again', 321], ['Look for a key', 264]));
def(183, fight(foe('Giant Slug', 7, 10), {win:ch('The slug is dead.', ['Enter the other alcove', 68, '!seen:68'], ['Leave the room', 274])}));
def(184, fight(foe('Troll Warrior', 9, 9), {loseRow:2, loseRowTo:162, winRow:2, winRowTo:333, win:333, note:'Two hits in a row against you: 162. Two in a row from you, or a kill: 333.'}));
def(185, ch('Hoofbeats approach.', ['Leap out and challenge the rider', 302], ['Wait and see what happens', 145]));
def(186, ch('A Pterodactyl with a Lizard Man pilot swoops low.', ['Attempt a shot with your father\u2019s bow', [drop('Silvered Arrow'), to(318)], has('Silvered Arrow')], ['Watch it fly off and move on', 164]));
def(187, fight([foe('First Swamp Goblin', 5, 5), foe('Second Swamp Goblin', 6, 5)], {mode:'all', loseRow:2, loseRowTo:162, winRow:2, winRowTo:[R6([[1, 2, 208], [3, 4, 172], [5, 6, 65]])], win:[R6([[1, 2, 208], [3, 4, 172], [5, 6, 65]])], note:'Both at once. Two hits in a row against you: 162. Two in a row from you, or both dead: roll one die.'}));
def(188, luck(215, 346));
def(189, end('dead', 'Eight Lizard Men ride you down.'));
def(190, to(48));
def(191, to(9));
def(192, R6([[1, 4, []], [5, 6, [st(-2, 'an arrow in the shoulder')]]], 'Roll one die for the hail of arrows'), R6([[1, 2, 208], [3, 4, 47], [5, 6, 333]], 'Roll one die: the next opponent'));
def(193, lk(1, 'burning the siege engine'), to(363));
def(194, fn('eat'), ch('The sun starts to cool.', ['Search for more Provisions', 374], ['Continue walking', 169]));
def(195, end('dead', 'The legion of the dead claims you.'));
def(196, ch('A chest sits in a corner.', ['Investigate further', 335], ['Leave and move to the other room', 312]));
def(197, item('Emeralds'), to(310));
def(198, ch('\u2018Cum on then, Cuzzin!\u2019', ['Go along with this', 287], ['Kick the Orc and run away', 230]));
def(199, SK(292, 324, 'Roll two dice: less than or equal to your Skill'));
def(200, fight([foe('First Shadow Ghoul', 8, 4), foe('Second Shadow Ghoul', 8, 5), foe('Third Shadow Ghoul', 7, 5)], {mode:'all', win:337, note:'All three at once.'}));
def(201, st(-1, 'your trapped leg'), to(189));
def(202, prov(2), ch('\u2018Howsabout you adopt a disguise?\u2019', ['Go on in disguise', 141], ['Reject the idea', 85]));
def(203, ch('Single guards watch the boats.', ['Attack in a headlong rush', 313], ['Throw something to distract the guard', 174], ['Sneak up on him', 158]));
def(204, fn('provTo4'), to(307));
def(205, to(14));
def(206, ch('A screeching, stomping noise.', ['Peer over the edge', 231], ['Keep your head down', 71]));
def(207, fight([foe('Triceratops', 12, 18), foe('Triceratops (second attack)', 12, 18)], {mode:'all', shared:true, win:76, note:'It has two attacks: treat the second as a second opponent with the same Skill.'}));
def(208, fight([foe('Calacorm', 6, 8), foe('Calacorm (second attack)', 6, 8)], {mode:'all', shared:true, loseRow:2, loseRowTo:306, winRow:2, winRowTo:[R6([[1, 2, 47], [3, 4, 333], [5, 6, 213]])], win:[R6([[1, 2, 47], [3, 4, 333], [5, 6, 213]])], note:'Two attacks. Two hits in a row against you: 306. Two in a row from you, or a kill: roll one die.'}));
def(209, to(21));
def(210, to(45));
def(211, to(375));
def(212, fight([foe('First Swamp Goblin', 6, 5), foe('Second Swamp Goblin', 5, 5)], {mode:'all', win:[fight([foe('Third Swamp Goblin', 5, 5), foe('Fourth Swamp Goblin', 6, 5)], {mode:'all', win:[fight(foe('Fifth Swamp Goblin', 5, 5), {win:275})]})], note:'A boatful at a time.'}));
def(213, SK(23, 288, 'Roll two dice: less than or equal to your Skill'));
def(214, luck(63, 167));
def(215, item('Z-shaped Key'), ch('You may explore the other alcove.', ['The other alcove', 119, '!seen:119'], ['Leave the room', 183]));
def(216, fight([foe('First Lizard Man', 8, 10), foe('Second Lizard Man', 9, 9), foe('Third Lizard Man', 8, 8), foe('Fourth Lizard Man', 9, 9)], {mode:'all', front:2, skMod:-2, win:82, note:'Two at a time. The bleeding room takes 2 from your Attack Strength.'}));
def(217, iff(has('Arm of Telak'), 248, 133));
def(218, to(56));
def(219, ch('A spider the size of your head perches on your chest.', ['Struggle to pull yourself free', 235], ['Strain to reach the dagger at your belt', 370], ['Lie still', 291]));
def(220, ch('You do not know who you will face.', ['10', 10], ['112', 112], ['172', 172], ['187', 187], ['322', 322], ['382', 382]));
def(221, to(94));
def(222, lk(1, 'destroying the siege engine'), to(363));
def(223, ch('Lecarte heads west.', ['Head north', 300], ['East', 251]));
def(224, drop('Silvered Arrow'), fight(foe('Giant Slug', 6, 8), {win:362}));
def(225, fight(foe('Black Panther', 10, 10), {win:44, note:'You fight with your knife.'}));
def(226, item('Emeralds'), to(78));
def(227, to(247));
def(228, to(400));
def(229, iff('f:robes', 15, 70));
def(230, to(185));
def(231, fight(foe('Running Lizard', 7, 8), {preRoll:'javelin', win:104, note:'Each round a die is rolled: on a 1 the rider\u2019s javelin hits you for 1 Stamina.'}));
def(232, fn('eat'), to(257));
def(233, to(204));
def(234, ch('A large ruined warehouse.', ['Run round to the right', 266], ['To the left', 178], ['Enter the building', 159]));
def(235, SK(25, 291, 'Roll two dice: less than or equal to your Skill'));
def(236, to(190));
def(237, SK(121, 37, 'Roll two dice: less than or equal to your Skill'));
def(238, ch('Blow-pipe darts fall around you.', ['Take evasive action', 40], ['Shoot at them with your bow', [drop('Silvered Arrow'), to(212)], has('Silvered Arrow')], ['Sail right at them and attack', 109]));
def(239, to(236));
def(240, to(79));
def(241, ch('White-water rapids.', ['Keep going', 364], ['Pull over to the bank', 317]));
def(242, ch('The explorer\u2019s pack holds dried rations (2 Provisions).', ['Take them', [prov(2), fn('provCap'), to(80)]], ['Leave them', 80]));
def(243, ch('A large man-sized bundle in the tree.', ['Investigate it', 394], ['Climb down and take the bridge', 199]));
def(244, to(395));
def(245, to(204));
def(246, ch('A small rubble-strewn corridor.', ['Go on', 276], ['Explore behind the curtain', 14]));
def(247, luck(156, 72));
def(248, iff('gems', [fn('throwGems'), SK(46, 57, 'Roll two dice: your Skill or less')], 57));
def(249, to(11));
def(250, luck(325, 66));
def(251, ch('The quiet mist.', ['Keep heading east', 354], ['Go north instead', 300]));
def(252, flag('eyes142'), note('Should you ever meet a creature with such eyes again, you may turn to 142 instead.'), to(44));
def(253, to(301));
def(254, luck(319, 149));
def(255, fight(foe('Warrior-king', 10, 11), {win:326}));
def(256, drop('Orc Charm'), to(191));
def(257, ch('A Triceratops grazes in the depression.', ['Try to sneak past it', 207], ['Walk along the ridge for a detour', 327]));
def(258, end('dead', 'You fall to your doom.'));
def(259, ch('A tarnished crown holding two emeralds.', ['Prise out the gemstones', 197], ['Leave and continue your exploration', 310]));
def(260, end('dead', 'Thrown from the lizard among the spears.'));
def(261, ch('A warehouse swarming with Wharf Rats.', ['Fight your way through them', 315], ['Try to escape', 126]));
def(262, ch('The arrow falls short.', ['Run forward to light the trap with a taper', 214], ['Flee the copse on foot', 340]));
def(263, lk(1, 'breaking free of the enemy lines'), to(53));
def(264, to(216));
def(265, fight([foe('Angry Orc', 6, 9), foe('Seething Shaman', 6, 5)], {mode:'all', win:230}));
def(266, fight([foe('First Marsh Orc', 6, 7), foe('Second Marsh Orc', 6, 6)], {mode:'all', win:379, note:'Both at once.'}));
def(267, ch('A chamber of the sun goddess.', ['The wide archway behind the curtain', 14], ['The small metal-bound door', 246]));
def(268, to(61));
def(269, flag('notched'), note('Your sword is notched: take 1 from your Attack Strength from now on.'), to(153));
def(270, luck(131, [end('dead', 'You fall, fall, fall.')]));
def(271, ch('The passage forks.', ['Continue ahead', 154], ['Fork left', 353]));
def(272, ch('A dust cloud of riders approaches.', ['Keep to your path', 176], ['Hide before the riders arrive', 227]));
def(273, fight(foe('Black Panther', 10, 10), {win:44}));
def(274, ch('A T-junction.', ['The left passage', 312], ['The right', 196]));
def(275, ch('White-water rapids and keel-splitting rocks.', ['Push harder up-stream', 364], ['Steer for the side', 317]));
def(276, luck(281, 304));
def(277, ch('The trenches divide again.', ['The right', 123], ['The left trench', 18]));
def(278, to(372));
def(279, prov(2), fn('provCap'), ch('A black lotus, long fabled.', ['Pick it', [item('Black Lotus Essence'), to(257)]], ['Leave it', 257]));
def(280, ch('A small pot: \u2018Black Lotus from Kaynlesh-Ma\u2019.', ['Take it', [item('Black Lotus Essence'), to(319)]], ['Leave it', 319]));
def(281, ch('A deep hole in the floor.', ['Retrace your steps and leave by the other exit', 14], ['Jump the well', [SK(95, 334, 'Roll two dice: less than or equal to your Skill')]]));
def(282, ch('A wall of smooth worked stones.', ['Investigate further', 342], ['Set off again on your journey', 97]));
def(283, luck(83, 157));
def(284, fn('ambush284'), to(240));
def(285, fight(foe('Guardian Spirit', 0, 16), {mental:true, win:328, note:'Mind combat: each Mental Attack Strength is two dice plus current Stamina; the lower loses 2 Stamina.'}));
def(286, end('dead', 'You plummet down the ancient well.'));
def(287, ch('\u2018Oose sprogling are yoo, then?\u2019', ['Your real name', 66], ['Shagbad, child of Skurfric', 360], ['Ugrat, child of Kuzbag', 163]));
def(288, fight(foe('Cave Troll', 9, 9), {win:23}));
def(289, ch('A covered courtyard.', ['The passage to the right', 171], ['To the left', 267]));
def(290, ch('A copse ahead.', ['Avoid the trees', 201], ['Head straight for them', 303]));
def(291, end('dead', 'The Wasp Spider begins to feed.'));
def(292, {t:'dropAll', keep:['Sword', 'Hunting-knife', 'Rucksack', 'Arm of Telak']}, fn('noProv'), fn('provTo4'), luck(186, 99));
def(293, end('dead', 'The ruby does not give the Arm of Telak its power.'));
def(294, ch('A large catapult bombards the city.', ['Sneak on', 363], ['Put the siege engine out of action', 116]));
def(295, R6([[1, 2, [st(-2, 'an arrow')]], [3, 6, []]], 'Roll one die for the arrows'), to(376));
def(296, ch('A noise from the right-hand trench.', ['Stay back in the shadows and listen', 338], ['Leap out and challenge them', 43]));
def(297, to(323));
def(298, fn('eat'), ch('The edge of the jungle.', ['Plunge into the jungle and head east', 175], ['Head north along the fringes', 27]));
def(299, to(7));
def(300, iff('f:disguise', 122, 369));
def(301, ch('Laskar stands before the small altar.', ['Enter and join him', 217], ['Wait a moment', 140]));
def(302, ch('A woman in a messenger\u2019s uniform.', ['Attack her', 384], ['Lower your weapon and greet her', 396]));
def(303, ch('Your mount falls from under you.', ['Stand to face the Lizard Men', 189], ['Run for the trees', 209]));
def(304, end('dead', 'You fall down the ancient well.'));
def(305, ch('Are you walking in circles?', ['Continue walking', 102], ['Stop and hope the mist lifts', 398]));
def(306, end('dead', 'Your sword shatters and you fall in the blood-red mud.'));
def(307, ch('Krells drag your sword away.', ['Leap and attack with your knife', 332], ['Shoot it with an arrow', [drop('Silvered Arrow'), to(390)], has('Silvered Arrow')], ['Chase after the creature making a threatening noise', 20]));
def(308, fight(foe('Warrior Priest', 7, 6), {skMod:-2, win:336, note:'You are unarmed: take 2 from your Attack Strength.'}));
def(309, luck(156, [end('dead', 'Left under the burning sun by the Snakemen.')]));
def(310, ch('A statue or fountain in the far corner.', ['Examine it', 50], ['Leave by the dark passage opposite', 271]));
def(311, ch('A room full of statues and idols.', ['Enter the room beyond', 138], ['Retrace your steps', 353]));
def(312, fn('eatOpt'), to(2));
def(313, fight(foe('Lizard Man Guard', 8, 9), {win:181}));
def(314, to(295));
def(315, to(203));
def(316, ch('Voices very near by.', ['Keep your head down', 134], ['Have a peep', 86]));
def(317, SK(298, 364, 'Roll two dice: less than or equal to your Skill'));
def(318, fight(foe('Lizard Man', 6, 8), {win:164}));
def(319, ch('Pens of animal mounts ahead.', ['Investigate further', 148], ['Creep round it', 237]));
def(320, st(-2, 'a nicked arm'), fight([foe('First Panther Warrior', 5, 6), foe('Second Panther Warrior', 5, 6), foe('Third Panther Warrior', 5, 6), foe('Fourth Panther Warrior', 5, 6), foe('Fifth Panther Warrior', 5, 6)], {mode:'all', front:2, loseRow:2, loseRowTo:381, lowSt:4, lowTo:381, win:155, note:'Five warriors, two at a time: as each falls another takes his place. If you take two hits in a row, or your Stamina falls to 4 or less, turn to 381.'}));
def(321, SK(216, 90, 'Roll two dice: less than or equal to your Skill'));
def(322, fight(foe('Mutant Lizard Man', 6, 6), {loseRow:2, loseRowTo:162, winRow:2, winRowTo:[R6([[1, 2, 208], [3, 4, 192], [5, 6, 172]])], win:[R6([[1, 2, 208], [3, 4, 192], [5, 6, 172]])], note:'Two hits in a row against you: 162. Two in a row from you, or a kill: roll one die.'}));
def(323, ch('Three exits.', ['The arch to the left', 125], ['The arch to the right', 41], ['The small tunnel ahead', 67]));
def(324, ch('The high priest stares into your eyes.', ['Turn to the section you know of', 142, 'f:eyes142'], ['He finds a panther idol', 308, has('Panther Idol')], ['He finds no panther idol', 75, '!has:Panther Idol']));
def(325, ch('Everyone meets the relatives.', ['Make a break for freedom', 66], ['Not', 287]));
def(326, ch('A tarnished crown holding two emeralds.', ['Prise out the gemstones', 226], ['Leave and continue your exploration', 78]));
def(327, SK(81, 132, 'Roll two dice: less than or equal to your Skill'));
def(328, iff('items', [{t:'lose', n:2, q:'Give White-eye two items'}], [fn('noProv')]), lk(-1, 'White-eye\u2019s anger'), to(233));
def(329, ch('The Slug slithers towards the second alcove.', ['Attack the creature', 375], ['Leave the room', 274]));
def(330, ch('Thick jungle and a marshy depression.', ['Continue through the jungle', 397], ['Follow the depression', 117]));
def(331, ch('Vultures circle above the trees.', ['See what has attracted them', 242], ['Continue your march', 80]));
def(332, fight([foe('First Krell', 5, 4), foe('Second Krell', 6, 5), foe('Third Krell', 5, 6)], {mode:'all', win:221, note:'All three at once, with your knife.'}));
def(333, ch('The Lizard Man Champion calls for a challenger.', ['Step forward to take him on', 26], ['Break through the lines', 213]));
def(334, end('dead', 'You plummet down the ancient well.'));
def(335, ch('The chest has a Z-shaped lock.', ['Use the Z-shaped key', 101, has('Z-shaped Key')], ['Try to smash it open', 127]));
def(336, fn('eat'), luck(186, 99));
def(337, to(152));
def(338, ch('Three hooded figures creep by.', ['Attack them', 43], ['Wait, then the right trench', 206], ['Wait, then the left', 277]));
def(339, R6([[1, 1, [st(-1, 'a blow-pipe dart')]], [2, 2, [st(-2, 'two blow-pipe darts')]], [3, 3, [st(-3, 'three blow-pipe darts')]], [4, 6, []]], 'Roll one die: on 1 to 3, that many darts hit you'), to(241));
def(340, to(36));
def(341, to(21));
def(342, ch('The courtyard of a stone temple.', ['Investigate further', 151], ['Move on', 245]));
def(343, luck(230, 265));
def(344, drop('Phial of Purple Liquid'), to(191));
def(345, ch('A deep hole, an old well.', ['Retrace your steps into the room', 153], ['Try to jump', [SK(205, 258, 'Roll two dice: less than or equal to your Skill')]]));
def(346, {t:'dice', d:'1d6', k:'sp', q:'Roll one die: the hairy spiders that bite you'}, fn('spiders346'), item('Z-shaped Key'), ch('You keep hold of a small Z-shaped key.', ['Explore the other alcove', 119, '!seen:119'], ['Leave the room', 183]));
def(347, ch('A copse just ahead.', ['Ride for the copse', 303], ['Continue on past it', 201]));
def(348, fn('provTo4'), ch('The Lion Heights may be visible from a treetop.', ['Climb up a tree', 393], ['Continue on your way', 170]));
def(349, SK(16, 262, 'Roll two dice: less than or equal to your Skill'));
def(350, to(146));
def(351, to(297));
def(352, ch('An immense Black Panther drags a deer into the tree.', ['Attack it', 273], ['Stay as still as you can', 252]));
def(353, ch('A ruby on the altar of Telak.', ['Approach the altar', 229], ['Leave by the small door', 87]));
def(354, ch('A peculiar howling on the wind.', ['Continue on your way', 102], ['Retrace your steps', 305]));
def(355, luck(345, 286));
def(356, fn('eat'), ch('A strange pile of overgrown rocks.', ['Investigate', 282], ['Set off again', 97]));
def(357, fight(foe('Warrior-king', 10, 11), {win:259}));
def(358, ch('Four hooded riders on lizards.', ['Greet them', 383], ['Attack them', 309], ['Wait for them to make the first move', 84]));
def(359, R6([[1, 4, []], [5, 6, [st(-1, 'a snake bite')]]], 'Roll one die for the snake'), to(376));
def(360, to(265));
def(361, ch('How will you leave the city?', ['Break out by force', 130], ['Sneak away before dawn', 93], ['Try to steal a boat', 158]));
def(362, ch('The slug is dead.', ['The first alcove', 68], ['The second alcove', 168], ['Leave the room', 274]));
def(363, ch('Marching feet along the path.', ['Duck into a tent', 8], ['Look for somewhere else to hide', 316]));
def(364, fn('noProv'), ch('Which direction will you take?', ['Head directly east through the jungle', 175], ['Head north along the edge of the jungle', 27]));
def(365, fight([foe('First Marsh Orc', 6, 7), foe('Second Marsh Orc', 6, 6)], {mode:'all', win:379, note:'Both together.'}));
def(366, to(61));
def(367, to(289));
def(368, ch('Shouts and footsteps behind the tents.', ['Leap on the Pterodactyl', 387], ['Try for a riding lizard', 146]));
def(369, luck(118, 66));
def(370, SK(3, 291, 'Roll two dice: less than or equal to your Skill'));
def(371, end('dead', 'The diamond does not give the Arm of Telak its power.'));
def(372, fight(foe('Swamp Mutant', 10, 16), {win:348}));
def(373, iff('gems', ch('Which gemstone will you fit into the hilt?', ['The diamond', 371, has('Diamond')], ['The emeralds', 228, has('Emeralds')], ['The jets', 173, has('Jets')], ['The ruby', 293, has('Ruby')]), 28));
def(374, prov(2), fn('provCap'), ch('A black lotus.', ['Take it', [item('Black Lotus Essence'), to(169)]], ['Leave it', 169]));
def(375, iff(has('Father\u2019s Bow'), ch('You may loose an arrow at it.', ['Loose an arrow', 224, has('Silvered Arrow')], ['Fight with your sword', '375b']), '375b'));
def('375b', fight(foe('Giant Slug', 6, 12), {dmg:1, win:362, note:'Its thick skin: your blows do only 1 Stamina of damage.'}));
def(376, to(238));
def(377, ch('A dust cloud of riders approaches.', ['Keep to your path', 358], ['Hide before the riders arrive', 139]));
def(378, to(372));
def(379, to(32));
def(380, ch('Two ragged Orcs race towards you.', ['Stand and fight', 365], ['Run for it', 234]));
def(381, ch('The high priest stares into your eyes.', ['Turn to the paragraph you know of', 142, 'f:eyes142'], ['He finds a panther idol', 308, has('Panther Idol')], ['He finds no panther idol', 75, '!has:Panther Idol']));
def(382, st(-1, 'a war-flail'), fight(foe('Lizard Man', 8, 6), {loseRow:2, loseRowTo:162, winRow:2, winRowTo:[R6([[1, 2, 208], [3, 4, 65], [5, 6, 10]])], win:[R6([[1, 2, 208], [3, 4, 65], [5, 6, 10]])], note:'Two hits in a row against you: 162. Two in a row from you, or a kill: roll one die.'}));
def(383, to(309));
def(384, fight(foe('Messenger', 9, 8), {win:103}));
def(385, ch('A chamber of skulls and jars.', ['The steps up to the left', 182], ['The steps down to the right', 4]));
def(386, to(32));
def(387, to(131));
def(388, item('Healing Balm'), flag('o388'), note('When you wish to use it, note the section you are at and open the Healing Balm (section 42); it is offered at every choice while you carry it.'), fn('obj2'));
def(389, to(11));
def(390, to(221));
def(391, ch('White-eye will trade. What can you offer?', ['Black lotus', 249, has('Black Lotus Essence')], ['Cloth o\u2019 gold', 49, has('Cloth o\u2019 Gold')], ['A mace', 129, has('Mace')], ['An Orc charm', 256, has('Orc Charm')], ['A phial of purple liquid', 344, has('Phial of Purple Liquid')], ['A small panther idol', 389, has('Panther Idol')], ['Nothing to trade', 111]));
def(392, st(-2, 'biting the dead Orc'), ch('Time to meet the elder relatives.', ['Go along with them', 287], ['Make a break for it', 66]));
def(393, ch('The jungle from the treetop.', ['Climb down and continue your journey', 170], ['Stay up here a little longer', 150]));
def(394, lk(-1, 'the maggot-ridden corpse'), to(199));
def(395, ch('Stone stairs spiral upwards; a narrow passage leads right.', ['Go along the passage', 165], ['Take the stairs', 301]));
def(396, ch('The messenger from Coppertown.', ['Take her along with you', 113], ['Bid her farewell', 103]));
def(397, st(-2, 'the Venus Fly-Trap'), fn('flytrap'));
def(398, ch('Big, bulky shapes in the mist.', ['Turn and run back', 195], ['Stand your ground', 39]));
def(399, st(-2, 'a black-feathered arrow'), iff('st<=6', 114, 290));
def(400, end('win', 'The Eyes of Telak blaze in the Arm of Telak. A thousand warriors rise around you, and you march west to free Vymorna.'));
const PG0 = 12, PGN = 122;
const PG = [0,  15,  16,  16,  16,  17,  17,  17,  18,  18,  19,  19,  19,  20,  20,  20,  20,  21,  21,  21,  21,  22,  22,  23,  23,  23,  23,  23,  24,  24,  24,  24,  24,  24,  25,  25,  26,  26,  26,  27,  27,  27,  27,  28,  28,  28,  28,  29,  29,  30,  30,  30,  30,  30,  30,  31,  31,  31,  31,  31,  32,  32,  33,  33,  33,  34,  34,  34,  34,  35,  35,  35,  35,  36,  37,  37,  37,  37,  38,  38,  38,  38,  39,  39,  39,  39,  40,  40,  41,  41,  41,  41,  42,  42,  42,  42,  43,  43,  43,  44,  44,  45,  45,  45,  45,  46,  46,  46,  47,  47,  47,  47,  48,  48,  48,  49,  49,  49,  49,  49,  50,  50,  50,  50,  50,  51,  51,  51,  52,  52,  52,  52,  52,  53,  53,  53,  53,  53,  54,  54,  55,  55,  55,  55,  55,  55,  56,  56,  56,  56,  56,  57,  57,  58,  58,  58,  58,  59,  59,  59,  59,  60,  60,  60,  61,  62,  62,  62,  62,  63,  63,  63,  64,  64,  64,  64,  64,  65,  65,  65,  66,  66,  66,  66,  67,  67,  67,  67,  67,  67,  68,  68,  69,  69,  69,  69,  69,  69,  70,  70,  70,  70,  70,  71,  71,  71,  72,  72,  72,  72,  72,  73,  73,  73,  73,  73,  74,  75,  75,  75,  75,  75,  75,  76,  76,  76,  76,  76,  76,  77,  78,  78,  78,  78,  79,  79,  79,  79,  79,  80,  80,  80,  81,  81,  82,  82,  82,  82,  82,  83,  83,  83,  83,  83,  83,  84,  84,  85,  85,  85,  85,  85,  85,  85,  86,  86,  86,  86,  87,  87,  88,  88,  88,  88,  88,  88,  89,  89,  89,  89,  89,  90,  90,  90,  91,  91,  91,  91,  92,  92,  92,  92,  92,  92,  93,  93,  93,  94,  94,  94,  94,  94,  94,  95,  95,  95,  95,  96,  96,  97,  97,  97,  97,  97,  98,  98,  98,  98,  98,  98,  99,  99,  100,  100,  100,  100,  101,  101,  101,  101,  102,  102,  102,  103,  103,  103,  104,  104,  104,  104,  104,  104,  105,  105,  105,  105,  106,  106,  107,  107,  107,  107,  108,  108,  108,  109,  109,  109,  110,  110,  110,  111,  111,  111,  111,  111,  112,  112,  112,  112,  112,  112,  113,  113,  114,  114,  114,  114,  115,  115,  115,  116,  116,  116,  117,  117,  117,  118,  118,  118,  118,  118,  119,  119,  119,  119,  119,  120,  120,  120,  121];
const PE = [0,  15,  16,  16,  16,  17,  17,  18,  18,  19,  19,  19,  19,  20,  20,  20,  20,  21,  21,  21,  22,  22,  22,  23,  23,  23,  23,  23,  24,  24,  24,  24,  24,  25,  25,  25,  26,  26,  26,  27,  27,  27,  27,  28,  28,  28,  29,  29,  30,  30,  30,  30,  30,  30,  30,  31,  31,  31,  31,  32,  32,  32,  33,  33,  33,  34,  34,  34,  34,  35,  35,  35,  36,  36,  37,  37,  37,  38,  38,  38,  38,  38,  39,  39,  39,  40,  40,  41,  41,  41,  41,  41,  42,  42,  42,  42,  43,  43,  44,  44,  44,  45,  45,  45,  46,  46,  46,  46,  47,  47,  47,  48,  48,  48,  48,  49,  49,  49,  49,  49,  50,  50,  50,  50,  51,  51,  51,  51,  52,  52,  52,  52,  52,  53,  53,  53,  53,  54,  54,  54,  55,  55,  55,  55,  55,  55,  56,  56,  56,  56,  57,  57,  57,  58,  58,  58,  59,  59,  59,  59,  60,  60,  60,  61,  61,  62,  62,  62,  62,  63,  63,  63,  64,  64,  64,  64,  65,  65,  65,  65,  66,  66,  66,  66,  67,  67,  67,  67,  67,  68,  68,  69,  69,  69,  69,  69,  69,  69,  70,  70,  70,  70,  71,  71,  71,  71,  72,  72,  72,  72,  72,  73,  73,  73,  73,  74,  74,  75,  75,  75,  75,  75,  76,  76,  76,  76,  76,  76,  77,  77,  78,  78,  78,  79,  79,  79,  79,  79,  80,  80,  80,  81,  81,  81,  82,  82,  82,  82,  82,  83,  83,  83,  83,  83,  84,  84,  84,  85,  85,  85,  85,  85,  85,  85,  86,  86,  86,  87,  87,  87,  88,  88,  88,  88,  88,  88,  89,  89,  89,  89,  90,  90,  90,  91,  91,  91,  91,  91,  92,  92,  92,  92,  92,  93,  93,  93,  93,  94,  94,  94,  94,  94,  94,  95,  95,  95,  96,  96,  96,  97,  97,  97,  97,  97,  98,  98,  98,  98,  98,  99,  99,  99,  100,  100,  100,  100,  101,  101,  101,  101,  102,  102,  103,  103,  103,  103,  104,  104,  104,  104,  104,  104,  105,  105,  105,  106,  106,  106,  107,  107,  107,  108,  108,  108,  108,  109,  109,  110,  110,  110,  110,  111,  111,  111,  111,  111,  112,  112,  112,  112,  112,  113,  113,  114,  114,  114,  114,  114,  115,  115,  116,  116,  116,  117,  117,  117,  117,  118,  118,  118,  118,  118,  119,  119,  119,  119,  120,  120,  120,  120,  121];
const RULINGS = [
  ['Provisions', 'You may eat only where the book offers it. One Provision restores up to 4 Stamina, and you can carry at most 4 Provisions; where the book tops you up to 4, the guide sets your Provisions to 4.'],
  ['The healing balm (388)', 'While you carry it, every choice offers to use it. The guide turns to 42 and brings you back, as the book asks you to note your place. It works twice; each use restores one die plus 2 Stamina, never above your Initial Stamina.'],
  ['The silvered arrows (13)', 'You start with three. Each shot the book offers crosses one off, and the option is offered only while you have one left.'],
  ['Gems for the Arm of Telak', 'Where the book asks for "whatever gemstones you found", the gems you carry (diamond, emeralds, jets, ruby) are thrown down and marked; at 46 you may take back only one you threw.'],
  ['Lizard Men who escaped (240)', 'The book asks you to note how many of the eight pursuers escaped but does not say how many the Sabre-toothed Tiger takes. The guide counts one for the tiger: after 98, five escape; after 284, five less one for each arrow you shot.'],
  ['The battle in the copse (36)', 'The Lizard Men who escaped plus six more attack in twos against Snag, Lecarte and you. The guide has you fight a third of them (rounded up), two at a time; Snag and Lecarte deal with the rest. Before each round a die is rolled for the stray arrows: on a 6 one hits you for 1 Stamina; on a 1 it hits a Lizard Man you face.'],
  ['Two attacks (26, 207, 208)', 'A creature with two attacks is shown as two opponents sharing one Stamina, with the same Skill, as the book says.'],
  ['Mind combat (285)', 'The Guardian Spirit fights as normal, but each side adds two dice to its current Stamina instead of Skill; the lower loses 2 Stamina.'],
  ['The six rounds (99)', 'The Pterodactyl and its rider fight you together as separate opponents; if they have not killed you after six rounds, they fly away and you turn to 164.'],
  ['The symbol [**] (161)', 'The 2 Skill lost at 161 come back when you next pass the marked point in 94.']
];
const GEMS = ['Diamond', 'Emeralds', 'Jets', 'Ruby'];
const gemsHeld = c => GEMS.filter(g => hasI(c, g));
const capSt = c => { if(num(c.st) > num(c.stI)) c.st = c.stI; };
const fnx = {
  obj2(c, s, h){ const F = F0(c), n = ['o13', 'o31', 'o388'].filter(k => F[k]).length; return n >= 2 ? [to(361)] : [to(1)]; },
  eat(c, s, h){ if(num(c.prov) <= 0){ h.say(c, 'You have no Provisions to eat.'); return []; } c.prov = num(c.prov) - 1; const b = num(c.st); c.st = Math.min(num(c.stI), b + 4); h.say(c, `You eat a Provision: +${num(c.st) - b} Stamina (${c.prov} left).`); return []; },
  eatOpt(c, s, h){ return num(c.prov) > 0 ? [ch('You may rest here and eat a Provision.', ['Eat a Provision', [fn('eat')]], ['Do not eat', []])] : []; },
  provTo4(c, s, h){ if(num(c.prov) < 4){ h.say(c, `You gather Provisions: ${4 - num(c.prov)} more, up to 4.`); c.prov = 4; } return []; },
  provCap(c, s, h){ if(num(c.prov) > 4){ h.say(c, 'You can carry only 4 Provisions.'); c.prov = 4; } return []; },
  noProv(c, s, h){ if(num(c.prov) > 0) h.say(c, 'Your Provisions are lost.'); c.prov = 0; return []; },
  kit48(c, s, h){ const got = []; for(const x of ['Sword', 'Lantern, Oil and Flints', 'Rope']) if(!hasI(c, x)){ c.inv = inv(c).concat([x]); got.push(x); } if(num(c.prov) < 4){ got.push(`${4 - num(c.prov)} Provisions`); c.prov = 4; } h.say(c, got.length ? `Laskar equips you: ${got.join(', ')}.` : 'You already have everything Laskar offers.'); return []; },
  throwGems(c, s, h){ const F = F0(c), g = gemsHeld(c); g.forEach(x => { F['jw_' + x.toLowerCase()] = 1; }); c.inv = inv(c).filter(x => !GEMS.includes(x)); h.say(c, `You scatter the ${g.join(', ').toLowerCase()} across the floor.`); return []; },
  heal156(c, s, h){ const t = Math.max(num(c.st), num(c.stI) - 2); if(t > num(c.st)){ h.say(c, `You recover: Stamina ${t}.`); c.st = t; } return []; },
  balmUse(c, s, h){ const F = F0(c); F.balm = num(F.balm) + 1; capSt(c); if(F.balm >= 2){ c.inv = inv(c).filter(x => x !== 'Healing Balm'); h.say(c, 'The healing balm is used up.'); } else h.say(c, 'One use of the healing balm is left.'); return []; },
  arrows135(c, s, h){ F0(c).a135 = 0; return [fn('arr1', {i:1})]; },
  arr1(c, s, h){ const i = num(s.i); if(i > 20) return [to(89)]; return [{t:'dice', d:'1d6', k:'ar', q:`Round ${i} of 20 to reach Capra: roll one die, a 6 and an arrow hits you`}, fn('arr2', {i})]; },
  arr2(c, s, h){ if(num(F0(c).ar) === 6){ c.st = num(c.st) - 2; h.say(c, 'An arrow hits you: \u22122 Stamina.'); if(num(c.st) <= 0) return [end('dead', 'Shot down short of Capra.')]; } return [fn('arr1', {i:num(s.i) + 1})]; },
  ambush284(c, s, h){ const n = inv(c).filter(x => x === 'Silvered Arrow').length; const o = []; for(let k = 0; k <= n; k++) o.push([k ? `Shoot ${k} arrow${k > 1 ? 's' : ''}` : 'Shoot none of your arrows', [fn('amb2', {k})]]); return [ch('How many of your silvered arrows will you use, killing one Lizard Man with each?', ...o)]; },
  amb2(c, s, h){ const F = F0(c), k = num(s.k); for(let i = 0; i < k; i++){ const j = inv(c).indexOf('Silvered Arrow'); if(j >= 0) c.inv = inv(c).filter((x, n) => n !== j); } F.esc = Math.max(0, 5 - k); h.say(c, `${F.esc} of the eight Lizard Men escape.`); return []; },
  esc98(c, s, h){ F0(c).esc = 5; h.say(c, '5 of the eight Lizard Men escape.'); return []; },
  lm36(c, s, h){ const F = F0(c), n = (F.esc == null ? 5 : num(F.esc)) + 6, mine = Math.ceil(n / 3); h.say(c, `${n} Lizard Men attack: you face ${mine} of them, two at a time.`);
    const foes = []; for(let i = 1; i <= mine; i++) foes.push(foe(`Lizard Man ${i}`, 8, 7)); return [fight(foes, {mode:'all', front:2, preRoll:'arrows36', win:89, note:'Two at a time. Before each round a die for the stray arrows: a 6 hits you for 1 Stamina, a 1 hits a Lizard Man you face.'})]; },
  spiders346(c, s, h){ const n = num(F0(c).sp); c.st = num(c.st) - n; h.say(c, `${n} spider bite${n > 1 ? 's' : ''}: \u2212${n} Stamina.`); return num(c.st) <= 0 ? [end('dead', 'The hairy spiders\u2019 bites finish you.')] : []; },
  flytrap(c, s, h){ F0(c).ft = 0; return [fn('ft1', {i:1})]; },
  ft1(c, s, h){ const F = F0(c), i = num(s.i); if(i > 6){ h.say(c, `You score ${num(F.ft)} in six rounds.`); return num(F.ft) >= 20 ? [to(194)] : [end('dead', 'The Venus Fly-Trap digests you.')]; } return [{t:'dice', d:'1d6', k:'fr', q:`Round ${i} of 6: hack at the plant (${num(F.ft)} so far, 20 needed)`}, fn('ft2', {i})]; },
  ft2(c, s, h){ const F = F0(c); F.ft = num(F.ft) + num(F.fr); return [fn('ft1', {i:num(s.i) + 1})]; },
  /* fight hooks */
  wasp(c, st, f, r, h){ if(!r) return {label:'The Wasp Spider bites: roll one die for the Stamina you lose', n:1}; if(r === 'skip') return; const n = r[0]; h.chg(c, 'st', -n, {why:'the Wasp Spider\u2019s poison'}); h.say(c, `Its poison costs you ${n} Stamina.`); if(num(c.st) <= 0) return 'dead'; },
  sling(c, st, f, r, h){ if(!r) return {label:'Before the round, a die for the sling-stones: a 6 hits you', n:1}; if(r[0] === 6){ h.chg(c, 'st', -1, {why:'a sling-stone'}); h.say(c, 'A sling-stone hits you: \u22121 Stamina.'); if(num(c.st) <= 0) return 'dead'; } },
  javelin(c, st, f, r, h){ if(!r) return {label:'Before the round, a die for the rider\u2019s javelin: a 1 hits you', n:1}; if(r[0] === 1){ h.chg(c, 'st', -1, {why:'the javelin'}); h.say(c, 'The javelin hits you: \u22121 Stamina.'); if(num(c.st) <= 0) return 'dead'; } },
  arrows36(c, st, f, r, h){ if(!r) return {label:'Before the round, a die for the stray arrows: 6 hits you, 1 hits a Lizard Man', n:1};
    if(r[0] === 6){ h.chg(c, 'st', -1, {why:'a stray arrow'}); h.say(c, 'A stray arrow hits you: \u22121 Stamina.'); if(num(c.st) <= 0) return 'dead'; }
    else if(r[0] === 1){ const x = f.foes.find(z => z.st > 0); if(x){ x.st -= 1; h.say(c, `A stray arrow hits ${x.n}: \u22121 Stamina.`); if(!f.foes.some(z => z.st > 0)) return [to(89)]; } } }
};
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), note('You have your sword, hunting-knife, a strong cloak and a rucksack with 4 Provisions. There is no potion.'), to(1));
const book0 = {id:'ff:31', sys:'ff', title:'Battleblade Warrior', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice:{}, rulings:[], potion:false, prov0:4,
  kit:['Sword', 'Hunting-knife', 'Cloak', 'Rucksack'], weapon:c => hasI(c, 'Sword') || hasI(c, 'Arm of Telak') ? 'Sword' : 'Hunting-knife',
  kitText:'Your sword and hunting-knife, minimal armor, a strong cloak and a rucksack with 4 Provisions. No potion.',
  startLine:'Vymorna is falling to the Lizard Men. Your father\u2019s dream sends you east to find a weapon of Telak Swordbearer, and the book never tells you exactly what it is.',
  anyOpts(c){ if(c.g && c.g.fight) return []; const F = F0(c); return hasI(c, 'Healing Balm') && num(F.balm) < 2 ? [[`Use the healing balm (${2 - num(F.balm)} use${2 - num(F.balm) > 1 ? 's' : ''} left)`, [callTo(42)]]] : []; },
  test(c, t){ if(t === 'gems') return gemsHeld(c).length > 0; if(t === 'lightOK') return hasI(c, 'Glow-worm Globe'); },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(st && st.mental){ if(kind === 'sk') return num(c.st); if(kind === 'foe') return num(x.st); }
    if(kind === 'foeDmg' && st && st.wasp) return 0;
    if(kind === 'sk' && F.notched) return v - 1;
    return v; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = []; const a = inv(c).filter(x => x === 'Silvered Arrow').length;
    if(hasI(c, 'Father\u2019s Bow')) r.push(['Silvered arrows', String(a)]);
    if(hasI(c, 'Healing Balm')) r.push(['Healing balm', `${2 - num(F.balm)} uses left`]);
    if(F.ill161) r.push(['Headache', '\u22122 Skill until the symbol [**]']);
    if(F.notched) r.push(['Notched sword', '\u22121 Attack Strength']);
    if(F.esc != null) r.push(['Lizard Men escaped', String(F.esc)]);
    return r; }
};
window.BOOKS.ff31 = book0;
})();
