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
