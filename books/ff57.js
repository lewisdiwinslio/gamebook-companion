/* Paul Mason, Magehunter (Fighting Fantasy 57, Puffin, 1995). Sections 1 to 400.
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
def(1, ch('The castle shakes and masonry crashes down.', ['Risk a breach of etiquette and head for the dungeons', 87], ['Stay where you are', 234]));
def(2, ch('The sharp-eyed fellow looks at the wound.', ['You have the bullet wound', 298, 'meWound'], ['Reinhardt has the bullet wound', 381, '!meWound']));
def(3, flag('abandoned'), note('Reinhardt is carried off: write “abandoned” next to Companion.'), to(251));
def(4, ch('The villagers just stare and jabber in a strange language.', ['Persist in trying to make them understand you', 206], ['Retrace your steps', 369]));
def(5, st(-1, 'the stinging hiss from the Book of Craft'), K('globe5'));
def(6, to(348));
def(7, ch('Your blade slices into his chest.', ['You have a Shauca Scar', 225, 'has:Shauca Scar'], ['You do not', 384, '!has:Shauca Scar']));
def(8, flag('fame'), K('cross'), to(241));
def(9, to(336));
def(10, ch('Crab meat is tasty and nutritious.', ['Eat some of the dead crab', 359], ['Continue along the beach to the left', 64], ['Travel in the opposite direction', 220]));
def(11, gold(67), item('Seven pieces of jewelry', 'Diamond'), luck(94, 278, 'Descend from the lofty peak: Test your Luck'));
def(12, SK(191, 212, 'Suck out the poison: roll two dice; under your Skill succeeds', 1));
def(13, ch('Reinhardt presses gifts on you: a black belt, a jeweled shortsword and an embroidered cloak.', ['Accept the gifts', 77], ['Refuse', 213]));
def(14, end('dead', 'A huge slab of stone crashes down on you.'));
def(15, to(249));
def(16, ch('The white-beard gestures urgently for you to follow him.', ['Go with him', 196], ['Strike out on your own', 357]));
def(17, item('Glass keys'), note('You free Reinhardt from the cell.'), ch('Which way?', ['Go back up the tunnel', 240], ['Continue along it', 179]));
def(18, item('Undyed clothes'), to(110));
def(19, to(91));
def(20, flag('mDead'), ch('Mencius is dead. What will you do with his body?', ['Bury the body', 132], ['Burn the body', 345], ['Throw the body in the river below', 200]));
def(21, K('carpet21'));
def(22, item('Al-Bakbuk’s glass'), ch('Al-Bakbuk advises you to seek out his brother, Al-Haddar, in Kallamehr.', ['Go shopping', 248], ['Try to pick up the trail', 322], ['Head for the city of Kallamehr', 348]));
def(23, luck(292, 197, 'Flee the remaining courtiers: Test your Luck'));
def(24, ch('You tie the wizard’s hands and leave the cave.', ['Go south-west, the way the mage indicated', 118], ['Travel in a different direction', 327]));
def(25, ch('A city to the south and the glimmer of the sea.', ['Walk along the road', 76], ['Make for the coast', 393]));
def(26, end('dead', 'Six merciless killers in the dark: a glorious last battle, but Mencius has escaped your grasp.'));
def(27, item('Wineskin'), to(100));
def(28, ch('Check your Adventure Sheet.', ['You have the word “bandage”', 53, 'f:bandage'], ['The Switch box is ticked', 84, ['!f:bandage', 'f:switch']], ['Neither', 321, ['!f:bandage', '!f:switch']]));
def(29, fight(foe('Mencius', 5, 8), {foeDmg:0.0001, postRound:'blast29', downAt:2, win:[iff('f:reflect', to(124), to(174))], note:'He fights with magic: he never wounds you in the normal way, but his blast costs you 1 Stamina in the first round and 2 in every round after, whoever wins. Bring him to 2 Stamina or less.'}));
def(30, K('bullet', {n:-1}), ch('The creature lies dead.', ['Return to the ruins and search for its lair', 311], ['Make your way to the sea', 264]));
def(31, ch('You come to the city’s principal market square.', ['You have the word “trail”', 349, 'f:trail'], ['You do not', 267, '!f:trail']));
def(32, to(52));
def(33, ch('Mencius offers to spare you if you bring his property to the Rangor Tower before nightfall.', ['Go straight to the Rangor Tower now', 312], ['Note down 312 and go on', [flag('m312'), to(241)]]));
def(34, end('dead', 'You are back in a cell in the Margrave’s castle: you have failed in your mission.'));
def(35, ch('The animal trainer wants 5 Gold Pieces for the hound.', ['Pay 5 Gold Pieces for the dog', [gold(-5), 338], 'gold>=5'], ['You can’t or won’t pay', 184]));
def(36, drop('Silver bullet'), st(-3, 'the silver bullet shooting back out of the wound'), ch('Mencius seems dazed.', ['Try to finish him off now', 247], ['Take the chance to flee', 376]));
def(37, ch('The flames flicker, pointing along the mountainside towards a saddle.', ['Follow the direction the flames pointed', 229], ['Climb the mountain to get a better view', 395]));
def(38, fight(foe('Golden Lion-lord', 9, 14), {downAt:3, win:157, note:'Bring the Lion-lord to 3 Stamina or less.'}));
def(39, ch('Al-Fakik wakes, snatches up a knife and brandishes it in front of your face.', ['Make a hasty exit', iff('f:trail', to(205), [K('cross'), to(241)])], ['Fight him', fight(foe('Al-Fakik', 5, 5), {win:386})]));
def(40, ch('If you are to get anywhere, you will have to find a means of communicating.', ['Start looking for Mencius immediately', 198], ['Spend a little time getting settled in', 293]));
def(41, ch('The thief has already left with his spoils.', ['Hide and wait for him to come back', 390], ['Search the room and take something of equal value', 218]));
def(42, end('dead', 'Mencius flings a bolt of fire at your head, consigning you to oblivion.'));
def(43, end('dead', 'Caught red-handed with the Book of Craft, you are sentenced to be executed at dawn.'));
def(44, item('Holy Symbol'), note('A silver Holy Symbol with a prayer on the back in your own language.'), K('cross'), to(241));
def(45, fight([foe('First Skeleton', 6, 5), foe('Second Skeleton', 6, 5)], {rounds:8, after:270, win:392, pre:'kurtLost', note:'Kurt falls: if you have a companion with you, he falls too (the word “lost”). Win within 8 Attack Rounds.'}));
def(46, to(300));
def(47, ch('The ruler of Kallamehr is Asiah Albudur.', ['Apply for an audience to warn her', [K('cross'), iff('f:bath', to(197), to(162))]], ['Simply make enquiries', iff('f:early', to(284), to(356))]));
def(48, ch('“My name is Khasim the Unworthy.”', ['You have the shackles key', 180, 'has:Shackles key'], ['You have a Shauca Scar', 367, ['!has:Shackles key', 'has:Shauca Scar']], ['Neither', 396, ['!has:Shackles key', '!has:Shauca Scar']]));
def(49, K('prickle'), to(109));
def(50, drop('Ruby ring'), note('Your bodies were switched: Mencius is in your body, in Kallamehr.'), to(368));
def(51, fight(foe('Spider Mage', 7, 10), {postRound:'kurt1', downAt:1, win:ch('The Spider Mage begs for mercy.', ['Spare him', 339], ['Finish him', 44]), note:'Kurt also attacks each round, doing 1 Stamina to the Spider Mage. Bring him to 1 Stamina and he begs for mercy.'}));
def(52, ch('The old man is a sorcerer, casting some kind of spell!', ['Attack immediately', 81], ['Wait to see what happens', 324]));
def(53, fight(foe('Shrouded Skulker', 8, 6), {onRound:'skulk53', win:fight([foe('Second Skulker', 7, 6), foe('Third Skulker', 8, 6)], {win:160}), note:'If the Skulker is still alive after 4 Attack Rounds, his scores are noted and you turn to 307. Then fight the other two, one at a time.'}));
def(54, K('snake54'));
def(55, flag('basicKal'), ch('Al-Bakbuk is lavish with his generosity.', ['Leave without offering a gift', 315], ['Offer him money', 22], ['Offer a piece of jewelry', 372, 'has:Seven pieces of jewelry|has:Jewelry'], ['Offer a ruby ring', 161, 'has:Ruby ring']));
def(56, to(93));
def(57, flag('trail'), ch('How will you find such a capricious youth as Reinhardt?', ['Search for a storyteller', 323, 'f:basicKal|f:kal'], ['Go on', 205]));
def(58, ch('The stranger is a sorcerer, casting some kind of spell!', ['Attack immediately', 99], ['Wait to see what happens', 262]));
def(59, fight(foe('Saba', 9, 10), {win:241}));
def(60, to(214));
def(61, item('Magic Amulet'), ch('Khasim unfurls a short, luridly patterned carpet.', ['You have a turban, the Vizier’s Robe, Al-Bakbuk’s glass or Kurt', 353, 'has:Turban|has:Vizier’s Robe|has:Al-Bakbuk’s glass|f:kurt'], ['None of these', 188, ['!has:Turban', '!has:Vizier’s Robe', '!has:Al-Bakbuk’s glass', '!f:kurt']]));
def(62, end('dead', 'Your quest ends far below the surface, as a slave of the Dark Elves.'));
def(63, ch('The scorpion.', ['You were stung', 181, 'f:stung'], ['You defeated it without being stung', 242, '!f:stung']));
def(64, ch('Steep cliffs, and a small boat sailing in beyond them.', ['Turn back the way you came', 287], ['Press on and try to scale the cliffs', 114]));
def(65, fight(foe('Demon of the Ring', 12, 16), {win:[flag('genie'), to(169)]}));
def(66, drop('Silver bullet'), ch('Mencius releases a fizzing blast of magical power at you.', ['You have a Magic Amulet', 289, 'has:Magic Amulet'], ['You haven’t', 186, '!has:Magic Amulet']));
def(67, K('swap67'), ch('You are in Reinhardt’s body.', ['Try to find a way to switch bodies with Reinhardt', 276], ['Prepare to move', 175]));
def(68, to(348));
def(69, drop('Ruby ring'), to(372));
def(70, to(91));
def(71, ch('The sorcerer eyes you fearfully: you need free hands to get round the language barrier.', ['You have a shackles key', 355, 'has:Shackles key'], ['You have a Shauca Scar', 104, ['!has:Shackles key', 'has:Shauca Scar']], ['Neither', 265, ['!has:Shackles key', '!has:Shauca Scar']]));
def(72, flag('missing'), K('reinGone'), K('recover3', {n:2}), to(93));
def(73, flag('fame'), fight(foe('Muscular Thug', 6, 9), {downAt:1, win:137, note:'Bring the thug to 1 Stamina.'}));
def(74, ch('One recent arrival matches Mencius’s appearance: Saba, who performs magic in the bazaar.', ['Continue to make enquiries', iff('f:early', to(136), to(233))], ['Hurry on to the bazaar in search of Saba', 364]));
def(75, K('swap75'), ch('Check your ankle.', ['Your ankle hurts', 187, 'f:ankle'], ['It doesn’t', 336, '!f:ankle']));
def(76, ch('Two riders in scale armor call out to you.', ['You have “kal” or “basic kal”', 211, 'f:kal|f:basicKal'], ['You don’t', 399, ['!f:kal', '!f:basicKal']]));
def(77, end('dead', 'Mencius has trapped you: you will serve him to the end of your days.'));
def(78, ch('You settle down for a hard night outside the town.', ['You have a wizard’s pouch', 286, 'has:Wizard’s pouch'], ['You have a Shauca or Sneeka Scar', 150, ['!has:Wizard’s pouch', 'has:Shauca Scar|has:Sneeka Scar']], ['Neither', 341, ['!has:Wizard’s pouch', '!has:Shauca Scar', '!has:Sneeka Scar']]));
def(79, fight([foe('First Skeleton', 6, 5), foe('Second Skeleton', 6, 5), foe('Third Skeleton', 6, 5)], {rounds:10, after:270, win:392, note:'Fight them one at a time. Win within 10 Attack Rounds.'}));
def(80, to(100));
def(81, ch('How will you attack the wizard?', ['Strike him with a rapier', 237, 'w:Rapier'], ['Shoot him with a pistol', 330, 'has:Pistol'], ['Strike him with a broadsword', 7, 'w:Broadsword'], ['Bind him with rope of human hair', 155, 'has:Rope of human hair'], ['Don’t attack the wizard after all', 341]));
def(82, K('prov', {n:-2}), st(2, 'a plate of food and a cup of wine'), ch('The innkeeper asks for 2 Gold Pieces for food and board.', ['Pay', [gold(-2), 365], 'gold>=2'], ['You can’t or won’t pay', 295]));
def(83, ch('“So? What do you want me to do about it?”', ['Ask him for a story', 301], ['Tell him his brother sent you', 112], ['Leave', iff('f:trail', to(205), [K('cross'), to(241)])]));
def(84, end('dead', 'The bullet wound in this frail body: your life ebbs away under unfamiliar stars.'));
def(85, end('dead', 'A gout of flame leaps from his hands and strikes you before you can react.'));
def(86, to(299));
def(87, ch('Mencius spins toward the yawning abyss with the transfixed Reinhardt.', ['Prepare your pistol to shoot Mencius', 166], ['Rush him to try to disrupt his spell', 290]));
def(88, ch('Boxed in by the circle of mirrors, Mencius raises his arms and shrieks.', ['You have a pistol and a silver bullet', 268, ['has:Pistol', 'has:Silver bullet']], ['You don’t', 186, '!has:Pistol|!has:Silver bullet']));
def(89, st(4, 'a large bowl of peppery food'), ch('What now?', ['Learn some of the language', 55], ['Do some shopping', 248], ['Visit a healer to deal with a bullet wound', 2]));
def(90, ch('An enormous crab emerges from the hillock and scuttles towards you.', ['Turn and flee', 340], ['Stand and fight', fight(foe('Giant Crab', 9, 10), {win:10})]));
def(91, end('dead', 'Mencius’s spell shrinks you into a rat: “My pet rat.”'));
def(92, ch('The mage mimes that he wants his book to speak with you.', ['Leave him where he is and make your way out of the cave', 253], ['Allow him to retrieve the book and begin his spell again', 398]));
def(93, to(100));
def(94, ch('A short figure in bright garb slides a plank out from the flying ship.', ['Walk along the plank', 201], ['Don’t', luck(164, 328, 'Test your Luck')]));
def(95, K('vizier95'));
def(96, ch('The flames seem to point along the mountainside, upstream.', ['Follow the direction indicated', 350], ['Climb up the mountainside to get a better view', 388]));
def(97, to(281));
def(98, to(305));
def(99, ch('How will you attack the wizard?', ['Strike him with a rapier', 237, 'w:Rapier'], ['Shoot him with a pistol', 330, 'has:Pistol'], ['Strike him with a broadsword', 7, 'w:Broadsword'], ['Bind him with rope of human hair', 391, 'has:Rope of human hair'], ['Don’t attack the wizard after all', 262]));
def(100, ch('Kallamehr: a dazzling variety of buildings and people.', ['You have a ruby ring', 57, 'has:Ruby ring'], ['You have a scar (Sneeka or Shauca) or the word “abandoned”', 199, ['!has:Ruby ring', 'has:Sneeka Scar|has:Shauca Scar|f:abandoned']], ['Otherwise', 241, ['!has:Ruby ring', '!has:Sneeka Scar', '!has:Shauca Scar', '!f:abandoned']]));
def(101, end('fail', 'You are home and Mencius is defeated, but you must live in his prematurely aged body: an early retirement is all that is left to you.'));
def(102, ch('A fine crystal goblet with inlaid gems.', ['Take it', item('Crystal goblet')], ['Leave it', []]), ch('You must learn a little of the local language.', ['You have already been to the tavern', 189, 'f:tavern'], ['You haven’t', 293, '!f:tavern']));
def(103, to(52));
def(104, drop('Shauca Scar'), flag('reinBack'), ch('The mage recites a little chant and points to the fallen book.', ['Let him pick it up and continue his spell', 398], ['Tighten the rope and strangle him to death', 236]));
def(105, flag('dog'), ch('The dog hasn’t been fed on goat’s meat, so it won’t be much help in tracking.', ['Make enquiries in the town', 318], ['Draw a Holy Symbol to find the mage’s direction', 78]));
def(106, K('goat106'));
def(107, ch('The wound has reopened: Mencius has no power left.', ['Staunch it', 379], ['Remove the silver bullet first', 219]));
def(108, K('pick108'), ch('He has picked your pockets.', ['Try to find the thief and reclaim your property', 41], ['Start looking for Mencius straight away', 198], ['Get more used to this strange land', iff('f:tavern', to(189), to(293))]));
def(109, fight([foe('First Dweller in Darkness', 8, 6), foe('Second Dweller in Darkness', 7, 6)], {skMod:-1, win:17, note:'One at a time; −1 to your Attack Strength because of the poor light.'}));
def(110, ch('A walled town with onion-topped towers.', ['Try to enter the town', 40], ['Pass by', 231]));
def(111, K('bullet', {n:-1, alt:'Diamond'}), flag('n333'), note('Note 333: the next time you Test your Luck, the guide notes where you are and turns to 333.'), to(365));
def(112, ch('“Look for the large man with a monkey on his shoulder: his name is Saleem.”', ['Go in search of Saleem', 394], ['Leave', iff('f:trail', to(205), [K('cross'), to(241)])]));
def(113, end('dead', 'You tumble endlessly through the nothingness of other dimensions.'));
def(114, st(2, 'food and drink in the fishing village'), to(100));
def(115, to(151));
def(116, K('goat116'));
def(117, ch('You can help yourself to food from the inn’s kitchens.', ['Take 4 Provisions', K('prov', {n:4})], ['Take none', []]), to(365));
def(118, fight(foe('Bird of Prodigious Size', 7, 15), {loseRow:2, loseRowTo:[K('birdKeep'), to(352)], win:27, note:'If the bird wins two Attack Rounds in succession, its Stamina is noted and you turn to 352.'}));
def(119, ch('A faint ripple of amusement from the crowd.', ['Drop some money in the storyteller’s bowl to question him', [K('payAny'), to(370)], 'gold>=1'], ['Leave', iff('f:trail', to(205), [K('cross'), to(241)])]));
def(120, K('birds120'));
def(121, to(197));
def(122, to(371));
def(123, to(245));
def(124, K('prickle'), note('Your amulet has no more power.'), to(186));
def(125, to(236));
def(126, to(308));
def(127, item('Gold hex'), to(27));
def(128, to(245));
def(129, end('dead', 'A questing gout of flame leaps from his hands, striking you before you can react.'));
def(130, ch('Do you understand “kal” or “basic kal”?', ['You do', 6, 'f:kal|f:basicKal'], ['Try to learn something about the town', iff('f:tavern', to(189), to(293)), ['!f:kal', '!f:basicKal']], ['Try to communicate using gestures', 232, ['!f:kal', '!f:basicKal']]));
def(131, ch('Mencius’s body is blown into a thousand pieces; then blackness.', ['You have a shackles key or the word “lost”', 260, 'has:Shackles key|f:lost'], ['The Switch box is ticked', 400, ['!has:Shackles key', '!f:lost', 'f:switch']], ['Otherwise', 309, ['!has:Shackles key', '!f:lost', '!f:switch']]));
def(132, drop('Pistol', 'Mirrors'), note('No sign of your pistol or mirrors.'), to(75));
def(133, K('comp', {sk:6, st:12}), drop('Shauca Scar'), to(61));
def(134, K('cross'), ch('You follow the magician to a tent.', ['Kurt is with you', 177, 'f:kurt'], ['Prepare to ambush him', 59, '!f:kurt'], ['Give up and try something else', 241, '!f:kurt']));
def(135, ch('You outdistance the Shambler.', ['You have the shackles key or a Sneeka Scar', 377, 'has:Shackles key|has:Sneeka Scar'], ['Neither', 274, ['!has:Shackles key', '!has:Sneeka Scar']]));
def(136, K('cross'), ch('No one else sounds like Mencius.', ['Head for the bazaar', 364], ['Something else', 241]));
def(137, ch('The fellow takes a step backwards, pausing for breath.', ['Finish him off', 226], ['Spare him', 360]));
def(138, ch('Mencius, in your body, begins weaving a sorcerous spell; the old man holds him off.', ['Stay to help', 42], ['Flee', [drop('Gold hex'), to(376)]]));
def(139, K('prickle'), luck(152, 271, 'A strange dizziness: Test your Luck'));
def(140, st(-1, 'a restless, hungry night'), ch('Next morning:', ['Continue in the same direction', 4], ['Retrace your steps', 369]));
def(141, ch('The gas coalesces round the diamond.', ['You have the shackles key or the word “lost”', 260, 'has:Shackles key|f:lost'], ['Otherwise', 101, ['!has:Shackles key', '!f:lost']]));
def(142, to(281));
def(143, to(377));
def(144, to(264));
def(145, ch('The magician on the stage must be Mencius!', ['Wait in ambush and attack him when he finishes his show', 343], ['Follow him discreetly', 134]));
def(146, to(336));
def(147, drop('Seven pieces of jewelry'), item('Vizier’s Robe'), flag('early'), to(100));
def(148, ch('Huge attendants grab you by the arm.', ['Offer no resistance', 279], ['Fight the courtiers', fight([foe('First Courtier', 6, 8), foe('Second Courtier', 5, 7)], {shared:1, win:23})]));
def(149, flag('canSwitch'), ch('The spell that switched your bodies is reversible! Whenever your scalp prickles you may switch bodies (add the digits of the section to its number).', ['Switch bodies with Reinhardt', 163], ['Break eye-contact and prevent the transfer', 310]));
def(150, drop('Shauca Scar', 'Sneeka Scar'), to(48));
def(151, to(244));
def(152, K('switchBody', {csk:5, cst:8}), note('Reinhardt is back in his own body; you are in the body of Mencius.'), flag('canSwitch'), to(388));
def(153, drop('Ruby ring'), flag('fame'), note('The Genie says this was your last wish.'), to(351));
def(154, flag('kal'), unflag('basicKal'), to(48));
def(155, ch('He squeals in pain at the rope: it may be a ruse.', ['Try to strangle him with the rope', 299], ['Try to find a way to question him', 71]));
def(156, K('prickle'), to(168));
def(157, ch('The creature flies off inland.', ['Shoot it with a pistol', 30, 'has:Pistol'], ['Make your way to the coast', 264], ['Search the ruins', 311]));
def(158, ch('Al-Haddar throws a feast in your honor.', ['No word “trail”, but “kal” and the vizier’s robe or Al-Bakbuk’s glass', 397, ['!f:trail', 'f:kal', 'has:Vizier’s Robe|has:Al-Bakbuk’s glass']], ['Otherwise', 244, 'f:trail|!f:kal|!has:Vizier’s Robe']));
def(159, ch('You find yourself in bustling streets.', ['Start making enquiries about Reinhardt straight away', 130], ['Spend a little time getting settled in first', 293]));
def(160, item('Serrated knife'), to(142));
def(161, ch('A huge demonic figure: “Ask, and I shall obey.”', ['Attack the evil creature', 65], ['Ask it to take you to Reinhardt', 342], ['Ask it to teach you the language', 387]));
def(162, K('bribe162'));
def(163, K('switchBody', {csk:5, cst:8}), flag('canSwitch'), note('Reinhardt is back in his own body; you are stuck in the feeble shell of Mencius.'), to(32));
def(164, ch('The figure pulls the plank back and edges closer.', ['You have a ruby ring', 46, 'has:Ruby ring'], ['Jump aboard the ship', 239, '!has:Ruby ring']));
def(165, ch('Al-Fakik’s hut is empty: the treacherous rascal has fled.', ['You have the word “trail”', 205, 'f:trail'], ['You haven’t', [K('cross'), to(241)], '!f:trail']));
def(166, to(320));
def(167, ch('A stern-featured woman on a throne speaks to you.', ['You have “basic kal”', 325, 'f:basicKal'], ['You do not', 121, '!f:basicKal']));
def(168, K('switchBody', {csk:5, cst:8, keep:1}), flag('canSwitch'), fight(foe('Second Highwayman', 6, 7), {win:249}));
def(169, ch('Al-Bakbuk congratulates you and suggests the tavern for celebratory drinks.', ['Go with him', 73], ['Do not', 255]));
def(170, flag('kurt'), note('You call the dog Kurt.'), K('cross', {n:4}), to(241));
def(171, ch('You snap your drooping head upright.', ['Attack the wizard', 81], ['Flee', 288]));
def(172, st(-4, 'hunger'), ch('Which way?', ['Continue to climb the mountains', 82], ['Turn back the way you came', 277]));
def(173, ch('The corpse has jet-black skin and pointed ears; you reach a fork.', ['Kurt is with you', 230, 'f:kurt'], ['You (and any companion) are wearing a cloak', 389, ['!f:kurt', 'has:Cloak']], ['Otherwise', 329, ['!f:kurt', '!has:Cloak']]));
def(174, end('fail', 'Mencius flies off over the sea: you must start all over again, tracking him to the end of this accursed world.'));
def(175, ch('How do you propose to track Mencius?', ['Follow the river downstream', 283], ['Light a fire', 96], ['Draw a Holy Symbol', 313], ['Climb to the mountain top', 139]));
def(176, to(308));
def(177, to(241));
def(178, st(-1, 'your lack of food'), to(285));
def(179, fight(foe('Dweller Below', 8, 6), {win:344, note:'Any companion makes it on to the beetle’s back but doesn’t help in the fight.'}));
def(180, to(61));
def(181, ch('The venom works on your muscles.', ['Try to suck the poison from the wound', 12], ['Bathe in the river', 332], ['Yell for help', 280]));
def(182, ch('Al-Haddar offers you the hospitality of his house.', ['Accept and remain in his house', 158], ['Search elsewhere before night falls (note 158)', [flag('stay158'), iff('f:trail', to(205), to(241))]]));
def(183, ch('Kurt seems strangely reluctant to attack.', ['Talk to the wizard', 362], ['A rapier', 237, 'w:Rapier'], ['A broadsword', 7, 'w:Broadsword'], ['A rope of human hair', 86, 'has:Rope of human hair'], ['A pistol', 330, 'has:Pistol']));
def(184, ch('The stallholder lowers the price to 2 Gold Pieces.', ['Buy the dog', [gold(-2), 116], 'gold>=2'], ['Make enquiries in the town', 318], ['Use a Holy Symbol', 78]));
def(185, K('pz185'));
def(186, end('dead', 'The magical energy bolt explodes your body into its constituent atoms.'));
def(187, ch('How will you track Mencius?', ['Follow the river downstream', 245], ['Draw a Holy Symbol', 103], ['Climb to the mountain top', 395], ['Light a fire', 37]));
def(188, flag('early'), ch('Khasim escorts you out of the cave into the valley.', ['You have a shackles key', 56, 'has:Shackles key'], ['You haven’t', 227, '!has:Shackles key']));
def(189, flag('tavern'), to(55));
def(190, to(392));
def(191, st(-2, 'cleansing the poison'), to(242));
def(192, K('switchBack'), ch('Reinhardt leaps at you on the carpet.', ['You have Kurt with you', 235, 'f:kurt'], ['You haven’t', 21, '!f:kurt']));
def(193, flag('kurt'), flag('basicKal'), ch('A week in a dirty room, training Kurt.', ['Do some shopping for essential supplies', 248], ['Otherwise', 304]));
def(194, K('prickle'), ch('Mencius hands you a box.', ['You have a Book of Craft', 33, 'has:Book of Craft'], ['You haven’t', 275, '!has:Book of Craft']));
def(195, ch('Back at the foot of the mountain, following the river downstream.', ['You have a ruby ring', 159, 'has:Ruby ring'], ['You haven’t', 245, '!has:Ruby ring']));
def(196, to(348));
def(197, end('dead', 'The bully courtiers push you down on to the block: the rest is darkness.'));
def(198, ch('How do you plan to track the wizard?', ['Draw a Holy Symbol', 78], ['Make enquiries in the town', 318], ['Train a dog', 35]));
def(199, ch('A voice behind you calls your name in the tower’s great hall.', ['You have a wizard’s pouch', 337, 'has:Wizard’s pouch'], ['You haven’t', 138, '!has:Wizard’s pouch']));
def(200, flag('ankle'), to(75));
def(201, to(214));
def(202, end('fail', 'Mencius flies off over the sea: he has escaped you, and you must start all over again.'));
def(203, to(253));
def(204, ch('You are forcibly ejected from the town.', ['Follow the road', 76], ['Climb a hill to get a better view', 25]));
def(205, ch('You arrive at the foot of a flight of steps to the tower.', ['You have a Book of Craft', 98, 'has:Book of Craft'], ['You haven’t', 13, '!has:Book of Craft']));
def(206, ch('An old man with a book is casting some kind of spell!', ['Attack immediately', 81], ['Wait to see what happens', 324]));
def(207, drop('Ruby ring'), to(368));
def(208, to(197));
def(209, K('recover3', {n:2}), note('Reinhardt is dazed, but should do as you say, for the moment.'), to(93));
def(210, drop('Shauca claw'), fight(foe('Muscular Bruiser', 6, 9), {downAt:1, win:137, note:'Bring the bruiser to 1 Stamina.'}));
def(211, ch('The riders want 5 Gold Pieces.', ['Pay the 5 Gold Pieces', [gold(-5), 80], 'gold>=5'], ['Refuse to pay', 399]));
def(212, end('dead', 'You swallow the venom involuntarily: your end is swift.'));
def(213, to(305));
def(214, end('fail', 'You are back in a cell in the Margrave’s castle: you have failed in your mission.'));
def(215, lk(1, 'the globe detonating'), K('prickle'), ch('Your scalp prickles with static.', ['Return to the town', 380, 'has:Shackles key|has:Sneeka Scar|has:Shauca Scar'], ['Press on', 285, 'has:Shackles key|has:Sneeka Scar|has:Shauca Scar'], ['Go on', 58, ['!has:Shackles key', '!has:Sneeka Scar', '!has:Shauca Scar']]));
def(216, st(-1, 'no food'), flag('reinDead'), item('Shackles key'), note('Reinhardt is dead; you find the shackles key in his clothing.'), to(285));
def(217, drop('Vizier’s Robe'), item('Sacred mace'), note('The sacred mace of Tauf: +4 to your Attack Strength if you use it in battle.'), lk(4, 'the vizier’s gift'), to(361));
def(218, item('Crystal goblet'), ch('You press on.', ['Start searching for Mencius straight away', 198], ['Get used to these people’s ways', iff('f:tavern', to(189), to(293))]));
def(219, item('Silver bullet'), note('You bandage the wound; Mencius comes round. The poor wretch is really Reinhardt: you have switched bodies!'), to(67));
def(220, K('eat1', {lose:4}), to(100));
def(221, to(262));
def(222, ch('Mencius and the old wizard are embroiled in a magical duel.', ['You have the word “reflect”', 88, 'f:reflect'], ['You haven’t', 202, '!f:reflect']));
def(223, K('switchToggle'), to(28));
def(224, to(32));
def(225, drop('Gold hex'), ch('The wizard you spared blazes away at Mencius.', ['Stay to assist', 42], ['Take this opportunity to flee', 376]));
def(226, end('dead', 'You stand trial for murder in a language you can’t understand: the sentence is death.'));
def(227, K('prickle'), to(93));
def(228, ch('Which of the three will you choose?', ['The raven', 354], ['The lion', 115], ['The snake', 254]));
def(229, fight(foe('Giant Scorpion', 8, 8), {postRound:'sting229', onRound:'sting229b', win:63, note:'Each round it also stings: roll a second Attack Strength for it; if it is higher than yours you are stung. Once stung, you must win within 4 more Attack Rounds or die.'}));
def(230, to(179));
def(231, st(-1, 'the Shambler’s claw'), ch('A Shaggy Shambler rears up in front of you.', ['Struggle to your feet and flee straight away', 135], ['Fight', fight(foe('Shaggy Shambler', 9, 14), {win:334})]));
def(232, ch('The man holds an object up in front of you.', ['You have a Book of Craft', 385, 'has:Book of Craft'], ['You haven’t', 108, '!has:Book of Craft']));
def(233, K('cross'), ch('A strange-looking person was granted permission to live in the Rangor Tower.', ['Go straight to the Rangor Tower', 312], ['Go to the bazaar to check on Saba', 364], ['Choose another option', 241]));
def(234, to(320));
def(235, to(93));
def(236, to(384));
def(237, note('You retrieve the rapier.'), ch('The wizard is dead.', ['You have a Shauca Scar', 125, 'has:Shauca Scar'], ['Otherwise', 384, '!has:Shauca Scar']));
def(238, ch('You remember the unpleasant sensation of the body switch.', ['The Switch box is ticked', 192, 'f:switch'], ['It is not ticked', 303, '!f:switch']));
def(239, to(300));
def(240, ch('Sounds from the tunnel ahead: more Dwellers Below.', ['Hide in the alcove to ambush them', 26], ['Turn around and hurry back down the tunnel', 179]));
def(241, K('hub241'));
def(242, to(206));
def(243, st(-1, 'the lightning from the wizard’s pouch'), K('globe5'));
def(244, K('full244'), K('goPlace', {opts:[['Resume your search', iff('f:trail', to(205), [K('cross', {n:2}), to(241)])]]}));
def(245, ch('Mencius’s spell has propelled you far from the Margrave’s domain.', ['You have a Book of Craft', 110, 'has:Book of Craft'], ['You haven’t', 18, '!has:Book of Craft']));
def(246, lk(1, 'Al-Bakbuk’s good fortune'), ch('Will you summon the Genie:', ['To take you to Reinhardt', 342], ['To take you to Kallamehr', 147]));
def(247, end('dead', 'Mencius rains destruction down upon you: your adventure ends here.'));
def(248, K('shop248'));
def(249, gold(47), K('horse249'), to(100));
def(250, ch('You see far from the hilltop.', ['Climb back down to the river and follow it downstream', 195], ['Head for the coast and the city', 374], ['Make your way towards the plume of smoke', 58]));
def(251, K('serp251'));
def(252, K('genieShop'), drop('Ruby ring'), K('cross'), to(241));
def(253, item('Gold hex'), lk(1, 'the five-sided gold coin'), to(118));
def(254, to(151));
def(255, item('Al-Bakbuk’s glass'), ch('Al-Bakbuk advises you to seek out his brother Al-Haddar in Kallamehr.', ['Go shopping', 248], ['Try to pick up the trail', 322], ['Head for the city of Kallamehr', 348]));
def(256, ch('“What do you want, then?”', ['Tell Al-Fakik his brother sent you', 112], ['Tell him about your search', 83], ['Ask him for a story', 301]));
def(257, sk(-2, 'aged ten years by sorcery', {init:1}), ({t:'st', n:-4, why:'aged ten years by sorcery', init:1}), item('Shackles key'), ch('You must dispose of the mage’s body.', ['Bury it', 146], ['Burn it', 9], ['Throw it in the river', 358]));
def(258, item('Cloak'), note('You take the Skulker’s large cloak.'), to(142));
def(259, ch('It is almost impossible to communicate with these people.', ['Get more accustomed to the town', iff('f:tavern', to(189), to(293))], ['Track Mencius by drawing a Holy Symbol', 78], ['Track him by using a dog', 35]));
def(260, end('fail', 'A hollow victory: you have defeated Mencius, but at the cost of Reinhardt, your rightful lord.'));
def(261, flag('n319'), note('From now on, every cross you mark also marks a circle; with four circles you can turn to 319.'), K('cross'), to(241));
def(262, flag('kal'), unflag('basicKal'), drop('Ruby ring'), to(48));
def(263, to(285));
def(264, ch('A sandy beach and a low hillock of dune grass.', ['Head along the coast to your left', 90], ['Approach the dune', 314], ['Make your way along the coast to your right', 220]));
def(265, ch('Without his language there is no more you can get out of the wizard.', ['Kill him', 299], ['Leave him bound', 24], ['Free him', 203]));
def(266, K('comp', {sk:6, st:12}), drop('Shauca Scar'), flag('healed'), note('Khasim heals your bullet wound.'), to(61));
def(267, K('market267'));
def(268, ch('Mencius is dead; then blackness.', ['You have a shackles key or the word “lost”', 260, 'has:Shackles key|f:lost'], ['Otherwise', 101, ['!has:Shackles key', '!f:lost']]));
def(269, ch('“Kallamehr,” he says, pointing south-west.', ['Tie him up before leaving', 24], ['Thank him for his help', 127]));
def(270, end('dead', 'The Skeletons press in relentlessly: Mencius celebrates the defeat of his greatest foe.'));
def(271, to(388));
def(272, end('dead', 'A cripple with brain fever in a strange land: Mencius seizes control of Kallamehr.'));
def(273, to(179));
def(274, item('Shauca Scar'), note('Reinhardt is gone; the cut from the monster’s blow leaves a Shauca Scar.'), flag('missing'), to(377));
def(275, item('Pistol', 'Box of powder', 'Lead bullet'), ch('“I will see you again,” says Mencius, and hurries off.', ['Follow him', 312], ['Otherwise', 241]));
def(276, to(175));
def(277, end('dead', 'You find no food: you die here, unmourned, food for carrion.'));
def(278, to(214));
def(279, K('cell279'));
def(280, to(341));
def(281, fight(foe('Dweller in the Dark', 8, 7), {skMod:-2, win:173, note:'−2 to your Attack Strength because of the darkness.'}));
def(282, ch('What plan was forming in the reckless young prince’s mind?', ['The prince killed the wicked man', 316], ['The prince freed him', 122]));
def(283, K('prickle'), luck(296, 128, 'A slight dizziness: Test your Luck'));
def(284, K('cross'), to(241));
def(285, ch('A six-metre creature with a golden body and a lion’s head grunts at you.', ['Attack the creature', 38], ['Treat the thing with respect', 144], ['Hold your ground warily, weapon in hand', 375]));
def(286, fight(foe('Scintillating Globe', 9, 6), {onRound:'globeRound', lowSt:2, lowTo:34, note:'Make a successful attack on the globe and you turn to 346; if it brings you to 2 Stamina or less, you turn to 34.'}));
def(287, fight([1,2,3,4,5,6,7,8,9,10].map((i) => foe(['First','Second','Third','Fourth','Fifth','Sixth','Seventh','Eighth','Ninth','Tenth'][i-1] + ' Jellyworm', [4,3,4,4,3,4,4,4,3,4][i-1], [2,3,2,3,2,2,2,3,2,2][i-1])), {win:220, note:'Fight them one at a time.'}));
def(288, ch('You charge out of the cave and into the valley.', ['You have a shackles key', 123, 'has:Shackles key'], ['You haven’t', 366, '!has:Shackles key']));
def(289, st(-1, 'the blast, softened by Khasim’s amulet'), ch('You dash forward and color your weapon with Mencius’s blood.', ['You have the Book of Craft', 29, 'has:Book of Craft'], ['You haven’t', 331, '!has:Book of Craft']));
def(290, ch('Mencius lies in a heap, unconscious, his hair streaked with grey.', ['Waste no time in killing him', 20], ['Examine him while he is unconscious', 107], ['Bring him round', 363]));
def(291, to(365));
def(292, st(-1, 'splashing into the ornamental pond'), flag('bath'), ch('You disappear into the back streets.', ['You have one or more crosses', 241, 'n:x>=1'], ['You haven’t', 100, 'n:x<1']));
def(293, flag('tavern'), ch('A huge bearded local starts to teach you some basic words. What is your plan now?', ['You or a companion have a bullet wound: visit a doctor', 2, 'wound'], ['You have a Shauca Claw', 210, 'has:Shauca claw'], ['Concentrate on acquiring some knowledge of the language', 55], ['Food is your main need', 89], ['Buy some other essential supplies', 248]));
def(294, to(371));
def(295, fight(foe('Incensed Innkeeper', 7, 9), {win:117}));
def(296, K('switchBody', {csk:5, cst:8}), flag('canSwitch'), note('Reinhardt is back in his own body; you are now in the body of Mencius.'), to(245));
def(297, ch('The Genie and the mage are embroiled in an all-out battle.', ['Seize the moment to flee', [flag('genie'), to(376)]], ['Stay to help', 42]));
def(298, K('comp', {sk:6, st:10, only:1}), flag('healed'), flag('bandage'), K('prickle'), to(55));
def(299, ch('You release his pathetic corpse.', ['You have a Shauca Scar', 125, 'has:Shauca Scar'], ['Otherwise', 384, '!has:Shauca Scar']));
def(300, flag('kal'), unflag('basicKal'), ch('“I’ll probably help you.”', ['You have a ruby ring and a Book of Craft', 207, ['has:Ruby ring', 'has:Book of Craft']], ['Just a ruby ring', 50, ['has:Ruby ring', '!has:Book of Craft']], ['No ruby ring', 368, '!has:Ruby ring']));
def(301, ch('“It’ll cost you two gold in advance.”', ['Pay him', [gold(-2), to(39)], 'gold>=2'], ['Tell him his brother sent you', 112], ['Leave him in peace', iff('f:trail', to(205), [K('cross'), to(241)])]));
def(302, to(52));
def(303, K('switchToggle'), note('Reinhardt is jubilant to be back in his own body.'), to(93));
def(304, ch('Kurt is eager to start.', ['You have a wizard’s pouch', 97, 'has:Wizard’s pouch'], ['You haven’t', 176, '!has:Wizard’s pouch']));
def(305, K('ringOpt', {to:297, opts:[['Shoot him with a pistol and a silver bullet', 36, ['has:Pistol', 'has:Silver bullet']], ['Strike him with a sword', 129], ['Attack him with rope of human hair', 85, 'has:Rope of human hair'], ['Toss a gold hex', 225, 'has:Gold hex']], q:'What will you do before the apparition completes his spell?'}));
def(306, drop('Ruby ring'), to(392));
def(307, K('skulk307'));
def(308, ch('“I am a sorcerer,” he says.', ['Strike him with a rapier', 237, 'w:Rapier'], ['Strike him with a broadsword', 7, 'w:Broadsword'], ['Urge Kurt to attack him', 183, 'f:kurt'], ['Bind him with rope of human hair', 86, 'has:Rope of human hair'], ['Shoot him with a pistol', 330, 'has:Pistol'], ['Choose not to attack him after all', 362]));
def(309, end('fail', 'The new Margrave burns Mencius’s body with Reinhardt inside it: a hollow victory.'));
def(310, to(32));
def(311, item('Jeweled necklace'), ch('A wide tunnel leading downwards; a dazzling necklace.', ['Press on into the darkness in search of more treasure', 14], ['Make your way to the sea, satisfied with your spoils', 264]));
def(312, K('ringOpt', {to:306, noIf:'genie', opts:[['You have the Book of Craft', 190, 'has:Book of Craft'], ['You have Kurt', 45, ['!has:Book of Craft', 'f:kurt']], ['Otherwise', 270, ['!has:Book of Craft', '!f:kurt']]], q:'A horde of living Skeletons rises from the tiny bones.'}));
def(313, ch('Your eyes are locked with Reinhardt’s.', ['Break eye-contact and carry on with the ritual', 224], ['Continue staring', 149]));
def(314, fight(foe('Giant Crab', 9, 10), {onRound:'crab314', win:10, note:'+2 to the crab’s first attack; if that attack succeeds it grasps you in its pincer: −2 to your Attack Strength until you kill it.'}));
def(315, item('Turban'), ch('Al-Bakbuk gives you a cloth hat.', ['Go shopping', 248], ['Try to pick up the trail', 322], ['Head for the city of Kallamehr', 348]));
def(316, to(151));
def(317, K('switchBack'), to(55));
def(318, ch('Check your Adventure Sheet.', ['A wizard’s pouch and “basic kal”', 16, ['has:Wizard’s pouch', 'f:basicKal']], ['“Basic kal” but no pouch', 126, ['!has:Wizard’s pouch', 'f:basicKal']], ['Otherwise', 259, '!f:basicKal']));
def(319, flag('kurt'), K('circ0'), K('goPlace', {opts:[['Otherwise', 241]]}));
def(320, item('Book of Craft'), ch('The nexus spell adds ten years to the age of the wizard who casts it.', ['Attempt to cast the spell', R6([[1, 2, 257], [3, 4, 43], [5, 6, 113]], 'Cast the nexus spell: roll one die')], ['Wait and see if Mencius returns', 347]));
def(321, flag('reinDead'), item('Shackles key'), note('Reinhardt is dead; you find the shackles key in his clothing.'), to(285));
def(322, ch('Check your Adventure Sheet.', ['You have a ruby ring', 130, 'has:Ruby ring'], ['Otherwise', 198, '!has:Ruby ring']));
def(323, ch('Seek out only a storyteller you have not met before.', ['Al-Fakik', 256], ['Al-Haddar', 182], ['Al-Nashshar', 31], ['Settle for the first one you run into', 119]));
def(324, ch('You are falling asleep.', ['Resist the spell: roll three dice against your Stamina', fn('st3d', {y:[to(171)], n:[to(341)]})], ['Don’t resist', 341]));
def(325, K('home325'), to(148));
def(326, to(361));
def(327, to(357));
def(328, ch('The figure pulls the plank back.', ['You have a ruby ring', 46, 'has:Ruby ring'], ['Prime your pistol and shoot the figure', 111, 'has:Pistol'], ['Jump over to the ship', 239], ['Wait where you are', 291]));
def(329, end('dead', 'Two more Dwellers in Darkness take you by surprise.'));
def(330, K('bullet', {n:-1, silver:1}), ch('The wizard is dead.', ['You have a Shauca Scar', 125, 'has:Shauca Scar'], ['Otherwise', 384, '!has:Shauca Scar']));
def(331, K('mencius331'));
def(332, end('dead', 'The venom paralyzes your limbs: your misadventures end here.'));
def(333, K('trap333'));
def(334, item('Shauca claw'), ch('The lay of the land.', ['Go back to the town', 143], ['Head for the coast', 393], ['Make for the city', 27]));
def(335, fight([foe('First Bouncer', 5, 8), foe('Second Bouncer', 6, 7)], {win:[K('cross'), to(241)], note:'One at a time.'}));
def(336, item('Ruby ring'), lk(1, 'the ruby ring', {init:1}), ch('A gold ring with an inlaid ruby.', ['Follow the river downstream', 159], ['Climb to the mountain top', 250]));
def(337, to(349));
def(338, gold(-5), to(105));
def(339, to(44));
def(340, fight(foe('Giant Crab', 9, 10), {skMod:-2, win:10, note:'−2 to your Attack Strength while the crab has a grip on you.'}));
def(341, flag('kal'), unflag('basicKal'), to(48));
def(342, fight(foe('Demon of the Ring', 12, 20), {win:69}));
def(343, K('cross'), ch('You sneak up behind the magician’s tent.', ['Kurt is with you', 177, 'f:kurt'], ['Otherwise', 59, '!f:kurt']));
def(344, to(100));
def(345, drop('Pistol', 'Mirrors'), note('No sign of your pistol or mirrors.'), to(75));
def(346, R6([[1, 1, 243], [3, 3, 243], [5, 5, 243], [2, 2, iff('has:Book of Craft', to(5), to(167))], [4, 4, iff('has:Book of Craft', to(5), to(167))], [6, 6, iff('has:Book of Craft', to(5), to(167))]], 'Roll one die: odd or even?'));
def(347, end('dead', 'Found with Mencius’s Book of Craft, you are sentenced to burn at dawn.'));
def(348, to(100));
def(349, ch('You approach the tower.', ['You have a Book of Craft', 98, 'has:Book of Craft'], ['Otherwise', 13, '!has:Book of Craft']));
def(350, fight(foe('Green Nightmare', 7, 10), {flee:{to:15, label:'Grab Reinhardt and leap into the river'}, win:140, note:'Reinhardt is useless to you. You may Escape (it automatically wounds you) by leaping into the river.'}));
def(351, note('The audience is for one person only: any companion or Kurt waits outside the palace.'), to(148));
def(352, unflag('dog'), unflag('kurt'), ch('The bird wheels into the sky with you in its talons.', ['You have a shackles key, a Sneeka Scar or a Shauca Scar', 251, 'has:Shackles key|has:Sneeka Scar|has:Shauca Scar'], ['Otherwise', 3, ['!has:Shackles key', '!has:Sneeka Scar', '!has:Shauca Scar']]));
def(353, ch('Khasim carries the carpet out of the cave into the valley.', ['You have a shackles key', 56, 'has:Shackles key'], ['Otherwise', 227, '!has:Shackles key']));
def(354, fight(foe('Raven', 7, 4), {lose:[K('st1'), to(151)], win:95, note:'You cannot die in this fight: if your Stamina falls to zero, you turn to 151.'}));
def(355, ch('The man’s eyes lack the evil ambition of the mages you have met before.', ['Change your mind and strangle him after all', 299], ['Take a gamble and release him', 92]));
def(356, ch('A foreigner was granted permission to live in the Rangor Tower.', ['Go there now', 312], ['Note 312 and request an audience with Asiah Albudur', [flag('m312'), iff('f:bath', to(197), to(162))]], ['Note 312 and go on', [flag('m312'), K('cross'), to(241)]]));
def(357, ch('Snow-capped peaks rise above the horizon.', ['You have 2 or more Provisions', 82, 'prov>=2'], ['Fewer than 2', 172, 'prov<2']));
def(358, to(187));
def(359, st(4, 'crab meat'), ch('Which way along the beach?', ['To the left', 64], ['To the right', 220]));
def(360, item('Silk clothes', 'Lapis lazuli brooch', 'Turban', 'Green leather boots', 'Short sword'), flag('basicKal'), K('full244'), ch('You must continue your search.', ['You have a ruby ring', 130, 'has:Ruby ring'], ['You haven’t', 126, '!has:Ruby ring']));
def(361, K('mirror361'), K('full244'), ch('A horde of living Skeletons rises from the tiny bones.', ['You have the Book of Craft', 190, 'has:Book of Craft'], ['You have the sacred mace', 79, ['!has:Book of Craft', 'has:Sacred mace']], ['Otherwise', 270, ['!has:Book of Craft', '!has:Sacred mace']]));
def(362, ch('The old man knows something about Mencius.', ['Agree to let him teach you his language by magic', 154], ['Demand that he tell you where Mencius is', 269]));
def(363, note('Your broadsword is now a rapier, and you wear red silk: you are in Reinhardt’s body.'), to(67));
def(364, ch('Saba performs on a makeshift stage, in heavy make-up.', ['Wait in ambush and attack the magician', 343], ['Follow him discreetly', 134], ['Give up on Saba', [K('cross'), to(241)]]));
def(365, flag('basicKal'), to(100));
def(366, st(-1, 'hunger'), item('Sneeka Scar'), note('A weasel-like creature bites your hand: a Sneeka Scar.'), to(110));
def(367, ch('It’s Reinhardt, rescued by this wizard.', ['The Switch box is ticked', 266, 'f:switch'], ['Otherwise', 133, '!f:switch']));
def(368, note('The Riddling Reaver’s riddle: “Star-bright, I am born in the heart of the mountain, but my true home is on the brow of beauty. I am a key to your success.”'), fn('d6st', {q:'The first aid kit: roll one die for the Stamina you recover'}), lk(2, 'the Riddling Reaver'), to(100));
def(369, ch('Back at the remains of yesterday’s fire.', ['Follow the river downstream', 245], ['Climb the mountain to get a better view', 388]));
def(370, ch('The storyteller just launches into yet another Burah-Bashar story.', ['You have the word “trail”', 205, 'f:trail'], ['You don’t', [K('cross'), to(241)], '!f:trail']));
def(371, fight(foe('Al-Ra’ad al-Kasif', 6, 10), {lose:[K('st1'), to(151)], win:228, note:'You cannot die: if your Stamina is reduced to zero or less, you turn to 151.'}));
def(372, K('gift372'), item('Vizier’s Robe'), ch('Al-Bakbuk advises you to seek out his brother Al-Haddar in Kallamehr.', ['Go shopping', 248], ['Try to pick up the trail', 322], ['Head for the city of Kallamehr', 348]));
def(373, ch('You don’t have any of Mencius’s blood.', ['Use Kurt', 51, 'f:kurt'], ['Draw a Holy Symbol', 335], ['Try something else', 241]));
def(374, iff('prov<1', st(-2, 'a land almost devoid of edible vegetation'), []), to(76));
def(375, to(38));
def(376, flag('m312'), unflag('trail'), note('You now know where Mencius is: 312.'), K('cross', {n:4}), to(241));
def(377, to(40));
def(378, ch('Mencius is winning the battle with the Genie.', ['You have the word “reflect”', 88, 'f:reflect'], ['Otherwise', 202, '!f:reflect']));
def(379, note('Your jacket is now a fine red jerkin and your sword a bejeweled rapier: Mencius has switched bodies, and this is Reinhardt before you.'), to(67));
def(380, to(348));
def(381, flag('bandage'), K('comp', {sk:6, st:10}), flag('healed'), to(55));
def(382, K('vizier382'));
def(383, to(91));
def(384, item('Wizard’s pouch'), ch('A choice of ways.', ['Retrace your steps and follow the river', iff('f:basicKal|f:kurt', to(68), to(245))], ['Continue along the valley', 118]));
def(385, fight(foe('Pickpocket', 6, 7), {rounds:4, after:204, win:102, note:'Win within 4 Attack Rounds.'}));
def(386, gold(2), ch('Al-Fakik has nothing else of value.', ['You have the word “trail”', 205, 'f:trail'], ['Otherwise', [K('cross'), to(241)], '!f:trail']));
def(387, flag('kal'), unflag('basicKal'), flag('ringSecret'), note('The secret of the ring: when you are told you may use it, add up the digits of the section you are at and subtract the result from the section number.'), ch('Will you:', ['Summon the Genie to reward Al-Bakbuk', 246], ['Summon the Genie to take you straight to Reinhardt', 342], ['Continue without summoning the Genie', 315]));
def(388, ch('From the summit you see far in all directions.', ['Climb back down to the river and follow it downstream', 195], ['Head for the coast and the “city”', 27], ['Make your way towards the plume of smoke', 302]));
def(389, ch('Your cloak’s hood hides your face from the two Dwellers in Darkness.', ['You have a serrated knife', 273, 'has:Serrated knife'], ['Otherwise', 49, '!has:Serrated knife']));
def(390, to(198));
def(391, ch('He squeals in pain at the rope: it may be a ruse.', ['Strangle him to death', 299], ['Change your mind and free him instead', 221]));
def(392, K('ringOpt', {to:378, noIf:'genie', opts:[['Use the word “narcolepsism”', 70, 'f:narco'], ['Shoot Mencius with your pistol', 185, ['has:Pistol', 'has:Lead bullet|has:Silver bullet|has:Diamond']], ['Throw a gold hex', 222, 'has:Gold hex'], ['You can perform none of these actions', 91]], q:'Mencius hovers a meter above the floor, waiting for you to make the first move.'}));
def(393, ch('Night falls in the middle of nowhere.', ['You have a Book of Craft', 263, 'has:Book of Craft'], ['A shackles key, a Sneeka Scar or a Shauca Scar', 178, ['!has:Book of Craft', 'has:Shackles key|has:Sneeka Scar|has:Shauca Scar']], ['Otherwise, and the Switch box is ticked', 84, ['!has:Book of Craft', '!has:Shackles key', '!has:Sneeka Scar', '!has:Shauca Scar', 'f:switch']], ['Otherwise, and it is not ticked', 216, ['!has:Book of Craft', '!has:Shackles key', '!has:Sneeka Scar', '!has:Shauca Scar', '!f:switch']]));
def(394, fight(foe('Spike Fiend', 10, 7), {win:165}));
def(395, ch('From the hilltop you see the river, the sea and a plume of smoke.', ['Climb back down to the river and follow it downstream', 195], ['Head for the coast and the “city”', 27], ['Make your way towards the plume of smoke', 302]));
def(396, ch('“Yes! There’s something you must do for me.”', ['The Switch box is ticked', 266, 'f:switch'], ['Otherwise', 133, '!f:switch']));
def(397, ch('Into which animal did Al-Azrad turn himself?', ['A snake', 54], ['A bird', 282]));
def(398, flag('narco'), note('You commit the spell to memory: “narcolepsism”.'), to(341));
def(399, K('hw399'));
def(400, end('win', 'Reinhardt, Margrave of this land, has returned and pledges his full support to the Magehunter: let all mages quake in their boots.'));
const PG0 = 10, PGN = 127;
const PG = [0, 10, 10, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 13, 13, 13, 13, 14, 14, 14, 14, 15, 16, 16, 16, 16, 20, 20, 20, 20, 17, 17, 17, 17, 17, 21, 21, 21, 18, 18, 18, 18, 19, 19, 19, 19, 22, 22, 22, 23, 23, 23, 24, 25, 25, 26, 26, 26, 26, 27, 27, 27, 28, 28, 28, 28, 28, 29, 29, 29, 29, 29, 32, 32, 32, 32, 30, 30, 30, 31, 31, 31, 31, 33, 33, 33, 33, 34, 34, 34, 35, 35, 35, 35, 36, 36, 37, 37, 37, 37, 38, 38, 39, 39, 39, 40, 40, 40, 41, 44, 44, 44, 44, 42, 42, 42, 42, 42, 43, 43, 45, 45, 45, 46, 46, 46, 46, 47, 47, 47, 47, 47, 47, 48, 48, 49, 49, 49, 49, 49, 50, 50, 50, 50, 50, 51, 51, 52, 52, 52, 53, 53, 53, 54, 54, 54, 54, 54, 55, 55, 55, 56, 56, 56, 57, 57, 57, 57, 57, 58, 58, 58, 58, 58, 58, 59, 59, 59, 59, 60, 60, 61, 61, 61, 62, 62, 62, 62, 62, 62, 63, 63, 63, 63, 64, 64, 64, 64, 64, 65, 65, 65, 65, 66, 66, 66, 66, 67, 67, 67, 68, 68, 68, 68, 69, 69, 69, 69, 69, 70, 70, 70, 71, 71, 71, 71, 71, 71, 72, 72, 72, 73, 73, 74, 74, 74, 74, 75, 75, 75, 75, 75, 76, 76, 76, 76, 77, 77, 77, 78, 78, 78, 79, 79, 79, 79, 80, 80, 81, 81, 81, 82, 82, 82, 83, 83, 83, 84, 85, 85, 85, 85, 85, 85, 86, 86, 86, 86, 86, 86, 86, 87, 87, 87, 87, 88, 88, 89, 89, 89, 89, 90, 90, 91, 92, 92, 92, 93, 93, 93, 93, 94, 94, 94, 94, 94, 94, 94, 95, 95, 95, 96, 96, 96, 97, 97, 97, 98, 98, 98, 98, 98, 99, 99, 99, 99, 99, 99, 100, 100, 100, 100, 100, 101, 101, 102, 102, 102, 102, 102, 103, 103, 103, 104, 104, 105, 105, 105, 105, 105, 106, 106, 107, 107, 107, 107, 107, 108, 108, 108, 109, 109, 109, 110, 110, 111, 111, 112, 112, 113, 113, 114, 114, 115, 115, 115, 115, 116, 116, 116, 116, 117, 117, 117, 117, 118, 118, 118, 119, 119, 120, 120, 120, 120, 121, 121, 122, 122, 122, 123, 123];
const PE = [0, 10, 10, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 13, 13, 13, 14, 14, 14, 14, 14, 16, 16, 16, 16, 16, 20, 20, 20, 17, 17, 17, 17, 17, 17, 21, 21, 18, 18, 18, 18, 18, 19, 19, 19, 19, 22, 22, 22, 23, 23, 24, 24, 25, 26, 26, 26, 26, 27, 27, 27, 27, 28, 28, 28, 28, 28, 29, 29, 29, 29, 32, 32, 32, 32, 32, 30, 30, 31, 31, 31, 31, 33, 33, 33, 33, 33, 34, 34, 35, 35, 35, 35, 35, 36, 37, 37, 37, 37, 37, 38, 38, 39, 39, 40, 40, 40, 40, 41, 44, 44, 44, 44, 42, 42, 42, 42, 42, 43, 45, 45, 45, 46, 46, 46, 46, 47, 47, 47, 47, 47, 47, 47, 48, 48, 49, 49, 49, 49, 49, 50, 50, 50, 50, 50, 51, 51, 52, 52, 52, 53, 53, 53, 54, 54, 54, 54, 54, 55, 55, 55, 56, 56, 57, 57, 57, 57, 57, 58, 58, 58, 58, 58, 58, 59, 59, 59, 59, 59, 60, 60, 61, 61, 61, 62, 62, 62, 62, 62, 62, 63, 63, 63, 64, 64, 64, 64, 64, 64, 65, 65, 65, 66, 66, 66, 66, 67, 67, 67, 67, 68, 68, 68, 68, 69, 69, 69, 69, 70, 70, 70, 71, 71, 71, 71, 71, 71, 72, 72, 72, 72, 73, 73, 74, 74, 74, 74, 75, 75, 75, 75, 75, 76, 76, 76, 76, 77, 77, 78, 78, 78, 79, 79, 79, 79, 79, 80, 81, 81, 81, 81, 82, 82, 82, 83, 83, 83, 85, 85, 85, 85, 85, 85, 86, 86, 86, 86, 86, 86, 86, 87, 87, 87, 87, 87, 88, 88, 89, 89, 89, 90, 90, 90, 91, 92, 92, 93, 93, 93, 93, 93, 94, 94, 94, 94, 94, 94, 95, 95, 95, 95, 96, 96, 96, 97, 97, 98, 98, 98, 98, 98, 99, 99, 99, 99, 99, 99, 99, 100, 100, 100, 100, 100, 101, 101, 102, 102, 102, 102, 103, 103, 103, 104, 104, 104, 105, 105, 105, 105, 105, 106, 107, 107, 107, 107, 107, 108, 108, 108, 108, 109, 109, 109, 110, 111, 111, 112, 112, 112, 113, 113, 114, 115, 115, 115, 115, 115, 116, 116, 116, 116, 117, 117, 117, 117, 118, 118, 119, 119, 119, 120, 120, 120, 120, 121, 122, 122, 122, 123, 123, 123];
const RULINGS = [
  ['Your equipment', 'You start with a pistol, a box of powder and three bullets (two lead, one silver), your broadsword, twelve mirrors, a compass needle, a rope of human hair, undyed clothes, five meals of Provisions and one die of Silver Pieces. Ten Silver Pieces make one Gold Piece; the guide pays with whichever you have and gives change.'],
  ['Words, crosses and circles', 'The guide notes every word the book asks you to write down and counts your crosses (and, once the book asks, your circles), and checks them wherever the book does.'],
  ['Switching bodies', 'Once you know how, wherever your scalp prickles the guide offers the switch it lets you make (the digits of the section added to its number). With the Switch box ticked you use the Companion box’s Skill and Stamina, and your companion uses yours.'],
  ['The secret of the ruby ring', 'Once you know it, wherever the book says you may use the ring, the guide offers it (the digits of the section taken from its number).'],
  ['Places you can go back to', 'Where the book lets you go to the place where you are staying or where you know Mencius is, the guide offers it when you have noted the number.'],
  ['The flying carpet', 'The guide plays the fight on the carpet with you: one row of three squares, Khasim at the front, Reinhardt in the middle and you at the rear. You choose how much Skill to use each round; the loser is pushed back as the chart says and the winner follows.'],
  ['Eating', 'Out of a fight you may eat a meal (4 Stamina) whenever you are hurt: it is offered among your choices.']
];
const fT = (f, o, t) => Object.assign(fn(f, o), {to2:t});
const H2 = {drop:(c, n) => { const i = inv(c).indexOf(n); if(i >= 0) c.inv.splice(i, 1); }};
const digits = n => String(n).split('').reduce((a, b) => a + num(b), 0);
const secN = c => num(c.g && c.g.sec);
const JEWELS = ['Seven pieces of jewelry', 'Jeweled necklace', 'Jewelry', 'Lapis lazuli brooch'];
const jewelOf = c => JEWELS.find(x => hasI(c, x)) || '';
const spAll = c => num(c.gold) * 10 + num(F0(c).sp);
const pay = (c, sp) => { const F = F0(c); let s = num(F.sp); if(s >= sp){ F.sp = s - sp; return; } let need = sp - s; F.sp = 0; const g = Math.ceil(need / 10); c.gold = num(c.gold) - g; F.sp = g * 10 - need; };
const moneyTxt = c => `${num(c.gold)} Gold Pieces${num(F0(c).sp) ? ` and ${F0(c).sp} Silver Pieces` : ''}`;
const priceTxt = sp => sp % 10 === 0 ? `${sp / 10} gp` : `${sp} sp`;
/* the two boxes: yours (c.sk, c.st) and the Companion box (F.cSk, F.cSt); with the Switch box ticked they are exchanged, so c.* is always what you use */
const compSet = (c, sk, st) => { const F = F0(c); F.cSk = sk; F.cSt = st; F.cSkI = sk; F.cStI = st; };
const swapBox = c => { const F = F0(c); if(F.cSk == null) compSet(c, 6, 12); for(const [a, b] of [['sk', 'cSk'], ['st', 'cSt'], ['skI', 'cSkI'], ['stI', 'cStI']]){ const t = c[a]; c[a] = F[b]; F[b] = t; } };
const reinWith = c => { const F = F0(c); return !F.reinDead && !F.missing && !F.abandoned && !F.lost; };
const BUY248 = [['Candles, 12', 1], ['Cloak, fine silk', 180, 'Cloak'], ['Clothing, undyed', 20, 'Undyed clothes'], ['Dagger', 10], ['Gloves, leather', 40], ['Lantern', 30], ['Mirror, small', 5, 'Mirror'], ['Provisions (one meal)', 5, '_prov'], ['Rope, hemp, 10 meters', 70], ['Sword, heavy and curved', 400, 'Curved sword']];
const BUY267 = [['Candles, 12', 1], ['Backpack', 10], ['Cloak, fine silk', 100, 'Cloak'], ['Clothing, undyed', 40, 'Undyed clothes'], ['Dagger', 10], ['Gloves, leather', 30], ['Horse', 400], ['Lantern', 20], ['Mirror, small', 5, 'Mirror'], ['Provisions (one meal)', 8, '_prov'], ['Rope, hemp, 10 meters', 70], ['Sword, heavy and curved', 300, 'Curved sword']];
const SELL267 = [['Horse', 200], ['Ruby ring', 200], ['Gold hex', 5], ['Shauca claw', 30], ['Vizier’s Robe', 400], ['Al-Bakbuk’s glass', 10], ['Crystal goblet', 50], ['Diamond', 1000], ['Magic Amulet', 100], ['Serrated knife', 10], ['Lapis lazuli brooch', 50]];
const itemName = r => r[2] || r[0].replace(/,.*$/, '');
const giveItem = (c, r, h) => { const n = itemName(r); if(n === '_prov'){ c.prov = num(c.prov) + 1; return; } if(n === 'Mirror'){ F0(c).mirrors = num(F0(c).mirrors) + 1; if(!hasI(c, 'Mirrors')) h.addItem(c, 'Mirrors'); return; } h.addItem(c, n); };
const fnx = {
  /* Test your Luck: the trap of 333 springs on the next one */
  lkT(c, s, h){ const F = F0(c); if(F.n333){ delete F.n333; F.t333 = A(s.n); h.say(c, 'Paragraph 333 springs: the guide notes where you are.'); return [to(333)]; }
    const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1); h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? s.y : s.n; },
  trap333(c, s, h){ const F = F0(c), t = F.t333 || []; delete F.t333; h.chg(c, 'lk', -2, {why:'the wild-eyed ragamuffin'}); h.say(c, 'You are automatically Unlucky in the roll you just made.'); return t.length ? t : [to(241)]; },
  skT(c, s, h){ return [fn('skR', s)]; },
  skR(c, s, h){ const mod = num(s.mod), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure'); h.say(c, `${t} against your Skill of ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? s.y : s.n; },
  st3d(c, s, h){ const r = h.roll(3), t = r[0] + r[1] + r[2], ok = t <= num(c.st); h.rec('Resist the spell: three dice against your Stamina', r, 6, 0, ok ? 'You resist' : 'You fall asleep'); return ok ? s.y : s.n; },
  d6st(c, s, h){ if(num(c.st) >= num(c.stI)){ h.say(c, 'You are not injured: you leave the first aid kit.'); return []; } const r = h.roll(1); h.rec(s.q, r, 6, 0); h.chg(c, 'st', r[0], {why:'the first aid kit'}); return []; },
  sp0(c, s, h){ const r = h.roll(1); F0(c).sp = r[0]; h.say(c, `You roll ${r[0]}: ${r[0]} Silver Pieces in your Money box.`); return []; },
  kit0(c, s, h){ const F = F0(c); F.sp = num(F.sp); F.mirrors = 12; F.x = 0; F.own0 = {sk:num(c.skI), st:num(c.stI)}; c.sorW = {n:'Broadsword', atk:0, dmg:2, sword:true, edge:true}; return []; },
  cross(c, s, h){ const F = F0(c), n = num(s.n) || 1; F.x = num(F.x) + n; let t = `${n === 1 ? 'A cross' : n + ' crosses'} on your Adventure Sheet (${F.x} in all)`; if(F.n319){ F.circ = num(F.circ) + n; t += `, and ${n === 1 ? 'a circle' : n + ' circles'} (${F.circ})`; } h.say(c, t + '.'); return []; },
  circ0(c, s, h){ const F = F0(c); F.circ = 0; delete F.n319; return []; },
  prov(c, s, h){ c.prov = Math.max(0, num(c.prov) + num(s.n)); h.say(c, `Provisions: ${c.prov}.`); return []; },
  eat1(c, s, h){ if(num(c.prov) > 0){ c.prov--; h.say(c, `You eat a meal of Provisions to keep up your strength (${c.prov} left).`); return []; } h.chg(c, 'st', -num(s.lose), {why:'no Provisions to eat'}); if(num(c.st) <= 0) return [end('dead', 'Without food your strength gives out.')]; return []; },
  full244(c, s, h){ if(num(c.st) < num(c.stI)){ c.st = num(c.stI); h.say(c, `Stamina restored to ${c.st}.`); } return []; },
  globe5(c, s, h){ const F = F0(c); if(num(F.globeSt) <= 0){ delete F.globeSt; return [to(215)]; } h.say(c, 'Back to the fight with the globe.'); return [to(286)]; },
  st1(c, s, h){ if(num(c.st) < 1) c.st = 1; return []; },
  bullet(c, s, h){ const F = F0(c);
    if(s.silver && hasI(c, 'Silver bullet')){ H2.drop(c, 'Silver bullet'); h.say(c, 'You cross off the silver bullet.'); return []; }
    if(s.alt && hasI(c, s.alt) && (hasI(c, 'Lead bullet') || hasI(c, 'Silver bullet'))) return [ch('Which did you fire?', ['A lead bullet', [drop('Lead bullet')], 'has:Lead bullet'], ['The silver bullet', [drop('Silver bullet')], 'has:Silver bullet'], ['The diamond', [drop(s.alt)]])];
    for(const b of ['Lead bullet', 'Silver bullet'].concat(s.alt ? [s.alt] : [])) if(hasI(c, b)){ H2.drop(c, b); h.say(c, `You cross off a ${b.toLowerCase()}.`); return []; }
    return []; },
  /* scalp prickles: once you know how, you may switch bodies */
  prickle(c, s, h){ const F = F0(c), n = secN(c), t = n + digits(n); if(!F.canSwitch || !reinWith(c)) return []; return [ch('Your scalp prickles. You may switch bodies, if you wish.', [`Switch bodies (${n} + ${digits(n)}: turn to ${t})`, [to(t)]], ['Carry on', []])]; },
  comp(c, s, h){ const F = F0(c); if(s.only && F.switch){ c.sk = s.sk; c.st = s.st; c.skI = s.sk; c.stI = s.st; h.say(c, `Your scores (the Companion box): Skill ${s.sk}, Stamina ${s.st}.`); return []; } compSet(c, s.sk, s.st); h.say(c, `Companion: Skill ${s.sk}, Stamina ${s.st}.`); return []; },
  switchBody(c, s, h){ const F = F0(c); if(!(s.keep && F.cSk != null)) compSet(c, s.csk, s.cst); if(!F.switch){ swapBox(c); F.switch = 1; F.everSwitch = 1; } h.say(c, `Switch box ticked. Your Skill ${num(c.sk)}, Stamina ${num(c.st)}; your companion’s Skill ${num(F.cSk)}, Stamina ${num(F.cSt)}.`); return []; },
  switchBack(c, s, h){ const F = F0(c); if(F.switch){ swapBox(c); delete F.switch; h.say(c, `The tick is erased from the Switch box. Your Skill ${num(c.sk)}, Stamina ${num(c.st)}.`); } return []; },
  switchToggle(c, s, h){ const F = F0(c); swapBox(c); if(F.switch){ delete F.switch; h.say(c, 'The tick is erased: you are back in Reinhardt’s body.'); } else { F.switch = 1; F.everSwitch = 1; h.say(c, 'The Switch box is ticked: you are in Mencius’s body.'); } h.say(c, `Your Skill ${num(c.sk)}, Stamina ${num(c.st)}.`); return []; },
  reinGone(c, s, h){ const F = F0(c); delete F.cSk; delete F.cSt; h.say(c, 'Any items Reinhardt was carrying are gone.'); return []; },
  recover3(c, s, h){ const F = F0(c), lost = Math.max(0, num(F._carp0) - num(c.st)), n = Math.floor(lost / 3) * num(s.n || 2); if(n > 0) h.chg(c, 'st', n, {why:'you were not using weapons'}); return []; },
  swap67(c, s, h){ const F = F0(c); for(const x of ['Pistol', 'Lead bullet', 'Silver bullet', 'Box of powder', 'Undyed clothes', 'Mirrors', 'Compass needle']) while(hasI(c, x)) H2.drop(c, x); F.mirrors = 0; F.sp = 0; c.prov = 0;
    for(const x of ['Fine red clothes', 'Rope of human hair', 'Jewelry']) if(!hasI(c, x)) h.addItem(c, x); c.gold = num(c.gold) + 10; c.sorW = {n:'Rapier', atk:0, dmg:2, sword:true, edge:true};
    h.chg(c, 'sk', -3, {init:1, why:'the body you now inhabit'}); h.chg(c, 'st', -6, {init:1, why:'the body you now inhabit'}); return []; },
  swap75(c, s, h){ const F = F0(c); c.inv = ['Fine red clothes', 'Shackles key', 'Jewelry']; F.mirrors = 0; F.sp = 0; c.prov = 0; c.gold = 10; c.sorW = {n:'Rapier', atk:0, dmg:2, sword:true, edge:true};
    h.say(c, 'All your equipment but the rapier, the fine red clothes and the shackles key is gone; you find 10 Gold Pieces and some jewelry.'); h.chg(c, 'sk', -3, {init:1, why:'the body you now inhabit'}); h.chg(c, 'st', -6, {init:1, why:'the body you now inhabit'}); return []; },
  vizier95(c, s, h){ const L = [['Holy Symbol'], ['Book of Craft'], ['Ruby ring'], ['Wizard’s pouch'], ['Gold hex'], ['Vizier’s Robe', 'robe'], ['Magic Amulet'], ['Pistol', 'gun'], ['Serrated knife'], ['Curved sword', 'sword'], ['Short sword', 'sword']];
    const o = L.filter(x => hasI(c, x[0])).map(x => [`Give him the ${x[0].toLowerCase()}${x[1] === 'gun' ? ' and bullets' : ''}`, [fn('give95', {n:x[0], k:x[1] || ''}), to(382)]]); if(c.sorW) o.push([`Give him your ${c.sorW.n.toLowerCase()}`, [fn('give95', {n:'_w', k:'sword'}), to(382)]]);
    return [ch('Offer the vizier something to help him.', ...o, o.length ? null : ['You have nothing to offer him', [to(382)]])]; },
  give95(c, s, h){ const F = F0(c); H2.drop(c, s.n); if(s.k === 'gun') for(const b of ['Lead bullet', 'Lead bullet', 'Silver bullet', 'Box of powder']) H2.drop(c, b); if(s.k === 'robe') F.gaveRobe = 1;
    if(s.n === '_w'){ c.sorW = null; const nx = ['Curved sword', 'Short sword', 'Dagger', 'Sacred mace'].find(x => hasI(c, x)); if(nx){ H2.drop(c, nx); c.sorW = {n:nx, atk:0, dmg:2, sword:true, edge:true}; } else h.say(c, 'You have no other weapon: −2 to your Attack Strength from now on.'); return []; }
    if(s.k === 'sword' && c.sorW && c.sorW.n === s.n){ const nx = ['Rapier', 'Broadsword', 'Curved sword', 'Short sword', 'Dagger', 'Sacred mace'].find(x => hasI(c, x)); c.sorW = nx ? {n:nx, atk:0, dmg:2, sword:true, edge:true} : null; if(!nx) h.say(c, 'You have no other weapon: −2 to your Attack Strength from now on.'); } return []; },
  vizier382(c, s, h){ return F0(c).gaveRobe ? [to(217)] : [to(326)]; },
  goat106(c, s, h){ const F = F0(c), need = 2 + (F.stay158 ? 0 : 2);
    const after = [ch('Then:', ['Go to where you are staying', [to(158)], 'f:stay158'], ['Lie low while feeding the dog', [to(170)]], ['Continue to search the city', [to(261)]])];
    return [ch(`Goat meat costs 2 Gold Pieces${F.stay158 ? '' : ', and food and lodging for yourself another 2'}.`, [`Pay ${need} Gold Pieces`, [gold(-need)].concat(after), `gold>=${need}`], ['You can’t or won’t pay', [to(267)]])]; },
  goat116(c, s, h){ const j = jewelOf(c);
    return [ch('A goat costs 3 Gold Pieces and you need 2 more to live on for the week.', ['Pay 5 Gold Pieces', [gold(-5), to(193)], 'gold>=5'], [`Pay with jewelry (${j || 'none'}) and 2 Gold Pieces`, [drop(j), gold(-2), to(193)], j ? 'gold>=2' : '!items'], ['Pay with the crystal goblet and 2 Gold Pieces', [drop('Crystal goblet'), gold(-2), to(272)], ['has:Crystal goblet', 'gold>=2']], ['Don’t buy the goat', [to(105)]])]; },
  pick108(c, s, h){ c.gold = 0; F0(c).sp = 0; for(const x of JEWELS.concat(['Ruby ring'])) while(hasI(c, x)) H2.drop(c, x); h.say(c, 'He has taken all your money, your jewelry and your ruby ring.'); return []; },
  birdKeep(c, s, h){ F0(c).bird = num(F0(c)._foeSt); h.say(c, `The bird’s Stamina: ${F0(c).bird}.`); return []; },
  birds120(c, s, h){ const b = num(F0(c).bird) || 15; return [fight([foe('Bird of Prodigious Size', 7, b), foe('First Young Bird', 4, 7), foe('Second Young Bird', 4, 6), foe('Third Young Bird', 5, 8)], {win:11, note:'Fight the birds one at a time.'})]; },
  payAny(c, s, h){ return [{t:'num', q:`How many Gold Pieces do you drop in the bowl? (You have ${num(c.gold)}.)`, k:'pay119', min:1, max:Math.max(1, num(c.gold)), btn:'Pay', simAns:1}, fn('payAny2')]; },
  payAny2(c, s, h){ const v = Math.min(num(F0(c).pay119), num(c.gold)); c.gold = num(c.gold) - v; h.say(c, `You drop ${v} Gold Piece${v === 1 ? '' : 's'} in the bowl.`); return []; },
  bribe162(c, s, h){ const F = F0(c), o = [['Wear the vizier’s robe', [to(351)], 'has:Vizier’s Robe'], ['Bribe them with 15 Gold Pieces', [gold(-15), to(351)], 'gold>=15']];
    for(const x of ['Diamond', 'Seven pieces of jewelry', 'Jeweled necklace', 'Jewelry', 'Crystal goblet', 'Ruby ring', 'Lapis lazuli brooch']) if(hasI(c, x)) o.push([`Bribe them with the ${x.toLowerCase()}`, [drop(x), to(351)]]);
    if(F.ringSecret && hasI(c, 'Ruby ring')) o.push(['Use the secret of the ring (162 − 9: turn to 153)', [to(153)]]);
    o.push(['Choose another option altogether', [to(241)]]); return [ch('To obtain an audience you need a vizier’s robe or a bribe.', ...o)]; },
  pz185(c, s, h){ const ans = [hasI(c, 'Silver bullet') && 66, hasI(c, 'Diamond') && 141, hasI(c, 'Lead bullet') && 19].filter(Boolean);
    return [note('Spell out the kind of bullet you load and add up the letters: A 5, D 7, E 4, I 27, L 3, M 42, N 20, O 33, R 13, S 10, V 9.'), {t:'num', q:'What does it add up to?', k:'pz185', min:1, max:400, btn:'Turn to it', simAns:ans[0] || 1}, fT('pz185b', {}, ['19', '66', '141'])]; },
  pz185b(c, s, h){ const v = num(F0(c).pz185), m = {19:'Lead bullet', 66:'Silver bullet', 141:'Diamond'}[v];
    if(m && hasI(c, m)){ H2.drop(c, m); return [to(v)]; } h.say(c, `${v}: that is not a bullet you have.`); return [ch('What now?', ['Work it out again', [fn('pz185')]], ['Choose another action', [to(392)]])]; },
  ringOpt(c, s, h){ const F = F0(c), n = secN(c), o = (s.opts || []).slice();
    if(F.ringSecret && hasI(c, 'Ruby ring') && !(s.noIf && F[s.noIf])) o.splice(Math.max(0, o.length - 1), 0, [`Use the secret of the ring (${n} − ${digits(n)}: turn to ${s.to})`, s.to]);
    return [ch(s.q, ...o)]; },
  goPlace(c, s, h){ const F = F0(c), o = [];
    if(F.m312) o.push(['Go to the place where you know Mencius is (312)', [to(312)]]); if(F.stay158) o.push(['Go to the place where you are staying (158)', [to(158)]]);
    return [ch('Where now?', ...o, ...(s.opts || []))]; },
  hub241(c, s, h){ const F = F0(c);
    if(num(F.x) >= 3 && !F.home){ delete F.early; h.say(c, 'Three crosses and no word “home”.'); return [to(194)]; }
    if(F.fameU) return [to(383)];
    if(F.fame){ F.fameU = 1; h.say(c, 'You underline the word “fame”.'); }
    if(num(F.x) >= 5 && !F.fame){ F.fame = 1; h.say(c, 'Five or more crosses: you write down the word “fame”.'); }
    const o = [['Approach the authorities', [to(47)], 'f:kal'], ['Make enquiries and hunt for clues', [iff('f:kal', to(74), iff('f:basicKal', to(145), to(8)))]], ['Look for a storyteller', [to(323)], 'f:kal|f:basicKal'], ['Use magehunting methods', [to(373)]], ['Go to the market', [to(267)]]];
    if(F.stay158) o.push(['Go to the place where you are staying (158)', [to(158)]]); if(F.m312) o.push(['Go to the place where you know Mencius is (312)', [to(312)]]);
    return [ch('Which action will you take?', ...o)]; },
  /* the markets */
  shop248(c, s, h){ const F = F0(c), j = jewelOf(c), o = [];
    for(const [i, r] of BUY248.entries()) if(spAll(c) >= r[1]) o.push([`Buy ${r[0]} (${priceTxt(r[1])})`, [fn('buy', {k:'248', i}), fn('shop248')]]);
    if(j) o.push([`Use your jewelry (${j}) to buy one article`, [fn('jewBuy', {k:'248', j}), fn('shop248')]]);
    if(hasI(c, 'Crystal goblet')) o.push(['Offer the crystal goblet in exchange for one item', [fn('jewBuy', {k:'248', j:'Crystal goblet', then:272})]]);
    o.push(['Finish your shopping', [iff('f:kurt', to(304), iff('has:Ruby ring', to(130), to(198)))]]);
    return [ch(`The market (you have ${moneyTxt(c)}).`, ...o)]; },
  market267(c, s, h){ const F = F0(c), o = [];
    for(const [i, r] of BUY267.entries()) if(spAll(c) >= r[1]) o.push([`Buy ${r[0]} (${priceTxt(r[1])})`, [fn('buy', {k:'267', i}), fn('market267')]]);
    for(const [i, r] of SELL267.entries()) if(hasI(c, r[0])) o.push([`Sell ${r[0].replace(/^Vizier/, 'the vizier')} (${priceTxt(r[1])})`, [fn('sell', {i}), fn('market267')]]);
    for(const x of ['Seven pieces of jewelry', 'Jeweled necklace', 'Jewelry']) if(hasI(c, x)) o.push([`Sell ${x.toLowerCase()} (one die × 10 gp a piece)`, [fn('sellJ', {n:x}), fn('market267')]]);
    if(F.dog || F.kurt) o.push(['Obtain goat meat for your dog', [to(106)]]);
    if(F.ringSecret && hasI(c, 'Ruby ring')) o.push(['Use the secret of the ring (267 − 15: turn to 252)', [to(252)]]);
    o.push(['You have bought all you need', [K('cross'), to(241)]]);
    return [ch(`Kallamehr’s marketplace (you have ${moneyTxt(c)}).`, ...o)]; },
  buy(c, s, h){ const r = (s.k === '248' ? BUY248 : BUY267)[s.i]; pay(c, r[1]); giveItem(c, r, h); h.say(c, `You buy ${r[0].toLowerCase()} for ${priceTxt(r[1])}.`); return []; },
  jewBuy(c, s, h){ const L = s.k === '248' ? BUY248 : BUY267; return [ch(`What will you take for the ${s.j.toLowerCase()}?`, ...L.map(r => [r[0], [fn('jewBuy2', {j:s.j, r}), ...(s.then ? [to(s.then)] : [])]]))]; },
  jewBuy2(c, s, h){ H2.drop(c, s.j); giveItem(c, s.r, h); h.say(c, `You trade the ${s.j.toLowerCase()} for ${s.r[0].toLowerCase()}.`); return []; },
  sell(c, s, h){ const r = SELL267[s.i]; H2.drop(c, r[0]); const F = F0(c); c.gold = num(c.gold) + Math.floor(r[1] / 10); F.sp = num(F.sp) + r[1] % 10; h.say(c, `You sell the ${r[0].toLowerCase()} for ${priceTxt(r[1])}.`); return []; },
  sellJ(c, s, h){ const r = h.roll(1); h.rec('Sell jewelry: one die × 10 Gold Pieces', r, 6, 0); H2.drop(c, s.n); c.gold = num(c.gold) + r[0] * 10; h.say(c, `You get ${r[0] * 10} Gold Pieces.`); return []; },
  genieShop(c, s, h){ return [ch('The Genie produces any of the items in the market for you.', ...BUY267.map((r, i) => [`Take ${r[0].toLowerCase()}`, [fn('genie2', {i}), fn('genieShop')]]), ['That is all you want', []])]; },
  genie2(c, s, h){ giveItem(c, BUY267[s.i], h); return []; },
  horse249(c, s, h){ const F = F0(c); h.addItem(c, 'Horse'); if(F.reinDead){ if(!hasI(c, 'Shackles key')) h.addItem(c, 'Shackles key'); h.say(c, 'You retrieve Reinhardt’s possessions and the key to Mencius’s shackles.'); } return []; },
  gift372(c, s, h){ const F = F0(c); if(F.g69){ delete F.g69; return []; } const j = jewelOf(c); if(j) H2.drop(c, j); else if(hasI(c, 'Ruby ring')) H2.drop(c, 'Ruby ring'); return []; },
  mirror361(c, s, h){ const F = F0(c); if(num(F.mirrors) < 6) return []; return [ch('Evil lurks inside this tower.', [`Place six or more mirrors in a circle round the tower (you have ${F.mirrors})`, [fn('mir2'), flag('reflect')]], ['Don’t', []])]; },
  mir2(c, s, h){ const F = F0(c); F.mirrors = 0; H2.drop(c, 'Mirrors'); h.say(c, 'You cross off the mirrors.'); return []; },
  cell279(c, s, h){ const F = F0(c); delete F.early; if(reinWith(c) && F.cSk != null){ F.missing = 1; h.say(c, 'There is no sign of your companion: the word “missing”.'); } if(F.kurt) h.say(c, 'Kurt runs up to you, none the worse.'); return num(F.x) >= 1 ? [to(241)] : [to(100)]; },
  home325(c, s, h){ const F = F0(c), o = F.own0 || {sk:num(c.skI), st:num(c.stI)};
    if(hasI(c, 'Shackles key')){ F.lost = 1; h.say(c, 'You had a shackles key: the word “lost”.'); }
    c.skI = o.sk; c.stI = o.st; c.sk = o.sk; c.st = o.st; delete F.switch; delete F.cSk; delete F.cSt;
    c.inv = ['Red clothing', 'Pistol', 'Box of powder', 'Lead bullet']; c.gold = 25; F.sp = 0; c.prov = 2; F.mirrors = 0; F.home = 1; F.early = 1; c.sorW = null;
    h.say(c, 'You are back in your own body, Skill and Stamina at their Initial values; all your possessions are gone.'); return []; },
  mencius331(c, s, h){ return [fight(foe('Mencius', Math.max(1, num(c.skI) - 2), num(c.stI)), {noDmg:0, noHurt:0, foeDmg:0.0001, postRound:'blast29', downAt:2, win:[iff('f:reflect', to(124), to(174))], note:'He attacks with magic: his blast costs you 1 Stamina in the first round and 2 in every round after. Bring him to 2 Stamina or less.'})]; },
  skulk307(c, s, h){ const k = F0(c).skulk || {st:6}; return [fight(foe('Shrouded Skulker', 8, num(k.st) || 6), {win:258})]; },
  snake54(c, s, h){ F0(c)._s54 = num(c.st); return [fight(foe('Al-Azrad the Snake', 6, 6), {lose:[K('st1'), to(151)], win:[K('snakeWin'), to(294)], note:'You cannot die in this fight: if your Stamina reaches zero you lose. Win and you recover 2 Stamina for every 3 lost.'})]; },
  snakeWin(c, s, h){ const lost = Math.max(0, num(F0(c)._s54) - num(c.st)), n = Math.floor(lost / 3) * 2; if(n) h.chg(c, 'st', n, {why:'the wrestling bout is over'}); return []; },
  hw399(c, s, h){ const F = F0(c), comp = reinWith(c) && F.cSk != null;
    if(!comp) return [fight([foe('First Highwayman', 7, 8), foe('Second Highwayman', 6, 7)], {win:80, note:'You are alone: fight them one at a time.'})];
    if(!F.everSwitch) return [fight(foe('First Highwayman', 7, 8), {win:156, note:'Your companion is forced to fight the second highwayman: you fight the first.'})];
    const csk = num(F.cSk) - (F.cArmed === 0 ? 2 : 0);
    return [fight([foe('First Highwayman', 7, 8), foe('Second Highwayman', 6, 7)], {allies:[{n:'Reinhardt', sk:csk, st:num(F.cSt)}], win:249, note:'You fight the first highwayman while your companion fights the second at the same time. If your companion falls, the second waits until your opponent is dead.'})]; },
  /* the bird and the serpent: you may strike either creature each round */
  serp251(c, s, h){ const F = F0(c); F.sb = {b:num(F.bird) || 15, s:9}; return [fn('serpR')]; },
  serpR(c, s, h){ const F = F0(c), S2 = F.sb; if(S2.b <= 0) return [to(60)]; if(S2.s <= 0) return [to(120)];
    return [ch(`The Bird of Prodigious Size (Stamina ${S2.b}) fights the Winged Serpent (Stamina ${S2.s}).`, ['Attack the Winged Serpent', [fn('serpA', {tg:'s'})]], ['Attack the bird', [fn('serpA', {tg:'b'})]], ['Leave them to it', [fn('serpA', {tg:''})]])]; },
  serpA(c, s, h){ const F = F0(c), S2 = F.sb, rb = h.roll(2), rs = h.roll(2), ab = rb[0] + rb[1] + 7, as = rs[0] + rs[1] + 8; h.rec('The bird and the serpent', rb.concat(rs), 6, 0, `Bird ${ab}, Serpent ${as}`);
    if(ab > as){ S2.s -= 2; h.say(c, `The bird wounds the serpent (${ab} to ${as}): serpent ${Math.max(0, S2.s)}.`); } else if(as > ab){ S2.b -= 2; h.say(c, `The serpent wounds the bird (${as} to ${ab}): bird ${Math.max(0, S2.b)}.`); } else h.say(c, 'They trade no blows.');
    if(s.tg){ const ry = h.roll(2), ay = ry[0] + ry[1] + num(c.sk), their = s.tg === 'b' ? ab : as; h.rec('Your Attack Strength', ry, 6, num(c.sk), ay > their ? 'A hit' : 'No wound'); if(ay > their){ S2[s.tg] -= 2; h.say(c, `You wound the ${s.tg === 'b' ? 'bird' : 'serpent'} (${ay} to ${their}).`); } else h.say(c, `You cannot find an opening (${ay} to ${their}).`); }
    return [{t:'roll', d:'1d6', q:'The struggle in the air: roll one die', tbl:[[1, 3, A([fn('serpR')])], [4, 5, A([st(-1, 'a stray blow'), fn('serpR')])], [6, 6, A([note('The bird lets go of you.'), to(60)])]]}]; },
  /* the fight on the flying carpet */
  carpet21(c, s, h){ const F = F0(c); if(F.cSk == null) compSet(c, 6, 12); F.cp = {you:2, rein:1, rst:num(F.cSt), y:0, ry:0}; F._carp0 = num(c.st); return [fn('cpR')]; },
  cpR(c, s, h){ const F = F0(c), P = F.cp; if(P.rst <= 0){ h.say(c, 'Reinhardt is beaten.'); return [to(209)]; }
    return [note(`On the carpet: Khasim at the front, ${P.rein === 1 ? 'Reinhardt in the middle and you at the rear' : P.you === 1 ? 'you in the middle and Reinhardt at the rear' : 'you and Reinhardt'} (Reinhardt’s Stamina ${P.rst}).`), {t:'num', q:`How much of your Skill (up to ${num(c.sk)}) will you use this round?`, k:'cpk', min:0, max:num(c.sk), btn:'Fight the round', simAns:num(c.sk)}, fn('cpA')]; },
  cpA(c, s, h){ const F = F0(c), P = F.cp, k = Math.min(num(F.cpk), num(c.sk)), ry = h.roll(2), rr = h.roll(2), ay = ry[0] + ry[1] + k, ar = rr[0] + rr[1] + num(F.cSk);
    h.rec('Attack round on the carpet', ry, 6, k, '', {you:ay, name:'Reinhardt', dice:rr, adds:num(F.cSk), tot:ar});
    if(ay === ar){ h.say(c, `Both ${ay}: no harm done.`); return [fn('cpR')]; }
    const youWin = ay > ar; if(youWin){ P.rst -= 2; h.say(c, `You win the round (${ay} to ${ar}): Reinhardt −2, Stamina ${Math.max(0, P.rst)}.`); } else { h.chg(c, 'st', -2, {why:`Reinhardt wins the round (${ar} to ${ay})`}); if(num(c.st) <= 0) return [end('dead', 'Reinhardt beats you on the carpet.')]; }
    P.win = youWin ? 'you' : 'rein';
    return [ch('Test your Luck on the blow?', ['Test your Luck', [fn('cpL')]], ['No', []]), {t:'roll', d:'1d6', q:`${youWin ? 'Reinhardt' : 'You'} must fall back: roll one die (1 back to one side, 2–5 straight back, 6 back to the other side)`, k:'cpd', tbl:[[1, 6, A([fn('cpP')])]]}]; },
  cpL(c, s, h){ const F = F0(c), P = F.cp, r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.lk); h.rec('Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1);
    if(P.win === 'you'){ P.rst += ok ? -2 : 1; h.say(c, ok ? 'Lucky: 2 more off Reinhardt.' : 'Unlucky: Reinhardt gets 1 back.'); } else { if(ok){ c.st = num(c.st) + 1; h.say(c, 'Lucky: you take 1 less.'); } else { h.chg(c, 'st', -1, {why:'Unlucky'}); if(num(c.st) <= 0) return [end('dead', 'Reinhardt beats you on the carpet.')]; } } return []; },
  cpP(c, s, h){ const F = F0(c), P = F.cp, d = num(F.cpd), L = P.win === 'you' ? 'rein' : 'you', W2 = P.win, dir = P[W2] > P[L] ? -1 : 1, from = P[L];
    if(d === 1 || d === 6){ h.say(c, `${L === 'you' ? 'You are' : 'Reinhardt is'} forced back off the side of the carpet!`); return L === 'you' ? [to(60)] : [to(72)]; }
    const nx = from + dir; if(nx < 0 || nx > 2){ h.say(c, `${L === 'you' ? 'You are' : 'Reinhardt is'} pushed back over the edge of the carpet!`); return L === 'you' ? [to(60)] : [to(72)]; }
    P[L] = nx; P[W2] = from; h.say(c, `${L === 'you' ? 'You are' : 'Reinhardt is'} pushed back; the winner follows up.`);
    if(nx === 0) return [note('Into Khasim’s square: the whole carpet shakes!'), {t:'roll', d:'2d6', q:'Stay on the carpet: two dice against your Skill', k:'cs1', tbl:[[2, 12, A([fn('cpS')])]]}];
    return [fn('cpR')]; },
  cpS(c, s, h){ const F = F0(c); const youOff = num(F.cs1) > num(c.sk); return [{t:'roll', d:'2d6', q:'Two dice for Reinhardt against his Skill', k:'cs2', tbl:[[2, 12, A([fn('cpS2', {y:youOff ? 1 : 0})])]]}]; },
  cpS2(c, s, h){ const F = F0(c), rOff = num(F.cs2) > num(F.cSk); if(s.y){ h.say(c, rOff ? 'You both fall off the carpet!' : 'You fall off the carpet!'); return [to(60)]; } if(rOff){ h.say(c, 'Reinhardt falls off the carpet!'); return [to(72)]; } h.say(c, 'You both keep your seats.'); return [fn('cpR')]; },
  /* fights */
  blast29(c, st, f, r, h){ if(f.rnd < 1) return null; const n = f.rnd === 1 ? 1 : 2; h.chg(c, 'st', -n, {why:'Mencius’s magical blast'}); return null; },
  kurt1(c, st, f, r, h){ const x = f.foes.find(y => y.st > 0); if(x){ x.st -= 1; h.say(c, `Kurt bites ${x.n}: −1, Stamina ${Math.max(0, x.st)}.`); } return null; },
  skulk53(c, st, f, h){ const x = f.foes[0]; if(f.rnd >= 4 && x.st > 0){ F0(c).skulk = {st:x.st}; h.say(c, `Four rounds: the Skulker has Skill 8, Stamina ${x.st}.`); return [to(307)]; } return null; },
  globeRound(c, st, f, h){ const x = f.foes[0]; if(f.won > 0){ F0(c).globeSt = Math.max(0, x.st); return [to(346)]; } return null; },
  sting229(c, st, f, r, h){ const F = F0(c); if(!r) return f.foes[0].st > 0 ? {label:'The Scorpion’s sting: roll two dice for its second attack', n:2} : null;
    const as = r[0] + r[1] + 8, you = f.as ? num(f.as.you) : 0; if(as > you && !F.stung){ F.stung = 1; F.stungAt = f.rnd; h.say(c, `The sting (${as}) beats your ${you}: you have been stung! Defeat the Scorpion within 4 rounds.`); } else if(as > you) h.say(c, `The sting (${as}) beats your ${you} again.`); else h.say(c, `You parry its sting (${as} to ${you}).`); return null; },
  sting229b(c, st, f, h){ const F = F0(c); if(F.stung && f.foes[0].st > 0 && f.rnd - num(F.stungAt) >= 4) return [end('dead', 'The Scorpion’s venom kills you.')]; return null; },
  crab314(c, st, f, h){ if(f.rnd === 1 && f.lost > 0){ st._grip = 1; h.say(c, 'The crab grasps you in its pincer: −2 to your Attack Strength until you kill it.'); } return null; }
};
const book0 = {id:'ff:57', sys:'ff', title:'Magehunter', series:'Fighting Fantasy', start:'start', S, fn:fnx, potion:false, prov0:5,
  rulings:[
    {k:'r106', q:'Section 106 says that if you have somewhere to stay you turn to “the appropriate paragraph”, but names none.', why:'The book gives no number.', a:'The guide offers the place where you are staying (158) if you have noted it, beside the two choices for feeding the dog', b:'The guide offers the place where you are staying (158) if you have noted it, beside the two choices for feeding the dog'},
    {k:'r399', q:'Section 399 says that if you defeat the first highwayman your companion stops fighting.', why:'The guide’s fight goes on with your companion until both are beaten.', a:'Your companion fights on beside you', b:'Your companion fights on beside you'},
    {k:'r229', q:'Section 229: the Scorpion’s sting is compared with your Attack Strength in the same round.', why:'The book says to compare Attack Strengths as normal.', a:'The guide rolls the sting after each round and compares it with your Attack Strength that round', b:'The guide rolls the sting after each round and compares it with your Attack Strength that round'}
  ],
  kit:['Pistol', 'Box of powder', 'Lead bullet', 'Lead bullet', 'Silver bullet', 'Mirrors', 'Compass needle', 'Rope of human hair', 'Undyed clothes'], weapon:'Broadsword', bareLabel:'none <small>(−2 to your Attack Strength)</small>',
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, ''], st3d:(c, st) => ['Resist the spell: three dice against your Stamina', 3, ''], sellJ:(c, st) => ['Sell jewelry: one die', 1, '']},
  kitText:'Your pistol with a box of powder and three bullets (two lead, one silver), your basket-hilted broadsword, twelve mirrors, a compass needle, a rope of human hair, clothes of undyed cloth, five meals of Provisions and a die of Silver Pieces.',
  startLine:'The castle of the late Margrave Mechtner.',
  onRoll(c){ const F = F0(c); c.gold = 0; c.prov = 5; c.sorW = {n:'Broadsword', atk:0, dmg:2, sword:true, edge:true}; },
  noWeapon(c){ return -2; },
  test(c, t){ const F = F0(c); if(t === 'meWound') return !!F.switch && !F.healed; if(t === 'wound') return !F.healed && (!!F.switch || (reinWith(c) && F.cSk != null)); if(/^[a-zA-Z]\w*$/.test(t)) return !!F[t]; },
  fightStart(c, st, f, h){ const F = F0(c), sec = String(c.g.sec); if(st._init) return; st._init = 1; F._carp0 = num(c.st);
    if(sec === '286' && F.globeSt != null){ f.foes[0].st = num(F.globeSt); h.say(c, `The fight with the globe goes on: Stamina ${F.globeSt}.`); }
    if(st.pre === 'kurtLost'){ if(F.kurt || F.dog){ delete F.kurt; delete F.dog; h.say(c, 'Kurt falls, cut to pieces by the bronze blades.'); } if(reinWith(c) && F.cSk != null){ F.lost = 1; h.say(c, 'Your companion falls too: the word “lost”.'); } }
    if(sec === '229'){ delete F.stung; delete F.stungAt; } },
  fightAdj(c, st, kind, x, v, f){ const sec = String(c.g.sec);
    if(kind === 'sk'){ let k = v; if(st._grip) k -= 2; if(hasI(c, 'Sacred mace')) k += 4; return k; }
    if(kind === 'foe'){ if(sec === '314' && f && f.rnd === 1) return v + 2; return v; }
    if(kind === 'foeDmg' && st.foeDmg === 0.0001) return 0;
    return v; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const F = F0(c), o = [];
    if(num(c.st) < num(c.stI) && num(c.prov) > 0) o.push([`Eat a meal (4 Stamina; ${num(c.prov)} left)`, [prov(-1), st(4, 'a meal')]]);
    if(F.n319 && num(F.circ) >= 4) o.push(['You have four circles: turn to 319', [to(319)]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['Money', moneyTxt(c)], ['Crosses', String(num(F.x))]]; if(F.n319) r.push(['Circles', String(num(F.circ))]);
    const W = [['trail', 'trail'], ['fame', F.fameU ? 'fame (underlined)' : 'fame'], ['early', 'early'], ['kal', 'kal'], ['basicKal', 'basic kal'], ['bath', 'bath'], ['reflect', 'reflect'], ['genie', 'genie'], ['bandage', 'bandage'], ['narco', 'narcolepsism'], ['home', 'home'], ['lost', 'lost'], ['missing', 'missing'], ['abandoned', 'abandoned'], ['kurt', 'Kurt']].filter(x => F[x[0]]).map(x => x[1]);
    if(W.length) r.push(['Words', W.join(', ')]); const N = [F.m312 && '312', F.stay158 && '158', F.n333 && '333'].filter(Boolean); if(N.length) r.push(['Numbers noted', N.join(', ')]);
    if(num(F.mirrors)) r.push(['Mirrors', String(F.mirrors)]);
    if(F.cSk != null) r.push(['Companion box', `Skill ${num(F.cSk)}, Stamina ${num(F.cSt)}${F.switch ? ' (Switch ticked)' : ''}`]); return r; }
};
for(const k of Object.keys(S)) S[k].s.unshift(flag('v' + k));
S['69'].s.unshift(flag('g69'));
const T2M = {globe5:['215', '286'], hub241:['194', '383', '47', '74', '145', '8', '323', '373', '267', '158', '312'], goPlace:['312', '158'], shop248:['304', '130', '198', '272'], market267:['106', '252', '241'], prickle:[], carpet21:['209', '72', '60'], cpR:['209'], cpP:['60', '72'], cpS2:['60', '72'], serp251:['60', '120'], serpR:['60', '120'], serpA:['60'],
  vizier95:['382'], vizier382:['217', '326'], goat106:['158', '170', '261', '267'], goat116:['193', '272', '105'], bribe162:['351', '153', '241'], pz185:['19', '66', '141'], pz185b:['19', '66', '141', '392'], cell279:['241', '100'], trap333:['241'], lkT:['333'], skulk53:['307'], globeRound:['346'], birds120:['11'], skulk307:['258'], snake54:['294', '151'], hw399:['80', '156', '249'], mencius331:['124', '174'], payAny:[], jewBuy:['272']};
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = [...(T2M[x.f] || [])];
    if(x.f === 'prickle'){ /* filled per section below */ }
    if(x.f === 'ringOpt' && x.to) o.push(String(x.to));
    for(const k of ['y', 'n', 'win', 'to', 'opts']){ const v = x[k]; if((typeof v === 'number' && k !== 'n' && v >= 1 && v <= 400 && v === Math.floor(v)) || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); else if(Array.isArray(v)) JSON.stringify(v, (kk, z) => { if(z && z.t === 'goto') o.push(String(z.to)); if(Array.isArray(z) && typeof z[1] === 'number' && z[1] >= 1) o.push(String(z[1])); return z; }); else if(v && v.t === 'goto') o.push(String(v.to)); }
    if(o.length) x.to2 = [...new Set(o)]; }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
for(const k of Object.keys(S)) for(const x of S[k].s) if(x && x.t === 'fn' && x.f === 'prickle') x.to2 = [String(num(k) + digits(k))];
window.BOOKS.ff57 = book0;
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), fn('kit0'), fn('sp0'), to(1));
})();
