/* J. H. Brennan, Voyage of Terror (GrailQuest 4, 1985). Sections 1 to 203, the call from Merlin, the Dreamtime (d2 to
   d12) and the Cross-Eyed Navigation islands (ce1 to ce6). Pip wakes on the Argo without Excalibur Junior; Plan 1 (the
   ship below decks), the Sea Chart and Plan 2 (the cottage at 160) are walked as the book's own lists of sections.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy. Steps run by gqg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const PG=__PG__; PG.start = 3;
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
__DREAM__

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
