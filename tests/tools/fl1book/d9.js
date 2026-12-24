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
