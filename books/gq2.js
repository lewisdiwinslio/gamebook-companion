/* J. H. Brennan, The Den of Dragons (GrailQuest 2, 1984). Sections 1 to 173, Merlin's Route Map, Stonemarten Village
   (the village map is a choice of its numbered places), Dragon Cavern, and the Dreamtime (d2 to d12). Game mechanics only:
   no text from the book is reproduced here; read each section in your copy. Step types are run by gqg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const PG={"1": 15, "2": 15, "3": 15, "4": 17, "5": 25, "6": 25, "7": 25, "8": 26, "9": 26, "10": 26, "11": 26, "12": 27, "13": 27, "14": 28, "15": 28, "16": 28, "17": 29, "18": 29, "19": 29, "20": 30, "21": 30, "22": 30, "23": 31, "24": 31, "25": 32, "26": 33, "27": 33, "28": 33, "29": 34, "30": 34, "31": 34, "32": 34, "33": 34, "34": 35, "35": 35, "36": 35, "37": 35, "38": 36, "39": 36, "40": 37, "41": 37, "42": 38, "43": 39, "44": 39, "45": 39, "46": 39, "47": 40, "48": 41, "49": 41, "50": 42, "51": 42, "52": 43, "53": 43, "54": 43, "55": 43, "56": 44, "57": 44, "58": 45, "59": 45, "60": 46, "61": 46, "62": 47, "63": 47, "64": 48, "65": 48, "66": 49, "67": 49, "68": 49, "69": 49, "70": 49, "71": 49, "72": 50, "73": 50, "74": 50, "75": 50, "76": 51, "77": 51, "78": 51, "79": 52, "80": 52, "81": 52, "82": 53, "83": 53, "84": 53, "85": 54, "86": 54, "87": 55, "88": 56, "89": 56, "90": 56, "91": 56, "92": 58, "93": 58, "94": 58, "95": 59, "96": 60, "97": 61, "98": 61, "99": 61, "100": 62, "101": 63, "102": 64, "103": 64, "104": 65, "105": 65, "106": 65, "107": 66, "108": 67, "109": 67, "110": 67, "111": 67, "112": 67, "113": 67, "114": 68, "115": 69, "116": 69, "117": 70, "118": 70, "119": 71, "120": 71, "121": 74, "122": 74, "123": 75, "124": 75, "125": 75, "126": 75, "127": 76, "128": 77, "129": 77, "130": 77, "131": 79, "132": 79, "133": 79, "134": 80, "135": 81, "136": 81, "137": 81, "138": 82, "139": 82, "140": 83, "141": 83, "142": 84, "143": 84, "144": 85, "145": 85, "146": 85, "147": 85, "148": 85, "149": 85, "150": 86, "151": 86, "152": 87, "153": 87, "154": 88, "155": 88, "156": 88, "157": 89, "158": 89, "159": 89, "160": 89, "161": 92, "162": 92, "163": 93, "164": 93, "165": 93, "166": 94, "167": 95, "168": 95, "169": 95, "170": 95, "171": 96, "172": 96, "173": 98}; PG.start = 14; PG.route = 23; PG.village = 3; PG.mx = 69;
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const lp = (n, why) => ({t:'lp', n, why}), half = why => ({t:'lp', half:true, why}), full = why => ({t:'lp', full:true, why});
const gold = (n, why) => ({t:'gold', n, why});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k}), pflag = (k, v) => ({t:'pflag', k, v});
const exp = (n, why) => ({t:'exp', n, why});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const roll = (q, n, rows, o) => Object.assign({t:'roll', q, n, tbl:(rows||[]).map(r => [r[0], r[1], A(r[2])])}, o||{});
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes}, o||{}); for(const k of ['win','lose','ko','ghost']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee) f.flee = [f.flee[0], A(f.flee[1])]; return f; };
const fr = (y, n, q) => ({t:'fr', y:A(y), n:A(n), q});
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const die = x => ({t:'die', x});
const secret = (q, too, no) => ({t:'secret', q, to:String(too), no:A(no)});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const DEATH = [die()];
const RABBITWIN = () => ch('The White Rabbit is dead.', ['Return to 65 and think again', 65], ['Return to 11, where you will find a second White Rabbit', 11]);
const PITOUT = () => iff('has:Rope|has:Climbing spikes', [note('With your climbing equipment you climb out of the pit.'), to('village')], [die('With no climbing equipment you are stuck in the pit until you starve.')]);
const WAYS102 = () => ch('The Wraith is gone. Which exit?', ['South', 108], ['North-west', 99], ['East', 112]);
const WAYS130 = () => ch('Two passages lead out of the cave.', ['To 138', 138], ['To 128', 128]);
const SNAKE = (lo, hi, after) => iff('has:Snake Venom Antidote', [drop('Snake Venom Antidote'), note('The snake bites you, but your Snake Venom Antidote neutralizes the poison.'), ...after],
  [iff('f:pip', [unflag('pip'), note('The snake bites you, but your P.I.P. spell makes you immune.'), ...after],
    [roll(`The snakebite: ${lo} to ${hi} and it is lethal`, 2, [[lo, hi, DEATH], [hi + 1, 12, after]])])]);
const DREAM = {noArmour:true, noWeapons:true};
const WAKE = [fn('dreamBack')];
def('d2', fight([{n:'Brain Teaser', lp:15, auto:5}], {first:'foe', fr:false, you:DREAM, note:'Each pass it makes costs you 5 LIFE POINTS. Fight quickly!', win:WAKE}));
def('d3', roll('The Vampire\u2019s STRENGTH', 2, [], {k:'vstr', luck:false}), roll('Your STRENGTH', 2, [], {k:'mstr'}), fn('vampChase'));
def('d4', roll('Which chalice? More than 6 and you choose the wine', 2, [[2, 6, [roll('The poison', 2, [], {hurt:true, why:'the poison'}), ...WAKE]], [7, 12, WAKE]]));
def('d5', roll('Do you fall? Under 6 and down you go', 2, [[2, 5, [roll('Solid ground or the moat? Under 6 is solid ground', 2, [[2, 5, [lp(-10, 'the fall'), ...WAKE]], [6, 12, [roll('Can you swim? Under 6 and you drown', 2, [[2, 5, [die('You drown in the moat.')]], [6, 12, WAKE]])]]])]], [6, 12, WAKE]]));
def('d6', roll('How many bees sting you?', 1, [], {hurt:true, why:'bee stings'}), ...WAKE);
def('d7', roll('Does the goat like celery? Under 6 and he does', 1, [[1, 5, [lp(-5, 'the goat'), ...WAKE]], [6, 6, WAKE]]));
const JOUST = first => fight([{n:'the Black Knight', lp:25, arm:6, dmg:10}], {first, fr:false, you:{noWeapons:true, dmg:12, arm:5, noArmour:true}, note:'Your armor takes 5 off his damage; his takes 6 off yours. His lance adds 10, yours 12.', win:WAKE});
def('d8', roll('King Arthur decides who strikes first: 2 to 6, the Black Knight', 2, [[2, 6, [JOUST('foe')]], [7, 12, [JOUST('you')]]], {luck:false}));
def('d9', roll('Which casket do you open?', 1, [[1, 3, [note('A magical dagger dispatches the Sleep Monster.'), ...WAKE]], [4, 6, [note('Sleep gas: you must Sleep again.'), fn('sleepAgain')]]]));
def('d10', fn('ogre'));
def('d11', roll('How many days in the dungeon?', 1, [], {hurt:true, why:'days without food or water'}), ...WAKE);
def('d12', roll('Waves of blue fire left to the Sorcerer', 1, [], {k:'swaves', luck:false}), roll('Waves left to you', 1, [], {k:'mwaves'}), fn('waves'));
const cast = (k, q, y, n, no, noq) => ({t:'cast', k, q, y:A(y), n:A(n), no:no == null ? undefined : A(no), noq});
const sp = (n, why) => ({t:'fn', f:'silver', n, why});
const VIL = to('village');
const BACKMAP = ['Return to the village map', 'village'];
const ROUTE = to('route');
const MX = to('mx');   /* the three ways out of the Minotaur's cave */

def('start', note('Merlin calls you into his crystal cave.'), iff('f:carried', [note('You have adventured through The Castle of Darkness.'), to(1)], [to(2)]));
def(1, item('Excalibur Junior', 'Dragonskin jacket'), note('Excalibur Junior: 4 or more to hit, +5 damage. The dragonskin jacket takes 4 off any damage done to you.'), to(3));
def(2, item('Excalibur Junior'), note('Excalibur Junior: 4 or more to hit, +5 damage.'), to(4));
def(3, iff('has:globule wand', [roll('How many globules are in the wand for this adventure?', 1, [], {k:'globs', luck:false}), fn('globs')]),
  note('What you brought from the Castle of Darkness is already in your Quest Journal.'), to(4));
def(4, roll('Merlin\u2019s magic dice: every point is a Gold Piece', 2, [], {k:'gp', luck:false}), fn('gp'),
  {t:'shop', q:'Merlin\u2019s two lists: buy your equipment, weapons and armour', done:'Take the spell book and the map'},
  note('Pip\u2019s First Spell Book: each spell may be thrown three times (Invisibility once), costs 3 LIFE POINTS a throw (Invisibility 15), and works on 7 or more. Throw them from the fight, or from your Quest Journal.'),
  ROUTE);
def('route', ch('Merlin\u2019s Route Map to Dragon Cavern: pick a route from the X where Wandering Wanda stands.', ['The route to Section 21', 21], ['The route to Section 65', 65], ['The route to Section 58', 58], ['The route to Section 155', 155]));

/* the wood */
def(5, roll('Is there any way out of here?', 2, [[2, 6, 31], [7, 12, 17]]));
def(6, iff('f:rabbitBack', [unflag('rabbitBack')], [fn('freshRabbit')]),
  iff('f:rabbitDead', [unflag('rabbitDead'), note('The White Rabbit is dead.'), RABBITWIN()],
  [fight([{n:'White Rabbit', lp:25, hit:5, dmg:3, keep:'rabbit'}], {you:{add:-2}, note:'Your gammy leg takes 2 off every roll you make. If it strikes you three times in a row, its fangs poison you.',
    row:{n:3, to:26, why:'Its fangs are poisoned!'}, flee:['Run', [to(5)]], win:[RABBITWIN()]})]));
def(7, ch('The chasm: how will you cross it?', ['Cut down a tree with your axe for a bridge', 35, 'has:Axe|has:Battleaxe'], ['Climb down the cliff with rope or spikes', 27, 'has:Rope|has:Climbing spikes'], ['You have neither: back to the chasm', 21, ['!has:Axe', '!has:Battleaxe', '!has:Rope', '!has:Climbing spikes']]));
def(8, to(42));
def(9, ch('A tiny man in brown and green would like a morsel of your grub.', ['Share your rations with him', 36], ['Keep the food for yourself, politely', 22]));
def(10, note('The village has no way out.'), VIL);
def(11, ch('A clearing with an oak, a hillock and a white Rabbit.', ['Chat up the Rabbit', 6], ['Sit under the tree for a little think', 46]));
def(12, flag('stoneMagic'), to(23));
def(13, ch('A shimmering doorway, two metres high.', ['Enter the shimmering doorway', 10], ['Walk carefully round it', 33]));
def(14, fn('dead14'));
def(15, note('Your weapons are no good against the Stone Man. You lose the incentive: he strikes first.'), flag('stoneLate'), to(19));
def(16, roll('Lost in the fog: which way?', 2, [[2, 4, 5], [5, 7, 8], [8, 12, 64]]));
def(17, roll('Still lost', 2, [[2, 6, 73], [7, 12, 82]]));
def(18, roll('The jump across the chasm', 2, [[2, 6, 14], [7, 12, 85]]));
def(19, ch('The Stone Man swings his stone sword: kill or be killed.', ['Fight him with weapons', 15, '!f:stoneLate'], ['Use magic', 12], ['Use a magical weapon (like EJ)', 32, 'has:Excalibur Junior']));
def(20, ch('The old stables.', ['Spend a little time searching', 71], BACKMAP));
def(21, ch('A chasm cuts across the path: sixty metres down, five or six across.', ['Use your rope, climbing spikes or axe', 7, 'has:Rope|has:Climbing spikes|has:Axe|has:Battleaxe'], ['Try jumping across', 18], ['Look for a way across through the forest', 5]));
def(22, ch('The little man suggests you try 29.', ['Take his advice', 29], ['Make your own way', 19]));
def(23, iff('f:stoneMagic', [unflag('stoneMagic'), fight([{n:'Stone Man', lp:28, hit:8, dmg:4, spellOnly:true}], {first:'f:stoneLate', fr:false, note:'Only magic harms him: spells, Lightning Bolts and Fireballs.', win:37})],
  [fight([{n:'Stone Man', lp:28, hit:8, dmg:4}], {first:'f:stoneLate', fr:false, you:{only:'ej', dmg:-4}, note:'Excalibur Junior works here, but takes 4 off any damage he causes.', win:37})]));
def(24, fight([{n:'the Phantom of the Village Church', lp:30, hit:5, dmg:3, id:'phantom'}], {fr:false, win:87}));
def(25, ch('The volcanic wasteland: only two routes are open.', ['North', 62], ['North-east', 84]));
def(26, iff('f:pip', [unflag('pip'), note('Your P.I.P. spell makes you immune to the poison.'), flag('rabbitBack'), to(6)]), roll('Poisoned by the Rabbit\u2019s fangs', 2, [[2, 4, DEATH], [5, 8, [note('You are naturally immune.'), flag('rabbitBack'), to(6)]], [9, 9, [note('The White Rabbit dies of an allergic reaction from biting you.'), flag('rabbitDead'), flag('rabbitBack'), to(6)]],
  [10, 12, [half('the poison'), note('You fall unconscious; the Rabbit drags you into the wood.'), to(5)]]]));
def(27, ch('The sheer cliff: go ahead with the climb?', ['Climb', [roll('The climb', 2, [[2, 8, 49], [9, 12, 59]])]], ['Think again', 7]));
def(28, roll('Turning to stone in the stone garden', 2, [[2, 6, 67], [7, 10, 70], [11, 12, 75]]));
def(29, note('You are right back at the start, with Wandering Wanda staring at you.'), ROUTE);
def(30, roll('The ruined watchtower', 2, [[2, 6, 80], [7, 12, 88]]));
def(31, roll('Nope, still lost', 2, [[2, 6, 17], [7, 12, 73]]));
def(32, to(23));
def(33, to(125));
def(34, to(91));
def(35, roll('Is there a suitable tree near enough?', 2, [[2, 6, 21], [7, 12, 85]]));
def(36, ch('He asks if you are on your way to Dragon Cavern.', ['Tell him where you are headed', 56], ['Keep your business to yourself', 22]));
def(37, to(13));
def(38, ch('A deserted cottage, and a back door!', ['Go through the back door', 92], BACKMAP));
def(39, roll('The Gnome\u2019s price for Question 1 (the way to Dragon Cavern): ten Gold Pieces a point', 2, [], {k:'q1', luck:false}),
  roll('The price for Question 2 (a way out of the village)', 2, [], {k:'q2', luck:false}), fn('gnome'));
def(40, to(100));
def(41, ch('The bright green creature with purple teeth and a dagger in each hand eyes you hungrily.', ['Give it your spare food pack', [fn('dropFood'), note('It will have indigestion for a long time.'), VIL], 'food>=2'],
  ['Fight it', [fight([{n:'the creature', lp:15, id:'creature'}], {win:[item('Dagger', 'Dagger'), sp(10, 'in its pouch'), note('You may keep its two daggers.'), VIL]})]]));
def(42, note('You have come full circle, back to where you started.'), ROUTE);
def(43, ch('This cottage has a back door!', ['Go through the back door', 92], BACKMAP));
def(44, roll('The spikes in the pit: 2 to 6 and one skewers you', 2, [[2, 6, [roll('The damage', 2, [], {hurt:true, why:'the spikes'}), iff('f:pip', [note('Your P.I.P. spell protects you from the poison.'), unflag('pip')], [roll('Are you immune to the poison? 2 to 6 and it does no more harm', 2, [[7, 12, DEATH]])]), PITOUT()]], [7, 12, [PITOUT()]]]));
def(45, VIL);
def(46, ch('The Druid Oak points a branch north-east.', ['Trust the tree', 77], ['Go back to the clearing', 11]));
def(47, ch('THE CRYPT OF THE FIEND (Please Knock).', ['Enter the Crypt of the Fiend', 107], BACKMAP));
def(48, DEATH);
def(49, DEATH);
def(50, fight([{n:'Wolf', lp:31, dmg:3, arm:1, id:'wolf50'}], {first:'foe', win:[gold(100, 'a casket in the cottage'), VIL]}));
def(51, ch('A funny little secret passage.', ['Explore the secret passage', 90], BACKMAP));
def(52, roll('The creepers: can you get your sword arm free?', 2, [[2, 6, DEATH], [7, 12, [note('You hack the creepers to pieces.'), VIL]]]));
def(53, roll('Roll again, and do it right this time', 2, [[2, 6, 73], [7, 12, 17]]));
def(54, ch('A musty grain store.', ['Explore the store thoroughly', 104], BACKMAP));
def(55, ch('\u2018Halt, Varlet!\u2019 A figure in jet-black armour.', ['You have travelled through the Wizard Ansalom\u2019s Dark Castle', 96, 'f:carried'], ['Speak politely, and retreat to your map', 'village'], ['Challenge the Black Knight to battle', 118]));
def(56, to(13));
def(57, ch('Six black-clad Monks: \u2018Come with us, little adventurer, and stay with us forever.\u2019', ['Stay with them forever', 110], ['Run, back to your map', 'village'],
  ['Fight the four Martial Monks', [fight([1, 2, 3, 4].map(i => ({n:`Martial Monk ${i}`, lp:25, hit:4, dmg:3, id:'monk' + i})), {first:'foe', fr:false, note:'All four strike before you can strike back.', win:94})]]));
def(58, roll('The village never comes nearer: is there some way in?', 2, [[2, 4, 9], [5, 8, 13], [9, 12, 19]]));
def(59, roll('Swim the raging torrent', 2, [[2, 6, 68], [7, 12, [flag('swim'), to(78)]]]));
def(60, ch('A Water Weird in the well: only P.A.D. or P.O.W. can harm it.', ['Throw P.A.D.', [cast('pad', 'Throw P.A.D. at the Water Weird', [note('The Water Weird dies.'), VIL], DEATH)], 'spl:pad'],
  ['Throw P.O.W.', [cast('pow', 'Throw P.O.W. at the Water Weird', [note('The Water Weird dies.'), VIL], DEATH)], 'spl:pow'], ['You have no such spell left', DEATH, ['!spl:pad', '!spl:pow']]));
def(61, full('the cottage that feels nice'), fn('cure61'), note('You may come back here after any Section to be restored again, while you are in the village.'), VIL);
def(62, DEATH);
def(63, full('the Old Residenter\u2019s stew'), fn('cureStew'), iff('has:Cooking utensils', [item('bowl of Residenter stew'), note('You carry a bowl of stew away in your cooking utensils: eat it later to be restored to full (see your Quest Journal).')]), VIL);
def(64, to(58));
def(65, ch('The edge of a dark, brooding wood.', ['Enter the wood', 5], ['Trudge back and pick a new route from the X', 'route']));
def(66, to(41));
def(67, fight([{n:'Stone Monster', lp:18, hit:7, id:'stonemon'}], {first:'you', fr:false, you:{hit:8, dmg:-1}, note:'Half turned to stone, you need 8 to hit, and the stone takes 1 off your damage.', win:[note('You stagger out of the stone garden and the paralysis leaves you.'), VIL]}));
def(68, DEATH);
def(69, to(41));
def(70, note('At the edge of the garden the monster freezes and you stop turning to stone.'), VIL);
def(71, item('horseshoe'), VIL);
def(72, VIL);
def(73, fn('troll73'), to(11));
def(74, to(41));
def(75, DEATH);
def(76, DEATH);
def(77, to(21));
def(78, roll('The climb up the far cliff', 2, [[2, 9, 85], [10, 12, 76]]));
def(79, to(41));
def(80, ch('Steep stone steps lead down to an underground corridor.', ['Follow the corridor', [fn('leaveVillage'), to(25)]], BACKMAP));
def(81, full('the magical refuge'), fn('back81'));
def(82, fight([{n:'the whistling Wolf', lp:15, id:'wolf82'}], {note:'His teeth are blunt: no more damage than the dice show.', win:11}));
def(83, to(41));
def(84, to(95));
def(85, to(16));
def(86, pflag('ejDragon'), note('From now on Excalibur Junior scores +10 damage against dragons.'), VIL);
def(87, item('Tinglering'), note('The Phantom\u2019s ring: a tinglering, stuck on your finger.'), VIL);
def(88, DEATH);
def(89, to(41));
def(90, ch('EJ: \u2018Don\u2019t go in there or it\u2019s Section 14 for sure.\u2019', ['Back to the village map, as EJ urges', 'village'], ['Ignore EJ and step through', 86]));
def(91, note('Long John Cedric mutters one word: \u2018Dragons...\u2019'), VIL);
def(92, fn('leaveVillage'), to(8));
def(93, note('The Gnome: the trap door in the ruined tower at 30 leads to the path to Dragon Cavern.'), iff('f:gnome2', [unflag('gnome2'), to(113)]), VIL);
def(94, roll('Search the Abbey', 2, [[2, 4, 115], [5, 8, 119], [9, 12, 106]]));
def(95, to(108));
def(96, item('Ethelbert\u2019s scroll about the Cavern'), to(101));
def(97, note('You are immune to this poison.'), VIL);
def(98, ch('A party of Rock Trolls marches through the cavern.', ['Throw Invisibility and creep past to the northern passage', [cast('invis', 'Throw Invisibility (once in this adventure)', 99, 98)], 'spl:invis'],
  ['Introduce yourself', 103], ['Hack them to bits', [fight([1, 2, 3, 4, 5, 6].map(i => ({n:`Rock Troll ${i}`, lp:10, dmg:2, arm:1, id:'troll' + i})), {first:'you', note:'They have not seen you: you strike first, then each strikes back in turn.', win:99})]]));
def(99, ch('The cavern of dragon droppings.', ['West', 98], ['North', 105], ['Try to shift the boulder to the east', [flag('boulder99'), roll('Shift the boulder? 7 or more', 2, [[2, 6, [note('It won\u2019t shift.'), to(99)]], [7, 12, 102]])], '!f:boulder99'],
  ['Hurl a Fireball at the boulder', [fn('fireball', {y:[note('The boulder crumbles to dust.'), to(102)], n:[to(99)]})], 'fb>0'], ['Search the heap of dragon dung', 111, '!seen:111']));
def(100, iff('f:pip', [unflag('pip'), note('Your P.I.P. spell makes you immune.'), to(97)], [roll('The food is poisoned!', 2, [[2, 6, 97], [7, 12, 109]])]));
def(101, note('Ethelbert\u2019s description of Dragon Cavern.'), VIL);
def(102, lp(-10, 'the Wraith\u2019s touch'), fight([{n:'Wraith', lp:25, dmg:3, spellOnly:true, id:'wraith'}], {fr:false, note:'Weapons do it no harm: only spells, Lightning Bolts and Fireballs.', win:[WAYS102()]}));
def(103, roll('Will the Trolls let you past?', 2, [[2, 9, [note('They are beyond all reasoning.'), to(98)]], [10, 12, 99]]));
def(104, fight([{n:'the Irish Wolfrat', lp:25, hit:5, dmg:2, id:'rat'}], {disease:'disease', note:'Its bite carries disease: if it strikes you even once, you must be healed before you leave the village.', win:[VIL]}));
def(105, ch('A branch passage on your right.', ['Enter the cavern', 114], ['Take the corridor to your right', 120]));
def(106, item('part of a map of Dragon Cavern'), note('This copy of the book does not include the map printed opposite. Your own map in this app grows as you go.'), VIL);
def(107, ch('WHAT\u2019S THE DIFFERENCE BETWEEN A DUCK? Speak your answer aloud.', ['\u2018That\u2019s a stupid riddle\u2019', 116], ['\u2018I don\u2019t know\u2019', 121], ['\u2018One of its legs are both the same\u2019', [exp(1, 'the riddle solved'), to(122)]]));
def(108, ch('The cavern of bones: three exits on the northern wall. There is no turning back.', ['Left-hand exit', 98], ['Right-hand exit', 99], ['Centre exit', 102]));
def(109, DEATH);
def(110, DEATH);
def(111, item('Tinglering'), note('A second tinglering, stuck on your left hand.'), to(99));
def(112, ch('A vast underground lake and a leaky rowboat.', ['Swim the lake', 123, 'f:swim'], ['Risk the rowboat', 117]));
def(113, note('The Gnome: cottages 38 and 43 have back doors that lead beyond the stockade.'), VIL);
def(114, DEATH);
def(115, item('Ethelbert\u2019s scroll of the route'), note('Ethelbert\u2019s route: the ruined tower at 30, the trap door in the rubble, the steps down, and on to the lava wasteland.'), VIL);
def(116, ch('The Fiend demands that you draw his portrait.', ['Draw it on a sheet of paper, then hand it over', 127]));
def(117, roll('Across the lake in the leaky rowboat', 2, [[2, 4, 124], [5, 12, 132]]));
def(118, note('It is King Pellinore. You back out, apologising profusely.'), VIL);
def(119, note('Nothing at all.'), VIL);
def(120, fight([{n:'the Minotaur', lp:10, koAt:-1}], {first:'roll', fr:false, noKO:true, lossTo:10, you:{noWeapons:true, noArmour:true}, note:'A token fist fight, no weapons: both of you need 6 to hit, and the first to knock off 10 LIFE POINTS wins.', win:126, ko:133}));
def(121, note('The Fiend slams down his coffin lid.'), VIL);
def(122, item('snuffbox of healing snuff'), note('Two dice twice of LIFE POINTS back, once in any Section; a second pinch in the same Section sends you to 14 (see your Quest Journal).'), VIL);
def(123, fight([{n:'a very large Fish', lp:10, id:'fish'}], {fr:false, you:{noWeapons:true, noArmour:true}, rounds:{n:3, then:DEATH, why:'Three rounds under water: you drown.'}, note:'Bare hands, under water: stun or kill it within three rounds or you drown.', win:124}));
def(124, to(130));
def(125, to(10));
def(126, ch('Three chests and a casket: you may look in any two.', ['Chests 1 and 3', 135], ['Chests 1 and 2', 140], ['Chests 2 and 3', 146], ['Chest 1 and the casket', 143], ['Chest 2 and the casket', 150], ['Chest 3 and the casket', 129]));
def(127, item('magic lollipop'), fn('lolly'), note('Three licks: in a fight, each restores the LIFE POINTS you have lost and takes as many from your foe.'), VIL);
def(128, roll('The pit trap: two dice of damage', 2, [], {hurt:true, why:'the fall'}), iff(['has:Rope', 'has:Climbing spikes'], [ch('You climb out.', ['Towards 120', 120], ['Towards 130', 130])], [die('No rope and spikes: you starve in the pit.')]));
def(129, item('large key'), note('The chest holds a scroll in code.'), MX);
def(130, ch('The Dragon\u2019s Treasure, and the Medusa.', ['Fight the Medusa for the treasure', 136], ['Throw Invisibility and get out unseen', [cast('invis', 'Throw Invisibility (once in this adventure)', [WAYS130()], [to(130)])], 'spl:invis'],
  ['Creep out ever so quietly', [roll('Creep out: 2 to 6 and you are not spotted', 2, [[2, 6, [WAYS130()]], [7, 12, DEATH]])]]));
def(131, roll('How many Dwarves can you strike first? (12: every one)', 2, [], {k:'dwarfFree', luck:false}),
  fight(Array.from({length:12}, (_, i) => ({n:`Dwarf ${i + 1}`, lp:10, hit:8, dmg:3, id:'dwarf' + i})), {first:'you', free:'dwarfFree', winLeft:2, fr:false, note:'Kill ten and the other two run off.', win:134}));
def(132, fn('sink'));
def(133, pflag('minoCasket'), item('the Minotaur\u2019s casket'), note('The casket will not open until you have died and seen Merlin.'), MX);
def(134, ch('Three levers and a slot: PLACE KEY IN SLOT BEFORE ACTIVATING LEVERS.', ['Put the key in the slot and push all three levers up', 139, 'has:large key'], ['Key in: all three down', 141, 'has:large key'], ['Key in: one up, two down', 144, 'has:large key'], ['Key in: two up, one down', 147, 'has:large key'],
  ['No key: all three up', 142], ['No key: all three down', 145], ['No key: one up, two down', 148], ['No key: two up, one down', 149]));
def(135, note('Chest 3 holds a scroll in code. Chest 1 holds a snake!'), SNAKE(2, 4, [MX]));
def(136, fight([{n:'the Medusa', lp:100, hit:8, id:'medusa'}], {fr:false, row:{n:2, invis:3, why:'You are turned to stone.'}, invis:{why:'You are invisible: she can still turn you to stone, but only with three hits in a row.'},
  note:'Two hits in a row and you are stone.', win:[gold(200000, 'the Dragon\u2019s Treasure'), WAYS130()]}));
def(137, ch('A metal cavern of machinery, and twelve hunchbacked Dwarves.', ['Throw Invisibility and go back the way you came', [cast('invis', 'Throw Invisibility (once in this adventure)', [MX], [to(137)])], 'spl:invis'],
  ['Creep away quietly', [roll('Creep away: 2 to 8 and they don\u2019t notice', 2, [[2, 8, [MX]], [9, 12, 131]])]], ['Hurl yourself upon the Dwarves', 131]));
def(138, ch('The rocky shore of the underground lake.', ['Swim the lake', 123, 'f:swim'], ['Risk the rowboat, and a corridor to 102', 102]));
def(139, ch('A three-quarter crossroads of worked stone.', ['North', 151], ['South', 154], ['West', 141]));
def(140, note('Chest 1 held a snake; Chest 2 the antidote, which you drink at once.'), MX);
def(141, fight([{n:'the Darkness Monster', lp:80, hit:5, dmg:2, id:'dark'}], {first:'foe', fr:false, win:152}));
def(142, DEATH);
def(143, item('large key'), SNAKE(2, 5, [MX]));
def(144, to(108));
def(145, DEATH);
def(146, item('Snake Venom Antidote'), note('Chest 3 holds a scroll in code.'), MX);
def(147, to(108));
def(148, DEATH);
def(149, DEATH);
def(150, item('large key', 'Snake Venom Antidote'), MX);
def(151, fn('boulder151'));
def(152, item('ebony wand'), to(151));
def(153, roll('The Slither\u2019s tongue: 2 to 8 and you avoid it', 2, [[2, 8, [fight([{n:'the Slither', lp:20, hit:8, id:'slither'}], {fr:false, oneHit:'Its tongue traps you and you are digested.', note:'A single hit and you are trapped and digested.', win:154})]], [9, 12, DEATH]]));
def(154, ch('A chest and a newish-looking scroll.', ['Read the scroll first', 170], ['Open the chest', 156]));
def(155, note('A dead end! You trudge all the way back.'), ROUTE);
def(156, ch('How will you open the chest?', ['Flip back the hasp and try the lid', 171], ['Press the gem on the lid', 164], ['Smash it open', 169]));
def(157, fn('shapes', {n:6}));
def(158, to(165));
def(159, to(165));
def(160, roll('Run the gauntlet of the lesser dragons: will the Orb protect you?', 2, [[2, 9, 163], [10, 12, 166]]));
def(161, DEATH);
def(162, item('the Orb of the Dragonmaster'), to(160));
def(163, to(172));
def(164, lp(-30, 'the curse of the gemstone'), to(169));
def(165, ch('Six small black Shapes flit from the chest.', ['Attack the Shapes', 157], ['Wait to see if they are friendly', 168]));
def(166, half('the dragons'), drop('the Orb of the Dragonmaster'), to(108));
def(167, fn('loseWeapon'), to(156));
def(168, lp(-15, 'the first Shape blends into your arm'), fn('shapes', {n:5}));
def(169, ch('The chest is full of webs. How will you tackle them?', ['Brush them away with your hand', 161], ['Cut them with EJ', 158, 'has:Excalibur Junior'],
  ['Risk one of your other weapons', [fn('webs', {w:true})]], ['Burn them away with a Fireball or a Lightning Bolt', [fn('webs', {w:false})], 'ff>0|fb>0']));
def(170, note('Ethelbert\u2019s warning: a poisoned needle in the hasp; a cursed gem; webs only a magic blade or magic fire can cut; six Shapes; and the Orb beneath.'), to(156));
def(171, iff('f:pip', [unflag('pip'), note('Your P.I.P. spell protects you.'), to(156)], [roll('The poisoned needle: 2 to 4 and you are naturally immune', 2, [[2, 4, 156], [5, 12, DEATH]])]));
def(172, fight([{n:'the Brass Dragon', lp:150, hit:5, dmg:5, breath:10, dragon:true, id:'brass'}], {fr:false, invis:{hit:8, why:'You are invisible: the Dragon senses you, but needs 8 to hit you.'},
  note:'Every third hit it breathes blue-gold fire for 10 more. All your attack spells work on it.', win:173}));
def(173, end('win', 'The Brass Dragon is dead, Ethelbert is free, and the menace to Avalon is over. Pip triumphant!'));

/* the village map */
def('village', fn('village'));
def('mx', ch('The passages out of the Minotaur\u2019s cave.', ['To 114', 114], ['To 128', 128], ['To 137', 137]));
const MAPV = [
 [79, 'The building by the west gate, where you entered (79)'], [20, 'The long stables (20)'], [28, 'The stone garden (28)'], [61, 'Cottage 61'], [52, 'Cottage 52'],
 [44, 'Cottage 44'], [50, 'Cottage 50'], [39, 'Cottage 39'], [24, 'The church (its number is blotted in this copy)'], [57, 'The Abbey (its number is blotted in this copy)'],
 [40, 'Cottage 40'], [66, 'Cottage 66'], [30, 'The ruined watchtower (30)'], [34, 'The graveyard (34)'], [47, 'The pink marble crypt (47)'], [60, 'The well (60)'],
 [54, 'The great barn (54)'], [72, 'Cottage 72'], [38, 'Cottage 38, against the east stockade'], [51, 'Cottage 51'], [63, 'Cottage 63'], [69, 'Cottage 69'], [33, 'Cottage 33'],
 [43, 'Cottage 43'], [45, 'Cottage 45'],
 [55, 'The cottage north of the stables (number blotted; the app guesses 55)'], [48, 'The cottage by the wall south of 39 (number blotted; the app guesses 48)'],
 [74, 'The cottage between 63 and 72 (number blotted; the app guesses 74)'], [83, 'The gatehouse in the south-west stockade (number blotted; the app guesses 83)'],
 [89, 'The gatehouse in the south stockade (number blotted; the app guesses 89)']];
const FN = {
  village(c, st, H){ return [{t:'choose', q:'The map of Stonemarten Village: where will you go?', sub:'Five numbers on the map are blotted in this copy (one of them is the church\u2019s, one the Abbey\u2019s, and five are cottages and gatehouses). The book\u2019s unplaced Sections 48, 55, 74, 83 and 89 are put on them in a guessed order; their choices say so.',
    o:MAPV.map(([n, lbl]) => [lbl, [to(n)]])}]; },
  gp(c, st, H){ const v = H.num(c.sf.gp); c.gold = H.num(c.gold) + v; H.say(c, `${v} Gold Pieces (${v * 10} Silver Pieces).`); },
  globs(c, st, H){ c.glob = H.num(c.sf.globs); H.say(c, `The globule wand holds ${c.glob} globules.`); },
  silver(c, st, H){ c.sp = H.num(c.sp) + st.n; H.say(c, `+${st.n} Silver Pieces${st.why ? ' · ' + st.why : ''}.`); if(c.sp >= 10){ c.gold = H.num(c.gold) + Math.floor(c.sp / 10); c.sp = c.sp % 10; } },
  lolly(c){ c.lolly = 3; },
  freshRabbit(c){ const FL = c.sf.flp || {}; delete FL.rabbit; c.sf.flp = FL; },
  dropFood(c, st, H){ const i = c.inv.indexOf('Food pack'); if(i >= 0) c.inv.splice(i, 1); },
  back81(c){ return [to(c.g.prev && c.g.prev !== '81' ? c.g.prev : 'village')]; },
  cure61(c, st, H){ if(c.sf.disease && H.test(c, 'rul:rDis=a')){ delete c.sf.disease; H.say(c, 'The cottage heals the Wolfrat\u2019s disease.'); } },
  cureStew(c, st, H){ if(c.sf.disease){ delete c.sf.disease; H.say(c, 'The stew cures the Wolfrat\u2019s disease.'); } },
  leaveVillage(c, st, H){ if(c.sf.disease) return [die('The Wolfrat\u2019s disease was never healed: it kills you as you leave the village.')]; },
  troll73(c, st, H){ if(H.has(c, 'Waterbag')){ H.say(c, 'You drown the Wood Troll in your waterbag.'); return; } if(H.has(c, 'Change of boots')){ H.say(c, 'You hit the Wood Troll on the head with your spare boots.'); return; }
    if(H.has(c, 'Lute') || H.has(c, 'Harp')){ H.say(c, `You charm the Wood Troll with your ${H.has(c, 'Lute') ? 'lute' : 'harp'}.`); return; }
    const W = window.BOOKS.gq2, keep = c.inv.filter(x => x === 'Excalibur Junior' || x === 'Dragonskin jacket' || W.weapons[x] != null || W.armour[x] != null);
    c.inv = keep; c.gold = 0; c.sp = 0; c.pot = 0; H.say(c, 'The Wood Troll steals everything you carry but your weapons and armor.'); },
  gnome(c, st, H){ const q1 = H.num(c.sf.q1) * 10, q2 = H.num(c.sf.q2) * 10, m = H.num(c.gold) + H.num(c.sp) / 10;
    return [{t:'choose', q:`The Gnome\u2019s prices: Question 1 (the way to Dragon Cavern) ${q1} Gold Pieces; Question 2 (a way out of the village) ${q2}.`, sub:`You have ${H.num(c.gold)} Gold Pieces.`,
      o:[['Pay for Question 1', [{t:'gold', n:-q1, why:'the Gnome'}, to(93)], m >= q1 ? undefined : '!f:never'], ['Pay for Question 2', [{t:'gold', n:-q2, why:'the Gnome'}, to(113)]], ['Pay for both', [{t:'gold', n:-(q1 + q2), why:'the Gnome'}, flag('gnome2'), to(93)]], ['Pay nothing: back to your map', [to('village')]]]
        .filter((o, i) => i === 3 || m >= [q1, q2, q1 + q2][i]).map(o => o.slice(0, 2))}]; },
  fireball(c, st, H){ if(H.num(c.fb) < 1) return st.n; c.fb--; return [{t:'roll', q:'Fireball Away! 6 or more hits', n:2, tbl:[[2, 5, [note('The Fireball misses.'), ...st.n]], [6, 12, st.y]]}]; },
  sink(c, st, H){ const opts = [];
    if(H.test(c, 'spl:panic') && !c.sf.sink1) opts.push(['Throw P.A.N.I.C. for a bubble of air', [flag('sink1'), {t:'cast', k:'panic', q:'Throw P.A.N.I.C.', y:[to(124)], n:[fn('sink')]}]]);
    if(!c.sf.sink2) opts.push(['Learn to swim, terribly quickly: roll as for your LIFE POINTS all over again', [flag('sink2'), {t:'roll', q:'Two dice times four: better than your old score and you can swim', n:2, luck:false, tbl:[[2, 12, [fn('swimTry')]]]}]]);
    if(!c.sf.sink3) opts.push(['Trust to luck: 11 or 12', [flag('sink3'), {t:'roll', q:'11 or 12 and you have made it', n:2, tbl:[[2, 10, [fn('sink')]], [11, 12, [to(124)]]]}]]);
    if(!opts.length){ delete c.sf.sink1; delete c.sf.sink2; delete c.sf.sink3; return [die('The boat sinks and you drown.')]; }
    return [{t:'choose', q:'The boat has sunk and you are drowning!', o:opts}]; },
  swimTry(c, st, H){ const v = c.g.lastRoll * 4; if(v > H.num(c.lpS)){ H.say(c, `${v} beats your old ${c.lpS}: it is your new maximum, and you can swim.`); c.lp = H.num(c.lp) + (v - H.num(c.lpS)); c.lpS = v; c.sf.swim = true; delete c.sf.sink1; delete c.sf.sink2; delete c.sf.sink3; return [to(124)]; }
    H.say(c, `${v} is no better than your ${c.lpS}.`); return [fn('sink')]; },
  boulder151(c, st, H){ return [{t:'roll', q:'One try to move the boulder by brute force: 10, 11 or 12', n:2, tbl:[[2, 9, [fn('boulder151b')]], [10, 12, [to(153)]]]}]; },
  boulder151b(c, st, H){ const o = [];
    if(H.num(c.fb) > 0) o.push(['Hurl a Fireball at it', [{t:'count', k:'fb', n:-1}, note('The Fireball clears the way.'), to(153)]]);
    if(H.has(c, 'ebony wand')) o.push(['Use the wand (it costs 25 LIFE POINTS)', [lp(-25, 'the wand'), to(153)]]);
    if(!o.length) return [die('The boulder will not move, and there is no way back.')];
    return [{t:'choose', q:'The boulder blocks the only way on.', o}]; },
  shapes(c, st, H){ c.sf.shapes = st.n; return [fn('shapeNext')]; },
  shapeNext(c, st, H){ const n = H.num(c.sf.shapes); if(n <= 0){ H.addExp(c, 1, 'the Shapes'); return [to(162)]; }
    const need = H.test(c, 'has:Excalibur Junior') ? 4 : 6;
    return [{t:'roll', q:`Shape ${7 - n} of 6: strike at it (any hit kills it; a miss and it blends into you for 15)`, n:2, tbl:[[2, need - 1, [lp(-15, 'a Shape blends into you'), fn('shapeGone')]], [need, 12, [note('The Shape vanishes.'), fn('shapeGone')]]]}]; },
  shapeGone(c, st, H){ c.sf.shapes = H.num(c.sf.shapes) - 1; return [fn('shapeNext')]; },
  webs(c, st, H){ const asPrinted = H.test(c, 'rul:r169=b');
    if(st.w) return [to(asPrinted ? 158 : 167)];
    if(H.num(c.fb) > 0) c.fb--; else c.ff = Math.max(0, H.num(c.ff) - 1);
    return [to(asPrinted ? 167 : 159)]; },
  loseWeapon(c, st, H){ const W = window.BOOKS.gq2.weapons, w = c.inv.find(x => W[x] != null); if(w){ c.inv.splice(c.inv.indexOf(w), 1); H.say(c, `Your ${w} is held fast in the webs.`); } else H.say(c, 'Whatever you used is held fast in the webs.'); },
  dead14(c, st, H){ return [{t:'choose', q:'Merlin: \u2018Gone and gotten yourself killed. You\u2019ll just have to start again.\u2019 The foes you killed stay dead.', o:[['Roll new LIFE POINTS and money, buy equipment, and start again from the X', [fn('restart')]]]}]; },
  restart(c, st, H){ const bk = window.BOOKS.gq2, keepAll = H.test(c, 'rul:rDeath=b'); H.rollLP(c);
    const castle = c.gqCarried === 'gq2' ? (c.gqCarry ? (bk.carryItems || []).filter(([f]) => c.gqCarry.inv.includes(f)).map(x => x[1]) : []) : [];
    const keepInv = keepAll ? c.inv.filter(x => !bk.treasure.includes(x)) : ['Excalibur Junior'].concat(c.sf.carried ? ['Dragonskin jacket'] : [], castle, c.inv.filter(x => x === 'the Minotaur\u2019s casket'));
    const sf0 = {rul:c.sf.rul, carried:c.sf.carried};
    if(keepAll) Object.assign(sf0, {pip:c.sf.pip});
    c.inv = keepInv; c.gold = 0; c.sp = 0; if(!keepAll){ c.pot = 0; c.lolly = 0; c.spl = {}; for(const z of bk.spells) c.spl[z.k] = z.max || 3; }
    c.sf = sf0; H.say(c, `New LIFE POINTS: ${c.lpS} (best of ${c.lpTries.join(', ')}).`);
    const out = [];
    if(c.pp.minoCasket && c.inv.includes('the Minotaur\u2019s casket')){ c.inv.splice(c.inv.indexOf('the Minotaur\u2019s casket'), 1); delete c.pp.minoCasket;
      if(H.test(c, 'rul:r133=a')){ out.push(item('large key'), note('You tell Merlin about the Minotaur\u2019s head, and the casket opens: inside is a large key.')); } else out.push(note('You tell Merlin about the Minotaur\u2019s head, and the casket opens; Section 135 describes a chest, not the casket, so you find nothing you can use.')); }
    return [...out, roll('Merlin\u2019s magic dice: every point is a Gold Piece', 2, [], {k:'gp', luck:false}), fn('gp'), {t:'shop', q:'Buy your equipment from Merlin\u2019s lists', done:'Back to the map'}, to('route')]; },
  dreamGo(c, st, H){ const v = c.g.lastRoll; return [to('d' + v)]; },
  dreamBack(c, st, H){ if(!c.sf.sleptAt) return [to('route')]; const back = c.sf.sleptAt, q = c.sf.dreamQ; delete c.sf.sleptAt; delete c.sf.dreamQ; H.say(c, 'You wake.'); c.g.sec = back; c.g.q = q || []; return []; },
  sleepAgain(c, st, H){ return [roll('Sleep again: 5 or 6 to rest safely', 1, [[1, 4, [roll('Back into the Dreamtime: two dice', 2, [[2, 12, [fn('dreamGo')]]], {luck:false})]], [5, 6, [roll('A safe sleep at last: two dice of LIFE POINTS back', 2, [], {heal:true, why:'a safe sleep', luck:false}), fn('dreamBack')]]], {luck:false})]; },
  vampChase(c, st, H){ const v = H.num(c.sf.vstr), m = H.num(c.sf.mstr); if(v > m + 5) return [die(`The Vampire's ${v} beats your ${m} by more than 5: he catches you.`)]; H.say(c, `The Vampire's ${v} against your ${m}: you escape.`); return [fn('dreamBack')]; },
  waves(c, st, H){ const s = H.num(c.sf.swaves), m = H.num(c.sf.mwaves);
    if(s > m){ const l = Math.floor(H.num(c.lp) / 2); return [{t:'lp', n:-(H.num(c.lp) - l), why:'the Sorcerer has more waves'}, fn('dreamBack')]; }
    H.say(c, m > s ? 'You have more waves: you win the battle.' : 'You run out together: no harm done.'); return [fn('dreamBack')]; },
  ogre(c, st, H){ c.sf.ogre = 40; c.sf.arrows = 7; return [fn('ogreShot')]; },
  ogreShot(c, st, H){ const left = H.num(c.sf.arrows);
    if(H.num(c.sf.ogre) <= 0){ H.say(c, 'The Ogre falls dead before he reaches you.'); return [fn('dreamBack')]; }
    if(left > 0) return [{t:'roll', q:`Loose an arrow (${left} left): more than 6 hits for 10`, n:2, tbl:[[2, 6, [fn('ogreHit', {d:0})]], [7, 12, [fn('ogreHit', {d:10})]]]}];
    if(left === 0){ c.sf.arrows = -1; return [{t:'roll', q:'One last chance with your bare hands', n:2, tbl:[[2, 12, [fn('ogreFist')]]]}]; }
    return [fight([{n:'Ogre', lp:H.num(c.sf.ogre), lp0:40, dmg:15}], {first:'foe', fr:false, you:{noArmour:true, noWeapons:true}, win:[fn('dreamBack')]})]; },
  ogreHit(c, st, H){ c.sf.arrows = H.num(c.sf.arrows) - 1; if(st.d){ c.sf.ogre = H.num(c.sf.ogre) - st.d; H.say(c, `The arrow hits: the Ogre has ${Math.max(0, c.sf.ogre)} LIFE POINTS left.`); } else H.say(c, 'The arrow misses.'); return [fn('ogreShot')]; },
  ogreFist(c, st, H){ const v = c.g.lastRoll, need = c.sf.rul && c.sf.rul.rHit === 'b' ? 7 : 6; if(v >= need){ c.sf.ogre = H.num(c.sf.ogre) - (v - 6); H.say(c, `Your fist lands for ${v - 6}.`); } else H.say(c, 'Your fist misses.'); return [fn('ogreShot')]; }
};
const book = {id:'gq:2', sys:'gq', title:'The Den of Dragons', series:'GrailQuest', start:'start', restart:'route', death:'14', S, fn:FN, silver:true, teleAny:true,
  startLine:'Merlin calls you once more, Pip: a Brass Dragon is loose in Avalon.',
  kit0:{inv:[], ff:0, fb:0, pot:0, salve:0}, kit:{inv:[], ff:0, fb:0, pot:0, salve:0},
  carryFrom:'gq1',
  carryItems:[['Luckstone', 'Luckstone'], ['double-headed copper coin', 'double-headed copper coin'], ['silver ring with hieroglyphs', 'Tinglering'], ['globule wand', 'globule wand'], ['magic duck', 'magic duck'],
    ['Healing Spell scroll', 'Healing Spell scroll'], ['Teleportation Spell scroll', 'Teleportation Spell scroll'], ['Death Spell scroll', 'Death Spell scroll'], ['Hypnotism Spell scroll', 'Hypnotism Spell scroll'], ['Antidote Spell scroll', 'Antidote Spell scroll']],
  treasure:['part of a map of Dragon Cavern', 'Ethelbert\u2019s scroll of the route', 'Ethelbert\u2019s scroll about the Cavern', 'horseshoe', 'snuffbox of healing snuff', 'magic lollipop', 'bowl of Residenter stew', 'large key', 'Snake Venom Antidote', 'ebony wand', 'the Orb of the Dragonmaster', 'Dagger'],
  weapons:{'Battleaxe':4, 'Dagger':2, 'Flail':2, 'War Hammer':3, 'Lance':5, 'Mace':4, 'Sword':3},
  armour:{'Chainmail':3, 'Leather armor':2, 'Plate armor':4},
  spells:[
    {k:'panic', n:'P.A.N.I.C.', cost:3, fight:true, d:'takes 4 more off every blow against you'},
    {k:'pow', n:'P.O.W.', cost:3, fight:true, d:'your next blow does 10 more'},
    {k:'pill', n:'P.I.L.L.', cost:3, fight:true, d:'your foe misses three turns, laughing'},
    {k:'pad', n:'P.A.D.', cost:3, fight:true, d:'a dart for 10 damage'},
    {k:'pir', n:'Pi R Squared', cost:3, fight:true, d:'two strikes each turn for the rest of the fight'},
    {k:'pip', n:'P.I.P.', cost:3, out:true, d:'immune to the next poison'},
    {k:'pin', n:'P.I.N.', cost:3, d:'neutralizes a spell on an object'},
    {k:'invis', n:'Invisibility', cost:15, max:1, fight:true, d:'only where the book allows it'},
    {k:'ffs', n:'the Firefinger spell', cost:3, fight:true, out:true, once:true, d:'ten Lightning Bolts of 10'},
    {k:'fbs', n:'the Fireball spell', cost:3, fight:true, out:true, once:true, d:'two Fireballs of 75'}],
  shop:[['Pip\u2019s Shopping List', [['Backpack', 1], ['Carpentry hammer', 1], ['Axe', 1], ['Rope', 2, {note:'15 m coil'}], ['Torches', 1, {note:'a dozen'}], ['Waterbag', 1], ['Tent', 10], ['Sacks', 0.5, {note:'six'}], ['Blanket', 1],
      ['Lamp', 2], ['Container of oil', 1], ['Climbing spikes', 0.5, {note:'a dozen'}], ['Fish-hooks', 1, {note:'a dozen'}], ['Harp', 5], ['Lute', 4], ['Horn', 3], ['Bandages', 0.5, {note:'15 m roll'}], ['Knife', 1],
      ['Tinderbox', 0.5], ['Stakes', 0.5, {note:'a dozen'}], ['Change of clothes', 10], ['Change of boots', 5], ['Parchment', 0.5, {note:'a sheet'}], ['Quill and powdered ink', 1], ['Food pack', 5, {note:'five days\u2019 rations'}],
      ['Cooking utensils', 10], ['Healing Potion', 3, {note:'a dozen doses', k:'pot', n:12}]]],
    ['Available Weapons and Armour', [['Battleaxe', 20, {note:'+4 damage'}], ['Dagger', 5, {note:'+2'}], ['Flail', 5, {note:'+2'}], ['War Hammer', 15, {note:'+3'}], ['Lance', 40, {note:'+5'}], ['Mace', 20, {note:'+4'}], ['Sword', 20, {note:'+3'}],
      ['Chainmail', 100, {note:'takes 3 off'}], ['Leather armor', 50, {note:'takes 2 off'}], ['Plate armor', 120, {note:'takes 4 off'}]]]],
  next:'gq3',
  test(c, t){ let m;
    if((m = t.match(/^spl:(\w+)$/))) return ((c.spl || {})[m[1]] || 0) > 0;
    if((m = t.match(/^food>=(\d+)$/))) return (c.inv || []).filter(x => x === 'Food pack').length >= +m[1]; },
  rulings:[
    {k:'rKO', q:'When you fall to 5 LIFE POINTS or less in a fight, what happens?', why:'The Rules of Combat say an enemy is knocked out at 5; most Sections only say what happens if you are killed.', a:'You are knocked out: the fight is lost', b:'You fight on until you reach 0'},
    {k:'rFR', q:'How do you test for a Friendly Reaction?', why:'One die once for your enemy and one die three times for yourself, and he is Friendly if you score less: three tries, or the three added together?', a:'Three tries: any one lower than his', b:'The three added together must be lower'},
    {k:'rFRexp', q:'Does a Friendly Reaction earn the EXPERIENCE POINT of a fight won?', why:'The card says to proceed as if you had won the fight.', a:'No: no fight was fought', b:'Yes: as if you had won'},
    {k:'rDeath', q:'When you die and start again from the X, what do you keep?', why:'Merlin has you roll money and buy equipment again; the Rules say killed enemies stay dead and treasure collected is lost unless you are told otherwise.', a:'Only Excalibur Junior, the jacket and what you brought from the Castle: new money, new equipment, fresh spells', b:'All your equipment except the treasure, your spells as they stand, and new money too'},
    {k:'r169', q:'At the webs in the chest (169), where do your other weapons and magic fire take you?', why:'The book sends other weapons to 158 (webs cleared) and fire to 167 (you lose your weapon). Ethelbert\u2019s scroll says only a magic blade or magic fire can cut them, and 159 (cleared) is otherwise never used.', a:'Other weapons to 167, fire to 159', b:'As printed: other weapons 158, fire 167'},
    {k:'r133', q:'What is in the Minotaur\u2019s casket once you have seen Merlin (133)?', why:'133 sends you to 135, which describes Chests 1 and 3, not the casket; every other Section that opens the casket finds a large key.', a:'The large key', b:'Nothing you can use'},
    {k:'rDis', q:'Does the cottage at 61 cure the Wolfrat\u2019s disease (104)?', why:'104 says you must obtain healing; 61 restores you to full strength. The stew and Healing Potions plainly heal illness.', a:'Yes: it heals you', b:'No: only the stew, a Healing Potion or a Healing Spell'}],
  begin(c){ c.sf = c.sf || {}; },
  pdfPage(sec, np){ const n = PG[String(sec)] || 14; return Math.min(np || 999, n); }
};
window.BOOKS.gq2 = book;
})();
