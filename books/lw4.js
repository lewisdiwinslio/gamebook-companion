/* Joe Dever, The Chasm of Doom (Lone Wolf 4, 1985; the Project Aon edition). Sections 1 to 350.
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
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes:Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','after','winAtTo','loseAtTo','lose','winLate']) if(f[k]!=null) f[k] = A(f[k]); if(f.evade && f.evade.to!=null) f.evade.to = A(f.evade.to); return f; };
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const lose = (n, what, q) => ({t:'lose', n, what, q});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const take = (label, steps) => [label, A(steps)];
/* optional finds: take each or leave it */
const opt = (q, ...o) => ch(q, ...o.map(x => [x[0], A(x[1])]), ['Leave it', []]);
const SIX = 'disc:Sixth Sense', CAM = 'disc:Camouflage', HUNT = 'disc:Hunting', TRACK = 'disc:Tracking', HEAL = 'disc:Healing', WS = 'disc:Weaponskill', MSH = 'disc:Mindshield', MB = 'disc:Mindblast', AK = 'disc:Animal Kinship', MOM = 'disc:Mind Over Matter';
/* undead foes: the Sommerswerd doubles their losses */
const und = (n, cs, end, o) => foe(n, cs, end, Object.assign({undead:true, mbImmune:true}, o||{}));
/* a pick whose result sets an amount: f(n) gives the steps for each number 0-9 */
const rnEach = (q, f) => ({t:'rn', q, tbl:[0,1,2,3,4,5,6,7,8,9].map(n => [n, n, A(f(n))])});
const LAUM = 'has:Laumspur|has:Laumspur Potion';
/* choose n of a list of finds, one at a time */
const pickN = (q, n, items) => n <= 0 || !items.length ? [] : [ch(`${q} (${n} to choose)`, ...items.map((it, i) => [it[0], [...A(it[1]), ...pickN(q, n - 1, items.filter((_, j) => j !== i))]]), ['Take no more', []])];
const SOMM = 'has:Sommerswerd', ROPE = 'has:Rope'
/* the Kai ranks the book asks about: Aspirant has six Disciplines, Guardian seven, Warmarn eight */
const ASP = 'f:aspirant', GUARD = 'f:guardian', WARM = 'f:warmarn';
/* a pick that adds or takes away: rnm(q, mods, ...rows), mods [[n, condition], ...] */
const rnm = (q, mods, hint, ...rows) => ({t:'rn', q, disc:mods, addHint:hint, tbl:rows.map(r => [r[0], r[1], A(r[2])])});

def('start', note('You ride south from Holmgard at the head of a company of fifty Border Rangers.'), to(1));
const bw = (cs, end, o) => foe('Bandit Warrior', cs, end, o);
/* a meal in the Wildlands: Hunting finds no food there */
const wmeal = q => meal({noHunt:true, q});
/* 25 to 120: the Wildlands, where Hunting finds no food */
const tmeal = q => iff('f:wild', [wmeal(q)], [meal({q})]);
/* in the Maaken Mines Hunting finds no food */
const mmeal = q => meal({noHunt:true, q});
const torches = n => n <= 0 ? [] : [ch(`More Torches in the crate (${n} left). Each fills one place in your Backpack.`, ['Take a Torch', [item('Torch'), ...torches(n - 1)]], ['Take no more', []])];
def(1, ch('A hut beneath the overhanging rock, wood smoke rising.', ['Investigate the hut', 160], ['Ignore it and ride on along the Ruanon Pike', 273]));
def(2, pickN('On the dead bandits', 7, [['Sword', weapon('Sword')], ['Mace', weapon('Mace')], ['Dagger', weapon('Dagger')], ['Warhammer', weapon('Warhammer')], ['12 Gold Crowns', gold(12)], ['Backpack', [{t:'getPack'}]], ['Food for 2 Meals', meals(2)]]), to(200));
def(3, ep(-1, 'the mace blow to your legs'), to(62));
def(4, to(40));
def(5, to(186));
def(6, ch('The burnt-out wagon at the junction.', ['Investigate the wagon', 80], ['Ignore it and ride south', 175]));
def(7, to(154));
def(8, ch('Hissing from the dark tunnel ahead.', ['Enter the tunnel', 151], ['Return to the boat and go on along the river', 240]));
def(9, ch('The bridge is about to crash into the far wall.', ['Tighten your grip and brace yourself', 112], ['Leap clear into the shaft', 342]));
def(10, opt('An Onyx Medallion (a Special Item).', ['Keep the Onyx Medallion', special('Onyx Medallion')]), to(59));
def(11, rn('Pick a number: back at the junction', [0, 4, 97], [5, 9, 190]));
def(12, iff('!pack', [note('You have no Backpack: Captain D\'Val gives you one.'), {t:'getPack'}]),
  iff('r12one', [ch('Captain D\'Val offers you one of these.', ['Food for 3 Meals', meals(3)], ['Rope', item('Rope')], ['Potion of Laumspur (+4 Endurance after a fight)', item('Potion of Laumspur')], ['Sword', weapon('Sword')], ['Spear', weapon('Spear')])],
    pickN('Captain D\'Val offers you equipment', 5, [['Food for 3 Meals', meals(3)], ['Rope', item('Rope')], ['Potion of Laumspur (+4 Endurance after a fight)', item('Potion of Laumspur')], ['Sword', weapon('Sword')], ['Spear', weapon('Spear')]])), to(140));
def(13, rn('Pick a number: the road on', [0, 4, 171], [5, 9, 25]));
def(14, fight(bw(17, 28), {win:146, evade:{after:0, to:31}, note:'You may evade at any time by diving into the River Xane.'}));
def(15, ch('Fresh hoof prints on the track.', ['Use Tracking', 264, TRACK], ['Go on', 134, '!' + TRACK]));
def(16, ch('Into the forest behind the tavern.', ['Run straight into the forest', 123], ['Change direction once the trees hide you', 169]));
def(17, end('dead', 'The poisoned spears kill you.'));
def(18, to(150));
def(19, tmeal('Supper at the temple ruins'), to(233));
def(20, to(341));
def(21, ch('A dirt track leading east and west.', ['Use Tracking', 264, TRACK], ['Follow it east', 134], ['Follow it west', 191]));
def(22, fn('drop22'), note('You light a new Torch and cross safely.'), to(157));
def(23, ch('The door is locked.', ['Use your Brass Key', 282, 'has:Brass Key'], ['You have no Brass Key', 105, '!has:Brass Key']));
def(24, ch('An archer falls wounded beside you.', ['Use Healing to help him', 238, HEAL], ['Go on up to the roof', 223], ['Take his bow and man the arrow slit', 207]));
def(25, flag('wild'), note('You are in the Wildlands: Hunting cannot find food here.'), ch('The ruins of an old temple near the highway.', ['Camp for the night in the ruins', 290], ['Avoid the temple and go on', 141]));
def(26, fight(foe('Stoneworm', 15, 38, {mbImmune:true}), {win:321, note:'Immune to Mindblast.'}));
def(27, to(200));
def(28, to(348));
def(29, note('Your Torches will not light here.'), ch('In the dark vault.', ['Use your Firesphere', 168, 'has:Firesphere'], ['Go on in the dark', 246], ['Leave the vault and try the guarded crypt door', 183]));
def(30, to(176));
def(31, rn('Pick a number: the rapids', [0, 4, 272], [5, 9, 329]));
def(32, to(309));
def(33, ch('The edge of a forested valley at dusk.', ['Camp at the edge of the forest', 74], ['Send scouts into the valley', 139], ['Go without food and sleep and press on', 251]));
def(34, ch('Your attacker has fled into the ceiling.', ['Go along the corridor', 235], ['Leave the vault and try the guarded crypt door', 183]));
def(35, rnm('Pick a number: your rush at the guard', [[3, HUNT + '|' + GUARD]], '+3 with Hunting or the rank of Guardian or higher', [0, 7, 147], [8, 12, 231]));
def(36, fight(foe('Vassagonian Warhound', 17, 25), {win:155, winIn:3, winLate:277, note:'Win in three rounds or less to turn to 155.'}));
def(37, ch('The troupe invites you to camp with them.', ['Camp with the troubadours', 182], ['Press on to Ruanon', 247]));
def(38, ch('Only four men are left with you.', ['Ride full speed along the highway', 297], ['Leave the highway by the eastern track', 15]));
def(39, to(148));
def(40, ch('The gallery of ore wagons.', ['Use Tracking (Aspirant or higher)', 349, [TRACK, ASP]], ['Follow the wagon track into the west tunnel', 55], ['Climb to the balcony passage', 291]));
def(41, to(276));
def(42, end('dead', 'You drown in the river at the bottom of the shaft.'));
def(43, rnm('Pick a number: speed and accuracy', [[1, MOM + '|' + WS], [2, HUNT + '|' + SIX]], '+1 with Mind Over Matter or Weaponskill; +2 with Hunting or Sixth Sense', [0, 6, 262], [7, 99, 111]));
def(44, pickN('On the strangers', 2, [['12 Gold Crowns', gold(12)], ['Food for 2 Meals', meals(2)]]), ch('Wooden fish amulets on their necks.', ['Use Healing', 149, HEAL], ['Go on', 188, '!' + HEAL]));
def(45, to(307));
def(46, fight(foe('Tunnel Fiend', 20, 10), {win:281}));
def(47, fight(foe('Giant Meresquid', 16, 37), {win:32, winIn:5, winLate:340, note:'Win in five rounds or less to turn to 32.'}));
def(48, to(145));
def(49, to(204));
def(50, rn('Pick a number: your charge', [0, 6, 184], [7, 9, 267]));
def(51, ch('Large black birds above a ridge.', ['Use Animal Kinship', 227, AK], ['Investigate the ridge', 328], ['Ignore them and press on', 120]));
def(52, ep(-1, 'an arrow at your eye'), to(248));
def(53, fight(foe('Wounded Bandit', 13, 16), {win:109, note:'You cannot evade.'}));
def(54, ch('Pink fungi cover the tunnel floor.', ['Use Healing (Kai Warmarn)', 4, [HEAL, WARM]], ['Risk walking through the fungi', 65, 'notHW'], ['Eat some of the fungi', 201]));
def(55, ch('Footsteps and the crack of a whip ahead.', ['Dive into an empty ore wagon', 161], ['Hide in the shadows of the wall', 286]));
def(56, fight(foe('Wounded Guard', 12, 18), {win:69, winIn:3, winLate:203, note:'Win in three rounds or less to turn to 69.'}));
def(57, ch('The bandits are attacking.', ['You have Captain D\'Val\'s Sword', 327, 'has:Captain D\'Val\'s Sword'], ['You do not', 289, '!has:Captain D\'Val\'s Sword']));
def(58, ch('A large caravan, or a smaller coach with a handkerchief at its door.', ['Enter the large caravan', 222], ['Investigate the smaller coach', 110]));
def(59, rn('Pick a number: the Warhounds are loosed', [0, 4, 193], [5, 9, 260]));
def(60, to(199));
def(61, ch('Two men left in the boat.', ['Hack at the tentacle round the ranger\'s foot', 304], ['Help the unconscious ranger', 136], ['Grab the oars and row for the bank', 189]));
def(62, fight(bw(17, 24), {win:148, down3:1, note:'You are on the ground: −2 Combat Skill for the first three rounds. You cannot evade.'}));
def(63, rn('Pick a number: the reply from the tavern', [0, 4, 259], [5, 9, 95]));
def(64, ch('A spiral staircase in the north wall.', ['Go up', 170], ['Go down', 228]));
def(65, fight(foe('Tunnel Fiends', 20, 10), {win:298, note:'Fight them all as one enemy. You cannot evade.'}));
def(66, to(124));
def(67, ep(-1, 'thrown from your horse'), iff(SOMM, [to(292)], [rnm('Pick a number: the disc flies at your face', [[2, HUNT + '|' + MOM]], '+2 with Hunting or Mind Over Matter', [0, 4, 242], [5, 8, 263], [9, 11, 278])]));
def(68, ch('An upturned rowing boat and a pail of pitch.', ['Launch the boat', 180], ['Search the boathouse', 213]));
def(69, ch('Your pursuers are halfway across the bridge.', ['Pull the rope', 125], ['Ignore it and escape into the tunnel', 348]));
def(70, ch('Bandits come up the track towards you.', ['Show the Onyx Medallion', 305, 'has:Onyx Medallion'], ['Use Camouflage (Guardian or higher)', 49, [CAM, GUARD]], ['Dive into the crops and hide', 159, 'n70']));
def(71, to(348));
def(72, to(211));
def(73, ch('Barraka slashes with his scimitar.', ['Use your Flask of Holy Water', 283, 'has:Flask of Holy Water'], ['You have none', 325, '!has:Flask of Holy Water']));
def(74, ep(1, 'a night\'s sleep'), ch('A burnt-out wagon, and a track east into the hills; no sign of your scouts.', ['Search the wagon', 38], ['Ignore it and go on along the highway', 175], ['Follow the track into the hills', 293]));
def(75, ep(-2, 'a spear thrust'), rnm('Pick a number: crawling for the door', [[3, CAM]], '+3 with Camouflage', [0, 5, 192], [6, 12, 16]));
def(76, ch('The guards will tell you nothing.', ['Search them', 268], ['Leave the chamber', 64]));
def(77, fight(foe('Vassagonian Captain', 22, 28, {mbImmune:true}), {win:10, mindforce:1, evade:{after:2, to:98}, note:'Immune to Mindblast. Without Mindshield you lose 1 Endurance each round. You may evade after two rounds.'}));
def(78, opt('A Flask of Holy Water (a Backpack Item).', ['Keep the Flask', item('Flask of Holy Water')]), tmeal('Supper at the temple ruins'), to(233));
def(79, note('The crate holds five Torches and a Tinderbox: one Torch is lit and needs no place in your Backpack.'), iff(['!has:Tinderbox', '!has:Firesphere'], [item('Tinderbox')]), ...torches(4), to(117));
def(80, to(175));
def(81, ch('A prop holds up a cracked roof beam.', ['Knock away the prop', 173], ['Press on along the tunnel', 224]));
def(82, ch('A burnt-out wagon and a hill track going east.', ['Investigate the wagon', 337], ['Ignore it and go on', 297], ['Explore the hill track', 15]));
def(83, to(199));
def(84, special('Scroll'), to(273));
def(85, end('dead', 'The creature\'s fangs drain your life.'));
def(86, to(186));
def(87, ch('The tunnel divides in two.', ['Use Sixth Sense or Tracking', 60, SIX + '|' + TRACK], ['Take the left tunnel', 199], ['Take the right tunnel', 208]));
def(88, fight(foe('Stoneworm', 15, 38, {mbImmune:true}), {win:321, note:'Immune to Mindblast. You cannot evade.'}));
def(89, fight(bw(17, 26), {win:7, note:'You cannot evade.'}));
def(90, fight(foe('Bandit Horseman', 17, 24), {win:249, note:'You cannot evade.'}));
def(91, ch('Footprints up a mound to a small gap.', ['Climb the mound and squeeze through', 254], ['Call off the search and go down the hill track', 191]));
def(92, ch('The Pick and Shovel tavern in Eshnar.', ['Use Sixth Sense', 210, SIX], ['Enter the tavern', 132], ['Go on along the street', 301]));
def(93, fight(bw(15, 26), {win:2}));
def(94, {t:'dropAll', what:'pack'}, note('You have lost your Backpack and everything in it.'), to(219));
def(95, ch('What proof that you are not bandits?', ['Say you are a Kai Lord and these are Border Rangers', 259], ['Show your Badge of Rank', 195, 'has:Badge of Rank']));
def(96, rn('Pick a number: thrown into the river', [0, 4, 47], [5, 8, 234], [9, 9, 334]));
def(97, to(199));
def(98, to(59));
def(99, end('dead', 'You fall through a hole in the bridge.'));
def(100, to(215));
def(101, ch('An underground river and a beached rowing boat.', ['Row across and take the west tunnel', 343], ['Take the boat south along the river', 115]));
def(102, pickN('On the hooded men', 2, [['12 Gold Crowns', gold(12)], ['Food for 2 Meals', meals(2)]]), ch('Wooden fish amulets on their necks.', ['Use Healing', 19, HEAL], ['Go on', 339, '!' + HEAL]));
def(103, ep(-4, 'his scimitar'), to(59));
def(104, ch('The bridge falls ten feet from the far side.', ['Dive for the far side', 303], ['Jump clear into the shaft', 342]));
def(105, ch('Guards with crossbows order you to halt.', ['Attack them', 285], ['Raise your hands and surrender', 267]));
def(106, ch('Kuchek horses, as the bandits rode.', ['Leave Eshnar at once', 67], ['Investigate the stables', 236]));
def(107, ch('The soldier hurries back to the barricade.', ['Follow him', 59], ['Go on to the watchtower', 310]));
def(108, fight(foe('Tunnel Guard Officer', 20, 30), {win:28, evade:{after:0, to:271}, note:'You may evade at any time by dashing across the bridge.'}));
def(109, pickN('On the dead bandit', 3, [['3 Gold Crowns', gold(3)], ['Dagger', weapon('Dagger')], ['Sword', weapon('Sword')]]), ch('A trapdoor down to the cellar.', ['Search the cellar', 347], ['Leave the hut', 258]));
def(110, to(165));
def(111, ch('He leaps to his feet to face you.', ['Fight him', 90], ['Evade combat', 163]));
def(112, rnm('Pick a number: the crash into the wall', [[-3, 'end<10'], [3, 'end>20']], '−3 if your Endurance is below 10; +3 if it is above 20', [-3, 4, 42], [5, 12, 303]));
def(113, ch('Six bandits spear fish in the river.', ['Use your training (Kai Warmarn)', 166, WARM], ['Launch a surprise attack', 14, '!' + WARM], ['Sneak across behind the boulders', 316], ['Go back the way you came', 232]));
def(114, fight(bw(16, 25), {win:295, note:'You cannot evade.'}));
def(115, ch('Stone steps rise to an archway.', ['Land and investigate the tunnel', 8], ['Go on south along the river', 240]));
def(116, to(318));
def(117, iff('light', [note('You light another Torch.'), to(22)], [rnm('Pick a number: inching across in the dark', [[3, SIX + '|' + TRACK]], '+3 with Sixth Sense or Tracking', [0, 6, 99], [7, 12, 256])]));
def(118, opt('A Whip hangs on the handle (a Backpack Item).', ['Take the Whip', item('Whip')]), ch('The locked iron door.', ['Open it with your Iron Key', 308, 'has:Iron Key'], ['Go up the spiral stairs', 170], ['Go down the spiral stairs', 228]));
def(119, ch('Barraka advances, the dagger held high.', ['Fight him', 296], ['Try to free Madelon', 73]));
def(120, unflag('wild'), note('You have left the Wildlands: Hunting can find food again.'), ch('A highway junction: south to Ruanon, east to Eshnar.', ['Go south', 33], ['Go east', 92]));
def(121, to(248));
def(122, ep(-1, 'Barraka\'s blow'), fight(foe('Barraka', 25, 29, {mbImmune:true}), {win:350, mindCS:4, note:'His Mindblast: −4 Combat Skill unless you have Mindshield. Immune to Mindblast.'}));
def(123, note('The crate holds six Torches and a Tinderbox: one Torch is lit and needs no place in your Backpack.'), iff(['!has:Tinderbox', '!has:Firesphere'], [item('Tinderbox')]), ...torches(5), to(315));
def(124, ch('A horseman charges at you, lance levelled.', ['Stand and fight him', 333], ['Run back to the watchtower', 107]));
def(125, fight([foe('Tunnel Guard Leader', 20, 30), foe('Tunnel Guard 1', 18, 26), foe('Tunnel Guard 2', 16, 24)], {win:261, note:'One at a time. You cannot evade.'}));
def(126, tmeal('Supper on the Ruanon Pike'), rn('Pick a number: the next day', [0, 4, 25], [5, 9, 171]));
def(127, ch('Two of your men are still fighting.', ['Help the ranger pinned to the floor', 178], ['Help the ranger at the stairs', 245]));
def(128, rnm('Pick a number: the dive for the trapdoor', [[3, HUNT]], '+3 with Hunting', [0, 4, 103], [5, 12, 98]));
def(129, mmeal('A Meal in the mines'), to(309));
def(130, ch('No bridges or fords this way.', ['Return to the boathouse', 68], ['Follow the river east', 331]));
def(131, to(185));
def(132, ch('An old woman behind the bar of the empty tavern.', ['Leave the town', 67], ['Question the old woman', 287]));
def(133, fight(foe('Bandit Patrol', 18, 35), {win:265, loseAt:1, loseAtTo:17, evade:{after:0, to:307}, note:'Fight all three as one enemy. Lose any Endurance at all, even as you evade, and turn to 17. You may evade at any time by running towards Ruanon.'}));
def(134, ch('Two sets of footprints go into the mine.', ['Enter the mine', 91], ['Call off the search and go back down the track', 191]));
def(135, ch('The bandits outnumber you four to one.', ['Counterattack', 284], ['Split the company, ten rangers with you', 211], ['Gallop south for the Ruanon Forest', 30]));
def(136, ch('His arm and ribs are broken.', ['Use Healing', 313, HEAL], ['You do not have Healing', 216, '!' + HEAL]));
def(137, ep(6, 'Laumspur dressings'), to(12));
def(138, fight(foe('Drunken Guard', 13, 29), {win:152, evade:{after:0, to:81}, note:'You may evade at any time by running into the tunnel.'}));
def(139, tmeal('Supper at the forest edge'), ch('Not one scout has come back.', ['Send three more scouts', 206], ['Wait until dawn', 330], ['Ride east to Eshnar', 92]));
def(140, ch('The highway to Maaken is choked with warriors.', ['Go through the trees to the right of the highway', 70], ['Go through the trees to the left', 314]));
def(141, tmeal('A Meal on the night ride'), to(253));
def(142, ch('Two ways into the buried temple.', ['The crypt door guarded by two warriors', 183], ['The unguarded marble stairs', 270]));
def(143, fight([foe('Tunnel Guard 1', 16, 22), foe('Tunnel Guard 2', 15, 21)], {win:230, onRound:'g143', note:'One at a time. Once the first is dead you may evade.'}));
def(144, end('dead', 'You fall from the causeway into the quarry.'));
def(145, ch('A small wooden hut in the chamber; you are desperately tired.', ['Rest in the hut', 322], ['Press on', 162]));
def(146, to(272));
def(147, fight(foe('Bridge Guard', 14, 23), {win:280, safe:1, note:'Your surprise attack: you lose no Endurance in the first round.'}));
def(148, to(137));
def(149, to(188));
def(150, ch('The footprints go on into the mine.', ['Send your men after the horses', 164], ['Follow the footprints into the mine', 288], ['Call off the search and go back down the track', 6]));
def(151, ch('Two warriors guard a well in a torchlit chamber.', ['Signal your men to attack', 320], ['Lure them into the tunnel and take them alive', 197]));
def(152, pickN('On the drunken guard', 4, [['Sword', weapon('Sword')], ['6 Gold Crowns', gold(6)], ['Food for 2 Meals', meals(2)], ['Brass Key', item('Brass Key')]]), to(81));
def(153, fight(foe('Vassagonian Warrior', 17, 26), {win:174, dn:[2, 4, 'Your weapon is still sheathed'], note:'−4 Combat Skill for the first two rounds. You cannot evade.'}));
def(154, rn('Pick a number: the way south', [0, 2, 120], [3, 9, 51]));
def(155, to(225));
def(156, ch('A ladder up to a tunnel thirty feet above.', ['Climb the ladder', 212], ['Go back and take the south tunnel', 101]));
def(157, ep(1, 'a long sleep'), to(309));
def(158, ep(-3, 'the fall into the water'), {t:'dropAll', what:'pack'}, note('You have lost your Backpack and everything in it.'), to(219));
def(159, ep(-2, 'the blood-sucking insects'), to(204));
def(160, ch('A voice from the hut: "Come in, Lone Wolf."', ['Open the door and go in', 84], ['Draw your weapon and kick the door open', 205], ['Send your rangers in', 306]));
def(161, ch('"Go!"', ['Leap out and run left', 27], ['Jump out and run right', 144], ['Stay where you are', 294]));
def(162, ch('Two tunnels.', ['Go west', 214], ['Go south', 117]));
def(163, to(249));
def(164, ch('Red-clad bandits ambush your men.', ['Rally your men to fight', 299], ['Retreat into the mine', 52]));
def(165, ch('The troubadours offer you a meal.', ['Accept it', 319], ['Decline it', [tmeal('Eat from your Backpack instead'), to(13)]]));
def(166, to(232));
def(167, {t:'getPack'}, note('You have a miner\'s Backpack with food for one Meal.'), meals(1), opt('A Shovel (it fills two places in your Backpack).', ['Keep the Shovel', item('Shovel')]), to(185));
def(168, iff(SOMM, [to(34)], [to(85)]));
def(169, fight(bw(16, 24), {win:123}));
def(170, ch('A staircase down on your right.', ['Go down the staircase', 228], ['Go on along the passage', 221]));
def(171, flag('wild'), note('You are in the Wildlands: Hunting cannot find food here.'), ch('A fortified coaching tavern on the highway.', ['Stop at the tavern for the night', 63], ['Brave the storm and ride on', 141]));
def(172, to(55));
def(173, iff(SOMM, [to(275)], [rnm('Pick a number: the blow at the prop', [[2, 'has:Pickaxe|has:Shovel']], '+2 with a Pickaxe or a Shovel', [0, 6, 143], [7, 11, 179])]));
def(174, to(148));
def(175, to(297));
def(176, ep(-3, 'a blade in your shoulder'), fight(bw(17, 25), {win:7, note:'You cannot evade.'}));
def(177, end('dead', 'You are taken and thrown into a cell; the sacrifice goes ahead.'));
def(178, to(245));
def(179, to(335));
def(180, to(241));
def(181, end('dead', 'A sniper\'s arrow kills you.'));
def(182, ch('The actor runs for the dark.', ['Give chase with Tracking or Hunting', 332, TRACK + '|' + HUNT], ['Give chase', 58, '!' + TRACK + '|' + HUNT], ['Let him go', 165]));
def(183, rnm('Pick a number: past the crypt guards', [[4, CAM]], '+4 with Camouflage', [0, 6, 198], [7, 13, 338]));
def(184, ch('Six swordsmen push you back to the bridge.', ['Fight them', 202], ['Dive over the parapet', 342]));
def(185, mmeal('A Meal in the mines'), to(40));
def(186, fight(foe('Vassagonian Warrior', 18, 25), {win:243, evade:{after:0, to:66}, note:'You may evade at any time by jumping from the wagon.'}));
def(187, to(164));
def(188, tmeal('Supper at the temple ruins'), to(233));
def(189, rn('Pick a number: thrown into the water', [0, 4, 234], [5, 9, 47]));
def(190, to(335));
def(191, ch('A burnt-out wagon where the track meets the highway.', ['Examine the wagon', 337], ['Ignore it and ride south', 297]));
def(192, end('dead', 'A halberd wound kills you.'));
def(193, fight(foe('Vassagonian Warhounds', 17, 30), {win:311, rounds:2, after:311, note:'Fight two rounds: if you are still alive then, or have won, turn to 311.'}));
def(194, rnm('Pick a number: how long you can hold your breath (0 counts as 10)', [[2, MOM]], '+2 with Mind Over Matter', [0, 12, [fight(foe('Giant Meresquid', 16, 37), {win:32, onRound:'air194', note:'Past the rounds you can hold your breath, you lose 2 more Endurance each round.'})]]));
def(195, ch('The tavern-keeper takes you in.', ['Ask about the bandit raids', 239], ['Ask for news of Ruanon', 266], ['Ask no more and sleep', 324]));
def(196, fight(bw(16, 23), {win:217, note:'You cannot evade.'}));
def(197, ch('The two guards are tied up.', ['Search them', 268], ['Question them', 76], ['Leave them and go on', 64]));
def(198, fight(foe('Crypt Guards', 18, 30), {win:229, note:'Fight them as one enemy.'}));
def(199, ch('The guard runs for a rope; the bridge is unguarded.', ['Sprint across the bridge', 271], ['Attack the guard', 56]));
def(200, ch('Three bandits with sticky spear tips creep up.', ['Use Hunting, or what you saw at Gorn Cove', 45, HUNT + '|gorn'], ['Fight them', 133], ['Run across the plain to Ruanon', 307]));
def(201, to(65));
def(202, fight([foe('Guard 1', 18, 23), foe('Guard 2', 15, 24), foe('Guard 3', 15, 21), foe('Guard 4', 16, 25), foe('Guard 5', 14, 24), foe('Guard 6', 14, 22)], {win:237, evade:{after:0, to:342}, note:'One at a time. You may evade at any time by leaping from the bridge.'}));
def(203, ch('Three halberdiers enter the chamber.', ['Fight them', 108], ['Escape across the bridge', 271]));
def(204, tmeal('A Meal by the forest stream'), to(142));
def(205, to(84));
def(206, ch('None of your scouts has come back.', ['Enter the valley by the highway', 82], ['Enter it through the forest', 226]));
def(207, rnm('Pick a number: your arrow', [[2, WS]], '+2 with Weaponskill (any weapon)', [0, 4, 336], [5, 11, 218]));
def(208, fight([foe('Tunnel Guard 1', 15, 25), foe('Tunnel Guard 2', 15, 24), foe('Tunnel Guard 3', 14, 22)], {win:199, note:'One at a time.'}));
def(209, ch('He spurs his horse at you again.', ['Kai rank of Aspirant or higher', 111, ASP], ['Not yet Aspirant', 43, '!' + ASP]));
def(210, ch('No men to be seen in Eshnar.', ['Follow your instincts and leave', 67], ['Investigate the tavern', 132], ['Go on along the street', 301]));
def(211, rn('Pick a number: the road south', [0, 4, 51], [5, 9, 120]));
def(212, ch('A silky fluid coats the chamber floor.', ['Use Animal Kinship', 41, AK], ['Look for a way out', 276, '!' + AK]));
def(213, pickN('In the boathouse', 6, [['Pickaxe (two places)', item('Pickaxe')], ['Shovel (two places)', item('Shovel')], ['Axe', weapon('Axe')], ['Torch', item('Torch')], ['Tinderbox', item('Tinderbox')], ['Hourglass', item('Hourglass')]]), to(180));
def(214, ch('Pink spores rise round you.', ['Run on along the tunnel', 46], ['Go back and take the south tunnel', 117]));
def(215, ch('The sacrifice is about to begin.', ['Attack Barraka', 296], ['Distract him from the altar', 119]));
def(216, ch('Tentacles engulf the boat.', ['Help the ranger being dragged out', 304], ['Grab the oars and row for the far side', 189]));
def(217, to(345));
def(218, to(223));
def(219, ch('A small service tunnel with a mine wagon.', ['Examine the wagon', 167], ['Ignore it and climb the tunnel', 185]));
def(220, ch('He runs at you with a broadsword.', ['Fight him', 90], ['Evade combat', 163]));
def(221, ch('The great stone doors are opening.', ['Draw your weapon and prepare to fight', 50], ['Flee back down the stairs', 228], ['Leap from the parapet', 342]));
def(222, opt('Captain D\'Val\'s Sword (a Weapon).', ['Keep it', weapon('Captain D\'Val\'s Sword')]), to(165));
def(223, ch('A warrior leaps down from his monstrous bird.', ['Fight him', 77], ['Evade combat', 128]));
def(224, ch('The tunnel divides in two.', ['Use Tracking or Sixth Sense', 60, TRACK + '|' + SIX], ['Take the left tunnel', 199], ['Take the right tunnel', 208]));
def(225, rn('Pick a number: the sniper takes aim', [1, 5, 20], [6, 9, 300], [0, 0, 181]));
def(226, ch('The forest is slow going on foot.', ['Keep on through the forest', 21], ['Go back to the highway', 82]));
def(227, ch('Carrion crows.', ['Take a closer look', 328], ['Ignore them and ride on', 120]));
def(228, ch('A hall of casks; a door under a staircase.', ['Go to the door', 23], ['Make for the stairs', 105]));
def(229, to(235));
def(230, pickN('On the guards', 4, [['Sword', weapon('Sword')], ['Dagger', weapon('Dagger')], ['9 Gold Crowns', gold(9)], ['Food for 2 Meals', meals(2)]]), to(224));
def(231, pickN('On the guard', 3, [['3 Gold Crowns', gold(3)], ['Sword', weapon('Sword')], ['Food for 1 Meal', meals(1)]]), to(348));
def(232, ch('A track to a ramshackle boathouse.', ['Investigate the boathouse', 68], ['Go on downstream', 130]));
def(233, fight(bw(17, 26), {win:312, note:'You cannot evade.'}));
def(234, S['194'].s[0]);
def(235, ch('A junction: a torchlit cavern north, a low balcony south.', ['Investigate the torchlit cavern', 177], ['Look over the low balcony', 100]));
def(236, ep(-4, 'a knife in your arm'), ch('Steep forest behind the stables.', ['Run straight into the forest', 123], ['Change direction once you are hidden', 169]));
def(237, to(348));
def(238, to(223));
def(239, to(324));
def(240, rn('Pick a number: over the waterfall', [0, 4, 94], [5, 9, 158]));
def(241, ch('Grounded on a shingle bank.', ['Row to the other bank and go on foot', 343], ['Go on by river', 115]));
def(242, end('dead', 'The steel disc cuts your throat.'));
def(243, to(124));
def(244, ch('The tunnel divides in two.', ['Use Sixth Sense or Tracking', 250, SIX + '|' + TRACK], ['Take the left tunnel', 335, '!' + SIX + '|' + TRACK], ['Take the right tunnel', 11, '!' + SIX + '|' + TRACK]));
def(245, ch('Your men are beyond help.', ['Escape up the stairs', 346], ['Leave down the stairs', 83]));
def(246, ep(-8, 'the Daemonak'), iff(SOMM, [to(34)], [to(85)]));
def(247, tmeal('Supper by the roadside'), rn('Pick a number: the next day', [0, 4, 171], [5, 9, 25]));
def(248, to(254));
def(249, rnm('Pick a number: your arrow at the cavalry leader', [[2, WS]], '+2 with Weaponskill (any weapon)', [0, 3, 153], [4, 7, 323], [8, 11, 39]));
def(250, to(335));
def(251, ch('Your scouts have not come back.', ['Search the highway ahead', 175], ['Examine the burnt-out wagon', 38], ['Explore the eastern track', 293]));
def(252, ch('A track to a ramshackle boathouse.', ['Investigate the boathouse', 68], ['Go on downstream', 130]));
def(253, ch('Two hundred bandits ride towards you.', ['Kai Warmarn (eight Disciplines)', 72, WARM], ['Not yet Warmarn', 135, '!' + WARM]));
def(254, ch('Two exits beyond the hole: east and south.', ['Use Tracking', 326, TRACK], ['Take the east tunnel', 156, '!' + TRACK], ['Take the south tunnel', 101, '!' + TRACK]));
def(255, to(186));
def(256, to(309));
def(257, ch('An iron-belted chest and another door.', ['Examine the chest', 302], ['Go to the door', 131]));
def(258, S['70'].s[0]);
def(259, to(141));
def(260, fight(foe('Vassagonian Warhounds', 18, 30), {win:311, rounds:3, after:311, note:'Fight three rounds: if you are still alive then, or have won, turn to 311.'}));
def(261, pickN('On the first body', 2, [['8 Gold Crowns', gold(8)], ['Food for 1 Meal', meals(1)]]), to(348));
def(262, end('dead', 'You are trampled by the bandit\'s horse.'));
def(263, ep(-4, 'the disc in your shoulder'), ch('Bandits shout close behind.', ['Press on through the trees to the south', 123], ['Change direction and head west', 169]));
def(264, ch('Sommlending cavalry tracks lead east.', ['Follow them', 134], ['Go the other way', 191]));
def(265, to(307));
def(266, to(324));
def(267, end('dead', 'A crossbow bolt brings you down.'));
def(268, pickN('On the two guards', 7, [['4 Gold Crowns', gold(4)], ['Spear', weapon('Spear')], ['Broadsword', weapon('Broadsword')], ['Iron Key', item('Iron Key')], ['Brass Key', item('Brass Key')], ['Food for 2 Meals', meals(2)], ['Potion of Red Liquid (Laumspur: +4 Endurance after a fight)', item('Potion of Red Liquid')]]),
  ch('An iron door and a spiral staircase.', ['Examine the iron door', 118], ['Go up the spiral stairs', 170], ['Go down the spiral stairs', 228]));
def(269, opt('A Shovel (it fills two places in your Backpack).', ['Take a Shovel', item('Shovel')]), mmeal('A Meal in the mines'), to(145));
def(270, ch('A dark vault at the foot of the stairs.', ['Light a Torch with your Tinderbox', 29, 'tt'], ['Use your Firesphere', 168, 'has:Firesphere'], ['Go on in the dark', 246, ['!tt', '!has:Firesphere']], ['Leave and try the crypt door', 183]));
def(271, rnm('Pick a number: the locking pins rise', [[2, HUNT]], '+2 with Hunting', [0, 6, 9], [7, 11, 104]));
def(272, ep(-5, 'the rapids'), lose(1, 'weapon', 'Your weapon falls from your hand: which do you lose?'), to(79));
def(273, ch('Gaudy wagons of travelling players.', ['Stop and question them', 37], ['Let them pass', 126]));
def(274, ch('Barraka advances with scimitar and dagger.', ['Use your Flask of Holy Water', 283, 'has:Flask of Holy Water'], ['You have none', 325, '!has:Flask of Holy Water']));
def(275, ep(-1, 'the blast'), to(335));
def(276, ch('The far wall opens: a Stoneworm.', ['Stand and fight', 88], ['Run back to the ladder', 26]));
def(277, fight(foe('Vassagonian Warhounds', 22, 35), {win:155, note:'Fight the three as one enemy.'}));
def(278, ch('Bandits shout close behind.', ['Press on through the trees to the south', 123], ['Change direction and head west', 169]));
def(279, ch('The bandits are attacking.', ['You have Captain D\'Val\'s Sword', 327, 'has:Captain D\'Val\'s Sword'], ['You do not', 289, '!has:Captain D\'Val\'s Sword']));
def(280, pickN('On the guard', 3, [['3 Gold Crowns', gold(3)], ['Food for 1 Meal', meals(1)], ['Sword', weapon('Sword')]]), to(348));
def(281, note('The Tunnel Fiend was an illusion of the spores: the Endurance you lost is not restored.'), to(185));
def(282, to(257));
def(283, drop('Flask of Holy Water'), ep(-3, 'the blast of white flame'), to(350));
def(284, ep(-3, 'a spear thrust in your thigh'), fight(bw(16, 25), {win:7, evade:{after:0, to:89}, note:'You may evade at any time.'}));
def(285, fight(foe('Guard', 16, 28), {win:71, note:'You cannot evade.'}));
def(286, to(200));
def(287, fight(bw(17, 27), {win:75}));
def(288, ch('Footprints go over a great earthfall.', ['Climb it and squeeze through the gap', 254], ['Call off the search and go back to the entrance', 187]));
def(289, ch('D\'Val is ablaze and calls for your help.', ['Kai Warmarn (eight Disciplines)', 255, WARM], ['Help the captain', 5], ['Rally the defenders', 86]));
def(290, ch('Two men in black robes under the canopy.', ['Signal your men to attack', 44], ['Try to capture them alive', 102], ['Sheathe your weapon and approach in friendship', 78]));
def(291, ch('Voices beyond an iron-studded door.', ['Use Camouflage', 172, CAM], ['Draw your weapon and open the door', 93, '!' + CAM], ['Go back and take the other exit', 55, '!' + CAM]));
def(292, ch('Bandits shout close behind.', ['Press on to the south', 123], ['Change direction and head west', 169]));
def(293, ch('Fresh hoof prints on the track.', ['Use Tracking', 18, TRACK], ['Go on', 150, '!' + TRACK]));
def(294, to(200));
def(295, to(345));
def(296, iff(SOMM, [to(122)], [to(274)]));
def(297, ch('The Ruanon Bridge is held by bandit horsemen.', ['Try upstream, to the west', 113], ['Try downstream, to the east', 252]));
def(298, note('The Tunnel Fiends were illusions of the spores: the Endurance you lost is not restored.'), to(185));
def(299, fight(foe('Bandit Leader', 19, 29), {win:121, note:'You cannot evade.'}));
def(300, to(341));
def(301, ch('A paddock full of saddled horses.', ['Use Animal Kinship', 106, AK], ['Go on', 236, '!' + AK]));
def(302, pickN('A herbwarden\'s satchel', 4, [['Potion of Laumspur', item('Potion of Laumspur')], ['A second Potion of Laumspur', item('Potion of Laumspur')], ['Potion of Alether (+2 Combat Skill for one fight)', item('Potion of Alether')], ['Flask of Holy Water', item('Flask of Holy Water')]]), to(131));
def(303, ep(-2, 'bruised knees and knuckles'), to(348));
def(304, rn('Pick a number: hurled into the water', [0, 4, 47], [5, 9, 234]));
def(305, to(204));
def(306, to(84));
def(307, ch('Warhounds are closing in.', ['Quicken your pace and outrun them', 225], ['Stop and fight them', 36]));
def(308, fight(foe('Elix', 17, 30), {win:127, note:'You cannot evade.'}));
def(309, rnm('Pick a number: the dash past the drunken guards', [[4, CAM]], '+4 with Camouflage', [0, 7, 138], [8, 13, 244]));
def(310, fight(foe('Vassagonian Warrior', 18, 25), {win:24, note:'You cannot evade.'}));
def(311, ch('A bandit falls over the wall behind you.', ['Attack him', 90], ['Rally the soldiers against the spearmen', 3]));
def(312, rn('Pick a number: the road south', [0, 2, 120], [3, 9, 51]));
def(313, to(96));
def(314, ch('A log cabin, its door ajar.', ['Enter the cabin', 53], ['Go on with your mission', 258]));
def(315, ch('The tunnel goes left and right.', ['Use Tracking', 48, TRACK], ['Go left', 269], ['Go right', 145]));
def(316, fight(bw(16, 26), {win:146, csMod:-2, csWhy:'Wet footing below him', evade:{after:0, to:31}, note:'−2 Combat Skill for this fight. You may evade at any time by diving into the River Xane.'}));
def(317, to(348));
def(318, ch('The Baron mutters a rhyme.', ['You have a Scroll', 279, 'has:Scroll'], ['You do not', 57, '!has:Scroll']));
def(319, rn('Pick a number: the next day', [0, 4, 25], [5, 9, 171]));
def(320, ch('The two guards are tied up.', ['Search them', 268], ['Question them', 76]));
def(321, to(309));
def(322, ep(2, 'a long sleep'), opt('Mining tools: a Pick or a Shovel (two places in your Backpack).', ['Take a Pickaxe', item('Pickaxe')], ['Take a Shovel', item('Shovel')]), ch('Two tunnels.', ['Take the west tunnel', 54], ['Take the south tunnel', 129]));
def(323, to(148));
def(324, tmeal('Supper at the tavern'), ch('Bandits are in the stables.', ['Go out by the front door', 114], ['Jump from the first-floor window onto the stable roof', 196]));
def(325, fight(foe('Barraka', 25, 29, {mbImmune:true}), {win:350, note:'Immune to Mindblast. You cannot evade.'}));
def(326, to(101));
def(327, drop('Captain D\'Val\'s Sword'), note('You give Captain D\'Val his sword.'), to(289));
def(328, to(120));
def(329, end('dead', 'You smash into a boulder and drown.'));
def(330, ch('A burnt-out wagon and a track east into the hills.', ['Search the wagon', 38], ['Press on along the highway', 175], ['Follow the track into the hills', 293]));
def(331, ch('A silky fluid coats the chamber floor.', ['Use Animal Kinship', 41, AK], ['Look for a way out', 276, '!' + AK]));
def(332, to(222));
def(333, fight(foe('Vassagonian Horseman', 20, 28), {rounds:1, onRound:'cmp333', note:'One round only, then his charge carries him past. Who loses more?'}));
def(334, end('dead', 'The tentacles crush you.'));
def(335, ch('A guard sits by the bridge across the shaft.', ['Use Camouflage', 35, CAM], ['Use Mind Over Matter', 317, MOM], ['Launch a surprise attack', 147, ['!' + CAM, '!' + MOM]]));
def(336, to(223));
def(337, to(297));
def(338, to(235));
def(339, tmeal('Supper at the temple ruins'), to(233));
def(340, ep(-2, 'lack of air'), to(32));
def(341, ep(-4, 'the arrow drawn from your thigh'), to(116));
def(342, {t:'dropAll', what:'pack'}, note('You have lost your Backpack and everything in it.'), to(219));
def(343, rnm('Pick a number: the tentacle butts at you', [[3, 'end>=20'], [-2, 'end<=12']], '+3 if your Endurance is 20 or more; −2 if it is 12 or less', [-2, 6, 194], [7, 12, 61]));
def(344, ch('He spurs his horse at you again.', ['Kai rank of Aspirant or higher', 111, ASP], ['Not yet Aspirant', 43, '!' + ASP]));
def(345, rn('Pick a number: the road south', [0, 6, 51], [7, 9, 120]));
def(346, to(335));
def(347, end('dead', 'You are locked in the cellar until the dead come for you.'));
def(348, to(185));
def(349, to(55));
def(350, special('Dagger of Vashna'), end('win', 'Barraka is dead and the sacrifice is foiled. You carry Madelon to her father as King Ulnar\'s army routs the bandits.'));
const ARMOURY = {pick:6, title:'Equipment from Holmgard', hint:'Take up to six, as well as what you already carry (you may carry only two weapons: hand one in to take another). Leave a choice unused if you want fewer.', hintNew:'Take up to six. Leave a choice unused if you want fewer.', items:[
  ['Warhammer', 'weapon'], ['Dagger', 'weapon'], ['2 Potions of Laumspur', 'pack', 0, 'each restores 4 Endurance after a fight'], ['Sword', 'weapon'], ['Spear', 'weapon'],
  ['5 Special Rations', 'meals', 5, 'five Meals'], ['Mace', 'weapon'], ['Chainmail Waistcoat', 'special', 4, '+4 Endurance'], ['Shield', 'special', 0, '+2 Combat Skill in combat'],
  ['Leave one choice unused', 'gold', 0], ['Leave another choice unused', 'gold', 0]]};
const SWORDS = ['Sword', 'Short Sword', 'Broadsword'];
const rul = (c, h, k) => ((h.F(c).rul || {})[k]) || 'a';
const fnx = {
  /* 22: the Torch you light comes out of your Backpack, and one other thing falls into the crevasse (a Weapon if the Torch was all you had) */
  drop22(c, s, h){ if(h.has(c, 'Torch') && !h.has(c, 'Firesphere')) h.dropAny(c, 'Torch');
    const left = h.inv(c).length + (+c.meals || 0);
    return left ? [lose(1, 'pack', 'You drop one Backpack Item into the crevasse: which?')] : [lose(1, 'weapon', 'You carried nothing else: you drop a Weapon instead. Which?')]; },
  /* 143: once the first guard is dead you may evade the second */
  g143(c, st, f, h){ const a = f.foes[0], b = f.foes[1]; if(a.end > 0 || b.end < b.end0) return;
    return [ch('The first guard is dead.', ['Evade the second and run on', [to(87)]], ['Fight the second guard', [fight(foe('Tunnel Guard 2', 15, 21), {win:230})]])]; },
  /* 194, 234: past the rounds you can hold your breath, 2 more Endurance each round */
  air194(c, st, f, h){ const n = +h.F(c).p194 || 0; if(f.rnd <= n) return;
    c.end = Math.max(0, +c.end - 2); h.say(c, `No air: −2 Endurance (${c.end}).`);
    if(c.end <= 0) return [end('dead', 'You drown in the black river.')]; },
  /* 333: one round only; whoever loses more */
  cmp333(c, st, f, h){ const v = x => typeof x === 'number' ? x : 99, e = v(f.last.eL), y = v(f.last.yL);
    return [to(y > e ? 209 : e > y ? 220 : 344)]; }
};
const WLIKE = ['Sommerswerd', 'Magic Spear', 'Bone Sword'];
const book0 = {id:'lw:4', sys:'lw', aon:'04tcod', title:'The Chasm of Doom', series:'Lone Wolf', start:'start', S, fn:fnx, discCount:5,
  kit:{wpns:[], special:['Map of the Southlands', 'Badge of Rank'], inv:[], meals:0, gold0:10}, armoury:ARMOURY,
  carry:{pack:'reset', note:'Your Combat Skill, Endurance, Kai Disciplines, Weapons and Special Items carry over (not Backpack Items or Meals). In Holmgard you are given a Map of the Southlands, a Badge of Rank and a pouch of gold.'},
  oneOf:['Onyx Medallion', 'Scroll', 'Dagger of Vashna', 'Badge of Rank', 'Map of the Southlands'],
  stay:['342'],
  itemSize:{'pickaxe':2, 'shovel':2, 'rope':1},
  alether:{item:'Potion of Alether', cs:2},
  rulings:[
    {k:'r12', q:'Section 12: Captain D\'Val offers you "the choice of" food, a Rope, a Potion of Laumspur, a Sword and a Spear. How many may you take?', why:'The book does not say whether you choose one of them or may take any of them.', a:'Any of them, as many as you can carry', b:'One of them'}],
  startLine:'Find Captain D\'Val and the missing gold convoy, and lift the veil of mystery that hangs over Ruanon.',
  next:'lw5',
  test(c, t){ const has = n => [].concat(c.inv || [], c.special || [], c.wpns || []).some(x => String(x).toLowerCase() === n.toLowerCase()), D = c.disc || [], F = c.sf || {};
    if(t === 'r12one') return ((F.rul || {}).r12) === 'b';
    if(t === 'notHW') return !(D.includes('Healing') && F.warmarn);
    if(t === 'n70') return !has('Onyx Medallion') && !(D.includes('Camouflage') && F.guardian);
    if(t === 'tt') return has('Torch') && has('Tinderbox');
    if(t === 'light') return has('Firesphere') || (has('Torch') && has('Tinderbox'));
    if(t === 'gorn') return !!F.gorn; },
  begin(c){ const F = (c.sf = c.sf || {}), D = (c.disc || []).length, M = c.maps || {};
    if(D >= 8) F.warmarn = 1; if(D >= 7) F.guardian = 1; if(D >= 6) F.aspirant = 1;
    if(((M.lw2 || {}).n || {})['168']) F.gorn = 1;
    /* the armoury's two potions are two Backpack Items */
    const I = c.inv || [], i = I.indexOf('2 Potions of Laumspur'); if(i >= 0) I.splice(i, 1, 'Potion of Laumspur', 'Potion of Laumspur');
    /* one Chainmail Waistcoat and one Shield is all a body can wear: a second taken from the armoury is not added */
    const Sp = c.special || []; for(const [n, e] of [['Chainmail Waistcoat', 4], ['Shield', 0]]){ while(Sp.filter(x => x === n).length > 1){ Sp.splice(Sp.lastIndexOf(n), 1); if(e){ c.endI = Math.max(1, +c.endI - e); c.end = Math.min(+c.end, c.endI); } } } },
  extraWeapons(c){ return WLIKE.filter(w => (c.special || []).includes(w)); },
  wsAlias(c, w){ if((w === 'Sommerswerd' || w === 'Captain D\'Val\'s Sword') && SWORDS.includes(c.wsW)) return w === 'Sommerswerd' ? c.wsW : 'Sword'; if(w === 'Magic Spear' && c.wsW === 'Spear') return 'Spear'; return null; },
  fightAdj(c, st, f, x, w){ const out = [], S = c.special || [];
    if(w === 'Sommerswerd') out.push(['Sommerswerd', 8]);
    if(S.includes('Silver Helm')) out.push(['Silver Helm', 2]);
    if(S.includes('Shield') && w) out.push(['Shield', 2]);
    if(st.dn && f && f.rnd < st.dn[0]) out.push([st.dn[2], -st.dn[1]]);
    return out; },
  foeMul(c, st, x, w){ return x && x.undead && w === 'Sommerswerd' ? 2 : 1; },
  use:{'Potion of Laumspur':{label:'Drink the Potion of Laumspur (+4 Endurance)', fight:false, ep:4}, 'Potion of Red Liquid':{label:'Drink the Potion of Red Liquid (Laumspur: +4 Endurance)', fight:false, ep:4}},
  statusLines(c){ const L = []; if((c.special || []).includes('Sommerswerd')) L.push(['Sommerswerd', '+8 Combat Skill when you fight with it']); return L; }
};
window.BOOKS.lw4 = book0;
})();
