
/* the Castle of Regnum Piscator (the map on page 41) */
def(92, note('A cobbled courtyard like Glastonbury Market on a Fair Day; a pedlar selling clockwork monkeys that can climb nearly anything.'), fn('castle', {at:'92', extra:true}));
def(97, note('The stables. Horse manure.'), ...CASTLE);
def(101, note('A hay store.'), ch('The hay.', ['Search it, at 116', 116], ['Back to the castle map', CASTLE]));
def(116, note('Nothing but hay.'), ...CASTLE);
def(107, note('The groom\u2019s quarters: \u2018The throne room\u2019s next door. At least the waiting room is.\u2019'), ...CASTLE);
def(104, note('\u2018A thousand gold pieces each,\u2019 says the gypsy pedlar.'), ch('The clockwork monkey.', ['Pay 1,000 gold pieces, at 124', 124, 'gold>=1000'], ['Back to the courtyard', [to(92)]]));
def(124, gold(-1000, 'the clockwork monkey'), once('monkey', item('clockwork monkey')), note('Wind it up in a fight (4 or more on one die, and you lose any chance of first strike): your opponent misses every second blow. A 12 from your opponent shatters it.'), to(92));
def(113, note('An inner courtyard: double doors north and south, a corridor east with a door just south of it. A bustling graybeard: \u2018Are you here for an audience?\u2019'), ch('An audience?', ['Yes, at 130', 130], ['No: the castle map', CASTLE]));
def(130, note('\u2018There\u2019s a bit of a queue. Slip over to 125 and do as the palace nerd tells you.\u2019'), ch('Next.', ['To 125', 125], ['The castle map', CASTLE]));
def(118, note('The waiting room, officials in black tights with black rods: \u2018Take a seat, over there at 137.\u2019'), ch('The waiting room.', ['Sit, at 137', 137], ['The castle map', CASTLE]));
def(137, note('A quarter of an hour, then the official gives YOU a purse of 1,000 gold pieces: a bribe to get you into the next room faster.'), once('purse137', gold(1000, 'the official\u2019s bribe')), ch('Next.', ['The next room, at 125', 125], ['South through the double doors to 113', 113]));
def(125, note('Seventeen people; a neat nerd in frock coat and spats: \u2018Sit! Sit! Sit!\u2019'), ch('The nerd.', ['Sit, at 145', 145], ['The western door, to 118', 118], ['The northern door, at 154', 154]));
def(145, note('Three hours. \u2018I assume you have my bribe ready. A thousand gold pieces.\u2019'), ch('The bribe.', ['Bribe him, at 173', 173, 'gold>=1000'], ['Tell him to go contort himself, at 154', 154]));
def(173, gold(-1000, 'the nerd\u2019s bribe'), note('Grovelling servility. \u2018A word in your ear: keep the casket!\u2019'), to(133));
def(154, note('The nerd\u2019s war dance: no Friendly Reaction will stop him now.'), fight([{n:'palace nerd', lp:25, hit:5, id:'nerd', spats7:true}], {fr:false, note:'25 LIFE POINTS, strikes on 5. A throw of 7 from him and his spats blind you: you miss your next three hits.', win:[flag('nerdDead'), ...CASTLE]}));
def(133, note('The Audience Chamber: the Fisher King, cursed by the Wicked Wizard Ansalom until the bravest adventurer slays him. \u2018I finished him years ago,\u2019 you say. The curse breaks; the castle crumbles to a few stones in the clearing. A golden ray shows a casket: a diamond as large as a duck egg, the Sunstone, and Regnum Piscator\u2019s letter.'),
  flag('castleGone'), once('sunstone', item('Sunstone')),
  note('Sell it for 100,000,000 gold pieces; crush it in your right hand to destroy every opponent facing you; crush it in your left for 20 PERMANENT LIFE POINTS; or keep it for the day you meet the Legion of the Dead.'),
  ch('Choose wisely.', ['Keep it', []], ['Sell it: 100,000,000 gold pieces', [drop('Sunstone'), gold(100000000, 'the Sunstone')]], ['Crush it in your left hand: 20 PERMANENT LIFE POINTS', [drop('Sunstone'), fn('perm20')]]), to(48));
def(138, note('The largest loo you have ever seen: pink marble, a sunken pool with a shark, potted palms with monkeys, a gilt throne.'), ch('The loo.', ['Use it, at 167', 167], ['The castle map', CASTLE]));
def(167, note('You should remember to go before you come out on an adventure.'), ...CASTLE);
def(150, note('A guard post: two burly sergeants-at-arms with pikes, in chain mail. Not to the death: halve their LIFE POINTS and you may pass; let them halve yours and they sling you back to the courtyard.'), fn('guards'));
def(156, note('An elderly man with no trousers: \u2018This is a dressing room!\u2019'), ...CASTLE);
def(164, note('A king\u2019s bedchamber, and a very pretty young woman in an EXCALIBUR JUNIOR FAN CLUB tunic battering you with a blunt instrument: \u2018You stay out of Daddy\u2019s room!\u2019'), lp(-5, 'the princess\u2019s blunt instrument'), ch('The princess.', ['Attack her, at 186', 186], ['Talk sense into her, at 195', 195], ['Retreat to the castle map', CASTLE]));
def(186, note('\u2018You can\u2019t expect me to fight her, she\u2019s one of my fans!\u2019 EJ mutinies.'), ch('The mutiny.', ['Attack her without EJ, at 199', 199], ['Reason with EJ, at 209', 209], ['Reason with her, at 195', 195], ['Back to the castle map', CASTLE]));
def(209, note('EJ sticks himself in the floor. Sweet reason fails.'), ch('Next.', ['Attack her, at 199', 199], ['Reason with her, at 195', 195], ['Back to the castle map', CASTLE]));
def(199, note('A Ming vase, a golden po on your head, a wardrobe. A fiasco: grab EJ and run.'), ...CASTLE);
def(195, note('\u2018I borrowed this tunic from my stupid sister!\u2019 EJ drags you out.'), ...CASTLE);
def(144, note('A glass-walled conservatory of vines and creepers: easy in, harder out.'), roll('Getting out: one die, 5 or more', 1, [[5, 6, [note('Out.'), ...CASTLE]], [1, 4, [roll('Again: one die. 3 or less a Strangler Vine, 4 or more a Crawling Creeper', 1, [[1, 3, [fight([{n:'Strangler Vine', lp:25, hit:2, flat:5, id:'vine', vine12:true, veg:true}], {note:'25 LIFE POINTS; 5 damage every round whatever the dice, and a 12 sends you to 14.', win:CASTLE})]], [4, 6, [fight([{n:'Crawling Creeper', lp:20, hit:6, id:'creeper', creeper:true, veg:true}], {note:'20 LIFE POINTS; it cannot kill you, but you score only half the dice damage in as many later fights as the rounds it takes you to kill it.', win:[fn('creeperDone'), ...CASTLE]})]]], {luck:false})]]], {luck:false}));
def(170, note('The Light Tower: a spiral staircase faced with sparkling stone.'), ch('The tower.', ['Climb, at 187', 187], ['The castle map', CASTLE]));
def(187, note('A sunlit chamber: across the lake a vulture flag, CAESAR SIC IN OMNIBUS; Merlin\u2019s own horoscope foretells his death, joining the Legion, and that he will rely on Pip: instructions left in the chest. The chest is empty.'), ...CASTLE);
def(181, note('The Dark Tower: a gloomy spiral staircase.'), ch('The Dark Tower.', ['Go in, at 197', 197], ['The castle map', CASTLE]));
def(197, note('A gloomy upper chamber, bolted shutters, large crates.'), ch('The crates.', ['Examine them, at 204', 204], ['Open the shutters, at 210', 210]));
def(204, note('Coffins, opening: vampires.'), roll('How many: one die, halved and rounded up', 1, [], {k:'vampN', luck:false}), fn('vamps204'));
def(212, note('You fling open the shutters: sunlight turns them to dust, and the odd large signet ring.'), ch('Next.', ['Try on a signet ring, at 215', 215], ['Rummage in a heap of dust, at 218', 218]));
def(210, note('Sunlight, and hideous screams, then silence. Coffins of dust and the odd signet ring.'), ch('Next.', ['The castle map', CASTLE], ['Try on a signet ring, at 215', 215]));
def(215, note('The ring shrinks to fit, glows green: you are changing into a bat.'), ch('The bat.', ['Cut it off, at 223', 223], ['Let it happen, at 226', 226]));
def(223, note('EJ cuts off the ring, and a goodly portion of your finger: 1 less than the dice damage in every fight, until you die and grow another body.'), flag('finger'), ...CASTLE);
def(226, note('Whistling restores your sight. NAMTAB turns you back. As a bat you cannot use EJ (6 to hit), a 10, 11 or 12 drains your opponent dead, and opponents need 2 more to hit you.'), once('batring', item('vampire ring'), roll('Charges in the ring: one die', 1, [], {k:'batN', luck:false}), fn('batCharges')), ...CASTLE);
def(218, note('In the dust of a large vampire: a Lotus Wand. Its bands: GOLD full LIFE POINTS; BLUE an Armor of Light (3 off any damage); RED +2 on your damage; GREEN a sure Friendly Reaction where one is possible; SILVER terribly good-looking for three sections. It needs a secret word.'), once('wand', item('Lotus Wand'), roll('Its uses this adventure: one die', 1, [], {k:'wandN', luck:false}), fn('wandCharges')), ...CASTLE);

/* the dungeon under the ruin (the map on page 45) */
def(96, iff('f:trapDone', [note('The crossroads, its pit trap blocked.'), ...DUNGEON], []), note('A crossroads, and a T-shaped pit trap of poisoned stakes. A curiously-shaped slab might be cut and rearranged to block it: one cut, says EJ, or he goes on strike (the diagrams in your book).'),
  ch('The slab.', ['I did it with one cut', [flag('trapDone'), ...DUNGEON]], ['I needed more than one cut', [flag('trapDone'), fn('ejStrike'), note('EJ is on strike for the rest of the adventure: bare hands from now on.'), ...DUNGEON]], ['I can\u2019t work it out', [die('You starve beside the pit.')]]));
def(98, note('Rickety stairs.'), fn('stairs98'));
def(102, note('A ruined torture chamber; a fettered skeleton on the wall: \u2018The place is haunted. Cut me down and the spooks will get you.\u2019'), ch('The skeleton.', ['Cut him down, at 122', 122], ['Back by the map', DUNGEON]));
def(122, note('Wailing: the ghosts.'), roll('How many ghosts: two dice', 2, [], {k:'ghostN', luck:false}), fn('ghosts'));
def(142, note('\u2018By George, that was some fight!\u2019 The skeleton rattles along with you until he is killed or the adventure ends: 30 LIFE POINTS, hits on 5, +2 with a Torturer\u2019s Mace. You can heal him as you heal yourself, and he fights when you say.'), once('skel', fn('skelJoin')), ...DUNGEON);
def(108, note('A 30\u2019 \u00d7 30\u2019 chamber, a passage north-west, and a pit covered with iron bars.'), ch('The barred pit.', ['Examine the pit, at 127', 127], ['The passage north-west, at 135', 135], ['East, to 96', [fn('dgo', {to:'96'})]]));
def(127, note('Four emaciated old men in the pit, and a tongue spell in an Oxford accent: the grille opens only when you know who is guilty. Albert: \u2018Ben did it!\u2019 Ben: \u2018Marmaduke did it!\u2019 Barney: \u2018I didn\u2019t do it.\u2019 Marmaduke: \u2018Ben lied.\u2019 Only one statement is true.'),
  ch('Who did it?', ['Ben, at 148', 148], ['Barney, at 157', 157], ['Marmaduke, at 165', 165], ['Albert, at 176', 176], ['Leave them to rot: the map', DUNGEON]));
def(148, note('The grille holds; the old men hurl abuse.'), ...DUNGEON);
def(165, note('The grille holds; the old men hurl abuse.'), ...DUNGEON);
def(176, note('The grille holds; the old men hurl abuse.'), ...DUNGEON);
def(157, note('The grille comes away: the first in fifteen years. Albert hands you a reward in a filthy germ-ridden handkerchief.'), ch('The handkerchief.', ['Risk the germs, at 183', 183], ['Back by the map', DUNGEON]));
def(183, note('A giant germ, saluting: at the start of a fight throw two dice; above 8 it makes your enemy so sick his damage is halved; a 2 and you catch it, and do half damage. You have it for the rest of the adventure.'), once('germ', item('giant germ')), ...DUNGEON);
def(135, note('North-west several hundred yards to a heap of rubble.'), ch('The rubble.', ['Search it, at 159', 159], ['Back to 108', 108]));
def(159, note('A purse of 20 silver pieces (about two gold), and one coin that always comes down tails.'), once('tails', gold(2, 'the silver pieces'), item('tails coin')), to(108));
def(114, note('A north-south passage of six cell doors with barred windows, A at the north to F at the south.'), ch('The cells.', ['Cell A, at 131', 131], ['Cell B, at 136', 136], ['Cell C, at 141', 141], ['Cell D, at 147', 147], ['Cell E, at 153', 153], ['Cell F, at 160', 160], ['Back by the map', DUNGEON]));
def(131, note('You fling the door wide; it slams shut. Again; it slams shut.'), ch('The door.', ['Again, at 149', 149], ['Another cell, at 114', 114]));
def(149, note('It slams shut.'), ch('The door.', ['Again, at 179', 179], ['Another cell, at 114', 114]));
def(179, note('Slammed shut again!'), ch('The door.', ['Again, at 193', 193], ['Another cell, at 114', 114]));
def(193, note('For a moment you think you\u2019ve done it; it slams shut.'), ch('The door.', ['Stop this nonsense, at 114', 114], ['Again, at 149', 149]));
def(136, note('A cross between a tiger and an orang-utan hurls itself at you.'), ch('The orang-utiger.', ['Embrace it like a long-lost brother, at 161', 161], ['Fight it, at 166', 166]));
def(161, note('It purrs. A new pet: it will NOT fight to your orders, but a throw of 10 or more at the start of a fight means it joins in: 30 LIFE POINTS, hits on 4, +3, and hard to hit.'), once('tiger', fn('tigerJoin')), to(114));
def(166, fight([{n:'orang-utiger', lp:30, hit:4, dmg:3, id:'tiger'}], {fast:true, note:'30 LIFE POINTS, hits on 4, +3; so fast you need 1 more than usual to hit it.', win:114}));
def(141, note('Empty, and no secret door.'), to(114));
def(147, note('An empty cell.'), ch('The empty cell.', ['Search it, at 175', 175], ['Another cell, at 114', 114]));
def(175, note('Still empty.'), to(114));
def(153, note('A little old lady in tweeds with a gamp: she was a beautiful young princess when this started. She stomps off.'), to(114));
def(160, note('A wave of water and a five-foot frog bounding to freedom. You may catch your death of cold: for the next three sections, one die each; above 3 and you have a streamer for ten sections (2 off any damage you score).'), flag('frog', 3), to(114));
def(119, note('Daylight at the top of rickety stairs.'), ch('The stairs.', ['Climb them, at 139', 139], ['Back by the map', DUNGEON]));
def(139, roll('The rickety steps: two dice, above 5', 2, [[2, 5, [lp(-7, 'crashing through the steps'), ch('Through the steps.', ['Try again, at 139', 139], ['Back the way you came, to 96', [fn('dgo', {to:'96'})]])]], [6, 12, [to(168)]]], {luck:false}));
def(168, note('Daylight! An overgrown entrance some distance from the castle.'), to(57));

/* the Dreamtime (page 110): only when you decide to SLEEP */
def('d2', note('Your pet chihuahua, grown large as an elephant, wants a walk.'), roll('Two dice: 4 or less and you don\u2019t survive', 2, [[2, 4, [die('Walked to death.')]], [5, 12, [fn('heal', {n:10, why:'the exercise'}), ...WAKE]]], {luck:false}));
def('d3', note('A barn dance with a stick of giant rhubarb, demon at the rhumba: half of its 700 gold pieces prize.'), gold(350, 'the spot prize'), WAKE);
def('d4', note('Insomnia: roll again.'), roll('The Dreamtime: two dice', 2, [[2, 12, [fn('dreamGo')]]], {luck:false}));
def('d5', note('A flock of savage chickens.'), ...HURT('Two dice of LIFE POINTS', 2, 'the savage chickens'), WAKE);
def('d6', note('The Fountain of Youth in Tibet, frozen: an icicle restores you to full LIFE POINTS.'), fn('fullLP'), WAKE);
def('d7', note('Astral Ninjas of the Phantom Grunweasel\u2019s cult climb to your bedroom.'), roll('One die: 4 or more and they fall', 1, [[4, 6, WAKE], [1, 3, [roll('How many Ninjas: one die', 1, [], {k:'ninjaN', luck:false}), fn('ninjas')]]], {luck:false}));
def('d8', note('A pawn on a giant chessboard, menaced by a Black Bishop.'), roll('One die: 4 or more a blessing, 3 or less a bashing', 1, [[4, 6, [roll('A double dice roll of LIFE POINTS back', 2, [], {heal:true, why:'the blessing', luck:false})]], [1, 3, [...HURT('A double dice roll of LIFE POINTS lost', 2, 'the Black Bishop')]]], {luck:false}), WAKE);
def('d9', note('A new dye turns your face bright red: back to the section where you slept, sure of the first strike against any enemy for five sections.'), count('redface', 5), WAKE);
def('d10', note('Shrunk into a bowl of alphabet soup.'), roll('Swimming: two dice, 8 or more', 2, [[2, 7, [die('Drowned in alphabet soup.')]], [8, 12, [fn('fullLP'), ...WAKE]]], {luck:false}));
def('d11', note('Pennies from heaven: 500 gold pieces in copper under your pillow.'), gold(500, 'pennies from heaven'), WAKE);
def('d12', note('You join a Roman Legion: 10 LIFE POINTS back, and opponents score 1 less than the dice damage against you for the rest of the adventure.'), fn('heal', {n:10, why:'basic training'}), flag('legion'), WAKE);

/* death: Section 14 */
def(14, fn('dead14'));
def(220, note('A smelly limbo section, surrounded by man-eating dinosaurs. Go back to the section you just came from.'), fn('goBack'));
