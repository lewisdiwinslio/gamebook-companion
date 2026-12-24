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
