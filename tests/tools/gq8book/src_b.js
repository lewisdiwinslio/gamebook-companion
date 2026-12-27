
/* the valley, the plain, the village of Ochnatoberlochnaburry */
def(59, note('An old river valley south between the hills, forking south-west and south-east.'), ch('The fork.', ['South-west, to 55', 55], ['South-east, to 63', 63]));
def(63, die('An avalanche of earth and rock.'));
def(55, note('The pass opens on a broad plain: wild horses south-east, towering cliffs west, a glint of water far south, a crude village east at the foot of the northern hills.'), PLAIN('Spoiled for choice.'));
def(68, note('Cliffs too sheer for spiders. A gigantic face carved near the top, with a speech bubble: DAED EHT FO NOIGEL: NOIRUTNEC TSRIF DENGIS. ERAD UOY FI WOLLOF. NOLAVA EKAT DNA EMOH WEN RUO HSILBATSE OT HTUOS OG EW'), PLAIN('Westward is barred.', [68]));
def(72, note('You creep up on the wild horses; they gallop off giggling.'), roll('The chase: two dice. 2 to 4 hopeless, 5 to 7 roll again, 8 to 12 you catch up', 2, [[2, 4, [PLAIN('The horses have gone.', [72])]], [5, 7, [to(72)]], [8, 12, [to(83)]]], {luck:false}));
def(77, note('Trudge, trudge: month after famished month, and the water no nearer.'), lp(-25, 'the endless plain'), note('Somehow you are right back near the exit of the northern pass.'), PLAIN('Back where you started.'));
def(83, note('A horse laughed so much it fell over: Cecil, who talks (only English). \u2018I can give you a lift south.\u2019'), ch('The talking horse.', ['Ride south, at 90', 90], ['Walk south, at 77', 77], ['The village, at 61', 61], ['The cliffs, at 68', 68]));
def(61, note('A dozen bearded, kilted, whiskey-sodden men with bagpipes: \u2018Is it the MacPip? Will ye be payin\u2019 a visit tae Ochnatoberlochnaburry?\u2019'), ch('The delegation.', ['Visit the village, at 66', 66], ['Tell them you won\u2019t, at 73', 73]));
def(73, note('\u2018Insult our puir little Ochnatoberlochnaburry, would ye?\u2019 They are too drunk to fight properly.'), roll('Surviving the drunks: two dice, 8 or more', 2, [[2, 7, [die('The kilted contingent.')]], [8, 12, [to(84)]]], {luck:false}));
def(84, note('You pick your way over the fallen (dead drunk, not dead).'), fn('r84'));
def(66, note('From behind a hillock, the MacHoot himself, Pogolfit champion: \u2018Dinna ye ken no mon passes intae Ochnatoberlochnaburry wi\u2019oot a wrassle wi the MacHoot?\u2019'),
  fight([{n:'the MacHoot', lp:35, hit:5, id:'machoot', koAt:9, pin12:true}], {fr:false, koBelow:10, wrestle:true, you:{hit:6, noWeapons:true}, note:'A wrestle: 35 LIFE POINTS, grapples on 5. Without EJ you need 6, dice damage only. Below 10 LIFE POINTS ends it for either of you; nobody dies; a natural 12 from you pins him.', win:[fn('wrestleEnd'), to(78)], ko:[fn('wrestleEnd'), note('You lose the wrestle: not into the village this time.'), PLAIN('Not this time.', [61])]}));
def(78, note('\u2018A guid sporting contest!\u2019 The MacHoot pipes you in, the delegation singing of MacPip.'), to(106));
def(106, note('The worst laid out village you have ever seen. Its map (page 51 of your book): go anywhere shown on it.'), fn('village'));
def(134, note('A ducking stool on a scummy duckpond, and Widow Wobbly in a yellow apron with a tray of doughnuts: they ducked her day before yesterday, after thirty-eight villagers, a herd of cattle and a carthorse dropped dead. Six chocolate, six cream. \u2018Want one?\u2019'),
  ch('Widow Wobbly\u2019s doughnuts.', ['Munch a doughnut, at 162', 162], ['Refuse politely, at 169', 169], ['Take one for later, at 177', 177]));
def(162, note('Delicious, and no poison. \u2018Have one more for the road: chocolate or cream, not both.\u2019'), ch('Your doughnut for the road.', ['Chocolate', [item('chocolate doughnut'), ...VILLAGE]], ['Cream', [item('cream doughnut'), ...VILLAGE]]));
def(177, note('You save one for later.'), ch('Which one?', ['Chocolate', [item('chocolate doughnut'), ...VILLAGE]], ['Cream', [item('cream doughnut'), ...VILLAGE]]));
def(169, note('Your diplomatic refusal earns a karate drop-kick: she is a black belt, tenth dan.'), lp(-8, 'Widow Wobbly\u2019s drop-kick'), fight([{n:'Widow Wobbly', lp:25, hit:4, dmg:2, id:'widow'}], {note:'25 LIFE POINTS, strikes on 4, +2.', win:[note('You throw her in the duckpond.'), ...VILLAGE]}));
def(126, note('The forge: Smith the smith is making an armored kilt, sporran and tartan breastplate. He knows nothing of the Legion but the Widow Wobbly; he will give the armor to the first who beats him at strength or answers his riddle.'), ch('The armor.', ['A test of strength, at 146', 146], ['His riddle, at 155', 155]));
def(146, note('He bonks you on the head first: 5 PSEUDO LIFE POINTS.'), fn('smith'));
def(155, note('\u2018A farmer had a flock of a hundred sheep and all but seventy-four strayed away: how many would he have left?\u2019 Add the original hundred and go to that section.'), secret('Your answer', 174, [...VILLAGE]));
def(174, note('\u2018Stronger than you look!\u2019 An armored breastplate, kilt and sporran: it takes the first 3 points of any damage against you, magical damage included, so even a death spell leaves you 3 LIFE POINTS.'), once('armor', item('armored kilt')), ...VILLAGE);
def(151, note('The kirk, in its own graveyard, its door ajar.'), ch('The kirk.', ['The graveyard, at 182', 182], ['Enter the kirk, at 191', 191]));
def(191, note('A saint with two haloes blesses you: every LIFE POINT restored. \u2018Keep out of the graveyard.\u2019'), fn('fullLP'), ...VILLAGE);
def(182, note('Funny epitaphs; a chill hand: the verger. Then \u2018Good gracious, what\u2019s that?\u2019 and fangs: a vampire verger, with surprise.'), fight([{n:'vampire verger', lp:20, hit:6, id:'verger', run3:true}], {first:'foe', note:'20 LIFE POINTS, needs 6. He has the first strike by surprise. Three successful strikes in a row (not counting the surprise) and he drains every drop of your blood.', win:198}));
def(198, note('His stolen dog-collar: STOLEN FROM THE REAL VICAR WHO WISHES THE WEARER NO ILL WILL. You try it on; it snaps round your throat.'), roll('The collar: two dice, above 4', 2, [[2, 4, [to(211)]], [5, 12, [to(205)]]], {luck:false}));
def(205, note('The collar eases but stays on: the Protection of the Anointed for the rest of the adventure. Before a fight, two dice: 10, 11 or 12 and the enemy will not fight an Anglican vicar, as if you had won.'), flag('anointed'), to(151));
def(211, note('Strangled, you swing EJ at your own neck.'), roll('The blow: two dice, 5 or more hits the collar', 2, [[2, 4, [to(222)]], [5, 12, [to(217)]]], {luck:false}));
def(217, note('EJ slits off the collar without grazing you.'), ch('Next.', ['Back to the kirk, at 151', 151], ['Back to the village map', [...VILLAGE]]));
def(222, die('EJ slices off the collar, and your head.'));
def(163, note('Thatched cottages, honeysuckle, occupants drunk on the moonshine from a still out back.'), ch('The moonshine.', ['Sample it, at 185', 185], ['Leave it alone', [...VILLAGE]]));
def(185, note('Glug. Ping! Moonshine: you are blind. You can hit only on every THIRD roll in a fight, whatever the dice, until you throw a double 6: one check each time you leave a section.'), fn('alcohol'), flag('blind'), ...VILLAGE);
def(180, note('The tavern, CLOSED by order of the Temperance Society; revelry and whiskey fumes inside.'), ch('The tavern.', ['Go in for a scoop, at 196', 196], ['Join the Temperance Society, at 201', 201], ['Back to the village map', [...VILLAGE]]));
def(196, note('A ball of malt, tossed back like a bad Western hero. \u2018In here it\u2019s drink or fight, the noo.\u2019'), fn('alcohol'), ch('Drink or fight.', ['Keep drinking, at 203', 203], ['Fight while you can, at 207', 207]));
def(203, note('Another ball of malt, and another; unconsciousness.'), fn('alcohol'), roll('Where you wake: two dice', 2, [[2, 4, [to(189)]], [5, 7, [to(200)]], [8, 10, [to(151)]], [11, 12, [to(55)]]], {luck:false}));
def(207, note('You punch the barman; a Wild West brawl. Slip out the back.'), ...VILLAGE);
def(201, note('The Temperance secretary hands you a membership card: carry it at all times and never touch alcohol, or it explodes and blows your head off.'), once('card', item('Temperance card')), ...VILLAGE);
def(189, note('Castle MacHoot, one room with battlements. Mrs MacHoot, Laird of the Castle, with talking bagpipes; she belabors you with them.'), ch('Mrs MacHoot.', ['Get back to the village map', [...VILLAGE]], ['Fight back, at 202', 202]));
def(202, note('EJ surrenders; she makes you a cup of tea: drink it now or later, for full LIFE POINTS once or a double dice roll three times. The bagpipes: \u2018Feed the ducks.\u2019'), once('tea', count('tea', 1)), ...VILLAGE);
def(230, note('GENERAL STORE AND BAKERY, Prop. W. Wobbly: shut. GONE TO FEED THE DUCKS. BACK SOON.'), ...VILLAGE);
def(216, note('The moonshine distillery, in a fog of whiskey fumes; a bleary watchman: \u2018Nay anither step.\u2019'), ch('The watchman.', ['Fight him, at 225', 225], ['Stagger back to the village map', [...VILLAGE]]));
def(225, note('So drunk you miss two out of every three throws.'), fight([{n:'watchman', lp:25, hit:6, dmg:2, id:'watchman'}], {miss23:true, note:'25 LIFE POINTS and a +2 club up his kilt. You miss two of every three throws.', win:231}));
def(231, note('He isn\u2019t dead, just pickled; and you are not much better.'), ...VILLAGE);
def(200, note('Three swords like cricket stumps, a net, a spiked ball: a Pogolfit field, an umpire, and two Scottish teams with collapsible cabers.'), ch('A wee game?', ['Play, at 206', 206], ['Politely refuse', [...VILLAGE]]));
def(206, note('Australian rules: you bat against both teams. The cabers come down like Doomsday.'), to(214));
def(214, note('A limestone cavern, sunlight through a hole, faces above: \u2018Ye scored a four!\u2019 No exit; a huge cracked egg in a corner.'), ch('In the cavern.', ['The kilt rope, at 221', 221], ['The egg, at 224', 224]));
def(221, note('A rope of kilts tied corner to corner.'), roll('Will the knots hold? Two dice, 7 or more', 2, [[2, 6, [fn('kiltFall')]], [7, 12, [to(228)]]], {luck:false}));
def(228, note('Your four won the match; the teams march off piping.'), ...VILLAGE);
def(224, note('Something huge is hatching.'), ch('The egg.', ['Climb the kilt rope, at 221', 221], ['Stay, at 229', 229]));
def(229, note('A giant gold-eyed dragon: \u2018Momma!\u2019 It will fly you out and fight for you in the next seven combats: 7,000 LIFE POINTS, 6 to hit, dice damage only.'), count('dragon', 7), to(233));
def(233, note('It lands by the tree: \u2018I\u2019ll learn to speak Dragonlore.\u2019'), ...VILLAGE);
def(208, note('A haggis farm. EJ pokes the flimsy lock: three haggi crash out, and one charges you.'), fight([{n:'haggis', lp:40, hit:5, dmg:6, id:'haggis', roll12:true}], {seq:'zombie', note:'40 LIFE POINTS, hits on 5, +6; slow, so you strike twice for each of its strikes. A 12 and it rolls on you, killing you outright.', win:213}));
def(213, note('The Welsh haggis farmer, with a magic leek.'), fight([{n:'Welsh haggis farmer', lp:25, hit:9, id:'welsh', leek:true, hum:true}], {note:'The leek needs 9 to hit, does triple dice damage, and gives you indigestion: you cannot strike or cast spells for two combat rounds. (His LIFE POINTS are not printed: see the ruling.)', win:219}));
def(219, note('Take the leek: a valuable vegetable weapon.'), once('leek', item('magic leek')), ...VILLAGE);

/* Loch Ness and the Legion's headquarters */
def(90, note('Cecil the horse runs you south to the northern bank of Loch Ness: the Legion\u2019s new headquarters are underground on the far side, and they are after Pip.'), ch('Across the loch.', ['Float your boat, at 94', 94, 'has:folding boat'], ['Fly the carpet across, at 103', 103, 'has:flying carpet'], ['Dive in and swim, at 112', 112]));
def(94, note('Out on the loch, the Loch Ness Monster rears up behind the boat.'), ch('Nessie.', ['Strike first, at 109', 109], ['Talk nicely, at 117', 117]));
def(112, note('Halfway across, the Monster swimming alongside.'), ch('Nessie.', ['Hack at it, at 109', 109], ['Talk to it, at 117', 117]));
def(103, note('The carpet soars over the loch; a head snaps at you, in vain.'), to(123));
def(109, fight([{n:'Loch Ness Monster', lp:50, hit:4, dmg:3, id:'nessie'}], {first:'you', note:'50 LIFE POINTS, needs only 4, +3 a bite. You have the first blow.', win:128}));
def(128, note('Ashore, and another head in the loch.'), to(123));
def(117, note('\u2018Where\u2019s my doughnut? I shan\u2019t give you the password without my doughnut.\u2019'), ch('The doughnut.', ['Hand over a doughnut, at 132', 132, 'has:chocolate doughnut|has:cream doughnut'], ['No doughnut: it lets you go on, to 123', 123]));
def(132, ch('\u2018Is that chocolate or cream?\u2019', ['Chocolate, at 158', [drop('chocolate doughnut'), to(158)], 'has:chocolate doughnut'], ['Cream, at 171', [drop('cream doughnut'), to(171)], 'has:cream doughnut'], ['No doughnut after all: on to 123', 123, ['!has:chocolate doughnut', '!has:cream doughnut']]));
def(158, note('\u2018My favorite!\u2019 It carries you across in its mouth: \u2018The password\u2019s Googlie-Bong. Googlie-Bong Two Twenty to be exact.\u2019'), flag('password'), to(123));
def(171, note('\u2018I can\u2019t stand cream doughnuts!\u2019'), to(109));
def(123, note('A corpse on a pole points at a skull-shaped opening: THIS WAY. A vulture standard: CAESAR SIC IN OMNIBUS.'), ch('The Legion\u2019s headquarters.', ['Enter, at 143', 143], ['The back of the notice, at 152', 152]));
def(152, note('THAT WAY.'), to(143));
def(143, note('A square chamber of bones; BRUTUS SIC IN AT; a black statue of a corpse admiring itself: I WOULDN\u2019T GO ANY FURTHER IF I WERE YOU. A slab seals the entrance behind you. Exits: a corridor south, doors west (KEEP OUT!) and east.'), ch('Your Destiny.', ['The corridor south, at 172', 172], ['The western door, at 178', 178], ['The eastern door, at 184', 184], ['Examine the statue, at 192', 192]));
def(192, note('OUR FOUNDER. It just squats there.'), ch('Next.', ['The corridor south, at 172', 172], ['The western door, at 178', 178], ['The eastern door, at 184', 184]));
def(184, note('A blank wall and a spent spear trap.'), ch('Next.', ['The corridor south, at 172', 172], ['The statue, at 192', 192], ['The western door, at 178', 178]));
def(178, note('An orc in a hammock offers a secret exit: ten masons\u2019 hats blew off and were handed back at random; the probability that exactly nine (and only nine) got their own hat back. Add 190 to it.'),
  secret('If you have worked it out, turn to the section', 190, [ch('Stay.', ['The statue, at 192', 192], ['The eastern door, at 184', 184], ['The corridor south, at 172', 172])]));
def(190, note('Out on the shore of Loch Ness.'), ch('Outside.', ['Back in, at 123', 123], ['Back to the map at 36', 36], ['The map at 8', 8]));
def(172, note('Fifty yards on, a guarded crossroads and a sentry box: an armored mummy, invincible and indestructible, which cannot move but can stop you, unless you have the password.'),
  ch('The armored mummy.', ['Give the password, at 188', 188, 'f:password'], ['Fight your way past, at 194', 194], ['Back: the statue, at 192', 192], ['The western door, at 178', 178], ['The eastern door, at 184', 184]));
def(194, die('The armored mummy flicks you idly.'));
def(188, note('It whispers: \u2018Add seven to the number given with the password and go directly to that section.\u2019'), secret('The section', 227, [note('You can\u2019t remember the number: back the way you came.'), to(143)], {'220':[to(220)]}));
def(227, note('\u2018You\u2019re right. A pity.\u2019 You may go south, or back north, but east or west over its dead body.'), ch('Past the mummy.', ['South, to 232', 232], ['Back north, to 143', 143], ['East or west: fight it, at 234', 234]));
def(234, die('Splat!'));
def(232, note('A horrid wrongness: sultry air, the sweet smell of decay, bats humming the Anvil Chorus, a gibbering right wall and a weeping, bleeding left one.'), ch('Are you SURE you want to keep going south?', ['Go on, at 235', 235], ['Reconsider, at 227', 227]));
def(235, note('The Legion of the Dead: rank on rank of corpses, and every foe you ever vanquished, all motionless. Merlin steps out from behind a pillar, his eyes 98 per cent white: \u2018I\u2019ll make you a Colonel.\u2019 EJ: \u2018Either you kill him or cure him. And the word that activates the lotus wand is hollyhocks. A sunstone should cure him, right between the eyes.\u2019'), flag('lotusWord'),
  ch('Merlin.', ['Use the sunstone, at 237', 237, 'has:Sunstone'], ['Fight, at 236', 236]));
def(236, note('EJ\u2019s blade ties itself in a granny knot; green light from Merlin\u2019s eyes; you plunge into darkness, and emerge not at 14 but at the skull-shaped castle.'), to(57));
def(237, drop('Sunstone'), note('The sunstone embeds itself between Merlin\u2019s weird eyes. \u2018Pip! I\u2019ve been dead, haven\u2019t I?\u2019 The Legion begins to stir; you dive for the exit with Merlin.'), note('PIP TRIUMPHANT: read it in your book.'), fn('score'), end('win', 'Merlin is saved, and the Legion of the Dead routed.'));
