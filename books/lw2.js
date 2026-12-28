/* Joe Dever, Fire on the Water (Lone Wolf 2, 1984; the Project Aon edition). Sections 1 to 350.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by lwg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const ep = (n, why, o) => Object.assign({t:'ep', n, why}, o||{});
const cs = (n, why, o) => Object.assign({t:'cs', n, why}, o||{});
const gold = (n, why) => ({t:'gold', n, why});
const pay = n => ({t:'pay', n});
const item = (...n) => ({t:'item', n});
const meals = n => ({t:'mealAdd', n});
const meal = (o) => Object.assign({t:'meal'}, o||{});
const special = (n, end) => ({t:'special', n, end});
const weapon = n => ({t:'weapon', n});
const drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
/* a pick from the Random Number Table: rows [lo, hi, steps] */
const rn = (q, ...rows) => ({t:'rn', q, tbl:rows.map(r => [r[0], r[1], A(r[2])])});
const foe = (n, cs, end, o) => Object.assign({n, cs, end}, o||{});
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes:Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','after','winAtTo','loseAtTo','lose']) if(f[k]!=null) f[k] = A(f[k]); if(f.evade && f.evade.to!=null) f.evade.to = A(f.evade.to); return f; };
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const lose = (n, what, q) => ({t:'lose', n, what, q});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const take = (label, steps) => [label, A(steps)];
/* optional finds: take each or leave it */
const opt = (q, ...o) => ch(q, ...o.map(x => [x[0], A(x[1])]), ['Leave it', []]);
const SIX = 'disc:Sixth Sense', CAM = 'disc:Camouflage', HUNT = 'disc:Hunting', TRACK = 'disc:Tracking', HEAL = 'disc:Healing', WS = 'disc:Weaponskill', MSH = 'disc:Mindshield', MB = 'disc:Mindblast', AK = 'disc:Animal Kinship', MOM = 'disc:Mind Over Matter';
const VORDAK = {mindCS:2, note:'It attacks with its Mindforce: −2 Combat Skill unless you have Mindshield.'};
def('start', note('You set out from the Royal Armoury with the Seal of Hammerdal, your gold and the two items you chose.'), to(1));
/* undead foes: the Sommerswerd doubles their losses */
const und = (n, cs, end, o) => foe(n, cs, end, Object.assign({undead:true, mbImmune:true}, o||{}));
/* a pick whose result sets an amount: f(n) gives the steps for each number 0-9 */
const rnEach = (q, f) => ({t:'rn', q, tbl:[0,1,2,3,4,5,6,7,8,9].map(n => [n, n, A(f(n))])});
const LAUM = 'has:Laumspur|has:Laumspur Potion';
/* choose n of a list of finds, one at a time */
const pickN = (q, n, items) => n <= 0 || !items.length ? [] : [ch(`${q} (${n} to choose)`, ...items.map((it, i) => [it[0], [...A(it[1]), ...pickN(q, n - 1, items.filter((_, j) => j !== i))]]), ['Take no more', []])];
const SEAL = 'has:Seal of Hammerdal', SPEAR = 'has:Magic Spear', SOMM = 'has:Sommerswerd';
def(1, ch('A hand grabs your arm in the dark.', ['Draw your weapon and attack', 273], ['Pull free of his grasp', 160]));
def(2, ch('A boulder kills the driver.', ['Use Sixth Sense', 42, SIX], ['Go on', 168, '!' + SIX]));
def(3, ch('A horse tethered in the alley.', ['Take the horse and flee the village', 150], ['Leave the alley', 19]));
def(4, ch('The fishermen who robbed you sit drinking.', ['Confront the fishermen', 104], ['Talk to the innkeeper', 342], ['Try arm-wrestling for Gold Crowns', 276]));
def(5, fight(und('Wounded Helghast', 22, 20), {win:166, note:'Undead: the Sommerswerd doubles its losses. Immune to Mindblast.'}));
def(6, ch('The boy escapes into the alleys.', ['Enter the weaponsmithy', 266], ['Walk on east', 310]));
def(7, fight(foe('Dorier + Ganon', 28, 30, {mbImmune:true}), {firstCS:2, firstWhy:'Surprise (first round)', win:33, note:'Fight them as one enemy. Immune to Mindblast.'}));
def(8, end('dead', 'A sand snake bites you in your sleep.'));
def(9, to(196));
def(10, special('Coach Ticket'), rn('Pick a number: the journey', [0, 3, 51], [4, 6, 195], [7, 9, 339]));
def(11, end('dead', 'The villagers drag you from the cellar.'));
def(12, {t:'rn', q:'Pick a number: the game of Samor', disc:[[2, SIX]], addHint:'Sixth Sense adds 2', tbl:[[0, 3, A(58)], [4, 6, A(167)], [7, 11, A(329)]]});
def(13, to(155));
def(14, to(305));
def(15, opt('The knight offers his possessions: a Broadsword.', ['Take the Broadsword', weapon('Broadsword')]), opt('A Mace.', ['Take the Mace', weapon('Mace')]), opt('A Quarterstaff.', ['Take the Quarterstaff', weapon('Quarterstaff')]),
  opt('A Healing Potion (restores 3 Endurance).', ['Take the Healing Potion', item('Healing Potion (3)')]), opt('Food for 3 Meals.', ['Take the food', meals(3)]), opt('A Backpack.', ['Take the Backpack', {t:'getPack'}]), opt('12 Gold Crowns.', ['Take the gold', gold(12, 'the knight')]),
  flag('sunset'), note('The password for the bridge over the Rymerift is "sunset".'), to(244));
def(16, to(268));
def(17, ep(-5, 'the Helghast\'s black sword'), fight(und('Helghast', 22, 30), {win:166, note:'Undead: the Sommerswerd doubles its losses. Immune to Mindblast.'}));
def(18, ch('Oxyoke Way.', ['Enter the trading post', 173], ['Enter the weaponsmithy', 266], ['Walk on east', 310]));
def(19, to(71));
def(20, to(186));
def(21, rnEach('Pick a number: the gold on the table (0 counts as 10)', n => [gold((n || 10) * 3, 'the card table')]), opt('The Card Sharp\'s Dagger.', ['Take the Dagger', weapon('Dagger')]), iff('gold>=1', [pay(1)]), to(314));
def(22, rn('Pick a number: the wreckage', [0, 4, 119], [5, 9, 341]));
def(23, ch('A colony of furry creatures.', ['Use Animal Kinship', 144, AK], ['Go on', 295, '!' + AK]));
def(24, ch('The crypt of Killean the Overlord.', ['Return to the tavern', 177], ['West along Tomb Street', 253], ['East along Watchtower Street', 319]));
def(25, ch('The cup-and-marble game.', ['Use Sixth Sense or Mind Over Matter', 116, SIX + '|' + MOM], ['Go on', 153, '!' + SIX + '|' + MOM]));
def(26, ch('The zombie captain begs for the Sommerswerd.', ['Lay the Sommerswerd on the deck', 248], ['Attack the zombie captain', 66]));
def(27, ep(2, 'a night\'s rest in the tree'), to(312));
def(28, ch('The Szalls flee.', ['Remove the spear from his chest', 106], ['Search his pack', 320]));
def(29, ep(-2, 'the flames'), to(222));
def(30, fight(und('Zombie Crew', 13, 16), {win:258, note:'Fight them as one enemy. Undead: the Sommerswerd doubles their losses. Immune to Mindblast.'}));
def(31, ep(6, 'Rhygar\'s physician'), iff('!pack', [{t:'getPack'}, note('Rhygar gives you a Backpack.')]), rn('Pick a number: the ride from Port Bax', [0, 4, 176], [5, 9, 254]));
def(32, meal(), ch('The coach leaves for Port Bax at one o\'clock.', ['Ask to buy a ticket', 136], ['Go down to the street', 238]));
def(33, ch('The town guard rushes in.', ['Fight them', 296], ['Escape by the rear door', 88]));
def(34, fight(foe('Giaks', 16, 14), {win:345, note:'Fight them as one enemy.'}));
def(35, ch('A fork in the road by a stunted oak.', ['Use Tracking', 13, TRACK], ['Take the left fork', 155], ['Take the right fork', 293]));
def(36, ch('Poison!', ['Use your Laumspur', 145, LAUM], ['Use Healing', 210, HEAL], ['You have neither', 275, '!' + LAUM + '|' + HEAL]));
def(37, meal({noHunt:true}), ch('Ragadorn\'s west gate.', ['North into Westgate Lane', 122], ['South along West Bank Walk', 323], ['East into Axe Lane', 257]));
def(38, ch('The Helghast writhes on the ground.', ['Drive the Spear in deeper', 269], ['Run away', 313]));
def(39, ch('The driver asks to see your ticket.', ['Show your ticket', 346, 'has:Coach Ticket'], ['You have no ticket', 156, '!has:Coach Ticket']));
def(40, fn('fullHeal'), item('Laumspur Potion'), ch('Sad news of Rhygar.', ['Use Sixth Sense', 97, SIX], ['Go on', 242, '!' + SIX]));
def(41, ch('The fishermen offer you rest.', ['Sleep', [ep(1, 'sleep'), to(194)]], ['Stay awake and keep watch', 251]));
def(42, to(168));
def(43, to(286));
def(44, end('dead', 'The snake\'s venom kills you.'));
def(45, rn('Pick a number: the blast from the staff', [0, 7, 311], [8, 9, 159]));
def(46, ch('The orange door.', ['Enter the shop', 214], ['Go on your way', 230]));
def(47, ch('"Password, stranger!"', ['Give the password', 111, 'f:sunset'], ['You do not know it', 307, '!f:sunset']));
def(48, to(268));
def(49, to(100));
def(50, to(249));
def(51, ch('The shrine of Kalanane, ringed with Laumspur.', ['Pick some Laumspur', 103], ['Return to the coach', 249]));
def(52, ch('A Helghast charges down the steps.', ['Use your Magic Spear', 338, SPEAR], ['You have none', 234, '!' + SPEAR]));
def(53, ch('An invitation to dinner.', ['Eat with the captain', 321], ['Eat with the crew', 154]));
def(54, end('dead', 'The villagers spear you at the door.'));
def(55, opt('A Broadsword for 12 Gold Crowns.', ['Buy the Broadsword', [pay(12), weapon('Broadsword')], 'gold>=12']), ch('Which door?', ['Leave by the front door', 347], ['Leave by the rear door', 3]));
def(56, to(127));
def(57, rnEach('Pick a number: the gold knocked into the Rymerift (0 counts as 10)', n => [pay(n || 10)]), to(282));
def(58, pay(10), to(197));
def(59, ch('A cloaked Helghast attacks a soldier.', ['Use your Magic Spear', 332, SPEAR], ['Evade and dive into the forest', 311]));
def(60, fight(foe('Halvorc', 8, 11), {safe:2, win:76, note:'He cannot fight back for the first two rounds: you lose no Endurance in them.'}));
def(61, to(181));
def(62, ch('"I need your access papers."', ['Risk showing the Seal of Hammerdal', 263, SEAL], ['Show the documents', 126, 'f:docs'], ['Leave and return to the hall', 318]));
def(63, ch('A sand snake on your chest.', ['Use Animal Kinship', 264, AK], ['Grab it behind the head', 188], ['Jump up and brush it away', 201]));
def(64, ch('A deserted wagon.', ['Use Sixth Sense', 229, SIX], ['Search it', 134], ['Go on', 208]));
def(65, to(32));
def(66, fight(und('Zombie Captain', 15, 15), {win:218, note:'Undead: the Sommerswerd doubles his losses. Immune to Mindblast.'}));
def(67, to(300));
def(68, to(306));
def(69, iff('!' + MSH, [ep(-2, 'the Helghast\'s Mindforce')]), to(311));
def(70, ch('The snake\'s venom.', ['You have a Crystal Star Pendant', 219, 'has:Crystal Star Pendant'], ['You do not', 44, '!has:Crystal Star Pendant']));
def(71, ch('The mob breaks down the door.', ['Hide in the cellar', 11], ['Leave by the other door', 54], ['Run up the stairs', 235]));
def(72, iff('gold>=1', [pay(1)]), ep(1, 'the strong ale'), ch('At the bar.', ['Talk to the innkeeper', 226], ['Pay 2 Gold Crowns for a room', [pay(2), to(56)], 'gold>=2'], ['Enter the arm-wrestling', 276]));
def(73, to(336));
def(74, to(240));
def(75, ch('A White Pass costs 10 Gold Crowns.', ['Sign and buy the White Pass', [pay(10), special('White Pass'), to(142)], 'gold>=10'], ['Leave the office', 318]));
def(76, opt('2 Gold Crowns.', ['Take them', gold(2, 'Halvorc')]), opt('A Dagger.', ['Take the Dagger', weapon('Dagger')]), to(33));
def(77, ch('"He is a Helghast!"', ['Believe them: check his pack', 320], ['Fend them off', 28]));
def(78, ep(-1, 'the cold sea'), ch('A fishing boat in the distance.', ['Signal with your cloak', 278], ['Paddle for the shore', 337]));
def(79, note('The Sommerswerd: +8 Combat Skill when you fight with it (+10 with Weaponskill in a sword), it doubles the losses of undead foes, and it absorbs magic used against you.'), to(40));
def(80, ch('"Show me the Seal of Hammerdal."', ['Show him the Seal', 15, SEAL], ['Do not show it', 189]));
def(81, rn('Pick a number: the longboat', [0, 4, 260], [5, 9, 281]));
def(82, ch('A shop with an open door.', ['Enter the shop', 55], ['Go on escaping', 347]));
def(83, ch('A junction at the end of Barnacle Street.', ['Left into Cooper Way', 227], ['Right into Unicorn Street', 297]));
def(84, ch('An old man at a lectern.', ['Ask him the way to the consulate', 211], ['Find your own way', 191]));
def(85, fight(foe('Viveka', 24, 27), {win:124}));
def(86, weapon('Mace'), gold(3, 'the hammock'), ch('Stonepost Square.', ['East along Barnacle Street', 215], ['South along Eastbank Wharf', 303], ['North along Booty Walk', 129]));
def(87, end('dead', 'The King\'s bodyguard cut you down.'));
def(88, ch('Moonlight behind the tavern.', ['Use Camouflage', 179, CAM], ['Take a horse and escape', 150], ['Hide in the wheelwright\'s shop', 71]));
def(89, ch('The driver turns on you.', ['Pay him for the ride', 233], ['Attack him', 212]));
def(90, fight([foe('Villager 1', 10, 16), foe('Szall 1', 6, 9), foe('Villager 2', 11, 14), foe('Szall 2', 5, 8), foe('Villager 3', 11, 17)], {win:274, evade:{after:0, to:132, label:'Jump through a window'}, note:'One at a time. You may evade at any time.'}));
def(91, ...pickN('The merchant\'s cargo', 2, [['Quarterstaff', weapon('Quarterstaff')], ['Blanket', item('Blanket')], ['Food for 2 Meals', meals(2)], ['Backpack', {t:'getPack'}], ['Dagger', weapon('Dagger')], ['30 Feet of Rope', item('Rope')]]), to(245));
def(92, to(183));
def(93, ch('How many Gold Crowns do you give the beggars?', ['1', [pay(1), to(137)], 'gold>=1'], ['2', [pay(2), to(137)], 'gold>=2'], ['5', [pay(5), to(137)], 'gold>=5'], ['10', [pay(10), to(137)], 'gold>=10']));
def(94, to(240));
def(95, ch('A strangely carved spear in his chest.', ['Try to save his life', 239, HEAL + '|has:Healing Potion|has:Healing Potion (3)|' + LAUM], ['Attack the Szalls', 28]));
def(96, to(112));
def(97, to(152));
def(98, ch('The watchtower.', ['Press on towards Port Bax', 244], ['Investigate the watchtower', 115]));
def(99, rn('Pick a number: the pirate warship', [0, 4, 326], [5, 9, 163]));
def(100, ch('"Abandon ship!"', ['Jump onto the death-hulk flagship', 30], ['Dive into the sea', 267]));
def(101, to(222));
def(102, ch('The tunnel splits in two.', ['Use Tracking', 325, TRACK], ['Take the left tunnel', 64], ['Take the right tunnel', 164]));
def(103, item('Laumspur'), note('A Meal of Laumspur: eat it as a Meal or at any time to restore 3 Endurance.'), to(249));
def(104, ch('The fishermen flee out of the back door.', ['Chase them', 231], ['Let them go', 177]));
def(105, rn('Pick a number: will the rope hold?', [0, 4, 286], [5, 9, 120]));
def(106, ep(-2, 'the searing pain in your head'), fight(foe('Helghast', 22, 30, {mbImmune:true}), {only:'Magic Spear', mindforce:2, win:[special('Magic Spear'), to(320)], note:'Only the Magic Spear can harm it. Its Mindforce costs 2 Endurance a round unless you have Mindshield. Immune to Mindblast. You cannot evade.'}));
def(107, ch('The trader\'s captain is near death.', ['Use Healing', 74, HEAL], ['Go on', 294, '!' + HEAL]));
def(108, ep(-2, 'the coach'), ch('"No accident … I saw —"', ['Use Sixth Sense', 343, SIX], ['Go on', 168, '!' + SIX]));
def(109, to(120));
def(110, fight(foe('Watchtower Guard', 15, 22), {win:331, evade:{after:0, to:65, label:'Run for it'}, note:'You may evade at any time.'}));
def(111, to(265));
def(112, to(230));
def(113, ch('Vonotar the Traitor.', ['Climb the tower and attack Vonotar', 73], ['Jump overboard', 267]));
def(114, rn('Pick a number: your sleep under the tree', [0, 3, 206], [4, 7, 63], [8, 9, 8]));
def(115, ch('"State your purpose!"', ['Tell him the truth', 80], ['Lie to him', 324], ['Attack the knight', 162]));
def(116, rnEach('Pick a number: your winnings (+5)', n => [gold(n + 5, 'the cup-and-marble game')]), iff('gold>=1', [pay(1)]), to(314));
def(117, ch('The coach to Ragadorn.', ['Pay 3 Gold Crowns to ride inside', [pay(3), to(37)], 'gold>=3'], ['Pay 1 Gold Crown to ride on the roof', [pay(1), to(148)], 'gold>=1'], ['You cannot pay: go on foot', 292]));
def(118, ch('A furry creature scampers off.', ['Use Animal Kinship', 279, AK], ['Follow it', 23], ['Ignore it and go on', 340]));
def(119, to(240));
def(120, to(225));
def(121, to(186));
def(122, iff(SIX, [to(96)], [rn('Pick a number: Westgate Lane', [0, 4, 46], [5, 9, 112])]));
def(123, to(40));
def(124, opt('42 Gold Crowns.', ['Take them', gold(42, 'Viveka')]), opt('A Short Sword.', ['Take the Short Sword', weapon('Short Sword')]), opt('A Dagger.', ['Take the Dagger', weapon('Dagger')]), to(33));
def(125, to(300));
def(126, end('dead', 'Vonotar\'s agents strangle you in the cell.'));
def(127, meal(), ch('Leaving the inn.', ['Ask the innkeeper the way to Durenor', 217], ['Leave without speaking to him', 143]));
def(128, fight(und('Zombie Crew', 13, 19), {win:237, note:'Fight them as one enemy. Undead: the Sommerswerd doubles their losses.'}));
def(129, to(4));
def(130, to(314));
def(131, fight([foe('Street Thief Leader', 15, 23), foe('Street Thief 1', 13, 21), foe('Street Thief 2', 13, 20)], {unarmed:true, win:301, evade:{after:0, to:121, label:'Evade them'}, note:'Bare-handed: −4 Combat Skill. One at a time.'}));
def(132, opt('The Szall\'s Spear.', ['Keep the Spear', weapon('Spear')]), ch('The Szall on the ground.', ['Stab the Szall with its own spear', 317], ['Mount his horse and escape', 150]));
def(133, to(268));
def(134, ch('A Helghast tears at your tunic.', ['Use your Magic Spear', 38, SPEAR], ['You have none', 304, '!' + SPEAR]));
def(135, to(244));
def(136, ch('The fare to Port Bax is 20 Gold Crowns.', ['Buy a ticket', [pay(20), to(10)], 'gold>=20'], ['You cannot pay', 238]));
def(137, ch('Black Knight Street and Anchor Street.', ['South along Black Knight Street', 259], ['East along Anchor Street', 20]));
def(138, ch('The watchtower at the forest edge.', ['Go on towards the watchtower', 232], ['Detour and enter the forest further south', 244]));
def(139, meals(2), ch('A coast road east and west.', ['Head east', 27], ['Head west', 114]));
def(140, to(265));
def(141, ep(-2, 'the shipwreck'), ch('A fishing boat in the distance.', ['Signal with your cloak', 278], ['Paddle for the shore', 337]));
def(142, to(246));
def(143, ch('Jinelda Koop, Alchemist.', ['Enter the shop', 289], ['Go on your way', 186]));
def(144, meals(2), fn('allGold'), to(349));
def(145, drop('Laumspur'), ep(-5, 'the poison'), to(200));
def(146, fight(foe('Giaks', 15, 15), {win:345, note:'Fight them as one enemy.'}));
def(147, to(47));
def(148, meal({noHunt:true}), ch('Ragadorn\'s west gate.', ['North along Westgate Lane', 122], ['South along West Bank Walk', 323], ['East into Axe Lane', 257]));
def(149, ch('A loyal Durenese guard.', ['Show him the Seal of Hammerdal', 223, SEAL], ['Pretend to be a merchant', 250]));
def(150, meal(), ch('A fork in the road with no signpost.', ['Take the left fork', 261], ['Take the right fork', 334]));
def(151, rn('Pick a number: does your bluff work?', [0, 4, 262], [5, 9, 110]));
def(152, rn('Pick a number: the voyage of the fleet', [0, 3, 216], [4, 6, 49], [7, 9, 193]));
def(153, ch('A cheat at the card game.', ['Challenge him', 241], ['Ignore it', 130]));
def(154, ep(-2, 'the poor evening meal'), ch('A game of Portholes.', ['Try your luck', 308], ['Decline and go to your cabin', 197]));
def(155, to(265));
def(156, to(213));
def(157, fight(foe('Watchtower Guard', 15, 22), {win:331, evade:{after:0, to:65, label:'Run for it'}, note:'You may evade at any time.'}));
def(158, fight(foe('Priest', 16, 23), {win:220}));
def(159, end('dead', 'You never wake from your fall.'));
def(160, ch('"Can you prove your identity?"', ['Show your Healing', 16, HEAL], ['Show your Mindblast', 133, MB], ['Show your Weaponskill', 255, [WS, 'armed']], ['Show your Animal Kinship', 203, AK], ['Show your Mind Over Matter', 48, MOM], ['Show nothing', 348]));
def(161, to(186));
def(162, fight(foe('Knight of the White Mountain', 20, 27), {win:302, evade:{after:0, to:244, label:'Run into the trees'}, note:'You may evade at any time.'}));
def(163, to(240));
def(164, ch('Steps up to a torch platform.', ['Use Sixth Sense', 172, SIX], ['Climb up and investigate', 52], ['Ignore them and go on', 256]));
def(165, drop('Seal of Hammerdal'), to(186));
def(166, ch('Flame shoots from a tower on the death-hulk.', ['Investigate the tower', 328], ['Jump overboard', 267]));
def(167, to(197));
def(168, ch('A room for the night costs 1 Gold Crown.', ['Pay for a room', [pay(1), to(314)], 'gold>=1'], ['You cannot pay', 25, 'gold<1']));
def(169, rn('Pick a number: the journey to Port Bax', [0, 3, 39], [4, 6, 249], [7, 9, 339]));
def(170, to(327));
def(171, ch('A coast road east and west.', ['Head east', 27], ['Head west', 114]));
def(172, ch('Evil hides on the platform.', ['Climb up and confront it', 52], ['Sprint past', 256], ['Run back and take the left tunnel', 64]));
def(173, ch('A boy steals a merchant\'s pouch.', ['Make him hand it back', 91], ['Follow him and steal it from him', 6], ['Ignore it and look at the goods', 283]));
def(174, to(162));
def(175, rn('Pick a number: after the fog', [0, 4, 53], [5, 9, 209]));
def(176, ch('Cloaked riders ahead.', ['Use Sixth Sense', 322, SIX], ['Follow Rhygar into the attack', 45], ['Do not attack the riders', 277]));
def(177, ch('The arm-wrestling contest.', ['Enter the contest', 276], ['Talk to the innkeeper', 342]));
def(178, to(200));
def(179, ch('Camouflage: hide in the hay-cart.', ['Hide in the hay-wain', 82], ['Take a horse and leave', 150], ['Enter the wheelwright\'s shop', 71]));
def(180, to(337));
def(181, opt('The weaponsmith: a Sword for 4 Gold Crowns.', ['Buy the Sword', [pay(4), weapon('Sword')], 'gold>=4']), opt('A Dagger for 2.', ['Buy the Dagger', [pay(2), weapon('Dagger')], 'gold>=2']), opt('A Short Sword for 3.', ['Buy the Short Sword', [pay(3), weapon('Short Sword')], 'gold>=3']),
  opt('A Warhammer for 6.', ['Buy the Warhammer', [pay(6), weapon('Warhammer')], 'gold>=6']), opt('A Spear for 5.', ['Buy the Spear', [pay(5), weapon('Spear')], 'gold>=5']), opt('A Mace for 4.', ['Buy the Mace', [pay(4), weapon('Mace')], 'gold>=4']),
  opt('A Fur Blanket for 3.', ['Buy the Fur Blanket', [pay(3), item('Fur Blanket')], 'gold>=3']), iff('!pack', [opt('A Backpack for 1.', ['Buy the Backpack', [pay(1), {t:'getPack'}], 'gold>=1'])]), to(186));
def(182, to(177));
def(183, rn('Pick a number: the fall through the trees', [0, 8, 311], [9, 9, 159]));
def(184, to(240));
def(185, fight([foe('Drakkar 1', 17, 25), foe('Drakkar 2', 16, 26)], {win:120, evade:{after:0, to:286, label:'Dive into the sea'}, note:'One at a time. You may evade at any stage.'}));
def(186, ch('The Ragadorn coach station.', ['Ask to buy a ticket to Port Bax', 136], ['You have no money', 238]));
def(187, opt('2 Spears.', ['Take a Spear', weapon('Spear')]), opt('2 Swords.', ['Take a Sword', weapon('Sword')]), opt('6 Gold Crowns.', ['Take them', gold(6, 'the soldiers')]), to(265));
def(188, to(312));
def(189, ep(-2, 'the knight\'s sword'), ch('The knight searches for his broadsword.', ['Fight him', 162], ['Abandon your horse and run for the trees', 244]));
def(190, end('dead', 'A poisoned needle in the lock.'));
def(191, ch('The port watchtower and the Red Gate.', ['Enter the port watchtower', 318], ['Approach the red gate', 246]));
def(192, to(32));
def(193, to(100));
def(194, fn('robbed194'), ch('On the jetty, robbed of everything.', ['East along Barnacle Street', 215], ['South along Eastbank Wharf', 303], ['North along Booty Walk', 129], ['West to the jetty to search for the fishing boat', 86]));
def(195, ch('The Szall wants a Gold Crown from each passenger.', ['Pay the toll', [pay(1), to(249)], 'gold>=1'], ['You have no money', 50, 'gold<1']));
def(196, drop('Seal of Hammerdal'), special('Sommerswerd'), ch('The tingling of the Sommerswerd.', ['Use Sixth Sense', 79, SIX], ['Go on', 123, '!' + SIX]));
def(197, rn('Pick a number: the falling pole', [1, 4, 78], [5, 9, 141], [0, 0, 247]));
def(198, ep(-1, 'your fall from the horse'), to(138));
def(199, to(143));
def(200, ch('Which of your fellow travellers is the assassin?', ['Attack Dorier, the Knight of the White Mountain', 7], ['Attack Halvorc the merchant', 60], ['Attack Viveka the adventuress', 85], ['Attack Parsion the priest', 158], ['Attack Ganon, the Knight of the White Mountain', 270]));
def(201, rn('Pick a number: the snake strikes', [0, 4, 285], [5, 9, 70]));
def(202, to(31));
def(203, to(268));
def(204, ch('A renegade of the Magicians\' Guild.', ['Climb the tower and attack him', 73], ['Jump overboard', 267]));
def(205, to(213));
def(206, to(312));
def(207, to(47));
def(208, to(134));
def(209, to(197));
def(210, rn('Pick a number: your fight against the poison', [0, 4, 275], [5, 9, 330]));
def(211, to(191));
def(212, end('dead', 'The coach driver runs you through.'));
def(213, end('dead', 'An agent of the Darklords kills you in your sleep.'));
def(214, end('dead', 'The Silent Brotherhood takes you.'));
def(215, ch('A ramshackle tavern.', ['Enter the tavern', 4], ['Go on along Barnacle Street', 83]));
def(216, to(100));
def(217, ch('"For a Gold Crown I\'ll tell you how."', ['Pay him a Gold Crown', [pay(1), to(199)], 'gold>=1'], ['Leave the inn', 143]));
def(218, ch('Twenty zombies surround you.', ['Fight them', 43], ['Swing on a rope to a Durenese warship', 105]));
def(219, ep(-3, 'the venom'), to(312));
def(220, gold(23, 'the priest\'s purse'), to(33));
def(221, to(88));
def(222, ch('"Ship off the port bow!"', ['Follow the captain', 175], ['Search his cabin', 315]));
def(223, to(265));
def(224, ch('A swarm of Zlanbeast.', ['Stay on deck and ready your weapon', 146], ['Return to your cabin', 34]));
def(225, to(350));
def(226, ch('The innkeeper talks of Lachlan.', ['Pay 2 Gold Crowns for a room', [pay(2), to(56)], 'gold>=2'], ['Try the arm-wrestling', 276]));
def(227, to(4));
def(228, meals(2), ch('A coast road east and west.', ['Head east', 27], ['Head west', 114]));
def(229, ch('Evil lurks in the wagon.', ['Enter the wagon', 134], ['Dash past it', 208], ['Go back and take the right tunnel', 164]));
def(230, ch('Beggar Lane.', ['Give gold to the beggars', 93, 'gold>=1'], ['Push past them', 137]));
def(231, opt('5 Gold Crowns.', ['Take them', gold(5, 'the fisherman')]), opt('A Dagger.', ['Take the Dagger', weapon('Dagger')]), special('Seal of Hammerdal'),
  ch('By the crypt.', ['Use Tracking', 182, TRACK], ['Return to the tavern', 177], ['Study the tomb', 24], ['West along Tomb Street', 253], ['East along Watchtower Street', 319]));
def(232, ch('A Durenese man-at-arms.', ['Use Sixth Sense', 149, SIX], ['Say you are a merchant', 250], ['Offer him a bribe', 68, 'gold>=1'], ['Show him the Seal of Hammerdal', 223, SEAL]));
def(233, ch('The coach to Ragadorn.', ['Pay 3 Gold Crowns to ride inside', [pay(3), to(37)], 'gold>=3'], ['Pay 1 Gold Crown to ride on the roof', [pay(1), to(148)], 'gold>=1'], ['You cannot pay: walk', 292]));
def(234, end('dead', 'The Helghast breaks your neck.'));
def(235, opt('A Short Sword on a hook.', ['Take the Short Sword', weapon('Short Sword')]), ch('The mob is on the stairs.', ['Jump through the window', 132], ['Stand and fight', 90]));
def(236, to(222));
def(237, fight(und('Helghast', 23, 30), {win:309, note:'Undead: the Sommerswerd doubles its losses. Immune to Mindblast.'}));
def(238, fn('cartwheel'));
def(239, ch('The Szalls drag at your cloak.', ['Use Camouflage', 77, CAM], ['Attack the Szalls', 28, '!' + CAM]));
def(240, iff(HEAL, [fn('fullHeal')]), ch('Smoke from the hold.', ['Enter the hold', 29], ['Shout "Fire!"', 236], ['Warn the captain', 101]));
def(241, fight(foe('Trickster', 17, 25), {win:21}));
def(242, to(152));
def(243, to(240));
def(244, ch('A bridge over the Rymerift, guarded.', ['Use Tracking', 147, TRACK], ['Cross the bridge', 47], ['Avoid the bridge and go on along the path', 207]));
def(245, ch('Oxyoke Way.', ['Investigate the weaponsmithy', 266], ['Walk on east', 310]));
def(246, ch('"Your pass?"', ['Show your White Pass', 170, 'has:White Pass'], ['Show your Red Pass', 202, 'has:Red Pass'], ['You have no pass', 327]));
def(247, end('dead', 'The falling mast crushes you.'));
def(248, end('dead', 'The zombie captain stabs you.'));
def(249, to(39));
def(250, ch('"We have no need of your goods."', ['Detour and enter the forest further south', 244], ['Bribe the guard', 68, 'gold>=1'], ['Show the Seal of Hammerdal', 223, SEAL]));
def(251, to(194));
def(252, to(191));
def(253, ch('Stonepost Square ahead.', ['Go on south', 303], ['Along Barnacle Street back to the tavern', 177]));
def(254, ch('The cloaked strangers draw black swords.', ['Use Sixth Sense', 344, SIX], ['Draw your weapon and fight', 69], ['Run into the woods', 183]));
def(255, to(268));
def(256, to(134));
def(257, ch('Axe Lane bends north.', ['North into Black Knight Street', 335], ['East into Sage Street', 181]));
def(258, ep(-1, 'the stench'), ch('A way out of the hold.', ['Use Sixth Sense', 272, SIX], ['Climb through the shattered deck', 17], ['Leave through the far door', 5]));
def(259, to(161));
def(260, opt('A fine Sword.', ['Accept the Sword', weapon('Sword')]), to(240));
def(261, ch('Cries for help off to your right.', ['Help them', 95], ['Ride on', 198]));
def(262, opt('A Sword.', ['Take the Sword', weapon('Sword')]), opt('A Mace.', ['Take the Mace', weapon('Mace')]), opt('A Quarterstaff.', ['Take the Quarterstaff', weapon('Quarterstaff')]), opt('Food for 1 Meal.', ['Take it', meals(1)]), opt('6 Gold Crowns.', ['Take them', gold(6, 'the guardroom')]), opt('A Potion of Orange Liquid.', ['Take it', item('Orange Potion')]), to(65));
def(263, special('Red Pass'), to(246));
def(264, to(312));
def(265, ch('The City Hall.', ['Use Tracking', 252, TRACK], ['Enter the city hall', 84], ['Go on towards the harbour', 191]));
def(266, fn('shop', {items:[['Sword', 4], ['Dagger', 2], ['Broadsword', 7], ['Short Sword', 3], ['Warhammer', 6], ['Spear', 5], ['Mace', 4], ['Axe', 3], ['Quarterstaff', 3]], sell:1, out:'32', q:'The weaponsmith\'s board'}));
def(267, ch('A death-hulk grapples a Durenese ship.', ['Draw the Sommerswerd and charge', 128], ['Jump onto the long death-hulk', 309]));
def(268, fight(foe('Harbour Thugs', 16, 25), {win:333, evade:{after:2, to:125, label:'Run through a side door'}, note:'Fight them as one enemy. You may evade after two rounds.'}));
def(269, to(349));
def(270, fight(foe('Ganon + Dorier', 28, 30, {mbImmune:true}), {firstCS:2, firstWhy:'Surprise (first round)', win:33, note:'Fight them as one enemy. Immune to Mindblast.'}));
def(271, ch('"Halt and give the password!"', ['Use Camouflage', 151, CAM], ['Attack him', 157], ['Run from the tower', 65]));
def(272, to(5));
def(273, to(160));
def(274, opt('A Sword.', ['Take the Sword', weapon('Sword')]), opt('6 Gold Crowns.', ['Take them', gold(6, 'the villagers')]), opt('A Mace.', ['Take the Mace', weapon('Mace')]), to(132));
def(275, end('dead', 'The poison kills you.'));
def(276, iff(MB, [ch('The arm-wrestling champion.', ['Use Mindblast', 14], ['Wrestle him fairly', [fn('wrestle')]])], [fn('wrestle')]));
def(277, ch('An ambush by Helghast.', ['Abandon your horse and dive for cover', 311], ['Aid Rhygar\'s men', 59]));
def(278, rn('Pick a number: does the boat see you?', [0, 6, 41], [7, 9, 180]));
def(279, ch('A Noodnic.', ['Follow it', 23], ['Let it go and go on', 340]));
def(280, rn('Pick a number: the accident', [0, 4, 2], [5, 9, 108]));
def(281, to(240));
def(282, fight([foe('Bridge Guard 1', 16, 24), foe('Bridge Guard 2', 16, 22)], {win:187, note:'One at a time. You cannot evade.'}));
def(283, fn('shop', {items:[['Sword', 4], ['Dagger', 2], ['Broadsword', 6], ['Spear', 5], ['Fine Foods (1 Meal)', 2, 'meal'], ['Gold Ring', 8, 'item'], ['Fur Blanket', 3, 'item'], ['Backpack', 1, 'pack']], out:'245', q:'The trading post'}));
def(284, meal(), to(9));
def(285, to(312));
def(286, to(109));
def(287, to(175));
def(288, to(244));
def(289, iff(SEAL, [ch('She offers 40 Gold Crowns for the Seal.', ['Accept her offer', [gold(40, 'the alchemist'), to(165)]], ['Leave the shop', 186])], [to(186)]));
def(290, iff('f:hunt290', [], [ep(-3, 'going hungry (Hunting finds no food in the Wildlands)')]), to(200));
def(291, to(244));
def(292, end('dead', 'Cut down on the road to Ragadorn.'));
def(293, to(155));
def(294, to(240));
def(295, to(340));
def(296, fight([foe('Town Guard Sergeant', 13, 22), foe('Town Guard Corporal', 12, 20), foe('Town Guard 1', 11, 19), foe('Town Guard 2', 11, 19), foe('Town Guard 3', 10, 18), foe('Town Guard 4', 10, 17)], {win:221, evade:{after:0, to:88, label:'Run out of the back door'}, note:'One at a time. You may evade at any time.'}));
def(297, to(32));
def(298, fight([foe('Street Thief Leader', 15, 23), foe('Street Thief 1', 13, 21), foe('Street Thief 2', 13, 20)], {unarmed:true, win:301, evade:{after:0, to:121, label:'Evade them'}, note:'Open-handed: −4 Combat Skill. One at a time.'}));
def(299, ch('Rhygar will hold the tunnel entrance.', ['Give him your Magic Spear', [drop('Magic Spear'), to(118)], SPEAR], ['You have no Magic Spear', 118, '!' + SPEAR], ['Keep your Magic Spear', 102, SPEAR]));
def(300, {t:'rn', q:'Pick a number: the voyage', tbl:[[0, 1, A(224)], [2, 3, A(316)], [4, 5, A(81)], [6, 7, A(22)], [8, 9, A(99)]]});
def(301, opt('3 Gold Crowns.', ['Take them', gold(3, 'the thieves')]), opt('A Dagger (there are three).', ['Take a Dagger', weapon('Dagger')]), opt('A Short Sword.', ['Take the Short Sword', weapon('Short Sword')]), to(20));
def(302, opt('A Mace.', ['Take the Mace', weapon('Mace')]), opt('A Broadsword.', ['Take the Broadsword', weapon('Broadsword')]), opt('A Quarterstaff.', ['Take the Quarterstaff', weapon('Quarterstaff')]),
  opt('A Healing Potion (restores 3 Endurance).', ['Take it', item('Healing Potion (3)')]), opt('Food for 3 Meals.', ['Take the food', meals(3)]), opt('A Backpack.', ['Take the Backpack', {t:'getPack'}]), opt('12 Gold Crowns.', ['Take them', gold(12, 'the watchtower')]), to(244));
def(303, ch('The trading post.', ['Enter the trading post', 173], ['Go on south', 18]));
def(304, end('dead', 'The Helghast tears out your throat.'));
def(305, gold(5, 'the arm-wrestling'), to(32));
def(306, fight(foe('Border Guard', 16, 24), {foeTake:2, win:35, note:'You only want to knock him out: double his losses.'}));
def(307, ch('The guards look ready to attack.', ['Offer them a bribe', 57, 'gold>=1'], ['Show the Seal of Hammerdal', 140, SEAL], ['Draw your weapon and attack', 282]));
def(308, fn('portholes'));
def(309, to(26));
def(310, to(32));
def(311, to(299));
def(312, ch('A wagon on the coast road.', ['Climb down and flag it down', 117], ['Jump onto it as it passes', 89]));
def(313, ep(-4, 'the Helghast\'s burning fingers'), drop('Magic Spear'), to(349));
def(314, ch('Hot food, "with the compliments of one of your friends".', ['Use Hunting', 290, HUNT], ['Eat the hot food', 36], ['Do not eat it', [ep(-3, 'going hungry'), to(178)]]));
def(315, ch('A small box with a brass lock.', ['Use Mind Over Matter', 287, MOM], ['Prise open the lock', 190], ['Put it back and join the captain', 175]));
def(316, rn('Pick a number: the ship in distress', [0, 4, 107], [5, 9, 94]));
def(317, end('dead', 'Two crossbow bolts in your back.'));
def(318, ch('The port watchtower hall.', ['The door marked "White Passes"', 75], ['The door marked "Red Passes"', 62], ['Go to the guards at the end of the street', 246]));
def(319, ch('A stone watchtower.', ['Enter the watchtower', 271], ['Return to the tavern', 177]));
def(320, to(138));
def(321, iff('!meal', [ep(-2, 'the poor meal')]), ch('The captain suggests a game of Samor.', ['Accept the wager', 12, 'gold>=10'], ['Decline and go to your cabin', 197]));
def(322, to(277));
def(323, ch('Three men follow you.', ['Stop and confront them', 131], ['Keep walking', 298], ['Run for the river', 121]));
def(324, ch('What will you say?', ['That you are lost and need shelter', 135], ['That you are a peasant looking for work', 174], ['Ask the way to Port Bax', 288]));
def(325, ch('Fresh footprints lead into both tunnels.', ['Enter the left tunnel', 64], ['Enter the right tunnel', 164]));
def(326, fight(foe('Drakkar', 15, 25), {win:184}));
def(327, ch('A boy offers papers that will get you a Red Pass.', ['Buy the papers for 6 Gold Crowns (or all you have)', [fn('docs327')]], ['Refuse them', []]), ch('Back towards the port watchtower.', ['Enter the port watchtower', 318], ['Walk back to the city hall', 84]));
def(328, ch('A hunchback with a black staff on the tower.', ['You were once given a Crystal Star Pendant', 113, 'f:pendant'], ['Use Tracking', 204, ['!f:pendant', TRACK]], ['Climb the tower and attack him', 73, '!f:pendant'], ['Jump overboard', 267, '!f:pendant']));
def(329, gold(10, 'the game of Samor'), to(197));
def(330, ep(-5, 'the poison'), to(200));
def(331, opt('A Sword.', ['Take the Sword', weapon('Sword')]), opt('A Dagger.', ['Take the Dagger', weapon('Dagger')]), opt('3 Gold Crowns.', ['Take them', gold(3, 'the guard')]), to(65));
def(332, fight(foe('Helghast', 21, 30, {mbImmune:true}), {only:'Magic Spear', mindforce:2, win:92, evade:{after:0, to:183, label:'Dive into the forest'}, note:'Only the Magic Spear can harm it. Its Mindforce costs 2 Endurance a round unless you have Mindshield. Immune to Mindblast.'}));
def(333, ch('The real Ronan has been murdered.', ['Take a small boat out to the Green Sceptre', 300], ['Hunt down the impostor', 67]));
def(334, ch('A watchtower at the edge of the forest.', ['Use Tracking', 98, TRACK], ['Investigate the tower', 115], ['Search for a forest track', 291]));
def(335, ch('A small shop.', ['Ask in the shop how to reach Durenor', 161], ['Go on', 61]));
def(336, ch('Vonotar escapes in a small boat.', ['Dive in and swim after him', 109], ['Fight your way back to a Durenese warship', 185]));
def(337, fn('wreck337'), ch('Twisted trees with purple fruit.', ['Use Hunting', 139, HUNT], ['Eat the fruit', 228], ['Do not eat it', [ep(-3, 'hunger'), to(171)]]));
def(338, ep(-2, 'the fall to the highway'), ch('The Helghast dies on the spear.', ['Remove the spear', 269], ['Leave it and run', [drop('Magic Spear'), to(349)]]));
def(339, ch('"Exit taxes": a Gold Crown from each passenger.', ['Pay the tax', [pay(1), to(249)], 'gold>=1'], ['You have no money', 50, 'gold<1']));
def(340, ch('The highway splits in two.', ['Enter the left tunnel', 64], ['Enter the right tunnel', 164]));
def(341, to(240));
def(342, ch('"Ale is one Crown, a bed two."', ['Buy some ale', 72, 'gold>=1'], ['Pay 2 Gold Crowns for a bed', [pay(2), to(56)], 'gold>=2'], ['Ask about Ragadorn', 226]));
def(343, to(168));
def(344, to(183));
def(345, fight(foe('Drakkar', 16, 24), {win:243}));
def(346, iff('meal', [meal({noHunt:true})], [iff('gold>=1', [pay(1), note('You pay a Gold Crown for your Meal.')], [ep(-3, 'going hungry')])]), ch('A room costs 1 Gold Crown for coach passengers.', ['Pay for the room', [pay(1), to(280)], 'gold>=1'], ['You have no money', 205, 'gold<1']));
def(347, ep(-1, 'the axe'), to(150));
def(348, fight(foe('Harbour Thugs', 16, 25), {win:333, evade:{after:2, to:125, label:'Use the side door'}, note:'Fight them as one enemy. You may evade after two rounds.'}));
def(349, ch('Durenese soldiers advance.', ['Attack them', 87], ['Raise your hands and walk towards them', 284]));
def(350, end('win', 'Holmgard is saved. The Caverns of Kalte await.'));
const ARMOURY = {pick:2, title:'The Royal Armoury', hint:'Take any two. If you carry weapons from Book 1, you may hand one or both in to take others.', items:[
  ['Sword', 'weapon'], ['Short Sword', 'weapon'], ['Two Meals', 'meals', 2], ['Chainmail Waistcoat', 'special', 4, '+4 Endurance'], ['Mace', 'weapon'], ['Healing Potion', 'pack', 0, 'restores 4 Endurance'], ['Quarterstaff', 'weapon'], ['Spear', 'weapon'], ['Shield', 'special', {cs:2}, '+2 Combat Skill in combat'], ['Broadsword', 'weapon']]};
const SWORDS = ['Sword', 'Short Sword', 'Broadsword'];
const shopStep = (st, extra) => fn('shop', Object.assign({items:st.items, sell:st.sell, out:st.out, q:st.q}, extra || {}));
const fnx = {
  fullHeal(c, s, h){ if(+c.end < +c.endI){ h.chg(c, 'end', +c.endI - +c.end, {why:'a full recovery'}); } return []; },
  allGold(c, s, h){ if(+c.gold > 0){ h.say(c, `All your gold is gone (${c.gold} Gold Crowns).`); c.gold = 0; } return []; },
  /* 194: the fishermen take everything (Project Aon), or only your Weapons and the Seal (Mongoose edition) */
  robbed194(c, s, h){ const r = (h.F(c).rul || {}).r194 || 'a'; if(r === 'b'){ const w = (c.wpns || []).length; c.wpns = []; c.special = (c.special || []).filter(x => x !== 'Seal of Hammerdal'); h.say(c, `The fishermen took your ${w ? 'Weapons and ' : ''}the Seal of Hammerdal.`); return []; }
    c.gold = 0; c.wpns = []; c.special = []; c.inv = []; c.meals = 0; h.F(c).noPack = 1; h.say(c, 'The fishermen took your gold, your Backpack, your Weapons and all your Special Items.'); return []; },
  /* 337: the storm took your Weapons and Backpack Items; your gold, Backpack and Special Items are saved */
  wreck337(c, s, h){ c.wpns = []; c.inv = []; c.meals = 0; h.say(c, 'Your Weapons and Backpack Items are lost in the storm.'); return []; },
  docs327(c, s, h){ const p = Math.min(6, +c.gold || 0); c.gold = (+c.gold || 0) - p; h.F(c).docs = 1; h.say(c, `You buy the papers for ${p} Gold Crown${p === 1 ? '' : 's'}.`); return []; },
  wrestle(c, s, h){ return [fight(foe('Sailor', 18, 25), {contest:true, unarmed:true, noUnarmedPenalty:true, win:305, lose:192, note:'An arm-wrestling contest: the first to 0 Endurance loses the match. Your Endurance comes back to what it was afterwards.'})]; },
  /* a shop: buy what you can afford, sell weapons for a Crown less than the board price, then go on */
  shop(c, st, h){ const W = c.wpns || [], o = [];
    for(const [n, p, kind] of st.items){ const k = kind || 'weapon'; if(+c.gold < p) continue; if(k === 'weapon' && W.length >= 2) continue; if(k === 'pack' && !h.F(c).noPack) continue;
      const got = k === 'weapon' ? weapon(n) : k === 'meal' ? meals(1) : k === 'pack' ? {t:'getPack'} : item(n);
      o.push([`Buy ${k === 'meal' ? 'a Meal of Fine Foods' : 'a ' + n} for ${p} Gold Crown${p === 1 ? '' : 's'}`, [pay(p), got, shopStep(st)]]); }
    if(st.sell) for(const w of W){ const e = st.items.find(x => x[0].toLowerCase() === w.toLowerCase() && (x[2] || 'weapon') === 'weapon'); if(e && e[1] > 1) o.push([`Sell your ${w} for ${e[1] - 1} Gold Crowns`, [drop(w), gold(e[1] - 1, 'the weaponsmith'), shopStep(st)]]); }
    o.push(['That is all', [to(st.out)]]);
    return [ch(st.q || 'What will you buy?', ...o)]; },
  /* 238: Cartwheel — bet on a number; 8 to 1 if it comes up, 5 to 1 for a neighbour (0 is next to 9); you can win 40 Crowns at most */
  cartwheel(c, st, h){ const F = h.F(c); if(F.cwWon == null){ F.cwWon = 0; F.cwTok = 1; }
    const room = 40 - F.cwWon, stakes = [1, 2, 3, 5, 10].filter(n => n <= +c.gold);
    if(room <= 0) return [note('You have won the most this table allows.'), to(186)];
    if(+c.gold <= 0 && !F.cwTok) return [to(169)];
    const o = stakes.map(n => [`Stake ${n} Gold Crown${n === 1 ? '' : 's'}`, [fn('cwBet', {stake:n})]]);
    if(F.cwTok) o.unshift(['Stake your silver token (worth 1 Crown here)', [fn('cwBet', {stake:1, tok:1})]]);
    o.push(['Collect your winnings and leave', [to(186)]]);
    return [ch(`The Cartwheel table. You have won ${F.cwWon} so far (40 at most).`, ...o)]; },
  cwBet(c, st, h){ return [ch('Which number do you bet on?', ...[0,1,2,3,4,5,6,7,8,9].map(n => [String(n), [{t:'rn', q:`The silver ball (you bet ${st.stake} on ${n})`, tbl:[0,1,2,3,4,5,6,7,8,9].map(m => [m, m, [fn('cwRes', {stake:st.stake, tok:st.tok, bet:n, got:m})]])}]]))]; },
  cwRes(c, st, h){ const F = h.F(c), d = Math.abs(st.got - st.bet), near = d === 1 || d === 9; let win = st.got === st.bet ? 8 * st.stake : near ? 5 * st.stake : 0;
    if(st.tok) F.cwTok = 0; else if(!win) c.gold = Math.max(0, +c.gold - st.stake);
    if(win){ win = Math.min(win, 40 - F.cwWon); F.cwWon += win; c.gold = Math.min(50, +c.gold + win); h.say(c, `The ball stops on ${st.got}: you win ${win} Gold Crowns.`); }
    else h.say(c, `The ball stops on ${st.got}: you lose your stake.`);
    return [fn('cartwheel')]; },
  /* 308: Portholes — 3 Crowns a throw; two picks each; beat both other players to win 6 */
  portholes(c, st, h){ if(+c.gold < 3) return [note(+c.gold > 0 ? 'You cannot cover the stake of 3 Gold Crowns.' : 'You have lost all your Gold Crowns.'), to(197)];
    return [ch('Portholes: 3 Gold Crowns a throw.', ['Throw: pick the first player\'s numbers', [fn('phPick', {who:0})]], ['Leave the game and go to your cabin', [to(197)]])]; },
  phPick(c, st, h){ const F = h.F(c), a = h.rn(), b = h.rn(); F.ph = F.ph || []; F.ph[st.who] = a + b; h.rec(['First player', 'Second player', 'You'][st.who] + ': two picks', [], 10, a + b, `${a} + ${b}`);
    h.say(c, `${['The first player', 'The second player', 'You'][st.who]} pick${st.who === 2 ? '' : 's'} ${a} and ${b}: ${a + b}.`);
    if(st.who < 2) return [ch('Portholes.', [st.who === 0 ? 'Pick the second player\'s numbers' : 'Pick your own numbers', [fn('phPick', {who:st.who + 1})]])];
    const [p1, p2, me] = F.ph; if(me > p1 && me > p2){ c.gold = Math.min(50, +c.gold + 6); h.say(c, `You beat them both and win 6 Gold Crowns (${c.gold}).`); } else { c.gold = Math.max(0, +c.gold - 3); h.say(c, `You do not beat them both and lose 3 Gold Crowns (${c.gold}).`); }
    F.ph = []; return [fn('portholes')]; }
};
const book0 = {id:'lw:2', sys:'lw', aon:'02fotw', title:'Fire on the Water', series:'Lone Wolf', start:'start', S, fn:fnx, discCount:5,
  kit:{wpns:[], special:['Seal of Hammerdal'], inv:[], meals:0, gold0:10}, armoury:ARMOURY,
  carry:{pack:'reset', note:'Your Combat Skill, Endurance, Kai Disciplines, Weapons and Special Items carry over (not Backpack Items or Meals). The King gives you the Seal of Hammerdal and Captain D\'Val a pouch of gold.'},
  rulings:[{k:'r290', q:'Section 290: you use Hunting instead of eating the food sent up. Do you still lose 3 Endurance for missing a Meal?', why:'Gorn Cove is in the Wildlands, where Hunting cannot find food; the footnote to 314 says this depends on how strictly you read the text.', a:'Yes: lose 3 Endurance (strict)', b:'No: Hunting covers it'},{k:'r194', q:'Section 194: what do the fishermen steal while you lie senseless?', why:'The Project Aon text says your gold, Backpack, Weapons and all Special Items; the Mongoose edition says only your Weapons and the Seal of Hammerdal.', a:'Everything (Project Aon text)', b:'Only your Weapons and the Seal (Mongoose edition)'}],
  startLine:'Holmgard is besieged. You set out for Durenor to fetch the Sommerswerd.',
  next:'lw3',
  /* the coach station, the gaming-house and the dice game on the Green Sceptre: the book lets you go round these for as long as you like */
  loops:['136','186','238','308'],
  test(c, t){ if(t === 'f:hunt290') return ((c.sf || {}).rul || {}).r290 === 'b'; },
  begin(c){ if((c.special || []).includes('Crystal Star Pendant')) (c.sf = c.sf || {}).pendant = 1; },
  extraWeapons(c){ return ['Sommerswerd', 'Magic Spear'].filter(w => (c.special || []).includes(w)); },
  wsAlias(c, w){ if(w === 'Sommerswerd' && SWORDS.includes(c.wsW)) return c.wsW; if(w === 'Magic Spear' && c.wsW === 'Spear') return 'Spear'; return null; },
  fightAdj(c, st, f, x, w){ const out = []; if(w === 'Sommerswerd') out.push(['Sommerswerd', 8]); if((c.special || []).includes('Shield') && w) out.push(['Shield', 2]); return out; },
  foeMul(c, st, x, w){ return x && x.undead && w === 'Sommerswerd' ? 2 : 1; },
  use:{'Healing Potion (3)':{label:'Drink the Healing Potion (+3 Endurance)', fight:false, ep:3}, 'Laumspur Potion':{label:'Drink the Laumspur potion (+5 Endurance)', fight:false, ep:5}},
  statusLines(c){ return (c.special || []).includes('Sommerswerd') ? [['Sommerswerd', '+8 Combat Skill when you fight with it; doubles undead foes\' losses']] : []; }
};
window.BOOKS.lw2 = book0;
})();
