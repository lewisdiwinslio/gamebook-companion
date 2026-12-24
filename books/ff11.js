/* Mark Smith and Jamie Thomson, Talisman of Death (Fighting Fantasy 11, Puffin, 1984). Sections 1 to 400.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by sorg.js in Fighting Fantasy mode. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const st = (n, why) => ({t:'st', n, why}), lk = (n, why) => ({t:'lk', n, why}), sk = (n, why) => ({t:'sk', n, why});
const gold = (n, q) => ({t:'gold', n, q});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const luck = (y, n, q) => ({t:'luck', y:A(y), n:A(n), q});
const foe = (n, sk, st, o) => Object.assign({n, sk, st}, o||{});
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes: Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','lose','after','lowTo']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); return f; };
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const restore = a => ({t:'restore', a});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const I = {talisman:'The Talisman of Death', spear:'Dragonsbane', scales:'Three Dragon Scales', shield:'Shield of Dragon Scales', gum:'Gum of an Amber Pine', feather:'Feather of a Roc', tiger:'Brass Tiger Charm', amulet:'Unicorn Horn Amulet', apple:'Golden Apple', ring:'Hawkana\u2019s Ring', rose:'Jade Rose', ruby:'Ruby', vial:'Vial of Vapours of Speed', scroll:'Scroll of Agonizing Doom', mail:'Magic Chainmail', helm:'Silver Helmet', sap:'Sap of the Willow', luckstone:'Fortunate Luckstone', ringSkill:'Ring of Skill at Arms', flint:'Flint and Tinder'};
const F0 = c => (c.sf = c.sf || {});
const inv = c => c.inv || [];
const num = v => +v || 0;
def('start', note('You start with a sword, leather armor, a backpack, Provisions for ten meals (eat one at any time except in a battle for 4 Stamina), five torches with flint and tinder, and one potion. You wake in a vaulted chamber under the earth, in the world of Orb.'), to(1));
def(1, ch('Running footsteps are coming.', ['Run through the nearest archway', 17], ['Hold your ground and draw your sword', 30]));
def(2, ch('\u2018I don\u2019t like your face.\u2019', ['Retort that at least you are wholesome to look upon', 294], ['Meekly apologize and leave the ale cellar', 305]));
def(3, {t:'pay', n:1, upTo:true}, ch('A dozen pairs of eyes watch your money-pouch.', ['Talk to the barman', 88], ['Walk over to the old man', 19], ['Approach six surly-looking men', 280]));
def(4, fight(foe('Triceratops', 8, 30), {rounds:3, after:[luck([to(40)], [to(25)])], note:'After three Attack Rounds another great beast thunders towards you: Test your Luck.'}));
def(5, sk(-1, 'the crossbow bolt'), st(-2, 'the crossbow bolt'), to(75));
def(6, flag('allMother'), flag('dined'), note('The words to call on the All-Mother, once, at your time of greatest need: \u201cAll-Mother, nature herself, preserve me.\u201d No deity can intervene in another\u2019s temple.'), st(4, 'a night at Apothecus\u2019s house'), to(64));
def(7, fn('torch'), ch('A smooth-walled tunnel branches off the main one.', ['Walk down the wide, rocky main tunnel', 378], ['Investigate the narrow tunnel', 48]));
def(8, st(2, 'a night in a hayrick'), ch('Which way towards the plateau?', ['South-east, across the moorland', 287], ['South, then east, along the old trade road', 300], ['East, then south, across the heath to the hills', 313]));
def(9, fight(foe('Roc', 10, 16), {win:84, onHit:'roc', note:'Each time you wound it, roll one die: on a 1, turn to 55.'}));
def(10, fight(foe('Red Dragon', 12, 20), {downAt:5, win:29, note:'When its Stamina falls to 5 or less, turn to 29.'}));
def(11, fight([foe('Barman', 7, 8), foe('First Cut-throat', 8, 9)], {mode:'all', onRound:'th', th:[{n:'Barman', at:4, out:true, say:'The barman scuttles back behind the bar.'}, {n:'First Cut-throat', at:5, after:['Barman'], end:[luck([to(200)], [to(181)])]}], win:[luck([to(200)], [to(181)])], note:'When the barman\u2019s Stamina is 4 or less he scuttles back behind the bar; then reduce the Cut-throat to 5 or less and Test your Luck.'}));
def(12, to(400));
def(13, ch('\u2018Who are you, and what are you doing here in the Rift?\u2019', ['Say you have come from another world', 247], ['Say that you are on a quest against evil', 60], ['Try to play for time', 75], ['Attack the Shieldmaiden', 5]));
def(14, note('The fly larvae: you get no rest and regain no Stamina.'), to(7));
def(15, ch('A hot meal and a room for three Gold Pieces, or free if you do the washing-up.', ['Pay three Gold Pieces', [{t:'pay', n:3}, st(4, 'a good night\u2019s sleep'), to(64)], 'gold>=3'], ['Do the washing-up', [st(4, 'a good night\u2019s sleep'), to(64)]]));
def(16, {t:'skill', y:[to(163)], n:[to(56)], q:'Jump to the next roof: roll two dice against your Skill'});
def(17, ch('The floor begins to tremble.', ['Hurl yourself through the archway, into the darkness', 41], ['Stop your headlong flight', 21]));
def(18, to(9));
def(19, ch('The old man warns you that this is a dangerous place.', ['Go back to the bar', 88], ['Go over to the six surly-looking men', 280]));
def(20, ch('A waterfall beside the steps.', ['Climb on up the steps', 328], ['Examine the waterfall', 33]));
def(21, to(13));
def(22, ch('You are behind the Dragon now.', ['Thrust your spear into its scaly back', 285, 'has:' + I.spear], ['Try to grab some scales', 269], ['Try to grab some of the treasure', 38], ['Leave the cavern', 369]));
def(23, end('dead', 'Your spirit will wander alone in the Valley of Death until the end of time.'));
def(24, to(3));
def(25, fight(foe('Tyrannosaurus', 11, 18), {win:14}));
def(26, ch('The Willow pulls its branches back.', ['Plunge your arm into the pool', 161], ['Beat a hasty retreat', 39]));
def(27, to(20));
def(28, to(15));
def(29, ch('\u2018Will you step through the portal with me?\u2019', ['Agree and walk with him into the portal', 77], ['Attack him', 12]));
def(30, to(13));
def(31, fight(foe('Hawkana', 9, 6), {win:54, note:'She is slower than before.'}));
def(32, item(I.tiger), to(156));
def(33, ch('A cave entrance behind the waterfall.', ['Enter the cave', 42], ['Leave and continue up the steps', 328]));
def(34, ch('Do you have a spear?', ['Yes', 51, 'has:' + I.spear], ['No', 10, '!has:' + I.spear]));
def(35, to(197));
def(36, fight(foe('Willow Weird', 8, 20), {winWounds:4, win:26, note:'When you have wounded it four times, turn to 26.'}));
def(37, to(9));
def(38, to(43));
def(39, ch('A Dark Elf is sniffing at your trail.', ['Run along the river bank', 359], ['Plunge into the river and run along it before scrambling up the bank', 253], ['Hide in a clump of bushes', 307]));
def(40, to(14));
def(41, st(-2, 'crashing into the stone'), to(13));
def(42, fn('torch'), ch('Four tunnels cross.', ['Advance down the tunnel ahead', 71], ['Take the left-hand tunnel', 53], ['Take the right-hand tunnel', 80]));
def(43, ch('\u2018If your spirit is willing we will turn back the wheels of time.\u2019', ['Go back in time to attempt the quest again', [fn('reborn'), to(8)]], ['Let your spirit wander the Valley of Death', [end('dead', 'Your spirit wanders the Valley of Death.')]]));
def(44, item(I.talisman), lk(1, 'regaining the Talisman'), ch('Hawkana\u2019s wounds are healing!', ['Go back to Hawkana', 54], ['Run to the double doors', 31]));
def(45, st(-2, 'Harg\u2019s hammer'), to(171));
def(46, st(2, 'a deep sleep'), to(20));
def(47, lk(1, 'your honesty'), to(156));
def(48, ch('The ridged back of an immense Dragon.', ['Thrust your spear into its scaly back', 285, 'has:' + I.spear], ['Try to grab some of its scales', 269], ['Try to grab some of its treasure', 38], ['Leave the cavern', 369]));
def(49, ch('An Amulet made from the tip of a Unicorn\u2019s Horn lies on the floor.', ['Take it', [item(I.amulet), to(28)]], ['Leave it', 28]));
def(50, fight(foe('Hawkana', 12, 14), {win:44}));
def(51, fight(foe('Red Dragon', 12, 20), {dmg:5, downAt:5, win:29, note:'The magical spear bites deep: each wound you give takes 5 Stamina. When its Stamina falls to 5 or less, turn to 29.'}));
def(52, {t:'prov', n:-1}, lk(1, 'the Druid\u2019s Blessing'), item(I.apple), note('The golden apple restores up to 4 Stamina when you eat it (Items).'), to(159));
def(53, ch('A bare stone room with a small pillar.', ['Examine the pillar', 136], ['Go straight through to the tunnel opposite', 89], ['Return to where the tunnels crossed and choose again', '42a']));
def(54, item(I.ring), st(6, 'the Ring of Regeneration'), ch('What now?', ['Try to leave through the double doors', 16], ['Search the Inner Sanctum', 137]));
def(55, to(84));
def(56, st(-3, 'the fall'), to(235));
def(57, ch('The angry young man has dropped a small brass tiger charm.', ['Interrupt the quarrel and give the charm back', 47], ['Ignore them and go on your way', 156], ['Pick up the charm', 32]));
def(58, st(-4, 'the Dragon\u2019s breath'), ch('You attack once more.', ['You have a spear', 51, 'has:' + I.spear], ['You have not', 10, '!has:' + I.spear]));
def(59, drop(I.scroll), fight(foe('Hawkana', 12, 6), {win:44, note:'The Scroll of Agonizing Doom has badly hurt her.'}));
def(60, ch('\u2018Why are you lying to us?\u2019', ['Tell them the truth', 70], ['Ask them what business it is of theirs', 75]));
def(61, ch('The Ice Demon is banished.', ['Enter the house it came from', 49], ['Continue down Cobbler\u2019s Walk', 28]));
def(62, {t:'wpn', w:{n:'The Holy Sword', atk:1, dmg:2, sword:true, edge:true}, keep:true}, st(6, 'touching the Holy Sword'), to(121));
def(63, ch('Elves to the north, Orcs to the south.', ['Head north to meet the Elves', 214], ['Climb a hill to the south, to face the Orcs', 282], ['Run on', 227]));
def(64, ch('A man in a grey cloak is making flowers appear and disappear.', ['Try to find a way into the Thieves\u2019 Guild', 83], ['Try to regain the Talisman on your own', 383], ['Stay and watch the magic', 106]));
def(65, ch('Twenty warrior-women ride round you.', ['Tell them about your quest', 101], ['Say that you are from another world', 73], ['Say you are the last survivor of an ambushed caravan', 322], ['Pretend that you are deaf and dumb', 35], ['Demand they escort you to Greyguilds-on-the-Moor', 95]));
def(66, fight([foe('First Thief', 6, 7), foe('Second Thief', 5, 6)], {mode:'all', onRound:'th', th:[{n:'First Thief', at:0, end:[to(320)]}], win:320, note:'Fight both. When you kill the first thief, turn to 320.'}));
def(67, to(43));
def(68, end('dead', 'You fall into the chasm with the Orc Captain.'));
def(69, ch('The ancient Red Dragon lands beside the portal.', ['Run to attack the Dragon', 382], ['Tell him that Death threatens the world', 358], ['Threaten it', 275]));
def(70, to(100));
def(71, ch('A circular room with a small round pillar.', ['Examine the pillar', 184], ['Go straight through to the tunnel opposite', 204], ['Return to where the tunnels crossed and choose again', '42a']));
def(72, drop(I.ruby), to(110));
def(73, ch('\u2018Give me your sword.\u2019', ['Hand over your sword and get on the horse', 155], ['Refuse, saying you would rather make your own way', 142]));
def(74, to(91));
def(75, lk(-1, 'the Priest\u2019s spell'), to(114));
def(76, drop(I.vial), st(-2, 'Hawkana\u2019s sword'), fight(foe('Hawkana', 12, 14), {win:44}));
def(77, to(43));
def(78, drop(I.talisman), flag('lostTal'), ch('You have lost the Talisman! What next?', ['Go back down Guard Street to Store Street', 357], ['Turn down Smith Street', 303], ['Walk down the Street of Seven Sins', 264]));
def(79, luck([to(58)], [to(67)]));
def(80, ch('A bare stone room with a small square pillar.', ['Examine the pillar', 302], ['Go straight through to the tunnel opposite', 260], ['Return to where the tunnels crossed and choose again', '42a']));
def(81, fn('drain1'), st(-2, 'its claw'), fight(foe('Minion of Death', 7, 7), {onWound:'drain', win:175, note:'Each time it wounds you, you also lose 1 Skill.'}));
def(82, drop(I.spear), to(146));
def(83, ch('Have you been told about the storm-drain?', ['Yes', 183, 'f:drain'], ['No', 149, '!f:drain']));
def(84, item(I.feather), st(2, 'a night in the rowan copse'), to(20));
def(85, ch('Three men plan to rob the jeweller\u2019s.', ['Go up the staircase', 245], ['Walk quickly to the jeweller\u2019s', 278], ['Ignore this and turn into Store Street', 243]));
def(86, fight(foe('Pteranodon', 7, 15), {win:4}));
def(87, fight(foe('Hawkana', 12, 14), {skMod:2, win:44, note:'The Amulet of Strength against Evil adds 2 to your Skill in this battle.'}));
def(88, ch('\u2018A rough lot comes in here.\u2019', ['Make friends and ask how he keeps order', 119], ['Ask how they get their money', 102]));
def(89, to(120));
def(90, to(14));
def(91, fight(foe('Death-knight', 10, 15), {lowSt:6, lowTo:193, win:62, note:'If your Stamina falls to 6 or below, turn to 193.'}));
def(92, gold(5, 'a pouch you have never seen before'), ch('Where now?', ['Go to the Red Dragon Inn', 57], ['Head for the temple of Fell-Kyrinla', 221]));
def(93, to(382));
def(94, ch('\u2018Spare me, and I will bear you whither you will.\u2019', ['Tell it to carry you to the plateau', 86], ['Leave it and head south-east, away from the hills', 287]));
def(95, to(142));
def(96, fight(foe('Minion of Death', 7, 5), {onWound:'drain', win:175, note:'Each time it wounds you, you also lose 1 Skill.'}));
def(97, ch('The Instruments of Death ride out to recover the Talisman.', ['Melt into the congregation and kneel down', 157], ['Make a run for the door', 188], ['Put on one of the helmets', 165]));
def(98, flag('apothecus'), gold(5, 'Apothecus'), fn('ringSkill'), item(I.rose), note('Show the jade rose at Apothecus\u2019s door this evening.'), ch('Where now?', ['Go to the Red Dragon Inn', 57], ['Head for the temple', 221]));
def(99, lk(1, 'escaping the city'), to(8));
def(100, item(I.talisman), gold(10, 'the Wizard\u2019s purse'), to(125));
def(101, ch('\u2018Give me your sword.\u2019', ['Hand your sword to her', 155], ['Refuse to give it up', 142]));
def(102, to(280));
def(103, ch('Three pillars: one only can be read.', ['Leave the room through one of the other doors', 339], ['Examine the rectangular pillar', 290], ['Examine the circular pillar', 321], ['Examine the square pillar', 345]));
def(104, ch('\u2018Give me the Talisman.\u2019', ['Say that you no longer have the Talisman', 81], ['Attack this thing immediately', 96]));
def(105, st(-3, 'the blast'), ch('Will you use:', ['The Vial of Vapours of Speed', 76, 'has:' + I.vial], ['The Amulet made from the Horn of a Unicorn', 87, 'has:' + I.amulet], ['The Scroll of Agonizing Doom', 59, 'has:' + I.scroll], ['None of these things', 50]));
def(106, ch('A servant invites you to take sherry with Mortphilio.', ['Go with him', 144], ['Decline the invitation', 83]));
def(107, st(-2, 'the Ogre swings your head against the wall'), fight(foe('Ogre', 8, 10), {win:74}));
def(108, fn('spiritBack'), to(326));
def(109, ch('\u2018If your spirit is willing we will turn back the wheels of time.\u2019', ['Go back in time to the lip of the Rift', [fn('reborn2'), to(125)]], ['Let your spirit wander the Valley of Death', [end('dead', 'Your spirit wanders the Valley of Death.')]]));
def(110, item(I.gum), st(2, 'mangoes, nuts and guavas'), to(7));
def(111, to(203));
def(112, to(43));
def(113, to(222));
def(114, item(I.talisman), gold(10, 'the Wizard\u2019s purse'), to(125));
def(115, ch('A great yellow eye opens.', ['Run out of the cavern and up the mountain', 335], ['Stand your ground', 170], ['Run back to explore the narrow side-tunnel', 22]));
def(116, fn('spiritMark'), fight(foe('Hawkana\u2019s Spirit', 10, 12), {win:108, lose:[to(23)], note:'A fight in the spirit world: if you lose, turn to 23.'}));
def(117, item(I.mail), fn('skUp', {n:1, why:'the magic chainmail'}), flag('gateTip'), note('The gates are guarded by followers of the All-Mother on the evenings of market-days and for the three days following.'), to(130));
def(118, to(43));
def(119, to(280));
def(120, ch('Three pillars: one only may be read.', ['Leave the room through one of the other doors', 339], ['Examine the rectangular pillar', 290], ['Examine the circular pillar', 321], ['Examine the square pillar', 345]));
def(121, gold(1, 'a gold piece in the straw'), ch('Where now?', ['Go to the Street of Seven Sins and the Red Dragon Inn', 57], ['Try to take the Talisman from the temple on your own', 221]));
def(122, drop(I.ruby), ch('The Hogmen motion you to their village.', ['Thank them, but decline and go on your way', 14], ['Go with them to their village', 72]));
def(123, to(152));
def(124, to(109));
def(125, to(185));
def(126, fight(foe('Dark Elf', 8, 8), {win:249}));
def(127, end('dead', 'The Instruments of Death claim you for their master.'));
def(128, ch('A man frees you from the trap and offers you a bed.', ['Accept and go home with him', 143], ['Decline his offer', 107]));
def(129, to(382));
def(130, ch('\u2018I am the envoy of Death; I have come for the Talisman.\u2019', ['Give him the Talisman', 179, 'has:' + I.talisman], ['Attack him immediately', 271], ['Deny that you have it', 220]));
def(131, to(28));
def(132, st(-6, 'the Dragon\u2019s flame'), ch('Will you use:', ['The Vapours of Speed', 76, 'has:' + I.vial], ['The Unicorn Amulet', 87, 'has:' + I.amulet], ['The Scroll of Agonizing Doom', 59, 'has:' + I.scroll], ['None of these things', 50]));
def(133, {t:'prov', n:-1}, ch('The Hogmen demand that you go with them.', ['Go with them', 365], ['Refuse', 172]));
def(134, ch('Orcs to the south, Dark Elves to the north.', ['Head for the Orcs', 68], ['Head for the Elves', 214], ['Run for the hills', 63], ['Hide', 148]));
def(135, sk(-1, 'the Basilisk\u2019s gaze'), to(270));
def(136, note('The rectangular pillar: \u201cPut yourself in the place of the monkey. To the left is danger; the idle shall act.\u201d'), {t:'skill', y:[to(103)], n:[to(215)], q:'Hurl yourself through the narrowing gap'});
def(137, drop(I.ring), sk(-1, 'Hawkana\u2019s ring'), st(-2, 'Hawkana\u2019s ring'), to(16));
def(138, ch('The Instruments of Death have come for the Talisman.', ['Threaten to cast the Talisman into the fire', 388], ['Try to break through the circle', 164], ['Try to use the power of the Talisman', 46]));
def(139, ch('\u2018Take your pick. Seven gold pieces.\u2019', ['Buy one', 160, 'gold>=7'], ['Thank him and leave', 104]));
def(140, fight(foe('Temple Guard', 7, 8), {rounds:5, after:[to(124)], win:113, note:'If she is still alive after five Attack Rounds, turn to 124.'}));
def(141, to(171));
def(142, {t:'wpn', w:null}, note('Your sword is gone: you fight at \u22122 Skill until you have another sword.'), to(257));
def(143, st(4, 'a deep sleep'), ch('\u2018Has someone stolen something from you?\u2019', ['Tell him the whole story and ask for advice', 98], ['Say that you cannot answer', 92]));
def(144, fight(foe('Winged Skull', 7, 6), {win:396}));
def(145, ch('\u2018Are you suggesting we are thieves?\u2019', ['Hotly deny it', 272], ['Say that you are', 281], ['Ignore this and say you have valuable information for them', 246]));
def(146, to(43));
def(147, end('dead', 'Bound fast by the Druid\u2019s bushes, you slip into a coma and never recover.'));
def(148, {t:'goldAll'}, to(203));
def(149, to(209));
def(150, to(128));
def(151, ch('Will you:', ['Offer them some dried meat', 133, 'prov>=1'], ['Offer them a ruby', 122, 'has:' + I.ruby], ['Attack them', 172]));
def(152, ch('\u2018Surrender your sword and climb up behind Elvira.\u2019', ['Obey', 155], ['Refuse', 142]));
def(153, to(109));
def(154, ch('The Talisman grows heavier.', ['Examine it again', 138], ['Keep it hidden', 127]));
def(155, {t:'wpn', w:null}, note('Your sword is taken: you fight at \u22122 Skill until you have another sword.'), to(257));
def(156, ch('Do you have the brass tiger charm?', ['Yes', 11, 'has:' + I.tiger], ['No', 3, '!has:' + I.tiger]));
def(157, st(-4, 'the cursed blood'), to(83));
def(158, note('The spell is not working: you must fight the beast to the death.'), fight(foe('Vivisect', 8, 12), {win:176}));
def(159, ch('A huge eight-legged lizard basks in the sun.', ['Test your Luck to slip past without waking it', [luck([to(267)], [to(135)])]], ['Leave the path and cut a way through the undergrowth', 384]));
def(160, {t:'pay', n:7}, {t:'wpn', w:{n:'Longsword', atk:0, dmg:2, sword:true, edge:true}}, to(104));
def(161, item(I.sap), note('The Sap of the Willow restores 4 Stamina once (Items).'), to(39));
def(162, drop(I.talisman), flag('lostTal'), to(128));
def(163, to(235));
def(164, end('dead', 'Earthly fire cannot harm the Wraiths, and you become like them.'));
def(165, item(I.helm), fn('skUp', {n:1, why:'the silver helmet'}), to(83));
def(166, ch('\u2018Perhaps you would like to join me?\u2019', ['Accompany her', 117], ['Decline and say you must be on your way', 130]));
def(167, st(-6, 'a knife in the back'), fight([foe('Back-stabber', 6, 6), foe('Scarface', 7, 9), foe('Second Cut-throat', 7, 8)], {mode:'all', onRound:'th', th:[{n:'Scarface', at:5, after:['Back-stabber'], end:[to(259)]}], win:259, note:'All three attack you at once. When Back-stabber is dead and Scarface\u2019s Stamina is 5 or less, turn to 259.'}));
def(168, to(43));
def(169, ch('Tyutchev and Cassandra sit at your table.', ['Say nothing', 2], ['Get up and leave the ale cellar', 363], ['Introduce yourself', 374]));
def(170, ch('\u2018Welcome to my lair. Can I help?\u2019', ['Try to make friends with the Dragon', 317], ['Tell it of the Talisman and your need to pass through the portal', 356]));
def(171, ch('A ball of many-coloured fire flies at you.', ['Avoid it by running at Tyutchev', 244], ['Hold your ground', 225]));
def(172, st(-2, 'the Hogman\u2019s tusks'), to(365));
def(173, to(152));
def(174, st(2, 'a night\u2019s sleep'), fn('undrain'), to(154));
def(175, fn('undrain'), to(85));
def(176, item(I.scroll), note('The Scroll of Agonizing Doom can be used once.'), to(273));
def(177, ch('The Druid has become a skylark.', ['Leave the clearing', 187], ['Stay and hide', 147]));
def(178, luck([to(129)], [to(118)]));
def(179, end('dead', 'The envoy touches you with the Talisman, and your heart beats no more.'));
def(180, luck([to(140)], [to(153)]));
def(181, ch('The barman tells you about Tyutchev.', ['Ask where the Thieves\u2019 Guild is', 210], ['Ask the cut-throats for aid in some unfinished business', 223]));
def(182, ch('\u2018We need a valiant warrior to test her.\u2019', ['Say no thank you and leave immediately', 201], ['Prepare to fight the beast', 189]));
def(183, luck([to(238)], [to(205)]));
def(184, note('The circular pillar: \u201cBehind the symbol on the first door lies that which you risk your life for.\u201d'), {t:'skill', y:[to(103)], n:[to(215)], q:'Throw yourself through the narrowing gap'});
def(185, ch('The lip of the Rift. Which way to the hills?', ['Through the forest', 256], ['The direct route across open ground', 134]));
def(186, st(-2, 'the man-trap'), ch('Do you still have the Talisman of Death?', ['Yes', 162, 'has:' + I.talisman], ['No', 150, '!has:' + I.talisman]));
def(187, to(159));
def(188, end('dead', 'The sight of the Angel of Death destroys you.'));
def(189, fight(foe('Vivisect', 8, 12), {win:176, appeal:158, note:'You may appeal for help once, at any time (section 158).'}));
def(190, to(43));
def(191, to(268));
def(192, ch('A group of Hogmen burst from the vegetation.', ['Tell them that you mean no harm', 151], ['Attack them', 172]));
def(193, {t:'wpn', w:{n:'The Holy Sword', atk:1, dmg:2, sword:true, edge:true}, keep:true}, st(6, 'touching the Holy Sword'), to(121));
def(194, to(283));
def(195, st(-3, 'the gale of freezing sleet'), fight(foe('Ice Demon', 8, 10), {win:61}));
def(196, to(186));
def(197, ch('\u2018Ambush! Everybody duck!\u2019', ['Duck', 240], ['Wait to see what happens', 224]));
def(198, ch('\u2018Did you meet a man in green robes? He would have told you his name.\u2019', ['\u2018I did not meet him.\u2019', 226], ['\u2018His name was Dwithian.\u2019', 212], ['\u2018His name was Wodeman.\u2019', 166]));
def(199, sk(-1, 'the Druid\u2019s curse'), ch('Will you:', ['Attack the Druid to force him to lift the curse', 177], ['Leave the clearing', 159]));
def(200, drop(I.tiger), ch('The barman tells you about Tyutchev.', ['Ask where the Thieves\u2019 Guild is', 236], ['Ask them for aid in some unfinished business', 246]));
def(201, fight(foe('Vivisect', 8, 12), {win:176, appeal:158, note:'You may appeal for help once, at any time (section 158).'}));
def(202, to(109));
def(203, luck([to(36)], [to(319)]));
def(204, to(120));
def(205, to(109));
def(206, ch('Lord Min means to slit the old man\u2019s throat.', ['Stop him', 251], ['Let him kill the old man', 239]));
def(207, st(1, 'a troubled rest'), to(154));
def(208, st(-2, 'a terrible blow'), fight(foe('Unseen Stalker', 9, 8), {win:250}));
def(209, ch('Vagrant, Guildmaster of Thieves, asks the purpose of your visit.', ['You need help to steal something', 315], ['You want to steal the Talisman of Death', 276], ['You will lead them to a hoard of priceless jewelry', 291]));
def(210, flag('drain'), fight([foe('Tyutchev', 10, 12), foe('Cassandra', 9, 10, {dmg:3})], {mode:'all', onRound:'th', th:[{n:'Cassandra', at:4, out:true, say:'Cassandra drops back and Tyutchev moves in to cover her.'}, {n:'Tyutchev', at:4, end:[to(355)]}], win:355, note:'Each time Cassandra hits you, you lose 3 Stamina. When her Stamina is 4 or less she drops back; when Tyutchev\u2019s is 4 or less, turn to 355.'}));
def(211, ch('\u2018Leave behind any metal you are carrying.\u2019', ['Lay down your weapons and money and step through', 190], ['Ask him if he takes you for a fool', 178]));
def(212, to(130));
def(213, to(109));
def(214, end('dead', 'Bound by the Dark Elves, you are taken down into the Rift, never to see daylight again.'));
def(215, to(43));
def(216, ch('\u2018Twenty gold pieces for twenty minutes\u2019 work.\u2019', ['Go with them into the greenhouse', 182], ['Politely decline and go back to the Sage\u2019s house', 273]));
def(217, ch('You creep up behind the old man.', ['Knock him out with the pommel of your sword', 206], ['Strike him down with your sword', 194]));
def(218, to(159));
def(219, st(-2, 'a flaming hoof'), fight(foe('Wraith', 9, 10), {onWound:'drain', win:174, note:'Each time it wounds you, you also lose 1 Skill.'}));
def(220, fn('drain1'), st(-2, 'the rapier'), fight(foe('Envoy of Death', 8, 6), {onWound:'drain', win:254, note:'Each time it wounds you, you also lose 1 Skill.'}));
def(221, ch('A guard at the top of the temple steps.', ['Attack the guard', 234], ['Tell her you have a message for the High Priestess', 202], ['Give up and go to the Red Dragon Inn', 24]));
def(222, {t:'roll', d:'1d6', q:'The pillar of flame: roll one die', tbl:[[1, 4, [to(105)]], [5, 6, [to(132)]]]});
def(223, flag('coalHole'), fight(foe('Cassandra', 9, 10, {dmg:3}), {downAt:4, win:342, note:'Each time she hits you, you lose 3 Stamina. When her Stamina is 4 or less, turn to 342.'}));
def(224, to(296));
def(225, st(-6, 'the fireball'), to(265));
def(226, to(130));
def(227, to(203));
def(228, to(283));
def(229, ch('A small boy asks you to help a very clever scholar.', ['Decline and go on your way', 273], ['Go with the boy', 216]));
def(230, fight(foe('Grendel', 8, 9), {win:65}));
def(231, drop(I.feather), to(192));
def(232, fight(foe('White She-wolf', 8, 9), {win:199}));
def(233, item(I.vial), note('Inhale the Vapours of Speed when you wish to speed up your actions.'), fn('shop'));
def(234, fight(foe('Temple Guard', 6, 8), {win:255}));
def(235, ch('Harg raises his hammer. Is he real, or one of Thaum\u2019s illusions?', ['Attack the Troll', 45], ['Allow his hammer to strike you', 141]));
def(236, flag('drain'), to(169));
def(237, to(109));
def(238, st(-2, 'the harpoon'), ch('The thieves reach for their swords.', ['Put your back to the wall and draw your sword', 242], ['Calmly tell them that you have been invited', 252]));
def(239, lk(-1, 'your callous action'), to(222));
def(240, {t:'wpn', w:null}, note('Your sword is taken: you fight with your dagger at \u22122 Skill until you have another sword.'), to(257));
def(241, ch('An old serving-man passes a doorway on the landing.', ['Silence him, in case he has seen you', 217], ['Ignore him, hoping he did not see you', 228]));
def(242, to(109));
def(243, ch('A library, and another grand building opposite.', ['See what information the library has to offer', 346], ['Investigate the other building', 279]));
def(244, st(-3, 'the fireball'), to(265));
def(245, fight([foe('First Thief', 6, 7), foe('Second Thief', 7, 6)], {win:329, note:'You hold the stairway: fight them one at a time.'}));
def(246, flag('coalHole'), to(169));
def(247, to(100));
def(248, ch('Are you wearing magical chainmail?', ['Yes', 375, 'has:' + I.mail], ['No', 258, '!has:' + I.mail]));
def(249, lk(1, 'escaping the city'), to(8));
def(250, to(91));
def(251, to(283));
def(252, ch('\u2018This is the welcome we give to the likes of you.\u2019', ['Put your back to the wall and draw your sword', 242], ['Sit down and tell them they will miss an attractive proposition', 209]));
def(253, to(331));
def(254, fn('undrain'), ch('A library, and another grand building opposite.', ['See what information the library has to offer', 346], ['Investigate the other building', 279]));
def(255, to(109));
def(256, ch('A huge white She-wolf suckling two cubs.', ['Back off and leave', 218], ['Offer the wolf some dried meat', 52, 'prov>=1'], ['Attack her', 232]));
def(257, ch('\u2018We are taking you to Hawkana.\u2019', ['Seize the first chance to fight your way out', 318], ['Go quietly and see what happens', 334]));
def(258, ch('Store Street runs into Moorgate.', ['Hurry down Store Street to the end of Moorgate', 237], ['Ask the way to the cemetery (you dined with a Sage)', 261, 'f:dined']));
def(259, ch('\u2018It seems you are a match for us, warrior.\u2019', ['Demand that they tell you how to get to the Thieves\u2019 Guild', 236], ['Say you have unfinished business they might help you with', 246]));
def(260, to(120));
def(261, ch('A man in scarlet blocks the gap.', ['Ask him politely to let you through', 338], ['Tell him to get out of your way', 311], ['Attack him', 288]));
def(262, lk(-1, 'the Tome of Misfortune'), to(186));
def(263, to(43));
def(264, ch('Footsteps in the sawdust come towards you.', ['Shout loudly to attract attention', 297], ['Scoop up some dirt and fling it at the footsteps', 348], ['Wait to see what happens', 208]));
def(265, fight(foe('Tyutchev', 10, 12), {winWounds:1, win:301, note:'After your first successful attack on him, turn to 301.'}));
def(266, lk(1, 'the Fortunate Luckstone'), item(I.luckstone), fn('shop'));
def(267, to(270));
def(268, to(296));
def(269, item(I.scales), to(310));
def(270, ch('\u2018I\u2019m drowning! Help me!\u2019', ['Help her', 230], ['Ignore her and hurry on', 65]));
def(271, fight(foe('Envoy of Death', 8, 4), {onWound:'drain', win:254, note:'Each time it wounds you, you also lose 1 Skill.'}));
def(272, ch('\u2018Well, how would we know, then?\u2019', ['Go back to the barman and ask the way to the Thieves\u2019 Guild', 295], ['Tap Scarface on the shoulder: \u2018I won\u2019t tell anyone\u2019', 167]));
def(273, ch('The manservant asks you for the token.', ['Show the jade rose', 6, 'has:' + I.rose], ['You have no token', 131, '!has:' + I.rose]));
def(274, fight(foe('Ghoul', 7, 8), {rounds:5, after:[to(298)], win:343, note:'If it is still alive after five Attack Rounds, turn to 298.'}));
def(275, luck([to(93)], [to(112)]));
def(276, to(241));
def(277, st(-2, 'the boulder'), ch('Do you have a Roc\u2019s feather?', ['Yes', 231, 'has:' + I.feather], ['No', 263, '!has:' + I.feather]));
def(278, ch('The three thieves burst in.', ['Capture the jeweller to get in with the thieves', 309], ['Leap to the jeweller\u2019s aid', 286]));
def(279, ch('A red book bound in strange many-colored scales.', ['Open the tome', 262], ['Leave before you are discovered', 186]));
def(280, ch('\u2018You could be dead before you knew we\u2019d moved.\u2019', ['Ask them the way to the Thieves\u2019 Guild', 145], ['Say you need help with some unfinished business', 246], ['Boldly retort that their threats don\u2019t scare you', 167]));
def(281, flag('drain'), to(169));
def(282, fight([foe('First Orc', 5, 6), foe('Second Orc', 5, 4), foe('Orc Leader', 7, 7)], {win:111, note:'They come at you one at a time.'}));
def(283, ch('The alarm! The thieves have vanished.', ['Go back to find the thieves', 213], ['Run down the stairs ahead', 180]));
def(284, to(292));
def(285, st(-2, 'the Dragon\u2019s tail'), ch('\u2018For that cowardly blow you shall die.\u2019', ['Run back down the tunnel', 335], ['Try to grab some scales', 398], ['Try to grab some of the treasure', 38]));
def(286, fight([foe('First Thief', 6, 7), foe('Second Thief', 5, 6)], {mode:'all', onRound:'th', th:[{n:'First Thief', at:0, end:[to(299)]}, {n:'Second Thief', at:0, end:[to(299)]}], win:299, note:'Fight both together. When you kill one of them, turn to 299.'}));
def(287, ch('A spectral rider on a black stallion gallops towards you.', ['Run from it across the broken ground', 219], ['Light a torch and stand your ground', [fn('torch'), to(207)], 'torch']));
def(288, fight(foe('Monk of the Scarlet Mantis', 9, 8), {onWound:'monk', win:325, note:'Each time he wins an Attack Round, roll one die: on a 5 or 6, turn to 366.'}));
def(289, lk(1, 'living to tell the tale'), ch('The Street of Seven Sins.', ['Go to the Sage\u2019s dinner', 229, 'f:apothecus'], ['Go down Cobbler\u2019s Walk, heading west', 195], ['Go down Merchant Street, heading north-west', 394]));
def(290, flag('pillarRead'), to(339));
def(291, ch('\u2018Where is this priceless jewelry stashed?\u2019', ['Tell them to follow you and you\u2019ll show them', 349], ['Tell them it lies in the temple of Fell-Kyrinla', 333]));
def(292, to(109));
def(293, to(331));
def(294, to(368));
def(295, ch('\u2018Six gold pieces, and not a silver less.\u2019', ['Pay him', [{t:'pay', n:6}, to(323)], 'gold>=6'], ['You do not have the money or will not pay', 312]));
def(296, ch('Moorgate.', ['Walk down Store Street', 357], ['Turn left into Smith Street', 303]));
def(297, st(-2, 'a terrible blow'), fight(foe('Unseen Stalker', 9, 8), {win:250}));
def(298, end('dead', 'The Zombies lay you in a newly dug grave.'));
def(299, gold(10, 'Oliol the Jeweller'), item(I.ruby), lk(1, 'your good fortune'), iff('armed', [], [{t:'wpn', w:{n:'The thief\u2019s sword', atk:0, dmg:2, sword:true, edge:true}}]), to(304));
def(300, st(-2, 'a fitful sleep'), to(116));
def(301, ch('You are threatened from all sides.', ['Call upon a God for aid', 330], ['Trust to the skill of your own hand', 292]));
def(302, note('The square pillar: \u201cFurthest from the poison of the scarab beetle, you will find a venom more deadly than dragon fire.\u201d'), {t:'skill', y:[to(103)], n:[to(215)], q:'Throw yourself through the narrowing gap'});
def(303, ch('An armorer\u2019s shop next to a tinker\u2019s.', ['Go in', 139], ['Pass by', 104]));
def(304, ch('A library, and another grand building opposite.', ['See what information the library has to offer', 346], ['Investigate the other building', 279]));
def(305, ch('\u2018Who was that frightened rabbit?\u2019', ['Hurry out of this den of thieves', 289], ['Draw your sword and shout \u2018Who\u2019s frightened?\u2019', 294]));
def(306, st(-2, 'the curdled Barkskin'), {t:'gold', n:7, q:'Alembic gives you back your seven gold pieces'}, fn('shop'));
def(307, luck([to(293)], [to(344)]));
def(308, to(192));
def(309, iff('armed', [], [{t:'wpn', w:{n:'The jeweller\u2019s sword', atk:0, dmg:2, sword:true, edge:true}}]), ch('The two thugs look you over.', ['Demand your pick of the loot', 66], ['Ask for a small share of the booty', 354]));
def(310, ch('Do you have a gourd of Gum of an Amber Pine?', ['Yes', 385, 'has:' + I.gum], ['No', 369, '!has:' + I.gum]));
def(311, fight(foe('Monk of the Scarlet Mantis', 9, 8), {onWound:'monk', win:325, note:'Each time he wins an Attack Round, roll one die: on a 5 or 6, turn to 366.'}));
def(312, to(109));
def(313, st(-2, 'the winged monster'), fight(foe('Griffin', 8, 14), {downAt:6, win:94, note:'When its Stamina falls to 6 or less, turn to 94.'}));
def(314, to(43));
def(315, ch('\u2018What is this thing?\u2019', ['Say you won\u2019t tell, but it lies in the temple of Fell-Kyrinla', 370], ['Tell them it\u2019s the Talisman of Death and offer to share the spoils', 276]));
def(316, to(368));
def(317, to(43));
def(318, ch('Eight of the warrior-women are still with you.', ['Jump down and try to fight your way free', 362], ['Go quietly to meet Hawkana', 351]));
def(319, st(-4, 'the Willow\u2019s branches'), fight(foe('Willow Weird', 8, 12), {winWounds:4, win:26, note:'When you have wounded it four times, turn to 26.'}));
def(320, ch('You are alone in the shop with the dead jeweller.', ['Put up the closed sign and try to open the safe', 341], ['Leave immediately in case you are accused of murder', 304]));
def(321, flag('pillarRead'), to(339));
def(322, ch('\u2018Where did the caravan come from?\u2019', ['The Spires of Foreshadowing', 173], ['The City of the Runes of Doom', 123], ['Serakub', 191]));
def(323, flag('drain'), ch('Tyutchev and Cassandra come in.', ['Turn away from the bar and leave', 363], ['Sit down and finish your ale', 2], ['Introduce yourself to Tyutchev and Cassandra', 374]));
def(324, item(I.scales), to(310));
def(325, to(392));
def(326, ch('An enormous bird swoops down at you.', ['Stand to fight it', 18], ['Kneel to fight it', 27], ['Lie prone', 37]));
def(327, to(289));
def(328, {t:'skill', y:[to(308)], n:[to(277)], q:'Boulders crash down: roll two dice against your Skill'});
def(329, gold(6, 'the thieves\u2019 purses'), to(304));
def(330, ch('Which god will you call on?', ['Avatar the One', 347], ['Lifespirit', 284], ['Rocheval, God of the Paladins', 361], ['The All-Mother', 248], ['Fate', 389]));
def(331, st(-2, 'the strain of the chase'), ch('Twenty warrior-women ride round you.', ['Ask them to aid you in your quest', 101], ['Say you are from another world', 73], ['Say you are the sole survivor of an ambushed caravan', 322], ['Pretend that you are deaf and dumb', 35], ['Demand they escort you to Greyguilds-on-the-Moor', 95]));
def(332, ch('A false door. Choose another door.', ['The serpent door', 168], ['The scarab beetle door', 377], ['The dragon door', 352]));
def(333, ch('\u2018Nothing is worth raiding the temple of Fell-Kyrinla for.\u2019', ['Tell them about the Talisman of Death', 276], ['Call their bluff: you will find someone else', 367]));
def(334, to(351));
def(335, to(369));
def(336, to(186));
def(337, to(289));
def(338, ch('He does not let you pass.', ['Step aside and invite him to pass first', 379], ['Ask him less politely to move', 311]));
def(339, ch('The idol of Damoth, and four doors.', ['The serpent door', 168], ['The monkey door', 332], ['The scarab beetle door', 377], ['The dragon door', 352]));
def(340, ch('\u2018I am needed at my temple.\u2019', ['Take your leave and go out into the street', 289], ['Mention that the business involves the Talisman of Death', 327]));
def(341, to(109));
def(342, fight(foe('Tyutchev', 10, 12), {downAt:4, win:355, note:'When his Stamina is 4 or less, turn to 355.'}));
def(343, to(99));
def(344, end('dead', 'The Dark Elves bind you: you will be taken back to the depths of the Rift.'));
def(345, flag('pillarRead'), to(339));
def(346, ch('\u2018What is your field of study?\u2019', ['Ask to read about the Gods', 336], ['Ask to read about the history of Greyguilds', 196]));
def(347, to(292));
def(348, fight(foe('Unseen Stalker', 7, 8), {win:250}));
def(349, to(367));
def(350, to(328));
def(351, to(78));
def(352, ch('An ancient warrior lies in the sarcophagus.', ['Take the sword', 387], ['Take the spear', 395]));
def(353, to(289));
def(354, ch('\u2018Say \u201cI am undone\u201d to open the safe.\u2019', ['Go to the safe and do as he says', 341], ['Refuse and invite him to try it', 364]));
def(355, drop(I.tiger), to(289));
def(356, ch('\u2018Leave your weapons here.\u2019', ['Do as it bids and lay down your weapons', 373], ['Run forward to attack', 146], ['Run for your life', 380]));
def(357, ch('A woman in green robes asks who you are.', ['Say you are on a holy quest and have crossed the wilderness', 198], ['Say you are just passing through and walk briskly on', 130]));
def(358, ch('\u2018I know nothing of Death.\u2019', ['Tell it about the Talisman and its importance', 211], ['Run to attack the Dragon', 382]));
def(359, end('dead', 'Bound by the Dark Elves, you are taken back to the depths of the Rift.'));
def(360, fn('elixir'), fn('shop'));
def(361, to(292));
def(362, fight([foe('Captain', 8, 10), foe('Elvira', 6, 8)], {mode:'all', onRound:'th', th:[{n:'Captain', woundAt:10, end:[to(393)]}], win:376, note:'If in any round the Captain\u2019s Attack Strength is 10 or more and she wounds you, turn to 393.'}));
def(363, ch('\u2018Stay!\u2019', ['Keep going', 316], ['Do as he bids and return to your stool', 374]));
def(364, fight([foe('First Thief', 6, 7), foe('Second Thief', 5, 6)], {mode:'all', onRound:'th', th:[{n:'First Thief', at:0, end:[to(391)]}, {n:'Second Thief', at:0, end:[to(391)]}], win:391, note:'Fight both. When you kill one of them, turn to 391.'}));
def(365, ch('\u2018Why are you, a human, on the plateau?\u2019', ['Say you mean no harm: you seek the portals on Mount Star-reach', 110], ['Say you are looking for a lost city', 90]));
def(366, drop(I.ring), note('The monk has taken the ring you found on Hawkana.'), to(392));
def(367, to(383));
def(368, fight([foe('Tyutchev', 10, 12), foe('Cassandra', 9, 10, {dmg:3})], {mode:'all', onRound:'th', th:[{n:'Cassandra', at:4, out:true, say:'Cassandra drops back and Tyutchev moves in to cover her.'}, {n:'Tyutchev', at:4, end:[to(353)]}], win:353, note:'Each time Cassandra hits you, you lose 3 Stamina. When her Stamina is 4 or less she drops back; when Tyutchev\u2019s is 4 or less, turn to 353.'}));
def(369, to(43));
def(370, to(109));
def(371, item(I.spear), {t:'wpnAdd', w:{n:'Dragonsbane, the spear', atk:1, dmg:2}}, note('Dragonsbane adds 1 to your Skill when you fight with it.'), to(350));
def(372, fn('shop'));
def(373, to(369));
def(374, ch('Cassandra\u2019s dagger buries itself in the table by your hand.', ['Say you wish to meet some thieves', 340], ['Say you came in for a drink', 386], ['Tell him to mind his own business', 397]));
def(375, ch('The market-day crowds throng the streets.', ['Hasten down Store Street to the Moorgate arch', 237], ['Lie low in an alley until evening', 126], ['Ask the way to the cemetery (you dined with a Sage)', 261, 'f:dined']));
def(376, ch('You slip back on to Moorgate.', ['Go down Store Street', 357], ['Turn left into Smith Street', 303]));
def(377, ch('Damoth writhes out of the idol! Which door will you try?', ['The serpent door', 168], ['The monkey door', 390], ['The dragon door', 352]));
def(378, ch('The immense Dragon is drowsing on its hoard.', ['Creep towards the Dragon', 115], ['Cast your spear at it', 82, 'has:' + I.spear], ['Go back to explore the side-tunnel', 22], ['Leave the cave and carry on up the mountain', 369], ['Try to steal some of the treasure', 38]));
def(379, to(392));
def(380, to(369));
def(381, to(109));
def(382, {t:'skill', mod:1, y:[to(34)], n:[to(79)], q:'The Dragon swipes at your shield: two dice, less than your Skill'});
def(383, ch('A guard at the top of the temple steps.', ['Attack the guard', 234], ['Tell her you have a message for the High Priestess', 202]));
def(384, {t:'prov', n:-1}, note('You must eat a meal, but you gain no Stamina from it.'), to(65));
def(385, drop(I.scales, I.gum), item(I.shield), to(69));
def(386, ch('\u2018What are you up to?\u2019', ['Tell him to mind his own business', 397], ['Apologize, say you made a mistake, and leave', 289]));
def(387, fight(foe('Mummy', 9, 10), {win:371}));
def(388, end('dead', 'Your soul is sucked into the Talisman and your body crumbles to dust.'));
def(389, to(292));
def(390, end('dead', 'Damoth crushes you, and your spirit is sucked into the void.'));
def(391, ch('\u2018Just say \u201cI am a casket of iron and fire\u201d!\u2019', ['Try the safe, using these words', 381], ['Order him to try the safe', 399]));
def(392, ch('A lantern hangs from a post among the graves.', ['Walk over to the lantern', 274], ['Ignore it and keep searching along the wall', 99]));
def(393, to(351));
def(394, ch('Alembic the Alchemist\u2019s shop.', ['Enter the shop', 372], ['Go on your way', 28]));
def(395, item(I.spear), {t:'wpnAdd', w:{n:'Dragonsbane, the spear', atk:1, dmg:2}}, note('Dragonsbane adds 1 to your Skill when you fight with it.'), fight(foe('Mummy', 8, 10), {win:350}));
def(396, to(97));
def(397, ch('\u2018Better beg his pardon, don\u2019t you think?\u2019', ['\u2018I\u2019ll not apologize to the likes of him\u2019', 294], ['\u2018Oh yes, I beg your pardon\u2019', 337]));
def(398, luck([to(324)], [to(314)]));
def(399, ch('The thief leaps over the counter and is gone.', ['Try the safe, saying \u201cI am a casket of iron and fire\u201d', 381], ['Leave the shop in case he tells the Watch', 304]));
def(400, end('win', 'You step through the portal with the Talisman, and you are home on Earth.'));
const PG0 = 20, PGN = 264;
const PG = [23,23,24,25,27,27,28,29,30,31,31,32,33,35,36,36,37,38,38,38,39,39,40,40,40,41,41,42,42,43,43,44,44,45,45,46,46,47,47,49,49,50,50,51,52,52,53,53,54,54,55,55,57,58,58,58,59,59,60,60,61,61,62,62,63,65,66,67,67,69,70,70,71,71,72,72,73,73,75,75,76,76,77,77,77,78,79,80,80,81,81,83,84,84,84,85,85,86,87,88,88,90,90,91,93,93,94,95,95,96,97,97,98,98,99,101,101,103,103,104,105,105,106,106,106,107,107,108,109,109,111,112,112,112,113,114,114,115,115,116,117,117,117,119,119,120,121,121,122,123,123,124,124,124,125,125,127,127,128,128,129,129,130,131,131,132,132,133,133,135,135,136,136,137,137,138,138,139,139,140,140,141,143,144,144,145,145,146,146,147,147,148,148,149,149,151,152,153,153,154,155,156,156,157,157,158,158,159,159,161,161,163,163,164,164,164,165,165,166,166,167,167,169,169,171,171,172,172,173,173,173,174,174,175,175,177,177,178,178,179,179,180,180,181,181,182,183,183,185,185,186,186,187,187,188,189,189,190,190,191,191,193,193,193,194,194,195,195,195,196,196,196,197,197,199,199,200,201,201,202,203,203,204,204,204,205,205,207,207,208,208,209,209,209,209,209,210,210,210,211,213,213,214,214,215,215,216,217,217,218,218,219,219,221,221,221,222,222,222,223,223,224,224,224,225,225,227,227,227,227,228,228,229,230,230,230,231,231,231,233,233,234,234,234,235,235,236,236,236,237,237,237,239,239,240,240,241,241,241,242,242,243,243,243,243,245,245,246,246,247,248,248,249,249,250,250,251,251,253,253,253,254,254,254,255,255,255,256,256,256,257,257,258,258,259,259,261,261,261,262,262];
const PE = [23,24,25,27,27,28,29,30,31,31,32,33,35,36,36,37,38,38,38,39,39,40,40,40,41,41,42,42,43,43,44,44,45,45,46,46,47,47,49,49,50,50,51,52,52,53,53,54,54,55,55,57,58,58,58,59,59,60,60,61,61,62,62,63,65,66,67,67,69,70,70,71,71,72,72,73,73,75,75,76,76,77,77,77,78,79,80,80,81,81,83,84,84,84,85,85,86,87,88,88,90,90,91,93,93,94,95,95,96,97,97,98,98,99,101,101,103,103,104,105,105,106,106,106,107,107,108,109,109,111,112,112,112,113,114,114,115,115,116,117,117,117,119,119,120,121,121,122,123,123,124,124,124,125,125,127,127,128,128,129,129,130,131,131,132,132,133,133,135,135,136,136,137,137,138,138,139,139,140,140,141,143,144,144,145,145,146,146,147,147,148,148,149,149,151,152,153,153,154,155,156,156,157,157,158,158,159,159,161,161,163,163,164,164,164,165,165,166,166,167,167,169,169,171,171,172,172,173,173,173,174,174,175,175,177,177,178,178,179,179,180,180,181,181,182,183,183,185,185,186,186,187,187,188,189,189,190,190,191,191,193,193,193,194,194,195,195,195,196,196,196,197,197,199,199,200,201,201,202,203,203,204,204,204,205,205,207,207,208,208,209,209,209,209,209,210,210,210,211,213,213,214,214,215,215,216,217,217,218,218,219,219,221,221,221,222,222,222,223,223,224,224,224,225,225,227,227,227,227,228,228,229,230,230,230,231,231,231,233,233,234,234,234,235,235,236,236,236,237,237,237,239,239,240,240,241,241,241,242,242,243,243,243,243,245,245,246,246,247,248,248,249,249,250,250,251,251,253,253,253,254,254,254,255,255,255,256,256,256,257,257,258,258,259,259,261,261,261,262,262,264];
/* "return to where the tunnels crossed and choose again": the crossing's choices, without lighting another torch */
S['42a'] = {s: S['42'].s.slice(1)};
const WARES = [['Elixir of Life', 12, 360], ['Barkskin', 7, 306], ['Fortunate Luckstone', 10, 266], ['Vapours of Speed', 10, 233]];
const RULINGS = [
  {k:'ring', q:'The Ring of Skill at Arms (section 98)', a:'It raises your Skill and your Initial Skill by 1 while you have it', b:'It adds 1 to your Attack Strength in fights only', why:'The section says to add 1 to your Skill while you wear the ring; the rules say Skill never goes past its Initial value.'},
  {k:'reborn', q:'Going back in time to the lip of the Rift (section 109)', a:'You keep no gold: it is not equipment you began with', b:'You keep your gold', why:'The section takes away everything you picked up on the way, and gold is not named either way.'}
];
const fnx = {
  torch(c, s, h){ const F = F0(c); if(num(F.torch) > 0){ F.torch = num(F.torch) - 1; h.say(c, `You light a torch: ${F.torch} left.`); } else h.say(c, 'You have no torches left.'); return []; },
  skUp(c, s, h){ c.skI = num(c.skI) + s.n; return [sk(s.n, s.why)]; },
  ringSkill(c, s, h){ h.addItem(c, I.ringSkill); if(h.rul(c, 'ring') === 'b'){ h.say(c, 'The ring adds 1 to your Attack Strength in fights.'); return []; } F0(c).ringOn = 1; c.skI = num(c.skI) + 1; return [sk(1, 'the Ring of Skill at Arms')]; },
  drain1(c, s, h){ F0(c).lifeDrain = num(F0(c).lifeDrain) + 1; return [sk(-1, 'the chill of its touch')]; },
  drain(c, st, f, r, h){ if(r) return; F0(c).lifeDrain = num(F0(c).lifeDrain) + 1; h.chg(c, 'sk', -1, {why:'your life-force is drained'}); },
  undrain(c, s, h){ const F = F0(c), n = Math.max(0, num(F.lifeDrain) - 1); F.lifeDrain = 0; return n ? [sk(n, 'the shock wears off')] : []; },
  roc(c, st, f, r, h){ if(!r) return {label:'You wounded the Roc: roll one die (a 1 drives your sword into its eye)', n:1}; if(r[0] === 1) return {end:[to(55)]}; },
  monk(c, st, f, r, h){ if(!r) return {label:'The monk won the round: roll one die (5 or 6 and he disarms you)', n:1}; if(r[0] >= 5) return {end:[to(366)]}; },
  th(c, st, f, h){ f._w = f._w || {};
    for(const rule of st.th || []){ const x = f.foes.find(y => y.n === rule.n); if(!x) continue;
      if(rule.woundAt != null){ const w0 = num(f._w[x.id]); if(x.wins > w0 && f.as && f.as.rnd === f.rnd && num(f.as.them[x.id]) >= rule.woundAt) return rule.end; continue; }
      if((rule.after || []).some(n => { const y = f.foes.find(z => z.n === n); return y && y.st > 0; })) continue;
      if(x.st <= rule.at){ if(rule.out){ if(x.st > 0){ x.st = 0; h.say(c, rule.say || `${x.n} drops out of the fight.`); } continue; } return rule.end; } }
    for(const x of f.foes) f._w[x.id] = x.wins; },
  reborn(c, s, h){ c.st = 15; for(const x of [I.gum, I.feather, I.spear, I.scales, I.shield]) h.dropItem(c, x); c.sorWs = (c.sorWs || []).filter(w => !/Dragonsbane/.test(w.n)); if(c.sorW && /Dragonsbane/.test(c.sorW.n)) c.sorW = (c.sorWs || []).shift() || null; h.say(c, 'You are alive again, with 15 Stamina.'); return []; },
  reborn2(c, s, h){ const F = F0(c);
    c.inv = ['Leather Armor', 'Backpack', I.flint, I.talisman]; c.prov = 10; F.torch = 5; F.ringOn = 0; F.lifeDrain = 0;
    if(h.rul(c, 'reborn') !== 'b') c.gold = 0;
    c.skI = num(F.skI0) || c.skI; c.stI = num(F.stI0) || c.stI; c.lkI = (num(F.lkI0) || c.lkI) + num(F.fortI);
    c.sk = c.skI; c.st = c.stI; c.lk = c.lkI; c.sorW = {n:'Sword', atk:0, dmg:2, sword:true, edge:true}; c.sorWs = [];
    if(c.ffPot0) { c.ffPot = c.ffPot0; c.ffDoses = 1; }
    h.say(c, 'You are alive again, at the lip of the Rift, with only the equipment you began with.'); return []; },
  spiritMark(c, s, h){ F0(c).spiritSt = num(c.st); return []; },
  spiritBack(c, s, h){ const v = num(F0(c).spiritSt); if(v > num(c.st)){ const d = v - num(c.st); return [st(d, 'waking from the spirit world')]; } return []; },
  elixir(c, s, h){ c.stI = num(c.stI) + 2; h.say(c, `Your Initial Stamina is now ${c.stI}.`); return []; },
  shop(c, s, h){ const F = F0(c), T = F.tried = F.tried || {};
    return [ch('Alembic\u2019s wares:', ...WARES.filter(w => !T[w[0]]).map(w => [`${w[0]} for ${w[1]} gold pieces`, [{t:'pay', n:w[1]}, fn('tried', {w:w[0]}), to(w[2])], 'gold>=' + w[1]]), ['Leave and go on your way', 28])]; },
  tried(c, s, h){ (F0(c).tried = F0(c).tried || {})[s.w] = 1; return []; }
};
const fnDice = {};
const book0 = {id:'ff:11', sys:'ff', title:'Talisman of Death', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice, rulings:RULINGS, eatAny:4, potDoses:1,
  kit:['Leather Armor', 'Backpack', I.flint], gold0:0,
  kitText:'You start with a sword, leather armor, a backpack, Provisions for ten meals, five torches with flint and tinder, and one potion of your choice.',
  startLine:'You wake in the world of Orb.',
  noWeapon:c => -2, bareLabel:'your dagger <small>(\u22122 Skill until you have another sword)</small>',
  begin(c){ const F = F0(c); if(F.torch == null) F.torch = 5; if(F.skI0 == null){ F.skI0 = c.skI; F.stI0 = c.stI; F.lkI0 = c.lkI; c.ffPot0 = c.ffPot; } },
  test(c, t){
    if(t === 'torch') return num(F0(c).torch) > 0; },
  use:{
    'Golden Apple':{fight:false, x:'You eat the golden apple', st:4},
    'Sap of the Willow':{fight:false, x:'You use the Sap of the Willow', st:4}
  },
  onEnter(c, id){ const F = F0(c);
    if(F.ringOn && !inv(c).includes(I.ringSkill)){ F.ringOn = 0; c.skI = num(c.skI) - 1; c.sk = Math.min(num(c.sk), c.skI); }
    return []; },
  fightActs(c, st, f){ if(!st.appeal || F0(c).appealed) return [];
    return [{label:'Appeal to the scholars for help (section 158)', noRoll:true, run:(c, f, r, h) => { F0(c).appealed = 1; h.say(c, 'Section 158: the spell does not work. You must fight the beast to the death.'); }}]; },
  fightAdj(c, st, kind, x, v, f){
    if(kind === 'sk' && inv(c).includes(I.ringSkill) && !F0(c).ringOn) return v + 1;
    return v; },
  sectionLabel:id => String(id).replace(/[a-z]+$/, ''),
  pdfPage:(s) => s==='start' ? PG0 : PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => s==='start' ? PG0 : PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [];
    r.push(['Torches', String(num(F.torch))]);
    const k = []; if(F.allMother) k.push('the words to call on the All-Mother'); if(F.drain) k.push('the way into the Thieves\u2019 Guild by the storm-drain'); if(F.coalHole) k.push('the coal-hole in Hornbeam Road');
    if(k.length) r.push(['You know', k.join('; ')]);
    return r; }
};
window.BOOKS.ff11 = book0;
})();
