/* Mark Smith and Jamie Thomson, Usurper! (The Way of the Tiger 3, 1985). Sections 1 to 420.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by wotg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const ep = (n, why, o) => Object.assign({t:'ep', n, why}, o||{});
const stat = (k, n, why) => ({t:'stat', k, n, why});
const gold = (n, why) => ({t:'gold', n, why});
const item = (...n) => ({t:'item', n});
const drop = (...n) => ({t:'drop', n});
const skill = n => ({t:'skill', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const fate = (q, y, n, o) => Object.assign({t:'fate', q, y:A(y), n:A(n)}, o||{});
/* a roll of the dice: rows [lo, hi, steps] */
const roll = (q, n, ...rows) => { const o = rows.length && !Array.isArray(rows[rows.length-1]) ? rows.pop() : {}; return Object.assign({t:'roll', q, n, tbl:rows.map(r => [r[0], r[1], A(r[2])])}, o); };
const foe0 = (id, n, end) => ({t:'foeSet', id, n, end});
/* your attack: kind punch | kick | throw | shuriken | other; the foe's Defense against it and Endurance (kept from section to section by id) */
const atk = (kind, id, n, def, end, o) => { const s = Object.assign({t:'atk', kind, id, n, def, end}, o||{}); for(const k of ['win','miss','hit','then']) if(s[k]!=null) s[k] = A(s[k]); return s; };
/* his attack on you: your Defense, his damage */
const fa = (n, def, dmg, o) => { const s = Object.assign({t:'fa', n, def, dmg}, o||{}); for(const k of ['dead','miss','hit','then']) if(s[k]!=null) s[k] = A(s[k]); return s; };
const hurtFoe = (id, n, end, hurt) => ({t:'foeSet', id, n, end, hurt});
const bonus = (n, why) => ({t:'bonus', n, why});
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const lose = (n, q, o) => Object.assign({t:'lose', n, q}, o||{});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const opt = (q, ...o) => ch(q, ...o.map(x => [x[0], A(x[1])]), ['Leave it', []]);
const ACRO = ['skill:Acrobatics', '!f:brokenArm'], ARROW = 'skill:Arrow Cutting', POIS = 'skill:Immunity to Poisons', FEIGN = 'skill:Feigning Death', ESC = 'skill:Escapology', NEED = 'skill:Poison Needles', LOCK = 'skill:Picking Locks', CLIMB = 'skill:Climbing', SHUR = 'shur>=1';
const SHIN = 'skill:ShinRen', YUBI = 'skill:Yubi-Jutsu';
const AIG = 'Aiguchi the Weaponmaster', WW = 'The werewolf', GOL = 'The Golem of Flesh', LEO = 'The leopard';
/* Aiguchi in the Ring of Vasch-Ro: his attacks and your next choice */
const aigNext = (...o) => ch('Your next attack on Aiguchi.', ...o);
const FIEND = 'The Fiend from the Pit', TROLL = 'The Cave Troll';
/* the Fiend from the Pit: each blow uses a point of Inner Force (while you have one); a blow that lands sounds the Death-Knell (86) */
const fiendAtk = (kind, def, label, back, more) => [iff('ifc>=1', [stat('ifc', -1, 'Inner Force against the Fiend')], [note('You have no Inner Force left: you strike as hard as you can.')]),
  atk(kind, 'fiend', FIEND, def, 25, {label, noDmg:true, noIF:true, hit:86, miss:[fa(FIEND, 6, '2D', {id:'fiend', note:more}), ch('Your next attack on the Fiend.', ...back)]})];
const trollAtk = (kind, def, label, yd, again) => atk(kind, 'troll', TROLL, def, 20, {label, dmg:kind === 'kick' ? '1D+2' : '1D', winAt:8, win:170, then:[fa(TROLL, yd, '2D+2', {id:'troll', note:'It tries to crush you.'}), again]});
/* the factions of Irsmuncast you may still approach, and the assassination */
const FACT = (q) => ch(q || 'Approach another faction, or make your final preparations.', ['The Swordswomen of Dama', 296, '!f:met296'], ['The priesthood of the Temple of Time', 394, '!f:met394'], ['Try to kindle the rabble', 68, '!f:met68'], ['The merchants in their emporia', 184, '!f:met184'], ['Make your final preparations to assassinate the Usurper', 9]);
/* Scourge the Centaur Devil and the weakened Astaroth (30 with the statue of Dama, 198 with Doré le Jeune) */
const devilsEnd = (tag, astEnd, win) => {
  const sc = 'sc' + tag, as = 'as' + tag, A1 = tag + 'a', A2 = tag + 'b';
  S[A1] = {s:[ch('Kick Scourge the Centaur Devil (Inner Force does not affect him).', ['The Leaping Tiger kick', A1 + 'k'], ['Kwon\'s Flail', A1 + 'f', 'f:kwonsFlail'])]};
  const scf = [iff(ACRO, [fa('Scourge', 8, '2D+2', {id:sc, note:'He rears and smashes down his iron hooves.'})], [fa('Scourge', 7, '2D+2', {id:sc, note:'He rears and smashes down his iron hooves.'})]), to(A1)];
  S[A1 + 'k'] = {s:[atk('kick', sc, 'Scourge the Centaur Devil', 7, 22, {label:'The Leaping Tiger kick', noIF:true, win:A2, then:scf})]};
  S[A1 + 'f'] = {s:[atk('kick', sc, 'Scourge the Centaur Devil', 5, 22, {label:'Kwon\'s Flail', noIF:true, win:A2, then:scf})]};
  S[A2] = {s:[note('Scourge is banished to the spirit plane. Only Astaroth remains, much weakened.'), atk('punch', as, 'Astaroth, the Seventh Duke of Hell', 8, astEnd, {label:'The Iron Fist punch', win, then:[fa('Astaroth', 8, '3D', {id:as, note:'His champing jaws.'}), to(A2)]})]};
  return to(A1); };
def(1, item("Your father's seal"), note('The Grandmaster hands you your father\'s seal: a hippogriff on a chequered field.'), to(14));
def(2, ch('Doré le Jeune talks of Kwon the Redeemer.', ['Kwon stands for Law as well as Good: you would convert others', 155], ['A free spirit is freer to do good', 169]));
def(3, item('Potion of Healing'), note('Honoric\'s pouch holds a potion of healing: drink it when not fighting to restore up to 10 Endurance.'), to(13));
def(4, to(414));
def(5, ch('Aiguchi the Weaponmaster challenges you to a duel in the Ring of Vasch-Ro.', ['Accept the challenge', 70], ['Refuse and go on your way', 25]));
def(6, ch('Back in the street.', ['The Cleansing Flame', 105, '!f:inn105'], ['The Hostel from the Edge', 78, '!f:inn78'], ['The River of Beasts', 62, '!f:inn62'], ['Return to the Temple to Kwon', 417]));
def(7, iff('has:Jade Lotus Flower', [to(16)], [to(28)]));
def(8, to(269));
def(9, to(7));
def(10, stat('ifc', -1, 'Inner Force on the Naginata'), atk('other', 'nag', 'The shaft of the Naginata', 6, 1, {label:'The Tiger\'s Paw chop at the shaft (Inner Force)', noDmg:true, noIF:true, hit:177, miss:126}));
def(11, ch('Doré le Jeune of the Paladin Knights.', ['Trust him and tell him who you are', 2], ['Keep your own counsel', 47]));
def(12, hurtFoe('ww', WW, 14, 4), note('The werewolf has lost 4 Endurance to the Poison Needle.'), to('12.5'));
S['12.5'] = {s:[ch('The werewolf leaps at you.', ['Leap above its charge', 341, ACRO], ['Throw a silver Shuriken', 200, 'has:Silver Shuriken'], ['The Iron Fist punch', 67], ['The Forked Lightning Strike', 219], ['The Teeth of the Tiger throw', 364])]};
def(13, to(27));
def(14, ch('The Grandmaster of the Dawn will teach you a skill.', ['Shin-Ren, the Training of the Heart', 26], ['Yubi-Jutsu, Nerve-Striking', 39], ['Another skill of the Way of the Tiger', 50]));
def(15, iff('jikkyuDead', [to(271)], [to(304)]));
def(16, iff(SHIN, [to(37)], [to(242)]));
def(17, {t:'pick', from:'skills', q:'Choose your new skill of the Way of the Tiger.', not:['Immunity to Poisons']}, to(291));
def(18, ep(6, 'Glaivas\'s healing'), to(414));
def(19, iff('has:Yellow China Flower', [to(49)], [ch('Radziwil asks what you think: Irsmuncast could do with a new ruler.', ['Agree quietly and say you know of a candidate', 84], ['Say Irsmuncast seems a fair and fine city', 98])]));
def(20, roll('Your Shuriken strikes the man in the shoulder: one die for the damage.', 1, [1, 6, '12.5'], {hurt:{id:'ww', n:WW, end:14}}));
def(21, iff(SHIN, [to(407)], [to(393)]));
def(22, ep(-4, 'Aiguchi is too quick for your drop kick.'), aigNext(['The Tiger\'s Paw chop', 38], ['The Leaping Tiger kick', 56], ['Inner Force: snap his Naginata', 10, 'ifc>=1']));
def(23, end('dead', 'The monster\'s knobbled fists close on your throat.'));
def(24, item('Yellow China Flower'), to(269));
def(25, flag('fateCurse', 3), note('Fate has cursed you: you will fail the next three Fate Rolls.'), to(416));
def(26, skill('Shin-Ren'), to(291));
def(27, to(40));
def(28, ch('Three Cave Trolls in the Usurper\'s livery sit about the fire.', ['Climb up into the shadows and round to the exit', 94, CLIMB], ['Throw Flash Powder on the fire and spring for the exit', 102]));
def(29, end('dead', 'You plunge down the precipice.'));
/* 30: see d-devils (written with the fight against Astaroth) */
def(31, to(11));
def(32, ep(-6, 'A spear strikes you in the back.'), to(264));
def(33, to(269));
def(34, iff(ARROW, [to(63)], [to(92)]));
def(35, item('Mandrake Root'), note('Glaivas gives you a piece of mandrake root: eating it helps prepare your mind for the spirit plane.'), to(419));
def(36, ep(-9, 'The leopard\'s claws and fangs'), flag('leoDead'), note('Glaivas speaks a word of healing that staunches the blood.'), to(44));
def(37, ch('You sense hostility in him, and something alien.', ['Wait to see what he does', 242], ['Spit a Poison Needle at him', 12, NEED], ['Hurl a Shuriken', 20, SHUR], ['Hurl a silver Shuriken', 45, 'has:Silver Shuriken']));
const AIGF = (dmg, more) => fa(AIG, 7, dmg, {id:'aig', note:more});
def(38, atk('punch', 'aig', AIG, 7, 15, {label:'The Tiger\'s Paw chop', winAt:4, win:289, then:[AIGF('2D', 'A reverse strike with the iron-shod butt of his Naginata.'), aigNext(['The Tiger\'s Paw chop again', 38], ['The Leaping Tiger kick', 56], ['The Teeth of the Tiger throw', 22], ['Inner Force: snap his Naginata', 10, 'ifc>=1'])]}));
def(39, skill('Yubi-Jutsu'), to(291));
def(40, to(55));
def(41, flag('rabbleNo'), to('130.5'));
def(42, ch('The Golem climbs after you again.', ['Climb on by the one narrow route', 85], ['Climb sideways and down the north-east face', 74]));
def(43, iff(SHIN, [to(31)], [to(11)]));
def(44, to(35));
def(45, hurtFoe('ww', WW, 14, 7), note('The silver Shuriken burns him: he has lost 7 Endurance.'), drop('Silver Shuriken'), ch('The werewolf leaps at you.', ['Leap above its charge', 341, ACRO], ['The Iron Fist punch', 67], ['The Forked Lightning Strike', 219], ['The Teeth of the Tiger throw', 364]));
def(46, atk('throw', 'aig', AIG, 6, 15, {label:'The Whirlpool throw', hit:[iff(YUBI, [to(65)], [bonus(2, 'Aiguchi is thrown'), to(303)])], miss:[fa(AIG, 6, '1D+1', {id:'aig', note:'He flails at your ribs with the Nunchaku.'}), aigNext(['Punch', 303], ['Kick', 89])]}));
def(47, to(199));
def(48, gold(13, 'a purse on the skeleton'), iff(LOCK, [to(157)], [to(182)]));
def(49, end('dead', 'Denounced as a traitor among the priests of Nemesis and the Usurper\'s soldiers, even Avenger cannot escape.'));
def(50, ch('Your new skill.', ['Immunity to Poisons', 60], ['Another skill', 17]));
def(51, flag('rabble'), item('Coronation Day Coin'), note('The Demagogue presses into your hand a coin with your father\'s head, marked "Coronation Day".'), to('130.5'));
def(52, to(352));
def(53, atk('punch', 'leo', LEO, 7, 13, {label:'The Iron Fist punch', once:true, hit:44, miss:36}));
def(54, end('dead', 'The wolfen join the fray, and one rips out your throat.'));
def(55, ch('The Golem of Flesh has been sent to kill you.', ['Yubi-Jutsu: a single nerve strike', 64, YUBI], ['The Forked Lightning Strike kick', 79], ['The Leaping Tiger kick', 88], ['The Tiger\'s Paw chop', 99], ['The Iron Fist punch', 108]));
def(56, atk('kick', 'aig', AIG, 6, 15, {label:'The Leaping Tiger kick', winAt:4, win:289, then:[AIGF('2D', 'The Naginata slices across your chest.'), aigNext(['Kick again', 56], ['The Tiger\'s Paw chop', 38], ['The Teeth of the Tiger throw', 22], ['Inner Force: snap his Naginata', 10, 'ifc>=1'])]}));
def(57, iff('f:hurtByWW', [to(87)], [to(71)]));
def(58, ch('A crossroads in the Duelwood.', ['Straight on towards the Victor\'s Gate', 250], ['North', 266], ['South', 82]));
def(59, ch('The crowd is on its feet for the Usurper\'s death, and you must speak.', ['You will restore their birthright: they have nothing to lose but their chains', 51], ['The Usurper must be punished and, with their help, you will be the new Overlord', 41]));
def(60, ch('There is no time to learn Immunity to Poisons.', ['Shin-Ren', 26], ['Yubi-Jutsu', 39], ['Another skill of the Way of the Tiger', 17]));
def(61, to(44));
def(62, flag('inn62'), to(6));
def(63, iff('rul:rArrow=b', [roll('Block the arrow: two dice under 8.', 2, [2, 7, 103], [8, 12, 113])], [roll('Block the arrow: two dice under 8.', 2, [2, 7, 113], [8, 12, 103])]));
def(64, ep(-5, 'You jab at the monster\'s solar plexus.'), ch('You attack again.', ['The Forked Lightning Strike kick', 79], ['The Leaping Tiger kick', 88], ['The Tiger\'s Paw chop', 99], ['The Iron Fist punch', 108]));
def(65, to(309));
def(66, to(77));
const WWF = () => fa(WW, 7, '1D+2', {id:'ww', note:'It tears at you with fang and claw.', hit:[flag('hurtByWW')]});
def(67, atk('punch', 'ww', WW, 6, 14, {label:'The Iron Fist punch', win:57, then:[WWF(), ch('Your next attack on the werewolf.', ['Punch again', 67], ['Kick', 219], ['Throw', 364])]}));
def(68, flag('met68'), to(59));
def(69, ch('The blackhawk is gone, but vampire bats flit past over the Slave Fields.', ['Run on all night', 83], ['Creep under a canvas awning to hide', 91]));
def(70, item('Map of the Ring'), ch('You stand at the Victim\'s Gate of the Ring of Vasch-Ro.', ['Follow the Fatestones round to the north, to the Victor\'s Gate', 34], ['Through the Duelwood to the north-east', 48], ['Straight down the Path of Fools', 58], ['Through the Duelwood to the south-east', 72], ['Follow the Fatestones round to the south, to the Victor\'s Gate', 82]));
def(71, ch('Three Cave Trolls in the Usurper\'s livery sit about the fire.', ['Climb up into the shadows and round to the exit', 94, CLIMB], ['Sprint to the fire, throw Flash Powder and sprint for the exit', 102]));
def(72, opt('A satchel holds four small rubies and nine gold pieces.', ['Take them', [gold(9, 'the satchel'), item('Four Small Rubies')]]), to(82));
def(73, ep(-4, 'Another leopard lands on you.'), ch('The leopard springs again.', ['Try to block', 61], ['Meet it with the Iron Fist punch', 53]));
def(74, to(97));
def(75, iff('has:Locket', [to(30)], [to(90)]));
def(76, ep(-2, 'The Naginata gashes your thigh.'), aigNext(['Inner Force: snap his Naginata', 10, 'ifc>=1'], ['The Winged Horse kick', 145], ['The Iron Fist punch', 117]));
def(77, ep(4, 'Glaivas lays his healing fingers on you'), to(414));
def(78, flag('inn78'), ch('The Hostel from the Edge.', ['Leave straight away', 6], ['Stay: you have the yellow china flower', 221, 'has:Yellow China Flower'], ['Sit by the young men drinking heavily', 249, '!has:Yellow China Flower']));
const GOLF = (o) => fa(GOL, 7, '2D', Object.assign({id:'golem', note:'It swipes at you with its fists.'}, o||{}));
const golNext = ch('Your next attack on the Golem.', ['The Forked Lightning Strike kick', 79], ['The Leaping Tiger kick', 88], ['The Tiger\'s Paw chop', 99], ['The Iron Fist punch', 108]);
def(79, atk('kick', 'golem', GOL, 5, 25, {label:'The Forked Lightning Strike kick', win:120, then:[GOLF(), golNext]}));
def(80, to(15));
def(81, to(264));
def(82, ch('The Barrow Mound and the Pillar of Death.', ['Examine the Mound closely', 294], ['Climb the Mound and examine the pillar', 300], ['North along the path to the crossroads', 273], ['North-east for the Victor\'s Gate', 250], ['Cross the Fatestones and escape east to Irsmuncast', 164]));
def(83, to(106));
def(84, end('dead', 'Radziwil is the Usurper\'s informer: soldiers and the priesthood of Nemesis surround you.'));
def(85, end('dead', 'The Golem hurls you down the mountainside.'));
def(86, fn('inc', {k:'knell'}), iff('n:knell>=3', [to(66)], [ch('The Death-Knell of Dis sounds as your blow lands.', ['The Winged Horse kick', 163], ['The Dragon\'s Tail throw', 178], ['The Cobra Strike punch', 156], ['Flee, leaving Glaivas on his own', 201])]));
def(87, flag('lycanthropy'), note('You have caught Lycanthropy: you will become a wolf at every full moon unless you find a cure.'), to(71));
def(88, atk('kick', 'golem', GOL, 4, 25, {label:'The Leaping Tiger kick', win:120, then:[GOLF({def:9}), ch('Your next attack on the Golem.', ['The Leaping Tiger kick again', 88], ['The Forked Lightning Strike kick', 79], ['The Tiger\'s Paw chop', 99], ['The Iron Fist punch', 108])]}));
def(89, ep(-3, 'The Nunchaku cracks across your shin.'), aigNext(['The Cobra Strike', 303], ['The Whirlpool throw', 46]));
def(90, end('dead', 'Astaroth\'s jaws tear your head from your shoulders; Scourge takes your soul to the lowest circle of hell.'));
def(91, to(115));
def(92, ep(-4, 'Aiguchi\'s arrow strikes you.'), ch('Aiguchi has another arrow to his bow.', ['Run at him, weaving as you go', 124], ['Drop flat in the long grass and creep up on him', 135], ['Crawl across the Fatestones out of the Ring and escape', 164]));
def(93, atk('other', 'fiend', FIEND, 7, 25, {label:'Yubi-Jutsu, Nerve-Striking', hit:86, miss:[fa(FIEND, 5, '2D', {id:'fiend', note:'Its scything horn-tipped arms.'}), ch('Your next attack on the Fiend.', ['The Dragon\'s Tail throw', 178], ['Yubi-Jutsu again', 93])]}));
def(94, ch('The Cave Trolls look about, puzzled.', ['Drop to the floor into the archway', 107, ACRO], ['Roll to the archway as best you can', 118]));
def(95, to(69));
def(96, to(401));
def(97, ep(-2, 'Exhaustion as the Golem pursues you'), fate('As if in a terrible nightmare.', 52, 23));
def(98, ch('A lucky draw against Radziwil.', ['Say goodbye and leave', 6], ['Say the Usurper\'s tyranny must be overthrown at any cost', 84]));
def(99, atk('punch', 'golem', GOL, 4, 25, {label:'The Tiger\'s Paw chop at a seam of flesh (+2 damage)', dmg:'1D+2', win:120, then:[GOLF({def:9}), ch('Your next attack on the Golem.', ['The Tiger\'s Paw chop again', 99], ['The Forked Lightning Strike kick', 79], ['The Leaping Tiger kick', 88], ['The Iron Fist punch', 108])]}));
def(100, iff('f:samuraiManmarch', [to(399)], [to(410)]));
def(101, fn('devilWin'));
def(102, drop('Flash Powder'), ch('The largest Cave Troll shuffles up, swinging his club.', ['The Tiger\'s Paw chop', 134], ['The Leaping Tiger kick', 140], ['Yubi-Jutsu', 150, YUBI]));
def(103, ep(-4, 'The arrow strikes you.'), ch('Aiguchi has almost knocked another arrow to his bow.', ['Run at him, weaving as you go', 124], ['Drop flat in the long grass and creep up on him', 135], ['Crawl across the Fatestones out of the Ring and escape', 164]));
def(104, drop('Mandrake Root'), flag('ateMandrake'), ch('You will seek the Spirit Tiger on the spirit plane.', ['Project your mind by force of will', 143], ['Meditate to free your mind from your body', 152]));
def(105, flag('inn105'), ch('The Cleansing Flame: silence as you walk in.', ['Leave: you have made a mistake', 6], ['Sit alone at a low chess table', 19]));
def(106, item('Crystal Vial'), note('Glaivas gives you a small crystal vial: cast it at the faces of the undead at need.'), ch('Ganarre leads the Spectral Company forth tonight.', ['Turn north towards the mountains', 123], ['Continue east', 131]));
def(107, ch('The largest Cave Troll shuffles up, swinging his club.', ['The Tiger\'s Paw chop', 134], ['The Leaping Tiger kick', 140], ['Yubi-Jutsu', 150, YUBI]));
def(108, atk('punch', 'golem', GOL, 4, 25, {label:'The Iron Fist punch', win:120, then:[GOLF({def:9}), ch('Your next attack on the Golem.', ['The Iron Fist punch again', 108], ['The Forked Lightning Strike kick', 79], ['The Tiger\'s Paw chop', 99], ['The Leaping Tiger kick', 88])]}));
def(109, ch('A tall woman in chain-mail steps out of the grey stone church; a tramp pads towards you.', ['Ignore the tramp and talk to the tall woman', 359], ['Give the tramp a gold piece', [gold(-1, 'the tramp'), to(216)], 'gold>=1']));
def(110, end('dead', 'The Spectral Company close in, to take your life with their icy touch.'));
def(111, to(73));
def(112, fn('devilLose'));
def(113, ch('Aiguchi takes up his Naginata and edges towards you.', ['The Leaping Tiger kick', 56], ['The Teeth of the Tiger throw', 22], ['The Tiger\'s Paw chop', 38], ['Inner Force: snap his Naginata', 10, 'ifc>=1']));
def(114, to(4));
def(115, item('Crystal Vial'), note('Glaivas gives you a small crystal vial: cast it at the faces of the undead at need.'), ch('A slave girl in a torn sackcloth tunic.', ['Nudge Glaivas: you wish to leave', 146], ['Speak to the slave girl', 154]));
def(116, ch('You sail through the whirlwind, and a mind of pure evil touches your soul.', ['Eat the mandrake root and call the Spirit Tiger', 167, 'has:Mandrake Root'], ['Walk towards Glaivas and wait', 128]));
def(117, atk('punch', 'aig', AIG, 7, 15, {label:'The Iron Fist punch', win:309, then:[AIGF('2D', ''), aigNext(['The Iron Fist punch again', 117], ['The Winged Horse kick', 145], ['The Dragon\'s Tail throw', 76], ['Inner Force: break his Naginata', 10, 'ifc>=1'])]}));
def(118, ep(-3, 'A stool sends you sprawling.'), ch('The largest Cave Troll shuffles up, swinging his club.', ['The Tiger\'s Paw chop', 134], ['The Leaping Tiger kick', 140], ['Yubi-Jutsu', 150, YUBI]));
def(119, ch('"I would have killed you out of hand."', ['Take it as a challenge: a throwing star', 274, SHUR], ['Ask what brings him to the Bowels of Orb', 43]));
def(120, ch('"My name is Everyman and I am Legion."', ['Flee', 230], ['The Winged Horse kick', 139], ['The Leaping Tiger kick', 149], ['The Tiger\'s Paw chop', 158]));
def(121, fn('devilStart'), fate('Stab Hazarbol with the dagger.', 101, 112));
def(122, end('dead', 'You are carried away to hell.'));
def(123, to(284));
def(124, end('dead', 'Slowed by your wound, the arrows find you one after another.'));
def(125, to(110));
def(126, ep(-2, 'You fail to snap the Naginata.'), aigNext(['The Teeth of the Tiger throw', 22], ['The Tiger\'s Paw chop', 38], ['The Leaping Tiger kick', 56], ['Inner Force: try again to break his Naginata', 10, 'ifc>=1']));
def(127, to(262));
def(128, ch('The loathsome Fiend of your dreams takes shape.', ['Eat the mandrake root and call the Spirit Tiger', 192, 'has:Mandrake Root'], ['Flee into the forest', 201], ['Attack with Glaivas', 283]));
def(129, ch('"Speak the vow taken by those who worship Innoka."', ['Run towards a patch of dense forest', 301], ['Admit you do not know the vow', 171]));
def(130, flag('merchants'), item('Red Coral Bracelet'), iff(SHIN, [to(403)], [to('130.5')]));
S['130.5'] = {s:[FACT()]};
def(131, ch('"It is the Spectral Company. We must turn north."', ['Turn north', 123], ['Surprise them and give battle', 110]));
def(132, ep(-2, 'Your flesh burns'), ep(-2, 'The heat within you rises'), iff('f:leoDead', [to(122)], [to(114)]));
def(133, to(353));
def(134, trollAtk('punch', 5, 'The Tiger\'s Paw chop', 8, ch('Your next attack on the Troll.', ['Punch again', 134], ['Kick', 140])));
def(135, ch('You have worked round to his rear.', ['Wait till his back is turned and hurl a Shuriken', 415, SHUR], ['Spit a Poison Needle at extreme range', 148, NEED], ['Dart silently up behind him', 173]));
def(136, ch('Glaivas turns his back and walks away.', ['Press on into the Valley of the Lich-Kings', 125], ['Bow to his greater knowledge: go with him to Arkadan', 111]));
def(137, to(43));
def(138, flag('merchants'), item('Amber Pendant'), to('130.5'));
const GOL2 = (o) => fa(GOL, 7, '2D', Object.assign({id:'golem2', note:'You are tiring.'}, o||{}));
def(139, atk('kick', 'golem2', GOL, 9, 25, {label:'The Winged Horse kick', win:211, then:[GOL2(), ch('Your next attack on the Golem.', ['The Winged Horse kick again', 139], ['The Leaping Tiger kick', 149], ['The Tiger\'s Paw chop', 158])]}));
def(140, trollAtk('kick', 4, 'The Leaping Tiger kick', 9, ch('Your next attack on the Troll.', ['Kick again', 140], ['Punch', 134])));
def(141, to(262));
def(142, fate('Your feet swing away over a thousand-foot drop.', 42, 29));
def(143, ch('A great bat-winged shadow, the Fiend of your dreams, takes shape.', ['Flee into the forest', 201], ['Attack it as Glaivas draws his sword', 283]));
def(144, to(110));
def(145, atk('kick', 'aig', AIG, 6, 15, {label:'The Winged Horse kick', win:309, then:[AIGF('2D', ''), aigNext(['Kick again', 145], ['The Iron Fist punch', 117], ['The Dragon\'s Tail throw', 76], ['Inner Force: break his Naginata', 10, 'ifc>=1'])]}));
def(146, ch('"We could turn north, towards the mountains?"', ['Turn north', 123], ['Continue east', 131]));
def(147, ep(-2, 'Your flesh burns'), ep(-2, 'The heat within you rises'), iff('f:leoDead', [to(122)], [to(114)]));
def(148, fate('Spit the needle at extreme range (Fate Modifier counts as −4).', 245, 258, {setFate:-4}));
def(149, atk('kick', 'golem2', GOL, 4, 25, {label:'The Leaping Tiger kick', win:211, then:[GOL2(), ch('Your next attack on the Golem.', ['The Leaping Tiger kick again', 149], ['The Winged Horse kick', 139], ['The Tiger\'s Paw chop', 158])]}));
def(150, to(162));
def(151, ch('The Golem clambers up towards you once more.', ['Climb on by the one narrow route', 85], ['Climb sideways and down the north-east face', 74]));
def(152, ch('A parting of the ways on the ethereal wind.', ['The right-hand path', 295], ['The left-hand path', 302]));
def(153, ep(-4, 'Aiguchi\'s dagger slides across your ribs.'), ch('Aiguchi takes up his Naginata.', ['The Leaping Tiger kick', 56], ['The Teeth of the Tiger throw', 22], ['The Tiger\'s Paw chop', 38], ['Inner Force: snap his Naginata', 10, 'ifc>=1']));
def(154, ch('She demands to know who you are.', ['Tell her the truth', 174], ['Say you are temple guards at the Purple Cathedral to Death', 185]));
def(155, ep(99, 'Doré le Jeune\'s healing touch'), to(213));
def(156, iff(YUBI, [ch('Yubi-Jutsu?', ['Use Yubi-Jutsu', 93], ['Strike with all your Inner Force', '156.5'])], [to('156.5')]));
S['156.5'] = {s:fiendAtk('punch', 10, 'The Cobra Strike punch (Inner Force)', [['The Winged Horse kick', 163], ['The Dragon\'s Tail throw', 178], ['Punch again', '156.5'], ['Flee, leaving Glaivas on his own', 201]], 'Its ramming horn.')};
def(157, ch('You see the trip-wire. Hunter\'s Quarry lies ahead.', ['Examine the Quarry: perhaps you can hide there', 204], ['Stay where you are and await events', 190]));
def(158, atk('punch', 'golem2', GOL, 4, 25, {label:'The Tiger\'s Paw chop at a seam (+3 damage)', dmg:'1D+3', win:211, then:[GOL2(), ch('Your next attack on the Golem.', ['The Tiger\'s Paw chop again', 158], ['The Winged Horse kick', 139], ['The Leaping Tiger kick', 149])]}));
def(159, flag('merchants'), item('Jade Lotus Flower'), iff(SHIN, [to(403)], [to('130.5')]));
def(160, ch('"Who are you?"', ['A Ninja from the Island of Tranquil Dreams', 137], ['You kill only evil people, and never without a cause', 119]));
def(161, Object.assign(stat('ifc', 3, 'Kwon uplifts your spirit'), {cap:1}), item('Map of Irsmuncast'), ch('Which of the three largest inns first?', ['The Cleansing Flame', 105], ['The Hostel from the Edge', 78], ['The River of Beasts', 62]));
def(162, iff('has:Brass Signet Ring', [to(180)], [to(188)]));
def(163, fiendAtk('kick', 11, 'The Winged Horse kick (Inner Force)', [['The Cobra Strike punch', '156.5'], ['The Dragon\'s Tail throw', 178], ['Kick again', 163], ['Flee, leaving Glaivas on his own', 201]], 'The swipe of its horn-tipped arm.'));
def(164, flag('fateCurse', 3), note('Fate has cursed you for leaving the duel unfinished: you will fail the next three Fate Rolls.'), to(416));
const GOL3 = () => fa(GOL, 7, '2D', {id:'golem3', note:'The relentless pounding of its fists.'});
def(165, iff('end>2', [ep(-2, 'The Leaping Tiger kick tires you.')]), atk('kick', 'golem3', GOL, 5, 25, {label:'The Leaping Tiger kick', win:228, then:[GOL3(), ch('Your next attack on the Golem.', ['The Leaping Tiger kick again', 165], ['The Winged Horse kick', 191], ['The Tiger\'s Paw chop', 179])]}));
def(30, note('The statue of Dama comes to life and fights the Devils of Twilight; Scourge moves round it to attack you.'), devilsEnd('30', 2, 189));
def(166, end('dead', 'The Spectral Company close in, to take your life with their icy touch.'));
def(167, drop('Mandrake Root'), flag('ateMandrake'), ch('The Fiend of your dreams is taking shape.', ['Project your mind into the spirit plane by force of will', 175], ['Meditate to free your mind from your body', 183]));
def(168, item('Jade Lotus Flower'), iff(['has:Four Small Rubies|has:Potion of Healing|has:Healing Potion|has:Rune-carved Dagger'], [ch('Offer Golspiel a bribe?', ['Offer a bribe', 138], ['No', '168.5'])], [to('168.5')]));
S['168.5'] = {s:[note('You have failed to enlist the merchants.'), iff(SHIN, [to(403)], [to('130.5')])]};
def(169, to(199));
def(170, to(162));
def(171, to(262));
def(172, ep(99, 'the monks of the Temple heal you'), to(161));
def(173, fate('Creep within ten feet of him.', 376, 389));
def(174, ch('Grizell pleads with you to take her with you.', ['Take Grizell with you', 193], ['Nudge Glaivas: you wish to leave', 206]));
def(175, ch('The Fiend launches itself at you; your own movements are agonisingly slow.', ['Step back and say the Ninja Covenant', 226], ['The Leaping Tiger kick', 234], ['Duck behind a tree and hope the spell wears off', 243], ['A Poison Needle', 255, NEED]));
def(176, ch('Golspiel inquires about your plans.', ['Tell him you will enter the dungeons and then kill the Usurper', 159], ['Tell him nothing; ask what he will do to help', 130], ['Offer a bribe', 138, 'has:Four Small Rubies|has:Potion of Healing|has:Healing Potion|has:Rune-carved Dagger']));
def(177, fa(AIG, 8, '1D+1', {id:'aig', note:'He flails the Nunchaku at you.'}), aigNext(['The Whirlpool throw', 46], ['The Winged Horse kick', 89], ['The Cobra Strike punch', 303]));
def(178, fa(FIEND, 5, '2D+1', {id:'fiend', note:'It rises above you and lashes out with its hooves.'}), ch('The Fiend attacks again.', ['Yubi-Jutsu', 93, YUBI], ['The Winged Horse kick', 163], ['The Cobra Strike punch', '156.5']));
def(179, atk('punch', 'golem3', GOL, 4, 25, {label:'The Tiger\'s Paw chop (+2 damage)', dmg:'1D+2', win:228, then:[fa(GOL, 8, '2D', {id:'golem3', note:'Its rapidly hammering fists.'}), ch('Your next attack on the Golem.', ['The Tiger\'s Paw chop again', 179], ['The Winged Horse kick', 191], ['The Leaping Tiger kick', 165])]}));
def(180, iff('has:Waters of Protection', [to(225)], [to(212)]));
def(181, flag('temple'), to(172));
def(182, iff(ACRO, [to(233)], [to(239)]));
def(183, ep(-8, 'The horns smash your rib-cage.'), to(344));
def(184, flag('met184'), ch('Golspiel of the Silver Tongue asks you to lift all taxes on traders.', ['Give these concessions in return for his support', 176], ['Too soon to make such promises', 168]));
def(185, ep(-2, 'The slave girl\'s cry brings the lights'), to(166));
def(186, to(269));
def(187, fn('halv'));
def(188, ch('A faint outline of a door, and a brass-studded oak door.', ['Examine the wall for a secret door', 194], ['Go through the brass-studded oak door', 207]));
def(189, iff(['f:hadDama', 'has:Coronation Day Coin'], [to(361)], [iff('f:hadDama', [to(100)], [iff('has:Coronation Day Coin', [to(370)], [to(378)])])]));
def(190, fate('Crawl through the long grass behind Aiguchi.', 217, 223));
def(191, iff('end>1', [ep(-1, 'The Winged Horse kick tires you.')]), atk('kick', 'golem3', GOL, 5, 25, {label:'The Winged Horse kick', win:228, then:[GOL3(), ch('Your next attack on the Golem.', ['The Winged Horse kick again', 191], ['The Leaping Tiger kick', 165], ['The Tiger\'s Paw chop', 179])]}));
def(192, drop('Mandrake Root'), flag('ateMandrake'), ch('The mandrake root muddies your thoughts as the Fiend launches itself at you.', ['Enter the spirit plane to look for the Spirit Tiger', 288], ['Step back and say the Ninja Covenant', 226], ['The Leaping Tiger kick', 234], ['Duck behind a tree and hope the spell wears off', 243], ['A Poison Needle', 255, NEED]));
def(193, item('Locket'), note('Grizell gives you a blue porcelain locket holding a lock of golden hair: the hair of a saint.'), flag('grizell'), to(215));
def(194, iff(LOCK, [to(290)], [to(256)]));
def(195, item('Rune-carved Dagger'), to(367));
def(196, to(187));
def(197, ch('The Fiend comes for you.', ['The Dragon\'s Tail throw', 178], ['The Winged Horse kick', 163], ['The Cobra Strike punch', '156.5'], ['Flee, leaving Glaivas to fight it alone', 201]));
def(198, note('Doré le Jeune engages Astaroth and the Devils of Twilight; Scourge comes for you.'), devilsEnd('198', 6, 388));
def(199, ep(10, 'rest on the way'), to(236));
def(200, hurtFoe('ww', WW, 14, 7), drop('Silver Shuriken'), ch('The werewolf claws the silver star from its chest.', ['The Iron Fist punch', 67], ['The Forked Lightning Strike kick', 219], ['The Teeth of the Tiger throw', 364]));
def(201, end('dead', 'Rooted to the spot at the Crypt of Arkadan, as the Fiend shuts out the moon.'));
def(202, ch('"You have the look of an assassin."', ['Attack with a throwing star', 274, SHUR], ['You are called Avenger and worship Kwon the Redeemer', 160], ['Your name is Malvolio and you worship Nemesis', 141], ['You are called Temperance and worship Innoka', 129]));
def(203, end('dead', 'Transfixed by the halvorcs\' spears.'));
def(204, iff(ARROW, [to(63)], [to(92)]));
def(205, iff(ACRO, [to(24)], [iff(ESC, [to(8)], [end('dead', 'Bound before the Usurper, you bite off your own tongue to cheat him of his torture.')])]));
def(206, ch('"We could turn north towards the mountains?"', ['Turn north', 123], ['Continue east', 166]));
def(207, iff('ifc>=1', [to(323)], [to(335)]));
def(208, flag('dama'), flag('hadDama'), item('Statuette of Dama'), note('Gwyneth pledges the Temple to Dama and two thousand trained sword-arms; she gives you a small statuette of the goddess Dama.'), to('130.5'));
def(209, iff('f:ateMandrake', [to(132)], [ch('"Now is the time to ask for the Spirit Tiger\'s aid."', ['Force your mind onto the spirit plane by willpower', 147], ['Meditate and set your mind free of your body', 277])]));
def(210, fate('Sparks from your flint onto its dry robes.', 195, [ep(-3, 'You are slowly strangled.'), ch('Its grip tightens.', ['Try to set it alight again', 210], ['Plunge the dagger back into its chest', 398], ['A Tiger\'s Paw chop at its hand', 382, '!f:chop382'])]));
def(211, to(230));
def(212, ch('The ring of flames burns.', ['Leave and go through the brass-studded oak door', 207], ['Dash through the flames and grab the circlet', 235]));
def(213, flag('paladin'), to(236));
def(214, flag('damaNo'), to('130.5'));
def(215, to(268));
def(216, ch('The tramp offers to show you to an inn.', ['Ask for the Temple to Kwon, and give him another gold piece', [gold(-1, 'the tramp'), to(377)], 'gold>=1'], ['Ask for a quiet inn for the night', 343], ['Thank him and go your own way', 317]));
def(217, ch('Aiguchi waits with his bow.', ['Hurl a Shuriken', 415, SHUR], ['Spit a Poison Needle at extreme range', 148, NEED], ['Creep up silently behind him', 173]));
def(218, fn('inc', {k:'knell'}), note('You have heard a Death-Knell.'), ch('"There is nothing we can do to harm it: follow me."', ['Follow Glaivas', 209], ['Stay to fight', 197]));
def(219, atk('kick', 'ww', WW, 7, 14, {label:'The Forked Lightning Strike kick', win:57, then:[fa(WW, 6, '1D+2', {id:'ww', note:'It tries to rake you with its talons.', hit:[flag('hurtByWW')]}), ch('Your next attack on the werewolf.', ['Kick again', 219], ['Punch', 67], ['Throw', 364])]}));
def(220, flag('damaNo'), to('130.5'));
def(221, end('dead', 'The wolfen are on you: one rips out your throat.'));
def(222, ep(-2, 'The halvorcs\' bullwhips'), ch('The halvorcs are disarmed, dead or fled.', ['Climb the Palisade and skirt the Walls of Shadow to the south', 144], ['Try to track down Glaivas once more', 133]));
def(223, ch('Aiguchi edges towards you with his Naginata.', ['The Leaping Tiger kick', 56], ['The Teeth of the Tiger throw', 22], ['The Tiger\'s Paw chop', 38], ['Inner Force: snap his Naginata', 10, 'ifc>=1']));
def(224, end('dead', 'The spectre\'s cold touch draws the life force from you.'));
def(225, item('Ruby Circlet'), to(207));
def(226, to(396));
def(227, ch('"Which divine spirit holds your fealty?"', ['Say nothing', 171], ['You are called Avenger and worship Kwon the Redeemer', 160], ['Your name is Malvolio and you worship Nemesis', 141], ['You are called Temperance and worship Innoka', 129]));
def(228, ch('"My name is Everyman and I am Legion."', ['Fight it again: perhaps it has one life left', 259], ['Pray for divine aid', 348], ['Head for the Mountains of Horn and climb a peak', 357]));
def(229, opt('Gulp the potion of healing now?', ['Drink the Potion of Healing', [drop('Potion of Healing'), ep(10, 'the potion of healing')]], ['Drink the Healing Potion', [drop('Healing Potion'), ep(8, 'the healing potion')]]),
  iff('f:paladin', [to(198)], [ch('The Devils of Twilight appear; the odds are impossibly high.', ['The rune-carved dagger', 121, 'has:Rune-carved Dagger'], ['Hurl your father\'s seal at his coat of arms and call on his spirit', 90], ['Take out the statuette of Dama and pray', 75, 'has:Statuette of Dama'])]));
def(230, to(240));
def(231, drop('Crystal Vial'), atk('shuriken', 'spec', 'The Spectre Knight', 5, 1, {label:'Hurl the vial of holy water (6 or more hits)', noDmg:true, noShur:true, hit:246, miss:224}));
def(232, ch('Gwyneth asks what the fate of the Temple to Dama would be under your rule.', ['Offer a gift as a small token of the rewards to come', 220, 'has:Four Small Rubies|has:Potion of Healing|has:Healing Potion|has:Rune-carved Dagger'], ['Restore the customs and laws with which your father governed', 208]));
def(233, to('233.5'));
S['233.5'] = {s:[ch('Hunter\'s Quarry lies ahead.', ['Examine the Quarry: perhaps you can hide there', 204], ['Stay where you are and await events', 190])]};
def(234, ep(-9, 'The Fiend\'s horn-tipped arms pierce your sides.'), ch('Glaivas shouts: "Sing a song of gladness against the magic!"', ['Sing', 418], ['Flee', 201]));
def(235, iff('ifc>=1', [to(247)], [to(265)]));
def(236, to(244));
def(237, to(202));
def(238, flag('informer'), to(269));
def(239, ep(-4, 'The spiked club catches you.'), to('233.5'));
def(240, ch('The Golem will never tire.', ['Fight it again', 259], ['Pray for divine aid', 348], ['Plunge into a river', 270], ['Head for the Mountains of Horn and climb a peak', 357]));
def(241, fa('An orc', 6, '1D', {note:'He stabs at you with his sword.'}), fate('The orcs turn tail, and the halvorcs are almost upon you: run.', 81, 32));
def(242, to('12.5'));
def(243, ch('It turns to Glaivas.', ['Flee: it has come for you, not Glaivas', 201], ['Try again to reach the spirit plane by meditation', 402]));
def(244, ch('A large green inside the gate.', ['North', 254], ['East', 269], ['Dally outside a soothsayer\'s booth', 286]));
def(245, item('Healing Potion'), item('Waters of Protection'), note('Aiguchi\'s bottles: a green potion of healing (up to 8 Endurance) and the blue Waters of Protection from Ethereal Flame.'), flag('aigDead'), to(416));
const AST = 'Astaroth, the Seventh Duke of Hell';
def(246, note('The vial smashes in the first Spectre\'s face and it bolts. The second Spectre charges you.'), to('246.5'));
S['246.5'] = {s:[atk('kick', 'spec2', 'The Spectre Knight', 8, 1, {label:'A high kick to knock it from the saddle', noDmg:true, hit:257, miss:[iff('has:Locket', [to(287)], [stat('pm', -2, 'the Spectre draws your life force'), stat('km', -2, 'the Spectre draws your life force'), stat('tm', -2, 'the Spectre draws your life force'), stat('fate', -2, 'the Spectre draws your life force'),
  iff('pm<=-5|km<=-5|tm<=-5|fate<=-5', [end('dead', 'Your life force is drawn out of you: you become a shadow in the service of the Spectre.')], [to('246.5')])])]})]};
def(247, stat('ifc', -1, 'you overcome the pain of the ethereal flames'), item('Ruby Circlet'), to(207));
def(248, ep(-7, 'The poison of the assassin\'s bolt'), ch('Glaivas suggests you turn north towards the Forest of Arkadan.', ['Turn north with Glaivas', 111], ['Journey on along the road alone', 136]));
def(249, ch('The young men warn you of the Usurper\'s informers.', ['Say you have come to marry: is it easy to get permission?', 263], ['Ask how the merchants\' emporia still look prosperous', 275]));
def(250, ch('Recent tracks lead north-east from the Victor\'s Gate.', ['Follow the tracks through the Duelwood', 280], ['Slip over the Fatestones past the hut and away', 164]));
def(251, ep(-3, 'Astaroth hurls you against the statue of Dama.'), opt('You may drink a healing potion: it restores your Endurance to 20.', ['Drink the Potion of Healing', [drop('Potion of Healing'), ep(99, 'the potion of healing')], 'has:Potion of Healing'], ['Drink the Healing Potion', [drop('Healing Potion'), ep(99, 'the healing potion')], 'has:Healing Potion']),
  note('Astaroth summons Scourge, a Greater Devil, from the Inferno.'), to('251.5'));
S['251.5'] = {s:[ch('Kick Scourge the Centaur Devil (Inner Force does not affect him).', ['The Leaping Tiger kick', '251k'], ['Kwon\'s Flail', '251f', 'f:kwonsFlail'])]};
const sc251 = [iff(ACRO, [fa('Scourge', 8, '2D+2', {id:'sc251', note:'He rears and smashes down his iron hooves.'})], [fa('Scourge', 7, '2D+2', {id:'sc251', note:'He rears and smashes down his iron hooves.'})]), fn('inc', {k:'scAtt'}), iff('n:scAtt>=2', [to(229)], [to('251.5')])];
S['251k'] = {s:[atk('kick', 'sc251', 'Scourge the Centaur Devil', 7, 22, {label:'The Leaping Tiger kick', noIF:true, win:229, then:sc251})]};
S['251f'] = {s:[atk('kick', 'sc251', 'Scourge the Centaur Devil', 5, 22, {label:'Kwon\'s Flail', noIF:true, win:229, then:sc251})]};
def(252, iff(ARROW, [{t:'unskill', n:'Arrow Cutting'}]), flag('eyeHurt'), note('Your eyesight is hurt: you lose the skill of Arrow Cutting if you had it, and take 1 off your Shuriken Rolls.'), to(241));
def(253, ep(-2, 'A scything claw rakes your shoulder.'), ch('The nerve strike does not affect him.', ['A Poison Needle', 336, NEED], ['Your martial arts', 320]));
def(254, ch('The orcs march by, ignoring you.', ['Climb as the night deepens', 96, CLIMB], ['Retrace your steps', 109]));
def(255, ep(-5, 'One of its arms catches you a scything blow.'), to(396));
def(256, ep(-2, 'You fall into a pit.'), iff(CLIMB, [to(297)], [to(315)]));
def(257, ch('The Spectre Knight is down, reaching for you with its taloned hands.', ['Throw it, then a Winged Horse kick', 224], ['The Iron Fist punch', 307], ['The Leaping Tiger kick', 313]));
def(258, ch('Aiguchi edges towards you with his Naginata.', ['The Leaping Tiger kick', 56], ['The Teeth of the Tiger throw', 22], ['The Tiger\'s Paw chop', 38], ['Inner Force: snap his Naginata', 10, 'ifc>=1']));
def(259, ch('The Golem lumbers towards you, tireless.', ['The Leaping Tiger kick', 165], ['The Tiger\'s Paw chop', 179], ['The Winged Horse kick', 191]));
const astBack = (def, more) => [fa(AST, def, '3D', {id:'ast', note:more}), fn('inc', {k:'astTries'}), iff('n:astTries>=2', [to(251)], [ch('Your next attack on Astaroth.', ['The Tiger\'s Paw chop', 260], ['A kick', 267])])];
def(260, unflag('astKick'), ep(-4, 'Steam from his nostrils almost boils you alive.'), atk('punch', 'ast', AST, 8, 33, {label:'The Tiger\'s Paw chop', win:251, hit:[iff('!f:astJolt', [to(412)], [to('260.5')])], miss:[to('260.5')]}));
S['260.5'] = {s:astBack(6, 'His champing jaws.')};
def(261, ep(-1, 'Glaivas stitches the wound'), ch('Glaivas suggests you turn north towards the Forest of Arkadan.', ['Turn north with Glaivas', 111], ['Journey on along the road alone', 136]));
def(262, iff(ACRO, [to(279)], [end('dead', 'The horse rears above you and brings its hooves down on your head.')]));
def(263, to(6));
def(264, iff(ARROW, [to(196)], [ep(-5, 'A spear finds you.'), to(187)]));
def(265, to(207));
def(266, to('233.5'));
def(267, flag('astKick'), ep(-4, 'The battering chill saps your energy.'), ch('Kick Astaroth.', ['The Winged Horse kick', '267w'], ['Kwon\'s Flail (+2 damage)', '267f', 'f:kwonsFlail']));
S['267w'] = {s:[atk('kick', 'ast', AST, 9, 33, {label:'The Winged Horse kick', win:251, hit:[iff('!f:astJolt', [to(412)], [to('267.5')])], miss:[to('267.5')]})]};
S['267f'] = {s:[atk('kick', 'ast', AST, 8, 33, {label:'Kwon\'s Flail', dmg:'1D+4', win:251, hit:[iff('!f:astJolt', [to(412)], [to('267.5')])], miss:[to('267.5')]})]};
S['267.5'] = {s:astBack(5, 'His mighty claws.')};
def(412, flag('astJolt'), iff('has:Locket', [ep(-1, 'A numbing smart jolts your limb.')], [ep(-2, 'A numbing smart jolts your limb.')]), note('Astaroth takes only half the damage you inflict.'), iff('f:astKick', [to('267.5')], [to('260.5')]));
def(268, note('Grizell faints and rolls down the slope; a Spectre draws the life out of her.'), unflag('grizell'), ch('Two Spectres advance; one charges you.', ['Attack with your martial arts straight away', 224], ['Try some other form of attack', 231, 'has:Crystal Vial']));
def(269, to(181));
def(270, ep(-3, 'Your breathing is painful.'), ch('The Golem strides through the river after you.', ['Fight it again', 259], ['Pray', 348], ['Head for the Mountains of Horn', 357]));
def(271, ch('Kiyamo gives you a hundred Samurai under Onikaba. Which way shall they march?', ['Land near Doomover and march across the Manmarch', [flag('samurai'), flag('samuraiManmarch')]], ['Through the Valley of the Lich-Kings', [flag('samurai'), flag('samuraiValley')]]), ch('Where shall the captain take you?', ['Towards Doomover, and thence to Irsmuncast', 330], ['To Tor, where Glaivas lives, and thence to Irsmuncast', 21]));
def(272, iff(POIS, [to(261)], [to(248)]));
def(273, ch('No sign of Aiguchi on the path.', ['East towards the Victor\'s Gate', 250], ['North', 266]));
def(274, to(262));
def(275, to(6));
def(276, end('dead', 'Carried away to hell to suffer eternal torment.'));
def(277, ch('A parting of the ways on the ethereal wind.', ['The right-hand path', 295], ['The left-hand path', 302]));
def(278, ep(4, 'a day and a night asleep'), to(339));
def(279, ep(-2, 'The sword cut'), to(199));
def(280, ch('The tracks lead towards the Quarry.', ['Stay where you are and await events', 190], ['Move out towards the Quarry', 204]));
def(281, ch('Glaivas suggests you turn north towards the Forest of Arkadan.', ['Turn north with Glaivas', 111], ['Journey on along the road alone', 136]));
def(282, to(13));
def(283, fn('inc', {k:'knell'}), note('You have heard a Death-Knell.'), ch('"It cannot stay too long on this plane: follow me."', ['Follow Glaivas', 209], ['Stay to fight', 197]));
def(284, ch('Two Spectres charge you as Glaivas chants.', ['Attack with your martial arts straight away', 224], ['Try some other form of attack', 231, 'has:Crystal Vial']));
def(285, to(414));
const SPEC = 'The Spectral Companion';
const specMiss = [iff('has:Locket', [to(287)], [to(224)])];
def(286, ch('"Cross my palm with gold."', ['Give her a gold piece', [gold(-1, 'the soothsayer'), to(362)], 'gold>=1'], ['Give her a ruby', [drop('Four Small Rubies'), to(362)], 'has:Four Small Rubies'], ['Give her nothing', 319]));
def(287, unflag('grizell'), to(299));
def(288, ep(-5, 'There is no time to reach the spirit plane.'), to(396));
def(289, {t:'foeSet', id:'aig', n:AIG, end:9, reset:true}, note('Aiguchi drinks a healing potion: his Endurance is back to 9.'), fa(AIG, 8, '0D+2', {id:'aig', fix:2, noBlock:false, note:'His drop kick takes you in the chest.'}), aigNext(['Inner Force: snap his Naginata', 10, 'ifc>=1'], ['The Winged Horse kick', 145], ['The Dragon\'s Tail throw', 76], ['The Iron Fist punch', 117]));
def(290, iff('has:Waters of Protection', [to(225)], [to(212)]));
def(291, to(80));
def(292, to(269));
def(293, item('Honoric\'s Pouch'), to(3));
def(294, iff(LOCK, [to(328)], [to(345)]));
def(295, ch('The Guardian Angel at the Gateway of the Seven Heavens.', ['Tell it you seek the Spirit Tiger', 306], ['Slip past it using your skills', 318], ['Call the Spirit Tiger as loudly as you can', 331]));
def(296, flag('met296'), ch('Gwyneth of the swordswomen of Dama.', ['You value her soldiers: ask her to fight a rule whose end will be chaos', 232], ['With her soldiers victory is assured: you will make her general in chief', 214]));
def(297, iff('has:Waters of Protection', [to(225)], [to(212)]));
def(298, iff(ACRO, [ep(-2, 'You hit the wall feet first and cartwheel.')], [ep(-4, 'You crash against the wall.')]), ch('The Usurper turns into a Duke of Hell.', ['A Poison Needle', 336, NEED], ['Attack again with your martial arts, with more care', 320]));
def(299, item('Silver Shuriken'), note('At the parting of the ways Glaivas gives you a beautiful silver Shuriken.'), to(278));
def(300, ch('Beside the Pillar of Death.', ['Scale the menhir', 312, CLIMB], ['Climb down and head for the Victor\'s Gate', 250], ['North along the path to the crossroads', 273], ['Climb down and examine the Mound', 294]));
def(301, to(199));
def(302, end('dead', 'The spirit of the Fiend carries you away to hell.'));
def(303, atk('punch', 'aig', AIG, 6, 15, {label:'The Cobra Strike punch', win:309, then:[fa(AIG, 7, '1D+1', {id:'aig', note:'A great two-handed blow at your skull.'}), aigNext(['The Cobra Strike punch again', 303], ['The Winged Horse kick', 89], ['The Whirlpool throw', 46])]}));
def(304, ch('The captain of the Sea Dragon asks where you wish to go.', ['Towards Doomover, and thence to Irsmuncast', 330], ['To Tor, where Glaivas lives, and thence to Irsmuncast (the book prints 121; Tor is 21, as at 271)', 21]));
def(305, to(13));
def(306, ch('"The Spirit Tiger comes, but you may not pass." The Fiend is almost upon you.', ['Cast yourself into the ethereal wind to escape', 285], ['Fight it: perhaps the Guardian Angel will help', 276]));
def(307, atk('punch', 'spec', SPEC, 7, 20, {label:'The Iron Fist punch', win:327, hit:[ch('Your next attack on the Spectre.', ['Punch again', 307], ['The Leaping Tiger kick', 313])], miss:specMiss}));
def(308, note('Golspiel has betrayed you: only twenty Samurai remain alive.'), to(410));
def(309, item('Waters of Protection'), flag('aigDead'), to(416));
def(310, hurtFoe('ast', AST, 33, 7), note('Your nerve-strike was successful: the Duke of Hell has lost 7 Endurance.'), ch('The Usurper has become a Duke of Hell.', ['Nerve-strike again', 253], ['Your more straightforward martial arts', 320]));
def(311, ch('The figure reins in its charger above you.', ['Ask what it is', 237], ['Remain silent', 227]));
def(312, to(190));
def(313, atk('kick', 'spec', SPEC, 7, 20, {label:'The Leaping Tiger kick', win:327, hit:[ch('Your next attack on the Spectre.', ['Kick again', 313], ['The Iron Fist punch', 307])], miss:specMiss}));
def(314, ch('Glaivas suggests you turn north towards the Forest of Arkadan.', ['Turn north with Glaivas', 111], ['Journey on along the road alone', 136]));
def(315, flag('noSleeves'), drop('Iron Sleeves'), note('You leave the iron rods in the pit: you cannot block weapon attacks until you have more made.'), iff('has:Waters of Protection', [to(225)], [to(212)]));
def(316, item('Honoric\'s Pouch'), to(3));
def(317, to(269));
def(318, flag('noSpirit'), ch('The leaves begin to whirl again.', ['A Winged Horse kick at the leaves', 116], ['Stand next to Glaivas and wait', 128]));
def(319, ch('"Take the north road from here and speak to the tramp."', ['North towards the grandiose buildings', 254], ['East towards the park', 269]));
def(320, ch('Astaroth, the Seventh Duke of Hell.', ['A kick: the Winged Horse or Kwon\'s Flail', 267], ['The Tiger\'s Paw chop', 260]));
def(321, item('Healing Potion'), item('Waters of Protection'), note('Aiguchi\'s bottles: a green potion of healing (up to 8 Endurance) and the Waters of Protection from Ethereal Flame.'), flag('aigDead'), to(416));
def(322, iff('ifc>=1', [stat('ifc', -1, 'the Inner Force of your Iron Fist')]), hurtFoe('aig', AIG, 15, 10), note('Aiguchi has lost 10 Endurance.'), ch('Aiguchi takes up his Naginata.', ['The Leaping Tiger kick', 56], ['The Teeth of the Tiger throw', 22], ['The Tiger\'s Paw punch', 38], ['Inner Force: snap his Naginata', 10, 'ifc>=1']));
def(323, stat('ifc', -1, 'you withstand the Old One'), ch('The Old One redoubles its onslaught.', ['Hurl a Shuriken to break its assault', 347, SHUR], ['Resist with your mind', 358], ['Feign death', 369, FEIGN]));
def(324, ch('The figure on the charger.', ['Hurl a Shuriken', 274, SHUR], ['A Leaping Tiger kick from the side', 127]));
def(325, iff(LOCK, [to(293)], [to(282)]));
const HON = 'Honoric';
const honBack = (o) => [fa(HON, 7, '1D+5', {id:'hon', note:'The eldritch blade, Sorcerak.'}), iff('end<6', [to(325)], [ch('Your next attack on Honoric.', ...o)])];
def(326, iff(ARROW, [to(281)], [roll('Knock the quarrel aside with your iron sleeve: two dice under 6.', 2, [2, 5, 281], [6, 12, 272])]));
def(327, iff('f:grizell', [to(340)], [to(299)]));
def(328, ch('A rune-etched ivory-handled dagger is buried in the corpse\'s chest.', ['Go down the tunnel to the north', 367], ['Take the dagger out of the corpse\'s chest', 356]));
def(329, drop('Silver Shuriken'), ch('The Usurper turns into a Duke of Hell.', ['A Poison Needle', 336, NEED], ['Your martial arts', 320]));
def(330, to(5));
def(331, to(414));
def(332, roll('Block the dagger while you keep hold of the Garotte: two dice under 5.', 2, [2, 4, 321], [5, 12, 153]));
def(333, iff(ARROW, [to(222)], [to(203)]));
def(334, iff(LOCK, [to(316)], [to(305)]));
def(335, end('dead', 'The Old One shreds your mind like paper.'));
def(336, to(320));
def(337, ch('The road climbs between wooded hills: beware of ambush.', ['Turn to look', 326], ['Throw yourself to the ground', 314]));
def(338, iff(YUBI, [ch('Yubi-Jutsu?', ['Use Yubi-Jutsu', 310], ['A Leaping Tiger kick', 298])], [to(298)]));
def(339, ch('A rider in a sunburst helmet on a piebald mare.', ['Attack now and ask questions later', 324], ['Stand your ground and wait', 311], ['Flee', 301]));
def(340, unflag('grizell'), to(299));
def(341, bonus(2, 'it is caught by surprise'), ch('You leap above its charge.', ['Throw a silver Shuriken', 200, 'has:Silver Shuriken'], ['The Iron Fist punch', 67], ['The Forked Lightning Strike kick', 219], ['The Teeth of the Tiger throw', 364]));
def(342, roll('Block the blackhawk\'s dive: two dice under 7.', 2, [2, 6, 241], [7, 12, 252]));
def(343, iff(SHIN, [to(238)], [ch('The tramp shuffles away to get drunk.', ['Talk to some nearby halvorcs', 54], ['Sit alone and listen', 33])]));
def(344, ch('You have not felt the tug of your wounded body for some time.', ['You think you are dead', 374], ['You believe you are still alive', 383]));
def(345, ch('You find nothing unusual.', ['Climb the Mound', 300], ['Head for the Victor\'s Gate', 250], ['North along the path to the crossroads', 273]));
def(346, fa(HON, 0, '1D+5', {id:'hon', sure:true, noBlock:true, note:'He is too old a campaigner for the Dragon\'s Tail throw.'}), ch('He closes in once more.', ['The Leaping Tiger kick', 365], ['The Cobra Strike punch', 354]));
def(347, fate('Reach for a Shuriken against the Old One (2 off your Fate Modifier).', 380, 335, {add:-2, addWhy:'the effort'}));
def(348, ch('A cairn of stones on a hilltop nearby.', ['Climb to the hilltop shrine', 360], ['Pray where you are in the valley', 372], ['Double back towards the Temple to Kwon in Mortavalon', 387]));
def(349, hurtFoe('ast', AST, 33, 6), note('Your poison hurts it: the Duke of Hell has lost 6 Endurance.'), ch('The Usurper has become a Duke of Hell.', ['Another Poison Needle', 336], ['Your martial arts', 320]));
def(350, ep(4, 'a day and a night asleep'), to(339));
def(351, flag('time'), to('130.5'));
def(352, to(411));
def(353, to(264));
def(354, atk('punch', 'hon', HON, 8, 24, {label:'The Cobra Strike punch', yubi:11, winAt:12, win:334, then:honBack([['Punch again', 354], ['The Winged Horse kick', 365], ['The Dragon\'s Tail throw', 346]])}));
def(355, ch('Glaivas would take you by the Forest of Arkadan.', ['Agree', 111], ['Argue for quicker progress by the roads', 337]));
def(356, ep(-2, 'Its skeletal hand fastens on your throat.'), ch('The pain galvanises you.', ['A Tiger\'s Paw chop at its wrist', 382], ['Plunge the dagger back into its chest', 398], ['Flint and tinder: set its clothes alight', 210]));
def(357, iff(CLIMB, [to(151)], [ch('You will be in the lap of Fate on the climb.', ['Take the risk', 142], ['Turn east and north again towards the forested hills', 97])]));
def(358, iff('ifc<1', [to(335)], [stat('ifc', -1, 'you resist the Old One'), ch('Your double stands before the Old One.', ['Attack your duplicate', 408], ['Walk straight through your double and attack the Old One', 400])]));
def(359, ch('The tall woman looks stern and preoccupied.', ['Ask her the way to the Temple to Kwon', 292], ['Let her pass and seek an inn', 401]));
def(360, ch('The cairn on the hilltop: a shrine to the goddess.', ['Crave her help as one who brings Law and Good to Irsmuncast', 371], ['Pray for aid against an unnatural abomination', 391]));
def(361, iff('f:samuraiManmarch', [to(375)], [to(420)]));
def(362, ch('"At least tell me which road I shall take from this green."', ['North towards the grandiose buildings', 254], ['East towards the park', 269]));
def(363, ch('The Usurper smiles and beckons you to him.', ['A Poison Needle', 349, NEED], ['Martial arts against the unarmed Usurper', 338], ['The silver Shuriken', 329, 'has:Silver Shuriken']));
def(364, atk('throw', 'ww', WW, 7, 14, {label:'The Teeth of the Tiger throw', hit:[bonus(2, 'the werewolf is on its back'), ch('It struggles on its back.', ['Punch', 67], ['Kick', 219])], miss:[fa(WW, 6, '1D+2', {id:'ww', note:'Its snapping jaws lunge for your throat.', hit:[flag('hurtByWW')]}), ch('Your next attack on the werewolf.', ['The Iron Fist punch', 67], ['The Forked Lightning Strike kick', 219])]}));
def(365, atk('kick', 'hon', HON, 9, 24, {label:'The Leaping Tiger kick', yubi:11, winAt:12, win:334, then:honBack([['Kick again', 365], ['The Cobra Strike punch', 354], ['The Dragon\'s Tail throw', 346]])}));
def(366, to(353));
def(367, ch('Aiguchi is ahead.', ['Spit a Poison Needle at extreme range', 148, NEED], ['Creep up behind him', 173], ['Hurl a Shuriken', 415, SHUR]));
def(368, to(355));
def(369, ep(-2, 'You slip from the Old One\'s grasp.'), ch('Your double stands before the Old One.', ['Attack your duplicate', 408], ['Walk straight through your double and attack the Old One', 400]));
def(370, iff('f:samuraiManmarch', [to(399)], [to(410)]));
def(371, end('dead', 'A flash of the All-Mother\'s lightning turns you to unidentifiable remains.'));
def(372, ch('Pray in the valley.', ['Pray to Kwon the Redeemer', 385], ['Pray to one of his servants', 392]));
def(373, ch('Honoric lets you make the first move.', ['Feign a punch, then the Leaping Tiger kick', 365], ['Lunge low with the Cobra Strike punch', 354], ['The Dragon\'s Tail throw', 346]));
def(374, to(18));
def(375, to(420));
def(376, ch('You glide up behind him unnoticed.', ['Strangle him with your Garotte', 332, 'has:Garotte'], ['Inner Force: an Iron Fist at the back of his head', 322, 'ifc>=1'], ['Yubi-Jutsu: a nerve strike at the back of his neck', 406, YUBI]));
def(377, iff(SHIN, [to(238)], [ch('The tramp asks which is your own Temple to Kwon.', ['Tell him the truth', 205], ['Say you are from Mortavalon', 186])]));
def(378, end('dead', 'Taken to be tortured; a priest of Nemesis heals you so you may be broken on the wheel.'));
def(379, ch('The blackhawk circles above you, crying loudly.', ['Silence it with a Shuriken', 366, SHUR], ['Get up and run', 353], ['Crawl on, turning to the left', 342], ['Crawl back the way you came', 333]));
def(380, ch('Your double stands before the Old One.', ['Attack your duplicate', 408], ['Walk straight through your double and attack the Old One', 400]));
def(381, item('Map of the Greybones'), to(368));
def(382, flag('chop382'), ep(-3, 'The talons wrench at your neck.'), ch('You must try something else.', ['Plunge the dagger back into its chest', 398], ['Flint and tinder: set its clothes alight', 210]));
def(383, end('dead', 'Carried away to hell to suffer eternal torment.'));
def(384, iff(SHIN, [note('Your heart training banishes the fear of the blade.')], [flag('honFear'), note('The fear of the eldritch blade: all your Modifiers are 1 worse in this battle.')]), to(373));
def(385, ch('Kwon cannot answer you.', ['Climb to the hilltop shrine', 360], ['Double back towards the Temple to Kwon in Mortavalon', 387], ['Head south to the Mountains of Horn', 357]));
def(386, flag('time'), ch('The priests of Time will support you.', ['Approach another faction, or make your final preparations', '386.5'], ['Press them as to what they will do when the flag comes down', 351]));
S['386.5'] = {s:[to('130.5')]};
def(387, ch('The Golem strides to cut you off.', ['Give battle once more', 259], ['Climb to the hilltop shrine', 360], ['Head south to the Mountains of Horn', 357]));
def(388, to(189));
def(389, ch('Aiguchi takes up his Naginata.', ['The Leaping Tiger kick', 56], ['The Teeth of the Tiger throw', 22], ['The Tiger\'s Paw chop', 38], ['Inner Force: snap his Naginata', 10, 'ifc>=1']));
def(390, to(363));
def(391, ch('Only the Rift will break the enchantment.', ['Lead the Golem to the Bowels of Orb', 352], ['Turn south and climb one of the peaks', 357]));
def(392, fate('Pray to one of Kwon\'s servants.', 409, 413));
def(393, to(381));
def(394, flag('met394'), to(386));
def(395, to(420));
def(396, ep(-7, 'You are wounded beside Glaivas.'), to(418));
def(397, iff(SHIN, [note('Your heart training banishes the fear of the blade.')], [flag('honFear'), note('The fear of the eldritch blade: all your Modifiers are 1 worse in this battle.')]), to(373));
def(398, to(367));
def(399, iff('has:Jade Lotus Flower', [to(308)], [to(395)]));
def(400, to(363));
def(401, to(269));
def(402, ep(-8, 'The horns batter your rib-cage.'), to(344));
def(403, note('Your heart training lets you hear the duplicity in Golspiel\'s voice.'), to('130.5'));
def(404, to(379));
def(405, ch('Honoric, the Marshal of the Legion of the Sword of Doom.', ['Send a Shuriken at his face', 397, SHUR], ['A Poison Needle', 384, NEED], ['Rely on your prowess at unarmed combat', 373]));
def(406, item('Healing Potion'), item('Waters of Protection'), note('Aiguchi\'s bottles: a green potion of healing (up to 8 Endurance) and the Waters of Protection from Ethereal Flame.'), flag('aigDead'), to(416));
def(407, to(381));
def(408, fn('dblStart'), to('408.5'));
S['408.5'] = {s:[ch('Attack your double (Defense 7 against all your attacks; it answers with the same move).', ['Punch', [fn('dbl', {k:'punch'})]], ['Kick', [fn('dbl', {k:'kick'})]], ['Throw', [fn('dbl', {k:'throw'})]])]};
def(409, ch('Everyman must be killed a hundred times, or toppled into the Rift.', ['Lead it to the Bowels of Orb', 352], ['Turn south and climb one of the peaks', 357]));
def(410, end('dead', 'The Usurper\'s men and Golspiel\'s mercenaries win the day; you cast yourself from the tower.'));
def(411, to(350));
def(413, ch('No answer comes.', ['Climb to the hilltop shrine', 360], ['Double back towards the Temple to Kwon in Mortavalon', 387], ['Head south to the Mountains of Horn', 357]));
def(414, to(404));
def(415, roll('Your Shuriken takes him in the shoulder: one die for the damage.', 1, [1, 6, [ch('Aiguchi takes up his Naginata.', ['The Leaping Tiger kick', 56], ['The Teeth of the Tiger throw', 22], ['The Tiger\'s Paw chop', 38], ['Inner Force: snap his Naginata', 10, 'ifc>=1'])]], {hurt:{id:'aig', n:AIG, end:15}}));
def(416, to(405));
def(417, ch('Which faction will you try first?', ['The Temple of Time', 394], ['The Swordswomen of Dama', 296], ['The merchants in their emporia', 184], ['Kindle the rabble', 68]));
def(418, ch('The Fiend\'s spell is broken.', ['Attack the Fiend with Glaivas', 218], ['Flee, leaving the Ranger to fight it', 201]));
def(419, ch('An unnatural gust whips the leaves into a whirlpool.', ['Eat the mandrake root and call the Spirit Tiger', 104, 'has:Mandrake Root'], ['A Winged Horse kick at the whirlpool', 116], ['Walk towards Glaivas and wait', 128]));
def(420, end('win', 'You are crowned Overlord of Irsmuncast nigh Edge, Protector of the Manmarch against the Rift.'));

S.start = {s:[iff('f:exp3', [unflag('exp3'), roll('Experience in the Way of the Tiger: one die (Special Rules for Book 3).', 1, [1, 1, [note('No change to your Modifiers.')]], [2, 3, [stat('pm', 1, 'experience')]], [4, 5, [stat('tm', 1, 'experience'), stat('km', 1, 'experience')]], [6, 6, [stat('tm', 2, 'experience')]])]),
  note('Read the opening of the book (Background, Combat, the Skills and the Special Rules for Book 3) in your copy, then begin at section 1.'), to(1)]};
const nk = s => String(s || '').toLowerCase();
const num = v => Number(v) || 0;
const g = n => ({t:'goto', to:String(n)});
const DEV = [['Hazarbol', 6], ['Mazarbol', 6], ['Scourge', 8], ['Astaroth', 10]];
const HV = [1, 2, 3, 4].map(i => ({id:'hv' + i, n:'Halvorc ' + i, end:9, def:5}));
const fnx = {
  inc(c, st, H){ const F = H.F(c); F[st.k] = num(F[st.k]) + 1; },
  /* 121, 101, 112: the rune-carved dagger against the four devils, by Fate */
  devilStart(c, st, H){ H.F(c).devil = 0; },
  devilFate(c, st, H){ const F = H.F(c), i = num(F.devil), ast = i === 3 && ((F.rul || {}).rAst || 'a') === 'a' || (i === 3 && st.from101);
    return [{t:'fate', q:`Stab ${DEV[i][0]} with the rune-carved dagger.`, add:ast ? -1 : 0, addWhy:'Fate cannot fully control Astaroth\'s destiny', y:[g(101)], n:[g(112)]}]; },
  devilWin(c, st, H){ const F = H.F(c); H.say(c, `${DEV[num(F.devil)][0]} is banished back to hell.`); F.devil = num(F.devil) + 1;
    if(F.devil >= 4) return [g(189)];
    return fnx.devilFate(c, {from101:true}, H); },
  devilLose(c, st, H){ const F = H.F(c), d = DEV[num(F.devil)];
    return [{t:'stat', k:'end', n:-d[1], why:`${d[0]} strikes you`}].concat(fnx.devilFate(c, {}, H)); },
  /* 187: four halvorcs jab with their spears; you cannot block */
  halv(c, st, H){ return [{t:'atk', kind:'kick', id:'hv1', n:'the halvorcs', def:5, end:9, foes:HV, label:'Kick a halvorc', win:[g(95)], then:[{t:'fn', f:'halvHit'}]}]; },
  halvHit(c, st, H){ const r = ((H.F(c).rul || {}).rHalv || 'a'), hit = [{t:'fa', n:'A halvorc\'s spear', def:0, dmg:'1D', sure:true, noBlock:true}], back = {t:'fn', f:'halv'};
    if(r === 'b') return [{t:'fate', q:'The halvorcs jab at you: make a Fate Roll.', y:[back], n:hit.concat([back])}];
    return [{t:'roll', q:'The halvorcs jab at you: one die, 1 or 2 and you are hit.', n:1, tbl:[[1, 2, hit.concat([back])], [3, 6, [back]]]}]; },
  /* 408: your double has your Modifiers, Endurance and Inner Force, and answers each attack with the same move */
  dblStart(c, st, H){ const x = H.foes(c); x.dbl = {n:'Your double', end:num(c.end), end0:num(c.end)}; H.say(c, `Your double has your ${num(c.end)} Endurance.`); },
  dbl(c, st, H){ const k = st.k, L = {punch:'A punch', kick:'A kick', throw:'A throw'}[k];
    return [{t:'atk', kind:k, id:'dbl', n:'Your double', def:7, end:num(c.end), noDmg:true, noIF:true, label:L + ' at your double', hit:[{t:'fn', f:'dblHit', k}], miss:[{t:'fn', f:'dblBack', k}]}]; },
  dblHit(c, st, H){ const k = st.k;
    if(k === 'throw') return [{t:'bonus', n:1, why:'your double is thrown'}, {t:'fn', f:'dblBack', k}];
    return [{t:'roll', q:'Your double tries to block: two dice under 7 and it takes nothing.', n:2, tbl:[[2, 6, [{t:'note', x:'Your double blocks the blow.'}, {t:'fn', f:'dblBack', k}]], [7, 12, [{t:'roll', q:`Your ${k} lands: roll the damage${k === 'kick' ? ' (1 Die + 2)' : ' (1 Die)'}.`, n:1, add:k === 'kick' ? 2 : 0, addWhy:'a kick', hurt:{id:'dbl', n:'Your double', end:num(c.end)}, tbl:[[1, 99, [{t:'fn', f:'dblChk', k}]]]}]]]}]; },
  dblChk(c, st, H){ const x = H.foes(c).dbl; if(x && x.end <= 0) return [g(390)]; return [{t:'fn', f:'dblBack', k:st.k}]; },
  dblBack(c, st, H){ const k = st.k, m = num(c[{punch:'pm', kick:'km', throw:'tm'}[k]]);
    if(k === 'throw') return [{t:'roll', q:'Your double tries to throw you: two dice and your Throw Modifier, more than 7 and you are thrown.', n:2, add:m, addWhy:'its Throw Modifier', tbl:[[-99, 7, [g('408.5')]], [8, 99, [{t:'note', x:'You are thrown: its follow-up punch is 1 better.'}, {t:'fa', n:'Your double', def:7, atkAdd:num(c.pm) + 1, dmg:'1D+2'}, g('408.5')]]]}];
    return [{t:'fa', n:'Your double', def:7, atkAdd:m, dmg:k === 'kick' ? '1D+2' : '1D', note:'It answers with the same move.'}, g('408.5')]; }
};

const PG = '13 14 14 14 14 15 16 16 16 17 17 17 17 18 18 19 19 19 20 20 21 21 21 21 21 22 22 22 23 23 24 24 24 24 25 25 25 25 25 25 26 26 26 27 27 28 28 28 28 28 28 29 29 29 30 30 31 31 31 32 32 32 33 33 33 33 33 34 34 34 35 36 36 36 36 37 37 37 37 37 38 38 38 38 38 39 39 39 39 39 40 41 41 41 41 41 42 42 42 42 44 44 44 44 44 45 45 45 45 46 46 46 47 47 47 48 48 49 49 49 49 49 50 50 50 50 51 51 51 51 51 51 52 52 52 52 52 53 53 54 54 54 54 54 54 55 55 55 55 55 55 56 56 56 57 57 57 57 58 58 58 59 59 59 59 60 60 60 60 61 61 61 62 62 62 62 62 63 63 64 64 65 65 65 66 66 66 66 66 67 67 67 67 68 68 68 68 68 69 69 69 69 70 70 70 70 70 71 72 72 72 72 72 73 73 73 73 73 74 74 74 74 74 75 75 75 75 76 76 76 76 76 77 77 77 77 78 78 78 78 79 79 80 80 80 80 81 81 81 81 82 83 83 83 83 83 84 84 84 84 85 85 85 85 86 86 86 86 87 88 88 89 89 89 89 89 90 90 90 90 91 91 91 92 92 93 93 93 93 94 94 95 95 95 95 96 97 97 97 98 98 98 99 99 99 99 99 100 100 100 100 101 101 101 101 102 102 102 102 103 103 104 104 104 104 104 105 105 105 105 106 107 107 107 107 107 107 108 108 108 109 109 109 109 110 110 110 110 110 111 111 111 111 112 112 112 113 113 114 114 114 115 115 115 116 116 116 116 117 117 118 118 118 118 119 119 119 119 119 119 120 121 121 121 121 122 122 122 122 123 123 123 123 123 124 125 125 125 125 125 126 126 126 127 127 128 128 128 129 129 129 129 130 130 130 131 131 131 131 132'.split(' ').map(Number);
const TOOLS3 = ['Ninja Costume', 'Iron Sleeves', 'Breathing Tube', 'Garotte', 'Flash Powder', 'Flint and Tinder', 'Spiderfish'];
const ASTIDS = /^(ast|as30|as198|sc30|sc198|sc251)$/;
const book = {id:'wot:3', sys:'wot', title:'Usurper', series:'The Way of the Tiger', start:'start', S, fn:fnx,
  startLine:'On the Island of Tranquil Dreams, as the Grandmaster of the Dawn tells you who you are.',
  prev:'wot2', next:'wot4',
  carryFlags:['hadDama', 'dama', 'samurai', 'samuraiManmarch', 'samuraiValley', 'rabble', 'time', 'merchants', 'temple', 'lycanthropy', 'aigDead', 'grizell'],
  hero:{shur:5, tools:TOOLS3, inv:[], note:'You begin with five Shuriken and the Ninja tools; the Blood of Nil was used in Assassin!'},
  carryIn(c, H){ c.end = num(c.endI) || 20; c.ifc = Math.max(5, num(c.ifcI)); const r = ((c.sf || {}).rul || {}).rShur3 || 'a';
    c.shur = r === 'b' ? num(c.shur) + 5 : Math.max(5, num(c.shur)); c.inv = (c.inv || []).filter(x => nk(x) !== 'blood of nil'); (c.sf = c.sf || {}).exp3 = 1;
    return `Your Endurance and Inner Force are restored after your rest at the Temple of the Rock, and you have ${c.shur} Shuriken. Before you begin, roll one die for the experience of your earlier adventures.`; },
  rulings:[
    {k:'rIF', q:'Inner Force doubles "the score you roll" for damage. On a kick (1 Die + 2), is the +2 doubled too?', why:'The rules say to double the score you roll when you work out the damage; the kick\'s +2 is added to the dice, not rolled.', a:'No: double the dice, then add the +2', b:'Yes: double the whole damage'},
    {k:'rShur', q:'When is a Shuriken crossed off your Character Sheet?', why:'The rules say to cross one off each time you lose one, when you cannot retrieve it; most sections do not say whether you pick your throwing star up again.', a:'Only when the book says it is lost', b:'Every time you throw one'},
    {k:'rShur3', q:'A ninja carried on from Assassin! "will have regained five Shuriken". How many is that?', why:'The Special Rules can be read as five in all, or five more than you had.', a:'Five in all (or more, if you had more)', b:'Five more than you had'},
    {k:'rArrow', q:'At 63 the book prints: block the arrow and turn to 103 (you are hit), fail and turn to 113 (you snatch it from the air). Which way round?', why:'The two numbers lead to the opposite of what the roll says.', a:'Swap them: a good block snatches the arrow (113)', b:'As printed'},
    {k:'rAst', q:'Fate cannot fully control Astaroth\'s destiny: 1 off the Fate Roll against him. Only when you banish a devil (101), or every roll against him (112 too)?', why:'Section 101 gives the −1; 112 sends you to "make another Fate Roll" without saying.', a:'Every roll against Astaroth', b:'Only at 101'},
    {k:'rHalv', q:'At 187: "Every time you attack, you must make a Fate Roll. If you score 1 or 2 on one die, you have been hit." Which roll?', why:'A Fate Roll is two dice; the section then speaks of one die.', a:'One die each attack: 1 or 2 and you are hit', b:'A Fate Roll each attack: if Fate turns her back you are hit'}],
  test(c, t){ if(t === 'jikkyuDead'){ const M = ((c.maps || {}).wot2 || {n:{}}).n; return !!M['376']; } },
  dmgMul(c, st, A){ return /^as/.test(String(st.id || '')) ? 0.5 : 1; },
  faLess(c, st){ const out = []; if(!ASTIDS.test(String(st.id || ''))) return out; const I = (c.inv || []).map(nk);
    if(I.includes('locket')) out.push(['The locket with the hair of a saint', 3]); if(I.includes('ruby circlet')) out.push(['The ruby circlet', 4]); return out; },
  fateForce(c){ const F = c.sf || {}; if(num(F.fateCurse) > 0){ F.fateCurse = num(F.fateCurse) - 1; return false; } return null; },
  fateNote(c){ const F = c.sf || {}; return num(F.fateCurse) > 0 ? `Fate has cursed you: this roll fails (${F.fateCurse} cursed roll${F.fateCurse > 1 ? 's' : ''} left).` : ''; },
  atkAdj(c, st){ const out = [], F = c.sf || {}; if(F.honFear && st.id === 'hon') out.push(['The fear of Sorcerak', -1]); if(F.eyeHurt && st.kind === 'shuriken') out.push(['Your torn eye', -1]); return out; },
  use:{'Potion of Healing':{label:'Drink the Potion of Healing (up to 10 Endurance)', ep:10}, 'Healing Potion':{label:'Drink the green Healing Potion (up to 8 Endurance)', ep:8}},
  statusLines(c){ const F = c.sf || {}, L = [];
    if(num(F.fateCurse) > 0) L.push(['Cursed by Fate', `your next ${F.fateCurse} Fate Roll${F.fateCurse > 1 ? 's' : ''} will fail`]);
    if(F.lycanthropy) L.push(['Lycanthropy', 'bitten by a werewolf']);
    if(num(F.knell) > 0) L.push(['The Death-Knell', `heard ${F.knell} time${F.knell > 1 ? 's' : ''}`]);
    if(F.samurai) L.push(['Onikaba\'s hundred Samurai', F.samuraiManmarch ? 'marching across the Manmarch' : 'marching through the Valley of the Lich-Kings']);
    const sup = [['temple', 'the Temple to Kwon'], ['dama', 'the swordswomen of Dama'], ['time', 'the priests of Time'], ['merchants', 'the merchants'], ['rabble', 'the rabble']].filter(x => F[x[0]]).map(x => x[1]);
    if(sup.length) L.push(['Support in Irsmuncast', sup.join(', ')]);
    if(F.honFear) L.push(['The fear of Sorcerak', '1 off your attacks on Honoric']);
    if(F.eyeHurt) L.push(['Your torn eye', '1 off your Shuriken Rolls']);
    if(F.noSleeves) L.push(['No iron rods in your sleeves', 'you cannot block weapons']);
    return L; },
  pdfPage(sec, np){ const n = /^\d+$/.test(String(sec)) ? PG[Number(sec) - 1] : 13; return Math.min(np || 999, n || 13); }
};
window.BOOKS.wot3 = book;
})();
