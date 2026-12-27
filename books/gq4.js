/* J. H. Brennan, Voyage of Terror (GrailQuest 4, 1985). Sections 1 to 203, the call from Merlin, the Dreamtime (d2 to
   d12) and the Cross-Eyed Navigation islands (ce1 to ce6). Pip wakes on the Argo without Excalibur Junior; Plan 1 (the
   ship below decks), the Sea Chart and Plan 2 (the cottage at 160) are walked as the book's own lists of sections.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy. Steps run by gqg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const PG={"1":3,"2":5,"3":7,"4":7,"5":7,"6":7,"7":8,"8":9,"9":9,"10":9,"11":10,"12":10,"13":11,"14":11,"15":11,"16":13,"17":14,"18":14,"19":14,"20":14,"21":15,"22":15,"23":15,"24":16,"25":16,"26":16,"27":17,"28":18,"29":18,"30":19,"31":19,"32":19,"33":20,"34":21,"35":22,"36":22,"37":22,"38":23,"39":24,"40":25,"41":26,"42":26,"43":26,"44":27,"45":27,"46":28,"47":28,"48":28,"49":29,"50":30,"51":30,"52":31,"53":31,"54":31,"55":31,"56":32,"57":32,"58":32,"59":33,"60":33,"61":34,"62":34,"63":34,"64":34,"65":34,"66":35,"67":35,"68":36,"69":36,"70":37,"71":37,"72":37,"73":37,"74":38,"75":39,"76":41,"77":41,"78":41,"79":41,"80":43,"81":43,"82":44,"83":44,"84":45,"85":46,"86":46,"87":46,"88":46,"89":47,"90":48,"91":48,"92":49,"93":49,"94":49,"95":49,"96":51,"97":51,"98":52,"99":53,"100":53,"101":53,"102":54,"103":55,"104":55,"105":55,"106":55,"107":56,"108":57,"109":58,"110":59,"111":59,"112":59,"113":60,"114":60,"115":61,"116":61,"117":61,"118":62,"119":62,"120":62,"121":62,"122":63,"123":64,"124":64,"125":65,"126":65,"127":66,"128":66,"129":66,"130":67,"131":67,"132":67,"133":68,"134":69,"135":69,"136":69,"137":70,"138":71,"139":71,"140":71,"141":71,"142":72,"143":74,"144":74,"145":74,"146":74,"147":74,"148":75,"149":76,"150":76,"151":77,"152":78,"153":78,"154":78,"155":78,"156":79,"157":79,"158":80,"159":81,"160":81,"161":82,"162":82,"163":83,"164":83,"165":83,"166":84,"167":84,"168":85,"169":85,"170":86,"171":86,"172":87,"173":87,"174":88,"175":88,"176":88,"177":89,"178":89,"179":90,"180":90,"181":91,"182":92,"183":93,"184":93,"185":93,"186":93,"187":93,"188":94,"189":94,"190":94,"191":94,"192":95,"193":95,"194":96,"195":96,"196":96,"197":97,"198":98,"199":98,"200":99,"201":99,"202":99,"203":99}; PG.start = 3;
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
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes}, o||{}); for(const k of ['win','lose','ko','ghost','dead']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee) f.flee = [f.flee[0], A(f.flee[1])]; return f; };
const fr = (y, n, q) => ({t:'fr', y:A(y), n:A(n), q});
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const die = x => ({t:'die', x});
const secret = (q, too, no) => ({t:'secret', q, to:String(too), no:A(no)});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const DEATH = [die()];
const DREAM = {noArmour:true, noWeapons:true};
const WAKE = [fn('dreamBack')];
const once = (k, ...s) => iff('!f:got_' + k, [flag('got_' + k), ...s], []);
const PLAN = fn('plan1');                        /* any other section shown on Plan 1 */
const CHART = to('sea');                         /* back aboard the Argo, with the Sea Chart */
const P2 = at => fn('plan2', {at:String(at)});   /* the cottage at 160: rooms through their doors */
const key = k => iff('!f:k_' + k, [flag('k_' + k), fn('keys')], []);
const gem = (n, why) => ({t:'fn', f:'gem', n, why});
const SHIP = (q, ...o) => ch(q, ...o, ['Another section of Plan 1', [PLAN]]);

/* the Dreamtime (Appendix I) */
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
def('start', ch('Merlin needs you in his Time, right now.', ['You have never been to Merlin\u2019s Time: read the rules at 1', 1], ['You know all about dice fights and LIFE POINTS: go direct to 2', 2]));
def(1, note('The rules: LIFE POINTS, combat, healing, Sleep and the Dreamtime, Friendly Reactions, Bribery and EXPERIENCE.'), to(2));
def(2, note('The Saxons invade, and King Arthur finds that Excalibur has been swiped.'), to(15));
def(15, note('Merlin lives in a magical bubble at the bottom of the well in Glastonbury market square.'), to(30));
def(30, note('A bucket lands on Merlin in the middle of his Time Warp.'), to(40));

/* the little room on the Argo */
const R40 = (...x) => ch('What will you do?', ...x);
def(40, note('Straw, a round window, a linen tunic and sandals; no Excalibur Junior, no armor; the room goes up and down.'),
  R40(['Look for foam at your mouth (rabies?)', 50], ['Look through the round window', 60], ['Search the room', 70], ['Try the door', 8]));
def(50, note('No foam.'), R40(['Look through the window', 60], ['Try the door', 8], ['Search the room', 70]));
def(60, R40(['The window is too high: jump', 22], ['Check yourself for rabies', 50], ['Try the door', 8], ['Search the room', 70]));
def(70, note('A battered metal goblet, a wooden plate and a mouldy jam butty in the straw.'), R40(['Keep searching', 44], ['Check yourself for rabies', 50], ['Look through the window', 60], ['Try the door', 8]));
def(44, once('dagger44', item('rusty dagger'), note('A rusty +2 dagger: you hit on 6 or more, +2 damage.')), R40(['Look through the window', 60], ['Check yourself for rabies', 50], ['Try the door', 8]));
def(22, roll('Jump up to the window: 6 or more', 2, [[2, 5, [to(35)]], [6, 12, [to(54)]]]));
def(54, note('A glimpse of blue sky and sunshine, and a splash in the eye.'), R40(['Check yourself for rabies', 50], ['Search the room', 70], ['Try the door', 8]));
def(35, fn('ankle'), R40(['Try the door', 8], ['Search the room', 70], ['Check yourself for rabies', 50]));
def(8, note('The door is open: a narrow wooden corridor. Plan 1 shows where you can go.'), PLAN);

/* Plan 1: below decks */
def(5, SHIP('Wooden stairs here, going upwards.', ['Take the stairs', 113]));
def(11, SHIP('Wooden stairs here, going upwards.', ['Take the stairs', 113]));
const CH13 = x => [['Search the room', 7], ['Open the skull-and-crossbones chest', 24], ['Open the new chest', 62], ['Open the battered chest', 72]].filter(o => o[1] !== x);
def(13, SHIP('A large cabin for one important person, with three chests.', ...CH13(0)));
def(7, once('scroll', item('Wallbanger scroll'), note('The Wallbanger Ritual: read Appendix II only when you work the spell, which you can do once in this adventure.')), SHIP('The cabin.', ...CH13(7)));
def(24, iff('f:c24', [note('You have opened this chest already.'), to('24b')], [flag('c24'), roll('Your LUCK: one die, then the test: one die', 2, [], {luck:false}), fn('trap24')]));
def('24b', SHIP('The cabin.', ...CH13(24)));
def(9, once('med9', {t:'count', k:'pot', n:6}, {t:'count', k:'salve', n:5}, item('magical quinine'), note('Healing potion (six doses of two dice), salve (five applications of 3) and magical quinine, which cures malaria.')), SHIP('The cabin.', ...CH13(24)));
def(62, once('gold62', gold(1000, 'the new chest')), SHIP('The cabin.', ...CH13(62)));
def(72, iff('f:c72', [note('This chest is open (or will not open for you).'), to('72b')], [flag('c72'), roll('Your SKILL with the lock: one die, then another; the first must be higher', 2, [], {luck:false}), fn('lock72')]));
def('72b', SHIP('The cabin.', ...CH13(72)));
def(17, once('stil', item('poison stiletto'), {t:'count', k:'stil', n:12}, note('The poison stiletto: +1 damage, and each hit poisons your foe for 2 LIFE POINTS every round after; twelve hits of poison.')), SHIP('The cabin.', ['Search the room', 7], ['Open the new chest', 62], ['Open the skull-and-crossbones chest', 24]));
def(18, iff('f:open18', [to(150)], [SHIP('A locked door.', ['Kick it in', 105], ['Pick the lock', 139])]));
def(105, lp(-3, 'kicking a door in sandals'), SHIP('The door is as solid as ever.', ['Pick the lock', 139]));
def(139, roll('Pick the lock: 9 or more', 2, [[2, 8, [note('The lock resists your best efforts.'), PLAN]], [9, 12, [flag('open18'), to(150)]]]));
def(150, flag('armory'), {t:'shop', g:1, q:'The weapon store: kit yourself out', cap:{arm:3}, done:'That will do'}, note('The Argonauts can be armed from here too.'), PLAN);
def(20, iff('f:lock20', [note('The sea dog locked this store behind him.'), PLAN], [SHIP('Casks and barrels.', ['Knock the bung out of a barrel', 77], ['Knock the bung out of a cask', 125])]));
const DOG = (drunk) => ch('A grizzled old sea dog with a +1 club comes at you.', ['Fight him to the death', [fight([{n:'old sea dog', lp:25, hit:6, dmg:1, id:'seadog'}], {first:'foe', drunk, note:drunk ? 'He surprised you: first strike. Well gone with drink, you miss every second strike.' : 'He surprised you: first strike.', win:[flag('dog'), PLAN], ko:[flag('dog'), PLAN]})]],
  ['Do not fight', [lp(-4, 'one bash of his club'), flag('lock20'), note('He throws you out, locks the store and leaves by the door to 5.'), PLAN]]);
def(77, iff('f:dog', [note('Water, and nobody minds now.'), PLAN], [DOG(false)]));
def(125, SHIP('Wine, and a good class of wine.', ['Taste it', 90], ['Try a barrel instead', 77]));
def(90, iff('f:dog', [note('Superb wine.'), PLAN], [DOG(true)]));
def(26, iff('f:cook', [to(4)], [iff('f:no26', [note('You may not come back in here.'), PLAN], [ch('A fat cook with a meat cleaver: \u2018Out!\u2019',
  ['Fight the fat man', [fight([{n:'fat cook', lp:30, hit:5, dmg:3, id:'cook'}], {win:[flag('cook'), to(4)], ko:[flag('no26'), note('He has knocked you out: you may go anywhere on Plan 1 but here.'), PLAN]})]], ['Withdraw gracefully', [PLAN]])])]));
def(4, note('A lot of food, most of it raw, and nothing else of interest.'), PLAN);
def(31, iff('f:c31', [note('You have been through these chests.'), PLAN], [SHIP('Hammocks and twelve large chests.', ['Investigate the chests', [flag('c31'), roll('The chests', 2, [[2, 4, [to(3)]], [5, 8, [to(16)]], [9, 12, [to(135)]]])]])]));
def(3, note('All twelve chests are locked.'), PLAN);
def(16, lp(-1, 'a snake that is not venomous'), SHIP('Old clothes, and a snake.', ['Examine the last chest', 100]));
def(100, roll('Another snake: 9 or more and it slithers away', 2, [[2, 8, [to(145)]], [9, 12, [to(82)]]]));
def(82, note('Only old clothes.'), PLAN);
def(145, flag('poison10'), note('The snake is poisonous: you lose 10 LIFE POINTS every time you move to a new section, until you find a cure for snakebite. Healing restores LIFE POINTS but does not cure it.'), PLAN);
def(135, once('gold135', gold(10, 'a purse in the last chest')), PLAN);
def(47, iff('f:spider', [note('Provisions, and a squashed spider.'), PLAN], [note('Provisions, and a Poisonous Spider.'), fight([{n:'Poisonous Spider', lp:6, hit:5, id:'spider'}], {first:'you', fr:false, oneHit:'Its bite kills you outright.', win:[flag('spider'), PLAN]})]));
def(52, iff('f:no52', [note('You may never enter this room.'), PLAN], [iff('f:in52', [to(6)], [roll('Get through the locked door: 7 or more', 2, [[2, 6, [flag('no52'), note('No: you may never enter this room.'), PLAN]], [7, 12, [flag('in52'), to(6)]]])])]));
def(6, iff('f:t6', [note('The treasure room has been emptied.'), PLAN], [note('A treasure room, and six savage guards (20 LIFE POINTS, hit on 5, +2 swords, armor 3).'), fn('frEach', {n:6, foe:{n:'Guard', lp:20, hit:5, dmg:2, arm:3}, id:'g6', all:[note('All six are friendly: you may leave safely, without any treasure.'), PLAN], win:[flag('t6'), gold(500, 'all you can carry'), gem(1500, 'gems'), PLAN]})]));
def(57, iff('f:g57', [note('The guardroom is empty now.'), PLAN], [ch('A guardroom with twelve guards (15 LIFE POINTS, hit on 5, +2 swords, leather armor 2).', ['Bribe them, or try for Friendly Reactions, and fight the rest', [fn('frEach', {n:12, foe:{n:'Guard', lp:15, hit:5, dmg:2, arm:2}, id:'g57', bribe:2, gpEach:10, all:[flag('g57'), PLAN], win:[flag('g57'), PLAN]})]],
  ['Pretend you have lost your way', [lp(-10, 'a beating'), note('They throw you out.'), PLAN]])]));
def(64, note('Foodstuffs: have a munch.'), PLAN);
const G67 = i => ({n:`Guard ${i}`, lp:25, hit:6, dmg:2, arm:2, id:'g67_' + i});
def(67, iff('f:jason', [note('The cells are open now.'), PLAN], [ch('Three barred doors, with a villainous guard before each (25 LIFE POINTS, +2 short swords, shields 2). They fight one at a time.',
  ['Fight them', [fight([G67(1)], {fr:false, win:[fight([G67(2)], {fr:false, win:[fight([G67(3)], {fr:false, win:95})]})]})]],
  ['Bribe them (500 Gold Pieces)', [{t:'bribe', cost:500, y:[to(95)], n:[note('Refused: you must fight.'), fight([G67(1)], {fr:false, win:[fight([G67(2)], {fr:false, win:[fight([G67(3)], {fr:false, win:95})]})]})]}], 'gold>=500'],
  ['Back out and try another section', [PLAN]])]));
def(74, {t:'shop', g:0, max:6, q:'The gear store: pick six things to carry', done:'I have picked'}, PLAN);
def(95, flag('jason'), iff('f:poison2|f:poison10', [unflag('poison2'), unflag('poison10'), note('The conch also cures you of poison.')], []),
  note('Jason, Hercules, Achilles and the Argonauts are free. Find them weapons, then take the stairs at 5 or 11 up to the pirates.'), PLAN);

/* the upper deck */
const PIRATE = i => ({n:`Pirate ${i}`, lp:25, hit:6, dmg:3, id:'pir' + i});
def(113, iff('f:jason', [fn('royal')], [ch('Ten pirates with Asiatic swords (+3) come at you, each with 25 LIFE POINTS.', ['Fight them all', [fight([1,2,3,4,5,6,7,8,9,10].map(PIRATE), {fr:false, win:10})]],
  ['Retreat below: 5 or more', [roll('Duck back below decks: 5 or more', 2, [[2, 4, [note('You must fight them.'), fight([1,2,3,4,5,6,7,8,9,10].map(PIRATE), {fr:false, win:10})]], [5, 12, [PLAN]]])]])]));
def(10, flag('captain'), note('The crew elect you Captain and will take you anywhere. Their chart is inside the back cover.'), CHART);
def('sea', fn('chart'));

/* Cross-Eyed Navigation (Appendix III) */
const BACKTO = [fn('ceBack')];
def('ce1', lp(-3, 'a bog-hole in the fog'), fight([{n:'Greater Spotted Pondoozlewazzle Bird', lp:100, hit:12, id:'pondoo'}], {first:'you', fr:false, oneHit:'It sits on you: squashed flat.', note:'It needs a 12 to sit on you, and that is the end of you.', win:BACKTO}));
def('ce2', roll('The cannibals: above 6 and they take you for something else', 2, [[2, 6, [fight([{n:'the cannibal chief\u2019s daughter', lp:35, hit:5, dmg:3, id:'canni'}], {fr:false, win:[roll('Escape the tribe: above 4', 2, [[2, 4, [die('The tribe eats you raw.')]], [5, 12, BACKTO]])]})]], [7, 12, BACKTO]]));
def('ce3', roll('Bitten: above 6 a seabird, else a mosquito', 2, [[2, 6, [lp(-1, 'a mosquito'), flag('malaria'), note('Malaria: you strike only every second round, until magic quinine (or six doses of Healing Potion and one of salve) cures it.'), ...BACKTO]], [7, 12, [lp(-10, 'a seabird'), ...BACKTO]]]));
def('ce4', roll('Outrun the lava', 2, [[2, 7, [die('Frizzled by the lava.')]], [8, 10, [lp(-15, 'the lava'), ...BACKTO]], [11, 12, BACKTO]]));
def('ce5', roll('Cricri birds\u2019 eggs: one die', 1, [], {k:'cricri', luck:false}), fn('cricri'), ...BACKTO);
def('ce6', fn('kimono'));

/* Demondim Isle */
def(12, ch('A desolate, gloomy island: cliffs, and two inlets too shallow for the ship.', ['Risk it alone in the rowboat', 19], ['Navigate to another island', [CHART]]));
def(19, ch('Which inlet?', ['The western inlet', 23], ['The southern inlet', 33]));
def(23, ch('A line of reefs across the inlet.', ['Turn back (the crew will make you leave this island alone from now on)', [flag('no12'), CHART]], ['Risk the reefs', [roll('The reefs', 2, [[2, 4, [to(53)]], [5, 9, [to(63)]], [10, 12, [to(73)]]])]]));
def(53, note('The rowboat smashes on the reefs.'), to(21));
def(63, iff('has:caul', [note('You drown, but the caul saves you: you are flung ashore like the others.'), to(21)], [die('The reefs drown you.')]));
def(21, fn('wreck'), roll('LIFE POINTS lost on the rocks: two dice', 2, [], {hurt:true, why:'the rocky shore', luck:false}), item('driftwood club'), note('A piece of driftwood: a +2 club.'), to(38));
def(73, fn('wreck'), item('driftwood club'), note('Ashore uninjured, but your gear is lost: a piece of driftwood makes a +2 club.'), to(38));
def(33, iff('f:gopi', [note('Gopi Krishna puts paid to the sea serpent at once.'), fn('wreck'), item('driftwood club'), to(38)],
  [fight([{n:'Sea Serpent', lp:80, hit:6, dmg:4, id:'serpent'}], {fr:false, note:'Never friendly, never bribed.', win:[fn('wreck'), item('driftwood club'), note('You lose your boat, weapons and equipment, but reach the shore: driftwood makes a +2 basher.'), to(38)]})]));
def(38, ch('A dead-end valley, six Demondim, and a crack of a cave thirty feet up the northern cliff.', ['Move forward bravely to meet them', 86], ['Climb to the cave', 131]));
def(86, note('They count you and rush you.'), to(92));
def(131, roll('The climb: 9 or more', 2, [[2, 8, [to(25)]], [9, 12, [to(48)]]]));
def(25, lp(-15, 'the fall'), to(92));
def(92, note('Your blows do the Demondim no harm at all: they carry you off.'), to(34));
def(34, ch('An arena packed with Demondim; a hooded figure with a crystal-bladed knife comes towards you.', ['Attack the hooded figure', 58], ['Play the harmless lunatic', 71], ['Wait and see', 45]));
def(58, ch('He dodges you and warns you off, in rhyme.', ['Stop attacking', 45], ['Keep attacking', 143], ['Pretend to be a lunatic after all', 71]));
def(143, die('The crystal knife shatters against you, in a silent explosion.'));
def(71, note('\u2018I say there, are you all right?\u2019'), to(45));
def(141, die('The Fiend\u2019s crystal knife finds its mark.'));
def(45, ch('The Poetic Fiend, King and High Priest of the Demondim, offers to save you.', ['Lie quietly on the altar stone', 148], ['Take another swing at him', 141]));
def(148, iff('!f:knife148', [flag('knife148'), item('crystal knife')], []), iff('!p:fkey', [pflag('fkey'), fn('keys')], []),
  note('The crystal knife never misses and kills anything with one blow, but you must have first strike, and it shatters. The tiny golden key stays with you even in 14.'),
  ch('Complete the Fiend\u2019s limerick with a last line of your own.', ['I have finished the limerick', 103]));
def(103, note('The crystals arc, and you are back aboard the Argo.'), CHART);
def(48, ch('A fork in the fissure, and a diagram scratched on the wall.', ['The narrow route, north-west', 27], ['The wider route, north-east', 66]));
def(27, iff('f:p27', [note('You broke through here before.'), to(32)], [note('Six stone pillars seal the passage west. Roll their STRENGTH, then try to smash them, weakest first: two dice must beat a STRENGTH by 8 or more. One try at each.'),
  roll('The six pillars\u2019 STRENGTH: one die each', 6, [], {luck:false}), fn('pillars', {i:0})]));
def(32, ch('A ledge path down the cliff to a valley running north and south.', ['South, towards the smoke', 107], ['North', 68]));
def(107, iff('has:Vulcan\u2019s breastplate', [note('Vulcan has gone back to his forge.'), to(32)], [ch('Vulcan the smith: the breastplate is yours if you beat him in unarmed combat.', ['Accept the challenge', 29], ['Go back to 32', 32])]));
def(29, ch('He has 100,000 LIFE POINTS, and a +50 hammer.', ['Go back to 32', 32], ['The contest', 144]));
def(144, fight([{n:'Vulcan', lp:100000, hit:9, dmg:50, id:'vulcan'}], {fr:false, vulcan:true, lossTo:18, you:{noWeapons:true}, noKO:true,
  note:'Fists only. You wear the breastplate: it stops his first two blows completely, then counts as armor 4. He surrenders when he has lost 18.', win:[item('Vulcan\u2019s breastplate'), note('Vulcan\u2019s breastplate: in every fight it stops the first two blows against you completely, then counts as armor 4.'), to(32)]}));
def(68, ch('A sound rowboat on the beach, and a note with a magic word: PRODUCTOVIT, which will carry you straight to 34, once, even in a fight.', ['Pronounce PRODUCTOVIT now', [flag('productUsed'), to(34)]], ['Row back to the Argo, keeping the word', [iff('!f:productUsed', [flag('product')], []), CHART]]));
def(66, ch('A large cavern with three exits.', ['East', 34], ['North', 36], ['North-east', 55], ['Search this cavern', 151]));
def(151, iff('f:lizard', [to(28)], [fight([{n:'Superlizard', lp:18, hit:9, mult:6, id:'lizard'}], {first:'foe', fr:false, note:'It surprises you: first strike. It needs 9 to hit, but does six times the damage the dice show.', win:[flag('lizard'), ch('The Superlizard is dead.', ['Go on searching', 28], ['East', 34], ['North', 36], ['North-east', 55])]})]));
def(28, once('xbow', item('crossbow'), {t:'count', k:'bolts', n:6}, note('A crossbow and six bolts: you always strike first, hit on 3 or more, and each bolt does 15 damage whatever the dice show. Useless once the bolts are gone.')),
  ch('The cavern.', ['East', 34], ['North', 36], ['North-east', 55], ['Back to 48', 48]));
def(36, die('A shaft hidden under the fungus.'));
def(55, die('The lava pool erupts.'));

/* Shipwreck Isle, with Jason */
def(137, ch('A ships\u2019 graveyard of reefs; on a hill, a golden sheep.', ['Try to reach Shipwreck Isle', 49], ['Try another destination', 37]));
def(37, die('\u2018Not land?\u2019 A trusty belaying pin cracks your skull.'));
def(49, note('The Golden Fleece, with the sheep inside: Jason comes with you in the rowboat.'), to(39));
def(39, fn('isle39'));
def(51, ch('An imposing, drunkenly designed mansion by the shore. No guards, no sound.', ['Enter', 96], ['Back to 39', 39]));
def(96, ch('The floor feels rough; the door falls in; the wall shakes.', ['Investigate further', 78], ['Back to 39', 39]));
def(78, die('The whole jerry-built place caves in.'));
def(61, iff('f:no61', [note('You may never visit the ruined castle again.'), to(39)], [ch('A grim castle; invisible arrows hiss past.', ['Go on', 126], ['Turn back to 39', 39])]));
def(126, iff('f:archer', [to(173)], [ch('A haunted ruin, and the Phantom Archer approaches.', ['Stay and deal with the spook', 84], ['Back to 39', 39])]));
def(84, fight([{n:'Phantom Archer', lp:35, hit:8, halfLP:true, id:'archer'}], {fr:false, note:'His touch takes half your current LIFE POINTS whatever the dice show: he can knock you out, never kill you.', noDie:true,
  win:[flag('archer'), to(173)], ko:[flag('no61'), note('You come to at 39, forever debarred from the ruined castle.'), to(39)]}));
def(173, once('balloon', item('hot air balloon'), note('A hot air balloon: it will fly you to any of the other places on this island.')), ch('Fly the balloon to:', ['The mansion', 51], ['The farm', 112], ['The village', 65], ['The cottage', 120], ['The well', 97], ['The lake', 88]));
def(112, ch('A farm, a rosy-cheeked woman, and chickens eyeing you hungrily.', ['Accept her invitation', 132], ['Refuse it', 140]));
def(132, note('Scones and strong purple wine: you sink into darkness.'), to(114));
def(114, roll('How hard is the lock? Two dice', 2, [], {k:'lock114', luck:false}), fn('cell114'));
def(159, note('Free!'), to(39));
const FERRET = i => ({n:`Ferret ${i}`, lp:4, hit:6, dmg:1});
def(140, iff('f:farm', [to(123)], [note('Twelve giant Ferrets masquerading as Chickens: you and Jason fight six each.'),
  fight([1,2,3,4,5,6].map(FERRET), {fr:false, win:[fn('asJason', {go:1}), fight([7,8,9,10,11,12].map(FERRET), {fr:false, you:{hit:5, noWeapons:true, noArmour:true, noMagic:true}, note:'Jason fights his six (25 LIFE POINTS, hits on 5, dice damage).', win:[fn('asJason', {go:0}), fight([{n:'the farm woman', lp:20, hit:6, evil:12, id:'witch140'}], {fr:false, note:'On a 12 she slays you with the Evil Eye; otherwise her fists do the dice damage.', win:[flag('farm'), to(123)]})]})]})]));
def(123, once('farm', {t:'count', k:'pot', n:3}, {t:'count', k:'anti', n:1}, item('caul'), note('A healing potion (three doses), an anti-poison potion that cures one poisoning, and a caul: it will save you from drowning.')), to(39));
def(65, iff('f:boar', [ch('The pigsty.', ['Search it', 76], ['Back to 39', 39])], [fight([{n:'Boar', lp:35, hit:5, dmg:3, id:'boar'}], {note:'The village is a pigsty, and the Boar attacks you, not Jason.', win:[flag('boar'), ch('The Boar is dead.', ['Back to 39', 39], ['Search the sty', 76])]})]));
def(76, key('76'), note('A little golden key in the sty.'), to(39));
def(120, ch('A cottage with a moat, and a narrow wooden walkway to the door.', ['Cross the walkway', 87], ['Back to 39', 39]));
def(87, iff('f:harpies', [to(160)], [fight([1, 2, 3].map(i => ({n:`Harpy ${i}`, lp:25, hit:5, dmg:3, id:'harpy' + i})), {bribe:3, bribeEach:true, you:{hit:8}, note:'Swooping in three dimensions: you need 8 or more to hit them.', win:[flag('harpies'), to(160)]})]));
def(160, iff('!f:in160', [flag('in160'), note('Bigger inside than outside: a marble hall, and a framed plan of the place (Plan 2). Go from room to room through the doors.')], []), P2(160));
def(80, fn('amazons'));
def(98, iff('f:king', [note('The King\u2019s Bedchamber is open.'), to(197)], [roll('Pick the lock of the King\u2019s Bedchamber: 5 or 6', 1, [[1, 4, [flag('no98'), note('You must go back down: the Amazons have been replaced, and this door will never open for you now.'), unflag('amazons'), to(80)]], [5, 6, [flag('king'), to(197)]]])]));
def(197, once('illusion', item('Illusion Spell scroll'), note('The Illusion Spell: 11 or 12 on two dice raises a flamestorm that destroys every enemy who believes it (one die each: above 3 believes). No cost, as often as you like, but a foe who disbelieves is never fooled again.')),
  unflag('amazons'), note('Back down to 80, where new Amazon Guards stand at the foot of the stairs.'), to(80));
def(110, ch('A corridor of glass cases full of silver and jade ornaments.', ['Snaffle the ornaments', 198], ['Leave them', [P2(110)]]));
def(198, ch('Breaking the glass brings hundreds of guards.', ['Fight them', 180], ['Surrender', 190]));
def(180, roll('Six 6s in a row with one die? First throw', 1, [[1, 5, [fn('guards180')]], [6, 6, [fn('six180', {n:1})]]]));
def(190, note('They carry you off to a cell.'), to(114));
def(89, ch('A blue temple: two crystal pillars, blue light between them, and a crystal chalice on the altar.', ['Leave the way you came', [P2(89)]], ['Drink, walking through the blue light', 176], ['Drink, going round the pillars', 130]));
def(176, flag('tonic'), note('The next time you fight, your opponent scores only half the damage the dice show.'), P2(89));
def(130, flag('weak'), iff('!f:got_weak', [flag('got_weak'), item('weakening liquid')], []), note('Foul: in your next fight you score only half the damage you hit. Thrown at a monster (6 or more), the rest of it does the same to the monster for that fight.'), P2(89));
def(136, iff('f:teeth', [note('The old man has gone back to his inventories.'), P2(136)], [ch('A frail old man in the study: \u2018You\u2019d better shove off.\u2019 (15 LIFE POINTS at most, needs 8 to hit, misses every second blow, unarmed.)', ['Try for a Friendly Reaction', [fr([to(158)], [note('Not friendly.'), ch('The old man.', ['Fight him', 195], ['Shove off', [P2(136)]])])]], ['Fight him and get it over with', 195], ['Shove off', [P2(136)]])]));
def(158, flag('teeth'), {t:'count', k:'teeth', n:3}, note('Three Dragon\u2019s Teeth. In a fight, use your strike to sow one or more; after your foe strikes, 6 or more on two dice and a warrior (30 LIFE POINTS, +3 sword, armor 3) grows from each, to fight for you to the death. They turn into buttercups after one fight.'), P2(136));
def(195, note('\u2018Scransion Azumopath Nectanebo Dumkoff!\u2019 A whirlwind carries you back aboard the Argo.'), CHART);
def(149, ch('A dining room laid for a banquet.', ['Sample the goodies', 174], ['Leave', [P2(149)]]));
def(174, note('A huge contingent of guards surprises you.'), to(114));
def(138, note('An opulent living room, and a guard with a club.'), to(114));
def(106, fn('dice106'));
def(146, note('A cloakroom.'), P2(146));
def(152, note('A loo, and it is empty.'), P2(152));
def(104, iff('f:axe', [], [ch('A fuel store, and a very sharp axe, too unwieldy to fight with.', ['Take the axe', [flag('axe'), item('axe')]], ['Leave it', [flag('axe')]])]), ch('The fuel store.', ['Search further', 94], ['Back to 160', [P2(104)]]));
def(94, key('94'), note('A little golden key.'), P2(104));
def(97, ch('The well is across a marsh, and quicksand.', ['Try to reach the well: 8 or more', [roll('Reach the well', 2, [[2, 7, [note('Into the quicksand!'), roll('Jason pulls you out: 5 or 6', 1, [[1, 4, [die('The quicksand sucks you down.')]], [5, 6, [note('Rescued.'), to(97)]]])]], [8, 12, [to(41)]]])]], ['Back to 39', 39]));
def(41, ch('Scummy water, oozing slow bubbles.', ['Drink it', 56], ['Back to 39', 39]));
def(56, roll('A healing draught: two dice of LIFE POINTS', 2, [], {heal:true, why:'the well', luck:false}), note('Its power fades if you carry it away, but you can come back via 39.'), to(39));
def(88, ch('Sheep grazing on a still, dark lake, and a glint of gold.', ['Dive in and swim', [fn('swim88')]], ['Walk across', 59], ['Look for a boat', 69]));
def(46, die('Splud... crunch: a broken neck.'));
def(69, roll('The boat\u2019s weight: one die', 1, [], {k:'boatW', luck:false}), roll('You and Jason lift: one die each', 2, [], {k:'lift', luck:false}), fn('lift69'));
def(43, note('The boat will not move an inch, for you or for Jason.'), to(88));
def(59, iff('f:sheep', [note('The lake is only an illusion of a lake.'), to(39)], [note('The lake is an illusion; a giant Ram thunders at you.'),
  fight([{n:'giant Ram', lp:30, hit:5, dmg:4, id:'ram'}], {jason:true, note:'Jason fights beside you (25 LIFE POINTS, hits on 5): your roll, his roll and the Ram\u2019s make one round.', win:[fn('ramRounds'), to(42)]})]));
def(42, roll('The sheep\u2019s speed: two dice', 2, [], {k:'sheepV', luck:false}), roll('You and Jason chase: two dice', 2, [], {k:'chase', luck:false}), fn('chase42'));
def(75, flag('sheep'), note('The Golden Sheep is Princess Media in a yellow sweater; Jason gets the sweater, and his heart is stolen.'), to(39));

/* Maiden Call */
def(118, ch('A deep-water harbor, but the crew refuse to go ashore: \u2018It be the women.\u2019', ['Visit the island alone', 111], ['Pick another destination', [CHART]]));
def(111, roll('Compelled to roll: 5 or 6 and the singing takes you', 1, [[1, 4, [to(127)]], [5, 6, [to(116)]]]));
def(116, die('Rooted to the spot by the singing, smiling, until you starve.'));
const SIREN = n => fn('siren', {to:String(n)});
def(127, ch('You landed on the south coast. Each new section of this island makes you roll: a 6 and the singing takes you (116).', ['North', [SIREN(81)]], ['West', [SIREN(93)]], ['East', [SIREN(170)]], ['Back to the ship', [CHART]]));
def(81, ch('Two well-educated little birds: how many eyes has the Cyclops?', ['One', 99], ['Two', 157], ['Three', 181]));
def(99, key('99'), note('Clarence drops a small gold key into your hand.'), to(127));
const HARPY = (n) => fight([{n:'Harpy, their big sister', lp:30, hit:5, dmg:3, id:'harpy' + n}], {you:{add:-2}, note:'Airborne: every roll you make to hit is 2 less.', win:111});
def(157, HARPY(157));
def(181, HARPY(181));
def(93, ch('A black boat with no sail and no oars on the western coast.', ['Get in', 166], ['Trudge back to 127', [SIREN(127)]]));
def(166, ch('Beached on a tiny rock with a folded parchment of boat-building diagrams (Appendix IV).', ['I have made the paper boat', [item('folding boat'), note('The folding boat: from an island you have finished with, sail it to the next nearest island without the navigation roll.'), CHART]], ['I cannot make it', [die('You rot on the rock.')]]));
def(170, ch('A great stone head with three levers and a riddle: only one may be pulled safely.', ['Pull Lever 1', 202], ['Pull Lever 2', 178], ['Pull Lever 3', 186], ['Leave them: back to 127', [SIREN(127)]], ['Leave them: back to the ship', [CHART]]));
def(178, once('lever', gold(3500, 'the statue\u2019s mouth'), item('talisman')), note('The talisman takes one off an opponent\u2019s first dice roll in a fight.'), ch('The statue.', ['Back to 127', [SIREN(127)]], ['Back to the ship', [CHART]]));
const TOPPLE = roll('The statue topples: 10 or more and you escape', 2, [[2, 9, [die('Squashed by the statue.')]], [10, 12, [note('You escape, but your nerves send you straight back to your ship.'), CHART]]]);
def(186, TOPPLE);
def(202, TOPPLE);

/* Lost Island and the end */
def(122, fn('lost122'));
def(153, note('The tenth key turns, the door opens, and green arrows light the way.'), ch('The corridor branches; the arrows go right.', ['Follow the arrows', 196], ['Turn left', 119]));
def(119, ch('A steep, glistening slope.', ['Go on, cautiously', 192], ['Go back and follow the arrows', 196]));
def(192, note('Down a chute into magical darkness, and a Voice thinking of a number.'), secret('The Voice\u2019s number: work it out and turn to that section', 187, [die('Lost in the magical darkness for ever.')]));
def(187, note('A word in your ear: the Voice can tell you where to find Excalibur.'), to(196));
def(196, note('Merlin, with a bandage round his head: the magic you need is in the pyramid. Watch out for the Mummy.'), to(203));
def(203, fight([{n:'Mummy', lp:33, hit:4, mummy:true, id:'mummy'}], {fr:false, you:{add:-5}, mummy:true, note:'Every roll you make to hit is 5 less. His touch is poison: after his first hit you lose 5 more every round.', dead:[fn('mummyDead')], win:[item('ebony staff'), end('win', 'With the ebony staff you rout the Saxons without a drop of blood shed. Pip has done it again!')]}));

/* Dragon Island */
def(128, note('A volcanic husk, honeycombed with caves; you go in alone.'), to(199));
def(199, ch('A cavern strewn with mining tools and dwarven skeletons.', ['East', 162], ['North-west', 169], ['Back to the ship', [CHART]]));
def(162, ch('A heap of luminous green monster manure.', ['North', 183], ['North-east', 177], ['Search the manure', 154], ['Back to 199', 199]));
def(154, note('More manure, and you are luminous green.'), to(162));
def(183, iff('f:nug', [note('You have collected the nuggets.')], [flag('nug'), roll('How many nuggets: two dice, doubled', 2, [], {k:'nugN', luck:false}), roll('The value of each: two dice times 50', 2, [], {k:'nugV', luck:false}), fn('nuggets')]), to(162));
def(177, note('A dead end, and a rhyme on the wall about the rainbow.'), to(162));
def(169, iff('f:thern', [ch('The cavern of the Rock Thern.', ['North', 191], ['East', 199])], [fight([{n:'Rock Thern', lp:15, hit:5, dmg:5, arm:6, slow:true, id:'thern'}], {roof:true, note:'Scales take 6 off every blow; it is slow, so you strike twice for each of its strikes. Every blow risks the roof: two dice, 2 or 3 and the cave-in kills you both.', win:[flag('thern'), ch('The Thern is dead.', ['North', 191], ['East', 199])]})]));
def(191, ch('An empty cavern whispering \u2018Go back\u2019.', ['To 169', 169], ['To 101', 101]));
def(101, fn('rex'));
def(115, ch('A cavern of apple-mint moss.', ['Nibble the moss', 156], ['To 101', 101], ['To 83', 83]));
def(156, iff('f:moss', [note('The moss works only once.')], [flag('moss'), full('the moss')]), ch('The moss cavern.', ['To 101', 101], ['To 83', 83]));
def(83, iff('f:egg', [note('The box is open and empty.'), to(115)], [ch('A blue-green egg in a box with red, green and blue squares on the lid.', ['Red, green, blue', 164], ['Green, red, blue', 175], ['Blue, red, green', 188], ['Red, blue, green', 121], ['Green, blue, red', 134], ['Blue, green, red', 108])]));
const BABY = fight([{n:'Babysaurus Rex', lp:50, hit:5, dmg:4, arm:2, id:'baby'}], {fr:false, note:'Never friendly, too innocent for bribes; 2 off every damage you score.', win:[flag('egg'), key('egg'), note('A tiny golden key in the eggshell.'), to(115)]});
for(const n of [108, 121, 134, 175, 188]) def(n, BABY);
def(164, flag('egg'), key('egg'), note('The baby licks your hand and bounds off; a tiny golden key in the eggshell.'), to(115));

/* Skull Island */
def(109, note('Alone on the island of creeping shadows; a shadow clutches your ankle.'), roll('How many Shadows: one die', 1, [], {k:'shadN', luck:false}), fn('shadows'));
def(117, ch('Twisted rocks everywhere, and the cave near the centre.', ['Explore the cave', 124], ['Leave it', 172]));
def(172, roll('Find your way back to the rowboat: 8 or more', 2, [[2, 7, [note('In a circle, back to the cave.'), to(117)]], [8, 12, [CHART]]]));
def(124, ch('A cave that smells of old socks; two tunnels, and \u2018Help\u2019 by the right-hand one.', ['The right-hand tunnel', 167], ['The left-hand tunnel', 189], ['Back to the ship', [CHART]]));
def(167, ch('A large sleepy snake: \u2018One step further and I\u2019ll fang you.\u2019', ['One step further', 193], ['Back, and the other tunnel', 189]));
def(193, ch('Gopi Krishna the mongoose karate-kicks the snake, and offers his services: 10 Gold Pieces for every new section you visit together. He avoids other fights but puts paid to any snake or serpent.', ['Hire Gopi', [flag('gopi')]], ['Leave him here', [unflag('gopi')]]),
  ch('Gopi.', ['Back to 124, and the left-hand tunnel', 189], ['Back to the ship', [CHART]]));
def(189, iff('f:cyclops', [to(184)], [fight([{n:'Cyclops', lp:50, hit:5, dmg:8, id:'cyclops'}], {fr:false, note:'Never bribed, never friendly.', win:[flag('cyclops'), to(184)]})]));
def(184, key('184'), note('A tiny golden key in the cooking pot.'), ch('The Cyclops\u2019s cave.', ['Back to 124, and the right-hand tunnel', 167], ['Back to the ship', [CHART]]));

/* the Five Fingers */
def(85, ch('Nothing on this island but a well shaft in the north-west.', ['Examine the old well', 129], ['Back to the ship', [CHART]]));
def(129, iff(['has:Rope (50ft coil)', 'has:Grappling hook'], [note('Rope and grappling hook: you climb down safely.'), to(201)], [ch('A deep, narrow shaft: rope and grappling hook would make it safe.', ['Risk it: above 6', [roll('Climb down without them', 2, [[2, 6, [die('You fall all the way down.')]], [7, 12, [to(201)]]])]], ['Go back to the ship for them', [CHART]])]));
def(201, key('201'), note('A bubble at the bottom of the well, a note in code, and a tiny golden key.'), CHART);
def(102, ch('Nothing on this island, until you see a tiny golden key, and a multicoloured beetle beside it.', ['Take the key', 161], ['Take the beetle', 194], ['Leave them both', [CHART]]));
def(161, lp(-1, 'the beetle'), key('161'), flag('beetle'), note('The beetle bite: in your next fight, and for the rest of the adventure, you have only 25 LIFE POINTS and hit on 7, but opponents strike only every second round.'), CHART);
def(194, item('multicoloured beetle'), CHART);
def(79, ch('Pinkie Island: a trilithon with a blue light, and a ring fort with a green light to the north.', ['The ring fort', 179], ['The trilithon', 91], ['Back to the ship', [CHART]]));
def(179, iff('f:hydra', [to(168)], [iff('f:gopi', [note('A seven-headed snake: Gopi puts paid to it at once.'), flag('hydra'), to(168)],
  [ch('A seven-headed Hydra guards a small casket.', ['Go for the casket', [fight([1,2,3,4,5,6,7].map(i => ({n:`Hydra head ${i}`, lp:10, hit:6, dmg:1})), {fr:false, headsFirst:true, note:'All seven heads strike, one after another, before each of your turns.', win:[flag('hydra'), to(168)]})]], ['The trilithon instead', 91], ['Back to the ship', [CHART]])])]));
def(168, key('168'), note('A very tiny golden key in the casket.'), ch('The ring fort.', ['The trilithon', 91], ['Back to the ship', [CHART]]));
def(91, ch('A sheet of blue light between the stones.', ['Enter the blue light', 185], ['Back to 79', 79]));
def(185, note('Teleported back aboard the Argo.'), CHART);
def(142, ch('Long John Silver, marooned through a Time Warp, with a chest of gold doubloons.', ['Fight him for the gold', 133], ['Carry his bribe to Merlin', 163]));
def(133, iff('f:silver', [note('Silver is dead.'), CHART], [fight([{n:'Long John Silver', lp:35, hit:5, dmg:3, pistol:true, id:'silver'}, {n:'Pollyrotten parrot', lp:50, hit:4, dmg:4, id:'polly'}], {fr:false, alt:true, note:'His flintlock fires once (6 or more: 25 damage), then his crutch hits on 5 for +3. He and the Pollyrotten strike at you in turn.', win:[flag('silver'), gold(5000, 'the chest'), key('142'), CHART]})]));
def(163, iff('!f:got_163', [flag('got_163'), gold(100, 'Silver\u2019s bribe for Merlin'), item('bottle of grog'), key('142')], []), note('A bottle of grog and a tiny golden key, stolen from Blind Pew.'), CHART);
def(147, ch('A bald, ugly giant of a warrior tied to a stake: a princess wants to marry him.', ['Believe him and release him', 165], ['Do not believe him', 182]));
def(165, ch('A beautiful young woman: \u2018That is my future husband!\u2019', ['Slip away to your ship', [CHART]], ['Free him anyway', 155]));
def(182, note('A wave of purple magic carries you to a cell on another island.'), to(114));
def(155, roll('Dodge her purple light: one die, then another; the second must be higher', 2, [], {luck:false}), fn('dodge155'));
def(200, fight([{n:'Princess Hecate', lp:25, hit:4, dmg:2, id:'hecate'}], {fr:false, win:[key('200'), item('Pig Spell scroll'), note('The Pig Spell (once only): 4 or more on two dice turns one opponent into a pig (15 LIFE POINTS, hits on 6, dice damage).'), CHART]}));
def(171, flag('pig'), fn('becomePig'), fight([{n:'Hecate', lp:25, hit:4, dmg:2, id:'hecate'}], {fr:false, note:'You are a pig: 15 LIFE POINTS, you hit on 6, dice damage only.', win:[note('You stay a pig until the adventure ends or you are killed.'), CHART]}));

/* death */
def(14, fn('dead14'));

/* ---------- the plans, the Sea Chart and the islands ---------- */
const PLAN1 = [[5, 'the stairs at the stern'], [47, 'next to your room'], [18, ''], [57, ''], [67, ''], [52, ''], [13, ''], [11, 'the stairs at the bow'], [20, 'across from your room'], [64, ''], [26, ''], [74, ''], [31, '']];
const ISLES = [[12, 'Demondim Isle', 290, 395], [109, 'Skull Island', 380, 165], [128, 'Dragon Island', 190, 245], [122, 'Lost Island', 365, 315], [118, 'Maiden Call', 585, 230], [137, 'Shipwreck Island', 690, 330],
  [85, 'the Five Fingers: 85', 640, 95], [102, 'the Five Fingers: 102', 690, 85], [79, 'the Five Fingers: 79', 735, 105], [142, 'the Five Fingers: 142', 665, 125], [147, 'the Five Fingers: 147', 712, 125]];
const ISLE_OF = {};
for(const [s, n] of ISLES) ISLE_OF[s] = s;
for(const s of [19,23,53,63,73,21,33,38,86,131,25,92,34,58,143,71,141,45,148,103,48,27,32,107,29,144,68,66,151,28,36,55]) ISLE_OF[s] = 12;
for(const s of [117,172,124,167,193,189,184]) ISLE_OF[s] = 109;
for(const s of [199,162,154,183,177,169,191,101,115,156,83,108,121,134,175,188,164]) ISLE_OF[s] = 128;
for(const s of [153,119,192,187,196,203]) ISLE_OF[s] = 122;
for(const s of [111,116,127,81,99,157,181,93,166,170,178,186,202]) ISLE_OF[s] = 118;
for(const s of [49,39,51,96,78,61,126,84,173,112,132,114,159,140,123,65,76,120,87,160,80,98,197,110,198,180,190,89,176,130,136,158,195,149,174,138,106,146,152,104,94,97,41,56,88,46,69,43,59,42,75]) ISLE_OF[s] = 137;
for(const s of [129,201]) ISLE_OF[s] = 85;
for(const s of [161,194]) ISLE_OF[s] = 102;
for(const s of [179,168,91,185]) ISLE_OF[s] = 79;
for(const s of [133,163]) ISLE_OF[s] = 142;
for(const s of [165,182,155,200,171]) ISLE_OF[s] = 147;
const P2DOORS = {'160':['146', '80', '104'], '146':['160', '152'], '152':['146'], '80':['160', '136', '110'], '136':['80', '110'], '110':['136', '80', '89', '149', '138', '106'], '149':['110', '106'], '138':['110'], '89':['110'], '106':['110', '149'], '104':['160']};
const GREEK = ['Greek breastplate', 'Greek helmet', 'Greek leg-guards', 'Greek arm-guards'];
const nGreek = c => (c.inv || []).filter(x => GREEK.includes(x)).length;
const hasC = (c, n) => (c.inv || []).includes(n);
const F_ = c => (c.sf = c.sf || {});
const num = v => +v || 0;
const nKeys = c => Object.keys(F_(c)).filter(k => /^k_/.test(k) && c.sf[k]).length + ((c.pp || {}).fkey ? 1 : 0);
const ARGO = (armed) => [{n:'Jason', lp:25, hit:5, dmg:0}, {n:'Hercules', lp:48, hit:6, dmg:4}, {n:'Achilles', lp:30, hit:2, dmg:1, alt:true}].concat([1,2,3,4,5,6,7,8,9,10].map(i => ({n:`Argonaut ${i}`, lp:20, hit:6, dmg:0}))).map(a => Object.assign(a, {dmg:a.dmg + (armed ? 3 : 0)}));
const wpn = c => { const W = F_(c).wpn; return W && hasC(c, W) ? W : null; };

const FN = {
  gem(c, st, H){ c.gems = H.num(c.gems) + st.n; H.say(c, `+${st.why} worth ${st.n} Gold Pieces (gems now ${c.gems}).`); },
  keys(c, st, H){ H.say(c, `Tiny golden keys: ${nKeys(c)} of the ten.`); },
  ankle(c, st, H){ c.sf.ankle = 12; H.say(c, 'A sprained ankle: in a fight in any of the next twelve sections you visit, your opponent gets two bashes for every one of yours.'); },
  trap24(c, st, H){ const [a, b] = c.g.lastDice || [0, 0];
    if(b < a){ H.say(c, `LUCK ${a}, test ${b}: your LUCK holds.`); return [to(9)]; }
    if(b === a && !H.test(c, 'rul:r24=b')){ H.say(c, `LUCK ${a}, test ${b}: level, so you throw again.`); return [roll('Your LUCK: one die, then the test: one die', 2, [], {luck:false}), fn('trap24')]; }
    c.sf.poison2 = 1; H.say(c, `LUCK ${a}, test ${b}: a poison needle. You lose 2 LIFE POINTS every time you visit a new section, until you find an anti-poison potion.`); return [to('24b')]; },
  lock72(c, st, H){ const [a, b] = c.g.lastDice || [0, 0]; if(a > b){ H.say(c, `${a} beats ${b}: the lock opens.`); return [to(17)]; } H.say(c, `${a} against ${b}: you will have to leave it.`); return [to('72b')]; },
  plan1(c, st, H){ const here = String(c.g.sec), s = c.sf;
    const o = PLAN1.filter(([n]) => String(n) !== here && !(n === 20 && s.lock20) && !(n === 52 && s.no52) && !(n === 26 && s.no26)).map(([n, w]) => [`Section ${n}${w ? ` (${w})` : ''}`, n]);
    return [ch('Plan 1: which section?', ...o)]; },
  plan2(c, st, H){ const at = String(st.at || c.g.sec); if(at === '80') delete c.sf.amazons;
    const o = (P2DOORS[at] || []).map(n => [`Section ${n}`, n]); if(at === '80' && !c.sf.no98) o.push(['Climb the marble stairs (98)', 98]);
    if(at === '160') o.push(['Leave the cottage: back to 39', 39]);
    return [ch(`Plan 2: the doors from ${at}`, ...o)]; },
  amazons(c, st, H){ if(c.sf.amazons) return [fn('plan2', {at:'80'})];
    return [fight([1, 2].map(i => ({n:`Amazon Guard ${i}`, lp:25, hit:5, dmg:4, id:'amazon' + i})), {bribe:3, bribeEach:true, note:'At the foot of the stairs. If you come back, there will be new guards.', win:[flag('amazons'), fn('plan2', {at:'80'})]})]; },
  isle39(c, st, H){ const o = [['The mansion by the shore', 51], ['The castle on the hill', 61, '!f:no61'], ['The farm', 112], ['The village', 65], ['The cottage', 120], ['The well', 97], ['The lake', 88], ['Back to the ship', [to('at137')]]];
    return [ch('Shipwreck Isle, with Jason: where will you go?', ...o)]; },
  chart(c, st, H){ c.sf.atSea = 1; const here = ISLE_OF[String(c.g.sec)] || ISLE_OF[String(c.g.prev)] || c.sf.isle; const o = [];
    if(hasC(c, 'folding boat') && here){ const P_ = ISLES.find(x => x[0] === here); if(P_){ const nb = ISLES.filter(x => x[0] !== here && !(x[0] === 12 && c.sf.no12)).map(x => [x, Math.hypot(x[2] - P_[2], x[3] - P_[3])]).sort((a, b) => a[1] - b[1])[0];
      if(nb) o.push([`Sail the folding boat to the nearest island, ${nb[0][1]} (${nb[0][0]}): no navigation roll`, [fn('arrive', {to:nb[0][0]})]]); } }
    for(const [s, n] of ISLES){ if(s === 12 && c.sf.no12) continue; o.push([`${n} (${s})`, [fn('sail', {to:s})]]); }
    return [ch('The Sea Chart: set your course.', ...o)]; },
  sail(c, st, H){ return [roll(`Navigate to ${st.to}: 5 or more`, 2, [[2, 4, [note('Cross-Eyed Navigation!'), fn('ce', {to:st.to})]], [5, 12, [fn('arrive', {to:st.to})]]])]; },
  ce(c, st, H){ c.sf.ceTo = st.to; return [roll('Where has your cross-eyed navigation got you? One die', 1, [[1, 1, [to('ce1')]], [2, 2, [to('ce2')]], [3, 3, [to('ce3')]], [4, 4, [to('ce4')]], [5, 5, [to('ce5')]], [6, 6, [to('ce6')]]])]; },
  ceBack(c, st, H){ const t = c.sf.ceTo; delete c.sf.ceTo; if(!t) return [CHART]; H.say(c, 'You find your bearings and go directly to your chosen destination.'); return [fn('arrive', {to:t})]; },
  arrive(c, st, H){ c.sf.isle = +st.to; return [to(st.to)]; },
  cricri(c, st, H){ c.cricri = H.num(c.cricri) + H.num(c.sf.cricri); H.say(c, `${c.sf.cricri} Cricri eggs: eaten with purple spinach, each heals poison.`); },
  kimono(c, st, H){ if(hasC(c, 'purple spinach')) return [note('The purple spinach patch.'), ...BACKTO];
    return [ch('A Zebra-Striped Kimono Dragon (30 LIFE POINTS, +4 talons, hits on 4) stands between you and the purple spinach.',
      ['Strike first and fight it', [fight([{n:'Zebra-Striped Kimono Dragon', lp:30, hit:4, dmg:4, id:'kimono'}], {first:'you', fr:false, win:[item('purple spinach'), ...BACKTO]})]],
      ['Bribe it with Cricri eggs', [roll('How many eggs will it take? Two dice', 2, [], {k:'kimN', luck:false}), fn('kimBribe')], 'cricri>0'],
      ['Leave it', BACKTO])]; },
  kimBribe(c, st, H){ const n = H.num(c.sf.kimN); if(H.num(c.cricri) >= n){ c.cricri -= n; H.say(c, `It takes ${n} eggs: the spinach is yours.`); return [item('purple spinach'), ...BACKTO]; } H.say(c, `It wants ${n} eggs; you have ${H.num(c.cricri)}.`); return [fn('kimono')]; },
  wreck(c, st, H){ c.inv = []; c.pot = 0; c.salve = 0; c.bolts = 0; c.stil = 0; c.teeth = 0; c.anti = 0; c.cricri = 0; delete c.sf.wpn; H.say(c, 'Your weapons and equipment are lost with the boat.'); },
  pillars(c, st, H){ if(st.i === 0) c.sf.pil = (c.g.lastDice || []).slice().sort((a, b) => a - b); const L_ = c.sf.pil || [];
    if(st.i >= L_.length){ H.say(c, 'All six pillars stand.'); return [note('Back to 48 to try another direction.'), to(48)]; }
    const s = L_[st.i]; return [ch(`Pillar ${st.i + 1} (STRENGTH ${s}): two dice must make ${s + 8} or more.`, ['Smash at it', [roll(`Smash the pillar: ${s + 8} or more`, 2, [[2, s + 7, [fn('pillars', {i:st.i + 1})]], [s + 8, 12, [flag('p27'), note('It smashes: you squeeze through.'), to(32)]]])]], ['Give up: back to 48', 48])]; },
  cell114(c, st, H){ const L_ = H.num(c.sf.lock114); return [roll(`Pick the lock: more than ${L_}`, 2, [], {k:'pick114', luck:false}), fn('cell114b', {n:st.n || 1})]; },
  cell114b(c, st, H){ const L_ = H.num(c.sf.lock114), v = H.num(c.sf.pick114);
    if(v > L_) return [note('The door swings open.'), to(159)];
    if(v === L_ && st.n === 1) return [note('Exactly level: one more try.'), roll(`Pick the lock again: more than ${L_}`, 2, [], {k:'pick114', luck:false}), fn('cell114b', {n:2})];
    return [die('The lock defeats you: you starve in the cell.')]; },
  asJason(c, st, H){ if(st.go){ c.sf.pipLP = c.lp; c.lp = H.num(c.sf.jlp) || 25; H.say(c, `Now Jason fights his six (LIFE POINTS ${c.lp}).`); } else { c.sf.jlp = c.lp; c.lp = H.num(c.sf.pipLP); delete c.sf.pipLP; H.say(c, `Back to you: LIFE POINTS ${c.lp}.`); } },
  guards180(c, st, H){ return [roll('Overpowered: 7 or more and they only jail you', 2, [[2, 6, [die('The guards cut you down.')]], [7, 12, [to(114)]]])]; },
  six180(c, st, H){ if(st.n >= 6) return [note('Six 6s: you have slaughtered the guards.'), fn('plan2', {at:'110'})];
    return [roll(`Another 6? Throw ${st.n + 1} of 6`, 1, [[1, 5, [fn('guards180')]], [6, 6, [fn('six180', {n:st.n + 1})]]])]; },
  dice106(c, st, H){ c.sf.cook = c.sf.cook == null ? 5000 : c.sf.cook;
    return [ch(`The cooks\u2019 dice game (the cook has ${c.sf.cook} Gold Pieces; you have ${H.num(c.gold)}).`, ['Stake more than 10 Gold Pieces', [{t:'num', q:'Your stake', k:'stake', min:11, max:Math.max(11, H.num(c.gold)), btn:'Stake it'}, fn('dice106b')], 'gold>10'], ['Leave the kitchens', [fn('plan2', {at:'106'})]])]; },
  dice106b(c, st, H){ const k = Math.min(H.num(c.sf.stake), H.num(c.gold)); if(k <= 10) return [fn('dice106')]; c.sf.stk = k; return [roll(`The cook\u2019s die, then yours: you must be higher (stake ${k})`, 2, [], {luck:false}), fn('dice106c')]; },
  dice106c(c, st, H){ const [a, b] = c.g.lastDice || [0, 0], k = H.num(c.sf.stk);
    if(b > a){ const w = Math.min(k, c.sf.cook); c.gold = H.num(c.gold) + w; c.sf.cook -= w; H.say(c, `The cook ${a}, you ${b}: you win back double your stake (+${w}).`); }
    else { c.gold = H.num(c.gold) - k; c.sf.cook += k; H.say(c, `The cook ${a}, you ${b}: he wins your ${k}.`); }
    if(c.sf.cook <= 0) return [note('The cook has lost all his money.'), fn('plan2', {at:'106'})]; return [fn('dice106')]; },
  swim88(c, st, H){ return [to(H.test(c, 'rul:r88=b') ? 64 : 46)]; },
  lift69(c, st, H){ const w = H.num(c.sf.boatW), v = H.num(c.sf.lift); if(v > w){ H.say(c, `Your ${v} beats the boat\u2019s ${w}: you carry it to the water.`); return [to(43)]; } H.say(c, `The boat\u2019s ${w} is too much for your ${v}.`); return [to(88)]; },
  ramRounds(c, st, H){ H.say(c, `The Ram took ${H.num(c.sf.ramR)} rounds to kill.`); },
  chase42(c, st, H){ const pen = Math.max(0, H.num(c.sf.ramR) - 3), v = H.num(c.sf.chase) - pen, s = H.num(c.sf.sheepV);
    H.say(c, `Your chase ${H.num(c.sf.chase)}${pen ? ` less ${pen}` : ''} = ${v}, against the sheep\u2019s ${s}.`);
    if(v > s) return [to(75)]; return [ch('You have lost the sheep.', ['Back to 39', 39], ['Another bout with the Ram', 59])]; },
  siren(c, st, H){ return [roll('A new section: a 6 and the singing takes you', 1, [[1, 5, [to(st.to)]], [6, 6, [to(116)]]])]; },
  lost122(c, st, H){ const k = nKeys(c);
    const o = [['Return to the Argo', [fn('lostBack')]]]; if(k >= 10) o.unshift(['Fit the ten tiny golden keys', 153]);
    return [note(`A walled island, a bronze door four times your height, and ten tiny keyholes. You have ${k} of the ten keys.`), ch('The bronze door.', ...o)]; },
  lostBack(c, st, H){ const B_ = to('at122'); return [roll('Row back out against the current', 2, [[2, 4, [iff('has:caul', [note('You are dashed against the wall and sink, but the caul saves you from drowning.'), fn('third'), B_], [die('Dashed against the wall, you sink through the icy waters.')])]], [5, 8, [fn('third'), B_]], [9, 12, [B_]]])]; },
  third(c, st, H){ const n = Math.floor(H.num(c.lp) / 3); return [lp(-n, 'exhaustion (a third of your LIFE POINTS)')]; },
  mummyDead(c, st, H){ c.sf.mummyDied = 1; return [die('The Mummy kills you.')]; },
  nuggets(c, st, H){ const n = H.num(c.sf.nugN) * 2, v = H.num(c.sf.nugV) * 50; H.say(c, `${n} nuggets of ${v} each.`); return [gold(n * v, 'gold nuggets')]; },
  rex(c, st, H){ if(c.sf.rexDead) return [ch('The dead Tyrannosaurus.', ['The passage to 191', 191], ['The passage to 115', 115])];
    return [roll('Is it asleep? 9 or more', 2, [[2, 8, [ch('A Tyrannosaurus Rex: never friendly, but open to a bribe of everything you have (except tiny golden keys).', ['Offer it everything', [fn('rexBribe')]], ['Fight it', [fn('rexFight')]])]], [9, 12, [note('It is asleep: you creep past, this time.'), ch('Which passage?', ['To 191', 191], ['To 115', 115])]]])]; },
  rexBribe(c, st, H){ c.inv = []; c.gold = 0; c.gems = 0; c.pot = 0; c.salve = 0; c.bolts = 0; c.stil = 0; c.teeth = 0; delete c.sf.wpn; H.say(c, 'You offer it everything you have.');
    return [roll('The bribe: 8 or more', 2, [[2, 7, [note('Refused: you must fight it, with no magic or weapons.'), fn('rexFight')]], [8, 12, [note('Accepted.'), ch('Which passage?', ['To 191', 191], ['To 115', 115])]]])]; },
  rexFight(c, st, H){ return [fight([{n:'Tyrannosaurus Rex', lp:80, hit:4, dmg:7, arm:5, id:'rex'}], {fr:false, you:{noWeapons:true, noMagic:true}, note:'No magic or weapons; its hide takes 5 off every blow.', win:[flag('rexDead'), ch('Which passage?', ['To 191', 191], ['To 115', 115])]})]; },
  shadows(c, st, H){ const n = Math.max(1, H.num(c.sf.shadN));
    if(!(hasC(c, 'Ceramic lamp') && hasC(c, 'Flint and steel'))) return [die(`${n} Shadow${n > 1 ? 's' : ''}, and no light to zap them: they absorb all your LIFE POINTS.`)];
    c.sf.shad = {free:n, held:0}; H.say(c, `${n} Shadow${n > 1 ? 's' : ''}. You light your lamp.`); return [fn('shadRound')]; },
  shadRound(c, st, H){ const S_ = c.sf.shad; if(S_.free + S_.held <= 0){ delete c.sf.shad; return [note('The Shadows are gone.'), to(117)]; }
    return S_.free > 0 ? [roll(`The ${S_.free} free Shadow${S_.free > 1 ? 's' : ''} reach for you: 6 or more on two dice each grips`, 2 * S_.free, [], {luck:false}), fn('shadGrip')] : [fn('shadDrain')]; },
  shadGrip(c, st, H){ const S_ = c.sf.shad, d = c.g.lastDice || []; let g = 0; for(let i = 0; i + 1 < d.length; i += 2) if(d[i] + d[i + 1] >= 6) g++; S_.free -= g; S_.held += g; H.say(c, `${g} more grip${g === 1 ? 's' : ''} you.`); return [fn('shadDrain')]; },
  shadDrain(c, st, H){ const S_ = c.sf.shad; if(!S_.held) return [fn('shadRound')]; return [lp(-6 * S_.held, 'the Shadows'), roll(`Zap the ${S_.held} gripping Shadow${S_.held > 1 ? 's' : ''} with light: 4 or more on one die each`, S_.held, [], {luck:false}), fn('shadZap')]; },
  shadZap(c, st, H){ const S_ = c.sf.shad, d = c.g.lastDice || [], k = d.filter(v => v >= 4).length; S_.held -= k; H.say(c, `${k} Shadow${k === 1 ? '' : 's'} zapped.`); return [fn('shadRound')]; },
  dodge155(c, st, H){ const [a, b] = c.g.lastDice || [0, 0]; if(b > a){ H.say(c, `${a}, then ${b}: you dodge the purple light.`); return [to(200)]; } if(b < a){ H.say(c, `${a}, then ${b}: the purple light hits you.`); return [to(171)]; }
    H.say(c, `${a} and ${b}: level, so throw again.`); return [roll('Dodge her purple light: one die, then another', 2, [], {luck:false}), fn('dodge155')]; },
  becomePig(c, st, H){ if(!c.sf.pigOn){ c.sf.pigOn = 1; c.sf.lpS0 = c.lpS; } c.lpS = 15 - H.num(c.perm); c.lp = 15; delete c.sf.wpn; H.say(c, 'Oink! You are a pig with 15 LIFE POINTS.'); },
  frEach(c, st, H){ c.sf.fre = {n:st.n, i:0, ok:[], foe:st.foe, id:st.id, bribe:st.bribe, gpEach:st.gpEach || 0, all:st.all, win:st.win}; return [fn('frNext')]; },
  frNext(c, st, H){ const E = c.sf.fre; if(E.i >= E.n) return [fn('frFight')];
    const cost = [0, 100, 500, 1000, 10000][E.bribe || 0], o = [['Test for a Friendly Reaction', [fr([fn('frRes', {ok:1})], [fn('frRes', {ok:0})], `Guard ${E.i + 1} of ${E.n}: a Friendly Reaction?`)]]];
    if(E.bribe) o.push([`Offer him a bribe of ${cost} Gold Pieces`, [{t:'bribe', cost, y:[fn('frRes', {ok:1})], n:[fn('frRes', {ok:0})]}], 'gold>=' + cost]);
    o.push([`Fight ${E.i ? 'the rest' : 'them all'} now`, [fn('frFight')]]);
    return [ch(`${E.foe.n} ${E.i + 1} of ${E.n}.`, ...o)]; },
  frRes(c, st, H){ const E = c.sf.fre; if(st.ok) E.ok.push(E.i); E.i++; return [fn('frNext')]; },
  frFight(c, st, H){ const E = c.sf.fre; delete c.sf.fre; const L_ = []; for(let i = 0; i < E.n; i++) if(!E.ok.includes(i)) L_.push(Object.assign({}, E.foe, {n:`${E.foe.n} ${i + 1}`, id:`${E.id}_${i}`}));
    if(!L_.length) return E.all;
    return [fight(L_, {fr:false, win:[...(E.gpEach ? [gold(E.gpEach * L_.length, `${E.gpEach} for each guard slain`)] : []), ...E.win]})]; },
  royal(c, st, H){ const armed = !!c.sf.armory; c.sf.royalOn = 1; c.sf.argo = ARGO(armed); c.sf.pir = [2,3,4,5,6,7,8,9,10].map(i => ({n:`Pirate ${i}`, lp:25, hit:6, dmg:3}));
    H.say(c, `The Battle Royal: thirteen Argonauts${armed ? ', armed with swords from the weapon store (+3)' : ', unarmed'}, against ten pirates.`);
    return [note('You take on Pirate 1 yourself; the Argonauts fight the other nine, a round at a time.'), fight([PIRATE(1)], {fr:false, win:[fn('royalGo')], dead:[fn('pipDown')], ko:[fn('pipDown')]})]; },
  pipDown(c, st, H){ c.sf.pipDown = 1; c.lp = 0; H.say(c, 'You are down: you wait to see how the rest of the battle turns out.'); return [fn('royalGo')]; },
  royalGo(c, st, H){ const A_ = (c.sf.argo || []).filter(x => x.lp > 0), P_ = (c.sf.pir || []).filter(x => x.lp > 0);
    if(!P_.length){ if(c.sf.pipDown){ if(A_.some(x => x.n === 'Jason')){ delete c.sf.pipDown; c.lp = H.cap(c); H.say(c, 'Jason blows the magic conch: you rise again with all your LIFE POINTS.'); } else { delete c.sf.royalOn; return [die('Jason has fallen too: there is no one to resurrect you.')]; } }
      delete c.sf.royalOn; H.say(c, `The pirates are beaten; ${A_.length} Argonaut${A_.length === 1 ? '' : 's'} still stand.`); return [to(10)]; }
    if(!A_.length){ if(c.sf.pipDown) return [die('You are all slain.')]; return [note(`The Argonauts have fallen: ${P_.length} pirate${P_.length === 1 ? '' : 's'} left for you.`), fight(P_.map(x => ({n:x.n, lp:x.lp, hit:6, dmg:3})), {fr:false, win:[fn('royalWin')]})]; }
    return [ch(`The battle: ${A_.length} Argonauts (${A_.map(x => `${x.n} ${x.lp}`).join(', ')}) against ${P_.length} pirates (${P_.map(x => x.lp).join(', ')}).`, ['Roll the next round of the battle', [roll('A round of the Argonauts\u2019 battle: every duel at once', 2 * (A_.length + P_.length), [], {luck:false}), fn('royalRound')]])]; },
  royalRound(c, st, H){ const A_ = c.sf.argo.filter(x => x.lp > 0), P_ = c.sf.pir.filter(x => x.lp > 0), d = (c.g.lastDice || []).slice(); let i = 0; const t = () => (d[i++] || 1) + (d[i++] || 1), log = [];
    c.sf.rr = H.num(c.sf.rr) + 1;
    A_.forEach((a, j) => { const v = t(); if(a.alt && c.sf.rr % 2 === 0) return; const p = P_.filter(x => x.lp > 0)[j % Math.max(1, P_.filter(x => x.lp > 0).length)]; if(!p) return; if(v >= a.hit){ const dm = v - a.hit + a.dmg; p.lp = Math.max(0, p.lp - dm); log.push(`${a.n} hits ${p.n} for ${dm}`); } });
    P_.forEach((p, j) => { const v = t(); if(p.lp <= 0) return; const L_ = A_.filter(x => x.lp > 0); const a = L_[j % Math.max(1, L_.length)]; if(!a) return; if(v >= p.hit){ const dm = v - p.hit + p.dmg; a.lp = Math.max(0, a.lp - dm); log.push(`${p.n} hits ${a.n} for ${dm}${a.lp <= 0 ? ', who falls' : ''}`); } });
    H.say(c, log.length ? log.join('; ') + '.' : 'Every blow misses.'); return [fn('royalGo')]; },
  royalWin(c, st, H){ delete c.sf.royalOn; return [to(10)]; },
  dead14(c, st, H){ const o = [];
    if(c.sf.mummyDied) o.push(['Roll new LIFE POINTS and go directly back to Lost Island (122), keys intact', [fn('restart', {to:'122', keepKeys:true})]]);
    if(c.sf.royalOn) o.push(['Roll new LIFE POINTS and bring the Argonauts back for another sortie (113)', [fn('restart', {to:'113', royal:true})]]);
    o.push(['Roll new LIFE POINTS and start again on the Argo (40)', [fn('restart', {to:'40'})]]);
    return [ch('Welcome to the dreaded 14. You lose all your gear; monsters you killed come back, with half their LIFE POINTS.', ...o)]; },
  restart(c, st, H){ if(c.sf.lpS0 != null) c.lpS = c.sf.lpS0; H.rollLP(c);
    const keep = {}; for(const k of ['rul']) if(c.sf[k] != null) keep[k] = c.sf[k];
    if(st.keepKeys){ for(const k of Object.keys(c.sf)) if(/^k_/.test(k)) keep[k] = c.sf[k]; keep.captain = 1; }
    if(st.royal){ for(const k of ['jason', 'armory', 'open18', 'g57', 'cook', 'dog', 'lock20', 'no26', 'no52']) if(c.sf[k]) keep[k] = c.sf[k]; }
    c.sf = keep; c.inv = []; c.gold = 0; c.gems = 0; c.pot = 0; c.salve = 0; c.bolts = 0; c.stil = 0; c.teeth = 0; c.anti = 0; c.cricri = 0;
    H.say(c, `New LIFE POINTS: ${c.lpS} (best of ${c.lpTries.join(', ')}).`); return [to(st.to)]; },
  /* the Dreamtime */
  dreamGo(c, st, H){ return [to('d' + c.g.lastRoll)]; },
  dreamBack(c, st, H){ if(!c.sf.sleptAt) return [to('40')]; const back = c.sf.sleptAt, q = c.sf.dreamQ; delete c.sf.sleptAt; delete c.sf.dreamQ; H.say(c, 'You wake.'); c.g.sec = back; c.g.q = q || []; return []; },
  coffin(c, st, H){ const n = H.num(st.n); if(n > 5) return [die('Your air runs out.')]; return [roll(`Attract their attention: a 6 (try ${n} of 5)`, 1, [[1, 5, [fn('coffin', {n:n + 1})]], [6, 6, [note('They hear you!'), fn('dreamBack')]]])]; },
  bonds(c, st, H){ const b = H.num(c.sf.bonds), e = H.num(c.sf.effort); if(e > b){ H.say(c, `Your effort ${e} beats the bonds\u2019 ${b}: you run.`); return [fn('dreamBack')]; } return [die(`The bonds\u2019 ${b} hold against your ${e}.`)]; },
  leg(c, st, H){ c.sf.legN = 3; H.say(c, 'Your real left leg will be numb for three sections: in a fight you miss every third strike.'); return [fn('dreamBack')]; }
};

/* ---------- combat ---------- */
const WEAPONS = {'Greek sword':3, 'spear':5, 'driftwood club':2, 'rusty dagger':2, 'poison stiletto':1, 'Greek dagger':1, 'crossbow':0};
const curW = c => { const W = F_(c).wpn; if(W && W !== 'ej' && W !== 'fist' && WEAPONS[W] != null && hasC(c, W)) return W; if(W === 'fist') return 'fist'; return Object.keys(WEAPONS).find(k => hasC(c, k)) || 'fist'; };
const ask = (f, A_) => { f.asks = f.asks || []; if(f.ask) f.asks.push(A_); else f.ask = A_; };
const nextAsk = f => { if(!f.ask && f.asks && f.asks.length) f.ask = f.asks.shift(); };
const liveF = f => f.list.filter(x => !x.dead && x.lp > 5);
const FA = {
  knife(c, st, f, H){ const L_ = liveF(f), x = L_.find(y => y.i === f.tgt) || L_[0]; if(!x) return; if(st.mummy){ c.inv.splice(c.inv.indexOf('crystal knife'), 1); ask(f, {k:'knifeM', q:'The crystal knife against the Mummy\u2019s magic: 5 or more', n:2, hint:'Even a blade that never misses needs 5 against it'}); return; } x.lp = 0; x.dead = true; c.inv.splice(c.inv.indexOf('crystal knife'), 1); f.last = `The crystal knife never misses: ${x.n} is dead, and the blade shatters.`; H.say(c, f.last); f.myT = H.num(f.myT) + 1; return 'turn'; },
  spear(c, st, f, H){ ask(f, {k:'spear', q:'Throw the spear: 8 or more on two dice', n:2, hint:'+10 damage on a hit; three rounds to get it back'}); },
  wall(c, st, f, H){ c.inv.splice(c.inv.indexOf('Wallbanger scroll'), 1); const n = Math.floor(H.num(c.lp) / 2); H.chgLP(c, -n, {why:'the Wallbanger Ritual'}); f.wall = 6; f.wallOn = 1; f.last = 'The Wallbanger Ritual: your enemies are paralysed for six rounds, and strike only every second round after that.'; H.say(c, f.last); return 'turn'; },
  illu(c, st, f, H){ ask(f, {k:'illu', q:'The Illusion Spell: 11 or 12 on two dice', n:2, hint:'Only 11 or 12 activates it'}); },
  pig(c, st, f, H){ c.inv.splice(c.inv.indexOf('Pig Spell scroll'), 1); ask(f, {k:'pigsp', q:'The Pig Spell: 4 or more on two dice', n:2, hint:'Once only, whether it works or not'}); },
  weak(c, st, f, H){ c.inv.splice(c.inv.indexOf('weakening liquid'), 1); ask(f, {k:'weak', q:'Throw the weakening liquid: 6 or more', n:2, hint:'A hit halves your foe\u2019s damage this fight'}); },
  product(c, st, f, H){ delete c.sf.product; c.sf.productUsed = 1; c.g.fight = null; c.g.q = []; H.say(c, 'PRODUCTOVIT!'); H.enter(c, '34'); return 'flee'; },
  gnurl(c, st, f, H){ delete c.sf.gnurl; f.allies = (f.allies || []).concat([{k:'gnurl', n:'the Gnurlbash Monster', lp:30, hit:6, dmg:2, tank:true}]); f.last = 'The Gnurlbash Monster fights for you.'; H.say(c, f.last); }
};
for(const n of [1, 2, 3]) FA['teeth' + n] = (c, st, f, H) => { c.teeth = H.num(c.teeth) - n; f.teethPend = n; f.last = `You sow ${n} Dragon\u2019s Tooth${n > 1 ? '' : ''}${n > 1 ? ' teeth' : ''} instead of striking.`; H.say(c, f.last); f.myT = H.num(f.myT) + 1; return 'turn'; };
const SA = {
  product(c, H){ delete c.sf.product; c.sf.productUsed = 1; c.g.q = []; H.say(c, 'PRODUCTOVIT!'); H.enter(c, '34'); },
  quinine(c, H){ c.inv.splice(c.inv.indexOf('magical quinine'), 1); delete c.sf.malaria; H.say(c, 'The magical quinine cures your malaria.'); },
  mal6(c, H){ c.pot -= 6; c.salve -= 1; delete c.sf.malaria; H.chgLP(c, 0); H.say(c, 'Six doses of Healing Potion and one application of salve: your malaria is cured.'); },
  anti(c, H){ c.anti--; delete c.sf.poison2; delete c.sf.poison10; H.say(c, 'The anti-poison potion cures you.'); },
  egg(c, H){ c.cricri--; c.inv.splice(c.inv.indexOf('purple spinach'), 1); delete c.sf.poison2; delete c.sf.poison10; H.say(c, 'A Cricri egg with purple spinach: the poison is healed.'); }
};
const book = {id:'gq:4', sys:'gq', title:'Voyage of Terror', series:'GrailQuest', start:'start', death:'14', S, fn:FN, FA, SA, repeatHalf:true, freeShop:true, teleAny:false,
  startLine:'Merlin calls you to Avalon, to stand against the Saxons.',
  kit0:{inv:[], ff:0, fb:0, pot:0, salve:0}, kit:{inv:[], ff:0, fb:0, pot:0, salve:0},
  newNote:'No Excalibur Junior and no standard GrailQuest magic in this adventure: you find what you need on the way.',
  weapons:WEAPONS,
  armour:{'Greek breastplate':2, 'Greek helmet':2, 'Greek leg-guards':2, 'Greek arm-guards':2},
  shop:[['The gear store', ['Rope (50ft coil)', 'Grappling hook', 'Backpack', 'Flint and steel', 'Drinking horn', 'Blowing horn', 'Small rosewood box', 'Packet of salt crystals', 'Bone needle and thread', 'Cooking utensils', 'Leather belt', 'Spare sandals', 'Spare tunic', 'Container of olive oil', 'Ceramic lamp', 'Wooden mallet', 'Bone saw', 'Box of biscuits', 'Kite', 'Goosefeather quill and parchment', 'Small drum'].map(n => [n, 0, {one:true}])],
    ['The weapon store', [['Greek sword', 0, {one:true, note:'+3 damage; you hit on 6'}], ['spear', 0, {one:true, note:'jab: +5, but one jab for every two of their swipes; or throw it: 8 or more, +10, three rounds to get it back'}], ['Greek dagger', 0, {one:true, note:'+1, but two strikes for every one of theirs'}],
      ['Greek breastplate', 0, {one:true, cls:'arm', note:'2 off every blow; may shatter'}], ['Greek helmet', 0, {one:true, cls:'arm', note:'2 off every blow; may shatter'}], ['Greek leg-guards', 0, {one:true, cls:'arm', note:'2 off every blow; may shatter'}], ['Greek arm-guards', 0, {one:true, cls:'arm', note:'2 off every blow; may shatter'}]]]],
  shopNote(c){ return 'Take what you will carry. Up to three pieces of armor in this heat: after the first strike of every fight, two dice: 12 (one piece), 11 or 12 (two), 9 to 12 (three) and the armor shatters for 20 damage.'; },
  test(c, t){ let m; if((m = t.match(/^cricri>(\d+)$/))) return num(c.cricri) > +m[1]; if((m = t.match(/^keys>=(\d+)$/))) return nKeys(c) >= +m[1]; },
  needAdj(c, st, base){ const s = F_(c); if((st.you || {}).hit) return base; if(s.pig) return 6; if(s.beetle) return 7; if(curW(c) === 'crossbow' && num(c.bolts) > 0 && !(st.you || {}).noWeapons) return 3; return base; },
  firstStrike(c, st, f, H){ if(!(st.you || {}).noWeapons && curW(c) === 'crossbow' && num(c.bolts) > 0){ H.say(c, 'The crossbow gives you first strike.'); return 'you'; } },
  onEnter(c, id, H){ const s = F_(c), out = []; if(id === '14' || /^d\d/.test(id)) return out;
    if(num(s.ankle) > 0){ s.ankle--; if(!s.ankle) out.push(note('Your ankle has healed.')); }
    if(num(s.legN) > 0){ s.legN--; if(!s.legN) out.push(note('Your leg is no longer numb.')); }
    if(s.gopi){ if(num(c.gold) >= 10){ c.gold -= 10; H.say(c, 'Gopi Krishna\u2019s fee: 10 Gold Pieces.'); } else { delete s.gopi; out.push(note('You cannot pay Gopi, so he leaves you.')); } }
    if(s.poison10) out.push(lp(-10, 'the snake\u2019s poison'));
    if(s.poison2) out.push(lp(-2, 'the poison needle'));
    return out; },
  sheetActs(c, fi, H){ const s = F_(c), o = [];
    if(s.product && !fi) o.push(['Say PRODUCTOVIT (once): straight to 34', 'product']);
    if(s.malaria && hasC(c, 'magical quinine')) o.push(['Take the magical quinine (cures malaria)', 'quinine']);
    if(s.malaria && num(c.pot) >= 6 && num(c.salve) >= 1) o.push(['Use six doses of Healing Potion and one of salve to cure the malaria', 'mal6']);
    if((s.poison2 || s.poison10) && num(c.anti) > 0) o.push(['Drink the anti-poison potion', 'anti']);
    if((s.poison2 || s.poison10) && num(c.cricri) > 0 && hasC(c, 'purple spinach')) o.push(['Eat a Cricri egg with the purple spinach (cures poison)', 'egg']);
    return o; },
  sheetRows(c){ const s = F_(c), r = [['Tiny golden keys', `${nKeys(c)} of 10`]];
    if(num(c.bolts)) r.push(['Crossbow bolts', c.bolts]); if(num(c.stil)) r.push(['Stiletto poison', `${c.stil} hits`]); if(num(c.teeth)) r.push(['Dragon\u2019s Teeth', c.teeth]); if(num(c.anti)) r.push(['Anti-poison potion', c.anti]); if(num(c.cricri)) r.push(['Cricri eggs', c.cricri]);
    const st = []; if(s.poison2 || s.poison10) st.push(`poisoned (${s.poison10 ? 10 : 2} a section)`); if(s.malaria) st.push('malaria'); if(num(s.ankle)) st.push(`sprained ankle (${s.ankle} sections)`); if(s.pig) st.push('a pig'); if(s.beetle) st.push('beetle-bitten'); if(s.gopi) st.push('Gopi Krishna with you'); if(s.product) st.push('PRODUCTOVIT unspoken');
    if(s.tonic) st.push('the blue draught (next fight)'); if(s.weak) st.push('weakened (next fight)'); if(st.length) r.push(['You', st.join(', ')]); return r; },
  fightStart(c, st, f, H){ const s = F_(c);
    if(s.tonic){ delete s.tonic; f.tonic = 1; H.say(c, 'The blue draught: your opponent scores only half damage this fight.'); }
    if(s.weak){ delete s.weak; f.weak = 1; H.say(c, 'The foul potion: you score only half damage this fight.'); }
    if(s.beetle && !s.beetleOn){ s.beetleOn = 1; if(s.lpS0 == null) s.lpS0 = c.lpS; c.lpS = 25 - num(c.perm); c.lp = 25; H.say(c, 'The beetle\u2019s bite takes hold: 25 LIFE POINTS, you hit on 7, and your colours confuse every opponent.'); }
    if(s.pig) s.wpn = 'fist';
    if(st.jason) f.allies = [{k:'jason', n:'Jason', lp:25, hit:5, dmg:0}]; },
  roundAdj(c, st, f, q, H){ const s = F_(c), nr = num(f.rnd) + 1, W = curW(c);
    if(nr === 1) f.youFirst = q[0] === 'you';
    for(const x of f.list) if(num(x.pois) > 0 && !x.dead && x.lp > 0){ x.lp = Math.max(0, x.lp - x.pois); H.say(c, `The poison costs ${x.n} ${x.pois} (${x.lp} left).`); }
    if(f.spearOut && nr >= f.spearOut){ delete f.spearOut; s.wpn = 'spear'; H.say(c, 'You have your spear back.'); }
    const foes = () => q.filter(t => /^foe:/.test(t));
    const dropYou = () => { const i = q.indexOf('you'); if(i >= 0){ q.splice(i, 1); return true; } return false; };
    if(st.alt){ const L_ = f.list.filter(x => !x.dead && x.lp > 5); if(L_.length > 1){ const keep = 'foe:' + L_[(nr - 1) % L_.length].i; for(let i = q.length - 1; i >= 0; i--) if(/^foe:/.test(q[i]) && q[i] !== keep) q.splice(i, 1); } }
    if(st.headsFirst){ const n = q.filter(t => t === 'you').length; for(let i = q.length - 1; i >= 0; i--) if(q[i] === 'you') q.splice(i, 1); for(let i = 0; i < n; i++) q.push('you'); }
    if(f.list.some(x => x.slow && !x.dead) || W === 'Greek dagger'){ const i = q.indexOf('you'); if(i >= 0) q.splice(i, 0, 'you'); }
    if(W === 'spear' && nr % 2 === 0 && dropYou()) H.say(c, 'The unwieldy spear: one jab for every two of their swipes.');
    if(num(s.ankle) > 0){ for(let i = q.length - 1; i >= 0; i--) if(/^foe:/.test(q[i])) q.splice(i, 0, q[i]); }
    if(s.malaria && nr % 2 === 0 && dropYou()) H.say(c, 'The malaria shakes you: no strike this round.');
    if(st.drunk && nr % 2 === 0 && dropYou()) H.say(c, 'Drunk: you miss this strike.');
    if(num(s.legN) > 0){ f.myN = num(f.myN) + q.filter(t => t === 'you').length; if(f.myN >= 3){ f.myN -= 3; if(dropYou()) H.say(c, 'Your numb leg: you miss every third strike.'); } }
    if(s.beetle && nr % 2 === 0){ for(let i = q.length - 1; i >= 0; i--) if(/^foe:/.test(q[i])) q.splice(i, 1); H.say(c, 'Your colours confuse them: they cannot strike this round.'); }
    if(num(f.wall) > 0){ f.wall--; for(let i = q.length - 1; i >= 0; i--) if(/^foe:/.test(q[i])) q.splice(i, 1); H.say(c, `Paralysed by the Wallbanger Ritual (${f.wall} more round${f.wall === 1 ? '' : 's'}).`); }
    else if(f.wallOn){ f.wallN = num(f.wallN) + 1; if(f.wallN % 2 === 1){ for(let i = q.length - 1; i >= 0; i--) if(/^foe:/.test(q[i])) q.splice(i, 1); } }
    for(const a of (f.allies || [])) if(a.lp > 0) q.splice(q.lastIndexOf('you') + 1 || q.length, 0, 'ally:' + a.k);
    if(f.mumP){ H.chgLP(c, -5, {why:'the Mummy\u2019s poison'}); if(num(c.lp) <= 0){ q.length = 0; q.push('foe:0'); } }
    if(st.jason) s.ramR = nr; },
  myDmg(c, st, x, dm, raw, H){ const f = c.g.fight, notes = []; let d = dm; const W = curW(c);
    if(W === 'crossbow' && num(c.bolts) > 0 && !(st.you || {}).noWeapons){ c.bolts--; d = Math.max(0, 15 - num(x.arm)); notes.push(`A crossbow bolt: 15 damage (${c.bolts} bolt${c.bolts === 1 ? '' : 's'} left).`); if(!c.bolts){ c.inv.splice(c.inv.indexOf('crossbow'), 1); notes.push('The crossbow is useless now.'); } }
    if(W === 'poison stiletto' && num(c.stil) > 0){ c.stil--; x.pois = num(x.pois) + 2; notes.push(`The poison: ${x.n} loses ${x.pois} every round from now on (${c.stil} hits of poison left).`); if(!c.stil){ c.inv.splice(c.inv.indexOf('poison stiletto'), 1); c.inv.push('Greek dagger'); } }
    if(f.weak){ d = Math.floor(d / 2); notes.push('Weakened: half damage.'); }
    f.myT = num(f.myT) + 1;
    return {dm:d, note:notes.join(' ')}; },
  foeAdd(c, st, x, f, H){ if(hasC(c, 'talisman') && !x.tal){ x.tal = 1; return -1; } return 0; },
  foeHit(c, st, x, tot, H){ const f = c.g.fight;
    const T = (f.allies || []).find(a => a.tank && a.lp > 0);
    if(T){ const dm = Math.max(0, tot - x.hit + num(x.dmg) - num(T.arm)); T.lp = Math.max(0, T.lp - dm); if(T.lp <= 0) f.queue = f.queue.filter(t => t !== 'ally:' + T.k); return `it hits ${T.n} for ${dm} (${T.lp} left)${T.lp <= 0 ? `, and ${T.n} falls` : ''}.`; }
    if(x.halfLP){ const n = Math.floor(num(c.lp) / 2); H.chgLP(c, -n, {why:x.n}); return `the ghostly touch drains half your LIFE POINTS (${n}).`; }
    if(x.evil && tot >= x.evil){ c.lp = 0; return 'the Evil Eye slays you.'; }
    if(x.pistol && !x.fired){ x.fired = 1; if(tot >= 6){ H.chgLP(c, -25, {why:'the flintlock'}); return 'the flintlock pistol fires: 25 damage.'; } return 'the flintlock misses, and he takes up his crutch.'; }
    if(x.mult){ const dm = Math.max(0, (tot - x.hit) * x.mult - (H.has(c, 'Vulcan\u2019s breastplate') ? 4 : 0)); H.chgLP(c, -dm, {why:x.n}); return `six times the dice: you lose ${dm}.`; }
    if(x.mummy && !f.mumP){ f.mumP = 1; }
    return null; },
  foeDmg(c, st, x, dm, H){ const f = c.g.fight; let d = dm;
    const g = nGreek(c); if(g > 1) d = Math.max(0, d - 2 * (g - 1));
    if(st.vulcan || H.has(c, 'Vulcan\u2019s breastplate')){ if(num(f.vbpN) < 2){ f.vbpN = num(f.vbpN) + 1; H.say(c, `The breastplate stops the blow completely (${f.vbpN} of 2).`); return 0; } d = Math.max(0, d - 4); }
    if(f.tonic || f.foeWeak) d = Math.floor(d / 2);
    return d; },
  afterStrike(c, st, f, who, H){ const g = nGreek(c);
    if(g > 0 && !f.armChk){ f.armChk = 1; const th = g === 1 ? 12 : g === 2 ? 11 : 9; ask(f, {k:'arm', th, q:`Will your Greek armor last? ${th} or more and it shatters`, n:2, hint:'Two dice'}); }
    if(st.roof) ask(f, {k:'roof', q:'The roof props: 2 or 3 and the cavern caves in', n:2, hint:'Above 3 and the fight goes on'});
    if(who === 'foe' && f.teethPend) ask(f, {k:'teeth', q:`The Dragon\u2019s Teeth germinate: 6 or more`, n:2, hint:`${f.teethPend} warrior${f.teethPend > 1 ? 's' : ''} if it works`}); },
  askRes(c, st, f, A_, v, d, H){ const L_ = liveF(f), x = L_.find(y => y.i === f.tgt) || L_[0]; let r;
    if(A_.k === 'arm'){ if(v >= A_.th){ c.inv = c.inv.filter(n => !GREEK.includes(n)); H.chgLP(c, -20, {why:'the shattering armor'}); H.say(c, `You roll ${v}: the armor shatters.`); if(num(c.lp) <= 0) r = 'dead'; } else H.say(c, `You roll ${v}: the armor holds.`); }
    if(A_.k === 'roof'){ if(v <= 3){ H.say(c, `You roll ${v}: a roof prop goes, and the cave-in buries you both.`); c.lp = 0; r = 'dead'; } else H.say(c, `You roll ${v}: the roof holds.`); }
    if(A_.k === 'teeth'){ const n = f.teethPend; delete f.teethPend; if(v >= 6){ for(let i = 1; i <= n; i++) (f.allies = f.allies || []).push({k:'w' + i + '_' + num(f.rnd), n:`Dragon-tooth warrior ${i}`, lp:30, hit:6, dmg:3, arm:3, tank:true}); H.say(c, `You roll ${v}: ${n} warrior${n > 1 ? 's' : ''} grow${n > 1 ? '' : 's'} up out of the ground to fight for you.`); } else H.say(c, `You roll ${v}: nothing grows.`); }
    if(A_.k === 'spear'){ if(x && v >= 8){ const dm = Math.max(0, v - 8 + 10 - num(x.arm)); x.lp = Math.max(0, x.lp - dm); H.say(c, `You throw the spear (${v}): ${x.n} loses ${dm} (${x.lp} left).`); } else H.say(c, `You throw the spear (${v}): a miss.`); f.spearOut = num(f.rnd) + 3; F_(c).wpn = 'fist'; r = 'turn'; }
    if(A_.k === 'illu'){ if(v >= 11){ H.say(c, `You roll ${v}: a massive illusory flamestorm.`); const imm = (c.pp = c.pp || {}).illu = (c.pp.illu || {}); const B_ = L_.filter(y => !imm[y.id || y.n]); if(B_.length){ B_.forEach(y => ask(f, {k:'bel', i:y.i, q:`Does ${y.n} believe it? Above 3`, n:1, hint:'One die'})); } else { H.say(c, 'None of them can be fooled by it any more.'); r = 'turn'; } } else { H.say(c, `You roll ${v}: the spell does not activate.`); r = 'turn'; } }
    if(A_.k === 'bel'){ const y = f.list[A_.i]; if(v > 3){ y.lp = 0; y.dead = true; H.say(c, `${y.n} believes it, and is destroyed.`); } else { const imm = (c.pp = c.pp || {}).illu = (c.pp.illu || {}); imm[y.id || y.n] = 1; H.say(c, `${y.n} disbelieves it, and will never be fooled by it again.`); } if(!f.ask && !(f.asks || []).some(a => a.k === 'bel')) r = 'turn'; }
    if(A_.k === 'pigsp'){ if(v >= 4 && x){ Object.assign(x, {lp:15, hit:6, dmg:0, arm:0, n:x.n + ', now a pig'}); H.say(c, `You roll ${v}: your foe is a pig.`); } else H.say(c, `You roll ${v}: the spell fails, and it is gone.`); r = 'turn'; }
    if(A_.k === 'knifeM'){ if(v >= 5 && x){ x.lp = 0; x.dead = true; H.say(c, `You roll ${v}: the crystal knife strikes home, and the Mummy is destroyed; the blade shatters.`); } else H.say(c, `You roll ${v}: the blade shatters against the Mummy\u2019s magic.`); f.myT = num(f.myT) + 1; r = 'turn'; }
    if(A_.k === 'weak'){ if(v >= 6){ f.foeWeak = 1; H.say(c, `You roll ${v}: it hits, and your foe will score only half damage.`); } else H.say(c, `You roll ${v}: a miss.`); r = 'turn'; }
    nextAsk(f); return r; },
  fightActs(c, st, f, H){ const s = F_(c), o = [], y = st.you || {};
    if(!y.noWeapons && hasC(c, 'crystal knife') && f.youFirst && !num(f.myT)) o.push(['Strike with the crystal knife: it never misses and kills anything, then shatters', 'knife']);
    if(!y.noWeapons && hasC(c, 'spear') && !f.spearOut) o.push(['Throw the spear: 8 or more, +10 damage', 'spear']);
    if(!y.noMagic && hasC(c, 'Wallbanger scroll') && !f.wallOn) o.push(['Work the Wallbanger Ritual (half your LIFE POINTS, once)', 'wall']);
    if(!y.noMagic && hasC(c, 'Illusion Spell scroll')) o.push(['Cast the Illusion Spell: 11 or 12', 'illu']);
    if(!y.noMagic && hasC(c, 'Pig Spell scroll')) o.push(['Read the Pig Spell (once): 4 or more', 'pig']);
    if(!y.noMagic && hasC(c, 'weakening liquid')) o.push(['Throw the weakening liquid: 6 or more', 'weak']);
    if(!y.noMagic && num(c.teeth) > 0 && !f.teethPend) for(let n = 1; n <= num(c.teeth); n++) o.push([`Sow ${n} Dragon\u2019s ${n === 1 ? 'Tooth' : 'Teeth'} instead of striking`, 'teeth' + n]);
    if(s.product) o.push(['Say PRODUCTOVIT: straight to 34', 'product']);
    if(s.gnurl && !/^d/.test(c.g.sec)) o.push(['Call the Gnurlbash Monster to fight for you', 'gnurl']);
    return o; },
  allyOf(c, f, t){ const k = String(t).slice(5); return (f.allies || []).find(a => a.k === k && a.lp > 0) || null; },
  allyStrike(c, st, f, t, x, H){ const a = book.allyOf(c, f, t); if(!a) return; const d = H.roll(2), v = H.sum(d); H.rec(a.n, d, 6, 0, '');
    if(v < a.hit){ f.last = `${a.n} rolls ${v}: a miss.`; return; } const dm = Math.max(0, v - a.hit + num(a.dmg) - num(x.arm)); x.lp = Math.max(0, x.lp - dm); f.last = `${a.n} rolls ${v}: ${x.n} loses ${dm} (${x.lp} left).`; },
  fnTargets(x){ if(x.f === 'arrive') return [String(x.to)]; if(x.f === 'sail') return [String(x.to), 'ce1', 'ce2', 'ce3', 'ce4', 'ce5', 'ce6']; if(x.f === 'ce') return ['ce1', 'ce2', 'ce3', 'ce4', 'ce5', 'ce6']; if(x.f === 'ceBack') return ISLES.map(i => String(i[0])).concat(['sea']);
    if(x.f === 'dead14') return ['40', '113', '122']; if(x.f === 'restart') return [String(x.to)]; if(x.f === 'kimono' || x.f === 'kimBribe') return ISLES.map(i => String(i[0])).concat(['sea']); if(x.f === 'chart') return ISLES.map(i => String(i[0])).concat(['ce1', 'ce2', 'ce3', 'ce4', 'ce5', 'ce6']); if(x.f === 'trap24') return ['9', '24b']; if(x.f === 'lock72') return ['17', '72b']; if(x.f === 'lift69') return ['43', '88']; if(x.f === 'swim88') return ['46', '64']; if(x.f === 'chase42') return ['75', '39', '59'];
    if(x.f === 'pillars') return ['32', '48']; if(x.f === 'royalGo' || x.f === 'pipDown' || x.f === 'royalWin') return ['10']; if(x.f === 'six180' || x.f === 'guards180') return ['114', '110']; if(x.f === 'dice106' || x.f === 'dice106b' || x.f === 'dice106c') return ['110', '149']; if(x.f === 'lostBack') return ['at122']; if(x.f === 'rexBribe' || x.f === 'rexFight') return ['191', '115']; if(x.f === 'shadRound' || x.f === 'shadGrip' || x.f === 'shadDrain' || x.f === 'shadZap') return ['117']; if(x.f === 'plan1') return PLAN1.map(p => String(p[0]));
    if(x.f === 'plan2') return (P2DOORS[String(x.at)] || []).concat(String(x.at) === '80' ? ['98'] : [], String(x.at) === '160' ? ['39'] : []);
    if(x.f === 'isle39') return ['51', '61', '112', '65', '120', '97', '88', 'at137']; if(x.f === 'siren') return [String(x.to), '116']; if(x.f === 'royal') return ['10']; if(x.f === 'amazons') return ['136', '110', '160', '98'];
    if(x.f === 'rex') return ['191', '115']; if(x.f === 'lost122') return ['153', 'at122']; if(x.f === 'shadows') return ['117']; if(x.f === 'cell114') return ['159']; if(x.f === 'dodge155') return ['200', '171']; return []; },
  rulings:[{k:'r24', q:'At 24, what if your two throws for LUCK are level?', why:'The book says what happens if the second throw is lower or higher, but not if they are equal.', a:'Throw both again', b:'The needle gets you, as if higher'},
    {k:'r88', q:'At 88, where does swimming out to the sheep lead?', why:'The book prints 64, which is a store of foodstuffs on the Argo; 46 is the dive into the lake.', a:'To 46, the dive', b:'To 64, as printed'}],
  pdfPage(sec, np){ const n = PG[String(sec)] || (/^d/.test(String(sec)) ? 106 : /^ce/.test(String(sec)) ? 110 : PG.start); return Math.min(np || 999, n); }
};
/* returning to the ship from an island: you row back to the Argo where it lies off that island */
for(const [isle] of ISLES){ def('at' + isle, note('Back aboard the Argo, off the island.'), fn('chart')); ISLE_OF['at' + isle] = isle; }
const reSea = (x, I) => { if(Array.isArray(x)) return x.forEach(y => reSea(y, I)); if(!x || typeof x !== 'object') return; if(x.t === 'goto' && x.to === 'sea') x.to = 'at' + I; for(const k in x) reSea(x[k], I); };
for(const k in S){ const I = ISLE_OF[k]; if(I && !/^at/.test(k)){ S[k].s = JSON.parse(JSON.stringify(S[k].s)); reSea(S[k].s, I); } }
window.BOOKS.gq4 = book;
})();
