/* Ian Livingstone, City of Thieves (Fighting Fantasy 5, Puffin, 1983). Sections 1 to 400.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by sorg.js in Fighting Fantasy mode. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const spl = row => { const a = row.trim().split(/\s+/), r = []; for(let i=0;i<a.length;i+=2) r.push([a[i], a[i+1]]); return r; };
const chs = (q, row, ...o) => Object.assign(ch(q, ...o), {sp: spl(row)});
const note = x => ({t:'note', x});
const st = (n, why) => ({t:'st', n, why}), lk = (n, why) => ({t:'lk', n, why}), sk = (n, why) => ({t:'sk', n, why});
const stD = (d, why, o) => Object.assign({t:'stD', d, why}, o||{});
const gold = (n, q) => ({t:'gold', n, q});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const luck = (y, n, q) => ({t:'luck', y:A(y), n:A(n), q});
const skill = (y, n, q, mod) => ({t:'skill', y:A(y), n:A(n), q, mod});
const roll = (d, q, ...tbl) => ({t:'roll', d, q, tbl: tbl.map(([lo,hi,s]) => [lo,hi,A(s)])});
const dice = (d, k, q) => ({t:'dice', d, k, q});
const foe = (n, sk, st, o) => Object.assign({n, sk, st}, o||{});
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes: Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','lose','after','lowTo','winRowTo','loseRowTo']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); if(f.winBy) f.winBy.late = A(f.winBy.late); return f; };
const eat = (n, n2, q) => ({t:'eat', n, n2: n2==null ? n : n2, q});
const ate = (n, n2) => ({t:'ate', n, n2});
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const DEAD = end('dead');
const lose = (n, o) => Object.assign({t:'lose', n}, o||{});
const libra = {t:'libraUse'};
const call = to => ({t:'call', to:String(to)}), ret = {t:'ret'};
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
/* the Escape penalty, also when a page says to treat leaving as an Escape: 2 Stamina, and you may Test your Luck on it */
const escp = (...dest) => [ch('The Escape wound costs 2 Stamina. You may Test your Luck on it.', ['Test your Luck', [luck([st(-1, 'the Escape wound: Lucky, only 1')], [st(-3, 'the Escape wound: Unlucky, 1 more')], 'Test your Luck on the Escape wound')]], ['Take the 2 Stamina', [st(-2, 'the Escape penalty')]]), ...dest.map(to)];
const meal = q => eat(4, 4, q || 'You may eat a meal of Provisions here');
const I = {arrow:'Silver Arrow', pearls:'Black Pearls', hair:"Hag's Hair", lotus:'Lotus Flower', mail:'Chainmail Coat', inv:'Ring of Invisibility', fire:'Ring of Fire', ice:'Ring of Ice', knife:'Throwing Knife', rope:'Climbing Rope', hook:"Butcher's Meat Hook", spike:'Iron Spike', lantern:'Lantern', bracelet:'Insect Bracelet', mirror:'Mirror', pass:"Merchant's Pass", key:'Skeleton Key', shield:'Shield'};
const GIFT = ['Magic Shield', 'Unicorn Shield', 'Winged Helmet', I.inv, I.fire, I.ice, 'Ring of the Golden Eye', 'Potion of Mind Control'];
/* "Do you have X?" (the item stays with you unless the book says it is used up) */
const hasq = (q, name, yes, no) => ch(q, ['Yes', yes, 'has:' + name], ['No', no, '!has:' + name]);
const hv = (q, name, yes, no) => ch(q, ['Yes: use the ' + name, [drop(name), ...A(yes)], 'has:' + name], ['No', no, '!has:' + name]);
const pairs = (lead, p1, p2, win) => fight(lead, {win:[note('Now the pairs: both attack you each round. You strike at one; against the other your roll only defends.'), fight(p1, {mode:'all', win:[note('Now the second pair.'), fight(p2, {mode:'all', win})]})]});
const PG = [14, 15, 16, 16, 16, 16, 16, 16, 19, 19, 19, 19, 19, 19, 21, 21, 21, 21, 21, 22, 22, 22, 22, 22, 23, 24, 24, 25, 25, 25, 26, 26, 26, 27, 27, 27, 27, 27, 28, 28, 28, 29, 29, 29, 29, 30, 30, 30, 30, 30, 31, 31, 31, 31, 32, 32, 32, 32, 33, 33, 33, 33, 34, 34, 35, 35, 35, 35, 35, 36, 36, 36, 36, 36, 37, 37, 37, 37, 37, 37, 38, 38, 38, 39, 39, 39, 39, 39, 40, 40, 41, 41, 41, 41, 41, 41, 41, 42, 42, 42, 42, 42, 42, 42, 42, 43, 43, 43, 43, 43, 43, 43, 44, 44, 44, 45, 45, 45, 45, 46, 46, 46, 46, 47, 47, 47, 47, 47, 47, 48, 48, 48, 48, 48, 49, 49, 49, 50, 50, 50, 50, 50, 50, 51, 51, 51, 51, 51, 52, 52, 52, 53, 53, 53, 53, 54, 54, 54, 54, 54, 54, 55, 55, 55, 55, 55, 55, 56, 56, 56, 56, 57, 57, 57, 58, 58, 58, 58, 59, 59, 59, 59, 60, 60, 60, 61, 61, 61, 61, 61, 62, 62, 62, 62, 62, 62, 63, 63, 63, 63, 63, 63, 64, 65, 65, 65, 66, 66, 66, 66, 66, 66, 67, 67, 67, 67, 67, 67, 68, 68, 68, 68, 68, 69, 69, 69, 70, 70, 70, 70, 70, 71, 71, 71, 71, 71, 71, 71, 72, 72, 73, 73, 73, 73, 74, 74, 74, 74, 74, 74, 75, 75, 76, 76, 76, 76, 76, 76, 76, 77, 77, 77, 77, 77, 77, 78, 78, 78, 79, 79, 79, 80, 80, 80, 81, 81, 81, 81, 81, 81, 82, 82, 82, 82, 82, 82, 83, 83, 83, 83, 83, 83, 84, 84, 85, 85, 85, 85, 85, 85, 85, 86, 86, 86, 86, 86, 86, 87, 87, 87, 87, 88, 88, 88, 88, 88, 89, 89, 89, 89, 90, 90, 90, 90, 90, 90, 91, 91, 91, 92, 93, 93, 93, 93, 94, 94, 94, 94, 94, 94, 95, 95, 95, 95, 96, 96, 96, 96, 97, 97, 97, 98, 98, 98, 98, 99, 99, 100, 100, 100, 101, 101, 101, 101, 101, 102, 102, 102, 102, 102, 103, 103, 103, 104, 104, 104, 104, 104, 104, 105, 105, 105, 105, 105, 105, 106, 106, 107, 107, 107, 107, 107, 107, 108, 108, 108, 108, 108, 109, 109, 110];
const PGEND = [14, 15, 16, 16, 16, 16, 16, 16, 19, 19, 19, 19, 19, 19, 21, 21, 21, 21, 22, 22, 22, 22, 22, 22, 24, 24, 24, 25, 25, 25, 26, 26, 26, 27, 27, 27, 27, 27, 28, 28, 28, 29, 29, 29, 29, 30, 30, 30, 30, 30, 31, 31, 31, 31, 32, 32, 32, 32, 33, 33, 33, 33, 34, 35, 35, 35, 35, 35, 35, 36, 36, 36, 36, 36, 37, 37, 37, 37, 37, 37, 38, 38, 39, 39, 39, 39, 39, 39, 40, 40, 41, 41, 41, 41, 41, 41, 41, 42, 42, 42, 42, 42, 42, 42, 42, 43, 43, 43, 43, 43, 43, 43, 44, 44, 44, 45, 45, 45, 45, 46, 46, 46, 46, 47, 47, 47, 47, 47, 47, 48, 48, 48, 48, 48, 49, 49, 49, 50, 50, 50, 50, 50, 50, 51, 51, 51, 51, 51, 52, 52, 53, 53, 53, 53, 53, 54, 54, 54, 54, 54, 54, 55, 55, 55, 55, 55, 55, 56, 56, 56, 56, 57, 57, 57, 58, 58, 58, 58, 59, 59, 59, 59, 60, 60, 60, 61, 61, 61, 61, 61, 62, 62, 62, 62, 62, 62, 63, 63, 63, 63, 63, 64, 64, 65, 65, 65, 66, 66, 66, 66, 66, 66, 67, 67, 67, 67, 67, 67, 68, 68, 68, 68, 68, 69, 69, 69, 70, 70, 70, 70, 71, 71, 71, 71, 71, 71, 71, 71, 72, 73, 73, 73, 73, 73, 74, 74, 74, 74, 74, 74, 75, 75, 76, 76, 76, 76, 76, 76, 77, 77, 77, 77, 77, 77, 77, 78, 78, 79, 79, 79, 79, 80, 80, 80, 81, 81, 81, 81, 81, 81, 82, 82, 82, 82, 82, 82, 83, 83, 83, 83, 83, 83, 84, 84, 85, 85, 85, 85, 85, 85, 86, 86, 86, 86, 86, 86, 86, 87, 87, 87, 87, 88, 88, 88, 88, 88, 89, 89, 89, 89, 90, 90, 90, 90, 90, 91, 91, 91, 91, 93, 93, 93, 93, 93, 94, 94, 94, 94, 94, 95, 95, 95, 95, 95, 96, 96, 96, 96, 97, 97, 97, 98, 98, 98, 99, 99, 99, 100, 100, 100, 101, 101, 101, 101, 101, 102, 102, 102, 102, 102, 103, 103, 104, 104, 104, 104, 104, 104, 104, 105, 105, 105, 105, 105, 105, 106, 106, 107, 107, 107, 107, 107, 107, 108, 108, 108, 108, 108, 109, 109, 110];
def('start', note('Owen Carralif\'s 30 Gold Pieces and his gilded broadsword. You wear leather armor and carry a backpack with Provisions for ten meals, and one measure of a potion of your choice. You may eat at any time except in a battle.'), to(1));
def(1, ch('The guard at the main gate of Port Blacksand bars your way.', ['Tell him you wish to be taken to Nicodemus', 202], ['Tell him you wish to sell some stolen booty', 33], ['Attack him quickly with your sword', 49]));
def(2, drop(I.bracelet), ch('The Giant Centipede dies. The tunnel ends at an iron grill.', ['Remove the grill', 377], ['Walk back to the entrance hole', 174]));
def(3, ch('The musician offers a lucky song for 3 Gold Pieces.', ['Pay the musician', [{t:'pay', n:3}, to(37)], 'gold>=3'], ['Walk on to the next stall', 398]));
def(4, ch('A pale servant opens the door.', ['Tell him you are a lost traveler', 339], ['Attack him with your sword', 35]));
def(5, fight(foe('Man-Orc', 8, 5), {win:371}));
def(6, ch('She tells you to get out of her house.', ['Obey her: leave and head north along Stable Street', 333], ['Go through the curtains', 88]));
def(7, item(I.pearls), lk(2, 'the black pearls'), ch('In the corridor.', ['Open the other door', 232, '!f:door232'], ['Leave the ship and walk north up Harbour Street', 78]));
def(8, item('Golden Scorpion Brooch'), lk(2, 'the lucky charm'), to(334));
def(9, end('dead', 'Zanbar Bone pulls the arrow free. You will serve him in death.'));
def(10, fight(foe('City Guard', 8, 7), {win:212, winBy:{rounds:6, late:130}, note:'If the fight lasts six Attack Rounds or less, it goes one way; if longer, another.'}));
def(11, fn('loseShield', {why:'leaving your shield behind'}), iff('has:' + I.mail, [drop(I.mail), sk(-2, 'taking off the chainmail coat to jump')], []), to(358));
def(12, ch('A fat man lowers himself into the tub.', ['Surprise him with your sword and a loud "Ahem!"', 176], ['Creep out of the room while he submerges', 383]));
def(13, item('Scorpion Brooch'), ch('The brooch restores 1 Stamina after every battle.', ['Pick up the golden scorpion', 273, '!f:scorp273'], ['Climb the stairs', 80], ['Leave the house and head north', 334]));
def(14, hasq('Three animal-shaped hedges close in on you. Do you have a Ring of Fire?', I.fire, 237, 191));
def(15, luck([to(75)], [to(298)], 'Test your Luck as you leap over the snakes'));
def(16, gold(12), lk(1, 'the bag of gold'), to(333));
def(17, ch('A man in tattered rags sits in the gutter.', ['Stop to talk to him', 331], ['Continue walking east', 161]));
def(18, drop(I.knife), skill([to(102)], [to(225)], 'Roll two dice against your Skill to throw the knife'));
def(19, st(-4, 'the poison darts'), sk(-1, 'the poison darts'), ch('If you are still alive:', ['Continue picking the lock', 340], ['Leave the room and climb the stairs', 60]));
def(20, to(84));
def(21, ch('A room with a comfortable bed on the first floor.', ['Lock the door and go to sleep', 288], ['Explore the tower further', 77]));
def(22, fight([foe('First Goblin', 4, 5), foe('Second Goblin', 5, 5)], {mode:'seq', win:198}));
def(23, fight(foe('Silversmith', 4, 8), {win:146}));
def(24, ch('Another shop on the left side of the street; the door handle turns.', ['Enter the shop', 336], ['Continue west', 196]));
def(25, ch('A blacksmith at work in the stable.', ['Make conversation with the blacksmith', 169], ['Attack him with your sword', 323], ['Leave him and continue north', 115]));
def(26, ch('The innkeeper tells you where Nicodemus lives: a hut under Singing Bridge, north along Market Street.', ['Leave the tavern and head north', 296]));
def(27, ch('Six pills on six skulls: one is deadly. Live, and he pays 20 Gold Pieces.', ['Play the deadly game', 223], ['Walk back up the alley to Candle Street', 165]));
def(28, ch('Something skulks in the shadows ahead.', ['Continue north along the tunnel', 265], ['Walk back to the entrance hole', 104]));
def(29, ch('You squat on the mattress.', ['Feign illness and throw the pail against the bars', 143], ['Inspect the cell for a secret way out', 230]));
def(30, to(76));
def(31, ch('A wooden bridge over a dirty river, with steps going down beneath it.', ['Climb down the steps', 329], ['Wait to talk to the one-legged man', 364]));
def(32, st(-4, 'the Serpent Queen\'s bite'), sk(-1, 'the Serpent Queen\'s bite'), to(249));
def(33, ch('The guard wants to look at the chalices in your backpack.', ['Tell him they are cursed and only a mage should look', 381], ['Run past the guard into the main street', 291], ['Attack him quickly with your sword', 49]));
def(34, to(171));
def(35, st(-2, 'the Spirit Stalker\'s touch'), ch('A Spirit Stalker advances on you.', ['Fire the silver arrow at him', 189, 'has:' + I.arrow], ['Reflect his stare in your mirror', 305, 'has:' + I.mirror], ['Fire your Ring of Ice at him', 382, 'has:' + I.ice], ['You have none of these', [end('dead', 'Without the means to stop him, the Spirit Stalker takes you.')], ['!has:' + I.arrow, '!has:' + I.mirror, '!has:' + I.ice]]));
def(36, fn('rings36'));
def(37, lk(2, 'the musician\'s song'), to(398));
def(38, item(I.bracelet), to(296));
def(39, ch('You cannot think of a plan.', ['Run to the front door', 32], ['Draw your sword and attack the Serpent Queen', 249]));
def(40, ch('Bays playing Bays\' Ball inside the wall.', ['Ask to join in their game', 168], ['Climb back down, return to the junction and head west down Harbour Street', 91]));
def(41, {t:'pay', n:15}, to(74));
def(42, fn('allProv'), item(I.arrow), to(100));
def(43, flag('gobC', 1), sk(-2, 'the burning goblet'), lk(-2, 'the burning goblet'), ch('What next?', ['Lift goblet A', 175, '!f:gobA'], ['Lift goblet B', 209, '!f:gobB'], ['Walk through the archway', 107], ['Climb the stairs', 60]));
def(44, ch('Three vagabonds with spiked clubs bar the street.', ['Throw your knife at the leader', 18, 'has:' + I.knife], ['Fight all three with your sword', 225]));
def(45, ch('A magnificent winged helmet rests on the street.', ['Place it on your head', 376], ['Leave it and set off east again', 161]));
def(46, item(I.mail), sk(2, 'the chainmail coat'), to(115));
def(47, st(-3, 'the lightning bolt'), skill([to(313)], [to(81)], 'Roll two dice against your Skill: throw your sword at him'));
def(48, ch('An iron ladder down a hole into a tunnel.', ['Climb down the ladder', 321], ['Replace the manhole cover and continue east', 205]));
def(49, luck([to(10)], [to(311)], 'Test your Luck: does he reach the bell?'));
def(50, ch('Two closed doors off the corridor below decks.', ['Open the door on the left (snoring)', 271, '!f:door271'], ['Open the door on the right (silence)', 232, '!f:door232']));
def(51, ch('The old man offers to buy you a drink.', ['Go for a drink', 325], ['Continue your quest', 348]));
def(52, fn('stall52'));
def(53, ch('The Serpent Queen asks what silver gift you have brought her.', ['Give her a silver item from your backpack', 328, 'silver'], ['You have no silver item you wish to give', 39]));
def(54, gold(2), item(I.pass), to(74));
def(55, gold(10), to(180));
def(56, end('jail', 'Five years in a dungeon cell. You have failed in your mission.'));
def(57, fight([foe('First Wolf Dog', 7, 7), foe('Second Wolf Dog', 7, 5)], {mode:'seq', win:360}));
def(58, st(-1, 'the carriage driver\'s whip'), to(171));
def(59, end('dead', 'The Hag\'s dagger ends your adventure.'));
def(60, ch('A landing with two closed doors. Someone sends something after the intruder.', ['Draw your sword in readiness', 349], ['Jump out of the window into the street', 192]));
def(61, hasq('The Serpent Queen asks to see the flowers sent by Lord Azzur. Do you have a bunch of flowers?', 'Bunch of Flowers', 172, 350));
def(62, ch('The Spotted Dog tavern.', ['Walk to the bar to talk to the innkeeper', 136], ['Sit with three Dwarfs playing dice', 173], ['Sit with two arguing Goblins', 22], ['Sit with three men sticking daggers between their fingers', 190], ['Leave the tavern and walk north', 296]));
def(63, iff('rul:elf:b', [fn('loseRand', {n:2})], [lose(2, {q:'Choose the two items the Elf takes'})]), {t:'pay', n:5, upTo:true}, to(280));
def(64, luck([to(353)], [st(-1, 'the wolf\'s bite'), to(309)], 'Test your Luck: will the chain hold the wolf?'));
def(65, ch('A white door and a black door; Zanbar Bone\'s voice mocks you.', ['Open the white door', 319, '!f:door319'], ['Open the black door', 96, '!f:door96'], ['Carry on up the stairs', 197]));
def(66, ch('Wraggins sells keys that open any lock, 10 Gold Pieces each.', ['Buy a key', [{t:'pay', n:10}, item(I.key), to(300)], 'gold>=10'], ['Leave the shop and continue west', 300]));
def(67, ch('She asks who sent the flowers.', ['Tell her a name', 195], ['Tell her you do not know', 79]));
def(68, ch('The soup tastes disgusting.', ['Swallow it', 380], ['Spit it out', 262]));
def(69, skill([to(355)], [to(151)], 'Roll two dice against your Skill: pull free of the guards'));
def(70, end('dead', 'Zanbar Bone\'s skeletal fingers drain your life.'));
def(71, ch('A locked wooden box with a white shell hand on its lid.', ['Smash it open with your sword', 324], ['Leave the house and continue north', 282]));
def(72, fight(foe('Goblin', 5, 4), {win:208}));
def(73, fight(foe('Sourbelly', 10, 11), {win:[ch('Sourbelly is dead. Fatnose comes at you.', ['Fight Fatnose', [fight(foe('Fatnose', 9, 10), {win:110})]], ['Escape: throw your shield at Fatnose and run west along Mill Street', [fn('loseShield', {why:'throwing your shield at Fatnose'}), to(239)]])]}));
def(74, ch('Inside the main gates.', ['Go west down Key Street', 95], ['Head north along Market Street', 116], ['Go east down Clock Street', 17]));
def(75, to(31));
def(76, ch('A wooden barn set back from the houses.', ['Walk through the barn doors', 25], ['Continue north', 115]));
def(77, ch('The second floor.', ['Open the door at the end of the landing', 292], ['Climb up to the third floor', 310]));
def(78, ch('A junction on the quayside.', ['Continue north up Harbour Street', 256], ['Walk east along Clog Street', 216]));
def(79, st(-4, 'the Serpent Queen\'s bite'), sk(-1, 'the Serpent Queen\'s bite'), fight(foe('Serpent Queen', 9, 7), {win:295}));
def(80, ch('A red-skinned creature with a long snout stares at you. Are you wearing a scorpion brooch?', ['Yes', 392, 'brooch'], ['No', 215, '!brooch']));
def(81, luck([to(304)], [to(243)], 'Test your Luck: the second lightning bolt'));
def(82, drop('Potion of Mind Control'), item(I.hair), to(104));
def(83, stD('1d6', 'the healing ointment', {heal:true, q:'Roll one die for the Stamina it restores'}), ch('What next?', ['Continue searching the shop', 322], ['Leave the shop and head north', 93]));
def(84, ch('Rotten fruit, manacles and leg irons.', ['Walk to the deck cabin and climb down to the lower decks', 50], ['Leave the ship and walk north up Harbour Street', 78]));
def(85, item(I.arrow), to(100));
def(86, ch('A glass ball of swirling smoke in his pouch.', ['Smash the ball on the ground', 45], ['Put the ball in your backpack', 194], ['Leave it and continue east', 161]));
def(87, ch('The ship\'s deck, with a pirate on guard.', ['Inspect the boxes and barrels: deal with the pirate', 120], ['Creep along the deck to the stairs', 50]));
def(88, st(-4, 'the Serpent Queen\'s bite'), sk(-1, 'the Serpent Queen\'s bite'), fight(foe('Serpent Queen', 9, 7), {win:295, flee:{to:333, after:3, label:'Run out of the house and north along Stable Street'}}));
def(89, sk(-2, 'the clinging glove'), to(282));
def(90, ch('Four town guards surround you.', ['Tell them you have caught the escaped prisoner', 199], ['Offer them a bribe to let you both go', 187]));
def(91, ch('A beggar holds out an empty tin.', ['Toss a Gold Piece into his tin', [{t:'pay', n:1}, to(332)], 'gold>=1'], ['Walk past him', 124]));
def(92, item(I.mirror), to(174));
def(93, ch('The Spotted Dog tavern on the right.', ['Enter the tavern', 62], ['Continue north', 296]));
def(94, st(6, 'the sparkling dust'), to(234));
def(95, ch('J. B. Wraggins, Locksmith.', ['Enter the shop', 224], ['Continue walking west', 300]));
def(96, flag('door96', 1), ch('A golden skull in an open chest.', ['Walk over to the chest', 257], ['Close the door and open the white door', 319, '!f:door319'], ['Close the door and climb to the next floor', 197]));
def(97, item('Iron Key'), lk(1, 'the iron key'), to(353));
def(98, st(3, 'the old man\'s potion'), lk(1, 'the old man\'s potion'), to(363));
def(99, fight([foe('First City Guard', 7, 4), foe('Second City Guard', 6, 6)], {mode:'seq', win:285}));
def(100, ch('A junction.', ['Turn north into Tower Street', 127], ['Continue east into Stable Street', 246]));
def(101, ch('The Man-Orc mocks you.', ['Attack the Man-Orc', 5], ['Leave the shop and head north', 93]));
def(102, to(372));
def(103, to(148));
def(104, ch('Back at the entrance hole.', ['Climb the ladder and continue east', 205], ['Walk south along the sewer', 118, '!f:swS']));
def(105, ch('A house that stands alone, with a large kennel by the door.', ['Approach the front door', 64], ['Keep walking north', 304]));
def(106, ch('The Mummy burns.', ['Inspect the open sarcophagus', 163], ['Leave the room immediately', 231]));
def(107, ch('A wooden chest bolted to the floor, securely locked.', ['Try to pick the lock', 128], ['Leave the room and climb the stairs', 60]));
def(108, ch('You are outside Port Blacksand. Do you have every item needed to slay the Night Prince, and have you been tattooed?', ['Yes: all the items and the tattoo', 201, 'allItems'], ['No', 299, '!allItems']));
def(109, to(151));
def(110, to(239));
def(111, item(I.pearls), lk(2, 'the black pearls'), ch('Outside in the corridor.', ['Open the other door', 232, '!f:door232'], ['Leave the ship and walk north up Harbour Street', 78]));
def(112, ch('A bright red house with a "Welcome" sign.', ['Enter the house', 154], ['Keep walking north', 334]));
def(113, ch('Two old women dressed as little girls: "Give us toys!"', ['Give them something from your backpack', [lose(1, {q:'Choose what you give them'}), to(141)], 'items'], ['Leave them and continue east', 375]));
def(114, fn('till114'));
def(115, ch('An escaped prisoner collapses in your arms; the guards are coming.', ['Cut through his chains with your sword', 90], ['Hand him over to the town guards', 274]));
def(116, ch('A small herbalist\'s shop, empty, with an "Open" sign.', ['Enter the shop', 250], ['Continue north up Market Street', 93]));
def(117, ch('Rain on Bridge Street; a derelict house\'s door flaps in the wind.', ['Take refuge in the derelict house', 188], ['Press on ahead', 31]));
def(118, flag('swS', 1), hasq('A Giant Centipede comes at you. Do you have an insect bracelet?', I.bracelet, 2, 166));
def(119, ch('Healing water from the barrel: 3 Gold Pieces a mug.', ['Drink the water', [{t:'pay', n:3}, to(233)], 'gold>=3'], ['Keep your gold and walk north', 247]));
def(120, luck([to(84)], [to(152)], 'Test your Luck as you creep up on the pirate'));
def(121, ch('The Ogre tells you to get out.', ['Obey him and leave, heading north', 282], ['Draw your sword to teach him a lesson', 140]));
def(122, ch('Two hollow-eyed men pick up sticks.', ['Back out of the room and shut them in', 277], ['Attack them', 361]));
def(123, gold(3), item(I.key), lk(1, 'the skeleton key'), to(300));
def(124, ch('A narrow alleyway runs south.', ['Walk down the alleyway', 326], ['Continue along Harbour Street', 180]));
def(125, item('Cursed Tower Shield'), sk(-1, 'Zanbar Bone\'s cursed shield'), to(21));
def(126, fn('arrows126'), to(112));
def(127, ch('Two younger men attack an old man with iron bars.', ['Help the old man', 177], ['Avoid them and continue north', 348]));
def(128, fn('darts128'));
def(129, end('dead', 'Zanbar Bone pulls the arrow free. You will serve him in death.'));
def(130, fight([foe('First City Guard', 6, 6), foe('Second City Guard', 7, 5)], {mode:'seq', win:74}));
def(131, ch('A woman\'s voice calls out: "Who is it?"', ['Tell her you are delivering flowers', 67], ['Tell her you have come to collect old rags', 6], ['Tell her you are a tax collector', 179]));
def(132, item('Scorpion Brooch'), to(334));
def(133, ch('Mill Street, along the city wall; guards march towards you, so you go west.', ['Walk down the narrow lane', 182], ['Buy some fruit from the barrow-boy', 160]));
def(134, fn('loseGold'), to(396));
def(135, ch('He threatens you with an egg of deadly gas and the key to his silver cupboard.', ['Still attack him', 229], ['Run out of the shop and further up Clog Street', 100]));
def(136, ch('The innkeeper stabs a dagger into the bar and tells you to leave.', ['Fight the innkeeper', 270], ['Leave the tavern and head north', 296]));
def(137, fn('arrows137'));
def(138, ch('Which creature did you fight?', ['The Ape Man', 312, 'f:fought:ape'], ['Any of the other creatures', 283, '!f:fought:ape']));
def(139, ch('A plant pot smashes in front of you; voices argue inside an open house.', ['Enter the house', 113], ['Ignore it and continue east', 375]));
def(140, fight(foe('Ogre', 8, 9), {win:71, flee:{to:282, after:3, label:'Run out of the house and head north'}}));
def(141, ch('A table set with two bowls of hot soup.', ['Drink some of the soup', 68], ['Leave the old ladies and continue east', 375]));
def(142, end('dead', 'The poisoned crossbow bolt puts you to sleep for ever.'));
def(143, ch('The guards come into the cell.', ['Tell them you think you have the plague', 306], ['Fight them unarmed', 157]));
def(144, fight(foe('Hag', 7, 7), {win:303}));
def(145, ch('Mrs Pipe offers her special flowers.', ['See what she has to offer', 293], ['Refuse politely and head west', 24]));
def(146, hasq('A locked glass cupboard of silver. Do you have a skeleton key?', I.key, 220, 388));
def(147, gold(16), ch('A glass phial of green liquid.', ['Drink the liquid', 338], ['Just take the gold and press on north', 105]));
def(148, fn('pickpocket148'), to(287));
def(149, st(-2, 'the poison dart'), ch('If you are still alive:', ['Continue picking the lock', 340], ['Leave the room and climb the stairs', 60]));
def(150, ch('Arrested by Sourbelly: pay all your gold and be thrown out, or a year in a cell.', ['Pay the fine and be thrown out of the city', 367], ['Resist arrest', 73]));
def(151, ch('The old man in the next cell will free you for 10 Gold Pieces.', ['Give him 10 Gold Pieces', [{t:'pay', n:10}, to(351)], 'gold>=10'], ['Ignore the old man', 29]));
def(152, fight(foe('Pirate', 7, 5), {skMod:-2, win:20}));
def(153, to(65));
def(154, ch('Two glass bowls: a golden scorpion and a silver scorpion.', ['Pick up the golden scorpion', 273, '!f:scorp273'], ['Pick up the silver scorpion', 13, '!has:Scorpion Brooch'], ['Climb the stairs', 80], ['Leave the house and head north', 334]));
def(155, st(-3, 'the carriage'), to(171));
def(156, ch('Thrown out of the North Gate. Do you have every item needed to slay the Night Prince, and the tattoo?', ['Yes: all the items and the tattoo', 201, 'allItems'], ['No', 299, '!allItems']));
def(157, fight([foe('First City Guard', 6, 6), foe('Second City Guard', 7, 5)], {mode:'seq', skMod:-3, win:54}));
def(158, ch('The Suit of Armor advances.', ['Open the door in front of you', 122], ['Run back to the staircase and climb up', 207]));
def(159, ch('A wealthy marble-floored room.', ['Search the room', 278], ['Walk through the archway', 107], ['Climb the stairs', 60]));
def(160, ch('The barrow-boy recommends his plums.', ['A bag of plums for 1 Gold Piece', [{t:'pay', n:1}, to(211)], 'gold>=1'], ['A bag of red apples for 1 Gold Piece', [{t:'pay', n:1}, to(242)], 'gold>=1'], ['You have no gold (the book gives no choice for this): go down the narrow lane instead', 182, 'gold<1']));
def(161, ch('Round the corner the houses have doorways four meters high; one door is open.', ['Enter the house', 245], ['Keep going north', 282]));
def(162, luck([to(7)], [to(226)], 'Test your Luck as you cut the pouch loose'));
def(163, item('Ring of the Golden Eye'), lk(2, 'the Ring of the Golden Eye'), to(231));
def(164, to(112));
def(165, ch('The alley meets Candle Street.', ['Turn right down Candle Street', 139], ['Walk back to the junction and go down Harbour Street', 91]));
def(166, fight(foe('Giant Centipede', 10, 5), {win:272}));
def(167, item('Healing Herbs'), lk(1, 'your good fortune'), to(93));
def(168, skill([to(359)], [to(266)], 'Roll two dice against your Skill: hit the ball over the wall'));
def(169, ch('The blacksmith makes chainmail coats: 20 Gold Pieces.', ['Pay 20 Gold Pieces for a chainmail coat', [{t:'pay', n:20}, to(46)], 'gold>=20'], ['Leave the stables without buying', 115]));
def(170, fight(foe('Jeweller', 9, 8), {win:114, flee:{to:196, label:'Run out of the shop and west along the street'}}));
def(171, ch('The Black Lobster tavern, a stone jetty and a pirate galleon.', ['Walk down the jetty and climb on board the ship', 399], ['Walk north up Harbour Street', 78]));
def(172, drop('Bunch of Flowers'), gold(2), to(333));
def(173, ch('The Dwarfs ask if you would like to join their game.', ['Gamble some of your Gold Pieces', 206], ['Leave the tavern and walk north', 296]));
def(174, ch('Back at the entrance hole.', ['Climb the ladder and continue east', 205], ['Walk north along the sewer', 356, '!f:swN']));
def(175, flag('gobA', 1), luck([to(204)], [to(373)], 'Test your Luck: the scorpion strikes at your hand'));
def(176, flag('borryman', 1), ch('The captain tells you Ben Borryman the silversmith in Clog Street makes silver arrows.', ['Open the other door', 271, '!f:door271'], ['Leave the ship and walk north up Harbour Street', 78]));
def(177, fight([foe('First Robber', 7, 8), foe('Second Robber', 8, 6)], {mode:'seq', win:51}));
def(178, ch('A worried Ogre mutters to himself.', ['Attempt to speak with him', 264], ['Attack him with your sword', 140], ['Leave the house and head north', 282]));
def(179, ch('A brown leather bag flies out and jingles at your feet.', ['Open the bag', 16], ['Leave without opening it and continue north along Stable Street', 333]));
def(180, ch('A horse-drawn carriage is coming fast.', ['See who it is', 344], ['Hide behind a barrel and watch it pass', 34]));
def(181, to(159));
def(182, ch('Jimmy Quicktint, tattooist: a yellow sun with a white unicorn, 10 Gold Pieces.', ['You can afford his price', 279, 'gold>=10'], ['You cannot', 354, 'gold<10']));
def(183, ch('Smoking mixture and a pipe 1 Gold Piece; healing mixture 4 Gold Pieces a portion.', ['Buy some smoking mixture', [{t:'pay', n:1}, to(366)], 'gold>=1'], ['Buy some healing mixture', [{t:'pay', n:4}, to(167)], 'gold>=4'], ['Leave the shop and head north', 93]));
def(184, hasq('Do you have any of Mrs Pipe\'s golden flowers?', 'Golden Flower', 55, 308));
def(185, ch('The suit of armor lies in pieces.', ['Open the door in front of you', 122], ['Walk back to the staircase and climb up', 207]));
def(186, gold(4), ch('A copper scorpion brooch on the Lizardine\'s table.', ['Pick up the brooch and pin it to your tunic', 387], ['Just take the gold and leave the house, heading north', 334]));
def(187, ch('The guards want magic armor, a magic ring or a magic potion.', ['Give them one of those items', [lose(1, {q:'Choose the magic armor, ring or potion you give', only:GIFT}), to(260)], 'magicGift'], ['You have none of them', 341, '!magicGift']));
def(188, ch('Six snakes encircle you in the derelict house.', ['Hack at them with your sword', 253], ['Make a dash for the door', 15]));
def(189, ch('The Spirit Stalker dies. Two iron shields hang in the hallway.', ['Take the shield with the tower crest', 125], ['Take the shield with the unicorn crest', 374], ['Climb the spiral staircase', 21]));
def(190, skill([to(38)], [{t:'pay', n:5, upTo:true}, to(296)], 'Roll two dice against your Skill: the game of pin-finger'));
def(191, fight(foe('Leaf Beasts', 6, 6), {win:[item(I.lotus), to(133)]}));
def(192, luck([to(304)], [sk(-1, 'your twisted sword arm'), to(304)], 'Test your Luck as you land'));
def(193, ch('The Mummy.', ['Use your Ring of Fire', 286, 'has:' + I.fire], ['Use your sword', [fight(foe('Mummy', 7, 12), {win:163})]]));
def(194, item('Glass Ball'), to(161));
def(195, ch('Who sent the flowers?', ['Lord Azzur', 61], ['Mrs Pipe', 268], ['Ben Borryman', 53]));
def(196, to(148));
def(197, ch('A door with a black tower carved in ebony, and a black suit of armor.', ['Inspect the suit of armor', 301], ['Open the door', 122], ['Carry on up the stairs', 207]));
def(198, gold(9), item('Ivory Skull'), to(296));
def(199, gold(5), to(222));
def(200, ch('Madame Star, Clairvoyant.', ['Enter the tent', 394], ['Continue north', 117]));
def(201, st(2, 'a long, deep sleep'), fn('compound201'), note('A wandering monster has been drawn by your scent. Roll one die to see which.'), fn('wander201'));
def(202, ch('The guards seize your arms: "take this fool away to be shackled".', ['Allow yourself to be taken away', 151], ['Attempt to fight the guards', 69], ['Try to bribe the guards', 276]));
def(203, luck([to(244)], [end('dead', 'The arrow misses. Zanbar Bone\'s fingers drain your life away.')], 'Test your Luck: you have only one shot'));
def(204, ch('You stamp on the scorpion.', ['Lift goblet B', 209, '!f:gobB'], ['Lift goblet C', 43, '!f:gobC'], ['Walk through the archway', 107], ['Climb the stairs', 60]));
def(205, ch('Stable Street turns sharply to the left.', ['Walk round the corner', 44], ['Walk back to the junction and turn right into Tower Street', 127]));
def(206, fn('dice206'));
def(207, fight([foe('First Death Hawk', 4, 5), foe('Second Death Hawk', 4, 4)], {mode:'seq', win:314}));
def(208, fn('take208'));
def(209, flag('gobB', 1), gold(12), ch('What next?', ['Lift goblet A', 175, '!f:gobA'], ['Lift goblet C', 43, '!f:gobC'], ['Walk through the archway', 107], ['Climb the stairs', 60]));
def(210, end('dead', 'The Vampire\'s gaze holds you. You become a Vampire yourself.'));
def(211, st(1, 'the plums'), to(307));
def(212, to(74));
def(213, ch('The silversmith polishes a silver goblet.', ['Talk to the silversmith', 248], ['Attack him with your sword', 135], ['Leave the shop and continue east', 100]));
def(214, luck([to(158)], [to(379)], 'Test your Luck: the Suit of Armor swings its axe'));
def(215, ch('The lizard-like creature offers its famous scorpion brooches.', ['Buy one', 315], ['Refuse politely and leave the house, heading north', 334]));
def(216, ch('A small boy lies groaning face down on the cobbles.', ['Stop to help', 72], ['Walk on', 317]));
def(217, fight([foe('First Moon Dog', 9, 10), foe('Second Moon Dog', 11, 9)], {mode:'seq', win:259}));
def(218, to(300));
def(219, ch('Sourbelly: "Are you one of those who have been at the spice sales in Pepper Street?"', ['Answer "Yes"', 150], ['Answer "No"', 393]));
def(220, fn('silver220'), to(100));
def(221, fn('loseGold'), lk(-2, 'the Dwarfs\' net'), to(396));
def(222, ch('Public Gardens: entry 1 Gold Piece.', ['Go into the gardens', [{t:'pay', n:1}, to(370)], 'gold>=1'], ['Keep on walking', 133]));
def(223, roll('1d6', 'Roll one die for the pill you chose', [2, 6, [gold(20), to(165)]], [1, 1, [end('dead', 'The poisoned pill.')]]));
def(224, ch('The old Dwarf at last asks what you want.', ['Ask if he has any skeleton keys for sale', 66], ['Ask if he knows where Nicodemus lives', 236]));
def(225, fight([foe('First Vagabond', 7, 5), foe('Second Vagabond', 6, 7), foe('Third Vagabond', 5, 6)], {mode:'seq', win:397}));
def(226, fight([foe('First Pirate', 6, 6), foe('Second Pirate', 5, 4), foe('Third Pirate', 7, 4)], {mode:'seq', win:111, flee:{to:78, label:'Back out through the door and flee the ship north up Harbour Street'}}));
def(227, ch('A pair of old boots on a rubbish pile.', ['Try them on', 362], ['Keep walking east', 103]));
def(228, ch('A marble hallway with two iron shields.', ['Take the shield with the tower crest', 125], ['Take the shield with the unicorn crest', 374], ['Climb the spiral staircase', 21]));
def(229, luck([to(23)], [to(343)], 'Test your Luck: the egg of gas'));
def(230, lk(1, 'the key in the wall'), fight([foe('First City Guard', 6, 6), foe('Second City Guard', 7, 5)], {mode:'seq', win:54}));
def(231, ch('On the landing.', ['Enter the black door', 96], ['Walk back to the stairs and climb up to the next floor', 197]));
def(232, flag('door232', 1), ch('A steaming tub of hot water.', ['Hide behind the door to see who comes to bathe', 12], ['Close the door', 383]));
def(233, st(1, 'the sparkling water'), to(247));
def(234, to(96));
def(235, to(65));
def(236, ch('"I know Nicodemus, but what do you want of him?"', ['You are on a mission from Silverton and need his help', 57], ['You want to kill Nicodemus', 218]));
def(237, item(I.lotus), to(133));
def(238, ch('An alley to a door painted with six skulls.', ['Walk down the alley and open the door', 27], ['Continue east', 139]));
def(239, ch('The thatcher has carried you out of the city. Do you have every item needed to slay the Night Prince, and the tattoo?', ['Yes: all the items and the tattoo', 201, 'allItems'], ['No', 299, '!allItems']));
def(240, ch('He buys your gems.', ['Ask the price of his rings', 36], ['Leave the shop and head west', 196]));
def(241, fn('candles241'));
def(242, st(-1, 'the sour apple'), to(307));
def(243, st(-5, 'the lightning burn'), to(304));
def(244, ch('The Night Prince is paralyzed for a moment. What compound will you rub into his eyes?', ['Hag\'s hair and black pearls', 9, 'f:mix:hp'], ['Black pearls and lotus flower', 129, 'f:mix:pl'], ['Lotus flower and Hag\'s hair', 337, 'f:mix:lh']));
def(245, ch('A room that smells of Cave Trolls; a murmuring voice beyond a high archway.', ['Walk through the archway', 178], ['Leave the house and continue north', 282]));
def(246, ch('The old man with a wart offers his healing potion for 2 Gold Pieces.', ['Pay for a drink', [{t:'pay', n:2}, to(98)], 'gold>=2'], ['Keep going east', 363]));
def(247, luck([to(384)], [to(134)], 'Test your Luck: the cudgel'));
def(248, ch('Ben Borryman will make a silver arrow for 10 Gold Pieces or two magic items.', ['Pay him 10 Gold Pieces', [{t:'pay', n:10}, to(85)], 'gold>=10'], ['Pay him with two magic items', [fn('payMagic2'), to(85)], 'magic2'], ['You cannot afford his price', 42, ['gold<10', '!magic2']]));
def(249, fight(foe('Serpent Queen', 9, 7), {win:295}));
def(250, ch('The Man-Orc stands behind the counter.', ['Inquire about the herbs', 183], ['Ask if he knows of Nicodemus', 342], ['Attack the Man-Orc', 5]));
def(251, luck([to(269)], [to(330)], 'Test your Luck: the crossbow bolt'));
def(252, luck([to(275)], [to(155)], 'Test your Luck as you dive aside'));
def(253, fight(foe('Snakes', 5, 5), {foeDmg:4, win:75}));
def(254, to(310));
def(255, to(227));
def(256, ch('The quayside ends at a great iron anchor.', ['Stop to talk with the women', 320], ['Walk straight back to the junction', 369]));
def(257, hasq('Are you wearing the Ring of the Golden Eye?', 'Ring of the Golden Eye', 385, 70));
def(258, hasq('Lightning shoots from the fat man\'s fingers. Are you wearing an ivory skull around your neck?', 'Ivory Skull', 318, 47));
def(259, ch('The tower door is locked.', ['Use your skeleton key', 228, 'has:' + I.key], ['Pull on the cord hanging by the door', 4, '!has:' + I.key], ['Charge the door open with your shoulder', 365, '!has:' + I.key]));
def(260, to(222));
def(261, to(74));
def(262, to(375));
def(263, hasq('The room is completely black. Do you have a golden owl?', 'Golden Owl', 153, 281));
def(264, ch('"Somebody has stolen all my food. Will you give me some of yours?"', ['Give the Ogre 2 Provisions', [{t:'prov', n:-2}, to(121)], 'prov>=2'], ['Refuse', 357]));
def(265, hasq('A Hag rushes at you uttering sorcery. Do you have a Potion of Mind Control?', 'Potion of Mind Control', 82, 390));
def(266, iff('rul:elf:b', [fn('loseRand', {n:2})], [lose(2, {q:'Choose the two items you lose'})]), to(91));
def(267, {t:'pay', n:10}, to(74));
def(268, ch('The Serpent Queen accuses you of trickery.', ['Run to the front door', 32], ['Draw your sword and attack her', 249]));
def(269, to(30));
def(270, fight(foe('Troll', 8, 8), {win:26}));
def(271, flag('door271', 1), ch('Three pirates asleep; one wears a small leather pouch.', ['Creep up and try to cut it loose', 162], ['Close the door again', 284]));
def(272, ch('The tunnel ends at an iron grill.', ['Try to remove the grill', 377], ['Walk back to the entrance hole', 174]));
def(273, flag('scorp273', 1), item('Golden Scorpion Brooch'), lk(2, 'the golden scorpion brooch'), ch('What next?', ['Pick up the silver scorpion', 13, '!has:Scorpion Brooch'], ['Climb the stairs', 80], ['Leave the house and head north', 334]));
def(274, gold(5), to(222));
def(275, to(171));
def(276, ch('How much will you offer the guards?', ['Five Gold Pieces', 109, 'gold>=5'], ['Ten Gold Pieces', 267, 'gold>=10'], ['Fifteen Gold Pieces', 41, 'gold>=15'], ['You have less than 5 Gold Pieces (the book gives no choice for this): the guards take you away', 151, 'gold<5']));
def(277, to(207));
def(278, ch('Three upturned silver goblets, A, B and C.', ['Pick up goblet A', 175, '!f:gobA'], ['Pick up goblet B', 209, '!f:gobB'], ['Pick up goblet C', 43, '!f:gobC'], ['Walk through the archway', 107], ['Climb the stairs', 60]));
def(279, {t:'pay', n:10}, flag('tattoo', 1), to(307));
def(280, ch('Ben Borryman, Silversmith.', ['Enter the shop', 213], ['Keep going east', 100]));
def(281, ch('The room is pitch black.', ['Grope your way into the room', 391], ['Walk back to the staircase and climb to the next floor', 65]));
def(282, ch('A small boy sits by a large wooden barrel.', ['Talk to the boy', 119], ['Keep walking north', 247]));
def(283, to(217));
def(284, ch('In the corridor.', ['Open the other door', 232, '!f:door232'], ['Leave the ship and walk north up Harbour Street', 78]));
def(285, fn('take285'));
def(286, to(163));
def(287, ch('Hot food at the stalls: 1 Gold Piece for 2 Stamina.', ['Eat some hot food', [{t:'pay', n:1}, st(2, 'hot food')], 'gold>=1'], ['No thank you', []]), ch('A man in purple velvet plays a lyre.', ['Stop and listen', 3], ['Walk past him', 398]));
def(288, end('dead', 'Poison gas from the headboard. You will serve as a Spirit Stalker.'));
def(289, ch('"I know nothing about him."', ['Fight the Man-Orc', 5], ['Leave the shop and head north', 93]));
def(290, hasq('The Trolls ask to see your pass. Do you have a merchant\'s pass?', I.pass, 219, 335));
def(291, luck([to(74)], [st(-2, 'the pike'), to(10)], 'Test your Luck: the guard thrusts his pike'));
def(292, hasq('A Vampire comes to embrace you. Do you have some garlic?', 'Clove of Garlic', 254, 210));
def(293, fn('pipe293'));
def(294, ch('A pirate on the gangplank tells you to get off the ship.', ['Walk back down and north up Harbour Street', 78], ['Draw your sword and deal with him', 386]));
def(295, gold(12), lk(1, 'the Serpent Queen\'s gold'), to(333));
def(296, fight([foe('First Thief', 7, 7), foe('Second Thief', 8, 6)], {mode:'seq', win:147}));
def(297, to(207));
def(298, st(-4, 'the poison'), to(75));
def(299, end('out', 'You walk back to Silverton to report that you have failed in your mission.'));
def(300, ch('"Arrows from six bows are pointed at you. Leave 10 Gold Pieces in the street and keep walking."', ['Obey: leave 10 Gold Pieces', [{t:'pay', n:10}, lk(-2, 'giving in to the robbers'), to(347)], 'gold>=10'], ['Keep walking without leaving the gold', 137]));
def(301, ch('A battle-axe in the armor\'s iron glove.', ['Take the battle-axe', 214], ['Push the suit of armor over to make sure it is not a trap', 185]));
def(302, ch('He offers 9 Gold Pieces for the two gems.', ['Accept the offer', [drop('Gems'), gold(9), to(240)]], ['Haggle for a better deal', 345]));
def(303, item(I.hair), to(104));
def(304, to(148));
def(305, st(-2, 'the Spirit Stalker\'s touch'), ch('If you are still alive:', ['Fire your silver arrow at him', 189, 'has:' + I.arrow], ['Fire your Ring of Ice at him', 382, 'has:' + I.ice], ['You have neither', [end('dead', 'Without them you cannot stop the Spirit Stalker.')], ['!has:' + I.arrow, '!has:' + I.ice]]));
def(306, gold(2), item(I.pass), to(74));
def(307, ch('Two Troll guards of Lord Azzur, and a tree reaching almost to the top of the wall.', ['Risk walking past the Trolls', 290], ['Climb the tree to get over the wall', 11]));
def(308, to(180));
def(309, fight(foe('Wolf', 5, 5), {win:97}));
def(310, ch('The third floor.', ['Open the door at the end of the landing', 263], ['Climb to the next floor', 65]));
def(311, fight(foe('City Guard', 8, 7), {win:[note('Now the other two as a pair: both attack you each round. You strike at one; against the other your roll only defends.'), fight([foe('City Guard', 6, 6), foe('City Guard', 7, 5)], {mode:'all', win:74})]}));
def(312, item('Golden Owl'), to(217));
def(313, to(304));
def(314, ch('A tiny man freed from a jar offers to repay you.', ['Ask where Zanbar Bone is', 234], ['Ask him to heal your wounds', 94]));
def(315, ch('Fortune or good health: each brooch costs 6 Gold Pieces, and you may buy only one.', ['Fortune (the golden scorpion)', [{t:'pay', n:6}, to(8)], 'gold>=6'], ['Good health (the silver scorpion)', [{t:'pay', n:6}, to(132)], 'gold>=6'], ['You cannot afford one: leave the house and head north', 334, 'gold<6']));
def(316, to(279));
def(317, ch('A candle-maker\'s shop.', ['Enter the shop', 241], ['Continue east', 280]));
def(318, to(304));
def(319, flag('door319', 1), ch('A cold stone room with a decorated sarcophagus.', ['Open the sarcophagus', 352], ['Walk outside again', 231]));
def(320, to(216));
def(321, ch('A dim sewer tunnel.', ['Walk north', 356], ['Walk south', 118]));
def(322, gold(11), to(93));
def(323, fight(foe('Blacksmith', 9, 9), {foeDmg:3, win:395}));
def(324, ch('Two gems, 15 Gold Pieces and a white silk glove.', ['Try on the glove', [item('Gems'), gold(15), to(89)]], ['Leave the house with the gems and gold and continue north', [item('Gems'), gold(15), to(282)]]));
def(325, st(5, 'the chemist\'s cream'), to(348));
def(326, fight([foe('First Wild Dog', 4, 4), foe('Second Wild Dog', 4, 3)], {mode:'all', win:184, flee:{to:180, label:'Run back up the alleyway and west into Harbour Street'}}));
def(327, ch('A little girl beckons you into a house.', ['Enter the house', 126], ['Continue walking north', 164]));
def(328, fn('giveSilver'), gold(2), to(333));
def(329, flag('nicodemus', 1), ch('Nicodemus tells you how to defeat Zanbar Bone, and draws you a map.', ['Walk west down Harbour Street', 91], ['Turn east down Candle Street', 238]));
def(330, st(-3, 'the crossbow bolt'), to(30));
def(331, fight(foe('Madman', 5, 5), {win:86}));
def(332, lk(1, 'the beggar\'s blessing'), to(124));
def(333, to(76));
def(334, hasq('Two town guards demand your papers. Do you have a merchant\'s pass?', I.pass, 255, 99));
def(335, ch('Sourbelly arrests you: pay all your gold and be thrown out, or a year in a cell.', ['Pay the fine and be thrown out of the city', 367], ['Resist arrest', 73]));
def(336, ch('A jeweller with a battle-axe behind him asks whether you are buying or selling.', ['Ask the price of the rings', 36], ['Offer to sell him gems', 302, 'has:Gems'], ['Attack him with your sword', 170]));
def(337, to(400));
def(338, lk(-3, 'the Potion of Misfortune'), to(105));
def(339, ch('The servant shows you to a room for the night and takes your backpack to the bed.', ['Lock the door and go to bed', 288], ['Explore the tower after a few minutes', 77]));
def(340, lk(1, 'opening the chest'), gold(25), item('Magic Shield'), ch('What next?', ['Climb the stairs', 60], ['Leave the house and head north', 304]));
def(341, {t:'pay', n:5, upTo:true}, to(222));
def(342, ch('He will tell you all he knows, for a price.', ['Pay for his information', [{t:'pay', n:1}, to(289)], 'gold>=1'], ['Leave the shop and continue north', 93]));
def(343, st(-3, 'the gas'), fn('loseSilver'), to(100));
def(344, ch('"Make way for Lord Azzur!"', ['Step out of the path of the carriage', 58], ['Stay where you are', 252]));
def(345, ch('"This is not a bazaar!"', ['Calm him down and accept his offer', [drop('Gems'), gold(9), to(240)]], ['Walk out of the shop and head west', 196], ['Attack him with your sword', 170]));
def(346, end('dead', 'The drop is too great. You break your neck.'));
def(347, to(112));
def(348, ch('Small cloaked people carry sacks across an iron bridge overhead.', ['Call out to them', 251], ['Walk under the bridge and continue east', 30]));
def(349, fight(foe('Fire Imp', 9, 4), {win:258, flee:{to:192, label:'Jump out of the window to the street below'}}));
def(350, ch('You cannot think of a good plan.', ['Run to the front door', 32], ['Draw your sword and attack the Serpent Queen', 249]));
def(351, fight([foe('First City Guard', 6, 6), foe('Second City Guard', 7, 5)], {mode:'seq', win:54}));
def(352, ch('A Mummy climbs out of the sarcophagus.', ['Fight the Mummy', 193], ['Throw your Lantern at it', [drop(I.lantern), to(106)], 'has:' + I.lantern]));
def(353, ch('The door is locked.', ['Use your iron key', 181, 'has:Iron Key'], ['Try to force the door open', 389, '!has:Iron Key'], ['Return to the street and head north', 304, '!has:Iron Key']));
def(354, fn('pawn354'));
def(355, to(74));
def(356, flag('swN', 1), fight([foe('First Rat', 4, 4), foe('Second Rat', 5, 4), foe('Third Rat', 5, 5)], {mode:'seq', win:28}));
def(357, fight(foe('Ogre', 8, 9), {win:71, flee:{to:282, after:3, label:'Run out of the house and head north'}}));
def(358, ch('Guards run out of the towers on the city wall.', ['Jump to freedom', 346], ['Fix your Climbing Rope and climb down', 108, 'has:' + I.rope], ['Face the oncoming guards', 56]));
def(359, gold(8), item('Potion of Mind Control', 'Silver Flute', 'Chalk', 'Eye-patch'), st(2, 'the bananas'), to(91));
def(360, ch('Wraggins runs out of the shop.', ['Stay and search the shop', 123], ['Hurry out and continue west along Key Street', 300]));
def(361, fight([foe('First Zombie', 6, 6), foe('Second Zombie', 6, 7)], {mode:'seq', win:297}));
def(362, sk(1, 'the elven boots'), item('Elven Boots'), to(103));
def(363, ch('A large manhole cover in the street.', ['Lift it', 48], ['Keep walking east', 205]));
def(364, {t:'pay', n:2, upTo:true}, to(329));
def(365, sk(-1, 'your injured shoulder'), ch('The servant: "Could you not have pulled the bell cord?"', ['Apologize: you are a lost traveler', 339], ['Attack him with your sword', 35]));
def(366, st(-2, 'the awful smoke'), ch('The coughing subsides.', ['Go back to the herbalist to complain', 101], ['Walk north again', 93]));
def(367, fn('keepOne'), ch('Thrown out of the North Gate. Do you have every item needed to slay the Night Prince, and the tattoo?', ['Yes: all the items and the tattoo', 201, 'allItems'], ['No', 299, '!allItems']));
def(368, to(117));
def(369, to(216));
def(370, ch('Lotus flowers in a bowl: "Do Not Pick the Flowers".', ['Risk picking one of the flowers', 14], ['Leave the gardens and continue north', 133]));
def(371, ch('A jar of Healing Mixture in the back room.', ['Apply some to your wounds', 83], ['Continue searching the shop', 322]));
def(372, ch('A white brick house with a serpent\'s head carved on its oak door.', ['Enter the white house', 131], ['Keep walking north', 333]));
def(373, st(-4, 'the scorpion\'s poison'), sk(-1, 'the scorpion\'s poison'), ch('If you are still alive:', ['Lift goblet B', 209, '!f:gobB'], ['Lift goblet C', 43, '!f:gobC'], ['Walk through the archway', 107], ['Climb the stairs', 60]));
def(374, sk(1, 'the good knight\'s shield'), item('Unicorn Shield'), to(21));
def(375, ch('A high stone wall with steps; grunts, growls and cheering beyond.', ['Climb over the wall', 40], ['Walk back to the junction and head west down Harbour Street', 91]));
def(376, item('Winged Helmet'), lk(1, 'the winged helmet'), to(161));
def(377, ch('A dark recess above the grill.', ['Put your hand into the dark hole', 92], ['Walk back to the entrance hole', 174]));
def(378, fn('catch378'));
def(379, st(-2, 'the axe'), ch('Escape the Suit of Armor.', ['Open the door in front of you', 122], ['Run back to the staircase and climb up', 207]));
def(380, st(4, 'the herbal soup'), to(375));
def(381, ch('"You may enter at your own peril, or buy my advice for 3 Gold Pieces."', ['Head straight into the city', 74], ['Buy the guard\'s advice', [{t:'pay', n:3}, to(261)], 'gold>=3']));
def(382, ch('The ice slows him down; your Ring of Ice is now useless.', ['Fire your silver arrow at him', 189, 'has:' + I.arrow], ['Reflect his stare in your mirror', 305, 'has:' + I.mirror], ['You have neither', [end('dead', 'Without them you cannot stop the Spirit Stalker.')], ['!has:' + I.arrow, '!has:' + I.mirror]]));
def(383, ch('In the corridor.', ['Open the other door', 271, '!f:door271'], ['Leave the ship and walk north up Harbour Street', 78]));
def(384, ch('The Dwarfs run off down the alley.', ['Chase them down the alley', 221], ['Set off west again', 396]));
def(385, fight([foe('First Skeleton', 6, 7), foe('Second Skeleton', 8, 6), foe('Third Skeleton', 7, 7)], {mode:'seq', win:203}));
def(386, fight(foe('Pirate', 7, 5), {win:20}));
def(387, item('Copper Scorpion Brooch'), sk(-1, 'the brooch that slows you'), to(334));
def(388, to(100));
def(389, skill([to(159)], [to(304)], 'Roll two dice against your Skill: force the door'));
def(390, luck([to(144)], [to(59)], 'Test your Luck as you swing at the illusions'));
def(391, luck([to(235)], [to(142)], 'Test your Luck: the trip-wire and the crossbow'));
def(392, fight(foe('Lizardine', 8, 8), {win:186, preRoll:'liz392', clear:['_burn'], note:'Before each round a die for its fiery breath: 1, 2 or 3 burns you for 1 Stamina. You may use your Luck against the fire.', flee:{to:334, label:'Run back down the stairs and out of the house, heading north'}}));
def(393, ch('"Allow us to escort you to the city gates."', ['Let them throw you out of the city', 156], ['Attack the Trolls', 73]));
def(394, ch('Madame Star: a glimpse of the future for 2 Gold Pieces.', ['Pay to hear her predictions', [{t:'pay', n:2}, to(368)], 'gold>=2'], ['Leave the tent and head north', 117]));
def(395, lk(-2, 'killing a good man'), to(115));
def(396, ch('A flower shop.', ['Enter the shop', 145], ['Keep walking west', 24]));
def(397, gold(1), to(372));
def(398, ch('A bare-chested man wants a volunteer to play catch with a cannon-ball: the loser pays 5 Gold Pieces.', ['Take him on', 378], ['Walk on', 52]));
def(399, ch('A rope ladder hangs from the stern, and a gangplank.', ['Walk straight up the gangplank', 294], ['Climb the rope ladder', 87]));
def(400, end('win', 'Silverton gives you a hero\'s welcome, and Owen Carralif presents you with a gold orb.'));
/* items that count as silver, for the Serpent Queen and for the Healer's gas */
const SILVER = /^silver |^scorpion brooch$|^insect bracelet$/i;
const DART1 = 149;
const inv = c => c.inv || [];
const silverOf = c => inv(c).filter(x => SILVER.test(String(x)) || (String(x)==='Ivory Skull' && (c.sf.rul||{}).skull !== 'b'));
const RINGS = [[I.inv, 10], [I.fire, 8], [I.ice, 7]];
const STALL = [[I.knife, 4], [I.rope, 2], [I.hook, 2], [I.spike, 1], [I.lantern, 3]];
const PAWN = [[/^silver goblet/i, 'a silver goblet', 8], [/^skeleton key/i, 'the skeleton key', 15], [/scorpion brooch/i, 'a scorpion brooch', 10], [/^ring of/i, 'a magic ring', 12], [/^silver bracelet|^insect bracelet/i, 'a silver bracelet', 5], [/helmet/i, 'a helmet', 7], [/^silver flute/i, 'the silver flute', 5], [/^eye-patch/i, 'the eye-patch', 1], [/knucklebones/i, 'the knucklebones', 1], [/^mirror/i, 'the mirror', 1]];
const MAGIC = [I.inv, I.fire, I.ice, 'Scorpion Brooch', 'Golden Scorpion Brooch', 'Potion of Mind Control', 'Golden Owl', 'Elven Boots', 'Winged Helmet', 'Unicorn Shield', 'Magic Shield'];
const gp = n => n + ' Gold Piece' + (n===1 ? '' : 's');
const fnx = {
  liz392(c, st, f, r, h){ const F = h.F(c); if(!r) return {label:'Before the round, a die for the Lizardine\'s fiery breath: 1, 2 or 3 burns you', n:1};
    F._burn = false; if(r[0] <= 3){ h.chg(c, 'st', -1, {why:'the Lizardine\'s fiery breath'}); F._burn = true; if(+c.st <= 0) return 'dead'; } else h.say(c, r[0] + ': you dodge the blast.'); return null; },
  take285(c, s, h){ const F = h.F(c), o = [];
    if(!F.t285g) o.push(['Take the 7 Gold Pieces', [flag('t285g', 1), gold(7), fn('take285')]]);
    if(!F.t285k) o.push(['Take the set of keys', [flag('t285k', 1), item('Set of Keys'), fn('take285')]]);
    if(!F.t285b) o.push(['Take the piece of stale bread', [flag('t285b', 1), item('Stale Bread'), fn('take285')]]);
    return [ch('The guards\' possessions: 7 Gold Pieces, a set of keys and a piece of stale bread. Keep what you wish.', ...o, ['Set off north again', [to(227)]])]; },
  take208(c, s, h){ const F = h.F(c), o = [];
    if(!F.t208g) o.push(['Take the 2 Gold Pieces', [flag('t208g', 1), gold(2), fn('take208')]]);
    if(!F.t208c) o.push(['Take the clove of garlic', [flag('t208c', 1), item('Clove of Garlic'), fn('take208')]]);
    if(!F.t208k) o.push(['Take the old knucklebones', [flag('t208k', 1), item('Old Knucklebones'), fn('take208')]]);
    return [ch('The Goblin\'s pockets: 2 Gold Pieces, a clove of garlic and some old knucklebones. Take what you wish.', ...o, ['Head east again along Clog Street', [to(317)]])]; },
  loseRand(c, s, h){ const out = []; for(let i = 0; i < (s.n||1); i++){ const v = inv(c); if(!v.length) break; const x = v[h.rnd(v.length) - 1]; h.dropItem(c, x); out.push(x); } if(!out.length) h.say(c, 'You had no items to lose.'); return []; },
  loseShield(c, s, h){ const held = ['Unicorn Shield', 'Magic Shield'].find(n => h.has(c, n)); if(held) h.dropItem(c, held); if(held || h.rul(c, 'shield') === 'a') h.chg(c, 'sk', -1, {why: s.why}); else h.say(c, 'You carry no shield, so you lose nothing.'); return []; },
  rings36(c, s, h){ return [ch('The rings: Invisibility ' + gp(10) + ', Fire ' + gp(8) + ', Ice ' + gp(7) + '. You may buy one. You have ' + gp(+c.gold||0) + '.', ...RINGS.map(([n, p]) => ['Buy the ' + n + ' (' + gp(p) + ')', [{t:'pay', n:p}, item(n), to(196)], 'gold>=' + p]), ['Buy none and leave, heading west', [to(196)]])]; },
  allProv(c, s, h){ const p = +c.prov||0; c.prov = 0; h.say(c, p ? 'He takes all ' + p + ' of your Provisions.' : 'You have no Provisions left for him.'); return []; },
  stall52(c, s, h){ const can = STALL.filter(([n]) => !h.has(c, n)); return [ch('The slate of wares. You have ' + gp(+c.gold||0) + '.', ...can.map(([n, p]) => ['Buy the ' + n + ' (' + gp(p) + ')', [{t:'pay', n:p}, item(n), fn('stall52')], 'gold>=' + p]), ['I have bought all I want: walk north', [to(200)]])]; },
  till114(c, s, h){ const F = h.F(c); const o = [];
    if(!F.till13) o.push(['Take the 13 Gold Pieces', [flag('till13', 1), gold(13), fn('till114')]]);
    for(const [n] of RINGS) if(!F['till:' + n]) o.push(['Take the ' + n, [flag('till:' + n, 1), item(n), fn('till114')]]);
    return [ch('Three bejeweled rings under the counter and 13 Gold Pieces in a drawer. Take what you will.', ...o, ['Leave the shop and continue west', [to(196)]])]; },
  arrows137(c, s, h){ return [roll('1d6', 'Roll one die: the number of arrows that hit you', ...[1,2,3,4,5,6].map(k => [k, k, [flag('arrows', k), st3(k)]])), lk(-2, 'the ambush'), to(327)]; },
  arrows126(c, s, h){ const n = +h.F(c).arrows || 0; const r = []; if(n) r.push(st(2 * n, 'the old man pulls ' + (n===1 ? 'the arrow' : 'all ' + n + ' arrows') + ' free')); else r.push(note('No arrow wounds for him to heal.')); delete h.F(c).arrows; r.push(item('Ordinary sword (the healer kept your broadsword)'), sk(-1, 'trading Owen Carralif\'s broadsword for an ordinary sword')); return r; },
  darts128(c, s, h){ return [luck([luck([to(340)], [to(DART1)], 'Test your Luck for the second dart')], [luck([to(DART1)], [to(19)], 'Test your Luck for the second dart')], 'Test your Luck for the first dart')]; },
  pickpocket148(c, s, h){ 
    return [ch('The old woman picks your pocket: 1 Gold Piece or any one item. Which does she get?', ['1 Gold Piece', [{t:'pay', n:1}], 'gold>=1'], ['One item', [lose(1, {q:'Choose the item she takes'})], 'items'], ['You have nothing for her to take', [], ['gold<1', '!items']])]; },
  compound201(c, s, h){ return [ch('Only two of the three ingredients. Which two will you grind together?', ['Hag\'s hair and black pearls', [flag('mix:hp', 1)]], ['Hag\'s hair and the lotus flower', [flag('mix:lh', 1)]], ['Black pearls and the lotus flower', [flag('mix:pl', 1)]])]; },
  wander201(c, s, h){ const W = [['Orc', 5, 4], ['Giant Snake', 6, 6], ['Wolf', 5, 5], ['Pygmy', 4, 4], ['Ape Man', 7, 6], ['Cave Troll', 8, 7]];
    return [roll('1d6', 'Roll one die for the wandering monster', ...W.map(([n, s, t], i) => [i+1, i+1, [flag('fought:' + (i===4 ? 'ape' : 'other'), 1), fight(foe(n, s, t), {win:138})]]))]; },
  dice206(c, s, h){ const F = h.F(c), n = +F.d206 || 0; if(n >= 4) return [note('The Dwarfs get bored and leave the tavern.'), to(296)];
    const o = [['Leave the tavern and head north', [to(296)]]];
    if(+c.gold >= 2) o.unshift(['Play ' + (n ? 'again (game ' + (n+1) + ' of 4)' : 'a game') + ': stake 2 Gold Pieces', [flag('d206', n + 1), dice('2d6', 'dw1', 'Roll two dice for the first Dwarf'), dice('2d6', 'dw2', 'Roll two dice for the second Dwarf'), dice('2d6', 'dw3', 'Roll two dice for the third Dwarf'), dice('2d6', 'dwme', 'Roll two dice for yourself'), fn('dice206b')]]);
    return [ch('The Dwarfs\' dice game. You may play up to four times.', ...o)]; },
  dice206b(c, s, h){ const F = h.F(c), d = [+F.dw1, +F.dw2, +F.dw3], me = +F.dwme;
    if(d.every(x => me > x)){ h.say(c, me + ' beats ' + d.join(', ') + '. You win.'); return [gold(6), fn('dice206')]; }
    if(d.some(x => me < x)){ h.say(c, me + ' is lower than ' + Math.max(...d) + '. You lose your stake.'); return [{t:'pay', n:2}, fn('dice206')]; }
    h.say(c, me + ' only ties the highest Dwarf. Nobody wins this game.'); return [fn('dice206')]; },
  silver220(c, s, h){ const F = h.F(c), L = [['Silver Goblet', 'g1'], ['Silver Goblet', 'g2'], ['Silver Chalice', 'ch'], ['Silver Spoon', 'sp']].filter(([n, k]) => !F['c220' + k]);
    return [ch('The glass cupboard is open: take any of the items you wish.', ...L.map(([n, k]) => ['Take a ' + n.toLowerCase(), [flag('c220' + k, 1), item(n), fn('silver220')]]), ['That is all: walk outside and continue east', []])]; },
  candles241(c, s, h){ return [ch('Colored candles: 1 Gold Piece each. You have ' + gp(+c.gold||0) + '.', ['Buy a candle', [{t:'pay', n:1}, item('Colored Candle'), fn('candles241')], 'gold>=1'], ['See one of his magic candles in the back room', [to(63)]], ['Leave the shop and head east', [to(280)]])]; },
  payMagic2(c, s, h){ return [{t:'lose', n:2, q:'Choose the two magic items you give Ben Borryman', only: inv(c).filter(x => MAGIC.includes(String(x)))}]; },
  loseGold(c, s, h){ const g = +c.gold||0; c.gold = 0; h.say(c, g ? 'All ' + g + ' of your Gold Pieces are gone.' : 'You had no gold to lose.'); return []; },
  keepOne(c, s, h){ const g = +c.gold||0; if(g > 1){ c.gold = 1; h.say(c, 'The Trolls take ' + gp(g - 1) + '; you palm the last one.'); } else h.say(c, g ? 'You palm your only Gold Piece.' : 'You have no gold for them.'); return []; },
  pipe293(c, s, h){ const m = inv(c).filter(x => (MAGIC.includes(String(x)) || /armor|shield|helmet|chainmail/i.test(String(x))) && String(x) !== 'Cursed Tower Shield');
    return [ch('Mrs Pipe\'s golden flower: ten petals that turn into Gold Pieces once dipped in dog\'s blood. She wants any magic item, piece of armor, or two portions of Provisions.', ['Trade a magic item or piece of armor', [{t:'lose', n:1, q:'Choose what you give Mrs Pipe', only:m}, item('Golden Flower'), to(24)], () => m.length > 0], ['Trade two portions of Provisions', [{t:'prov', n:-2}, item('Golden Flower'), to(24)], 'prov>=2'], ['Do not trade: leave and head west', [to(24)]])]; },
  giveSilver(c, s, h){ const v = silverOf(c); if(v.length === 1){ h.dropItem(c, v[0]); h.say(c, 'You hand her the ' + v[0] + '.'); return []; } return [{t:'lose', n:1, q:'Choose the silver item you give the Serpent Queen', only:v}]; },
  loseSilver(c, s, h){ const v = silverOf(c); for(const x of v) h.dropItem(c, x); h.say(c, v.length ? 'Gone: ' + v.join(', ') + '.' : 'You had nothing silver to lose.'); return []; },
  pawn354(c, s, h){ const o = [];
    for(const [re, what, p] of PAWN){ const x = inv(c).find(y => re.test(String(y)) && !(/helmet/i.test(String(y)) && false)); if(x) o.push(['Sell ' + what + ' (' + x + ') for ' + gp(p), [drop(x), gold(p), fn('pawn354')]]); }
    return [ch('The pawnbroker\'s prices. You have ' + gp(+c.gold||0) + '; the tattoo costs 10.', ...o, ['Done: you can now afford the tattoo', [to(316)], 'gold>=10'], ['Done: you still cannot afford it, so walk back up the lane into Mill Street', [to(307)], 'gold<10'])]; },
  catch378(c, s, h){ return [dice('1d6', 'c378', 'Roll one die for yourself'), fn('catch378b', {me:1})]; },
  catch378b(c, s, h){ const v = +h.F(c).c378, me = s.me;
    if(v === 1){ if(me){ h.say(c, 'A 1: you drop the cannon-ball.'); return [{t:'pay', n:5, upTo:true}, to(52)]; } h.say(c, 'A 1: he drops the cannon-ball.'); return [gold(5), to(52)]; }
    return [dice('1d6', 'c378', me ? 'Roll one die for the bare-chested man' : 'Roll one die for yourself'), fn('catch378b', {me: me ? 0 : 1})]; }
};
function st3(k){ return st(-3 * k, k === 1 ? 'one arrow' : k + ' arrows'); }
const RULINGS = [
  {k:'skull', q:'The ivory skull on a silver chain (section 198) as a silver gift for the Serpent Queen', a:'It counts as a silver item', b:'It does not count', why:'Section 198 says the ivory skull hangs on a silver chain; the Serpent Queen asks for a silver item.'},
  {k:'elf', q:'Which items you lose when the book does not say (sections 63 and 266)', a:'You choose them', b:'Picked at random', why:'Section 63 says the Elf takes two items while you are in a trance, and section 266 says you lose two items in the crowd, but neither says which; in Fighting Fantasy you usually cross items off yourself.'},
  {k:'shield', q:'"Your shield" when you have not found one (sections 11 and 73)', a:'As written: you lose the 1 Skill point anyway', b:'Only a shield you found counts: with none, you lose nothing', why:'The book says you leave or throw your shield and lose 1 Skill, but you start with no shield; you can only find the Magic Shield or the Unicorn Shield. If you have one, you lose it and the Skill point either way.'},
];
const book = {id:'ff:5', sys:'ff', title:'City of Thieves', series:'Fighting Fantasy', start:'start', S, fn:fnx, rulings:RULINGS,
  gold0:30, prov0:10, weapon:'Broadsword', kit:['Leather Armor', 'Backpack'], potDoses:1, eatAny:4,
  kitText:'You start with Owen Carralif\'s broadsword, leather armor, a backpack with Provisions for ten meals, Owen\'s 30 Gold Pieces, and one measure of a potion of your choice. You may eat at any time except in a battle.',
  startLine:'Owen Carralif has given you his broadsword and his gold. You set off for Port Blacksand to find Nicodemus.',
  use:{'Healing Herbs':{fight:false, x:'You place the healing herbs on your wounds', fn(c){ c.g.q.unshift({t:'stD', d:'1d6', heal:true, why:'the healing herbs', q:'Roll one die: the strength of the herbs, in Stamina restored'}); }}},
  test(c, t){
    if(t === 'silver') return silverOf(c).length > 0;
    if(t === 'brooch') return inv(c).some(x => /scorpion brooch/i.test(String(x)));
    if(t === 'magicGift') return inv(c).some(x => GIFT.includes(String(x)));
    if(t === 'magic2') return inv(c).filter(x => MAGIC.includes(String(x))).length >= 2;
    if(t === 'allItems') return [I.arrow, I.pearls, I.hair, I.lotus].every(x => inv(c).includes(x)) && !!(c.sf||{}).tattoo;
  },
  fightActs(c, st, f){ const F = (c.sf = c.sf || {}); if(st.preRoll!=='liz392' || !F._burn) return [];
    return [{label:'Test your Luck against the burn (Lucky: no damage; Unlucky: 1 more)', n:2, run(c, f, r, h){ const t = r[0] + r[1], ok = t <= +c.lk; c.lk = Math.max(0, +c.lk - 1); F._burn = false;
      if(ok) h.chg(c, 'st', 1, {why:'Lucky: the flames barely touch you'}); else { h.chg(c, 'st', -1, {why:'Unlucky: the flames burn deeper'}); if(+c.st <= 0) return 'dead'; } return null; }}]; },
  fightWon(c, st0, h){ if(inv(c).includes('Scorpion Brooch') && +c.st > 0 && +c.st < +c.stI) h.chg(c, 'st', 1, {why:'the silver scorpion brooch'}); },
  fightAdj(c, st, kind, x, v){ if(kind !== 'sk') return v; let k = v; if(inv(c).includes('Magic Shield')) k += 1; if(inv(c).includes('Winged Helmet')) k += 1; return k; },
  sectionLabel:id => String(id).replace(/[a-z]+$/, ''),
  pdfPage:(s) => s==='start' ? 12 : PG[parseInt(s, 10)] || 15,
  pdfEnd:(s) => s==='start' ? 15 : PGEND[parseInt(s, 10)] || PG[parseInt(s, 10)] || 15,
  pdfPages:[110],
  statusLines(c){ const r = [], need = [I.arrow, I.pearls, I.hair, I.lotus], have = need.filter(x => inv(c).includes(x));
    r.push(['For the Night Prince', (have.length ? have.join(', ') : 'nothing yet') + ((c.sf||{}).tattoo ? '; tattooed' : '; no tattoo yet')]);
    if(inv(c).includes('Scorpion Brooch')) r.push(['Silver scorpion brooch', '+1 Stamina after every battle']);
    return r; }
};
window.BOOKS.ff5 = book;
})();
