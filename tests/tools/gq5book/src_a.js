/* J. H. Brennan, Kingdom of Horror (GrailQuest 5, 1985). Sections 1 to 181, the call from Merlin, Merlin's House
   (mh1 to mh6), the Dreamtime (d2 to d12) and Running. The Giant's Dance, the Wilderness of the Fairy Kingdom and
   Scroghollow City are walked as the book's own plans and directions.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy. Steps run by gqg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const PG=__PG__; PG.start = 6;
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
__DREAM__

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
