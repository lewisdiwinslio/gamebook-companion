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
