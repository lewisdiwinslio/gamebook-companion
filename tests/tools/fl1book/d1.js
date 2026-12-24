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
