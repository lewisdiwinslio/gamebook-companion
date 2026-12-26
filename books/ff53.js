/* Jonathan Green, Spellbreaker (Fighting Fantasy 53, Puffin, 1993). Sections 1 to 400.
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
def(1, fight(foe('Brimstone Demon', 8, 9), {skMod:-1, note:'−1 to your Attack Strength from its sulphurous stench.', win:322}));
def(2, to(250));
def(3, ch('Mussuck’s villagers complain of the Devilworm in their well.', ['Help the people of Mussuck', 38], ['You have no time', 264]));
def(4, gold(-1), ch('A puppet show of a knight, a sorceress, a wise fool and a druid with a golden sickle.', ['Stay to speak to the puppeteer', 340], ['Leave the tent', 157]));
def(5, fight(foe('Fetch', 11, 6), {fetch5:1, note:'Each time you strike it, you also lose 2 Stamina. A magic or blessed weapon used here loses its powers.', win:[K('fetchDrain'), to(59)]}));
def(6, lk(2, 'the Canker destroyed'), gold(6), K('provUp', {n:3}), iff('has:Lantern', [], [item('Lantern')]), flag('barrowKnown'), ch('Aryll’s elders reveal the barrow of Gwythain.', ['Make the long diversion south to Gwythain’s barrow', 96], ['Set off westwards out of Aryll', 359]));
def(7, ch('“You are worthy.”', ['You have the Pilgrim’s Staff', 196, 'has:Pilgrim’s Staff'], ['Otherwise', 271]));
def(8, to(300));
def(9, ch('A warlock flies in on a pitchfork.', ['Keep watching', 143], ['Take the group by surprise', 183]));
def(10, ch('A story-telling competition: 6 Gold Pieces to the winner.', ['Enter the competition', 118], ['Retire to your room', 179]));
def(11, fight(foe('Fen Beast', 8, 10), {win:[ch('The Fen Beast is dead.', ['Farmers sent you into the marsh', 86, 'f:farmers'], ['They did not', 152, '!f:farmers'])]}));
def(12, flag('raven'), note('Note the word “Raven”.'), to(50));
def(13, ch('The plague takes hold!', ['Use your Heal-all', [drop('Heal-all'), to(64)], 'has:Heal-all'], ['You have none', [end('dead', 'You die in torment from the plague.')]]));
def(14, K('offer14'), to(131));
def(15, K('provUp', {n:2}), to(57));
def(16, item('Amulet of Bravery'), K('bravery', {n:2}), note('For your next two fights you may add 1 to your Attack Strength.'), lk(1, 'the topaz'), to(80));
def(17, st(-2, 'the fall'), iff('f:arynsHill', 180, 60));
def(18, to(68));
def(19, st(4, 'rabbit stew'), SK(89, 167, 'The Grimalkin leaps at you: Test your Skill'));
def(20, ch('“Which hand is it in?”', ['His right hand', 202], ['His left hand', 110]));
def(21, ch('A fiddle playing in a small wood at dusk.', ['Investigate the music', 293], ['Settle down for the night', 135]));
def(22, SK(199, 133, 'The piper’s hypnotic tune: Test your Skill'));
def(23, luck(208, 379, 'Ride after your quarry: Test your Luck'));
def(24, item('Holy Amulet', 'Page of the Black Grimoire (376)'), flag('page376'), note('The page number of the parchment is 376 (note this down).'), K('faith', {by:1}), lk(1, 'the Holy Amulet'), to(112));
def(25, ch('The blockhouse cell; Cynric the Mad Beggar offers help.', ['Accept the mad beggar’s help', 106], ['Find a way out yourself', 30]));
def(26, ch('The outlaw tells you how to reach the Mask’s camp.', ['Go after the Mask', 149], ['Press on in search of the Black Grimoire', 158]));
def(27, lk(1, 'the Bedlam Hags defeated'), to(280));
def(28, ch('Claybury under boiling stormclouds.', ['Look for Karad at the circular tower', 336], ['Look somewhere else', 289]));
def(29, ch('A stall with the sign “Relics for Sale”.', ['Take a closer look', 80], ['Keep looking round the market', 218]));
def(30, ch('How to escape the cell?', ['Call the guard and overpower him', 115], ['Break the door down', 47], ['Wait for food and overpower the guard', 325]));
def(31, ch('The tomb of Enthus, Servant of Good.', ['Leave now', 112], ['Invoke the spirit of the priest', 105]));
def(32, ch('The venom is killing you.', ['Use your Heal-all', [drop('Heal-all'), to(182)], 'has:Heal-all'], ['You have none', [end('dead', 'You die of the venom in the street.')]]));
def(33, end('dead', 'The Plague Zombies overwhelm you.'));
def(34, ch('The tavern: the landlady, a friar, a man in black and some farmers.', ['Buy a pint of ale (1 Gold Piece, +1 Stamina)', [gold(-1), st(1, 'ale'), flag('ale34'), to(34)], ['gold>=1', '!f:ale34']], ['The landlady', 81], ['The friar', 213], ['The man in black', 348], ['The farmers', 188]));
def(35, K('robbed35'), lk(-2, 'misfortune'), to(98));
def(36, st(-6, 'crashing through a barn roof'), to(19));
def(37, ch('Driteham: “Quick, in here, or the Lurcher will get you!”', ['Take the woman’s advice', 205], ['Stay outside and find out what is going on', 78]));
def(38, ch('The Wodewitch lives in the forest; the well is by a derelict mill.', ['Visit the Wodewitch', 74], ['Go to the well and tackle the Devilworm', 242]));
def(39, st(-2, 'the bear’s blow'), to(75));
def(40, st(-2, 'the cat’s claws'), to(132));
def(41, ch('Tira, the witch’s runaway apprentice, begs to be released.', ['Release Tira', 83], ['Leave her', 206]));
def(42, fight([foe('First Acolyte', 6, 7), foe('Second Acolyte', 7, 6)], {mode:'all', win:173}));
def(43, K('fens43'));
def(44, ch('The bridge over the Sanct with an altar to Fulkra.', ['Make an offering at the altar', 175], ['Cross the bridge and enter by the Pilgrim’s Gate', 254]));
def(45, ch('“Dead or alive. Makes no difference to us.”', ['Comply', 232], ['Make a run for it', 128], ['Stand your ground', 92]));
def(46, fight(foe('Crow’s Foot', 8, 8), {win:228}));
def(47, st(-1, 'a bruised shoulder'), ch('The door holds.', ['Call for the guard', 115], ['Wait for a meal and ambush the guard', 325], ['Turn to the beggar for help', 344]));
def(48, ch('Two ways west out of Fenford.', ['The road to Tallow', 21], ['Brave the perils of Blackmire', 333]));
def(49, item('Heal-all'), note('Heal-all: once, at any time except in a fight, restore Stamina and Skill to Initial and regain up to 2 Luck.'), to(131));
def(50, lk(1, 'Mistress Crowfoot’s confession'), flag('knowSabbat'), ch('A rune-carved bone ring in the cottage.', ['Take the bone ring', [item('Rune-carved bone ring'), item('Healing Salve'), to(280)]], ['Leave it', [item('Healing Salve'), to(280)]]));
def(51, ch('“The Test of the Wheel or the Test of Scorpions?”', ['The Test of the Wheel', 192], ['The Test of Scorpions', 334]));
def(52, lk(1, 'the Devilworm slain'), item('Diptych of a holy man'), K('faith', {by:1}), K('provUp', {n:4}), to(264));
def(53, end('dead', 'The plague kills you in agony.'));
def(54, end('dead', 'Your sword cannot harm the Wraith Rider.'));
def(55, st(-3, 'trampled'), to(164));
def(56, lk(-2, 'the swindling half-Elf'), to(250));
def(57, ch('A woman flees plague-stricken Aryll.', ['Heed her warning and change course', 146], ['Enter the village to help', 162]));
def(58, ch('An alcove with a stone coffin with a sword on its lid.', ['Open the coffin', 210], ['Go on down the tunnel', 134]));
def(59, ch('A greenish creature with webbed feet steps off a raft.', ['Attack it', 76], ['Try to communicate', 307]));
def(60, gold(6), K('provUp', {n:3}), to(359));
def(61, to(280));
def(62, K('steal2'), to(313));
def(63, ch('Mistress Crowfoot returns to her own shape!', ['You have a set of shackles', 350, 'has:Shackles'], ['You do not', 181]));
def(64, drop('Heal-all'), K('cureInf'), st(6, 'the panacea'), ret);
def(65, K('d3st', {y:177, n:294}));
def(66, ch('A rider offers to take you to Selwick.', ['Accept', 233], ['Politely decline', 385]));
def(67, st(-2, 'the wrecked barrel'), to(300));
def(68, ch('Brother Calamus urges you not to delay.', ['Leave the abbey now', 277], ['Visit the herb garden first', 366]));
def(69, fight(foe('Goat-headed Demon', 9, 10), {win:397}));
def(70, to(125));
def(71, ch('A plague-stricken man: “If you still want to help, give me some of your Provisions.”', ['Give him some of your Provisions', 168, 'prov>=1'], ['Otherwise', 126]));
def(72, fight(foe('Grimalkin', 6, 3), {win:121}));
def(73, fight([foe('First Plague Zombie', 6, 7), foe('Second Plague Zombie', 7, 6)], {mode:'seq', win:[K('inf', {by:4}), to(259)]}));
def(74, fight(foe('Giant Cockroach', 7, 5), {cockroach:1, note:'Its carapace is like plate-mail: each hit does only 1 (2 if you use Luck and are Lucky, none if Unlucky).', win:316}));
def(75, fight(foe('Baited Bear', 9, 8), {win:382}));
def(76, ch('“I warn you, stranger, I am not as defenceless as I may appear.”', ['Press home your attack', 247], ['Take a more friendly attitude', 307]));
def(77, luck(127, 282, 'The closing gate: Test your Luck'));
def(78, ch('The Lurcher by the wagon at the forest’s edge.', ['Attack the horror at once', 163], ['Wait and see what develops', 9]));
def(79, ch('A rider on a black stallion overtakes you near Selwick.', ['Drink the Clearsee: turn to the page with its recipe in Sam’s book', [K('pz', {key:'clearsee', q:'The page of the recipe for Clearsee in Sam’s book'})], 'has:Clearsee'], ['Otherwise', 66]));
def(80, K('relics80'));
def(81, ch('Meg the landlady points you to the Witch-hunter and Barnabas the friar.', ['Talk to Barnabas, the friar', 213], ['Talk to the Witch-hunter', 348], ['Talk to the farmers', 188], ['Leave the Brindled Cat and Fenford', 48]));
def(82, st(-4, 'a crossbow bolt and the fall'), to(25));
def(83, item('Jar of powder'), note('Tira’s powder keeps Mistress Crowfoot in human form.'), iff('rul:r83:b', 132, 300));
def(84, st(-2, 'the Imp’s bite'), to(132));
def(85, gold(10), ch('The Pilgrim’s Rest.', ['Join the group of pilgrims', 10], ['Buy a tankard of ale at the bar', 309], ['Retire to your room', 179]));
def(86, st(1, 'a flagon of ale'), K('provUp', {n:4}), gold(10), to(21));
def(87, K('faith', {by:-3}), lk(-1, 'sacrilege'), to(343));
def(88, fight(foe('Militiaman', 9, 8), {win:300}));
def(89, luck(291, 399, 'The horse kicks out: Test your Luck'));
def(90, K('inf', {by:2}), to(279));
def(91, to(68));
def(92, end('dead', 'The outlaws’ arrows strike you down.'));
def(93, end('dead', 'Swept up by the hurricane, you plummet to your death.'));
def(94, ch('The masked stranger gallops after his fleeing men.', ['Give chase into the undergrowth', 23], ['Let them go', 191]));
def(95, end('dead', 'The Casket of Shadows is opened; the Infernal Beast is released and you have failed.'));
def(96, ch('The Canker’s revenge: you are dying of the plague!', ['Gulp down your Heal-all', [drop('Heal-all'), K('cureInf'), st(6, 'the blessed panacea'), to(249)], 'has:Heal-all'], ['You have none', [end('dead', 'The Canker enjoys the ultimate triumph in your tortured death.')]]));
def(97, st(-1, 'fatigue'), K('herbs97'));
def(98, ch('The Acolytes of Pain’s procession halts before you: “The unbeliever must be tested!”', ['Wait and see what happens', 51], ['Make a run for it', 275]));
def(99, st(2, 'a good night'), to(131));
def(100, ch('Fenford, and its inn the Brindled Cat.', ['Enter the Brindled Cat', 34], ['Pass straight through and leave the village', 48]));
def(101, st(-2, 'the belladonna'), K('cureInf'), to(57));
def(102, st(-3, 'the witch’s doll'), sk(-1, 'the witch’s doll'), fight(foe('Witch', 6, 5), {win:[ch('The witch is dead.', ['Use her doll against Nazek', [item('Wax doll'), to(245)]], ['Fight your way through the mêlée to the Warlock', 319])]}));
def(103, gold(-999), to(313));
def(104, SK(267, [st(-1, 'a fall into the pit'), to(267)], 'The narrow pit: Test your Skill'));
def(105, ch('How will you summon the spirit of the dead priest?', ['The candles and prayer', 360], ['The blood of a priest', 296, 'has:Priest’s blood'], ['A Heal-all', 265, 'has:Heal-all']));
def(106, ch('“First you must answer me riddle.”', ['Hear the riddle', 151], ['Ignore such foolish games and try to escape', 30]));
def(107, end('dead', 'The Devilworm bites you in two in the well.'));
def(108, to(68));
def(109, flag('locked'), to(250));
def(110, item('Blue wooden ball'), st(2, 'a good night'), to(131));
def(111, K('pz', {key:'equinox', q:'The mystic number of the Equinox Stone (look at the illustration)'}));
def(112, flag('knowClearsee'), ch('A rider on a black stallion near Selwick.', ['Drink the Clearsee: turn to the page with its recipe in Sam’s book', [K('pz', {key:'clearsee', q:'The page of the recipe for Clearsee in Sam’s book'})], 'has:Clearsee'], ['Otherwise', 66]));
def(113, K('herbs113'));
def(114, ch('“Drop your weapon and throw me your gold.”', ['Do as she says but try to trick her', 232], ['Stand your ground', 45], ['Make a run for it', 128]));
def(115, ch('No one hears you.', ['Break the door down', 47], ['Wait for a guard to bring a meal', 325], ['Accept the beggar’s offer of help', 344]));
def(116, ch('“You must be the one spoken of, the Spellbreaker.”', ['Say a Demonic Word of Command', 327, 'f:demonWord'], ['You know none', 225]));
def(117, flag('runes117'), to(15));
def(118, flag('arynsHill'), K('skPlus', {add:2, y:[to(357)], n:[to(284)], q:'Outdo the pilgrim’s tale: Test your Skill, adding 2'}));
def(119, fight(foe('Devilworm', 10, 10), {noDmg:1, skMod:-1, rounds:6, note:'You can only defend yourself as you lead it downhill for six Attack Rounds (−1 to your Attack Strength).', after:[fight(foe('Devilworm', 10, 10), {key:'worm119', skMod:-2, worm119:1, onRound:'dbl119', note:'In the mill-race: −2 to your Attack Strength. A double on your own Attack Strength dice sends you to 172.', win:52})], win:52}));
def(120, ch('The piper’s Charmed Pipes and a Crescent Moon amulet; three militiamen come running.', ['Take the Charmed Pipes', [item('Charmed Pipes'), ch('Three militiamen run towards you from the South Gate.', ['Face the militiamen', 269], ['Try to outrun them', 222])]], ['Take the Crescent Moon Amulet', [item('Crescent Moon Amulet'), ch('Three militiamen run towards you from the South Gate.', ['Face the militiamen', 269], ['Try to outrun them', 222])]], ['Take both', [item('Charmed Pipes', 'Crescent Moon Amulet'), ch('Three militiamen run towards you from the South Gate.', ['Face the militiamen', 269], ['Try to outrun them', 222])]], ['Take neither', [ch('Three militiamen run towards you from the South Gate.', ['Face the militiamen', 269], ['Try to outrun them', 222])]]));
def(121, K('grim121'), lk(1, 'the hex-mark rubbed out'), ch('“Her cottage is west of Selwick, in Paddocks Wood.”', ['Help the people of Selwick', 46], ['Refuse', 61]));
def(122, ch('A gourd for the healing waters costs 2 Gold Pieces.', ['Buy a gourd and fill it', [gold(-2), K('gourd122')], 'gold>=2'], ['You cannot pay', 352]));
def(123, ch('Astradd’s Holy Lives.', ['Zillah of Shekin, the Heretic', 91], ['The warrior-priest, Gwythain the Protector', 18], ['Enthus the Martyr', 184]));
def(124, ch('Three hags chant on their broomsticks.', ['You know the number hidden in the chant', [K('pz', {key:'hags', q:'The number hidden in the hags’ chant'})]], ['You do not', 390]));
def(125, ch('A short corridor at the top of the keep.', ['The door to the left', 381], ['The door to the right', 215]));
def(126, ch('A puppet show in a drab tent: 1 Gold Piece.', ['Watch the performance', 4, 'gold>=1'], ['Make your way towards the South Gate', 157]));
def(127, to(300));
def(128, K('st2each', {d:'1d6', per:2, why:'arrows', q:'Roll one die: the arrows that hit you (2 Stamina each)'}), luck(207, 370, 'Escape into the undergrowth: Test your Luck'));
def(129, to(25));
def(130, st(-1, 'a fitful night'), ch('A junction west of Driteham.', ['Continue westwards to Mussuck', 3], ['Head south-west for Fenford', 100]));
def(131, ch('The Market Square of Hallow’s Well.', ['Look round the stalls', 29], ['Make your way to the healing well', 261], ['Visit one of the taverns', 332], ['Leave the square going west', 98], ['Leave the square going south', 272]));
def(132, lk(-1, 'the witch’s trick'), fight([foe('Black Cat', 5, 4), foe('Toad', 2, 2), foe('Grimalkin', 5, 3), foe('Raven', 4, 3), foe('Bat', 3, 2)], {mode:'all', onWound:'grim132', note:'If the Grimalkin hits you more than twice, you lose 1 Skill.', win:[K('grim132end'), to(314)]}));
def(133, st(-1, 'a branded rune'), lk(-2, 'the Witch’s Mark'), K('faith', {by:-2}), flag('witchMark'), to(300));
def(134, ch('Gwythain’s skeleton in silver armor; the sword is gone.', ['Take the shield', 147, '!f:v147'], ['Read the inscription', 165, '!f:v165'], ['Take the silver helmet', 87], ['Leave the burial chamber', 343]));
def(135, st(1, 'a cold night'), to(280));
def(136, end('dead', 'The spiked wheel drags you under.'));
def(137, fight(foe('Revenant', 9, 8), {win:24}));
def(138, K('inf', {by:2}), flag('beggarCurse'), lk(-1, 'misfortune'), ch('The Beggar’s Curse takes effect.', ['You have a Rat Bite', 90, 'f:ratBite'], ['You do not', 279]));
def(139, ch('No sign of the Devilworm in the well.', ['Climb down into the well', 107], ['Drop a stone down first', 176]));
def(140, item('Sage’s bones'), to(80));
def(141, fight(foe('Wraith Rider', 10, 9), {win:19}));
def(142, ch('You have been bitten by a lycanthrope.', ['Use your belladonna', [drop('Belladonna'), to(101)], 'has:Belladonna'], ['You have none', 155]));
def(143, ch('The warlock buys something from the short man and flies off.', ['Approach the man as if to buy something', 262], ['Attack him and the Lurcher', 163]));
def(144, st(2, 'a peaceful night'), item('Pilgrim’s Staff'), iff('rul:r144:b', [K('faith', {by:1})], [K('faith', {by:2})]), to(131));
def(145, ch('A rider offers to take you to Selwick.', ['Accept', 233], ['Politely decline', 385]));
def(146, fight([foe('First Wolf', 7, 6), foe('Second Wolf', 6, 7), foe('Third Wolf', 8, 7)], {mode:'all', win:367}));
def(147, item('Gwythain’s shield'), K('skBoth', {n:1}), K('faith', {by:1}), ch('The shield fills you with courage.', ['Read the inscription', 165, '!f:v165'], ['Take the silver helmet', 87], ['Leave the chamber', 343]));
def(148, item('Falcon'), flag('falcon'), note('Say “One, two, away” to send the falcon (Skill 7, Stamina 5) once in a fight against the foe you choose.'), to(365));
def(149, item('Outlaw’s robe'), ch('An owl hoots in the middle of the day.', ['Carry on along the path', 178], ['Imitate the call first', 281]));
def(150, ch('The Cauldron of Midnight: Nazek reads the Ritual of Unlocking over the Demafrauge.', ['Read the Spell of Locking', 102, 'has:Page of the Black Grimoire (376)'], ['Lead the Resistance into battle to stop the Warlock', 319]));
def(151, ch('“I am the jailer’s strong right arm, I set the prisoner free…”', ['You know the answer: add its letters (A=1 … Z=26)', [K('pz', {key:'riddle151', q:'The letter total of the answer to Cynric’s riddle'})]], ['You cannot solve it', 30]));
def(152, ch('A clump of mistletoe on a gnarled tree.', ['Cut some mistletoe with the Golden Sickle', [item('Mistletoe (cut with the Golden Sickle)'), ch('The path splits three ways.', ['Left', 396], ['Right', 339], ['Straight on', 237])], 'has:Golden Sickle'], ['Cut some mistletoe', [item('Mistletoe'), ch('The path splits three ways.', ['Left', 396], ['Right', 339], ['Straight on', 237])]], ['Leave it', [ch('The path splits three ways.', ['Left', 396], ['Right', 339], ['Straight on', 237])]]));
def(153, fight(foe('Brigand', 7, 7), {win:298}));
def(154, fight(foe('Rogue Captain', 9, 10), {rogue154:1, postRound:'knock154', winBy:{rounds:7, late:310}, note:'If he wins two rounds in a row you are knocked down: he gets a free blow (−2) while you rise. Win in seven rounds or fewer for 70.', win:70}));
def(155, end('dead', 'Lycanthropy takes you: your adventure is over.'));
def(156, st(-3, 'the rat and the raven'), to(132));
def(157, iff('f:aryllMan', 22, 187));
def(158, gold(7), K('provUp', {n:3}), to(100));
def(159, fight(foe('Demon Bat', 7, 8), {bat159:1, note:'Karad fights the other bat. If yours hits you twice in a row, its next hit does 5 more.', win:[luck(308, 394, 'Karad and the other Demon Bat: Test your Luck')]}));
def(160, ch('Herbs and Healing Infusion at the apothecaries.', ['The common herbs', 290], ['The rarer herbs', 113], ['A tot of Healing Infusion (2 Gold Pieces)', 35, 'gold>=2'], ['Nothing here', 389]));
def(161, luck(287, 82, 'A crossbow bolt: Test your Luck'));
def(162, K('infStart'), ch('Aryll, the plague village.', ['You have Aramance or Tagrin', 224, 'has:Aramance|has:Tagrin'], ['Otherwise', 321]));
def(163, fight(foe('Lurcher', 9, 9), {postRound:'throttle163', note:'If it wins two rounds in a row it throttles you (roll one die for the loss) until you win a round.', win:302}));
def(164, ch('Locked in with the bear.', ['Use your sword', 75], ['Use something else', 328]));
def(165, ch('“My weapons of truth shall serve the noble-hearted, but leave my armour intact.”', ['Take the shield', 147, '!f:v147'], ['Take the silver helmet', 87], ['Leave the chamber', 343]));
def(166, ch('A rustling in the trees to your left.', ['Stop', 153], ['Keep riding, pretending not to notice', 194]));
def(167, st(-2, 'the Grimalkin’s bite'), luck(291, 399, 'The horse kicks out: Test your Luck'));
def(168, {t:'prov', n:-1}, flag('aryllMan'), to(126));
def(169, end('dead', 'Shekka breaks your will: you will lead Nazek’s army.'));
def(170, to(267));
def(171, ch('At the temple.', ['Take the waters of the well', 122], ['Make an offering at the shrine to Enthus the Martyr', 14]));
def(172, end('dead', 'Swept off your feet, the Devilworm makes you its next meal.'));
def(173, ch('The guards are closing the West Gate; a haycart is passing out.', ['Take over the cart and charge the gate', 77], ['Simply flee', 355]));
def(174, luck(237, [luck(237, [end('dead', 'The bog sucks you down and you drown.')], 'Pull yourself out: Test your Luck')], 'The wet ground: Test your Luck'));
def(175, K('offer175'));
def(176, ch('The Devilworm rears out of the well!', ['Throw a gourd marked G at it', 330, 'has:Gourd marked G'], ['Throw a gourd marked S at it', 243, 'has:Gourd marked S'], ['Attack it with your sword', 361]));
def(177, st(-1, 'a pile of bricks'), to(42));
def(178, end('dead', 'A crossbow bolt pierces your heart.'));
def(179, K('d1faith', {y:144, n:393, q:'Roll one die against your Faith'}));
def(180, ch('A servant of the Dark God Disease is buried under Aryll’s hill.', ['Investigate further', 251], ['Leave the village', 60]));
def(181, end('dead', 'Mistress Crowfoot turns you into a spider.'));
def(182, drop('Heal-all'), st(5, 'the healing water'), to(300));
def(183, fight([foe('Warlock', 7, 7), foe('Lurcher', 9, 9)], {mode:'all', postRound:'throttle183', note:'If the Lurcher hits you twice in a row it throttles you (roll one die) until you win a round.', win:302}));
def(184, to(68));
def(185, st(-2, 'the raven’s claws'), sk(-1, 'a scratched eye'), to(132));
def(186, fight(foe('Canker', 8, 12), {rounds:8, after:[to(33)], win:[K('inf', {by:4}), to(6)], note:'Defeat it in fewer than nine Attack Rounds, or the Plague Zombies overwhelm you.'}));
def(187, to(300));
def(188, ch('The farmers’ Fen Beast.', ['Offer to kill the Fen Beast', [flag('farmers'), to(333)]], ['Talk to the friar', 213], ['Talk to the man in black', 348], ['Talk to the landlady', 81], ['Leave the Brindled Cat and Fenford', 48]));
def(189, st(2, 'green broth'), ch('Talpas the Burrower offers to cast your runes.', ['Accept', 117], ['Retire for the night', 15]));
def(190, ch('Mistress Crowfoot’s raven flies for the window.', ['Send your falcon after it: repeat the falconer’s command', [K('pz', {key:'falcon', q:'The falconer’s command as a number'})], 'has:Falcon'], ['Let it go', 50]));
def(191, item('Silver key (252)'), note('The number 252 is engraved on the key.'), ch('Hallow’s Well: Lady Attana goes to the Pilgrim’s Rest.', ['Go with them', 85], ['Press on by yourself', 341]));
def(192, ch('The spiked wheel rolls down the alley after you.', ['Leap out of the way of the wheel', 136], ['Keep running', 65]));
def(193, st(5, 'the girl’s healing'), iff('f:raven', 28, 297));
def(194, st(-2, 'a crossbow bolt'), fight(foe('Brigand', 7, 7), {win:298}));
def(195, K('d4faith', {y:221, n:73, q:'Roll one die and add 4, against your Faith'}));
def(196, drop('Pilgrim’s Staff'), item('Ilithorn Rose'), to(271));
def(197, item('Shroud of Aline the Innocent'), K('faith', {by:2}), to(80));
def(198, ch('A junction in the marsh path.', ['Left', 301], ['Right', 174], ['Straight on', 396]));
def(199, luck(377, 257, 'The piper’s rat leaps at you: Test your Luck'));
def(200, K('d4faith', {y:255, n:323, q:'The Dread Demon: roll one die and add 4, against your Faith'}));
def(201, K('scorp201'));
def(202, st(2, 'a good night'), to(131));
def(203, ch('A small cave with a sturdy round door.', ['Investigate further, hoping for shelter', 189], ['Camp here among the hills', 387]));
def(204, ch('Brother Calamus brings you volumes to study.', ['Astradd’s Holy Lives', 123], ['An Astronomer’s Almagest', 108], ['A Demonological Dissertation', 317]));
def(205, st(2, 'steaming broth'), ch('“None of us’ll get much sleep tonight.”', ['Go out to investigate the haunting', 78], ['Stay and try to get some rest', 130]));
def(206, st(-4, 'Tira’s curse'), sk(-2, 'Tira’s curse'), K('faith', {by:-2}), lk(-1, 'Tira’s curse'), to(300));
def(207, to(100));
def(208, st(-1, 'a thornbush'), to(191));
def(209, end('dead', 'Nazek’s spiders poison you; the Warlock keeps the Black Grimoire.'));
def(210, ch('A golden sickle and a bunch of Skullsgrig herbs among the grave clothes.', ['Take the Golden Sickle', [item('Golden Sickle'), to(134)]], ['Take the herbs', [item('Skullsgrig'), to(134)]], ['Take both', [item('Golden Sickle', 'Skullsgrig'), to(134)]], ['Take neither', 134]));
def(211, K('bet211'));
def(212, luck(36, 229, 'You topple off the hellish steed: Test your Luck'));
def(213, ch('Barnabas the friar sends you to Enthus’s tomb in Blackmire.', ['Leave as he suggests', 48], ['Talk to the man in black first', 348]));
def(214, R6([[1, 2, [to(369)]], [3, 4, [to(103)]], [5, 6, [to(62)]]], 'Your pocket is picked: roll one die'));
def(215, fight(foe('The Mask', 11, 12), {win:351}));
def(216, K('flies216'), to(354));
def(217, ch('“Where do you advise us to look?”', ['The stone circle', 326], ['The Withered Wood', 95], ['The monastery', 159]));
def(218, ch('A falconer’s stall.', ['Interested in purchasing a hawk', 235], ['Move on to the next vendor', 365]));
def(219, st(2, 'a good night'), to(131));
def(220, R6([[1, 3, [to(338)]], [4, 6, [to(368)]]], 'The ordeal of the pond: roll one die'));
def(221, to(259));
def(222, luck(8, 88, 'Run for the South Gate: Test your Luck'));
def(223, ch('“The Mask will hear about this!”', ['Press her for information about the Mask', 26], ['Dispatch the outlaw', 158]));
def(224, ch('Eat Aramance or Tagrin to ward off the plague?', ['Eat the Aramance', [drop('Aramance'), flag('herbWard'), to(321)], 'has:Aramance'], ['Eat the Tagrin', [drop('Tagrin'), flag('herbWard'), to(321)], 'has:Tagrin'], ['Eat neither', 321]));
def(225, fight(foe('Demoniac', 11, 12), {downAt:2, win:345}));
def(226, to(254));
def(227, luck(378, 358, 'Mistaken for Gex: Test your Luck'));
def(228, ch('Mistress Crowfoot’s familiars fill the cottage.', ['You have a Jar of Powder', 388, 'has:Jar of powder'], ['You have not', 132]));
def(229, end('dead', 'You fall from a tremendous height.'));
def(230, to(382));
def(231, fight([foe('First Dancing Dead', 6, 5), foe('Second Dancing Dead', 5, 5), foe('Third Dancing Dead', 6, 4), foe('Fourth Dancing Dead', 5, 4), foe('Fifth Dancing Dead', 7, 5)], {mode:'seq', win:135}));
def(232, SK(253, 363, 'Snatch your sword and seize the woman: Test your Skill'));
def(233, ch('The Wraith Rider grabs your arm high in the night sky!', ['Strike it with your sword', 342], ['Hit it with something silver', 212, 'silver']));
def(234, end('dead', 'Nazek’s spell turns the hag-cursed ring on you; you crumble to a skeleton.'));
def(235, ch('A trained falcon and gauntlet for 15 Gold Pieces.', ['Buy the bird', [gold(-15), to(148)], 'gold>=15'], ['Go on round the market', 365]));
def(236, st(4, 'roast duck'), ch('Sam offers to show you the way out of Blackmire.', ['Visit Enthus’s tomb first', 31], ['Leave Blackmire as quickly as possible', 79]));
def(237, R6([[1, 1, [to(285)]], [2, 2, [to(97)]], [3, 3, [to(301)]], [4, 4, [to(174)]], [5, 6, [to(43)]]], 'Blackmire is a maze: roll one die'));
def(238, ch('“You have but four days to find Nazek and the book.”', ['Study some books in the library', 204], ['Visit the herb garden', 366], ['Leave the abbey straight away', 277]));
def(239, st(-4, 'the Grimalkin and the cat'), to(132));
def(240, R6([[1, 2, [to(129)]], [3, 6, [to(67)]]], 'The guard looks in the barrels: roll one die'));
def(241, K('rats241'));
def(242, ch('The well by the abandoned watermill.', ['Climb down into the well on the rope', 107], ['Lower your lantern on the rope', 139], ['Drop a stone down first', 176]));
def(243, to(52));
def(244, item('Analand tapestry'), to(80));
def(245, drop('Wax doll'), K('faith', {by:-2}), to(319));
def(246, K('eclipse246'));
def(247, end('dead', 'The Potion of Transformation turns you into a toad.'));
def(248, K('faith', {by:-1}), flag('beggarCursed'), to(171));
def(249, ch('The druids drag you before their High Priest.', ['Say you wish to enter Gwythain’s Barrow', 111], ['Bluff that you came here by accident', 305]));
def(250, iff('f:locked', 263, 356));
def(251, fight(foe('Plague Rat', 6, 5), {win:[K('inf', {by:2}), to(195)]}));
def(252, drop('Jewellery box'), item('Elven prayer-beads'), K('faith', {by:1}), to(373));
def(253, st(-2, 'a club on your shoulder'), to(312));
def(254, gold(-3), ch('The Ragged Clown: “For one Gold Piece, Coxcomb will grant your wish.”', ['Toss Coxcomb a coin', [gold(-1), to(286)], 'gold>=1'], ['Ignore him', 99]));
def(255, fight(foe('Dread Demon', 9, 8), {win:217}));
def(256, end('dead', 'The Inquisitor’s men cut you down as a servant of Shekka.'));
def(257, st(-2, 'the rat’s bite'), flag('ratBite'), to(377));
def(258, K('d7faith', {y:400, n:169, q:'Shekka’s power: roll one die and add 7, against your Faith'}));
def(259, luck(354, 216, 'The Carrier Flies: Test your Luck'));
def(260, end('dead', '“The accused is guilty.”'));
def(261, ch('“Spare a dying man a piece of gold, stranger.”', ['Throw him a Gold Piece', [gold(-1), to(372)], 'gold>=1'], ['Ignore him and enter the temple', 248]));
def(262, K('shop262'));
def(263, fight(foe('Kurakil', 12, 18), {postRound:'tail263', note:'After every Attack Round roll one die: 5–6 and its tail strikes you for 2 more.', win:283}));
def(264, K('d3st', {y:124, n:93}));
def(265, drop('Heal-all'), lk(-1, 'the wasted Heal-all'), ch('The Heal-all cannot raise the dead.', ['The candles and prayer', 360], ['The blood of a priest', 296, 'has:Priest’s blood']));
def(266, ch('The Brass Farthing: a Dwarf with a game of Eclipse.', ['Buy a drink (1 Gold Piece, +1 Stamina)', [gold(-1), st(1, 'a drink'), flag('drink266'), to(266)], ['gold>=1', '!f:drink266']], ['Take the Dwarf up on his offer', 246], ['Be on your way', 313]));
def(267, fight(foe('Barrow Guard', 9, 8), {axe267:1, onWound:'axe267', note:'Each time he hits you, roll one die: on a 6 his battle-axe does 3.', win:58}));
def(268, to(112));
def(269, fight([foe('First Militiaman', 8, 7), foe('Second Militiaman', 7, 8)], {mode:'all', winBy:{rounds:10, late:374}, win:311}));
def(270, ch('The Kurakil stalks towards you.', ['A holy amulet', 304, 'has:Holy Amulet'], ['A rune-carved bone ring', 234, 'has:Rune-carved bone ring'], ['A sage’s bones', 56, 'has:Sage’s bones'], ['A Demonic Word of Command', 364, 'f:demonWord'], ['None of these', 250]));
def(271, luck(170, 104, 'Into the barrow: Test your Luck'));
def(272, ch('A figure in rags in an alleyway.', ['Help the person', 71], ['Hurry past', 126]));
def(273, ch('A fork in the road.', ['Carry on west', 145], ['Take the branch north-west', 114]));
def(274, ch('A clearing in the swamp.', ['Left', 198], ['Right', 237], ['Straight ahead', 301]));
def(275, luck(157, 51, 'Lose your pursuers: Test your Luck'));
def(276, ch('“Do you have any token to prove your Goodness?”', ['The Ilithorn Rose', 324, 'has:Ilithorn Rose'], ['A token of Good: Test your Luck', [luck(324, 48, 'Convince him: Test your Luck')], 'token276'], ['You have no token', [to(48)], ['!has:Ilithorn Rose', '!token276']]));
def(277, K('faith', {by:2}), ch('Lady Attana’s servant asks you to escort her to Hallow’s Well.', ['Accompany Lady Attana', 166], ['Travel alone', 44]));
def(278, end('dead', 'The Wraith Rider drops you onto the rocky crags.'));
def(279, ch('Aryll is overrun with plague rats.', ['Use your Charmed Pipes to lure the rats', 241, 'has:Charmed Pipes'], ['Leave Aryll', 359]));
def(280, note('You may drink a potion now, if you have one.'), ch('Tallow: the Inquisitor seizes you as a witch.', ['You bear the Witch’s Mark or a Crescent Moon Amulet', 256, 'f:witchMark|has:Crescent Moon Amulet'], ['Otherwise', 220]));
def(281, lk(1, 'a good owl call'), ch('Inside the walls of the Mask’s camp.', ['Make directly for the keep', 227], ['Cause a distraction first', 315]));
def(282, to(25));
def(283, ch('Nazek casts a spell of venomous spiders upon you!', ['Drink Venom’s Bane: turn to the page with its recipe in Sam’s book', [K('pz', {key:'venomsbane', q:'The page of the recipe for Venom’s Bane in Sam’s book'})], 'has:Venom’s Bane'], ['You have none', 209]));
def(284, to(179));
def(285, ch('Death’s Shroud fungus grows on a log.', ['Take some Death’s Shroud', [item('Death’s Shroud'), ch('Leaving the clearing.', ['Left', 43], ['Right', 59], ['Straight ahead', 5])]], ['Leave it', [ch('Leaving the clearing.', ['Left', 43], ['Right', 59], ['Straight ahead', 5])]]));
def(286, ch('“What’ll it be: a joke, a song, or a trick?”', ['A joke', 219], ['A song', 318], ['A trick', 20]));
def(287, to(300));
def(288, fight(foe('Marsh Assailant', 8, 99), {noDmg:1, noHurt:1, onRound:'row288', winRow:2, winRowTo:11, rounds:6, after:[end('dead', 'The stinking waters of Blackmire claim another victim.')], note:'No Stamina is lost on either side: win two Attack Rounds in a row within six rounds to break free.'}));
def(289, ch('“What’s the password?”', ['You remember it: the number in it × 50', [K('pz', {key:'password', q:'The number in the password × 50'})]], ['You cannot remember it', 371]));
def(290, K('herbs290'));
def(291, to(72));
def(292, fight(foe('Canker', 6, 8), {rounds:8, after:[to(33)], win:[K('inf', {by:4}), to(6)], note:'Defeat it in fewer than nine Attack Rounds, or the Plague Zombies overwhelm you.'}));
def(293, K('d8faith', {y:231, n:353, q:'The Dance of Death: roll one die and add 8, against your Faith'}));
def(294, end('dead', 'The great drum crushes you.'));
def(295, K('d3faith', {y:69, n:[fight(foe('Hob', 7, 6), {win:69})], q:'The Hob: roll one die and add 3, against your Faith'}));
def(296, drop('Priest’s blood'), K('faith', {by:-2}), to(112));
def(297, end('dead', 'Nazek’s Demons cut you down near Tallow.'));
def(298, fight(foe('Masked Brigand', 11, 12), {rounds:2, after:94, win:94}));
def(299, fight(foe('Witch-hunter', 12, 10), {win:[K('faith', {by:-1}), lk(-1, 'the angry crowd'), to(48)]}));
def(300, ch('Two roads lead away from Hallow’s Well (you may eat here).', ['South towards Aryll', 349], ['West in search of the Black Grimoire', 37]));
def(301, ch('Glowing lights dance over the marsh.', ['Left', 59], ['Right', 339], ['Straight ahead', 237]));
def(302, K('faith', {by:1}), item('Driggen'), iff('f:warlockDead', [item('Crescent Moon Amulet')], []), to(383));
def(303, item('Bishop’s portrait'), K('faith', {by:1}), to(80));
def(304, drop('Holy Amulet'), K('faith', {by:-1}), to(250));
def(305, end('dead', 'The druids sacrifice you on the altar-stone.'));
def(306, fight(foe('Ogre', 8, 10), {win:273}));
def(307, ch('Sam Boggart of the Fen Folk could make you a potion from plants, herbs or fungi.', ['Accept Sam’s kind offer', 380, 'herbsAny'], ['You lack ingredients, or decline', 236]));
def(308, to(150));
def(309, gold(-1), st(1, 'ale'), ch('“That’ll be the Mask.”', ['Retire for the night', 179], ['Sit with the group of pilgrims', 10]));
def(310, end('dead', 'The outlaws overwhelm you.'));
def(311, to(300));
def(312, R6([[1, 2, [K('outlaw312', {skip:4})]], [3, 4, [K('outlaw312', {skip:3})]], [5, 6, [K('outlaw312', {skip:2})]]], 'Dispatch your attackers: roll one die'));
def(313, ch('Outside the tavern again.', ['Look round the stalls in the Market Square', 29], ['Visit the healing well', 261], ['Leave the square heading west', 98], ['Leave the square heading south', 272]));
def(314, ch('In Mistress Crowfoot’s cottage.', ['Take the Crescent Moon Amulet, the Wolfsbane and the bone ring', [item('Crescent Moon Amulet', 'Wolfsbane', 'Rune-carved bone ring'), to(280)]], ['Take only the Wolfsbane', [item('Wolfsbane'), to(280)]], ['Take nothing', 280]));
def(315, luck(70, 154, 'Set fire to the hay: Test your Luck'));
def(316, fight(foe('Wodewitch', 6, 4), {win:[ch('The Wodewitch is dead.', ['Search her hovel', 386], ['Return to Mussuck at once', 242])]}));
def(317, flag('demonWord'), note('You learn a Demonic Word of Command.'), to(68));
def(318, st(2, 'a good night'), to(131));
def(319, R6([[1, 3, [to(295)]], [4, 5, [to(384)]], [6, 6, [to(69)]]], 'Into the throng of the coven: roll one die'));
def(320, K('zombies320'));
def(321, iff('f:beggarCurse|f:beggarCursed', 138, iff('f:ratBite', 90, 279)));
def(322, st(6, 'Brother Hugo’s care'), to(238));
def(323, end('dead', 'The Dread Demon crushes your heart.'));
def(324, item('Shackles'), flag('password'), note('The password is “The four phases of the moon”. The Shackles, fixed on a witch’s toes and thumbs, stop her spells.'), to(48));
def(325, end('dead', 'Locked in the cell, you are too late to find the Black Grimoire.'));
def(326, end('dead', 'The Casket of Shadows is opened at Claybury; you have failed.'));
def(327, K('faith', {by:-1}), to(193));
def(328, SK(230, 39, 'Grab a flaming torch: Test your Skill'));
def(329, end('dead', 'The barn collapses into the inferno.'));
def(330, end('dead', 'The gourd makes the Devilworm grow; it traps you in its coils.'));
def(331, drop('Venom’s Bane'), fight(foe('Nazek', 10, 9), {downAt:2, win:258}));
def(332, ch('Two taverns draw your attention.', ['The Brass Farthing', 266], ['The Baited Bear', 362]));
def(333, ch('A blood-soaked trail leads into the swamp.', ['Follow the gruesome trail', 375], ['Stay on your present path', 274]));
def(334, ch('Live scorpions are tipped all over you!', ['Jump up and shake them off', 391], ['Lie perfectly still', 201]));
def(335, drop('Heal-all'), K('cureInf'), st(6, 'the holy panacea'), to(367));
def(336, end('dead', 'The tower collapses and buries you.'));
def(337, ch('The bear breaks its chain and kills the mastiffs; the crowd flees.', ['Stand your ground and stop the bear', 164], ['Flee', 55]));
def(338, end('dead', 'The villagers stone you in the pond.'));
def(339, ch('A Malague toadstool grows among the reeds.', ['Pick it', [item('Malague'), ch('At the junction.', ['Left', 237], ['Right', 174], ['Straight on', 396])]], ['Leave it', [ch('At the junction.', ['Left', 237], ['Right', 174], ['Straight on', 396])]]));
def(340, ch('The puppeteer offers the Wise Fool puppet for 10 Gold Pieces.', ['Buy the puppet', [gold(-10), item('Puppet of the Wise Fool'), to(157)], 'gold>=10'], ['Bid him farewell', 157]));
def(341, gold(10), to(254));
def(342, iff('has:Deliverer', 392, 278));
def(343, fight(foe('Barrow Guard', 8, 7), {onWound:'axe267', note:'Each time he wins a round, roll one die: on a 6 his battle-axe does 3.', win:306}));
def(344, luck(151, 325, 'Plead with Cynric: Test your Luck'));
def(345, to(193));
def(346, drop('Heal-all'), to(6));
def(347, K('faith', {by:1}), to(254));
def(348, ch('The Witch-hunter checks your palm and amulets.', ['You bear the Witch’s Mark or a Crescent Moon Amulet', 299, 'f:witchMark|has:Crescent Moon Amulet'], ['You do not', 276]));
def(349, ch('Dusk falls in the hills, still far from Aryll.', ['Spend the night just off the road', 387], ['Look for a place further into the hills', 203]));
def(350, fight([foe('Black Cat', 5, 4), foe('Toad', 2, 2), foe('Grimalkin', 5, 3), foe('Bat', 3, 2)], {mode:'all', onWound:'grim132', note:'If the Grimalkin hits you more than twice, you lose 1 Skill.', win:[K('grim132end'), to(190)]}));
def(351, item('Deliverer'), K('faith', {by:2}), lk(1, 'Deliverer found'), K('skBoth', {n:1}), note('While you use Deliverer you have +1 to your current and Initial Skill.'), K('goldDie', {plus:6}), ch('An ornate dark wooden box with a silver lock.', ['Use the silver key on the chain: turn to the number engraved on it', [K('pz', {key:'key252', q:'The number engraved on the silver key'})], 'has:Silver key (252)'], ['You have no key', 373]));
def(352, item('Spring water'), note('Spring water: drink at any time out of a fight for up to 5 Stamina.'), to(131));
def(353, end('dead', 'You join the skeletons’ dance and forget your quest.'));
def(354, fight(foe('Carrier Flies', 7, 11), {noHurt:1, onRound:'flies354', rounds:3, after:320, win:320, note:'Each round you lose gives you 2 Infection instead of Stamina loss. After three rounds you escape.'}));
def(355, ch('Pursuers in the side-street; barrels by the wall.', ['Hide in one of the barrels', 240], ['Use them to climb over the town wall', 161]));
def(356, end('dead', 'The nightmare creatures of the Casket overwhelm the Resistance.'));
def(357, gold(6), to(179));
def(358, end('dead', 'The outlaws see through you.'));
def(359, ch('The virulent plague is killing you.', ['Use your Heal-all', 335, 'has:Heal-all'], ['You have none', 53]));
def(360, ch('You light the candles and pray.', ['Burn Scarlet Lady as incense', [drop('Scarlet Lady'), K('d8faith', {y:137, n:268, sub:2, q:'Roll one die and add 6 (8, less 2 for the Scarlet Lady), against your Faith'})], 'has:Scarlet Lady'], ['Pray without it', [K('d8faith', {y:137, n:268, q:'Roll one die and add 8, against your Faith'})]]));
def(361, fight(foe('Devilworm', 10, 10), {winRow:1, winRowTo:119, note:'As soon as you win an Attack Round, turn to 119.', win:119}));
def(362, ch('The Baited Bear: a bear-baiting in the back room.', ['Buy a tankard of ale (1 Gold Piece, +1 Stamina)', [gold(-1), st(1, 'ale'), flag('ale362'), to(362)], ['gold>=1', '!f:ale362']], ['Place a bet', 211], ['Do not bet', 337]));
def(363, st(-2, 'a blow on the jaw'), to(312));
def(364, K('faith', {by:-1}), to(250));
def(365, ch('Hemlock & Hogweed, Apothecaries.', ['See what they have to offer', 160], ['Move on', 389]));
def(366, ch('Brother Trefor can spare one plant.', ['Garlic', [item('Garlic'), to(277)]], ['Aramance', [item('Aramance'), to(277)]], ['Glebe Balm', [item('Glebe Balm'), to(277)]]));
def(367, ch('A fork in the road west.', ['Carry on westwards', 145], ['Take the branch north-west', 114]));
def(368, ch('The third Ordeal: retrieve the horseshoe from the blessed fire.', ['You have drunk (or drink now) the Salamander potion: turn to the page of its recipe', [drop('Salamander'), flag('salamander'), K('pz', {key:'salamander', q:'The page of the Salamander recipe in Sam’s book'})], 'has:Salamander|f:salamander'], ['You have not', 260]));
def(369, {t:'prov', n:-2}, to(313));
def(370, end('dead', 'Caught in an outlaws’ net, you are dispatched.'));
def(371, end('dead', 'A crossbow bolt through the crack of the door.'));
def(372, lk(1, 'the beggar’s blessing'), K('faith', {by:1}), to(171));
def(373, SK([st(-2, 'the drop')], [st(-4, 'a painful fall'), sk(-1, 'a painful fall')], 'Drop from the window: Test your Skill'), to(100));
def(374, to(25));
def(375, luck(11, 288, 'Something rears out of the water: Test your Luck'));
def(376, SK(109, 2, 'Read the Spell of Locking against Nazek’s Charm of Confusion: Test your Skill'));
def(377, fight(foe('Piper', 8, 7), {win:120}));
def(378, fight([foe('Wolfhound', 7, 6), foe('Guard', 8, 8)], {mode:'seq', rounds:10, after:310, win:125}));
def(379, st(-2, 'a low branch'), to(191));
def(380, K('sam380'));
def(381, fight(foe('Master Brigand', 10, 9), {postRound:'twin381', note:'He wields two swords: each round he attacks you a second time.', win:215}));
def(382, K('loseStake'), luck(313, 214, 'The crowd pats you on the back: Test your Luck'));
def(383, st(2, 'a refreshing sleep'), ch('A junction west of Driteham.', ['Continue west to Mussuck', 3], ['Head south-west for Fenford', 100]));
def(384, fight(foe('Enchantress', 8, 7), {postRound:'spell384', note:'Each round she wins, roll one die: 5–6 and she wins the next round automatically.', win:69}));
def(385, iff('has:Deliverer', 141, 54));
def(386, ch('Two gourds marked G and S, and Mudcap mushrooms.', ['Take the G gourd', [item('Gourd marked G'), to(386)], '!has:Gourd marked G'], ['Take the S gourd', [item('Gourd marked S'), to(386)], '!has:Gourd marked S'], ['Take some Mudcaps', [item('Mudcap'), to(386)], '!has:Mudcap'], ['Return to Mussuck', 242]));
def(387, fight(foe('Werewolf', 8, 9), {noLossTo:142, win:57, note:'If it wounds you even once, you will turn to 142 when you win.'}));
def(388, ch('Which familiar will you sprinkle the powder on?', ['The black cat', 40], ['The warty toad', 156], ['The impish Grimalkin', 84], ['The tailless rat', 63], ['The raven', 185], ['The bat', 239]));
def(389, ch('Nothing else of interest in the Market Square.', ['Set off west', 98], ['Set off south', 272]));
def(390, fight([foe('First Bedlam Hag', 4, 4), foe('Second Bedlam Hag', 5, 3), foe('Third Bedlam Hag', 4, 5)], {mode:'seq', skMod:-3, postRound:'gale390', note:'−3 to your Attack Strength. Each round you lose, roll one die: 5–6 and the hurricane takes you (93).', win:[lk(1, 'the Bedlam Hags defeated'), to(280)]}));
def(391, K('scorp391'));
def(392, luck(36, 229, 'You topple from the horse: Test your Luck'));
def(393, st(2, 'a peaceful night'), to(131));
def(394, st(-4, 'the fireball'), to(150));
def(395, ch('The Canker reaches for you.', ['Attack it with your sword', 186], ['Throw your lantern at it', [drop('Lantern'), to(292)], 'has:Lantern'], ['Throw a Heal-all at it', 346, 'has:Heal-all']));
def(396, ch('A T-junction by a dead elm.', ['Left', 285], ['Right', 198]));
def(397, ch('The Kurakil rises from the Demafrauge!', ['Attack the Demon with Deliverer', 250], ['Use something else against it', 270], ['Read the Spell of Locking: turn to its page number', [K('pz', {key:'page376', q:'The page number of the Grimoire page with the Spell of Locking'})], 'has:Page of the Black Grimoire (376)']));
def(398, item('Priest’s blood'), to(80));
def(399, st(-3, 'the horse’s kick'), to(72));
def(400, end('win', 'Nazek is slain and the Cauldron of Midnight is no more.'));
const PG0 = 8, PGN = 133;
const PG = [0, 15, 15, 15, 16, 16, 17, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 19, 20, 20, 21, 21, 21, 22, 22, 22, 22, 23, 23, 23, 24, 24, 24, 25, 25, 25, 25, 26, 26, 26, 27, 27, 28, 28, 29, 29, 29, 30, 30, 30, 30, 31, 31, 31, 31, 31, 31, 32, 32, 33, 33, 33, 33, 33, 33, 34, 34, 34, 34, 34, 35, 35, 35, 36, 36, 36, 37, 37, 37, 38, 38, 38, 38, 39, 39, 40, 40, 40, 40, 40, 41, 41, 41, 42, 42, 42, 43, 44, 44, 44, 45, 45, 45, 45, 45, 46, 46, 46, 46, 47, 47, 48, 48, 49, 49, 49, 50, 50, 50, 51, 51, 51, 52, 52, 52, 53, 53, 53, 53, 53, 53, 54, 54, 54, 54, 55, 56, 56, 56, 56, 56, 56, 57, 57, 58, 58, 58, 58, 59, 60, 60, 60, 60, 60, 61, 61, 61, 61, 62, 62, 62, 63, 63, 63, 64, 64, 64, 65, 65, 65, 65, 65, 65, 65, 66, 66, 67, 67, 67, 68, 68, 68, 68, 69, 69, 69, 69, 70, 71, 71, 72, 72, 72, 72, 73, 73, 73, 73, 74, 75, 75, 75, 75, 75, 76, 76, 76, 76, 77, 77, 77, 77, 77, 78, 78, 78, 79, 79, 79, 80, 80, 80, 80, 80, 80, 80, 81, 81, 81, 81, 82, 82, 82, 82, 83, 83, 83, 83, 83, 84, 85, 85, 85, 86, 86, 87, 87, 87, 88, 88, 88, 88, 89, 89, 90, 90, 90, 90, 90, 90, 91, 91, 92, 92, 92, 93, 93, 93, 94, 94, 94, 94, 94, 95, 95, 95, 96, 96, 97, 98, 98, 98, 99, 99, 99, 99, 99, 100, 100, 100, 100, 101, 101, 102, 102, 102, 102, 102, 103, 103, 103, 103, 103, 103, 104, 104, 105, 105, 105, 105, 105, 106, 106, 106, 107, 107, 107, 107, 108, 108, 109, 110, 110, 110, 110, 110, 111, 111, 111, 111, 111, 112, 112, 112, 112, 113, 113, 113, 114, 114, 114, 114, 114, 114, 115, 115, 115, 115, 115, 115, 116, 116, 116, 117, 117, 117, 117, 117, 117, 118, 118, 118, 118, 119, 119, 120, 120, 120, 120, 120, 120, 121, 121, 121, 121, 121, 122, 122, 122, 123, 123, 123, 123, 124, 124, 124, 125, 125, 125, 127, 127, 127, 127, 127, 127, 128, 129, 129, 129];
const PE = [0, 15, 15, 16, 16, 17, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 19, 20, 20, 21, 21, 21, 22, 22, 22, 22, 23, 23, 23, 24, 24, 24, 25, 25, 25, 25, 26, 26, 26, 27, 27, 28, 28, 29, 29, 29, 30, 30, 30, 30, 31, 31, 31, 31, 31, 31, 32, 32, 33, 33, 33, 33, 33, 33, 34, 34, 34, 34, 34, 35, 35, 35, 36, 36, 36, 37, 37, 37, 38, 38, 38, 38, 39, 39, 40, 40, 40, 40, 40, 41, 41, 41, 42, 42, 42, 43, 44, 44, 44, 45, 45, 45, 45, 45, 46, 46, 46, 46, 47, 47, 48, 48, 49, 49, 49, 50, 50, 50, 51, 51, 51, 52, 52, 52, 53, 53, 53, 53, 53, 53, 54, 54, 54, 54, 55, 56, 56, 56, 56, 56, 56, 57, 57, 58, 58, 58, 58, 59, 60, 60, 60, 60, 60, 61, 61, 61, 61, 62, 62, 62, 63, 63, 63, 64, 64, 64, 65, 65, 65, 65, 65, 65, 65, 66, 66, 67, 67, 67, 68, 68, 68, 68, 69, 69, 69, 69, 70, 71, 71, 72, 72, 72, 72, 73, 73, 73, 73, 74, 75, 75, 75, 75, 75, 76, 76, 76, 76, 77, 77, 77, 77, 77, 78, 78, 78, 79, 79, 79, 80, 80, 80, 80, 80, 80, 80, 81, 81, 81, 81, 82, 82, 82, 82, 83, 83, 83, 83, 83, 84, 85, 85, 85, 86, 86, 87, 87, 87, 88, 88, 88, 88, 89, 89, 90, 90, 90, 90, 90, 90, 91, 91, 92, 92, 92, 93, 93, 93, 94, 94, 94, 94, 94, 95, 95, 95, 96, 96, 97, 98, 98, 98, 99, 99, 99, 99, 99, 100, 100, 100, 100, 101, 101, 102, 102, 102, 102, 102, 103, 103, 103, 103, 103, 103, 104, 104, 105, 105, 105, 105, 105, 106, 106, 106, 107, 107, 107, 107, 108, 108, 109, 110, 110, 110, 110, 110, 111, 111, 111, 111, 111, 112, 112, 112, 112, 113, 113, 113, 114, 114, 114, 114, 114, 114, 115, 115, 115, 115, 115, 115, 116, 116, 116, 117, 117, 117, 117, 117, 117, 118, 118, 118, 118, 119, 119, 120, 120, 120, 120, 120, 120, 121, 121, 121, 121, 121, 122, 122, 122, 123, 123, 123, 123, 124, 124, 124, 125, 125, 125, 127, 127, 127, 127, 127, 127, 128, 129, 129, 129, 129];
const RULINGS = [
  ['Faith', 'You start with 1 Faith point; it has no Initial score and can rise or fall without limit. Where the book has you roll one die (plus a number) against your Faith, the guide asks you to roll and compares it for you.'],
  ['Infection', 'Your Infection score starts when you enter Aryll (162). The guide adds to it where the book says. The Beggar’s Curse adds 1 more to every addition; eating Aramance or Tagrin takes 1 off every addition. If it reaches 15 the guide takes you to 13 (out of a fight), and the Heal-all brings you back where you were.'],
  ['Herbs and potions', 'The guide keeps every herb you gather or buy as an item. Sam Boggart (380) can make two potions from them, each ingredient used once; mistletoe counts for a potion only if you cut it with the Golden Sickle. The potions, the Heal-all, the Healing Salve and the spring water are offered among your choices when they can be used.'],
  ['Turning to a number you work out', 'Where the book has you work out a number (the Equinox Stone, the hags’ chant, Cynric’s riddle, the password, the falconer’s command, a page in Sam’s book or of the Grimoire, the number on a key), the guide asks you for it and turns there. A wrong number takes you wherever it leads, as in the book.'],
  ['The Amulet of Bravery', 'For the two fights after you put it on, the guide adds 1 to your Attack Strength.'],
  ['Fights with extra rules', 'The guide rolls the extra dice the book asks for: the Lurcher’s throttling, the Master Brigand’s second sword, the Enchantress’s spellbinding glance, the Kurakil’s tail, the Barrow Guard’s battle-axe, the Bedlam Hags’ gale and the Demon Bat’s grip. When the Rogue Captain wins two rounds in a row, his free blow (2 Stamina) is taken at once.'],
  ['The Giant Cockroach (74)', 'Each of your hits does 1 Stamina. If you use Luck after a hit the guide gives 2 when Lucky and none when Unlucky, as the book says.'],
  ['The Fetch (5)', 'If you fight the Fetch with Deliverer, the Blessed Blade loses its powers: the guide treats it as an ordinary sword from then on.'],
  ['No token of Goodness (276)', 'If you have neither the Ilithorn Rose nor any token of Good, the book gives no way on; the guide has Karad storm out, as when you are Unlucky (48).'],
  ['Eclipse (246)', 'The guide plays Drogo’s board game with you on the board shown in the book: you roll for yourself and for Drogo in turn, and the guide moves the tokens and keeps the counters.']
];
const H2 = {drop:(c, n) => { const i = inv(c).indexOf(n); if(i >= 0) c.inv.splice(i, 1); }};
const HERBS = ['Madder', 'Belladonna', 'Scarlet Lady', 'Drake Nettle', 'Phoenix Grass', 'Tagrin', 'Sprite Weed', 'Frostflower', 'Eyebright', 'Toadwort', 'Scrallus', 'Mudcap', 'Driggen', 'Malague', 'Death’s Shroud', 'Mistletoe', 'Mistletoe (cut with the Golden Sickle)', 'Skullsgrig', 'Glebe Balm', 'Aramance', 'Garlic', 'Wolfsbane'];
const PZA = {equinox:7, hags:27, riddle151:41, password:200, falcon:12, clearsee:385, salamander:116, venomsbane:331, key252:252, page376:376};
const meal = c => { if(num(c.prov) > 0){ c.prov = num(c.prov) - 1; return 'a Provision'; } return ''; };
const skNow = c => num(c.sk);
const fT = (f, o, t) => Object.assign(fn(f, o), {to2:t});
const d6r = () => 1 + Math.floor(Math.random() * 6);
const fnx = {
  lkT(c, s, h){ const r = h.roll(2), t = r[0] + r[1] + num(s.add), ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, num(s.add), ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1);
    h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? s.y : s.n; },
  skT(c, s, h){ return [fn('skR', s)]; },
  skR(c, s, h){ const mod = num(s.mod) + num(s.add), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure');
    h.say(c, `Test your Skill: ${t} against ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? s.y : s.n; },
  skPlus(c, s, h){ return [fn('skR', {y:A(s.y), n:A(s.n), add:s.add, q:s.q || `Test your Skill, adding ${s.add}`})]; },
  pz(c, s, h){ const a = PZA[s.key]; return [{t:'num', q:s.q, k:'pz', min:1, max:400, goto:true, btn:'Turn to it', simAns:a || 1}]; },
  provUp(c, s, h){ c.prov = num(c.prov) + num(s.n); h.say(c, `Provisions: ${c.prov}.`); return []; },
  faith(c, s, h){ const F = F0(c); F.faith = num(F.faith) + num(s.by); h.say(c, `Faith ${s.by >= 0 ? '+' : ''}${s.by}: ${F.faith}.`); return []; },
  skBoth(c, s, h){ c.skI = num(c.skI) + num(s.n); c.sk = Math.min(num(c.skI), num(c.sk) + num(s.n)); h.say(c, `Initial Skill ${c.skI}, Skill ${c.sk}.`); return []; },
  goldDie(c, s, h){ return [dz('gd', '1d6', `Roll one die and add ${s.plus}: the Gold Pieces you pick up`), fn('goldDie2', s)]; },
  goldDie2(c, s, h){ return [gold(num(F0(c).gd) + num(s.plus))]; },
  inf(c, s, h){ const F = F0(c); let n = num(s.by); if(F.beggarCurse) n += 1; if(F.herbWard) n = Math.max(0, n - 1); F.inf = num(F.inf) + n; h.say(c, `Infection +${n}: ${F.inf}.`); if(F.inf >= 15 && !c.g.fight && !F.plague13){ F.plague13 = 1; return [callTo(13)]; } return []; },
  infStart(c, s, h){ const F = F0(c); F.inf = Math.max(1, num(F.inf)); F.infOn = 1; h.say(c, `Infection ${F.inf}.`); return []; },
  cureInf(c, s, h){ const F = F0(c); F.inf = 0; delete F.plague13; h.say(c, 'Your Infection is 0.'); return []; },
  dFaith(c, s, h){ return [dz('df', '1d6', s.q), fn('dFaith2', s)]; },
  dFaith2(c, s, h){ const F = F0(c), t = num(F.df) + num(s.add) - num(s.sub); h.say(c, `${t} against your Faith of ${num(F.faith)}.`); return A(t <= num(F.faith) ? s.y : s.n); },
  d1faith(c, s, h){ return [fn('dFaith', Object.assign({}, s, {add:0}))]; },
  d3faith(c, s, h){ return [fn('dFaith', Object.assign({}, s, {add:3}))]; },
  d4faith(c, s, h){ return [fn('dFaith', Object.assign({}, s, {add:4}))]; },
  d7faith(c, s, h){ return [fn('dFaith', Object.assign({}, s, {add:7}))]; },
  d8faith(c, s, h){ return [fn('dFaith', Object.assign({}, s, {add:8}))]; },
  d3st(c, s, h){ return [dz('d3', '3d6', 'Roll three dice against your Stamina'), fn('d3st2', s)]; },
  d3st2(c, s, h){ const t = num(F0(c).d3); h.say(c, `${t} against your Stamina of ${num(c.st)}.`); return [to(t <= num(c.st) ? s.y : s.n)]; },
  st2each(c, s, h){ return [dz('se', s.d, s.q), fn('st2each2', s)]; },
  st2each2(c, s, h){ const n = num(F0(c).se); return [st(-n * num(s.per), `${n} ${s.why}`)]; },
  bravery(c, s, h){ F0(c).brave = num(s.n); return []; },
  offer14(c, s, h){ const o = []; for(let n = 0; n <= Math.min(10, num(c.gold)); n++) o.push([n ? `Offer ${n} Gold Piece${n > 1 ? 's' : ''}` : 'Offer nothing', [gold(-n), flag('offer14', n)]]); return [ch('How many Gold Pieces will you place in the coffer?', ...o)]; },
  offer175(c, s, h){ const o = []; for(let n = 0; n <= Math.min(6, num(c.gold)); n++) o.push([n ? `Offer ${n} Gold Piece${n > 1 ? 's' : ''}` : 'Offer nothing', [gold(-n), flag('off175', n), dz('of', '1d6', 'Roll one die against your offering'), fT('offer175b', {}, ['347', '226'])]]); return [ch('How many Gold Pieces will you place on the altar of Fulkra?', ...o)]; },
  offer175b(c, s, h){ const F = F0(c); return [to(num(F.of) <= num(F.off175) ? 347 : 226)]; },
  robbed35(c, s, h){ c.gold = 0; c.inv = inv(c).filter(x => !HERBS.includes(x) && x !== 'Heal-all'); h.say(c, 'Your gold, herbs and Heal-all are gone.'); return []; },
  steal2(c, s, h){ const F = F0(c); F.st62 = num(F.st62); if(F.st62 >= 2 || !inv(c).length){ delete F.st62; return []; } return [ch(`The thief takes an item (${2 - F.st62} to cross off):`, ...[...new Set(inv(c))].map(x => [x, [drop(x), flag('st62', F.st62 + 1), fn('steal2')]]))]; },
  fetchDrain(c, s, h){ const F = F0(c); if(F.fetchDeliv){ H2.drop(c, 'Deliverer'); c.inv.push('Sword (once Deliverer)'); c.skI = num(c.skI) - 1; c.sk = Math.min(num(c.sk), num(c.skI)); h.say(c, 'Deliverer has lost its powers.'); } delete F.fetchDeliv; return []; },
  grim121(c, s, h){ const F = F0(c); if(num(F.grimHits) >= 3){ c.sk = num(c.sk) - 1; h.say(c, 'The Imp’s tainted touch costs you 1 Skill.'); } delete F.grimHits; return []; },
  grim132end(c, s, h){ return fnx.grim121(c, s, h); },
  gourd122(c, s, h){ return [dz('gr', '1d6', 'Roll one die and add 4, against your Faith'), fT('gourd2', {}, ['49', '352'])]; },
  gourd2(c, s, h){ const F = F0(c), t = num(F.gr) + 4; h.say(c, `${t} against your Faith of ${num(F.faith)}.`); return [to(t <= num(F.faith) ? 49 : 352)]; },
  flies216(c, s, h){ return [dz('fl', '1d6', 'Roll one die: half (rounded up) plus 1 is added to your Infection'), fn('flies2')]; },
  flies2(c, s, h){ return [fn('inf', {by:Math.ceil(num(F0(c).fl) / 2) + 1})]; },
  rats241(c, s, h){ return [dz('rt', '1d6', 'The plague-rats bite: roll one die and add 1'), fn('rats2')]; },
  rats2(c, s, h){ const n = num(F0(c).rt) + 1; return [fn('inf', {by:n}), st(-n, 'rat bites'), fn('lkT', {y:[to(17)], n:[to(329)], q:'Run for the hayloft opening: Test your Luck'})]; },
  scorp201(c, s, h){ F0(c).sc = 0; return [fn('scorp2')]; },
  scorp2(c, s, h){ const F = F0(c); if(num(F.sc) >= 3) return [lk(1, 'perfectly still'), to(42)]; F.sc = num(F.sc) + 1; return [fn('skR', {y:[fn('scorp2')], n:[to(391)], add:2, q:`Lie perfectly still (test ${F.sc} of 3): Test your Skill, adding 2`})]; },
  scorp391(c, s, h){ return [dz('sp', '1d6', 'The scorpions sting: roll one die and add 2'), fT('scorp3', {}, ['32', '42'])]; },
  scorp3(c, s, h){ const n = num(F0(c).sp) + 2; c.st = num(c.st) - n; h.say(c, `−${n} Stamina: ${c.st}.`); if(num(c.st) <= 0) return [end('dead', 'The scorpions’ venom kills you.')]; return [to(num(c.st) < 4 ? 32 : 42)]; },
  bet211(c, s, h){ const o = [['Bet nothing', [to(337)]]]; for(const n of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) if(n <= num(c.gold)) { o.push([`Bet ${n} on Old Growler (2–1)`, [gold(-n), flag('stake', n), to(337)]]); o.push([`Bet ${n} on the mastiffs (3–1)`, [gold(-n), flag('stake', n), to(337)]]); }
    return [ch('Place your bet (up to 10 Gold Pieces).', ...o)]; },
  loseStake(c, s, h){ const F = F0(c); if(num(F.stake)) h.say(c, `Your stake of ${F.stake} is lost.`); delete F.stake; return []; },
  fens43(c, s, h){ return [dz('fe', '1d6', 'Wandering the fens: roll one die'), fT('fens2', {}, ['237'])]; },
  fens2(c, s, h){ const F = F0(c), r = num(F.fe); F.fens = F.fens || {}; if(F.fens[r] && Object.keys(F.fens).length < 6){ h.say(c, 'That encounter has already happened: roll again.'); return [fn('fens43')]; } F.fens[r] = 1;
    if(r === 1) return [fn('skR', {y:[], n:[st(-5, 'the Slug’s acid spit')], q:'Avoid the Giant Slug’s spit: Test your Skill'}), fight0(foe('Giant Slug', 7, 13), {win:[to(237)]})];
    if(r === 2) return [fight0([foe('First Mudclaw', 5, 4), foe('Second Mudclaw', 5, 4), foe('Third Mudclaw', 5, 4), foe('Fourth Mudclaw', 5, 4)], {mode:'all', win:[to(237)]})];
    if(r === 3) return [st(-4, 'a Marsh Viper’s bite'), to(237)];
    if(r === 4) return [st(-2, 'the roots'), fight0(foe('Roots', 7, 8), {win:[to(237)]})];
    if(r === 5) return [dz('le', '1d6', 'Swamp Leeches: roll one die for the Stamina they drain'), fn('leech')];
    return [to(237)]; },
  leech(c, s, h){ return [st(-num(F0(c).le), 'swamp leeches'), to(237)]; },
  zombies320(c, s, h){ const F = F0(c); if(!F.crypt){ F.crypt = 1; c.sk = num(c.sk) - 2; h.say(c, 'The stench of the crypt: −2 Skill while you are here.'); } return [dz('zn', '1d6', 'Roll one die: the Plague Zombies between you and the sarcophagus'), fn('zom2')]; },
  zom2(c, s, h){ F0(c).zl = num(F0(c).zn); return [fn('zom3')]; },
  zom3(c, s, h){ const F = F0(c); if(num(F.zl) <= 0) return [to(395)]; F.zl = num(F.zl) - 1; return [dz('zf', '1d6', 'A Plague Zombie: roll one die and add 4, against your Faith'), fT('zom4', {}, ['395'])]; },
  zom4(c, s, h){ const F = F0(c), t = num(F.zf) + 4; h.say(c, `${t} against your Faith of ${num(F.faith)}.`); if(t <= num(F.faith)){ h.say(c, 'Your aura of Goodness repels it.'); return [fn('zom3')]; } return [fight0(foe('Plague Zombie', 6, 6), {win:[fn('inf', {by:2}), fn('zom3')]})]; },
  outlaw312(c, s, h){ const L = [['Veteran Brigand', 8, 6], ['Scarred Ruffian', 6, 7], ['Dwarf Rogue', 6, 5], ['Staff-wielding Outlaw', 8, 7], ['Blackguard', 7, 5], ['Outlaw Leader', 7, 7]].slice(num(s.skip));
    return [fight0(L.map(x => foe(x[0], x[1], x[2])), {mode:'all', front:2, onRound:'lead312', note:'Fight them two at a time. Defeat the others and bring the Outlaw Leader to 3 Stamina or less.', win:[to(223)]})]; },
  relics80(c, s, h){ const o = [], L = [['Sage’s bones', 20, 140], ['Analand tapestry', 15, 244], ['Priest’s blood', 8, 398], ['Bishop’s portrait', 6, 303], ['Shroud', 3, 197], ['Topaz pendant', 12, 16]];
    for(const [n, p, t] of L) if(!F0(c)['r' + t] && num(c.gold) >= p) o.push([`${n} (${p} Gold Pieces)`, [gold(-p), flag('r' + t), to(t)]]);
    o.push(['Finish at this stall and go on round the market', [to(218)]]); return [ch(`The half-Elf’s relics. Gold ${num(c.gold)}.`, ...o)]; },
  herbs97(c, s, h){ const o = []; for(const x of ['Frostflower', 'Eyebright', 'Toadwort', 'Scrallus']) if(!hasI(c, x)) o.push([`Gather ${x}`, [item(x), fn('herbs97')]]);
    o.push(['Go left', [to(174)]], ['Go right', [to(59)]], ['Go straight ahead', [to(198)]]); return [ch('Gather as many plants as you like.', ...o)]; },
  herbShop(c, s, h){ const o = []; for(const x of s.L) if(num(c.gold) >= s.p && !hasI(c, x)) o.push([`A bunch of ${x} (${s.p} Gold Piece${s.p > 1 ? 's' : ''})`, [gold(-s.p), item(x), fn(s.self)]]);
    for(const [l, t, cond] of s.next) if(!cond || num(c.gold) >= cond) o.push([l, [to(t)]]); return [ch(`${s.q} Gold ${num(c.gold)}.`, ...o)]; },
  herbs290(c, s, h){ return [fn('herbShop', {self:'herbs290', p:1, q:'Common herbs.', L:['Madder', 'Belladonna', 'Scarlet Lady', 'Drake Nettle'], next:[['Buy some rarer herbs', 113], ['A tot of Healing Infusion (2 Gold Pieces)', 35, 2], ['Leave the apothecaries’ stall', 389]]})]; },
  herbs113(c, s, h){ return [fn('herbShop', {self:'herbs113', p:3, q:'Rarer herbs.', L:['Phoenix Grass', 'Tagrin', 'Sprite Weed'], next:[['Buy some common herbs', 290], ['A tot of Healing Infusion (2 Gold Pieces)', 35, 2], ['Leave the apothecaries’ stall', 389]]})]; },
  shop262(c, s, h){ const o = [], L = [['Mummified Hand', 5, 'Mummified Hand', 1], ['Sleeping Grass Pollen (a pouch)', 3, 'Sleeping Grass Pollen', 3], ['Driggen', 2, 'Driggen', 1], ['Silver Sickle', 6, 'Silver Sickle', 1]];
    for(const [n, p, it, mx] of L) if(num(c.gold) >= p && cnt(c, it) < mx) o.push([`${n} (${p} Gold Pieces)`, [gold(-p), item(it), fn('shop262')]]);
    o.push(['Finish: the merchant and the Lurcher leave', [to(383)]], ['Change your mind and attack the man', [to(163)]]); return [ch(`The necromancers’ merchant. Gold ${num(c.gold)}.`, ...o)]; },
  sam380(c, s, h){ const F = F0(c); F.sam = num(F.sam); const mist = c => hasI(c, 'Mistletoe (cut with the Golden Sickle)');
    const P = [['Boggart’s Brew', ['Madder', 'Glebe Balm', 'Mudcap']], ['Salamander', ['Skullsgrig', 'Drake Nettle', 'Phoenix Grass']], ['Chillwarm', ['Frostflower', 'Toadwort', 'Driggen']], ['Aylmer’s Elixir', ['Mistletoe (cut with the Golden Sickle)', 'Sprite Weed', 'Scrallus']], ['Venom’s Bane', ['Malague', 'Death’s Shroud', 'Mistletoe (cut with the Golden Sickle)']], ['Clearsee', ['Phoenix Grass', 'Eyebright', 'Sprite Weed']]];
    const o = F.sam >= 2 ? [] : P.filter(([n, ing]) => ing.every(x => hasI(c, x))).map(([n, ing]) => [`${n} (${ing.join(', ')})`, [...ing.map(x => drop(x)), item(n), flag('sam', F.sam + 1), fn('sam380')]]);
    o.push(['Done: be on your way', [to(236)]]); return [ch(`Sam can make up to two potions (${2 - F.sam} left).`, ...o)]; },
  eclipse246(c, s, h){ const o = []; for(let n = 5; n <= Math.min(10, num(c.gold)); n++) o.push([`Stake ${n} Gold Pieces`, [gold(-n), fn('ecStart', {n})]]); o.push(['Leave the tavern', [to(313)]]); return [ch('Eclipse: Drogo matches your stake (5 to 10 Gold Pieces).', ...o)]; },
  ecStart(c, s, h){ const F = F0(c); F.ec = {stake:s.n, b:'MSSSMSSSMSSSMSSSMSSS'.split(''), me:0, dr:10, my:[], his:[], r:0}; F.ec.b[0] = ''; F.ec.b[10] = ''; return [fn('ecTurn')]; },
  ecTurn(c, s, h){ return [dz('em', '1d6', 'Eclipse: roll for yourself'), fn('ecMove', {who:'me'}), dz('ed', '1d6', 'Eclipse: roll for Drogo'), fn('ecMove', {who:'dr'})]; },
  ecMove(c, s, h){ const F = F0(c), E = F.ec; if(!E || E.done) return []; const n = num(s.who === 'me' ? F.em : F.ed), mine = s.who === 'me', key = mine ? 'me' : 'dr', other = mine ? 'dr' : 'me';
    E[key] = (E[key] - n + 20) % 20; const cnt0 = E.b[E[key]]; let msg = `${mine ? 'You move' : 'Drogo moves'} ${n}`;
    if(cnt0){ (mine ? E.my : E.his).push(cnt0); E.b[E[key]] = ''; msg += `, taking a ${cnt0 === 'S' ? 'sun' : 'moon'}`; }
    if(E[key] === E[other]){ const from = mine ? E.his : E.my, i = from.indexOf('S'); if(i >= 0){ from.splice(i, 1); (mine ? E.my : E.his).push('S'); msg += ' and lands on the other token: a sun changes hands'; } }
    const sc = a => a.filter(x => x === 'S').length - a.filter(x => x === 'M').length; h.say(c, `${msg}. You ${sc(E.my)}, Drogo ${sc(E.his)}.`);
    E.r++; if(E.b.every(x => !x) || E.r > 400){ E.done = 1; c.g.q = c.g.q.filter(x => !(x.t === 'fn' && x.f === 'ecMove') && !(x.t === 'dice' && (x.k === 'ed' || x.k === 'em'))); return [fn('ecEnd')]; }
    return mine ? [] : [fn('ecTurn')]; },
  ecEnd(c, s, h){ const F = F0(c), E = F.ec, sc = a => a.filter(x => x === 'S').length - a.filter(x => x === 'M').length, a = sc(E.my), b = sc(E.his); delete F.ec;
    if(a > b){ h.say(c, `You win ${a} to ${b}!`); return [gold(2 * E.stake), to(313)]; } if(b > a){ h.say(c, `Drogo wins ${b} to ${a}.`); return [to(313)]; }
    return [ch(`A draw, ${a} each.`, ['Play again for the same stakes', [fn('ecStart', {n:E.stake})]], ['Pick up your stake and leave', [gold(E.stake), to(313)]])]; },
  /* fight hooks */
  fetchHit(c, st, f, r, h){ h.chg(c, 'st', -2, {why:'the Fetch’s energy'}); return num(c.st) <= 0 ? 'dead' : null; },
  axe267(c, st, f, r, h){ if(!r) return {label:'The battle-axe: roll one die (a 6 does 3)', n:1}; if(r[0] === 6){ h.chg(c, 'st', -1, {why:'the battle-axe'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  grim132(c, st, f, r, h){ const x = f.foes.find(y => String(y.id) === String(f.pend && f.pend.from)); if(x && x.n === 'Grimalkin') F0(c).grimHits = num(F0(c).grimHits) + 1; return null; },
  knock154(c, st, f, r, h){ if(f.lostRow === 2){ h.chg(c, 'st', -2, {why:'knocked down: his unopposed strike'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  throttle(c, st, f, r, h, lid){ const lw = f.as && f.as.rnd === f.rnd && f.as.them[lid] > f.as.you; f._lw = lw ? num(f._lw) + 1 : 0; if(f.as && f.as.you > Math.max(...Object.values(f.as.them))) f._thr = 0;
    if(!r){ if(num(f._lw) >= 2 && !f._thr) f._thr = 1; else if(!f._thr) return null; else if(f.as && f.as.you > (f.as.them[lid] || 0)){ f._thr = 0; return null; } return {label:'The Lurcher throttles you: roll one die for the Stamina you lose', n:1}; }
    h.chg(c, 'st', -r[0], {why:'throttled'}); return num(c.st) <= 0 ? 'dead' : null; },
  throttle163(c, st, f, r, h){ return fnx.throttle(c, st, f, r, h, 0); },
  throttle183(c, st, f, r, h){ return fnx.throttle(c, st, f, r, h, 1); },
  twin381(c, st, f, r, h){ if(!r) return {label:`His second sword: two dice + 10 against your Attack Strength of ${f.as ? f.as.you : 0}`, n:2}; const t = r[0] + r[1] + 10; if(f.as && t > f.as.you){ h.chg(c, 'st', -2, {why:'the second sword'}); if(num(c.st) <= 0) return 'dead'; } else h.say(c, `${t}: you parry the second sword.`); return null; },
  spell384(c, st, f, r, h){ const x = f.foes[0]; if(!(f.as && f.as.rnd === f.rnd && f.as.them[x.id] > f.as.you)) return null; if(!r) return {label:'The Enchantress’s glance: roll one die (5–6 spellbinds you)', n:1}; if(r[0] >= 5){ f._bound = f.rnd + 1; h.say(c, 'She spellbinds you: she wins the next Attack Round.'); } return null; },
  gale390(c, st, f, r, h){ if(!(f.as && f.as.rnd === f.rnd && Object.values(f.as.them).some(v => v > f.as.you))) return null; if(!r) return {label:'The gale tugs at you: roll one die (5–6 and you are swept away)', n:1}; if(r[0] >= 5) return {end:[to(93)]}; return null; },
  tail263(c, st, f, r, h){ if(!r) return {label:'The Kurakil’s tail: roll one die (5–6 does 2 more)', n:1}; if(r[0] >= 5){ h.chg(c, 'st', -2, {why:'the Kurakil’s tail'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  row288(c, st, f, h){ if(f.as && f.as.rnd === f.rnd && !(f.as.you > Math.max(...Object.values(f.as.them)))) f.wonRow = 0; return null; },
  flies354(c, st, f, h){ if(f.as && f.as.rnd === f.rnd && Object.values(f.as.them).some(v => v > f.as.you)){ const F = F0(c); let n = 2; if(F.beggarCurse) n++; if(F.herbWard) n--; F.inf = num(F.inf) + n; h.say(c, `The flies sting you: Infection ${F.inf}.`); } return null; },
  dbl119(c, st, f, h){ if(f.yd && f.yd.length === 2 && f.yd[0] === f.yd[1] && f.as && f.as.rnd === f.rnd) return [to(172)]; return null; },
  lead312(c, st, f, h){ const L = f.foes.find(x => x.n === 'Outlaw Leader'); if(L && L.st <= 3 && f.foes.every(x => x === L || x.st <= 0)){ L.st = 0; return [to(223)]; } return null; }
};
const T2M = {fens43:['237'], zombies320:['395'], outlaw312:['223'], relics80:['140', '244', '398', '303', '197', '16', '218'], herbs97:['174', '59', '198'], herbs290:['113', '35', '389'], herbs113:['290', '35', '389'], shop262:['383', '163'], sam380:['236'], eclipse246:['313'], bet211:['337'], offer175:['347', '226'], gourd122:['49', '352'], scorp201:['42', '391'], scorp391:['32', '42'], rats241:['17', '329'], d3st:[], inf:['13']};
const PZT = {equinox:'7', hags:'27', riddle151:'41', password:'200', falcon:'12', clearsee:'385', salamander:'116', venomsbane:'331', key252:'252', page376:'376'};
const book0 = {id:'ff:53', sys:'ff', title:'Spellbreaker', series:'Fighting Fantasy', start:'start', S, fn:fnx, rulings:[{k:'r83', q:'Section 83 ends “turn to 132”, but 132 is the fight with Mistress Crowfoot’s familiars in her cottage, far from the blockhouse; refusing Tira (206) leads out of town to 300.', why:'The printed 132 looks like a misprint for 300.', a:'Go to 300, outside the town walls', b:'Follow the print to 132'}, {k:'r144', q:'Section 144 gives the Pilgrim’s Staff a Faith bonus, but the number is cut off at the page edge in this copy (“add 2” is the likeliest reading).', why:'The right-hand edge of the scan is lost.', a:'Add 2 Faith', b:'Add 1 Faith'}], prov0:5, gold0:0, eatAny:4, potion:false,
  kit:['Sword', 'Lantern', 'Tinderbox', 'Backpack'],
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, '']},
  kitText:'A sword, a lantern and tinderbox, a backpack with Provisions for 5 meals, and one die + 4 Gold Pieces. You start with 1 Faith point.',
  startLine:'Rassin Abbey, the night of the storm.',
  onRoll(c){ c.gold = 1 + Math.floor(Math.random() * 6) + 4; const F = F0(c); F.faith = 1; },
  test(c, t){ const F = F0(c);
    if(t === 'silver') return ['Silver Sickle', 'Holy Amulet', 'Silver key (252)'].some(x => hasI(c, x));
    if(t === 'token276') return ['Pilgrim’s Staff', 'Bishop’s portrait', 'Shroud of Aline the Innocent', 'Gwythain’s shield', 'Elven prayer-beads'].some(x => hasI(c, x));
    if(t === 'herbsAny') return inv(c).some(x => HERBS.includes(x)); },
  fightStart(c, st, f, h){ const F = F0(c);
    if(!st._init){ st._init = 1; st._m = 0; F._st0 = num(c.st);
      if(num(F.brave) > 0){ st._m += 1; F.brave = num(F.brave) - 1; h.say(c, 'The Amulet of Bravery: +1 to your Attack Strength.'); }
      if(st.fetch5){ st.onHit = 'fetchHit'; if(hasI(c, 'Deliverer')) F.fetchDeliv = 1; }
      if(st.foes && st.foes.some(x => x.n === 'Grimalkin')) st.onWound = st.onWound || 'grim132';
      if(st.foes && st.foes.some(x => x.n === 'Lurcher') && !st.postRound) st.postRound = st.foes.length > 1 ? 'throttle183' : 'throttle163'; } },
  fightWon(c, st, h){},
  fightAdj(c, st, kind, x, v, f){ const F = F0(c), r = f ? f.rnd + 1 : 1;
    if(kind === 'sk'){ let k = v + num(st._m) + num(st.skMod); if(f && f._bound === r) k -= 99; return k; }
    if(kind === 'dmg'){ if(st.cockroach) return 1; return v; }
    if(kind === 'foeDmg'){ let d = v; if(st.bat159 && f && f.lostRow >= 2 && !f._batUsed){ f._batUsed = 1; d += 5; } return d; }
    return v; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const F = F0(c), o = [];
    if(hasI(c, 'Heal-all') && (num(c.st) < num(c.stI) || num(c.sk) < num(c.skI))) o.push(['Use the Heal-all (Stamina and Skill to Initial, up to 2 Luck)', [drop('Heal-all'), st(num(c.stI) - num(c.st), 'the Heal-all'), {t:'sk', n:num(c.skI) - num(c.sk), why:'the Heal-all'}, lk(2, 'the Heal-all')]]);
    if(hasI(c, 'Healing Salve') && num(c.st) < num(c.stI)) o.push(['Use the Healing Salve (up to 6 Stamina)', [drop('Healing Salve'), st(6, 'the Healing Salve')]]);
    if(hasI(c, 'Spring water') && num(c.st) < num(c.stI)) o.push(['Drink the spring water (up to 5 Stamina)', [drop('Spring water'), st(5, 'the spring water')]]);
    if(hasI(c, 'Boggart’s Brew') && num(F._st0) > num(c.st)) o.push([`Drink Boggart’s Brew (half the ${num(F._st0) - num(c.st)} Stamina lost in your last fight)`, [drop('Boggart’s Brew'), st(Math.ceil((num(F._st0) - num(c.st)) / 2), 'Boggart’s Brew')]]);
    if(hasI(c, 'Aylmer’s Elixir')) o.push(['Drink Aylmer’s Elixir (+2 Faith)', [drop('Aylmer’s Elixir'), fn('faith', {by:2})]]);
    if(hasI(c, 'Salamander')) o.push(['Drink the Salamander potion (fire will not burn you)', [drop('Salamander'), flag('salamander')]]);
    if(hasI(c, 'Chillwarm')) o.push(['Drink Chillwarm (you resist cold)', [drop('Chillwarm'), flag('chillwarm')]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['Faith', String(num(F.faith))]]; if(F.infOn || num(F.inf)) r.push(['Infection', String(num(F.inf))]); if(F.beggarCurse || F.beggarCursed) r.push(['Curse', 'the Beggar’s']); if(num(F.brave)) r.push(['Amulet of Bravery', `${F.brave} fight${F.brave > 1 ? 's' : ''}`]); return r; }
};
/* every section marks itself visited */
for(const k of Object.keys(S)) S[k].s.unshift(flag('v' + k));
S['6'].s.unshift(fn('cryptOut')); fnx.cryptOut = (c, s, h) => { const F = F0(c); if(F.crypt){ delete F.crypt; c.sk = Math.min(num(c.skI), num(c.sk) + 2); } return []; };
S['72'].s.forEach(x => { if(x.t === 'fight') x.onWound = 'grim132'; });
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = [...(T2M[x.f] || [])];
    for(const k of ['y', 'n', 'win', 'to', 'then', 'done']){ if(k === 'n' && ['provUp', 'skBoth', 'bravery'].includes(x.f)) continue; const v = x[k]; if(typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); else if(Array.isArray(v)) v.forEach(z => { if(z && z.t === 'goto') o.push(String(z.to)); }); }
    if(x.f === 'pz' && PZT[x.key]) o.push(PZT[x.key]); if(o.length) x.to2 = [...new Set(o)]; }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
window.BOOKS.ff53 = book0;
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), to(1));
})();
