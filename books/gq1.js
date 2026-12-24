/* J. H. Brennan, The Castle of Darkness (GrailQuest 1, 1984). Sections 1 to 156, the forest where the adventure begins,
   and the Dreamtime (d2 to d12). Game mechanics only: no text from the book is reproduced here; read each section in your
   copy. Step types are run by gqg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const PG={"1": 13, "2": 13, "3": 14, "4": 17, "5": 18, "6": 18, "7": 25, "8": 25, "9": 30, "10": 30, "11": 30, "12": 31, "13": 31, "14": 31, "15": 32, "16": 32, "17": 32, "18": 33, "19": 33, "20": 34, "21": 35, "22": 35, "23": 36, "24": 36, "25": 36, "26": 36, "27": 37, "28": 37, "29": 37, "30": 38, "31": 38, "32": 38, "33": 38, "34": 39, "35": 39, "36": 40, "37": 40, "38": 41, "39": 41, "40": 41, "41": 41, "42": 41, "43": 42, "44": 42, "45": 43, "46": 43, "47": 43, "48": 44, "49": 44, "50": 44, "51": 44, "52": 45, "53": 46, "54": 47, "55": 47, "56": 47, "57": 47, "58": 48, "59": 48, "60": 48, "61": 48, "62": 48, "63": 50, "64": 51, "65": 51, "66": 51, "67": 52, "68": 52, "69": 53, "70": 53, "71": 53, "72": 54, "73": 54, "74": 55, "75": 55, "76": 56, "77": 56, "78": 56, "79": 57, "80": 57, "81": 57, "82": 58, "83": 59, "84": 59, "85": 59, "86": 59, "87": 59, "88": 60, "89": 61, "90": 61, "91": 61, "92": 61, "93": 61, "94": 62, "95": 62, "96": 62, "97": 62, "98": 63, "99": 63, "100": 63, "101": 64, "102": 65, "103": 65, "104": 67, "105": 67, "106": 67, "107": 67, "108": 68, "109": 68, "110": 68, "111": 68, "112": 69, "113": 69, "114": 69, "115": 70, "116": 70, "117": 70, "118": 70, "119": 70, "120": 71, "121": 72, "122": 72, "123": 73, "124": 73, "125": 73, "126": 73, "127": 74, "128": 75, "129": 75, "130": 75, "131": 76, "132": 76, "133": 76, "134": 76, "135": 77, "136": 77, "137": 77, "138": 78, "139": 78, "140": 78, "141": 79, "142": 79, "143": 79, "144": 80, "145": 80, "146": 80, "147": 80, "148": 80, "149": 81, "150": 81, "151": 81, "152": 82, "153": 82, "154": 82, "155": 82, "156": 82};
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const lp = (n, why) => ({t:'lp', n, why}), half = why => ({t:'lp', half:true, why}), full = why => ({t:'lp', full:true, why});
const gold = (n, why) => ({t:'gold', n, why});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k}), pflag = (k, v) => ({t:'pflag', k, v});
const exp = (n, why) => ({t:'exp', n, why});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const roll = (q, n, rows, o) => Object.assign({t:'roll', q, n, tbl:(rows||[]).map(r => [r[0], r[1], A(r[2])])}, o||{});
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes}, o||{}); for(const k of ['win','lose','ko','ghost']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee) f.flee = [f.flee[0], A(f.flee[1])]; return f; };
const fr = (y, n, q) => ({t:'fr', y:A(y), n:A(n), q});
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const die = x => ({t:'die', x});
const secret = (q, too, no) => ({t:'secret', q, to:String(too), no:A(no)});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const DEATH = [die()];
const FOREST = () => ch('The two paths into the forest look equally unpleasant.', ['The right-hand path', 9], ['The left-hand path', 20]);
const BACKPACK = ['coil of rope', 'climbing spikes', 'torches', 'lantern and oil', 'tinderbox', 'lunchbox', 'parchment, quill and ink', 'Dagger', 'garlic', 'mirror', 'hammer, nails and saw', 'lodestone'];

def('start', fight([{n:'Mean Jake', lp:20}], {first:'roll', fr:false, noKO:true, lossTo:10, aim:{label:'Aim at his nose (8 or more to hit, double damage)', need:8, mult:2},
  note:'The fight stops as soon as one of you has lost 10 or more LIFE POINTS.', win:2, lose:1, ko:1, exp:1}));
def(1, full('by tomorrow you are as good as new'), to(3));
def(2, full('by tomorrow you are as good as new'), to(3));
def(3, ch('The Sergeant-at-Arms wants you to come with him.', ['Go willingly', 4], ['Protest, run, kick and scream', 5]));
def(4, to(6));
def(5, to(4));
def(6, item('Excalibur Junior', 'Dragonskin jacket'), {t:'count', k:'pot', n:18},
  note('Merlin gives you Excalibur Junior (4 or more to hit, +5 damage), the dragonskin jacket (takes 4 off any damage) and three Healing Potions of six doses each.'),
  ch('Merlin asks if you can read what he has written.', ['Speak the words aloud', 7], ['Only nod', 8]));
def(7, flag('spoke7'), to(8));
def(8, {t:'count', k:'ff', n:10}, {t:'count', k:'fb', n:2}, iff(['f:spoke7', 'rul:r7=a'], [{t:'count', k:'ff', n:-1}, note('The bolt you fired for Merlin is spent: 9 Lightning Bolts left.')]), unflag('spoke7'), item(...BACKPACK), {t:'count', k:'salve', n:5}, note('Your backpack also holds salve for five applications of 3 LIFE POINTS each.'), FOREST());
def('forest', FOREST());
def(9, ch('A Wolf in the clearing.', ['Run back the way you came', 11], ['Fight the Wolf', 21], ['Offer it some bully-beef sandwich', 31]));
def(10, fight([{n:'Boar', lp:25, dmg:4, id:'boar'}], {first:'roll', win:22, ko:[note('You wake twenty minutes later and the Boar has gone.'), to(22)]}));
def(11, roll('Does the Wolf catch you?', 1, [[1, 3, DEATH], [4, 6, 10]]));
def(12, to(32));
def(13, to(32));
def(14, fn('dead14'));
def(15, to(36));
def(16, roll('The poisoned wine', 2, [[2, 6, DEATH], [7, 12, [half('the poison'), to(32)]]]));
def(17, to(22));
def(18, ch('The carts, crates and barrels.', ['Drink some cider', 12], ['Drink some wine', 16], ['Go to the double doors in the north wall', 33], ['Climb the steps to the battlements', 29]));
def(19, to(23));
def(20, ch('The black knight in the ruined abbey.', ['Fight him', 17], ['Speak to him politely', 25]));
const WOLFWAYS = () => ch('Which way now?', ['Go back and take the path to 20', 20], ['The new right-hand path', 10], ['The new left-hand path', 22]);
def(21, fight([{n:'Wolf', lp:20, dmg:3, id:'wolf'}], {you:{noArmour:true}, note:'Your dragonskin jacket is no help: he goes for your arms, legs and throat.', win:[WOLFWAYS()]}));
def(22, ch('A junction on your right joins the path from 10.', ['Keep to the main path', 19], ['Take the junction', 10, '!seen:10']));
def(23, ch('The archway tunnel to the open portcullis.', ['Dash for the portcullis', 30], ['Creep along slowly and carefully', 13]));
def(24, fr(52, 47, 'Will the Skeleton be Friendly?'));
def(25, to(22));
def(26, ch('The stables.', ['Go back and reconsider', 33], ['Make a thorough search', 41]));
def(27, roll('The Savage Chickens', 2, [[2, 6, DEATH], [7, 10, [half('the Savage Chickens'), to(32)]], [11, 12, [flag('chickens'), to(32)]]]));
const HOUNDS = first => fight([{n:'First Hound', lp:20, hit:5, dmg:3, id:'hound1'}, {n:'Second Hound', lp:20, hit:5, dmg:3, id:'hound2'}], {first, win:141});
def(28, ch('Tell the truth now: did you have your sword out and ready?', ['Yes: you strike the first blow', [HOUNDS('you')]], ['No: the Hounds strike first', [HOUNDS('foe')]]));
def(29, roll('Back down the steps past the Archer Insects', 2, [[2, 4, DEATH], [5, 8, [lp(-10, 'three arrows'), fn('backTo', {o:['32', '33'], d:'32'})]], [9, 12, [fn('backTo', {o:['32', '33'], d:'32'})]]]));
def(30, half('the boiling oil'), to(32));
def(31, roll('The bully-beef', 1, [[1, 2, DEATH], [3, 6, [WOLFWAYS()]]]));
def(32, ch('The first courtyard.', ['Run straight to the double doors in the north wall', 15], ['Examine the carts and barrels', 18], ['Climb the steps to the battlements', 29], ['Have a little chat with the Chickens', 27, '!f:chickens']));
def(33, ch('The second courtyard.', ['Climb the steps to the battlements', 29], ['Take a closer look at the Skeleton', 24], ['The row of buildings by the north wall', 26], ['The barred building to the west', 28], ['The half-open door of the building to the east', 50]));
def(34, lp(-3, 'running at the door'), flag('headache', 6), note('A splitting headache: you need 8 or better to hit in any fight for the next six Sections.'), to(37));
const HEAP = (first, win) => fight([{n:'Compost Heap monster', lp:35, hit:5, dmg:4, id:'heap'}], {first, bribe:1, win});
def(35, HEAP('foe', 39));
def(36, fn('trapdoor'), ch('The corridor runs north-east to a cave mouth.', ['Follow the corridor', 53]));
def(37, ch('A stout wooden door.', ['Knock politely and wait', 38], ['Run at it with your head', 34], ['Turn the heavy iron handle', 45]));
def(38, to(37));
def(39, gold(10, 'a purse under the monster'), to(37));
def(40, ch('The first cave, littered with bones.', ['Search the cave', 51], ['Press on', 54]));
def(41, to(36));
def(42, item('silver ring with hieroglyphs'), to(49));
def(43, ch('A giant Spider in the pit.', ['Try to make friends with it', 70], ['Force EJ to fight it', 64], ['Try to climb out of the pit', 66]));
def(44, fight([1, 2, 3, 4, 5, 6].map(i => ({n:`Zombie ${i}`, kill:9, id:'zombie' + i})), {first:'you', seq:'zombie', bribe:2,
  note:'Zombies are Undead: only a roll of 9 or more on two dice stops one. They strike for the damage shown on the dice.', win:42, lose:[pflag('halfZombie'), die('You are half a Zombie now: from now on you never get the first strike.')]}));
def(45, ch('The lighted chamber.', ['Climb the stone stairway to the high door', 55], ['Try the door in the west wall', 44]));
def(46, ch('In the darkness of the pit.', ['Climb out with your rope and spikes', 45], ['Relight your torch and explore the pit', 43]));
def(47, fight([{n:'Skeleton', kill:10, id:'skeleton'}], {first:'roll', note:'The Skeleton has no LIFE POINTS: only a straight roll of 10, 11 or 12 destroys it. It strikes for the damage shown on the dice.', win:[{t:'if', c:'rul:r47=b', y:A(131), n:A(139)}]}));
def(48, HEAP('die1', 37));
def(49, ch('The torchlit corridor north.', ['Move up it searching carefully for pit traps', 75]));
def(50, fight([{n:'the old Watchman', lp:25, dmg:2, bp:true, id:'watchman'}], {first:'foe', note:'His first stab is a sneak attack. Any dagger wound costs you a further LIFE POINT in the next Section: blood poisoning.', win:155}));
def(51, to(54));
def(52, to(36));
def(53, iff('p:pit53', [ch('You remember this pit trap from your map.', ['Step round it', 40])], [pflag('pit53'), roll('The pit trap', 2, [[2, 3, DEATH], [4, 4, [{t:'if', c:'rul:r53=a', y:DEATH, n:[lp(-20, 'a bad fall'), to(40)]}]], [5, 10, [lp(-20, 'a bad fall'), to(40)]], [11, 12, [note('Shaken but unhurt.'), to(40)]]])]));
def(54, ch('The second cave and its Compost Heap.', ['Search the Compost Heap', 35, '!killed:heap'], ['Press on through the exit', 48]));
def(55, roll('The fall through the illusion', 1, [], {hurt:true, why:'the fall'}), to(46));
def(56, roll('Shift the rusty lever', 2, [[2, 5, [ch('It will not move.', ['Give up', 71], ['Try again', 56])]], [6, 12, 65]]));
def(57, ch('The glowing island.', ['Explore the island', 60], ['Explore the temple', 62]));
def(58, to(74));
def(59, roll('The gas', 2, [[2, 9, DEATH], [10, 12, [half('the poison gas'), to(154)]]]));
def(60, ch('The small island.', ['Explore the cave in the cliff', 100], ['Return to the temple', 62]));
def(61, ch('The room revolves open.', ['Go north', 74], ['Go east', 76]));
def(62, ch('The Lady of the Lake offers you the jeweled chalice.', ['Drink', 103], ['Do not drink', 108]));
def(63, ch('A glowing boat on the underground lake.', ['Climb into the boat', 57], ['Return to 75 and choose another way', 75]));
def(64, fight([{n:'giant Spider', lp:33, hit:4, dmg:3, id:'spider'}], {first:'f:spiderFirst', poison:'spider', note:'Every third time it hits you, roll two dice: unless you score 6 or more, its venom kills you.', win:80}));
def(65, half('the roof falls in'), iff('rul:r65=b', [flag('headache', 6), note('The splitting headache: you need 8 or better to hit for the next six Sections.')]), to(45));
def(66, roll('Leap for the top of the pit', 2, [[2, 6, [flag('spiderFirst'), to(64)]], [7, 12, 45]]));
def(67, lp(-4, 'something chewing your ankle'), ch('In magical darkness, something attacks your ankle.', ['Fight it (in the dark you need 10 or more to hit)', 90], ['Try to make friends', 92], ['Use a Lightning Bolt to make some light', [{t:'count', k:'ff', n:-1}, to(97)], 'ff>0'], ['Use a Fireball to make some light', [{t:'count', k:'fb', n:-1}, to(97)], 'fb>0']));
def(68, ch('The friendly Spider offers to spin you a rope.', ['Take up her offer', 45], ['Explore the pit further', 73]));
def(69, to(91));
def(70, fr(68, 64, 'Will the Spider be Friendly?'));
def(71, ch('The revolving room and the statue of Ansalom.', ['Open the little chest', 59], ['Pull the lever', 56], ['Work out the gibberish on the statue', [secret('Ansalom\u2019s gibberish: if you can read it, it tells you where to go.', 61, [ch('Back to the chest and the lever.', ['Open the little chest', 59], ['Pull the lever', 56])])]]));
def(72, to(67));
def(73, fight([{n:'deadly little Snake', lp:12, hit:6, id:'snake'}], {first:'roll', fr:false, poison:'snake', note:'One bite from it kills you.', win:79}));
def(74, iff('p:ladyGone', [note('However hard you search, you will never find the secret door here again.'), to(75)], [roll('Search the wall for cracks', 2, [[2, 3, 58], [4, 12, 78]])]));
def(75, ch('The junction.', ['Go north', 74], ['Go west', 71], ['Go east', 76]));
def(76, ch('The splintered door and the sound of breathing.', ['Go in', 77], ['Go back to the corridor', 75]));
def(77, ch('Your torch will not light the room.', ['Still go in', 72], ['Retrace your steps', [{t:'if', c:'rul:r77=b', y:A(76), n:A(74)}]]));
def(78, to(63));
def(79, ch('The Snake is dead.', ['Search again', 69], ['Climb out', 45]));
def(80, ch('The Spider is dead.', ['Search the pit again', 73], ['Climb back out', 45]));
def(81, item('magic duck'), note('Should you ever be in great danger from evil magic, you can call on the magic duck (section 119): once only.'), to(62));
def(82, lp(-1, 'your poor foot'), flag('guardsFirst'), to(86));
def(83, item('Teleportation Spell scroll'), to(75));
def(84, DEATH);
def(85, to(107));
def(86, fight([{n:'First Guard', lp:15, dmg:2, arm:2, id:'guard86a'}, {n:'Second Guard', lp:15, dmg:2, arm:2, id:'guard86b'}], {first:'f:guardsFirst', bribe:2, bribeEach:true, win:107}));
def(87, {t:'poem', q:'Compose your poem for the Fiend'}, to(112));
def(88, item('Healing Spell scroll'), to(75));
def(89, ch('A Guard Room packed with about a hundred Guards.', ['Bribe them all (500 Gold Pieces each)', [fn('bribeAll', {n:100, each:500, y:107, no:89})], c => (+c.gold || 0) + (+c.gems || 0) >= 50000], ['Check whether they noticed you', [roll('Did they notice you?', 2, [[2, 6, 140], [7, 12, 145]])]]));
def(90, iff('f:lit', [unflag('lit'), fight([{n:'unseen attacker', lp:40, hit:6, dmg:5, id:'leprechaun'}], {bribe:3, win:110})],
  [fight([{n:'unseen attacker', lp:40, hit:6, dmg:5, id:'leprechaun'}], {you:{hit:10}, magic:true, bribe:3, note:'In the magical darkness you need 10 or more to hit.', win:110})]));
def(91, roll('Can you open the secret door?', 2, [[2, 6, 94], [7, 12, 118]]));
def(92, roll('Make friends', 2, [[2, 9, 115], [10, 12, 120]]));
def(93, item('Hypnotism Spell scroll'), to(75));
def(94, to(82));
const GUARDS95 = () => ch('The Guards are dead.', ['Enter the room they were guarding', 138], ['Back up the corridor and on east', 130], ['Back up the corridor and on north', 149], ['Back to the T-junction', 107]);
def(95, fight([{n:'First Guard', lp:15, dmg:2, arm:2, id:'guard95a'}, {n:'Second Guard', lp:15, dmg:2, arm:2, id:'guard95b'}], {first:'you', win:[GUARDS95()], ghost:[GUARDS95()]}));
def(96, ch('The corridor crossroads and the two Guards.', ['Tackle the Guards', 95], ['Go back to the T-junction', 107]));
def(97, flag('lit'), ch('A Leprechaun is gnawing your ankle.', ['Fight the Leprechaun', 90], ['Try to make friends now', 92], ['Promise to buy him a drink', 120]));
def(98, item('Antidote Spell scroll'), to(75));
def(99, fight([{n:'skilled Guard', lp:20, hit:3, dmg:2, arm:2, id:'guard99'}], {first:'foe', bribe:3, win:150}));
def(100, ch('The signpost and the Crypt of the Fiend.', ['Explore the temple', 62], ['Enter the Crypt of the Fiend', 101]));
def(101, ch('The instructions on the coffin: how many times do you knock?', ['Once', 84], ['Twice', 104], ['Three times', 109], ['Four times', [exp(1, 'a puzzle solved'), to(102)]]));
def(102, to(111));
def(103, full('the Lady of the Lake\u2019s chalice'), fn('buffer', {n:25}), item('Luckstone'), pflag('ladyGone'), note('With the Luckstone you can add or take away 3 on any roll you make. You will never find the secret door to the north again.'), to(75));
def(104, DEATH);
def(105, ch('The western corridor.', ['Try the door in the north wall', 89], ['Go quietly to the door at the end', 85]));
def(106, item('Death Spell scroll'), to(75));
def(107, ch('The T-junction.', ['West', 105], ['East', 96], ['Search for another secret door', 99]));
def(108, pflag('ladyGone'), to(75));
def(109, DEATH);
def(110, to(75));
def(111, ch('The Fiend asks what you think of his poetry.', ['Praise it to the skies', 87], ['Tell the truth', 117]));
def(112, fn('poemPay'), iff('f:poemLong', [unflag('poemLong'), to(81)], [to(116)]));
def(113, to(75));
def(114, gold(50, 'the Leprechaun\u2019s purse'), item('double-headed copper coin'), roll('What is on the scroll?', 2, [[2, 2, 113], [3, 4, 88], [5, 6, 83], [7, 8, 106], [9, 10, 93], [11, 12, 98]]));
def(115, ch('Still dark, and still attacked.', ['Fight now', 90], ['Try again to make friends (4 LIFE POINTS)', [lp(-4, 'another bite'), to(92)]]));
def(116, to(62));
def(117, DEATH);
def(118, to(86));
def(119, fn('duckBack'));
def(120, to(114));
def(121, to(144));
def(122, ch('A Vampire!', ['Hold up your garlic', 132, 'has:garlic|has:moldy garlic'], ['You have no garlic', 147, '!has:garlic|has:moldy garlic'], ['Offer him a bribe of 10,000 Gold Pieces', [fn('bribeAll', {n:1, each:10000, y:[ch('The Vampire lets you pass.', ['The door in the east wall', 136], ['The door in the north wall', 127])], no:147})], c => (+c.gold || 0) + (+c.gems || 0) >= 10000]));
def(123, to(96));
def(124, roll('Steal the sleeping Guard\u2019s keys', 2, [[2, 6, 142], [7, 12, 126]]));
def(125, to(96));
def(126, item('dungeon keys'), to(125));
def(127, fight([{n:'First Black Hound', lp:25, dmg:4, id:'bhound1'}, {n:'Second Black Hound', lp:25, dmg:4, id:'bhound2'}], {bribe:4, bribeEach:false, note:'Ansalom makes no move against you until his Hounds are beaten. Use any Healing Potions or salve before you face him.', win:137}));
def(128, roll('Search the workroom', 2, [[2, 6, 123], [7, 9, 148], [10, 12, 133]]));
def(129, to(128));
def(130, ch('The sleeping Guard at the dungeon door.', ['Try to steal his keys', 124], ['Go back the way you came', 107]));
def(131, ch('The loose whipping post.', ['Leave it alone', 33], ['Try to uproot the post', 139]));
def(132, item('jeweled ring (worth 500 Gold Pieces)'), ch('The Vampire is dust.', ['The door in the east wall', 136], ['The door in the north wall', 127]));
def(133, to(96));
def(134, roll('Search on for a secret door', 2, [[2, 3, 107], [4, 12, 143]]));
def(135, end('win', 'You find Queen Guinevere and bring her home to Camelot. Pip triumphant!'));
def(136, to(127));
def(137, fight([{n:'the Wizard Ansalom', lp:150, hit:6, id:'ansalom'}], {fr:false, bolts:10, magic:true, note:'He has 10 Lightning Bolts: each needs 5 or more on two dice and does 10 damage. When they are gone he strikes like any foe.', win:135}));
def(138, ch('Ansalom\u2019s magical workroom.', ['Search it', 128], ['Step into the magic circle', 144], ['Get out quickly', 96]));
def(139, to(36));
def(140, DEATH);
def(141, item('diamond ring (worth 170 Gold Pieces)'), roll('Rub the ring: is it magic?', 2, [[2, 6, 146], [7, 9, 153], [10, 12, 156]]));
def(142, fight([{n:'dozy Guard', lp:20, hit:7, dmg:2, arm:1, id:'guard142'}], {bribe:3, win:[item('dungeon keys'), to(125)]}));
def(143, ch('Ansalom\u2019s treasure room.', ['Take all the gems and 500 Gold Pieces now', [gold(500, 'from the treasure'), fn('gems', {n:101700}), to(107)]], ['Leave it for later', 107]));
def(144, fight([{n:'Invisible Demon', lp:40, hit:6, dmg:5, arm:4, id:'demon'}], {first:'foe', fr:false, you:{hit:8}, magic:true, flee:['Run for it', 121], note:'Being invisible, it is very hard to hit: you need 8 or more.', win:129}));
def(145, to(107));
def(146, note('The inscription on the band is in code.'), to(33));
def(147, fight([{n:'Vampire', lp:35, hit:6, id:'vampire'}], {first:'roll', bribe:4, poison:'vampire', note:'If he hits you twice in a row, his poisoned fangs kill you.', win:[ch('The Vampire is destroyed.', ['The door in the east wall', 136], ['The door in the north wall', 127])]}));
def(148, roll('How many globules are left in the wand?', 1, [[1, 6, [fn('globules'), to(96)]]]));
def(149, ch('An empty Guard Room.', ['Enter the room', 122], ['Go back the way you came', 107]));
def(150, ch('Another baddie bites the dust.', ['Go on searching for a secret door', 134], ['Return to the T-junction', 107]));
def(151, gold(200, 'the hidden compartment'), ch('A moldy clove of garlic lies in the chest.', ['Take the moldy garlic', [item('moldy garlic'), to(71)]], ['Leave it', 71]));
def(152, gold(200, 'the hidden compartment'), to(71));
def(153, item('magic ring'), note('Wear it on your right hand for one more Lightning Bolt, or your left for 25 LIFE POINTS: once only (see your Quest Journal).'), to(33));
def(154, roll('Test the chest for a false bottom', 2, [[2, 6, 151], [7, 12, 152]]));
def(155, gold(70, 'the old Watchman\u2019s purse'), to(33));
def(156, item('parchment: befriend a spider'), to(33));
/* the Dreamtime: no armor, no weapons, no magic; you return to where you fell asleep */
const DREAM = {noArmour:true, noWeapons:true};
const WAKE = [fn('dreamBack')];
def('d2', fight([{n:'Brain Teaser', lp:15, auto:5}], {first:'foe', fr:false, you:DREAM, note:'Each pass it makes costs you 5 LIFE POINTS. Fight quickly!', win:WAKE}));
def('d3', roll('The Vampire\u2019s STRENGTH', 2, [], {k:'vstr', luck:false}), roll('Your STRENGTH', 2, [], {k:'mstr'}), fn('vampChase'));
def('d4', roll('Which chalice? More than 6 and you choose the wine', 2, [[2, 6, [roll('The poison', 2, [], {hurt:true, why:'the poison'}), ...WAKE]], [7, 12, WAKE]]));
def('d5', roll('Do you fall? Under 6 and down you go', 2, [[2, 5, [roll('Solid ground or the moat? Under 6 is solid ground', 2, [[2, 5, [lp(-10, 'the fall'), ...WAKE]], [6, 12, [roll('Can you swim? Under 6 and you drown', 2, [[2, 5, [die('You drown in the moat.')]], [6, 12, WAKE]])]]])]], [6, 12, WAKE]]));
def('d6', roll('How many bees sting you?', 1, [], {hurt:true, why:'bee stings'}), ...WAKE);
def('d7', roll('Does the goat like celery? Under 6 and he does', 1, [[1, 5, [lp(-5, 'the goat'), ...WAKE]], [6, 6, WAKE]]));
const JOUST = first => fight([{n:'the Black Knight', lp:25, arm:6, dmg:10}], {first, fr:false, you:{noWeapons:true, dmg:12, arm:5, noArmour:true}, note:'Your armor takes 5 off his damage; his takes 6 off yours. His lance adds 10, yours 12.', win:WAKE});
def('d8', roll('King Arthur decides who strikes first: 2 to 6, the Black Knight', 2, [[2, 6, [JOUST('foe')]], [7, 12, [JOUST('you')]]], {luck:false}));
def('d9', roll('Which casket do you open?', 1, [[1, 3, [note('A magical dagger dispatches the Sleep Monster.'), ...WAKE]], [4, 6, [note('Sleep gas: you must Sleep again.'), fn('sleepAgain')]]]));
def('d10', fn('ogre'));
def('d11', roll('How many days in the dungeon?', 1, [], {hurt:true, why:'days without food or water'}), ...WAKE);
def('d12', roll('Waves of blue fire left to the Sorcerer', 1, [], {k:'swaves', luck:false}), roll('Waves left to you', 1, [], {k:'mwaves'}), fn('waves'));

const FN = {
  dead14(c, st, H){ return [ch('You are dead: back to the beginning of the forest. The foes you killed are only harmless ghosts now.', ['Roll up your LIFE POINTS and go back to the forest', [fn('restart')]])]; },
  restart(c, st, H){ const bk = window.BOOKS.gq1; H.rollLP(c); H.kit(c, bk, true); const keep = {rul:(c.sf || {}).rul}; c.sf = keep; H.say(c, `New LIFE POINTS: ${c.lpS} (best of ${c.lpTries.join(', ')}).`); return [to('forest')]; },
  backTo(c, st){ const p = String(c.g.prev || ''); return [to(st.o.includes(p) ? p : st.d)]; },
  trapdoor(c, st, H){ if(['15', '139'].includes(String(c.g.prev))) return [{t:'lp', n:-5, why:'the fall through the trapdoor'}]; },
  buffer(c, st, H){ c.buf = st.n; H.say(c, `The Lady's draught gives you ${st.n} extra LIFE POINTS to spend first.`); },
  poemPay(c, st, H){ const n = H.num((c.sf || {}).poemLines); c.gold = H.num(c.gold) + n; H.say(c, `A Gold Piece for each of your ${n} lines (${c.gold}).`); if(n > 10) c.sf.poemLong = true; },
  gems(c, st, H){ c.gems = H.num(c.gems) + st.n; c.inv.push('Ansalom\u2019s gems'); H.say(c, `The gems are worth ${st.n} Gold Pieces: they can pay a bribe.`); },
  globules(c, st, H){ c.glob = c.g.lastRoll; c.inv.push('globule wand'); H.say(c, `The wand holds ${c.glob} globules: in a fight, a hit with one holds your foe still for four free strikes.`); },
  bribeAll(c, st, H){ const cost = st.n * st.each; return [{t:'bribe', cost, y:Array.isArray(st.y) ? st.y : [to(st.y)], n:Array.isArray(st.no) ? st.no : [to(st.no)]}]; },
  duckBack(c){ return [to(c.g.prev || '75')]; },
  dreamGo(c, st, H){ const v = c.g.lastRoll; return [to('d' + v)]; },
  dreamBack(c, st, H){ if(!c.sf.sleptAt) return [to('forest')]; const back = c.sf.sleptAt, q = c.sf.dreamQ; delete c.sf.sleptAt; delete c.sf.dreamQ; H.say(c, 'You wake.'); c.g.sec = back; c.g.q = q || []; return []; },
  sleepAgain(c, st, H){ return [roll('Sleep again: 5 or 6 to rest safely', 1, [[1, 4, [roll('Back into the Dreamtime: two dice', 2, [[2, 12, [fn('dreamGo')]]], {luck:false})]], [5, 6, [roll('A safe sleep at last: two dice of LIFE POINTS back', 2, [], {heal:true, why:'a safe sleep', luck:false}), fn('dreamBack')]]], {luck:false})]; },
  vampChase(c, st, H){ const v = H.num(c.sf.vstr), m = H.num(c.sf.mstr); if(v > m + 5) return [die(`The Vampire's ${v} beats your ${m} by more than 5: he catches you.`)]; H.say(c, `The Vampire's ${v} against your ${m}: you escape.`); return [fn('dreamBack')]; },
  waves(c, st, H){ const s = H.num(c.sf.swaves), m = H.num(c.sf.mwaves);
    if(s > m){ const l = Math.floor(H.num(c.lp) / 2); return [{t:'lp', n:-(H.num(c.lp) - l), why:'the Sorcerer has more waves'}, fn('dreamBack')]; }
    H.say(c, m > s ? 'You have more waves: you win the battle.' : 'You run out together: no harm done.'); return [fn('dreamBack')]; },
  ogre(c, st, H){ c.sf.ogre = 40; c.sf.arrows = 7; return [fn('ogreShot')]; },
  ogreShot(c, st, H){ const left = H.num(c.sf.arrows);
    if(H.num(c.sf.ogre) <= 0){ H.say(c, 'The Ogre falls dead before he reaches you.'); return [fn('dreamBack')]; }
    if(left > 0) return [{t:'roll', q:`Loose an arrow (${left} left): more than 6 hits for 10`, n:2, tbl:[[2, 6, [fn('ogreHit', {d:0})]], [7, 12, [fn('ogreHit', {d:10})]]]}];
    if(left === 0){ c.sf.arrows = -1; return [{t:'roll', q:'One last chance with your bare hands', n:2, tbl:[[2, 12, [fn('ogreFist')]]]}]; }
    return [fight([{n:'Ogre', lp:H.num(c.sf.ogre), lp0:40, dmg:15}], {first:'foe', fr:false, you:{noArmour:true, noWeapons:true}, win:[fn('dreamBack')]})]; },
  ogreHit(c, st, H){ c.sf.arrows = H.num(c.sf.arrows) - 1; if(st.d){ c.sf.ogre = H.num(c.sf.ogre) - st.d; H.say(c, `The arrow hits: the Ogre has ${Math.max(0, c.sf.ogre)} LIFE POINTS left.`); } else H.say(c, 'The arrow misses.'); return [fn('ogreShot')]; },
  ogreFist(c, st, H){ const v = c.g.lastRoll, need = c.sf.rul && c.sf.rul.rHit === 'b' ? 7 : 6; if(v >= need){ c.sf.ogre = H.num(c.sf.ogre) - (v - 6); H.say(c, `Your fist lands for ${v - 6}.`); } else H.say(c, 'Your fist misses.'); return [fn('ogreShot')]; }
};
const book = {id:'gq:1', sys:'gq', title:'The Castle of Darkness', series:'GrailQuest', start:'start', restart:'forest', death:'14', S, fn:FN,
  startLine:'You are Pip, a farm child in the Realm of Avalon, and Mean Jake wants a fight.',
  kit0:{inv:[], ff:0, fb:0, pot:0, salve:0},
  kit:{inv:['Excalibur Junior', 'Dragonskin jacket', ...BACKPACK], ff:10, fb:2, pot:18, salve:5},
  next:'gq2',
  rulings:[
    {k:'rHit', q:'What roll hits a foe with your fists, and what do others need unless the book says otherwise?', why:'The Rules of Combat card says 6 or higher on two dice; Merlin\u2019s lesson at the start says more than 6.', a:'6 or higher (the Rules of Combat card)', b:'More than 6 (Merlin\u2019s lesson)'},
    {k:'rKO', q:'When you fall to 5 LIFE POINTS or less in a fight, what happens?', why:'Merlin says you fall unconscious at 5, as your foes do; most Sections only say what happens if you are killed.', a:'You are knocked out: the fight is lost', b:'You fight on until you have none left'},
    {k:'rFR', q:'How do you test for a Friendly Reaction?', why:'The card says to roll one die once for your enemy and one die three times for yourself, and that he is Friendly if you score less: three tries, or the three added together?', a:'Three tries: any one of your throws lower than his', b:'Your three throws added together lower than his'},
    {k:'rFRexp', q:'Does a Friendly Reaction or a bribe earn the EXPERIENCE POINT of a fight won?', why:'The card says to proceed as if you had won the fight; EXPERIENCE is given for each fight won.', a:'No: no fight was fought', b:'Yes: as if you had won it'},
    {k:'r7', q:'If you speak \u2018Firefinger 1\u2019 aloud for Merlin (7), is that Lightning Bolt spent?', why:'A bolt leaps from your finger, but Merlin then tells you that you have ten in all.', a:'Yes: you have 9 left', b:'No: Merlin\u2019s count of ten starts after it'},
    {k:'r47', q:'Where do you go when you destroy the Skeleton (47)?', why:'The book prints 139 (the trapdoor under the whipping post), but 131 is the Section that begins with the Skeleton a pile of bones.', a:'As printed: 139', b:'131, the loose whipping post'},
    {k:'r53', q:'In the pit trap (53), what does a roll of 4 mean?', why:'The book gives 1 to 3 for the spikes and 5 to 10 for a bad fall, and leaves 4 out.', a:'The spikes: you are skewered', b:'A bad fall: lose 20 LIFE POINTS'},
    {k:'rDuck', q:'What does the magic duck do when you call it in a fight against magic (119)?', why:'It switches off all magic nearby, then lets you go on unharmed to the next Section of your choice.', a:'The magic is switched off and the fight goes on', b:'You go on unharmed, as if the fight were over'},
    {k:'r77', q:'At the door the torch will not light (77), where does turning back take you?', why:'The book prints 74, the dead end north of the junction, though you came along the east corridor (76).', a:'As printed: 74', b:'76, the corridor you came by'}],
  begin(c){ c.sf = c.sf || {}; },
  pdfPage(sec, np){ const n = PG[String(sec)] || 12; return Math.min(np || 999, n); }
};
window.BOOKS.gq1 = book;
})();
