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
