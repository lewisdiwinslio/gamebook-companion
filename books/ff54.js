/* Ian Livingstone, Legend of Zagor (Fighting Fantasy 54, Puffin, 1993). Sections 1 to 400.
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
def(1, ch('A ship waits to carry you west to Tower Island and Castle Argent.', ['Set off immediately', 220], ['Spend gold on equipment', 56], ['Try to get extra gold', 206], ['Consult the king’s sages', 154]));
def(2, K('meal'), K('ring'), item('Scroll: Open'), lk(1, 'the find'), to(33));
def(3, ch('A long passageway with doors on both sides. Choose an area you have not explored.', ['The first door to the south', 320], ['The second door to the south', 144], ['The north side passage', 218], ['The third door to the south', 378], ['The single door to the north', 196], ['The far end of the west passage', 357]));
def(4, note('Two actions before it is formed; a free attack does 2 Stamina to it.'), K('free', {n:2}), fight(foe('Skeletal Dragon', 10, 20, {undead:1}), {win:[K('chest'), gold(7), item('Ebony Wand'), ch('The wand is of use only to Sallazar the wizard.', ['You are Sallazar', 25, 'f:sallazar'], ['You are not', 51, '!f:sallazar'])]}));
def(5, ch('Mid-way along the Passage of Hawks. Choose an area you have not explored.', ['Head due south', 399], ['Open the green door to the east', 287], ['Make for the crossroads to the east', 92], ['Open the white door to the west', 224], ['Open the second door to the west', 275], ['Go west and down the south passage', 72], ['Go west and down the north passage', 385]));
def(6, SK(luck(103, 265, 'Test your Luck'), [st(-2, 'sprained muscles'), luck(103, 265, 'Test your Luck')], 'The doors are very heavy: Test your Skill, adding 2', 2));
def(7, to(41));
def(8, K('dash8'));
def(9, ch('Elranel the Master Thief offers to sell you something.', ['Consider the items he has for sale', 66], ['Consider the information he could give', 22]));
def(10, fight(foe('Stone Guardian', 8, 14), {flee:{to:186}, win:[K('goldDie', {plus:2}), item('Crystal Oil'), ch('You may explore the side passage.', ['Explore the side passage, if not done before', 208], ['Make for the main cavern across the rope bridge', 186])]}));
def(11, K('surp', {n:2, r1:2}), to(174));
def(12, K('meal', {n:2}), item('Herbal Liqueur', 'Herbal Liqueur'), K('oat', {n:3}), lk(1, 'the find'), fight(foe('Plague Bearer', 5, 4, {undead:1}), {loseRow:1, loseRowTo:45, win:ch('You may open one of the colored doors.', ['The blue door', 327], ['The yellow door', 205], ['Leave the barracks area', 64])}));
def(13, st(-2, 'the scything blade'), ch('Three starving young men back away from you.', ['Fight them', 59], ['Talk to them', 100]));
def(14, K('secs', {n:30, fly:0, ring:10}), iff('st>=4', 400, 310));
def(15, ch('You could disguise yourself as a Zombie with the cream and powder.', ['Take the disguise', [flag('disguise'), note('You will be asked later whether you are using this disguise.'), ch('Where now?', ['Head along the north passageway', 385], ['Go back east along the Passage of Hawks', 111])]], ['Leave it', ch('Where now?', ['Head along the north passageway', 385], ['Go back east along the Passage of Hawks', 111])]));
def(16, K('shop16'), ch('Done with the merchant?', ['Buy anything else from him', 168], ['Leave and search elsewhere', 218]));
def(17, ch('A small sliding panel in the eastern wall.', ['Open the panel', 34], ['The door in the west wall', 390], ['The central door in the north wall', 91], ['The westernmost door in the north wall', 282]));
def(18, stDieS('the bleeding bites'), K('plague', {k:'vamp'}), ch('Where now?', ['Make for the fountain', 47], ['Back away from this room', 3]));
def(19, K('free', {n:1}), to(39));
def(20, ch('A long-deserted barracks complex.', ['Make a prolonged search', 53], ['Open the door opposite, if not done before', 318], ['Open the double doors at the far end of the entrance hall', 376]));
def(21, end('dead', 'The Zagor-Demon’s talons tear into you, so close to victory.'));
def(22, K('info22'));
def(23, ch('The runes are a trap against magical entry.', ['Open the door normally', 339], ['Leave and search elsewhere', 376]));
def(24, ch('Whose spirit did you try to reach?', ['Rabellan or Reindrech', 36], ['Chanquin', 323], ['Dorrick', 308]));
def(25, item('Wand of the Hawk'), K('hawk25'), lk(2, 'this wonderful find'), to(51));
def(26, ch('A deep pit now blocks the way south. Explore an area you have not entered before.', ['Open the door to your right', 55], ['Open the door to your left', 112], ['Make for the junction between the two passages', 43]));
def(27, prov(4), lk(1, 'this fortunate find'), SK(unflag('m27'), flag('m27'), 'The lizard spits phlegm: Test your Skill'), iff('f:m27', fight(foe('Corpse Lizard', 7, 9), {skMod:-2, note:'Choking on the filth: −2 to your Attack Strength.', win:ch('A slime trail leads away.', ['Track the monster’s route', 116], ['Search elsewhere in the castle', 376])}), fight(foe('Corpse Lizard', 7, 9), {win:ch('A slime trail leads away.', ['Track the monster’s route', 116], ['Search elsewhere in the castle', 376])})));
def(28, fight([foe('Great Crown Zombie', 8, 12, {undead:1}), foe('Great Crown Zombie', 8, 12, {undead:1})], {head28:1, note:'You may aim at the head: −3 to your Attack Strength that round, but a hit knocks off the circlet (−2 Skill and −6 Stamina to that Zombie).', win:ch('A door in the west wall.', ['Open it', 234], ['Open the door with the grille outside', 51], ['Head back north to explore elsewhere', 357])}));
def(29, fight(foe('Sir Davian', 12, 16), {win:[gold(1), K('ring29'), ch('Leave and explore elsewhere.', ['Head south and then east', 399], ['Go north to the Passage of Hawks', 111])]}));
def(30, ch('A narrow crawlway leads to an end-chamber.', ['Crawl along it', 86], ['Continue northwards', 271]));
def(31, ch('Zagor is about to unleash a magical attack. Get to close quarters!', ['Use a catapult attack (not done before)', 349, '!v349'], ['Drink a Potion of Flying', [drop('Potion of Flying'), to(383)], 'has:Potion of Flying'], ['Race up the steps', 207], ['Use a magical weapon to cleave a path', 133, 'magicW']));
def(32, ch('Gambling in the seaboard taverns.', ['Spend 1 Luck to add 1 to the roll', [lk(-1, 'luck spent'), flag('g32'), K('gamble32')], 'lk>=1'], ['Just roll', K('gamble32')]));
def(33, K('spot', {y:141, n:376}));
def(34, SK([], [st(-4, 'the poisoned blade'), K('skBoth', {n:-1})], 'Slide the panel: Test your Skill'), ch('Open a door in the Throne Room you have not opened.', ['The door in the west wall', 390], ['The central door in the north wall', 91], ['The westernmost door in the north wall', 282]));
def(35, iff('f:orcInvis', fight(foe('Great Orc', 8, 7), {skMod:-2, note:'This Orc is invisible: −2 to your Attack Strength.'}), fight(foe('Great Orc', 8, 7))), fight(foe('Great Orc', 8, 7), {win:[gold(1), prov(1), to(357)]}));
def(36, ch('The west wing. Try a door you have not opened before.', ['The east doors', 7], ['The plain door to the north', 274], ['The north door with the shield on it', 124], ['The unmarked door to the south', 185], ['The south door with the crown on it', 152]));
def(37, ch('The onyx door’s runes speak of Elementals; they cannot be harmed without a magical weapon.', ['Open the onyx door', 78], ['Open the door bearing the shield', 259]));
def(38, item('Empty glass bottle'), ch('The kitchen.', ['Cast a Light spell to see into the Feast Hall', [K('cast', {sp:'Light'}), to(279)], 'cast:Light'], ['Search the boxrooms and cupboards', 27], ['Choose another area to explore', 376]));
def(39, note('No rest or other action between pairs.'), fight([foe('Orc', 6, 5), foe('Orc', 6, 5)], {mode:'all'}), fight([foe('Great Orc', 7, 6), foe('Great Orc', 7, 6)], {mode:'all'}), fight([foe('Great Orc', 7, 6), foe('Great Orc', 7, 6)], {mode:'all'}), fight([foe('Mutant Orc', 7, 8), foe('Mutant Orc', 7, 8)], {mode:'all'}), fight([foe('Great Crown Zombie', 8, 12, {undead:1}), foe('Great Crown Zombie', 8, 12, {undead:1})], {mode:'all', head28:1, note:'You may aim at the head: −3 to your Attack Strength that round, but a hit knocks off the circlet (−2 Skill and −6 Stamina to that Zombie).', win:82}));
def(40, st(-5, 'the tendrils of magical force'), ch('The ghostly form of a wizard appears.', ['Attack him', 114], ['Talk, if you know his name', K('pz', {key:'name40', q:'His name as a number: A = 1, B = 2 and so on, added up and doubled', back:40})], ['Try to bribe him', 371], ['Flee', 335]));
def(41, ch('The Bronze Stride. Open a door you have not opened before.', ['The black and gold door', 332], ['The other door to the north', 216], ['The doors to the east wing', 361], ['The doors to the west wing', 248], ['Rest in the Chamber of Meditation (once only)', [flag('medUsed'), K('meal'), K('stFull'), to(41)], ['v62', '!f:medUsed']]));
def(42, R6([[1, 3, 388], [4, 6, 203]], 'Roll one die'));
def(43, ch('An east–west passage that stinks of Orcs. Explore an area you have not entered before.', ['Open the door to the Orc barracks', 204], ['Open the further door to the east', 67], ['Head west and then northwards', 368]));
def(44, to(75));
def(45, end('dead', 'The horror’s touch makes you a Plague Bearer, in Zagor’s service for ever.'));
def(46, K('weapon', {n:'Dark Knight’s two-handed sword', w:'dk2h'}), lk(2, 'this find'), to(135));
def(47, iff('metal', note('Your metal armor turns the thorns.'), st(-2, 'cuts and abrasions')), st(4, 'the fountain'), K('fill47'), ch('The fountain runs dry as you leave.', ['Open the door opposite (not done before)', 196, '!v196'], ['Go west to the end of the long passage', 357], ['Search elsewhere', 3]));
def(48, ch('The Mutant is down but not finished; its tentacles thrash.', ['Run away as fast as you can', 76], ['Perform some action (drink a potion and so on)', 101], ['Carry on hitting it with a weapon', 156]));
def(49, SK(63, 180, 'A bow shot to snag your rope: Test your Skill'));
def(50, fight(foe('Plague Zombie', 7, 6, {undead:1}), {hitFlag:'hit50', win:[item('Ring of Truesight'), note('Ring of Truesight: note section 50.'), iff('f:hit50', K('plague', {k:'undead'})), ch('Where now?', ['Leave and explore elsewhere', 399], ['Open the casket with the silver staff', 309], ['Open the casket with the wooden box', 80])]}));
def(51, K('jail51'), ch('The castle’s jail. Explore an area you have not entered before.', ['Head back south to search elsewhere', 357], ['The first door on your right', 158], ['The second door on your right', 184], ['The third door on your right', 281], ['Either of the left-hand doors', 118]));
def(52, ch('The east wing. Open a door you have not opened before.', ['The door to the west', 7], ['The left-hand door in the north wall', 95], ['The right-hand door in the north wall', 345], ['The door with the warning sign', 221], ['The other southern door', 137], ['The door to the east', 166]));
def(53, K('meal'), SK(132, 227, 'Test your Skill'));
def(54, st(5, 'the vortex of magic'), ch('A treasure chest behind Zagor’s throne.', ['Open it', 340], ['Leave it', 148]));
def(55, ch('An Orc torments a caged piglet-like creature.', ['Attack the Orc', 88], ['Leave it', 280]));
def(56, K('shop56'), ch('Done shopping.', ['Consult the king’s sages', 154], ['Try to earn some extra gold (not tried before)', 206, '!v206'], ['Leave Sanctuary by ship', 220]));
def(57, K('chest'), gold(5), ch('Two ornate playing cards lie face down.', ['Turn over the first card', 175], ['Turn over the second card', 245], ['Explore the cavern beyond (not done already)', 10, '!v10'], ['Return to the main cavern', 186]));
def(58, K('meal'), st(-2, 'broken glass'), ch('Where now?', ['Open the south door', 365], ['Make for the main passage outside', 280]));
def(59, fight([foe('Thief', 7, 6), foe('Thief', 7, 6), foe('Thief', 8, 6)], {mode:'all', front:2, note:'Two at a time: the third steps in when one falls.', win:[gold(2), prov(2), item('Lockpick'), note('With the lockpick you may Test your Skill instead of your Luck when opening a Tower Chest.'), K('torch59'), ch('Where now?', ['Head for the crawlway west and north (not been before)', 355, '!v355'], ['Return to the main castle', 3])]}));
def(60, st(-4, 'the fall'), K('secs', {d:'2d6', x:10}), to(14));
def(61, item('Ornate pottery bowls'), K('meal'), ch('The dead feast in the hall.', ['Spend 1 Magic Point to contact the spirits', [K('mp', {n:-1}), to(162)], 'n:mp>=1'], ['Set out for the kitchens (not explored)', 38, '!v38'], ['Leave and search elsewhere', 376]));
def(62, ch('The door to the Chamber of Meditation slides open. You may rest here once, now or later from the Bronze Stride.', ['Rest now', [flag('medUsed'), K('meal'), K('stFull'), to(41)]], ['Save it for later', 41]));
def(63, K('sk63'), ch('Your rope has broken free. Another way up?', ['Use a Potion of Flying', [drop('Potion of Flying'), to(364)], 'has:Potion of Flying'], ['Climb one of the rope-ladders', 272], ['Enter the swirling vortex', 334], ['Challenge the Dragon from where you are', 346]));
def(64, ch('Leaving the barracks, you head south.', ['Open the onyx-inlaid door (not opened before)', 78, '!v78'], ['Open the door opposite on the Passage of Hawks', 275], ['Turn east to the mid-way point of the Passage of Hawks', 5]));
def(65, ch('“PLEASE KNOCK BEFORE ENTERING.”', ['Knock on the door', 384], ['Open it without knocking', 90], ['Search elsewhere', 218]));
def(66, K('shop66'), ch('Done with Elranel’s wares?', ['Buy some information', 22], ['Complete your dealings', 239], ['Attack him for his treasures', 157]));
def(67, ch('The rooms of the Argent Knights, their doors bearing shields and names.', ['You are Sallazar', 395, 'f:sallazar'], ['Find the room of a knight whose name you know', 117], ['Search a few rooms', 159], ['Explore elsewhere', 43]));
def(68, ch('“Well, dearie, what is it you want with old Grizzell?”', ['Attack the hag', 290], ['Talk to her', 109], ['Leave for the iron door', 233]));
def(69, ch('Grool wheels the ballista round to face you!', ['Flee (he lobs a rock as you go)', 377], ['Fire a bow or catapult, or cast spells at him', 96], ['Climb the stone steps to the platform', 123], ['Drink a Potion of Flying to reach the platform', [drop('Potion of Flying'), to(172)], 'has:Potion of Flying']));
def(70, ch('A huge cell-block of locked cells.', ['Search a handful of cells', 380], ['Search all the cells', 342], ['Try the next cell-block (not done before)', 210, '!v210'], ['Search somewhere else', 51]));
def(71, ch('A complex symbol: a powerful wizard inscribed it.', ['Smash down the door', 253], ['Cast an Open spell', [K('cast', {sp:'Open'}), to(89)], 'cast:Open'], ['Search elsewhere', 3]));
def(72, ch('A passage south with a single door to the west.', ['Open the door (not done before)', 343, '!v343'], ['Follow the passage back to explore elsewhere', 399], ['Return east to the Passage of Hawks', 5], ['Open the south-facing door', 275], ['Stride out along the northern passage (not been before)', 385, '!v385']));
def(73, K('spot', {y:122, n:ch('You leave this room.', ['Head along the western passage', 399], ['Head along the northern passage', 139]), stubble:1}));
def(74, K('zagor74'), fight(foe('Zagor-Demon', 16, 20, {zagor:1}), {zag:1, noPot:1, onRound:'zag264', note:'No potions or Provisions. His attacks: round 1 Thunderbolt (7), round 2 Fireball (5), round 3 Life Drain (1 Skill and 2 Stamina), rounds 4–5 poisoned dagger (1 plus 2 poison), then taloned fist (2).', win:54}));
def(75, ch('The shoreline of Tower Island; ruins line the road to Castle Argent.', ['Explore the ruins to the west', 369], ['Explore the ruins to the east', 331], ['Head straight for Castle Argent', 192]));
def(76, st(-4, 'the acid'), to(280));
def(77, ch('A frail rope bridge with a jammed winch crosses the chasm of the Heartfires.', ['Cast a Jump spell to cross', [K('cast', {sp:'Jump'}), to(295)], 'cast:Jump'], ['Oil the winch with lantern oil', [flag('lampDry'), note('Your lantern is now dry: you cannot use it in dark areas unless you find more oil.'), to(295)], '!f:lampDry'], ['Take a run-up and leap the chasm', 136], ['Explore elsewhere', 357]));
def(78, ch('Something is materializing in the magical circle.', ['Flee', 97], ['Stay and spend one of your two actions trying the north door', [K('free', {n:1}), to(143)]], ['Stay and take two actions, then fight', [K('free', {n:2}), to(190)]]));
def(79, ch('A decapitating blade trap guards the door.', ['Bypass it with a lockpick', 307, 'has:Lockpick'], ['Bypass it with an Open spell', [K('cast', {sp:'Open'}), to(307)], 'cast:Open'], ['Bypass it with your thief hireling', 307, 'f:thief'], ['Open the door and risk the trap', 146], ['Leave it unopened', 52]));
def(80, st(2, 'a feeling of peace'), lk(1, 'peace'), item('Sapphire', 'Topaz', 'Emerald', 'Ruby'), ch('Where now?', ['Leave and explore elsewhere', 399], ['Open the casket with the silver staff', 309], ['Open the casket with the silver ring', 285]));
def(81, ch('“There’s an Orc-slaying sword around here somewhere.”', ['You are Anvar', 257, 'f:anvar'], ['You are Braxus', 311, 'f:braxus'], ['Otherwise', 22, '!f:anvar|f:braxus']));
def(82, K('free', {n:2, noAtk:1}), fight(foe('Thulu', 9, 17), {win:125}));
def(83, fight(foe('Mungus', 7, 19, {undead:1}), {foeDmg:3, win:[gold(6), K('armor', {n:'Magical chain mail', k:'mchain'}), item('Iron spike', 'Iron spike', 'Iron spike', 'Iron spike', 'Iron spike', 'Iron spike'), ch('Leave the jails or explore further?', ['Head south to explore elsewhere', 357], ['Open the door to your right', 281], ['Open the door to your left', 158], ['Open either of the doors facing you', 118])]}));
def(84, iff('n:mp>=1', [K('mp', {n:-1}), to(305)], to(366)));
def(85, flag('clock'), note('From now on the guide counts the seconds; once you have taken 500 or more it takes you to 219.'), K('secs', {n:50}), to(161));
def(86, fight([foe('Castle Imp', 5, 4), foe('Castle Imp', 5, 4)], {mode:'all', imp86:1, foeDmg:1, noBolt:1, note:'Cramped: −4 to your Attack Strength as Anvar, −3 as Braxus, −2 as Sallazar, none as Stubble; −1 more in plate mail. No Fireball or Thunderbolt here. Each Imp hit costs only 1 Stamina.', win:[K('chest'), to(271)]}));
def(87, ch('Elranel Blurcloak, the thief!', ['Talk to the Elf', 9, '!f:stubble'], ['Talk to the Elf (you are Stubble)', 315, 'f:stubble'], ['Fight him for his sack of treasure', 157]));
def(88, fight(foe('Orc', 6, 6), {foeDmg:1, win:ch('The freed creature turns its snout up at Provisions.', ['Offer it iron spikes', 374, 'has:Iron spike'], ['You have no iron spikes', 358, '!has:Iron spike'])}));
def(89, K('glyph89'), to(182));
def(90, ch('“It’s extremely rude to come calling without knocking!” A merchant from the Plains of Cabaal.', ['Attack him', 267], ['Ask what he has for sale (1 Gold Piece extra on items of 4 or more, for your rudeness)', [flag('rude'), to(194)]]));
def(91, to(41));
def(92, ch('The crossroads. Open a door you have not opened before, or move on.', ['Return south and west to where you entered', 399], ['Head west along the Passage of Hawks', 5], ['Either of the doors to the north', 389], ['The first door to the south', 363], ['The second door to the south', 73]));
def(93, K('rnd93'), to(299));
def(94, st(-4, 'the ball of fire'), ch('The Dark Elf turns on you.', ['Fight', 258], ['Flee', 198]));
def(95, ch('A withered War Dragon hatchery.', ['Explore it', 325], ['Search elsewhere in the east wing', 52]));
def(96, K('freeAtk', {n:2, foe:'grool', sk:9}), iff('n:groolSt<=0', to(252), [K('groolSpear'), ch('Grool’s spear has flown. What now?', ['Flee', 377], ['Run for the stone steps', 123], ['Drink a Potion of Flying to reach Grool', [drop('Potion of Flying'), to(172)], 'has:Potion of Flying'])]));
def(97, ch('Open a door you have not tried, or return to the Passage of Hawks.', ['The onyx-runed door', 78], ['The door with the shield inlay', 259], ['The door to the south, opposite this passage', 275], ['March south, then east, along the Passage of Hawks', 5]));
def(98, K('surp', {n:3}), fight(foe('Fog Wyvern', 10, 16), {win:[K('stFull'), to(44)]}));
def(99, K('ring', {n:2}), lk(1, 'the rings'), ch('An unmarked door at the western end of the north wall.', ['Open it', 68], ['Go north to the great wrought-iron door', 197]));
def(100, ch('The thieves tell you about the castle, and the youngest offers to come along.', ['Consider hiring him', 160], ['Take the crawlway to the west (not done before)', 355, '!v355'], ['Return to the main castle', 3]));
def(101, st(-6, 'the acid'), to(280));
def(102, luck([st(-1, 'the fall'), lk(2, 'the heavens smile')], [st(-6, 'the fall'), lk(1, 'it could have been worse')], 'The 25-metre jump: Test your Luck'), K('secs', {n:30}), to(286));
def(103, ch('The great entrance hall of Castle Argent.', ['The right-hand door', 20], ['The left-hand door', 318], ['The large doors ahead', 376]));
def(104, SK(193, 163, 'The little beast is very fast: Test your Skill, adding 3', 3));
def(105, luck([], st(-4, 'the poisoned dart'), 'Force the door: Test your Luck'), K('armor', {n:'Chain mail', k:'chain'}), ch('Where now?', ['The door further along this passage (not done before)', 269, '!v269'], ['Retrace your steps south', 376]));
def(106, gold(15), to(262));
def(107, ch('A parchment in the dwarfish tongue.', ['You are Stubble: read it', 333, 'f:stubble'], ['You are Sallazar: spend 1 Magic Point to decode it', [K('mp', {n:-1}), to(333)], ['f:sallazar', 'n:mp>=1']], ['You cannot read it', 218]));
def(108, ch('Elranel offers a Silver Dagger for 6 Gold Pieces.', ['Buy it', [{t:'pay', n:6}, K('dagger', {n:1, noLuck:1}), to(22)], 'gold>=6'], ['Decline', 22]));
def(109, K('hag109'), ch('Done with the hag?', ['Leave for the great iron door to the north', 197, 'f:hagTraded'], ['Go to the iron door without trading', 233, '!f:hagTraded']));
def(110, iff('metal', st(-6, 'the electrical arc through your metal armor'), st(-4, 'the electrical arc')), ch('Something screams behind the door.', ['Flee west and south', 376], ['Throw the door open', 339]));
def(111, to(5));
def(112, ch('A leather-clad Elf with a poisoned dagger.', ['You have a thief hireling', 87, 'f:thief'], ['You have not', 140, '!f:thief']));
def(113, ch('The crystalline doors lie north.', ['You have opened the east door before', 135, 'v165'], ['You have not', 165, '!v165']));
def(114, fight(foe('Wizard-Ghost', 9, 10, {undead:1}), {ghost114:1, note:'In each of the first two rounds his spell costs you 4 Stamina if he wins; if you win, it is deflected (no damage either way). After that, normal combat.', win:[K('chest'), gold(5), ch('Two ornate playing cards lie face down.', ['Turn over the first card', 147], ['Turn over the second card', 245], ['Explore the cavern beyond (not done already)', 10, '!v10'], ['Head back to the main cavern', 186])]}));
def(115, ch('Did you cast a Magic Screen spell before entering Zagor’s Tower?', ['Yes', 31, 'f:screenTower'], ['No: his spell drains 1 Skill and 2 Stamina', [sk(-1, 'Zagor’s spell'), st(-2, 'Zagor’s spell'), to(299)], '!f:screenTower']));
def(116, ch('The slime trail ends at a secret door.', ['Open the secret door', 171], ['Head back west and south', 376]));
def(117, K('pz', {key:'knight117', q:'The knight’s name as a number: A = 1, B = 2 and so on, added up and multiplied by six', fail:159}));
def(118, K('keys118'));
def(119, ch('The fluid could become a Potion of Fire Resistance.', ['Spend 1 Magic Point to make it', [K('mp', {n:-1}), item('Potion of Fire Resistance')], 'n:mp>=1'], ['Leave it', []]), ch('Where now?', ['Explore elsewhere in the east wing', 52], ['Return to the Bronze Stride', 7]));
def(120, K('champHit', {n:8}), iff('rul:r120:a', to(223), to(233)));
def(121, ch('A door inscribed with a huge letter Z.', ['Use your Ring of Truesight', K('pz', {key:'ring121', q:'The section where you found the ring, multiplied by seven', back:121}), 'has:Ring of Truesight'], ['Cast an Open spell on the door', [K('cast', {sp:'Open'}), to(321)], 'cast:Open'], ['Open the door normally', 304]));
def(122, ch('A secret door in the east wall.', ['Open it', 164], ['Follow the west passage', 399], ['Follow the north passage', 139]));
def(123, K('rocks123'), to(172));
def(124, fight(foe('Chaos Champion', 10, 15), {champ124:1, postRound:'champ124', note:'Each round he wins, roll one die: on a 6 his demonic axe does special damage (a second roll on the table).', win:372}));
def(125, lk(1, 'your triumph'), prov(3), ch('Four doors in the chamber.', ['The door in the west wall', 390], ['The far left door in the north wall', 282], ['The central door in the north wall', 91], ['The far right door in the north wall', 244]));
def(126, fight(foe('Stone Colossus', 8, 18), {colossus:1, postRound:'colossus126', note:'Each time it hits you, roll one die: on 5 or 6 you lose 3 Stamina instead of 2. If its Attack dice ever total 11 or 12, the guide takes you to 170.', win:293}));
def(127, flag('haag'), note('If you spend at least 8 Gold Pieces in his store, he gives you a green crystal pendant shaped like a key.'), to(194));
def(128, ch('The vial broke. Bad luck!', ['You know the name of the knight whose sword you seek', 117], ['Explore elsewhere', 43]));
def(129, ch('He is Sir Davian, one of the last Argent Knights.', ['You are Braxus', 178, 'f:braxus'], ['You are any other hero', 250, '!f:braxus']));
def(130, ch('The alchemists’ laboratory.', ['Search it more thoroughly', 58], ['Open the south door', 365], ['Return to the northwards passage', 280]));
def(131, ch('The secret passageway runs long and east.', ['You have a lantern or a Light spell: Test your Spot Skill', K('spot', {y:30, n:271}), 'light'], ['You have neither', 271, '!light']));
def(132, to(227));
def(133, flag('cleave133'), note('−1 to your Attack Strength for the next two rounds.'), to(74));
def(134, ch('A north-facing passage with a lone door to the west.', ['Return south to explore elsewhere', 399], ['Open the door (not done before)', 343, '!v343'], ['Make for the Passage of Hawks', 111]));
def(135, ch('These doors open only with both sets of Dragonbone Keys.', ['You have both sets', K('pz', {key:'keys135', q:'How many keys you have', fail:41}), 'f:keysBoth'], ['You do not', 41, '!f:keysBoth']));
def(136, K('skX', {add:2, chain:1, plate:2, stubble:2, q:'Leap the chasm: Test your Skill', y:[st(-2, 'the hard landing'), to(295)], n:end('dead', 'You fall into the Heartfires and are burned to a cinder.')}));
def(137, K('grab137'), to(52));
def(138, fight([foe('Crown Zombie', 8, 10, {undead:1}), foe('Crown Zombie', 8, 10, {undead:1})], {head138:1, note:'You may aim at the head: −3 to your Attack Strength that round, but a hit knocks off the circlet (−2 Skill and −4 Stamina to that Zombie).', win:ch('Orcs prepare to fight behind the doors.', ['Attack at once', 283], ['Take one action first, then attack', [K('free', {n:1, noAtk:1}), to(362)]], ['Turn and search elsewhere', 3])}));
def(139, ch('A door to your right, then a crossroads. Explore an area you have not entered before.', ['Open the door before the crossroads', 363], ['Head north to the crossroads', 92], ['Go back south and west to where you entered', 399]));
def(140, ch('The Elf is not the least bit afraid of you.', ['Talk to him', 315], ['Attack him for his bag of treasure', 157]));
def(141, ch('A secret door in the east wall.', ['Open it (not done before)', 171, '!v171'], ['Head back west and south', 376]));
def(142, item('Orb of the Templar'), K('orb142'), lk(1, 'this find'), ch('Where now?', ['Search elsewhere in the west wing', 36], ['Make for the Bronze Stride', 7]));
def(143, st(-4, 'the electric shock'), ch('The door will not open.', ['Take your one remaining action, then fight', [K('free', {n:1}), to(190)]], ['Flee', 97]));
def(144, ch('A simple magical rune and no visible lock.', ['Cast an Open spell', [K('cast', {sp:'Open'}), to(203)], 'cast:Open'], ['Beat the door down', 42], ['Search elsewhere', 3]));
def(145, ch('The little creature is too swift to follow.', ['Open the door with the ceramic plaque (not done before)', 112, '!v112'], ['Make for the end of the north passage', 43]));
def(146, iff('f:stubble', st(-2, 'the knee-high blade'), st(-5, 'the iron blades')), ch('Moranes’s Exploratorium.', ['Tinker with his models and designs', 307], ['Explore elsewhere', 52]));
def(147, K('dagger', {n:1}), ch('A card from Zagor’s own pack: it counts as a Silver Dagger.', ['Examine the second card', 245], ['Explore the cavern beyond (not done already)', 10, '!v10'], ['Return to the main cavern', 186]));
def(148, lk(1, 'your wisdom'), to(235));
def(149, flag('staminaSpell'), note('You learn the Stamina Spell: 1 Magic Point, regain half your Initial Stamina (rounded up), any time except in combat.'), ch('Which hero are you?', ['Braxus or Sallazar', 232, 'f:braxus|f:sallazar'], ['Anvar or Stubble', 211, 'f:anvar|f:stubble']));
def(150, flag('s150'), ch('The onyx staff bears a lion, a chevron, a goblet and a star.', ['Use the staff (it must be activated with 1 Magic Point)', [K('staffOn'), K('pz', {key:'staff150', q:'The color on the chest, as letters added up, times the number of symbols', fail:223})], 'staffOk'], ['You do not know which symbol defeats the Champion', 223]));
def(151, lk(-1, 'Zagor’s telepathic scream'), to(92));
def(152, ch('A young Dragon dozes round a crystalline dome, on a pile of treasure.', ['Attack it, with one free action first', [K('free', {n:1}), to(276)]], ['Leave it well alone', 36]));
def(153, K('curse153'), lk(-1, 'the Demon card'), to(299));
def(154, ch('Yondale the sage wants you to pay a merchant 5 Gold Pieces for him.', ['Pay the 5 Gold Pieces', [{t:'pay', n:5}, to(382)], 'gold>=5'], ['Buy some equipment', 56], ['Try to make some extra money', 206], ['Make for the ship', 220]));
def(155, ch('Two doors on the north wall.', ['The door where the passage turns', 105], ['The door further along the eastern passage', 269]));
def(156, st(-12, 'the corrosive acid'), ch('The carcass still writhes.', ['Pick up the wooden chest', SK(199, 387, 'Grab the chest: Test your Skill')], ['Leave at once', 280]));
def(157, fight(foe('Elranel the Thief', 12, 13), {elranel:1, onRound:'el157', note:'−1 to your Attack Strength unless you have a Ring of Truesight. His first six hits are poisoned (3 Stamina each), then 1 each. Your thief hireling runs away.', win:195}));
def(158, fight(foe('Giant Stone Golem', 9, 16), {win:[flag('jailKeys'), note('A set of 70 keys to the jails.'), ch('Which door will you try?', ['The next door on your right', 184], ['The last door on your right', 281], ['Either of the left-hand doors', 118])]}));
def(159, K('meal'), K('spot', {y:237, n:43}));
def(160, ch('Hire the young thief for 4 Gold Pieces?', ['Hire him', [{t:'pay', n:4}, K('thief160'), to(3)], 'gold>=4'], ['Do not', 3]));
def(161, ch('Down from the platform.', ['You have taken a Potion of Flying: swoop down', 286, 'f:flying'], ['Climb down a rope-ladder', 326], ['Pray and jump the twenty-five metres', 102]));
def(162, to(376));
def(163, K('eatMetal'), to(145));
def(164, K('armor', {n:'Dwarf-sized plate mail', k:'dplate'}), item('Lava Sphere'), note('Lava Sphere: spend 1 Magic Point to activate; thrown where you must fight, each opponent loses one die of Stamina (not Zagor or fire-breathers).'), lk(1, 'the find'), ch('A one-way door in the north wall.', ['Open it', 363], ['Take the west passage', 399], ['Take the north passage', 139]));
def(165, to(314));
def(166, ch('Grool the mutant Ogre guards the tower.', ['Use your onyx wand', 246, 'has:Onyx wand'], ['Flee', 377], ['Fight him', fight(foe('Grool', 9, 22, {keep:'groolSt', keepSk:'groolSk'}), {flee:{to:377, free:1}, onRound:'grool166', note:'If you bring him to 8 Stamina or less, the guide takes you to 69. You may flee at any time.', win:252})]));
def(167, fight(foe('Mutant Chaos Ogre', 7, 14), {postRound:'acid167', note:'Each round roll one die: on a 6 it spits acid for 3 Stamina, win or lose.', win:48}));
def(168, ch('Do you know the merchant’s name?', ['Yes', K('pz', {key:'merchant168', q:'His name as a number: A = 1, B = 2 and so on, added up', fail:194})], ['No: ask him how he survives', 194]));
def(169, K('rnd93', {acid:1}), to(299));
def(170, ch('The Basilisk-leather whip: spend 1 Magic Point to resist it.', ['Spend 1 Magic Point and fight on', [K('mp', {n:-1}), to(126)], 'n:mp>=1'], ['You have none', end('dead', 'You are turned to stone.'), 'n:mp<1']));
def(171, iff('light', [], st(-2, 'stumbling on the dark steps')), ch('A door glowing with magical runes.', ['You are Sallazar: read the runes', 386, 'f:sallazar'], ['Open the door', 339], ['Bypass the runes with an Open spell', [K('cast', {sp:'Open'}), to(110)], 'cast:Open'], ['Search elsewhere', 376]));
def(172, K('grool172'), fight(foe('Grool', 9, 22, {keep:'groolSt', keepSk:'groolSk'}), {win:252}));
def(173, luck([], K('halfGold'), 'Pickpockets: Test your Luck'), ch('Now will you:', ['Buy some equipment', 56], ['Consult one of the king’s sages', 154], ['Head for the ship to Tower Island', 220]));
def(174, fight([foe('Hellhorn', 9, 10), foe('Hellhorn', 9, 10)], {mode:'all', onWound:'horn174', note:'When a Hellhorn hits you, roll one die: 1 a glancing whip (1 Stamina), 2–4 2 Stamina, 5 2 Stamina and 1 Skill until the fight ends, 6 2 Stamina plus 2 poison.', win:99}));
def(175, K('dagger', {n:1}), ch('A Silver Dagger card. The second card may be unpredictable.', ['Turn over the second card', 245], ['Explore the cavern beyond (not done already)', 10, '!v10'], ['Return to the main cavern', 186]));
def(176, to(22));
def(177, fight([foe('Great Orc', 8, 7, {inv177:1}), foe('Great Orc', 8, 7)], {mode:'all', inv177:1, note:'If the first Orc is invisible, −2 to your Attack Strength while you fight him.', win:[gold(1), prov(1), K('stFull'), K('cure1'), ch('The old healer is grateful.', ['You are Braxus', 201, 'f:braxus'], ['Otherwise, head west to the end of the passageway', 357, '!f:braxus'])]}));
def(178, K('plate178'), ch('Where now?', ['Ask Davian about the knight in the painting', 202], ['March south and then east', 399], ['Go north to the Passage of Hawks', 111]));
def(179, end('dead', 'The Great Tower is sealed; the Zagor-Demon will rise again.'));
def(180, ch('The middle chamber of the Great Tower, and the sleeping War Dragon on its platform.', ['Use your onyx wand', 260, 'has:Onyx wand'], ['Fire a line up with a bow or Magic Arrow (30 metres of rope)', 49, 'rope30'], ['Drink a Potion of Flying', [drop('Potion of Flying'), to(364)], 'has:Potion of Flying'], ['Climb one of the rope-bridges', 272], ['Enter the swirling vortex', 334], ['Challenge the Dragon from below', 346]));
def(181, item('Gems (15 Gold Pieces’ worth)'), to(262));
def(182, K('glyph182'));
def(183, item('Dragon egg fluid'), ch('Where now?', ['Explore elsewhere in the east wing', 52], ['Return to the Bronze Stride', 7]));
def(184, ch('The locked door of Mungus.', ['Use an Open spell', [K('cast', {sp:'Open'}), to(83)], 'cast:Open'], ['Your thief hireling opens it', 83, 'f:thief'], ['Use your lockpick: Test your Skill', SK(83, ch('The door stays locked.', ['Batter it down', 263], ['Search elsewhere in the jail', 51]), 'The lockpick: Test your Skill'), 'has:Lockpick'], ['Batter it down', 263], ['Search elsewhere in the jail', 51]));
def(185, ch('A Hellhorn waits behind the door.', ['Enter', 223], ['Explore elsewhere', 36]));
def(186, to(357));
def(187, ch('Which card will you snatch?', ['Spend 1 Magic Point to add 1 to the roll', [K('mp', {n:-1}), roll('1d6+1', [[1, 2, 153], [3, 4, 230], [5, 7, 273]], 'Roll one die, adding 1')], 'n:mp>=1'], ['Just roll', R6([[1, 2, 153], [3, 4, 230], [5, 6, 273]], 'Roll one die')]));
def(188, ch('“Free me from this torment.” Give up 1 point of your life-force?', ['Give 1 Magic Point (Current and Initial)', [K('mpBoth', {n:-1}), to(57)], 'n:mp>=1'], ['Give 1 Skill (Current and Initial)', [K('skBoth', {n:-1}), to(57)]], ['Give 1 Stamina (Current and Initial)', [K('stBoth', {n:-1}), to(57)]], ['Give 1 Luck (Current and Initial)', [K('lkBoth', {n:-1}), to(57)]], ['Refuse', 114]));
def(189, flag('lion189'), note('The magical lion: the Knight loses 2 Stamina every round and −2 to his Attack Strength.'), to(314));
def(190, luck(unflag('e190'), [flag('e190'), st(-1, 'knocked off your feet')], 'The whirling Elemental: Test your Luck'), fight(foe('Air Elemental', 12, 15), {elem190:1, onRound:'elem190', note:'It can be harmed only by a magic weapon. Every third round you must Test your Luck: if Unlucky you lose 1 Stamina and 1 from your Attack Strength the next round.', win:217}));
def(191, K('pit191'));
def(192, ch('The iron-shod gates of Castle Argent are closed.', ['Cast an Open spell', [K('cast', {sp:'Open'}), to(103)], 'cast:Open'], ['Force the doors', 6]));
def(193, fight(foe('Parnassan Ironhog', 8, 4), {loseRow:1, loseRowTo:163, win:214}));
def(194, K('shop194'), ch('Done with the merchant? You may come back here until you cross a stairway.', ['Inspect his special magical items', 16], ['Leave and search elsewhere', 218]));
def(195, K('cloak195'), ch('Where now?', ['Open the westerly door', 130], ['Open the door opposite (not done before)', 55, '!v55'], ['Go north to the east–west passageway', 43]));
def(196, ch('Two halberdiers by the altar.', ['Fire an arrow at one first (2 damage), then fight', [flag('arrow196'), to(138)], 'bow'], ['Fight them', 138], ['Explore elsewhere', 357]));
def(197, ch('A truly awesome challenge waits beyond the wrought-iron door.', ['Go in', 300], ['Backtrack south and east', 43]));
def(198, SK([], st(-2, 'the thrown dagger'), 'The thrown dagger: Test your Skill, adding 1', 1), to(376));
def(199, gold(1), to(280));
def(200, K('groolHit', {n:12}), to(166));
def(201, lk(1, 'the helpful hint'), to(357));
def(202, ch('Sir Bethel’s rooms lie among the chambers of the Argent Knights.', ['Head south and then east', 399], ['Head north', 111]));
def(203, ch('A looted room; a magical web, circle and triangle are drawn on the south door.', ['You are Sallazar', 71, 'f:sallazar'], ['Smash down the door', 253], ['Use an Open spell', [K('cast', {sp:'Open'}), to(89)], 'cast:Open'], ['Search elsewhere', 3]));
def(204, fight([foe('Goblin', 5, 5), foe('Goblin', 5, 5)], {mode:'all', win:ch('A crude map of the Orc barracks shows the leader’s room.', ['Head for the leader’s den', 352], ['Leave', 43])}));
def(205, ch('Two suits of animated yellow plate mail guard a Tower Chest.', ['Flee', 64], ['Fight them one at a time', fight([foe('Animated Armor', 8, 10), foe('Animated Armor', 8, 10)], {win:[K('chest'), note('The chest lid shows eight green stars on a yellow background.'), ch('Where now?', ['Open the blue door (not done before)', 327, '!v327'], ['Search the barracks rooms (not done before)', 12, '!v12'], ['Leave the barracks and head south', 64])]})]));
def(206, ch('A few hours before your ship sails.', ['Labor at the docks', 256], ['Gamble in a tavern', 32], ['Buy some equipment', 56], ['Consult one of the king’s sages', 154], ['Wait for the ship', 220]));
def(207, fight(foe('Demonic Servant', 7, 5), {foeDmg:2, zag207:1, note:'Each hit costs you 1 Stamina plus 1 from poison. Every round it lives, Zagor gains 1 Stamina.', win:74}));
def(208, ch('A blue triangle of glowing energy blocks the cavern.', ['You are Sallazar: spend 1 Magic Point to dispel it', [K('mp', {n:-1}), flag('dispel208'), to(40)], ['f:sallazar', 'n:mp>=1']], ['Walk through it', 40], ['Make for the cavern further along (not entered)', 10, '!v10'], ['Return to the main cavern', 186]));
def(209, K('hag209'), to(290));
def(210, ch('A skeletal Dragon assembles from the bones.', ['Flee the jails', 357], ['Fight, with a little time to act first', 4]));
def(211, ch('The healer vanishes. Open a Throne Room door you have not opened before.', ['The left-hand door', 282], ['The door in the middle', 91], ['The right-hand door', 244]));
def(212, ch('A secret passageway leads down to the east.', ['Explore it', [iff('light', [], [flag('dark212'), note('In the dark: −2 to your Skill while you are in this unlit area.')]), to(131)]], ['Explore elsewhere', 3]));
def(213, K('stFull'), K('skFull'), K('lkFull'), to(262));
def(214, ch('Nothing else of interest here.', ['Open the door with the ceramic plaque (not done before)', 112, '!v112'], ['Make for the end of the north passage', 43]));
def(215, fight(foe('Rat Horde', 7, 8), {hitFlag:'hit215', ratWin:1, win:[iff('f:hit215', K('plague', {k:'bubonic'})), ch('More rats may be on the way.', ['Search the Feast Hall', 61], ['Leave the Feast Hall for the entrance hall', 376])]}));
def(216, ch('“Chamber of Meditation.” Four depressions in the door.', ['Place the gems from the wooden casket', K('pz', {key:'gems216', q:'The initials of the gems rearranged into a word, as letters added up (A = 1, B = 2 and so on)', back:216}), 'has:Sapphire'], ['You have no gems: search elsewhere', 41]));
def(217, K('chest'), item('Onyx staff'), note('An onyx staff with a lion, a goblet, a star and a chevron. Using it costs 1 Magic Point.'), lk(1, 'these finds'), to(97));
def(218, ch('The torch-lit northern side-passage. Open a door you have not opened before.', ['Return to the east end of the main passage', 3], ['Go to the western end of the main passage', 357], ['The first door on your left', 398], ['The second door on your left', 107], ['The door at the end of the passage', 65]));
def(219, flag('secs2'), note('From now on, seconds taken with the body are doubled. At 800 seconds or more the guide takes you to 21.'), ret);
def(220, ch('The Glory of Amarillia sails for Tower Island.', ['Spend 1 Luck to avoid any encounter', [lk(-1, 'luck spent'), to(44)], 'lk>=1'], ['Sail on', 98]));
def(221, K('spot', {y:79, n:146}));
def(222, K('secs222'), luck(14, 60, 'At the bottom of the bridge: Test your Luck'));
def(223, iff(['has:Onyx staff', '!f:s150'], ch('You have an onyx staff.', ['Turn at once to 150', 150]), fight(foe('Hellhorn Champion', 10, 16, {keep:'hcSt'}), {hc223:1, onWound:'horn174', note:'−1 to your Attack Strength unless you have taken Anti-venom. When it hits you, roll one die on the whip-and-horn table (as with the Hellhorns).', win:353})));
def(224, ch('Two suits of white lacquered plate mail guard a Tower Chest.', ['Flee', 5], ['Fight them one at a time', fight([foe('Animated Armor', 8, 10), foe('Animated Armor', 8, 10)], {win:[K('chest'), note('The chest shows three blue chevrons on a white background.'), ch('Explore an area along the Passage of Hawks.', ['East to the mid-way point', 5], ['West then along the south passage', 72], ['West then along the north passage', 385], ['Open the single door to the west', 275])]})]));
def(225, K('surp', {n:2}), fight(foe('Skulking Shade', 7, 7, {undead:1}), {win:ch('The room beyond is bare.', ['Open the plain wooden door', 28], ['Open the door with the grille', 51])}));
def(226, K('free', {n:1, noAtk:1, noMeal:1}), fight(foe('Orc Leader', 8, 11), {orcLead:1, note:'He hates Dwarfs: +1 to his Attack Strength if you are Stubble.', win:[gold(4), K('ring'), item('Scroll: Skill'), to(43)]}));
def(227, ch('Leaving the barracks.', ['Open the door opposite (not done already)', 318, '!v318'], ['Make for the large double doors', 376]));
def(228, flag('panel348'), note('If you slay the Grand Templar in his rooms, the guide offers 348 to search for the secret panel Dorrick told you of.'), ch('Where now?', ['Go to the Templar’s rooms', 124], ['Search elsewhere first', 36]));
def(229, K('meal'), gold(2), item('Scroll: Fast Hands', 'Herbal restorative'), K('ring'), K('chest'), lk(1, 'this fine booty'), ch('A glowing blue mirror: a teleporting portal, if you are Sallazar.', ['Cast a Teleport spell into the mirror', [K('cast', {sp:'Teleport'}), to(298)], ['f:sallazar', 'cast:Teleport']], ['Return to the main western passage', 3]));
def(230, to(299));
def(231, ch('The Dark Elf edges round the room, a spell ready.', ['Retreat slowly', 376], ['Attack him', 258]));
def(232, flag('staminaCombat'), note('You learn the combat form of the Stamina Spell: 3 Magic Points at the start of a round. If you win that round you regain half your Initial Stamina; if not, the spell is ruined and your enemy hits you.'), to(211));
def(233, ch('“Don’t you go leaving old Grizzell.” A bribe of 4 Gold Pieces or one Potion?', ['Pay 4 Gold Pieces', [{t:'pay', n:4}, to(197)], 'gold>=4'], ['Give her a Potion', [K('givePot'), to(197)], 'potion'], ['Fight', 290]));
def(234, fight([foe('Skeleton Warrior', 8, 8, {undead:1}), foe('Skeleton Warrior', 8, 8, {undead:1})], {win:ch('The great spiralling stone stairway.', ['Ascend the stairway', 298], ['Visit the lowest level first', 357])}));
def(235, ch('You have defeated Zagor, but you still have to destroy him.', ['You know how', K('pz', {key:'bridge235', q:'The material of the bridge over the chasm, as letters added up (A = 1 and so on), times six', fail:179})], ['You do not know', 179]));
def(236, ch('A middle-aged man in plate mail, with a broadsword and an ornate gold ring.', ['Attack him', 29], ['Try to parley', 129], ['Back away: south and then east', 399], ['Back away: north to the Passage of Hawks', 111]));
def(237, ch('A ragged hole behind the bed leg; something scrabbles inside.', ['Thrust your hand in', 266], ['Leave it alone', 43]));
def(238, SK(329, 251, 'Open the door: Test your Skill'));
def(239, ch('Elranel teleports away with his booty.', ['Open the westerly door', 130], ['Open the door opposite (not done already)', 55, '!v55'], ['Head north to the east–west passageway', 43]));
def(240, ch('“Beware the traitor-wizard Remstar, beyond the Heartfire.”', ['Explore the western ruins (not done)', 369, '!v369'], ['Make for the castle itself', 192]));
def(241, flag('s241'), ch('The onyx staff could deal the Dark Knight a mortal blow.', ['Use the staff (it must be activated with 1 Magic Point)', [K('staffOn'), K('pz', {key:'staff241', q:'The color on the chest, as letters added up, times the number of symbols', fail:314})], 'staffOk'], ['You do not know which symbol defeats him', 314]));
def(242, fight([foe('Castle Imp', 5, 4), foe('Castle Imp', 5, 4)], {mode:'all', imp242:1, foeDmg:1, noBolt:1, note:'Cramped: −4 to your Attack Strength as Anvar, −2 as Braxus, −1 as Sallazar, none as Stubble; −1 more in plate mail. No Fireball or Thunderbolt. In the first two rounds boiling oil costs you 3 Stamina each round (roll as usual to see if you hit them); after that each Imp hit costs only 1.', win:[gold(1), prov(1), ch('Crawling back south.', ['Open the door to the east (not done before)', 13, '!v13'], ['Return to the main castle', 3])]}));
def(243, K('initDown', {n:1}), to(262));
def(244, K('chest'), K('spot', {y:17, n:ch('Open a Throne Room door you have not opened before.', ['The door in the west wall', 390], ['The central door in the north wall', 91], ['The westernmost door in the north wall', 282])}));
def(245, luck(357, end('dead', 'You plunge headlong into the chasm of the Heartfire.'), 'Run in terror: Test your Luck'));
def(246, flag('s246'), ch('The onyx staff could deal Grool a mortal blow.', ['Use the staff (it must be activated with 1 Magic Point)', [K('staffOn'), K('pz', {key:'staff246', q:'The color on the chest, as letters added up, plus 8, times the number of symbols', fail:166})], 'staffOk'], ['You do not know which symbol defeats him', 166]));
def(247, K('lk247'));
def(248, fight(foe('Spectre', 10, 14, {undead:1}), {needMagic:1, hitFlag:'hit248', note:'Only a magic weapon or magic can harm it, and you cannot flee.', win:[iff('f:hit248', K('drain248')), to(36)]}));
def(249, sk(-1, 'Zagor’s spell'), st(-2, 'Zagor’s spell'), to(299));
def(250, ch('The wretched knight can offer no help.', ['Ask him about the knight with the flying sword', 202], ['Head south and then east', 399], ['Head north to the Passage of Hawks', 111]));
def(251, fight([foe('Orc', 6, 3), foe('Orc', 6, 5)], {note:'Your free blow has already wounded the first Orc. Backed into the doorway, you fight them one at a time.', win:[prov(2), note('There is a lantern here if you need one.'), K('lantern251'), ch('Leaving the guardroom.', ['Return east to explore', 399], ['Go west to the right-hand turning', 134])]}));
def(252, K('chest'), prov(5), flag('keysA'), K('keysChk'), note('A set of 116 Dragonbone keys with one huge master key.'), ch('Which hero are you?', ['Anvar or Braxus', 393, 'f:anvar|f:braxus'], ['Otherwise: down the steps to explore elsewhere', 52, '!f:anvar|f:braxus']));
def(253, iff('f:sallazar', SK(st(-2, 'the flames, mostly avoided'), st(-6, 'the flames'), 'You are Sallazar: Test your Skill'), st(-6, 'the flames')), to(397));
def(254, ch('A hall of embalmed priests in crystal caskets. Take from the dead?', ['No: search elsewhere', 399], ['Open the casket with the silvered staff', 309], ['Open the casket with the silver ring', 285], ['Open the casket with the wooden box', 80]));
def(255, flag('chaos255'), note('Chaotic magic: a Potion of Luck restores only 1 Luck, a Potion of Stamina only one die (up to half your Initial), and every spell needs a Test your Luck to work.'), ret);
def(256, ch('Work at the docks.', ['You are Sallazar: try gambling', 32, 'f:sallazar'], ['You are Sallazar: give up', 173, 'f:sallazar'], ['Do some back-breaking work for 2 Gold Pieces', [gold(2), to(173)], '!f:sallazar']));
def(257, to(22));
def(258, fight(foe('Dark Elf Wizard', 8, 10), {elf258:1, flee:{to:198}, note:'In the first round his Fireball costs you 4 Stamina if he wins; if you win, you ruin his spell. After that he fights with his dagger.', win:[K('meal'), gold(3), item('Silk tapestry (worth 4 Gold Pieces)', 'Scroll: Open'), K('ring'), lk(1, 'a good haul'), to(376)]}));
def(259, ch('A barracks complex with a blue and a yellow door.', ['Search the barracks thoroughly', 12], ['Open the blue door', 327], ['Open the yellow door', 205], ['Leave and search elsewhere', 64]));
def(260, flag('s260'), ch('The onyx staff could deal the Dragon a mortal blow.', ['Use the staff (it must be activated with 1 Magic Point)', [K('staffOn'), K('pz', {key:'staff260', q:'The color on the chest, as letters added up, times the number of symbols', fail:180})], 'staffOk'], ['You do not know which symbol defeats it', 180]));
def(261, ch('The Great Mummy lurches towards you.', ['Cast a Fireball spell at it', [K('cast', {sp:'Fireball'}), to(356)], 'cast:Fireball'], ['Throw your lantern at it', 379, 'has:Lantern'], ['Fight', 288]));
def(262, iff('f:w262', [], [flag('w262'), note('No time to drink, eat or otherwise regain Stamina while you gather this treasure.'), ch('The wheel is fading. You can take two items, or three if you spend a Luck point.', ['Spend 1 Luck to snatch three', [lk(-1, 'luck spent'), flag('w263')], 'lk>=1'], ['Take two', []])]), K('wheel262'));
def(263, st(-4, 'the spring-loaded spear'), to(83));
def(264, luck(54, [st(-4, 'its wild flailing'), to(54)], 'The Zagor-Demon’s frenzy: Test your Luck'));
def(265, fight([foe('Great Orc', 7, 6), foe('Great Orc', 7, 6)], {mode:'all'}), fight([foe('Great Orc', 7, 6), foe('Great Orc', 7, 6)], {mode:'all', win:[gold(1), ch('Further along the entrance hall.', ['The right-hand door', 20], ['The left-hand door', 318], ['The large doors ahead', 376])]}));
def(266, st(-1, 'the rat bite'), fight(foe('Castle Rat', 6, 2), {skMod:-2, dmg:1, foeDmg:1, note:'Skewering it blind with a knife: −2 to your Attack Strength, and every hit (yours or its) costs only 1 Stamina.', win:SK(330, 128, 'Test your Skill')}));
def(267, end('dead', 'The merchant’s genie paralyzes you on the spot.'));
def(268, K('skX', {stubble:2, q:'Leap the spike pit: Test your Skill', y:26, n:191}));
def(269, ch('A looted guest chamber.', ['Make a prolonged search', 2], ['Leave', 33]));
def(270, R6([[1, 4, K('neck', {k:'lucky'})], [5, 5, K('neck', {k:'invis'})], [6, 6, K('neck', {k:'wiz'})]], 'The spindle’s garment: roll one die'), to(197));
def(271, ch('A junction.', ['Open the door to the east', 13], ['Crawl west and then north', 355], ['Return to the library and explore elsewhere', 3]));
def(272, luck(luck([], st(-6, 'the Dragon’s breath'), 'The ascent, second time: Test your Luck'), st(-12, 'the Dragon’s breath, twice'), 'The ascent: Test your Luck'), to(313));
def(273, K('stOver', {n:4}), lk(1, 'the Giant card'), to(299));
def(274, ch('A trophy-room of severed heads; four bear names.', ['Spend 1 Magic Point to try to summon one', [K('mp', {n:-1}), to(24)], 'n:mp>=1'], ['Explore elsewhere in the west wing', 36], ['Return to the Bronze Stride', 7]));
def(275, ch('A pillaged powder-room.', ['You are Anvar or Stubble: the north passageway opposite (not explored)', 385, ['f:anvar|f:stubble', '!v385']], ['You are Anvar or Stubble: back east along the Passage of Hawks', 111, 'f:anvar|f:stubble'], ['You are Braxus or Sallazar', 15, 'f:braxus|f:sallazar']));
def(276, fight(foe('Young War Dragon', 10, 16, {dragon:1}), {foeDmgRoll:[[1, 4, 2], [5, 6, 4]], note:'Each round it wins, roll one die: 1–4 claws and bite (2 Stamina), 5 or 6 fire (4 Stamina).', win:[gold(6), item('Moonstones (worth 10 Gold Pieces)', 'Scroll: Skill'), K('ring'), ch('Something glows inside the crystal dome.', ['Take a close look', 338], ['Explore elsewhere in the west wing', 36], ['Return to the Bronze Stride', 7])]}));
def(277, ch('The Corridor of Fear: skulls set into the stone.', ['Cast a Jump spell', [K('cast', {sp:'Jump'}), to(261)], 'cast:Jump'], ['Go on without it', 296]));
def(278, K('rnd93', {y:319, n:115, spell:1}));
def(279, ch('Rats crawl over the Feast Hall tables. Better not go in.', ['Search the boxrooms and larders', 27], ['Search elsewhere in the castle', 376]));
def(280, ch('A north-facing passage. Explore an area you have not visited before.', ['Open the door to your left', 112], ['Open the door to your right', 55], ['Head for the passage junction', 43]));
def(281, ch('A torture chamber and mad wizard’s laboratory.', ['Search it thoroughly', 303], ['Search elsewhere', 51]));
def(282, gold(1), ch('Open a Throne Room door you have not investigated before.', ['The door in the west wall', 390], ['The central door in the north wall', 91], ['The easternmost door in the north wall', 244]));
def(283, note('If you win here, you may take the vial: a Potion of Invisibility.'), ch('Two Orcs in part-armor.', ['Attack the Orc facing you', 35], ['Force past him to attack the second Orc (he gets a free blow)', [st(-2, 'the first Orc’s free blow'), to(177)]]));
def(284, end('dead', 'A horde of Orcs despatches you: a tasty roast.'));
def(285, ch('The corpse of the priest reaches for you.', ['Flee: Test your Skill', SK(399, 50, 'Run before it can harm you: Test your Skill')], ['Fight', 50]));
def(286, luck(K('secs', {n:50, noFly:1}), K('secs', {n:100, noFly:1}), 'The Corridor of Fear: Test your Luck'), to(8));
def(287, ch('A Plant Golem rises from the dead vegetation.', ['Flee', 5], ['Fight', fight(foe('Plant Golem', 8, 13), {postRound:'vine287', note:'Each round it wins, Test your Skill: if you fail, its vines cost you 1 from your Attack Strength (up to three times).', win:[note('The chest shows seven red lions on a green background.'), gold(4), item('Potion of Stamina'), ch('Leaving, along the Passage of Hawks.', ['West', 5], ['East to the crossroads', 92])]})]));
def(288, fight(foe('Great Mummy', 10, 22, {undead:1, keep:'mummySt'}), {win:180}));
def(289, luck(231, [st(-4, 'the searing flames'), ch('The Dark Elf attacks.', ['Fight', 258], ['Flee', 198])], 'Plead with the Dark Elf: Test your Luck'));
def(290, fight([foe('Hag', 8, 9, {keep:'hagSt'}), foe('Wacket the Cat', 8, 4, {keep:'catSt'})], {mode:'all', hag290:1, note:'In the first two rounds the hag’s Fireball costs you 5 Stamina if she has the highest Attack Strength; then her poisoned dagger costs 2. The cat’s bite costs 1, but if its Attack dice show 11 or 12 the guide takes you to 336. If you cast a spell at the hag, the guide takes you to 209.', win:375}));
def(291, K('chest', {bonus:1}), to(262));
def(292, flag('stars292'), note('If you have spent a Magic Point to activate the staff, the green stars strike the Dragon each round once you reach its platform (up to eight): 2 Stamina each, and −2 to its Attack Strength after the first.'), ch('How will you get up there?', ['Drink a Potion of Flying', [drop('Potion of Flying'), to(364)], 'has:Potion of Flying'], ['Climb one of the rope-ladders', 272], ['Enter the swirling vortex', 334]));
def(293, gold(3), K('ring'), item('Scroll: Skill'), lk(1, 'the find'), note('The chest shows a pair of yellow goblets on a blue background.'), ch('Where now?', ['Open the yellow door (not explored)', 205, '!v205'], ['Search the dormitories thoroughly (not explored)', 12, '!v12'], ['Leave the barracks', 64]));
def(294, K('trans294'), ch('The entrance to Zagor’s chamber.', ['Open it normally', 304], ['Use an Open spell', [K('cast', {sp:'Open'}), to(321)], 'cast:Open']));
def(295, K('meal'), iff('light', [], [st(-2, 'stumbling in the dark'), flag('dark295'), note('−2 to your Attack Strength in any fights here until you cross back over the rope bridge.')]), ch('A winding tunnel.', ['Take the side-passage', 208], ['Make for the cavern ahead', 10]));
def(296, luck([], [flag('fear296'), note('−1 to your Skill while you are in this corridor.')], 'The Corridor of Fear: Test your Luck'), luck(261, 317, 'Test your Luck again'));
def(297, K('clock297'), to(85));
def(298, flag('stairs'), st(4, 'the magical energies'), lk(1, 'the magical energies'), K('mp', {n:1}), to(399));
def(299, K('z299'), ch('Zagor stands at the head of the steps. Get closer, or attack from a distance?', ['Drink a Potion of Flying', [drop('Potion of Flying'), to(383)], 'has:Potion of Flying'], ['Run up the steps', 207], ['Cleave a path with your magical weapon', 133, 'magicW'], ['Use a catapult', 349, ['has:Catapult', '!f:cat349']], ['Use a spell', [K('zcast'), to(278)], 'zspell'], ['Use a bow', 249, 'bow'], ['Use a Magic Arrow', [drop('Magic Arrow'), to(93)], 'has:Magic Arrow'], ['Throw acid', 169, 'acid']));
def(300, ch('The Throne Room: pandemonium.', ['You disguised yourself as a Zombie', 19, 'f:disguise'], ['Drink a Potion of Invisibility', [drop('Potion of Invisibility'), flag('invis'), to(19)], 'has:Potion of Invisibility'], ['Neither', 39]));
def(301, fight(foe('Giant Spider', 7, 8), {spider301:1, hitFlag:'hit301', note:'Its stench: −1 to your Attack Strength unless you are Stubble.', win:[iff('f:hit301', K('plague', {k:'blood'})), to(218)]}));
def(302, st(-4, 'the wave of acid'), to(43));
def(303, item('Vial of acid', 'Vial of acid'), note('Acid: fling a vial instead of using a weapon; if you have the higher Attack Strength it does 4 damage.'), to(51));
def(304, note('Each Golden Talisman takes 1 from Zagor’s Skill; each Silver Dagger takes 2 from his Stamina. A Potion of Invisibility is useless against him.'), to(391));
def(305, K('meal'), ch('You emerge at the eastern end of the Passage of Hawks.', ['Explore north past the crossroads again', 389], ['Head west to the mid-way point', 5]));
def(306, flag('circles306'), note('If you trade spells with the Dark Elf here, −2 to your Attack Strength when you cast.'), ch('He isn’t going to parley.', ['Attack the Dark Elf', 258], ['Run', 198]));
def(307, luck([item('Catapult'), note('Catapult: one shot from a distance; a hit costs the target 6 Stamina (−1 Skill for Stubble or Sallazar using it).')], [], 'Tinker with the models: Test your Luck'), ch('Where now?', ['Explore elsewhere in the east wing', 52], ['Return to the Bronze Stride', 7]));
def(308, ch('Dorrick’s ghost tells of the Orc of the Templar.', ['You have been in the Templar’s chambers', 348, 'v124'], ['You have not', 228, '!v124']));
def(309, iff('f:sallazar', [st(-2, 'the bolt of force'), to(399)], [st(-4, 'the bolt of force'), R6([[1, 2, 399], [3, 4, 268], [5, 6, 78]], 'Teleported: roll one die')]));
def(310, end('dead', 'You topple into the Heartfires with Zagor’s body: a posthumous honor.'));
def(311, to(22));
def(312, item('Orc-slaying sword'), note('Orc-slaying sword: spend 1 Magic Point when fighting Orcs; for one die + 2 rounds it attacks an Orc each round (not Thulu), 3 Stamina a strike.'), ch('Where now?', ['Make a general search of the rooms (not done)', 159, '!v159'], ['Return to the main passageway', 43]));
def(313, fight(foe('War Dragon', 15, 20, {dragon:1}), {needMagic:1, dragon313:1, foeDmgRoll:[[1, 2, 2], [3, 3, 3], [4, 4, 1], [5, 6, 4]], note:'Only a magic weapon can harm it. Each round it wins, roll one die: 1–2 claw (2), 3 bite (3), 4 tail sweep (1), 5–6 fire breath (4).', win:262}));
def(314, iff(['has:Onyx staff', '!f:s241'], ch('You have an onyx staff.', ['Turn to 241', 241]), fight(foe('Dark Knight', 11, 17), {knight314:1, win:ch('The Dark Knight falls.', ['You are Braxus', 46, 'f:braxus'], ['Otherwise', 396, '!f:braxus'])})));
def(315, K('elf315'));
def(316, ch('The thief offers his lockpick for 2 Gold Pieces.', ['Buy it', [{t:'pay', n:2}, item('Lockpick'), note('With the lockpick you may Test your Skill instead of your Luck when opening a Tower Chest.')], 'gold>=2'], ['Decline', []]), ret);
def(317, st(-3, 'the fall'), note('You cannot restore Stamina straight away.'), to(261));
def(318, ch('A huge drill hall with oak beams criss-crossing the ceiling.', ['Walk over and search the pile of weaponry', 394], ['Open the door opposite', 20], ['Make for the double doors at the far end of the entrance hall', 376]));
def(319, iff('f:screen', [unflag('screen'), note('Your Magic Screen and his cancel out.')], [sk(-1, 'Zagor’s spell'), st(-2, 'Zagor’s spell')]), flag('zScreenGone'), to(31));
def(320, ch('A wrecked library.', ['Search the debris (eat a meal)', [K('meal'), to(373)]], ['Explore elsewhere', 3]));
def(321, to(304));
def(322, ch('A Barbarian Axe design: Grool has it.', ['Try the next cell-block', 210], ['Go elsewhere in the jails', 51], ['Return to the main castle', 357]));
def(323, flag('noWest'), to(7));
def(324, note('You may eat, drink a Potion or cast a spell before you set off with the body.'), to(297));
def(325, K('meal'), to(52));
def(326, K('secs', {n:150}), to(286));
def(327, ch('A huge stone statue comes to life before a wooden chest.', ['Fight it at once', 126], ['Flee: the yellow door (not done already)', 205, '!v205'], ['Flee: search the barracks (not done)', 12, '!v12'], ['Flee: leave the barracks', 64]));
def(328, ch('A magical Potion of your choice.', ['Potion of Luck (restores one die, halved, of lost Luck)', item('Potion of Luck')], ['Potion of Stamina (restores half your Initial Stamina)', item('Potion of Stamina')], ['Potion of Flying', item('Potion of Flying')]), to(262));
def(329, lk(1, 'your good fortune'), prov(2), K('lantern251'), ch('Leaving the guardroom.', ['Head back east to explore', 399], ['Go west to the north turning', 134]));
def(330, item('Potion of Flying'), lk(1, 'the find'), ch('Where now?', ['You know the name of the knight whose sword you seek', 117], ['Explore elsewhere', 43]));
def(331, K('meal'), ch('A small stone well: the Well of Visions?', ['Pitch a Gold Piece into it', [gold(-1), to(240)], 'gold>=1'], ['Explore the western ruins (not done)', 369, '!v369'], ['Make for the castle', 192]));
def(332, ch('A bare antechamber with crystalline War Dragon doors.', ['You are Braxus', 113, 'f:braxus'], ['Open the east door (not done before)', 314, ['!f:braxus', '!v314']], ['Try to open the crystalline doors', 135, '!f:braxus']));
def(333, iff('f:stubble', lk(1, 'learning of the Stonehammer')), to(218));
def(334, st(-6, 'hitting the platform'), SK([lk(1, 'scrambling on'), to(313)], end('dead', 'The Dragon smacks you to the ground.'), 'Clamber onto the platform: Test your Skill'));
def(335, st(-5, 'the wall of flames'), lk(1, 'a fortunate escape'), flag('bridgeGone'), to(357));
def(336, end('dead', 'The cat’s bite paralyzes you.'));
def(337, ch('A green crystalline lock.', ['Use your green crystal key', K('pz', {key:'key337', q:'The name of the man who gave you the key, as letters added up and doubled', fail:399}), 'has:Green crystal key'], ['You have no such key', 399]));
def(338, iff('f:crown338', note('Only one person can benefit from the crown each week.'), [flag('crown338'), st(5, 'the Crown of Kings'), K('cure1')]), ch('Where now?', ['Explore elsewhere in the west wing', 36], ['Return to the Bronze Stride', 7]));
def(339, ch('A cowering Dark Elf prepares a spell.', ['You are Sallazar: read the wall-designs', 306, 'f:sallazar'], ['Attack him', 258], ['Parley: you know his name', K('pz', {key:'name339', q:'His name as letters added up (A = 1, B = 2 and so on)', fail:258})], ['Parley without his name', 289], ['Run for it', 198]));
def(340, item('Gold Zagors (50)'), to(235));
def(341, flag('doze341'), to(174));
def(342, K('meal', {n:2}), ch('Graffiti on the cell walls.', ['You are Anvar', 322, 'f:anvar'], ['Try the next cell-block', 210, '!f:anvar'], ['Move on elsewhere in the jails', 51, '!f:anvar'], ['Return to the main castle', 357, '!f:anvar']));
def(343, K('spot', {y:381, n:ch('You spot nothing unusual.', ['South and then east', 399], ['North to the Passage of Hawks', 111])}));
def(344, luck(107, 301, 'Test your Luck'));
def(345, ch('A gigantic Dragon mausoleum.', ['Search it thoroughly', 370], ['Search elsewhere', 52]));
def(346, end('dead', 'The Dragon seals the chamber and burns you to a cinder.'));
def(347, item('Iron rod'), note('Iron rod: subtract 1 from the roll when you Test your Skill to force open a locked or stuck door.'), ch('A smithy. Explore an area you have not entered before.', ['Open the first door to your left', 105], ['Open the second door to your left', 269], ['Head back south', 376]));
def(348, ch('Search behind the fireplace? The magical fire costs 3 Stamina each try.', ['Plunge your hands in: Test your Skill', [st(-3, 'the magical fire'), SK(142, 348, 'Find the secret panel: Test your Skill')]], ['Abandon the search', 36]));
def(349, flag('cat349'), drop('Catapult'), K('rnd93', {cat:1}), K('after349'));
def(350, ch('A concealed portal; magical energies play inside.', ['Enter anyway', 294], ['Open the other door normally', 304], ['Open it with an Open spell', [K('cast', {sp:'Open'}), to(321)], 'cast:Open']));
def(351, to(22));
def(352, fight([foe('Orc Bodyguard', 8, 7), foe('Orc Bodyguard', 7, 7)], {mode:'all', hammer352:1, postRound:'hammer352', flee:{to:284, free:1}, note:'In odd-numbered rounds the leader throws his magical hammer: the guide rolls against his Skill 9 (Stubble adds 1 to the roll); if he succeeds you lose 2 Stamina, and on 11 or 12 he hits one of his own bodyguards. You may flee at any time.', win:226}));
def(353, gold(3), item('Jewelry (worth 10 Gold Pieces)'), K('chest'), flag('keysB'), K('keysChk'), note('A bunch of 161 Dragonbone keys with one large master key.'), K('hammer353'), to(36));
def(354, K('trip354'), to(268));
def(355, st(-1, 'the burning oil'), ch('Imps pour burning oil from murder holes.', ['Crawl back (6 Stamina from the oil) and try the east door (not opened)', [st(-6, 'the burning oil'), to(13)], '!v13'], ['Crawl back (6 Stamina) to the main castle', [st(-6, 'the burning oil'), to(3)]], ['Fight', 242]));
def(356, K('mummyFire'), to(288));
def(357, ch('Your route turns north. Open a door you have not opened before.', ['The door at the passage junction', 77], ['The first door on your left', 225], ['The second door on your left', 28], ['The door with the grille', 51]));
def(358, ch('Are you wearing metal armor?', ['Yes', 104, 'metal'], ['No', 145, '!metal']));
def(359, ch('Huge black rats pour down on you.', ['Fight', 215], ['Flee and slam the doors: Test your Skill', SK(376, 215, 'Slam the doors: Test your Skill')]));
def(360, iff('f:anvar', K('lkBoth', {n:-1}), K('mpBoth', {n:-1, min:1})), to(197));
def(361, to(52));
def(362, flag('orcInvis'), ch('Two armored Orcs; the one facing you is almost invisible.', ['Attack the Orc facing you', 35], ['Force past him to the second Orc (he gets a free blow)', [st(-2, 'the first Orc’s free blow'), to(177)]]));
def(363, ch('A vandalized art gallery; one portrait of an old wizard is intact.', ['Examine it closely', 151], ['Leave by the west door', 92]));
def(364, K('free', {n:1, foe:'dragonPre'}), to(313));
def(365, ch('A monstrous mutated Ogre squelches towards you.', ['Flee', 302], ['Fight it', 167]));
def(366, end('dead', 'Caught in the pit, you are used for crossbow practice.'));
def(367, to(399));
def(368, ch('A door in the west wall, and a black door loud with noise.', ['Open the door to your left', 341], ['Move on northwards', 11]));
def(369, K('meal'), item('Rope (10 metres)', 'Empty glass bottle'), K('goldDie'), fight([foe('Great Orc', 7, 6), foe('Great Orc', 7, 6), foe('Mutant Orc', 8, 9)], {mode:'all', win:ch('The Orcs have no treasure.', ['Search the ruins on the other side of town (not done)', 331, '!v331'], ['Make straight for Castle Argent', 192])}));
def(370, K('meal'), ch('One egg still seeps thick liquid.', ['Collect some in an empty glass bottle', [drop('Empty glass bottle'), ch('Which hero are you?', ['Sallazar', 119, 'f:sallazar'], ['Otherwise', 183, '!f:sallazar'])], 'has:Empty glass bottle'], ['You have no empty bottle: explore elsewhere in the east wing', 52, '!has:Empty glass bottle'], ['You have no empty bottle: return to the Bronze Stride', 7, '!has:Empty glass bottle']));
def(371, ch('Bribe the ghost with a Magic Ring, a Golden Talisman, a Silver Dagger or a Potion?', ['Give a bribe', [K('bribe371'), ch('He lets you leave in peace.', ['Explore the cavern with the gleam of gold (not been)', 10, '!v10'], ['Head back to the main cavern', 186])], 'bribe371'], ['Fight', 114], ['Flee', 335]));
def(372, ch('The Grand Templar’s chambers.', ['Search behind the fireplace for Dorrick’s secret panel', 348, 'f:panel348'], ['Explore elsewhere in the west wing', 36], ['Make for the Bronze Stride', 7]));
def(373, K('spot', {y:212, n:3}));
def(374, K('hog374'), ch('With the Ironhog in tow.', ['Open the door with the ceramic plaque (not done)', 112, '!v112'], ['Make for the end of the passage', 43]));
def(375, item('Plague Antidote', 'Scroll: Magic Screen'), K('ring'), ch('The hag’s spinning wheel is clearly magical.', ['Spin it yourself', 247], ['Leave for the wrought-iron door', 197]));
def(376, ch('At the end of the entrance hall. Explore an area you have not entered before.', ['Head for the west passage', 3], ['Open the double doors in front of you', 359], ['Open the first door along the north passage', 38], ['Open the second door along the north passage', 347], ['Go to the end of the north passage', 155]));
def(377, st(-3, 'Grool’s rock'), K('groolReset'), note('You may return to fight Grool later; if you wounded him, his Stamina will be back to 22.'), to(7));
def(378, K('surp', {n:2, flag:'hit378'}), fight(foe('Horned Vampire Bats', 8, 8), {hitFlag:'hit378', win:ch('The bats are dead.', ['They hurt you at all', 18, 'f:hit378'], ['They did not: make for the fountain', 47, '!f:hit378'], ['They did not: back away from this room', 3, '!f:hit378'])}));
def(379, SK([drop('Lantern'), K('mummyLamp')], [drop('Lantern'), note('Your lantern smashes on the floor behind it.')], 'Throw your lantern at the Mummy: Test your Skill, adding 2', 2), to(288));
def(380, K('meal'), ch('Only manacled skeletons and graffiti.', ['Try the next cell-block', 210], ['Go elsewhere in the jails', 51], ['Return to the main castle', 357]));
def(381, ch('A sliding panel behind one of the paintings.', ['Open it', 236], ['Head south and then east', 399], ['Head north to the Passage of Hawks', 111]));
def(382, flag('riddle382'), note('The sage’s riddle: the Knight falls to the lions in the green; the Hellhorn Champion to the chevrons in the white; the War Dragon to the yellow-cloistered stars; the Ogre Mutant to the goblets in the blue. The Onyx Staff lets you use these symbols.'), ch('Now will you:', ['Buy some equipment', 56], ['Try to acquire some extra money (not tried)', 206, '!v206'], ['Wait for the ship', 220]));
def(383, st(-3, 'the wall of magical force'), to(207));
def(384, ch('A scowling merchant from the Plains of Cabaal stands before a treasure-trove.', ['Attack him', 267], ['Ask what he has for sale', 168]));
def(385, ch('Two doors half-way along, one with an onyx inlay, and one with a shield at the far end.', ['You are Sallazar', 37, 'f:sallazar'], ['Open the onyx door', 78], ['Open the door bearing the shield', 259]));
def(386, K('spot', {y:23, n:ch('You cannot read the runes.', ['Cast an Open spell on the door', [K('cast', {sp:'Open'}), to(110)], 'cast:Open'], ['Open it normally', 339], ['Search elsewhere', 376])}));
def(387, end('dead', 'Greed has been your downfall.'));
def(388, K('bolt388'), fight([foe('Great Orc', 7, 6), foe('Great Orc', 7, 6)], {win:203}));
def(389, ch('A trapped passage of tripwires and wall crossbows.', ['Go west to the Passage of Hawks', 5], ['Cast a Jump spell', [K('cast', {sp:'Jump'}), to(268)], 'cast:Jump'], ['Stride forward and hope for the best', 354]));
def(390, K('cureAll'), st(8, 'the healer’s hands'), ch('“My friend, how can I ever repay you?”', ['You know the healer’s name', K('pz', {key:'healer390', q:'His name as letters added up (A = 1, B = 2 and so on)', fail:211})], ['You do not', 211]));
def(391, ch('Zagor rises, and lacquered cards fall from his robes.', ['Grab a falling card', 187], ['Attack Zagor at once', 299]));
def(392, to(22));
def(393, K('axe393'), to(52));
def(394, iff('f:anvar', [], SK(unflag('net394'), flag('net394'), 'The weighted net: Test your Skill')), iff('f:net394', fight([foe('Goblin', 6, 6), foe('Goblin', 6, 6)], {mode:'all', skMod:-2, note:'Tangled in the net: −2 to your Attack Strength.'}), fight([foe('Goblin', 6, 6), foe('Goblin', 6, 6)], {mode:'all'})), luck([item('Longbow and arrows')], [], 'Search the weapon pile: Test your Luck'), ch('Where now?', ['Open the door opposite', 20], ['Head for the double doors at the far end of the entrance hall', 376]));
def(395, ch('A concealed magical portal in the knights’ quarters.', ['Cast a Teleport spell and walk in', [K('cast', {sp:'Teleport'}), to(41)], 'cast:Teleport'], ['Find the room of a knight whose name you know', 117], ['Search a few rooms', 159], ['Open the doors to the Orc barracks (not done)', 204, '!v204'], ['Go west to where the passageway bends north', 368]));
def(396, iff('f:anvar', K('weapon', {n:'Dark Knight’s two-handed sword', w:'dk2hA'})), to(135));
def(397, ch('The web spreads across the door: it is the locking element.', ['Bypass it with an Open spell', [K('cast', {sp:'Open'}), to(229)], 'cast:Open'], ['Leave', 3]));
def(398, ch('A stench, and pitch black inside.', ['You have light: explore the room', 301, 'light'], ['Go on north to the next door', 344]));
def(399, ch('A junction of passages. Explore an area you have not entered before.', ['Open the first door on your right', 367], ['Open the second door on your right', 337], ['Open the door at the far right', 73], ['Open the door to your left', 238], ['Head north to the Passage of Hawks', 5], ['Head west to where the passage turns north', 134], ['Head east to where it turns north', 139]));
def(400, end('win', 'You drop the Zagor-Demon’s body into the Heartfires and wake on the Glory of Amarillia. Amarillia has its chance of survival, thanks to you.'));
const PG0 = 5, PGN = 150;
const PG = [0, 23, 23, 23, 24, 24, 24, 25, 25, 25, 25, 26, 26, 27, 27, 28, 28, 28, 28, 29, 29, 29, 29, 30, 30, 30, 30, 31, 32, 32, 33, 33, 33, 33, 33, 33, 34, 34, 35, 35, 36, 36, 37, 37, 37, 37, 37, 37, 38, 38, 38, 39, 39, 39, 39, 40, 40, 41, 41, 41, 42, 42, 42, 43, 43, 43, 44, 44, 45, 45, 46, 46, 46, 46, 46, 47, 48, 48, 48, 49, 49, 49, 49, 50, 51, 51, 51, 51, 52, 52, 52, 52, 52, 53, 53, 53, 53, 53, 54, 54, 55, 55, 56, 56, 56, 56, 56, 57, 57, 57, 57, 57, 58, 58, 58, 59, 59, 59, 59, 60, 60, 60, 60, 60, 61, 62, 62, 62, 62, 62, 63, 63, 63, 63, 63, 64, 64, 64, 65, 65, 66, 66, 66, 66, 67, 67, 67, 67, 67, 68, 68, 68, 69, 69, 69, 70, 70, 70, 70, 71, 71, 71, 71, 72, 72, 72, 73, 73, 74, 74, 74, 75, 75, 75, 75, 76, 76, 76, 77, 77, 78, 79, 79, 79, 79, 79, 79, 80, 80, 80, 80, 82, 82, 82, 83, 84, 84, 84, 85, 85, 85, 85, 85, 85, 86, 86, 88, 88, 88, 88, 89, 89, 90, 90, 90, 90, 91, 91, 91, 92, 92, 92, 92, 93, 94, 94, 94, 95, 95, 95, 95, 95, 96, 96, 96, 96, 97, 97, 97, 98, 98, 98, 99, 99, 99, 100, 100, 100, 101, 101, 102, 102, 102, 102, 102, 103, 103, 103, 103, 104, 104, 105, 105, 106, 106, 106, 107, 107, 107, 107, 107, 108, 108, 108, 109, 109, 110, 110, 111, 111, 111, 111, 111, 112, 112, 112, 112, 113, 114, 114, 114, 114, 114, 115, 115, 115, 115, 116, 116, 116, 117, 117, 118, 118, 118, 119, 119, 119, 119, 120, 120, 120, 121, 121, 122, 122, 122, 123, 123, 123, 123, 123, 124, 124, 124, 124, 124, 125, 125, 126, 126, 126, 126, 126, 127, 127, 127, 127, 127, 128, 128, 129, 129, 129, 131, 131, 131, 131, 132, 132, 132, 132, 134, 134, 135, 135, 135, 136, 136, 136, 136, 137, 137, 137, 137, 138, 138, 138, 139, 139, 140, 140, 140, 140, 140, 141, 141, 141, 142, 142, 143, 143, 143, 144, 144, 144, 144, 144, 145, 145, 145, 146, 146, 147, 147, 147, 148, 148, 148, 148, 149];
const PE = [0, 23, 23, 24, 24, 24, 25, 25, 25, 25, 26, 26, 27, 27, 28, 28, 28, 28, 29, 29, 29, 29, 30, 30, 30, 30, 31, 32, 32, 33, 33, 33, 33, 33, 33, 34, 34, 35, 35, 36, 36, 37, 37, 37, 37, 37, 37, 38, 38, 38, 39, 39, 39, 39, 40, 40, 41, 41, 41, 42, 42, 42, 43, 43, 43, 44, 44, 45, 45, 46, 46, 46, 46, 46, 47, 48, 48, 48, 49, 49, 49, 49, 50, 51, 51, 51, 51, 52, 52, 52, 52, 52, 53, 53, 53, 53, 53, 54, 54, 55, 55, 56, 56, 56, 56, 56, 57, 57, 57, 57, 57, 58, 58, 58, 59, 59, 59, 59, 60, 60, 60, 60, 60, 61, 62, 62, 62, 62, 62, 63, 63, 63, 63, 63, 64, 64, 64, 65, 65, 66, 66, 66, 66, 67, 67, 67, 67, 67, 68, 68, 68, 69, 69, 69, 70, 70, 70, 70, 71, 71, 71, 71, 72, 72, 72, 73, 73, 74, 74, 74, 75, 75, 75, 75, 76, 76, 76, 77, 77, 78, 79, 79, 79, 79, 79, 79, 80, 80, 80, 80, 82, 82, 82, 83, 84, 84, 84, 85, 85, 85, 85, 85, 85, 86, 86, 88, 88, 88, 88, 89, 89, 90, 90, 90, 90, 91, 91, 91, 92, 92, 92, 92, 93, 94, 94, 94, 95, 95, 95, 95, 95, 96, 96, 96, 96, 97, 97, 97, 98, 98, 98, 99, 99, 99, 100, 100, 100, 101, 101, 102, 102, 102, 102, 102, 103, 103, 103, 103, 104, 104, 105, 105, 106, 106, 106, 107, 107, 107, 107, 107, 108, 108, 108, 109, 109, 110, 110, 111, 111, 111, 111, 111, 112, 112, 112, 112, 113, 114, 114, 114, 114, 114, 115, 115, 115, 115, 116, 116, 116, 117, 117, 118, 118, 118, 119, 119, 119, 119, 120, 120, 120, 121, 121, 122, 122, 122, 123, 123, 123, 123, 123, 124, 124, 124, 124, 124, 125, 125, 126, 126, 126, 126, 126, 127, 127, 127, 127, 127, 128, 128, 129, 129, 129, 131, 131, 131, 131, 132, 132, 132, 132, 134, 134, 135, 135, 135, 136, 136, 136, 136, 137, 137, 137, 137, 138, 138, 138, 139, 139, 140, 140, 140, 140, 140, 141, 141, 141, 142, 142, 143, 143, 143, 144, 144, 144, 144, 144, 145, 145, 145, 146, 146, 147, 147, 147, 148, 148, 148, 148, 149, 149];
const RULINGS = [
  ['Your hero', 'You choose Anvar, Braxus, Stubble or Sallazar in the first step and roll that hero’s Skill, Stamina, Luck and gold as the book says. Magic Points are fixed by hero (1, 3, 2 or 7). The scores on the setup screen before that are only a placeholder.'],
  ['Advantages and disadvantages', 'Anvar takes no damage where the book says you are surprised. Stubble adds 2 to his Attack Strength against anything with “Stone” in its name. Sallazar subtracts 2 when he Tests his Spot Skill. Armor and weapons count only for the heroes the book allows, and only your best armor and your best weapon give a bonus.'],
  ['Spells', 'Sallazar may cast any spell of the Amarillian Grimoire; other heroes cast only from a scroll they hold, and the scroll is used up. Out of a fight the guide offers Create Food, Light, Luck, Magic Screen, Steal Treasure and the Stamina Spell among your choices; in a fight it offers the Skill Spell or Fast Hands before the first round (one only), and Fireball, Thunderbolt, Death and the combat Stamina Spell in any round. Where the book asks for a spell (Open, Jump, Teleport and so on), the choice appears there.'],
  ['Spell rounds', 'A spell cast in a round is resolved as the book says: you roll for your Attack Strength and your enemy for theirs; if you are higher the spell works, if you are lower the spell is ruined and you are hit.'],
  ['Tower Chests', 'Opening a Tower Chest is always your choice. You Test your Luck (or your Skill with a lockpick, or cast Open); the trap costs 3 Stamina. Then you roll one die: odd, a Golden Talisman; even, a Silver Dagger; either adds 1 Luck.'],
  ['Plagues', 'The guide keeps track of each plague you catch. Vampiric Plague costs 2 Current and Initial Stamina each time you meet an undead monster; Undead Plague rolls two dice each time you enter a section you have not visited (11 or 12 transforms you); Bubonic Plague starts after five new sections and then costs 2 Current and Initial Stamina at each new one; Blood Plague costs 1 Current and Initial Stamina each time you meet a monster. A Plague Antidote or a healer cures one form and restores the Initial Stamina it took.'],
  ['The race to the Heartfires', 'From 297 the guide counts the seconds you take: movement as the book gives it (halved if you have drunk a Potion of Flying, unless the book says not), 80 seconds for each meal and 20 for each Potion or spell. At 500 it takes you to 219, then returns you; after 219 movement counts double, and at 800 it takes you to 21. Any Potion or spell taken on the way follows 255.'],
  ['Turning to a number you work out', 'Where the book has you work out a number (a name, the gems, the keys, the onyx staff), the guide asks you for it and turns there. A wrong number takes you where the book says a wrong guess leads.'],
  ['Money and treasure', 'Where Elranel accepts treasure as well as gold, the guide lets you hand over a valuable item for the gold value the book gives it.'],
  ['Section 373', 'The book reads “If you are unsuccessful, turn to 212. If you fail, … turn to 3”; the guide takes success to 212.']
];
const PZA = {name40:188, knight117:312, ring121:350, merchant168:127, gems216:62, bridge235:324, key337:254, name339:94, healer390:149, keys135:277, key118a:70, key118b:210, staff150:120, staff241:189, staff246:200, staff260:292};
const SP = {'Create Food':1, Jump:1, Light:1, Luck:1, Open:1, Skill:1, 'Fast Hands':2, Fireball:2, 'Magic Screen':2, Death:3, Thunderbolt:3, Teleport:4, 'Steal Treasure':5};
const HERO = {anvar:{n:'Anvar the Barbarian', sk:6, st:['1d6', 8], lk:4, mp:1, w:'Battle axe'}, braxus:{n:'Braxus the Warrior', sk:6, st:['2d6', 12], lk:3, mp:3, w:'Sword'}, stubble:{n:'Stubble the Dwarf', sk:5, st:['2d6', 12], lk:5, mp:2, w:'Battle axe', g:5}, sallazar:{n:'Sallazar the Wizard', sk:4, st:['3d6', 6], lk:3, mp:7, w:'Wooden staff'}};
const POTS = ['Potion of Stamina', 'Potion of Luck', 'Potion of Fire Resistance', 'Potion of Flying', 'Potion of Invisibility'];
const VAL = {'Gems (15 Gold Pieces’ worth)':15, 'Moonstones (worth 10 Gold Pieces)':10, 'Jewelry (worth 10 Gold Pieces)':10, 'Silk tapestry (worth 4 Gold Pieces)':4, 'Ornate pottery bowls':3};
const H2 = {drop:(c, n) => { const i = inv(c).indexOf(n); if(i >= 0) c.inv.splice(i, 1); }};
const rulOf2 = (c, k) => ((c.sf || {}).rul || {})[k] || 'a';
const fT = (f, o, t) => Object.assign(fn(f, o), {to2:t});
const hero = c => { const F = F0(c); return F.hero || ['anvar', 'braxus', 'stubble', 'sallazar'].find(k => F[k]) || ''; };
const isH = (c, ...h) => h.includes(hero(c));
const mpOf = c => num(F0(c).mp);
const canCast = (c, sp) => mpOf(c) >= (SP[sp] || 1) && (isH(c, 'sallazar') || hasI(c, 'Scroll: ' + sp));
const castSteps = (c, sp, n) => { const cost = n || SP[sp] || 1, F = F0(c); F.mp = mpOf(c) - cost; const o = []; if(!isH(c, 'sallazar')) H2.drop(c, 'Scroll: ' + sp); return cost; };
/* armor: only the best one you can wear gives a bonus */
const ARM = [['Sir Davian’s plate mail', 2, c => isH(c, 'braxus') && F0(c).davian], ['Plate mail', 1, c => isH(c, 'braxus')], ['Dwarf-sized plate mail', 1, c => isH(c, 'stubble')], ['Magical chain mail', 1, c => !isH(c, 'sallazar', 'anvar')], ['Chain mail', 0, c => !isH(c, 'sallazar')]];
const ARMC = c => { const F = F0(c); if(F.noMetal) return null; for(const a of ARM) if(hasI(c, a[0]) && a[2](c)) return a; if(hasI(c, 'Magical chain mail') && isH(c, 'anvar')) return ['Magical chain mail', 0]; return null; };
const metal = c => !!ARMC(c);
/* weapons: [item, bonus, bonus vs Dragons and Zagor, magic, who] */
const WPN = c => { const r = [];
  if(hasI(c, 'Dark Knight’s two-handed sword')){ if(isH(c, 'braxus') && F0(c).dk46) r.push([1, 2, 1]); if(isH(c, 'anvar') && F0(c).dk396) r.push([0, 0, 1]); }
  if(hasI(c, 'Barbarian Axe')){ if(isH(c, 'anvar')) r.push([1, 2, 1]); if(isH(c, 'braxus')) r.push([0, 0, 1]); }
  if(hasI(c, 'Stonehammer')){ if(isH(c, 'stubble')) r.push([1, 2, 1]); if(isH(c, 'anvar', 'braxus')) r.push([0, 0, 1]); }
  if(hasI(c, 'Wand of the Hawk') && isH(c, 'sallazar')) r.push([F0(c).stairs277 ? 2 : 0, F0(c).stairs277 ? 2 : 0, 1]);
  return r; };
const magicW = c => WPN(c).some(w => w[2]) || !!F0(c).oilNow;
const bowOk = c => (hasI(c, 'Longbow and arrows') && !isH(c, 'sallazar', 'stubble')) || (hasI(c, 'Crossbow and arrows') && !isH(c, 'sallazar'));
const light = c => (hasI(c, 'Lantern') && !F0(c).lampDry) || !!F0(c).torchOn || !!F0(c).lightBall;
const potions = c => inv(c).filter(x => POTS.includes(x));
const drag = x => x && (x.dragon || /Dragon/.test(x.n));
const zag = x => x && (x.zagor || /Zagor/.test(x.n));
const METALFOES = /Great Orc|Orc Leader|Orc Bodyguard|Thulu|Animated Armor|Dark Knight|Chaos Champion|Sir Davian|Great Crown Zombie/;
const rnd2 = h => h.roll(2);
const sum2 = r => r.reduce((a, b) => a + b, 0);
const fnx = {
  lkT(c, s, h){ const r = h.roll(2), t = r[0] + r[1] + num(s.add), ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, num(s.add), ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1);
    h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? s.y : s.n; },
  skT(c, s, h){ return [fn('skR', s)]; },
  skR(c, s, h){ const mod = num(s.mod) + num(s.add), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure');
    F0(c)._skOver = t - num(c.sk); h.say(c, `Test your Skill: ${t} against ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? s.y : s.n; },
  pz(c, s, h){ const a = PZA[s.key]; return [{t:'num', q:s.q, k:'pzv', min:1, max:999, btn:'Turn to it', simAns:a || 1}, fT('pz2', s, [String(a), String(s.fail != null ? s.fail : s.back)])]; },
  pz2(c, s, h){ const F = F0(c), v = num(F.pzv), a = PZA[s.key]; const ok = v === a || (s.key === 'staff260' && v === 392 && rulOf2(c, 'r260') === 'a');
    if(ok) return [to(a)]; h.say(c, `${v} is not the right number.`); return [to(s.fail != null ? s.fail : s.back)]; },
  /* the hero */
  hero(c, s, h){ const F = F0(c), H = HERO[s.h]; F.hero = s.h; F[s.h] = 1; c.name = c.name && c.name !== 'New hero' ? c.name : H.n.split(' ')[0]; F.mp = F.mpI = H.mp; if(c.sorW) c.sorW = Object.assign({}, c.sorW, {n:H.w}); else c.sorW = {n:H.w};
    return [dz('hSk', '1d6', `${H.n}: roll one die for Skill, adding ${H.sk}`), dz('hSt', H.st[0], `Roll ${H.st[0] === '1d6' ? 'one die' : H.st[0] === '2d6' ? 'two dice' : 'three dice'} for Stamina, adding ${H.st[1]}`), dz('hLk', '1d6', `Roll one die for Luck, adding ${H.lk}`), dz('hGd', '3d6', `Roll three dice for your Gold Pieces, adding 2${H.g ? ' (and 5 more for a Dwarf)' : ''}`), fn('hero2')]; },
  hero2(c, s, h){ const F = F0(c), H = HERO[F.hero]; c.skI = c.sk = num(F.hSk) + H.sk; c.stI = c.st = num(F.hSt) + H.st[1]; c.lkI = c.lk = num(F.hLk) + H.lk; c.gold = num(F.hGd) + 2 + num(H.g); c.prov = 12; if(F.simStrong){ c.skI = c.sk = 12; c.stI = c.st = 24; c.lkI = c.lk = 12; }
    h.say(c, `${H.n}: Skill ${c.sk}, Stamina ${c.st}, Luck ${c.lk}, ${F.mp} Magic Point${F.mp > 1 ? 's' : ''}, ${c.gold} Gold Pieces.`); return []; },
  /* everyday */
  meal(c, s, h){ const F = F0(c), n = num(s.n) || 1; if(F.noFood){ h.say(c, 'Sir Davian’s ring: you need no food.'); return []; } const o = [];
    for(let i = 0; i < n; i++){ if(num(c.prov) > 0){ c.prov = num(c.prov) - 1; } else if(num(F.oat) > 0){ F.oat = num(F.oat) - 1; } else o.push(st(-2, 'no food for a meal you must eat')); }
    h.say(c, `You must eat ${n === 1 ? 'a meal' : n + ' meals'}. Provisions ${num(c.prov)}.`); return o; },
  jail51(c, s, h){ if(light(c)) return []; F0(c).jail = 1; return [note('No light in the jail: −2 to your Attack Strength in fights here.')]; },
  oat(c, s, h){ F0(c).oat = num(F0(c).oat) + num(s.n); return []; },
  mp(c, s, h){ const F = F0(c); F.mp = Math.max(0, Math.min(num(F.mpI), mpOf(c) + num(s.n))); h.say(c, `Magic Points ${F.mp}.`); return []; },
  mpBoth(c, s, h){ const F = F0(c), mn = num(s.min); F.mpI = Math.max(mn, num(F.mpI) + num(s.n)); F.mp = Math.max(mn ? Math.min(mn, mpOf(c)) : 0, Math.min(num(F.mpI), mpOf(c) + num(s.n))); h.say(c, `Magic Points ${F.mp} (Initial ${F.mpI}).`); return []; },
  skBoth(c, s, h){ c.skI = num(c.skI) + num(s.n); c.sk = Math.min(num(c.skI), num(c.sk) + num(s.n)); h.say(c, `Initial Skill ${c.skI}, Skill ${c.sk}.`); return []; },
  stBoth(c, s, h){ c.stI = num(c.stI) + num(s.n); c.st = Math.min(num(c.stI), num(c.st) + num(s.n)); h.say(c, `Initial Stamina ${c.stI}, Stamina ${c.st}.`); return num(c.stI) <= 0 || num(c.st) <= 0 ? [end('dead', 'Your life-force is gone.')] : []; },
  lkBoth(c, s, h){ c.lkI = Math.min(12, num(c.lkI) + num(s.n)); c.lk = Math.min(num(c.lkI), num(c.lk) + num(s.n)); h.say(c, `Initial Luck ${c.lkI}, Luck ${c.lk}.`); return []; },
  initDown(c, s, h){ for(const k of ['sk', 'st', 'lk']){ c[k + 'I'] = num(c[k + 'I']) - 1; c[k] = Math.min(num(c[k]), num(c[k + 'I'])); } h.say(c, `The cursed arrow: Initial Skill ${c.skI}, Stamina ${c.stI}, Luck ${c.lkI}.`); return []; },
  stFull(c, s, h){ return [st(Math.max(0, num(c.stI) - num(c.st)), 'restored to its Initial level')]; },
  skFull(c, s, h){ c.sk = Math.max(num(c.sk), num(c.skI)); h.say(c, `Skill ${c.sk}.`); return []; },
  lkFull(c, s, h){ c.lk = Math.max(num(c.lk), num(c.lkI)); h.say(c, `Luck ${c.lk}.`); return []; },
  stOver(c, s, h){ c.st = num(c.st) + num(s.n); h.say(c, `Stamina ${c.st} (it may exceed its Initial level).`); return []; },
  goldDie(c, s, h){ return [dz('gd', '1d6', `Roll one die${s.plus ? ' and add ' + s.plus : ''}: the Gold Pieces you find`), fn('goldDie2', s)]; },
  goldDie2(c, s, h){ return [gold(num(F0(c).gd) + num(s.plus))]; },
  halfGold(c, s, h){ const n = Math.ceil(num(c.gold) / 2); return n ? [gold(-n)] : []; },
  surp(c, s, h){ const F = F0(c); if(isH(c, 'anvar')){ h.say(c, 'Anvar cannot be surprised: no damage.'); return []; } if(s.r1) F.surpR1 = num(s.r1); const o = [st(-num(s.n), 'taken by surprise')]; if(s.flag) o.push(flag(s.flag)); return o; },
  spot(c, s, h){ const mod = (isH(c, 'sallazar') ? -2 : 0) + (s.stubble && isH(c, 'stubble') ? 1 : 0); return [fn('skR', {y:A(s.y), n:A(s.n), add:mod, q:`Test your Spot Skill${mod ? ` (${mod > 0 ? 'adding' : 'subtracting'} ${Math.abs(mod)})` : ''}`})]; },
  skX(c, s, h){ const a = ARMC(c); let mod = num(s.add); if(a && /chain/.test(a[0])) mod += num(s.chain); if(a && /plate/.test(a[0])) mod += num(s.plate); if(isH(c, 'stubble')) mod += num(s.stubble);
    return [fn('skR', {y:A(s.y), n:A(s.n), add:mod, q:`${s.q}${mod ? `, adding ${mod}` : ''}`})]; },
  sk63(c, s, h){ return [fn('skX', {chain:1, plate:2, add:1, q:'Hang on in the gale: Test your Skill', y:[], n:[st(-10, 'flung to the ground')]})]; },
  lk247(c, s, h){ const m = isH(c, 'sallazar') ? -2 : isH(c, 'stubble') ? 1 : isH(c, 'anvar') ? 2 : 0; return [fn('lkT', {add:m, y:[to(270)], n:[to(360)], q:`The spindle: Test your Luck${m ? ` (${m > 0 ? 'adding' : 'subtracting'} ${Math.abs(m)})` : ''}`})]; },
  pit191(c, s, h){ const a = ARMC(c), d = a && /plate/.test(a[0]) ? 4 : a ? 6 : 8, add = (isH(c, 'stubble') ? 5 : 3) - (cnt(c, 'Rope (10 metres)') >= 2 ? 1 : 0);
    return [st(-d, 'the metal spikes'), fn('skR', {add, y:[to(26)], n:[fn('skR', {add, y:[to(26)], n:[to(84)], q:`Climb out, second try: Test your Skill, adding ${add}`})], q:`Climb out of the pit: Test your Skill, adding ${add}`})]; },
  trip354(c, s, h){ const add = F0(c).thief ? -2 : 0, d = isH(c, 'stubble') ? 2 : 6; return [fn('lkT', {add, y:[], n:[st(-d, 'the volley of crossbow bolts')], q:`The Orc-gut tripwires: Test your Luck${add ? ' (subtracting 2)' : ''}`})]; },
  bolt388(c, s, h){ return [fn('skR', {y:[], n:[fn('bolt388b')], q:'Dodge the crossbow bolts: Test your Skill'})]; },
  bolt388b(c, s, h){ return [st(num(F0(c)._skOver) >= 3 ? -4 : -2, num(F0(c)._skOver) >= 3 ? 'both bolts' : 'one bolt')]; },
  gamble32(c, s, h){ const F = F0(c), add = (isH(c, 'anvar') ? 0 : 1) + (F.g32 ? 1 : 0); delete F.g32; return [dz('gm', '1d6', `Gamble: roll one die${add ? `, adding ${add}` : ''}`), fT('gamble2', {add}, ['173'])]; },
  gamble2(c, s, h){ const t = num(F0(c).gm) + num(s.add); h.say(c, `Your total is ${t}.`); return [t <= 3 ? gold(-Math.min(2, num(c.gold))) : t >= 5 ? gold(4) : note('You break even.'), to(173)]; },
  /* magic */
  cast(c, s, h){ const cost = castSteps(c, s.sp, s.n); h.say(c, `You cast ${s.sp} (${cost} Magic Point${cost > 1 ? 's' : ''}). Magic Points ${mpOf(c)}.`); return F0(c).clock ? [K('secsAct')] : []; },
  ring(c, s, h){ const F = F0(c), n = num(s.n) || 1; const o = []; for(let i = 0; i < n; i++){ if(mpOf(c) < num(F.mpI)){ F.mp = Math.min(num(F.mpI), mpOf(c) + 2); h.say(c, `A Magic Ring: Magic Points ${F.mp}.`); } else o.push(item('Magic Ring')); } return o; },
  hawk25(c, s, h){ const F = F0(c); F.mpI = 9; F.mp = 9; F.hawkUse = 1; return [K('skBoth', {n:1}), note('The Wand of the Hawk makes the weapon you touch magical, adds 2 to your Attack Strength once you have crossed the wooden stairway to the Great Tower, and once (not in a fight) restores your Magic Points or your Stamina to Initial.')]; },
  staffOn(c, s, h){ const F = F0(c); if(!F.staffOn){ F.staffOn = 1; F.mp = mpOf(c) - 1; h.say(c, `You activate the onyx staff. Magic Points ${F.mp}.`); } return []; },
  torch59(c, s, h){ return [ch('A magical torch: it works as a lantern once primed with 1 Magic Point.', ['Take it and spend 1 Magic Point to prime it', [item('Magical torch'), K('mp', {n:-1}), flag('torchOn')], 'n:mp>=1'], ['Take it unprimed', [item('Magical torch')]], ['Leave it', []])]; },
  cloak195(c, s, h){ return [ch('The Elf’s strange cloak: −1 to the Attack Strength of all your enemies (not Zagor or a Dragon) if you wear no metal armor. It must be primed with 1 Magic Point.', ['Take it and spend 1 Magic Point', [item('Strange cloak'), K('mp', {n:-1}), flag('cloakOn')], 'n:mp>=1'], ['Take it unprimed', [item('Strange cloak')]], ['Leave it', []])]; },
  ring29(c, s, h){ const o = [ch('The knight’s magic ring: primed with 1 Magic Point, you need no food or water in the castle.', ['Take it and spend 1 Magic Point', [item('Sir Davian’s ring'), K('mp', {n:-1}), flag('noFood')], 'n:mp>=1'], ['Take it unprimed', [item('Sir Davian’s ring')]])];
    if(isH(c, 'braxus')) o.push(ch('Sir Davian’s magical plate mail: +2 to your Attack Strength if you spend 1 Magic Point.', ['Spend 1 Magic Point and wear it', [item('Sir Davian’s plate mail'), K('mp', {n:-1}), flag('davian')], 'n:mp>=1'], ['Leave it', []])); return o; },
  plate178(c, s, h){ return [ch('Sir Davian gives you his magical plate mail (+2 to your Attack Strength once primed with 1 Magic Point).', ['Spend 1 Magic Point and wear it', [item('Sir Davian’s plate mail'), K('mp', {n:-1}), flag('davian')], 'n:mp>=1'], ['Take it unprimed', [item('Sir Davian’s plate mail')]]), lk(1, 'the armor')]; },
  armor(c, s, h){ return [item(s.n), note(s.k === 'chain' ? 'Chain mail: no bonus to your Attack Strength, but it may protect you from some hazards.' : s.k === 'mchain' ? 'Magical chain mail: +1 to your Attack Strength (not for Sallazar; Anvar gains no bonus from chain mail).' : 'Dwarf-sized plate mail: only Stubble can wear it, +1 to his Attack Strength.'), ...(s.k === 'mchain' && !isH(c, 'sallazar') ? [lk(1, 'this valuable find')] : [])]; },
  weapon(c, s, h){ const F = F0(c); if(s.w === 'dk2h'){ F.dk46 = 1; return [item(s.n), note('+1 to your Attack Strength, +2 against any Dragon or Zagor.')]; } if(s.w === 'dk2hA'){ F.dk396 = 1; return [item(s.n), note('Only Anvar can use it: it counts as a magic weapon.')]; } return [item(s.n)]; },
  axe393(c, s, h){ if(isH(c, 'anvar')) return [item('Barbarian Axe'), note('+1 to your Attack Strength, +2 against Zagor and any Dragon. It is a magic weapon.'), lk(1, 'this find')]; if(isH(c, 'braxus')) return [item('Barbarian Axe'), note('No bonus for you, but it counts as a magic weapon.')]; return []; },
  hammer353(c, s, h){ if(isH(c, 'sallazar')) return []; if(isH(c, 'stubble')) return [item('Stonehammer'), note('+1 to your Attack Strength, +2 against Zagor and any Dragon. It is a magic weapon.'), lk(1, 'recovering the Stonehammer')]; return [item('Stonehammer'), note('No bonus for you, but it counts as a magic weapon.')]; },
  orb142(c, s, h){ F0(c).orb = 3; return [note('The Orb of the Templar: up to 3 extra Skill points in all, each lasting one fight (it may exceed your Initial Skill).')]; },
  neck(c, s, h){ if(s.k === 'lucky') return [item('Lucky Neckerchief'), K('lkBoth', {n:1})]; if(s.k === 'invis'){ F0(c).neckInv = 2; return [item('Neckerchief of Invisibility'), note('Twice, for one fight each: −2 to the Attack Strength of all enemies (not Zagor or a Dragon).')]; } return [item('Neckerchief of Wizardry'), lk(1, 'the neckerchief'), note('Once, out of a fight, it raises your Magic Points to Initial.')]; },
  lantern251(c, s, h){ if(hasI(c, 'Lantern') && !F0(c).lampDry) return []; return [ch('There is a lantern here.', ['Take it', [drop('Lantern'), item('Lantern'), unflag('lampDry')]], ['Leave it', []])]; },
  fill47(c, s, h){ const n = cnt(c, 'Empty glass bottle'); if(!n) return []; return [ch(`Fill your ${n} empty glass bottle${n > 1 ? 's' : ''} at the fountain? Each restores 4 Stamina (not in a fight) until you cross a stairway.`, ['Fill them', [...Array(n)].map(() => [drop('Empty glass bottle'), item('Fountain water')]).flat()], ['Leave them empty', []])]; },
  thief160(c, s, h){ F0(c).thief = 1; F0(c).thiefN = 0; return [note('The thief opens locks and bypasses door traps, and may add 2 to your Attack Strength in three fights of your choosing (not against a Dragon, not in the Throne Room above or across a wooden stairway).')]; },
  hog374(c, s, h){ return [dz('hg', '1d6', 'Roll one die and add 1: the fights the Ironhog will help in'), fn('hog2')]; },
  hog2(c, s, h){ F0(c).hogN = num(F0(c).hg) + 1; h.say(c, `The Ironhog helps in ${F0(c).hogN} fights against armored foes.`); return []; },
  eatMetal(c, s, h){ const L = ['Chain mail', 'Magical chain mail', 'Plate mail', 'Dwarf-sized plate mail', 'Sir Davian’s plate mail'].filter(x => hasI(c, x)); if(!L.length){ h.say(c, 'You wear no metal armor.'); return []; } return L.map(x => drop(x)).concat([note('Your metal armor is ruined.')]); },
  curse153(c, s, h){ F0(c).curse153 = 1; return [note('Cursed: −1 to your Attack Strength against Zagor.')]; },
  drain248(c, s, h){ return [dz('dr', '1d6', 'The Spectre’s touch: roll one die (anything but 6 drains 1 Skill)'), fn('drain2')]; },
  drain2(c, s, h){ return num(F0(c).dr) === 6 ? [] : [K('skBoth', {n:-1})]; },
  /* chests and treasure */
  chest(c, s, h){ const o = [['Test your Luck to open it', [fn('lkT', {y:[fn('chest2', s)], n:[st(-3, 'the scything blade'), fn('chest2', {})], q:'Open the Tower Chest: Test your Luck'})]]];
    if(hasI(c, 'Lockpick')) o.unshift(['Use your lockpick: Test your Skill', [fn('skR', {y:[fn('chest2', s)], n:[st(-3, 'the scything blade'), fn('chest2', {})], q:'Open the Tower Chest with the lockpick: Test your Skill'})]]);
    if(canCast(c, 'Open')) o.unshift(['Cast an Open spell (1 Magic Point)', [K('cast', {sp:'Open'}), fn('chest2', s)]]);
    o.push(['Leave it closed', []]); return [ch('A Tower Chest.', ...o)]; },
  chest2(c, s, h){ return [dz('tc', '1d6', 'The Tower Chest: roll one die (odd, a Golden Talisman; even, a Silver Dagger)'), fn('chest3', s)]; },
  chest3(c, s, h){ const F = F0(c), odd = num(F.tc) % 2 === 1; if(odd) F.tal = num(F.tal) + 1; else F.dag = num(F.dag) + 1; h.say(c, odd ? `A Golden Talisman (${F.tal}).` : `A Silver Dagger (${F.dag}).`); return [lk(1, odd ? 'the Golden Talisman' : 'the Silver Dagger'), ...(s.bonus ? [lk(1, 'no trap triggered')] : [])]; },
  dagger(c, s, h){ const F = F0(c); F.dag = num(F.dag) + num(s.n); h.say(c, `Silver Daggers: ${F.dag}.`); return s.noLuck ? [] : [lk(1, 'this find')]; },
  wheel262(c, s, h){ const F = F0(c), mx = F.w263 ? 3 : 2, n = num(F.wheelN); if(n >= mx) return [to(121)]; const L = [['Gold', 106], ['Gems', 181], ['Wooden chest', 291], ['Potion bottle', 328], ['Glowing arrow', 243], ['Handful of dust', 213]].filter(x => !F['wh' + x[1]]);
    return [ch(`Grab an image from the wheel (${mx - n} left).`, ...L.map(([l, t]) => [l, [flag('wh' + t), flag('wheelN', n + 1), to(t)]]))]; },
  keysChk(c, s, h){ if(F0(c).keysA && F0(c).keysB) F0(c).keysBoth = 1; return []; },
  keys118(c, s, h){ if(!F0(c).jailKeys) return [note('You have no jailer’s keys.'), to(51)]; return [ch('Two iron-shod darkwood doors.', ['Open the first door', [K('pz', {key:'key118a', q:'The number of keys on your jailer’s keyring', fail:51})]], ['Open the second door', [K('pz', {key:'key118b', q:'The number of keys multiplied by three', fail:51})]], ['Search elsewhere', [to(51)]])]; },
  glyph89(c, s, h){ const k = isH(c, 'sallazar') ? Math.floor(mpOf(c)) : Math.min(mpOf(c), cnt(c, 'Scroll: Open')); const o = [];
    const sets = [['the web', ['w']], ['the circle', ['c']], ['the triangle', ['t']], ['the web and the circle', ['w', 'c']], ['the triangle and the circle', ['t', 'c']], ['the triangle and the web', ['t', 'w']], ['all three parts', ['w', 'c', 't']]];
    for(const [l, e] of sets) if(e.length <= k) o.push([`Remove ${l} (${e.length} Open spell${e.length > 1 ? 's' : ''})`, [...e.map(() => K('cast', {sp:'Open'})), flag('gl', e.join(''))]]);
    return [ch('Which elements of the glyph will you remove? One Open spell removes one.', ...o)]; },
  glyph182(c, s, h){ const g = String(F0(c).gl || ''); const has = x => g.includes(x);
    if(has('w') && !has('t')) return [st(-6, 'the orange fire'), to(229)]; if(has('c') && !has('w') && !has('t')) return [to(253)]; if(has('t') && !has('w')) return [to(397)]; return [to(229)]; },
  /* plagues */
  plague(c, s, h){ const F = F0(c); F.pl = F.pl || {}; if(!F.pl[s.k]){ F.pl[s.k] = {loss:0, n:0}; h.say(c, {vamp:'You have Vampiric Plague.', undead:'You have Undead Plague.', bubonic:'You have Bubonic Plague.', blood:'You have Blood Plague.'}[s.k]); } return []; },
  plLose(c, k, n, h){ const F = F0(c), p = F.pl && F.pl[k]; if(!p) return []; p.loss += n; c.stI = num(c.stI) - n; c.st = Math.min(num(c.st) - n, num(c.stI)); h.say(c, `The plague: −${n} Initial and Current Stamina (Initial ${c.stI}).`); return num(c.stI) <= 0 || num(c.st) <= 0 ? [end('dead', 'You die from the plague.')] : []; },
  cure1(c, s, h){ const F = F0(c), ks = Object.keys(F.pl || {}); if(!ks.length) return []; if(ks.length === 1) return [fn('cureK', {k:ks[0]})]; return [ch('Which plague will you have cured?', ...ks.map(k => [k[0].toUpperCase() + k.slice(1) + ' Plague', [fn('cureK', {k})]]))]; },
  cureK(c, s, h){ const F = F0(c), p = F.pl && F.pl[s.k]; if(!p) return []; c.stI = num(c.stI) + p.loss; delete F.pl[s.k]; h.say(c, `Cured. Initial Stamina ${c.stI}.`); return []; },
  cureAll(c, s, h){ const F = F0(c); for(const k of Object.keys(F.pl || {})) fnx.cureK(c, {k}, h); return []; },
  secIn(c, s, h){ const F = F0(c), nw = !F['v' + s.n]; if(!F.pl || !nw || s.n === 'start') return []; const o = [];
    if(F.pl.undead) o.push(dz('ud', '2d6', 'Undead Plague: roll two dice (11 or 12 transforms you)'), fn('secUd'));
    if(F.pl.bubonic){ F.pl.bubonic.n++; if(F.pl.bubonic.n > 5) o.push(...fnx.plLose(c, 'bubonic', 2, h)); }
    return o; },
  secUd(c, s, h){ return num(F0(c).ud) >= 11 ? [end('dead', 'The Undead Plague transforms you into one of the Undead.')] : []; },
  /* the timed race */
  clock297(c, s, h){ const F = F0(c); F.clock = 1; F.secs = hasI(c, 'Gold Zagors (50)') ? 100 : 0; h.say(c, `The seconds you have taken: ${F.secs}.`); return []; },
  secs(c, s, h){ const F = F0(c); let n = num(s.n); if(s.d){ return [dz('sc', s.d, `Roll ${s.d === '2d6' ? 'two dice' : 'one die'}${s.x ? ' and multiply by ' + s.x : ''}: the seconds you take`), fn('secsD', s)]; }
    if(s.ring && hasI(c, 'Ring of Truesight')) n = num(s.ring); else if(F.flying && !s.noFly && s.fly !== 0) n = Math.ceil(n / 2); return [fn('secsAdd', {n})]; },
  secsD(c, s, h){ return [fn('secsAdd', {n:num(F0(c).sc) * (num(s.x) || 1)})]; },
  secsAdd(c, s, h){ const F = F0(c); let n = num(s.n); if(F.secs2) n *= 2; F.secs = num(F.secs) + n; h.say(c, `+${n} seconds: ${F.secs} in all.`);
    if(F.clock && F.secs2 && F.secs >= 800) return [to(21)]; if(F.clock && !F.done219 && F.secs >= 500){ F.done219 = 1; return [callTo(219)]; } return []; },
  secsAct(c, s, h){ return [fn('secsAdd', {n:20})]; },
  dash8(c, s, h){ const o = []; for(let n = 0; n <= Math.min(5, num(c.lk)); n++) o.push([n ? `Spend ${n} Luck point${n > 1 ? 's' : ''}` : 'Spend no Luck', [lk(-n, 'Luck spent to run faster'), flag('dashLk', n), to(222)]]); return [ch('How many Luck points will you spend on the stone bridge (up to 5)?', ...o)]; },
  secs222(c, s, h){ const F = F0(c), base = F.flying ? 60 : 120, n = Math.max(10, base - 15 * num(F.dashLk)); return [fn('secsAdd', {n})]; },
  /* the Elf, shops and trades */
  info22(c, s, h){ const F = F0(c), free = F.elBribe && !F.elFree, o = [];
    for(const [l, t] of [['Magical weapons in Castle Argent', 81], ['Tower Chests and where to find them', 108], ['Healing (or Plague Antidote)', 176], ['General information about this level', 392], ['How to get into the Great Tower', 351]]){
      if(free) o.push([`${l} (free)`, [flag('elFree'), to(t)]]); else if(num(c.gold) >= 2) o.push([`${l} (2 Gold Pieces)`, [gold(-2), to(t)]]); }
    for(const it of Object.keys(VAL)) if(hasI(c, it) && num(c.gold) < 2) o.push([`Hand over ${it} for its value in gold`, [drop(it), gold(VAL[it]), fn('info22')]]);
    o.push(['Consider the items he has for sale', [to(66)]], ['Complete your dealings with Elranel', [to(239)]], ['Attack him for his treasures', [to(157)]]); return [ch(`Elranel’s information. Gold ${num(c.gold)}.`, ...o)]; },
  shopGen(c, s, h){ const o = []; const rude = F0(c).rude && s.rude;
    for(const [n, p0, its, mx] of s.L){ const p = p0 + (rude && p0 >= 4 ? 1 : 0); if(num(c.gold) >= p && (mx == null || cnt(c, its[0]) < mx)) o.push([`${n} (${p} Gold Piece${p > 1 ? 's' : ''})`, [gold(-p), flag('spent' + s.self, num(F0(c)['spent' + s.self]) + p), ...its.map(x => item(x)), ...(s.after ? [fn(s.after)] : []), fn(s.self)]]); }
    if(s.sell) for(const [n, p0, its] of s.L) if(p0 > 1 && hasI(c, its[0])) o.push([`Sell your ${its[0]} (${p0 - 1} Gold Piece${p0 - 1 > 1 ? 's' : ''})`, [drop(its[0]), gold(p0 - 1), fn(s.self)]]);
    if(s.val) for(const it of Object.keys(VAL)) if(hasI(c, it)) o.push([`Trade ${it} for its value in gold`, [drop(it), gold(VAL[it]), fn(s.self)]]);
    o.push(['Finish shopping', []]); return [ch(`${s.q} Gold ${num(c.gold)}.`, ...o)]; },
  shop56(c, s, h){ return [fn('shopGen', {self:'shop56', q:'The markets of Sanctuary.', L:[['Chain mail armor', 7, ['Chain mail'], 1], ['Longbow and arrows', 4, ['Longbow and arrows'], 1], ['Crossbow and arrows', 4, ['Crossbow and arrows'], 1], ['Potion of Stamina', 7, ['Potion of Stamina']], ['Magic Ring', 5, ['Magic Ring']], ['Vial of Plague Antidote', 6, ['Plague Antidote']], ['Empty glass bottle', 1, ['Empty glass bottle']], ['Rope (10 metres)', 1, ['Rope (10 metres)']], ['Flask of herbal liqueur', 3, ['Herbal Liqueur']], ['Potion of Fire Resistance', 5, ['Potion of Fire Resistance']]]})]; },
  shop66(c, s, h){ return [fn('shopGen', {self:'shop66', val:1, q:'Elranel’s wares.', L:[['Potion of Stamina', 8, ['Potion of Stamina']], ['Potion of Luck', 5, ['Potion of Luck']], ['Vial of Orcbane', 5, ['Orcbane']], ['Scroll of the spell Fast Hands', 4, ['Scroll: Fast Hands']], ['Scroll of the spell Fireball', 7, ['Scroll: Fireball']], ['Magic Ring', 5, ['Magic Ring']]]})]; },
  shop194(c, s, h){ return [fn('shopGen', {self:'shop194', rude:1, sell:1, after:'haag8', q:'The merchant’s goods.', L:[['Provisions (a meal)', 1, []], ['Lantern oil (a flask)', 1, ['Lantern oil']], ['Rope (10 metres)', 1, ['Rope (10 metres)']], ['Longbow and arrows', 5, ['Longbow and arrows'], 1], ['Plate mail armor', 12, ['Plate mail'], 1], ['Magic Ring', 6, ['Magic Ring']], ['Potion of Luck', 5, ['Potion of Luck']], ['Vial of Plague Antidote', 6, ['Plague Antidote']], ['Vial of Anti-venom', 3, ['Anti-venom']]]}), fn('prov194')]; },
  prov194(c, s, h){ return []; },
  haag8(c, s, h){ const F = F0(c); if(F.haag && !F.haagKey && num(F.spentshop194) >= 8){ F.haagKey = 1; return [item('Green crystal key'), note('He gives you a small green crystal pendant shaped like a key.')]; } return []; },
  shop16(c, s, h){ const F = F0(c), o = [], disc = num(F.disc16);
    const L = [['Magic Arrow', 1, 'Magic Arrow', 4], ['Vial of grave dust', 8, 'Vial of grave dust', 1], ['Genie bottle', 10, 'Genie bottle', 1]];
    for(const [n, p0, it, mx] of L){ const p = Math.max(0, p0 - disc); if(num(c.gold) >= p && cnt(c, it) < mx) o.push([`${n} (${p} Gold Piece${p === 1 ? '' : 's'}${disc ? ', with your discount' : ''})`, [gold(-p), item(it), unflag('disc16'), fn('shop16')]]); }
    if(mpOf(c) >= 1) o.push([`Spend a Magic Point recharging his artefacts (1 Gold Piece off one item; ${disc} so far)`, [K('mp', {n:-1}), flag('disc16', disc + 1), fn('shop16')]]);
    o.push(['Finish', []]); return [ch(`The merchant’s magical items. Gold ${num(c.gold)}.`, ...o)]; },
  hag109(c, s, h){ const P = potions(c); if(!P.length) return []; const o = [];
    for(const p of [...new Set(P)]) for(const [l, it] of [['a Magic Ring', 'Magic Ring'], ['a vial of Plague Antidote', 'Plague Antidote'], ['a scroll of Magic Screen', 'Scroll: Magic Screen']]) o.push([`Give your ${p} for ${l}`, [drop(p), item(it), flag('hagTraded'), fn('hag109')]]);
    o.push(['Trade no more', []]); return [ch('The hag trades one item for each Potion.', ...o)]; },
  givePot(c, s, h){ const P = [...new Set(potions(c))]; return [ch('Which Potion will you give?', ...P.map(p => [p, [drop(p)]]))]; },
  bribe371(c, s, h){ const F = F0(c), o = []; if(hasI(c, 'Magic Ring')) o.push(['A Magic Ring', [drop('Magic Ring')]]); if(num(F.tal)) o.push(['A Golden Talisman', [flag('tal', num(F.tal) - 1)]]); if(num(F.dag)) o.push(['A Silver Dagger', [flag('dag', num(F.dag) - 1)]]);
    for(const p of [...new Set(potions(c))]) o.push([p, [drop(p)]]); return [ch('What will you give?', ...o)]; },
  elf315(c, s, h){ return [ch('Will you bribe the Elf with 4 Gold Pieces?', ['Bribe him', [gold(-4), flag('elBribe'), fn('elf315b', {b:1})], 'gold>=4'], ['Do not', [fn('elf315b', {b:0})]])]; },
  elf315b(c, s, h){ const m = (isH(c, 'stubble') ? 2 : 0) - (F0(c).thief ? 1 : 0) - (s.b ? 3 : 0); return [dz('e315', '2d6', `Will the Elf talk? Roll two dice${m ? ` (${m > 0 ? '+' : ''}${m})` : ''}`), fT('elf315c', {m}, ['239', '9'])]; },
  elf315c(c, s, h){ const t = num(F0(c).e315) + num(s.m); h.say(c, `Total ${t}.`); return [to(t >= 8 ? 239 : 9)]; },
  grab137(c, s, h){ return [dz('g1', '2d6', 'Your Attack Strength against the Grabber: roll two dice'), dz('g2', '2d6', 'The Grabber’s Attack Strength (Skill 9): roll two dice'), fn('grab2')]; },
  grab2(c, s, h){ const F = F0(c), you = num(F.g1) + num(c.sk), it = num(F.g2) + 9; h.say(c, `You ${you}, the Grabber ${it}.`); if(you > it){ h.say(c, 'You despatch the Grabber with a single blow.'); return []; }
    if(hasI(c, 'Magic Ring')) return [drop('Magic Ring'), note('It steals a Magic Ring.')]; const P = [...new Set(potions(c))], S = [...new Set(inv(c).filter(x => /^Scroll: /.test(x)))];
    if(P.length) return P.length === 1 ? [drop(P[0]), note(`It steals your ${P[0]}.`)] : [ch('It steals a Potion: which do you lose?', ...P.map(p => [p, [drop(p)]]))];
    if(S.length) return S.length === 1 ? [drop(S[0]), note(`It steals your ${S[0]}.`)] : [ch('It steals a scroll: which do you lose?', ...S.map(p => [p, [drop(p)]]))];
    F.grabCurse = 3; return [note('It curses you: −1 to your Attack Strength for your next three fights.')]; },
  trans294(c, s, h){ const o = []; if(num(c.lkI) > 1){ o.push(['Sacrifice 1 Luck (Current and Initial) for 1 Skill (Current and Initial)', [K('lkBoth', {n:-1}), K('skBoth', {n:1}), fn('trans294')]]); o.push(['Sacrifice 1 Luck (Current and Initial) for 2 Stamina (Current and Initial)', [K('lkBoth', {n:-1}), K('stBoth', {n:2}), fn('trans294')]]); }
    o.push(['Make no (more) changes', []]); return [ch('The chamber of inner strengths.', ...o)]; },
  /* free actions before a fight */
  free(c, s, h){ const F = F0(c), left = num(s.n) - num(F._fa); if(left <= 0){ delete F._fa; return []; } const o = [], nx = [flag('_fa', num(F._fa) + 1), fn('free', s)];
    if(!s.noAtk){ o.push(['Strike a free blow with your weapon (2 Stamina)', [fn('preHit', {n:2, k:s.foe}), ...nx]]); if(bowOk(c)) o.push(['Shoot an arrow (2 Stamina)', [fn('preHit', {n:2, k:s.foe}), ...nx]]);
      if(canCast(c, 'Fireball')) o.push(['Cast a Fireball (2 Magic Points, 5 Stamina)', [K('cast', {sp:'Fireball'}), fn('preHit', {n:5, k:s.foe}), ...nx]]);
      if(canCast(c, 'Thunderbolt')) o.push(['Cast a Thunderbolt (3 Magic Points, 7 Stamina)', [K('cast', {sp:'Thunderbolt'}), fn('preHit', {n:7, k:s.foe}), ...nx]]); }
    if(!s.noMeal && num(c.prov) > 0) o.push(['Eat a meal (+4 Stamina)', [{t:'prov', n:-1}, st(4, 'a meal'), ...nx]]);
    for(const a of fnx.consum(c)) o.push([a[0], [...a[1], ...nx]]);
    for(const sp of ['Skill', 'Fast Hands']) if(canCast(c, sp) && !F.preSp) o.push([`Cast ${sp === 'Skill' ? 'the Skill Spell' : 'Fast Hands'} for the coming fight (${SP[sp]} Magic Point${SP[sp] > 1 ? 's' : ''})`, [K('cast', {sp}), flag('preSp', sp), ...nx]]);
    o.push([`Take no ${num(F._fa) ? 'more ' : ''}actions`, [unflag('_fa')]]); return [ch(`Free actions: ${left} left.`, ...o)]; },
  preHit(c, s, h){ const F = F0(c), k = s.k || 'preHit'; F[k] = num(F[k]) + num(s.n); h.say(c, `${num(s.n)} Stamina off your enemy when the fight begins.`); return []; },
  /* Grool and Zagor */
  freeAtk(c, s, h){ const F = F0(c); if(F.groolSt == null) F.groolSt = 22; F._fr = num(F._fr) + 1; if(F._fr > num(s.n) || F.groolSt <= 0){ delete F._fr; return []; } const o = [], nx = [fn('freeAtk', s)];
    o.push(['Strike with your weapon (2 Stamina)', [fn('groolHit', {n:2}), ...nx]]); if(bowOk(c)) o.push(['Fire an arrow (2 Stamina)', [fn('groolHit', {n:2}), ...nx]]); if(hasI(c, 'Catapult')) o.push(['Fire the catapult (6 Stamina)', [drop('Catapult'), fn('groolHit', {n:6}), ...nx]]);
    if(canCast(c, 'Fireball')) o.push(['Cast a Fireball (5 Stamina)', [K('cast', {sp:'Fireball'}), fn('groolHit', {n:5}), ...nx]]); if(canCast(c, 'Thunderbolt')) o.push(['Cast a Thunderbolt (7 Stamina)', [K('cast', {sp:'Thunderbolt'}), fn('groolHit', {n:7}), ...nx]]);
    if(canCast(c, 'Death')) o.push(['Cast the Death Spell (his Skill is 9)', [K('cast', {sp:'Death'}), flag('groolSt', 0), ...nx]]);
    return [ch(`Free attack ${F._fr} of ${s.n} on Grool (Stamina ${F.groolSt}).`, ...o)]; },
  groolHit(c, s, h){ const F = F0(c); if(F.groolSt == null) F.groolSt = 22; F.groolSt = Math.max(0, F.groolSt - num(s.n)); h.say(c, `Grool: Stamina ${F.groolSt}.`); return []; },
  groolSpear(c, s, h){ return [dz('gsp', '2d6', 'The ballista: roll two dice against Grool’s Skill'), fn('groolSpear2')]; },
  groolSpear2(c, s, h){ const F = F0(c), k = F.groolSk != null ? num(F.groolSk) : 9; h.say(c, `${num(F.gsp)} against his Skill of ${k}.`); return num(F.gsp) <= k ? [st(-10, 'the ballista spear')] : [note('The huge spear misses you, just.')]; },
  rocks123(c, s, h){ const n = isH(c, 'stubble') ? 4 : 3, o = []; for(let i = 1; i <= n; i++) o.push(dz('rk', '2d6', `Round ${i} of ${n}: Grool drops a rock (roll two dice against his Skill)`), fn('rock2')); return o; },
  rock2(c, s, h){ const F = F0(c), k = F.groolSk != null ? num(F.groolSk) : 9; return num(F.rk) <= k ? [st(-2, 'a rock')] : [note('The rock sails past your head.')]; },
  grool172(c, s, h){ return [dz('gh', '1d6', 'Grool’s healing draught: roll one die and add 1'), fn('grool172b')]; },
  grool172b(c, s, h){ const F = F0(c); if(F.groolSt == null) F.groolSt = 22; F.groolSt = Math.min(22, F.groolSt + num(F.gh) + 1); h.say(c, `Grool: Stamina ${F.groolSt}.`); return []; },
  groolReset(c, s, h){ const F = F0(c); delete F.groolSt; delete F.groolSk; return []; },
  champHit(c, s, h){ const F = F0(c); F.hcSt = (F.hcSt == null ? 16 : num(F.hcSt)) - num(s.n); h.say(c, `The Hellhorn Champion: Stamina ${F.hcSt}.`); return []; },
  mummyFire(c, s, h){ const F = F0(c); F.mummySt = (F.mummySt == null ? 22 : num(F.mummySt)) - 8; F.mummyBurn = 1; return [note('The Mummy is alight: it loses 2 Stamina in each round of your fight.')]; },
  mummyLamp(c, s, h){ const F = F0(c); F.mummySt = (F.mummySt == null ? 22 : num(F.mummySt)) - 2; F.mummyBurn = 1; return [note('The Mummy burns: −2 now and 2 more in every later round.')]; },
  zagSk(c){ const F = F0(c); return Math.max(0, 16 - num(F.tal)); },
  z299(c, s, h){ const F = F0(c); return [note(`Zagor’s Skill is ${fnx.zagSk(c)} (16 less your ${num(F.tal)} Golden Talisman${num(F.tal) === 1 ? '' : 's'}); damage you have done him from a distance: ${num(F.zagDmg)}.`)]; },
  zcast(c, s, h){ const o = []; for(const sp of ['Fireball', 'Thunderbolt', 'Death']) if(canCast(c, sp)) o.push([`${sp} (${SP[sp]} Magic Points)`, [K('cast', {sp}), flag('zsp', sp)]]); return [ch('Which spell will you cast at Zagor?', ...o)]; },
  rnd93(c, s, h){ return [dz('ya', '2d6', 'Your Attack Strength: roll two dice'), dz('za', '2d6', `Zagor’s Attack Strength (Skill ${fnx.zagSk(c)}): roll two dice`), fn('rnd93b', s)]; },
  rnd93b(c, s, h){ const F = F0(c); let my = num(c.sk) + (F.curse153 ? -1 : 0); if(s.acid && !hasI(c, 'Catapult')) my -= 2; if(s.cat && isH(c, 'stubble', 'sallazar')) my -= 1;
    const you = num(F.ya) + my, him = num(F.za) + fnx.zagSk(c); h.say(c, `You ${you}, Zagor ${him}.`);
    if(s.spell) return [to(you > him ? 319 : 115)];
    if(you > him){ const d = s.acid ? 4 : s.cat ? 6 : 2; if(s.acid) H2.drop(c, 'Vial of acid'); F.zagDmg = num(F.zagDmg) + d; h.say(c, `You hit Zagor: ${d} damage (${F.zagDmg} in all).`); return []; }
    if(s.acid) H2.drop(c, 'Vial of acid'); F.zIll = 1; return [sk(-1, 'Zagor’s spell'), st(-2, 'Zagor’s spell')]; },
  after349(c, s, h){ const F = F0(c); return [to(F.zScreenGone && !F.zIll ? 31 : 299)]; },
  zagor74(c, s, h){ const F = F0(c); F.zagSkF = fnx.zagSk(c); F.zagStF = Math.max(1, 20 - 2 * num(F.dag) - num(F.zagDmg) + num(F.zagGain)); delete F.screen; h.say(c, `The Zagor-Demon: Skill ${F.zagSkF}, Stamina ${F.zagStF} (your ${num(F.dag)} Silver Daggers, ${num(F.zagDmg)} damage from a distance, ${num(F.zagGain)} gained on the steps). Any Magic Screen is dispelled.`); return []; },
  hag209(c, s, h){ const F = F0(c); F.hagScrGone = 1; const r = num(F.hagOff) + 1; let o = [];
    if(r <= 2){ if(F.screen){ delete F.screen; o.push(note('Your Magic Screen stops her Fireball.')); } else o.push(st(F.fireRes ? -3 : -5, 'her free Fireball')); } else o.push(st(F.avN ? -1 : -2, 'her poisoned dagger'));
    o.push(st(-1, 'Wacket’s bite'), note('Her Magic Screen has dissipated: your spells will work on her now.')); return o; },
  /* the potions and items you can use out of a fight */
  consum(c){ const F = F0(c), o = [], below = num(c.st) < num(c.stI), chaos = !!F.clock;
    const pot = (nm, steps) => o.push([`Drink the ${nm}`, [drop(nm), ...(chaos ? [fn('chaos255'), fn('secsAdd', {n:20})] : []), ...steps]]);
    if(hasI(c, 'Potion of Stamina') && below) pot('Potion of Stamina', chaos ? [dz('cs', '1d6', 'Chaotic magic: roll one die for the Stamina you regain'), fn('chaosSt')] : [st(Math.ceil(num(c.stI) / 2), 'the Potion of Stamina')]);
    if(hasI(c, 'Potion of Luck') && num(c.lk) < num(c.lkI)) pot('Potion of Luck', chaos ? [lk(1, 'the Potion of Luck')] : [dz('pl', '1d6', 'Potion of Luck: roll one die (half, rounded up, is the Luck you regain)'), fn('potLk')]);
    if(hasI(c, 'Potion of Fire Resistance')) pot('Potion of Fire Resistance', [flag('fireRes')]);
    if(hasI(c, 'Potion of Flying') && F.clock) pot('Potion of Flying', [flag('flying')]);
    for(const [nm, n] of [['Herbal Liqueur', 4], ['Herbal restorative', 4]]) if(hasI(c, nm) && below) o.push([`Drink the ${nm} (+${n} Stamina)`, [drop(nm), st(n, nm)]]);
    if(hasI(c, 'Fountain water') && below) o.push([F.stairs ? 'Drink the fountain water (its magic has faded)' : 'Drink the fountain water (+4 Stamina)', [drop('Fountain water'), F.stairs ? note('It no longer heals.') : st(4, 'the fountain water'), item('Empty glass bottle')]]);
    if(hasI(c, 'Plague Antidote') && F.pl && Object.keys(F.pl).length) o.push(['Drink the Plague Antidote', [drop('Plague Antidote'), fn('cure1')]]);
    if(hasI(c, 'Anti-venom') && !F.avN) o.push(['Drink the Anti-venom (no poison for three fights)', [drop('Anti-venom'), flag('avN', 3)]]);
    if(hasI(c, 'Magic Ring') && mpOf(c) < num(F.mpI)) o.push(['Use a Magic Ring (+2 Magic Points)', [drop('Magic Ring'), K('mp', {n:2})]]);
    if(hasI(c, 'Neckerchief of Wizardry') && !F.wizUsed && mpOf(c) < num(F.mpI)) o.push(['Put on the Neckerchief of Wizardry (Magic Points to Initial)', [flag('wizUsed'), K('mp', {n:99})]]);
    if(F.hawkUse && !F.hawkDone){ if(mpOf(c) < num(F.mpI)) o.push(['Call on the Wand of the Hawk (once): Magic Points to Initial', [flag('hawkDone'), K('mp', {n:99})]]); if(below) o.push(['Call on the Wand of the Hawk (once): Stamina to Initial', [flag('hawkDone'), K('stFull')]]); }
    if(num(F.oat) > 0 && below) o.push(['Eat a slab of oatmeal (+4 Stamina)', [flag('oat', num(F.oat) - 1), st(4, 'the oatmeal')]]);
    if(hasI(c, 'Lantern oil') && F.lampDry) o.push(['Refill your lantern with oil', [drop('Lantern oil'), unflag('lampDry')]]);
    return o; },
  chaos255(c, s, h){ const F = F0(c); if(F.saw255) return []; F.saw255 = 1; return [callTo(255)]; },
  chaosSt(c, s, h){ return [st(Math.min(num(F0(c).cs), Math.ceil(num(c.stI) / 2)), 'the Potion of Stamina')]; },
  potLk(c, s, h){ return [lk(Math.ceil(num(F0(c).pl) / 2), 'the Potion of Luck')]; },
  spellOut(c, sp, steps){ const F = F0(c); const pre = [K('cast', {sp})]; if(F.clock) pre.push(fn('chaos255'), fn('lkT', {y:steps, n:[note('The chaotic magic: the spell fails.')], q:'Chaotic magic: Test your Luck for your spell'})); else pre.push(...steps); return pre; }
};
fnx.meal.toString; /* fight hooks below take (c, st, f, r, h) */
Object.assign(fnx, {
  keepSave(c, st, f, h){ for(const x of f.foes){ if(x.keep) F0(c)[x.keep] = Math.max(0, x.st); if(x.keepSk) F0(c)[x.keepSk] = num(x.sk); } return null; },
  grool166(c, st, f, h){ fnx.keepSave(c, st, f, h); const x = f.foes[0]; if(x.st > 0 && x.st <= 8) return [to(69)]; return null; },
  el157(c, st, f, h){ const x = f.foes[0]; if(x.st > 0 && x.st <= 4) return [to(239)]; return null; },
  zag264(c, st, f, h){ const x = f.foes[0]; if(x.st > 0 && x.st <= 2) return [to(264)]; return null; },
  doze(c, st, f, h){ if(f.rnd >= 3 && st.front){ delete st.front; h.say(c, 'The dozing Hellhorn joins the fight.'); } return null; },
  elem190(c, st, f, h){ const F = F0(c); if(f.last && f.last.t === 'hit' && !st._first){ st._first = 1;
      if(!magicW(c)){ const x = f.foes[0]; x.st += num(f.last.d); if(hasI(c, 'Crystal Oil')){ H2.drop(c, 'Crystal Oil'); F.oilNow = 1; h.chg(c, 'st', -2, {why:'the Elemental strikes while you oil your weapon'}); h.say(c, 'Your blow does nothing; you pour the oil on your weapon, which is magical for this fight.'); return null; }
        h.say(c, 'Your weapon passes through it harmlessly: you must flee.'); return [to(97)]; } }
    if(f.rnd % 3 === 0 && st._l3 !== f.rnd){ st._l3 = f.rnd; const r = h.roll ? null : null; }
    return null; },
  luck190(c, st, f, r, h){ if(f.rnd % 3 !== 0 || st._l3 === f.rnd) return null; if(!r) return {label:`Round ${f.rnd}: Test your Luck against the Elemental (two dice against your Luck of ${num(c.lk)})`, n:2};
    st._l3 = f.rnd; const ok = r[0] + r[1] <= num(c.lk); c.lk = Math.max(0, num(c.lk) - 1); if(ok){ h.say(c, 'Lucky: you fight on.'); return null; } h.chg(c, 'st', -1, {why:'knocked down by the Elemental'}); st._e190 = f.rnd + 1; h.say(c, 'Unlucky: −1 to your Attack Strength next round.'); return num(c.st) <= 0 ? 'dead' : null; },
  horn174(c, st, f, r, h){ if(!r) return {label:'The Hellhorn’s blow: roll one die', n:1}; const F = F0(c), d = r[0];
    if(d === 1){ h.chg(c, 'st', 1, {why:'only a glancing blow'}); } else if(d === 5){ c.sk = num(c.sk) - 1; st._skLost = num(st._skLost) + 1; h.say(c, 'A special whip blow: −1 Skill until this fight ends.'); } else if(d === 6){ if(F.avN) h.say(c, 'The Anti-venom protects you from the poison.'); else h.chg(c, 'st', -2, {why:'the poisoned horns'}); }
    return num(c.st) <= 0 ? 'dead' : null; },
  champ124(c, st, f, r, h){ const won = f.as && f.as.rnd === f.rnd && Object.values(f.as.them).some(v => v > f.as.you); if(!won && !st._c2) return null;
    if(!st._c2){ if(!r) return {label:'The demonic axe: roll one die (a 6 does special damage)', n:1}; if(r[0] !== 6) return null; st._c2 = 1; return {label:'Special damage: roll one die on the table', n:1}; }
    if(st._c2 === 1){ if(!r) return {label:'Special damage: roll one die on the table', n:1}; const d = r[0]; st._c2 = 0;
      if(d <= 2) h.chg(c, 'st', -1, {why:'the demonic axe'}); else if(d === 3){ c.stI = num(c.stI) - 1; c.st = Math.min(num(c.st), num(c.stI)); h.say(c, '−1 Initial Stamina.'); } else if(d === 4){ c.skI = num(c.skI) - 1; c.sk = Math.min(num(c.sk), num(c.skI)); h.say(c, '−1 Initial Skill.'); }
      else if(d === 5){ const F = F0(c); F.mpI = Math.max(0, num(F.mpI) - 1); F.mp = Math.min(mpOf(c), F.mpI); h.say(c, '−1 Initial Magic Point.'); } else { f.foes[0].st -= 3; st._c2 = 2; return {label:'Frenzy! He loses 3 Stamina; roll two dice for the Stamina you lose', n:2}; }
      return num(c.st) <= 0 ? 'dead' : null; }
    if(!r) return {label:'Frenzy: roll two dice for the Stamina you lose', n:2}; st._c2 = 0; h.chg(c, 'st', -(r[0] + r[1]), {why:'the Champion’s frenzy'}); return num(c.st) <= 0 ? 'dead' : null; },
  colossus126(c, st, f, r, h){ const x = f.foes[0], fd = f.fd && f.fd._r === f.rnd ? f.fd[x.id] : null;
    if(fd && fd.length === 2 && fd[0] + fd[1] >= 11 && st._col !== f.rnd){ st._col = f.rnd; F0(c).colSt = Math.max(0, x.st); return {end:[to(170)]}; }
    const hit = f.as && f.as.rnd === f.rnd && f.as.them[x.id] > f.as.you; if(!hit || st._colH === f.rnd) return null; if(!r) return {label:'The Colossus’s club: roll one die (5 or 6 does 3)', n:1}; st._colH = f.rnd; if(r[0] >= 5) h.chg(c, 'st', -1, {why:'the heavy club'}); return num(c.st) <= 0 ? 'dead' : null; },
  acid167(c, st, f, r, h){ if(st._ac === f.rnd) return null; if(!r) return {label:'The Ogre’s acid: roll one die (a 6 spits acid)', n:1}; st._ac = f.rnd; if(r[0] === 6){ h.chg(c, 'st', -3, {why:'a blob of corrosive acid'}); } return num(c.st) <= 0 ? 'dead' : null; },
  vine287(c, st, f, r, h){ const won = f.as && f.as.rnd === f.rnd && Object.values(f.as.them).some(v => v > f.as.you); if(!won || num(st._vine) >= 3 || st._vr === f.rnd) return null;
    if(!r) return {label:`The vines: Test your Skill (two dice against ${num(c.sk)})`, n:2}; st._vr = f.rnd; if(r[0] + r[1] > num(c.sk)){ st._vine = num(st._vine) + 1; h.say(c, `The vines bind you: −${st._vine} to your Attack Strength.`); } else h.say(c, 'You shake off the vines.'); return null; },
  hammer352(c, st, f, r, h){ if(f.rnd % 2 !== 1 || st._hm === f.rnd) return null; const add = isH(c, 'stubble') ? 1 : 0;
    if(!r) return {label:`The Orc leader’s hammer: roll two dice against his Skill of 9${add ? ' (adding 1)' : ''}`, n:2}; st._hm = f.rnd; const t = r[0] + r[1];
    if(t >= 11){ const x = f.foes.find(y => y.st > 0); if(x){ x.st -= 2; h.say(c, `The hammer hits ${x.n} by accident: Stamina ${Math.max(0, x.st)}.`); } return null; }
    if(t + add <= 9){ h.chg(c, 'st', -2, {why:'the magical hammer'}); return num(c.st) <= 0 ? 'dead' : null; } h.say(c, 'The hammer misses you.'); return null; },
  post(c, st, f, r, h){ const F = F0(c); /* every round's fixed effects */
    if(!r && st._pr !== f.rnd){ st._pr = f.rnd;
      if(st.imp242 && f.rnd <= 2) h.chg(c, 'st', -3, {why:'the boiling oil'});
      if(st._mBurn) for(const x of f.foes) if(x.st > 0 && /Mummy/.test(x.n)){ x.st -= 2; h.say(c, `The Mummy burns: Stamina ${Math.max(0, x.st)}.`); }
      if(st._lion) for(const x of f.foes) if(x.st > 0){ x.st -= 2; h.say(c, `The magical lion: ${x.n} Stamina ${Math.max(0, x.st)}.`); }
      if(st._stars && num(st._starN) < 8){ const x = f.foes[0]; if(x.st > 0){ x.st -= 2; st._starN = num(st._starN) + 1; h.say(c, `A green star strikes the Dragon (${st._starN} of 8): Stamina ${Math.max(0, x.st)}.`); } }
      if(st.hag290){ const cat = f.foes.find(x => /Wacket/.test(x.n)), fd = cat && f.fd && f.fd._r === f.rnd ? f.fd[cat.id] : null; if(cat && cat.st > 0 && fd && fd[0] + fd[1] >= 11) return {end:[to(336)]}; }
      if(st._orc && num(st._orc) > 0){ const x = f.foes.find(y => y.st > 0 && /Orc|Goblin/.test(y.n) && !/Thulu/.test(y.n)); if(x){ x.st -= 3; st._orc--; h.say(c, `The Orc-slaying sword strikes ${x.n}: Stamina ${Math.max(0, x.st)}.`); } }
      if(F.keepAny) fnx.keepSave(c, st, f, h); }
    if(num(c.st) <= 0) return 'dead';
    const P = st._post2 && fnx[st._post2]; return P ? P(c, st, f, r, h) : null; },
  dmgRoll(c, st, f, r, h){ const T = st.foeDmgRoll; if(!r) return {label:'Its attack: roll one die', n:1}; const row = T.find(([a, b]) => r[0] >= a && r[0] <= b); let d = row ? row[2] : 2; const fire = r[0] >= 5;
    if(fire && F0(c).fireRes){ d = Math.ceil(d / 2); st._fr = 1; } h.chg(c, 'st', 2 - d, {why:fire ? 'fire breath' : 'its attack'}); return num(c.st) <= 0 ? 'dead' : null; }
});
const SPELLROUND = (c, st, f, r, h, opts) => { const B = book0, live = st.front ? f.foes.filter(x => x.st > 0).slice(0, st.front) : f.foes.filter(x => x.st > 0), x = live[0]; if(!x) return null;
  f.rnd++; let ys = B.fightAdj(c, st, 'sk', x, num(c.sk), f); if(opts.mod) ys += opts.mod; const you = (opts.best ? Math.max(r[0] + r[1], r[2] + r[3]) : r[0] + r[1]) + ys; const out = []; let hurt = 0;
  f.as = {rnd:f.rnd, you, them:{}};
  for(const y of (f.mode === 'all' ? live : [x])){ const fr = h.roll(2), fa = fr[0] + fr[1] + B.fightAdj(c, st, 'foe', y, num(y.sk), f); f.as.them[y.id] = fa;
    if(y === x && you > fa){ const d = opts.dmg(y); if(d === 'kill'){ y.st = 0; out.push(`${opts.name}: ${y.n} dies`); } else { y.st -= d; out.push(`${opts.name} (${you} to ${fa}): ${y.n} −${d}, Stamina ${Math.max(0, y.st)}`); } if(opts.onWin) opts.onWin(); }
    else if(fa > you){ const d = B.fightAdj(c, st, 'foeDmg', y, num(y.dmg) || num(st.foeDmg) || 2, f); h.chg(c, 'st', -d, {why:y.n}); hurt++; out.push(`${y.n} (${fa} to ${you}) wounds you, −${d}`); }
    else if(y === x) out.push(`${opts.name}: ${you} to ${fa}, ${opts.ruinTie ? 'the spell is wasted' : 'no harm done'}`); }
  if(opts.ruin && !out.some(o => /dies|−\d+, Stamina/.test(o) && !/wounds you/.test(o))) out.push('the spell is ruined');
  h.say(c, `Round ${f.rnd}: ${out.join('; ')}.`); return num(c.st) <= 0 ? 'dead' : null; };
const book0 = {id:'ff:54', sys:'ff', title:'Legend of Zagor', series:'Fighting Fantasy', start:'start', S, fn:fnx, potion:false, prov0:12, gold0:0,
  rulings:[{k:'r120', q:'Section 120 (the staff’s chevrons against the Hellhorn Champion) ends “Return to 233 to continue the fight”, but 233 is the hag’s room; the Champion is fought at 223.', why:'The printed 233 looks like a misprint for 223.', a:'Go back to the fight at 223, with his Stamina 8 lower.', b:'Go to 233 as printed.'},
    {k:'r260', q:'At 260 the colors of the stars on the chest (eight green stars, 205) give 392, but the paragraph of the stars is 292.', why:'The sage’s riddle (382) says the War Dragon falls to the stars; 392 is unrelated.', a:'Accept 392 and take you to 292, the green stars.', b:'As printed: 392 is a wrong answer.'}],
  kit:['Leather Armor', 'Small shield', 'Lantern', 'Backpack', 'Spare knife'],
  weapon:c => (c.sorW && c.sorW.n) || 'Your weapon',
  kitText:'Thin leather armor, a small shield, a lantern, a backpack with Provisions for 12 meals and a spare knife, plus your hero’s own weapon. You choose your hero and roll your scores and gold in the first steps of play.',
  setupRows:c => [['Hero', 'chosen in the first step of play']],
  startLine:'King Inan’s palace in Sanctuary.',
  fnDice:{lkT:(c, s) => [s.q || 'Test your Luck', 2, ''], skR:(c, s) => [s.q || 'Test your Skill', 2, '']},
  onRoll(c){ F0(c); },
  test(c, t){ const F = F0(c); let m;
    if((m = String(t).match(/^cast:(.+)$/))) return canCast(c, m[1]);
    if(t === 'metal') return metal(c); if(t === 'light') return light(c); if(t === 'bow') return bowOk(c); if(t === 'acid') return hasI(c, 'Vial of acid'); if(t === 'potion') return potions(c).length > 0;
    if(t === 'magicW') return magicW(c); if(t === 'zspell') return ['Fireball', 'Thunderbolt', 'Death'].some(s => canCast(c, s)); if(t === 'staffOk') return hasI(c, 'Onyx staff') && (F.staffOn || mpOf(c) >= 1);
    if(t === 'rope30') return cnt(c, 'Rope (10 metres)') >= 3 && (bowOk(c) || hasI(c, 'Magic Arrow')); if(t === 'bribe371') return hasI(c, 'Magic Ring') || num(F.tal) > 0 || num(F.dag) > 0 || potions(c).length > 0; },
  fightStart(c, st, f, h){ const F = F0(c), sec = String(c.g.sec);
    if(st._init) return; st._init = 1; st._m = 0; st._pm = [];
    const x0 = f.foes[0];
    for(const x of f.foes){ if(x.keep && num(F[x.keep]) > 0) x.st = num(F[x.keep]); if(x.keepSk && F[x.keepSk] != null) x.sk = num(F[x.keepSk]); if(x.keep) F.keepAny = 1; if(zag(x) && F.zagStF != null){ x.sk = F.zagSkF; x.st = F.zagStF; } }
    if(num(F.preHit) && x0){ x0.st -= num(F.preHit); h.say(c, `Your free actions: ${x0.n} starts at Stamina ${x0.st}.`); delete F.preHit; }
    if(num(F.dragonPre) && x0){ x0.st -= num(F.dragonPre); delete F.dragonPre; }
    if(st.mode === 'all' || st.front){} if(F.doze341 && sec === '174'){ st.front = 1; delete F.doze341; st.onRound = 'doze'; h.say(c, 'For the first three rounds you fight one Hellhorn; the other is still waking.'); }
    if(F.arrow196 && sec === '138' && x0){ x0.st -= 2; delete F.arrow196; }
    if(F.preSp){ if(F.preSp === 'Skill'){ st._m += 1; h.say(c, 'The Skill Spell: +1 to your Attack Strength for this fight.'); } else { st._fh = 3; h.say(c, 'Fast Hands: for the first three rounds use the Fast Hands attack.'); } delete F.preSp; }
    if(F.surpR1){ st._r1 = -num(F.surpR1); delete F.surpR1; }
    if(num(F.grabCurse) > 0){ st._m -= 1; F.grabCurse--; h.say(c, 'The Grabber’s curse: −1 to your Attack Strength.'); }
    if(st.hag290 && F.hagOff){ st._hoff = num(F.hagOff); }
    if(F.mummyBurn && f.foes.some(x => /Mummy/.test(x.n))) st._mBurn = 1;
    if(F.lion189 && f.foes.some(x => /Dark Knight/.test(x.n))){ st._lion = 1; delete F.lion189; }
    if(F.stars292 && F.staffOn && f.foes.some(x => /War Dragon/.test(x.n)) && sec === '313') st._stars = 1;
    if(F.avN && !st._av){ st._av = 1; F.avN--; }
    if(num(F.hogN) > 0 && f.foes.some(x => METALFOES.test(x.n)) && !f.foes.some(drag)){ st._hog = 1; F.hogN--; h.say(c, `The Ironhog helps you (${F.hogN} fight${F.hogN === 1 ? '' : 's'} left).`); }
    /* plagues met in a room */
    if(F.pl && F._plSec !== sec){ F._plSec = sec; if(F.pl.vamp && f.foes.some(x => x.undead)) fnx.plLose(c, 'vamp', 2, h); if(F.pl.blood) fnx.plLose(c, 'blood', 1, h); }
    if(st.postRound && st.postRound !== 'post') st._post2 = st.postRound; else if(st.onWound !== undefined && 0) {}
    if(st.foeDmgRoll && !st.onWound) st.onWound = 'dmgRoll';
    st.postRound = 'post'; if(!st.onRound && F.keepAny && f.foes.some(x => x.keep)) st.onRound = 'keepSave'; if(st.elem190){ st.onRound = 'elem190'; st._post2 = 'luck190'; } },
  fightWon(c, st, h){ const F = F0(c); if(st._thief){ F.thiefN = num(F.thiefN) + 1; if(F.thiefN >= 3){ delete F.thief; st.win = [callTo(316), ...(st.win || [])]; } } if(st._skLost) c.sk = num(c.sk) + st._skLost; delete F.oilNow; if(st._fr) delete F.fireRes; if(st.zag207 && c.g.fight) F.zagGain = num(F.zagGain) + num(c.g.fight.rnd);
    for(const x of (c.g.fight ? c.g.fight.foes : [])){ if(x.keep) delete F[x.keep]; if(x.keepSk) delete F[x.keepSk]; } delete F.keepAny; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c), r = f ? f.rnd : 1, sec = String(c.g.sec);
    if(kind === 'sk'){ let k = v + num(st._m);
      const a = ARMC(c); if(a) k += a[1]; const W = WPN(c); const tgt = x || (f && f.foes.find(y => y.st > 0)); const dz_ = tgt && (drag(tgt) || zag(tgt)); if(W.length) k += Math.max(...W.map(w => dz_ ? w[1] : w[0]));
      if(r === 1 && st._r1) k += st._r1; if(st.elem190 && F.e190 && r === 1) k -= 1; if(st._e190 === r) k -= 1; if(st._vine) k -= num(st._vine);
      if(isH(c, 'stubble') && tgt && /Stone/.test(tgt.n)) k += 2; if(st._thief) k += 2;
      if(st.imp86) k -= num({anvar:4, braxus:3, sallazar:2, stubble:0}[hero(c)]) + (a && /plate/.test(a[0]) ? 1 : 0);
      if(st.imp242) k -= num({anvar:4, braxus:2, sallazar:1, stubble:0}[hero(c)]) + (a && /plate/.test(a[0]) ? 1 : 0);
      if(st.spider301 && !isH(c, 'stubble')) k -= 1; if(st.elranel && !hasI(c, 'Ring of Truesight')) k -= 1; if(st.hc223 && !F.avNow && !st._av) k -= 1;
      if(st.inv177 && F.orcInvis && f && f.foes[0].st > 0) k -= 2;
      if(F.jail && ['158', '83', '4'].includes(sec)) k -= 2; if(F.dark295 && ['10', '114', '186'].includes(sec)) k -= 2; if(F.fear296 && sec === '288') k -= 1;
      if(st.zag && F.curse153) k -= 1; if(st.zag && F.cleave133 && r <= 2) k -= 1; if(st.zag && F.trSk) k += num(F.trSk);
      if(st._orb) k += num(st._orb); if(st._head && st._head === r + 1) k -= 3; return k; }
    if(kind === 'foe'){ let k = v; const zd = drag(x) || zag(x); if(st._inv && !zd) k -= 2; if(F.cloakOn && hasI(c, 'Strange cloak') && !metal(c) && !zd) k -= 1; if(st._hog && x && METALFOES.test(x.n)) k -= 1;
      if(st._lion) k -= 2; if(st._stars && num(st._starN) >= 1) k -= 2; if(st.orcLead && isH(c, 'stubble')) k += 1; if(f && f._bound === r) k += 99; return k; }
    if(kind === 'dmg'){ let d = v; const tg = f && f.foes.find(y => y.st > 0); if((st.needMagic || st.elem190) && !magicW(c)) return 0; if(st.ghost114 && r <= 2) return 0; return d; }
    if(kind === 'foeDmg'){ let d = v; const fire = (n) => { if(F.fireRes){ st._fr = 1; return Math.ceil(n / 2); } return n; }; const scr = () => { if(F.screen){ delete F.screen; return true; } return false; };
      if(st.zag){ if(r === 1) d = 7; else if(r === 2) d = fire(5); else if(r === 3){ d = 2; c.sk = num(c.sk) - 1; } else if(r <= 5) d = st._av ? 1 : 3; else d = 2; }
      else if(st.hag290 && x && /Hag/.test(x.n)){ if(r + num(st._hoff) <= 2) d = scr() ? 0 : fire(5); else d = st._av ? 1 : 2; }
      else if(st.ghost114 && r <= 2) d = scr() ? 0 : 4;
      else if(st.elf258 && r === 1) d = scr() ? 0 : fire(4);
      else if(st.elranel){ st._elh = num(st._elh) + 1; d = st._elh <= 6 && !st._av ? 3 : 1; }
      else if(st.zag207) d = st._av ? 1 : 2;
      else if(st.imp242 && r <= 2) d = 0;
      return d; }
    return v; },
  fightActs(c, st, f){ const F = F0(c), A2 = [], x0 = f.foes.find(y => y.st > 0); if(!x0) return A2; const noSpell = st.zag && false;
    const R = (label, n, run, hint) => A2.push({label, n, run, hint:hint || ''}); const N = (label, run, hint) => A2.push({label, noRoll:true, run, hint:hint || ''});
    const spellOk = sp => canCast(c, sp) && !(st.noBolt && (sp === 'Fireball' || sp === 'Thunderbolt')) && !(st.hag290 && !F.hagScrGone && /Hag/.test(x0.n) && false);
    const pay = sp => { castSteps(c, sp); };
    if(f.rnd === 0){
      if(!st._pre){ for(const sp of ['Skill', 'Fast Hands']) if(canCast(c, sp)) N(`Cast ${sp === 'Skill' ? 'the Skill Spell (+1 this fight)' : 'Fast Hands (best of two rolls for three rounds)'}: ${SP[sp]} Magic Point${SP[sp] > 1 ? 's' : ''}`, (c, f, r, h) => { pay(sp); st._pre = 1; if(sp === 'Skill') st._m += 1; else st._fh = 3; h.say(c, `You cast ${sp}.`); return null; }); }
      if(F.thief && !st._thief && !f.foes.some(drag) && !['39', '82', '74'].includes(String(c.g.sec))) N('Have the thief help in this fight (+2; he helps in three fights)', (c, f, r, h) => { st._thief = 1; h.say(c, 'The thief fights beside you.'); return null; });
      if(!st._inv && !f.foes.some(y => drag(y) || zag(y))){ if(num(F.neckInv) > 0) N(`Use the Neckerchief of Invisibility (${F.neckInv} use${F.neckInv > 1 ? 's' : ''} left)`, (c, f, r, h) => { F.neckInv--; st._inv = 1; h.say(c, 'Your enemies can hardly see you: −2 to their Attack Strength.'); return null; });
        if(hasI(c, 'Potion of Invisibility')) N('Drink the Potion of Invisibility', (c, f, r, h) => { H2.drop(c, 'Potion of Invisibility'); st._inv = 1; h.say(c, 'You are invisible for this fight: −2 to their Attack Strength.'); return null; }); }
      if(hasI(c, 'Crystal Oil') && !F.oilNow) N('Pour the crystal oil on your weapon (magical for this fight)', (c, f, r, h) => { H2.drop(c, 'Crystal Oil'); F.oilNow = 1; h.say(c, 'Your weapon is magical for this fight.'); return null; });
      if(hasI(c, 'Orcbane') && f.foes.some(y => /Orc/.test(y.n))) N('Apply the Orcbane to your weapon', (c, f, r, h) => { H2.drop(c, 'Orcbane'); st._ob = 6; h.say(c, 'For the first six rounds your hits on Orcs do 2 extra.'); return null; });
      if(hasI(c, 'Lava Sphere') && !f.foes.some(y => zag(y) || drag(y))) R(`Throw the Lava Sphere${F.lavaOn ? '' : ' (1 Magic Point to activate)'}: one die for each enemy`, Math.min(4, f.foes.filter(y => y.st > 0).length), (c, f, r, h) => { if(!F.lavaOn){ F.lavaOn = 1; F.mp = mpOf(c) - 1; } H2.drop(c, 'Lava Sphere'); f.foes.filter(y => y.st > 0).forEach((y, i) => { y.st -= r[i] || 0; }); h.say(c, `The Lava Sphere explodes: ${f.foes.map(y => y.n + ' ' + Math.max(0, y.st)).join(', ')}.`); return null; });
    }
    if(num(F.orb) > 0) N(`Use the Orb of the Templar (+1 Skill this fight; ${F.orb} left)`, (c, f, r, h) => { F.orb--; st._orb = num(st._orb) + 1; h.say(c, 'The Orb’s power: +1 to your Skill for this fight.'); return null; });
    if(hasI(c, 'Orc-slaying sword') && !num(st._orc) && mpOf(c) >= 1 && f.foes.some(y => y.st > 0 && /Orc/.test(y.n) && !/Thulu/.test(y.n))) R('Activate the Orc-slaying sword (1 Magic Point): roll one die, add 2, for its rounds', 1, (c, f, r, h) => { F.mp = mpOf(c) - 1; st._orc = r[0] + 2; h.say(c, `The sword flies for ${st._orc} rounds.`); return null; });
    if(hasI(c, 'Genie bottle') && !x0.undead && !drag(x0) && !zag(x0) && !/Golem|Animated|Zagor/.test(x0.n)) N(`Summon the genie to paralyze ${x0.n}`, (c, f, r, h) => { H2.drop(c, 'Genie bottle'); x0.st = 0; h.say(c, `The genie paralyzes ${x0.n}: you overcome it.`); return null; });
    if(hasI(c, 'Vial of grave dust') && x0.undead) N(`Fling the grave dust over ${x0.n} (half its Stamina)`, (c, f, r, h) => { H2.drop(c, 'Vial of grave dust'); const d = Math.ceil(x0.st / 2); x0.st -= d; h.say(c, `${x0.n} −${d}, Stamina ${x0.st}.`); return null; });
    if(num(st._fh) > 0) R(`Attack with Fast Hands (${st._fh} round${st._fh > 1 ? 's' : ''} left): roll twice, take the higher`, 4, (c, f, r, h) => { st._fh--; return SPELLROUND(c, st, f, r, h, {best:1, name:'Fast Hands', dmg:y => book0.fightAdj(c, st, 'dmg', y, 2, f)}); });
    if(st.head28 || st.head138){ const hz = f.foes.find(y => y.st > 0 && !y._head); if(hz && hz === x0) R(`Strike at ${hz.n}’s head (−3 to your Attack Strength this round)`, 2, (c, f, r, h) => SPELLROUND(c, st, f, r, h, {mod:-3, name:'A head strike', dmg:y => { y._head = 1; y.sk -= 2; const extra = st.head28 ? 6 : 4; h.say(c, 'You knock off the circlet!'); return extra; }})); }
    if(hasI(c, 'Vial of acid')) R('Fling a vial of acid (4 Stamina if you win the round)', 2, (c, f, r, h) => { H2.drop(c, 'Vial of acid'); return SPELLROUND(c, st, f, r, h, {name:'The acid', dmg:() => 4}); });
    const circ = st.elf258 && F.circles306 ? -2 : 0;
    if(st.hag290 && !F.hagScrGone && ['Fireball', 'Thunderbolt', 'Death'].some(sp => canCast(c, sp)) && f.foes.some(y => /Hag/.test(y.n) && y.st > 0)) N('Cast a spell at the hag', (c, f, r, h) => { const sp = ['Fireball', 'Thunderbolt', 'Death'].find(s => canCast(c, s)); pay(sp); fnx.keepSave(c, st, f, h); F.hagOff = num(st._hoff) + f.rnd; return [to(209)]; });
    else {
      if(spellOk('Fireball')) R('Cast a Fireball instead of attacking (2 Magic Points, 5 Stamina)', 2, (c, f, r, h) => { pay('Fireball'); return SPELLROUND(c, st, f, r, h, {mod:circ, name:'Your Fireball', dmg:() => 5, ruin:1}); });
      if(spellOk('Thunderbolt')) R('Cast a Thunderbolt instead of attacking (3 Magic Points, 7 Stamina)', 2, (c, f, r, h) => { pay('Thunderbolt'); return SPELLROUND(c, st, f, r, h, {mod:circ, name:'Your Thunderbolt', dmg:() => 7, ruin:1}); });
      if(canCast(c, 'Death') && num(x0.sk) <= 9 && !x0.undead && !zag(x0)) R(`Cast the Death Spell on ${x0.n} (3 Magic Points)`, 2, (c, f, r, h) => { pay('Death'); return SPELLROUND(c, st, f, r, h, {mod:circ, name:'The Death Spell', dmg:() => 'kill', ruin:1}); });
    }
    if(F.staminaCombat && mpOf(c) >= 3 && num(c.st) < num(c.stI)) R('Cast the combat Stamina Spell (3 Magic Points)', 2, (c, f, r, h) => { F.mp = mpOf(c) - 3; return SPELLROUND(c, st, f, r, h, {mod:circ, name:'The Stamina Spell', dmg:() => { h.chg(c, 'st', Math.ceil(num(c.stI) / 2), {why:'the Stamina Spell'}); return 0; }}); });
    return A2; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start' || !hero(c)) return []; const F = F0(c), o = [...fnx.consum(c)];
    if(num(c.prov) > 0 && num(c.st) < num(c.stI)) o.unshift(['Eat a meal of Provisions (+4 Stamina)', [{t:'prov', n:-1}, st(4, 'a meal'), ...(F.clock ? [fn('secsAdd', {n:80})] : [])]]);
    const cast = (sp, label, steps) => { if(canCast(c, sp)) o.push([label, fnx.spellOut(c, sp, steps)]); };
    if(canCast(c, 'Create Food') && num(c.prov) < 12){ for(const [m, p0] of [[1, 1], [2, 3], [3, 5]]) { const p = Math.min(p0, 12 - num(c.prov)); if(mpOf(c) >= m && (isH(c, 'sallazar') || hasI(c, 'Scroll: Create Food'))) o.push([`Cast Create Food with ${m} Magic Point${m > 1 ? 's' : ''} (+${p} Provisions)`, fnx.spellOut(c, 'Create Food', [prov(p)]).map(x => x.f === 'cast' ? Object.assign({}, x, {n:m}) : x)]); } }
    if(num(c.lk) < num(c.lkI)) cast('Luck', 'Cast the Luck Spell (1 Magic Point, +1 Luck)', [lk(1, 'the Luck Spell')]);
    if(!light(c)) cast('Light', 'Cast a Light Spell (1 Magic Point): a sphere of light to use as a lantern', [flag('lightBall')]);
    if(!F.screen) cast('Magic Screen', 'Cast a Magic Screen (2 Magic Points): the next spell cast at you fails', [flag('screen'), ...(String(c.g.sec) === '197' || String(c.g.sec) === '277' ? [flag('screenTower')] : [])]);
    if(num(F.steal) < 2 && canCast(c, 'Steal Treasure')) o.push(['Cast Steal Treasure (5 Magic Points)', [ch('Summon which treasure?', ['A Golden Talisman', fnx.spellOut(c, 'Steal Treasure', [flag('steal', num(F.steal) + 1), flag('tal', num(F.tal) + 1)])], ['A Silver Dagger', fnx.spellOut(c, 'Steal Treasure', [flag('steal', num(F.steal) + 1), flag('dag', num(F.dag) + 1)])])]]);
    if(F.staminaSpell && mpOf(c) >= 1 && num(c.st) < num(c.stI)) o.push(['Cast the Stamina Spell (1 Magic Point, half your Initial Stamina)', [K('mp', {n:-1}), ...(F.clock ? [fn('chaos255'), fn('secsAdd', {n:20})] : []), st(Math.ceil(num(c.stI) / 2), 'the Stamina Spell')]]);
    if(hasI(c, 'Magical torch') && !F.torchOn && mpOf(c) >= 1) o.push(['Prime the magical torch (1 Magic Point)', [K('mp', {n:-1}), flag('torchOn')]]);
    if(hasI(c, 'Strange cloak') && !F.cloakOn && mpOf(c) >= 1) o.push(['Prime the strange cloak (1 Magic Point)', [K('mp', {n:-1}), flag('cloakOn')]]);
    if(hasI(c, 'Sir Davian’s ring') && !F.noFood && mpOf(c) >= 1) o.push(['Prime Sir Davian’s ring (1 Magic Point): no food needed', [K('mp', {n:-1}), flag('noFood')]]);
    if(hasI(c, 'Sir Davian’s plate mail') && !F.davian && isH(c, 'braxus') && mpOf(c) >= 1) o.push(['Prime Sir Davian’s plate mail (1 Magic Point, +2)', [K('mp', {n:-1}), flag('davian')]]);
    if(metal(c)) o.push(['Take off your metal armor', [flag('noMetal')]]); else if(F.noMetal) o.push(['Put your metal armor back on', [unflag('noMetal')]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c); if(!hero(c)) return []; const r = [['Hero', HERO[hero(c)].n], ['Magic Points', `${mpOf(c)} of ${num(F.mpI)}`], ['Golden Talismans', String(num(F.tal))], ['Silver Daggers', String(num(F.dag))]];
    const a = ARMC(c); if(a) r.push(['Armor', `${a[0]}${a[1] ? ' (+' + a[1] + ')' : ''}`]); if(F.pl && Object.keys(F.pl).length) r.push(['Plague', Object.keys(F.pl).map(k => k[0].toUpperCase() + k.slice(1)).join(', ')]);
    if(F.clock) r.push(['Seconds', String(num(F.secs))]); if(F.thief) r.push(['Thief', `${3 - num(F.thiefN)} fights left`]); if(num(F.oat)) r.push(['Oatmeal slabs', String(F.oat)]); return r; }
};
/* every section marks itself visited, after the plague checks for a new room */
for(const k of Object.keys(S)) S[k].s.unshift(fn('secIn', {n:k}), flag('v' + k));
S['120'].s = S['120'].s.map(x => x);
const T2M = {info22:['81', '108', '176', '392', '351', '66', '239', '157'], wheel262:['106', '181', '291', '328', '243', '213', '121'], elf315:['239', '9'], lk247:['270', '360'], pit191:['26', '84'], gamble32:['173'], keys118:['70', '210', '51'], glyph182:['229', '253', '397'], after349:['31', '299'], rnd93:['319', '115'], dash8:['222'], free:[], chaos255:['255']};
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = [...(T2M[x.f] || [])];
    for(const k of ['y', 'n', 'win', 'to', 'then', 'fail', 'back']){ const v = x[k]; if((k === 'y' || k === 'n') && (typeof v === 'number' || typeof v === 'string') && !['spot', 'skX'].includes(x.f)) continue; if(typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); else if(Array.isArray(v)) v.forEach(z => { if(z && z.t === 'goto') o.push(String(z.to)); }); }
    if(x.f === 'pz' && PZA[x.key]) o.push(String(PZA[x.key])); if(x.f === 'pz' && x.fail != null) o.push(String(x.fail)); if(o.length) x.to2 = [...new Set(o)]; }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
window.BOOKS.ff54 = book0;
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), ch('Choose your hero.', ['Anvar the Barbarian: tough, cannot be surprised, almost no magic', K('hero', {h:'anvar'})], ['Braxus the Warrior: skilled and versatile, uses any armor or weapon', K('hero', {h:'braxus'})], ['Stubble the Dwarf: lucky, +2 against creatures of Stone, extra gold', K('hero', {h:'stubble'})], ['Sallazar the Wizard: master of the Amarillian Grimoire, eagle-eyed', K('hero', {h:'sallazar'})]), to(1));
})();
