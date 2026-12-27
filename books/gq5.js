/* J. H. Brennan, Kingdom of Horror (GrailQuest 5, 1985). Sections 1 to 181, the call from Merlin, Merlin's House
   (mh1 to mh6), the Dreamtime (d2 to d12) and Running. The Giant's Dance, the Wilderness of the Fairy Kingdom and
   Scroghollow City are walked as the book's own plans and directions.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy. Steps run by gqg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const PG={"1":4,"2":6,"3":7,"4":8,"5":8,"6":9,"7":9,"8":11,"9":11,"10":11,"11":12,"12":12,"13":12,"14":13,"15":13,"16":13,"17":14,"18":15,"19":15,"20":15,"21":16,"22":16,"23":17,"24":18,"25":18,"26":18,"27":19,"28":20,"29":21,"30":22,"31":22,"32":22,"33":23,"34":24,"35":25,"36":25,"37":27,"38":27,"39":27,"40":27,"41":28,"42":29,"43":29,"44":30,"45":30,"46":31,"47":31,"48":31,"49":32,"50":33,"51":33,"52":33,"53":34,"54":34,"55":35,"56":35,"57":36,"58":37,"59":37,"60":37,"61":38,"62":39,"63":39,"64":40,"65":41,"66":41,"67":41,"68":42,"69":42,"70":42,"71":43,"72":43,"73":43,"74":44,"75":44,"76":45,"77":46,"78":46,"79":47,"80":47,"81":48,"82":48,"83":49,"84":50,"85":50,"86":51,"87":52,"88":52,"89":53,"90":53,"91":53,"92":54,"93":54,"94":54,"95":55,"96":55,"97":55,"98":56,"99":56,"100":57,"101":57,"102":58,"103":59,"104":59,"105":59,"106":59,"107":60,"108":60,"109":60,"110":61,"111":61,"112":61,"113":62,"114":62,"115":63,"116":63,"117":63,"118":63,"119":64,"120":64,"121":65,"122":65,"123":65,"124":66,"125":66,"126":66,"127":66,"128":67,"129":67,"130":67,"131":68,"132":69,"133":69,"134":69,"135":70,"136":71,"137":71,"138":72,"139":72,"140":72,"141":72,"142":72,"143":73,"144":73,"145":74,"146":74,"147":75,"148":75,"149":76,"150":76,"151":76,"152":76,"153":77,"154":77,"155":78,"156":78,"157":78,"158":78,"159":79,"160":79,"161":79,"162":79,"163":79,"164":79,"165":81,"166":81,"167":81,"168":82,"169":82,"170":84,"171":84,"172":85,"173":86,"174":86,"175":86,"176":87,"177":87,"178":87,"179":88,"180":90,"181":91}; PG.start = 6;
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const lp = (n, why) => ({t:'lp', n, why}), half = why => ({t:'lp', half:true, why});
const gold = (n, why) => ({t:'gold', n, why});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const roll = (q, n, rows, o) => Object.assign({t:'roll', q, n, tbl:(rows||[]).map(r => [r[0], r[1], A(r[2])])}, o||{});
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes}, o||{}); for(const k of ['win','lose','ko','ghost','dead']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee) f.flee = [f.flee[0], A(f.flee[1])]; return f; };
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const die = x => ({t:'die', x});
const secret = (q, too, no, alt) => Object.assign({t:'secret', q, to:String(too), no:A(no)}, alt ? {alt} : {});
const count = (k, n) => ({t:'count', k, n});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const DEATH = [die()];
const DREAM = {noArmour:true, noWeapons:true};
const WAKE = [fn('dreamBack')];
const once = (k, ...s) => iff('!f:got_' + k, [flag('got_' + k), ...s], []);
const FORK = q => ch(q || 'The fork in the Roman road, by the gibbet.', ['North along the Roman road, to 4', 4], ['The southern fork, to 37', 37], ['The south-western fork, to 70', 70], ['Pick some of the yarrow, at 18', 18], ['Examine the smelly corpse, at 10', 10]);
const DANCE = fn('dance');                       /* the plan of the Giant's Dance */
const CITY = fn('city');                         /* the City Plan of Scroghollow */
const DUMP = [roll('Dumped off the bridge into the river: climb the nets, 6 or more', 2, [[2, 5, [die('You sink like a stone.')]], [6, 12, [note('You scramble back up the nets to the bridge; the dwarves have gone.'), to(85)]]])];
const RUN = fn('run');                           /* Appendix I, Running */
/* the Wilderness of the Fairy Kingdom: the directions a section gives */
const DIRN = {N:'North', S:'South', E:'East', W:'West', NE:'North-east', NW:'North-west', SE:'South-east', SW:'South-west', NW_W:'West or north-west', NW_N:'North or west', S_any:'Any southerly direction', N_any:'Any northerly direction', E_due:'Due east', N_due:'Due north', S_due:'Due south', other:'Any other direction'};
const WAY = (q, ...p) => { const o = []; for(let i = 0; i < p.length; i += 2) o.push([`${DIRN[p[i]] || p[i]}, to ${p[i + 1]}`, p[i + 1]]); return ch(q, ...o); };

/* the Dreamtime (Appendix IV) */
def('d2', roll('Over the edge of the world: 4 to 6 and you fall back safely', 1, [[1, 3, [die('You plunge over the edge of the world.')]], [4, 6, WAKE]]));
def('d3', fight([{n:'Ragged Rogue', lp:12, dmg:1}], {first:'you', fr:false, you:DREAM, rounds:{n:3, why:'Three strikes, and the Ferryman has gone.', then:[die('The Ferryman has departed: only 14 is left.')]}, note:'Kill him in three strikes or less, or the Ferryman departs.', win:WAKE}));
def('d4', fight([{n:'very large man', lp:25, dmg:3, twice:true}], {first:'foe', fr:false, you:{noArmour:true, noMagic:true}, note:'You are so drunk he gets two bashes for every strike of yours; you have Excalibur Junior, and no armor or magic.', win:WAKE}));
def('d5', roll('Open the crystal casket safely: 5 or 6', 1, [[1, 4, [lp(-10, 'the casket shatters'), ...WAKE]], [5, 6, [roll('The gemstone: two dice of LIFE POINTS', 2, [], {heal:true, why:'the blue-green gemstone', luck:false}), ...WAKE]]]));
def('d6', ch('The Poetic Fiend demands a Limerick beginning \u2018There once was a Poet called Dan\u2026\u2019 Can you finish it in less than fifteen minutes?', ['Yes, I finished it in time', WAKE], ['No', [lp(-5, 'the Fiend fangs you'), ...WAKE]]));
def('d7', roll('The GNURLBASH spell', 2, [[2, 6, [fight([{n:'Gnurlbash Monster', lp:30, dmg:2}], {first:'foe', fr:false, you:DREAM, note:'Bare hands only.', win:WAKE})]], [7, 10, [note('The Gnurlbash Monster wanders off.'), ...WAKE]], [11, 12, [flag('gnurl'), note('The Gnurlbash Monster comes out of the Dreamtime with you, to fight one monster for you.'), ...WAKE]]]));
def('d8', roll('A fin approaching across the sago: 1 to 4 is only a cornflake', 1, [[1, 4, WAKE], [5, 6, [fight([{n:'Shark', lp:20, dmg:4}], {fr:false, you:DREAM, win:WAKE})]]]));
def('d9', roll('Climb down the well for your leg: 9 or more', 2, [[2, 8, [fn('leg')]], [9, 12, WAKE]]));
def('d10', roll('The strength of your bonds', 2, [], {k:'bonds', luck:false}), roll('Your effort: higher than the bonds and you are free', 2, [], {k:'effort'}), fn('bonds'));
def('d11', fn('coffin', {n:1}));
def('d12', roll('Lost in the fog', 1, [[1, 2, [die('You wander into the dreaded 14.')]], [3, 4, WAKE], [5, 6, [roll('Back into the Dreamtime: two dice', 2, [[2, 12, [fn('dreamGo')]]], {luck:false})]]]));


/* Merlin calling, and the story */
def('start', ch('Merlin needs you in Avalon, at once: a rebellion.', ['You have never adventured in the GrailQuest, or have forgotten the rules: turn to 1', 1], ['You remember all about LIFE POINTS and fighting: turn direct to 2', 2]));
def(1, note('The rules: LIFE POINTS, combat, Friendly Reactions, Bribery, healing, Sleep and the Dreamtime, and EXPERIENCE.'), to(2));
def(2, note('Merlin casts the Net Spell, to a body with a bolt through its neck.'), to(3));
def(3, ch('Trapped in a wicker hamper, with Excalibur Junior.', ['Call for help, at 23', 23], ['Poke EJ through the wickerwork to knock up the hasp, at 55', 55]));
def(23, ch('A rude peasant with a nail-studded club has you at his mercy.', ['A quick punch in the throat, at 46', 46], ['Keep up the diplomacy, sneakily biding your time, at 75', 75]));
const PUNCH = (o) => fight([{n:'stupid peasant', lp:15, hit:6, dmg:3, id:'peasant1', hum:true, sex:'m'}], Object.assign({first:'you', fr:false, you:{hit:6, noWeapons:true}, note:'A punch in the throat gives you first strike. You have no weapon: 6 to hit, dice damage only. He is no trained fighter: 6 to hit, +3 with the club.'}, o));
def(46, PUNCH({note:'A punch in the throat gives you first strike. You have no weapon: 6 to hit, dice damage only; knocking him out is the best you can do. He needs 6 to hit, and his club does +3.', win:60}));
def(75, note('Your ventriloquist act gets the club out of his hand.'), PUNCH({foes:[{n:'stupid peasant', lp:15, hit:6, dmg:0, id:'peasant1', hum:true, sex:'m'}], note:'No weapons, so no-one will be killed: knock him out (to 5) and you win. You have first strike, need 6, and do dice damage only. He needs 6, and does dice damage too.', win:60, lose:[note('He knocks you out. You wake up again in the hamper.'), to(3)]}));
const ROOM = ch('Merlin\u2019s house, wrecked. He has been dragged away.', ['Search the room for magic or equipment, at 33', 33], ['Rush after the attackers without magic or equipment, at 66', 66]);
def(55, ROOM);
def(60, ROOM);
def(33, item('bronze mirror'), note('The mirror shows the bolt through your neck. You touch it.'), lp(-3, 'the bolt\u2019s electric shock'), count('globe', 1), note('EJ points out the sleep-globe under the sofa: you take it.'), to(83));
def(66, fight([{n:'peasant with a shield', lp:26, hit:6, dmg:4, id:'peasant66', hum:true, sex:'m'}], {first:'foe', fr:false, note:'No Friendly Reaction, and he strikes first. He needs 6 to hit; his club does +4. No armor: you do full damage.', win:83}));
def(83, fight([1, 2, 3].map(i => ({n:`rough peasant ${i}`, lp:20, hit:6, dmg:3, id:'peasant83' + i, hum:true, sex:'m'})), {fr:false, note:'Three of Merlin\u2019s kidnappers with +3 clubs. They need 6 to hit.', win:[note('The rest release Merlin and run.'), to(7)]}));
def(7, note('Excalibur is still missing, and half the country is in rebellion. Merlin\u2019s new house is a cube like a die.'), fn('door7'));
def(28, flag('mhOk'), note('Merlin shows you a map from the scene of the crime (page 217 in your book): a part of the Fairy Kingdom. From now on you may roll for MERLIN\u2019S HOUSE from your Quest Journal at any time, except in a fight or under a spell.'), to(50));
def(50, FORK('The fog clears: a Roman road on a plain, the fork, and the gibbet. North, south, or south-west?'));
def(4, ch('Another corpse by the road, even smellier.', ['Hold your nose and investigate it, at 63', 63], ['Continue north, to 41', 41], ['Back to the fork: south-west at 70', 70], ['Back to the fork: south at 37', 37], ['Back to the fork: the hanging corpse at 10', 10]));
def(10, once('disc', item('golden disc'), item('coded parchment (the corpse)')), note('A small blank golden disc, and a scrap of coded parchment.'), ch('The gibbet.', ['North, to 4', 4], ['South-west, to 70', 70], ['South, to 37', 37]));
def(18, iff('!f:got_yarrow', [flag('got_yarrow'), item('yarrow')], []), note('You stuff some yarrow in your pocket.'), to(50));
def(37, ch('The road dwindles into a cattle track.', ['Follow the track, at 21', 21], ['Back to the fork: the corpse at 10', 10], ['Back to the fork: north at 4', 4], ['Back to the fork: south-west at 70', 70]));
def(21, ch('A herd of cows has churned up the track.', ['Help the cow-herd with his cattle, at 100', 100], ['Search for the continuation of the track, at 140', 140], ['Back to the fork: south-west at 70', 70], ['Back to the fork: north at 4', 4], ['Back to the fork: the hanging corpse at 10', 10]));
def(100, once('token', item('Right of Passage token')), note('The cow-herd gives you a Right of Passage token, and directions: back to the hanged man, then south-west.'), ch('The cow-herd.', ['To the fork: the corpse at 10', 10], ['To the fork: south-west at 70', 70], ['To the fork: north at 4', 4], ['Look for the cattle track south, at 140', 140]));
def(140, note('No chance of finding the track.'), ch('Back to the fork.', ['The corpse, at 10', 10], ['South-west, at 70', 70], ['North, at 4', 4]));
def(41, fight([1, 2, 3].map(i => ({n:`Brigand ${i}`, lp:15, hit:5, dmg:2, id:'brigand' + i, hum:true, sex:'m'})), {fr:false, noFeign:true, noMagicFR:true, note:'Members of the Brigand\u2019s Union: no Friendly Reaction, even magically induced, and feigning death will not work. You must kill all three to go north. You can always run back south: you are faster.', flee:['Run back south to the fork', [ch('The fork.', ['South, at 37', 37], ['South-west, at 70', 70], ['The hanging corpse, at 10', 10])]], win:79}));
def(79, gold(1500, 'the three brigands\u2019 purses'), note('A rockfall blocks the road: back south to the fork.'), ch('The fork.', ['South, at 37', 37], ['South-west, at 70', 70], ['The hanging corpse, at 10', 10]));
def(63, note('The corpse is an old beggar: the Giant\u2019s Dance, the big stone circle down the road, is the only entrance to the Fairy Kingdom he knows.'), ch('The beggar heads north.', ['Go north too, to 41', 41], ['Back to the fork: south at 37', 37], ['Back to the fork: south-west at 70', 70], ['Back to the fork: the hanging corpse at 10', 10]));
def(70, fn('peasants70'));
def(111, ch('A signpost off the road, in code.', ['Follow the mysterious signpost, at 128', 128], ['Stick to the road, at 150', 150]));
def(150, note('The road brings you back to the fork with the hanging corpse, from the south.'), FORK());
def(61, note('Camilla does not know where the disc is: retrace your steps to the fork in the road.'), FORK());
def(5, note('There is something behind this stone: Camilla, a blind girl, feels your face.'), iff('f:noBolt', [to(31)], [to(52)]));
def(52, ch('Camilla offers to take the bolt out of your neck.', ['Have the bolt removed, at 68', 68], ['Decline politely, at 31', 31]));
def(68, flag('noBolt'), unflag('boltOn'), note('She unscrews it from the left side and tosses it away.'), to(31));
def(31, note('Merlin sent Camilla to help you. The entrance is at the mound due south, but you must start the Giant\u2019s Dance first, with the little golden disc.'), iff('has:golden disc', [to(90)], [to(61)]));
def(90, once('cherry', item('sprig of cherry blossom')), note('Camilla gives you cherry blossom for the Guardian of the Gateway, at 56.'), ch('Camilla smiles.', ['To the Gateway, at 56', 56], ['Back to the plan of the Giant\u2019s Dance', [DANCE]]));

/* the Giant's Dance (plan on page 221) */
def(128, flag('dance'), note('The Giant\u2019s Dance: Stonehenge, on Salisbury Plain. Use the plan of the Dance (page 221 in your book).'), DANCE);
def(15, note('A plain mound of earth.'), DANCE);
def(26, note('A plain mound of earth.'), DANCE);
def(16, fn('druids'));
def(8, iff('!f:got_flasks', [flag('got_flasks'), count('pot', 18)], []), note('Three full flasks of Healing Potion on the Druids: eighteen doses.'), DANCE);
def(56, fn('giant'));
def(132, iff('has:sprig of cherry blossom', [drop('sprig of cherry blossom')], []), once('scroll', item('coded scroll (the Giant)')), note('The Giant gives you a coded scroll. Through the Gateway, straight to 72.'), to(72));
def(144, once('scroll', item('coded scroll (the Giant)')), note('The Giant comes round, and gives you a coded scroll. Through the Gateway, straight to 72.'), to(72));
def(72, ch('The altar of the henge, and something white-faced and long-fanged rising from it.', ['Face it, at 120', 120], ['Back to the plan', [DANCE]]));
def(120, fn('fiend'));
def(6, note('The Fiend wishes you luck: follow the instructions on your scroll, if you have decoded them.'), secret('Follow the instructions on the scroll', 43, [DANCE]));
def(43, flag('voice'), note('The stones glow and the ground heaves. The voice: reverse the numbers of the mounds to find what you seek; the wrong mound means death.'), DANCE);
def(51, ch('One of the mounds: a brass-bound door, and steps going down into darkness.', ['Go down the steps, to 105', 105], ['Look for the other mound', [DANCE]]));
def(62, ch('One of the mounds: a brass-bound door, and steps going down into darkness.', ['Go down the steps, to 95', 95], ['Look for the other mound', [DANCE]]));
def(95, ch('A stone chamber with no exit, and a message on the far wall.', ['Read the message, at 156', 156], ['Back to the plan', [DANCE]]));
def(105, ch('A stone chamber with no exit, and a message on the far wall.', ['Read the message, at 135', 135], ['Back to the plan', [DANCE]]));
def(156, note('The stairs withdraw: you are sealed in. The message is in code, and the number you must know is 3.'), secret('Only your wits can save you now', 9, [die('You wait, and starve to death.')]));
def(9, note('Indeed it does: unbelievably simple.'), DANCE);
def(135, note('The stairs withdraw. The Ghastly Guardian Ghoul.'), fn('ghoul'));
def(22, iff('!f:got_sphere', [flag('got_sphere'), item('Sphere of Warning')], []), note('The Ghoul becomes a silver-skinned being and gives you a Sphere of Warning: green no danger, amber some, red great danger; golden when the sword is close. It may never leave you.'), flag('fk'), to(58));

/* the Fairy Kingdom: the Wilderness of Karn and around (map on page 217) */
def(58, flag('fk'), note('A ring of small, ancient stones under a green sky and a violet sun.'), WAY('Eight directions from the ring.', 'N', 11, 'S', 17, 'E', 24, 'W', 92, 'NE', 35, 'NW', 48, 'SE', 67, 'SW', 80));
def(11, fn('rations11'));
def(13, note('The Mountains of Madness. West is impassable.'), fn('confuse'), WAY('Out of the mountains.', 'E_due', 73, 'N_due', 87, 'S_due', 32));
def(17, note('The sphere glows blood red: a Sand Dragon. No chance to surrender.'), ch('Fight or run.', ['Fight it', [fight([{n:'Sand Dragon', lp:55, hit:7, dmg:5, arm:4, id:'sanddragon'}], {bribe:false, note:'It hits on 7 or better, being unwieldy, but does +5; its skin takes 4 off every blow. A Friendly Reaction is possible; Bribery is not.', win:34})]], ['Run', [RUN]]));
def(34, once('lair', count('pot', 36), count('globe', 1)), note('The Sand Dragon\u2019s lair: six bottles of healing potion (thirty-six doses) and an unused Sleep Globe.'), WAY('Out of the cavern.', 'N', 58, 'S', 38, 'W', 80, 'E', 67));
def(19, note('Three Barbarians on ponies; the sphere glows amber.'), fn('barbs'));
def(65, iff('!f:got_bgold', [flag('got_bgold'), roll('The first bag: two dice times 10', 2, [], {k:'bg1', luck:false}), roll('The second bag: two dice times 10', 2, [], {k:'bg2', luck:false}), roll('The third bag: two dice times 10', 2, [], {k:'bg3', luck:false}), fn('bgold')], []), WAY('The Wilderness.', 'N', 87, 'S', 58));
def(20, iff('!f:got_code5', [flag('got_code5'), item('wolf-chewed parchment (Code 5)')], []), note('The Wolf\u2019s lair, and a scrap of parchment in Code 5.'), WAY('Your available directions.', 'NW_N', 13, 'NE', 73, 'E', 80, 'S_any', 53));
def(24, ch('A curious metal cube, nearly ten feet high.', ['Investigate the cube, at 94', 94], ['West, to 58', 58], ['East, to 59', 59], ['North, to 87', 87], ['South, to 53', 53]));
def(94, ch('One side orange, one indigo, one violet, one yellow: DO NOT TOUCH!', ['Touch the yellow side', [flag('cube', 'Y'), to(89)]], ['Touch the orange side', [flag('cube', 'O'), to(89)]], ['Touch the violet side', [flag('cube', 'V'), to(89)]], ['Touch the indigo side', [flag('cube', 'I'), to(89)]], ['Leave it: west, to 58', 58], ['Leave it: east, to 59', 59], ['Leave it: north, to 87', 87], ['Leave it: south, to 53', 53]));
def(89, note('A transportation device: the world whirls, and the fog slowly clears.'), fn('cube89'));
def(29, ch('BEWARE. WITCHWOOD.', ['Ignore the notice and enter the forest, at 45', 45], ['North, to 87', 87], ['West, to 71', 71], ['South, to 59', 59]));
def(45, roll('Lost in the forest: one die', 1, [[1, 1, [to(76)]], [2, 5, [to(78)]], [6, 6, [to(87)]]]));
def(78, note('Three witches at a cauldron: you are dessert. Fight or be stewed.'), fn('witches'));
def(97, once('witch', count('bolt', 1), count('kang', 2), count('pills', 2)), note('Minnie\u2019s Thunderbolt (6 or more: half your opponent\u2019s LIFE POINTS, once), Aggie\u2019s Kangling (6 or more: a cube eats 10 of your opponent\u2019s LIFE POINTS every round, twice) and Scrog\u2019s Dragonfire Pills (no roll: 35 damage; two).'), WAY('Out of the Witchwood.', 'N', 87, 'W', 11, 'SE', 71, 'S', 24));
def(103, ch('A basalt pillar, and an ancient sitting on top.', ['Approach the ancient, at 27', 27], ['Due west, to 13', 13], ['South, to 92', 92], ['South-west, to 73', 73], ['East, to 19', 19], ['South-east, to 48', 48], ['Any northerly direction, to 87', 87]));
def(27, iff('f:got_ruby', [note('The Sage sleeps on his pillar.'), WAY('Creep away.', 'W', 13, 'S', 92, 'E', 19, 'SE', 48, 'SW', 73, 'N_any', 87)],
  [note('The Sage of the Basalt Pillar tests your skill with magic: a rosewood box whose lid is inlaid with numbers. The sphere glows blood red. The right number is his age.'),
   ch('Which number will you touch?', ['1000', 12], ['1042', 25], ['1052', 30], ['1032', 44], ['1123', 57], ['1160', 69], ['99', 84])]));
for(const n of [12, 25, 44, 57, 69, 84]) def(n, die('A bolt of lightning from the clear sky, by way of your head.'));
def(30, flag('got_ruby'), item('small ruby'), note('A small ruby in the box: never sell it; it is vital to your quest, and works with the ebony rod. The Sage falls asleep.'), WAY('Creep away.', 'W', 13, 'S', 92, 'E', 19, 'SE', 48, 'SW', 73, 'N_any', 87));
def(32, note('The sphere turns red: movement in the shrub.'), ch('Investigate, or steal away?', ['Investigate: a fight', [fight([{n:'Wolf', lp:25, hit:5, dmg:2, fast:true, id:'wolf'}], {bribe:false, note:'The Wolf is fast: two strikes for every one of yours. Bribery is not possible; a Friendly Reaction might be.', win:20})]], ['Steal away: north or west, to 13', 13], ['Steal away: north-east, to 73', 73], ['Steal away: east, to 80', 80], ['Steal away: any southerly direction, to 53', 53]));
def(35, note('A bog, and you are sinking: the sphere glows red. No going back to Merlin\u2019s House now.'), fn('bog'));
def(67, note('A well-armored dwarf on a rock; the sphere flashes blue. Ben, here to catch a Borfax.'), ch('Will you help Ben?', ['Offer to help, at 36', 36], ['West, to 17', 17], ['South-west, to 38', 38], ['South, to 53', 53], ['East, to 59', 59], ['North, to 24', 24]));
def(36, fn('borfax'));
def(42, once('vron', item('Vron tooth')), note('Ben gives you a Vron tooth: the only thing that protects you from Vron attack.'), WAY('Pick a direction.', 'W', 17, 'SW', 38, 'S', 53, 'E', 59, 'N', 24));
def(38, ch('Salt flats under the violet sun.', ['Approach the dried lake, at 82', 82], ['North, to 17', 17], ['South', [fn('r38')]], ['East, to 47', 47], ['West, to 13', 13]));
def(82, note('Invisibility crystals! But the sphere glows red, and something invisible grips you.'), fight([{n:'invisible attacker', lp:45, hit:5, dmg:6, id:'bear82'}], {first:'foe', fr:false, bribe:false, grip:true, invisFoe:true, note:'No chance to run, surrender or strike first. Roll 7 or better to break its grip before you can strike; each failure crushes 6 LIFE POINTS out of you. Once free, you miss every second strike.', win:96}));
def(96, once('cryst', count('cryst', 6)), note('A brown bear. Six doses of the crystals: each time you take one, one die: 6 totally invisible (surprise, and your opponent misses every second strike), 5 your head only (your opponent must roll 6 or more on two dice, or run away in terror).'), WAY('Before more bears turn up.', 'N', 17, 'S', 53, 'E', 47, 'W', 13));
def(47, fn('vron', {to:[['E', 76], ['N', 24], ['W', 38], ['S', 53]]}));
def(92, fn('vron', {to:[['E', 58], ['N', 103], ['W', 73], ['S', 53], ['SE', 80]]}));
def(116, fn('vron', {to:[['E', 71], ['N', 87], ['W', 19], ['S', 24], ['SE', 59], ['SW', 35]]}));
def(48, note('Sandy soil and desert dunes.'), WAY('Quite a few choices.', 'SE', 58, 'N', 87, 'S', 80, 'NW', 103, 'W', 13, 'NE', 19, 'SW', 32, 'E', 11));
def(80, ch('A large mound like a giant anthill.', ['Explore it, at 74', 74], ['North, to 48', 48], ['East, to 17', 17], ['West, to 13', 13], ['South, to 53', 53], ['South-east, to 38', 38]));
def(74, ch('An opening in the anthill, and an ant as big as a rat.', ['Explore the anthill, at 49', 49], ['North, to 48', 48], ['East, to 17', 17], ['West, to 13', 13], ['South, to 53', 53], ['South-east, to 38', 38]));
def(49, once('honey', count('pot', 36)), note('The telepathic colony knows Merlin, and gives you six honeycombs: thirty-six doses of healing.'), WAY('Pick your next direction.', 'N', 48, 'S', 53, 'E', 17, 'SE', 38, 'W', 13));
def(53, note('A broad, swift river, too deep to swim.'), fn('raft', {to:39, alt:[['N', 38], ['W', 13], ['E', 76]]}));
def(40, note('A broad, swift river, too deep to swim.'), iff('f:raft40', [note('Your raft is safe in the shrub.'), ch('Sail?', ['Launch it, to 77', 77], ['South, to 99', 99], ['West, to 64', 64], ['East, to 54', 54])], [fn('raft', {to:77, set:'raft40', alt:[['S', 99], ['W', 64], ['E', 54]]})]));
def(39, ch('The river narrows and slows: a chance for the southern bank.', ['Try for the southern bank: above 3', [roll('Reach the southern bank', 2, [[2, 3, [die('Your raft overturns.')]], [4, 12, [to(81)]]])]], ['Stay on the river, east to 91', 91]));
def(77, flag('raft40'), ch('The river narrows and slows: a chance for the northern bank.', ['Try for the northern bank: above 3', [roll('Reach the northern bank', 2, [[2, 3, [lp(-10, 'the chill of the river'), to(81)]], [4, 12, [to(81)]]])]], ['Stay on the river, east to 91', 91]));
def(81, note('Travelling due south.'), to(99));
def(99, note('The Giant\u2019s Wall: violet grass, and cut stones fifty tons each. No way south.'), WAY('Along the wall.', 'N', 40, 'W', 64, 'E', 54));
def(54, fn('bridge54'));
def(76, note('A walled city with spires and towers, divided by a river, and no entrances anywhere.'), WAY('No way in.', 'S', 81, 'E', 29, 'W', 47, 'N', 87));
def(59, note('Very rocky.'), WAY('Your only real choice.', 'N', 29, 'NW', 116));
def(64, ch('A vast dark lake, and a ferryboat with a hooded, beckoning ferryman.', ['Join him, at 108', 108], ['Around the lake: north, to 40', 40], ['Around the lake: further east, to 13', 13]));
def(108, note('The craft glides across the lake to 14. No, sorry: 114.'), to(114));
def(114, note('An island with a dark stone tower; the ferryman and his craft have vanished.'), ch('The island.', ['Explore the tower, at 86', 86], ['Swim back across: 3 or more', [fn('swim')]]));
def(86, fn('tower86'));
def(106, iff('!f:got_rod', [flag('got_rod'), item('ebony rod'), item('leaden ball'), item('coded parchment (Code 3)')], []), note('Filthy straw: an ebony rod with a hollow for a gemstone, a small leaden ball, and a parchment in Code 3. The sphere glows green.'),
  ch('No way off the island but swimming, unless you have found a better way.', ['Swim: 3 or more', [fn('swim')]], ['Follow the coded instructions', [secret('The instructions on the parchment', 88, [to(106)])]]));
def(88, iff('has:leaden ball', [note('You take the ball in your left hand: your surroundings spin away into the Wilderness.'), to(71)], [note('You have no leaden ball to take in your hand.'), to(106)]));
def(71, WAY('One bit of Wilderness looks much like any other.', 'N', 87, 'W', 116, 'S', 76, 'E', 29));
def(73, note('An amber glow you fail to notice: a scorpion by your foot.'), fight([{n:'scorpion', lp:8, hit:6, flat:3, id:'scorpion', poisonSc:true}], {first:'foe', fr:false, bribe:false, note:'No chance to run or strike first. It needs 6, and does only 3 whatever the dice; its first hit poisons you: 2 LIFE POINTS lost in every new section until you munch some yarrow.', win:[WAY('Assuming you survive.', 'NW_W', 13, 'NE', 103, 'E', 92, 'SE', 38, 'S', 53, 'SW', 32, 'N', 87)]}));
def(87, note('The edge of the world: the cliff drops into the depths of Space, with stars far below.'), WAY('The World\u2019s Edge.', 'S', 11, 'SW', 103, 'SE', 116, 'other', 147));
def(147, note('Over the edge of the world: you fall, and float.'), fn('edge'));
def(91, ch('A city ahead, and a bridge trailing fishing nets.', ['Grab the nets: above 4', [roll('Climb the nets to the bridge', 2, [[2, 4, [die('You fall into the river, or the nets strangle you.')]], [5, 12, [to(85)]]])]], ['Stick with your raft, to 101', 101]));
def(101, note('A waterfall over the edge of the world: you fall, and float.'), fn('edge'));

/* Scroghollow City (the City Plan on page 219): north of the Undine Flow is King Blagwort's, south is Blogwort's */
const NORTH = [[104, 'Municipal Music Hall'], [115, 'the museum notice'], [130, 'a tavern'], [127, 'the boatyard'], [93, 'the tower by the bridge'], [121, 'the uniformed building'], [142, 'the castle'], [102, 'the temple'], [124, 'the great building'], [98, 'the noisy building']];
const SOUTH = [[136, 'the great locked building'], [145, 'the tower by the bridge'], [112, 'a merry place'], [118, 'the noisy building'], [157, 'the massive building'], [153, 'the castle'], [138, 'a building at the end']];
def(85, flag('city'), note('On the bridge of Scroghollow City: the larger part lies north, fewer buildings south. Nude faces are against the law here.'), fn('nude85'), CITY);
def(93, fn('guards', {at:93, a:107, b:119}));
def(145, fn('guards', {at:145, a:126, b:134}));
def(107, once('mhpass', item('Free Pass to the Municipal Music Hall')), note('Correct! A Free Pass to the Municipal Music Hall.'), CITY);
def(134, once('mupass', item('Free Pass to the Municipal Museum')), note('Well said! A Free Pass to the Municipal Museum.'), CITY);
def(119, fn('guardFight', {at:93}));
def(126, fn('guardFight', {at:145}));
def(98, ch('A shoe workshop of three hundred dwarves; the foreman offers a job at 100 gold a week.', ['Apply, at 109', 109], ['Refuse politely', [CITY]]));
def(118, ch('A shoe workshop of three hundred dwarves; the foreman offers a job at 100 gold a week.', ['Apply, at 148', 148], ['Refuse politely', [CITY]]));
def(109, ch('The Test: forest green or russet red? The shoes are all brown.', ['Green, at 117', 117], ['Red, at 123', 123]));
def(148, ch('The Test: forest green or russet red? The shoes are all light yellow.', ['Green, at 113', 113], ['Red, at 125', 125]));
def(117, note('A blag! You can start right away.'), roll('Your pay: two dice times 100', 2, [], {k:'pay', luck:false}), fn('pay', {x:100}), CITY);
def(125, note('A blog! You can start right away.'), roll('Your pay: two dice times 100', 2, [], {k:'pay', luck:false}), fn('pay', {x:100}), CITY);
for(const n of [113, 123, 149, 177]) def(n, note('Wrong! You are overpowered, carried to the bridge and dumped over the edge.'), DUMP);
def(102, ch('A temple to Dackworth, God of Dwarves: THE NUMBER IS ZERO.', ['Enter, at 133', 133], ['Back to the City Plan', [CITY]]));
def(133, ch('Two priests with maces: Hail who? What is the number? And: is it Sweet or is it Sour?', ['Sweet, at 110', 110], ['Sour, at 158', 158]));
def(110, fight([1, 2].map(i => ({n:`dwarf priest ${i}`, lp:25, hit:4, dmg:3, id:'priest' + i, hum:true, sex:'m'})), {fr:false, note:'A sinner! They attack with missionary zeal: maces, +3, and they hit on 4.', win:141}));
def(158, note('A saint! They step aside and bow.'), to(141));
def(141, ch('The temple: an organ, meditating dwarves, statues of Dackworth, and an octagonal copper token on an offering plate.', ['Grab the token, at 161', 161], ['Steal away to the City Plan', [CITY]]));
def(161, roll('Free and clear: 6 or more', 2, [[2, 5, [to(177)]], [6, 12, [count('copper', 1), flag('got_tcopper'), note('You take the copper token.'), CITY]]]));
def(104, ch('The Municipal Music Hall, with a ticket booth.', ['Enter, at 122', 122], ['Creep closer to hear the song, at 139', 139], ['Creep away to the City Plan', [CITY]]));
def(139, note('The song: the Scroghollow racetrack is three feet long, in the northern half.'), ch('The Music Hall.', ['Enter, at 122', 122], ['Creep away to the City Plan', [CITY]]));
def(122, iff('has:Free Pass to the Municipal Music Hall', [to(159)], [to(151)]));
def(151, note('You cannot put a price on culture! Be off with you.'), CITY);
def(159, note('A very rowdy theatre: are we blags or are we blogs?'), fn('pickpocket'), CITY);
def(112, note('A merry tavern. Is it A, or is it O? The whole tavern goes quiet.'), ch('Your answer?', ['A, at 149', 149], ['O, at 137', 137]));
def(137, note('Right! Honest Harry buys you a mead.'), ch('Ask him about Excalibur?', ['Ask, at 152', 152], ['Buy him a drink and get out fast', [CITY]]));
def(152, note('The blogs, perhaps: try a very similar establishment at 130.'), CITY);
def(130, note('The barman: they say the blogs have it. He tosses you for an octagonal pewter token: highest roll wins.'), fn('toss'));
def(115, ch('The Municipal Museum.', ['Explore it, at 155', 155], ['Back to the City Plan', [CITY]]));
def(155, iff('has:Free Pass to the Municipal Museum', [to(164)], [note('The Guard Officer asks for your pass; you have none.'), CITY]));
def(164, iff('!f:got_mucopper', [flag('got_mucopper'), count('copper', 1)], []), note('The Great Book of Dwarven Histories: the twin kings, the city split by lot along the Undine Flow, and Blogwort\u2019s mighty weapon. A copper token on the floor.'), CITY);
def(121, ch('A Police Station, and a constable: are you a blag, or a blog?', ['Blag, at 143', 143], ['Blog, at 154', 154]));
def(143, iff('!f:got_polcopper', [flag('got_polcopper'), count('copper', 1)], []), note('So far so good: a copper token. Get away quickly.'), CITY);
def(154, fn('police'));
def(124, note('Barracks, closed until 10.30 PM: LONG LIVE KING BLAGWORT.'), CITY);
def(127, ch('The boatyard: job applications to the foreman; JOIN THE REVOLUTION; inquiries at the desk.', ['To the desk, at 162', 162], ['Back to the City Plan', [CITY]]));
def(162, ch('A job, or the Revolution?', ['A few days of honest toil, at 131', 131], ['The Revolution, at 146', 146]));
def(131, fn('alf', {win:[roll('Days at the shipyard: two dice, at 100 a day', 2, [], {k:'pay', luck:false}), fn('pay', {x:100}), to(170)]}));
def(146, fn('alf', {win:[to(175)]}));
def(170, iff('!f:got_yardcopper', [flag('got_yardcopper'), count('copper', 1)], []), note('A bonus: a copper token.'), CITY);
def(175, iff('!f:got_revpewter', [flag('got_revpewter'), count('pewter', 1)], []), note('Comrade Nagaer: you are the third member of the Revolution. A pewter token.'), CITY);
def(136, note('BOATYARD CLOSED DUE TO STRIKE, and a scrawl in Code 4.'), CITY);
def(157, note('A canteen, locked, and a notice in Code 2.'), CITY);
def(138, ch('A masked dwarf with a sack marked Swag, chased by three uniformed dwarves: stop that dwarf!', ['Stop him, at 129', 129], ['Walk briskly away, to 180', 180]));
def(129, fight([{n:'Slippery Sam', lp:25, hit:5, dmg:2, id:'sam', hum:true, sex:'m'}], {fr:false, note:'He fights furiously for his freedom with a +2 dagger.', win:160}));
def(160, iff('!f:got_sampewter', [flag('got_sampewter'), count('pewter', 1)], []), note('A pewter token, as a token of esteem.'), CITY);
def(180, lp(-10, 'a constable\u2019s truncheon, en passant'), CITY);
def(142, note('Blagwort Keep. Do you have Palace Tokens?'), iff('copper>=1|pewter>=1', [to(163)], [note('You have no octagonal tokens.'), CITY]));
def(153, note('Blogwort Keep. Do you have Palace Tokens?'), iff('copper>=1|pewter>=1', [to(173)], [note('You have no octagonal tokens.'), CITY]));
def(163, iff('copper>=1', [to(166)], [note('Only pewter: you are turned away.'), CITY]));
def(173, iff('pewter>=1', [to(165)], [note('Only copper: you are turned away.'), CITY]));
def(166, iff('copper>=4', [to(179)], [note('Four copper tokens are needed.'), CITY]));
def(165, iff('pewter>=4', [to(169)], [note('Four pewter tokens are needed.'), CITY]));
def(179, note('King Blagwort\u2019s feast: the sword is in the Keep of his brother Blogwort. He has one pewter token locked in his dungeon behind a cross-shaped magic door (the diagram on page 223).'), secret('Rearrange the door into a square', 167, [CITY]));
def(167, iff('!f:got_doorpewter', [flag('got_doorpewter'), count('pewter', 1)], []), note('The octagonal pewter token on a velvet cushion.'), CITY);
def(169, note('King Blogwort surrenders: Excalibur is stuck in a block of Stilton. Solve the Riddle of the Buck: four advisers, one statement true. Who advised him?'), ch('Who did it?', ['Tom, at 172', 172], ['Dick, at 176', 176], ['Harry, at 178', 178], ['The Reverend Plantagenet O\u2019Rourke, at 181', 181]));
for(const [n, nx] of [[172, 168], [176, 168], [178, 174], [181, 168]]) def(n, note('A soundless explosion of purple smoke: the Giant Berkwaddle.'), fn('rod'), to(nx));
def(168, note('Wrong: you fight with one hand tied behind your back, and miss every third strike (magic too).'), fn('berk', {third:true}));
def(174, note('Right: no handicap.'), fn('berk', {third:false}));
def(171, note('Excalibur slips from the Stilton like butter. King Blogwort gives you a Riding Borfax.'), end('win', 'Pip triumphant: Excalibur returns to Camelot, and the realm is saved.'));

/* Merlin's House (Appendix III) */
def('mh1', die('Trapped in the solid basalt of the Welsh Mountains.'));
def('mh2', note('Merlin\u2019s equipment store.'), {t:'shop', g:0, perVisit:true, max:2, q:'The equipment store: two items a visit', done:'I have my two'}, fn('mhBack'));
def('mh3', note('Merlin\u2019s magic store: choose your item by its name, sight unseen.'), {t:'shop', g:1, perVisit:true, max:1, q:'The magic store: one item a visit', done:'I have my item'}, fn('magicNew'), fn('mhBack'));
def('mh4', note('A four-poster bed, Horlicks or Bourbon: a safe sleep, no Dreamtime.'), roll('A safe sleep: two dice of LIFE POINTS back', 2, [], {heal:true, why:'a safe sleep', luck:false}), fn('mhBack'));
def('mh5', note('The room with the wicker basket: nothing of use.'), fn('mhBack'));
def('mh6', half('crashing through the roof'), note('Merlin\u2019s bathroom: a toothbrush.'), fn('mhBack'));

/* ---------- helpers ---------- */
const hasC = (c, n) => (c.inv || []).includes(n);
const F_ = c => (c.sf = c.sf || {});
const num = v => +v || 0;
const dropC = (c, n) => { const i = (c.inv || []).indexOf(n); if(i >= 0) c.inv.splice(i, 1); };
const ask = (f, A_) => { f.asks = f.asks || []; if(f.ask) f.asks.push(A_); else f.ask = A_; };
const nextAsk = f => { if(!f.ask && f.asks && f.asks.length) f.ask = f.asks.shift(); };
const liveF = f => f.list.filter(x => !x.dead && x.lp > 5);
const tgtOf = f => { const L_ = liveF(f); return L_.find(y => y.i === f.tgt) || L_[0]; };
const DIRS = (q, L_) => ch(q, ...L_.map(([d, n]) => [`${DIRN[d] || d}, to ${n}`, n]));
const MAGIC = ['Aborigine Pointing Bone', 'Bolt Through Neck Instructions', 'Boots of Speed', 'Crystal Ball', 'Deathbell of Demonic Summoning', 'Egyptian Death Mask', 'Eye of Horus', 'Indian Rope Trick Instructions', 'Laughing Globe', 'Levitation Tablet', 'Lightning Rod', 'Lightning Wand', 'Lucky Coin', 'Magic Fireball', 'Mask of Friendship', 'Orb of Incredible Destruction', 'Portable Decoder', 'Psionic Helm', 'Rainbow Bubble Pipe', 'Resurrection Wand', 'Sanctuary Scroll', 'Seeker Needle', 'Sleep Globe', 'Smarm Oil', 'Vorpal Sword', 'Xerox Copy'];
const MAGIC_K = {'Boots of Speed':'bootsP', 'Laughing Globe':'laugh', 'Magic Fireball':'fireball', 'Sleep Globe':'globe', 'Smarm Oil':'oil'};
const INSTR = {
  'Aborigine Pointing Bone':'Point it at a human or humanoid enemy in plain sight who has not surprised you, and spend 5 LIFE POINTS: he dies. One die tells how many uses it has.',
  'Bolt Through Neck Instructions':'The bolt unscrews safely from the left side. Left in place, touch its right side before a fight (once is enough, for this whole adventure): any 12 your opponent throws strikes the bolt and kills him. Remove the bolt and the effect is gone for good.',
  'Boots of Speed':'Two blows for every one of your opponent\u2019s, and you cannot be surprised. A pair wears out after three combats.',
  'Crystal Ball':'Broken and useless. Con some poor sucker into buying it: two dice, 9 or more, and he pays two dice times 10 Gold Pieces.',
  'Deathbell of Demonic Summoning':'Once: flick it and Fred comes, 66 LIFE POINTS, hits on 4, +7. One die: 3 to 6 he fights to the death for you; 1 or 2 he joins your opponent. He vanishes after one combat; then the bell sells for 500 Gold Pieces.',
  'Egyptian Death Mask':'Put it on and you appear stone dead: go on as if you had won the fight. Each use costs 1 LIFE POINT; one die tells how many uses.',
  'Eye of Horus':'Charged with 10 LIFE POINTS, it puts a human opponent in a trance for six free hacks. Three uses.',
  'Indian Rope Trick Instructions':'\u2018Booga Samblatt\u2019 with a finger on your nose makes a rope rise rigid to climb. Three uses; after that each use costs a PERMANENT LIFE POINT.',
  'Laughing Globe':'Thrown, up to three opponents laugh so much you get three strikes at each before they recover. Once.',
  'Levitation Tablet':'Swallowed with water: straight up, at most 50 feet. Once.',
  'Lightning Rod':'Carried in the left hand, it absorbs any lightning bolt thrown at you. One die tells how many before it breaks.',
  'Lightning Wand':'Lightning bolts that never miss: two dice of damage. Eight charges.',
  'Lucky Coin':'Wins one game of chance; then six times it adds 2 to a roll; then it sells for two dice times 5 Gold Pieces.',
  'Magic Fireball':'Thrown: 6 or more on two dice and it does 75 damage. Once.',
  'Mask of Friendship':'Put on before you enter a section: an automatic Friendly Reaction from anything you meet there. Seven charges.',
  'Orb of Incredible Destruction':'Thrown, one die: 4 to 6 wipes out any group of enemies; 1 to 3 wipes you out as well. Once.',
  'Portable Decoder':'A sort of slide rule with an inscription (page 213 in your book): work it out and it decodes secret messages.',
  'Psionic Helm':'One opponent scores only half damage for seven rounds. One die tells how many uses before it scrambles your brains and sends you to 14.',
  'Rainbow Bubble Pipe':'Rainbow bubbles. No known practical use.',
  'Resurrection Wand':'Charge it with 15 LIFE POINTS; then 9 or more on two dice resurrects you when you are killed. One die tells how many uses.',
  'Sanctuary Scroll':'An invisible bubble: no attack can damage you in a fight, but break it after four rounds or suffocate. Three uses.',
  'Seeker Needle':'Once: it seeks out a named opponent and removes half his LIFE POINTS.',
  'Sleep Globe':'Thrown: one enemy sleeps 12 rounds, 2 sleep 6, 3 sleep 4, 6 sleep 2, 12 sleep 1. Once.',
  'Smarm Oil':'Anointed, you get a Friendly Reaction from any human of the opposite sex. Two anointments.',
  'Vorpal Sword':'No damage bonus, 6 to hit; a natural 11 or 12 kills outright. Each fight with it makes EJ refuse the next one, two, three fights.',
  'Xerox Copy':'A replica of you in a fight: your opponent can strike the real you only every other round. One die tells how many uses.'};
const USES = {'Aborigine Pointing Bone':'boneN', 'Egyptian Death Mask':'maskN', 'Lightning Rod':'lrodN', 'Psionic Helm':'helmN', 'Resurrection Wand':'resN', 'Xerox Copy':'xeroxN'};
const FIXED = {'Eye of Horus':['horusN', 3], 'Lightning Wand':['wandN', 8], 'Lucky Coin':['coinN', 6], 'Mask of Friendship':['friendN', 7], 'Sanctuary Scroll':['sancN', 3], 'Indian Rope Trick Instructions':['ropeN', 3]};
const CITYS = NORTH.concat(SOUTH);

const FN = {
  /* the Dreamtime */
  dreamGo(c, st, H){ return [to('d' + c.g.lastRoll)]; },
  dreamBack(c, st, H){ if(!c.sf.sleptAt) return [to('3')]; const back = c.sf.sleptAt, q = c.sf.dreamQ; delete c.sf.sleptAt; delete c.sf.dreamQ; H.say(c, 'You wake.'); c.g.sec = back; c.g.q = q || []; return []; },
  coffin(c, st, H){ const n = H.num(st.n); if(n > 5) return [die('Your air runs out.')]; return [roll(`Attract their attention: a 6 (try ${n} of 5)`, 1, [[1, 5, [fn('coffin', {n:n + 1})]], [6, 6, [note('They hear you!'), fn('dreamBack')]]])]; },
  bonds(c, st, H){ const b = H.num(c.sf.bonds), e = H.num(c.sf.effort); if(e > b){ H.say(c, `Your effort ${e} beats the bonds\u2019 ${b}: you run.`); return [fn('dreamBack')]; } return [die(`The bonds\u2019 ${b} hold against your ${e}.`)]; },
  leg(c, st, H){ c.sf.legN = 3; H.say(c, 'Your real left leg will be numb for three sections: in a fight you miss every third strike.'); return [fn('dreamBack')]; },
  /* Merlin's House */
  mhGo(c, st, H){ const d = c.g.lastRoll; if(c.sf.mhNeed && d >= 3 && d !== 6) return [note(d === 3 ? 'The magic store: you must ignore it and try again for rations.' : d === 4 ? 'The bedroom: you must ignore it and try again for rations.' : 'The wicker room: nothing. Try again for rations.'), fn('mhRoll')];
    if(c.sf.mhNeed && d === 6) return [half('crashing through the roof'), note('Merlin\u2019s bathroom. Try again for rations.'), fn('mhRoll')];
    return [to('mh' + d)]; },
  mhRoll(c, st, H){ return [roll('Merlin\u2019s House: one die', 1, [[1, 6, [fn('mhGo')]]], {luck:false})]; },
  mhBack(c, st, H){ if(c.sf.mhNeed){ if(!hasC(c, 'Rations (week\u2019s supply)')) return [note('No rations yet: try again.'), fn('mhRoll')]; delete c.sf.mhNeed; }
    const back = c.sf.mhAt, q = c.sf.mhQ; delete c.sf.mhAt; delete c.sf.mhQ; if(!back) return [to('50')]; H.say(c, 'The whirlwind sets you back where you were.'); c.g.sec = back; c.g.q = q || []; return []; },
  magicNew(c, st, H){ const s = F_(c), known = s.known = s.known || {}, out = [];
    for(const n of MAGIC){ const k = MAGIC_K[n]; const have = k ? num(c[k]) > num(known[n] || 0) : hasC(c, n) && !known[n]; if(!have) continue;
      known[n] = k ? num(c[k]) : 1; out.push(note(`${n}: ${INSTR[n]}`));
      if(USES[n]) out.push(roll(`${n}: how many uses? One die`, 1, [], {k:USES[n], luck:false}), fn('usesSet', {k:USES[n]}));
      if(FIXED[n]) c[FIXED[n][0]] = num(c[FIXED[n][0]]) + FIXED[n][1];
      if(n === 'Smarm Oil' && !s.sex) out.push(ch('Smarm Oil works on the opposite sex: is Pip a boy or a girl?', ['A boy', [flag('sex', 'm')]], ['A girl', [flag('sex', 'f')]]));
      if(n === 'Lucky Coin') s.coinWin = 1; if(n === 'Vorpal Sword') s.vorp = 0; }
    return out; },
  usesSet(c, st, H){ c[st.k] = num(c[st.k]) + num(c.sf[st.k]); delete c.sf[st.k]; },
  /* the story */
  door7(c, st, H){ return [roll('Repair the door with Merlin\u2019s magic: 10 or more', 2, [[2, 9, [note('Not yet.'), fn('door7')]], [10, 12, [note('The door is mended.'), to(28)]]])]; },
  peasants70(c, st, H){ const o = [];
    if(hasC(c, 'Right of Passage token')) o.push(['Hand the leader your Right of Passage token', [to(111)]]);
    o.push(['Fight all twenty-five (magic, or EJ in good form)', [fight(Array.from({length:25}, (_, i) => ({n:`peasant ${i + 1}`, lp:30, hit:6, dmg:2, id:'pitch' + (i + 1), hum:true, sex:'m'})), {fr:false, note:'At least twenty-five, each 30 LIFE POINTS, striking on 6, +2 with the pitchforks.', win:111})]]);
    o.push(['Return the way you came', [ch('Back at the fork.', ['North, at 4', 4], ['South, at 37', 37], ['The corpse, at 10', 10])]]);
    return [ch('Twenty-five peasants with pitchforks want your Right of Passage token.', ...o)]; },
  dance(c, st, H){ const s = F_(c), here = String(c.g.sec), o = [];
    for(const [n, w] of [[5, 'the stone'], [16, 'the Slaughter Stone'], [15, 'a mound'], [26, 'a mound'], [56, 'the Gateway'], [72, 'the altar']]) if(String(n) !== here) o.push([`${n}: ${w}`, n]);
    if(s.voice) o.push(['Find a mound by its reversed number', [secret('Which section does the reversed number give?', 51, [fn('dance')], {'62':[to(62)]})]]);
    if(s.fiendOwe) o.push(['Leave the Giant\u2019s Dance for the fork in the road, to look for what you need', [ch('The fork.', ['North, at 4', 4], ['South, at 37', 37], ['South-west, at 70', 70], ['The yarrow, at 18', 18], ['The corpse, at 10', 10])]]);
    return [ch('The plan of the Giant\u2019s Dance: where next?', ...o)]; },
  druids(c, st, H){ return [fight([1, 2, 3].map(i => ({n:`Black Druid ${i}`, lp:20, hit:5, dmg:3, id:'druid' + i, hum:true, sex:'m'})), {bribe:2, bribeEach:true, peace:[note('They let you go.'), fn('dance')], note:'Three Black Druids with sickles: 20 LIFE POINTS, hit on 5, +3. Bribable (500 each); bribe or befriend them and you may go back to your plan.', win:8})]; },
  giant(c, st, H){ const o = [];
    if(hasC(c, 'sprig of cherry blossom')) o.push(['Give him your cherry blossom', [to(132)]]);
    o.push(['Try to pass him without it: a fight', [fight([{n:'the Giant', lp:499, hit:3, dmg:15, id:'giant', hum:true, sex:'m'}], {fr:false, note:'499 LIFE POINTS, strikes on 3, +15 with the club. Even the most potent death spell only renders him briefly unconscious: knock him out, or incapacitate him with magic, and you pass.', killAsKO:true, win:144})]]);
    o.push(['Back to your plan', [fn('dance')]]);
    return [ch('The Guardian of the Gateway asks for his cherry blossom.', ...o)]; },
  fiend(c, st, H){ const s = F_(c), ok = hasC(c, 'golden disc') && hasC(c, 'coded scroll (the Giant)');
    if(ok && s.fiendOwe){ const pay = H.test(c, 'rul:r120=b') ? [{t:'gold', n:-500, why:'the Fiend\u2019s bribe'}, roll('The bribe: 8 or more', 2, [[2, 7, [note('Refused; the gold is gone.'), fn('dance')]], [8, 12, [unflag('fiendOwe'), to(6)]]])] : [{t:'gold', n:-500, why:'the Fiend\u2019s bribe'}, unflag('fiendOwe'), to(6)];
      return [note('The Poetic Fiend: you have the coin and the instructions, and now he wants his 500 Gold Pieces as well.'), ch('Pay the Fiend?', ['Pay him 500 Gold Pieces', pay, num(c.gold) >= 500 ? undefined : 'f:never'], ['Back to your plan', [fn('dance')]])]; }
    if(ok) return [note('The Poetic Fiend checks your small gold coin and the coded instructions.'), to(6)];
    s.fiendOwe = 1; return [note('The Poetic Fiend: without the coin and the coded instructions you must go back and look, and he will want 500 Gold Pieces as well when you return.'), ch('Off to look.', ['To the fork: north, at 4', 4], ['To the fork: south, at 37', 37], ['To the fork: south-west, at 70', 70], ['The yarrow, at 18', 18], ['The smelly corpse, at 10', 10])]; },
  ghoul(c, st, H){ return [fight([{n:'Ghastly Guardian Ghoul', lp:Math.max(1, num(c.lp)), hit:4, dmg:5, id:'ghoul', ghoulP:true, hum:true, sex:'m'}], {fr:false, bribe:false, note:'It has exactly your LIFE POINTS, strikes on 4, +5 with the mace; its first hit poisons you: 3 LIFE POINTS every round until the fight is over. Never a Friendly Reaction from a ghoul.', win:22})]; },
  rations11(c, st, H){ const R = 'Rations (week\u2019s supply)', go = DIRS('Fed, you go on.', [['N', 19], ['S', 58]]);
    if(hasC(c, R)) return [note('You munch some rations.'), go];
    return [note('You have to eat: no rations, so you must try Merlin\u2019s House for them, again and again, until you get them or are killed.'), {t:'fn', f:'mhNeed'}, go]; },
  mhNeed(c, st, H){ c.sf.mhNeed = 1; c.sf.mhAt = c.g.sec; c.sf.mhQ = H.clone(c.g.q); c.g.q = []; return [fn('mhRoll')]; },
  confuse(c, st, H){ c.sf.conf = 3; H.say(c, 'Mental confusion: you will miss every second blow in your next three combats.'); },
  barbs(c, st, H){ const R = 'Rations (week\u2019s supply)', fo = [1, 2, 3].map(i => ({n:`Barbarian ${i}`, lp:12, hit:5, dmg:3, id:'barb' + i, hum:true, sex:'m'}));
    return [ch('Fight, run or surrender?', ['Run', [RUN]], ['Surrender: they take all your equipment but your magic and your sword', [fn('surrender'), DIRS('The Barbarians ride off.', [['N', 87], ['S', 58]])]],
      ['Fight', [fight(fo, {bribe:1, bribeAmt:300, bribeEach:true, bribeNeed:R, note:'Weak from hunger: 12 LIFE POINTS each, but they hit on 5, +3. Bribery: 300 Gold Pieces each, and all your rations. A Friendly Reaction is possible, rolled for each.', frEach:true, peace:[DIRS('They let you go.', [['N', 87], ['S', 58]])], win:65})]])]; },
  surrender(c, st, H){ const keep = c.inv.filter(n => MAGIC.includes(n) || ['Sphere of Warning', 'small ruby', 'ebony rod', 'Vron tooth', 'golden disc'].includes(n)); c.inv = keep; H.say(c, 'They take your equipment, but leave your magic and Excalibur Junior.'); },
  bgold(c, st, H){ const n = (num(c.sf.bg1) + num(c.sf.bg2) + num(c.sf.bg3)) * 10; c.gold = num(c.gold) + n; H.say(c, `+${n} Gold Pieces in the three bags.`); },
  cube89(c, st, H){ const v = c.sf.cube; delete c.sf.cube; return [to({Y:29, O:50, V:87, I:13}[v] || 58)]; },
  witches(c, st, H){ const W = [{n:'Minnie', lp:20, id:'minnie', minnie:true, sex:'f', hum:true}, {n:'Aggie', lp:20, id:'aggie', aggie:true, sex:'f', hum:true}, {n:'Scrog', lp:20, id:'scrog', scrog:true, auto:35, pills:6, sex:'f', hum:true}];
    const left = W.filter(x => !c.sf['frW_' + x.id]), tried = c.sf.frWtried;
    const f = fight(left, {fr:false, bribe:false, note:`The witches have 20 LIFE POINTS each, and magic coming out of their ears. Minnie\u2019s Jovian thunderbolt (6 or more: half your LIFE POINTS, once); Aggie\u2019s Kangling (6 or more: a jelly cube eats 10 of yours every round); Scrog swallows a Dragonfire pill each turn: 35 damage. None will take a bribe.`, win:97});
    if(tried) return [f];
    return [ch('A Friendly Reaction is possible with only one of the three: your choice.', ...left.map(x => [`Try for a Friendly Reaction with ${x.n}`, [flag('frWtried'), {t:'fr', y:[flag('frW_' + x.id), note(`${x.n} is friendly, and stands aside.`), fn('witches')], n:[fn('witches')], q:`A Friendly Reaction from ${x.n}`}]]), ['Just fight them', [flag('frWtried'), f]])]; },
  bog(c, st, H){ const go = DIRS('Out of the bog.', [['N', 87], ['E', 29], ['W', 11], ['SW', 17], ['S', 67]]);
    if(!hasC(c, 'Rope (50 feet coil)')) return [die('No rope: you sink all the way.')];
    return [roll('Lasso the rock with your rope: 4 or more', 2, [[2, 3, [die('You miss, and sink.')]], [4, 12, [go]]])]; },
  borfax(c, st, H){ if(hasC(c, 'Quartz Crystal')) return [note('The Borfax senses your quartz crystal and stops, transfixed.'), to(42)];
    return [fight([{n:'Borfax', lp:70, hit:5, dmg:4, borfax:true, id:'borfax'}], {fr:false, lossTo:65, note:'70 LIFE POINTS, strikes on 5: claws +4, then fangs +5 on its next hit, and so on. Take 65 of its LIFE POINTS and it rolls over and submits; kill it (to 0) and Ben goes berserk. Ben leaves the whole job to you.', win:[fn('borfaxEnd')]})]; },
  borfaxEnd(c, st, H){ if(!c.sf.borfaxKilled) return [to(42)]; delete c.sf.borfaxKilled;
    return [note('You have killed the Borfax: Ben goes berserk.'), fight([{n:'Ben the Warrior Dwarf', lp:30, hit:5, dmg:3, id:'ben', hum:true, sex:'m'}], {fr:false, note:'To the death: 30 LIFE POINTS, hits on 5, +3.', win:[DIRS('Walk away from the whole sorry mess.', [['W', 17], ['SW', 38], ['S', 53], ['E', 59], ['N', 24]])]})]; },
  vron(c, st, H){ const go = DIRS('The way on.', st.to);
    if(hasC(c, 'Vron tooth')) return [note('A pack of hunting Vron; your Vron tooth keeps them off.'), go];
    return [note('A pack of hunting Vron: three, and one die more.'), roll('How many more Vron? One die', 1, [], {k:'vronN', luck:false}), fn('vronF', {to:st.to})]; },
  vronF(c, st, H){ const n = 3 + num(c.sf.vronN), fo = Array.from({length:n}, (_, i) => ({n:`Vron ${i + 1}`, lp:20, hit:5, dmg:3, id:'vron' + c.g.sec + '_' + (i + 1)}));
    return [fight(fo, {fr:false, bribe:false, note:`${n} Vron, each 20 LIFE POINTS, hitting on 5, +3.`, win:[iff('!has:Vron tooth', [item('Vron tooth'), note('You take a Vron tooth, as protection.')], []), DIRS('The way on.', st.to)]})]; },
  raft(c, st, H){ const ok = ['Axe', 'Saw'].every(x => hasC(c, x)) && (hasC(c, 'Hammer') || hasC(c, 'Mallet')) && (hasC(c, 'Nails (half pound)') || hasC(c, 'Spikes (one dozen)'));
    const o = []; if(ok) o.push(['Build your raft and launch it', [st.set ? flag(st.set) : null, to(st.to)].filter(Boolean)]);
    for(const [d, n] of st.alt) o.push([`${DIRN[d]}, to ${n}`, [to(n)]]);
    return [ch(ok ? 'You have an axe, a saw, a hammer or mallet, and nails or spikes.' : 'A raft needs an axe, a saw, a hammer (or mallet) and nails (or spikes): from Merlin\u2019s House, if you like.', ...o)]; },
  swim(c, st, H){ return [roll('Swim for it: 3 or more', 1, [[1, 2, [die('You drown.')]], [3, 6, [DIRS('Ashore.', [['N', 40], ['E', 13]])]]])]; },
  tower86(c, st, H){ return [note('The bolted door crashes open: a Demonspawn, escaped from another reality.'), ch('It blinks at the light.', ['Fight it', [fight([{n:'Demonspawn', lp:80, hit:3, dmg:2, id:'demonspawn'}], {fr:false, bribe:false, note:'Weakened by 768 years: 80 LIFE POINTS, hits on 3, +2. Never friendly, and its bribe is 20 million.', win:106})]], ['Run like the clappers: swim', [fn('swim')]])]; },
  edge(c, st, H){ return [roll('The energies at the end of the world: one die', 1, [[1, 1, [to(29)]], [2, 2, [to(76)]], [3, 3, [to(13)]], [4, 4, [to(99)]], [5, 5, [to(58)]], [6, 6, [die('Turbulence rips you apart.')]]])]; },
  bridge54(c, st, H){ const back = c.g.prev && c.g.prev !== '54' ? String(c.g.prev) : '40', o = [];
    o.push(['Pay the toll, 500 Gold Pieces', [{t:'gold', n:-500, why:'the toll'}, to(76)], num(c.gold) >= 500 ? undefined : 'f:never']);
    o.push(['Hack them to pieces', [fight([1, 2].map(i => ({n:`dwarven Man at Arms ${i}`, lp:25, hit:5, dmg:3, arm:2, id:'maa' + i, hum:true, sex:'m'})), {note:'25 LIFE POINTS each, hit on 5, +3; armor takes 2 off.', win:76})]]);
    o.push([`Back to the section you just left (${back})`, [to(back)]]);
    return [ch('A toll bridge guarded by two dwarven Men at Arms: 500 gold.', ...o)]; },
  run(c, st, H){ return [roll('Running: one die', 1, [[1, 1, [die('They catch up and kill you from behind.')]], [2, 2, [to(87)]], [3, 3, [to(29)]], [4, 4, [to(76)]], [5, 5, [to(99)]], [6, 6, [to(38)]]])]; },
  r38(c, st, H){ return [to(H.test(c, 'rul:r38=b') ? 153 : 53)]; },
  /* the city */
  nude85(c, st, H){ if(hasC(c, 'False Beard and Moustache')){ c.sf.beard = 1; H.say(c, 'You whip out your false beard and moustache.'); return; }
    if(!c.sf.nudeSaid){ c.sf.nudeSaid = 1; H.say(c, 'A nude face: before each section in the city, one die; under 4 and a Wandering Dwarf Police Patrol stops you.'); } },
  city(c, st, H){ const here = String(c.g.sec), ban = c.sf.ban;
    const o = CITYS.filter(([n]) => String(n) !== here && String(n) !== ban).map(([n, w]) => [`${n}: ${w}`, [fn('cgo', {to:n})]]);
    if(here !== '85') o.push(['85: the bridge', [to(85)]]);
    return [ch('The City Plan: where next?', ...o)]; },
  cgo(c, st, H){ if(c.sf.ban && String(st.to) !== c.sf.ban) delete c.sf.ban;
    if(c.sf.beard || hasC(c, 'False Beard and Moustache')) return [to(st.to)];
    return [roll('A nude face in the city: one die, 4 or more and you go safely', 1, [[1, 3, [note('A Wandering Dwarf Police Patrol.'), roll('Patrol strength: one die', 1, [], {k:'patN', luck:false}), fn('patrol', {to:st.to})]], [4, 6, [to(st.to)]]], {luck:false})]; },
  patrol(c, st, H){ const n = Math.max(1, num(c.sf.patN)), o = [];
    o.push([`Fight the ${n} dwarves to the death`, [fight(Array.from({length:n}, (_, i) => ({n:`patrol dwarf ${i + 1}`, lp:15, hit:5, dmg:2, hum:true, sex:'m'})), {fr:false, note:'Patrol dwarves, like the constables: 15 LIFE POINTS, hit on 5, +2 with truncheons.', win:[to(st.to)]})]]);
    o.push(['Pay the fine of 200 Gold Pieces on the spot', [{t:'gold', n:-200, why:'the fine'}, to(st.to)], num(c.gold) >= 200 ? undefined : 'f:never']);
    o.push(['Go to Court', [roll('The Court', 2, [[2, 6, [die('You are hanged.')]], [7, 9, [flag('ban', String(st.to)), note(`Banned from ${st.to} for now: pick another section to visit first.`), CITY]], [10, 12, [note('Released with a caution.'), to(st.to)]]])]]);
    return [ch(`A patrol of ${n} challenges you.`, ...o)]; },
  guards(c, st, H){ const k = 'gN' + st.at; if(!c.sf[k]) return [roll('How many guards are in residence? Two dice', 2, [], {k, luck:false}), fn('guards', {at:st.at, a:st.a, b:st.b})];
    return [note(`A Guard Tower with ${c.sf[k]} guards: Blagwort or Blogwort? Answer at once!`), ch('Your answer?', ['Blagwort', st.a], ['Blogwort', st.b])]; },
  guardFight(c, st, H){ const n = Math.max(1, num(c.sf['gN' + st.at])); return [fight(Array.from({length:n}, (_, i) => ({n:`Guard ${i + 1}`, lp:15, hit:5, dmg:3, id:'guard' + st.at + '_' + (i + 1), hum:true, sex:'m'})), {first:'foe', fr:false, note:`A traitor! ${n} guards, 15 LIFE POINTS each, hit on 5, +3 with swords; you submit to one blow before EJ is out of his scabbard.`, win:[CITY]})]; },
  police(c, st, H){ const o = [];
    o.push(['Hand over all your gold', [{t:'fn', f:'allGold'}, CITY]]);
    o.push(['Go to Court', [roll('The Court', 2, [[2, 6, [die('You are hanged.')]], [7, 9, [fn('takeMagic'), CITY]], [10, 12, [note('Released with a caution.'), CITY]]])]]);
    o.push(['Fight the constable', [roll('He blows his whistle: how many more constables? One die', 1, [], {k:'copN', luck:false}), fn('copFight')]]);
    return [ch('The fine is all your gold; the alternative is Court.', ...o)]; },
  allGold(c, st, H){ H.say(c, `You hand over ${num(c.gold)} Gold Pieces.`); c.gold = 0; },
  takeMagic(c, st, H){ c.inv = c.inv.filter(n => !MAGIC.includes(n)); for(const k of Object.values(MAGIC_K)) c[k] = 0; for(const k of ['bolt', 'kang', 'pills', 'cryst']) c[k] = 0; H.say(c, 'All your magical equipment (except EJ) is taken from you.'); },
  copFight(c, st, H){ const n = 1 + num(c.sf.copN); return [fight(Array.from({length:n}, (_, i) => ({n:`constable ${i + 1}`, lp:15, hit:5, dmg:2, hum:true, sex:'m', whistle:i === 0})), {fr:false, note:`${n} dwarven constables, 15 LIFE POINTS each, hit on 5, +2; the first uses his first strike to blow his whistle.`, win:[CITY]})]; },
  alf(c, st, H){ c.sf.alfR = 1; return [note('Alf: bare hands, four rounds. You need 6, dice damage; Alf hits at +10, less what you scored on him that round. Still 10 or more LIFE POINTS after four rounds, and you are in.'), fn('alfR', {win:st.win})]; },
  alfR(c, st, H){ return [roll(`Round ${c.sf.alfR}: your punch, 6 or more`, 2, [], {k:'alfMe', luck:false}), roll(`Round ${c.sf.alfR}: Alf\u2019s punch, 6 or more`, 2, [], {k:'alfHim', luck:false}), fn('alfDo', {win:st.win})]; },
  alfDo(c, st, H){ const me = num(c.sf.alfMe), him = num(c.sf.alfHim), mine = me >= 6 ? me - 6 : 0, his = him >= 6 ? him - 6 + 10 : 0, d = Math.max(0, his - mine);
    if(d) H.chgLP(c, -Math.min(d, Math.max(0, num(c.lp) - 1)), {why:'Alf'}); H.say(c, `You score ${mine}, Alf ${his}: you lose ${d}.`);
    if(c.sf.alfR >= 4){ delete c.sf.alfR; if(num(c.lp) >= 10) return st.win; return [note('You cannot stand up to four rounds with Alf.'), CITY]; }
    c.sf.alfR++; return [fn('alfR', {win:st.win})]; },
  pay(c, st, H){ const n = num(c.sf.pay) * st.x; c.gold = num(c.gold) + n; H.say(c, `+${n} Gold Pieces in pay.`); },
  toss(c, st, H){ if(c.sf.got_toss) return [note('You already have the barman\u2019s token.'), CITY]; const o = [];
    if(c.sf.coinWin && hasC(c, 'Lucky Coin')) o.push(['Use the Lucky Coin: win this game of chance', [{t:'fn', f:'coinWin'}, flag('got_toss'), count('pewter', 1), CITY]]);
    o.push(['Toss for it', [roll('The barman\u2019s roll', 2, [], {k:'tossB', luck:false}), roll('Your roll: higher wins', 2, [], {k:'tossM'}), fn('tossDo')]]);
    return [ch('Toss for the pewter token?', ...o)]; },
  coinWin(c, st, H){ delete c.sf.coinWin; H.say(c, 'The Lucky Coin wins the toss.'); },
  tossDo(c, st, H){ if(num(c.sf.tossM) > num(c.sf.tossB)){ c.sf.got_toss = 1; c.pewter = num(c.pewter) + 1; H.say(c, 'You win the pewter token.'); } else H.say(c, 'You lose: buy him a drink.'); return [CITY]; },
  pickpocket(c, st, H){ if(num(c.pewter) > 0){ c.pewter--; H.say(c, 'A pickpocket steals one of your pewter tokens.'); } },
  rod(c, st, H){ if(c.sf.rodUsed || !hasC(c, 'ebony rod') || !hasC(c, 'small ruby')) return; return [ch('You have the Ebony Rod of Kraal and the ruby.', ['Use the rod now: 50 off the Berkwaddle before the fight starts', [flag('rodUsed'), flag('rodOn')]], ['Keep it', []])]; },
  berk(c, st, H){ const lp0 = c.sf.rodOn ? 50 : 100; delete c.sf.rodOn;
    return [fight([{n:'Giant Berkwaddle', lp:lp0, lp0:100, hit:4, dmg:5, arm:4, id:'berk'}], {fr:false, bribe:false, magic7:true, third:!!st.third, note:`100 LIFE POINTS${lp0 < 100 ? ' (50 gone to the rod)' : ''}, strikes on 4, +5; its scales take 4 off every blow, and you need 7 or more to use any magic on it.${st.third ? ' One hand tied: you miss every third strike.' : ''}`, win:171})]; }
};

/* death: Section 14 */
def(14, fn('dead14'));
FN.dead14 = (c, st, H) => [ch('That background music is a choir of angels: you are dead. Re-roll your LIFE POINTS and start your adventure again, with no more than old EJ. Enemies you killed come back, with half their LIFE POINTS.', ['Re-roll your LIFE POINTS and start again', [fn('restart')]])];
FN.restart = (c, st, H) => { H.rollLP(c); const keep = {};
  for(const k of ['rul', 'known', 'noBolt']) if(c.sf[k] != null) keep[k] = c.sf[k];
  const sphere = hasC(c, 'Sphere of Warning'); keep.got_sphere = sphere ? 1 : undefined;
  c.sf = keep; c.inv = ['Excalibur Junior'].concat(sphere ? ['Sphere of Warning'] : []); c.sf.wpn = 'ej'; c.gold = 0; c.pot = 0; c.salve = 0;
  for(const k of Object.values(MAGIC_K).concat(['bolt', 'kang', 'pills', 'cryst', 'copper', 'pewter', 'boneN', 'maskN', 'lrodN', 'helmN', 'resN', 'xeroxN', 'horusN', 'wandN', 'coinN', 'friendN', 'sancN', 'ropeN', 'helmU'])) c[k] = 0;
  c.sf.known = {}; H.say(c, `New LIFE POINTS: ${c.lpS} (best of ${c.lpTries.join(', ')}).${sphere ? ' The Sphere of Warning stays with you, even in death.' : ''}`);
  return [to(H.test(c, 'rul:r14=b') ? 50 : 3)]; };

/* ---------- fight actions: magic and the witches' things ---------- */
const MAGICK = ['bone', 'bell', 'dmask', 'horus', 'laugh', 'wand', 'fireball', 'orb', 'helm', 'sanc', 'needle', 'globe1', 'globe2', 'globe3', 'globe6', 'globe12', 'oil', 'xerox', 'tbolt', 'kang', 'pills', 'friend'];
const m7 = (f, st, k) => { if(st.magic7){ ask(f, {k:'m7', then:k, q:'Magic against the Berkwaddle: 7 or more on two dice', n:2, hint:'Under 7 and it does not work'}); return true; } return false; };
const EFFECT = {
  bone(c, st, f, H){ const x = tgtOf(f); if(!x) return; x.lp = 0; x.dead = true; H.say(c, `The pointing bone: ${x.n} dies.`); },
  bell(c, st, f, H){ ask(f, {k:'fred', q:'Fred comes: one die, 3 to 6 and he fights for you', n:1, hint:'1 or 2 and he joins your opponent'}); },
  dmask(c, st, f, H){ H.say(c, 'You appear stone dead: you go on as if you had won.'); return 'win'; },
  horus(c, st, f, H){ f.free = num(f.free) + 6; H.say(c, 'The Eye of Horus: a hypnotic trance, six free hacks.'); },
  laugh(c, st, f, H){ const n = Math.min(3, liveF(f).length); f.free = num(f.free) + 3 * n; H.say(c, `The Laughing Globe: ${n} opponent${n > 1 ? 's' : ''} helpless with laughter, three strikes at each.`); },
  wand(c, st, f, H){ const x = tgtOf(f); if(!x) return; const d = H.roll(2), v = H.sum(d); H.rec('Lightning Wand', d, 6, 0, ''); x.lp = Math.max(0, x.lp - v); H.say(c, `A lightning bolt that never misses: ${x.n} loses ${v} (${x.lp} left).`); return 'turn'; },
  fireball(c, st, f, H){ ask(f, {k:'fireball', q:'Throw the Magic Fireball: 6 or more', n:2, hint:'75 damage if it hits; gone either way'}); },
  orb(c, st, f, H){ ask(f, {k:'orb', q:'The Orb of Incredible Destruction: one die, 4 to 6', n:1, hint:'1 to 3 and it wipes you out as well'}); },
  helm(c, st, f, H){ c.helmU = num(c.helmU) + 1; if(c.helmU > num(c.helmN)){ H.say(c, 'The Psionic Helm scrambles your brains.'); c.lp = 0; return 'dead'; } const x = tgtOf(f); if(x){ x.helm = 7; H.say(c, `A blast of mental energy: ${x.n} scores only half damage for seven rounds.`); } },
  sanc(c, st, f, H){ f.sanc = 4; H.say(c, 'The Sanctuary Scroll: an invisible bubble for four rounds.'); },
  needle(c, st, f, H){ const x = tgtOf(f); if(!x) return; const n = Math.floor(x.lp / 2); x.lp -= n; H.say(c, `The Seeker Needle finds ${x.n}: half its LIFE POINTS (${n}).`); },
  oil(c, st, f, H){ H.say(c, 'Smarm Oil: a Friendly Reaction from your opponent.'); f.friendly = true; return 'win'; },
  xerox(c, st, f, H){ f.xerox = 1; H.say(c, 'A replica of you: your opponent can strike the real you only every other round.'); },
  tbolt(c, st, f, H){ ask(f, {k:'tbolt', q:'Minnie\u2019s Thunderbolt: 6 or more', n:2, hint:'Half your opponent\u2019s LIFE POINTS; once'}); },
  kang(c, st, f, H){ ask(f, {k:'kang', q:'Sound the Kangling: 6 or more', n:2, hint:'A jelly cube eats 10 of your opponent\u2019s LIFE POINTS every round'}); },
  pills(c, st, f, H){ const x = tgtOf(f); if(!x) return; x.lp = Math.max(0, x.lp - 35); H.say(c, `A Dragonfire pill: you breathe fire, ${x.n} loses 35 (${x.lp} left).`); return 'turn'; },
  friend(c, st, f, H){ H.say(c, 'The Mask of Friendship: an automatic Friendly Reaction.'); f.friendly = true; return 'win'; }
};
for(const n of [1, 2, 3, 6, 12]) EFFECT['globe' + n] = (c, st, f, H) => { const R = {1:12, 2:6, 3:4, 6:2, 12:1}[n]; const L_ = liveF(f).slice(0, n); for(const x of L_) x.sleep = R; H.say(c, `The Sleep Globe: ${L_.map(x => x.n).join(', ')} asleep for ${R} round${R > 1 ? 's' : ''}.`); };
const COST = {bone:c => { c.boneN--; return 5; }, bell:c => { dropC(c, 'Deathbell of Demonic Summoning'); c.inv.push('burned-out Deathbell'); }, dmask:c => { c.maskN--; return 1; }, horus:c => { c.horusN--; return 10; }, laugh:c => { c.laugh--; }, wand:c => { c.wandN--; }, fireball:c => { c.fireball--; }, orb:c => { dropC(c, 'Orb of Incredible Destruction'); }, helm:c => {}, sanc:c => { c.sancN--; }, needle:c => { dropC(c, 'Seeker Needle'); }, oil:c => { c.oil--; }, xerox:c => { c.xeroxN--; }, tbolt:c => { c.bolt--; }, kang:c => { c.kang--; }, pills:c => { c.pills--; }, friend:c => {}};
for(const n of [1, 2, 3, 6, 12]) COST['globe' + n] = c => { c.globe--; };
const FA = {};
for(const k of Object.keys(EFFECT)) FA[k] = (c, st, f, H) => { const lpc = COST[k] ? COST[k](c) : 0; if(lpc) H.chgLP(c, -lpc, {why:'the magic'}); if(num(c.lp) <= 0) return 'dead';
  if(m7(f, st, k)) return; return EFFECT[k](c, st, f, H); };
FA.bolt12 = (c, st, f, H) => { c.sf.boltOn = 1; H.say(c, 'You touch the right side of the bolt.'); };
FA.cryst = (c, st, f, H) => { c.cryst--; ask(f, {k:'cryst', q:'A dose of the invisibility crystals: one die', n:1, hint:'6 totally invisible; 5 your head only'}); };
FA.coin2 = (c, st, f, H) => { c.coinN--; f.plus2 = 1; H.say(c, 'The Lucky Coin: +2 on your next roll to hit.'); };
FA.gnurl = (c, st, f, H) => { delete c.sf.gnurl; f.allies = (f.allies || []).concat([{k:'gnurl', n:'the Gnurlbash Monster', lp:30, hit:6, dmg:2, tank:true}]); f.last = 'The Gnurlbash Monster fights for you.'; H.say(c, f.last); };

const SA = {
  mh(c, H){ c.sf.mhAt = c.g.sec; c.sf.mhQ = H.clone(c.g.q); c.g.q = []; return [fn('mhRoll')]; },
  yarrow(c, H){ dropC(c, 'yarrow'); delete c.sf.scorp; H.say(c, 'You munch the yarrow: the scorpion\u2019s poison is cured.'); },
  boots(c, H){ c.bootsP--; c.sf.boots = 3; H.say(c, 'You put on a pair of Boots of Speed: three combats.'); },
  ball(c, H){ c.sf.ballTried = 1; return [roll('Con a sucker into buying the Crystal Ball: 9 or more', 2, [[2, 8, [note('No takers.')]], [9, 12, [roll('He pays two dice times 10', 2, [], {k:'ballG', luck:false}), {t:'fn', f:'ballSold'}]]])]; },
  bellSell(c, H){ dropC(c, 'burned-out Deathbell'); c.gold = num(c.gold) + 500; H.say(c, 'You sell the burned-out Deathbell as a curio: 500 Gold Pieces.'); },
  coinSell(c, H){ dropC(c, 'Lucky Coin'); return [roll('Sell the Lucky Coin: two dice times 5', 2, [], {k:'coinG', luck:false}), {t:'fn', f:'coinSold'}]; },
  mask(c, H){ c.friendN--; c.sf.maskNext = 1; H.say(c, 'You put on the Mask of Friendship: whatever you meet in the next section will be friendly.'); },
  bolt(c, H){ c.sf.boltOn = 1; H.say(c, 'You touch the right side of the bolt: a charge of stored lightning is ready, for the whole adventure.'); },
  charge(c, H){ H.chgLP(c, -15, {why:'charging the Resurrection Wand'}); c.sf.resCharged = 1; H.say(c, 'The Resurrection Wand is charged.'); },
  unscrew(c, H){ c.sf.noBolt = 1; delete c.sf.boltOn; H.say(c, 'You unscrew the bolt from the left side.'); }
};
FN.ballSold = (c, st, H) => { dropC(c, 'Crystal Ball'); const n = num(c.sf.ballG) * 10; c.gold = num(c.gold) + n; H.say(c, `Sold, for ${n} Gold Pieces.`); };
FN.coinSold = (c, st, H) => { const n = num(c.sf.coinG) * 5; c.gold = num(c.gold) + n; H.say(c, `Sold, for ${n} Gold Pieces.`); };

const book = {id:'gq:5', sys:'gq', title:'Kingdom of Horror', series:'GrailQuest', start:'start', death:'14', S, fn:FN, FA, SA, repeatHalf:true, freeShop:true, shopKeep:true, teleAny:false,
  startLine:'Merlin calls you to Avalon: a rebellion, and Excalibur stolen.',
  kit0:{inv:['Excalibur Junior'], ff:0, fb:0, pot:0, salve:0}, kit:{inv:['Excalibur Junior'], ff:0, fb:0, pot:0, salve:0},
  newNote:'Excalibur Junior is with you; Merlin\u2019s magic and equipment were smashed by the peasants. Once he has explained it, roll for MERLIN\u2019S HOUSE from your Quest Journal to fetch things.',
  weapons:{'Vorpal Sword':0},
  armour:{'Breastplate':2},
  shop:[['Merlin\u2019s equipment store', ['Axe', 'Bandages', 'Boots', 'Breastplate', 'False Beard and Moustache', 'Hammer', 'Harp', ['Healing Potion (flask)', 0, {one:true, k:'pot', n:6, note:'six doses'}], ['Healing Salve (1 jar)', 0, {one:true, k:'salve', n:6, note:'six rubs'}], 'Knife', 'Lantern', 'Lute', 'Lyre', 'Mallet', 'Map of Fairy Kingdom', 'Nails (half pound)', 'Parchment (5 sheets)', 'Pipes of Pan', 'Powdered Ink', 'Pumpkin', 'Quartz Crystal', 'Quill Pen', 'Rations (week\u2019s supply)', 'Rope (50 feet coil)', 'Sack of Grain', 'Sandals', 'Saw', 'Sheepskin Jacket', 'Spikes (one dozen)', 'String (100 feet ball)', 'Tinderbox', 'Waterbag (full)', 'Wooden Plank (20 feet long)'].map(x => Array.isArray(x) ? x : [x, 0, {one:true}])],
    ['Merlin\u2019s magic store', MAGIC.map(n => MAGIC_K[n] ? [n, 0, {k:MAGIC_K[n], n:n === 'Smarm Oil' ? 2 : 1, stock:{'Boots of Speed':2, 'Magic Fireball':2, 'Laughing Globe':2, 'Sleep Globe':3, 'Smarm Oil':2}[n]}] : [n, 0, {one:true}])]],
  shopNote(c){ return c.g && c.g.sec === 'mh3' ? 'Choose by the name alone: what it does is told only once you have it. When an item runs out you may not pick it again, unless the store holds more.' : 'Mark off what you take: two items a visit.'; },
  test(c, t){ let m; if((m = t.match(/^(copper|pewter)>=(\d+)$/))) return num(c[m[1]]) >= +m[2]; if((m = t.match(/^toks>=(\d+)$/))) return num(c.copper) + num(c.pewter) >= +m[1]; },
  needAdj(c, st, base){ const f = c.g.fight; if((st.you || {}).hit) return base; if(F_(c).wpn === 'Vorpal Sword' && hasC(c, 'Vorpal Sword')) return 6; return base; },
  firstStrike(c, st, f, H){ if(f.bootsOn && st.first === 'foe'){ H.say(c, 'Boots of Speed: you cannot be surprised.'); return 'roll'; } if(f.invisMe){ return 'you'; } },
  onEnter(c, id, H){ const s = F_(c), out = []; if(id === '14' || /^(d\d|mh)/.test(id)) return out;
    if(num(s.legN) > 0){ s.legN--; if(!s.legN) out.push(note('Your leg is no longer numb.')); }
    if(s.scorp) out.push(lp(-2, 'the scorpion\u2019s poison'));
    if(s.maskNext){ delete s.maskNext; s.maskAt = id; } else if(s.maskAt && s.maskAt !== id) delete s.maskAt;
    if(s.fk && hasC(c, 'Sphere of Warning') && !s.fkSaid){ s.fkSaid = 1; }
    return out; },
  onDeath(c, why, H){ const s = F_(c); if(!s.resCharged || num(c.resN) < 1) return null;
    delete s.resCharged; c.resN--; const d = H.roll(2), v = H.sum(d); H.rec('Resurrection Wand', d, 9, 0, '9 or more'); if(v >= 9){ H.say(c, `The Resurrection Wand (${v}): you rise again, with your LIFE POINTS intact.`); c.lp = c.lpS + num(c.perm); c.g.fight = null; c.g.q = JSON.parse(JSON.stringify(S[c.g.sec].s)); H.say(c, 'You start this section again.'); H.run(c); return true; } H.say(c, `The Resurrection Wand fails (${v}).`); return null; },
  sheetActs(c, fi, H){ const s = F_(c), o = [];
    if(s.mhOk && !fi && !s.mhAt && !s.sleptAt && c.g.q[0] && c.g.q[0].t === 'choose' && !/^(d\d|mh)/.test(c.g.sec)) o.push(['Roll for MERLIN\u2019S HOUSE (one die)', 'mh']);
    if(s.scorp && hasC(c, 'yarrow')) o.push(['Munch some yarrow (cures the scorpion\u2019s poison)', 'yarrow']);
    if(!fi && num(c.bootsP) > 0 && !num(s.boots)) o.push(['Put on a pair of Boots of Speed (three combats)', 'boots']);
    if(!fi && hasC(c, 'Crystal Ball') && !s.ballTried) o.push(['Try to sell the Crystal Ball to some poor sucker', 'ball']);
    if(!fi && hasC(c, 'burned-out Deathbell')) o.push(['Sell the burned-out Deathbell (500 Gold Pieces)', 'bellSell']);
    if(!fi && hasC(c, 'Lucky Coin') && !s.coinWin && !num(c.coinN)) o.push(['Sell the spent Lucky Coin', 'coinSell']);
    if(!fi && num(c.friendN) > 0 && !s.maskNext) o.push([`Put on the Mask of Friendship before the next section (${c.friendN} charges)`, 'mask']);
    if(!fi && hasC(c, 'Bolt Through Neck Instructions') && !s.noBolt && !s.boltOn) o.push(['Touch the right side of the bolt through your neck', 'bolt']);
    if(!fi && hasC(c, 'Bolt Through Neck Instructions') && !s.noBolt) o.push(['Unscrew the bolt from the left side', 'unscrew']);
    if(!fi && num(c.resN) > 0 && !s.resCharged && num(c.lp) > 15) o.push(['Charge the Resurrection Wand with 15 LIFE POINTS', 'charge']);
    return o; },
  sheetRows(c){ const s = F_(c), r = [];
    if(num(c.copper) || num(c.pewter)) r.push(['Palace tokens', `${num(c.copper)} copper, ${num(c.pewter)} pewter`]);
    const M = []; for(const [k, n] of [['globe', 'Sleep Globe'], ['fireball', 'Magic Fireball'], ['laugh', 'Laughing Globe'], ['oil', 'Smarm Oil'], ['bootsP', 'pair of Boots of Speed'], ['bolt', 'Thunderbolt'], ['kang', 'Kangling blast'], ['pills', 'Dragonfire pill'], ['cryst', 'dose of crystals'], ['boneN', 'Pointing Bone use'], ['maskN', 'Death Mask use'], ['horusN', 'Eye of Horus use'], ['wandN', 'Lightning Wand charge'], ['coinN', 'Lucky Coin +2'], ['friendN', 'Mask of Friendship charge'], ['sancN', 'Sanctuary Scroll use'], ['xeroxN', 'Xerox Copy use'], ['lrodN', 'Lightning Rod charge'], ['resN', 'Resurrection Wand use']]) if(num(c[k]) > 0) M.push(`${c[k]} ${n}${c[k] > 1 && !/s$/.test(n) ? 's' : ''}`);
    if(M.length) r.push(['Magic', M.join(', ')]);
    const st = []; if(s.scorp) st.push('scorpion poison (2 a section)'); if(num(s.conf)) st.push(`confused (${s.conf} combats)`); if(num(s.legN)) st.push('numb leg'); if(num(s.boots)) st.push(`Boots of Speed (${s.boots} combats)`); if(s.boltOn) st.push('the bolt charged'); if(s.noBolt) st.push('no bolt'); if(s.beard) st.push('false beard'); if(s.resCharged) st.push('Resurrection Wand charged'); if(num(s.ejRefuse)) st.push(`EJ sulking (${s.ejRefuse} fights)`); if(s.maskNext || s.maskAt) st.push('Mask of Friendship on');
    if(st.length) r.push(['You', st.join(', ')]); return r; },
  fightStart(c, st, f, H){ const s = F_(c);
    if(num(s.conf) > 0){ s.conf--; f.conf = 1; H.say(c, 'Confused by the mountains: you miss every second blow this fight.'); }
    if(num(s.boots) > 0){ s.boots--; f.bootsOn = 1; }
    if(num(s.ejRefuse) > 0){ s.ejRefuse--; f.ejNo = 1; if(!s.wpn || s.wpn === 'ej') s.wpn = hasC(c, 'Vorpal Sword') ? 'Vorpal Sword' : 'fist'; H.say(c, 'EJ is jealous of the Vorpal Sword and will not fight this time.'); }
    if(s.wpn === 'Vorpal Sword') f.vorp = 1; },
  roundAdj(c, st, f, q, H){ const s = F_(c), nr = num(f.rnd) + 1;
    const dropYou = () => { const i = q.indexOf('you'); if(i >= 0){ q.splice(i, 1); return true; } return false; };
    const dropFoes = test => { for(let i = q.length - 1; i >= 0; i--) if(/^foe:/.test(q[i]) && test(f.list[+q[i].slice(4)])) q.splice(i, 1); };
    if(num(f.free) > 0){ const n = f.free; f.free = 0; q.length = 0; for(let i = 0; i < n; i++) q.push('you'); H.say(c, `${n} free strike${n > 1 ? 's' : ''}.`); return; }
    for(const x of f.list) if(num(x.sleep) > 0 && !x.dead){ x.sleep--; dropFoes(y => y === x); }
    if(f.bootsOn){ const n = q.filter(t => t === 'you').length; for(let i = 0; i < n; i++) q.splice(q.indexOf('you'), 0, 'you'); }
    for(const x of f.list) if(x.fast && !x.dead && x.lp > 5){ const t = 'foe:' + x.i, i = q.indexOf(t); if(i >= 0) q.splice(i, 0, t); }
    if(f.xerox && nr % 2 === 0){ dropFoes(() => true); H.say(c, 'Your replica: they strike at it this round.'); }
    if(f.invisMe && nr % 2 === 0) dropFoes(() => true);
    if(num(f.sanc) > 0){ f.sanc--; if(!f.sanc) H.say(c, 'You break the bubble.'); }
    if(f.cube){ const x = tgtOf(f); if(x){ x.lp = Math.max(0, x.lp - 10); H.say(c, `The jelly cube eats 10 of ${x.n}\u2019s LIFE POINTS (${x.lp} left).`); } }
    if(f.cubeMe) H.chgLP(c, -10, {why:'Aggie\u2019s jelly cube'});
    if(f.ghoulP) H.chgLP(c, -3, {why:'the Ghoul\u2019s poison'});
    if(num(c.lp) <= 5){ const a_ = f.list.find(x => !x.dead && x.lp > 0); if(a_){ q.length = 0; q.push('foe:' + a_.i); return; } }
    const mine = () => { f.myN = num(f.myN) + 1; return f.myN; };
    if(f.conf || st.grip0 || st.third || num(s.legN) > 0 || st.invisFoe){ for(let i = q.length - 1; i >= 0; i--) if(q[i] === 'you'){ const n = mine();
      if((f.conf && n % 2 === 0) || (st.invisFoe && f.free_ && n % 2 === 0) || (st.third && n % 3 === 0) || (num(s.legN) > 0 && n % 3 === 0)){ q.splice(i, 1); H.say(c, f.conf ? 'Confused: you miss this blow.' : st.third ? 'One hand tied: you miss every third strike.' : st.invisFoe ? 'It is invisible: you miss every second strike.' : 'Your numb leg: you miss every third strike.'); } } }
    if(st.grip && !f.free_){ for(let i = q.length - 1; i >= 0; i--) if(q[i] === 'you') q.splice(i, 1); if(!f.gripAsk){ f.gripAsk = 1; ask(f, {k:'grip', q:'Break its grip: 7 or more', n:2, hint:'Each failure crushes 6 LIFE POINTS out of you'}); } }
    for(const a of (f.allies || [])) if(a.lp > 0) q.splice(q.lastIndexOf('you') + 1 || q.length, 0, 'ally:' + a.k);
    for(const x of f.list) if(num(x.helm) > 0) x.helm--;
    if(!q.length) q.push('you'); },
  myDmg(c, st, x, dm, raw, H){ const f = c.g.fight, notes = []; let d = dm;
    if(F_(c).wpn === 'Vorpal Sword' && hasC(c, 'Vorpal Sword') && !(st.you || {}).noWeapons){ const L = c.g.lastDice || []; if(H.sum(L) >= 11 && L.length === 2){ d = x.lp; notes.push('A natural ' + H.sum(L) + ': the Vorpal Sword kills outright.'); } }
    if(x.borfax && x.lp - d <= 0) c.sf.borfaxKilled = 1;
    return {dm:d, note:notes.join(' ')}; },
  foeAdd(c, st, x, f, H){ if(x.whistle && !x.blew){ x.blew = 1; H.say(c, `${x.n} blows his whistle.`); return -99; }
    if(x.scrog){ if(num(x.pills) > 0){ x.pills--; } else x.auto = 0; }
    if(f.plus2){ } return 0; },
  foeHit(c, st, x, tot, H){ const f = c.g.fight;
    const T = (f.allies || []).find(a => a.tank && a.lp > 0);
    if(T){ const dm = Math.max(0, tot - x.hit + num(x.dmg) - num(T.arm)); T.lp = Math.max(0, T.lp - dm); if(T.lp <= 0) f.queue = f.queue.filter(t => t !== 'ally:' + T.k); return `it hits ${T.n} for ${dm} (${T.lp} left)${T.lp <= 0 ? `, and ${T.n} falls` : ''}.`; }
    if(F_(c).boltOn && !F_(c).noBolt && tot === 12){ x.lp = 0; x.dead = true; return 'a 12: the weapon strikes your bolt and the stored lightning kills it instantly.'; }
    if(num(f.sanc) > 0) return 'the Sanctuary bubble stops the blow.';
    if(x.minnie && !x.used && tot >= 6){ x.used = 1; if(num(c.lrodN) > 0){ c.lrodN--; return 'the Jovian thunderbolt: your Lightning Rod absorbs it.'; } const n = Math.floor(num(c.lp) / 2); H.chgLP(c, -n, {why:'Minnie\u2019s thunderbolt'}); return `the Jovian thunderbolt takes half your LIFE POINTS (${n}).`; }
    if(x.aggie && !x.used && tot >= 6){ x.used = 1; f.cubeMe = 1; return 'the Kangling: you are encased in a jelly cube that eats 10 LIFE POINTS every round.'; }
    if(x.ghoulP && !f.ghoulP){ f.ghoulP = 1; }
    if(x.poisonSc){ F_(c).scorp = 1; }
    return null; },
  foeDmg(c, st, x, dm, H){ let d = dm; if(x.borfax){ x.bh = num(x.bh) + 1; if(x.bh % 2 === 0) d += 1; } if(num(x.helm) > 0) d = Math.floor(d / 2); return d; },
  afterStrike(c, st, f, who, H){ if(f.plus2 && who === 'you') delete f.plus2;
    if(who === 'you' && f.vorp && !f.vorpN){ f.vorpN = 1; } },
  askRes(c, st, f, A_, v, d, H){ const x = tgtOf(f); let r;
    if(A_.k === 'm7'){ if(v >= 7){ H.say(c, `You roll ${v}: the magic works.`); r = EFFECT[A_.then](c, st, f, H); } else { H.say(c, `You roll ${v}: the Berkwaddle\u2019s immunity defeats your magic.`); r = 'turn'; } }
    if(A_.k === 'fred'){ const F = {k:'fred', n:'Fred', lp:66, hit:4, dmg:7}; if(v >= 3){ f.allies = (f.allies || []).concat([F]); H.say(c, `You roll ${v}: Fred fights to the death for you.`); } else { f.list.push(Object.assign({i:f.list.length, hits:0, lp0:66}, F, {k:undefined})); H.say(c, `You roll ${v}: Fred joins your opponent.`); } }
    if(A_.k === 'fireball'){ if(v >= 6 && x){ x.lp = Math.max(0, x.lp - 75); H.say(c, `You roll ${v}: the fireball does 75 (${x.lp} left).`); } else H.say(c, `You roll ${v}: the fireball misses.`); r = 'turn'; }
    if(A_.k === 'orb'){ if(v >= 4){ for(const y of f.list){ y.lp = 0; y.dead = true; } H.say(c, `You roll ${v}: the Orb wipes them all out.`); } else { for(const y of f.list){ y.lp = 0; y.dead = true; } c.lp = 0; H.say(c, `You roll ${v}: the Orb wipes you out as well.`); r = 'dead'; } }
    if(A_.k === 'tbolt'){ if(v >= 6 && x){ const n = Math.floor(x.lp / 2); x.lp -= n; H.say(c, `You roll ${v}: the thunderbolt takes ${n} (${x.lp} left).`); } else H.say(c, `You roll ${v}: the thunderbolt misses.`); r = 'turn'; }
    if(A_.k === 'kang'){ if(v >= 6){ f.cube = 1; H.say(c, `You roll ${v}: a jelly cube engulfs your opponent.`); } else H.say(c, `You roll ${v}: the Kangling will not sound.`); r = 'turn'; }
    if(A_.k === 'cryst'){ if(v === 6){ f.invisMe = 1; H.say(c, 'A 6: you are totally invisible. Your opponent misses every second strike.'); } else if(v === 5){ ask(f, {k:'flee', q:'Your head has vanished: your opponent must roll 6 or more, or run away in terror', n:2, hint:'Rolled for your opponent'}); } else H.say(c, `A ${v}: bits of you vanish, to your opponent\u2019s mild amusement.`); }
    if(A_.k === 'flee'){ if(v < 6){ H.say(c, `They roll ${v}, and run away in terror.`); r = 'win'; } else H.say(c, `They roll ${v}, and stand their ground.`); }
    if(A_.k === 'grip'){ if(v >= 7){ f.free_ = 1; H.say(c, `You roll ${v}: you break free.`); } else { H.chgLP(c, -6, {why:'the crushing grip'}); H.say(c, `You roll ${v}: 6 LIFE POINTS crushed out of you.`); delete f.gripAsk; if(num(c.lp) <= 0) r = 'dead'; } }
    nextAsk(f); return r; },
  fightActs(c, st, f, H){ const s = F_(c), o = [], y = st.you || {}, mg = !y.noMagic;
    if(mg && num(c.boneN) > 0 && hasC(c, 'Aborigine Pointing Bone') && liveF(f).some(x => x.hum) && st.first !== 'foe') o.push([`Point the bone (5 LIFE POINTS; ${c.boneN} left)`, 'bone']);
    if(mg && hasC(c, 'Deathbell of Demonic Summoning')) o.push(['Flick the Deathbell (once)', 'bell']);
    if(mg && num(c.maskN) > 0 && !st.noFeign) o.push([`Put on the Egyptian Death Mask (1 LIFE POINT; ${c.maskN} left)`, 'dmask']);
    if(mg && num(c.horusN) > 0 && liveF(f).some(x => x.hum)) o.push([`The Eye of Horus (10 LIFE POINTS; ${c.horusN} left)`, 'horus']);
    if(mg && num(c.laugh) > 0) o.push(['Throw the Laughing Globe', 'laugh']);
    if(mg && num(c.wandN) > 0) o.push([`The Lightning Wand (${c.wandN} charges)`, 'wand']);
    if(mg && num(c.fireball) > 0) o.push(['Throw a Magic Fireball', 'fireball']);
    if(mg && hasC(c, 'Orb of Incredible Destruction')) o.push(['Throw the Orb of Incredible Destruction', 'orb']);
    if(mg && hasC(c, 'Psionic Helm') && num(c.helmN) >= 0) o.push(['A blast from the Psionic Helm', 'helm']);
    if(mg && num(c.sancN) > 0 && !num(f.sanc)) o.push([`Read the Sanctuary Scroll (${c.sancN} left)`, 'sanc']);
    if(mg && hasC(c, 'Seeker Needle')) o.push(['Discharge the Seeker Needle', 'needle']);
    if(mg && num(c.globe) > 0){ const n = liveF(f).length; for(const k of [1, 2, 3, 6, 12]) if(k <= Math.max(1, n) || k === 1) o.push([`Throw a Sleep Globe at ${k} ${k === 1 ? 'enemy' : 'enemies'}`, 'globe' + k]); }
    if(mg && num(c.oil) > 0 && s.sex && liveF(f).some(x => x.hum && x.sex && x.sex !== s.sex) && st.fr !== false) o.push(['Anoint yourself with Smarm Oil', 'oil']);
    if(mg && num(c.xeroxN) > 0 && !f.xerox) o.push([`The Xerox Copy (${c.xeroxN} left)`, 'xerox']);
    if(mg && num(c.bolt) > 0) o.push(['Hurl Minnie\u2019s Thunderbolt (once)', 'tbolt']);
    if(mg && num(c.kang) > 0 && !f.cube) o.push([`Sound the Kangling (${c.kang} left)`, 'kang']);
    if(mg && num(c.pills) > 0) o.push([`Swallow a Dragonfire pill (${c.pills} left)`, 'pills']);
    if(mg && num(c.cryst) > 0 && !f.invisMe) o.push([`Take a dose of the invisibility crystals (${c.cryst} left)`, 'cryst']);
    if(mg && num(c.coinN) > 0 && !f.plus2) o.push([`The Lucky Coin: +2 on your next roll (${c.coinN} left)`, 'coin2']);
    if(s.maskAt === c.g.sec && !st.noMagicFR) o.push(['Your Mask of Friendship: an automatic Friendly Reaction', 'friend']);
    if(s.gnurl && !/^d/.test(c.g.sec)) o.push(['Call the Gnurlbash Monster to fight for you', 'gnurl']);
    return o; },
  allyOf(c, f, t){ const k = String(t).slice(5); return (f.allies || []).find(a => a.k === k && a.lp > 0) || null; },
  allyStrike(c, st, f, t, x, H){ const a = book.allyOf(c, f, t); if(!a) return; const d = H.roll(2), v = H.sum(d); H.rec(a.n, d, 6, 0, '');
    if(v < a.hit){ f.last = `${a.n} rolls ${v}: a miss.`; return; } const dm = Math.max(0, v - a.hit + num(a.dmg) - num(x.arm)); x.lp = Math.max(0, x.lp - dm); f.last = `${a.n} rolls ${v}: ${x.n} loses ${dm} (${x.lp} left).`; },
  fnTargets(x){ const T = {door7:['28'], cube89:['29', '50', '87', '13', '58'], edge:['29', '76', '13', '99', '58'], run:['87', '29', '76', '99', '38'], swim:['40', '13'], r38:['53', '153'], borfax:['42', '17', '38', '53', '59', '24'], borfaxEnd:['42', '17', '38', '53', '59', '24'],
      tower86:['106', '40', '13'], peasants70:['111', '4', '37', '10'], druids:['8'], giant:['132', '144'], fiend:['6', '4', '37', '70', '18', '10'], ghoul:['22'], rations11:['19', '58'], barbs:['65', '87', '58', '29', '76', '99', '38'], witches:['97'], bog:['87', '29', '11', '17', '67'],
      bridge54:['76', '40', '99'], tossDo:[], toss:[], dead14:['3', '50'], restart:['3', '50'], mhGo:['mh1', 'mh2', 'mh3', 'mh4', 'mh5', 'mh6'], mhRoll:['mh1', 'mh2', 'mh3', 'mh4', 'mh5', 'mh6'], mhNeed:['mh1', 'mh2', 'mh3', 'mh4', 'mh5', 'mh6'], berk:['171'],
      dreamGo:['d2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9', 'd10', 'd11', 'd12'], alfDo:['170', '175'], alfR:['170', '175'], alf:['170', '175']};
    if(x.f === 'raft') return [String(x.to)].concat(x.alt.map(a => String(a[1]))); if(x.f === 'vron' || x.f === 'vronF') return x.to.map(a => String(a[1]));
    if(x.f === 'dance') return ['5', '16', '15', '26', '56', '72', '51', '62', '4', '37', '70', '18', '10'];
    if(x.f === 'city' || x.f === 'patrol') return CITYS.map(n => String(n[0])).concat(['85']).concat(x.to ? [String(x.to)] : []); if(x.f === 'cgo') return [String(x.to)];
    if(x.f === 'guards') return [String(x.a), String(x.b)];
    return T[x.f] || []; },
  rulings:[{k:'r14', q:'After a death, where do you start again?', why:'Section 14 says only to start your adventure again.', a:'From the beginning, in the hamper (3)', b:'At the fork in the road (50), with Merlin\u2019s House open'},
    {k:'r38', q:'At 38, where does south go?', why:'The book prints 153, which is Blogwort Keep inside Scroghollow City; the river to the south of the salt flats is 53.', a:'To 53, the river', b:'To 153, as printed'},
    {k:'r120', q:'At 120, when you come back with the coin and the instructions, how is the Fiend\u2019s 500 paid?', why:'The book calls it a Bribe of 500 Gold Pieces, marked Special.', a:'Pay it and pass', b:'A bribe roll, 8 or more'}],
  pdfPage(sec, np){ const n = PG[String(sec)] || (/^d/.test(String(sec)) ? 101 : /^mh/.test(String(sec)) ? 98 : PG.start); return Math.min(np || 999, n); }
};
window.BOOKS.gq5 = book;
})();
