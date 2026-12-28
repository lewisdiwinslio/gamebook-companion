/* Steve Jackson, House of Hell (Fighting Fantasy 10, Puffin, 1984). Sections 1 to 400.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by sorg.js in Fighting Fantasy mode. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const st = (n, why) => ({t:'st', n, why}), lk = (n, why) => ({t:'lk', n, why}), sk = (n, why) => ({t:'sk', n, why});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const luck = (y, n, q) => ({t:'luck', y:A(y), n:A(n), q});
const foe = (n, sk, st, o) => Object.assign({n, sk, st}, o||{});
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes: Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','lose','after','lowTo','winRowTo','loseRowTo','noLossTo']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); if(f.spare && f.spare.to) f.spare.to = A(f.spare.to); return f; };
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const call = to => ({t:'call', to:String(to)}), ret = {t:'ret'};
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const I = {golden:'Golden Key', iron27:'Cast-iron Key (27)', kris:'Kris Knife', brandy:'Hip-flask of Brandy', garlic:'Garlic', ring:'Gold Ring with Rubies', pentacle:'Pentacle (66)', dagger:'Pearl-handled Dagger', flask:'Flask of Black Liquid', box:'Leather Box', rope:'Frayed Knotted Rope', portraits:'Book of Portraits',
  branch:'Length of Branch', opener:'Letter-opener', knife:'Meat-knife', kknife:'Kitchen Knife', sdagger:'Silver Dagger'};
const F0 = c => (c.sf = c.sf || {});
const inv = c => c.inv || [];
const wield = c => (c.sorW && c.sorW.n) || '';
def('start', note('You start with no weapon, no Provisions and no potion: your Skill in a fight is 3 below your Initial Skill until you find a WEAPON. Your Fear starts at 0; if it reaches your most Fear, you are frightened to death.'), to(1));
def(1, ch('You reach the front door; a light has come on at the left-hand side of the house.', ['Rap the door with the knocker', 357], ['Pull the bell-cord', 275], ['Creep round the house to investigate the light', 289]));
def(2, ch('Which way now?', ['Try the door of the Shaitan room on the right', 200], ['Turn left and follow the passage past Asmodeus and Eblis back to the landing', 272]));
def(3, item(I.golden), note('Inside the leather box is a Golden Key.'), to(160));
def(4, ch('Which cage will you choose?', ['The tall cage', 396], ['The box cage', 201]));
def(5, ch('The bedroom prepared for you.', ['Hang up your wet clothes and climb into bed', 23], ['Leave the room', 59]));
def(6, ch('A short, stocky man, bent double, peers into the room.', ['Step forward and announce yourself', 367], ['Keep hidden and hope he leaves', 25]));
def(7, end('dead', 'The bell rings through the house. The Earl of Drumer and his servants will soon have you, and this time there is no escape.'));
def(8, ch('You wait in the reception hall.', ['Wait for your host to arrive', 277], ['Study the paintings', 304], ['Hunt for a telephone', 238]));
def(9, fight([foe('First Fire Sprite', 7, 4), foe('Second Fire Sprite', 7, 3)], {onWound:'sprite', win:375, flee:{to:218, say:'You run for it; the Sprites get in a last hit as you go.'}, note:'Each wound from a Sprite: either lose 3 Stamina in all, or Test your Luck (Lucky: no damage; Unlucky: 4 in all).'}));
def(10, item(I.iron27), lk(2, 'your find'), note('Behind a loose stone: a crude cast-iron key with the number 27 cast into it.'), to(204));
def(11, to(385));
def(12, ch('Another secret door opens on to a room just like this one.', ['Step into the other room', 133], ['Return through your own door and go upstairs', 293]));
def(13, ch('The Diabolus room is empty.', ['Rest in the room', 372], ['Try the window for a means of escape', 107]));
def(14, fight(foe('Great Dane', 7, 5), {win:94}));
def(15, ch('The door is locked.', ['You have a key', 212, 'key'], ['You have no key', 47, '!key']));
def(16, to(381));
def(17, drop(I.box), fn('fear', {n:2, why:'the dagger lunging at you'}), fight(foe('The Master\'s Servant', 8, 9), {win:131}));
def(18, ch('He will not say more about the cellars.', ['Draw your weapon and threaten the Hunchback', 191, 'armed'], ['Offer him a drink of brandy', 93, 'has:' + I.brandy], ['You have neither', 347, ['!armed', '!has:' + I.brandy]]));
def(19, ch('The old woman will answer you. What will you ask?', ['How to find the man in grey', 388], ['About the secret rooms in the house', 321], ['What tonight\'s "festivities" are', 283]));
def(20, ch('The Vampire stands his ground before the garlic.', ['Try the other door', 270], ['Head back for the entrance door', 90]));
def(21, ch('Two doors in the passageway.', ['The door on the left', 259], ['The door on the right', 118]));
def(22, to(271));
def(23, ch('Someone has left a drink by your bed and locked the door.', ['Swallow the drink', 45], ['Try to break down the door', 128]));
def(24, ch('Your head has come through a mirror into a reception room; voices outside its door.', ['Wait until the way is clear and step through the mirror', 349], ['Try the other door in this little room', 294], ['Go back to the stairs and follow them down', 216]));
def(25, to(116));
def(26, ch('The door of the Mephisto room.', ['Enter it', 298], ['Pass it and head for the two doors in the corner of the landing', 287]));
def(27, fn('fear', {n:3, why:'the hanged man at the window'}), ch('What now?', ['Dive into bed and sleep through the night', 231], ['Run out on to the landing', 121]));
def(28, ch('Franklins offers fruit, cheese, coffee and brandy.', ['Fruit, coffee and brandy', 224], ['Cheese, coffee and brandy', 74], ['Just cheese and coffee', 319]));
def(29, to(254));
def(30, fight(foe('The Earl of Drumer', 9, 10), {win:288, kris:3, note:'If you are using the Kris knife, +3 to your Skill in this fight.'}));
def(31, flag('fallen', 1), note('You have fallen: −2 to your Attack Strength for the first four Attack Rounds of the fight with the dogs.'), to(78));
def(32, to(326));
def(33, ch('The Azazel room door.', ['Try this door', 358], ['Continue, turning left along the landing', 229]));
def(34, fn('skTest', {y:177, n:22, q:'Roll two dice against your Skill: can you persuade him?'}));
def(35, fn('arm', {w:I.kris, b:3}), lk(3, 'the Kris knife'), ch('What next?', ['Leave the way you came and climb the stairs to the ground floor', 293], ['Search the room thoroughly first', 12]));
def(36, ch('Leave the food store.', ['Try the door opposite', 305], ['Retrace your steps along the passageway', 366]));
def(37, ch('The Duke of Brewster\'s eyes point to one of the doors.', ['Sit back and wait for your host', 277], ['Try the door the portrait is looking at', 391], ['Look at another painting', 250]));
def(38, fn('slow', {letter:'D', next:352}));
def(39, to(54));
def(40, ch('A small key in the box opens the door; you are in the corner of the landing.', ['Go through the unmarked door on your left', 86], ['Go down the main staircase ahead', 193]));
def(41, fn('fear', {n:2, why:'the Skeletons'}), fight([foe('First Skeleton', 6, 6), foe('Second Skeleton', 7, 6)], {win:[ch('The Skeletons are destroyed.', ['Look around the room', 338], ['Leave', 243])]}));
def(42, ch('The hallway narrows by the stairs.', ['Turn left here', 316], ['Follow the hallway round to the right and try the first door on the right', 217]));
def(43, fn('fear', {n:2, why:'the Skeletons'}), fight([foe('First Skeleton', 6, 6), foe('Second Skeleton', 7, 6)], {win:368}));
def(44, ch('A food store: bread, dried meats, cheese, fruit, dried fish, red and white wine, cakes.', ['Choose what to eat or drink', [unflag('food'), fn('pantry')]], ['Take nothing', 36]));
def(45, to(173));
def(46, ch('How will you face the Vampire?', ['Use your garlic', 361, 'has:' + I.garlic], ['Use the gold ring edged with rubies', 135, 'has:' + I.ring], ['Use another weapon', 32, ['!has:' + I.garlic, '!has:' + I.ring]]));
def(47, ch('Where next?', ['The Shaitan room at the end of the passage', 200], ['The Mammon room opposite', 123], ['Back down the passageway, following the landing round', 272]));
def(48, to(35));
def(49, ch('Three doors.', ['The door at the end of the passageway', 195], ['The door on the left', 307], ['The door on the right', 217]));
def(50, fn('arm', {w:I.branch, b:3}), ch('Someone is coming to the door.', ['Attack as soon as the door opens', 183], ['Keep the stick hidden and wait to see what comes in', 263]));
def(51, ch('Secret doorways.', ['Look for secret doorways', 276], ['Go back to the section you came from and choose again', [ret]]));
def(52, end('dead', 'The Hell Demon breaks your arm; nothing you can do will defeat it.'));
def(53, st(-2, 'the chair smacks your shin'), fn('fear', {n:1, why:'the Poltergeist'}), to(2));
def(54, ch('Two doors lead out of the study.', ['You came in from the drawing-room: leave by the other door', 247, 'f:studyFromDraw'], ['You came in from the hallway: leave by the other door', 353, '!f:studyFromDraw']));
def(55, to(159));
def(56, fn('hunch56'));
def(57, fn('slow', {letter:'K', next:333}));
def(58, ch('Two doors opposite each other.', ['The door on the right', 118], ['The door on the left', 323]));
def(59, ch('The door is locked.', ['Try to break it down', 79], ['Climb into bed', 23], ['Pretend to go to bed, switch out the light and wait', 63]));
def(60, to(7));
def(61, ch('Nothing under the stairs, but some bricks look recently replaced.', ['Look in the bats\' corner', 165], ['Look along the back wall', 356], ['Climb the stairs to the door above', 293]));
def(62, ch('Books on black magic and on hypnotism.', ['A book on Black Magic', 156], ['A book on Hypnotism', 384]));
def(63, fn('fear', {n:1, why:'waiting in the dark'}), to(158));
def(64, to(375));
def(65, to(159));
def(66, to(232));
def(67, end('dead', 'The Nanka, an Evil Genie, sucks you into the flask.'));
def(68, ch('The two men leave the kitchen.', ['Try the kitchen door and sneak inside', 306], ['Go back round to the front and knock', 357]));
def(69, fn('fear', {n:1, why:'the eerie voice'}), ch('A voice with no one there.', ['Stay and talk to the voice', 291], ['Make a hasty exit back through the door', 120]));
def(70, fn('fear', {n:-1, why:'only a string'}), to(329));
def(71, ch('A nervous man in a white robe asks you to help him escape.', ['Tell him the truth about yourself', 214], ['Stay emotionless and let him continue', 334]));
def(72, ch('Have you come across this Hunchback before?', ['Yes', 138, 'f:hunchMet'], ['No', 164, '!f:hunchMet']));
def(73, ch('The ghostly lady has gone.', ['Help her as she asked', 257], ['Just escape from the house', 346]));
def(74, to(173));
def(75, ch('The man in grey leaves you.', ['Leave after him', 378], ['Examine the table and boxes', 213]));
def(76, fn('slow', {letter:'S', next:315}));
def(77, fn('fear', {n:1, why:'locked in'}), to(40));
def(78, fn('dogs78'));
def(79, fn('skTest', {y:128, n:106, q:'Roll two dice against your Initial Skill: can you break the door down?'}));
def(80, ch('Another passageway leads from the chamber.', ['Move quietly along the wall towards it', 187], ['Watch the proceedings', 314]));
def(81, ch('Ornate, dagger-like letter-openers.', ['Take one', [fn('arm', {w:I.opener, b:3}), to(385)]], ['Leave them', 385]));
def(82, end('dead', 'The door opens only at the Earl\'s command: you are his prisoner for the rest of your life.'));
def(83, iff('w:' + I.knife, [], [ch('A sharp meat-knife on the shelves.', ['Take it as a WEAPON', [fn('arm', {w:I.knife, b:3})]], ['Leave it'])]), iff('has:' + I.garlic, [], [ch('Several cloves of garlic.', ['Take some', [item(I.garlic)]], ['Leave them'])]), ch('An unlabelled bottle of white liquid.', ['Drink the liquid', 362], ['Try the door at the back of the storeroom', 255], ['Go back to the landing', 233]));
def(84, to(36));
def(85, ch('Two Fire Sprites leap from the grate.', ['Fight them', 9], ['Try another approach', 145]));
def(86, ch('A passage ending at a window, with the Diabolus room door half-way along.', ['Try the Diabolus room', 13], ['Investigate the window', 110], ['Go back and continue along the landing', 193]));
def(87, fight(foe('Devil-worshipper', 8, 7), {win:178}));
def(88, ch('Which question did you ask her?', ['How to find the man in grey', 65, 'n:asked=65'], ['About the secret rooms in the house', 295, 'n:asked=295'], ['What tonight\'s "festivities" are', 55, 'n:asked=55']));
def(89, ch('A dead end with two doors facing each other.', ['The door on the left', 305], ['The door on the right', 44], ['Turn around and head back', 366]));
def(90, drop(I.garlic), ch('The door is locked and the Vampire is coming. Do you have a gold ring edged with rubies?', ['Yes', 135, 'has:' + I.ring], ['No', 326, '!has:' + I.ring]));
def(91, ch('A door in the right-hand wall.', ['Try this door', 112], ['Pass it and continue along the corridor', 393]));
def(92, ch('A dark landing; the stairs go on down.', ['Follow the stairs down', 216], ['Close the door and step back through the mirror', 349]));
def(93, note('The password used to be Pravemi. The new one is the name of the house, mixed up.'), flag('pwHint', 1), ch('The Hunchback leaves.', ['Follow the passageway', 393], ['Look around', 166]));
def(94, ch('The other two Great Danes advance.', ['Fight them', 78], ['Try to escape: Test your Luck', [luck([to(240)], [to(31)], 'Test your Luck: can you escape?')]]));
def(95, to(8));
def(96, to(173));
def(97, ch('The door is locked.', ['Turn left where the hallway widens', 316], ['Follow the hallway round to the right and try the door on the right', 217]));
def(98, fn('fear', {n:3, why:'the body falling on you'}), to(374));
def(99, item(I.dagger), ch('A flask of black liquid lies under the dagger.', ['Take the flask', [item(I.flask)]], ['Leave it']), ch('The door slams shut: there is no handle.', ['Search the room for a way to open the door', 82], ['See whether the dagger or the flask can help', 67]));
def(100, fn('fear', {n:1, why:'talk of a human sacrifice'}), ch('The men have taken the leather box.', ['Leave through the door', 131], ['Leave through the mirror', 160]));
def(101, fn('fear', {n:1, why:'the chair speeding past you'}), to(2));
def(102, ch('A landing on the stairs going down.', ['Follow the stairs down', 216], ['Try the door in the wall of the landing', 24]));
def(103, ch('A bedroom waiting for someone to come to bed.', ['Investigate the bedside table', 163], ['Investigate the cupboards', 41], ['Leave: the room is too quiet', 243]));
def(104, st(-4, 'Franklins\'s knife in your back'), to(180));
def(105, ch('The man in grey leaves to seek his revenge.', ['Follow him', 378], ['Check the table and the boxes first', 213]));
def(106, st(-2, 'your aching shoulder'), to(158));
def(107, to(168));
def(108, ch('The hallway widens.', ['The passage on the left with two doors facing each other', 21], ['Walk on and turn right into the passage past two doors to a third', 49]));
def(109, fight(foe('Hell Demon', 14, 12), {win:400, kris:6, note:'The Kris knife is the only weapon that harms the Demon: +6 to your Skill while you use it.'}));
def(110, flag('mordana', 1), note('Written in the condensation: "Mordana in Abaddon". If you are later asked her name, you may turn to 88 (not now).'), to(193));
def(111, fn('fear', {n:1, why:'your host\'s smile'}), to(309));
def(112, ch('The torturer demands to know who you are.', ['Say you are trying to find your way out and will leave at once', 4], ['Claim to be one of the Master\'s friends', 16]));
def(113, fn('fear', {n:1, why:'no reflection in the mirror'}), ch('Your hand passes through the mirror.', ['Leave this room', 131], ['Step through the mirror', 160], ['Investigate the room further', 324]));
def(114, ch('The Zombie is destroyed.', ['Leave the room', 77], ['Investigate the box on the mantelpiece', 40]));
def(115, to(28));
def(116, ch('The passageway runs on past a door on the left.', ['Continue along the passageway', 91], ['Explore the area', 166]));
def(117, ch('Three rats squeak in a cage. What will you investigate?', ['Look through the drawers', 81], ['Examine the liquids in the glass vials', 341], ['Look through the cupboards', 371]));
def(118, ch('The kitchen: a back door, a pantry door and a bunch of keys on the cooker.', ['Try the back door leading outside', 327], ['Try the other door', 126], ['Grab the bunch of keys', 148]));
def(119, ch('Where will you start?', ['The ornaments on a corner shelf', 192], ['The fire and the mantelpiece', 303]));
def(120, fn('fear', {n:1, why:'the voice laughing at you'}), to(291));
def(121, to(175));
def(122, ch('The sacrifice is about to begin.', ['Watch what happens', 314], ['Try to find a way out', 80], ['Try to rescue the young woman', 328]));
def(123, ch('A woman\'s bedroom; no one is about.', ['Call out to announce yourself', 386], ['Search around', 337], ['Leave the room', 2]));
def(124, fn('fear', {n:2, why:'the headless ghost'}), to(382));
def(125, ch('A dimly lit bedroom; music is playing.', ['Search the room to make sure it is safe', 239], ['Leave at once and head back to the landing', 272]));
def(126, fn('fear', {n:2, why:'the Ghoul'}), ch('You must fight the Ghoul.', ['Grab a knife from the wall first', [fn('arm', {w:I.kknife, b:3}), to('126b')]], ['Fight as you are', '126b']));
def('126b', fight(foe('Ghoul', 8, 7), {loseWounds:2, lose:[to(186)], onRound:'keep', keepK:'ghoul', win:29, note:'As soon as the Ghoul wounds you a second time, turn to 186.'}));
def(127, fight(foe('Man in White', 7, 9), {win:366, spare:{at:2, to:[to(359)], say:'You spare him.'}, note:'When his Stamina is down to 2, you may spare him (turn to 359). Finish him off and turn to 366.'}));
def(128, st(-2, 'your sore arm'), ch('The lock holds.', ['Charge again', 106], ['Give up: the door is too strong', 158]));
def(129, to(232));
def(130, fn('word', {k:'K', q:'The letter K: which word did you write?', w:[['Kelnor', 5], ['Kris', 3]], next:297}));
def(131, ch('The hallway is empty.', ['Try the door on your left', 211], ['Turn right and follow the hallway round', 58]));
def(132, ch('The hallway at the foot of the stairs.', ['The door on the left', 353], ['The door on the right', 285], ['Open the front door', 222]));
def(133, to(99));
def(134, fn('fear', {n:2, why:'the headless goat'}), to(378));
def(135, to(326));
def(136, iff('f:lucky173', [note('You were Lucky: the glass does not cut you.')], [st(-2, 'the glass cuts your wrist')]), to(317));
def(137, ch('The window is barred.', ['Continue round the house towards the light', 345], ['Return to the front door and pull the rope', 275], ['Return to the front door and use the knocker', 357]));
def(138, ch('He is the man who brought you a drink upstairs.', ['Stop fighting and jog his memory', 198], ['Just kill him', 164]));
def(139, fn('fear', {n:2, why:'she is stone-cold'}), ch('Her white eyes stare at the ceiling.', ['Wait to see what happens', 246], ['Beat a hasty retreat to the passageway', 159]));
def(140, ch('The Erasmus room is locked.', ['Go to the door at the end of the corridor', 332], ['Go back the way you came, past the room you first came out of', 287]));
def(141, fn('word', {k:'S', q:'The letter S: which word did you write?', w:[['Shekou', 5], ['Shaitan', 3]], next:280}));
def(142, fn('fear', {n:1, why:'something unseen'}), fight(foe('Invisible Enemy', 10, 4), {win:257, note:'You cannot harm it: its Stamina is its grip on you. Bring it to zero and you break free and run.'}));
def(143, fight(foe('Leader', 8, 9), {win:301}));
def(144, ch('"Who\'s that?" asks a voice; the door is unlocked.', ['Open the door and take a chance', 71], ['Mumble "Sorry, wrong door" and try elsewhere', 278]));
def(145, ch('How will you hold off the Fire Sprites?', ['Pick up the brandy decanter', 169], ['Move slowly back towards the window', 64]));
def(146, ch('A decoy hollow; a secret door opens beside it on a small chamber.', ['Enter', 133], ['Leave: climb the stairs and go through the door at the top', 293]));
def(147, item(I.box), ch('Where will you hide?', ['Behind the curtains', 184], ['Dive through the mirror', 3]));
def(148, ch('The keys are red hot: you lose 3 Stamina and 2 Skill, unless you Test your Luck.', ['Test your Luck', [luck([st(-1, 'Lucky: it was not your weapon-hand')], [st(-3, 'the red-hot keys'), sk(-2, 'your burnt weapon-hand')], 'Test your Luck: was it your weapon-hand?')]], ['Take the burn', [st(-3, 'the red-hot keys'), sk(-2, 'your burnt weapon-hand')]]), to(254));
def(149, to(385));
def(150, fn('fear', {n:1, why:'the bed sliding away'}), st(-1, 'your fall'), luck([to(101)], [to(53)], 'Test your Luck: can you dodge the chair?'));
def(151, fn('fear', {n:1, why:'the talking portrait'}), ch('Lady Margaret warns you of Lord Kelnor.', ['Run for the door', 391], ['Wait to see what happens', 277]));
def(152, fn('fear', {n:1, why:'locked in'}), to(236));
def(153, ch('"Then why are you here?"', ['Say you are an outsider trying to escape from the house', 208], ['Pretend to be a servant of the Earl of Drumer', 268]));
def(154, fn('fear', {n:1, why:'the man launching himself at you'}), fight(foe('White-haired Man', 7, 9), {winWounds:1, win:162, onRound:'keep', keepK:'grey', note:'When you have wounded him once, turn to 162.'}));
def(155, ch('A four-poster bed; the windows are barred.', ['Climb into bed', 231], ['Look out of the window', 27]));
def(156, ch('A pentacle with the number 66 falls out of the book.', ['Take the pentacle', [item(I.pentacle), lk(2, 'your find'), note('You may use the pentacle at any fitting time by turning to 66.')]], ['Leave it']), ch('What next?', ['Look for other interesting books', 286], ['Leave the room', 54]));
def(157, to(248));
def(158, ch('A key rattles in your door.', ['Jump into bed and pretend to be asleep', 179], ['Hide behind the door to surprise whoever comes in', 373]));
def(159, to(132));
def(160, ch('A small chamber behind the mirror with two doors.', ['The left-hand door', 92], ['The right-hand door', 294], ['Step back through the mirror', 349]));
def(161, flag('heal', 2), note('The yellow liquid heals: you take no Stamina loss from the next two wounds you take.'), to(385));
def(162, ch('He reels from your blow.', ['Leap in and finish him off', 271], ['Hold up your hands to show you mean no harm', 313], ['Run for the door opposite', 378]));
def(163, ch('A snack of bread, jam and tea on a silver tray.', ['Eat the snack', 226], ['Investigate the cupboards', 43], ['Leave the room', 243]));
def(164, fn('resume', {k:'hunch', n:'Hunchback', sk:7, st:7, hit:2, why:'your kick', win:116}));
def(165, ch('Nothing but bats and their droppings.', ['Search under the stairs', 61], ['Look along the back wall', 356], ['Climb the stairs', 293]));
def(166, ch('Nothing unusual here.', ['Try the wooden door on the left', 221], ['Try the door further up in the right-hand wall', 209], ['Continue up the passageway', 91]));
def(167, to(380));
def(168, fn('fear', {n:2, why:'the headless ghost'}), ch('The ghost carries its head in its hand.', ['Stay to hear what it has to say', 124], ['Run from the room', 382]));
def(169, to(9));
def(170, fight([foe('First Great Dane', 7, 6), foe('Second Great Dane', 6, 6)], {win:[ch('The dogs are dead.', ['Leave the room', 159], ['Search it', 19])]}));
def(171, end('dead', 'The bedclothes smother you: you fall victim to the evil of the House of Drumer.'));
def(172, end('dead', 'The cheese and white wine were poisoned.'));
def(173, ch('Bound hand and foot, you hop to the window.', ['Smash the window with your hands', 360], ['Test your Luck first', [luck([flag('lucky173', 1)], [unflag('lucky173')], 'Test your Luck: smashing the window'), to(136)]]));
def(174, ch('A decoy hollow; a secret door opens beside it on a small chamber.', ['Enter', 48], ['Leave: climb the stairs and go through the door at the top', 293]));
def(175, ch('Two doors face each other; an unmarked door ahead.', ['The Belial room', 312], ['The Abaddon room', 335], ['The unmarked door ahead', 103], ['Turn back and go downstairs', 132]));
def(176, to(4));
def(177, ch('He believes you. What will you ask him?', ['How you can escape from the house', 75], ['How you can defeat the Master', 105]));
def(178, to(366));
def(179, flag('hunchMet', 1), ch('A man bent double leaves a drink by your bed.', ['Leap out of bed and attack him', 399], ['Wait until he has gone and drink it', 45]));
def(180, end('dead', 'Franklins was the true Master: a demon from hell.'));
def(181, fn('fear', {n:3, why:'Franklins becomes a demon'}), ch('Are you using the Kris knife?', ['Yes', 109, 'kris'], ['No', 52, '!kris']));
def(182, end('dead', 'He takes your knife and uses it on you.'));
def(183, flag('surprise', 1), note('You leap on him: 2 Stamina damage at once for your surprise attack.'), to(56));
def(184, ch('The curtains are flung apart; you stand there holding the box.', ['Apologize and offer the box back', 17], ['Leap forward and attack them', 215]));
def(185, ch('No sign of traps.', ['Double-check: Test your Luck', [luck([to(379)], [to(206)], 'Test your Luck: double-checking for traps')]], ['Pull the rope', 318]));
def(186, note('The Ghoul paralyses you if it wounds you four times in one fight: two more wounds and you die.'), to('126c'));
def('126c', fn('ghoul2'));
def(187, ch('You are surrounded.', ['Fight your way out', 365], ['Hold up the pentacle: turn to 66', 66, 'has:' + I.pentacle]));
def(188, ch('A decoy hollow; a secret door opens beside it on a small chamber.', ['Enter', 133], ['Leave: climb the stairs and go through the door at the top', 293]));
def(189, fight([foe('First Zombie', 7, 6), foe('Second Zombie', 6, 6)], {win:20}));
def(190, to(207));
def(191, fight(foe('Hunchback', 7, 7), {winWounds:1, win:284}));
def(192, iff('w:' + I.sdagger, [], [ch('A short silver dagger: a WEAPON worth +2 Skill.', ['Take it', [fn('arm', {w:I.sdagger, b:2})]], ['Leave it'])]), iff('has:' + I.brandy, [], [ch('A silver hip-flask.', ['Take it and fill it with brandy', [item(I.brandy)]], ['Leave it'])]), ch('What next?', ['Examine the fireplace', 303], ['Leave the room', 218]));
def(193, ch('The top of the main staircase, an unmarked door opposite.', ['Go downstairs', 132], ['Try the unmarked door', 377], ['Continue round the landing', 233]));
def(194, fn('word', {k:'A', q:'The letter A: which word did you write?', w:[['Azazel', 3], ['Abaddon', 5], ['Asmodeus', 3], ['Apollyon', 3]], next:130}));
def(195, fn('fear', {n:1, why:'the writing that forms by itself'}), ch('"Find Shekou."', ['Look over the books', 62], ['Leave this room', 54]));
def(196, to(28));
def(197, to(236));
def(198, ch('His name is Shekou; he lives in the cellars.', ['Ask about the secrets of his cellars', 18], ['Offer him a drink of brandy', 93, 'has:' + I.brandy]));
def(199, st(-3, 'the falling plant-pot'), to(290));
def(200, ch('An elegant bedroom; the fire smoulders.', ['Go in', 69], ['Close the door quickly and leave', 389]));
def(201, end('dead', 'Hoisted up in the box cage, your fate will be long, slow and painful.'));
def(202, to(278));
def(203, ch('There is one hiding-place, if you are lucky.', ['Test your Luck', [luck([to(376)], [ch('Unlucky: you must wait for your visitor.', ['Wait behind the door', 369])], 'Test your Luck: finding the hiding-place')]]));
def(204, ch('What now?', ['Try the other door', 92], ['Step back through the mirror', 349]));
def(205, to(118));
def(206, to(318));
def(207, ch('"Who is it?"', ['Tell them your predicament and ask to use the phone', 95], ['Claim to be one of the brethren', 267]));
def(208, lk(1, 'what he tells you'), note('Kelnor, the Master, can be killed only with the Kris dagger hidden in the house, and he must be summoned in a red room.'), to(87));
def(209, ch('Prisoners in the cells. Who will you talk to?', ['The young girl', 322], ['The dark man', 266], ['The balding man', 363], ['Leave the room and walk away', 91]));
def(210, ch('He points you to the stairs. Have you met this Hunchback before?', ['Yes: turn to 230', 230, 'f:hunchMet'], ['No: follow his directions', 393, '!f:hunchMet'], ['No: wait until he has gone and explore the cellar', 166, '!f:hunchMet']));
def(211, to(58));
def(212, to(47));
def(213, ch('The crate on the right is heavy.', ['Lift it', 134], ['Leave it and go back to the hallway', 378]));
def(214, ch('Rafferty asks you to bend down so he can climb to a trap-door.', ['Help him', 245], ['Go on alone', 202]));
def(215, drop(I.box), fight([foe('First Man', 7, 8), foe('Second Man', 8, 9)], {win:273, flee:{to:160, after:4, free:1, say:'You throw yourself through the mirror while they are not looking.'}, note:'After the first four Attack Rounds you may escape only by throwing yourself through the mirror (turn to 160).'}));
def(216, ch('The stairway splits.', ['The left-hand stairs', 398], ['The right-hand stairs', 89]));
def(217, fn('fear', {n:1, why:'the bats'}), ch('Bats in the cellar!', ['Run back upstairs', 370], ['Hide under the stairs', 320], ['Fight the bats', 343]));
def(218, ch('Which way did you come into this drawing-room?', ['From the hallway: take the door into the study', 195, '!f:drawFromStudy'], ['From the study: go through the other door into the hallway', 251, 'f:drawFromStudy']));
def(219, end('dead', 'Locked in a cell from which there is no escape.'));
def(220, ch('He grovels for mercy.', ['Leave, locking him in', 350], ['Force him to answer your questions', 234]));
def(221, ch('Gruff noises inside.', ['Try the door anyway', 344], ['Open the door in the wall opposite', 209], ['Continue along the passageway', 91]));
def(222, fn('fear', {n:3, why:'the goat-headed figure'}), ch('Where will you run?', ['The door on the right', 353], ['The door on the left', 285], ['Back down the hallway', 108]));
def(223, ch('A decoy hollow; a secret door opens beside it on a small chamber.', ['Enter', 133], ['Leave: climb the stairs and go through the door at the top', 293]));
def(224, to(5));
def(225, ch('A passage behind the bookcase.', ['Go down the passage', 241], ['Leave the study', 54]));
def(226, st(4, 'the snack'), lk(1, 'the snack'), ch('What next?', ['Leave the room', 243], ['Investigate the cupboards', 43]));
def(227, fn('food'));
def(228, ch('How will you attack him?', ['With a weapon', 32], ['With something else', 46]));
def(229, ch('The Erasmus room door; another door at the end of the passageway.', ['Enter the Erasmus room', 140], ['Go to the door at the end', 332]));
def(230, ch('He brought you a drink upstairs.', ['Jog his memory', 198], ['Have your revenge and attack him', 302]));
def(231, fn('fear', {n:2, why:'the bedclothes holding you down'}), fn('skTest', {y:348, n:171, q:'Roll two dice against your Skill: do you escape the pillow?'}));
def(232, ch('Two doors facing each other.', ['The door on the left', 342], ['The door on the right', 144]));
def(233, ch('Another unmarked door.', ['Try it', 98], ['Ignore it and go on', 374]));
def(234, ch('What will you ask him?', ['How you can escape from the house', 258], ['About the people in the house', 308], ['What is happening in the house', 325]));
def(235, fn('word', {k:'D', q:'The letter D: which word did you write?', w:[['Diabolus', 3], ['Drumer', 5]], next:194, first:1}));
def(236, st(-2, 'the blow to your chest'), fn('fear', {n:2, why:'the thing behind the curtain'}), fight(foe('Zombie', 7, 6), {win:114}));
def(237, ch('Which password will you say?', ['Pravemi', 223], ['Goathead', 188], ['Murder', 174], ['Kris', 146]));
def(238, to(277));
def(239, ch('Footsteps stop outside your door.', ['Wait to see who is there', 369], ['Make other plans', 281]));
def(240, to(60));
def(241, to(209));
def(242, ch('A gold ring set with rubies: "To dearest Margaret from George: 1834".', ['Slip it into your pocket', [item(I.ring), to(290)]], ['Leave it', 290]));
def(243, ch('Two doors face each other.', ['The Belial room', 312], ['The Abaddon room', 335], ['Continue round and walk downstairs', 132]));
def(244, ch('The Earl is outraged.', ['Apologize and take the duck', 115], ['Apologize and take the lamb', 196], ['Apologize but still refuse to eat', 96]));
def(245, end('dead', 'Rafferty knocks you out to win back the Master\'s favor; you will be a prisoner for the rest of your days.'));
def(246, ch('"Begone, intruder."', ['Leave her as she wishes', 159], ['Ask her about the house', 170]));
def(247, ch('Two doors face each other in the hallway.', ['The door on the left', 217], ['The door on the right', 307], ['Follow the hallway round', 316]));
def(248, to(393));
def(249, to(236));
def(250, fn('fear', {n:1, why:'the shimmering portrait'}), to(277));
def(251, ch('Another door across the hallway.', ['Try this door', 97], ['Turn right and follow the hallway', 42]));
def(252, ch('The Shaitan room ahead, the Mammon room on the right and a nameless door on the left.', ['The Shaitan room', 200], ['The Mammon room', 123], ['The nameless door', 15], ['Turn back and follow the landing', 272]));
def(253, ch('Nothing opens the secret door from this side.', ['Go upstairs through the door at the top', 293], ['Look in the corner where the bats came from', 165]));
def(254, end('dead', 'The Earl\'s men lock you in the fourth cell, at the Earl\'s pleasure.'));
def(255, ch('A hallway beyond the storeroom.', ['The Shaitan room door on the left', 200], ['The Mammon room almost opposite', 123], ['Back to the landing through the storeroom', 233]));
def(256, sk(-1, 'the poison saps your strength'), st(-3, 'the poison'), to(385));
def(257, ch('The Azazel and Mephisto rooms on your left.', ['The Azazel room', 358], ['The Mephisto room', 298], ['Pass both, to where the landing turns right', 287]));
def(258, ch('Shekou has vanished. What now?', ['Go downstairs', 132], ['Try a room near by on the first floor', 282]));
def(259, ch('The door is locked.', ['Try the door across the hallway', 118], ['Go back along the hallway', 49]));
def(260, ch('The door is locked.', ['Enter the room on the right', 113], ['Carry on along the hallway', 316]));
def(261, st(4, 'your rest'), to(380));
def(262, st(-2, 'the fall'), to(241));
def(263, ch('A small, stocky man, bent double, squints into the room.', ['Step forward and greet him', 367], ['Leap across the room and attack', 56]));
def(264, ch('A sacrifice is about to take place.', ['Watch the proceedings', 314], ['Try to find a way out', 80], ['Try to rescue the young woman', 328]));
def(265, ch('The torturer apologizes and offers to help.', ['Refuse his help and just leave', 248], ['Ask him the way back upstairs and follow it', 293]));
def(266, ch('The dark man asks you to end his suffering with a knife.', ['Do as he asks', 182, 'blade'], ['Refuse and talk to one of the others', 143]));
def(267, st(-4, 'the blow to the back of your head'), to(173));
def(268, ch('"I don\'t believe you. Who are you?"', ['Admit you are an impostor', 208], ['Get angry, switch your story and push him towards the door', 127]));
def(269, to(173));
def(270, drop(I.garlic), to(102));
def(271, fn('resume', {k:'grey', n:'White-haired Man', sk:7, st:9, after:[ch('He is dead.', ['Leave the room', 378], ['Check the table and the boxes', 213])]}));
def(272, ch('The Tuttivillus room door; the passage turns left at a panelled wall.', ['Try the Tuttivillus door', 155], ['Follow the passage round', 175]));
def(273, item(I.golden), note('Inside the leather box is a Golden Key.'), ch('What now?', ['Leave the room', 131], ['Step through the mirror', 160]));
def(274, end('dead', 'You have sniffed a deadly poison.'));
def(275, to(357));
def(276, ch('A hollow area in the shape of a small door.', ['Look for a catch to open it', 253], ['Try a password', 237]));
def(277, ch('Lord Kelnor, the Earl of Drumer, sits you by the fire with a brandy.', ['Relax, drink the brandy and ask to use the telephone', 394], ['Wait to see what he asks you', 111]));
def(278, ch('Where now?', ['The door opposite', 342], ['Look for another way out of this corridor', 60]));
def(279, ch('Footsteps are coming along the corridor.', ['Follow the ghost into the room at the end of the corridor', 73], ['Wait to see who is coming', 142]));
def(280, fn('wordTotal'));
def(281, ch('Make other plans.', ['Step behind the door, ready to pounce', 369], ['Try to hide', 203]));
def(282, ch('Two unmarked doors in front of you.', ['The door on the left', 377], ['The door on the right', 98], ['Continue along the landing', 374]));
def(283, flag('asked', 55), ch('"What is my name?"', ['You know her name: turn to the reference you noted', 88, 'f:mordana'], ['You do not know it: leave the room', 159]));
def(284, flag('pravemi', 1), note('The password, he says, is Pravemi.'), ch('Shekou scampers off.', ['Walk on along the passage', 393], ['Explore the area', 166]));
def(285, ch('The door is locked.', ['Try the door opposite', 353], ['Creep back along the hallway', 108]));
def(286, ch('A button behind the books.', ['Press the button', 225], ['Look at the book you chose', 311]));
def(287, ch('Two doors in the corner of the balcony.', ['The Balthus room', 299], ['The door with no name', 86], ['Continue round the landing', 193]));
def(288, to(104));
def(289, ch('A light shines through a window at the back.', ['Go round to look in at that window', 345], ['Try one of the windows along the side wall', 137]));
def(290, fn('fear', {n:1, why:'the curtains'}), ch('Perfectly ordinary curtains.', ['Leave the room', 2], ['Work out the mystery of the curtains', 150]));
def(291, ch('A tall, pale man in a black cape.', ['Step forward as he asks', 326], ['Prepare to attack him', 228]));
def(292, st(3, 'the brandy'), iff('has:' + I.brandy, [], [ch('A hip-flask on a shelf in the corner.', ['Take some of the brandy in it', [item(I.brandy)]], ['Leave it'])]), ch('Look around the room.', ['Examine the corner shelf where you found the hip-flask', 192], ['Examine the fireplace and mantelpiece', 303], ['Leave the drawing-room', 218]));
def(293, ch('A door facing you, another on your right, and the main hallway to your left.', ['The door opposite', 113], ['The door on your right', 260], ['Turn left into the main hallway', 316]));
def(294, ch('The door is locked. Do you have a Golden Key?', ['Yes: try it', 10, 'has:' + I.golden], ['No', 204, '!has:' + I.golden]));
def(295, flag('sub10', 1), note('The secret door is under the cellar stairs. When you are there, you may deduct 10 from the section you are on and turn to the new section. You will also need the password.'), to(159));
def(296, ch('The red dining-room. A rope by the curtains rings for the butler.', ['Pull the rope', 318], ['Check the room for traps', 185]));
def(297, fn('word', {k:'M', q:'The letter M: which word did you write?', w:[['Mammon', 3], ['Man in white', 2], ['Mordana', 5], ['Man in grey', 2]], next:141}));
def(298, ch('The door sticks.', ['Force it', 390], ['Leave it and continue along the landing', 287]));
def(299, ch('A bare room: a box on the mantelpiece and bulging curtains.', ['Investigate the curtains', 249], ['Open the box', 197], ['Leave the room', 152]));
def(300, ch('He believes you are an outsider. What will you ask him?', ['How you can escape from the house', 75], ['How you can defeat the Master', 105]));
def(301, end('dead', 'The others overpower you and lock you in the fourth cell.'));
def(302, fight(foe('Hunchback', 7, 7), {win:[ch('The Hunchback is dead.', ['Head for the staircase', 393], ['Explore the cellar', 166])]}));
def(303, ch('A carved demon\'s face in the mantelpiece moves; letters behind the clock.', ['See what is behind the face', 85], ['Read the letters', 364]));
def(304, ch('Three portraits catch your eye.', ['A beautiful young woman in a tiara', 151], ['A portly gentleman in half-moon glasses', 37], ['An elderly woman with a cold expression', 250]));
def(305, ch('"I suppose you\'ve come for me, have you?"', ['Say yes', 127], ['Say no', 153]));
def(306, ch('The kitchen door is locked.', ['Knock: Test your Luck', [luck([to(190)], [note('Unlucky: they do not hear you.'), ch('Back to the front door.', ['Knock', 357], ['Pull the bell-pull', 275])], 'Test your Luck: will they hear you knock?')]], ['Go back to the front door and knock', 357], ['Go back and pull the bell-pull', 275]));
def(307, ch('Voices in an empty room: you leave quickly.', ['The door opposite', 217], ['Along the hallway', 316]));
def(308, to(350));
def(309, ch('Franklins offers you wine.', ['White wine', 269], ['Red wine', 395]));
def(310, ch('Secret doors.', ['Look for secret doors', 276], ['Go back to the section you came from and choose again', [ret]]));
def(311, ch('A book of portraits worth a small fortune.', ['Take it', [item(I.portraits), to(54)]], ['Leave it', 54]));
def(312, ch('A storeroom with sheets over the furniture.', ['Rest here', 261], ['Look under the sheets', 167]));
def(313, ch('"You are one of them!"', ['Try to persuade him you are not', 34], ['Ask how you can convince him', 300], ['Spring at him to get in the first blow', 271]));
def(314, luck([to(129)], [to(187)], 'Test your Luck: can you reach the passage unseen?'));
def(315, note('The next five sections list words the torturer expected, with points for each. Pick the word you wrote for each letter.'), to(235));
def(316, ch('Two doors face each other before the hallway ends.', ['The door on the left', 205], ['The door on the right', 118]));
def(317, ch('Your room is on the first-floor landing.', ['Left, to the two doors in the corner', 287], ['Right, past another door and round to the left', 33]));
def(318, ch('The Earl and Franklins come at you round the table. Whom will you attack first?', ['The Earl', 30], ['Franklins', 351]));
def(319, to(74));
def(320, ch('The bats leave you alone.', ['Go up the stairs and open the door at the top', 293], ['Explore the bats\' chamber', 330]));
def(321, flag('asked', 295), ch('"What is my name?"', ['You know her name: turn to the reference you noted', 88, 'f:mordana'], ['You do not know it: leave the room', 159]));
def(322, ch('The girl is hysterical.', ['Talk to one of the others', 143], ['Leave the room quickly', 91]));
def(323, ch('The door is locked; its lock is set in an ornate metal plate.', ['Use the cast-iron key: deduct its number from 323', 296, 'has:' + I.iron27], ['Try the door opposite, quickly', 118]));
def(324, ch('A leather box in a hidden drawer; footsteps outside.', ['Grab the box and hide', 147], ['Leave it and close the drawer', 100]));
def(325, to(350));
def(326, end('dead', 'The Vampire\'s teeth sink into your neck.'));
def(327, ch('The back door is locked.', ['Grab the bunch of keys on the cooker', 148], ['Try the other door', 126]));
def(328, end('dead', 'Forty against one: the priest cuts your throat.'));
def(329, ch('Outside the Belial room.', ['The Abaddon room across the way', 335], ['Go to the staircase and creep downstairs', 132]));
def(330, ch('Where will you look?', ['The corner the bats came from', 165], ['Along the back wall', 356], ['Under the stairs', 61]));
def(331, end('dead', 'Your spirit is sucked into the Hypnotic Eye.'));
def(332, fn('fear', {n:1, why:'the ghostly bride'}), ch('A ghostly young woman asks you to follow her into the room.', ['Follow her', 73], ['Turn back: it may be a trap', 279]));
def(333, fn('slow', {letter:'M', k:'L4', next:76}));
def(334, to(278));
def(335, ch('An old woman asleep among her plants.', ['Leave her in peace', 159], ['Wake her', 139], ['Attack her before she wakes', 354]));
def(336, fight(foe('Franklins', 8, 8), {winWounds:1, win:181, kris:3, note:'If you attack with the Kris knife, +3 to your Skill in this fight. When you have wounded him once, turn to 181.'}));
def(337, ch('Lacquer boxes on the mantelpiece and a photograph thrown on the coals.', ['Check the boxes', 242], ['Pick up the photograph', 199]));
def(338, st(4, 'the snack'), lk(1, 'the snack'), to(243));
def(339, ch('The Asmodeus and Eblis rooms.', ['The Asmodeus room ahead', 154], ['The Eblis room on your right', 125], ['Follow the corridor until it turns left', 252]));
def(340, to(263));
def(341, ch('Four vials: which will you sip?', ['Green', 149], ['Red', 274], ['Clear', 256], ['Yellow', 161], ['None: look through the drawers', 81], ['None: look through the cupboards', 371]));
def(342, ch('Shufflings and yelps behind the door.', ['Examine the passageway instead', 60], ['Fling the door open and stride in', 14]));
def(343, fight(foe('Bats', 4, 4), {win:[ch('The bats are beaten.', ['Climb the stairs and open the door at the top', 293], ['Explore the bats\' chamber', 330])]}));
def(344, ch('The door is locked.', ['Open the door in the right-hand wall', 209], ['Press on', 91]));
def(345, ch('Two men in white gowns talk in the kitchen.', ['Knock on the door', 207], ['Wait and listen a little longer', 68]));
def(346, ch('How will you escape?', ['Go cautiously, ready to nip into a room', 257], ['Race for the staircase and run downstairs', 132]));
def(347, to(91));
def(348, to(121));
def(349, to(131));
def(350, ch('A landing over the entrance hall.', ['Turn right, to the door at the end', 332], ['Follow the landing round to the left', 257]));
def(351, ch('Franklins backs away round the table.', ['Keep after him', 336], ['Leave him and face the Earl', 30]));
def(352, fn('slow', {letter:'A', k:'L2', next:57}));
def(353, ch('A cosy drawing-room with a decanter.', ['Explore the room further', 119], ['Leave through the other door', 218], ['Have a tipple from the decanter', 292]));
def(354, fn('fear', {n:3, why:'her pupil-less eyes'}), ch('Her blank eyes stare.', ['Run back into the passageway', 159], ['Wait to see what happens', 246]));
def(355, ch('You find nothing in the dark.', ['Test your Luck', [luck([to(50)], [to(340)], 'Test your Luck: searching in the dark')]], ['Wait for the approaching figure', 263]));
def(356, ch('A lever opens a small dark entrance.', ['Step through it', 387], ['Climb the stairs instead', 293]));
def(357, to(8));
def(358, ch('A cluttered laboratory.', ['Investigate further', 117], ['Leave', 11]));
def(359, to(208));
def(360, st(-2, 'the glass cuts your wrist'), to(317));
def(361, ch('The Vampire backs away from the garlic.', ['The door on the left', 189], ['The door on the right, which he was heading for', 270], ['Dash back to the door you came in by', 90]));
def(362, end('dead', 'Poisoned white wine.'));
def(363, note('The dining-room upstairs has red walls; it is kept locked, and the key is hidden behind the mirror during ceremonies. Find the Kris knife and the key.'), ch('What now?', ['Leave at once', 91], ['Talk to the others', 143]));
def(364, flag('goathead', 1), note('A letter from Count Pravemi: the old password was Goathead; he suggests a new one that will remind the Earl of his friend.'), ch('What now?', ['Leave the room', 218], ['Look at the small wooden face', 85]));
def(365, end('dead', 'Captured: you will be the next victim on the altar.'));
def(366, st(-1, 'your tumble down the steps'), to(264));
def(367, to(210));
def(368, to(243));
def(369, ch('Your visitor goes away.', ['Take a short nap', 262], ['Leave and follow the passage round', 252], ['Leave and return to the landing', 272]));
def(370, st(-1, 'the bats\' claws'), to(293));
def(371, fn('fear', {n:2, why:'the corpses in the cupboard'}), to(385));
def(372, st(2, 'your rest'), to(168));
def(373, flag('hunchMet', 1), ch('A man bent double brings a drink to the bed.', ['Nip out and lock the door behind you', 350], ['Leap on him and attack', 399]));
def(374, ch('The landing turns right; a passage branches off.', ['Left down the passageway, past a couple of doors', 339], ['Right, following the landing', 272]));
def(375, ch('The secret button.', ['Press it', 392], ['Leave the drawing-room', 218]));
def(376, ch('You could hide under the bedclothes.', ['Try it', 262], ['Do not', 369]));
def(377, ch('A small storeroom with another door ahead.', ['Search the shelves', 83], ['Try the door opposite', 255], ['Return to the landing', 233]));
def(378, ch('The hallway is clear.', ['Enter the Eblis room on your left', 125], ['Go back towards the landing and follow it', 272]));
def(379, to(318));
def(380, fn('fear', {n:1, why:'the sheet rising'}), ch('The sheet rises as if pulled on a rope.', ['Grab the sheet', 70], ['Leave and slam the door', 329]));
def(381, note('Orville will give you a letter; write the first word that comes into your head that begins with it and relates to the house. Have paper and pencil ready: Dirk tightens the rack if you are slow.'), to(38));
def(382, ch('The narrow corridor outside the Diabolus room.', ['Turn left to investigate the window', 110], ['Return to the landing and follow it round', 193]));
def(383, ch('A jug of water in the corner.', ['Drink it', [iff('st<12', [st(2, 'the water')], [note('You are not thirsty: no Stamina gained.')]), to(60)]], ['Leave it', 60]));
def(384, fn('fear', {n:2, why:'the faces in the eye'}), fn('skTest', {y:39, n:331, q:'Roll two dice against your Skill: can you tear your eyes away?'}));
def(385, ch('Footsteps go away; you leave the room.', ['You came to this room from the left', 229], ['You came from the right', 26]));
def(386, st(-2, 'your bruised knee'), to(290));
def(387, ch('You mingle with the robed crowd.', ['Go along with them', 122], ['Hang around at the back', 219]));
def(388, flag('asked', 65), ch('"What is my name?"', ['You know her name: turn to the reference you noted', 88, 'f:mordana'], ['You do not know it: leave the room', 159]));
def(389, to(272));
def(390, ch('A frayed, knotted rope.', ['Take it', [item(I.rope), to(287)]], ['Leave it', 287]));
def(391, st(-2, 'the electric shock'), to(277));
def(392, to(397));
def(393, fn('fear', {n:1, why:'the bats'}), ch('Bats!', ['Run up the stairs', 370], ['Hide under the stairs', 320], ['Fight the bats', 343]));
def(394, fn('fear', {n:-1, why:'the fire and the brandy'}), to(309));
def(395, ch('What will you have for your main course?', ['Lamb', 196], ['Duck', 115], ['Say you have already eaten', 244]));
def(396, end('dead', 'Hanging in the tall cage, you will die of hunger or cramp.'));
def(397, fn('fear', {n:1, why:'the fall'}), luck([note('Lucky: you are unhurt.')], [sk(-1, 'your twisted wrist')], 'Test your Luck: the fall'), ch('Something shuffles towards the door.', ['Spring behind the door', 6], ['Search the room for a weapon', 355]));
def(398, st(-3, 'your fall down the stairs'), to(264));
def(399, flag('hunchMet', 1), fight(foe('Hunchback', 7, 7), {downAt:4, win:220, note:'When his Stamina is 4 or less, turn to 220.'}));
def(400, end('win', 'The Demon falls. The House of Drumer is free of its Master.'));
const PG = [22, 22, 23, 23, 23, 24, 24, 25, 25, 25, 26, 27, 28, 28, 30, 30, 30, 31, 31, 32, 32, 33, 33, 33, 33, 34, 34, 36, 36, 37, 37, 38, 38, 38, 38, 39, 39, 39, 40, 40, 40, 42, 42, 43, 43, 43, 44, 44, 44, 45, 45, 45, 45, 46, 46, 46, 48, 48, 48, 48, 49, 49, 49, 50, 50, 51, 51, 52, 53, 54, 54, 56, 56, 56, 58, 59, 59, 60, 60, 60, 61, 61, 62, 62, 62, 64, 64, 65, 65, 66, 66, 66, 66, 67, 68, 68, 70, 70, 72, 72, 72, 73, 73, 73, 74, 74, 75, 75, 76, 76, 77, 78, 80, 80, 81, 82, 82, 82, 83, 84, 84, 84, 84, 85, 86, 86, 88, 88, 89, 89, 89, 90, 90, 90, 91, 91, 92, 92, 92, 94, 94, 94, 95, 95, 96, 96, 97, 97, 97, 98, 98, 99, 100, 100, 102, 102, 103, 103, 103, 104, 104, 104, 105, 105, 105, 105, 106, 106, 108, 108, 108, 109, 109, 109, 110, 110, 111, 111, 111, 112, 112, 114, 114, 115, 115, 116, 116, 117, 117, 118, 118, 119, 120, 120, 120, 122, 122, 123, 123, 123, 124, 124, 125, 125, 125, 125, 125, 125, 126, 128, 128, 129, 129, 129, 129, 130, 131, 131, 132, 132, 134, 134, 136, 136, 136, 137, 137, 137, 138, 138, 138, 138, 139, 140, 140, 140, 142, 142, 143, 143, 143, 144, 144, 145, 145, 145, 146, 146, 146, 148, 148, 149, 149, 149, 150, 150, 150, 151, 152, 153, 153, 153, 154, 154, 156, 156, 157, 157, 158, 158, 158, 159, 159, 159, 160, 160, 160, 162, 162, 163, 163, 163, 164, 164, 164, 165, 165, 165, 166, 166, 166, 168, 168, 169, 169, 169, 170, 171, 171, 172, 172, 173, 173, 174, 174, 176, 176, 176, 177, 177, 178, 178, 178, 178, 179, 180, 180, 180, 182, 182, 182, 183, 183, 183, 184, 184, 185, 185, 185, 186, 186, 186, 188, 188, 188, 189, 189, 190, 190, 191, 191, 191, 192, 192, 192, 194, 194, 195, 195, 195, 195, 196, 196, 196, 197, 197, 198, 198, 200, 200, 200, 201, 201, 201, 202, 203, 203, 204, 204, 205, 205, 206, 206, 208, 208, 208, 208, 209, 209, 209, 209, 210, 210, 211, 211, 212, 212, 214, 214, 215, 215, 215, 216, 216, 217, 217, 218, 218, 220, 220, 220];
const PE = [23, 23, 23, 23, 24, 24, 24, 25, 25, 26, 27, 27, 28, 29, 30, 30, 31, 31, 32, 32, 32, 33, 33, 33, 34, 34, 35, 36, 37, 37, 37, 38, 38, 38, 38, 39, 39, 40, 40, 40, 42, 42, 42, 43, 43, 44, 44, 44, 45, 45, 45, 45, 45, 46, 46, 47, 48, 48, 48, 48, 49, 49, 49, 50, 50, 51, 52, 53, 53, 54, 55, 56, 56, 58, 58, 59, 59, 60, 60, 60, 61, 61, 62, 62, 63, 64, 64, 65, 65, 66, 66, 66, 66, 67, 68, 69, 70, 71, 72, 72, 73, 73, 73, 74, 74, 75, 75, 75, 76, 76, 78, 79, 80, 81, 82, 82, 82, 83, 83, 84, 84, 84, 85, 85, 86, 87, 88, 88, 89, 89, 89, 90, 90, 90, 91, 91, 92, 92, 93, 94, 94, 95, 95, 96, 96, 96, 97, 97, 98, 98, 99, 99, 100, 101, 102, 102, 103, 103, 103, 104, 104, 104, 105, 105, 105, 105, 106, 107, 108, 108, 109, 109, 109, 110, 110, 111, 111, 111, 112, 112, 113, 114, 115, 115, 116, 116, 116, 117, 117, 118, 118, 119, 120, 120, 121, 122, 122, 123, 123, 124, 124, 124, 125, 125, 125, 125, 125, 126, 127, 128, 129, 129, 129, 129, 130, 130, 131, 132, 132, 133, 134, 135, 136, 136, 137, 137, 137, 138, 138, 138, 138, 139, 139, 140, 140, 141, 142, 142, 143, 143, 143, 144, 144, 145, 145, 146, 146, 146, 147, 148, 148, 149, 149, 149, 150, 150, 151, 152, 153, 153, 153, 153, 154, 155, 156, 156, 157, 157, 158, 158, 158, 159, 159, 160, 160, 160, 161, 162, 162, 163, 163, 163, 164, 164, 164, 165, 165, 165, 166, 166, 167, 168, 168, 169, 169, 170, 170, 171, 171, 172, 173, 173, 173, 174, 175, 176, 176, 177, 177, 178, 178, 178, 178, 179, 179, 180, 180, 181, 182, 182, 183, 183, 183, 184, 184, 185, 185, 185, 185, 186, 186, 187, 188, 188, 189, 189, 189, 190, 190, 191, 191, 191, 192, 192, 193, 194, 194, 195, 195, 195, 196, 196, 196, 197, 197, 197, 198, 199, 200, 200, 200, 201, 201, 202, 202, 203, 203, 204, 204, 205, 205, 206, 207, 208, 208, 208, 208, 209, 209, 209, 209, 210, 210, 211, 211, 212, 213, 214, 215, 215, 215, 216, 216, 217, 217, 218, 218, 219, 220, 220, 220];
const FOODS = [['Bread', 2], ['Cakes', 2], ['Dried meats', 1], ['Dried fish', 1], ['Cheese', 1], ['Fruit', 0], ['Red wine', 0], ['White wine', 0]];
const SUB10 = {61:51, 320:310};
const fnx = {
  /* FEAR goes up toward the most you can bear; at that number you are frightened to death. It never goes below 0. */
  fear(c, s, h){ const F = h.F(c), max = +F.fearMax || 12, old = +F.fear || 0, v = Math.max(0, old + s.n);
    if(s.n < 0 && old === 0){ h.say(c, 'Your Fear is already 0.'); return []; }
    F.fear = v; h.say(c, `Fear ${old} → ${v} of ${max}${s.why ? ' · ' + s.why : ''}.`);
    return v >= max ? [end('dead', 'Your Fear has reached ' + max + ': you are frightened to death.')] : []; },
  /* a WEAPON adds its points to your Starting Skill (Initial − 3), never above your Initial Skill */
  arm(c, s, h){ const atk = Math.min(0, -3 + s.b); h.say(c, `${s.w}: a WEAPON worth +${s.b} Skill${atk === 0 ? ', which brings your Skill up to its Initial level' : ''}.`);
    return [{t:'wpnAdd', w:{n:s.w, atk}}]; },
  skTest(c, s, h){ const r = h.roll(2), t = r[0] + r[1], k = +c.skI || +c.sk; h.rec(s.q || 'Two dice against your Skill', r, 6, 0, t <= k ? 'not over your Skill' : 'over your Skill'); h.say(c, `You roll ${t} against your Initial Skill of ${k}.`); return [to(t <= k ? s.y : s.n)]; },
  slow(c, s, h){ return [ch(`Orville's letter is ${s.letter}. Write down the first word it brings to mind that has to do with the house, straight away.`, ['You wrote it at once', [to(s.next)]], ['You were slow: Dirk tightens the rack (lose 1 Stamina)', [st(-1, 'the rack'), to(s.next)]])]; },
  word(c, s, h){ const F = h.F(c); if(s.first) F.score = 0;
    return [ch(s.q + ` (score so far: ${+F.score || 0})`, ...s.w.map(([w, p]) => [`${w}: ${p} points`, [{t:'count', k:'score', n:p}, to(s.next)]]), ['Some other word: no points', [to(s.next)]])]; },
  wordTotal(c, s, h){ const n = +h.F(c).score || 0; h.say(c, `Your score: ${n} points.`); return [to(n >= 12 ? 265 : n >= 8 ? 157 : 176)]; },
  pantry(c, s, h){ const F = h.F(c), got = F.food || (F.food = []);
    const left = FOODS.filter(([n]) => !got.includes(n));
    return [ch(got.length ? 'Taken so far: ' + got.join(', ') + '. Anything else?' : 'What will you take?', ...left.map(([n]) => [n, [fn('pick', {x:n}), fn('pantry')]]), got.length ? ['That is all', [to(227)]] : null)]; },
  pick(c, s, h){ const F = h.F(c); (F.food = F.food || []).push(s.x); return []; },
  food(c, s, h){ const F = h.F(c), got = F.food || [], out = []; let g = 0;
    for(const [n, v] of FOODS) if(got.includes(n)) g += v;
    if(g) out.push(st(g, 'the food you ate'));
    if(got.some(n => /wine/i.test(n))) out.push(sk(-1, 'the wine'), fn('fear', {n:-2, why:'Dutch courage'}));
    if(got.includes('Cheese') || got.includes('White wine')) out.push(to(172));
    else if(got.includes('Dried fish') || got.includes('Red wine')) out.push(to(84));
    else out.push(to(36));
    delete F.food; return out; },
  dogs78(c, s, h){ const F = h.F(c), o = {win:383}; if(F.fallen){ o.youPhase = {rounds:4, mod:-2}; o.note = 'You have fallen: −2 to your Attack Strength for the first four Attack Rounds.'; } delete F.fallen;
    return [fight([foe('Second Great Dane', 6, 6), foe('Third Great Dane', 6, 5)], o)]; },
  hunch56(c, s, h){ const F = h.F(c), v = 7 - (F.surprise ? 2 : 0); if(F.surprise) h.say(c, 'Your surprise attack: the Hunchback starts on 5 Stamina.'); delete F.surprise;
    return [fight(foe('Hunchback', 7, v), {rounds:3, after:72, win:72, onRound:'keep', keepK:'hunch', note:'After three Attack Rounds, turn to 72.'})]; },
  resume(c, s, h){ const F = h.F(c); let v = F['fs_' + s.k]; v = v == null ? s.st : +v;
    if(s.hit){ v -= s.hit; h.say(c, `${s.n} −${s.hit} for ${s.why}: Stamina ${Math.max(0, v)}.`); }
    const win = s.after || [to(s.win)];
    if(v <= 0){ h.say(c, `${s.n} is beaten.`); return win; }
    return [fight(foe(s.n, s.sk, v), {win, onRound:'keep', keepK:s.k})]; },
  keep(c, st, f){ const x = f.foes[0]; if(x) F0(c)['fs_' + st.keepK] = Math.max(0, x.st); },
  ghoul2(c, s, h){ const v = F0(c).fs_ghoul == null ? 7 : +F0(c).fs_ghoul;
    if(v <= 0) return [to(29)];
    return [fight(foe('Ghoul', 8, v), {loseWounds:2, lose:[end('dead', 'The Ghoul wounds you a fourth time and you are paralysed.')], win:29, note:'Two more wounds from the Ghoul and you are paralysed and die.'})]; },
  /* Section 9: each Fire Sprite wound costs 3 Stamina in all, or you may Test your Luck (Lucky: no damage; Unlucky: 4 in all) */
  sprite(c, st, f, r, h){
    if(r == null){ if(f.last) f.last.luck = true; return {label:'Test your Luck: is the Sprite\'s flame put out?', n:2, hint:'Lucky: no Stamina lost for this wound. Unlucky: 4 lost in all.', skip:'Do not test: the flame burns you (3 lost in all)'}; }
    if(r === 'skip'){ h.chg(c, 'st', -1, {why:'the Sprite\'s flame'}); return num(c.st) <= 0 ? 'dead' : null; }
    const t = r[0] + r[1], ok = t <= +c.lk; h.chg(c, 'lk', -1, {why:'testing your Luck'});
    if(ok){ h.chg(c, 'st', 2, {why:'Lucky: you put out the flame'}); return null; }
    h.chg(c, 'st', -2, {why:'Unlucky: the flame burns you'}); return num(c.st) <= 0 ? 'dead' : null; },
  /* the old woman's hint: under the cellar stairs, deduct 10 from the section you are on */
  sub10(c, s, h){ const n = parseInt(c.g.sec, 10), t = SUB10[n];
    if(t) return [call(t)];
    return [note(`Section ${n - 10} does not follow on from here: you find no secret door.`)]; }
};
const num = v => +v || 0;
const fnDice = { skTest:(c, s) => [s.q || 'Roll two dice against your Skill', 2, 'Initial Skill ' + (+c.skI || +c.sk)] };
const RULINGS = [
  {k:'kris', q:'What the Kris knife adds in a fight', a:'It is a blade like the other knives (Skill back up to Initial), and a fight\'s own Kris bonus (+3 against the Earl and Franklins, +6 against the Demon) comes on top', b:'It adds only the fight\'s own bonus, counted from your unarmed Starting Skill', why:'Section 35 does not call the Kris a WEAPON or give it points; sections 30, 336 and 109 add 3 or 6 to your Skill when you use it.'}
];
const book0 = {id:'ff:10', sys:'ff', title:'House of Hell', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice, rulings:RULINGS,
  w0:null, prov0:0, gold0:0, kit:[], potion:false,
  noWeapon:c => -3, bareLabel:'your bare hands',
  weapon:c => wield(c) || 'None: you are unarmed (Skill −3)',
  kitText:'You start with no weapon, no Provisions and no potion. Unarmed, your Skill in a fight is your Initial Skill − 3 (your Starting Skill). Rolls against your Skill use your Initial Skill.',
  setupText:'Roll your Skill, Stamina and Luck as the book\'s rules say: Skill is one die + 6, Stamina two dice + 12, Luck one die + 6. You also roll one die + 6 for the most Fear you can bear.',
  startLine:'Your car is in a ditch in the storm; you climb the steps of the old house.',
  onRoll(c){ const F = F0(c); F.fearMax = 1 + Math.floor(Math.random() * 6) + 6; F.fear = 0; },
  begin(c){ const F = F0(c); if(!F.fearMax){ F.fearMax = 1 + Math.floor(Math.random() * 6) + 6; } if(F.fear == null) F.fear = 0; },
  setupRows(c){ const F = F0(c); return F.fearMax ? [['Most Fear', F.fearMax + ' (Fear starts at 0; you are frightened to death if it reaches ' + F.fearMax + ')']] : []; },
  test(c, t){ if(t === 'key') return inv(c).includes(I.golden) || inv(c).includes(I.iron27);
    if(t === 'kris') return wield(c) === I.kris;
    if(t === 'blade') return [c.sorW].concat(c.sorWs || []).some(w => w && w.n !== I.branch); },
  onEnter(c, id){ const F = F0(c), p = c.g.prev;
    if(id === '353') F.drawFromStudy = p === '54' ? 1 : 0;
    if(id === '195') F.studyFromDraw = p === '218' ? 1 : 0;
    return []; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start' || !F0(c).sub10) return [];
    return [['Deduct 10 from this section, as the old woman told you…', [fn('sub10')]]]; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk'){ const k = wield(c) === I.kris; let d = 0;
      if(k && ((F.rul || {}).kris || 'a') === 'b') d -= 3;
      if(k && st.kris) d += st.kris;
      return v + d; }
    if(kind === 'foeDmg' && v > 0 && +F.heal > 0){ F.heal = +F.heal - 1; return 0; }
    return v; },
  sectionLabel:id => String(id).replace(/[a-z]+$/, ''),
  pdfPage:(s) => s==='start' ? 17 : PG[parseInt(s, 10)] || 22,
  pdfEnd:(s) => s==='start' ? 20 : PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || 22,
  pdfPages:[222],
  statusLines(c){ const F = F0(c), r = [];
    if(F.fearMax) r.push(['Fear', `${+F.fear || 0} of ${F.fearMax}`]);
    if(+F.heal > 0) r.push(['Healing liquid', `the next ${F.heal} wound${+F.heal === 1 ? '' : 's'} cost no Stamina`]);
    const m = []; if(F.mordana) m.push('"Mordana in Abaddon" (her name: turn to 88 when asked)'); if(F.sub10) m.push('under the cellar stairs, deduct 10 from the section'); if(F.goathead) m.push('the old password was Goathead'); if(F.pwHint) m.push('the new password is the house\'s name, mixed up'); if(F.pravemi) m.push('Shekou says the password is Pravemi');
    if(m.length) r.push(['You know', m.join('; ')]);
    return r; }
};
window.BOOKS.ff10 = book0;
})();
