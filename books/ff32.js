/* Paul Mason and Steve Williams, Slaves of the Abyss (Fighting Fantasy 32, Puffin, 1988). Sections 1 to 400.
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
const TK = () => fn('tick');
def(1, ch('What do you intend to do?', ['Volunteer to ride north for the army', 92], ['Volunteer to scout to the east', 104], ['Remain behind to defend the city', 288]));
def(2, ch('Mema is still covered in green slime.', ['Wash it off her', 170], ['Do not', 396]));
def(3, ch('A bowl-shaped crater of golden sand.', ['Go down into the bowl', 103], ['Wait and see if anything happens', 330]));
def(4, ch('\u2018Perhaps you would care to empty your backpack for us?\u2019', ['Agree to empty your backpack', 15], ['Refuse', 390]));
def(5, luck(77, 54));
def(6, fight(foe('Troll', 9, 9), {win:207}));
def(7, ch('A faint knocking from a building on your right.', ['Follow the knocking', 349], ['Search the buildings to your left', 128], ['Hurry out of the village and press on', 22]));
def(8, flag('herbs'), ch('You have eaten Sige\u2019s herbs.', ['Examine the items strewn about', 87], ['Make your way through the mist', 116]));
def(9, TK(), to(28));
def(10, item('Sealed Locket'), ch('Ramedes charges towards the gate of the keep.', ['Follow Ramedes', 224], ['Hide in the stables and wait', 359]));
def(11, item('Jheera Torch'), ch('A torch of Jheera leaves.', ['Light the torch', 34], ['Ride down to meet the army with it unlit', 368]));
def(12, st(-1, 'trudging in the heat'), ch('A fork in the forest.', ['The right-hand path', 366], ['The left-hand path', 273]));
def(13, to(139));
def(14, end('dead', 'The broth solidifies in your stomach.'));
def(15, iff(has('Golden Fist'), 73, 379));
def(16, to(336));
def(17, ch('A Troll on the far bank of the stream.', ['Swim across to attack the Troll', 233], ['Shoot it with your crossbow', 147, has('Crossbow')], ['Remain quietly where you are', 180]));
def(18, end('dead', 'Into the gullet of the Quagrant.'));
def(19, gold(-1), item('Buckler'), note('The buckler adds 1 to your Skill in combat while you fight with your sword.'), ch('Barolo gives you a buckler.', ['Give Barolo something in return', 134], ['Wave goodbye and set off', [TK(), to(290)]]));
def(20, end('dead', 'The tentacles claim their victim.'));
def(21, st(-1, 'hacking through the undergrowth'), ch('A clearing with two paths.', ['The path on the left', 366], ['The path on the right', 221]));
def(22, TK(), ch('Another deserted village.', ['Carry on riding eastwards', 91], ['Turn round and go back the way you came', 223]));
def(23, item('Scrap of Paper'), to(140));
def(24, to(362));
def(25, ch('A guardsman comes along the walkway.', ['Flatten yourself against the roof', 272], ['Shoot the guard with your crossbow', 39, has('Crossbow')], ['Slide down the rope to the courtyard', 99]));
def(26, TK(), ch('Tasbadh, under a Death Spell, needs food and four Gold Pieces.', ['Give him the money and Provisions he craves', 177, ['gold>=4', 'prov>=1']], ['Leave him to his fate and ride on', 308], ['Question him further', 88]));
def(27, ch('The crystal chariot.', ['Wrap yourself in the Gatherer\u2019s robe, take his silken bag and approach it', 212], ['Overpower the Crystal Sprite', 179]));
def(28, ch('A black-clad figure outside the window; the room is full of smoke.', ['Run for the door', 61], ['Climb out of the window', 304], ['Look for another way out', 167]));
def(29, TK(), ch('You have missed whoever entered or left the hut.', ['Walk under the hut', 254], ['Climb up one of the legs', 202]));
def(30, ch('The guards deny all knowledge of the money.', ['Give them more Gold Pieces', [fn('bribe'), fn('bribeB'), to(327)], 'gold>=1'], ['Threaten them', 210], ['Abandon your attempt', 130]));
def(31, fn('herbCode'));
def(32, ch('The ways branch.', ['Go right', 123], ['Go left', 312]));
def(33, st(-2, 'the fearful visions'), sk(-1, 'the fearful visions'), gold(-1), TK(), to(290));
def(34, flag('torchLit'), to(368));
def(35, to(53));
def(36, iff(has('Sword'), 201, 168));
def(37, item('Blow-pipe'), to(315));
def(38, st(-2, 'the fall against the chasm wall'), to(139));
def(39, SK(118, 84, 'Roll two dice: less than your Skill', 1));
def(40, ch('The cowled Gatherer approaches the chariot.', ['Leap out and strike at him with your sword', 85, has('Sword')], ['Challenge him', 154]));
def(41, end('dead', 'The priests\u2019 blows rain down upon your head.'));
def(42, unflag('torchLit'), drop('Jheera Torch'), to(336));
def(43, fight(foe('Luthaur', 8, 17), {loseWounds:1, lose:143, win:169, note:'As soon as he wounds you, turn to 143. If you defeat him without taking a wound, turn to 169.'}));
def(44, ch('You cannot sleep.', ['Remove the pomander', 382], ['Keep it on', 278]));
def(45, flag('broth'), iff('f:arahl', 14, iff('f:zazzaz', 90, 68)));
def(46, fn('giveSword'), fight(foe('First Black Elf', 7, 6), {win:120}));
def(47, to(355));
def(48, to(82));
def(49, ch('They\u2019re too busy to see you today.', ['Bribe the guards', [fn('bribe'), fn('bribeB'), to(387)], 'gold>=1'], ['Threaten them with your sword', 210], ['Take their advice and go back to the town', 130]));
def(50, to(307));
def(51, ch('The beast in the pit is injured.', ['Take another shot at the beast', 303], ['Abandon the crossbow and try to open the trapdoor', 162]));
def(52, ch('Sige whispers from within a crystal statue.', ['Smash the crystal and free Sige', 286], ['Leave her', 75]));
def(53, TK(), ch('The black horde is behind you.', ['Ride to warn Kallamehr', 129], ['Try to find out more about the enemy', 325], ['Search for Enthymesis the Enchanter (if you recognize the name)', 5]));
def(54, st(-2, 'your bolting horse'), TK(), to(98));
def(55, ch('Your opponent dissolves into crazed laughter.', ['Use the Spitting Fly', 255, 'f:fly'], ['Draw your sword and attack him', 324]));
def(56, iff(has('Golden Fist'), 73, 379));
def(57, st(-3, 'the Hornet\u2019s sting'), fight(foe('Hornet Assassin', 5, 10), {noSwordPen:true, win:[ret], note:'If you do not have your sword you fight at \u22122 and may not score killing blows. If you defeat it, you go back to where you were.'}));
def(58, fn('forest', {o:[['1', 17, 'The right-hand path'], ['2', 388, 'The left-hand path']]}));
def(59, st(-1, 'a stinging blow'), fight(foe('Wretch', 6, 8), {win:222}));
def(60, to(133));
def(61, end('dead', 'The flames engulf you.'));
def(62, fight(foe('Crystal Warrior', 11, 13), {noKill:true, flee:{to:346, after:1}, win:398, note:'You may not strike killing blows against it. You may escape after one round.'}));
def(63, ch('Stealthy forms approach as you feign sleep.', ['Wait until they are nearly upon you before attacking', 214], ['Leap up before they advance further', 348]));
def(64, ch('The spindly jailer on the grille above.', ['Use the Spitting Fly', 259, 'f:fly'], ['Use your crossbow', 186, has('Crossbow')], ['Use the blow-pipe', 197, [has('Blow-pipe'), '!f:pipeUsed']], ['Otherwise', 352]));
def(65, end('dead', 'The Master of the Abyss cuts you down.'));
def(66, ch('\u2018Tell us that you will stay with us and deliver us from evil.\u2019', ['Agree to the old woman\u2019s demands', 208], ['Tell her she is mistaken', 160]));
def(67, ch('Two palace guards bar your way.', ['Insist that you are on a vital mission', 49], ['Draw your sword and threaten them', 210]));
def(68, iff('f:goblet', 149, 225));
def(69, to(35));
def(70, end('dead', 'Your cowardice has condemned Kallamehr to destruction.'));
def(71, ch('Which wall of the keep do you lower yourself down first?', ['The far left wall', 397], ['The left centre wall', 94], ['The right centre wall', 218], ['The far right wall', 340]));
def(72, flag('enthy'), ch('\u2018Do not go near the sands; they lead to the Abyss!\u2019', ['Hurry back down the passage', 230], ['Make for the centre of the chamber', 263]));
def(73, drop('Golden Fist'), to(353));
def(74, to(355));
def(75, to(237));
def(76, st(-1, 'the choking powder'), ch('Something worms between your legs.', ['Make a grab at it', [SK(172, 194, 'Roll two dice: less than your Skill', 1)]], ['Do not grab it', 194]));
def(77, to(98));
def(78, end('dead', 'You die heroically, battling Bythos to the end.'));
def(79, ch('The heat in the room is overpowering.', ['Run for the door', 61], ['Climb out of the window', 262], ['Look for another way out', 323]));
def(80, iff(has('Sige\u2019s Pomander'), 295, 114));
def(81, to(155));
def(82, iff('n:tb<13', 72, iff('n:tb<=17', 309, 343)));
def(83, fight([foe('First Guard', 7, 8), foe('Second Guard', 6, 7)], {mode:'all', skMod:-2, win:102, note:'Your reactions are dulled from lack of sleep: 2 less Skill. You fight both together.'}));
def(84, to(151));
def(85, to(27));
def(86, ch('The Riddling Reaver offers his rope.', ['Grab the rope', 96], ['Do not', 236]));
def(87, ch('Magical items strewn about. Take any you wish.', ['A gem-encrusted breastplate', [item('Gem-encrusted Breastplate'), to(87)], '!has:Gem-encrusted Breastplate'], ['A huge pair of shiny feathered boots', [item('Feathered Boots'), to(87)], '!has:Feathered Boots'], ['A golden fist', [item('Golden Fist'), to(87)], '!has:Golden Fist'], ['A pearl-inlaid skull', [item('Pearl-inlaid Skull'), to(87)], '!has:Pearl-inlaid Skull'], ['An onyx sceptre', [item('Onyx Sceptre'), to(87)], '!has:Onyx Sceptre'], ['A crystal globe', [item('Crystal Globe'), to(87)], '!has:Crystal Globe'], ['Head into the mist', 116]));
def(88, TK(), ch('Tasbadh contradicts himself.', ['Give him food and money', 177, ['gold>=4', 'prov>=1']], ['Doubt his tale and ride off', 308]));
def(89, ch('A rocky shelf by the underground river.', ['Re-enter the water and examine the bars', 277], ['Investigate the tunnel', 362]));
def(90, end('dead', 'You slump against the goblet and never wake up.'));
def(91, end('dead', 'You wander aimlessly through the empty land.'));
def(92, item('Sealed Scroll'), TK(), luck(81, 192));
def(93, iff(has('Sword'), fight(foe('Tentacles', 6, 5), {rounds:4, after:20, win:146, note:'If you are still fighting after four Attack Rounds, turn to 20.'}), 184));
def(94, flag('w_94'), fn('windows'));
def(95, ch('The invading army: a seething ocean of people.', ['Ride down into the valley for a closer look', 153], ['Gallop off to your left to reach the village', 358]));
def(96, item('Fish-shaped Bottle'), to(331));
def(97, to(111));
def(98, fn('forest', {o:[['3', 268, 'The left-hand path'], ['2', 388, 'The right-hand path']], x:[['Examine the tree and the plants that cover it', 356]]}));
def(99, to(204));
def(100, end('dead', 'You fall into the deep chasm.'));
def(101, end('dead', 'Caduceus\u2019s coils tighten.'));
def(102, ch('Sige\u2019s pomander has sapped your strength.', ['Remove the pomander from around your neck', 355], ['Keep the pomander on', 150]));
def(103, to(201));
def(104, ch('A folded fragment of paper in your lap.', ['Pick it up and read it straight away', 264], ['Slip it into your pocket to read later', 23]));
def(105, SK(241, 274, 'Roll two dice: less than your Skill', 1));
def(106, drop('Jheera Torch'), unflag('torchLit'), fight(foe('Caveman', 7, 7), {rounds:5, after:181, win:144, note:'Defeat him within five Attack Rounds, or turn to 181.'}));
def(107, end('dead', 'Your arms grow steadily weaker.'));
def(108, ch('There is not enough of the blue potion both for you and for all the spirits.', ['Drink the blue liquid yourself', 205], ['Divide it among the citizens of Kallamehr', 250]));
def(109, to(7));
def(110, ch('\u2018Guards! Luthaur! Kill this treacherous dog.\u2019', ['Try to open the locket', 376], ['Draw your sword and fight off the guards', 399]));
def(111, ch('\u2018One move and you\u2019re a cut of beef, stranger.\u2019', ['Stay still', 341], ['Shout for help', 200], ['Try to disarm him', 292]));
def(112, end('dead', 'Lost in the desolate crystal wastes.'));
def(113, to(336));
def(114, to(307));
def(115, fight(foe('Maijem-Nosoth', 10, 10), {noSwordPen:true, win:316, note:'If you do not have your sword you fight at \u22122 and may not strike killing blows.'}));
def(116, luck(193, 209));
def(117, end('dead', 'The crossbow bolt is driven deep into you.'));
def(118, to(355));
def(119, end('dead', 'You saved Kallamehr\u2019s people, only to abandon them to Sige the Silent.'));
def(120, fight([foe('Second Black Elf', 7, 6), foe('Third Black Elf', 7, 6)], {mode:'all', win:311, note:'Both at the same time.'}));
def(121, to(239));
def(122, ch('The Troll roots in the hole with his sapling.', ['Attack him', 6], ['Suggest he strips the leaves off his tree', 345]));
def(123, st(-1, 'the boggy ground'), ch('The track meets another.', ['Go right', 132], ['Go left', 231]));
def(124, fn('chainLose'), to('124c'));
def('124c', ch('Slithering down the chain.', ['Try again: roll one die', [{t:'dice', d:'1d6', k:'ch', q:'Roll one die: a 6 and you reach the top'}, fn('chain2')]], ['Investigate the creaking sound', 237]));
def(125, to(53));
def(126, to(355));
def(127, ch('A jewel-encrusted sword with a blue gem in the pommel.', ['Swim down to grab the sword', 247], ['Carry on under the bars', 377]));
def(128, ch('The house of a wizard or herbalist.', ['Look at the puppets', 244], ['Examine the wizard\u2019s paraphernalia', 333]));
def(129, iff(has('Sige\u2019s Pomander'), 44, 9));
def(130, TK(), to(344));
def(131, ch('Add any of your potions to the brew.', ['Add the potion labelled \u2018Arahl\u2019', [drop('Potion: Arahl'), flag('arahl'), to(131)], has('Potion: Arahl')], ['Add the potion marked \u2018Zazzaz\u2019', [drop('Potion: Zazzaz'), flag('zazzaz'), to(131)], has('Potion: Zazzaz')], ['Add the potion labelled \u2018Ghulsh\u2019', [drop('Potion: Ghulsh'), flag('ghulsh'), to(131)], has('Potion: Ghulsh')], ['Wait to see what happens now', 68], ['Drink the brew', 45]));
def(132, st(-1, 'foot-slogging'), ch('Two paths lead back into the forest from the knoll.', ['The one towards the sun', 231], ['The other, darker route', 312]));
def(133, to(325));
def(134, {t:'lose', n:1, q:'Give Barolo something'}, TK(), to(290));
def(135, iff(has('Sword'), fight(foe('Anemorus', 5, 10), {win:357}), 184));
def(136, ch('Make up some of the time you have lost.', ['Cut across country', 287], ['Stick to the roads', 256]));
def(137, TK(), to(276));
def(138, iff('f:torchLit', 199, 171));
def(139, TK(), fn('heal', {n:4}), ch('A commotion outside your hut.', ['Follow the villagers outside', 66], ['Stay with your hosts in the hut', 385]));
def(140, item('Sige\u2019s Pomander'), flag('wearPom'), note('Worn around your neck, Sige\u2019s pomander of rare herbs removes your need for sleep.'), to(329));
def(141, drop('Golden Fist'), ch('Crystals form on your skin, then melt.', ['Flee', 335], ['Attack', 149]));
def(142, fn('vsSt', {lt:true, y:391, n:107, q:'Roll two dice: less than your Stamina'}));
def(143, end('dead', 'Luthaur\u2019s envenomed sword.'));
def(144, flag('torchLit'), item('Jheera Torch'), to(235));
def(145, iff(has('Sige\u2019s Pomander'), 152, 29));
def(146, to(135));
def(147, flag('trollShot'), to(381));
def(148, end('dead', 'The acid does its foul work.'));
def(149, to(313));
def(150, to(310));
def(151, to(204));
def(152, ch('Nobody answers from the hut.', ['Walk under the hut', 254], ['Climb up one of the legs', 202]));
def(153, iff('f:mema', 283, 306));
def(154, to(105));
def(155, ch('A dark bundle lies on the road ahead.', ['Ignore it and continue at a gallop', 301], ['Stop to examine it', 249]));
def(156, to(355));
def(157, ch('Four Murkurons in a cramped chamber.', ['Attack immediately', 195], ['Wait for them to react', 253]));
def(158, ch('Three vials of cloudy brown liquid. Take any you wish (you may drink one at any time you could eat, while you carry it).', ['Take the potion marked \u2018Ghulsh\u2019', [item('Potion: Ghulsh'), to(158)], '!has:Potion: Ghulsh'], ['Take the potion marked \u2018Arahl\u2019', [item('Potion: Arahl'), to(158)], '!has:Potion: Arahl'], ['Take the potion marked \u2018Zazzaz\u2019', [item('Potion: Zazzaz'), to(158)], '!has:Potion: Zazzaz'], ['Finish checking the potions', 270]));
def(159, ch('Madhaerios assumes the title of Baron.', ['Leave Kallamehr', 183], ['Stay and continue your investigations', 252]));
def(160, ch('The villagers menace you with farm tools.', ['Attack the villagers', 191], ['Surrender to their wishes', 208]));
def(161, end('dead', 'Encased in crystal by Bythos.'));
def(162, to(175));
def(163, TK(), ch('The small town of Hasrah and the Temple of Fourga.', ['Ride on', 26], ['Seek hospitality at the Temple of Fourga', 4]));
def(164, ch('A huge chain rises into the clouds.', ['Climb the chain', 294], ['Investigate the creaking sound', 237]));
def(165, to(355));
def(166, fn('forest', {o:[['3', 268, 'Go down the path to the right'], ['1', 17, 'Carry straight on']]}));
def(167, luck(392, 323));
def(168, end('dead', 'Weaponless before the Crystal Warriors.'));
def(169, ch('You must explain yourself to the four nobles.', ['Accuse one of the nobles of treachery', 334], ['Explain how you came by the Sealed Locket', 320, has('Sealed Locket')]));
def(170, flag('memaClean'), TK(), to(396));
def(171, luck(217, 284));
def(172, item('Blow-pipe'), to(315));
def(173, end('dead', 'Engulfed in the Murkuron\u2019s real flames.'));
def(174, ch('You may still volunteer if you wish to change your mind.', ['Ride north for the army', 92], ['Scout to the east', 104], ['Stay behind after all', 182]));
def(175, ch('A Quagrant in the pit.', ['Use a blow-pipe which has not been used', 378, [has('Blow-pipe'), '!f:pipeUsed']], ['Use the Spitting Fly', 328, 'f:fly'], ['Fight the horror with your sword', 314], ['Flee up the rough walls of the pit', 18]));
def(176, to(307));
def(177, prov(-1), gold(-4), TK(), iff(has('Golden Fist'), 121, 109));
def(178, to(200));
def(179, end('dead', 'Stranded alone in the crystal wastes.'));
def(180, to(381));
def(181, end('dead', 'The Caveman\u2019s bone crashes on your head.'));
def(182, end('dead', 'You shared the fate which overwhelmed Kallamehr.'));
def(183, TK(), iff('f:enthy', ch('Search for Enthymesis?', ['Search for him', 5], ['Do not', 325]), 325));
def(184, end('dead', 'Slowly digested by the Anemorus.'));
def(185, to(310));
def(186, SK(227, 240, 'Roll two dice: less than your Skill', 1));
def(187, item('Eye-shaped Gems', 'Jewelled Tiara'), to(82));
def(188, fight(foe('Winged Assassin', 5, 10), {noKill:true, skMod:-2, rounds:3, after:79, win:79, note:'Three rounds. You may not score a killing blow on it, and you are weak from lack of rest: 2 less Skill.'}));
def(189, fight([foe('Ogre', 10, 12), foe('Goblin', 5, 4)], {win:166, note:'One at a time, the Ogre first.'}));
def(190, end('dead', 'The Gatherer runs you through with your own sword.'));
def(191, fight([foe('First Villager', 4, 3), foe('Second Villager', 3, 3)], {mode:'all', win:[fight(foe('Third Villager', 3, 3), {win:347})], note:'Fight the first two together; a third bars your way to your horse.'}));
def(192, st(-2, 'the fall from your horse'), to(155));
def(193, ch('The Ectovult flies off with the silver chalice.', ['Shoot the Ectovult with your crossbow', 271, has('Crossbow')], ['Otherwise', 322]));
def(194, ch('Sticky green footmarks lead out of the cupboard.', ['Search the desk in the corner', 158, '!seen:158'], ['Follow the footsteps', 206]));
def(195, fight([foe('First Kokomokoa', 6, 5), foe('Second Kokomokoa', 5, 3), foe('Third Kokomokoa', 5, 6), foe('Fourth Kokomokoa', 5, 5)], {noSwordPen:true, win:370, note:'One at a time. Without your sword you fight at \u22122 and may not score killing blows.'}));
def(196, fight(foe('Bythos', 10, 10), {noKill:true, noBuckler:true, win:291, note:'You may not strike killing blows, and Barolo\u2019s buckler gives no bonus.'}));
def(197, flag('pipeUsed'), to(352));
def(198, to(165));
def(199, unflag('torchLit'), ch('The hornets close in on you.', ['Flee back up the hillside', 386], ['Make for the river', 42], ['Make for the cave entrance', 106]));
def(200, to(375));
def(201, ch('The Crystal Warrior\u2019s hammer.', ['Use an onyx sceptre or golden fist as a club', 62, ['has:Onyx Sceptre|has:Golden Fist']], ['Grapple the warrior', 305]));
def(202, SK(337, 229, 'Roll two dice: less than your Skill', 1));
def(203, iff('f:handWound', 52, 75));
def(204, ch('Luthaur and his men leave a door open.', ['Creep down the passage the men came out of', 363], ['Slip back to your pallet', 165], ['Spend the night hidden in the stables', 137]));
def(205, end('dead', 'You defeated Bythos, but Kallamehr has lost almost all its people. You are no hero.'));
def(206, to(22));
def(207, item('Jheera Leaves'), to(133));
def(208, to(319));
def(209, iff('magic4', 393, 351));
def(210, iff('f:wearPom', 83, 242));
def(211, to(58));
def(212, ch('You are alone with the goblet of broth.', ['Drink some of the broth', 45], ['Add something to it', 131], ['Knock it over', 365]));
def(213, st(-1, 'hacking through the undergrowth'), ch('Three paths lead on from the clearing.', ['The path on the left', 123], ['The centre path', 132], ['The path on the right', 32]));
def(214, to(120));
def(215, fight([foe('First Kokomokoa', 5, 6), foe('Second Kokomokoa', 5, 5)], {noSwordPen:true, win:187, note:'Without your sword you fight at \u22122 and may not strike killing blows.'}));
def(216, ch('Barolo will teach you his last secret.', ['Learn how to throw your sword', 226], ['Get some rest', 375]));
def(217, flag('torchLit'), to(199));
def(218, flag('w_218'), fn('windows'));
def(219, ch('The stolen spirits of Kallamehr\u2019s countryfolk, behind bars.', ['Follow the creaking sound', 237], ['Otherwise', 203]));
def(220, st(-2, 'a stinging blow on your side'), iff(has('Golden Fist'), 73, 379));
def(221, st(-1, 'the boggy ground'), TK(), to(366));
def(222, ch('The corpse tumbles into the wine.', ['Examine the body', 142], ['Leave the cellar straight away', 297]));
def(223, iff('n:tb>=10', 251, [TK(), to(95)]));
def(224, end('dead', 'The guards turn on you after Ramedes falls.'));
def(225, ch('\u2018You know the penalty for failure!\u2019', ['Tell him the secret of Bythos\u2019s power', 374, 'f:secret'], ['Use the herbs from Sige\u2019s pomander you have eaten', 31, 'f:herbs'], ['Flee', 335], ['Hold up the Golden Fist', 389, has('Golden Fist')], ['Attack him with your sword', 161]));
def(226, flag('fly'), note('You know the Spitting Fly: throwing your sword as a fatal blow, only in direst need, never in the midst of battle.'), to(19));
def(227, to(10));
def(228, SK(360, 274, 'Roll two dice: less than your Skill', 1));
def(229, st(-1, 'falling from the hut'), to(372));
def(230, to(343));
def(231, ch('The trail divides into two.', ['The trail sloping down to the left', 213], ['The other, to the right', 32]));
def(232, st(-2, 'rolling into the fire'), drop('Sword'), fight(foe('First Black Elf', 7, 6), {skMod:-2, noKill:true, win:[fn('giveSword'), to(120)], note:'You have no weapon: 2 less Skill and no killing blows. If you win, you retrieve your sword.'}));
def(233, st(-1, 'the rock'), drop('Sword'), TK(), to(89));
def(234, to(140));
def(235, ch('The unsmiling general of the warped army.', ['Show the Reaver\u2019s bottle', 55, has('Fish-shaped Bottle')], ['Use the Spitting Fly', 260, 'f:fly'], ['Attack him', 65]));
def(236, end('dead', 'You abandoned your true mission; Kallamehr is doomed.'));
def(237, SK(339, 93, 'Roll two dice: less than your Skill', 1));
def(238, to(89));
def(239, st(-2, 'the priests\u2019 beating'), drop('Golden Fist'), TK(), TK(), to(7));
def(240, to(352));
def(241, fight(foe('Gatherer', 6, 6), {win:318}));
def(242, fight([foe('First Guard', 7, 8), foe('Second Guard', 6, 7)], {mode:'all', win:150, note:'You fight both together.'}));
def(243, TK(), to(395));
def(244, ch('A cupboard daubed with a rune.', ['Open the cupboard with your sword ready to strike', 76], ['Open it normally', 37]));
def(245, ch('A cowled figure collects the golden powder.', ['Spring to attack him', 154], ['Creep round the rim to surprise him as he leaves', 40], ['Follow him as he leaves', 112]));
def(246, to(216));
def(247, end('dead', 'Caught between the bars, you curse your greed.'));
def(248, to(133));
def(249, ch('The body of Sophia of Blacksand.', ['Continue with your mission to the northern army', 301], ['Take on Sophia\u2019s mission and scout to the east', [TK(), to(329)]], ['Return to Kallamehr to report', [TK(), to(394)]]));
def(250, iff('f:handWound', 400, 119));
def(251, to(113));
def(252, end('dead', 'You meet a bizarre and untimely end in the streets of Kallamehr.'));
def(253, ch('\u2018Ylech\u2019nya Pipphen!\u2019 says a voice in your head.', ['Attack the Murkuron', 173], ['Run to the door', 48]));
def(254, to(372));
def(255, to(302));
def(256, ch('A black-swathed figure flees from a wrecked cart.', ['Give chase', 296], ['Examine the ox and cart', 13]));
def(257, to(105));
def(258, fn('lkUp'), ret);
def(259, to(10));
def(260, end('dead', '\u2018You are not the only one who knows that trick.\u2019'));
def(261, to(7));
def(262, to(111));
def(263, to(383));
def(264, item('Scrap of Paper'), to(234));
def(265, st(-1, 'the biting ants'), to(58));
def(266, ch('Bythos punches you as you grab the chain.', ['Let go of the chain and attack Bythos', 196], ['Blow on him', 380]));
def(267, TK(), ch('A black shadow rises from a window of the keep.', ['Investigate the keep', 342], ['Return to your pallet', 165]));
def(268, ch('An ant-covered hand scrabbles from a mound.', ['Rush to the man\u2019s aid', 300], ['Do not take the risk', 211]));
def(269, fight(foe('Troll', 9, 7), {win:207}));
def(270, iff(has('Blow-pipe'), 2, ch('What next?', ['Examine the puppets and cupboard closely', 244, '!seen:244'], ['Leave the building and make your way out of the settlement', 22])));
def(271, to(322));
def(272, to(165));
def(273, TK(), to(366));
def(274, end('dead', 'The crystal javelin crystallizes your body.'));
def(275, iff('f:broth', 280, ch('Bythos advances.', ['Hold up the Golden Fist', 141, has('Golden Fist')], ['Attack Bythos with your sword', 78])));
def(276, to(344));
def(277, ch('The iron bars extend beneath the surface.', ['Swim back to the bank and investigate the tunnel', 24], ['Try to swim under the grille', 127]));
def(278, st(-2, 'a sleepless night'), TK(), ch('A black-cloaked figure hovers outside the window.', ['Rush over to attack it with your fists', 188], ['Grab your sword', 361]));
def(279, st(-2, 'the flat of the Sword of Office'), fight(foe('Sige the Silent', 7, 5), {win:384}));
def(280, ch('Bythos leaps through a hole in the wall.', ['Leap through the hole after him', 299], ['Leave the chamber by the door you came in by', 354]));
def(281, to(139));
def(282, iff('f:trollShot', 269, 122));
def(283, iff('f:memaClean', 16, 69));
def(284, drop('Tinder-box'), to(113));
def(285, ret);
def(286, flag('secret'), to(237));
def(287, TK(), TK(), to(7));
def(288, to(174));
def(289, ch('Somewhere to spend the rest of the night.', ['Hide in the stables', 137], ['Go back to your pallet in the servants\u2019 quarters', 165]));
def(290, TK(), to(67));
def(291, end('dead', 'The people of Kallamehr float in the void for ever. You have failed Kallamehr.'));
def(292, SK(246, 178, 'Roll two dice: less than your Skill', 1));
def(293, TK(), to(276));
def(294, {t:'dice', d:'1d6', k:'ch', q:'Roll one die: 1 to 4 and you lose your grip'}, fn('chain294'));
def(295, flag('herbNames'), note('Note the names of the herbs in order: Paa, Maet, Teth.'), to(307));
def(296, ch('A loud buzzing ahead.', ['Sprint towards the noise', 373], ['Move forward cautiously', 281]));
def(297, to(128));
def(298, ch('You may take the guard\u2019s crossbow.', ['Take the crossbow', [item('Crossbow'), to(71)]], ['Leave it', 71]));
def(299, fight(foe('Bythos', 10, 10), {noKill:true, noBuckler:true, win:108, note:'You may not use your sword, so no killing blows, and Barolo\u2019s buckler gives no bonus.'}));
def(300, st(-1, 'biting ants'), fight(foe('Ant Symbiote', 6, 10), {onRound:'ants', win:265, note:'Once the Symbiote has won three Attack Rounds, you lose 1 more Stamina every round.'}));
def(301, to(182));
def(302, to(238));
def(303, fight(foe('Jailer', 5, 5), {onWound:'jailerFire', onRound:'burning', win:289, note:'Each time the jailer wins a round, roll one die: on 4 to 6 your clothes catch alight and you lose 1 extra Stamina every round until he is dead.'}));
def(304, ch('A presence above you.', ['Look up', 148], ['Let go immediately', 97]));
def(305, SK(62, 398, 'Roll two dice: less than your Skill', 1));
def(306, to(113));
def(307, to(282));
def(308, TK(), iff(has('Golden Fist'), 121, 261));
def(309, flag('enthy'), item('Silver Whistle'), ch('\u2018The beast returns!\u2019', ['Flee down the passage you came along', 230], ['Wait to face the horror', 115]));
def(310, to(267));
def(311, gold(17), item('Golden Fist'), to(163));
def(312, st(-1, 'the exhausting heat'), ch('A fork in the forest.', ['The right-hand path', 231], ['The left-hand path', 213]));
def(313, end('dead', '\u2018So you are Allansia\u2019s finest?\u2019'));
def(314, fight(foe('Quagrant', 8, 14), {onRound:'quag', win:64, note:'Once it wins an Attack Round it sucks you into its mouth: from then on you lose 2 Stamina every round, even when you win the round.'}));
def(315, flag('mema'), flag('enthy'), ch('Mema, apprentice of the enchanter Enthymesis.', ['Search the wizard\u2019s desk', 333, '!seen:333'], ['Leave the house with Mema', 2]));
def(316, to(263));
def(317, fn('heal', {n:2}), to(19));
def(318, to(27));
def(319, to(86));
def(320, drop('Sealed Locket'), to(183));
def(321, ch('The trail divides into two.', ['The trail sloping down to the left', 12], ['The other, to the right', 21]));
def(322, ch('Several noises in the mist.', ['Moaning', 164], ['Creaking', 237], ['Whispering', 203]));
def(323, end('dead', 'The bedclothes ignite around you.'));
def(324, fight(foe('Slave Master', 10, 15), {win:302}));
def(325, TK(), ch('A palanquin beneath a pulsing black cloud.', ['Follow the army at a distance', 70], ['Ride down to the palanquin', 368], ['Prepare the Jheera leaves now', 11, has('Jheera Leaves')]));
def(326, end('dead', 'You have run out of time: Kallamehr has fallen.'));
def(327, to(130));
def(328, fight(foe('Quagrant', 8, 12), {onRound:'quag', win:64, note:'You reach out at once and retrieve your embedded sword, so you fight without the \u22122. Once it wins a round you lose 2 Stamina every round, even when you win.'}));
def(329, TK(), iff(has('Sige\u2019s Pomander'), 63, 367));
def(330, ch('The Crystal Warriors pound the relics into glowing powder.', ['Hurry down to the middle of the bowl', 228], ['Stay hidden', 245]));
def(331, lk(2, 'the riddle'), TK(), to(7));
def(332, st(-1, 'exhaustion'), to(24));
def(333, ch('A parchment stained green.', ['Examine the puppets and cupboard', 244, '!seen:244'], ['Continue rummaging on the desk', 158]));
def(334, ch('Which noble do you ask to kiss Carolina?', ['Dunyazad of Ikhtiyan', 47], ['Madhaerios, Carolina\u2019s cousin', 74], ['Sige the Silent', 279], ['Asiah Albudur, the judge', 156]));
def(335, to(313));
def(336, end('dead', 'Your spirit is trapped behind the bars of the Abyss.'));
def(337, to(372));
def(338, to(26));
def(339, to(135));
def(340, flag('w_340'), fn('windows'));
def(341, to(375));
def(342, SK(71, 371, 'Roll two dice: less than your Skill', 1));
def(343, end('dead', 'Jaws spring at you from nowhere.'));
def(344, ch('Luthaur betrays no sign of recognition.', ['Mount the platform and demand that the nobles hear your case', 43], ['Hold up the Sealed Locket', 110, has('Sealed Locket')], ['Slip away into the crowd and watch the rest of the ceremony', 159]));
def(345, item('Jheera Leaves'), fight(foe('Troll', 7, 9), {flee:{to:248, after:1}, win:60, note:'You may escape after one Attack Round.'}));
def(346, ch('The Crystal Warriors pound the treasures.', ['Hurry down into the bowl once more', 228], ['Wait to see what happens', 245]));
def(347, TK(), to(7));
def(348, to(163));
def(349, ch('A trapdoor behind the counter of Strangecan\u2019s Wine Emporium.', ['Try to open the trapdoor', 59], ['Leave the shop and look in the other buildings', 128]));
def(350, ch('\u2018My companion is hungry.\u2019', ['Try to escape from the forest', 123], ['Obey the woman and hunt for food', 395]));
def(351, st(-1, 'something slamming into your back'), to(322));
def(352, end('dead', 'You have failed Ramedes. You have failed Kallamehr.'));
def(353, to(136));
def(354, ch('Bythos has tugged a chain free from a hoop.', ['Attack him', 196], ['Grab the chain before it floats away', 266]));
def(355, end('dead', 'Locked in a cell: Kallamehr is doomed.'));
def(356, item('Foxgloves'), fn('forest', {o:[['2', 388, 'Proceed along the right-hand path'], ['3', 268, 'Take the left-hand path']]}));
def(357, to(3));
def(358, iff('f:mema', 35, 125));
def(359, to(293));
def(360, ch('The cowled figure reaches for another piece of crystal.', ['Use the Spitting Fly', 190, 'f:fly'], ['Charge him before he looses another missile', 257]));
def(361, ch('The flying apparition has gone; the floor is hot.', ['Run for the door', 61], ['Climb out of the window', 304], ['Look for another way out', 323]));
def(362, ch('A fierce wall of fire.', ['Go back to the river and investigate the bars', 277], ['Dive through the flames', 157]));
def(363, ch('A man hangs from the grille above a huge shape.', ['Shoot the creature below with your crossbow', 51, has('Crossbow')], ['Leave the chamber', 126], ['Rush to open the trapdoor', 162]));
def(364, SK(338, 220, 'Roll two dice: less than your Skill', 1));
def(365, flag('goblet'), ch('Thunderous footsteps approach.', ['Wait for him to arrive', 68], ['Flee through the door you entered by', 335]));
def(366, lk(1, 'finding the clearing'), TK(), ch('A mud hut on four spindly legs.', ['Walk under the hut', 254], ['Try to climb its legs', 202], ['Wait to see what happens', 145]));
def(367, luck(46, 232));
def(368, iff('f:torchLit', 138, iff(has('Jheera Torch'), 138, 113)));
def(369, TK(), TK(), ret);
def(370, to(82));
def(371, ch('A guardsman levels his crossbow at you.', ['Rush him', 117], ['Talk your way out of this', 198], ['Use the Spitting Fly', 298, 'f:fly']));
def(372, ch('\u2018Can you speak my name?\u2019', ['\u2018Enthymesis\u2019', 50], ['\u2018Aletheia\u2019', 80], ['\u2018Albudur\u2019', 101], ['\u2018I cannot\u2019', 350]));
def(373, luck(38, 100));
def(374, end('dead', '\u2018You may have killed me once, but I will have the last laugh.\u2019'));
def(375, iff(has('Sige\u2019s Pomander'), ch('A flea-ridden bunk.', ['Wear Sige\u2019s pomander', [flag('wearPom'), to(33)]], ['Do not', 317]), 317));
def(376, drop('Sealed Locket'), to(334));
def(377, ch('A roaring sound ahead.', ['Swim back to the barred arch', 332], ['Carry on', 215]));
def(378, flag('pipeUsed'), fight(foe('Quagrant', 6, 8), {onRound:'quag', win:64, note:'Once it wins a round you lose 2 Stamina every round, even when you win.'}));
def(379, to(353));
def(380, to(108));
def(381, fn('forest', {o:[['3', 268, 'Follow the path (it takes you to 268)'], ['2', 388, 'Follow the path (it takes you to 388)']]}));
def(382, unflag('wearPom'), TK(), to(28));
def(383, ch('Magical treasures float down in the mist.', ['Use Sige\u2019s pomander as you know how', 8, [has('Sige\u2019s Pomander'), 'f:herbNames']], ['Examine the items', 87], ['Find your way through the mist', 116]));
def(384, flag('handWound'), note('Your left hand now bears a wound that changes colour.'), to(183));
def(385, to(319));
def(386, end('dead', 'The hornets swarm over you.'));
def(387, fn('bribe2'));
def(388, to(189));
def(389, end('dead', 'Encased in crystal, an ornament for the Master of the Abyss.'));
def(390, ch('Priests with short staves encircle you.', ['Draw your sword and fight your way out', 41], ['Leap over the priests\u2019 arms and escape', 364], ['Surrender to them', 56]));
def(391, to(128));
def(392, {t:'stD', d:'1d6', why:'the fall from the roof'}, to(111));
def(393, to(36));
def(394, TK(), to(140));
def(395, luck(176, 243));
def(396, TK(), to(95));
def(397, flag('w_397'), fn('windows'));
def(398, end('dead', 'The five remaining Crystal Warriors crush you.'));
def(399, end('dead', 'Half a dozen guards cut you down.'));
def(400, end('win', 'Kallamehr is freed from Bythos\u2019s grip and Sige\u2019s scheming; you rule the Abyss with Caduceus for company.'));
const PG0 = 12, PGN = 124;
const PG = [0,  14,  15,  15,  16,  16,  17,  17,  17,  17,  17,  18,  18,  18,  19,  19,  19,  19,  19,  19,  20,  20,  20,  20,  20,  20,  21,  22,  22,  22,  22,  22,  23,  23,  23,  23,  23,  24,  24,  24,  25,  25,  25,  25,  25,  26,  26,  26,  26,  26,  27,  27,  27,  28,  28,  28,  28,  29,  29,  30,  30,  30,  30,  30,  31,  31,  31,  31,  32,  32,  32,  33,  33,  33,  33,  34,  34,  34,  34,  34,  34,  35,  35,  35,  35,  35,  36,  36,  37,  37,  37,  37,  37,  38,  38,  39,  39,  40,  40,  40,  40,  41,  41,  41,  41,  42,  42,  42,  42,  43,  43,  44,  44,  44,  44,  45,  45,  46,  46,  46,  46,  47,  47,  47,  47,  48,  48,  48,  49,  49,  50,  50,  50,  50,  50,  51,  51,  51,  51,  51,  51,  52,  52,  52,  53,  53,  53,  53,  53,  53,  53,  54,  54,  54,  54,  54,  54,  55,  55,  56,  56,  56,  56,  57,  57,  57,  58,  58,  58,  58,  59,  59,  59,  59,  59,  60,  60,  61,  61,  61,  61,  61,  61,  62,  62,  62,  62,  62,  62,  63,  64,  64,  64,  64,  65,  65,  65,  65,  65,  66,  66,  66,  66,  67,  67,  67,  67,  68,  68,  68,  68,  68,  68,  69,  69,  69,  70,  71,  71,  71,  71,  71,  72,  72,  72,  73,  73,  73,  73,  73,  74,  74,  74,  74,  74,  75,  76,  76,  76,  76,  76,  77,  77,  77,  77,  77,  78,  78,  78,  78,  79,  79,  79,  80,  80,  80,  81,  81,  81,  81,  82,  82,  82,  82,  83,  83,  83,  83,  84,  84,  84,  85,  85,  85,  85,  85,  85,  85,  86,  86,  87,  87,  87,  88,  88,  88,  88,  88,  89,  89,  90,  90,  90,  90,  90,  91,  91,  91,  92,  92,  92,  93,  93,  94,  94,  94,  94,  95,  95,  95,  96,  97,  97,  97,  97,  97,  98,  98,  98,  98,  98,  99,  99,  99,  99,  100,  100,  100,  100,  100,  101,  101,  102,  102,  102,  102,  103,  103,  104,  104,  104,  105,  105,  105,  106,  107,  107,  107,  108,  108,  108,  108,  108,  109,  109,  109,  109,  110,  110,  110,  110,  111,  111,  111,  111,  111,  111,  112,  112,  112,  112,  112,  113,  114,  114,  114,  114,  114,  115,  115,  115,  116,  116,  116,  117,  118,  118,  118,  118,  120,  120,  120,  120,  121,  121,  121,  121,  122,  122,  123,  123];
const PE = [0,  15,  15,  16,  16,  17,  17,  17,  17,  17,  18,  18,  18,  19,  19,  19,  19,  19,  19,  20,  20,  20,  20,  20,  20,  21,  21,  22,  22,  22,  22,  23,  23,  23,  23,  23,  24,  24,  24,  25,  25,  25,  25,  25,  25,  26,  26,  26,  26,  27,  27,  27,  27,  28,  28,  28,  29,  29,  30,  30,  30,  30,  30,  31,  31,  31,  31,  32,  32,  32,  33,  33,  33,  33,  34,  34,  34,  34,  34,  34,  35,  35,  35,  35,  35,  36,  36,  36,  37,  37,  37,  37,  38,  38,  39,  39,  40,  40,  40,  40,  40,  41,  41,  41,  42,  42,  42,  42,  43,  43,  43,  44,  44,  44,  45,  45,  45,  46,  46,  46,  47,  47,  47,  47,  48,  48,  48,  49,  49,  50,  50,  50,  50,  50,  51,  51,  51,  51,  51,  51,  52,  52,  52,  52,  53,  53,  53,  53,  53,  53,  54,  54,  54,  54,  54,  54,  55,  55,  56,  56,  56,  56,  57,  57,  57,  57,  58,  58,  58,  58,  59,  59,  59,  59,  60,  60,  61,  61,  61,  61,  61,  61,  62,  62,  62,  62,  62,  62,  63,  63,  64,  64,  64,  65,  65,  65,  65,  65,  66,  66,  66,  66,  67,  67,  67,  67,  68,  68,  68,  68,  68,  68,  69,  69,  69,  70,  70,  71,  71,  71,  71,  72,  72,  72,  72,  73,  73,  73,  73,  74,  74,  74,  74,  74,  75,  75,  76,  76,  76,  76,  76,  77,  77,  77,  77,  77,  78,  78,  78,  79,  79,  79,  80,  80,  80,  81,  81,  81,  81,  82,  82,  82,  82,  83,  83,  83,  83,  84,  84,  84,  84,  85,  85,  85,  85,  85,  85,  86,  86,  87,  87,  87,  88,  88,  88,  88,  88,  89,  89,  90,  90,  90,  90,  90,  90,  91,  91,  92,  92,  92,  93,  93,  94,  94,  94,  94,  95,  95,  95,  96,  96,  97,  97,  97,  97,  98,  98,  98,  98,  98,  99,  99,  99,  99,  99,  100,  100,  100,  100,  101,  101,  101,  102,  102,  102,  103,  103,  103,  104,  104,  105,  105,  105,  106,  107,  107,  107,  107,  108,  108,  108,  108,  109,  109,  109,  109,  110,  110,  110,  110,  110,  111,  111,  111,  111,  111,  112,  112,  112,  112,  112,  113,  113,  114,  114,  114,  114,  115,  115,  115,  115,  116,  116,  117,  118,  118,  118,  118,  120,  120,  120,  120,  121,  121,  121,  121,  122,  122,  122,  123,  123];
const RULINGS = [
  ['Time boxes', 'The guide ticks the Time Sheet for you (21 boxes). When you tick box 19, a Hornet Assassin attacks (57) and you then go back to where you were; when you tick box 21 you have run out of time (326).'],
  ['Killing blows', 'A double 6 on your own dice in a fight, while you use your sword, kills your opponent at once. The guide checks every round, except where the book says you may not score killing blows.'],
  ['Without your sword', 'Where the book says that without your sword you fight at \u22122 and may not score killing blows, the guide applies both while you do not carry the Sword.'],
  ['Barolo\u2019s buckler (19)', 'It adds 1 to your Skill in a fight while you use your sword; it gives nothing against Bythos (196, 299).'],
  ['The numbers on your Adventure Sheet', 'In the shifting forest the guide writes down the digits for you. Once there are three, it turns to the section they make; it only offers the paths whose number you have not yet written.'],
  ['The potions (158)', 'While you carry a potion, any choice outside a fight offers to drink it; the guide turns to its section and brings you back.'],
  ['The tinder-box', 'The book has you strike sparks from a tinder-box (34, 171, 217, 284) without listing it in your starting kit, so the guide gives you one at the start.'],
  ['Bribes (30, 49, 387)', 'You type how many Gold Pieces you give; they are crossed off your sheet.'],
  ['The colour-changing wound', 'The wound in 203 and 250 is the one your left hand takes at 384.'],
  ['The Quagrant and the Ant Symbiote', 'Once the Quagrant has won a round you lose 2 extra Stamina in every later round, win or lose; once the Ant Symbiote has won three rounds you lose 1 extra in every later round.']
];
const MAGIC = ['Eye-shaped Gems', 'Jewelled Tiara', 'Gem-encrusted Breastplate', 'Feathered Boots', 'Golden Fist', 'Pearl-inlaid Skull', 'Onyx Sceptre', 'Crystal Globe'];
const POT = [['Ghulsh', 258], ['Arahl', 285], ['Zazzaz', 369]];
const fnx = {
  tick(c, s, h){ const F = F0(c); F.tb = num(F.tb) + 1; h.say(c, `You tick off a time box: ${F.tb} of 21.`);
    if(F.tb === 21) return [to(326)]; if(F.tb === 19) return [note('Box 19 is marked 57: note where you are.'), callTo(57)]; return []; },
  heal(c, s, h){ const b = num(c.st); c.st = Math.min(num(c.stI), b + num(s.n)); h.say(c, `+${num(c.st) - b} Stamina.`); return []; },
  lkUp(c, s, h){ c.lkI = num(c.lkI) + 1; c.lk = c.lkI; h.say(c, `The Luck Potion: Luck ${c.lk}, Initial Luck +1.`); return []; },
  giveSword(c, s, h){ if(!hasI(c, 'Sword')) c.inv = inv(c).concat(['Sword']); return []; },
  herbCode(c, s, h){ return [note('Key: P=0, A=1, T=2, E=1, U=2, H=0, M=3, Q=4. Add up the numbers in each herb\u2019s name; taken in order the totals give a three-figure section.'), ch('Work out the number from the herbs, or flee.', ['Turn to the number you worked out', [{t:'num', k:'hc', q:'Type the three-figure number', min:1, max:400, goto:true}]], ['Flee', 335])]; },
  windows(c, s, h){ const F = F0(c), W = [['w_397', 397, 'The far left wall'], ['w_94', 94, 'The left centre wall'], ['w_218', 218, 'The right centre wall'], ['w_340', 340, 'The far right wall']];
    const n = W.filter(w => F[w[0]]).length; if(n >= 3) return [note('This is the third window you have looked in.'), to(25)];
    return [ch('Back on the roof of the keep.', ['Return to your quarters', 151], ...W.filter(w => !F[w[0]]).map(w => [w[2], w[1]]))]; },
  forest(c, s, h){ const F = F0(c), N = String(F.nums || ''); if(N.length >= 3){ h.say(c, `The numbers on your sheet: ${N}.`); return [to(N)]; }
    const o = s.o.filter(x => !N.includes(x[0])).map(x => [x[2], [fn('addNum', {d:x[0]}), to(x[1])]]);
    return [ch(N ? `The numbers on your sheet so far: ${N}.` : 'Which path?', ...o, ...(s.x || []))]; },
  addNum(c, s, h){ const F = F0(c); F.nums = String(F.nums || '') + s.d; h.say(c, `You write down ${s.d}: ${F.nums}.`); return []; },
  bribe(c, s, h){ return [{t:'num', k:'brN', q:'How many Gold Pieces do you give them?', min:1, max:Math.max(1, num(c.gold)), simAns:Math.min(6, Math.max(1, num(c.gold)))}]; },
  bribeB(c, s, h){ const F = F0(c), n = Math.min(num(F.brN), num(c.gold)); F.brN = n; c.gold = num(c.gold) - n; h.say(c, `You hand over ${n} Gold Pieces.`); return []; },
  bribe2(c, s, h){ return num(F0(c).brN) >= 6 ? [to(185)] : [to(30)]; },
  chainLose(c, s, h){ const n = num(F0(c).ch); c.st = num(c.st) - n; h.say(c, `You fall: \u2212${n} Stamina.`); return num(c.st) <= 0 ? [end('dead', 'You fall from the chain to the hard crystal.')] : []; },
  chain294(c, s, h){ return num(F0(c).ch) <= 4 ? [to(124)] : [to(219)]; },
  chain2(c, s, h){ if(num(F0(c).ch) === 6) return [to(219)]; return [fn('chainLose'), to('124c')]; },
  vsSt(c, s, h){ return [{t:'dice', d:'2d6', k:'vs', q:s.q}, fn('vsSt2', s)]; },
  vsSt2(c, s, h){ const v = num(F0(c).vs); return (s.lt ? v < num(c.st) : v <= num(c.st)) ? [to(s.y)] : [to(s.n)]; },
  /* fight hooks */
  quag(c, st, f, h){ if(f.lost > 0){ if(f._q){ h.chg(c, 'st', -2, {why:'the Quagrant sucking at you'}); h.say(c, 'The Quagrant sucks at your flesh: \u22122 Stamina.'); } f._q = 1; } },
  ants(c, st, f, h){ if(f.lost >= 3){ if(f._a){ h.chg(c, 'st', -1, {why:'the ants'}); h.say(c, 'The ants bite: \u22121 Stamina.'); } f._a = 1; } },
  burning(c, st, f, h){ if(f._fireOn){ h.chg(c, 'st', -1, {why:'your burning clothes'}); h.say(c, 'Your clothes burn: \u22121 Stamina.'); } if(f._fire) f._fireOn = 1; },
  jailerFire(c, st, f, r, h){ if(f._fire) return; if(!r) return {label:'The jailer\u2019s torch: roll one die, 4 to 6 and your clothes catch alight', n:1}; if(r === 'skip') return; if(r[0] >= 4){ f._fire = 1; h.say(c, 'Your clothing catches alight!'); } }
};
const KILL = (c, st, f, h) => { const y = f.yd || []; if(st.noKill || !hasI(c, 'Sword')) return; if(y.length === 2 && y[0] === 6 && y[1] === 6){ const x = f.foes.find(z => z.st > 0); if(x){ f.foes.forEach(z => { z.st = 0; }); h.say(c, 'A double 6: a killing blow! The battle ends at once.'); } } };
const HOOKS = {kill_none:(c, st, f, h) => { KILL(c, st, f, h); }};
(function wrap(x){ if(Array.isArray(x)) return x.forEach(wrap); if(!x || typeof x !== 'object') return; if(x.t === 'fight'){ const base = x.onRound; const name = 'kill_' + (base || 'none'); if(!HOOKS[name]) HOOKS[name] = (c, st, f, h) => { KILL(c, st, f, h); if(base){ const r = fnx[base](c, st, f, h); if(Array.isArray(r)) return r; } }; x.onRound = name; } for(const k in x) if(k !== 't') wrap(x[k]); })(Object.values(S).map(v => v.s));
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), note('You have your sword of Fangthane steel, battered leather armor, 5 Gold Pieces, a tinder-box and a backpack with Provisions for five meals. There is no potion.'), gold(5), to(1));
const book0 = {id:'ff:32', sys:'ff', title:'Slaves of the Abyss', series:'Fighting Fantasy', start:'start', S, fn:Object.assign(fnx, HOOKS), fnDice:{}, rulings:[], eatAny:4, potion:false, prov0:5,
  kit:['Sword', 'Leather Armor', 'Backpack', 'Tinder-box'], weapon:c => hasI(c, 'Sword') ? 'Sword' : 'No Sword',
  kitText:'Your sword of Fangthane steel, battered leather armor, 5 Gold Pieces, a backpack and Provisions for five meals. No potion.',
  startLine:'Kallamehr lies undefended while its army is away, and a silent horde comes from the east. Time is against you.',
  anyOpts(c){ if(c.g && c.g.fight) return []; return POT.filter(p => hasI(c, 'Potion: ' + p[0])).map(p => [`Drink the potion marked \u2018${p[0]}\u2019`, [drop('Potion: ' + p[0]), flag(p[0].toLowerCase()), callTo(p[1])]]); },
  test(c, t){ if(t === 'magic4') return MAGIC.filter(m => hasI(c, m)).length >= 4; },
  fightAdj(c, st, kind, x, v, f){
    if(kind === 'sk'){ let k = v; if(!hasI(c, 'Sword') && st && st.noSwordPen) k -= 2; if(hasI(c, 'Buckler') && hasI(c, 'Sword') && !(st && st.noBuckler)) k += 1; return k; }
    return v; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['Time boxes', `${num(F.tb)} of 21 ticked`]];
    if(F.nums) r.push(['Numbers on your sheet', String(F.nums)]);
    const k = [F.fly && 'the Spitting Fly', F.herbNames && 'the names of the herbs (Paa, Maet, Teth)', F.secret && 'the secret of Bythos\u2019s power', F.enthy && 'the name of Enthymesis'].filter(Boolean);
    if(k.length) r.push(['You know', k.join(', ')]);
    if(F.mema) r.push(['Mema', F.memaClean ? 'with you, washed clean' : 'with you']);
    return r; }
};
window.BOOKS.ff32 = book0;
})();
