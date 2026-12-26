/* Jonathan Green, Curse of the Mummy (Fighting Fantasy 59, Puffin, 1995; Wizard Books, 2007). Sections 1 to 400.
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
def(1, ch('Three cultists of the golden cobra close in on you and Jerran.', ['Draw your sword and run at the cultists’ leader', 185], ['Draw your sword and stand your ground', 68], ['Try to escape', 259]));
def(2, end('dead', 'The roof of the inner sanctum gives way and you are crushed under the rubble.'));
def(3, K('jar3'), ch('Leave the Scitalis’s room.', ['Head along the adjoining passage you passed earlier, if you have not already done so', 370, '!v370'], ['Retrace your steps past the Decayer’s room and follow the new branch', 63]));
def(4, K('lkA', {add:2, q:'Test your Luck, adding 2 to the roll', y:[], n:[prov(-99), note('Your provisions have all been ruined by the river.')]}), ch('An intersection in the flooded passageways.', ['Go to the left', 48], ['Go to the right', 195], ['Go straight on', 124]));
def(5, ch('The half-buried temple lies below, with a sparkling oasis in front of it.', ['Make for the oasis', 164], ['Make for the ruins', 346]));
def(6, flag('khunam'), note('The Wisdom of Khunam: if you are ever spoken to in Djaratian, add 30 to the paragraph you are reading and turn to the new paragraph. The guide offers it where it applies.'), lk(1, 'the Wisdom of Khunam'), to(374));
def(7, ch('Nemset moves White Two two squares forward; Black One is free to move.', ['Move Black One', 80], ['Move Black Two again', 243]));
def(8, ch('The track divides.', ['Continue north-eastwards, towards the temple', 146], ['Take the right-hand fork, towards Spirit Rock', 79]));
def(9, to(202));
def(10, fight(foe('Fernandez', 7, 7), {downAt:3, win:253}));
def(11, ch('A narrow, steep-sided gorge.', ['You have Cranno’s Warning written down', 310, 'f:cranno'], ['You do not', 298, '!f:cranno']));
def(12, ch('A shaft rises into the ceiling; the tunnel goes on.', ['Climb up into the shaft', 352], ['Carry on along the tunnel', 299]));
def(13, ch('The vast Necropolis lies before you.', ['Explore the low stone buildings', 56], ['Investigate the ruined village', 197], ['Make straight for the Temple of Sithera', 92]));
def(14, ch('A golden crocodile-headed statue rests in a niche, unguarded.', ['Take the statue', 255], ['Leave the shrine undisturbed and return to the tunnel', 284]));
def(15, K('shop15'));
def(16, ch('An intersection in the flooded tunnels.', ['Go straight on', 217], ['Turn left', 124], ['Turn right', 234]));
def(17, st(-2, 'the fall'), ch('You are at the foot of Spirit Rock.', ['Attempt the ascent again', 391], ['Abandon your search for the Shaman and set off for the temple', 178]));
def(18, K('fire18'));
def(19, ch('The scarab slides into the wall.', ['Press the snake next', 157], ['Press the vulture', 230]));
def(20, ch('The cultist forms the wasps into a giant swarm.', ['Defend yourself with your sword', 222], ['Use an alternative weapon', 108]));
def(21, fight(foe('Trapper', 8, 7), {fightStart:'trap21', win:125}));
def(22, ch('An asps’ nest lies between you and the box.', ['Clear a path with fire (a skin of oil or a torch)', [K('burnClear'), to(186)], 'fireClear'], ['Make a run for it through the nest', 99]));
def(23, ch('The skeletal guards rise and advance on the archway.', ['Run through the other exit', 371], ['Fight your way through this archway', [fight([foe('First Skeletal Guard', 8, 6), foe('Second Skeletal Guard', 7, 6)], {win:229})]]));
def(24, ch('The sound of a struggle comes from the west.', ['Investigate', 372], ['Ignore the disturbance', 226]));
def(25, K('fire25'));
def(26, fight([foe('First Xoroa', 10, 11), foe('Second Xoroa', 10, 10), foe('Third Xoroa', 11, 9), foe('Fourth Xoroa', 10, 11)], {mode:'all', win:331}));
def(27, flag('fangs'), note('The Fangs of Sithera: if you ever find yourself in them, halve the number of the paragraph you are reading and turn to the new number. The guide offers it where it applies.'), to(286));
def(28, ch('The Black Lion is dead, but the cultist has got away.', ['Try to head him off on the way to the tomb', 242], ['Give up the chase and visit the markets', 112]));
def(29, K('ans29'));
def(30, ch('A passage leads left and right.', ['Go to the left', 87], ['Go to the right', 254]));
def(31, st(-2, 'the numbing cold of the night'), to(5));
def(32, end('dead', 'The coils of an enormous golden cobra crush you, and then it strikes.'));
def(33, to(204));
def(34, fight(foe('Great Serpent', 8, 11), {fightStart:'serp34', loseRow:2, loseRowTo:193, win:88}));
def(35, to(216));
def(36, K('jar36'), ch('The sphere still pulses with faint light.', ['Pick it up', 159], ['Leave the chamber', 9]));
def(37, to(250));
def(38, flag('oset'), note('Add 1 to Akharis’s Skill and 3 to his Stamina when you fight him: the guide does it.'), to(215));
def(39, R6([[1, 1, 263], [2, 2, 357], [3, 3, 263], [4, 4, 357], [5, 5, 263], [6, 6, 357]], 'The Xoroa Warrior slings a stone: roll one die (odd or even)'));
def(40, ch('A cultist is lifting something out of a hole.', ['Rush in and attack', 212], ['Wait and watch', 116], ['Return along the passage and go the other way', 9]));
def(41, item('Alabaster Scarab'), flag('luckyCharm'), note('Whenever you Test your Luck you may take 1 from the roll: the guide does it.'), to(15));
def(42, end('dead', 'You are buried alive under the sand in Akharis’s burial chamber.'));
def(43, ch('The cultist you chased stands before the bull-headed statue.', ['Enter and attack him at once', 191], ['Wait to find out what he is doing', 340]));
def(44, ch('A gold ring shaped like a coiled cobra is on the skeleton’s finger.', ['Take the Cobra Ring', [item('Cobra Ring')]], ['Leave it', []]), K('d6gold', {q:'Gold Pieces among the carcasses: roll one die'}), to(337));
def(45, flag('cracca'), note('The inscription warns of the wrath of Cracca, the crocodile-headed Lord of Rivers.'), to(226));
def(46, ch('Akharis is truly dead. An alcove holds the cult’s magical artefacts.', ['Flee the temple at once', 2], ['See if the artefacts can help you get out', 232]));
def(47, ch('Lopar tells you of the Cult of the Cobra.', ['Ask him about items you have', 194], ['Lie down beside the fire and sleep', 76]));
def(48, K('croc48'));
def(49, K('eggs49'));
def(50, fight([foe('Caarth Warrior', 10, 10), foe('Caarth Sorcerer', 9, 8)], {fightStart:'caarth50', win:[K('caarth50w')]}));
def(51, luck(138, 176, 'Charge the undead horde: Test your Luck'));
def(52, ch('The Cyclops is dead.', ['Fernandez attacked you when you last met', 261, 'f:fernAtt'], ['He did not', 96, '!f:fernAtt']));
def(53, ch('Black One is trapped by White One and White Two. Your move.', ['Move Black Two', 7], ['Move Black Three', 156], ['Move Black Four', 205], ['Move Black Five', 184]));
def(54, ch('A junction.', ['Go through the other door, if you have not been there already', 393, '!v393'], ['Go along the new passage', 239]));
def(55, st(-2, 'the cultist’s hands round your throat'), fight(foe('Cultist', 7, 7), {grip:1, onRound:'gripR', win:214}));
def(56, ch('Two jars in the embalming chamber: one sweet-smelling, one a reeking syrup.', ['Drink some of the sweet-smelling liquid', 82], ['Drink some of the reeking syrup', 173], ['Rub some of the syrup on your skin', 219], ['Leave the embalming chambers', 147]));
def(57, st(-2, 'the falling rocks'), to(89));
def(58, SK(358, 313, 'Search the depths of the crystal orb: Test your Skill, adding 1', 1));
def(59, end('dead', 'The Death Spider’s venom paralyses you, and the Demon drags you to the Realms of the Damned.'));
def(60, ch('The priestess’s crimson gaze drains your strength.', ['You have an Eye-shaped Amulet', 151, 'has:Eye-shaped Amulet'], ['You do not', 344, '!has:Eye-shaped Amulet']));
def(61, to(250));
def(62, ch('A Sand Golem rises in your path. What will you use against it?', ['Your sword', 143], ['Firepowder or a Yokka Egg', 81, 'fire62'], ['The statuette of a god', 378, 'has:Statuette of a god|has:Golden statue of Cracca'], ['A Sandworm’s Tooth', 308, 'has:Sandworm’s Tooth'], ['A Carved Bone Horn', 220, 'has:Carved Bone Horn']));
def(63, ch('A stone door with no handle, an inscription carved round it.', ['Translate the message with the papyrus scroll', 198, 'has:Papyrus Scroll'], ['Press on', 374]));
def(64, drop('Waters of Life'), K('waters64'));
def(65, prov(2), ch('The diary reproduces an inscription in picture script.', ['Translate it (hieroglyphs: take 20 from this paragraph)', 45, 'f:hiero'], ['Go on', 226]));
def(66, end('dead', 'The ceiling of the Fangs of Sithera crushes you.'));
def(67, ch('An iron wand with a clawed hand lies in the pit.', ['Take the iron wand', [item('Iron Wand')]], ['Leave it', []]), ch('Where now?', ['The Temple of Sithera', 92], ['The low stone buildings, if you have not been there already', 56, '!v56']));
def(68, fight(foe('Cultist', 7, 7), {win:214}));
def(69, ch('Flooded corridors lead off in all directions.', ['First left, first right, second right', 217], ['First right, first left, then straight on', 162], ['Second right, then straight on', 182], ['Second left, first right', 301]));
def(70, {t:'sk', n:-1, why:'the Path of Fear', init:1}, to(16));
def(71, to(216));
def(72, item('Malachite Amulet'), to(247));
def(73, end('dead', 'The statue’s stone foot smashes down on you.'));
def(74, to(339));
def(75, SK(246, 172, 'The Giant Scarab sends its ball at you: Test your Skill'));
def(76, lk(1, 'Lopar’s help'), st(2, 'Lopar’s help'), ch('A large hole at the base of a gully leads underground.', ['Stop and investigate', 324], ['Continue on your way', 226]));
def(77, to(347));
def(78, fight(foe('Golden Sentinel', 11, 12), {first:'lose', firstWhy:'You are retrieving the gold and lose the first round.', win:368}));
def(79, note('You may eat Provisions here.'), ch('A low growling comes from the rocks behind you.', ['Investigate', 294], ['Hurry on eastwards', 250]));
def(80, to(322));
def(81, K('useFire81'), lk(1, 'your quick thinking'), to(183));
def(82, st(4, 'the herbal wine'), flag('wine'), ch('The embalming chambers.', ['Drink some of the foul-smelling syrup', 173], ['Rub some of the syrup on your body', 219], ['Leave the embalming chambers', 379]));
def(83, st(2, 'a peaceful night'), to(5));
def(84, fight(foe('Scitalis', 8, 10), {win:3}));
def(85, ch('What will you use against Akharis?', ['A Bronze Rattle', 168, 'has:Bronze Rattle'], ['An Iron Wand', 38, 'has:Iron Wand'], ['The Book of the Dead', 245, 'has:Book of the Dead'], ['You have none of these', 215, 'noneOf85']));
def(86, ch('Cranno will not help you.', ['Do as he says', 8], ['Attack him', 134]));
def(87, ch('A side passage has been crudely blocked with rock.', ['Clear the entrance by hand', 166], ['Use Firepowder to clear it', 390, 'has:Firepowder'], ['Continue along the passage', 154]));
def(88, ch('The serpent is dead.', ['Open the sarcophagus at once', 376], ['Search Akharis’s treasure-rooms first', 179]));
def(89, fight([foe('First Baboon', 7, 5), foe('Second Baboon', 6, 6)], {mode:'all', win:316}));
def(90, ch('Spirit Rock: the Shaman’s cave is at the top of the pinnacle.', ['Make the dangerous climb', 152], ['Abandon this and set off for the temple', 178]));
def(91, lk(1, 'Assamarra’s aid'), to(183));
def(92, ch('The processional avenue to the black pyramid.', ['Make for the tombs', 149], ['Make for the shrines', 295], ['Make for the Temple of Sithera', 395]));
def(93, st(-7, 'the fall from Spirit Rock'), sk(-2, 'the fall from Spirit Rock'), lk(-1, 'the fall from Spirit Rock'), to(178));
def(94, K('useFire', {why:'set the Decayer alight'}), to(148));
def(95, K('ans95'));
def(96, st(4, 'Old Sarnak’s fortified wine'), flag('wine'), to(226));
def(97, fight(foe('Akharis', 13, 25), {fightStart:'akh97', win:336}));
def(98, ch('‘I am the great Cranno, master of a thousand roles!’', ['Ask Cranno for his help', 304], ['Attack him', 134], ['Leave the theatre', 8]));
def(99, K('asps99'));
def(100, lk(1, 'a way out of the flooded maze'), ch('A T-junction.', ['Go to the left, to the stone door', 165], ['Go to the right, into darkness', 12]));
def(101, to(286));
def(102, K('lance102'));
def(103, ch('What will you use against the Mummies?', ['Fire', 18, 'fireAny'], ['Any charms you have', 241, 'charm103'], ['Your sword', 51]));
def(104, K('d3st', {q:'Run from the toppling colossus: roll three dice against your Stamina', y:35, n:122}));
def(105, ch('A golden cobra statue with a Malachite Amulet hanging from its head.', ['Enter the room to retrieve the amulet', 136], ['Pass it by and continue along the tunnel', 247]));
def(106, st(-2, 'the Dracon’s attack'), fight(foe('Dracon', 9, 14), {skMod:-1, downAt:5, win:61}));
def(107, end('dead', 'Your earthly weapon is useless against the demonic spirit.'));
def(108, ch('An alternative weapon against the swarm.', ['You have a torch', 240, 'has:Torch'], ['Use Firepowder or a Yokka Egg, then your sword', [K('swarmFire108'), to(222)], ['!has:Torch', 'fire108']], ['Use your sword', 222, '!has:Torch']));
def(109, K('d3st', {q:'Push the immense stone coffin: roll three dice against your Stamina', y:290, n:171}));
def(110, K('pois', {n:2}), st(-3, 'the poisonous Barbthorn'), to(11));
def(111, K('asps111'));
def(112, K('shop112'));
def(113, SK(323, 145, 'Search for the hidden room: Test your Skill, adding 2', 2));
def(114, lk(-1, 'leaving Fernandez to the Cyclops'), to(226));
def(115, st(-1, 'the Path of Flames'), ch('A door covered in gold-leaf, to your left.', ['Try this door', 14], ['Keep to your present path', 284]));
def(116, st(-4, 'the white-hot sphere'), fight(foe('Cultist', 7, 7), {win:36}));
def(117, luck(44, 380, 'Search the Nandibear’s lair: Test your Luck'));
def(118, K('jars118'));
def(119, flag('chased'), SK(348, 306, 'Dash across the sand: Test your Skill, adding 2', 2));
def(120, lk(1, 'defeating the Death Spider'), ch('You climb back up the slope.', ['Enter the pillared hall', 30], ['Return to the passage before it and turn left', 254]));
def(121, K('falcon121'));
def(122, end('dead', 'The statue crashes down on top of you.'));
def(123, st(-6, 'the falling rocks'), to(89));
def(124, ch('Tunnels join from left and right.', ['Go straight on', 249], ['Take the first to the left', 182], ['Take the second to the left', 272], ['Take the third to the left', 195], ['Take the first to the right', 301], ['Take the second to the right', 69]));
def(125, item('Golden ankh'), note('The golden ankh has twelve precious stones set into it.'), to(250));
def(126, end('dead', 'A demonic apparition forms in the smoke, and the temple roof caves in on you.'));
def(127, lk(1, 'escaping the Fangs of Sithera'), ch('A T-junction.', ['Go to the left', 105], ['Go to the right, to a painted door', 315]));
def(128, to(339));
def(129, to(322));
def(130, ch('A huge pile of jewels and gold coins!', ['Enter and take some of the treasure', 84], ['Make your way along the adjoining passage, if you have not done so already', 370, '!v370'], ['Retrace your steps past the door by which you entered', 63]));
def(131, ch('Several hillocks of sand, each with an opening at its summit.', ['Investigate the mounds', 39], ['Keep well clear and go along the edge of the desert', 189]));
def(132, fight([foe('First Temple Guard', 8, 8), foe('Second Temple Guard', 8, 7)], {mode:'all', win:347}));
def(133, flag('rhe133'), note('If you later find yourself in this passage, you may look for the hidden room by taking 100 from the paragraph you are reading: the guide offers it there.'), to(286));
def(134, fight(foe('Sabre-toothed Tiger', 9, 8), {win:237}));
def(135, ch('Fire may work against the Decayer.', ['Set the skeleton on fire (a torch, a Yokka Egg or a skin of oil)', 94, 'fire135'], ['Fight it another way', 258]));
def(136, SK(72, 206, 'The flagstone gives way: Test your Skill'));
def(137, K('pois', {n:4}), st(-3, 'the Scorpion’s sting'), K('ret242'));
def(138, K('mum138'));
def(139, ch('Two Xoroa Warriors.', ['Blow the Carved Bone Horn', 26, 'has:Carved Bone Horn'], ['Use a Yokka Egg or Firepowder first, then fight', [K('preFire', {to:218})], 'fire139'], ['Rely on cold steel', 218]));
def(140, ch('Hundreds of asps cover the floor between you and an iron box.', ['Try to cross to the iron box', 22], ['Leave this place', 54]));
def(141, to(104));
def(142, R6([[1, 1, 369], [2, 2, 124], [3, 3, 272], [4, 4, 69], [5, 6, 48]], 'You are lost in the flooded maze: roll one die'));
def(143, fight(foe('Sand Golem', 8, 9), {fightStart:'golem143', win:183}));
def(144, fight(foe('Akharis', 8, 10), {downAt:4, win:46, rounds:5, after:[end('dead', 'Before the battle is over the temple roof falls in and crushes you.')]}));
def(145, to(213));
def(146, luck(342, 102, 'The old man questions you: Test your Luck'));
def(147, ch('Where now?', ['Towards the Temple of Sithera', 92], ['To the village', 197]));
def(148, ch('A carved passage leads left and right.', ['Go to the left', 180], ['Go to the right', 63]));
def(149, ch('A horde of Mummies blocks your way back.', ['Face them and force a way through', 303], ['Flee', 238]));
def(150, flag('hiero'), note('Hieroglyphs: if you ever come across hieroglyphic script, take 20 from the paragraph you are on and turn to the new number. The guide offers it where it applies.'), to(194));
def(151, to(350));
def(152, ch('You begin the ascent of Spirit Rock.', ['You have a rope and grapple', 333, 'has:Rope and Grapple'], ['You do not', 391, '!has:Rope and Grapple']));
def(153, ch('A throne-room with two arches.', ['Leave by the right-hand archway (the beast-headed man)', 23], ['Leave by the left-hand archway (the cat-headed woman)', 260]));
def(154, ch('Another junction.', ['Follow the new passage to the right', 213], ['Stick to this corridor', 190]));
def(155, item('Oil of Lotus'), to(15));
def(156, to(322));
def(157, to(104));
def(158, flag('scales'), note('Scales: whenever you take damage from an edged weapon, roll one die; on 5 or 6 take 1 point less. The guide rolls it in fights against armed foes.'), to(231));
def(159, to(347));
def(160, ch('Mummies move slowly.', ['Run at them with your sword drawn', 51], ['Use something else against them first', 103]));
def(161, to(76));
def(162, ch('A crossroads in the tunnels.', ['Go left', 195], ['Go right', 287], ['Go straight on', 100]));
def(163, K('anim163'));
def(164, ch('The cool waters of the oasis.', ['Pause to drink', 187], ['Explore the temple ruins straight away', 346]));
def(165, ch('Store-rooms full of ancient food offerings.', ['Search for provisions', 210], ['Leave and follow the other passage', 12]));
def(166, st(-1, 'clearing the rocks'), R6([[1, 1, 227], [2, 2, 319], [3, 3, 227], [4, 4, 319], [5, 5, 227], [6, 6, 319]], 'Clear the blocked entrance: roll one die (odd or even)'));
def(167, ch('‘What help do you require?’', ['Ask whether he can aid you on your quest', 339], ['Ask what he knows of the Shaman', 389]));
def(168, drop('Bronze Rattle'), st(-2, 'Akharis’s punch'), to(215));
def(169, ch('A junction beyond the chasm.', ['Go to the left', 40], ['Go to the right', 9]));
def(170, luck([st(2, 'a peaceful night'), to(5)], 375, 'Sleep beside your fire: Test your Luck'));
def(171, end('dead', 'The burial chamber fills with sand.'));
def(172, st(-2, 'the stones in the mud-ball'), fight(foe('Giant Scarab Beetle', 7, 8), {youPhase:{rounds:1, mod:-1}, win:351}));
def(173, st(-4, 'the toxic syrup'), K('pois', {n:2}), ch('The embalming chambers.', ['Rub some of the syrup on your body', 219], ['Drink some of the sweet-smelling liquid', 82], ['Leave the embalming chambers', 379]));
def(174, ch('The netted Dracon roars; the stakes are coming loose.', ['Show you mean no harm and keep walking towards it', 196], ['Draw your sword and prepare to defend yourself', 382], ['Make a run for it', 273]));
def(175, K('ans175'));
def(176, fight(foe('Elite Cultist', 10, 8), {rounds:6, after:338, win:138}));
def(177, ch('Two Demonic Servants advance on you.', ['Slam the door shut and escape', 54], ['Fight them', [fight([foe('First Demonic Servant', 8, 7), foe('Second Demonic Servant', 7, 7)], {mode:'all', onRound:'row177', win:140})]]));
def(178, fight(foe('Nandibear', 9, 11), {win:244}));
def(179, end('dead', 'The treasure-room fills with sand from the desert above. Greed has proved your downfall.'));
def(180, ch('A black-painted door with a silver handle.', ['Try to open the door', 228], ['Walk further along the passage', 296]));
def(181, K('cyc181'));
def(182, ch('A T-junction.', ['Go to the left', 48], ['Go to the right', 124]));
def(183, ch('The Tomb of Akharis! Two saddled giant lizards stand by the entrance.', ['Approach the tomb at once', 276], ['Wait and see what happens', 119]));
def(184, to(322));
def(185, luck(363, 55, 'You sprawl in the dirt: Test your Luck'));
def(186, K('scroll186'));
def(187, st(-4, 'the poisoned oasis'), K('pois', {n:2}), to(346));
def(188, end('dead', 'You dislocate your shoulder and cannot halt the descending roof.'));
def(189, fight(foe('Xoroa Warrior', 10, 11), {win:331}));
def(190, to(280));
def(191, fight(foe('Cultist', 7, 7), {win:[prov(2), to(216)]}));
def(192, K('sun192'));
def(193, end('dead', 'The Great Serpent swallows you whole.'));
def(194, K('lopar194'));
def(195, ch('A large intersection.', ['First left', 301], ['Second left', 234], ['First right', 69], ['Second right', 217], ['Straight ahead', 142]));
def(196, ch('‘Well, get this infernal net off me then!’', ['Do as the creature demands', 21], ['Leave it bound', 382]));
def(197, ch('A craftsman’s workshop with an iron ring set in a flagstone.', ['Try to lift the flagstone', 67], ['Explore the low stone buildings, if you have not already done so', 56, '!v56'], ['Make for the Temple of Sithera', 92]));
def(198, K('ans198'));
def(199, lk(1, 'a lucky rock'), to(52));
def(200, item('Book of the Dead'), flag('book13'), note('The Book of the Dead: the dead must face thirteen hazards on their journey.'), to(111));
def(201, ch('Past the pit-trap, an archway in the left-hand wall.', ['You followed a cultist into the tomb', 43, 'f:chased'], ['You did not', 71, '!f:chased']));
def(202, fight([foe('First Accursed', 10, 10), foe('Second Accursed', 9, 11)], {postRound:'sting202', win:153}));
def(203, K('akhAdd', {sk:1, st:2, why:'the death-mask torn away'}), to(97));
def(204, ch('A dark rectangular passage.', ['You have a lantern, torch or lamp', 307, 'light'], ['You have no light', 233, '!light']));
def(205, to(322));
def(206, end('dead', 'You plunge into the pit of bubbling acid.'));
def(207, end('dead', 'You fall from the top of Spirit Rock.'));
def(208, ch('A small hole half-way up the side of the pyramid.', ['Climb up to the hole', 77], ['Use the main entrance after all', 132]));
def(209, item('Crystal Pyramid'), to(15));
def(210, prov(4), fight(foe('Tomb Guardian', 7, 6), {win:12}));
def(211, st(-3, 'the lance'), fight(foe('Fernandez', 7, 7), {youPhase:{rounds:1, mod:-1}, downAt:3, win:253}));
def(212, fight(foe('Cultist', 6, 5), {first:'win', firstWhy:'The element of surprise: an unopposed strike.', win:36}));
def(213, ch('The tunnel turns right.', ['Look for the hidden room Rhehotep spoke of (take 100 from this paragraph)', 113, 'f:rhe133'], ['Walk on', 254]));
def(214, ch('The third cultist flees towards the markets.', ['Pursue him', 394], ['Leave Rimon at once to head him off on the way to the tomb', 242], ['Ignore him and visit the markets', 112]));
def(215, ch('Akharis is upon you.', ['Attack him with your sword', 97], ['Try to remove his death-mask', 293], ['Try to destroy the sarcophagus', 257]));
def(216, ch('The Decayer lurches towards you.', ['Use your sword', 258], ['Use some other weapon', 135]));
def(217, ch('A junction.', ['Take the first to the left', 301], ['Take the second to the left', 182], ['Turn to the right', 272]));
def(218, fight([foe('First Xoroa Warrior', 10, 11), foe('Second Xoroa Warrior', 10, 10)], {mode:'all', win:331}));
def(219, flag('tough'), {t:'sk', n:-2, why:'your toughened skin', init:1}, note('From now on you take 1 point less from every physical injury: the guide does it in fights.'), ch('The embalming chambers.', ['Drink some of the syrup', 173], ['Drink from the other jar', 82], ['Leave this place', 379]));
def(220, st(-2, 'the Golem’s fist'), to(143));
def(221, K('gems221'), item('Bronze Rattle'), to(105));
def(222, fight(foe('Swarm', 9, 7), {skMod:-1, fightStart:'swarm', win:302}));
def(223, end('dead', 'The Serpent’s Eye makes you obey the priestess, and your life-force is drawn away.'));
def(224, to(339));
def(225, to(154));
def(226, ch('Dusk falls; the night will be freezing.', ['You have a Yokka Egg', 83, 'has:Yokka Egg'], ['Build a fire, if you can light one', 170, ['!has:Yokka Egg', 'canFire']], ['Do without a fire', 31, '!has:Yokka Egg']));
def(227, ch('A Tomb Stalker stumbles towards you.', ['Run back along the tunnel past the cedar-wood doors', 254], ['Fight it', [fight(foe('Tomb Stalker', 8, 6), {postRound:'strangle227', win:319})]]));
def(228, ch('A jet cat on a pedestal, flanked by two statues with spears.', ['Enter the inner chamber and take the cat', 251], ['Return to the passage outside', 296]));
def(229, SK(70, 32, 'The Path of Fear: Test your Skill'));
def(230, ch('A portal carved as a gaping serpent’s mouth.', ['Enter it', 347], ['Retrace your steps and go down deeper into the tomb', 216]));
def(231, ch('A T-junction.', ['Take the left-hand tunnel', 396], ['Take the right-hand tunnel', 75]));
def(232, ch('A crystal orb, coloured powders and a viper flask of black liquid.', ['The crystal orb', 58], ['The coloured powders', 126], ['The viper’s venom', 297]));
def(233, end('dead', 'You fall down the stairs in the dark, and a poisoned blade finds your heart.'));
def(234, st(-2, 'the acid slime'), ch('Where now?', ['Left, then left again', 182], ['Left, then straight on', 195], ['Straight on', 369]));
def(235, to(90));
def(236, end('dead', 'The Mummies surround you and the High Priestess drains your life-force.'));
def(237, to(8));
def(238, end('dead', 'The Mummies overwhelm you in the tomb district.'));
def(239, ch('A low corridor leads away to the left.', ['Follow the new tunnel', 305], ['Stick to your present route', 254]));
def(240, st(-2, 'the wasps'), K('pois', {n:1}), fight(foe('Swarm', 9, 7), {skMod:-1, fightStart:'swarm', win:302}));
def(241, K('sun241'));
def(242, note('This copy of the book is missing the page that begins this paragraph; the guide gives the fight as printed on the next page. See the rulings.'), K('scorp242'));
def(243, item('Sun Talisman', 'Waters of Life'), note('The Sun Talisman has twenty-four rays of light. You may drink the Waters of Life at any time out of a fight: the guide offers it among your choices.'), to(322));
def(244, ch('The Nandibear’s tracks lead away among the rocks.', ['Follow them to its lair', 117], ['Do not make the diversion', 337]));
def(245, drop('Book of the Dead'), st(-4, 'Akharis hurling you to the floor'), to(215));
def(246, fight(foe('Giant Scarab Beetle', 7, 8), {win:351}));
def(247, ch('A chasm several metres wide, with an underground river roaring below.', ['Attempt to jump across', 292], ['Swing across with a rope and grapple', 271, 'has:Rope and Grapple'], ['Jump into the river', 386]));
def(248, fight(foe('Cyclops', 10, 10), {fightStart:'cyc248', win:52}));
def(249, ch('An obsidian pendant hangs from a manacled skeleton.', ['Take the Obsidian Pendant', [item('Obsidian Pendant')]], ['Leave it', []]), ch('You return to the intersection.', ['First to the right', 195], ['Second to the right', 272], ['Third to the right', 182], ['First to the left', 69], ['Second to the left', 301], ['Straight ahead', 142]));
def(250, ch('A spiny succulent grows beside the track.', ['Cut yourself a piece to eat', 110], ['Continue on your way', 11]));
def(251, fight([foe('First Statue', 8, 8), foe('Second Statue', 8, 9)], {win:[item('Jet Cat'), to(296)]}));
def(252, ch('An amulet shaped like a stylized eye lies in the sarcophagus.', ['Take the Eye-shaped Amulet', [item('Eye-shaped Amulet')]], ['Leave it', []]), SK(109, 42, 'The burial chamber fills with sand: Test your Skill'));
def(253, to(24));
def(254, K('fangs254'));
def(255, ch('The golden crocodile-headed statue comes to life.', ['You have a Gold Piece or something else made of gold', 78, 'goldAny'], ['You have nothing made of gold', 275, '!goldAny']));
def(256, to(235));
def(257, K('sarc257'));
def(258, fight(foe('Decayer', 7, 5), {win:[K('pois', {n:4}), to(148)]}));
def(259, st(-2, 'the throwing-stars'), to(68));
def(260, ch('The skeletal guards rise and advance on the archway.', ['Run through the other exit', 229], ['Fight your way through this archway', [fight([foe('First Skeletal Guard', 8, 6), foe('Second Skeletal Guard', 7, 6)], {win:371})]]));
def(261, ch('Fernandez offers you a purse of 6 Gold Pieces.', ['Accept it', [gold(6)]], ['Refuse', []]), to(226));
def(262, end('dead', 'The Sphinx tears you apart.'));
def(263, ch('The stone whistles past your head.', ['Draw your sword', 218], ['Look for something else to use', 139]));
def(264, end('dead', 'The roof of the ancient tunnel caves in on you.'));
def(265, flag('smoke'), note('If you ever want to break the seal and open the black bottle, the guide offers paragraph 398 among your choices.'), to(339));
def(266, st(-6, 'the priestess’s gaze'), sk(-2, 'the priestess’s gaze'), to(350));
def(267, to(50));
def(268, fight(foe('Death Spider', 12, 9), {postRound:'bite268', win:120}));
def(269, K('fire269'));
def(270, to(194));
def(271, to(169));
def(272, K('snap272'));
def(273, luck(250, 106, 'Sprint away through the boulders: Test your Luck'));
def(274, SK(53, 129, 'The game of Nemset: Test your Skill, adding 2', 2));
def(275, st(-5, 'the Sentinel’s fists'), luck(284, [end('dead', 'The Sentinel blocks your way out and punishes you as a thief.')], 'Escape from the shrine: Test your Luck'));
def(276, SK(348, 306, 'Creep towards the tomb: Test your Skill, adding 2', 2));
def(277, ch('‘Who dares trespass in the Theatre of the Gods?’', ['Apologize for trespassing', 366], ['Demand that the owner of the voice show himself', 98], ['Say nothing and approach the doorway', 321], ['Leave the Theatre and continue your quest', 8]));
def(278, ch('Where now?', ['Sithera’s temple', 395], ['The tombs of the Djaratians, if you have not been there already', 149, '!v149']));
def(279, K('fall279'));
def(280, K('snap280'));
def(281, fight(foe('Guardian of the Dead', 10, 10), {win:364}));
def(282, ch('The Rasaur’s nest, with bones scattered round it.', ['Search the debris', 65], ['Leave the cave', 226]));
def(283, K('pyr283'));
def(284, ch('A painted chamber with three ways on.', ['The darkwood door in front of you', 177], ['The door to the left', 393], ['The passage to the right', 239]));
def(285, end('dead', 'Lopar cannot reach you so far away, and the temple falls in on you.'));
def(286, K('rhe286'));
def(287, luck(100, 369, 'Lost in the flooded corridors: Test your Luck'));
def(288, ch('Which symbol next?', ['The scarab', 141], ['The snake', 104]));
def(289, ch('You knock out the two cultists and grab your sword and backpack.', ['Attack the cultists', 338], ['Attack the Mummies to reach the High Priestess', 160]));
def(290, K('sphinx290'));
def(291, to(15));
def(292, K('jump292'));
def(293, K('mask293'));
def(294, ch('A Dracon lies entangled in a staked net.', ['Leave before it notices you', 250], ['Stay hidden and wait', 37], ['Climb down and approach it', 174]));
def(295, ch('One small tomb has been left untouched, with an aura of Goodness.', ['Open the door and enter', 317], ['Leave without delay', 278]));
def(296, ch('A side-passage comes in from the left.', ['Take the new tunnel', 370], ['Continue on your present route', 130]));
def(297, K('halfSt'), to(2));
def(298, luck(57, 123, 'A landslide! Test your Luck'));
def(299, end('dead', 'The burial chamber is a fake, and there is no way out.'));
def(300, end('dead', 'The heat of the Path of Flames overcomes you.'));
def(301, ch('Another junction.', ['Left, then right', 383], ['Right, then left', 272], ['Right, then right again', 217], ['Right, and then straight on', 48]));
def(302, ch('Two routes to Akharis’s tomb.', ['The desert route', 131], ['The path through the hills', 62]));
def(303, ch('What will you use against the Mummies?', ['Your sword', 325], ['Fire', 269, 'fireAny']));
def(304, luck(167, 86, 'Ask Cranno for his help: Test your Luck'));
def(305, ch('An archway to your right opens on a long, pillared hall.', ['Enter and explore', 30], ['Keep walking along this passage', 377]));
def(306, fight([foe('First Giant Lizard', 8, 9), foe('Second Giant Lizard', 8, 8)], {postRound:'tail306', win:33}));
def(307, K('lightUse'), K('caarth307'));
def(308, fight(foe('Sand Golem', 8, 9), {skMod:-1, fightStart:'golem143', win:183}));
def(309, end('dead', 'The priestess drains you of your life-force.'));
def(310, ch('The gorge would make a perfect place for an ambush.', ['Carry on through the gorge', 298], ['Climb up to the cliff-top and avoid it', 387]));
def(311, st(-3, 'the fall'), ch('You land in the chamber below.', ['You are carrying Yokka Eggs', [K('lkA', {add:2, q:'Your Yokka Eggs: Test your Luck, adding 2', y:[to(202)], n:[to(49)]})], 'has:Yokka Egg'], ['You are not', 202, '!has:Yokka Egg']));
def(312, to(339));
def(313, to(2));
def(314, ch('Nothing untoward happens.', ['Press the scarab, then the vulture', 157], ['Press the vulture, then the scarab', 104]));
def(315, ch('A room full of fabulous treasures.', ['Search it for charms or choice treasure', 359], ['Leave and follow the passage back past the T-junction', 105]));
def(316, SK([], [st(-2, 'the boulder'), flag('b316')], 'The Great Baboon hurls its boulder: Test your Skill'), fight(foe('Great Baboon', 8, 7), {fightStart:'boulder316', win:90}));
def(317, ch('A perfectly preserved Mummy lies on a couch.', ['You have some Oil of Lotus', 384, 'has:Oil of Lotus'], ['Leave everything in place', 278]));
def(318, end('dead', 'You plunge into the spike-filled pit.'));
def(319, K('ghost319'));
def(320, ch('‘Why do you seek to enter the City of the Dead?’', ['Tell the Sphinx all about your quest to stop Akharis', 175], ['Say you are an adventurer exploring the ruins', 361]));
def(321, fight(foe('Sabre-toothed Tiger', 9, 8), {win:237}));
def(322, to(278));
def(323, ch('A hidden room: an earthenware jar, a Falcon Breastplate with sixty feathers, and a tiny sarcophagus.', ['Take the earthenware jar and the Falcon Breastplate', [item('Earthenware jar', 'Falcon Breastplate')]], ['Take only the earthenware jar', [item('Earthenware jar')]], ['Take only the Falcon Breastplate', [item('Falcon Breastplate')]], ['Take neither', []]), ch('The tiny sarcophagus.', ['Open it', 381], ['Leave it alone and be on your way', 254]));
def(324, fight(foe('Rasaur', 8, 9), {postRound:'tongue324', win:282}));
def(325, K('mum325'));
def(326, to(346));
def(327, st(99, 'the pyramid’s power'), K('pois', {n:-4}), lk(1, 'the pyramid’s power'), to(16));
def(328, to(15));
def(329, st(-2, 'the Bloodfire Rose pollen'), K('pois', {n:3}), ch('An earthenware pot with something wrapped in bandages.', ['Take the earthenware jar', [item('Earthenware jar')]], ['Leave it', []]), ch('Where now?', ['Try the other door out of the main chamber', 177], ['Leave by the other corridor', 239]));
def(330, st(-2, 'Akharis’s fist'), to(215));
def(331, to(62));
def(332, luck(386, 353, 'You fall short: Test your Luck'));
def(333, K('ans333'));
def(334, to(286));
def(335, st(-4, 'the fireball'), to(50));
def(336, lk(1, 'killing Akharis'), K('ankh336'));
def(337, ch('A large hole at the base of a gully leads underground.', ['Stop and investigate', 324], ['Continue on your way', 226]));
def(338, end('dead', 'The cultists overwhelm you and the High Priestess drains your life-energies.'));
def(339, K('cranno339'));
def(340, ch('Three symbols on the slab: a snake, a scarab and a vulture.', ['Leave the secret door and go down deeper into the tomb', 216], ['Press the snake first', 314], ['Press the scarab first', 19], ['Press the vulture first', 288]));
def(341, {t:'restore', a:['st', 'sk', 'lk']}, K('pois', {set:0}), K('sharp341'), to(16));
def(342, to(24));
def(343, end('dead', 'You are caught in the web, and the Death Spider sinks its fangs into you.'));
def(344, luck(266, 309, 'The Evil Eye drains your strength: Test your Luck'));
def(345, ch('Jerran is dead. Tiers of stone seats are cut into a hillside ahead.', ['Investigate the ruins', 277], ['Continue on your way', 8]));
def(346, K('map346'));
def(347, K('d3st', {q:'Strain against the chains: roll three dice against your Stamina', y:289, n:388}));
def(348, lk(1, 'slipping past the lizards'), to(204));
def(349, K('ans349'));
def(350, fight(foe('High Priestess', 9, 7), {onWound:'pois1', win:397}));
def(351, to(216));
def(352, ch('Another corridor leads away from the shaft.', ['Pull yourself up to investigate', 281], ['Climb back down and follow the tunnel', 299]));
def(353, end('dead', 'You smash into the rock-face and drown in the river.'));
def(354, to(339));
def(355, K('waters355'), {t:'ret'});
def(356, ch('The chest is full of dried crimson petals.', ['Rummage through the petals', 329], ['Go through the other door', 177], ['Go along the passage', 239]));
def(357, st(-2, 'the slingstone'), K('nextFight', {n:-1, why:'the blow to your head'}), ch('The Xoroa move in.', ['Draw your sword', 218], ['Look for something else to use', 139]));
def(358, luck(400, 285, 'Lopar tries to teleport you: Test your Luck'));
def(359, fight(foe('Amentut', 7, 7), {postRound:'drain359', win:221}));
def(360, to(194));
def(361, end('dead', 'The Sphinx tears you limb from limb.'));
def(362, K('fangs362'));
def(363, fight([foe('First Cultist', 7, 7), foe('Second Cultist', 7, 6)], {mode:'all', onRound:'one363', win:214}));
def(364, K('key364'));
def(365, to(286));
def(366, ch('‘What do you want of the great Cranno?’', ['Ask if he can aid you in your quest', 339], ['Ask what he knows of the Shaman', 389], ['Attack the man', 134], ['Leave the ruined theatre', 8]));
def(367, ch('The High Priestess faces you.', ['You are wearing a Malachite Amulet', 223, 'has:Malachite Amulet'], ['You are not', 121, '!has:Malachite Amulet']));
def(368, ch('The image of Cracca shrinks back into a golden statue.', ['Take the golden statue', [item('Golden statue of Cracca')]], ['Leave it', []]), to(284));
def(369, st(-1, 'wading through the water'), ch('A junction.', ['Go left', 383], ['Go right', 195], ['Keep straight on', 142]));
def(370, ch('The roof has caved in, smashing a hole into a chamber below.', ['Lower a light down on your rope', 385, 'has:Rope and Grapple'], ['Climb down the rope', 202, 'has:Rope and Grapple'], ['Risk lowering yourself through the hole', 311, '!has:Rope and Grapple'], ['Retrace your steps and turn left, if you have not done so already', 130, '!v130'], ['Retrace your steps and turn right', 63]));
def(371, ch('A pyramidal chamber with a squat pillar in its centre.', ['Climb the steps to the top of the pillar', 283], ['Leave this chamber', 16]));
def(372, ch('A Cyclops stands over Fernandez.', ['Draw your sword and run to his defence', 248], ['Try to distract the Cyclops', 181], ['Leave Fernandez to his fate', 114]));
def(373, st(-3, 'the stone shards'), flag('sarcBroke'), note('Akharis loses 6 Stamina when you fight him: the guide does it.'), ch('Akharis is almost upon you.', ['Attack him with the Waters of Life', 64, 'has:Waters of Life'], ['Attack him with your sword', 97], ['Try to remove his death-mask', 293]));
def(374, K('d3st', {q:'Cross the Path of Flames: roll three dice against your Stamina', y:115, n:300}));
def(375, fight([foe('First Jackal', 6, 5), foe('Second Jackal', 5, 5)], {mode:'all', win:5}));
def(376, fight(foe('Ka', 8, 7), {win:252}));
def(377, luck(268, 343, 'You tumble down the slope: Test your Luck'));
def(378, K('ans378'));
def(379, ch('Three mummified animals block your way: a jackal, a tiger and a cobra.', ['Attack them with your sword', 163], ['Use fire', 25, 'fireAny']));
def(380, K('d6gold', {q:'Gold Pieces among the carcasses: roll one die'}), to(337));
def(381, st(-2, 'the monkey’s bite'), fight(foe('Mummified Monkey', 6, 4), {win:[item('Golden key'), note('The golden key’s head is inscribed with thirty-four hieroglyphs.'), to(254)]}));
def(382, fight(foe('Dracon', 9, 14), {skMod:-1, downAt:5, win:61}));
def(383, lk(-1, 'getting nowhere'), ch('Back at the steps where you entered the flooded maze.', ['Go to the left', 124], ['Go to the right', 234], ['Keep going straight ahead', 217]));
def(384, ch('The ghost of Princess Nemset asks you to play Tenet with her.', ['Grant her request', 274], ['Tell her you must leave at once', 322]));
def(385, ch('A rubble-strewn chamber lies ten metres below.', ['Climb down your rope', 202], ['Retrace your steps and turn left, if you have not done so already', 130, '!v130'], ['Retrace your steps and turn right', 63]));
def(386, to(280));
def(387, K('eat1', {lose:2}), ch('From the cliff-tops you can see far across the land.', ['Use your Brass Telescope', 256, 'has:Brass Telescope'], ['Go on', 235]));
def(388, end('dead', 'You cannot break the chains, and the High Priestess takes your life-energies.'));
def(389, flag('cranno'), note('Cranno’s Warning is written on your Adventure Sheet.'), ch('Cranno has told you where the Shaman lives.', ['Ask whether he can aid you on your quest', 339], ['Leave the theatre', 8]));
def(390, drop('Firepowder'), luck(319, 264, 'The Firepowder explodes: Test your Luck'));
def(391, K('climb391'));
def(392, {t:'restore', a:['st', 'sk']}, lk(2, 'the pyramid’s power'), K('pois', {n:-8}), to(16));
def(393, ch('A gilded chest on a raised platform.', ['Take a closer look at the chest', 356], ['Go through the other door', 177], ['Go along the new passageway', 239]));
def(394, fight(foe('Black Lion', 9, 9), {win:28}));
def(395, ch('The black pyramid, guarded at its entrance.', ['Walk boldly up to the entrance', 132], ['Look for another way in', 208]));
def(396, luck(201, 318, 'A slab shifts under your foot: Test your Luck'));
def(397, lk(1, 'stopping the Ritual of Resurrection'), ch('Akharis rises from the sarcophagus.', ['Use fire against him', 330], ['Use the Waters of Life', 64, 'has:Waters of Life'], ['Use earthenware jars', 118, 'has:Earthenware jar'], ['Use some other charm', 85], ['Try to remove his death-mask', 293], ['Try to destroy the sarcophagus', 257], ['Attack him with your sword', 97]));
def(398, end('dead', 'The Nanka in the black bottle takes you into it.'));
def(399, end('dead', 'The other Mummies surround you and pound you into the ground.'));
def(400, end('win', 'The Temple of Sithera falls, and Lopar has brought you safely home. You have saved Allansia from the Curse of the Mummy.'));
const PG0 = 10, PGN = 124;
const PG = [0,  14,  14,  14,  15,  15,  16,  16,  16,  16,  16,  17,  17,  17,  17,  18,  18,  18,  18,  18,  19,  19,  20,  20,  20,  21,  21,  21,  22,  22,  22,  22,  22,  22,  23,  24,  24,  24,  24,  24,  25,  25,  25,  25,  25,  25,  26,  26,  27,  27,  27,  28,  28,  28,  28,  29,  29,  29,  30,  30,  30,  30,  31,  31,  32,  32,  32,  32,  32,  33,  33,  33,  33,  33,  33,  34,  34,  35,  35,  35,  35,  35,  35,  36,  36,  36,  36,  36,  36,  37,  37,  38,  38,  38,  38,  39,  39,  39,  39,  39,  40,  40,  40,  40,  40,  41,  41,  42,  42,  42,  42,  42,  42,  43,  43,  43,  43,  44,  44,  44,  44,  45,  45,  45,  45,  46,  46,  46,  46,  46,  47,  47,  47,  47,  48,  48,  48,  48,  49,  49,  49,  49,  49,  50,  50,  50,  51,  51,  51,  52,  52,  53,  53,  53,  53,  53,  53,  53,  54,  54,  54,  54,  54,  55,  55,  55,  56,  56,  56,  56,  56,  57,  57,  57,  57,  57,  58,  58,  59,  59,  59,  60,  60,  60,  61,  61,  61,  61,  61,  62,  62,  62,  63,  63,  63,  63,  63,  64,  64,  64,  64,  64,  65,  65,  66,  66,  66,  66,  66,  66,  66,  67,  67,  67,  67,  67,  68,  68,  68,  69,  69,  69,  69,  69,  69,  70,  70,  70,  70,  71,  71,  71,  72,  72,  72,  72,  72,  73,  73,  73,  73,  73,  74,  74,  74,  74,  74,  74,  75,  75,  75,  75,  76,  76,  76,  77,  77,  77,  78,  78,  78,  78,  79,  79,  79,  79,  79,  79,  80,  80,  81,  81,  81,  81,  81,  82,  82,  82,  83,  83,  83,  84,  85,  85,  85,  85,  85,  86,  86,  86,  86,  87,  87,  87,  88,  88,  88,  89,  89,  89,  89,  89,  89,  90,  90,  90,  90,  91,  92,  92,  92,  92,  92,  93,  93,  93,  93,  94,  94,  94,  95,  95,  95,  96,  96,  96,  97,  97,  97,  98,  98,  98,  98,  99,  100,  100,  100,  100,  100,  100,  101,  101,  101,  102,  102,  102,  103,  104,  104,  104,  105,  105,  105,  105,  105,  106,  106,  106,  106,  107,  108,  108,  108,  108,  108,  108,  109,  109,  109,  109,  109,  109,  110,  110,  111,  111,  111,  111,  111,  112,  112,  112,  112,  112,  113,  113,  114,  114,  114,  114,  114,  115,  115,  115,  115,  115,  115,  116,  117,  117,  117];
const PE = {};
const RULINGS = [
  ['Your equipment', 'You start with your sword, a backpack and 5 Gold Pieces, and no Provisions or lantern. Jerran gives you 30 Gold Pieces at the markets of Rimon.'],
  ['Poison', 'The guide keeps your POISON score. At 18 or more the toxins kill you, wherever you are.'],
  ['Numbers the book hides', 'Where the book tells you to add, take away, halve or multiply the number of the paragraph you are reading, or to work out a number, the guide offers it in the places where it applies once you have what it needs. Where you must work out a number yourself, the guide asks you to type it.'],
  ['Your light and fire', 'The guide counts your torches, skins of oil, Yokka Eggs and Firepowder. Your light is lit in the tomb at the start of the passage; when the book asks you to use or throw a fire source, the guide offers what you have left and crosses it off.'],
  ['Eating and potions', 'Out of a fight you may eat a meal (4 Stamina), drink a tot of the Healing Draught, the Anti-Poison or the Waters of Life whenever you like: they are offered among your choices.']
];
const fT = (f, o, t) => Object.assign(fn(f, o), {to2:t});
const H2 = {drop:(c, n) => { const i = inv(c).indexOf(n); if(i >= 0) c.inv.splice(i, 1); }};
const secN = c => num(c.g && c.g.sec);
const PZA = {29:13, 95:29, 175:95, 198:6, 333:47, 349:286, 364:34, 378:91, 346:20, 241:192, 121:60, 336:144};
const PZF = {29:361, 95:262, 175:262, 198:374, 333:161, 349:154, 364:null, 378:143, 346:null, 241:null, 121:107, 336:73};
const FIRE = ['Yokka Egg', 'Firepowder', 'Skin of oil', 'Torch'];
const fireList = (c, o) => { o = o || {}; const L = []; if(hasI(c, 'Yokka Egg') && !o.noEgg) L.push('Yokka Egg'); if(hasI(c, 'Firepowder') && !o.noFp) L.push('Firepowder'); if(hasI(c, 'Skin of oil') && !o.noOil) L.push('Skin of oil');
  if(hasI(c, 'Torch') && !o.noTorch && cnt(c, 'Torch') > (F0(c).torchLight ? 1 : 0)) L.push('Torch'); return L; };
const lightOK = c => hasI(c, 'Old Lamp') || hasI(c, 'Torch') || (hasI(c, 'Lantern') && hasI(c, 'Skin of oil'));
const goldItems = ['Golden ankh', 'Cobra Ring', 'Golden statue of Cracca', 'Golden key', 'Sun Talisman', 'Falcon Breastplate'];
const akh = c => { const F = F0(c); return {sk:13 + (F.oset ? 1 : 0) - num(F.akhSk), st:25 + (F.oset ? 3 : 0) - num(F.akhSt) - (F.sarcBroke ? 6 : 0)}; };
const pz = (k, q, need) => Object.assign(fn('pz', {key:k, q, need}), {to2:[String(PZA[k])]});
const thr = (k, o) => fn('thr', Object.assign({k}, o));
const fnx = {
  lkT(c, s, h){ const r = h.roll(2), m = hasI(c, 'Alabaster Scarab') ? -1 : 0, t = r[0] + r[1] + m, ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, m, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1); h.say(c, `Test your Luck: ${t}${m ? ' (the Alabaster Scarab takes 1)' : ''}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? A(s.y) : A(s.n); },
  lkA(c, s, h){ const r = h.roll(2), m = num(s.add) + (hasI(c, 'Alabaster Scarab') ? -1 : 0), t = r[0] + r[1] + m, ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, m, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1); h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? A(s.y) : A(s.n); },
  skT(c, s, h){ return [fn('skR', s)]; },
  skR(c, s, h){ const mod = num(s.mod), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure'); h.say(c, `${t} against your Skill of ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? A(s.y) : A(s.n); },
  d3st(c, s, h){ const n = s.dice || 3, r = h.roll(n), t = r.reduce((a, b) => a + b, 0), ok = t <= num(c.st); h.rec(s.q, r, 6, 0, ok ? 'Strong enough' : 'Too much'); h.say(c, `${t} against your Stamina of ${num(c.st)}.`); return ok ? A(s.y) : A(s.n); },
  jump292(c, s, h){ const r = h.roll(2), t = r[0] + r[1] + 6, ok = t <= num(c.st); h.rec('Leap the chasm: two dice and 6 against your Stamina', r, 6, 6, ok ? 'You make it' : 'Too short'); return ok ? [to(169)] : [to(332)]; },
  d6gold(c, s, h){ const r = h.roll(1); h.rec(s.q, r, 6, 0); c.gold = num(c.gold) + r[0]; h.say(c, `+${r[0]} Gold Pieces. Gold ${c.gold}.`); return []; },
  gems221(c, s, h){ const r = h.roll(1); h.rec('The handful of gems: one die and 2', r, 6, 2); const n = r[0] + 2; h.addItem(c, `Gems worth ${n} Gold Pieces`); return []; },
  /* poison */
  pois(c, s, h){ const F = F0(c); const b = num(F.pois); F.pois = s.set != null ? s.set : Math.max(0, b + num(s.n)); if(F.pois !== b) h.say(c, `POISON ${F.pois}${F.pois > b ? ' (+' + (F.pois - b) + ')' : ''}.`); if(F.pois >= 18) return [end('dead', 'Your POISON score has reached 18: the toxins in your blood kill you.')]; return []; },
  halfSt(c, s, h){ const n = Math.ceil(num(c.stI) / 2); h.chg(c, 'st', n, {why:s.why || 'the potion'}); return []; },
  waters355(c, s, h){ const F = F0(c); h.chg(c, 'st', Math.ceil(num(c.stI) / 2), {why:'the Waters of Life'}); h.chg(c, 'sk', 2, {why:'the Waters of Life'}); h.chg(c, 'lk', 2, {why:'the Waters of Life'}); F.pois = Math.floor(num(F.pois) / 2); h.say(c, `POISON ${F.pois}.`); return []; },
  eat1(c, s, h){ if(num(c.prov) > 0){ c.prov--; h.say(c, `You eat a meal (${c.prov} left).`); h.chg(c, 'st', 4, {why:'a meal'}); return []; } h.chg(c, 'st', -num(s.lose), {why:'no meal to eat'}); if(num(c.st) <= 0) return [end('dead', 'Without food your strength gives out.')]; return []; },
  nextFight(c, s, h){ const F = F0(c); F._skNext = num(F._skNext) + num(s.n); return []; },
  sharp341(c, s, h){ const w = c.sorW; if(w){ w.atk = num(w.atk) + 1; h.say(c, `Your ${w.n} is sharper: +1 to your Attack Strength from now on.`); } return []; },
  /* the book's hidden numbers: a number typed and checked */
  pz(c, s, h){ const a = PZA[s.key]; return [{t:'num', q:s.q, k:'pzv', min:1, max:999, btn:'Turn to it', simAns:a}, fT('pz2', s, [String(a)].concat(PZF[s.key] ? [String(PZF[s.key])] : []))]; },
  pz2(c, s, h){ const v = num(F0(c).pzv), a = PZA[s.key]; if(v === a) return [to(a)]; h.say(c, `Paragraph ${v} makes no sense here.`); const f = PZF[s.key]; return f ? [to(f)] : [end('dead', 'You cannot work it out, and your quest fails here.')]; },
  ans29(c){ return [ch('‘How many hazards must a dead person face on the journey through the underworld?’', ['You know the answer: turn to that paragraph', [pz(29, 'How many hazards?')]], ['You do not know: say just anything', 361])]; },
  ans95(c){ return [ch('‘Who is the Ferryman of the Gods and Lord of Rivers?’', ['You know the name: turn to its number (A = 1, B = 2 … Z = 26, added up)', [pz(95, 'The name as a number')]], ['You do not know', 262])]; },
  ans175(c){ return [ch('‘Who designed and built the tomb of the evil one whom you seek?’', ['You know the name: turn to its number (A = 1, B = 2 … Z = 26, added up)', [pz(175, 'The name as a number')]], ['You do not know', 262])]; },
  ans198(c){ return [ch('‘Twice upon the door to knock, thrice upon the door unlock.’', ['You know how many times to knock: turn to that paragraph', [pz(198, 'How many knocks?')]], ['You do not know: press on into the tomb', 374])]; },
  ans333(c){ return [ch('Lopar’s riddle.', ['You know the answer: turn to its number (A = 1, B = 2 … Z = 26, added up)', [pz(333, 'The answer as a number')]], ['You cannot solve it', 161])]; },
  ans349(c){ return [ch('The ghost’s problem of the pyramid of stone blocks.', ['Call out the answer (turn to that paragraph)', [pz(349, 'How many blocks?')]], ['You do not know, or do not want to waste time here', 154])]; },
  ans378(c){ return [ch('Brandishing the statuette has no effect. Can you invoke its power?', ['You know the god’s name: turn to its number (A = 1, B = 2 … Z = 26, added up)', [pz(378, 'The name as a number')]], ['You do not know it: draw your sword', 143])]; },
  map346(c){ const F = F0(c); return [ch('The carved map and its Djaratian inscription.', ['Translate the inscription (hieroglyphs: take 20 from this paragraph)', 326, 'f:hiero'], ['You know how many kilometres it is to the tomb: turn to that paragraph', [pz(346, 'How many kilometres?')]], ['You cannot work it out', [end('dead', 'You have no idea where to look for the tomb, and many will suffer the Curse of Akharis.')]])]; },
  sun241(c){ const F = F0(c); return [ch('Charms against the Mummies.', ['You are wearing a Sun Talisman: turn to its rays multiplied by eight', [pz(241, 'Rays times eight')], () => hasI(c, 'Sun Talisman') && !F.sunUsed], ['Fight them with fire', 18, 'fireAny'], ['Fight them with your sword', 51])]; },
  falcon121(c){ return [ch('A demonic jackal-spirit forms in the smoke.', ['You have a Falcon Breastplate: turn to the number of its feathers', [pz(121, 'How many feathers?')], 'has:Falcon Breastplate'], ['You have not', 107, '!has:Falcon Breastplate'])]; },
  ankh336(c){ return [ch('The statue of Sithera comes to life.', ['You have an ankh: turn to its precious stones multiplied by twelve', [pz(336, 'Stones times twelve')], 'has:Golden ankh'], ['You do not have an ankh', 73, '!has:Golden ankh'])]; },
  key364(c){ const k = hasI(c, 'Golden key') || hasI(c, 'Large Bronze Key'); return [ch('The ornate door with its golden lock.', ['You have a key: turn to the number of hieroglyphs inscribed on it', [pz(364, 'How many hieroglyphs?')], () => k], ['You have no key', [end('dead', 'No amount of force will move the great stone door: at the last hurdle you have failed.')]])]; },
  /* paragraphs reached by the rules of 6, 27, 133 and 150 */
  sphinx290(c){ return [ch('The Sphinx speaks to you in ancient Djaratian.', ['You understand it (the Wisdom of Khunam: add 30)', 320, 'f:khunam'], ['You do not', 262, '!f:khunam'])]; },
  ghost319(c){ return [ch('The ghost mumbles over and over in ancient Djaratian.', ['You understand it (the Wisdom of Khunam: add 30)', 349, 'f:khunam'], ['Leave the ghost to its mumblings', 154])]; },
  fangs254(c){ return [ch('The Fangs of Sithera: the spiked roof descends!', ['You know the way out (halve the number of this paragraph)', 127, 'f:fangs'], ['Ram one of the doors', 188], ['Try to jam the descending ceiling', 66], ['Search for a release mechanism', 362])]; },
  fangs362(c){ return [{t:'luck', q:'Search for the release: Test your Luck', y:[fn('skT', {q:'And Test your Skill', y:[to(127)], n:[end('dead', 'The spiked roof crushes you in the Fangs of Sithera.')]})], n:[fn('skT', {q:'And Test your Skill (you must be both Lucky and successful)', y:[end('dead', 'The spiked roof crushes you in the Fangs of Sithera.')], n:[end('dead', 'The spiked roof crushes you in the Fangs of Sithera.')]})]}]; },
  /* Lopar, Rhehotep and Cranno */
  lopar194(c){ const F = F0(c), o = []; F.l194 = F.l194 || {};
    if(hasI(c, 'Papyrus Scroll') && !F.l194.s) o.push(['Show him the Papyrus Scroll (its five columns times thirty)', [flag('l194', Object.assign({}, F.l194, {s:1})), to(150)]]);
    if(hasI(c, 'Statuette of a god') && !F.l194.g) o.push(['Show him the statuette (its nine bands times thirty)', [flag('l194', Object.assign({}, F.l194, {g:1})), to(270)]]);
    if(hasI(c, 'Golden ankh') && !F.l194.a) o.push(['Show him the golden cross (its twelve stones times thirty)', [flag('l194', Object.assign({}, F.l194, {a:1})), to(360)]]);
    o.push(['Lie down beside the fire and sleep', 76]); return [ch('Which of your items will you show Lopar? (He can tell you more only of an item with a number.)', ...o)]; },
  rhe286(c){ const F = F0(c), q = F.rheQ || [], n = q.length; if(n >= 2) return [note('You have asked Rhehotep two questions.'), to(225)];
    const L = [['Guards and monsters in the tomb', 101], ['Traps you may encounter', 27], ['Charms you might need', 133], ['The Cult of the Cobra', 334], ['Akharis', 365]].filter(x => !q.includes(x[1]));
    return [ch(`Ask Rhehotep about one of these (${n === 0 ? 'two questions' : 'one more'}).`, ...L.map(x => [x[0], [flag('rheQ', q.concat([x[1]])), to(x[1])]]))]; },
  cranno339(c){ const F = F0(c), GIVE = ['Brass Telescope', 'Healing Draught', 'Oil of Lotus', 'Crystal Pyramid'];
    const PICK = [['Papyrus Scroll', 74], ['Carved Bone Horn', 128], ['Old Lamp', 354], ['Statuette of a god', 312], ['Large Bronze Key', 224], ['Sealed Black Bottle', 265]];
    if(num(F.crPick) > 0){ const o = PICK.filter(p => !hasI(c, p[0]) && !(F.crGot || []).includes(p[0])).map(p => [p[0], [fn('crGet', {n:p[0]}), to(p[1])]]); return [ch(`Choose ${F.crPick === 2 ? 'two items' : 'one more item'} from Cranno’s collection.`, ...o)]; }
    const g = GIVE.filter(x => hasI(c, x)), o = [];
    if(!F.crDone) for(const x of g) o.push([`Trade your ${x} for two of his items`, [fn('crGive', {n:x})]]);
    o.push(['Thank Cranno and leave the Theatre of the Gods', 8]); return [ch(F.crDone ? 'You have traded with Cranno.' : 'Cranno would swap two of his pieces for a Brass Telescope, a Healing Draught, some Oil of Lotus or a Crystal Pyramid.', ...o)]; },
  crGive(c, s, h){ const F = F0(c); if(s.n === 'Healing Draught') delete F.tots; h.dropItem(c, s.n); F.crDone = 1; F.crPick = 2; F.crGot = []; return [fn('cranno339')]; },
  crGet(c, s, h){ const F = F0(c); h.addItem(c, s.n); F.crPick = num(F.crPick) - 1; F.crGot = (F.crGot || []).concat([s.n]); if(s.n === 'Old Lamp') F.lampOil = 1; return []; },
  /* the markets of Rimon */
  shop112(c){ const F = F0(c), o = [], g = num(c.gold); if(!F.jer112){ return [gold(30), flag('jer112'), note('Jerran hands you a bag of 30 Gold Pieces.'), fn('shop112')]; }
    const B = (lab, p, steps, ok) => { if(ok !== false && g >= p) o.push([`${lab} (${p} gp)`, [gold(-p)].concat(steps, [fn('shop112')])]); };
    B('Rope and Grapple', 3, [item('Rope and Grapple')], !hasI(c, 'Rope and Grapple'));
    B('A meal of Provisions', 1, [prov(1)]);
    B('Lantern and a skin of oil', 2, [item('Lantern', 'Skin of oil')], !hasI(c, 'Lantern'));
    B('Another skin of oil', 1, [item('Skin of oil')], hasI(c, 'Lantern'));
    B('Healing Draught (three tots)', 5, [item('Healing Draught'), flag('tots', 3)], !hasI(c, 'Healing Draught'));
    B('Anti-Poison', 4, [item('Anti-Poison'), flag('bAP')], !F.bAP);
    B('Brass Telescope', 5, [item('Brass Telescope'), flag('bBT')], !F.bBT);
    B('Firepowder', 4, [item('Firepowder'), flag('bFP')], !F.bFP);
    B('A torch', 1, [item('Torch'), {t:'count', k:'bT'}], num(F.bT) < 3);
    o.push(['Look at the more unusual wares of the richer merchants', 15, () => num(c.gold) > 0]);
    o.push(['Leave the market and set off on your quest', 242]);
    return [ch(`The markets of Rimon. You have ${g} Gold Pieces.`, ...o)]; },
  shop15(c){ const g = num(c.gold), o = [], W = [['Oil of Lotus', 4, 155], ['Two Yokka Eggs', 6, 291], ['Sandworm’s Tooth', 6, 328], ['Alabaster Scarab', 7, 41], ['Crystal Pyramid', 5, 209]];
    for(const [n, p, s] of W){ const nm = n === 'Two Yokka Eggs' ? 'Yokka Egg' : n; if(g >= p && !F0(c)['b15' + s]) o.push([`${n} (${p} gp)`, [gold(-p), flag('b15' + s)].concat(n === 'Two Yokka Eggs' ? [item('Yokka Egg', 'Yokka Egg')] : n === 'Oil of Lotus' || n === 'Alabaster Scarab' || n === 'Crystal Pyramid' ? [] : [item(nm)], [to(s)])]); }
    o.push(['Leave the market and set out on your quest', 242]); return [ch(`The merchants’ rarer wares. You have ${g} Gold Pieces.`, ...o)]; },
  /* fire */
  burnClear(c, s, h){ const F = F0(c); const x = hasI(c, 'Skin of oil') ? 'Skin of oil' : 'Torch'; h.dropItem(c, x); F.burned22 = 1; h.say(c, `You use a ${x} to clear the way.`); return []; },
  useFire(c, s, h){ const L = fireList(c); if(!L.length) return []; if(L.length === 1){ h.dropItem(c, L[0]); h.say(c, `You use: ${L[0]}.`); return []; }
    return [ch('Which fire source will you use?', ...L.map(x => [x, [drop(x)]]))]; },
  useFire81(c, s, h){ const L = ['Firepowder', 'Yokka Egg'].filter(x => hasI(c, x)); if(L.length === 1){ h.dropItem(c, L[0]); return []; } return [ch('Which will you use?', ...L.map(x => [x, [drop(x)]]))]; },
  thr(c, s, h){ const F = F0(c), k = s.k, n = num(F[k + 'N']), dn = num(F[k + 'K']); const L = fireList(c, {noTorch:!!s.noTorch});
    if(dn >= n) return A(s.all);
    if(!L.length) return [note('You have no fire sources left to throw.')].concat(A(s.rest));
    return [ch(`${s.who || 'Foes'} destroyed by fire: ${dn} of ${n}. Throw a fire source at the next?`, ...L.map(x => [`Throw a ${x}`, [drop(x), fn('skT', {q:`Your ${x}: Test your Skill`, y:[{t:'count', k:k + 'K'}, note('It bursts into flames and is destroyed.')], n:[note('You miss.')]}), thr(k, s)]]), ['Stop throwing', A(s.rest)])]; },
  fire18(c){ const F = F0(c); F.mumN = 15 - num(F.mumK0); F.mumK = 0;
    return [ch('Fire against the Mummy horde.', ['Fight with a torch (−1 Attack Strength, 4 damage a wound)', [flag('torchW'), to(138)], 'has:Torch'], ['Throw fire sources at them, one by one', [thr('mum', {who:'Mummies', all:[fn('mumFold'), to(138)], rest:[fn('mumFold'), to(138)]})], () => fireList(c).length > 0], ['Give up fire', 138])]; },
  mumFold(c){ const F = F0(c); F.mumK0 = num(F.mumK0) + num(F.mumK); F.mumK = 0; return []; },
  sun192(c, s, h){ const F = F0(c); F.sunUsed = 1; return [{t:'roll', d:'1d6+2', k:'_sun', q:'The Sun Talisman’s beam: one die and 2 Mummies destroyed', tbl:[[1, 99, [fn('sun192b')]]]}]; },
  sun192b(c, s, h){ const F = F0(c); F.mumK0 = num(F.mumK0) + num(F._sun); h.say(c, `${F._sun} Mummies burst into flames.`); return [ch('The talisman’s power is spent.', ['Attack the rest with fire', 18, 'fireAny'], ['Attack with your sword', 51])]; },
  mum138(c, s, h){ const F = F0(c), n = Math.max(0, 15 - num(F.mumK0)), tw = F.torchW && hasI(c, 'Torch'); delete F.torchW; const out = [note(`${n} Mummies are left to fight, one at a time.`)];
    for(let i = 0; i < n; i++) out.push(fight(foe(`Mummy ${i + 1 + 15 - n}`, 9, 12), Object.assign({rounds:9, after:236}, tw ? {skMod:-1, dmg:4} : {})));
    out.push(to(367)); return out; },
  fire25(c){ const F = F0(c); F.anN = 3; F.anK = 0;
    return [ch('Fire against the mummified animals.', ['Fight with a torch (−1 Attack Strength, 4 damage a wound)', [flag('torchW'), to(163)], 'has:Torch'], ['Throw fire sources at them, one by one', [thr('an', {who:'Animals', all:[to(147)], rest:[to(163)]})], () => fireList(c).length > 0])]; },
  anim163(c, s, h){ const F = F0(c), k = num(F.anK), tw = F.torchW && hasI(c, 'Torch'); delete F.torchW; delete F.anK; delete F.cobraBit;
    const all = [foe('Jackal Mummy', 5, 5), foe('Tiger Mummy', 8, 8), foe('Cobra Mummy', 6, 4)].slice(k); if(!all.length) return [to(147)];
    return [fight(all, Object.assign({mode:'all', front:2, onWound:'cobra163', win:[fn('cobra163w'), to(147)]}, tw ? {skMod:-1, dmg:4} : {}))]; },
  fire269(c){ return [{t:'roll', d:'1d6+2', k:'mumN', q:'How many Mummies stand in your way: one die and 2'}, fn('fire269b')]; },
  fire269b(c){ const F = F0(c); F.mumK = 0; F.m325 = 1;
    return [ch(`${num(F.mumN)} Mummies stand in your way.`, ['Fight with a torch (−1 Attack Strength, 4 damage a wound)', [flag('torchW'), to(325)], 'has:Torch'], ['Throw fire sources at them, one by one', [thr('mum', {who:'Mummies', all:[ch('You break through the Mummies’ ranks.', ['Run to the shrines', 295], ['Run to the Temple of Sithera', 395])], rest:[to(325)]})], () => fireList(c).length > 0])]; },
  mum325(c, s, h){ const F = F0(c); if(!F.m325) return [{t:'roll', d:'1d6+2', k:'mumN', q:'How many Mummies you must get past: one die and 2'}, fn('mum325b')]; return [fn('mum325b')]; },
  mum325b(c, s, h){ const F = F0(c), n = num(F.mumN), k = num(F.mumK), tw = F.torchW && hasI(c, 'Torch'); delete F.torchW; delete F.m325; delete F.mumK;
    const L = [['Ancient Mummy', 7, 9], ['Festering Mummy', 8, 8], ['Denu of Tezra', 8, 10], ['Lord Sarroth', 9, 12], ['Zoth-Lar', 9, 11], ['Crowned Mummy', 8, 11], ['Decayed Mummy', 7, 10], ['Ptahnem the Mighty', 10, 12]].slice(k, n);
    const out = L.map(x => fight(foe(x[0], x[1], x[2]), Object.assign({rounds:9, after:399}, tw ? {skMod:-1, dmg:4} : {})));
    out.push(ch('You make good your escape before they can come back to life.', ['To the shrines', 295], ['To the black pyramid', 395])); return out; },
  /* the swarm, the asps and other harms */
  swarmFire108(c, s, h){ const L = ['Firepowder', 'Yokka Egg'].filter(x => hasI(c, x)); return [ch('Which will you throw?', ...L.map(x => [x, [drop(x), fn('skT', {q:`Throw the ${x}: Test your Skill`, y:[fn('preDmg', {n:'1d6'})], n:[note('You miss.')]})]]))]; },
  preFire(c, s, h){ const L = ['Firepowder', 'Yokka Egg'].filter(x => hasI(c, x)); return [ch('Which will you use first?', ...L.map(x => [x, [drop(x), fn('skT', {q:`Throw the ${x}: Test your Skill`, y:[fn('preDmg', {n:'1d6'})], n:[note('You miss.')]})]]), ['Use nothing more', []]), to(s.to)]; },
  preDmg(c, s, h){ return [{t:'roll', d:'1d6', k:'_pre', q:'The damage it does: one die', tbl:[[1, 6, [fn('preDmg2')]]]}]; },
  preDmg2(c, s, h){ const F = F0(c); F.preDmg = num(F.preDmg) + num(F._pre); h.say(c, `${F._pre} from its Stamina when the fight begins.`); return []; },
  asps99(c, s, h){ const r = h.roll(1), n = r[0] + 1; h.rec('The asps: one die and 1 bites', r, 6, 1); h.chg(c, 'st', -n, {why:`${n} snake bites`}); if(num(c.st) <= 0) return [end('dead', 'The venomous asps kill you.')]; return [fn('pois', {n:Math.floor(n / 2)}), to(186)]; },
  asps111(c, s, h){ const o = [];
    if(fireList(c, {noEgg:1, noFp:1}).length) o.push(['Clear a safe path with fire again (a skin of oil or a torch)', [fn('burnClear'), to(54)]]);
    o.push(['Run for it through the asps', [fn('asps111b')]]); return [ch('Back across the asps’ nest.', ...o)]; },
  asps111b(c, s, h){ const r = h.roll(1); h.rec('The asps’ bites: one die', r, 6, 0); h.chg(c, 'st', -r[0], {why:'snake bites'}); if(num(c.st) <= 0) return [end('dead', 'The venomous asps kill you.')]; return [fn('pois', {n:Math.floor(r[0] / 2)}), to(54)]; },
  scroll186(c){ return [ch('Scorpions crawl over the scroll in the iron box.', ['Take the scroll (Test your Skill)', [fn('skT', {q:'Lift out the scroll: Test your Skill', y:[to(200)], n:[{t:'roll', d:'1d6', k:'_sc', q:'The scorpions sting: one die, halved and rounded up', tbl:[[1, 6, [fn('sc186')]]]}]})]], ['Leave the scroll and leave the room', 111])]; },
  sc186(c, s, h){ return [fn('pois', {n:Math.ceil(num(F0(c)._sc) / 2)}), to(200)]; },
  eggs49(c, s, h){ const n = cnt(c, 'Yokka Egg'); for(let i = 0; i < n; i++) h.dropItem(c, 'Yokka Egg'); return [{t:'stD', d:n + 'd6', q:`${n} Yokka Egg${n > 1 ? 's' : ''} hatch on you: ${n} dice of damage`, why:'the fiery Yokka Birds'}, to(202)]; },
  waters64(c, s, h){ return [{t:'roll', d:'1d6', k:'_w64', q:'The Waters of Life burn Akharis: one die', tbl:[[1, 6, [fn('w64b')]]]}]; },
  w64b(c, s, h){ const F = F0(c); F.akhSt = num(F.akhSt) + num(F._w64); h.say(c, `Akharis loses ${F._w64} Stamina.`); return [to(215)]; },
  akhAdd(c, s, h){ const F = F0(c); F.akhSk = num(F.akhSk) + num(s.sk); F.akhSt = num(F.akhSt) + num(s.st); h.say(c, `Akharis: Skill −${s.sk}, Stamina −${s.st}.`); return []; },
  jars118(c, s, h){ const F = F0(c), n = cnt(c, 'Earthenware jar'); for(let i = 0; i < n; i++) h.dropItem(c, 'Earthenware jar'); F.akhSt = num(F.akhSt) + n; F.akhSk = num(F.akhSk) + Math.floor(n / 2); h.say(c, `You smash ${n} jar${n > 1 ? 's' : ''}: Akharis Stamina −${n}${n >= 2 ? `, Skill −${Math.floor(n / 2)}` : ''}.`);
    return [ch('While Akharis is weakened:', ['Attack him with fire', 330], ['Use the Waters of Life', 64, 'has:Waters of Life'], ['Use a charm against him', 85], ['Try to remove his death-mask', 293], ['Try to destroy the sarcophagus', 257], ['Use your sword', 97])]; },
  sarc257(c, s, h){ const a = akh(c); return [fight(foe('Akharis', a.sk, a.st), {rounds:4, after:[fn('sarcB')], win:336})]; },
  sarcB(c, s, h){ const F = F0(c), a = akh(c); F.akhSt = num(F.akhSt) + Math.max(0, a.st - num(F._foeSt)); h.say(c, 'You get past Akharis and run up the dais steps to the sarcophagus.');
    return [ch('How will you destroy the sarcophagus?', ['Use your Firepowder', [drop('Firepowder'), to(373)], 'has:Firepowder'], ['Push it off the dais (four dice against your Stamina)', [fn('d3st', {dice:4, q:'Push the sarcophagus: four dice against your Stamina', y:373, n:97})]])]; },
  mask293(c, s, h){ const a = akh(c); return [fight(foe('Akharis', a.sk, a.st), {skMod:-3, noDmg:1, onRound:'mask293r', flee:{to:[fn('mask293q')], free:1, label:'Give up trying for the death-mask'}, win:336})]; },
  mask293r(c, st, f, h){ const as = f.as; if(as && as.rnd === f.rnd && as.you - as.them[0] >= 3) return [to(203)]; },
  mask293q(c){ return [ch('Another method.', ['Try to destroy the sarcophagus', 257], ['Attack Akharis with your sword', 97])]; },
  scorp242(c){ return [fight([foe('Giant Scorpion (left claw)', 10, 10), foe('Giant Scorpion (right claw)', 10, 10)], {mode:'all', shared:1, key:'sc242', foeAt:{v:22, to:[fn('sc242m')]}, win:345})]; },
  sc242m(c, s, h){ const F = F0(c); F._mid = F._mid || {}; F._mid.sc242 = {foes:(F._foeSts || []).slice(), champs:[], allies:[], rnd:num(F._fRounds)}; if(!(F._foeSts || []).some(x => x > 0)){ delete F._mid.sc242; return [to(345)]; } h.say(c, 'An Attack Strength of 22: the Scorpion grabs you.'); return [to(137)]; },
  ret242(c){ return [to(242)]; },
  lance102(c, s, h){ const r = h.roll(4), y = r[0] + r[1] + num(c.sk), t = r[2] + r[3] + 7; h.rec('The charge: your Attack Strength, then the old man’s (Skill 7)', r, 6, 0, y > t ? 'You are faster' : y < t ? 'He is faster' : 'The same: again'); h.say(c, `You ${y}, the old man ${t}.`); F0(c).fernAtt = 1; return y > t ? [to(10)] : y < t ? [to(211)] : [fn('lance102')]; },
  caarth307(c, s, h){ const r = h.roll(4), y = r[0] + r[1] + num(c.sk), t = r[2] + r[3] + 10; h.rec('The fireball: your Attack Strength, then the sorcerer’s (Skill 10)', r, 6, 0, y > t ? 'You are faster' : y < t ? 'He is faster' : 'The same: again'); h.say(c, `You ${y}, the sorcerer ${t}.`); return y > t ? [to(267)] : y < t ? [to(335)] : [fn('caarth307')]; },
  lightUse(c, s, h){ const F = F0(c); if(hasI(c, 'Old Lamp')){ h.say(c, 'You light the Old Lamp.'); return []; } if(hasI(c, 'Lantern') && hasI(c, 'Skin of oil')){ h.dropItem(c, 'Skin of oil'); h.say(c, 'You light your lantern: one skin of oil used.'); return []; } if(hasI(c, 'Torch')){ F.torchLight = 1; h.say(c, 'You light a torch to see by.'); } return []; },
  cyc181(c){ const o = [];
    if(hasI(c, 'Firepowder') || hasI(c, 'Yokka Egg')) o.push(['Throw Firepowder or a Yokka Egg', [fn('preFire1')]]);
    if(!o.length) o.push(['Throw rocks at it', [fn('skT', {q:'Throw a rock: Test your Skill', y:[{t:'roll', d:'1d6', q:'Where the rock hits: one die', tbl:[[6, 6, [to(199)]], [1, 5, [fn('cycPre', {n:2}), to(248)]]]}], n:[note('You miss, but you attract its attention.'), to(248)]})]]);
    return [ch('Distract the Cyclops.', ...o)]; },
  preFire1(c){ const L = ['Firepowder', 'Yokka Egg'].filter(x => hasI(c, x)); return [ch('Which will you throw?', ...L.map(x => [x, [drop(x), fn('skT', {q:`Throw the ${x}: Test your Skill`, y:[fn('preDmg', {n:'1d6'})], n:[note('You miss.')]}), to(248)]]))]; },
  cycPre(c, s, h){ const F = F0(c); F.preDmg = num(F.preDmg) + num(s.n); return []; },
  pyr283(c){ const p = hasI(c, 'Crystal Pyramid'); return [{t:'roll', d:p ? '1d6+1' : '1d6', q:`The power of the pyramid: one die${p ? ', adding 1 for your Crystal Pyramid' : ''}`, tbl:[[1, 2, [to(327)]], [3, 4, [to(392)]], [5, 99, [to(341)]]]}]; },
  snap272(c){ return [{t:'roll', d:'1d6+6', k:'_sn', q:'How many Snapperfish: one die and 6, halved and rounded up'}, fn('snap272b')]; },
  snap272b(c, s, h){ const n = Math.ceil(num(F0(c)._sn) / 2); h.say(c, `${n} Snapperfish attack.`); const out = []; for(let i = 0; i < n; i++) out.push(fight(foe(`Snapperfish ${i + 1}`, 6, 2), {postRound:'snap'}));
    out.push(R6([[1, 3, 287], [4, 6, 69]], 'You go on: roll one die')); return out; },
  snap280(c){ return [fight(foe('First Snapperfish', 6, 2), {skMod:-1, postRound:'snap'}), fight(foe('Second Snapperfish', 6, 2), {skMod:-1, postRound:'snap'}), fight(foe('Third Snapperfish', 6, 3), {skMod:-1, postRound:'snap'}), to(4)]; },
  climb391(c){ const fail = k => [flag('climbF', k), to(279)];
    return [fn('skT', {q:'The climb, first stretch: Test your Skill', y:[fn('skT', {q:'The climb, second stretch: Test your Skill', y:[fn('skT', {q:'The climb, last stretch: Test your Skill', y:[to(333)], n:fail(3)})], n:fail(2)})], n:fail(1)})]; },
  fall279(c){ const k = num(F0(c).climbF) || 1; return [to(k === 1 ? 17 : k === 2 ? 93 : 207)]; },
  jar3(c){ return [ch('A small earthenware jar holds a bundle of preserving bandages.', ['Take the earthenware jar', [item('Earthenware jar')]], ['Leave it', []])]; },
  jar36(c){ return [ch('The cultist’s earthenware jar holds a mummified object.', ['Take the earthenware jar', [item('Earthenware jar')]], ['Leave it', []])]; },
  croc48(c){ const F = F0(c); if(!F.croc48){ return [flag('croc48'), fight([foe('First Crocodile', 8, 7), foe('Second Crocodile', 7, 8)], {skMod:-1, win:287})]; }
    return [R6([[1, 3, [fight(foe('Crocodile', 8, 7), {skMod:-1, win:287})]], [4, 5, [fight([foe('First Crocodile', 8, 7), foe('Second Crocodile', 7, 8)], {skMod:-1, win:287})]], [6, 6, [to(287)]]], 'More crocodiles guard these corridors: roll one die')]; },
  caarth50w(c, s, h){ const L = c.g.lastFight || {}; if(!num(L.lost)){ h.chg(c, 'lk', 1, {why:'no harm from the Caarth'}); return [to(231)]; } return [R6([[6, 6, 158], [1, 5, 231]], 'The Caarth’s venom: roll one die')]; },
  cobra163w(c, s, h){ return F0(c).cobraBit ? [fn('pois', {n:1})] : []; },
  golemLk(){ return []; },
  /* fight hooks (onRound, onWound, postRound) */
  poisOnce(c, st, f, r, h){ if(st._p1) return null; st._p1 = 1; const F = F0(c); F.pois = num(F.pois) + 1; h.say(c, `The poisoned blade: POISON ${F.pois}.`); if(F.pois >= 18){ c.st = 0; h.say(c, 'Your POISON score has reached 18: the toxins kill you.'); } return null; },
  pois1(c, st, f, r, h){ const F = F0(c); F.pois = num(F.pois) + 1; h.say(c, `POISON ${F.pois}.`); if(F.pois >= 18){ c.st = 0; h.say(c, 'Your POISON score has reached 18: the toxins kill you.'); } return null; },
  pois2(c, st, f, r, h){ const F = F0(c); F.pois = num(F.pois) + 2; h.say(c, `The terrible bite: POISON ${F.pois}.`); if(F.pois >= 18){ c.st = 0; h.say(c, 'Your POISON score has reached 18: the toxins kill you.'); } return null; },
  cobra163(c, st, f, r, h){ const p = f.pend || {}; const x = f.foes.find(y => y.id === p.from); if(x && /Cobra/.test(x.n)) F0(c).cobraBit = 1; return null; },
  gripR(c, st, f, h){ if(!f._free && f.wonRow >= 2){ f._free = 1; h.say(c, 'You break free of the strangling grip: from now on you can wound him.'); } },
  row177(c, st, f, h){ const L = f.last; for(const x of f.foes){ if(L && L.t === 'hit' && L.id === x.id){ x._rw = x._rp === f.rnd - 1 ? num(x._rw) + 1 : 1; x._rp = f.rnd; if(x._rw >= 2 && x.st > 0){ x.st = 0; h.say(c, `Two rounds in a row: the spell breaks and ${x.n} collapses into bones.`); } } } },
  one363(c, st, f, h){ if(f.foes.some(x => x.st <= 0)) return [to(214)]; },
  sting202(c, st, f, r, h){ const L = f.last; if(!r){ if(L && L.t === 'wound') return {label:'Polearm or sting? Roll one die (5 or 6, the sting)', n:1}; return null; }
    if(r[0] >= 5){ const F = F0(c); F.pois = num(F.pois) + 1; h.say(c, `The sting: POISON ${F.pois}.`); if(F.pois >= 18) return {end:[end('dead', 'Your POISON score has reached 18.')]}; } return null; },
  strangle227(c, st, f, r, h){ const L = f.last;
    if(!r){ if(st._held && L && L.t === 'hit'){ st._held = 0; h.say(c, 'You strike and break free of its grip.'); return null; }
      if(st._held){ h.chg(c, 'st', -st._held, {why:'the strangling grip'}); if(num(c.st) <= 0) return {end:[end('dead', 'The Tomb Stalker strangles you.')]}; return null; }
      if(f.lostRow >= 2 && !st._held) return {label:'The Tomb Stalker grabs your neck: one die of damage', n:1}; return null; }
    st._held = r[0]; h.chg(c, 'st', -r[0], {why:'the strangling grip'}); if(num(c.st) <= 0) return {end:[end('dead', 'The Tomb Stalker strangles you.')]}; return null; },
  bite268(c, st, f, r, h){ const L = f.last; if(!r){ if(L && L.t === 'wound') return {label:`The Death Spider’s bite: two dice against your POISON of ${num(F0(c).pois)}`, n:2}; return null; }
    if(r[0] + r[1] <= num(F0(c).pois)) return {end:[to(59)]}; const F = F0(c); F.pois = num(F.pois) + 1; h.say(c, `POISON ${F.pois}.`); if(F.pois >= 18) return {end:[end('dead', 'Your POISON score has reached 18.')]}; return null; },
  tail306(c, st, f, r, h){ const L = f.last; if(!r){ if(L && L.t === 'wound') return {label:'The Giant Lizard: roll one die (6, its tail)', n:1}; return null; }
    if(r[0] === 6){ h.chg(c, 'st', -2, {why:'the lizard’s tail'}); h.say(c, 'It knocks you over; while you get up it strikes unopposed.'); h.chg(c, 'st', -2, {why:'an unopposed strike'}); if(num(c.st) <= 0) return {end:[end('dead', 'The Giant Lizards kill you.')]}; } return null; },
  tongue324(c, st, f, r, h){ const L = f.last; if(!r){ if(L && L.t === 'wound') return {label:'The Rasaur: roll one die (4 to 6, its tongue)', n:1}; return null; }
    if(r[0] >= 4){ h.chg(c, 'st', -1, {why:'the poison tongue'}); const F = F0(c); F.pois = num(F.pois) + 1; h.say(c, `POISON ${F.pois}.`); if(num(c.st) <= 0 || F.pois >= 18) return {end:[end('dead', 'The Rasaur kills you.')]}; } return null; },
  drain359(c, st, f, r, h){ const L = f.last; if(!r){ if(L && L.t === 'wound') return {label:'Amentut clutches at you: roll one die (6, he drains you)', n:1}; return null; }
    if(r[0] === 6){ h.chg(c, 'st', -1, {why:'Amentut', init:1}); h.chg(c, 'sk', -1, {why:'Amentut', init:1}); f.foes[0].st += 1; h.say(c, `You age; Amentut feeds: his Stamina ${f.foes[0].st}.`); if(num(c.st) <= 0) return {end:[end('dead', 'Amentut drains the last of your life.')]}; } return null; },
  snap(c, st, f, r, h){ const L = f.last; if(!r){ if(L && L.t === 'wound') return {label:'The Snapperfish bite: roll one die (4 to 6, 3 damage)', n:1}; return null; }
    if(r[0] >= 4){ h.chg(c, 'st', -1, {why:'the deep bite'}); if(num(c.st) <= 0) return {end:[end('dead', 'The Snapperfish tear you apart.')]}; } return null; },
  scales(c, st, f, r, h){ const L = f.last; if(!r){ if(L && L.t === 'wound' && L.d > 0) return {label:'Your scales: roll one die (5 or 6, 1 less damage)', n:1}; return null; }
    if(r[0] >= 5){ c.st = num(c.st) + 1; h.say(c, `Your scales turn the edge: 1 less. Stamina ${c.st}.`); } return null; }
};
const EDGED = /Cultist|Fernandez|Caarth|Trapper|Temple Guard|Skeletal Guard|Accursed|High Priestess/;
const book0 = {id:'ff:59', sys:'ff', title:'Curse of the Mummy', series:'Fighting Fantasy', start:'start', S, fn:fnx, potion:false, gold0:5, prov0:0,
  rulings:[
    {k:'r242', q:'The page that begins paragraph 242 is missing from this copy of the book.', why:'The next page carries its end: a Giant Scorpion turns from Jerran’s body to attack you, and the fight.', a:'The guide gives the fight as printed', b:'The guide gives the fight as printed'},
    {k:'r177', q:'Paragraph 177: two consecutive Attack Rounds won “against either” Demonic Servant breaks its spell.', why:'With both fighting you at once, the book does not say whether the two rounds must be won against the same one.', a:'Two rounds in a row against the same Servant', b:'Two rounds in a row against the same Servant'},
    {k:'r355', q:'Paragraph 355: the Waters of Life “reduce your POISON total by half”.', why:'The book does not say how to round an odd number.', a:'Rounded down (you keep the smaller half)', b:'Rounded down (you keep the smaller half)'}],
  kit:['Backpack'], weapon:'Sword',
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], lkA:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, ''], d3st:(c, st) => [st.q, st.dice || 3, ''], jump292:() => ['Leap the chasm: two dice and 6 against your Stamina', 2, ''],
    d6gold:(c, st) => [st.q, 1, ''], gems221:() => ['The gems: one die and 2', 1, ''], asps99:() => ['The asps: one die and 1 bites', 1, ''], asps111b:() => ['The asps’ bites: one die', 1, ''],
    lance102:() => ['The charge: your Attack Strength, then the old man’s', 4, ''], caarth307:() => ['The fireball: your Attack Strength, then the sorcerer’s', 4, '']},
  kitText:'Your sword, a backpack and 5 Gold Pieces. No Provisions, lantern or POISON yet.',
  startLine:'A narrow back street of Rimon, with Jerran Farr.',
  onRoll(c){ const F = F0(c); F.pois = 0; c.gold = 5; c.prov = 0; c.sorW = {n:'Sword', atk:0, dmg:2, sword:true, edge:true}; },
  test(c, t){ const F = F0(c);
    if(t === 'light') return lightOK(c); if(t === 'fireAny') return fireList(c).length > 0 || hasI(c, 'Torch'); if(t === 'fireClear') return hasI(c, 'Skin of oil') || cnt(c, 'Torch') > (F.torchLight ? 1 : 0);
    if(t === 'fire62' || t === 'fire108' || t === 'fire139') return hasI(c, 'Firepowder') || hasI(c, 'Yokka Egg');
    if(t === 'fire135') return fireList(c).length > 0; if(t === 'charm103') return true; if(t === 'noneOf85') return !hasI(c, 'Bronze Rattle') && !hasI(c, 'Iron Wand') && !hasI(c, 'Book of the Dead');
    if(t === 'goldAny') return num(c.gold) > 0 || goldItems.some(x => hasI(c, x)) || inv(c).some(x => /^Gems worth/.test(x));
    if(t === 'canFire') return lightOK(c) || fireList(c).length > 0;
    if(/^[a-zA-Z]\w*$/.test(t)) return !!F[t]; },
  fightStart(c, st, f, h){ const F = F0(c), sec = String(c.g.sec); if(st._init) return; st._init = 1;
    if(num(F.preDmg) && f.foes[0]){ f.foes[0].st -= F.preDmg; h.say(c, `Your earlier blow: ${f.foes[0].n} −${F.preDmg}.`); delete F.preDmg; }
    if(F.wine){ delete F.wine; f.skB = num(f.skB) + 1; h.say(c, 'The restorative wine: +1 to your Attack Strength in this fight.'); }
    if(st.fightStart === 'boulder316' && F.b316){ delete F.b316; st.youPhase = {rounds:1, mod:-2}; }
    if(st.fightStart === 'akh97'){ const a = akh(c); f.foes[0].sk = a.sk; f.foes[0].st = a.st; f.foes[0].st0 = a.st; h.say(c, `Akharis: Skill ${a.sk}, Stamina ${a.st}.`); }
    if(['21', '50'].includes(sec)) st.onWound = 'poisOnce'; if(sec === '34'){ st.foeDmg = 3; st.onWound = 'pois2'; } if(['222', '240'].includes(sec)) st.onWound = 'pois1';
    if(F.scales && !st.postRound && f.foes.some(x => EDGED.test(x.n))) st.postRound = 'scales'; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'dmg'){ if(st.grip && f && !f._free) return 0; if(st.fightStart === 'golem143') return 1; return v; }
    if(kind === 'foeDmg'){ let d = v; if(F.tough && !st.noArmor) d -= 1; return Math.max(0, d); }
    return v; },
  fightActs(c, st, f){ const A2 = [], L = f.last; if(st.fightStart === 'golem143' && L && L.t === 'hit' && !L.luck && (f.foes[0] || {}).st > 0)
      A2.push({label:'Test your Luck on that wound: Lucky, 1 more point off the Golem', n:2, run:(c, f, r, h) => { L.luck = 1; const t = r[0] + r[1] + (hasI(c, 'Alabaster Scarab') ? -1 : 0), ok = t <= num(c.lk); c.lk = Math.max(0, num(c.lk) - 1); if(ok){ f.foes[0].st -= 1; h.say(c, `Lucky (${t}): 2 points in all. Golem Stamina ${Math.max(0, f.foes[0].st)}.`); } else h.say(c, `Unlucky (${t}): only the 1 point.`); return null; }});
    const x0 = f.foes.find(y => y.st > 0);
    if(f.rnd === 0 && x0 && !st._thrown) for(const it of ['Yokka Egg', 'Firepowder']) if(hasI(c, it)) A2.push({label:`Throw ${it === 'Yokka Egg' ? 'a Yokka Egg' : 'your Firepowder'} at ${x0.n} before the battle (Test your Skill; on a hit, one die of damage)`, n:3, hint:'The first two dice are the Test of Skill, the third the damage.', run:(c, f, r, h) => { st._thrown = 1; h.dropItem(c, it); const t = r[0] + r[1]; if(t <= num(c.sk)){ x0.st -= r[2]; if(st.shared) f.foes.forEach(y => { y.st = x0.st; }); h.say(c, `${t}: a hit. ${x0.n} −${r[2]}, Stamina ${Math.max(0, x0.st)}.`); } else h.say(c, `${t}: a miss.`); return null; }});
    return A2; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const F = F0(c), o = [], low = num(c.st) < num(c.stI);
    if(low && num(c.prov) > 0) o.push([`Eat a meal (up to 4 Stamina; ${num(c.prov)} left)`, [prov(-1), st(4, 'a meal')]]);
    if(low && num(F.tots) > 0) o.push([`Drink a tot of the Healing Draught (half your Initial Stamina; ${F.tots} left)`, [flag('tots', num(F.tots) - 1), fn('halfSt', {why:'the Healing Draught'})].concat(num(F.tots) === 1 ? [drop('Healing Draught')] : [])]);
    if(num(F.pois) > 0 && hasI(c, 'Anti-Poison')) o.push(['Drink the Anti-Poison (POISON −4)', [drop('Anti-Poison'), fn('pois', {n:-4})]]);
    if(hasI(c, 'Waters of Life') && c.g.sec !== '355') o.push(['Drink the Waters of Life', [drop('Waters of Life'), callTo(355)]]);
    if(hasI(c, 'Sealed Black Bottle') && F.smoke) o.push(['Break the seal of the black bottle and open it', [to(398)]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['POISON', `${num(F.pois)} (18 kills)`]]; if(num(F.tots)) r.push(['Healing Draught', `${F.tots} tot${F.tots > 1 ? 's' : ''}`]);
    const k = ['khunam', 'fangs', 'hiero', 'rhe133'].filter(x => F[x]).map(x => ({khunam:'Wisdom of Khunam (+30)', fangs:'Fangs of Sithera (halve)', hiero:'Hieroglyphs (−20)', rhe133:'Hidden room (−100)'})[x]); if(k.length) r.push(['Know', k.join('; ')]);
    if(F.scales) r.push(['Scales', 'edged blows: 5–6 takes 1 less']); if(F.tough) r.push(['Toughened skin', '1 less from each wound']); if(F.cranno) r.push(['Notes', 'Cranno’s Warning']);
    if(F.oset || F.akhSt || F.akhSk || F.sarcBroke){ const a = akh(c); r.push(['Akharis', `Skill ${a.sk}, Stamina ${a.st}`]); } return r; }
};
for(const k of Object.keys(S)) S[k].s.unshift(flag('v' + k));
S['211'].s.unshift(flag('fernAtt'));
S['204'].s.unshift(flag('inTomb'));
const T2M = {croc48:['287'], shop112:['15', '242'], shop15:['155', '291', '328', '41', '209', '242'], cranno339:['74', '128', '354', '312', '224', '265', '8'], lopar194:['150', '270', '360', '76'], rhe286:['101', '27', '133', '334', '365', '225'],
  fire18:['138'], fire25:['163', '147'], fire269:['325', '295', '395'], mum138:['236', '367'], mum325:['399', '295', '395'], anim163:['147'], sun192:['18', '51'], sun241:['192', '18', '51'], falcon121:['60', '107'], ankh336:['144', '73'], key364:['34'],
  sphinx290:['320', '262'], ghost319:['349', '154'], fangs254:['127', '188', '66', '362'], fangs362:['127'], map346:['326', '20'], ans29:['13', '361'], ans95:['29', '262'], ans175:['95', '262'], ans198:['6', '374'], ans333:['47', '161'], ans349:['286', '154'], ans378:['91', '143'],
  scroll186:['200', '111'], asps99:['186'], asps111:['54'], eggs49:['202'], waters64:['215'], jars118:['330', '64', '85', '293', '257', '97'], sarc257:['336', '373', '97'], mask293:['203', '336', '257', '97'], scorp242:['137', '345'], sc242m:['137', '345'], ret242:['242'],
  lance102:['10', '211'], caarth307:['267', '335'], jump292:['169', '332'], cyc181:['199', '248'], pyr283:['327', '392', '341'], snap272:['287', '69'], snap280:['4'], climb391:['333', '279'], fall279:['17', '93', '207'], caarth50w:['231', '158'], d3st:[], swarmFire108:[]};
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = [...(T2M[x.f] || [])];
    for(const k of ['y', 'n', 'to']){ if(k === 'n' && x.y === undefined) continue; const v = x[k]; if(typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); else if(Array.isArray(v)) v.forEach(z => { if(z && z.t === 'goto') o.push(String(z.to)); }); else if(v && v.t === 'goto') o.push(String(v.to)); }
    if(o.length) x.to2 = [...new Set(o)]; }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
window.BOOKS.ff59 = book0;
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), to(1));
})();
