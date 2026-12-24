/* Dave Morris and Jamie Thomson, The War-Torn Kingdom (Fabled Lands 1, 1995). Sections 1 to 680.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by flg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const ep = (n, why, o) => Object.assign({t:'ep', n, why}, o||{});
const heal = why => ({t:'ep', n:999, full:true, why});
const gold = (n, why) => ({t:'gold', n, why});
const pay = (n, why) => ({t:'gold', n:-n, why});
const item = (...n) => ({t:'item', n});
const drop = (...n) => ({t:'drop', n});
const cw = (...n) => ({t:'cw', n}), uncw = (...n) => ({t:'uncw', n});
const title = n => ({t:'title', n}), bless = n => ({t:'bless', n}), unbless = n => ({t:'unbless', n});
const god = n => ({t:'god', n}), res = (sec, at) => ({t:'res', sec, at});
const ill = (n, m, k) => ({t:'ill', n, m, k}), cure = (k, n) => ({t:'cure', k, n});
const abil = (k, n, why) => ({t:'abilAdd', k, n, why});
const tick = sec => ({t:'tick', sec});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
/* an ability roll: two dice + the ability, more than the Difficulty succeeds */
const AR = (a, d, y, n, o) => Object.assign({t:'abil', a, d, y:A(y), n:A(n)}, o||{});
/* plain dice: rows [lo, hi, steps] */
const roll = (q, n, rows, o) => Object.assign({t:'roll', q, n, tbl:(rows||[]).map(r => [r[0], r[1], A(r[2])])}, o||{});
/* a roll against your Rank: at or under your Rank goes to yes */
const vsRank = (q, n, yes, no, o) => Object.assign({t:'roll', q, n, cmp:'rank', yes:A(yes), no:A(no)}, o||{});
/* a fight: foes [name, COMBAT, Defense, Stamina]; win, lose (else death); seq: one at a time */
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes}, o||{}); for(const k of ['win','lose','after']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); if(f.stop) f.stop = [f.stop[0], A(f.stop[1])]; return f; };
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const die = x => ({t:'die', x});
const lose = (n, q, o) => Object.assign({t:'lose', n, q}, o||{});
const rank = () => ({t:'rank'});
const away = (bk, sec, back) => ({t:'away', book:bk, sec, back:back!=null ? String(back) : undefined});
const num = (q, k, o) => Object.assign({t:'num', q, k}, o||{});
const pick = (q, o, x) => Object.assign({t:'pick', q, o}, x||{});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const opt = (q, ...o) => ch(q, ...o.map(x => [x[0], A(x[1]), x[2]]), ['Leave it', []]);
const take = (...its) => its.map(x => opt(`Take the ${String(x).replace(/\s*\(.*$/, '')}?`, ['Take it', item(x)]));
const CW = n => 'cw:' + n;
const BOG = 'Over the Blood-Dark Sea', CGG = 'Cities of Gold and Glory', PHD = 'The Plains of Howling Darkness', CHF = 'The Court of Hidden Faces', LRS = 'Lords of the Rising Sun';
/* market rows: [name, to buy, to sell, kind, weapon bonus, group] */
const ARM = (b1, b2, b3, b4, b5, b6) => [['Leather (Defense +1)', ...b1, 'armor'], ['Ring mail (Defense +2)', ...b2, 'armor'], ['Chain mail (Defense +3)', ...b3, 'armor'], ['Splint armor (Defense +4)', ...b4, 'armor'], ['Plate armor (Defense +5)', ...b5, 'armor'], ['Heavy plate (Defense +6)', ...b6, 'armor']].map(r => [...r.slice(0, 4), 0, 'Armor']);
const WPN = (w0, w1, w2, w3) => [['A weapon without COMBAT bonus', ...w0, 'weapon', 0], ['A weapon with COMBAT +1', ...w1, 'weapon', 1], ['A weapon with COMBAT +2', ...w2, 'weapon', 2], ['A weapon with COMBAT +3', ...w3, 'weapon', 3]].map(r => [...r, 'Weapons']);
const ROW = (grp, n, b, s) => [n, b, s, 'item', 0, grp];
const shop = (rows, then, o) => Object.assign({t:'shop', rows, weapon:rows.some(r => r[3] === 'weapon'), then:A(then)}, o||{});
const X = null;
const harbor = (o, then) => Object.assign({t:'harbor', then:A(then)}, o);
const CARGO = (fu, gr, me, mi, sp, te, ti) => ({Furs:fu, Grain:gr, Metals:me, Minerals:mi, Spices:sp, Textiles:te, Timber:ti});
def(1, to(20));
def(2, iff('has:coded missive', [to(676)], [iff(CW('Deliver'), [to(98)], [to(474)])]));
def(3, ch('The foothills of the Spine of Harkun.', ['Investigate the cave', 665], ['East to the Citadel of Velis Corin', 271], ['South into the wilderness', 276]));
def(4, gold(100, 'the high priest\'s reward'), item('trident (COMBAT +1)'), to(220));
def(5, iff('has:climbing gear', [to(652)], [AR('SCOUTING', 10, 652, 529)]));
def(6, gold(60, 'in the chest'), take('mandolin (CHARISMA +1)', 'potion of healing', 'scroll of Ebron'), to(10));
def(7, to(110));
def(8, to(10));
def(9, iff(CW('Altitude'), [to(272)], [opt('Take up the quest to free Sul Veneris?', ['Take it up', cw('Altitude')]), to(100)]));
const YP = () => ch('Yellowport.', ['Seek an audience with the provost marshal', 523], ['Visit the market', 30], ['Visit the harbormaster', 555], ['Go to the merchants\u2019 guild', 405],
  ['Explore the city by day', 302], ['Explore the city by night', 442], ['Visit your town house', 300, 'house:Yellowport'], ['Buy a town house here (200 Shards)', [fn('buyHouse', {city:'Yellowport'}), to(10)], ['!house:Yellowport', 'gold>=200']],
  ['Visit the Gold Dust Tavern', 506], ['Visit the temple of Maka', 141], ['Visit the temple of Elnir', 316], ['Visit the temple of Alvir and Valmir', 220], ['Visit the temple of Tyrnai', 526],
  ['Take the Book of the Seven Sages to Pyletes', 40, [CW('Artefact'), 'has:Book of the Seven Sages']], ['Go down the sewers by the old well', 460, 'f:sewers'],
  ['Travel north-east toward Venefax', 621], ['Head north-west to Trefoille', 233], ['Follow the Stinking River north', 82], ['Strike out north-west across country', 558]);
def(10, iff(CW('Assassin'), [to(50)], [fn('visit', {city:'Yellowport', box:4}), iff('arrived4', [to(273)], [YP()])]));
def(11, to(65));
def(12, iff(CW('Anchor'), [to(116)], [to(238)]));
def(13, iff('rank>=4', [away(BOG, 55, 507)], [ch('The first mate advises against the Violet Ocean.', ['Take his advice', 507], ['Insist: a CHARISMA roll (Difficulty 12) to make the crew follow you', [AR('CHARISMA', 12, [away(BOG, 55, 507)], [to(507)])]])]));
def(14, ep(-5, 'a stab in the back'), fight([['Thug', 3, 6, 13]], {win:476}));
def(15, iff('title:Protector of Sokara', [to(542)], [ch('Three drunken officers shove you.', ['Step out of the way', 44], ['Return the insult', 266])]));
def(16, iff('ticked', [to(251)], [tick(), iff(CW('Avenge'), [to(648)], [pick('Choose up to three treasures from the hoard', [['Enchanted sword (COMBAT +3)', [item('enchanted sword (COMBAT +3)')]], ['Plate armor (Defense +5)', [item('plate armor (Defense +5)')]], ['Ebony wand (MAGIC +2)', [item('ebony wand (MAGIC +2)')]], ['500 Shards', [gold(500, 'from the hoard')]], ['Magic mandolin (CHARISMA +2)', [item('magic mandolin (CHARISMA +2)')]], ['Gold compass (SCOUTING +2)', [item('gold compass (SCOUTING +2)')]], ['Magic lockpicks (THIEVERY +2)', [item('magic lockpicks (THIEVERY +2)')]], ['Silver holy symbol (SANCTITY +2)', [item('silver holy symbol (SANCTITY +2)')]]], {max:3}), to(135)])]));
def(17, AR('SANCTITY', 9, 626, 268));
def(18, gold(15, 'the militia\'s whip-round'), to(10));
def(19, fn('winGear'), tick(), iff('ticks>=3', [cw('Anvil')]), item('sword'), item('heavy plate (Defense +6)'), to(276));
def(20, ch('The old man will show you the Gates of the World.', ['Follow him', 192], ['Explore the coast', 128], ['Head into the nearby forest', 257]));
def(21, ch('A knife-wielding thug.', ['Talk your way out: a CHARISMA roll (Difficulty 8)', [AR('CHARISMA', 8, [note('He leaves, confused.'), to(10)], [fight([['Thug', 4, 7, 6]], {win:[gold(15, 'on the thug'), to(10)], lose:[fn('setStam', {n:1}), fn('rob', {n:50}), to(10)]})])]], ['Fight him', [fight([['Thug', 4, 7, 6]], {win:[gold(15, 'on the thug'), to(10)], lose:[fn('setStam', {n:1}), fn('rob', {n:50}), to(10)]})]]));
def(22, AR('COMBAT', 9, 539, 647));
def(23, ch('The grave-cold ones warn you back.', ['Attack them', 479], ['Call on your god to banish them', 520]));
def(24, AR('MAGIC', 12, 644, 208));
def(25, iff(CW('Artery'), [to(399)], [opt('Accept the mission to kill the Governor of Yellowport?', ['Accept it', cw('Ambuscade')]), to(474)]));
def(26, away(BOG, 100));
def(27, to(10));
def(28, ch('The ghost horses vanish into the hill.', ['North across country', 560], ['East to the road', 588], ['To Trefoille', 250], ['To Marlock City', 100], ['West toward the River Grimm', 99]));
def(29, roll('Your voyage in the coastal waters by Yellowport', 2, [[2, 4, 613], [5, 9, 439], [10, 12, 165]]));
const MKT_YP = [...ARM([50, 45], [100, 90], [200, 180], [X, 360], [X, 720], [X, 1440]), ...WPN([50, 40], [250, 200], [X, 400], [X, 800]),
  ROW('Magical equipment', 'Amber wand (MAGIC +1)', 500, 400), ROW('Magical equipment', 'Ebony wand (MAGIC +2)', X, 800), ROW('Magical equipment', 'Cobalt wand (MAGIC +3)', X, 1600),
  ROW('Other items', 'Mandolin (CHARISMA +1)', 300, 270), ROW('Other items', 'Lockpicks (THIEVERY +1)', 300, 270), ROW('Other items', 'Holy symbol (SANCTITY +1)', 200, 100), ROW('Other items', 'Compass (SCOUTING +1)', 500, 450),
  ROW('Other items', 'Rope', 50, 45), ROW('Other items', 'Lantern', 100, 90), ROW('Other items', 'Climbing gear', 100, 90), ROW('Other items', 'Bag of pearls', X, 100), ROW('Other items', 'Rat poison', 60, 50), ROW('Other items', 'Silver nugget', X, 200)];
def(30, shop(MKT_YP, [], {q:'The market of Yellowport'}), ch('A trader sells and buys treasure maps.', ['Buy the treasure map (200 Shards) and read it at 200', [pay(200, 'the treasure map'), item('treasure map'), flag('ret', '30'), to(200)], 'gold>=200'], ['Sell him a treasure map (150 Shards)', [drop('treasure map'), gold(150, 'the old map'), to(30)], 'has:treasure map'], ['Return to the city center', 10]));
def(31, cw('Aklar'), to(510));
def(32, iff(CW('Artefact'), [to(406)], [to(492)]));
def(33, ch('Arrange resurrection at the temple of Tyrnai?', ['Arrange it: 200 Shards (an initiate)', [pay(200, 'resurrection'), res(640, 'Temple of Tyrnai, The War-Torn Kingdom 640'), to(282)], ['god:Tyrnai', 'gold>=200']], ['Arrange it: 800 Shards', [pay(800, 'resurrection'), res(640, 'Temple of Tyrnai, The War-Torn Kingdom 640'), to(282)], ['!god:Tyrnai', 'gold>=800']], ['Not now', 282]));
def(34, ep(-4, 'the fall'), to(658));
def(35, ch('The Shadar Tor on the windswept cliff.', ['Examine the runes', 515], ['Go down to the beach', 97], ['Take the road to Trefoille', 602], ['Take the road to Marlock City', 166]));
def(36, ep(-4, 'lost in the forest'), to(128));
def(37, take('bag of pearls'), to(507));
def(38, iff('bless:Safety from Storms|has:conch of safety from storms', [fn('stormSafe'), to(209)], [roll('The storm: one die for a barque, two for a brigantine, three for a galleon', 'ship', [[-9, 3, 325], [4, 5, 397], [6, 99, 209]], {mods:[[1, 'crew:good', 'a good crew'], [2, 'crew:excellent', 'an excellent crew']]})]));
def(39, AR('SCOUTING', 9, 194, 465));
def(40, pick('Pyletes\u2019 reward: add 1 to the ability of your choice', 'abilities', {n:1, why:'the secret learning of Molhern'}), title('Illuminate of Molhern'), uncw('Artefact'), drop('Book of the Seven Sages'), to(10));
def(41, ch('The golden net lies at the idol\u2019s feet.', ['Swim back to the Shadar Tor', 35], ['Fight your way to the golden net', 121], ['Trust your magical prowess', 592], ['Rack your memory for a solution', 487]));
def(42, note('Fight both ratmen as one. Rat poison on your weapon adds 3 to your dice (it is used up).'), iff('has:rat poison', [ch('Use your rat poison?', ['Use it (+3)', [drop('rat poison'), fight([['Two Ratmen', 6, 9, 9]], {add:3, win:423, lose:308})]], ['Keep it', [fight([['Two Ratmen', 6, 9, 9]], {win:423, lose:308})]])], [fight([['Two Ratmen', 6, 9, 9]], {win:423, lose:308})]));
def(43, fight([['Tomb Guardian', 6, 8, 12]], {win:490}));
def(44, to(100));
def(45, ep(-4, 'the ghoul\'s bite'), ill('Ghoulbite', {SANCTITY:-1, COMBAT:-1, CHARISMA:-1}, 'disease'), ch('The ghoul lunges again.', ['Fight it', 617], ['Invoke the power of the gods', 144], ['Use salt and iron filings', 303, 'has:salt and iron filings']));
def(46, uncw('Almanac', 'Brush', 'Eldritch'), {t:'invest', guild:'Yellowport', then:A(405)});
def(47, ch('The Forest of Larun.', ['Venture deeper into the forest', 596], ['North to the Bronze Hills', 110], ['West to the River Grimm', 333], ['South into the countryside', 560], ['East to the road', 387]));
def(48, opt('Take up the warden\u2019s mission to destroy the ghoul?', ['Take it up', cw('Ague')]), to(100));
def(49, ep(-3, 'an arrow in your leg'), roll('The descent with a wounded leg', 1, [[1, 3, 529], [4, 99, 474]], {mods:[[1, 'has:climbing gear', 'climbing gear']]}));
def(50, to(10));
def(51, roll('The battle with the war galley: your Rank is added', 'warrior', [[-99, 4, 680], [5, 9, [{t:'roll', q:'A crushing defeat: lose 1 to 6 Stamina', n:1, hurt:true, why:'the crushing defeat', tbl:[[1, 6, A(153)]]}]], [10, 13, 242], [14, 99, 62]], {addRank:true, mods:[[-2, 'crew:poor', 'a poor crew'], [2, 'crew:good', 'a good crew'], [3, 'crew:excellent', 'an excellent crew']]}));
def(52, fn('blessing', {k:'SCOUTING', cost:[10, 25], god:'Lacuna'}), to(544));
def(53, take('ink sac'), gold(15, 'the coral jewelry'), ch('Back up to the clifftop tor.', ['Take the road to Trefoille', 602], ['Take the road to Marlock City', 166]));
def(54, to(365));
def(55, fight([['Cultist', 3, 5, 7]], {win:[item('bag of pearls'), to(10)]}));
def(56, ch('A strange cone-shaped metal craft.', ['Enter the strange craft', 496], ['Leave it and sail on', 85]));
def(57, to(10));
def(58, take('flame opal eye'), gold(25, 'on his body'), uncw('Barnacle'), to(400));
def(59, take('verdigris key'), ch('The hidden room behind the bookcase.', ['Leave at once', 10], ['Go upstairs to find Lauria', 386], ['Wait for her to return', 534]));
const NE = () => ch('The wild country of north-east Sokara.', ['North', 518], ['South', 458], ['West', 201]);
def(60, roll('The wild country of north-east Sokara', 1, [[1, 2, [ep(-2, 'an animal trap')]], [3, 4, [note('Nothing happens.')]], [5, 6, [fight([['Wolf', 3, 5, 7]], {win:[item('wolf pelt')]})]]]), NE());
def(61, title('Unspeakable Cultist'), abil('SANCTITY', -1, 'joining the Cult of Badogor'), to(10));
def(62, gold(100, 'the galley captain\'s chest, after the crew\'s share'), take('officer\'s pass'), to(439));
def(63, iff(CW('Attar'), [to(578)], [ch('The villagers plead for help.', ['Help them', 600], ['Refuse to help', 427])]));
def(64, ep(-5, 'the exploding chest'), take('scroll of Ebron'), to(10));
def(65, ch('The three stone gates.', ['Explore the coastline', 128], ['Head into the forest', 257], ['Step through the Yellowport arch', 8], ['Step through the Marlock City arch', 180], ['Step through the Wishport arch', 330]));
def(66, ch('The hill wall looms ahead.', ['Hold on', 17], ['Leap off', 28]));
const LOSTSEA = n => def(n, fn('loseCargo', {n:1}), to(90));
LOSTSEA(67);
def(68, ch('Renounce the Twin Gods?', ['Renounce: pay 30 Shards', [pay(30, 'compensation'), god(''), to(154)], ['god:Alvir and Valmir', 'gold>=30']], ['Change your mind', 154]));
def(69, ch('Renounce Tyrnai?', ['Renounce: pay 50 Shards and take the Wrathful Blow', [pay(50, 'the warrior priests'), god(''), ep(-1, 'the Wrathful Blow'), fn('cancelRes', {sec:'640'}), to(526)], ['god:Tyrnai', 'gold>=50']], ['Change your mind', 526]));
LOSTSEA(70);
def(71, iff(CW('Ague'), [to(517)], [ch('The temple of Nagil.', ['Become an initiate', 409], ['Renounce worship', 187], ['Make resurrection arrangements', 478], ['Visit the warden', 48], ['Leave the temple', 100])]));
def(72, ch('You shrug off the gas.', ['Attack the beast', 371], ['Run off', 527]));
def(73, fn('blessing', {k:'CHARISMA', cost:[10, 25], god:'Elnir'}), to(568));
def(74, pay(15, 'the fisherman'), to(10));
def(75, opt('Take up the mission for the Temple of Sig?', ['Take it up', cw('Armour')]), to(235));
def(76, gold(25, 'on the officers'), take('officer\'s pass'), to(100));
def(77, fn('cureAt', {cost:[30, 75], god:'Maka', k:['poison', 'disease']}), to(141));
def(78, AR('SCOUTING', 10, 524, 415));
def(79, AR('SCOUTING', 14, 224, 381));
def(80, ch('The pickpocket makes an offer.', ['Accept her offer', 425], ['Refuse and leave', 10]));
def(81, fight([['Golem', 5, 10, 10]], {win:94, lose:488}));
def(82, roll('Following the Stinking River', 1, [[1, 2, [ill('Golden insect sting', {COMBAT:-1}, 'poison')]], [3, 4, [note('Nothing happens.')]], [5, 6, [item('smolder fish')]]]),
  ch('The Stinking River.', ['Follow the river north', 310], ['Follow the river south to Yellowport', 10], ['Go west to the road', 558], ['Go east into the countryside', 278]));
LOSTSEA(83);
def(84, ch('Your ship awaits.', ['Go ashore', 142], ['Set sail', 222]));
def(85, ch('Sailing around Scorpion Bight.', ['Sail north along the coast', 190], ['Sail west toward Yellowport', 29], ['Sail east into the Sea of Whispers', 136], ['Sail south into the Violet Ocean', 416], ['Go ashore at Scorpion Bight', 176]));
def(86, ch('The temple of the Three Fortunes.', ['Become an initiate', 258], ['Renounce worship', 573], ['Seek a blessing', 603], ['Leave the temple', 400]));
def(87, roll('The road between Blessed Springs and Venefax', 1, [[1, 2, [fight([['Mad pilgrim', 3, 5, 6]], {win:[item('staff')]})]], [3, 4, [note('Nothing happens.')]], [5, 6, [bless('Safety from Storms')]]]),
  ch('The pilgrims\u2019 road.', ['Go to Blessed Springs', 510], ['Go to Venefax', 427], ['Go north into the countryside', 548]));
def(88, fn('investRoll', {guild:'Marlock City'}), to(104));
def(89, gold(300, 'the gems'), to(507));
def(90, AR('SCOUTING', 10, 633, 484));
def(91, fn('gamble', {max:20}), iff('ticked', [to(100)], [tick(), to(109)]));
def(92, gold(25, 'on the body'), take('flame opal eye'), uncw('Barnacle'), to(400));
def(93, iff(CW('Azure'), [to(359)], [ch('The mad beggar.', ['Ignore him and return to the city center', 10], ['Give him 5 Shards', [pay(5, 'the beggar'), to(227)], 'gold>=5'], ['Bless him', 632])]));
def(94, AR('THIEVERY', 12, 509, 228));
def(95, to(10));
def(96, fight([['First Militiaman', 4, 7, 5], ['Second Militiaman', 4, 7, 4], ['Third Militiaman', 4, 7, 5]], {seq:1, win:432, stop:['Surrender', 218]}));
def(97, AR('SANCTITY', 10, 584, 159));
def(98, to(474));
def(99, ch('The east bank of the River Grimm.', ['Cross the bridge to Conflass', [away(CGG, 168, 99)]], ['Ford the river to the south', [away(CGG, 306, 99)]], ['Follow the river north', 333], ['Head for the Curstmoor', 175], ['Head toward Devil\u2019s Peak', 560], ['Go south to the mouth of the river', 579], ['Go to Marlock City', 100]));
def(100, fn('visit', {city:'Marlock City'}), ch('Marlock City.', ['Visit the Three Rings Tavern', 158], ['Visit the temple of Alvir and Valmir', 154], ['Visit the temple of Nagil', 71], ['Visit the temple of Sig', 235], ['Visit the temple of Elnir', 568], ['Visit the market', 396], ['Visit the harbormaster', 142], ['Go to the merchants\u2019 guild', 571], ['Explore the city', 138],
  ['Visit your town house', 434, 'house:Marlock City'], ['Buy a town house here (200 Shards)', [fn('buyHouse', {city:'Marlock City'}), to(100)], ['!house:Marlock City', 'gold>=200']], ['Visit the House of Priests', 535], ['Visit the general\u2019s palace', 601],
  ['Travel east toward Trefoille', 377], ['Head south-east toward the Shadar Tor', 166], ['Follow the River Grimm north', 99], ['Journey north into the Curstmoor', 175], ['Head west to the River Grimm delta', 579]));
def(101, AR('COMBAT', 13, [ep(-4, 'fighting your way out'), to(10)], 204));
def(102, iff(CW('Defend'), [to(655)], [iff('has:coded missive', [to(677)], [to(100)])]));
def(103, away(BOG, 99));
def(104, uncw('Almanac', 'Brush', 'Eldritch'), {t:'invest', guild:'Marlock City', then:A(571)});
def(105, unflag('scorpHurt'), fight([['Scorpion Shaman', 5, 8, 9]], {win:532, hurtFlag:'scorpHurt'}));
def(106, AR('MAGIC', 10, 306, 489));
def(107, fn('blessing', {k:'COMBAT', cost:[10, 25], god:'Tyrnai'}), to(282));
def(108, AR('CHARISMA', 11, 132, 457));
def(109, ch('The scholar on a winning streak.', ['Wait and follow the scholar', 540], ['Return to the city center', 100]));
def(110, ch('The Bronze Hills.', ['Pay 50 Shards and mine for silver', [pay(50, 'an hour in the silver mine'), to(668)], 'gold>=50'], ['Go to Caran Baru', 400], ['South into the Forest of Larun', 47], ['West to the River Grimm', 333], ['North-west to the Western Wilderness', 276]));
def(111, ch('Your arcane knowledge fails you.', ['Fight your way to the golden net', 121], ['Swim back to the Shadar Tor', 35]));
def(112, ch('The merchants\u2019 guild of Caran Baru.', ['Deposit or withdraw money', [flag('bankAt', 'Caran Baru'), to(605)]], ['Return to the town center', 400]));
def(113, iff(CW('Armour'), [to(550)], [iff('prof:Rogue', [to(75)], [to(235)])]));
def(114, heal('the chief administrator'), fn('cureOne', {k:['disease', 'poison']}), to(100));
def(115, ch('The temple of Nagil\u2019s quest.', ['Look for the escaped ghoul', 446, CW('Ague')], ['Not now, or already done', 226]));
def(116, iff('ticked', [to(322)], [tick(), to(547)]));
def(117, AR('CHARISMA', 11, 149, 468));
def(118, iff(CW('Ashen'), [to(351)], [to(565)]));
def(119, cw('Ashen'), AR('COMBAT', 12, 588, 96));
def(120, roll('Coastal waters off the Shadar Tor', 2, [[2, 4, 324], [5, 9, 559], [10, 12, 207]]));
def(121, fight([['First Repulsive One', 4, 6, 10], ['Second Repulsive One', 3, 5, 10], ['Third Repulsive One', 4, 6, 10]], {seq:1, add:-1, note:'You subtract 1 from your rolls: you are unused to fighting underwater.', win:213}));
def(122, iff(CW('Acid'), [to(543)], [iff('has:copper amulet', [to(384)], [flag('sewers'), note('Whenever you are in Yellowport you may go down the sewers (460): that option is now in the list at 10.'), ch('The guildmaster\u2019s mission.', ['Go down the sewers straight away', 460], ['Return to the city center', 10])])]));
def(123, ch('The ford on the River Grimm.', ['Pay 1 Shard to cross', [pay(1, 'the ford'), away(CGG, 53, 123)], 'gold>=1'], ['Swim across: a SCOUTING roll (Difficulty 10)', [AR('SCOUTING', 10, [away(CGG, 53, 123)], [away(CGG, 76, 123)])]], ['East into the wilderness', 276], ['North to the mountains', 3], ['Follow the riverbank south', 333]));
def(124, iff('bless:Safety from Storms|has:conch of safety from storms', [fn('stormSafe'), to(420)], [roll('The storm: one die for a barque, two for a brigantine, three for a galleon', 'ship', [[-9, 3, 346], [4, 5, 583], [6, 99, 420]], {mods:[[1, 'crew:good', 'a good crew'], [2, 'crew:excellent', 'an excellent crew']]})]));
def(125, to(10));
def(126, iff(CW('Aloft'), [to(199)], [AR('SANCTITY', 12, 421, 210)]));
def(127, AR('THIEVERY', 9, 269, 183));
def(128, to(195));
def(129, ch('Someone whispers from the shadows.', ['Go over to him', 641], ['Ignore him and leave', 100]));
def(130, iff(CW('Axe'), [to(521)], [to(276)]));
def(131, to(85));
def(132, AR('SANCTITY', 11, 413, 307));
def(133, to(100));
def(134, to(235));
def(135, ch('Cadmium, on the Lake of the Sea Dragon.', ['Talk to a fisherman', 382], ['Visit the local market', 292], ['Hire a boat and go fishing', 203], ['Go north to the Coldbleak Mountains', 474], ['North-east into the farmlands', 548], ['South-east into open countryside', 278], ['South, following the Stinking River', 576], ['West along the road', 387]));
def(136, roll('The Sea of Whispers', 2, [[2, 4, 639], [5, 7, 507], [8, 10, 337], [11, 12, 108]]));
def(137, to(559));
def(138, iff(CW('Ague'), [to(115)], [ch('The streets of Marlock City.', ['Explore the Barracks area', 15], ['Visit the Street of Entertainers', 129], ['Enter the residential quarter', 619])]));
def(139, vsRank('Escape into the night: one die, less 1, at or under your Rank', 1, 295, 663, {add:-1, addWhy:'less 1'}));
def(140, to(10));
def(141, ch('The temple of Maka.', ['Become an initiate', 368], ['Renounce her worship', 261], ['Seek a blessing', 481], ['Ask to be cured of disease or poison', 77], ['Leave the temple', 10]));
const SHIPS3 = {Barque:250, Brigantine:450, Galleon:900}, CREWUP = [50, 100, 150];
def(142, harbor({port:'Marlock City', q:'The harbormaster of Marlock City', ships:SHIPS3, crewUp:CREWUP, crew0:'average',
  pass:[['Yellowport', 10, 372], ['Wishport', 15, 455], ['Sorcerer\u2019s Isle', 30, 234], ['Copper Island', 30, 424]],
  cargo:CARGO([190, 180], [190, 180], [700, 635], [500, 460], [820, 760], [325, 285], [190, 180])}, []),
  ch('Leaving the harbormaster.', ['Go to your ship and set sail', [fn('board', {port:'Marlock City'}), to(84)], 'shipHere'], ['Go to the city center', 100]));
def(143, ch('Renounce Elnir?', ['Renounce: pay 40 Shards', [pay(40, 'compensation'), god(''), to(316)], ['god:Elnir', 'gold>=40']], ['Change your mind', 316]));
def(144, AR('SANCTITY', 10, 223, 289));
def(145, fn('poison', {}), fight([['King Skabb', 5, 7, 10]], {addIf:[3, 'f:poisoned'], win:[unflag('poisoned'), to(554)]}));
def(146, cw('Axe'), to(412));
def(147, iff('prof:Troubadour', [to(469)], [to(100)]));
def(148, cw('Apple'), to(358));
def(149, ch('The one-eared pirate wants 10 Shards.', ['Pay the money', [pay(10, 'the informer'), to(533)], 'gold>=10'], ['Refuse to pay', 468]));
def(150, pay(10, 'a berth'), to(100));
def(151, to(244));
def(152, iff(CW('Attar'), [to(623)], [shop([...ARM([50, 45], [X, 90], [X, X], [X, X], [X, X], [X, X]).slice(0, 2), ...WPN([50, 40], [X, 200], [X, X], [X, X]).slice(0, 2), ROW('Other items', 'Rope', 50, 45), ROW('Other items', 'Lantern', 100, 90), ROW('Other items', 'Climbing gear', 100, 90), ROW('Other items', 'Scorpion antidote', 100, 90)], 427, {q:'The Venefax Market'})]));
def(153, fn('loseAll', {gold:1, cargo:1}), to(439));
def(154, ch('The temple of Alvir and Valmir.', ['Become an initiate', 343], ['Renounce their worship', 68], ['Seek a blessing', 275], ['Leave the temple', 100]));
def(155, ch('Aboard your ship in the bay.', ['Set sail into the Sea of Whispers', [fn('board', {port:'Trading Post'}), to(136)]], ['Return to the Trading Post', 195]));
def(156, to(100));
def(157, {t:'gold', n:0, all:true, why:'robbed'}, fn('setStam', {n:3}), to(10));
def(158, fn('inn', {cost:1}), ch('The Three Rings Tavern.', ['Pay 3 more Shards and buy some drinks', [pay(3, 'drinks'), to(147)], 'gold>=3'], ['Leave the tavern', 100]));
def(159, fn('loseItems'), to(10));
def(160, iff('ticked', [to(461)], [tick(), AR('MAGIC', 10, 674, 309)]));
def(161, {t:'gold', n:0, all:true, why:'taken by the guards'}, fn('loseItems'), to(454));
def(162, AR('THIEVERY', 12, 509, 228));
def(163, to(100));
def(164, ch('Which roll do you make (Difficulty 11)?', ['SCOUTING', [AR('SCOUTING', 11, 247, 42)]], ['THIEVERY', [AR('THIEVERY', 11, 247, 42)]]));
def(165, ch('The war galley wants to inspect you.', ['Let them', 552], ['Try to escape', 444]));
def(166, roll('The refugees\u2019 road', 1, [[1, 1, [pay(10, 'a pickpocket')]], [2, 2, [iff('rul:r166=b', [note('Nothing happens.')], [pay(10, 'a pickpocket')])]], [3, 4, [note('Nothing happens.')]], [5, 6, [item('lantern')]]]),
  ch('The road between Marlock City and the Shadar Tor.', ['Go to Marlock City', 100], ['Head for the Shadar Tor', 35]));
def(167, to(474));
def(168, vsRank('Run for your life: one die, less 1, at or under your Rank', 1, 395, 551, {add:-1, addWhy:'less 1'}));
def(169, iff('ticked', [to(443)], [tick(), ch('The Sokarans chase two pirate ships.', ['Help the Sokarans', 286], ['Help the pirates', 394], ['Ignore the battle', 443])]));
def(170, fn('initiate', {god:'Lacuna', cost:60}), to(615));
def(171, to(671));
def(172, item('vial of yellow dust'), to(100));
def(173, to(510));
def(174, fight([['Gorlock', 4, 6, 7]], {win:315}));
def(175, iff('ticked', [to(673)], [tick(), ch('Ghostly horses streak toward you.', ['Get out of their way', 390], ['Mount one of them', 66])]));
def(176, ch('The crew will not go ashore here, nor wait for you.', ['Go ashore: your ship sails to Yellowport to wait for you', [fn('shipTo', {port:'Yellowport'}), to(32)]], ['Stay aboard', 85]));
def(177, fn('houseRoll', {city:'Caran Baru'}), {t:'house', city:'Caran Baru', then:A(400)});
def(178, AR('THIEVERY', 10, 635, 198));
def(179, to(474));
def(180, to(100));
def(181, fn('inn', {cost:1}), to(195));
def(182, fn('sink'), roll('Save yourself: two dice; more than your Rank and you drown', 2, [], {cmp:'rank', yes:[{t:'roll', q:'Lose one die of Stamina', n:1, hurt:true, why:'the swim to shore', tbl:[[1, 6, A(591)]]}], no:[to(680)]}));
def(183, to(308));
def(184, fn('inn', {cost:1}), ch('The Blue Griffon Tavern.', ['Find Yanryt the Son', 451, CW('Axe') + '|has:black dragon shield'], ['Spend 3 Shards buying drinks and listen for rumors', [pay(3, 'drinks all round'), to(341)], ['!' + CW('Axe'), '!has:black dragon shield', 'gold>=3']], ['Return to the town center', 400]));
def(185, gold(60, 'the captain\'s levy'), to(439));
def(186, drop('leash'), gold(75, 'the slave'), to(400));
def(187, ch('Renounce Nagil?', ['Renounce (no fee, and any resurrection deal is lost)', [god(''), res(null), to(100)], 'god:Nagil'], ['Reconsider', 100]));
def(188, to(118));
def(189, ch('Your knowledge of sea creatures fails you.', ['Swim back to the Shadar Tor', 35], ['Fight your way to the golden net', 121], ['Try magic', 592]));
def(190, roll('The coast off Blessed Springs and Fort Brilon', 2, [[2, 4, 38], [5, 9, 209], [10, 12, 504]]));
def(191, opt('Take the provost marshal\u2019s mission to slay Nergan Corin?', ['Take it', cw('Artery')]), iff(CW('Ambuscade'), [to(375)], [to(10)]));
def(192, to(65));
def(193, to(621));
def(194, fight([['Ker\u2019ilk', 4, 9, 8]], {win:519}));
def(195, cw('Aspen'), ch('The Trading Post.', ['Visit the shrine to Lacuna', 544], ['Visit the market', 452], ['Visit the quayside', 332], ['Visit the Green Man Inn', 181], ['Climb the hill that overlooks the town', 11], ['Go inland, into the Old Forest', 257]));
def(196, iff('f:ghoulHurt', [ill('Ghoulbite', {SANCTITY:-1, COMBAT:-1, CHARISMA:-1}, 'disease')]), unflag('ghoulHurt'), item('ghoul\'s head'), to(100));
def(197, fn('blessing', {k:'THIEVERY', cost:[10, 30], god:'Sig'}), to(235));
def(198, {t:'gold', n:0, all:true, why:'your pouch is stolen'}, to(10));
def(199, iff('ticked', [to(634)], [tick(), fight([['Storm Demon', 3, 6, 8]], {win:[gold(200, 'the clear blue jewel'), to(658)]})]));
def(200, note('The map of the Forest of the Forsaken is for Cities of Gold and Glory; keep it while you hold the treasure map.'), iff('f:ret', [unflag('ret'), to(30)], [to(30)]));
def(201, ch('The road between the citadel and Caran Baru.', ['Head for the citadel', 271], ['Go south to Caran Baru', 400], ['Head west', 276], ['Head east', 60]));
def(202, ch('Great King Skabb on his throne.', ['Charge in to the attack', 428], ['Sneak in to assassinate the king', 595], ['Use sorcery to get close to Skabb', 24], ['Bluff your way in', 336]));
def(203, ch('Hire a fishing boat for 15 Shards a day?', ['Pay 15 Shards and go fishing', [pay(15, 'the boat'), to(267)], 'gold>=15'], ['Don\u2019t go fishing', 135]));
def(204, die('The cannibal cultists of Badogor have you for dinner.'));
def(205, ch('The rune-spell lets you breathe underwater.', ['Use the spell and swim out to sea', 493], ['Go down to the beach', 97], ['Take the road to Trefoille', 602], ['Take the road to Marlock City', 166]));
def(206, to(507));
def(207, iff('ticked', [to(137)], [tick(), ch('A crippled merchant ship from the Feathered Lands.', ['Assist', 293], ['Attack', 464])]));
def(208, to(145));
def(209, ch('The coastal waters off Fort Brilon and Blessed Springs.', ['Sail north along the coast of Nerech', 249], ['Sail south to Scorpion Bay', 430], ['Sail east into the Sea of Whispers', 136]));
def(210, fight([['1st Storm Demon', 4, 7, 8], ['2nd Storm Demon', 4, 7, 8], ['3rd Storm Demon', 4, 7, 8]], {seq:1, win:54}));
def(211, AR('THIEVERY', 11, 58, 304));
def(212, {t:'gold', n:0, all:true, why:'dissolved in the acid'}, fn('loseItems'), to(31));
def(213, pick('Take up to three ink sacs', [['Take an ink sac', [item('ink sac')]], ['Take a second ink sac', [item('ink sac')]], ['Take a third ink sac', [item('ink sac')]]], {max:3}), gold(45, 'the coral jewelry'), item('golden net'),
  ch('Back at the Shadar Tor.', ['Take the road to Trefoille', 602], ['Take the road to Marlock City', 166]));
def(214, die('The ker\u2019ilk overwhelm you.'));
def(215, shop([...ARM([50, 45], [100, 90], [200, 180], [400, 360], [800, 720], [X, 1440]), ...WPN([50, 40], [250, 200], [500, 400], [X, 800]),
  ROW('Magical equipment', 'Amber wand (MAGIC +1)', 500, 400), ROW('Magical equipment', 'Ebony wand (MAGIC +2)', X, 800), ROW('Magical equipment', 'Cobalt wand (MAGIC +3)', X, 1600),
  ROW('Other items', 'Mandolin (CHARISMA +1)', 300, 270), ROW('Other items', 'Lockpicks (THIEVERY +1)', X, 270), ROW('Other items', 'Holy symbol (SANCTITY +1)', X, 100), ROW('Other items', 'Compass (SCOUTING +1)', 500, 400),
  ROW('Other items', 'Rope', 50, 45), ROW('Other items', 'Lantern', 100, 90), ROW('Other items', 'Climbing gear', 100, 90), ROW('Other items', 'Bag of pearls', X, 100), ROW('Other items', 'Rat poison', 60, 50), ROW('Other items', 'Silver nugget', X, 150)], 400, {q:'The market of Caran Baru'}));
def(216, vsRank('Out of the palace alive: one die, at or under your Rank', 1, 407, 566, {mods:[[-1, 'prof:Rogue/Troubadour/Wayfarer', 'your profession']]}));
def(217, AR('SANCTITY', 9, 356, 646));
def(218, {t:'gold', n:0, all:true, why:'taken by the militia'}, fn('loseItems'), to(454));
def(219, fn('sink'), roll('Save yourself: two dice; more than your Rank and you drown', 2, [], {cmp:'rank', yes:[{t:'roll', q:'Lose one die of Stamina', n:1, hurt:true, why:'the swim to shore', tbl:[[1, 6, A(436)]]}], no:[to(680)]}));
def(220, iff(CW('Anchor'), [to(531)], [ch('The temple of Alvir and Valmir.', ['Become an initiate', 294], ['Renounce worship', 624], ['Seek a blessing', 448], ['Talk to the high priest', 411], ['Leave the temple', 10])]));
def(221, vsRank('Flee the militia: one die, at or under your Rank', 1, 57, 252));
def(222, roll('Coastal waters near Marlock City', 2, [[2, 4, 124], [5, 9, 420], [10, 12, 169]]));
def(223, item('ghoul\'s head'), to(100));
def(224, to(580));
def(225, to(510));
def(226, ch('Marlock City by night.', ['Explore the barracks area', 15], ['Go to the Street of Entertainers', 129], ['Search the residential quarter', 619]));
def(227, ch('The beggar swallows your coins.', ['Bless him', 632], ['Head back to the city center', 10]));
def(228, ep(-5, 'the barbed spear'), item('gold chain mail of Tyrnai'), AR('SANCTITY', 8, 625, 279));
def(229, iff(['gold<1', 'bank<1'], [fn('ifBroke', {n:200})]), to(100));
def(230, flag('keepRing'), die('Captain Vorkung has you hanged.'));
def(231, ch('The figures leave footprints: no ghosts.', ['Step out and confront the figures', 23], ['Stay hidden and follow when they leave', 541]));
def(232, iff('ticked', [to(151)], [tick(), iff(CW('Anthem'), [to(285)], [to(480)])]));
def(233, iff('ticked', [to(412)], [tick(), iff('prof:Warrior', [to(146)], [to(567)])]));
def(234, ch('Sail to Dweomer on the Sorcerer\u2019s Isle (Over the Blood-Dark Sea)?', ['Go: pay 30 Shards', [pay(30, 'passage'), to(26)], 'gold>=30'], ['Not now', [fn('backHarbor')]]));
def(235, ch('The temple of Sig.', ['Seek an audience with the high priest', 113], ['Become an initiate', 437], ['Renounce worship', 563], ['Seek a blessing', 197], ['Leave the temple', 100]));
def(236, to(414));
def(237, AR('CHARISMA', 10, 391, 410, {mods:[[3, 'prof:Wayfarer', 'a Wayfarer'], [1, 'god:Lacuna', 'an initiate of Lacuna']]}));
def(238, fight([['Repulsive One', 5, 10, 10]], {add:-2, note:'You subtract 2 from your rolls: you are unused to fighting underwater.', win:53}));
def(239, iff(CW('Altitude'), [to(126)], [to(199)]));
def(240, to(100));
def(241, ch('Renounce Elnir?', ['Renounce: pay 40 Shards', [pay(40, 'compensation'), god(''), to(100)], ['god:Elnir', 'gold>=40']], ['Change your mind', 100]));
def(242, to(439));
def(243, ch('No hidden panels.', ['Go upstairs', 386], ['Wait downstairs', 534]));
def(244, ch('The foothills of the Spine of Harkun.', ['Climb upwards', 536], ['Head south', 518], ['Head east to Disaster Bay', 495], ['West to the citadel', 271]));
def(245, ch('You lose the footprints.', ['Follow the river north', 576], ['Follow the river south', 82], ['East into the countryside', 278], ['West to the main road', 558]));
def(246, iff('f:stoleMail', [to(467)], [ch('The temple of Tyrnai.', ['Become an initiate', 636], ['Renounce worship', 514], ['Seek a blessing', 107], ['Make resurrection arrangements', 33], ['Try to steal the chain mail', 305], ['Leave the temple', 400])]));
def(247, fn('poison', {}), fight([['Ratman', 3, 6, 6]], {addIf:[3, 'f:poisoned'], win:[unflag('poisoned'), to(423)], lose:[unflag('poisoned'), to(308)]}));
def(248, iff('has:willow staff', [to(319)], [to(195)]));
def(249, iff('rank>=4', [away(PHD, 50, 209)], [ch('The first mate advises against Nerech.', ['Take his advice', 209], ['Insist: a CHARISMA roll (Difficulty 11) to make the crew follow you', [AR('CHARISMA', 11, [away(PHD, 50, 209)], [to(209)])]])]));
def(250, ch('The ruins of Trefoille.', ['Visit Oliphard the Wizardly', 656, CW('Amends')], ['Take the road to the Shadar Tor', 602], ['Take the road to Marlock City', 377], ['Head into the Curstmoor', 175], ['Take the road north', 558], ['Take the road to Yellowport', 233]));
def(251, iff(CW('Avenge'), [to(622)], [gold(50, 'a pouch from the hoard'), to(135)]));
def(252, {t:'gold', n:0, all:true, why:'taken by the militia'}, fn('loseItems'), to(454));
def(253, ch('The ordeal of the silver daggers.', ['Submit to the ordeal', 313], ['Remain an initiate after all', 615]));
def(254, AR('CHARISMA', 9, 12, 281));
def(255, drop('royal ring'), gold(500, 'the provost marshal\'s reward'), title('Protector of Sokara'), rank(), to(10));
def(256, title('King\u2019s Champion'), gold(500, 'the king\'s gift'), rank(), opt('Take up the mission to the Steppes for the king?', ['Take it up', cw('Assault')]), to(474));
def(257, AR('SCOUTING', 10, 630, 36));
def(258, fn('initiate', {god:'The Three Fortunes', cost:75}), to(86));
def(259, roll('Fort Brilon', 1, [[1, 2, [lose(1, 'A thief steals one item of your choice')]], [3, 4, [note('Nothing happens.')]], [5, 6, [item('manbeast\u2019s helmet')]]]),
  ch('Fort Brilon.', ['East into Nerech', [away(PHD, 365, 259)]], ['North-west to Fort Estgard', 472], ['West into the farmlands', 548], ['South to Blessed Springs', 466]));
def(260, vsRank('Run for the door: one die, at or under your Rank', 1, 47, [die('The whirlwind guardian batters you to death.')]));
def(261, ch('Renounce Maka?', ['Renounce: pay 15 Shards', [pay(15, 'compensation'), god(''), to(141)], ['god:Maka', 'gold>=15']], ['Change your mind', 141]));
def(262, vsRank('Through the flames: one die, less 1, at or under your Rank', 1, 546, 133, {add:-1, addWhy:'less 1'}));
def(263, vsRank('Resist the gas: one die, less 1, at or under your Rank', 1, 72, 491, {add:-1, addWhy:'less 1'}));
def(264, iff('ticked', [to(131)], [tick(), to(537)]));
def(265, iff('title:Unspeakable Cultist', [to(404)], [ch('A muffled cry from a dark alley.', ['Investigate', 361], ['Walk on', 10])]));
def(266, AR('COMBAT', 12, 76, 498));
def(267, ch('Vayss the Sea Dragon demands a silver nugget.', ['Hand over a silver nugget', [drop('silver nugget'), to(505)], 'has:silver nugget'], ['Unable or refuse to pay', 582]));
def(268, heal('a month passes'), {t:'gold', n:0, all:true, why:'lost in the faery mound'}, fn('loseItems'), item('wolf pelt', 'rat poison', 'silver nugget'), to(579));
def(269, to(580));
def(270, AR('THIEVERY', 12, 59, 243));
def(271, ch('The Pass of Eagles.', ['Enter the citadel', [away(PHD, 400, 271)]], ['Go to the western foothills', 3], ['The eastern foothills', 244], ['South on the road to Caran Baru', 201], ['Take the road to Fort Mereth', 518]));
def(272, iff(CW('Aloft'), [to(649)], [to(100)]));
def(273, fn('houseLoot', {city:'Yellowport'}), iff([CW('Artefact'), 'has:Book of the Seven Sages'], [to(40)], [to(10)]));
def(274, iff('has:amulet of protection', [to(298)], [to(212)]));
def(275, fn('blessing', {k:'Safety from Storms', cost:[5, 20], god:'Alvir and Valmir'}), to(154));
def(276, ch('The wilderness of north-western Sokara.', ['Visit the castle', 611], ['Head west to the River Grimm', 123], ['Travel north to the mountains', 3], ['Head north-east', 201], ['Head east into the Bronze Hills', 110], ['Go south into the Forest of Larun', 47]));
def(277, iff(CW('Assassin'), [to(221)], [iff('title:Protector of Sokara', [to(10)], [ch('The militia demand 15 Shards in \u2018taxes\u2019.', ['Hand over 15 Shards', [pay(15, 'the militia\'s taxes'), to(10)], 'gold>=15'], ['Refuse, or you cannot pay', 538])])]));
def(278, roll('The flinty uplands', 1, [[1, 2, [note('You get lost.'), to(82)]], [3, 4, [note('Nothing happens.')]], [5, 6, [item('wolf pelt')]]]),
  ch('Open flinty ground.', ['To Venefax', 427], ['West to the Stinking River', 310], ['North to the lake', 135], ['East', 87]));
def(279, to(400));
def(280, to(3));
def(281, ch('The mer-folk leave you.', ['Take the road to Trefoille', 602], ['Take the road to Marlock City', 166]));
def(282, iff(CW('Armour'), [to(246)], [ch('The temple of Tyrnai.', ['Become an initiate', 636], ['Renounce worship', 514], ['Seek a blessing', 107], ['Make resurrection arrangements', 33], ['Leave the temple', 400])]));
def(283, ch('The banquet for the ghosts.', ['Stay out at night and watch for the ghosts', 590], ['Follow the river north', 576], ['Follow the river south', 82], ['Head east into the countryside', 278], ['Go west to the main road', 558]));
def(284, vsRank('Run for your life: one die, less 1, at or under your Rank', 1, 395, 551, {add:-1, addWhy:'less 1'}));
def(285, rank(), to(244));
def(286, gold(400, 'a share of the booty'), fn('addCargo', {k:'Spices'}), to(420));
def(287, to(315));
def(288, die('Your throat is cut in an alleyway.'));
def(289, ep(-2, 'the ghoul\'s claws'), flag('ghoulHurt'), to(617));
def(290, iff(CW('Cutlass'), [to(403)], [iff(CW('Amcha'), [to(512)], [opt('Take up the quest for the head of Amcha One-eye?', ['Take it up', cw('Amcha')]), to(100)])]));
def(291, fn('initiate', {god:'Elnir', cost:60}), to(316));
def(292, shop([ROW('Goods', 'Smolder fish', 60, 55), ROW('Goods', 'Silver nugget', 165, 150)], 135, {q:'The market of Cadmium'}));
def(293, cw('Aid'), to(559));
def(294, fn('initiate', {god:'Alvir and Valmir', cost:40}), to(220));
def(295, to(492));
def(296, AR('MAGIC', 9, 494, 352));
const KN = (n, a, d, s) => [fn('saveStam'), fight([[n, a, d, s]], {note:'Padded weapons: you get back any Stamina you lose after the fight.', win:[fn('restoreStam'), to(19)], lose:[fn('restoreStam'), to(370)]})];
def(297, fn('chooseGear'), roll('Which knight do you face?', 1, [[1, 2, KN('Blue Dragon Knight', 3, 8, 6)], [3, 4, KN('Green Dragon Knight', 4, 8, 8)], [5, 6, KN('Red Dragon Knight', 5, 8, 10)]]));
def(298, drop('amulet of protection'), to(16));
def(299, roll('Fort Mereth', 1, [[1, 2, [fight([['Drunken soldier', 4, 6, 7]], {win:[opt('Take his axe?', ['Take it', item('axe')])]})]], [3, 4, [note('Nothing happens.')]], [5, 6, [opt('Buy a mandolin (CHARISMA +1) for 100 Shards?', ['Buy it', [pay(100, 'the mandolin'), item('mandolin (CHARISMA +1)')], 'gold>=100'])]]]),
  ch('Fort Mereth.', ['East into Nerech', [away(PHD, 20, 299)]], ['South-east to Fort Estgard', 472], ['South into the farmlands', 548], ['West on the road to Caran Baru', 458], ['West on the road to the citadel', 518]));
def(300, fn('houseRoll', {city:'Yellowport'}), {t:'house', city:'Yellowport', then:A(10)});
def(301, pay(15, 'passage'), to(195));
def(302, ch('Explore Yellowport by day.', ['The poor quarter', 93], ['The harbor area', 587], ['The area around the palace', 277]));
def(303, drop('salt and iron filings'), item('ghoul\'s head'), to(100));
def(304, fight([['Man with eyepatch', 5, 8, 12]], {win:92}));
def(305, iff('ticked', [to(367)], [tick(), AR('MAGIC', 11, 609, 528)]));
def(306, item('bag of pearls'), to(85));
def(307, fn('loseShip', {all:1}), item('silver flute (CHARISMA +2)'), to(10));
def(308, fn('setStam', {n:1}), {t:'gold', n:0, all:true, why:'taken by the ratmen'}, fn('loseItems'), to(10));
def(309, iff('wpn1', [to(43)], [to(260)]));
def(310, iff('ticked', [to(614)], [iff('rul:r310=a', [tick()]), to(283)]));
const SEIZE = () => roll('The battle for your ship: two dice (three for a Warrior) plus your Rank', 'warrior', [[-99, 4, 680], [5, 9, [{t:'roll', q:'A crushing defeat: lose 1 to 6 Stamina', n:1, hurt:true, why:'the crushing defeat', tbl:[[1, 6, A(153)]]}]], [10, 13, 242], [14, 99, 62]], {addRank:true, mods:[[-2, 'crew:poor', 'a poor crew'], [2, 'crew:good', 'a good crew'], [3, 'crew:excellent', 'an excellent crew']]});
def(311, iff(['shiptype:Galleon', 'crew:good|crew:excellent'], [to(335)], [SEIZE()]));
def(312, iff('rank>=4', [away(PHD, 50, 507)], [ch('The first mate advises against Nerech.', ['Take his advice', 507], ['Insist: a CHARISMA roll (Difficulty 11) to make the crew follow you', [AR('CHARISMA', 11, [away(PHD, 50, 507)], [to(507)])]])]));
def(313, fn('daggers'), god(''), to(400));
def(314, ch('The runes mean nothing to you.', ['Go down to the beach', 97], ['Take the road to Trefoille', 602], ['Take the road to Marlock City', 166]));
def(315, gold(500, 'in the gorlock\'s lair'), take('mace', 'silver nugget'), to(510));
def(316, ch('The temple of Elnir.', ['Become an initiate of Elnir', 291], ['Renounce his worship', 143], ['Seek a blessing', 388], ['Leave the temple', 10]));
def(317, to(85));
def(318, fight([['Scorpion Man', 3, 6, 8]], {win:657}));
def(319, drop('willow staff'), rank(), to(195));
def(320, ch('The cauldron is ready.', ['Fight', 204], ['Shout \u2018Badogor!\u2019 again and again', 101], ['Join their cult', 61]));
def(321, fight([['Black Dragon Knight', 5, 9, 11]], {win:417}));
def(322, to(238));
def(323, to(510));
def(324, iff('bless:Safety from Storms|has:conch of safety from storms', [fn('stormSafe'), to(559)], [roll('The storm: one die for a barque, two for a brigantine, three for a galleon', 'ship', [[-9, 3, 607], [4, 5, 83], [6, 99, 559]], {mods:[[1, 'crew:good', 'a good crew'], [2, 'crew:excellent', 'an excellent crew']]})]));
def(325, fn('sink'), roll('Save yourself: two dice; more than your Rank and you drown', 2, [], {cmp:'rank', yes:[{t:'roll', q:'Lose one die of Stamina', n:1, hurt:true, why:'the swim to shore', tbl:[[1, 6, A(173)]]}], no:[to(680)]}));
def(326, to(671));
def(327, flag('cache'), fn('ensureHouse', {city:'Yellowport cache'}), {t:'house', city:'Yellowport cache', cache:1, then:A(10)});
def(328, AR('SCOUTING', 12, 419, 360));
def(329, to(400));
def(330, away(CGG, 217, 192));
def(331, iff('ticked', [to(627)], [tick(), opt('Take up Pyletes\u2019 quest for the Book of the Seven Sages?', ['Take it up', cw('Artefact')]), to(10)]));
def(332, harbor({port:'Trading Post', q:'The quayside at the Trading Post', cargo:CARGO([135, 130], [220, 210], [600, 570], [400, 310], [900, 820], [325, 285], [120, 100])}, []),
  ch('Leaving the quayside.', ['Buy passage to Yellowport (15 Shards)', 74, 'gold>=15'], ['Go to your ship and set sail', [fn('board', {port:'Trading Post'}), to(155)], 'shipHere'], ['Return to the Trading Post', 195]));
def(333, roll('The east bank of the River Grimm', 1, [[1, 2, [fn('loseBlessing')]], [3, 4, [note('Nothing happens.')]], [5, 6, [item('smolder fish')]]]),
  ch('The east bank of the River Grimm.', ['Cross to the west bank', [away(CGG, 99, 333)]], ['Head east into the Forest of Larun', 47], ['Follow the river north', 123], ['Follow the river south', 99]));
def(334, ch('Renounce Lacuna?', ['Renounce: pay 40 Shards', [pay(40, 'compensation'), god(''), to(195)], ['god:Lacuna', 'gold>=40']], ['Change your mind', 195]));
def(335, to(439));
def(336, ch('An army of ratmen chases you.', ['Lose them in the tunnels', 79], ['Try some magic', 296], ['Hide', 127]));
def(337, iff('ticked', [to(37)], [tick(), ch('A sea centaur in the net.', ['Give the order to kill it', 522], ['Spare it', 604])]));
def(338, iff('ill', [opt('Pay the healer 25 Shards to cure your poison?', ['Pay', [pay(25, 'the healer'), cure(['poison'])], ['gold>=25', 'poisoned']])]), to(427));
def(339, opt('Buy a packet of ashes for 15 Shards?', ['Buy it', [pay(15, 'the ashes'), item('ashes')], 'gold>=15']), to(100));
def(340, ch('Which roll do you make (Difficulty 10)?', ['SCOUTING', [AR('SCOUTING', 10, 239, 34)]], ['THIEVERY', [AR('THIEVERY', 10, 239, 34)]]));
def(341, to(400));
def(342, shop([ROW('Potions (each used once, +1 for one roll or fight)', 'Potion of strength', 50, X), ROW('Potions (each used once, +1 for one roll or fight)', 'Potion of comeliness', 50, X), ROW('Potions (each used once, +1 for one roll or fight)', 'Potion of intellect', 50, X), ROW('Potions (each used once, +1 for one roll or fight)', 'Potion of godliness', 50, X), ROW('Potions (each used once, +1 for one roll or fight)', 'Potion of stealth', 50, X), ROW('Potions (each used once, +1 for one roll or fight)', 'Potion of nature', 50, X)], [], {q:'The alchemist\u2019s shop'}),
  opt('Have a potion of restoration made (250 Shards and an ink sac)?', ['Have it made', [pay(250, 'the alchemist'), drop('ink sac'), item('potion of restoration')], ['gold>=250', 'has:ink sac']]), to(510));
def(343, fn('initiate', {god:'Alvir and Valmir', cost:40}), to(154));
def(344, ch('Which roll do you make (Difficulty 14)?', ['COMBAT', [AR('COMBAT', 14, [cw('Assassin'), to(216)], 161)]], ['MAGIC', [AR('MAGIC', 14, [cw('Assassin'), to(216)], 161)]]));
def(345, to(209));
def(346, fn('sink'), roll('Save yourself: two dice; more than your Rank and you drown', 2, [], {cmp:'rank', yes:[{t:'roll', q:'Lose one die of Stamina', n:1, hurt:true, why:'the swim to shore', tbl:[[1, 6, A(453)]]}], no:[to(680)]}));
def(347, roll('The crowded road', 1, [[1, 2, [ep(-1, 'banged on the head')]], [3, 4, [note('Nothing happens.')]], [5, 6, [gold(10, 'a priest takes you for a beggar')]]]),
  ch('The road south of Caran Baru.', ['North to Caran Baru', 400], ['East into the Coldbleak Mountains', 474], ['South along the road', 387], ['West into the Forest of Larun', 47]));
def(348, item('golden net'), ch('Back at the Shadar Tor.', ['Take the road to Trefoille', 602], ['Take the road to Marlock City', 166]));
def(349, to(400));
def(350, heal('restored to life'), res(null), to(100));
def(351, ch('Lauria has an escape plan.', ['Go along with her plan', 662], ['Escape on your own', 565]));
def(352, to(308));
def(353, ep(-3, 'an arrow in the shoulder'), roll('Shot at as you climb down', 1, [[1, 2, [ep(-6, 'hit twice')]], [3, 4, [ep(-3, 'hit once')]], [5, 6, [note('They miss you completely.')]]]), to(474));
def(354, cure(null, 'Curse of Tyrnai'), fn('cureCurses'), uncw('Appease'), to(378));
def(355, fn('investRoll', {guild:'Yellowport'}), to(46));
def(356, drop('oak staff'), gold(50, 'the Willow Druid'), item('willow staff'), to(47));
def(357, ch('The ghosts at their feast.', ['Confront them', 23], ['Stay hidden and follow when they leave', 541]));
def(358, shop([...ARM([50, 45], [X, 90], [X, X], [X, X], [X, X], [X, X]).slice(0, 2), ...WPN([50, 40], [250, 200], [X, X], [X, X]).slice(0, 2),
  ROW('Magical equipment', 'Amber wand (MAGIC +1)', 500, 300), ROW('Magical equipment', 'Ebony wand (MAGIC +2)', 1000, 800), ROW('Magical equipment', 'Cobalt wand (MAGIC +3)', X, 1600),
  ROW('Other items', 'Mandolin (CHARISMA +1)', X, 270), ROW('Other items', 'Silver holy symbol (SANCTITY +2)', 800, 750), ROW('Other items', 'Gold compass (SCOUTING +2)', 900, 800), ROW('Other items', 'Rope', 50, 45), ROW('Other items', 'Lantern', 100, 90), ROW('Other items', 'Silver nugget', X, 150)], [], {q:'The market of the City of Trees'}),
  iff('prof:Wayfarer', [to(645)], [to(678)]));
def(359, pick('The tinker sells lanterns at 50 Shards: buy up to three', [['Buy a lantern', [pay(50, 'a lantern'), item('lantern')]], ['Buy a second lantern', [pay(50, 'a lantern'), item('lantern')]], ['Buy a third lantern', [pay(50, 'a lantern'), item('lantern')]]], {max:3, cost:50}), to(10));
def(360, to(100));
def(361, iff('ticked', [to(55)], [tick(), to(508)]));
def(362, AR('THIEVERY', 10, 16, 274));
def(363, end('dead', 'You live on for a hundred years as a sea centaur. Your adventure ends here.'));
def(364, iff('rank>=4', [away(BOG, 66, 85)], [ch('The first mate advises against the Violet Ocean.', ['Take his advice', 85], ['Insist: a CHARISMA roll (Difficulty 11) to make the crew follow you', [AR('CHARISMA', 11, [away(BOG, 66, 85)], [to(85)])]])]));
def(365, fn('stamUp', {n:3}), cw('Aloft'), to(658));
def(366, iff('rank>=4', [away(BOG, 66, 439)], [ch('The first mate advises against the Violet Ocean.', ['Take his advice', 439], ['Insist: a CHARISMA roll (Difficulty 11) to make the crew follow you', [AR('CHARISMA', 11, [away(BOG, 66, 439)], [to(439)])]])]));
def(367, to(400));
def(368, fn('initiate', {god:'Maka', cost:50}), to(141));
def(369, iff('has:boar\u2019s tusk', [to(612)], [ch('The shrine of Lacuna.', ['Become an initiate of Lacuna', 618], ['Renounce the worship of Lacuna', 334], ['Seek a blessing', 52], ['Leave the temple', 195])]));
def(370, fn('loseGear'), to(276));
def(371, fight([['First bandit', 3, 4, 6], ['Second bandit', 2, 3, 7]], {seq:1, win:422}));
def(372, pay(10, 'passage'), to(10));
def(373, fn('blessing', {k:'COMBAT', cost:[10, 25], god:'Tyrnai'}), to(526));
def(374, to(232));
def(375, ch('Alone with the provost marshal.', ['Attempt to slay him', 344], ['Tell him some old news', 10]));
def(376, die('Escaped slaves are executed.'));
def(377, roll('The road between Marlock City and Trefoille', 1, [[1, 2, [fn('loseBlessing')]], [3, 4, [note('An uneventful journey.')]], [5, 6, [opt('Take the sword by the road?', ['Take it', item('sword')])]]]),
  ch('The road between Marlock City and Trefoille.', ['To Trefoille', 250], ['To Marlock City', 100], ['North into the Curstmoor', 175]));
def(378, iff(CW('Appease'), [to(593)], [iff('has:vial of yellow dust', [to(556)], [ch('The pool of electric blue water.', ['Bathe in the waters', 598], ['Leave', 510])])]));
def(379, gold(100, 'the scholar\'s purse'), to(100));
def(380, drop('gold chain mail of Tyrnai'), flag('stoleMail'), gold(300, 'the high priest\'s reward'), rank(), iff('ill:Curse of Tyrnai', [to(564)], [to(100)]));
def(381, to(308));
def(382, to(135));
def(383, AR('SCOUTING', 9, 585, 263));
def(384, drop('copper amulet'), gold(450, 'the guild\'s reward'), cw('Acid'), to(10));
def(385, item('royal ring'), cw('Ark'), ch('Which roll do you make (Difficulty 9)?', ['SCOUTING', [AR('SCOUTING', 9, 167, 230)]], ['THIEVERY', [AR('THIEVERY', 9, 167, 230)]]));
def(386, cw('Ashen'), to(10));
def(387, fn('inn', {cost:1}), ch('The Weary Pilgrim Tavern.', ['Spend 3 Shards on drinks all round and glean rumors', [pay(3, 'drinks all round'), to(666)], 'gold>=3'], ['South', 558], ['North', 347], ['West into the Forest of Larun', 47], ['East to the lake', 135]));
def(388, fn('blessing', {k:'CHARISMA', cost:[10, 25], god:'Elnir'}), to(316));
def(389, fight([['Ker\u2019ilk', 4, 9, 8]], {win:519}));
def(390, ch('The ghostly horses are gone.', ['Go north across country', 560], ['Head east to the road', 558], ['Go to Trefoille', 250], ['Go to Marlock City', 100], ['Head west toward the River Grimm', 99]));
def(391, cw('Apple'), to(358));
def(392, cw('Azure'), to(10));
def(393, fight([['Thug', 3, 6, 13]], {win:476}));
def(394, gold(50, 'a share of the booty'), item('silver medallion'), to(420));
def(395, to(400));
def(396, shop([...ARM([70, 25], [120, 70], [220, 160], [420, 340], [X, 700], [X, 1420]), ...WPN([70, 20], [270, 180], [X, 380], [X, 780]),
  ROW('Magical equipment', 'Amber wand (MAGIC +1)', 520, 380), ROW('Magical equipment', 'Ebony wand (MAGIC +2)', X, 780), ROW('Magical equipment', 'Cobalt wand (MAGIC +3)', X, 1580),
  ROW('Other items', 'Mandolin (CHARISMA +1)', 300, 250), ROW('Other items', 'Lockpicks (THIEVERY +1)', 300, 250), ROW('Other items', 'Holy symbol (SANCTITY +1)', 220, 80), ROW('Other items', 'Compass (SCOUTING +1)', 520, 430),
  ROW('Other items', 'Rope', 70, 25), ROW('Other items', 'Lantern', 120, 70), ROW('Other items', 'Climbing gear', 120, 70), ROW('Other items', 'Bag of pearls', X, 80), ROW('Other items', 'Rat poison', 80, 30), ROW('Other items', 'Silver nugget', X, 190)], 100, {q:'The market of Marlock City (prices include the general\u2019s sales tax)'}));
LOSTSEA(397);
def(398, iff('ticked', [to(225)], [tick(), iff(CW('Apache'), [to(463)], [ch('Which roll do you make (Difficulty 11)?', ['MAGIC', [AR('MAGIC', 11, 577, 486)]], ['SCOUTING', [AR('SCOUTING', 11, 577, 486)]])])]));
def(399, ch('A good time to strike at Nergan.', ['Try to assassinate him: a COMBAT roll (Difficulty 12)', [AR('COMBAT', 12, 385, 581)]], ['Try to assassinate him: a THIEVERY roll (Difficulty 12)', [AR('THIEVERY', 12, 385, 581)]], ['Join the rebels and kill the governor instead', [cw('Ambuscade'), to(474)]], ['Do neither', 474]));
def(400, iff(CW('Barnacle'), [to(418)], [fn('visit', {city:'Caran Baru'}), ch('Caran Baru.', ['Visit the marketplace', 215], ['Visit the merchants\u2019 guild', 112], ['Visit the slave market', 473], ['Visit the temple of Tyrnai', 282], ['Visit the temple of Lacuna', 615], ['Visit the temple of the Three Fortunes', 86],
  ['Visit your town house', 177, 'house:Caran Baru'], ['Buy a town house here (200 Shards)', [fn('buyHouse', {city:'Caran Baru'}), to(400)], ['!house:Caran Baru', 'gold>=200']], ['Visit the Blue Griffon Tavern', 184],
  ['Follow the road north to the citadel', 201], ['Go west into the Bronze Hills', 110], ['Travel north-east into the country', 60], ['Take the east road to Fort Mereth', 458], ['Head south-east into the mountains', 474], ['Take the south road', 347])]));
def(401, pay(60, 'harbor duties'), to(439));
def(402, to(439));
def(403, iff('ticked', [to(229)], [tick(), drop('Amcha\u2019s head'), pick('The guild\u2019s training: add 1 to the ability of your choice', 'abilities', {n:1, why:'the guildmaster\u2019s training'}), to(100)]));
def(404, gold(20, 'a share of the cult\'s income'), to(10));
def(405, ch('The merchants\u2019 guild of Yellowport.', ['Visit the guildmaster', 122], ['Make an investment', 46], ['Check on investments', 355, 'invested:Yellowport'], ['Deposit or withdraw money', [flag('bankAt', 'Yellowport'), to(605)]], ['Return to the town center', 10]));
def(406, ch('The Book of the Seven Sages lies within the mound.', ['Leave for now', 492], ['Creep toward the mound at nightfall', [AR('THIEVERY', 9, 449, 139)]]));
def(407, to(10));
def(408, to(507));
def(409, iff('god', [note('You are already an initiate of another god.'), to(71)], [ch('Take the priestly exam of Nagil?', ['Take the exam', [iff('ticked', [AR('SANCTITY', 15, [god('Nagil'), to(71)], [to(100)])], [AR('SANCTITY', 10, [god('Nagil'), to(71)], [tick(), to(100)])])]], ['Not now', 71])]));
def(410, ch('The tree will not let you pass.', ['Leave the forest', 678], ['Attack the tree', 570]));
def(411, opt('Take the mission to recover the golden net?', ['Take it', cw('Anchor')]), to(220));
def(412, ch('The cobbled road between Yellowport and Trefoille.', ['Head for Yellowport', 10], ['Head for Trefoille', 250]));
def(413, item('silver flute (CHARISMA +2)'), to(507));
def(414, take('chain mail (Defense +3)', 'sword'), cw('Attar'), to(427));
def(415, die('You collapse of thirst and die.'));
const VIOLET = back => { const go = q => ch(q, ['Sail south-west', [away(BOG, 77, back)]], ['Sail south-east', [away(BOG, 66, back)]], ['Turn back', [to(back)]]);
  return [iff('rank>=4', [go('Into the Violet Ocean (Over the Blood-Dark Sea).')], [ch('The first mate advises against the Violet Ocean.', ['Take his advice', back], ['Insist: a CHARISMA roll (Difficulty 12) to make the crew follow you', [AR('CHARISMA', 12, [go('The crew will follow you.')], [to(back)])]])])]; };
def(416, ...VIOLET(559));
def(417, item('black dragon shield'), uncw('Axe'), to(276));
def(418, ch('The man with the velvet eyepatch should be in Caran Baru.', ['Search for him now', 117], ['Not now', [flag('skipBarnacle'), to(400)]]));
def(419, AR('CHARISMA', 10, 553, 45));
def(420, ch('The coastal waters beside Marlock City.', ['Sail west', [away(CGG, 119, 420)]], ['Sail into Marlock City', [fn('dock', {port:'Marlock City'}), to(142)]], ['Sail east along the coast', 120], ['Sail south into the Violet Ocean', 502]));
def(421, to(365));
def(422, to(414));
def(423, gold(15, 'on the ratmen'), ch('Two rotten doors.', ['Enter the \u2018kitchuns\u2019', 572], ['Enter the \u2018thrown rum\u2019', 202]));
def(424, ch('Sail to Copper Island (Over the Blood-Dark Sea)?', ['Go: pay 30 Shards', [pay(30, 'passage'), away(BOG, 99, 142)], 'gold>=30'], ['Not now', [fn('backHarbor')]]));
def(425, ch('Lauria goes upstairs.', ['Stay on watch', 534], ['Search the ground floor', 270]));
def(426, cw('Avenge'), item('amulet of protection'), to(378));
def(427, iff(CW('Attar'), [to(578)], [ch('Venefax.', ['Visit the market', 152], ['Visit the Scorpion\u2019s Sting Tavern', 497], ['Visit the village healer', 338], ['Chat to villagers on the rooftop', 63], ['Go south into Scorpion Bight', 492], ['Take the road north to Blessed Springs', 87], ['South-west on the road to Yellowport', 621], ['North into open countryside', 278])]));
def(428, fn('poison', {}), fight([['Two ratmen', 8, 11, 12]], {addIf:[3, 'f:poisoned'], win:[unflag('poisoned'), to(145)], lose:[unflag('poisoned'), to(308)]}));
def(429, ch('The ghostly pirate captain and his chest of gems.', ['Swim straight in and grab the chest', 89], ['Try to steal it without being seen', 363]));
def(430, roll('The waters around Scorpion Bight', 2, [[2, 4, 586], [5, 7, 85], [8, 9, 56], [10, 12, 264]]));
def(431, ch('Three doors of teleportation.', ['Metriciens in Golnir (Cities of Gold and Glory 48)', [away(CGG, 48, 431)]], ['Sky Mountain in the Great Steppes (The Plains of Howling Darkness 185)', [away(PHD, 185, 431)]], ['Dweomer on Sorcerers\u2019 Isle (Over the Blood-Dark Sea 100)', [away(BOG, 100, 431)]], ['Step through none of them', 656]));
def(432, to(10));
def(433, ch('The scholar lies groaning.', ['Help him up', 172], ['Rob him', 379]));
def(434, fn('houseRoll', {city:'Marlock City'}), {t:'house', city:'Marlock City', then:A(100)});
def(435, iff('god', [note('You are already an initiate of another god.')], [iff('COMBAT>=6', [opt('Become an initiate of Tyrnai?', ['Become one', god('Tyrnai')])], [note('You need a COMBAT score of at least 6.')])]), to(526));
def(436, to(195));
def(437, iff('god', [note('You are already an initiate of another god.')], [opt('Become an initiate of Sig (50 Shards; THIEVERY +1)?', ['Become one', [pay(50, 'the initiation'), god('Sig'), abil('THIEVERY', 1, 'Sig watches over you')], 'gold>=50'])]), to(235));
def(438, to(244));
def(439, ch('The coastal waters beside Yellowport.', ['Sail into Yellowport Harbor', [fn('dock', {port:'Yellowport'}), to(555)]], ['Sail north-east toward Scorpion Bight', 430], ['Sail south-west along the coast', 120], ['Sail south into the Violet Ocean', 366]));
def(440, fn('initiate', {god:'Elnir', cost:60}), to(568));
def(441, AR('THIEVERY', 11, 22, 168));
def(442, ch('Yellowport by night.', ['Head for the rough part of town', 21], ['Go to the wealthy area', 178], ['Explore the merchants\u2019 storehouses', 265]));
def(443, to(420));
def(444, roll('Run for it: two dice plus your Rank', 2, [[-99, 7, 51], [8, 99, 402]], {addRank:true, mods:[[-1, 'crew:poor', 'a poor crew'], [1, 'crew:good', 'a good crew'], [2, 'crew:excellent', 'an excellent crew']]}));
def(445, ch('The iron golems come to life.', ['Run for your life', 349], ['Fight them', 569]));
def(446, iff('ticked', [to(226)], [tick(), AR('MAGIC', 10, 511, 328)]));
def(447, to(35));
def(448, fn('blessing', {k:'Safety from Storms', cost:[5, 20], god:'Alvir and Valmir'}), to(220));
def(449, AR('MAGIC', 9, 503, 105));
def(450, ch('Thirty-five Shards to enjoy the divine spa.', ['Pay 35 Shards and enter', [pay(35, 'the spa'), to(378)], 'gold>=35'], ['Cannot or will not pay', 510]));
def(451, iff('has:black dragon shield', [to(575)], [to(329)]));
def(452, shop([...ARM([50, 45], [X, 90], [X, 180], [X, X], [X, X], [X, X]).slice(0, 3), ...WPN([50, 40], [X, 200], [X, X], [X, X]).slice(0, 2), ROW('Magical equipment', 'Amber wand (MAGIC +1)', X, 400),
  ROW('Other items', 'Mandolin (CHARISMA +1)', 300, 270), ROW('Other items', 'Lockpicks (THIEVERY +1)', X, 270), ROW('Other items', 'Holy symbol (SANCTITY +1)', X, 100), ROW('Other items', 'Compass (SCOUTING +1)', 500, 450), ROW('Other items', 'Rope', 50, 45), ROW('Other items', 'Lantern', 100, 90), ROW('Other items', 'Climbing gear', X, 90), ROW('Other items', 'Bag of pearls', X, 100), ROW('Other items', 'Rat poison', X, 50), ROW('Other items', 'Pickaxe', X, 90), ROW('Other items', 'Silver nugget', X, 150)], 195, {q:'The market of the Trading Post'}));
def(453, to(579));
def(454, iff('ticked', [to(188)], [tick(), cw('Apache'), to(118)]));
def(455, ch('Sail to Wishport (Cities of Gold and Glory)?', ['Go: pay 15 Shards', [pay(15, 'passage'), away(CGG, 217, 142)], 'gold>=15'], ['Not now', 142]));
def(456, iff(CW('Ambuscade'), [to(375)], [iff([CW('Ark'), 'has:royal ring'], [to(255)], [to(10)])]));
def(457, iff('bless:Safety from Storms', [unbless('Safety from Storms')]), to(507));
def(458, ch('The road between Caran Baru and Fort Mereth.', ['North into the country', 60], ['South to the farmlands', 548], ['South-west to Caran Baru', 400], ['North-east to Fort Mereth', 299]));
def(459, iff('rul:r473=b', [tick('473')]), pay(50, 'the Mannekyn'), item('leash'), ch('The man in the palanquin offers 75 Shards for the Mannekyn.', ['Free it', 659], ['Sell it', 186]));
def(460, iff(CW('Acid') + '|has:copper amulet', [to(327)], [iff('has:lantern|prof:Mage', [to(164)], [note('You have no light. You must go back up.'), to(10)])]));
def(461, ch('The door will not open.', ['North to the Bronze Hills', 110], ['West to the River Grimm', 333], ['South to the country', 560], ['East to the road', 387]));
def(462, ch('The temple of the Twin Gods of the Sea.', ['Become an initiate', 294], ['Renounce worship of Alvir and Valmir', 624], ['Seek a blessing', 448], ['Leave the temple', 10]));
def(463, ch('The gorlock is inside the cave.', ['Challenge the beast to combat', 174], ['Wait for it to leave the cave and sneak in', 287]));
def(464, gold(100, 'booty'), fn('addCargo', {k:'Spices'}), to(559));
def(465, AR('CHARISMA', 10, 389, 214));
def(466, ch('The road between Blessed Springs and Fort Brilon.', ['Visit Fort Brilon', 259], ['Head for Blessed Springs', 510], ['Set off north into the farmlands', 548]));
def(467, vsRank('Run for your life: one die, at or under your Rank', 1, 395, 551));
def(468, AR('THIEVERY', 11, 393, 14));
def(469, cw('Anthem'), to(100));
def(470, pay(1, 'a coin tossed after her'), to(10));
def(471, iff(CW('Animal'), [to(369)], [opt('Accept the mission for a were-boar\u2019s tusk?', ['Accept it', cw('Animal')]), to(544)]));
def(472, iff(CW('Dotage'), [to(667)], [opt('Take up the quest to rescue Alissia?', ['Take it up', cw('Alissia')]), ch('Fort Estgard.', ['Head east to Nerech', [away(PHD, 225, 472)]], ['North-west to Fort Mereth', 299], ['South-east to Fort Brilon', 259], ['West into the farmlands', 548])]));
def(473, iff('ticked', [to(610)], [iff('rul:r473=a', [tick()]), ch('A Mannekyn is for sale at 50 Shards.', ['Buy it', 459, 'gold>=50'], ['Head back into town', 400])]));
def(474, ch('The Coldbleak Mountains.', ['Climb into the mountains', 5], ['Enter Caran Baru', 400], ['Go west to the road', 347], ['Head into the farmlands', 548], ['Go south to the Lake of the Sea Dragon', 135]));
def(475, ch('An army of ratmen chases you.', ['Lose them in the tunnels', 79], ['Try some magic', 296], ['Hide', 127]));
def(476, fight([['Man with eyepatch', 4, 6, 12]], {win:92}));
def(477, die('Vayss the Sea Dragon gobbles you up.'));
def(478, ch('Arrange resurrection at the temple of Nagil?', ['Arrange it: 200 Shards (an initiate)', [pay(200, 'resurrection'), res(350, 'Temple of Nagil, The War-Torn Kingdom 350'), to(71)], ['god:Nagil', 'gold>=200']], ['Arrange it: 600 Shards', [pay(600, 'resurrection'), res(350, 'Temple of Nagil, The War-Torn Kingdom 350'), to(71)], ['!god:Nagil', 'gold>=600']], ['Not now', 71]));
def(479, fight([['First Trickster', 2, 3, 3], ['Second Trickster', 2, 3, 2], ['Third Trickster', 2, 3, 2]], {seq:1, win:171}));
def(480, abil('CHARISMA', 1, 'Damor\u2019s teaching'), to(244));
def(481, fn('blessing', {k:'Immunity to Disease and Poison', cost:[10, 20], god:'Maka'}), to(141));
def(482, fn('blessing', {k:'SCOUTING', cost:[10, 25], god:'Lacuna'}), to(615));
def(483, fn('inn', {cost:1}), ch('The tavern at Blessed Springs.', ['Spend 3 Shards on drinks all round and listen for rumors', [pay(3, 'drinks all round'), to(323)], 'gold>=3'], ['Leave', 510]));
def(484, {t:'roll', q:'Thirst: lose one die of Stamina', n:1, hurt:true, why:'thirst', tbl:[]}, fn('crewPoor'), roll('You find a familiar stretch of coast', 1, [[1, 2, 120], [3, 4, 430], [5, 6, 136]]));
def(485, fn('sink'), roll('Save yourself: two dice; more than your Rank and you drown', 2, [], {cmp:'rank', yes:[{t:'roll', q:'Lose one die of Stamina', n:1, hurt:true, why:'the swim to shore', tbl:[[1, 6, A(193)]]}], no:[to(680)]}));
def(486, ep(-4, 'the gorlock\'s bite'), fight([['Gorlock', 4, 6, 7]], {win:315}));
def(487, AR('SCOUTING', 11, 348, 189));
def(488, fn('setStam', {n:1}), {t:'gold', n:0, all:true, why:'taken by the priests'}, fn('loseItems'), to(118));
def(489, drop('bag of pearls'), to(85));
def(490, pick('The Book of Excellence: add 1 to the ability of your choice', 'abilities', {n:1, why:'the Book of Excellence'}), to(47));
def(491, die('The beast\u2019s breath kills you.'));
def(492, ch('The track to the scorpion men\u2019s lands.', ['Go north to Venefax', 427], ['Go south into Scorpion Bight', 318]));
def(493, iff(CW('Anchor'), [to(116)], [to(238)]));
def(494, to(580));
def(495, ch('Disaster Bay.', ['Pay 50 Shards to go to Yarimura (The Plains of Howling Darkness 25)', [pay(50, 'the boat'), away(PHD, 25, 495)], 'gold>=50'], ['Head north to the mountains', 244], ['Head for the road', 518], ['Head for Fort Mereth', 299]));
def(496, iff('ticked', [to(317)], [tick(), take('magic spear (COMBAT +2)'), to(85)]));
def(497, fn('inn', {cost:1}), ch('The Scorpion\u2019s Sting Tavern.', ['Spend 3 Shards on drinks and ask about the scorpion men', [pay(3, 'drinks'), to(525)], 'gold>=3'], ['Leave', 427]));
def(498, fn('setStam', {n:1}), to(100));
def(499, ch('Aboard your ship in Yellowport harbor.', ['Return to shore', [fn('undock', {port:'Yellowport'}), to(555)]], ['Set sail', 29]));
def(500, heal('restored to life'), res(null), to(526));
def(501, iff('f:ransomOK', [unflag('ransomOK'), to(10)], [to(288)]));
def(502, iff('rank>=4', [away(BOG, 77, 420)], [ch('The first mate advises against the Violet Ocean.', ['Take his advice', 420], ['Insist: a CHARISMA roll (Difficulty 12) to make the crew follow you', [AR('CHARISMA', 12, [away(BOG, 77, 420)], [to(420)])]])]));
def(503, item('Book of the Seven Sages'), cw('Afraid'), to(427));
def(504, iff('ticked', [to(345)], [tick(), ch('A wreck on the rocks.', ['Ignore it', 209], ['Explore the wreck', 39])]));
def(505, ch('The dragon\u2019s tail whips up beside you.', ['Catch the tail', 362], ['Leave it well alone', 561]));
def(506, fn('inn', {cost:1}), ch('The Gold Dust Tavern.', ['Spend 3 Shards on drinks all round and listen for rumors', [pay(3, 'drinks all round'), to(331)], 'gold>=3'], ['Leave', 10]));
def(507, ch('The Sea of Whispers.', ['Dock at the Isle of Druids', [fn('dock', {port:'Trading Post'}), to(195)]], ['Sail west toward Scorpion Bight', 430], ['Sail north-west into coastal waters', 190], ['Sail north into coastal waters', 312], ['Sail south into the Violet Ocean', 13], ['Sail east into the Unbounded Ocean', 206]));
def(508, to(320));
def(509, item('gold chain mail of Tyrnai'), AR('SANCTITY', 10, 625, 279));
def(510, ch('Blessed Springs.', ['Visit the Holy Waters', 450], ['Visit the alchemist\u2019s shop', 342], ['Visit the Blessed Ale Tavern', 483], ['Explore the hill', 398], ['Head north toward Fort Brilon', 466], ['South toward Venefax', 87], ['West into the countryside', 278], ['North-west into the farmlands', 548]));
def(511, opt('Buy salt and iron filings for 15 Shards?', ['Buy them', [pay(15, 'salt and iron filings'), item('salt and iron filings')], 'gold>=15']), AR('SCOUTING', 9, 419, 360));
def(512, iff('has:pirate captain\u2019s head', [ch('Give the pirate captain\u2019s head to the guildmaster?', ['Give it', [drop('pirate captain\u2019s head'), to(163)]], ['Keep it', 100])], [to(100)]));
def(513, ch('You are half sea centaur.', ['Explore the sunken wreck', 429], ['Swim back up to your ship', 616]));
def(514, ch('Renounce Tyrnai?', ['Renounce: pay 50 Shards and take the Wrathful Blow', [pay(50, 'the warrior priests'), god(''), ep(-1, 'the Wrathful Blow'), fn('cancelRes', {sec:'500'}), to(282)], ['god:Tyrnai', 'gold>=50']], ['Change your mind', 282]));
def(515, AR('MAGIC', 11, 205, 314));
def(516, ch('Disguised as a wolf, you find a ladder.', ['Climb the ladder (The Plains of Howling Darkness 350)', [away(PHD, 350, 516)]], ['Leave the cave', 3]));
def(517, iff('has:ghoul\u2019s head', [to(597)], [ch('The temple of Nagil.', ['Become an initiate', 409], ['Renounce worship', 187], ['Make resurrection arrangements', 478], ['Leave the temple', 100])]));
def(518, roll('The lonely road', 1, [[1, 2, [pay(10, 'gambling')]], [3, 4, [note('Nothing happens.')]], [5, 6, [ep(3, 'a sweet spring')]]]),
  ch('The road between the citadel and Fort Mereth.', ['Go to Disaster Bay', 495], ['Head for the Citadel of Velis Corin', 271], ['Travel to Fort Mereth', 299], ['Go south-west into wild country', 60]));
def(519, fn('addCargo', {k:'Furs'}), to(209));
def(520, ep(-2, 'a barrage of plates and knives'), ch('The figures have vanished.', ['Try to track them down', 541], ['Follow the river north', 576], ['Follow the river south', 82], ['Head east into the countryside', 278], ['West to the main road', 558]));
def(521, ch('The Black Dragon Knight fights only to the death.', ['Fight the Black Dragon Knight', 321], ['Don\u2019t fight, and leave', 276]));
def(522, ch('The sea centaurs offer to let you breathe water.', ['Accept the offer', 513], ['Refuse the offer', 408]));
def(523, iff(CW('Assassin'), [to(27)], [iff('title:Protector of Sokara', [to(95)], [iff(CW('Artery'), [to(456)], [iff('prof:Warrior/Rogue/Troubadour', [ch('Captain Royzer will let you in for a bribe.', ['Pay the 5-Shard bribe', [pay(5, 'the bribe'), to(191)], 'gold>=5'], ['Don\u2019t pay', 10])],
  [AR('CHARISMA', 9, [ch('Captain Royzer is convinced of your loyalty.', ['Pay the 5-Shard bribe', [pay(5, 'the bribe'), to(191)], 'gold>=5'], ['Don\u2019t pay', 10])], [to(10)])])])])]));
def(524, to(232));
def(525, to(427));
def(526, ch('The temple of Tyrnai.', ['Become an initiate', 435], ['Renounce his worship', 69], ['Seek a blessing', 373], ['Make resurrection arrangements', 599], ['Leave the temple', 10]));
def(527, ch('It would be prudent to leave Venefax for a while.', ['South into Scorpion Bight', 492], ['North-east toward Blessed Springs', 87], ['South-west on the road to Yellowport', 621], ['North into open countryside', 278]));
def(528, AR('THIEVERY', 11, 445, 284));
def(529, ep(-4, 'the fall'), to(474));
LOSTSEA(530);
def(531, iff('has:golden net', [to(4)], [to(462)]));
def(532, iff('f:scorpHurt', [unflag('scorpHurt'), ill('Scorpion venom', {COMBAT:-1, THIEVERY:-1, SCOUTING:-1}, 'poison'), iff(['has:scorpion antidote', 'ill:Scorpion venom'], [drop('scorpion antidote'), cure(null, 'Scorpion venom')])]), item('Book of the Seven Sages'), to(427));
def(533, ch('The Witches\u2019 Cauldron Tavern.', ['Walk in and challenge him', 589], ['Ambush him when he leaves', 211]));
def(534, ch('Lauria does not reply.', ['Wait a little longer', 119], ['Go upstairs to find Lauria', 386], ['Leave at once', 10]));
def(535, iff('prof:Priest', [to(9)], [to(100)]));
def(536, iff('has:climbing gear', [to(628)], [AR('SCOUTING', 12, 562, 438)]));
def(537, ch('A pearl diver offers a bag of pearls for 25 Shards.', ['Buy the pearls', [pay(25, 'the pearls'), item('bag of pearls'), to(106)], 'gold>=25'], ['Leave and resume your journey', 85]));
def(538, AR('CHARISMA', 11, 18, 157));
def(539, AR('THIEVERY', 12, 509, 228));
def(540, ch('The ruffians set upon the scholar.', ['Return to the city center', 100], ['Chase the muggers off', 433]));
def(541, AR('SCOUTING', 10, 326, 245));
def(542, iff('ticked', [to(620)], [tick(), item('potion of strength'), to(100)]));
def(543, to(405));
def(544, ch('The shrine of Lacuna.', ['Become an initiate of Lacuna', 618], ['Renounce the worship of Lacuna', 334], ['Seek a blessing', 52], ['Talk to the priestess', 471], ['Leave the temple', 195]));
def(545, ch('The trau in the cage begs to be freed.', ['Free it', 642], ['Sell it to the mines in the Bronze Hills', 651]));
def(546, item('moonstone of teleportation'), to(100));
def(547, to(41));
def(548, roll('The farmlands', 1, [[1, 2, [note('You are mistaken for a murderer and flee into the mountains.'), to(474)]], [3, 4, [note('Nothing happens.')]], [5, 6, [opt('Take the leather armor?', ['Take it', item('leather armor (Defense +1)')])]]]),
  ch('The farmlands.', ['East to Fort Estgard', 472], ['North to the road', 458], ['South to Blessed Springs', 510], ['To the Coldbleak Mountains', 474], ['To the Lake of the Sea Dragon', 135]));
def(549, opt('Sell the boar\u2019s tusk for 15 Shards?', ['Sell it', [drop('boar\u2019s tusk'), gold(15, 'the tusk')]]), to(195));
def(550, iff('has:gold chain mail of Tyrnai', [to(380)], [to(134)]));
def(551, fn('setStam', {n:1}), {t:'gold', n:0, all:true, why:'taken by the priests'}, fn('loseItems'), to(118));
def(552, iff('title:Protector of Sokara', [to(185)], [ch('The captain demands 60 Shards in \u2018harbor duties\u2019.', ['Hand over the money', 401, 'gold>=60'], ['Refuse outright', 311])]));
def(553, ch('The ghoul!', ['Fight it', 617], ['Invoke the power of the gods', 144], ['Use some salt and iron filings', 303, 'has:salt and iron filings']));
def(554, item('copper amulet'), ch('A booby-trapped chest.', ['Pick the lock: a THIEVERY roll (Difficulty 9)', [AR('THIEVERY', 9, 6, 64)]], ['Use sorcery: a MAGIC roll (Difficulty 9)', [AR('MAGIC', 9, 6, 64)]], ['Leave the chest and return to the surface', 10]));
def(555, harbor({port:'Yellowport', q:'The harbormaster of Yellowport', ships:SHIPS3, crewUp:[50, 100], crew0:'poor',
  pass:[['Marlock City', 10, 150], ['Isle of the Druids', 15, 301], ['Sorcerer\u2019s Isle', 30, 234], ['Copper Island', 30, 424]],
  cargo:CARGO([190, 170], [200, 180], [600, 500], [350, 250], [900, 810], [350, 300], [180, 160])}, []),
  ch('Leaving the harbormaster.', ['Go to your ship and set sail', [fn('board', {port:'Yellowport'}), to(499)], 'shipHere'], ['Go to the city center', 10]));
def(556, cw('Amends'), drop('vial of yellow dust'), pick('Oliphard\u2019s spell: add 1 to the ability of your choice', 'abilities', {n:1, why:'Oliphard\u2019s spell'}), iff('prof:Mage', [to(426)], [to(378)]));
def(557, ch('Who is the rightful ruler of Sokara?', ['Grieve Marlock', 631], ['Nergan Corin', 664]));
def(558, ch('The road between Trefoille and Caran Baru.', ['Go to Trefoille', 250], ['Follow the road north', 387], ['Go north into the Curstmoor', 175], ['Go east to the river', 310]));
def(559, ch('The coastal waters off the Shadar Tor.', ['Sail north-west toward Marlock City', 222], ['Sail north-east toward Yellowport', 29], ['Sail south into the Violet Ocean', 416]));
def(560, ch('The western wilderness.', ['Climb the peak', 658], ['Head west to the river', 99], ['Head north into the Forest of Larun', 47], ['Go south to the Curstmoor', 175], ['Travel east to the road', 558]));
def(561, fn('fishRoll'), to(135));
def(562, AR('MAGIC', 10, 374, 643));
def(563, ch('Renounce Sig?', ['Renounce: pay 50 Shards and lose 1 THIEVERY', [pay(50, 'compensation'), god(''), abil('THIEVERY', -1, 'Sig no longer watches over you'), to(100)], ['god:Sig', 'gold>=50']], ['Change your mind', 100]));
def(564, cw('Appease'), to(100));
def(565, AR('THIEVERY', 10, 654, 376));
def(566, {t:'gold', n:0, all:true, why:'taken when you are caught'}, fn('loseItems'), to(454));
def(567, to(412));
def(568, ch('The temple of Elnir.', ['Become an initiate', 440], ['Renounce worship', 241], ['Seek a blessing', 73], ['Leave the temple', 100]));
def(569, fight([['First Golem', 5, 11, 10], ['Second Golem', 5, 11, 10]], {seq:1, win:162, lose:488}));
def(570, fight([['Tree Guard', 3, 7, 10]], {winAt:5, note:'Bring the tree down to 5 Stamina or less and it gives in.', win:148, lose:[fn('setStam', {n:1}), {t:'gold', n:0, all:true, why:'gone when you wake'}, to(195)]}));
def(571, ch('The merchants\u2019 guild of Marlock City.', ['Visit the guildmaster', 290], ['Make an investment', 104], ['Check on investments', 88, 'invested:Marlock City'], ['Deposit or withdraw money', [flag('bankAt', 'Marlock City'), to(605)]], ['Return to the town center', 100]));
def(572, ch('Thirty ratmen chase you.', ['Lose them in the tunnels', 79], ['Try some magic', 296], ['Hide', 127]));
def(573, ch('Renounce the Three Fortunes?', ['Renounce: roll for the price', [roll('The Three Fortunes decide your price', 1, [[1, 2, [note('You are free to go.')]], [3, 4, [pay(25, 'compensation')]], [5, 6, [ep(-1, 'a sacrifice of blood')]]]), god(''), to(86)], 'god:The Three Fortunes'], ['Reconsider', 86]));
def(574, heal('the general\'s healers'), fn('cureOne', {k:['disease', 'poison'], all:1}), fn('generalAid'), iff('has:coded missive', [to(677)], [to(100)]));
def(575, drop('black dragon shield'), uncw('Axe'), rank(), to(400));
def(576, ch('Up the Stinking River.', ['Go to the Lake of the Sea Dragon', 135], ['Follow the river south', 310], ['Go west to the road', 558], ['East into the countryside', 278]));
def(577, ch('The gorlock is inside the cave.', ['Challenge the beast to combat', 174], ['Wait for it to leave the cave', 287]));
def(578, flag('attar427'), to(427));
def(579, roll('The delta of the River Grimm', 1, [[1, 2, [ep(-1, 'a crab bite')]], [3, 4, [note('Nothing happens.')]], [5, 6, [item('ink sac')]]]),
  ch('The delta of the River Grimm.', ['Go to Marlock City', 100], ['Follow the river north', 99], ['Travel west into Golnir', [away(CGG, 219, 579)]]));
def(580, to(202));
def(581, die('You are hanged.'));
def(582, vsRank('Escape the dragon: one die, at or under your Rank', 1, 637, 477));
LOSTSEA(583);
def(584, ch('The kiss of the mer-folk lets you breathe water.', ['Be kissed by the mer-folk', 254], ['Return to the clifftop tor', 35]));
def(585, fight([['Bandit', 4, 6, 6]], {win:236}));
def(586, iff('bless:Safety from Storms|has:conch of safety from storms', [fn('stormSafe'), to(85)], [roll('The storm: one die for a barque, two for a brigantine, three for a galleon', 'ship', [[-9, 3, 182], [4, 5, 530], [6, 99, 85]], {mods:[[1, 'crew:good', 'a good crew'], [2, 'crew:excellent', 'an excellent crew']]})]));
def(587, cw('Almanac'), to(10));
def(588, to(10));
def(589, fight([['Man with eyepatch', 5, 8, 12]], {win:92}));
def(590, AR('MAGIC', 11, 231, 357));
def(591, to(32));
def(592, AR('MAGIC', 11, 638, 111));
def(593, ch('You are under Tyrnai\u2019s curse.', ['Throw a weapon (COMBAT +1) into the waters', [fn('throwWeapon'), to(354)], 'wpnExact1'], ['You have no such weapon, or keep it', 450]));
def(594, to(358));
def(595, AR('THIEVERY', 11, 608, 475));
def(596, iff('has:oak staff', [to(653)], [iff(CW('Crag'), [to(160)], [ch('The demon door will not open without the password.', ['North to the Bronze Hills', 110], ['West to the River Grimm', 333], ['South into the country', 560], ['East to the road', 387])])]));
def(597, drop('ghoul\u2019s head'), ch('The warden\u2019s reward: choose one.', ['An amber wand (MAGIC +1)', [item('amber wand (MAGIC +1)')]], ['500 Shards', [gold(500, 'the warden\'s reward')]], ['A free resurrection deal', [res(350, 'Temple of Nagil, The War-Torn Kingdom 350')], '!res']),
  iff('ill:Ghoulbite', [to(156)], [to(100)]));
def(598, cure(['disease', 'poison']), to(510));
def(599, ch('Arrange resurrection at the temple of Tyrnai?', ['Arrange it: 200 Shards (an initiate)', [pay(200, 'resurrection'), res(500, 'Temple of Tyrnai, The War-Torn Kingdom 500'), to(526)], ['god:Tyrnai', 'gold>=200']], ['Arrange it: 800 Shards', [pay(800, 'resurrection'), res(500, 'Temple of Tyrnai, The War-Torn Kingdom 500'), to(526)], ['!god:Tyrnai', 'gold>=800']], ['Not now', 526]));
def(600, ch('You wait until Thursday.', ['Follow Fourze', 383], ['Head for the old farm', 263]));
def(601, iff('title:Protector of Sokara', [to(669)], [to(100)]));
def(602, ch('The road between the Shadar Tor and Trefoille.', ['Go to Trefoille', 250], ['Head for the Shadar Tor', 35]));
def(603, fn('blessing', {k:'Luck', cost:[20, 80], god:'The Three Fortunes'}), to(86));
def(604, item('conch of safety from storms x 3'), to(507));
def(605, {t:'bank', then:[ch('Leave the guild.', ['In Yellowport', 10, 'f:bankAt=Yellowport|!f:bankAt'], ['In Marlock City', 100, 'f:bankAt=Marlock City|!f:bankAt'], ['In Caran Baru', 400, 'f:bankAt=Caran Baru|!f:bankAt'], ['If paying a ransom', [fn('ransom')], 'f:ransom'])]});
def(606, pick('The Book of Excellence: add 1 to the ability of your choice', 'abilities', {n:1, why:'the Book of Excellence'}), to(47));
def(607, fn('sink'), roll('Save yourself: two dice; more than your Rank and you drown', 2, [], {cmp:'rank', yes:[{t:'roll', q:'Lose one die of Stamina', n:1, hurt:true, why:'the swim to shore', tbl:[[1, 6, A(447)]]}], no:[to(680)]}));
def(608, to(554));
def(609, to(441));
def(610, iff('ticked', [to(400)], [tick(), ch('A trau is for sale at 100 Shards.', ['Buy the trau', [pay(100, 'the trau'), item('caged trau'), to(545)], 'gold>=100'], ['Leave the market', 400])]));
def(611, iff(CW('Anvil'), [to(130)], [iff(CW('Axe'), [to(521)], [ch('The Castle of the Dragon Knights.', ['Leave', 276], ['Take the wager and joust', 297, ['weapon', 'armor']])])]));
def(612, iff('ticked', [to(549)], [tick(), drop('boar\u2019s tusk'), abil('SCOUTING', 1, 'the priestess\u2019s teaching'), to(195)]));
def(613, iff('bless:Safety from Storms|has:conch of safety from storms', [fn('stormSafe'), to(439)], [roll('The storm: one die for a barque, two for a brigantine, three for a galleon', 'ship', [[-9, 3, 485], [4, 5, 70], [6, 99, 439]], {mods:[[1, 'crew:good', 'a good crew'], [2, 'crew:excellent', 'an excellent crew']]})]));
def(614, ep(5, 'rest at High Therys'), ch('High Therys.', ['Follow the river north', 576], ['Follow the river south', 82], ['Head east into the countryside', 278], ['Go west to the main road', 558]));
def(615, ch('The temple of Lacuna.', ['Become an initiate', 170], ['Renounce worship', 253], ['Seek a blessing', 482], ['Leave the temple', 400]));
def(616, fn('loseShip', {aboard:1}), die('Your own first mate kills you with his spear.'));
def(617, fight([['Ghoul', 3, 7, 15]], {win:196, hurtFlag:'ghoulHurt'}));
def(618, fn('initiate', {god:'Lacuna', cost:30}), to(544));
def(619, iff('ticked', [to(339)], [tick(), ch('A blazing house.', ['Attempt a rescue', 262], ['Walk on', 100])]));
def(620, to(100));
def(621, ch('The coast road between Yellowport and Venefax.', ['Travel to Blessed Springs', 510], ['Head for Venefax', 427], ['Go north across country', 548], ['South to Yellowport', 10]));
def(622, item('magic chest'), gold(50, 'a pouch from the hoard'), uncw('Avenge'), to(135));
def(623, shop([...ARM([50, 45], [X, 90], [X, X], [X, X], [X, X], [X, X]).slice(0, 2), ...WPN([50, 40], [X, 200], [X, X], [X, X]).slice(0, 2), ROW('Other items', 'Rope', 50, 45), ROW('Other items', 'Lantern', 100, 90), ROW('Other items', 'Climbing gear', 100, 90), ROW('Other items', 'Scorpion antidote', 100, 90)], 427, {q:'The Venefax Market'}));
def(624, ch('Renounce the Twin Gods?', ['Renounce: pay 30 Shards', [pay(30, 'compensation'), god(''), to(220)], ['god:Alvir and Valmir', 'gold>=30']], ['Change your mind', 220]));
def(625, ill('Curse of Tyrnai', {COMBAT:-1}, 'curse'), to(400));
def(626, item('jug of faery mead', 'enchanted spear (COMBAT +2)'), ch('Out of the faery mound.', ['Go north across country', 560], ['Head east to the road', 558], ['Go to Trefoille', 250], ['Go to Marlock City', 100], ['Head west toward the River Grimm', 99]));
def(627, to(10));
def(628, AR('MAGIC', 10, 374, 643));
def(629, iff(CW('Assassin'), [to(256)], [to(474)]));
def(630, iff(CW('Apple'), [to(594)], [ch('The tree guard bars the way.', ['Return to the Trading Post', 195], ['Attack the tree', 570], ['Try to persuade it to let you pass', 237])]));
def(631, ep(-3, 'an arrow in the shoulder'), roll('Shot at as you climb down', 1, [[1, 2, [ep(-6, 'hit twice')]], [3, 4, [ep(-3, 'hit once')]], [5, 6, [note('They miss you completely.')]]]), to(474));
def(632, AR('SANCTITY', 12, 392, 125));
def(633, roll('A familiar stretch of coast', 1, [[1, 2, 120], [3, 4, 430], [5, 6, 136]]));
def(634, fight([['Gryphon', 4, 5, 7]], {win:[item('bag of pearls'), gold(10, 'in the nest'), to(658)]}));
def(635, iff('ticked', [to(470)], [tick(), to(80)]));
def(636, iff('god', [note('You are already an initiate of another god.')], [iff('COMBAT>=6', [opt('Become an initiate of Tyrnai (no fee)?', ['Become one', god('Tyrnai')])], [note('You need a COMBAT score of at least 6.')])]), to(282));
def(637, to(135));
def(638, item('golden net'), ch('Back at the Shadar Tor.', ['Take the road to Trefoille', 602], ['Take the road to Marlock City', 166]));
def(639, iff('bless:Safety from Storms|has:conch of safety from storms', [fn('stormSafe'), to(507)], [roll('The storm: one die for a barque, two for a brigantine, three for a galleon', 'ship', [[-9, 3, 219], [4, 5, 67], [6, 99, 507]], {mods:[[1, 'crew:good', 'a good crew'], [2, 'crew:excellent', 'an excellent crew']]})]));
def(640, heal('restored to life'), res(null), to(282));
def(641, ch('The Gambler\u2019s Den: 5 Shards entrance.', ['Pay the 5 Shards', [pay(5, 'entrance'), to(91)], 'gold>=5'], ['Don\u2019t pay', 100]));
def(642, drop('caged trau'), to(400));
def(643, ch('Your thirst is terrible.', ['Turn back', 244], ['Press on', 78]));
def(644, to(554));
def(645, iff('ticked', [to(248)], [tick(), item('oak staff'), to(678)]));
def(646, ep(-3, 'lost for days'), to(110));
def(647, ch('The golem grabs you.', ['Run away', 349], ['Fight the golem', 81]));
def(648, item('magic chest'), pick('Choose up to three treasures from the hoard', [['Enchanted sword (COMBAT +3)', [item('enchanted sword (COMBAT +3)')]], ['Plate armor (Defense +5)', [item('plate armor (Defense +5)')]], ['Ebony wand (MAGIC +2)', [item('ebony wand (MAGIC +2)')]], ['500 Shards', [gold(500, 'from the hoard')]], ['Magic mandolin (CHARISMA +2)', [item('magic mandolin (CHARISMA +2)')]], ['Gold compass (SCOUTING +2)', [item('gold compass (SCOUTING +2)')]], ['Magic lockpicks (THIEVERY +2)', [item('magic lockpicks (THIEVERY +2)')]], ['Silver holy symbol (SANCTITY +2)', [item('silver holy symbol (SANCTITY +2)')]]], {max:3}), uncw('Avenge'), to(135));
def(649, iff('ticked', [to(114)], [tick(), rank(), to(100)]));
def(650, drop('moonstone of teleportation'), heal('Elissia the Traveller'), cure(['disease', 'poison']), to(100));
def(651, drop('caged trau'), gold(150, 'the overseer'), to(400));
def(652, iff('title:King\u2019s Champion', [to(2)], [iff(CW('Ambuscade'), [to(629)], [iff(CW('Ark'), [to(353)], [ch('The soldier wants to parley.', ['Talk to him', 557], ['Attack him straight away', 49])])])]));
def(653, AR('SCOUTING', 12, 217, 7));
def(654, to(400));
def(655, iff('ticked', [to(574)], [tick(), gold(1000, 'the general\'s chest'), fn('nextTitle'), rank(), iff('has:coded missive', [to(677)], [to(100)])]));
def(656, iff('has:magic chest', [to(672)], [iff('has:verdigris key', [to(431)], [ch('Oliphard\u2019s pavilion.', ['Teleport to Marlock City (100 Shards)', [pay(100, 'teleport'), to(100)], 'gold>=100'], ['Teleport to Caran Baru (100 Shards)', [pay(100, 'teleport'), to(400)], 'gold>=100'], ['Teleport to Wishport (100 Shards; Cities of Gold and Glory 217)', [pay(100, 'teleport'), away(CGG, 217, 656)], 'gold>=100'], ['Teleport to Dweomer (100 Shards; Over the Blood-Dark Sea 100)', [pay(100, 'teleport'), away(BOG, 100, 656)], 'gold>=100'],
  ['Take the road to the Shadar Tor', 602], ['Take the road to Marlock City', 377], ['Head into the Curstmoor', 175], ['Take the road north', 558], ['Take the road to Yellowport', 233])])]));
def(657, opt('Squeeze a little venom from its sting?', ['Take it', item('scorpion venom')]), iff('f:scorpHurt', [unflag('scorpHurt'), ill('Scorpion venom', {COMBAT:-1, THIEVERY:-1, SCOUTING:-1}, 'poison'), iff(['has:scorpion antidote', 'ill:Scorpion venom'], [drop('scorpion antidote'), cure(null, 'Scorpion venom')])]), iff(CW('Artefact'), [to(406)], [to(492)]));
def(658, ch('The foot of Devil\u2019s Peak.', ['Make the ascent', 340, 'has:climbing gear'], ['Leave', 560]));
def(659, cw('Altruist'), drop('leash'), to(400));
def(660, heal('the commander\'s lodgings'), ch('Fort Estgard.', ['East into Nerech', [away(PHD, 225, 660)]], ['North-west to Fort Mereth', 299], ['South-east to Fort Brilon', 259], ['West into the farmlands', 548]));
def(661, iff('wpn1', [to(43)], [to(260)]));
def(662, abil('CHARISMA', -1, 'the whipping'), cw('Anger'), uncw('Ashen'), to(565));
def(663, die('You end up as food for scorpion larvae.'));
def(664, ch('Captain Vorkung tells you to leave.', ['Convince him you are on his side: a CHARISMA roll (Difficulty 9)', [AR('CHARISMA', 9, 25, 179, {mods:[[1, 'prof:Warrior/Rogue/Wayfarer', 'your profession']]})]], ['Climb down the mountains', 474]));
def(665, iff('has:wolf pelt', [to(516)], [to(280)]));
def(666, ch('The Weary Pilgrim Tavern.', ['South', 558], ['North', 347], ['West into the Forest of Larun', 47], ['East to the lake and Cadmium', 135]));
def(667, iff('ticked', [to(660)], [tick(), abil('COMBAT', 1, 'the commander\'s training'), ch('Fort Estgard.', ['East into Nerech', [away(PHD, 225, 667)]], ['North-west to Fort Mereth', 299], ['South-east to Fort Brilon', 259], ['West into the farmlands', 548])]));
def(668, roll('Digging in the silver mine', 2, [[2, 4, [ep(-2, 'a rockfall')]], [5, 8, [note('No luck, and your hour is up.')]], [9, 12, [item('silver nugget')]]]),
  ch('Leaving the Bronze Hills.', ['To Caran Baru', 400], ['South into the Forest of Larun', 47], ['West to the River Grimm', 333], ['North into the Western Wilderness', 276]));
def(669, iff(CW('Assist'), [to(102)], [cw('Assist'), iff('has:coded missive', [to(677)], [to(100)])]));
def(670, to(250));
def(671, iff('rul:r310=b', [tick('310')]), gold(80, 'the villagers\' gratitude'), ch('You resume your journey.', ['Follow the river north', 576], ['Follow the river south', 82], ['Head east into the countryside', 278], ['Go west to the main road', 558]));
def(672, drop('magic chest'), rank(), to(656));
def(673, roll('The Curstmoor', 1, [[1, 2, [fight([['Wolf', 3, 5, 7]], {win:[item('wolf pelt')]})]], [3, 4, [note('Nothing happens.')]], [5, 6, [gold(10, 'on an old skeleton')]]]),
  ch('The Curstmoor.', ['North across the country', 560], ['East to the road', 558], ['To Trefoille', 250], ['To Marlock City', 100], ['West toward the River Grimm', 99]));
def(674, ch('A safe path through the pentacle.', ['Leave: it is too dangerous', 47], ['Try the path: a THIEVERY roll (Difficulty 9)', [AR('THIEVERY', 9, 606, 661)]]));
def(675, to(195));
def(676, drop('coded missive'), gold(200, 'the king\'s reward'), iff(CW('Deliver'), [to(98)], [to(474)]));
def(677, drop('coded missive'), gold(150, 'the general\'s reward'), to(100));
def(678, iff(CW('Aspen'), [to(195)], [AR('SCOUTING', 10, 679, 36)]));
def(679, to(128));
def(680, fn('dead680'));
const REG = {"1":"beach","20":"beach","65":"gates","11":"gates","192":"gates","257":"oldforest","678":"oldforest","679":"oldforest","36":"oldforest","128":"oldforest","630":"treegate","358":"cityoftrees","195":"tradingpost","10":"yellowport","100":"marlock","400":"caranbaru","250":"trefoille","427":"venefax","510":"blessed","135":"cadmium","310":"hightherys","614":"hightherys","35":"shadartor","299":"fortmereth","472":"fortestgard","259":"fortbrilon","271":"citadel","611":"dragoncastle","276":"nwwild","658":"devilspeak","110":"bronzehills","47":"larun","596":"tomb","474":"coldbleak","652":"rebels","495":"disasterbay","3":"westfoot","244":"eastfoot","232":"damor","99":"grimmeast","123":"grimmnorth","333":"grimmmid","579":"delta","175":"curstmoor","673":"curstmoor","560":"westwild","278":"flint","548":"farmlands","60":"newild","492":"scorptrack","32":"scorpmound","621":"coastroad","233":"yptref","412":"yptref","558":"roadtrefcb","387":"wearypilgrim","347":"roadsouthcb","201":"citadelroad","458":"merethroad","518":"northroad","166":"torroad","602":"tortref","377":"marltref","466":"roadbsbrilon","87":"pilgrims","82":"stinklow","576":"stinkup","29":"ypwaters","439":"ypwaters","120":"torwaters","559":"torwaters","222":"marlwaters","420":"marlwaters","190":"brilonwaters","209":"brilonwaters","430":"scorpwaters","85":"scorpwaters","136":"whispers","507":"whispers","547":"sunken","41":"sunken","203":"lake","217":"willowgrove","118":"mines","600":"farm","8":"gates","180":"gates","330":"gates","594":"treegate","570":"treegate","237":"treegate","645":"cityoftrees","544":"tradingpost","452":"tradingpost","332":"tradingpost","181":"tradingpost","50":"yellowport","273":"yellowport","523":"yellowport","30":"yellowport","555":"yellowport","405":"yellowport","302":"yellowport","442":"yellowport","300":"yellowport","506":"yellowport","141":"yellowport","316":"yellowport","220":"yellowport","526":"yellowport","40":"yellowport","460":"yellowport","158":"marlock","154":"marlock","71":"marlock","235":"marlock","568":"marlock","396":"marlock","142":"marlock","571":"marlock","138":"marlock","434":"marlock","535":"marlock","601":"marlock","418":"caranbaru","215":"caranbaru","112":"caranbaru","473":"caranbaru","282":"caranbaru","615":"caranbaru","86":"caranbaru","177":"caranbaru","184":"caranbaru","656":"trefoille","578":"venefax","152":"venefax","497":"venefax","338":"venefax","63":"venefax","450":"blessed","342":"blessed","483":"blessed","398":"blessed","382":"cadmium","292":"cadmium","283":"hightherys","515":"shadartor","97":"shadartor","667":"fortestgard","130":"dragoncastle","521":"dragoncastle","297":"dragoncastle","340":"devilspeak","668":"bronzehills","653":"tomb","160":"tomb","5":"coldbleak","2":"rebels","629":"rebels","353":"rebels","557":"rebels","49":"rebels","665":"westfoot","536":"eastfoot","151":"damor","285":"damor","480":"damor","390":"curstmoor","66":"curstmoor","318":"scorptrack","406":"scorpmound","146":"yptref","567":"yptref","666":"wearypilgrim","613":"ypwaters","165":"ypwaters","366":"ypwaters","324":"torwaters","207":"torwaters","416":"torwaters","124":"marlwaters","169":"marlwaters","502":"marlwaters","38":"brilonwaters","504":"brilonwaters","249":"brilonwaters","586":"scorpwaters","56":"scorpwaters","264":"scorpwaters","176":"scorpwaters","639":"whispers","337":"whispers","108":"whispers","312":"whispers","13":"whispers","206":"whispers","121":"sunken","592":"sunken","487":"sunken","267":"lake","356":"willowgrove","646":"willowgrove","351":"mines","565":"mines","383":"farm","263":"farm","148":"treegate","391":"treegate","410":"treegate","248":"cityoftrees","618":"tradingpost","334":"tradingpost","52":"tradingpost","471":"tradingpost","74":"tradingpost","155":"tradingpost","27":"yellowport","95":"yellowport","456":"yellowport","191":"yellowport","200":"yellowport","150":"yellowport","301":"yellowport","234":"yellowport","424":"yellowport","499":"yellowport","122":"yellowport","46":"yellowport","355":"yellowport","605":"yellowport","93":"yellowport","587":"yellowport","277":"yellowport","21":"yellowport","178":"yellowport","265":"yellowport","331":"yellowport","368":"yellowport","261":"yellowport","481":"yellowport","77":"yellowport","291":"yellowport","143":"yellowport","388":"yellowport","531":"yellowport","294":"yellowport","624":"yellowport","448":"yellowport","411":"yellowport","435":"yellowport","69":"yellowport","373":"yellowport","599":"yellowport","327":"yellowport","164":"yellowport","147":"marlock","343":"marlock","68":"marlock","275":"marlock","517":"marlock","409":"marlock","187":"marlock","478":"marlock","48":"marlock","113":"marlock","437":"marlock","563":"marlock","197":"marlock","440":"marlock","241":"marlock","73":"marlock","372":"marlock","455":"marlock","84":"marlock","290":"marlock","104":"marlock","88":"marlock","115":"marlock","15":"marlock","129":"marlock","619":"marlock","9":"marlock","669":"marlock","117":"caranbaru","610":"caranbaru","459":"caranbaru","246":"caranbaru","636":"caranbaru","514":"caranbaru","107":"caranbaru","33":"caranbaru","170":"caranbaru","253":"caranbaru","482":"caranbaru","258":"caranbaru","573":"caranbaru","603":"caranbaru","451":"caranbaru","341":"caranbaru","672":"trefoille","431":"trefoille","623":"venefax","525":"venefax","378":"blessed","323":"blessed","225":"blessed","463":"blessed","577":"blessed","486":"blessed","590":"hightherys","205":"shadartor","314":"shadartor","584":"shadartor","159":"shadartor","660":"fortestgard","321":"dragoncastle","19":"dragoncastle","370":"dragoncastle","239":"devilspeak","34":"devilspeak","7":"tomb","461":"tomb","674":"tomb","309":"tomb","529":"coldbleak","676":"rebels","98":"rebels","256":"rebels","631":"rebels","664":"rebels","516":"westfoot","280":"westfoot","628":"eastfoot","562":"eastfoot","438":"eastfoot","17":"curstmoor","28":"curstmoor","657":"scorptrack","449":"scorpmound","139":"scorpmound","485":"ypwaters","70":"ypwaters","552":"ypwaters","444":"ypwaters","607":"torwaters","83":"torwaters","137":"torwaters","293":"torwaters","464":"torwaters","346":"marlwaters","583":"marlwaters","443":"marlwaters","286":"marlwaters","394":"marlwaters","325":"brilonwaters","397":"brilonwaters","345":"brilonwaters","39":"brilonwaters","182":"scorpwaters","530":"scorpwaters","496":"scorpwaters","131":"scorpwaters","537":"scorpwaters","219":"whispers","67":"whispers","37":"whispers","522":"whispers","604":"whispers","132":"whispers","457":"whispers","213":"sunken","638":"sunken","111":"sunken","348":"sunken","189":"sunken","505":"lake","582":"lake","662":"mines","654":"mines","376":"mines","585":"farm","72":"farm","491":"farm","319":"cityoftrees","369":"tradingpost","375":"yellowport","255":"yellowport","26":"yellowport","543":"yellowport","384":"yellowport","359":"yellowport","227":"yellowport","632":"yellowport","221":"yellowport","538":"yellowport","635":"yellowport","198":"yellowport","404":"yellowport","361":"yellowport","627":"yellowport","4":"yellowport","462":"yellowport","247":"yellowport","42":"yellowport","469":"marlock","597":"marlock","550":"marlock","75":"marlock","403":"marlock","512":"marlock","446":"marlock","226":"marlock","542":"marlock","44":"marlock","266":"marlock","641":"marlock","339":"marlock","262":"marlock","272":"marlock","102":"marlock","677":"marlock","149":"caranbaru","468":"caranbaru","545":"caranbaru","659":"caranbaru","186":"caranbaru","467":"caranbaru","305":"caranbaru","313":"caranbaru","575":"caranbaru","329":"caranbaru","593":"blessed","556":"blessed","598":"blessed","174":"blessed","287":"blessed","315":"blessed","231":"hightherys","357":"hightherys","493":"shadartor","254":"shadartor","417":"dragoncastle","126":"devilspeak","199":"devilspeak","606":"tomb","661":"tomb","43":"tomb","260":"tomb","25":"rebels","179":"rebels","374":"eastfoot","643":"eastfoot","626":"curstmoor","268":"curstmoor","588":"curstmoor","503":"scorpmound","105":"scorpmound","295":"scorpmound","663":"scorpmound","193":"coastroad","90":"ypwaters","185":"ypwaters","401":"ypwaters","311":"ypwaters","51":"ypwaters","402":"ypwaters","447":"torwaters","453":"marlwaters","173":"brilonwaters","194":"brilonwaters","465":"brilonwaters","591":"scorpwaters","317":"scorpwaters","106":"scorpwaters","436":"whispers","513":"whispers","408":"whispers","413":"whispers","307":"whispers","362":"lake","561":"lake","637":"lake","477":"lake","236":"farm","371":"farm","527":"farm","612":"tradingpost","344":"yellowport","392":"yellowport","125":"yellowport","57":"yellowport","252":"yellowport","18":"yellowport","157":"yellowport","470":"yellowport","80":"yellowport","55":"yellowport","508":"yellowport","423":"yellowport","308":"yellowport","156":"marlock","380":"marlock","134":"marlock","229":"marlock","163":"marlock","511":"marlock","328":"marlock","620":"marlock","76":"marlock","498":"marlock","91":"marlock","546":"marlock","133":"marlock","649":"marlock","655":"marlock","533":"caranbaru","393":"caranbaru","14":"caranbaru","642":"caranbaru","651":"caranbaru","395":"caranbaru","551":"caranbaru","367":"caranbaru","609":"caranbaru","528":"caranbaru","354":"blessed","426":"blessed","23":"hightherys","541":"hightherys","116":"shadartor","238":"shadartor","12":"shadartor","281":"shadartor","421":"devilspeak","210":"devilspeak","634":"devilspeak","490":"tomb","399":"rebels","78":"eastfoot","532":"scorpmound","633":"ypwaters","484":"ypwaters","335":"ypwaters","153":"ypwaters","242":"ypwaters","62":"ypwaters","519":"brilonwaters","389":"brilonwaters","214":"brilonwaters","306":"scorpwaters","489":"scorpwaters","429":"whispers","616":"whispers","16":"lake","274":"lake","414":"farm","422":"farm","549":"tradingpost","216":"yellowport","161":"yellowport","454":"yellowport","425":"yellowport","320":"yellowport","572":"yellowport","202":"yellowport","564":"marlock","419":"marlock","360":"marlock","109":"marlock","114":"marlock","574":"marlock","589":"caranbaru","211":"caranbaru","476":"caranbaru","441":"caranbaru","445":"caranbaru","284":"caranbaru","479":"hightherys","520":"hightherys","326":"hightherys","245":"hightherys","322":"shadartor","53":"shadartor","365":"devilspeak","54":"devilspeak","385":"rebels","581":"rebels","524":"eastfoot","415":"eastfoot","89":"whispers","363":"whispers","251":"lake","648":"lake","298":"lake","212":"lake","407":"yellowport","566":"yellowport","188":"yellowport","534":"yellowport","270":"yellowport","204":"yellowport","101":"yellowport","61":"yellowport","79":"yellowport","296":"yellowport","127":"yellowport","428":"yellowport","595":"yellowport","24":"yellowport","336":"yellowport","553":"marlock","45":"marlock","540":"marlock","92":"caranbaru","58":"caranbaru","304":"caranbaru","22":"caranbaru","168":"caranbaru","349":"caranbaru","569":"caranbaru","171":"hightherys","671":"hightherys","167":"rebels","230":"rebels","622":"lake","31":"lake","119":"yellowport","386":"yellowport","59":"yellowport","243":"yellowport","224":"yellowport","381":"yellowport","494":"yellowport","352":"yellowport","269":"yellowport","183":"yellowport","145":"yellowport","608":"yellowport","475":"yellowport","644":"yellowport","208":"yellowport","617":"marlock","144":"marlock","303":"marlock","433":"marlock","539":"caranbaru","647":"caranbaru","162":"caranbaru","488":"caranbaru","96":"yellowport","580":"yellowport","554":"yellowport","196":"marlock","223":"marlock","289":"marlock","172":"marlock","379":"marlock","509":"caranbaru","228":"caranbaru","81":"caranbaru","432":"yellowport","218":"yellowport","6":"yellowport","64":"yellowport","625":"caranbaru","279":"caranbaru","94":"caranbaru","288":"yellowport","350":"marlock","500":"yellowport","640":"caranbaru","650":"marlock","501":"yellowport","670":"trefoille","675":"tradingpost","140":"yellowport","240":"marlock","103":"marlwaters","364":"scorpwaters"};

/* ---------- helpers for the hero's world ---------- */
const SH = {Barque:1, Brigantine:2, Galleon:3};
const nk = s => String(s||'').toLowerCase().replace(/[\u2018\u2019']/g, "'").replace(/[^a-z0-9']/g, '');
const WEAP = /\b(sword|axe|battle-axe|spear|staff|mace|dagger|trident|knife|hammer|club|bow|crossbow|scimitar|cutlass|flail|halberd|lance|pike|sabre|rapier|maul|weapon|blade)\b/i;
const iname = s => String(s).replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s*x\s*\d+$/, '').trim();
const isWpn = s => { const n = iname(s).toLowerCase(); if(/^(oak|willow) staff$/.test(n)) return false; return WEAP.test(n); };
const cbonus = s => { const m = String(s).match(/COMBAT\s*\+\s*(\d+)/i); return m ? +m[1] : 0; };
const dbonus = s => { const m = String(s).match(/Defen[cs]e\s*\+\s*(\d+)/i); return m ? +m[1] : 0; };
const aboardOf = c => (c.ships || []).find(s => s.id === (c.sf || {}).aboard);
const TITLES = ['Outcast', 'Commoner', 'Guildmember', 'Master', 'Gentleman', 'Baron', 'Count', 'Earl', 'Marquis', 'Duke'];
const TITLE_F = ['Outcast', 'Commoner', 'Guildmember', 'Mistress', 'Lady', 'Baroness', 'Countess', 'Viscountess', 'Marchioness', 'Duchess'];
const lostItems = c => { const keep = (c.sf || {}).keepRing ? (c.inv || []).filter(x => /royal ring/i.test(x)) : []; c.inv = keep; if(c.sf) delete c.sf.keepRing; };
const roll1 = (q, n, rows, o) => Object.assign({t:'roll', q, n, tbl:rows.map(r => [r[0], r[1], A(r[2])])}, o || {});

const FN = {
  visit(c, st, H){ const F = H.F(c);
    const arrived = F.arrivePend === st.city; if(arrived) delete F.arrivePend;
    F.arrived4 = false; if(arrived && st.box){ c.ticks = c.ticks || {}; const T = c.ticks[c.g.book] = c.ticks[c.g.book] || {}; T[c.g.sec] = (T[c.g.sec] || 0) + 1; if(T[c.g.sec] === st.box) F.arrived4 = true; } },
  buyHouse(c, st, H){ c.gold -= 200; c.houses = c.houses || {}; c.houses[st.city] = {items:[], gold:0}; H.say(c, `You buy a town house in ${st.city} for 200 Shards.`); },
  ensureHouse(c, st){ c.houses = c.houses || {}; if(!c.houses[st.city]) c.houses[st.city] = {items:[], gold:0}; },
  houseRoll(c, st, H){ const h = (c.houses || {})[st.city]; if(!h || (!h.items.length && !h.gold)) return [];
    const money = [note('Your possessions are safe.')], thief = [fn('houseLose', {city:st.city, gold:1})], all = [fn('houseLose', {city:st.city, items:1})];
    if(st.city === 'Marlock City') return [roll1('Your town house in Marlock City: is all safe?', 2, [[2, 10, money], [11, 11, thief], [12, 12, [fn('houseLose', {city:st.city, items:1, house:1})]]])];
    return [roll1(`Your town house in ${st.city}: is all safe?`, 2, [[2, 9, money], [10, 11, thief], [12, 12, all]])]; },
  houseLose(c, st, H){ const h = (c.houses || {})[st.city]; if(!h) return; if(st.gold){ H.say(c, `A thief has taken the ${h.gold} Shards you left in ${st.city}.`); h.gold = 0; }
    if(st.items){ H.say(c, st.city === 'Caran Baru' ? 'Raiding nomads have taken everything you left in your house.' : st.house ? 'An earthquake! Everything you left is lost, and the house with it.' : 'Burglars have taken everything you left in your house.'); h.items = []; }
    if(st.house){ delete c.houses[st.city]; } },
  houseLoot(c, st, H){ const h = (c.houses || {})[st.city]; if(h && h.items.length){ H.say(c, 'Your town house in Yellowport has been looted: everything stored there is gone.'); h.items = []; } },
  inn(c, st, H){ if(H.num(c.end) >= H.num(c.endI) || H.num(c.gold) < st.cost) return [];
    return [ch(`Stay a day for ${st.cost} Shard${st.cost > 1 ? 's' : ''} and recover 1 Stamina? (${c.end} of ${c.endI})`, ['Stay a day', [pay(st.cost, 'a day\u2019s lodging'), ep(1, 'a day\u2019s rest'), fn('inn', st)]], ['Go on', []])]; },
  blessing(c, st, H){ const init = nk(c.god) === nk(st.god), cost = init ? st.cost[0] : st.cost[1], has = (c.bless || []).some(b => nk(b) === nk(st.k));
    if(has) return [note(`You already have the ${st.k} blessing.`)];
    return [ch(`The blessing of ${st.god} (${st.k}): ${cost} Shards${init ? ' for an initiate' : ''}.`, ['Buy the blessing', [pay(cost, 'the blessing'), bless(st.k)], 'gold>=' + cost], ['Not now', []])]; },
  initiate(c, st, H){ if(c.god) return [note(`You are already an initiate of ${c.god}.`)];
    return [ch(`Become an initiate of ${st.god} for ${st.cost} Shards?`, ['Become one', [pay(st.cost, 'the initiation'), god(st.god)], 'gold>=' + st.cost], ['Not now', []])]; },
  cureAt(c, st, H){ const L = (c.ills || []).filter(x => st.k.includes(x.k)); if(!L.length) return [note('You have no disease or poison to cure.')];
    const cost = nk(c.god) === nk(st.god) ? st.cost[0] : st.cost[1];
    return [ch(`A cure costs ${cost} Shards.`, ...L.map(x => [`Cure the ${x.n}`, [pay(cost, 'the cure'), cure(null, x.n), fn('cureAt', st)], 'gold>=' + cost]), ['Not now', []])]; },
  cureOne(c, st, H){ const b = (c.ills || []).length; c.ills = (c.ills || []).filter(x => !st.k.includes(x.k)); if(c.ills.length < b) H.say(c, 'You are cured.'); },
  cureCurses(c){ c.ills = (c.ills || []).filter(x => x.k !== 'curse'); },
  cancelRes(c, st, H){ if(c.res && String(c.res.sec) === String(st.sec)){ c.res = null; H.say(c, 'Your resurrection deal here is cancelled.'); } },
  setStam(c, st, H){ c.end = Math.min(st.n, Math.max(1, H.num(c.endI))); H.say(c, `You have ${c.end} Stamina.`); },
  stamUp(c, st, H){ c.endI = H.num(c.endI) + st.n; c.end = H.num(c.end) + st.n; H.say(c, `+${st.n} Stamina, permanently (${c.end} of ${c.endI}).`); },
  saveStam(c){ c.sf.stam0 = c.end; },
  restoreStam(c, st, H){ if(c.sf.stam0 != null){ c.end = c.sf.stam0; delete c.sf.stam0; H.say(c, `Your Stamina is back to ${c.end}.`); } },
  rob(c, st, H){ const n = Math.min(st.n, H.num(c.gold)); c.gold = H.num(c.gold) - n; H.say(c, `You are robbed of ${n} Shards.`); },
  loseItems(c, st, H){ lostItems(c); H.say(c, 'You lose everything you were carrying.'); },
  poison(c, st, H){ c.sf.poisoned = false; if(!H.has(c, 'rat poison')) return [];
    return [ch('Smear your rat poison on your weapon (+3 to your rolls in this fight)?', ['Use the rat poison', [drop('rat poison'), flag('poisoned')]], ['Keep it', []])]; },
  gamble(c, st, H){ if(H.num(c.gold) < 1) return [note('You have no money to bet.')];
    return [num(`How much do you bet? (1 to ${Math.min(st.max, c.gold)} Shards)`, 'bet', {min:1, max:Math.min(st.max, c.gold), btn:'Bet'}),
      roll1('Roll for your bet', 2, [[2, 2, [fn('gambleWin', {m:5})]], [3, 4, [fn('gambleWin', {m:2})]], [5, 9, [fn('gambleWin', {m:-1})]], [10, 11, [fn('gambleWin', {m:2})]], [12, 12, [fn('gambleWin', {m:5})]]]),
      ch('The Gambler\u2019s Den.', ['Bet again', [fn('gamble', st)], 'gold>=1'], ['Stop gambling', []])]; },
  gambleWin(c, st, H){ const b = H.num(c.sf.bet); if(st.m < 0){ c.gold = Math.max(0, c.gold - b); H.say(c, `You lose your bet of ${b} Shards.`); } else { c.gold += b * st.m; H.say(c, `You win ${st.m} times your bet: +${b * st.m} Shards.`); } },
  investRoll(c, st, H){ c.invest = c.invest || {}; const v = H.num(c.invest[st.guild]); if(!v) return [note('You have nothing invested with this guild.')];
    const mods = [[1, 'god:The Three Fortunes', 'an initiate of the Three Fortunes'], [1, CW('Almanac'), 'Almanac'], [2, CW('Brush'), 'Brush'], [3, CW('Eldritch'), 'Eldritch']];
    const R = m => [fn('investApply', {guild:st.guild, m})];
    return [roll1(`How have your ${v} Shards done?`, 2, [[-9, 4, R(0)], [5, 6, R(0.5)], [7, 8, R(0.9)], [9, 10, R(1)], [11, 12, R(1.1)], [13, 14, R(1.5)], [15, 16, R(2)], [17, 99, R(3)]], {mods})]; },
  investApply(c, st, H){ const v = H.num(c.invest[st.guild]), n = Math.floor(v * st.m); c.invest[st.guild] = n; H.say(c, n === v ? 'Your investment is unchanged.' : n > v ? `Your investment grows to ${n} Shards.` : n ? `Your investment falls to ${n} Shards.` : 'You have lost the whole sum invested.'); },
  ransom(c){ return [to(501)]; },
  ifBroke(c, st, H){ c.gold = H.num(c.gold) + st.n; H.say(c, `The guildmaster gives you ${st.n} Shards.`); },
  generalAid(c, st, H){ const all = [...(c.inv || []), ...Object.values(c.houses || {}).flatMap(h => h.items)];
    if(!all.some(x => isWpn(x) || dbonus(x))){ const am = rul(c, 'r574') === 'b' ? 'chain mail (Defense +3)' : 'chain mail (Defense +1)'; c.inv.push('sword', am); H.say(c, `The general gives you a sword and ${am}.`); }
    const money = H.num(c.gold) + H.num(c.bank) + Object.values(c.invest || {}).reduce((a, v) => a + H.num(v), 0) + Object.values(c.houses || {}).reduce((a, h) => a + H.num(h.gold), 0);
    if(!money){ c.gold = 200; H.say(c, 'The general gives you 200 Shards.'); } },
  loseBlessing(c, st, H){ const B = c.bless || []; if(!B.length) return [note('You have no blessing to lose.')]; if(B.length === 1) return [unbless(B[0])];
    return [ch('You lose one blessing: which?', ...B.map(b => [b, [unbless(b)]]))]; },
  stormSafe(c, st, H){ if((c.bless || []).some(b => nk(b) === nk('Safety from Storms'))) return [unbless('Safety from Storms')];
    const i = (c.inv || []).findIndex(x => /^conch of safety from storms/i.test(x)); if(i < 0) return []; const m = c.inv[i].match(/x\s*(\d+)$/), n = m ? +m[1] : 1;
    if(n > 1) c.inv[i] = 'conch of safety from storms x ' + (n - 1); else c.inv.splice(i, 1); H.say(c, `You blow the conch: the storm passes you by${n > 1 ? ` (${n - 1} charge${n - 1 > 1 ? 's' : ''} left)` : ''}.`); },
  throwWeapon(c, st, H){ const L = (c.inv || []).filter(x => isWpn(x) && (rul(c, 'r593') === 'b' ? cbonus(x) >= 1 : cbonus(x) === 1));
    if(L.length === 1){ c.inv.splice(c.inv.indexOf(L[0]), 1); H.say(c, `You throw the ${L[0]} into the waters.`); return []; }
    return [ch('Which weapon do you throw?', ...L.map(x => [x, [drop(x)]]))]; },
  chooseGear(c, st, H){ const W = (c.inv || []).filter(isWpn), Am = (c.inv || []).filter(x => dbonus(x));
    return [ch('Which weapon do you bet?', ...W.map(x => [x, [flag('betW', x)]])), ch('Which armor do you bet?', ...Am.map(x => [x, [flag('betA', x)]]))]; },
  loseGear(c, st, H){ for(const k of ['betW', 'betA']){ const x = c.sf[k]; const i = (c.inv || []).indexOf(x); if(i >= 0){ c.inv.splice(i, 1); H.say(c, `You lose the ${x}.`); } delete c.sf[k]; } },
  winGear(c, st, H){ delete c.sf.betW; delete c.sf.betA; },
  fishRoll(c, st, H){ return [roll1('How many smolder fish do you catch?', 1, [[1, 6, [fn('fishAdd')]]])]; },
  fishAdd(c, st, H){ const n = c.g.lastRoll || 0; const add = []; for(let i = 0; i < n; i++) add.push(item('smolder fish')); return add; },
  nextTitle(c, st, H){ const r = Math.min(9, H.num(c.rank)); const t = (c.sex === 'f' ? TITLE_F : TITLES)[r]; return [title(t)]; },
  daggers(c, st, H){ const d = H.F(c) && 0; const D = defense(c);
    return [roll1(`The daggers: two dice; more than your Defense of ${D} and one hits you`, 2, [[2, D, [note('The daggers all miss.')]], [D + 1, 99, [{t:'roll', q:'A dagger hits you: lose one die of Stamina', n:1, hurt:true, why:'a silver dagger', tbl:[]}]]])]; },
  /* ships */
  board(c, st, H){ const L = (c.ships || []).filter(s => s.port === st.port); if(!L.length) return; if(L.length === 1){ c.sf.aboard = L[0].id; L[0].port = null; H.say(c, `You go aboard ${L[0].name}.`); return; }
    return [ch('Which ship do you sail?', ...L.map(s => [`${s.name} (${s.type}, ${s.crew} crew)`, [fn('boardId', {id:s.id})]]))]; },
  boardId(c, st, H){ const s = (c.ships || []).find(x => x.id === st.id); if(s){ c.sf.aboard = s.id; s.port = null; H.say(c, `You go aboard ${s.name}.`); } },
  dock(c, st, H){ const s = aboardOf(c); if(s){ s.port = st.port; delete c.sf.aboard; H.say(c, `${s.name} docks at ${st.port}.`); } },
  undock(c, st, H){ FN.dock(c, st, H); },
  shipTo(c, st, H){ const s = aboardOf(c); if(s){ s.port = st.port; delete c.sf.aboard; H.say(c, `${s.name} sails to ${st.port} to wait for you.`); } },
  addCargo(c, st, H){ const s = aboardOf(c); if(!s) return; s.cargo = s.cargo || []; if(s.cargo.length >= SH[s.type]){ H.say(c, `There is no room in the hold for the ${st.k}.`); return; } s.cargo.push(st.k); H.say(c, `1 Cargo Unit of ${st.k} goes into the hold.`); },
  loseCargo(c, st, H){ const s = aboardOf(c); if(!s || !(s.cargo || []).length) return; const K = [...new Set(s.cargo)];
    if(K.length === 1){ s.cargo.splice(0, 1); H.say(c, `1 Cargo Unit of ${K[0]} is swept overboard.`); return; }
    return [ch('Which Cargo Unit is swept overboard?', ...K.map(k => [k, [fn('cargoOff', {k})]]))]; },
  cargoOff(c, st, H){ const s = aboardOf(c); const i = s ? s.cargo.indexOf(st.k) : -1; if(i >= 0){ s.cargo.splice(i, 1); H.say(c, `1 Cargo Unit of ${st.k} is lost.`); } },
  loseAll(c, st, H){ if(st.gold){ c.gold = 0; } const s = aboardOf(c); if(st.cargo && s) s.cargo = []; H.say(c, 'They take all your money and cargo.'); },
  crewPoor(c, st, H){ const s = aboardOf(c); if(s && s.crew !== 'poor'){ s.crew = 'poor'; H.say(c, 'Your crew is now of poor quality.'); } },
  sink(c, st, H){ const s = aboardOf(c); if(s){ c.ships = c.ships.filter(x => x !== s); delete c.sf.aboard; H.say(c, `${s.name} is lost, with her crew and cargo.`); } },
  loseShip(c, st, H){ if(st.all){ c.ships = []; delete c.sf.aboard; H.say(c, 'You no longer own a ship.'); } else FN.sink(c, st, H); },
  backHarbor(c){ return [to(c.g.prev === '555' ? '555' : '142')]; },
  dead680(c, st, H){ if(c.res && c.res.sec){ const to_ = String(c.res.sec); lostItems(c); c.gold = 0; c.ships = []; delete c.sf.aboard; H.say(c, `You die, but your resurrection deal holds: ${c.res.at}.`); return [to(to_)]; }
    H.finish(c, 'dead', 'You are dead, with no resurrection deal. This is the end: start afresh with a new adventurer.'); return 'stop'; }
};

const PG = [18, 18, 18, 18, 18, 18, 18, 18, 19, 19, 19, 19, 19, 20, 20, 20, 20, 20, 20, 20, 20, 21, 21, 21, 21, 21, 21, 21, 21, 21, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 27, 28, 28, 28, 28, 28, 28, 28, 28, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 29, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 31, 31, 31, 31, 31, 31, 31, 31, 31, 31, 31, 31, 31, 31, 32, 32, 32, 32, 32, 32, 32, 32, 32, 33, 33, 33, 33, 33, 33, 33, 33, 33, 33, 33, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 35, 35, 35, 35, 35, 35, 35, 35, 35, 36, 36, 36, 36, 36, 36, 36, 36, 36, 36, 36, 37, 37, 37, 37, 37, 37, 37, 37, 37, 37, 37, 37, 38, 38, 38, 38, 38, 38, 38, 38, 38, 38, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 41, 41, 41, 41, 41, 41, 41, 41, 41, 41, 42, 42, 42, 42, 42, 42, 42, 42, 42, 43, 43, 43, 43, 43, 43, 43, 43, 43, 43, 43, 44, 44, 44, 44, 44, 44, 44, 44, 44, 44, 44, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 46, 46, 46, 46, 46, 46, 46, 46, 46, 46, 46, 47, 47, 47, 47, 47, 47, 47, 47, 47, 47, 47, 48, 48, 48, 48, 48, 48, 48, 48, 48, 48, 48, 49, 49, 49, 49, 49, 49, 49, 49, 49, 49, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 51, 51, 51, 51, 51, 51, 51, 51, 51, 52, 52, 52, 52, 52, 52, 52, 52, 52, 52, 52, 53, 53, 53, 53, 53, 53, 53, 53, 53, 53, 53, 53, 54, 54, 54, 54, 54, 54, 54, 54, 54, 54, 54, 54, 55, 55, 55, 55, 55, 55, 56, 56, 56, 56, 56, 56, 56, 56, 56, 56, 56, 56, 57, 57, 57, 57, 57, 57, 57, 57, 57, 57, 57, 57, 58, 58, 58, 58, 58, 58, 58, 58, 59, 59, 59, 59, 59, 59, 59, 59, 59, 59, 59, 59, 59, 60, 60, 60, 60, 60, 60, 60, 60, 60, 61, 61, 61, 61, 61, 61, 61, 61, 61, 61, 61, 61, 61, 62, 62, 62, 62, 62, 62, 62, 62, 62, 62, 63, 63, 63, 63, 63, 63, 63, 63, 63, 63, 63, 63, 64, 64, 64, 64, 64, 64, 64, 64, 64, 64, 64, 64, 64, 65, 65, 65, 65, 65, 65, 65, 65, 65, 66, 66, 66, 66, 66, 66, 66, 66, 66, 66, 66, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 69, 69, 69, 69, 69, 69, 69, 69, 69, 70, 70, 70, 70, 70, 70, 70, 70, 70, 70, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 72, 72, 72, 72, 72, 72, 72, 72, 72, 72, 72, 72, 72, 73, 73, 73, 73, 73, 73, 73, 73, 73, 73, 73, 74, 74, 74, 74, 74, 74, 74, 74, 74, 75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 76, 76, 76, 76, 76, 76, 76, 76, 76, 77, 77, 77, 77, 77, 77, 77, 77, 77, 77, 77, 78, 78, 78, 78, 78, 78, 78, 78, 78, 78, 78, 79, 79, 79, 79, 79, 79, 79, 79, 79, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 81, 81, 81, 81, 81, 81, 81, 81, 81, 82, 82];
const book = {
  id:'fl:1', title:'The War-Torn Kingdom', sys:'fl', series:'Fabled Lands', start:'1', death:'680',
  startLine:'You begin The War-Torn Kingdom: Fabled Lands, book 1.',
  S,
  pregens:[
    {n:'Liana the Swift', prof:'Wayfarer', ab:[2, 5, 2, 3, 6, 4], inv:['spear', 'leather jerkin (Defense +1)', 'map'], sex:'f'},
    {n:'Andriel the Hammer', prof:'Warrior', ab:[3, 6, 2, 4, 3, 2], inv:['battle-axe', 'leather jerkin (Defense +1)', 'map']},
    {n:'Chalor the Exiled One', prof:'Mage', ab:[2, 2, 6, 1, 5, 3], inv:['staff', 'leather jerkin (Defense +1)', 'map']},
    {n:'Marana Fireheart', prof:'Rogue', ab:[5, 4, 4, 1, 2, 6], inv:['sword', 'leather jerkin (Defense +1)', 'map'], sex:'f'},
    {n:'Ignatius the Devout', prof:'Priest', ab:[4, 2, 3, 6, 4, 2], inv:['mace', 'leather jerkin (Defense +1)', 'map']},
    {n:'Astariel Skysong', prof:'Troubadour', ab:[6, 3, 4, 3, 2, 4], inv:['sword', 'leather jerkin (Defense +1)', 'map']}],
  anySell:[['Silver flute (CHARISMA +2)', null, 500, 'item', 0, 'Your silver flute (sold at any market)']],
  use:{
    'potion of healing':{label:'Drink the potion of healing (+5 Stamina)', ep:5, fight:true, any:true},
    'potion of restoration':{label:'Drink the potion of restoration', any:true, fight:true, fn:(c, H) => { c.end = Math.max(c.end, c.endI); c.ills = (c.ills || []).filter(x => x.k === 'curse'); H.say(c, 'You are fully restored and cured.'); }},
    'potion of strength':{label:'Drink the potion of strength (COMBAT +1 for one roll or fight)', any:true, fn:(c, H) => { c.sf.temp = {k:'COMBAT', n:1, why:'the potion of strength'}; }},
    'potion of comeliness':{label:'Drink the potion of comeliness (CHARISMA +1 for one roll)', any:true, fn:(c, H) => { c.sf.temp = {k:'CHARISMA', n:1, why:'the potion of comeliness'}; }},
    'potion of intellect':{label:'Drink the potion of intellect (MAGIC +1 for one roll)', any:true, fn:(c, H) => { c.sf.temp = {k:'MAGIC', n:1, why:'the potion of intellect'}; }},
    'potion of godliness':{label:'Drink the potion of godliness (SANCTITY +1 for one roll)', any:true, fn:(c, H) => { c.sf.temp = {k:'SANCTITY', n:1, why:'the potion of godliness'}; }},
    'potion of stealth':{label:'Drink the potion of stealth (THIEVERY +1 for one roll)', any:true, fn:(c, H) => { c.sf.temp = {k:'THIEVERY', n:1, why:'the potion of stealth'}; }},
    'potion of nature':{label:'Drink the potion of nature (SCOUTING +1 for one roll)', any:true, fn:(c, H) => { c.sf.temp = {k:'SCOUTING', n:1, why:'the potion of nature'}; }},
    'scorpion antidote':{label:'Take the scorpion antidote', any:true, if:'ill:Scorpion venom', fn:(c, H) => { c.ills = (c.ills || []).filter(x => x.n !== 'Scorpion venom'); H.say(c, 'The antidote cures the venom.'); }},
    'moonstone of teleportation':{label:'Rub the moonstone (to section 650)', keep:true, fn:(c, H) => { c.g.q = [to('650')]; c.g.q[0].w = 0; }}
  },
  rulings:[
    {k:'rBless', q:'Does an ability blessing (such as COMBAT) let you reroll a missed attack in a fight?', why:'The temples say the blessing lets you try again when you fail a roll of that ability; the rules never call an attack in a fight a \u2018COMBAT roll\u2019.', a:'No: only ability rolls against a Difficulty', b:'Yes: also a missed attack in a fight'},
    {k:'r166', q:'On the road at 166, what does a roll of 2 mean?', why:'The book lists 1 or 2 as a pickpocket and 2 or 3 as nothing happens, and leaves 4 out.', a:'1 or 2: the pickpocket; 3 or 4: nothing', b:'1: the pickpocket; 2 to 4: nothing'},
    {k:'r310', q:'High Therys (310) has a box that sends you to 614 once ticked, but the book never says when to tick it. When?', why:'Every other box in the book is ticked on the first visit; but 614 shows the ghosts already unmasked and hanged, which only happens at 671.', a:'On your first visit, like the other boxes', b:'Once you have unmasked the ghosts (671)'},
    {k:'r473', q:'The slave market (473) has a box that sends you to 610 once ticked, but the book never says when to tick it. When?', why:'Every other box in the book is ticked on the first visit; but the box could also be meant to mark that the Mannekyn has been sold.', a:'On your first visit, like the other boxes', b:'Once you buy the Mannekyn (459)'},
    {k:'r574', q:'What armor does the general give at 574 if you have none?', why:'The book prints \u2018chain mail (Defense+1)\u2019, though chain mail is +3 everywhere else.', a:'As printed: chain mail (Defense +1)', b:'Chain mail (Defense +3)'},
    {k:'r593', q:'To lift Tyrnai\u2019s curse, which weapon can you throw into the waters?', why:'The book asks for \u2018a weapon (COMBAT +1)\u2019: it could mean exactly +1, or at least +1.', a:'Exactly a COMBAT +1 weapon', b:'Any weapon of COMBAT +1 or better'}],
  test(c, t){ let m; const s = aboardOf(c);
    if((m = t.match(/^crew:(\w+)$/))) return !!s && s.crew === m[1];
    if((m = t.match(/^shiptype:(\w+)$/))) return !!s && s.type === m[1];
    if(t === 'arrived4') return !!(c.sf || {}).arrived4;
    if(t === 'weapon') return (c.inv || []).some(isWpn);
    if(t === 'armor') return (c.inv || []).some(x => dbonus(x) > 0);
    if(t === 'wpn1') return (c.inv || []).some(x => isWpn(x) && cbonus(x) >= 1);
    if(t === 'wpnExact1') return (c.inv || []).some(x => isWpn(x) && (rul(c, 'r593') === 'b' ? cbonus(x) >= 1 : cbonus(x) === 1));
    if((m = t.match(/^invested:(.+)$/))) return !!((c.invest || {})[m[1]]);
    if(t === 'poisoned') return (c.ills || []).some(x => x.k === 'poison');
    return undefined; },
  fn:FN,
  portOf:{'142':'Marlock City', '555':'Yellowport', '332':'Trading Post'},
  begin(c){ c.sf = c.sf || {}; },
  regionOf:REG,
  onEnter(c, id, prev){ const CITY = {yellowport:'Yellowport', marlock:'Marlock City', caranbaru:'Caran Baru'}; const here = CITY[REG[id]], was = REG[prev];
    if(!here){ delete c.sf.arrivePend; return; } if(!prev || prev === 'start' || CITY[was] !== here) c.sf.arrivePend = here; },
  pdfPage(sec, np){ const n = /^\d+$/.test(String(sec)) ? PG[Number(sec) - 1] : 17; return Math.min(np || 999, n || 17); },
  next:null
};
const rul = (c, k) => (((c.sf || {}).rul || {})[k]) || 'a';
const defense = c => { const E = window.FLG_EFF; return E ? E.defense(c) : 0; };
window.BOOKS.fl1 = book;
})();
