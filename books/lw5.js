/* Joe Dever, Shadow on the Sand (Lone Wolf 5, 1985; the Project Aon edition). Sections 1 to 350.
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
/* the Kai ranks the book asks about: Aspirant has six Disciplines, Guardian seven, Warmarn eight, Savant nine */
const ASP = 'f:aspirant', GUARD = 'f:guardian', WARM = 'f:warmarn', SAV = 'f:savant', ARM = 'f:arm';
/* a pick that adds or takes away: rnm(q, mods, ...rows), mods [[n, condition], ...] */
const rnm = (q, mods, hint, ...rows) => ({t:'rn', q, disc:mods, addHint:hint, tbl:rows.map(r => [r[0], r[1], A(r[2])])});

def('start', note('You sail for Barrakeesh with the Vassagonian envoy, to sign a treaty of peace with the Zakhan.'), to(1));
/* a meal where Hunting finds no food */
const wmeal = q => meal({noHunt:true, q});
const shopStep = (st, extra) => fn('shop', Object.assign({items:st.items, sell:st.sell, out:st.out, q:st.q}, extra || {}));
const shop = (q, out, items) => fn('shop', {items, out:String(out), q});
/* a fight where half the Endurance you lose comes back if you win or evade (20, 135), and losing it is not death (161) */
const kofight = (f, o) => fight(f, Object.assign({contest:true, onRound:'track', lose:[to(161)]}, o, {win:[fn('winHalf'), ...A(o.win)]}, o.evade ? {evade:{after:o.evade.after || 0, to:[fn('evHalf'), ...A(o.evade.to)]}} : {}));
def(1, ch('Sharnazim close in on every side.', ['Stand and fight', 36], ['Surrender to Maouk', 176], ['Run back to the galley', 104]));
def(2, unflag('arm'), note('The Oede herb cures your arm: the 3 Combat Skill lost to Limbdeath come back.'), opt('Enough Oede is left for one more use (a Backpack Item: it cures disease, or restores 10 Endurance after a fight).', ['Keep the Oede herb', item('Oede Herb')]), to(67));
def(3, pickN('On the vestibule guards', 5, [['4 Gold Crowns', gold(4)], ['Dagger', weapon('Dagger')], ['Sword', weapon('Sword')], ['Potion of Alether (+2 Combat Skill for one fight)', item('Potion of Alether')], ['The Blowpipe and the last Sleep Dart (two Backpack Items)', [item('Blowpipe'), item('Sleep Dart')]]]), note('A parchment gives today\'s number: 67.'), to(67));
def(4, fight(foe('Palace Gaoler', 14, 21), {win:165, winIn:4, winLate:180, only:'Sword', parry1:1, note:'You fight with the guard\'s sword. Ignore the Gaoler\'s losses in the first round: you can only parry.'}));
def(5, end('dead', 'The ledge gives way and you fall to the gardens below.'));
def(6, ch('Larnuma oil soothes the skin.', ['Rub it into your skin', 103], ['Do not use it', 71]));
def(7, to(176));
def(8, ep(-2, 'the strain on your Kai skill'), ch('Sixty-seven or seventy-six?', ['Sixty-seven', 67], ['Seventy-six', 76]));
def(9, to(78));
def(10, to(69));
def(11, rnm('Pick a number: from pillar to pillar', [[-2, CAM + '|' + HUNT]], '−2 with Camouflage or Hunting', [-2, 2, 167], [3, 9, 190]));
def(12, fight(foe('Bloodlug', 17, 11, {mbImmune:true}), {win:95, csMod:-2, csWhy:'The speed of its attack', note:'−2 Combat Skill. Immune to Mindblast.'}));
def(13, ch('Something slithers towards you.', ['Use Animal Kinship', 187, AK], ['You do not have it', 110, '!' + AK]));
def(14, fn('restore'), ch('Your equipment is back.', ['Leave by the north door', 58], ['Search the chamber', 131]));
def(15, rnm('Pick a number: a crack to hide in', [[-1, GUARD]], '−1 with the rank of Guardian or higher', [-1, 7, 151], [8, 9, 175]));
def(16, opt('A Coil of Rope.', ['Take the Rope', item('Rope')]), opt('A Tinderbox.', ['Take the Tinderbox', item('Tinderbox')]), ch('An iron grille in the floor.', ['Leave by the grille', 51], ['Stay and prepare to fight', 123]));
def(17, ch('A wider tunnel crosses yours.', ['Use Sixth Sense', 47, SIX], ['Go on along the west channel', 73], ['Turn north into the new tunnel', 112], ['Go south along the new tunnel', 128]));
def(18, end('dead', 'Darklord Haakon squeezes the life from you.'));
def(19, ch('The guards want two Backpack Items (not Meals).', ['Give them two Backpack Items', [fn('give2'), to(137)], 'inv2'], ['Leave the gate', 49]));
def(20, kofight(foe('Horseman', 21, 28), {win:125, rounds:3, after:82, evade:{after:0, to:[ch('Evade how?', ['Jump into the sea', 142], ['Surrender', 176])]}, note:'Win within three rounds or turn to 82. You may evade at any time, into the sea or by surrendering. Half the Endurance you lose comes back if you win or evade; if you lose, turn to 161.'}));
def(21, to(168));
def(22, ep(-8, 'a deep chest wound'), iff(HEAL, [to(107)], [to(63)]));
def(23, ep(-1, 'scalding steam'), rnm('Pick a number: the climb', [[-3, ARM], [2, HUNT]], '−3 if you have lost the use of one arm; +2 with Hunting', [-3, -1, 77], [0, 6, 192], [7, 11, 114]));
def(24, ch('A large airy room above a marketplace.', ['Use Sixth Sense', 147, SIX], ['You do not have it', 196, '!' + SIX]));
def(25, to(69));
def(26, ch('A metal plate blocks the lock.', ['Use Mind Over Matter', 48, MOM], ['Try to break down the door', 127], ['Take the other passage to the stairs', 93]));
def(27, shop('The herb-mistress\'s potions (Backpack Items, the price is per dose)', 160, [['Larnuma Oil', 3, 'item'], ['Potion of Laumspur', 5, 'item'], ['Rendalim\'s Elixir', 7, 'item']]));
def(28, to(153));
def(29, drop('Rope'), note('Your Rope stays hanging from the bar.'), to(55));
def(30, ch('A patrol comes up behind you.', ['Kai rank of Guardian or higher', 62, GUARD], ['Hide out on the ledge', 152], ['Attack the guards', 124]));
def(31, ch('Bundles of torches by the sewer hole.', ['Use your Firesphere or Tinderbox', 143, 'has:Firesphere|has:Tinderbox'], ['You have neither', 183, ['!has:Firesphere', '!has:Tinderbox']]));
def(32, to(169));
def(33, ch('A trapdoor over a deep shaft.', ['Jump down the shaft', 94], ['Stand and fight', 185]));
def(34, ep(-1, 'the strain'), ch('The lock will not open.', ['Try to break down the door', 127], ['Take the other passage to the stairs', 93]));
def(35, opt('A Jewelled Mace (a Special Item).', ['Take a Jewelled Mace', special('Jewelled Mace')]), opt('A Copper Key (a Special Item).', ['Take the Copper Key', special('Copper Key')]), to(14));
def(36, to(176));
def(37, to(149));
def(38, ep(-1, 'bleeding fingers'), to(87));
def(39, ch('He is lying.', ['Go on questioning him', 9], ['Kill him', 78]));
def(40, fn('lose40'), ep(-2, 'the wave of slime'), to(17));
def(41, ch('You spit out the oil.', ['Rub some into your skin', 103], ['Forget the oil', 71]));
def(42, ch('The alley is a dead end.', ['Go through the gate', 75], ['Take the path', 169]));
def(43, ch('A dead end.', ['Search for a hidden exit', 33], ['Prepare for combat', 185]));
def(44, ch('The palace armoury: a black leather-bound book on the bench.', ['Examine the book', 83], ['Search for your equipment', 181]));
def(45, ch('The guard is unarmed.', ['Attack him', 78], ['Overpower him and take him alive', 199]));
def(46, fight(foe('Vestibule Guard 2', 14, 24), {win:3, note:'You cannot evade.'}));
def(47, ch('A Kwaraz lair lies north.', ['Go on along the west tunnel', 73], ['Go south along the new tunnel', 128]));
def(48, rnm('Pick a number: Mind Over Matter on the lock', [[3, GUARD]], '+3 with the rank of Guardian or higher', [0, 4, 34], [5, 99, 80]));
def(49, rnm('Pick a number: you pounce on the courier', [[1, HUNT], [3, SAV]], '+1 with Hunting; +3 with the rank of Savant', [0, 5, 106], [6, 13, 189]));
def(50, ep(-2, 'a gash to the head'), to(176));
def(51, ep(-1, 'the falling grille'), ch('Three channels meet.', ['Use Tracking', 173, TRACK], ['Take the left channel', 96], ['Take the right channel', 145], ['Take the channel straight ahead', 13]));
def(52, pickN('On the dead soldier', 4, [['4 Gold Crowns', gold(4)], ['Gaoler\'s Keys (Special Item)', special('Gaoler\'s Keys')], ['Dagger', weapon('Dagger')], ['Sword', weapon('Sword')]]), to(140));
def(53, ch('The sign of the fish.', ['Enter the dwelling', 157], ['Enter the tavern', 188]));
def(54, ch('Bir Dar Masoun, herb-mistress.', ['You need the Oede herb', 68, ARM], ['Enter the shop anyway', 154, '!' + ARM], ['Take the alley towards the Grand Palace', 179]));
def(55, ch('A mud geyser below: two chimneys.', ['Climb the left chimney', 162], ['Climb the right chimney', 23]));
def(56, opt('A Jakan, a hunting bow, with one arrow (a Weapon you cannot use in this adventure).', ['Keep the Jakan', weapon('Jakan')]), rnm('Pick a number: your one arrow', [[2, WS]], '+2 with Weaponskill (any weapon)', [0, 3, 7], [4, 11, 28]));
def(57, iff('elix', [fight(foe('Elix', 17, 32), {win:2, csMod:2, csWhy:'You have fought an Elix before', note:'+2 Combat Skill: you have fought an Elix before. You cannot evade.'})], [fight(foe('Elix', 17, 32), {win:2, note:'You cannot evade.'})]));
def(58, ch('A Cloeasian combination lock, numbered 1 to 200.', ['Turn the dial to the number you know', [{t:'num', q:'Which number?', k:'n58', min:1, max:200, btn:'Turn the dial'}, fn('lock58')]], ['You do not know the number', 156]));
def(59, ch('His sword lies at your feet.', ['Pick up the sword', 4], ['Attack the other guard bare-handed', 91]));
def(60, to(25));
def(61, to(176));
def(62, to(152));
def(63, flag('bleed'), note('You lose 2 Endurance in every section you pass through until you swallow a Potion of Laumspur.'), ch('You have bandaged the wound.', ['Search the bodies', 102], ['Escape along the corridor', 150]));
def(64, fight(foe('Kwaraz', 20, 30), {win:177, mb4:1, note:'Mindblast adds 4, not 2.'}));
def(65, ch('The other guard crawls for his sword.', ['Attack him', 78], ['Overpower him and take him alive', 199]));
def(66, ch('Two guards sit below the kitchen window.', ['Drop back and try the trophy room', 149], ['Attack the guards', 124]));
def(67, opt('A Quarterstaff (a Weapon).', ['Take the Quarterstaff', weapon('Quarterstaff')]), to(200));
def(68, ch('Only Oede will cure Limbdeath.', ['Examine her potions', 27], ['Leave and go on along the alley', 160]));
def(69, fn('confiscate'), ch('A key turns in the lock.', ['Attack the guards as the door opens', 138], ['Stand in the middle of the cell', 85]));
def(70, ch('An iron grating blocks the tunnel.', ['Climb the steps', 43], ['Wait and fight your pursuers', 60]));
def(71, opt('A large Towel (two Backpack Items).', ['Keep the Towel', item('Towel')]), to(54));
def(72, ep(-1, 'a fall on the cobblestones'), ch('Maouk surrounds you.', ['Fight them', 36], ['Surrender', 176]));
def(73, to(94));
def(74, ch('The west door leads to the armoury.', ['Go through the west door', 44], ['Leave by the north door', 167]));
def(75, ch('"Quickly, Northlander. I will hide you!"', ['Enter', 24], ['Refuse and take the path to the archway', 169], ['Enter the alley', 117]));
def(76, to(98));
def(77, end('dead', 'You fall into the boiling mud.'));
def(78, ch('Both guards are dead.', ['Escape along the corridor', 150], ['Search them', 102]));
def(79, ch('The portcullis is open, the archway unguarded.', ['Use Camouflage and Hunting', 170, [CAM, HUNT]], ['Sneak past the drinking guards', 86], ['Attack them', 119]));
def(80, to(136));
def(81, to(166));
def(82, to(176));
def(83, flag('k67'), note('The number for the bronze door today is 67.'), to(181));
def(84, to(81));
def(85, ch('"Go fetch the thumbscrews."', ['Attack the guard with the sword', 59], ['Do not attack', 163]));
def(86, ep(-1, 'a knee against a statue'), to(137));
def(87, ch('Alcoves of busts and tapestries.', ['Use Sixth Sense', 105, SIX], ['You do not have it', 158, '!' + SIX]));
def(88, to(113));
def(89, fn('confiscate'), to(18));
def(90, ch('A jar of purple oil beside the bath.', ['Use Healing', 6, HEAL], ['Swallow some of the oil', 41], ['Rub some into your skin', 103], ['Ignore the oil', 71]));
def(91, fight(foe('Palace Gaoler', 14, 21), {win:65, winIn:4, winLate:180, unarmed:true, note:'You fight bare-handed.'}));
def(92, to(25));
def(93, ep(1, 'a drink of water'), ch('A table beneath a barred window.', ['Climb onto the table and look out', 155], ['Press on along the corridor', 182]));
def(94, to(81));
def(95, ch('You hide under the canopy of a skiff.', ['Use Mind Over Matter', 184, MOM], ['You do not have it', 56, '!' + MOM]));
def(96, ch('The channel divides.', ['Head west', 135], ['Go on south', 164]));
def(97, ch('A Yas lies coiled on the maces.', ['Attack the Yas', 194], ['Shut the lid and leave by the north door', 14]));
def(98, ch('A blowpipe firer and two trident guards.', ['Attack before he reloads', 168], ['Try to dodge the second dart', 118]));
def(99, ch('"Surrender, Lone Wolf."', ['Fight', 36], ['Surrender', 176]));
def(100, pickN('On the purple silk cloth', 2, [['Copper Key (Special Item)', special('Copper Key')], ['Prism (Backpack Item)', item('Prism')]]), to(57));
def(101, S['3'].s[0], note('A parchment gives today\'s number: 67.'), to(67));
def(102, pickN('On the two guards', 5, [['Sword', weapon('Sword')], ['Dagger', weapon('Dagger')], ['Warhammer', weapon('Warhammer')], ['6 Gold Crowns', gold(6)], ['Gaoler\'s Keys (Special Item)', special('Gaoler\'s Keys')]]), to(150));
def(103, ep(2, 'the larnuma oil'), to(71));
def(104, ch('A horseman blocks your way to the galley.', ['Attack the horseman', 20], ['Dive into the sea', 142], ['Surrender', 176]));
def(105, ch('A tiny lever inside the marble bust.', ['Pull the lever', 171], ['Close the head and go on', 158]));
def(106, fight(foe('Courier', 16, 23), {win:189, dn:[3, 2, 'You are on the ground'], note:'−2 Combat Skill for the first three rounds. You cannot evade.'}));
def(107, ch('The wound is healed.', ['Search the guards\' bodies', 102], ['Escape along the corridor', 150]));
def(108, ep(-2, 'the corrosive gas'), to(112));
def(109, ch('A hall full of mourners.', ['Enter the hall', 32], ['Head right for the archway', 169], ['Double back to the harbour', 129]));
def(110, fight(foe('Kwaraz', 19, 30), {win:40, mb4:1, note:'Mindblast adds 4, not 2. You cannot evade.'}));
def(111, gold(3, 'the armourer'), opt('A Copper Key (a Special Item).', ['Keep the Copper Key', special('Copper Key')]), ch('The forge room.', ['Use Tracking', 74, TRACK], ['Leave by the north door', 167], ['Leave by the west door', 44]));
def(112, ch('A stone walkway along the left wall.', ['Use Animal Kinship', 133, AK], ['Go on along the walkway', 64], ['Climb the narrow stair in the left wall', 116]));
def(113, ch('A dwelling with a fish sign, and the Hunted Lord tavern.', ['Use Healing', 53, HEAL], ['Enter the dwelling', 157], ['Enter the tavern', 188]));
def(114, to(90));
def(115, to(132));
def(116, ch('A dead end.', ['Search for a hidden exit', 33], ['Go back to the walkway', 64]));
def(117, to(176));
def(118, rnm('Pick a number: the second dart', [[2, HUNT], [1, WARM]], '+2 with Hunting; +1 with the rank of Warmarn or higher', [0, 3, 89], [4, 12, 21]));
def(119, fight(foe('Palace Gate Guardians', 16, 30), {win:137, safe:3, note:'Fight both as one enemy. You lose no Endurance in the first three rounds.'}));
def(120, to(22));
def(121, ch('Three Sharnazim block the tunnel.', ['Attack them', 60], ['Swim back across the vault', 84]));
def(122, ch('The iron-bound door is locked.', ['Use the Gaoler\'s Keys', 136, 'has:Gaoler\'s Keys'], ['You do not have them', 26, '!has:Gaoler\'s Keys']));
def(123, fight(foe('Sharnazim Underlord', 18, 28), {win:198, evade:{after:0, to:51}, note:'You may evade at any time through the trapdoor.'}));
def(124, to(18));
def(125, rnm('Pick a number: along the row of oars', [[2, HUNT]], '+2 with Hunting', [0, 3, 50], [4, 99, 191]));
def(126, ch('Two guards read a scroll at the open gate.', ['Use Camouflage and Hunting', 170, [CAM, HUNT]], ['Bribe the guards', 19], ['Attack them', 119]));
def(127, {t:'rn', q:'Pick a number: your run at the door (10 is added)', k:'p127', tbl:[[0, 9, [fn('door127')]]]});
def(128, ch('Twenty feet of sewage across the vault.', ['Use your Rope on the metal bar', 29, ROPE], ['Swim across', 84], ['Go back to the junction', 121]));
def(129, ch('Maouk and a dozen Sharnazim.', ['Stand and fight', 36], ['Surrender', 176]));
def(130, special('Herb Pad'), ep(1, 'the Herb Pad'), ch('You must hide.', ['Use Camouflage', 151, CAM], ['You do not have it', 15, '!' + CAM]));
def(131, pickN('On the dais', 6, [['Silver Comb', item('Silver Comb')], ['Hourglass', item('Hourglass')], ['Dagger', weapon('Dagger')], ['Healing Potion of Laumspur (+4 Endurance after a fight)', item('Potion of Laumspur')], ['Prism', item('Prism')], ['Food for 3 Meals', meals(3)]]), to(58));
def(132, ch('The sounds of a blacksmithy to the west.', ['Go west towards the noise', 195], ['Keep moving north', 30]));
def(133, ch('A dead end.', ['Search for a hidden exit', 33], ['Go back to the walkway', 64]));
def(134, to(95));
def(135, kofight(foe('Sharnazim Warrior', 17, 22), {win:130, csMod:-2, csWhy:'The noxious fumes', note:'−2 Combat Skill. Half the Endurance you lose comes back if you win; if you lose, turn to 161.'}));
def(136, ch('A guard at the armoury gates.', ['Use Camouflage', 186, CAM], ['Attack the guard', 178], ['Close the door and take the other passage', 93]));
def(137, meal({q:'You are hungry'}), ch('Two ways into the palace: the kitchens or the Vizu-diar.', ['Use Tracking or Sixth Sense', 37, TRACK + '|' + SIX], ['Enter through the kitchens', 66], ['Enter through the Vizu-diar', 149]));
def(138, ch('His sword clatters at your feet.', ['Pick up the sword', 4], ['Attack the other guard bare-handed', 91]));
def(139, to(94));
def(140, ch('A black leather-bound book on the workbench.', ['Open the book', 83], ['Search for your equipment', 181]));
def(141, ch('The trapdoor is beside you.', ['Roll to the trapdoor and escape', 51], ['Surrender', 10]));
def(142, ch('A Bloodlug jets towards you.', ['Use Animal Kinship', 134, AK], ['Fight it', 12], ['Evade it', 95]));
def(143, to(90));
def(144, to(174));
def(145, ch('A tunnel heads west.', ['Enter the new tunnel', 108], ['Go on north', 70]));
def(146, rnm('Pick a number: from pillar to pillar', [[-2, CAM + '|' + HUNT]], '−2 with Camouflage or Hunting', [-2, 2, 44], [3, 9, 190]));
def(147, ch('He means to betray you.', ['Stay in his house', 61], ['Escape by the window', 109]));
def(148, to(14));
def(149, ch('Doors east (a mortar and pestle) and west (an open book).', ['The east door', 57], ['The west door', 100]));
def(150, ch('Stairs to the east, a closed door to the west.', ['Go east to the stairs', 93], ['Go west to the door', 122]));
def(151, to(94));
def(152, rnm('Pick a number: round the tower on the ledge', [[2, HUNT], [2, SAV]], '+2 with Hunting; +2 more with the rank of Savant', [0, 2, 5], [3, 8, 38], [9, 13, 87]));
def(153, ch('Three ways out of the courtyard.', ['Use Tracking', 42, TRACK], ['The nail-studded gate', 75], ['The alley', 117], ['The path to the arch', 169]));
def(154, shop('The herb-mistress\'s list (Backpack Items, any number)', 179, [['Potion of Alether', 4, 'item'], ['Potion of Gallowbrush', 2, 'item'], ['Potion of Laumspur', 5, 'item'], ['Larnuma Oil', 3, 'item'], ['Tincture of Graveweed', 1, 'item'], ['Tincture of Calacena', 2, 'item']]));
def(155, to(182));
def(156, ch('The lock is joined to an alarm.', ['Use Mind Over Matter and Sixth Sense', 8, [MOM, SIX]], ['You do not have both', 98, 'notMS']));
def(157, ch('He points to a cellar door.', ['Hide in the cellar', 16], ['Go back to the plaza', 99]));
def(158, to(58));
def(159, ep(-2, 'the fall down the stairs'), fight(foe('Armoury Guard', 16, 22), {win:52, dn:[3, 2, 'You are on the ground'], note:'−2 Combat Skill for the first three rounds. You cannot evade.'}));
def(160, ch('Two ways into the Grand Palace.', ['The north gate', 126], ['The west arch', 79], ['Find another way in', 49]));
def(161, fn('half161'), to(69));
def(162, ep(-1, 'the scalding steam'), ch('A nest of Steamspiders.', ['Fight them (both arms)', [fight(foe('Steamspiders', 10, 35, {mbImmune:true}), {win:114, note:'Immune to Mindblast.'})], '!' + ARM], ['Climb past the nest', [{t:'rn', q:'Pick a number: the Endurance you lose climbing past (0 counts as 10)', zero10:true, k:'p162', tbl:[[1, 10, [fn('spid162')]]]}]]));
def(163, ch('Both guards turn their backs.', ['Use Sixth Sense', 144, SIX], ['Attack the guards', 174], ['Stay as you are', 18]));
def(164, ep(-1, 'the swarm of flies'), ch('An iron ladder to a stone trapdoor.', ['Climb the ladder', 31], ['Press on along the tunnel', 139]));
def(165, ch('The other guard claws at the door.', ['Attack him', 78], ['Overpower him and take him alive', 199]));
def(166, flag('arm'), note('Limbdeath: −3 Combat Skill and no shield until your arm is cured.'), to(55));
def(167, ch('Alcoves of busts and tapestries.', ['Use Sixth Sense', 105, SIX], ['You do not have it', 158, '!' + SIX]));
def(168, fight(foe('Vestibule Guard', 15, 23), {win:101, winIn:3, winLate:46, note:'Win in three rounds or less to turn to 101.'}));
def(169, ch('A stall of black sashes.', ['Buy a Black Sash for 2 Gold Crowns', [pay(2), special('Black Sash')], 'gold>=2'], ['Do not buy one', []]), ch('A notice on the tavern wall.', ['Read the poster', 88], ['Go on along the passage', 113]));
def(170, to(137));
def(171, ch('A secret passage with footprints in the dust.', ['Enter the secret passage', 148], ['Close the panel and go on', 158]));
def(172, to(16));
def(173, ch('North to the coast, south under the city, west towards the fresh water.', ['The north channel', 145], ['The south channel', 96], ['The west channel', 13]));
def(174, ch('His sword clatters at your feet.', ['Pick up the sword', 4], ['Attack the other guard bare-handed', 91]));
def(175, to(25));
def(176, to(69));
def(177, ch('Three Sharnazim come out of the sewer.', ['Attack them', 60], ['Climb the narrow stone stairs', 43]));
def(178, fight(foe('Armoury Guard', 16, 22), {win:[ch('The guard is dead.', ['Search his body', 52], ['Enter the armoury', 140])], note:'You cannot evade.'}));
def(179, ch('Maouk bars the street.', ['Attack Maouk', 197], ['Run back along the street', 92]));
def(180, iff(MB, [to(45)], [rnm('Pick a number: the thrown dagger', [[3, SIX + '|' + HUNT]], '+3 with Sixth Sense or Hunting', [0, 5, 120], [6, 12, 193])]));
def(181, ch('Steps up to an open door, and a wooden chest.', ['Climb the steps and enter the door', 14], ['Investigate the chest', 97]));
def(182, opt('A Spear on the rack.', ['Take the Spear', weapon('Spear')]), opt('A Broadsword on the rack.', ['Take the Broadsword', weapon('Broadsword')]), ch('A nail-studded door and a passage north.', ['Enter the passage', 132], ['Listen at the door', 115]));
def(183, ep(-2, 'a gash in your calf'), to(90));
def(184, to(153));
def(185, to(25));
def(186, ch('The guard is dead.', ['Search his body', 52], ['Enter the armoury', 140]));
def(187, to(17));
def(188, ch('The tavern counter.', ['You wear a Black Sash', 172, 'has:Black Sash'], ['You do not', 72, '!has:Black Sash']));
def(189, to(137));
def(190, fight(foe('Hammerfist the Armourer', 18, 30), {win:111, csMod:-2, csWhy:'The heat of the forge', note:'−2 Combat Skill.'}));
def(191, ch('The crew cannot sacrifice their families.', ['Surrender to Maouk', 176], ['Dive overboard', 142]));
def(192, ep(-2, 'the climb'), to(114));
def(193, ch('The guard is unarmed.', ['Attack him', 78], ['Overpower him and take him alive', 199]));
def(194, fight(foe('Yas', 14, 28), {win:35, mindCS:3, note:'It tries to hypnotize you: −3 Combat Skill unless you have Mindshield.'}));
def(195, ch('The forge: the bellows men leave by the north and west doors.', ['Follow the man to the north door', 11], ['Follow the man to the west door', 146], ['Attack the armourer', 190], ['Go back and take the other passage', 30]));
def(196, ch('Wine, meat and bread on the table.', ['Eat some of the food', 61], ['Leave by the window', 109]));
def(197, to(25));
def(198, rnm('Pick a number: Maouk\'s dart', [[3, HUNT]], '+3 with Hunting', [0, 6, 25], [7, 12, 141]));
def(199, ch('He says he knows nothing more.', ['Use Sixth Sense', 39, SIX], ['You do not have it', 9, '!' + SIX]));
def(200, note('Part Two of Shadow on the Sand begins.'), to(201));
const CSP = 'has:Crystal Star Pendant', CUBE = 'has:Black Crystal Cube', MSH0 = '!' + MSH;
def(201, ch('Two Drakkarim loose an Akataz at your throat.', ['Fight the creature', 273], ['Try to evade it and escape', 285]));
def(202, ch('The Dougga Market.', ['Investigate the stables', 309], ['Ask a merchant where Tipasa lives', 248], ['Leave by the street beyond', 386]));
def(203, to(221));
def(204, ch('The stone can banish Haakon.', ['Grab the stone and turn it on him', 268], ['Attack him with your weapon', 390]));
def(205, rn('Pick a number: the fall', [0, 4, 234], [5, 9, 293]));
def(206, note('Banedon takes Tipasa\'s diary.'), to(331));
def(207, pickN('On the guard', 2, [['8 Gold Crowns', gold(8)], ['Brass Whistle (Special Item)', special('Brass Whistle')]]), to(224));
def(208, ch('A vaxeler: his disease is highly contagious.', ['Give him your Oede herb', 321, 'has:Oede Herb'], ['Flee the cave with Banedon', 270]));
def(209, to(322));
def(210, ch('Banedon is close to collapse.', ['Use Healing', 377, HEAL], ['You do not have it', 339, '!' + HEAL]));
def(211, ep(2, 'the Kourshah'), ch('He offers you the bottle for 5 Gold Crowns.', ['Buy the Bottle of Kourshah', [pay(5), item('Bottle of Kourshah')], 'gold>=5'], ['Do not buy it', []]), ch('The goatherd\'s hut.', ['Ask him about Tipasa the Wanderer', 318], ['Leave and go on to Ikaresh', 272]));
def(212, iff(SOMM, [to(349)], [to(355)]));
def(213, to(361));
def(214, to(395));
def(215, ch('The garden door is locked; crossbowmen above.', ['Use the Copper Key', 246, 'has:Copper Key'], ['Climb over the door', 301, '!has:Copper Key'], ['Run back up and attack the guards', 375, '!has:Copper Key']));
def(216, ch('"Tefarim spies!"', ['Try to reason with them', 284], ['Run for your life', 340]));
def(217, to(343));
def(218, to(291));
def(219, ch('Haakon\'s laugh fills your mind with pain.', ['Mindshield', 253, MSH], ['No Mindshield', 369, MSH0]));
def(220, ch('Tracking: the path leads into the arboretum; the stairs to a private chamber.', ['Follow the path', 391], ['Climb the stairs to the portal', 352]));
def(221, ch('A flying ship comes out of the clouds.', ['You were once given a Crystal Star Pendant', 336, CSP], ['You were not', 275, '!' + CSP]));
def(222, rn('Pick a number: the Vordak searches', [0, 2, 378], [3, 9, 262]));
def(223, fight(foe('Crypt Spawn', 24, 40), {win:353, note:'You cannot evade.'}));
def(224, ch('The Itikar slashes at you.', ['Use Animal Kinship', 308, AK], ['Use the Onyx Medallion', 319, 'has:Onyx Medallion'],
  ['Neither: try to subdue it', [rnm('Pick a number: the Itikar', [[2, ASP]], '+2 with the rank of Aspirant or higher', [8, 11, 287], [4, 7, 240], [1, 3, 370], [0, 0, 257])], 'n224']));
def(225, ch('Kourshah, the lime-green wine.', ['Drink it', 211], ['Ask him where Tipasa can be found', 318]));
def(226, ch('You recover first.', ['Attack the guards (no wounds in the first two rounds)', [flag('s226'), to(334)]], ['Evade them up the stairs', 209]));
def(227, ch('"Alms for a poor widow?"', ['Stop and question her', 265], ['Go on your way', 388]));
def(228, ch('A latticed hut under the vines; a walkway to an open door.', ['Climb a vine to the walkway and the door', 352], ['Look for a way out at ground level', 332]));
def(229, drop('Black Crystal Cube'), rnm('Pick a number: the Cube explodes in your hand', [[3, SIX]], '+3 with Sixth Sense', [0, 6, 385], [7, 12, 251]));
def(230, end('dead', 'The pillar falls on you.'));
def(231, fight(foe('Drakkarim', 18, 34), {win:290, note:'Fight the two as one enemy. You cannot evade.'}));
def(232, end('dead', 'The axe strikes you down.'));
def(233, to(289));
def(234, ch('You climb out of the pool.', ['Use Tracking', 220, TRACK], ['Climb the stairs to the portal', 352], ['Follow the winding path', 391]));
def(235, ch('A man huddled under the rock bridge.', ['Use Healing', 344, HEAL], ['You do not have it', 208, '!' + HEAL]));
def(236, ch('The sentry is dead.', ['Search his body', 207], ['Hurry into the Itikar\'s pen', 224]));
def(237, ep(1, 'a cup of jala'), flag('soush'), to(376));
def(238, ep(-1, 'a wound to your forearm'), ch('An arch and a staircase.', ['Escape through the arch', 381], ['Escape by the stairs', 317]));
def(239, ch('The sentry by the tomb.', ['Use your Tincture of Graveweed', 260, 'has:Tincture of Graveweed'],
  ['Creep up and overpower him', [rnm('Pick a number: creeping up on the sentry', [[2, [HUNT, TRACK, CAM]], [3, GUARD]], '+2 with Hunting, Tracking and Camouflage together; +3 with the rank of Guardian or higher', [0, 4, 324], [5, 99, 303])], '!has:Tincture of Graveweed']));
def(240, fight(foe('Itikar', 17, 30), {win:217, foeTake:2, note:'Double the Endurance the Itikar loses. At 0 it is subdued.'}));
def(241, ch('A man invites you into his hut.', ['Use Sixth Sense', 365, SIX], ['Accept his invitation', 225], ['Decline and go on to Ikaresh', 272]));
def(242, rnm('Pick a number: hiding from the Vordak', [[2, CAM], [3, MSH]], '+2 with Camouflage; +3 with Mindshield', [0, 6, 262], [7, 99, 378]));
def(243, to(306));
def(244, fight(foe('Drakkarim Kraan-rider', 20, 28), {rounds:1, onRound:'cmp244', note:'One round only, then they are carried past. Who loses more?'}));
def(245, to(289));
def(246, ch('The enclosed garden.', ['Use Tracking', 220, TRACK], ['Climb the stairs to the portal', 352], ['Follow the winding path', 391]));
def(247, rn('Pick a number: across the hills', [0, 2, 337], [3, 9, 383]));
def(248, ch('He wants 5 Gold Crowns for a waistcoat first.', ['Buy the waistcoat', [pay(5), to(328)], 'gold>=5'], ['Do not buy it', 274]));
def(249, to(228));
def(250, ch('Banedon looks pale and weak.', ['Use Healing', 377, HEAL], ['You do not have it', 339, '!' + HEAL]));
def(251, ep(-6, 'the blue flame'), to(316));
def(252, ch('A bridge to the marble tower; a stair down to the garden.', ['Cross the bridge to the tower', 396], ['Go down the stairs', 215]));
def(253, fight(foe('Dhorgaan', 20, 40), {win:335, jmace:1, note:'+5 Combat Skill if you have a Jewelled Mace. You cannot evade.'}));
def(254, ep(-2, 'the jolt of the net'), ch('A dwarf is losing his fight; a Drakkar lands on the platform.', ['Help the dwarf', 280], ['Leap onto the platform', 361]));
def(255, opt('A Black Crystal Cube (a Special Item).', ['Take the Black Crystal Cube', special('Black Crystal Cube')]), to(228));
def(256, ch('She bites the coin and nods.', ['Ask if she is Soushilla', 307], ['Ask where Tipasa can be found', 314]));
def(257, end('dead', 'The Itikar dashes you against the wall.'));
def(258, to(267));
def(259, end('dead', 'Two crossbow bolts throw you onto the poisoned spikes.'));
def(260, drop('Tincture of Graveweed'), to(395));
def(261, end('dead', 'You smash into the salt-plain of Lake Inrahim.'));
def(262, ch('The Vordak points at your hiding place.', ['Draw your weapon and prepare to fight', 212], ['Try to escape', 393]));
def(263, to(216));
def(264, iff(MSH0, [ep(-2, 'the Vordak\'s Mindblast')]), iff(SOMM, [to(315)], [to(299)]));
def(265, ch('She wants money first.', ['Give her a Gold Crown', [pay(1), to(397)], 'gold>=1'], ['Give her nothing', 256]));
def(266, to(322));
def(267, ch('A Drakkar is about to strike Banedon.', ['Attack the Drakkar', 330], ['Do not attack', 394]));
def(268, to(400));
def(269, to(352));
def(270, fn('lose270'), to(241));
def(271, to(221));
def(272, ch('The eagle points three ways.', ['North to the Dougga Market', 376], ['West to the main square', 216], ['South along the Avenue of Eagles', 342]));
def(273, ep(-1, 'the Akataz\'s claws'), fight(foe('Drakkarim', 18, 35), {win:345, evade:{after:0, to:238}, note:'Fight them as one enemy. You may evade at any time into the passage.'}));
def(274, to(206));
def(275, rn('Pick a number: you fall from the dying Itikar', [0, 4, 374], [5, 8, 254], [9, 9, 261]));
def(276, ch('"Five Gold Crowns may refresh my memory."', ['Pay her 5 Gold Crowns', [pay(5), to(326)], 'gold>=5'], ['Leave the tavern', 202]));
def(277, to(352));
def(278, ep(-3, 'the blast'), ch('Haakon\'s laugh fills your head with pain.', ['Mindshield', 223, MSH], ['No Mindshield', 379, MSH0]));
def(279, ch('A bridge to the marble tower; the stair on down to the gardens.', ['Cross to the tower', 396], ['Go on down to the gardens', 215]));
def(280, fight(foe('Drakkar', 18, 25), {win:213, safe:1, note:'You lose no Endurance in the first round.'}));
def(281, opt('A Jewelled Mace (a Special Item).', ['Accept the Jewelled Mace', special('Jewelled Mace')]), to(241));
def(282, iff(MOM, [to(295)], [rnm('Pick a number: across the gangplank', [[2, HUNT + '|' + CAM], [3, WARM]], '+2 with Hunting or Camouflage; +3 with the rank of Warmarn or higher', [0, 4, 357], [5, 9, 389], [10, 99, 236])]));
def(283, ch('The dwarves are not offended.', ['Ask how they came to serve Banedon', 291], ['Bid them goodnight', 359]));
def(284, ep(-3, 'a rock to the head'), to(340));
def(285, ep(-2, 'a wound to your arm'), ch('An arch and a staircase.', ['Escape through the arch', 381], ['Escape by the stairs', 317]));
def(286, ch('A Drakkar guards the entrance to the Tomb.', ['Use Mind Over Matter', 214, MOM], ['You do not have it', 239, '!' + MOM]));
def(287, ep(-1, 'a blow from its beak'), to(343));
def(288, ch('A bolt glances off an invisible shield.', ['You were once given a Crystal Star Pendant', 399, CSP], ['You were not', 294, '!' + CSP]));
def(289, iff(SOMM, [to(311)], [to(219)]));
def(290, opt('A Black Crystal Cube (a Special Item).', ['Take the Black Crystal Cube', special('Black Crystal Cube')]), to(246));
def(291, to(359));
def(292, to(206));
def(293, end('dead', 'You fall into a toa tree and bleed to death.'));
def(294, to(323));
def(295, ch('The guard is dead.', ['Search his body', 207], ['Hurry into the Itikar\'s pen', 224]));
def(296, ch('Two Ikareshi invite you to share their pipe.', ['Accept', 362], ['Decline and go on along the avenue', 388]));
def(297, ep(-4, 'a deep chest wound'), ch('The guards attack.', ['Fight them', 334], ['Escape up the stairs', 209]));
def(298, to(289));
def(299, fight(und('Vordak', 17, 25), {win:203, mindCS:2, note:'Its Mindforce: −2 Combat Skill unless you have Mindshield. Immune to Mindblast. You cannot evade.'}));
def(300, ch('The Kraan-riders have gone.', ['You have a Black Crystal Cube', 229, CUBE], ['You do not', 247, '!' + CUBE]));
def(301, rnm('Pick a number: the crossbows fire', [[-2, GUARD], [-1, HUNT]], '−2 with the rank of Guardian or higher; −1 with Hunting', [-3, 4, 363], [5, 9, 259]));
def(302, ep(3, 'meat and marrow'), ch('A jug of Bor-brew?', ['Accept it', 392], ['Decline', 283]));
def(303, to(395));
def(304, end('dead', 'A volley of poison-tipped bolts kills you.'));
def(305, drop('Rope'), rn('Pick a number: the rope snaps', [0, 2, 293], [3, 9, 234]));
def(306, to(247));
def(307, to(314));
def(308, to(343));
def(309, to(206));
def(310, special('Copper Key'), opt('A Canteen of Water (a Backpack Item).', ['Take the Canteen', item('Canteen of Water')]), opt('A Broadsword.', ['Take the Broadsword', weapon('Broadsword')]), ch('The Drakkarim are coming down the stairs.', ['Leave by the north door', 246], ['Prepare to fight', 231]));
def(311, ch('The Sommerswerd stands upright in the floor.', ['Retrieve the Sommerswerd', 278], ['Move to a new hiding place', 350], ['Stay where you are', 230]));
def(312, iff(HUNT + '|' + SIX, [to(210)], [rn('Pick a number: the axe', [0, 4, 354], [5, 8, 371], [9, 9, 232])]));
def(313, ch('One sentry guards the Itikar\'s pen.', ['Use your Blowpipe and Sleep Dart', 325, ['has:Blowpipe', 'has:Sleep Dart']], ['You do not have them', 282, 'noBD']));
def(314, ch('"He is in the main square."', ['Use Sixth Sense', 358, SIX], ['You do not have it', 263, '!' + SIX]));
def(315, to(221));
def(316, fight(foe('Drakkar', 18, 26), {win:333, dn:[3, 2, 'The surprise of the attack'], note:'−2 Combat Skill for the first three rounds. You cannot evade.'}));
def(317, ch('A palace guard on the landing.', ['Attack him before he draws', 338], ['Barge him aside and climb on', 372]));
def(318, to(272));
def(319, to(343));
def(320, wmeal('A Meal in the wasteland'), to(286));
def(321, drop('Oede Herb'), ch('The vaxeler weeps for joy.', ['Ask him about Tipasa the Wanderer', 356], ['Leave the cave and go on to Ikaresh', 281]));
def(322, ch('A great kettledrum on the tower platform.', ['Push the drum down the stairs', 329], ['Go out onto the platform', 387]));
def(323, rn('Pick a number: towards the Dahir Pass', [0, 2, 250], [3, 9, 312]));
def(324, fight(foe('Drakkarim Sentry', 18, 25), {win:395}));
def(325, drop('Sleep Dart'), rnm('Pick a number: the Blowpipe', [[2, WS]], '+2 with Weaponskill (any weapon)', [0, 3, 384], [4, 99, 398]));
def(326, to(202));
def(327, to(221));
def(328, to(206));
def(329, ch('You are trapped on the platform.', ['Climb down with your Rope', 305, ROPE], ['You have no Rope', 387, '!' + ROPE]));
def(330, fight(foe('Drakkar', 18, 23), {win:243, rounds:2, after:394, note:'Win within two rounds, or turn to 394.'}));
def(331, note('The first number is the oases on the trail from Ikaresh to Bir Rabalou, the second the cities of Vassagonia, the third the islands off Cape Kabar. Look at the map of Vassagonia.'), {t:'num', q:'The three numbers, in order (a section number)', k:'n331', min:1, max:400, btn:'Turn to it'}, fn('code331'));
def(332, to(372));
def(333, iff(SOMM, [to(258)], [to(348)]));
def(334, iff('f:s226', [unflag('s226'), fight(foe('Tower Guards', 17, 32), {win:310, safe:2, evade:{after:0, to:209}, note:'Fight both as one enemy. You lose no Endurance in the first two rounds. You may evade at any time up the stairs.'})],
  [fight(foe('Tower Guards', 17, 32), {win:310, evade:{after:0, to:209}, note:'Fight both as one enemy. You may evade at any time up the spiral stairs.'})]));
def(335, ch('The glowing stone lies between you.', ['Use Sixth Sense', 204, SIX], ['Grab the stone', 268], ['Ignore it and attack Haakon', 390]));
def(336, rn('Pick a number: you fall from the dying Itikar', [0, 4, 374], [5, 8, 254], [9, 9, 261]));
def(337, ch('A man invites you into his hut.', ['Use Sixth Sense', 365, SIX], ['Accept his invitation', 225], ['Decline and go on to Ikaresh', 272]));
def(338, ch('The guard is gone over the wall.', ['Climb on to the walkway door', 372], ['Enter the door he came through', 279]));
def(339, to(302));
def(340, to(202));
def(341, S['310'].s[0], S['310'].s[1], S['310'].s[2], ch('The enemy are coming down the stairs.', ['Escape by the north door', 246], ['Stand and fight', 231]));
def(342, ch('An eating-house on the avenue.', ['Enter the eating-house', 296], ['Go on along the avenue', 227]));
def(343, ch('Kraan-riders close in. Look at the map.', ['Steer south towards the Dahir Pass', 264], ['Head east towards Chula', 244]));
def(344, ch('A vaxeler.', ['Give him your Oede herb', 321, 'has:Oede Herb'], ['Flee the cave', 270]));
def(345, ch('An arch and a staircase.', ['Escape through the arch', 381], ['Race up the stairs', 317]));
def(346, to(206));
def(347, to(221));
def(348, to(267));
def(349, to(228));
def(350, ep(-3, 'the shock wave'), fn('loseSomm'), ch('Haakon\'s laugh fills your head with pain.', ['Mindshield', 253, MSH], ['No Mindshield', 369, MSH0]));
def(351, ch('A wedding in the tavern.', ['Ask the old woman where Tipasa is', 276], ['Leave and go on along the street', 202]));
def(352, to(313));
def(353, fight(foe('Darklord Haakon', 28, 45), {win:400, mindCS:2, note:'−2 Combat Skill unless you have Mindshield. You cannot evade.'}));
def(354, ep(-2, 'the axe'), ch('Banedon is close to collapse.', ['Use Healing', 377, HEAL], ['You do not have it', 339, '!' + HEAL]));
def(355, fight(und('Vordak', 17, 26), {win:249, winIn:4, winLate:304, mindCS:2, note:'Its Mindforce: −2 Combat Skill unless you have Mindshield. Immune to Mindblast. Win in four rounds or less to turn to 249.'}));
def(356, flag('soush'), to(281));
def(357, fight(foe('Platform Sentry', 15, 23), {win:[ch('The sentry is dead.', ['Search his body', 207], ['Hurry into the Itikar\'s pen', 224])], csMod:-2, csWhy:'The unstable gangplank', onRound:'fall357', note:'−2 Combat Skill. If you pick a 1 in any round, you fall (turn to 293).'}));
def(358, ch('She is a fraud and runs off.', ['Go on along the Avenue of Eagles', 388], ['Back to the square, then north to the Dougga Market', 376], ['Back to the square, then west to the main square', 216]));
def(359, ep(2, 'a night\'s sleep'), to(300));
def(360, {t:'rn', q:'Pick a number: your reaction', k:'p360a', disc:[[1, HUNT]], addHint:'+1 with Hunting', tbl:[[0, 99, [{t:'rn', q:'Pick another number: theirs', k:'p360b', tbl:[[0, 9, [fn('duel360')]]]}]]]});
def(361, fight(foe('Drakkar', 18, 25), {win:288, rounds:3, after:382, note:'Win within three rounds, or turn to 382.'}));
def(362, ch('"1 Crown each."', ['Buy a cup of jala', [pay(1), to(237)], 'gold>=1'], ['Leave the eating-house', 388]));
def(363, ch('The enclosed garden.', ['Use Tracking', 220, TRACK], ['Climb the stairs to the portal', 352, '!' + TRACK], ['Follow the winding path', 391, '!' + TRACK]));
def(364, to(380));
def(365, ch('His friendship is genuine.', ['Enter his home', 225], ['Press on to Ikaresh', 272]));
def(366, end('dead', 'The crossbow bolts and the Drakkarim kill you.'));
def(367, ch('A sign points to the Dougga Market.', ['Follow the sign', 376], ['Go back to the fork and take the other street', 216]));
def(368, ep(-3, 'the axe in your calf'), ch('A bridge to the marble tower; a stair down to the garden.', ['Cross the bridge to the tower', 396], ['Go down the stair to the garden', 215]));
def(369, ep(-6, 'the psychic onslaught'), to(253));
def(370, ep(-3, 'the Itikar\'s talons'), fight(foe('Itikar', 17, 30), {win:217, foeTake:2, note:'Double the Endurance the Itikar loses. At 0 it is subdued.'}));
def(371, ep(-4, 'the axe in your side'), ch('Banedon is close to collapse.', ['Use Healing', 377, HEAL], ['You do not have it', 339, '!' + HEAL]));
def(372, ep(-1, 'a crossbow bolt'), iff(MOM, [to(269)], [rnm('Pick a number: you reach for the bolt', [[2, ASP]], '+2 with the rank of Aspirant or higher', [0, 3, 366], [4, 99, 277])]));
def(373, to(320));
def(374, ch('A dwarf is losing his fight; a Drakkar lands on the platform.', ['Help the dwarf', 280], ['Leap onto the platform', 361]));
def(375, fight(foe('Tower Guard', 17, 22, {mbImmune:true}), {win:396, note:'Immune to Mindblast.'}));
def(376, ch('A barracks and a tavern.', ['Enter the tavern', 351], ['Go on towards the Dougga Market', 202]));
def(377, to(339));
def(378, to(228));
def(379, ep(-6, 'the psychic onslaught'), to(223));
def(380, ep(-2, 'the hangover'), ch('The Kraan-riders have gone.', ['You have a Black Crystal Cube', 229, CUBE], ['You do not', 247, '!' + CUBE]));
def(381, rnm('Pick a number: the guard\'s axe', [[2, HUNT]], '+2 with Hunting', [0, 4, 368], [5, 11, 252]));
def(382, ch('The Drakkar falls from the platform.', ['You were once given a Crystal Star Pendant', 399, CSP], ['You were not', 294, '!' + CSP]));
def(383, ch('A cave with a sun-blistered plaque.', ['Investigate the cave', 235], ['Press on to Ikaresh', 272]));
def(384, to(282));
def(385, ep(-12, 'the exploding Cube'), to(316));
def(386, ch('An alley to a house with a blue door.', ['Use Tracking', 292, TRACK], ['Knock at the blue door', 206], ['Go on along the street', 346]));
def(387, fight(foe('Drakkarim', 17, 35), {win:341, evade:{after:0, to:205}, note:'Fight them as one enemy. The only way to evade is to jump from the tower.'}));
def(388, fn('shop', {items:[['Sword', 5], ['Dagger', 3], ['Broadsword', 9]], q:'The street vendor\'s swords and daggers', then:[ch('A fork with no signs.', ['Take the left street', 216], ['Take the right street', 367])]}));
def(389, fight(foe('Sentry', 15, 23), {win:[ch('The sentry is dead.', ['Search his body', 207], ['Hurry into the Itikar\'s pen', 224])]}));
def(390, end('dead', 'Haakon consumes you in blue flame.'));
def(391, ch('A figure in red leads the Drakkarim your way.', ['Kai rank of Warmarn or higher', 242, WARM], ['Not yet Warmarn', 222, '!' + WARM]));
def(392, rnm('Pick a number: the Bor-brew', [[-2, 'end<15'], [2, 'end>25'], [3, SAV]], '−2 if your Endurance is below 15; +2 if it is above 25; +3 with the rank of Savant', [-2, 6, 364], [7, 99, 218]));
def(393, iff(MSH0, [ep(-2, 'the Vordak\'s scream')]), fight(foe('Drakkar', 16, 25), {win:255, firstCS:-2, firstWhy:'His surprise attack', evade:{after:3, to:228}, note:'−2 Combat Skill in the first round. You may evade after three rounds.'}));
def(394, to(306));
def(395, ch('A stone door, a beam of light, and a triangular hollow in the wall.', ['Use your Prism', 233, 'has:Prism'], ['Use your Blue Stone Triangle', 245, 'has:Blue Stone Triangle'], ['You have neither', 298, ['!has:Prism', '!has:Blue Stone Triangle']]));
def(396, ch('Running feet on one of the spiral stairs.', ['Use Sixth Sense', 266, SIX], ['Go up the spiral stairs', 322], ['Go down the spiral stairs', 360]));
def(397, ch('She waits for your questions.', ['Ask if she is Soushilla (you have heard the name)', 307, 'f:soush'], ['Ask where Tipasa can be found', 314]));
def(398, ch('The guard is asleep.', ['Search his body', 207], ['Rush into the Itikar\'s pen', 224]));
def(399, to(323));
def(400, fn('backSomm'), special('Book of the Magnakai'), end('win', 'You carry the Book of the Magnakai out of the Tomb of the Majhan. Its wisdom will make you a Kai Grand Master.'));
const ARMOURY = {pick:4, title:'Equipment from Holmgard', hint:'Take up to four, as well as what you already carry (you may carry only two weapons: hand one in to take another). Leave a choice unused if you want fewer.', hintNew:'Take up to four. Leave a choice unused if you want fewer.', items:[
  ['Dagger', 'weapon'], ['Potion of Laumspur', 'pack', 0, 'restores 4 Endurance after a fight'], ['Sword', 'weapon'], ['Spear', 'weapon'], ['2 Special Rations', 'meals', 2, 'two Meals'], ['Mace', 'weapon'], ['Shield', 'special', 0, '+2 Combat Skill in combat'],
  ['Leave one choice unused', 'gold', 0], ['Leave another choice unused', 'gold', 0]]};
const SWORDS = ['Sword', 'Short Sword', 'Broadsword'];
const rul = (c, h, k) => ((h.F(c).rul || {})[k]) || 'a';
const packN = c => (c.inv || []).length + (+c.meals || 0);
const fnx = {
  track(c, st, f, h){ h.F(c).fl = f.yLost; },
  /* 20, 135: you win or evade: half the Endurance lost comes back (the contest rule has already given it all back on a win) */
  winHalf(c, s, h){ const l = +h.F(c).fl || 0; c.end = Math.max(1, +c.end - Math.ceil(l / 2)); h.say(c, `Half the Endurance you lost comes back (${c.end}).`); return []; },
  evHalf(c, s, h){ const l = +h.F(c).fl || 0, b = Math.floor(l / 2); if(b) h.chg(c, 'end', b, {why:'half the Endurance you lost'}); return []; },
  /* 161: they only meant to knock you out: half of what you lost comes back */
  half161(c, s, h){ c.end = Math.max(1, Math.floor(+c.end / 2)); h.say(c, `Half the Endurance you lost comes back (${c.end}).`); return []; },
  /* 19: two Backpack Items, not Meals */
  give2(c, s, h){ return fnx.giveN(c, 2); },
  give1(c, s, h){ return fnx.giveN(c, 1); },
  giveN(c, n){ if(n <= 0 || !(c.inv || []).length) return []; const L = [...new Set(c.inv)];
    return [ch(`Give the guards a Backpack Item (${n} to give)`, ...L.map(x => [x, n > 1 ? [drop(x), fn('give1')] : [drop(x)]]))]; },
  /* 40: one Backpack Item and all your gold */
  lose40(c, s, h){ if(+c.gold){ h.say(c, `Your pouch of ${c.gold} Gold Crowns is lost.`); c.gold = 0; } return packN(c) ? [lose(1, 'pack', 'One Backpack Item is lost: which?')] : []; },
  /* 58: the right number opens the door; any other sets off the alarm (98) */
  lock58(c, s, h){ return [to(+h.F(c).n58 === 67 ? 67 : 98)]; },
  /* 127: a pick + 10, no more than your Combat Skill, bursts the lock */
  door127(c, s, h){ const v = (+h.F(c).p127 || 0) + 10; h.say(c, `${v} against your Combat Skill of ${c.cs}.`); return v <= +c.cs ? [to(159)] : [ep(-1, 'a bruised shoulder'), to(93)]; },
  spid162(c, s, h){ const n = +h.F(c).p162 || 10; return [ep(-n, 'the Steamspiders\' bites'), to(114)]; },
  /* 69: all your Weapons, Special Items, gold and your Backpack are taken; 14 gives them back */
  confiscate(c, s, h){ const F = h.F(c); if(!F.conf){ F.conf = {w:(c.wpns || []).slice(), sp:(c.special || []).slice(), inv:(c.inv || []).slice(), m:+c.meals || 0, g:+c.gold || 0, pack:!F.noPack}; }
    c.wpns = []; c.special = []; c.inv = []; c.meals = 0; c.gold = 0; F.noPack = 1; h.say(c, 'Your Weapons, Special Items, Gold Crowns and Backpack are taken from you. They are noted, in case you find them.'); return []; },
  restore(c, s, h){ const F = h.F(c), K = F.conf; if(!K) return [note('Nothing of yours is here.')]; delete F.conf;
    const out = []; if(K.pack) out.push({t:'getPack'}); for(const w of K.w) out.push(weapon(w)); for(const x of K.sp) out.push(special(x)); for(const x of K.inv) out.push(item(x)); if(K.m) out.push(meals(K.m)); if(K.g) out.push(gold(K.g, 'your own pouch'));
    return [note('You find all your confiscated equipment.'), ...out]; },
  /* 331: the three numbers make a section; only the right one bears the footnote */
  code331(c, s, h){ const n = +h.F(c).n331; if(n === 373) return [to(373)];
    return [note(`Section ${n} bears no footnote: that is not the answer. Look at the map again.`), {t:'num', q:'The three numbers, in order (a section number)', k:'n331', min:1, max:400, btn:'Turn to it'}, fn('code331')]; },
  cmp244(c, st, f, h){ const v = x => typeof x === 'number' ? x : 99, e = v(f.last.eL), y = v(f.last.yL);
    return [to(y > e ? 347 : e > y ? 327 : 271)]; },
  fall357(c, st, f, h){ if(f.last && f.last.n === 1){ h.say(c, 'You picked a 1: you lose your balance.'); return [to(293)]; } },
  duel360(c, s, h){ const F = h.F(c), a = +F.p360a, b = +F.p360b; h.say(c, `Your number ${a}, theirs ${b}.`); return [to(b < a ? 226 : b > a ? 297 : 334)]; },
  /* 270: two Backpack Items; with none, a Weapon and a Special Item */
  lose270(c, s, h){ return packN(c) ? [lose(Math.min(2, packN(c)), 'pack', 'You lose two Backpack Items: which?')] : [lose(1, 'weapon', 'You lose a Weapon: which?'), lose(1, 'special', 'You lose a Special Item: which?')]; },
  loseSomm(c, s, h){ const S_ = c.special || [], i = S_.indexOf('Sommerswerd'); if(i >= 0){ S_.splice(i, 1); h.F(c).lostSomm = 1; h.say(c, 'The Sommerswerd is buried under the fallen stone.'); } return []; },
  backSomm(c, s, h){ if(h.F(c).lostSomm){ delete h.F(c).lostSomm; return [note('You dig the Sommerswerd out of the rubble.'), special('Sommerswerd')]; } return []; },
  /* a shop: buy what you can afford, then go on */
  shop(c, st, h){ const W = c.wpns || [], o = [];
    for(const [n, p, kind] of st.items){ const k = kind || 'weapon'; if(+c.gold < p) continue; if(k === 'weapon' && W.length >= 2) continue;
      const got = k === 'weapon' ? weapon(n) : k === 'special' ? special(n) : item(n);
      o.push([`Buy ${/^[AEIOU]/.test(n) ? 'an' : 'a'} ${n} for ${p} Gold Crown${p === 1 ? '' : 's'}`, [pay(p), got, fn('shop', {items:st.items, out:st.out, q:st.q, then:st.then})]]); }
    o.push(['That is all', st.then ? st.then : [to(st.out)]]);
    return [ch(st.q || 'What will you buy?', ...o)]; }
};
const WLIKE = ['Sommerswerd', 'Magic Spear', 'Bone Sword', 'Jewelled Mace'];
const book0 = {id:'lw:5', sys:'lw', aon:'05sots', title:'Shadow on the Sand', series:'Lone Wolf', start:'start', S, fn:fnx, discCount:5,
  kit:{wpns:[], special:['Map of Vassagonia'], inv:[], meals:0, gold0:10}, armoury:ARMOURY,
  carry:{pack:'reset', note:'Your Combat Skill, Endurance, Kai Disciplines, Weapons and Special Items carry over (not Backpack Items or Meals). In Holmgard you are given a map of the desert empire and a pouch of gold.'},
  oneOf:['Map of Vassagonia', 'Copper Key', 'Gaoler\'s Keys', 'Herb Pad', 'Black Sash', 'Brass Whistle', 'Black Crystal Cube', 'Book of the Magnakai'],
  stay:['25', '36', '60', '124', '161', '176'],
  itemSize:{'towel':2},
  alether:{item:'Potion of Alether', cs:2},
  rulings:[],
  startLine:'Sign the treaty of peace with the Zakhan of Vassagonia in Barrakeesh.',
  test(c, t){ const has = n => [].concat(c.inv || [], c.special || [], c.wpns || []).some(x => String(x).toLowerCase() === n.toLowerCase()), D = c.disc || [], F = c.sf || {};
    if(t === 'inv2') return (c.inv || []).length >= 2;
    if(t === 'notMS') return !(D.includes('Mind Over Matter') && D.includes('Sixth Sense'));
    if(t === 'n224') return !D.includes('Animal Kinship') && !has('Onyx Medallion');
    if(t === 'noBD') return !(has('Blowpipe') && has('Sleep Dart'));
    if(t === 'elix') return !!F.elix; },
  begin(c){ const F = (c.sf = c.sf || {}), D = (c.disc || []).length, M = c.maps || {};
    if(D >= 9) F.savant = 1; if(D >= 8) F.warmarn = 1; if(D >= 7) F.guardian = 1; if(D >= 6) F.aspirant = 1;
    if(((M.lw4 || {}).n || {})['308']) F.elix = 1;
    const Sp = c.special || []; while(Sp.filter(x => x === 'Shield').length > 1) Sp.splice(Sp.lastIndexOf('Shield'), 1); },
  /* 63: the wound bleeds until you swallow a Potion of Laumspur */
  onEnter(c, id){ const F = c.sf || {}; if(F.bleed && id !== '63') return [ep(-2, 'the poisoned wound')]; },
  extraWeapons(c){ return WLIKE.filter(w => (c.special || []).includes(w)); },
  wsAlias(c, w){ if(w === 'Sommerswerd' && SWORDS.includes(c.wsW)) return c.wsW; if(w === 'Magic Spear' && c.wsW === 'Spear') return 'Spear'; if(w === 'Jewelled Mace' && c.wsW === 'Mace') return 'Mace'; return null; },
  fightAdj(c, st, f, x, w){ const out = [], S_ = c.special || [], F = c.sf || {}, D = c.disc || [];
    if(w === 'Sommerswerd') out.push(['Sommerswerd', 8]);
    if(w === 'Jakan') out.push(['A bow is no use hand to hand', -4]);
    if(S_.includes('Silver Helm')) out.push(['Silver Helm', 2]);
    if(S_.includes('Shield') && w && !F.arm) out.push(['Shield', 2]);
    if(F.arm) out.push(['Limbdeath', -3]);
    if(st.mb4 && D.includes('Mindblast')) out.push(['The Kwaraz and Mindblast', 2]);
    if(st.jmace && S_.includes('Jewelled Mace')) out.push(['Jewelled Mace', 5]);
    if(st.dn && f && f.rnd < st.dn[0]) out.push([st.dn[2], -st.dn[1]]);
    return out; },
  foeMul(c, st, x, w){ if(st.parry1 && c.g && c.g.fight && c.g.fight.rnd === 1) return 0; return x && x.undead && w === 'Sommerswerd' ? 2 : 1; },
  use:{'Potion of Laumspur':{label:'Drink the Potion of Laumspur (+4 Endurance)', fight:false, ep:4, fn:(c, H) => { if((c.sf || {}).bleed){ delete c.sf.bleed; H.say(c, 'The Laumspur stops the poison in your wound.'); } }},
    'Larnuma Oil':{label:'Use the Larnuma Oil (+2 Endurance)', fight:false, ep:2}, 'Rendalim\'s Elixir':{label:'Drink Rendalim\'s Elixir (+6 Endurance)', fight:false, ep:6},
    'Oede Herb':{label:'Swallow the Oede herb (+10 Endurance)', fight:false, ep:10}, 'Bottle of Kourshah':{label:'Drink the Kourshah (+4 Endurance)', fight:false, ep:4}},
  statusLines(c){ const L = [], F = c.sf || {}; if((c.special || []).includes('Sommerswerd')) L.push(['Sommerswerd', '+8 Combat Skill when you fight with it']); if(F.arm) L.push(['Limbdeath', 'one arm is useless: −3 Combat Skill, no shield, until you find Oede']); if(F.bleed) L.push(['Wound', 'you lose 2 Endurance in each section until you swallow a Potion of Laumspur']); if(F.conf) L.push(['Confiscated', 'your equipment was taken from you']); return L; }
};
window.BOOKS.lw5 = book0;
})();
