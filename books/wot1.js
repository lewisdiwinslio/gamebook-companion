/* Mark Smith and Jamie Thomson, Avenger! (The Way of the Tiger 1, 1985). Sections 1 to 420 (there is no 356).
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
const fate = (q, y, n) => ({t:'fate', q, y:A(y), n:A(n)});
/* a roll of the dice: rows [lo, hi, steps] */
const roll = (q, n, ...rows) => ({t:'roll', q, n, tbl:rows.map(r => [r[0], r[1], A(r[2])])});
/* your attack: kind punch | kick | throw | shuriken | other; the foe's Defence against it and Endurance (kept from section to section by id) */
const atk = (kind, id, n, def, end, o) => { const s = Object.assign({t:'atk', kind, id, n, def, end}, o||{}); for(const k of ['win','miss','hit','then']) if(s[k]!=null) s[k] = A(s[k]); return s; };
/* his attack on you: your Defence, his damage */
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
def(1, flag('noIF'), note('This is not a fight to the death, and you may not use Inner Force.'),
  ch('Gorobei advances to grapple you.', ['Feint a punch, then the Leaping Tiger kick', 17], ['Pretend to grapple, then the Cobra Strike jab', 35], ['Feint a kick, side-step, then the Whirlpool throw', 61], ['Somersault to his side before attacking', 80, ACRO]));
def(2, to(399));
def(3, ep(-3, 'the Floating Mouths'), to(372));
def(4, ch('The priests have seen you.', ['Use a Poison Needle', 419, NEED], ['Swim away upstream', 12]));
def(5, ep(-2, 'the Troll\'s rough handling'), to(14));
def(6, ch('The town crier\'s news.', ['Enlist in the army to learn what you can', 16], ['Ignore him and walk on through the city', 408]));
def(7, ch('The stormy night of your attempt.', ['Scale the castle wall', 392, CLIMB], ['Raise the grille outside the moat and drop to the tunnel', 402]));
def(8, hurtFoe('olvar', 'Olvar the Barbarian', 18, 4), fa('Olvar the Barbarian', 8, '1D+1', {id:'olvar'}),
  ch('Your attack.', ['The Cobra Strike', 377], ['The Winged Horse', 302], ['The Dragon\'s Tail', 318]));
def(9, end('dead', 'The Deathmage crushes the life from you. You have failed your mission.'));
def(10, item('Healing Herbs'), note('Togawa\'s herbs: use them at any time when you are not being attacked to restore up to 8 Endurance, once only.'), to(70));
def(11, to(398));
def(12, iff('has:Ring', [lose(1, 'They take your Ring', {only:['Ring']})]), ch('Bound by the priests.', ['Slip your bonds', 21, ESC], ['You cannot escape them', 37, '!' + ESC]));
def(13, atk('throw', 'cobra', 'Cobra Man', 7, 10, {label:'The Teeth of the Tiger throw', hit:[bonus(2, 'he is thrown'), ch('He is thrown.', ['The Tiger\'s Paw chop', 42], ['The Winged Horse kick', 25])], miss:412}));
def(14, fate('Stay on the track in the swamp mist.', 417, 404));
def(15, to(145));
def(16, ch('Desert in the quiet hours before dawn.', ['Leave the barracks by the roof', 75, CLIMB], ['Creep up behind the guard', 86]));
def(17, atk('kick', 'gorobei', 'Gorobei', 6, 14, {label:'The Leaping Tiger kick', win:110,
  then:[fa('Gorobei', 7, '1D', {id:'gorobei', note:'His Cobra Strike.', dead:95}), ch('Your next attack.', ['Feint and punch', 35], ['Feint and throw', 61], ['Kick again', 17])]}));
def(18, ch('In the Inner Bailey.', ['Climb to the top of the Keep', 174], ['Climb to the first row of windows and force an entry', 2]));
def(19, ch('Chained to the oar deck.', ['Slip free', 126, ESC], ['You cannot', 115, '!' + ESC]));
def(20, to(10));
def(21, to(275));
def(22, ch('The guard goes to fetch papers.', ['Await his return', 31], ['Leave in case it is a trap', 15]));
def(23, note('Olvar is berserk: subtract one from any damage you do to him.'), atk('kick', 'olvar', 'Olvar the Barbarian', 7, 18, {label:'The Winged Horse kick', dmg:'1D+1', win:47,
  then:[fa('Olvar the Barbarian', 8, '1D+1', {id:'olvar'}), ch('Your next attack.', ['Punch', 92], ['Throw', 39], ['Kick again', 23])]}));
def(24, ep(-10, 'Yaemon\'s kick'), ch('Yaemon runs at you again: no time to kick.', ['Punch', 155], ['Throw him', 68]));
def(25, atk('kick', 'cobra', 'Cobra Man', 7, 10, {win:394, miss:412, hit:ch('Your next attack.', ['The Tiger\'s Paw chop', 42], ['The Teeth of the Tiger throw', 13], ['Kick again', 25])}));
def(26, ep(10, 'rest at sea'), gold(10, 'Glaivas\'s pouch'), ch('Two gates into Doomover.', ['The Obsidian Gate', 6], ['The Portal of the Gods', 208]));
def(27, stat('fate', -1, 'the old man\'s curse'), to(6));
def(28, end('dead', 'A crossbow bolt tumbles you to your death.'));
def(29, ch('The snake-staff becomes a cobra.', ['Ignore it and leap on the Deathmage', 400], ['Grab the snake\'s neck before it strikes', 9]));
def(30, ep(-4, 'the Troll\'s claws'), ch('The Troll heals as fast as you wound it.', ['Turn and flee', 14], ['Feign Death', 5, FEIGN]));
def(31, end('dead', 'Honoric and Manse step from a secret door. Your adventure ends here.'));
def(32, ch('"What are your weapons?"', ['"I have no need of weapons."', 10], ['"My weapons are everything that exists."', 304]));
def(33, fate('Your leap from the boat.', 382, 64));
def(34, to(26));
def(35, atk('punch', 'gorobei', 'Gorobei', 7, 14, {label:'The Cobra Strike jab', win:110,
  then:[fa('Gorobei', 7, '1D', {id:'gorobei', note:'His Tiger\'s Paw chop.', dead:95}), ch('Your next attack.', ['Feint and kick', 17], ['Feint and throw', 61], ['Punch again', 35])]}));
def(36, ch('The Seer\'s acolyte reaches to guide you to the slab.', ['Trust them and let her guide you', 50], ['Take your leave hastily', 27]));
def(37, end('dead', 'Manacled in the dungeons below the cathedral, you are dead within days.'));
def(38, roll('The Garotte: an Attack Roll; his Defence is 4 (more than 4 succeeds)', 2, [5, 12, 18], [2, 4, 28]));
def(39, atk('throw', 'olvar', 'Olvar the Barbarian', 4, 18, {label:'The Dragon\'s Tail throw',
  hit:[bonus(2, 'he is thrown'), ch('Olvar tries to rise.', ['Punch', 92], ['Kick', 23])],
  miss:[fa('Olvar the Barbarian', 6, '1D+1', {id:'olvar', note:'He tries to cut you in half as you get up.'}), ch('Your next attack.', ['Kick', 23], ['Punch', 92])]}));
def(40, stat('shur', -3, 'your three Shuriken are gone'), ch('Yaemon sent your Shuriken back; you have a moment.', ['Use a Poison Needle', 69, NEED], ['Close with Yaemon and attack', 89]));
def(41, ch('The beast tracks you by smell.', ['Run faster', 14], ['Stand and fight', 30]));
def(42, atk('punch', 'cobra', 'Cobra Man', 7, 10, {label:'The Tiger\'s Paw chop', win:394, miss:412, hit:ch('Your next attack.', ['The Winged Horse kick', 25], ['The Teeth of the Tiger throw', 13], ['Punch again', 42])}));
def(43, to(10));
def(44, iff('has:Opal Ring', [drop('Opal Ring')]), ch('Bound by the priests.', ['Slip your bonds', 21, ESC], ['You cannot escape them', 37, '!' + ESC]));
def(45, fn('takeTools'), to(19));
def(46, ch('Leave the temple.', ['Go through the Obsidian Gate', 6], ['Leave by the harbor gate for Mortavalon', 65]));
def(47, ch('Runeweaver draws his sword on you for the circlet.', ['Fight him for the circlet', 78], ['Let him go', [gold(5, 'from Olvar\'s body'), ch('Where now?', ['North west to the City of Far Snows', 313], ['Toward the City of Druath Glennan', 219], ['East through the Trollfens to Ionalbion and a ship', 59])]]));
def(48, to(112));
def(49, ch('The snake-staff becomes a cobra.', ['Ignore it and leap on the Deathmage', 400], ['Grab the snake\'s neck before it strikes', 9]));
def(50, ep(-2, 'the Seer lets your blood'), to(65));
def(51, stat('shur', -3, 'three thrown at once'), roll('A Shuriken Roll: Yaemon\'s Defence is 6 (more than 6 hits)', 2, [7, 12, 378], [2, 6, 40]));
def(52, drop('Essence of Firenewt'), to(74));
def(53, to(10));
def(54, ep(-8, 'Yaemon\'s scissor kick'), iff(ACRO, [to(181)], [roll('You must try to block Yaemon\'s flurry: your Defence is 7 (less than 7 blocks)', 2, [2, 6, 118], [7, 12, 308])]));
def(55, item('Amulet'), note('The Amulet: its wearer can withstand the Finger of Death.'), ch('A cave overhung by rock.', ['Go on along the road to Mortavalon', 283], ['Enter the cave', 275]));
def(56, to(6));
def(57, fate('Your grappling hook at the castle wall.', 3, 64));
def(58, to(26));
def(59, ch('A huge shape looms in the mist.', ['Move carefully but quickly on', 41], ['Stand and wait for it to find you', 30]));
def(60, end('dead', 'The Inner Fire cremates you from within.'));
def(61, to(95));
def(62, ch('The guard goes to fetch papers.', ['Await his return', 31], ['Leave in case it is a trap', 15]));
const PR = ['pr1', 'pr2', 'pr3'];
const PRIESTS = d => [{id:'pr1', n:'First Priest', def:d[0], end:12}, {id:'pr2', n:'Second Priest', def:d[1], end:14}, {id:'pr3', n:'Third Priest', def:d[2], end:13}];
const PRATK = fa(null, {3:7, 2:8, 1:9}, '1D+1', {ids:PR, blockOne:true, note:'The priests bludgeon you with their maces (your Defence is 7 against three, 8 against two, 9 against one; you may block only one of the attacks).'});
const PRNEXT = ch('Your next attack.', ['The Cobra Strike punch', 82], ['The Forked Lightning kick', 71]);
def(63, atk('throw', null, null, null, null, {foes:PRIESTS([4, 5, 5]), label:'The Teeth of the Tiger throw: choose your priest',
  hit:[atk('punch', '$tgt', null, 3, null, {grp:PR, label:'The Tiger\'s Paw chop on the prone priest', note:'He tries to roll aside. A hit adds 2 to the damage.', win:55, then:[PRATK, PRNEXT]})],
  miss:[PRATK, PRNEXT]}));
def(64, end('dead', 'The Floating Mouths strip you to the bone. Your adventure ends here.'));
def(65, ch('The Plain of Feet and the wilderness beyond.', ['Go on along the road to Mortavalon', 212], ['Strike north of the road into the wilderness', 235]));
def(66, flag('kwonsFlail'), stat('km', 1, 'Togawa\'s advice'), note('You have learned a new kick: Kwon\'s Flail.'),
  ch('"Where is your home?"', ['"I have no home."', 20], ['"My home is my body."', 32], ['"As I said, the Island of Tranquil Dreams."', 43], ['"I believe in Kwon; the world is my home."', 53]));
const CAPT = 'Buccaneer Captain', CAPT4 = 'cnt:capt>=4';
def(67, note('Count your attacks on the Captain: if he still lives after four, you are taken.'), atk('kick', 'capt', CAPT, 6, 12, {label:'The Leaping Tiger kick', win:58,
  then:[iff(CAPT4, [to(45)], [fa(CAPT, 7, '1D+2', {id:'capt', note:'His morning star.'}), ch('Your next attack.', ['The Teeth of the Tiger throw', 87], ['The Cobra Strike', 77], ['Kick again', 67])])]}));
def(68, note('You must decide now whether or not to use Inner Force.'), fn('ifDecide'), ch('He is too quick for the Teeth of the Tiger.', ['The Whirlpool throw as he runs in', 367], ['The Dragon\'s Tail throw', 319]));
def(69, iff(ACRO, [to(350)], [roll('Yaemon\'s flying Winged Horse kick, with Inner Force: you must try to block it. Your Defence is 8 (less than 8 blocks)', 2, [2, 7, 411], [8, 12, 24])]));
def(70, ep(4, 'sleep in the pass'), ch('A warrior fights a band of Arocs.', ['Help the hard-pressed warrior', 271], ['Hide in the snow until the Arocs leave', 284]));
const PRNEXT71 = ch('Your next attack.', ['The Teeth of the Tiger throw', 63], ['The Cobra Strike', 82], ['Kick again', 71]);
def(71, atk('kick', null, null, null, null, {foes:PRIESTS([4, 5, 5]), label:'The Forked Lightning kick: choose your priest', win:55, then:[PRATK, PRNEXT71]}));
def(72, Object.assign(roll('A Shuriken through his glowing shield: an Attack Roll; 7 or more and it passes through', 2, [7, 12, 49], [2, 6, 60]), {shur:1}));
def(73, ch('The boat sinks in the moat of Floating Mouths.', ['Throw your grappling hook onto the wall', 57, CLIMB], ['An enormous leap to the far side', 33, ACRO], ['Dive in and strike out for the castle', 64]));
def(74, ch('Between the outer courtyard and the Inner Bailey.', ['Wriggle through the hole in the wall', 277, ESC], ['Otherwise, climb the wall of the Inner Bailey', 38]));
def(75, fate('Your leap from the barracks roof.', 94, 125));
def(76, ep(3, 'a night\'s rest'), iff(SHUR, [item('Enchanted Shuriken'), note('One of your Shuriken is enchanted: add 1 to the dice when you throw it. It is one of your Shuriken, not an extra one.')]),
  ch('A runaway ox-cart bears down on you.', ['Leap high and somersault over it', 405], ['Dodge to the side: you will be hit but not crushed', 416]));
def(77, note('Count your attacks on the Captain: if he still lives after four, you are taken.'), atk('punch', 'capt', CAPT, 6, 12, {label:'The Cobra Strike', win:58,
  then:[iff(CAPT4, [to(45)], [fa(CAPT, 8, '1D+2', {id:'capt', note:'His ball and chain.'}), ch('Your next attack.', ['The Teeth of the Tiger throw', 87], ['The Leaping Tiger kick', 67], ['Jab again', 77])])]}));
def(78, ch('A globe of green energy explodes toward you.', ['Somersault over it and launch yourself at him', 288, ACRO], ['Deflect it with a Shuriken (its Defence is 7)', [{t:'roll', q:'Deflect the globe with a Shuriken: more than 7 hits it', n:2, shur:1, tbl:[[8, 12, A(292)], [2, 7, A(365)]]}], SHUR]));
def(79, end('dead', 'Honoric sweeps your head from your shoulders.'));
def(80, bonus(2, 'you surprised him'), note('Add two to the dice for your first attack only.'), ch('You land at Gorobei\'s side.', ['Feint a punch, then the Leaping Tiger kick', 17], ['Pretend to grapple, then the Cobra Strike', 35], ['Feint a kick, sidestep, then the Whirlpool throw', 61]));
def(81, end('dead', 'The avalanche crushes you.'));
def(82, atk('punch', null, null, null, null, {foes:PRIESTS([5, 7, 6]), label:'The Cobra Strike: choose your priest', win:55,
  then:[PRATK, ch('Your next attack.', ['The Forked Lightning Strike', 71], ['The Teeth of the Tiger throw', 63], ['Jab again', 82])]}));
def(83, ep(-4, 'the Rock Hulk\'s blow'), to(66));
def(84, ep(-6, 'Yaemon\'s throw'), iff(ACRO, [to(350)], [roll('Yaemon\'s flying Winged Horse kick: you must try to block it. Your Defence is 7 (less than 7 blocks)', 2, [2, 6, 411], [7, 12, 24])]));
def(85, ep(-8, 'the lightning bolt'), ch('The Barbarian moves to attack you.', ['The Cobra Strike', 377], ['The Winged Horse kick', 302], ['The Dragon\'s Tail throw', 318], ['A Poison Needle', 8, NEED]));
def(86, ch('The guard leans against the doorpost.', ['Creep along the wall and garotte him', 116, 'has:Garotte'], ['Send a Shuriken at his throat', 105, SHUR]));
def(87, note('Count your attacks on the Captain: if he still lives after four, you are taken.'), atk('throw', 'capt', CAPT, 6, 12, {label:'The Teeth of the Tiger throw',
  hit:[iff(CAPT4, [to(45)], [to(34)])],
  miss:[iff(CAPT4, [to(45)], [fa(CAPT, 7, '1D', {id:'capt', note:'His morning star.'}), ch('Your next attack.', ['The Cobra Strike', 77], ['The Leaping Tiger', 67])])]}));
def(88, end('dead', 'Manse the Deathmage tears out your heart.'));
def(89, ch('You cartwheel toward Yaemon.', ['Punch', 266], ['Kick', 390], ['Throw', 401]));
def(90, to(413));
def(91, fate('The guard looks out over the moat.', 74, 108));
def(92, note('Olvar is berserk: subtract one from any damage you do to him.'), atk('punch', 'olvar', 'Olvar the Barbarian', 6, 18, {label:'The Cobra Strike', dmg:'1D-1', win:47,
  then:[fa('Olvar the Barbarian', 8, '1D+2', {id:'olvar'}), ch('Your next attack.', ['Kick', 23], ['Throw', 39], ['Punch again', 92])]}));
def(93, to(260));
def(94, to(65));
def(95, to(191));
def(96, ch('The priests heft their maces.', ['The Teeth of the Tiger throw', 63], ['The Cobra Strike jab', 82], ['The Forked Lightning kick', 71]));
def(97, ch('The pirate Captain swings his morning star.', ['The Leaping Tiger', 67], ['The Cobra Strike', 77], ['The Teeth of the Tiger', 87]));
def(98, end('dead', 'The Shaggoth drags you down into the swamp.'));
def(99, ch('Your act is finished.', ['A Poison Needle at Yaemon', 88, NEED], ['Let the guards escort you out', 418]));
def(100, end('fail', 'Fate accepts you and Kwon renounces you. Your quest is forgotten, and Kwon is imprisoned in Inferno.'));
def(101, hurtFoe('yaemon', 'Yaemon', 20), note('Yaemon\'s Endurance is 20.'), ch('Yaemon waits on the roof of the Great Keep.', ['Run to attack', 89], ['Close and use a Poison Needle', 69, NEED], ['Unleash a stream of three Shuriken', 51, 'shur>=3']));
def(102, drop('Amulet'), ch('The Deathmage begins another spell.', ['A Poison Needle', 90, NEED], ['Leap to the attack', 413], ['Hurl a Shuriken', 72, SHUR]));
def(103, ch('Hidden in the bullrushes.', ['Slide into the river and breathe through your bamboo tube', 4, 'has:Breathing Tube'], ['Roll a boulder into the river and crawl away', 123]));
def(104, to(112));
def(105, stat('shur', -1, 'left behind in the guard'), to(125));
def(106, hurtFoe('olvar', 'Olvar the Barbarian', 18, 4), fa('Olvar the Barbarian', 8, '1D+1', {id:'olvar'}),
  ch('Your attack.', ['The Cobra Strike', 92], ['The Winged Horse', 23], ['The Dragon\'s Tail', 39]));
def(107, ch('The pirate Captain swings his morning star.', ['The Leaping Tiger', 67], ['The Cobra Strike', 77], ['The Teeth of the Tiger', 87]));
def(108, end('dead', 'Honoric buries Sorcerak in your head.'));
const EFREET = 'Efreet', EFR_N = (a, b) => ch('Your next attack.', a, b);
def(109, ep(-4, 'the Efreet\'s flames'), fa(EFREET, 6, '2D+1', {id:'efreet', note:'Its fiery fist descends as you try to somersault aside.'}), ch('Your next attack.', ['The Iron Fist punch', 131], ['The Leaping Tiger kick', 119]));
def(110, unflag('noIF'), ch('The Grandmaster\'s two questions.', ['"I desire to serve Kwon above all else, and I fear only failure of a mission."', 139], ['"I desire to avenge the father who loved me, and I fear torture above all."', 151], ['"I desire to avenge the father who loved me, and I fear only failure of a mission."', 177], ['"I desire to serve Kwon above all else, and I fear torture above all."', 128]));
def(111, to(372));
def(112, to(99));
def(113, ch('Back on the floor of Fortune Pass.', ['Turn south, skirting the mountains, for Fiendil', 122], ['Forge on through Fortune Pass', 70]));
def(114, stat('fate', -2, 'Fate is displeased'), to(185));
def(115, end('fail', 'Chained to the oar for life. You have failed.'));
def(116, to(65));
def(117, drop('Flash Powder'), hurtFoe('olvar', 'Olvar the Barbarian', 18, 5), ch('Olvar charges in.', ['The Winged Horse kick', 302], ['The Cobra Strike', 377], ['The Dragon\'s Tail throw', 318], ['A Poison Needle', 8, NEED]));
def(118, ch('Yaemon turns to face you: counterattack.', ['Kick', 301], ['Punch', 266], ['Throw', 401]));
def(119, note('If you hit it, the flames sear you: lose 1 Endurance.'), atk('kick', 'efreet', EFREET, 5, 22, {label:'The Leaping Tiger kick', win:[ep(-1, 'the flames sear your foot'), to(197)],
  hit:[ep(-1, 'the flames sear your foot'), fa(EFREET, 7, '2D+1', {id:'efreet', note:'Its hammer blows.'}), ch('Your next attack.', ['The Iron Fist', 131], ['The Whirlpool throw', 109], ['Kick again', 119])],
  miss:[fa(EFREET, 7, '2D+1', {id:'efreet', note:'Its hammer blows.'}), ch('Your next attack.', ['The Iron Fist', 131], ['The Whirlpool throw', 109], ['Kick again', 119])]}));
def(120, ch('Two guards by a fire on the tower roof.', ['A Shuriken at one, then garotte the other', 11, [SHUR, 'has:Garotte']], ['Throw a small rock into the fire', 355], ['Throw flash powder into the fire', 415, 'has:Flash Powder']));
def(121, ch('The boat is full of cracks and holes.', ['Row it to the moat', 73], ['Abandon it and drag yourself to the desert dunes', 134]));
def(122, end('fail', 'The eternal darkness has come and Kwon is imprisoned in Inferno. You have failed.'));
def(123, ch('A cave overhung by rock.', ['Go straight on to Mortavalon', 283], ['Enter the cave', 275]));
def(124, ch('"Where did you sing?"', ['The Allmother hostel', 48], ['The Hydra\'s Heads', 22], ['In the Main Square', 62]));
def(125, iff(ARROW, [to(201)], [to(136)]));
def(126, fn('retTools'), ch('The door of the main cabin.', ['Pick the lock', 153, LOCK], ['Smash it open with an Iron Fist of Inner Force', 137]));
def(127, ch('Olvar is ready for you with his sword.', ['The Cobra Strike at his neck', 92], ['The Winged Horse kick', 23], ['The Dragon\'s Tail throw', 39], ['A Poison Needle', 106, NEED]));
def(128, to(191));
def(129, iff('has:Opal Ring', [drop('Opal Ring')]), ch('Bound by the priests.', ['Slip your bonds', 21, ESC], ['You cannot escape them', 37, '!' + ESC]));
def(130, iff('has:Amulet', [to(102)], [to(140)]));
def(131, note('If you hit it, the flames burn you: lose 1 Endurance.'), atk('punch', 'efreet', EFREET, 4, 22, {label:'The Iron Fist', win:[ep(-1, 'the flames burn your fist'), to(197)],
  hit:[ep(-1, 'the flames burn your fist'), fa(EFREET, 7, '2D+1', {id:'efreet', note:'Its flaming fist.'}), ch('Your next attack.', ['The Leaping Tiger kick', 119], ['The Whirlpool throw', 109], ['Punch again', 131])],
  miss:[fa(EFREET, 7, '2D+1', {id:'efreet', note:'Its flaming fist.'}), ch('Your next attack.', ['The Leaping Tiger kick', 119], ['The Whirlpool throw', 109], ['Punch again', 131])]}));
def(132, fate('The guard looks out over the moat.', 120, 108));
def(133, ch('A dangerous climb.', ['Go on: you are in the hands of Fate', 173], ['Abandon the chance to find Togawa', 113]));
def(134, ch('The Cobra Man waits to strike.', ['The Tiger\'s Paw chop', 42], ['The Winged Horse kick', 25], ['The Teeth of the Tiger throw', 13]));
def(135, ch('The priests begin a fell incantation.', ['Run to attack them', 44], ['Hide in the bullrushes, roll a boulder in and crawl away', 123], ['Dive into the river and breathe through your bamboo tube', 4, 'has:Breathing Tube']));
def(136, ep(-4, 'a crossbow bolt'), iff(ACRO, [to(144)], [to(285)]));
def(137, stat('ifc', -1, 'the Iron Fist breaks the door'), Object.assign(roll('A Shuriken at the Captain: his Defence is 5 (more than 5 hits)', 2, [6, 12, 164], [2, 5, 175]), {shur:1}));
def(138, to(166));
def(139, to(191));
def(140, end('dead', 'The Deathmage tears your heart from your chest.'));
def(141, drop('Sorcerak'), to(305));
const OLV = 'Olvar the Barbarian', OLVNEXT = ch('Your attack.', ['The Cobra Strike', 92], ['The Winged Horse kick', 23], ['The Dragon\'s Tail throw', 39], ['A Poison Needle', 106, NEED]);
def(142, ep(-8, 'the lightning bolt'), OLVNEXT);
def(143, end('dead', 'You fall from the rock-face onto a young pine. You have failed the quest.'));
def(144, to(254));
def(145, ch('A still night with a full white moon.', ['Choose this night to make your attempt', 79], ['Wait to see if the weather changes tomorrow night', 7]));
const SG = 'Snow Giant';
const SGNEXT = (self) => ch('Your next attack.', ['The Forked Lightning Strike kick', 184], ['Slide beneath its arms: the Dragon\'s Tail throw', 202], ['Punch again', self]);
def(146, ep(-6, 'the Snow Giant\'s talons'), atk('punch', 'sgiant', SG, 5, 22, {label:'The Iron Fist, upward from a crouch', win:111, then:[fa(SG, 6, '1D+3', {id:'sgiant', note:'Its talons rake at your face.'}), SGNEXT(160)]}));
def(147, drop('Essence of Firenewt'), to(120));
def(148, to(361));
def(149, ch('The Efreet reaches for you.', ['The Iron Fist punch', 131], ['The Whirlpool throw', 109], ['The Leaping Tiger kick', 119]));
def(150, ep(-11, 'Yaemon\'s Inner Force chop'), iff(ACRO, [to(181)], [roll('Yaemon\'s flurry: you must try to block. Your Defence is only 6 (less than 6 blocks)', 2, [2, 5, 118], [6, 12, 308])]));
def(151, to(191));
def(152, ep(-8, 'the lightning bolt'), flag('runeweaver'), note('Runeweaver fights beside you: whenever you punch, kick or throw Olvar, roll an attack for him too (Olvar\'s Defence against him is 8; his sword does 1 Die + 1).'), OLVNEXT);
def(153, to(26));
def(154, item('Sorcerak'), ch('Which turret now?', ['The Scarlet Mantis turret', 361], ['The Black Whirlpool turret', 141]));
def(155, note('You must decide now whether or not to use Inner Force.'), fn('ifDecide'), ch('He closes with you.', ['The Cobra Strike punch', 340], ['The Iron Fist punch', 330], ['The Tiger\'s Paw chop', 410]));
def(156, iff('has:Essence of Firenewt', [to(147)], [to(132)]));
def(157, ep(-10, 'the mace'), ch('You fold to the ground.', ['Feign Death', 376, FEIGN], ['Pick yourself up and stagger toward the river', 103]));
def(158, drop('Blood of Nil'), flag('usedNil'), to(305));
def(159, end('dead', 'Yaemon cracks your skull with his Inner Force.'));
def(160, atk('punch', 'sgiant', SG, 5, 22, {label:'Your fist at its groin', win:111, then:[fa(SG, 6, '1D+3', {id:'sgiant', note:'Its talons rake at your face.'}), SGNEXT(160)]}));
def(161, drop('Enchanted Shuriken'), stat('shur', -1, 'the Enchanted Shuriken is gone to the plane of fire'), ch('Which way over the Mountains of Vision?', ['West to the Storm Giant\'s Causeway', 81], ['Up the river Fortune into Fortune Pass', 70]));
def(162, ch('"Where did you last perform?"', ['"Ionalbion"', 104], ['"Mortavalon"', 354], ['"Druath Glennan"', 124]));
def(163, ch('Three priests dismount and chant.', ['Attack them', 96], ['Run', 103]));
def(164, to(26));
def(165, flag('runeweaver'), note('Runeweaver fights beside you: whenever you punch, kick or throw Olvar, roll an attack for him too (Olvar\'s Defence against him is 8; his sword does 1 Die + 1).'), OLVNEXT);
def(166, ch('The stormy night of your attempt.', ['Scale the castle wall', 392, CLIMB], ['The easy climb in through the derelict tower', 156], ['Raise the grille outside the moat and drop to the tunnel', 402]));
def(167, ch('You take Yaemon by surprise.', ['Punch', 266], ['Kick', 390], ['Throw', 401]));
def(168, fa('The monk', 6, '1D+2', {note:'His sudden kick.'}), ch('They will take you on one at a time.', ['The Tiger\'s Paw chop', 322], ['The Forked Lightning Strike kick', 335], ['The Teeth of the Tiger throw', 312]));
def(169, to(221));
def(170, stat('shur', -1, 'it melts in the Efreet'), hurtFoe('efreet', EFREET, 22, 2), to(149));
def(171, roll('Block the first mace: your Defence is 8 (less than 8 blocks)', 2, [2, 7, 163], [8, 12, 157]));
def(172, ch('A Shaggoth seizes the Dark Elf.', ['Go to the aid of the Dark Elf', 98], ['Make a grab for the boat', 121], ['Wade on past into the desert', 134]));
def(173, fate('The dangerous climb.', 83, 143));
def(174, ch('The Captain of the Guard warms himself at the brazier.', ['Wait until he is by the battlements and throw him over', 331], ['A Shuriken at his head', 269, SHUR], ['Creep up behind him with your Garotte', 247, 'has:Garotte'], ['A Poison Needle', 230, NEED]));
def(175, end('dead', 'The first mate\'s throwing knife lodges in your heart.'));
def(176, ch('The Captain and two friends attack with their swords.', ['The Winged Horse kick', 256], ['The Iron Fist punch', 248], ['The Whirlpool throw', 237]));
def(177, flag('litany'), note('Remember this section (177): the Litany of the Ninja Grandmaster.'), item('Opal Ring'), to(191));
def(178, ch('Which turret will you climb?', ['The Sword of Doom turret', 320], ['The Scarlet Mantis turret', 148], ['The Black Whirlpool turret', 130]));
def(179, ch('Quench-heart Keep.', ['Wait for dark before trying to enter', 145], ['Pass yourself off as a minstrel to reconnoiter', 162]));
def(180, end('fail', 'The Efreet carries you to the City of Brass. Your quest ends here.'));
def(181, ch('You leap to the attack.', ['Punch', 266], ['Kick', 390], ['Throw him', 401]));
def(182, to(135));
def(183, ch('The priest will not help.', ['Tell him of your quest and ask again', 297], ['Leave through the Obsidian Gate into Doomover', 6]));
def(184, fate('Your footing on the ice as you kick.', [atk('kick', 'sgiant', SG, 6, 22, {label:'The Forked Lightning Strike', win:111,
  then:[fa(SG, 5, '1D+3', {id:'sgiant', note:'Its taloned claw.'}), ch('Your next attack.', ['Slide beneath its arms: the Dragon\'s Tail throw', 202], ['The Iron Fist punch', 160], ['Kick again', 184])]})], 146));
def(185, ch('Two Reverencers of Vile torment a puppet-maker.', ['Step in and try to save him', 168], ['Ignore it and leave him to his fate', 299]));
def(186, ch('A drunken soldier tells you to leave.', ['Stay in your seat', 176], ['Take a room upstairs for the night', 225]));
def(187, drop('Flash Powder'), hurtFoe('olvar', OLV, 18, 5), roll('Dodge the lightning bolt: your Defence is 6 (more than 6 and it hits you)', 2, [2, 6, 127], [7, 12, 142]));
def(188, to(399));
def(189, ch('Which turret will you climb?', ['The Sword of Doom turret', 320], ['The Scarlet Mantis turret', 148], ['The Black Whirlpool turret', 130]));
def(190, to(179));
def(191, unflag('noIF'), ep(99, 'sleep restores what you lost to Gorobei'), item('Map of the Manmarch'), to(232));
def(192, to(172));
def(193, to(83));
def(194, iff(POIS, [to(214)], [to(206)]));
def(195, {t:'roll', q:'The Tiger\'s Paw: his Defence is 5 (more than 5 hits)', n:2, stat:'pm', tbl:[[6, 99, A(387)], [-9, 5, A(407)]]});
def(196, ch('"Which god do you worship?"', ['Kwon', 183], ['The Allmother', 46], ['Béatan', 56], ['Hasten after the old Seer instead', 36]));
def(197, ch('Which way over the Mountains of Vision?', ['West to the Storm Giant\'s Causeway', 81], ['Up the river Fortune into Fortune Pass', 70]));
def(198, end('dead', 'A crossbow trap pierces your windpipe.'));
def(199, end('dead', 'Manse\'s spell holds you, and Honoric takes your head.'));
def(200, ch('Become a Tool of Fate?', ['Embrace the worship of Fate', 100], ['Politely decline', 76]));
def(201, to(65));
def(202, atk('throw', 'sgiant', SG, 6, 22, {label:'The Dragon\'s Tail throw',
  hit:[bonus(3, 'it struggles up from the ice'), ch('It is thrown.', ['The Forked Lightning Strike kick', 184], ['The Iron Fist punch', 160])],
  miss:[fa(SG, 7, '1D+3', {id:'sgiant', noBlock:true, note:'It stamps at your head: no time to block.'}), ch('Your next attack.', ['The Forked Lightning Strike kick', 184], ['The Iron Fist punch', 160])]}));
def(203, ch('Which way over the Mountains of Vision?', ['West to the Storm Giant\'s Causeway', 81], ['Up the river Fortune into Fortune Pass', 70]));
def(204, gold(-999, 'Olvar takes your money pouch'), roll('Dodge the lightning bolt: your Defence is 5 (more than 5 and it hits you)', 2, [2, 5, 406], [6, 12, 85]));
def(205, end('dead', 'The fire consumes you.'));
def(206, fn('keepGold', {n:5}), iff('has:Opal Ring', [drop('Opal Ring')]), to(65));
def(207, iff(ARROW, [to(188)], [to(198)]));
def(208, ch('In the Sanctuary.', ['Follow the priests into the temple of Béatan the Free', 196], ['Leave the Sanctuary by the Obsidian Gate', 6], ['Follow the old man who claimed to be a Seer', 36]));
def(209, end('dead', 'Manse\'s spell holds you, and Honoric takes your head.'));
def(210, iff(CLIMB, [to(193)], [to(133)]));
def(211, end('dead', 'The lions tear you apart.'));
def(212, ep(2, 'berries, nuts and sleep'), ch('A Cobra Man has seized a young boy.', ['Leave the boy to his fate', 357], ['Run and kick the Cobra Man', 315]));
def(213, ch('An Efreet sent by the Deathmage.', ['Leap to attack it', 149], ['A Poison Needle', 180, NEED], ['The Enchanted Shuriken', 161, 'has:Enchanted Shuriken'], ['A normal Shuriken', 170, 'plainShur']));
def(214, gold(-2, 'a room in the tavern'), ep(1, 'a night\'s sleep'), to(65));
def(215, to(399));
def(216, gold(-999, 'Olvar takes your money pouch'), roll('Leap above the lightning bolt: your Defence is 6 (more than 6 and it hits you)', 2, [2, 6, 406], [7, 12, 85]));
def(217, to(397));
def(218, stat('shur', -1, 'it lands outside the castle walls'), ch('The Captain has not noticed.', ['Wait until he is at the edge and throw him over', 331], ['A Poison Needle', 230, NEED], ['Steal up behind and garotte him', 247, 'has:Garotte'],
  ['Wait until he comes closer and throw another Shuriken', [{t:'roll', q:'Another Shuriken: an Attack Roll (7 to 12 succeeds)', n:2, shur:1, tbl:[[7, 99, A(189)], [-9, 6, A(199)]]}], SHUR]));
def(219, ch('Your room is on fire.', ['Leap through the wall of flame', 205], ['Tear up the loose floorboards', 190]));
def(220, to(172));
def(221, fn('restoreIF', {n:3}), ep(4, 'a night in the monastery'), ch('Leave through the northern arch.', ['Across the wastelands toward Fiendil', 260], ['Due north to the Storm Giant\'s Causeway', 81], ['North east to Fortune Pass and the mystic Togawa', 210]));
def(222, to(289));
def(223, ep(2, 'berries, nuts and sleep'), ch('The caravan guards charge you with their maces.', ['Dodge aside and leap up behind one', 195, ACRO], ['Block the first blow and topple him from the saddle', 171], ['Duck to the ground', 182]));
def(224, to(270));
def(225, gold(-2, 'a room upstairs'), ep(1, 'what little sleep you get'), to(254));
def(226, roll('Dodge the lightning bolt: your Defence is 6 (more than 6 and it hits you)', 2, [2, 6, 406], [7, 12, 85]));
def(227, ch('A dark cave overhung with rock.', ['Overtake the ox-cart and go straight to Mortavalon', 283], ['Enter the cave', 275]));
const YAE = 'Yaemon';
def(228, hurtFoe('yaemon', YAE, 20, 2), iff('foe:yaemon<=0', [to(420)], [ch('You still have the initiative.', ['The Dragon\'s Tail throw again', 245], ['The Whirlpool throw', 367], ['Punch', 266], ['Kick', 390])]));
def(229, drop('Blood of Nil'), flag('usedNil'), ch('Honoric is dead.', ['Go down and take the smoking sword, Sorcerak', 154], ['Leave it: the Black Whirlpool turret', 130], ['Leave it: the Scarlet Mantis turret', 217]));
def(230, ch('Which turret will you climb?', ['The Sword of Doom turret', 320], ['The Scarlet Mantis turret', 148], ['The Black Whirlpool turret', 130]));
def(231, iff(ACRO, [to(192)], [to(211)]));
def(232, ch('The Reavers board, led by an Ogre.', ['Leap into the rigging and hurl a Shuriken at the Ogre', 257, SHUR], ['Attack the Ogre as it comes aboard', 280]));
def(233, ep(3, 'a night in the hut'), ch('Down from Fortune Pass.', ['North east to the Sea of the Star and Druath Glennan', 219], ['Due north toward the City of Far Snows', 313], ['East through the Trollfens to Ionalbion and a ship', 59]));
def(234, ch('The sign of the Volunteer.', ['Take the old hermit\'s advice and go in', 200], ['Go on down Dreamer\'s Saunter', 185]));
def(235, ep(2, 'a restful night'), ch('Through the wilderness.', ['Go on and pass north of Mortavalon', 341], ['Rejoin the road near Mortavalon', 212]));
const M2 = 'Second Reverencer of Vile';
const M2HIT = [bonus(1, 'he is down'), ch('He is on the ground.', ['Kick', 264], ['Punch', 244])], M2MISS = [fa(M2, 7, '1D', {id:'monk2', note:'He lands and double-punches you.'}), ch('Your next attack.', ['Kick', 264], ['Punch', 244])];
def(236, iff('cnt:monk2<1', [note('Your first throw at him: his Defence is only 5.'), atk('throw', 'monk2', M2, 5, 12, {label:'The Dragon\'s Tail throw', hit:M2HIT, miss:M2MISS})],
  [atk('throw', 'monk2', M2, 6, 12, {label:'The Dragon\'s Tail throw', hit:M2HIT, miss:M2MISS})]));
const SOLD = ['ycapt', 'sold1', 'sold2'];
const SOLDIERS = d => [{id:'ycapt', n:'Young Captain', def:d[0], end:12}, {id:'sold1', n:'First Soldier', def:d[1], end:9}, {id:'sold2', n:'Second Soldier', def:d[2], end:10}];
const SOLDATK = (dm) => fa(null, {3:7, 2:8, 1:9}, '1D+1', {ids:SOLD, dmgs:dm, blockOne:true, note:'Each of them attacks you (your Defence is 7 against three, 8 against two, 9 against one); you may block only one.'});
def(237, atk('throw', null, null, null, null, {foes:SOLDIERS([5, 5, 5]), label:'The Whirlpool throw: choose your attacker', hit:296,
  miss:[SOLDATK(), ch('Your next attack.', ['The Winged Horse kick', 256], ['The Iron Fist punch', 248])]}));
const TORT = 'Torturer';
def(238, atk('punch', 'tort', TORT, 6, 15, {label:'The Tiger\'s Paw chop', win:224, then:[fa(TORT, 7, '1D', {id:'tort', note:'He feints with the axe and tries a roundhouse punch.'}), ch('Your next attack.', ['The Leaping Tiger kick', 249], ['The Teeth of the Tiger throw', 259], ['Punch again', 238])]}));
def(239, roll('Leap above the lightning bolt: your Defence is 5 (more than 5 and it hits you)', 2, [2, 5, 165], [6, 12, 152]));
/* Yaemon's fight is told blow by blow: you decide on Inner Force before the move (sections 68 and 155 say so), and a move that lands takes a set amount from him */
const yhit = (n, more) => [iff('f:ifNow', [hurtFoe('yaemon', YAE, 20, 2 * n), note(`Inner Force doubles it: ${2 * n}.`)], [hurtFoe('yaemon', YAE, 20, n)]), unflag('ifNow'), iff('foe:yaemon<=0', [to(420)], A(more))];
def(240, yhit(8, [ch('Yaemon comes to a halt; attack again.', ['Kwon\'s Flail again', 54], ['The Forked Lightning Strike kick', 306], ['The Winged Horse kick', 84], ['A punch', 266], ['A throw', 401])]));
const RW = 'Runeweaver';
def(241, atk('throw', 'runew', RW, 5, 10, {label:'The Whirlpool throw', hit:[bonus(2, 'he struggles to his feet'), ch('He is thrown.', ['Punch', 263], ['Kick', 250])],
  miss:[fa(RW, 7, '1D+2', {id:'runew', note:'A tremendous swipe at your head.'}), ch('Your next attack.', ['Punch', 263], ['Kick', 250])]}));
def(242, to(221));
def(243, ch('The lions rush toward you.', ['Meet them on the grass', 231], ['Retreat onto the ice lake', 220]));
def(244, atk('punch', 'monk2', M2, 6, 12, {label:'The Cobra Strike punch', win:258,
  then:[fa(M2, 7, '1D', {id:'monk2', throwOnly:true, note:'He tries the Mantis Whirlpool throw.', hit:[fa(M2, 6, '1D', {id:'monk2', noBlock:true, note:'Thrown, you roll to your feet as he kicks: no time to block.'})]}),
    ch('Your next attack.', ['The Winged Horse', 264], ['The Dragon\'s Tail throw', 236, 'rul:rE244=a'], ['The Dragon\'s Tail throw (as printed: 326)', 326, 'rul:rE244=b'], ['The Cobra Strike again', 244])]}));
def(245, ep(-10, 'Yaemon\'s Inner Force stamp'), ch('You have the initiative.', ['Punch', 266], ['Kick', 390], ['The Whirlpool throw', 367]));
def(246, ep(-4, 'you rip the cobra from your neck'), ch('Which turret next?', ['The Sword of Doom turret', 339, '!seen:339'], ['The Scarlet Mantis turret', 370]));
def(247, roll('The Garotte: an Attack Roll (6 to 12 succeeds)', 2, [6, 12, 178], [2, 5, 209]));
def(248, atk('punch', null, null, null, null, {foes:SOLDIERS([4, 4, 4]), label:'Your fist: choose your attacker', win:268, then:[SOLDATK({ycapt:'1D+3'}), ch('Your next attack.', ['The Whirlpool throw', 237], ['The Winged Horse kick', 256], ['Punch again', 248])]}));
def(249, atk('kick', 'tort', TORT, 5, 15, {label:'The Leaping Tiger kick', win:224, then:[fa(TORT, 7, '1D+1', {id:'tort', note:'His axe tries to split your skull.'}), ch('Your next attack.', ['The Tiger\'s Paw chop', 238], ['The Teeth of the Tiger throw', 259], ['The Leaping Tiger kick again', 249])]}));
def(250, atk('kick', 'runew', RW, 6, 10, {label:'The Forked Lightning Strike', win:233, then:[fa(RW, 7, '1D+1', {id:'runew', note:'His chopping blow.'}), ch('Your next attack.', ['Punch', 263], ['Throw', 241], ['Kick again', 250])]}));
def(251, ch('Olvar the Chaos Bringer demands your gold.', ['Spring to the attack', 239], ['Hand him your money pouch', 216], ['Throw flash powder into the fire', 187, 'has:Flash Powder']));
def(252, ch('The Snow Giant bears down on you.', ['Slide across the ice: the Dragon\'s Tail throw', 202], ['Dart forward: the Iron Fist punch', 160], ['The Forked Lightning Strike kick', 184]));
def(253, ch('The Hobgoblin whirls round in his tower.', ['The Leaping Tiger kick', 281], ['The Whirlpool throw', 267], ['The Tiger\'s Paw chop', 293]));
def(254, ch('The Plain of Feet and the wilderness beyond.', ['Go on along the road to Mortavalon', 223], ['Strike north of the road into the wilderness', 235]));
def(255, ch('Leave Mortavalon by the northern arch.', ['North east across the wastelands to Fiendil', 260], ['Due north to the Storm Giant\'s Causeway', 81]));
def(256, atk('kick', null, null, null, null, {foes:SOLDIERS([5, 4, 4]), label:'Your heel: choose your attacker', win:268, then:[SOLDATK({ycapt:'1D+3'}), ch('Your next attack.', ['The Whirlpool throw', 237], ['The Iron Fist punch', 248], ['Kick again', 256])]}));
def(257, flag('ogreShur'), {t:'roll', q:'Your Shuriken lodges in the Ogre\'s chest: roll one die for its damage', n:1, hurt:{id:'ogre', n:'Ogre', end:16}, tbl:[]}, iff(ARROW, [to(380)], [to(396)]));
def(258, ch('He kneels before you, submitting.', ['Spare him', 409], ['Finish him with a kick to the head', 222]));
def(259, atk('throw', 'tort', TORT, 6, 15, {label:'The Teeth of the Tiger throw', hit:[bonus(2, 'he is down'), ch('He is down.', ['The Leaping Tiger kick', 249], ['The Tiger\'s Paw chop', 238])],
  miss:[ep(-2, 'hurled against the wall'), fa(TORT, 7, '1D+1', {id:'tort', note:'His swinging axe as you roll aside.'}), ch('You spring to your feet.', ['Kick', 249], ['Punch', 238])]}));
def(260, ep(6, 'four days across the waste lands'), ch('An old man at the gate knows who you are.', ['Implore him to say nothing about you', 234], ['Kill him with a chop to the head', 114]));
def(261, ch('The platform slides down into the arena.', ['Move to the plain and the lions', 243], ['Step onto the ice lake', 252]));
def(262, ch('Olvar the Chaos Bringer demands your money.', ['Spring to the attack', 226], ['Hand him your money pouch', 204], ['Throw flash powder into the fire', 117, 'has:Flash Powder']));
def(263, atk('punch', 'runew', RW, 5, 10, {label:'The Tiger\'s Paw', win:233, then:[fa(RW, 6, '1D+1', {id:'runew', note:'He sweeps his sword at your legs.'}), ch('Your next attack.', ['Kick', 250], ['Throw', 241], ['Punch again', 263])]}));
def(264, atk('kick', 'monk2', M2, 7, 12, {label:'The Winged Horse kick', win:258, then:[fa(M2, 8, '1D', {id:'monk2', note:'He answers you kick for kick.'}), ch('Your next attack.', ['The Cobra Strike punch', 244], ['The Dragon\'s Tail throw', 236], ['Kick again', 264])]}));
def(265, ch('Honoric sleeps below, his mouth open.', ['Pour the Blood of Nil down a waxed string into his mouth', 229, 'has:Blood of Nil'], ['Go back down, oil the hinges and go in by the door', 274]));
def(266, note('You must decide now whether to use Inner Force.'), fn('ifDecide'), ch('Which punch?', ['The Cobra Strike', 340], ['The Iron Fist', 330], ['The Tiger\'s Paw', 410]));
const HOB = 'Hobgoblin';
def(267, atk('throw', 'hob', HOB, 6, 18, {label:'The Whirlpool throw', hit:[bonus(2, 'he is rising'), ch('He rolls and comes to his feet.', ['Punch', 293], ['Kick', 281])],
  miss:[ep(-2, 'his elbow in your ribs'), fa(HOB, 7, '1D+3', {id:'hob', note:'He tries to spit you on his trident.'}), ch('Your next attack.', ['Punch', 293], ['Kick', 281])]}));
def(268, to(254));
def(269, Object.assign(roll('A Shuriken at the Captain\'s head: an Attack Roll', 2, [9, 99, 189], [6, 8, 199], [-9, 5, 218]), {shur:1}));
def(270, iff(LOCK, [to(215)], [to(207)]));
def(271, ep(-3, 'an Aroc\'s talon'), to(251));
def(272, item('Essence of Firenewt'), ch('"Do you come from the Island of Tranquil Dreams?"', ['Admit that you do', 242], ['Say you have never heard of it', 255]));
def(273, ch('The monastery of Vile.', ['Reconnoiter it for the safest way in', 323], ['Spend the day in a hostel practicing the Way of the Tiger', 303]));
def(274, end('dead', 'Honoric and Yaemon kill you in his chamber.'));
def(275, to(261));
def(276, ch('He hefts his sword, poised to thrust or parry.', ['The Forked Lightning Strike', 250], ['The Whirlpool throw', 241], ['The Tiger\'s Paw chop', 263]));
def(277, ch('At the Great Keep.', ['Climb on outside the Keep to the roof', 174], ['Force entry at one of the lower windows', 2]));
def(278, hurtFoe('yaemon', YAE, 20, 2), iff('foe:yaemon<=0', [to(420)], [ep(-8, 'Yaemon\'s triple kick'), ch('You may launch an attack.', ['The Winged Horse kick', 84], ['The Forked Lightning Strike kick', 306], ['Kwon\'s Flail', 240, 'f:kwonsFlail'], ['A punch', 266], ['A throw', 401])]));
def(279, ch('The second monk bows and prepares to attack.', ['The Dragon\'s Tail throw', 236], ['The Cobra Strike jab', 244], ['The Winged Horse kick', 264]));
def(280, ch('The Ogre raises its hammer.', ['The Winged Horse kick', 332], ['The Iron Fist punch', 310], ['Slide across the deck: the Dragon\'s Tail throw', 345]));
def(281, atk('kick', 'hob', HOB, 6, 18, {label:'The Leaping Tiger kick', win:272, then:[fa(HOB, 8, '1D+3', {id:'hob', note:'He jabs the trident at your stomach.'}), ch('Your next attack.', ['The Tiger\'s Paw', 293], ['The Whirlpool throw', 267], ['The Leaping Tiger again', 281])]}));
def(282, to(270));
def(283, ch('Mortavalon: tomorrow there is combat in the arena.', ['Follow a peasant to the Master of the Arena', 290], ['Walk on through the city', 169]));
def(284, to(262));
def(285, end('dead', 'A guard\'s sword in your back. Your adventure ends here.'));
const MK = ['mk1', 'mk2'];
const MONKS = d => [{id:'mk1', n:'First Monk', def:d, end:14}, {id:'mk2', n:'Second Monk', def:d, end:13}];
const MKATK = fa(null, {2:5, 1:7}, '1D+1', {ids:MK, blockOne:true, note:'You land at a disadvantage: your Defence is 5 against two (block only one), 7 against one.'});
const T286 = d => atk('throw', null, null, null, null, {foes:MONKS(d), label:'The Teeth of the Tiger throw: choose your monk',
  hit:[bonus(1, 'he is thrown'), ch('He is thrown.', ['Punch', 353], ['Kick', 374])], miss:[MKATK, ch('Your next attack.', ['The Winged Horse kick', 374], ['The Tiger\'s Paw chop', 353])]});
def(286, iff('n:t286<1', [note('The first time you try this move they are taken by surprise: Defence 5.'), {t:'count', k:'t286'}, T286(5)], [T286(6)]));
def(287, end('dead', 'You fall from the Hall of Webs and break your neck. You have failed.'));
def(288, to(276));
def(289, iff('has:Opal Ring', [to(203)], [to(213)]));
def(290, to(275));
def(291, ep(-2, 'the red-hot iron'), ch('The Torturer grins and draws his axe.', ['The Leaping Tiger kick', 249], ['The Tiger\'s Paw chop', 238], ['The Teeth of the Tiger throw', 259]));
def(292, to(276));
def(293, atk('punch', 'hob', HOB, 5, 18, {label:'The Tiger\'s Paw', win:272, then:[fa(HOB, 8, '1D+1', {id:'hob', note:'Leap over the flailing butt of his trident.'}), ch('Your next attack.', ['The Leaping Tiger kick', 281], ['The Whirlpool throw', 267], ['The Tiger\'s Paw again', 293])]}));
def(294, gold(-2, 'the fare on the Porpoise'), to(337));
def(295, end('dead', 'The Two-headed Giant tramples you. You have failed your mission.'));
def(296, gold(-1, 'a night in a hostel'), to(254));
def(297, item('Potion of Healing'), note('The Potion of Healing: use it once, at any time when you are not in combat, to restore up to 10 Endurance.'), ch('Leave the temple.', ['Leave by the harbor gate for Mortavalon', 65], ['Go through the Obsidian Gate into Doomover', 6]));
def(298, to(254));
def(299, to(289));
def(300, gold(-2, 'left for the old woman'), to(179));
def(301, ep(-8, 'Yaemon breaks your arm'), flag('brokenArm'), note('Your arm is broken: you may not punch again, nor use Acrobatics.'), roll('Yaemon\'s flying Winged Horse kick: you must try to block it. Your Defence is 7 (less than 7 blocks)', 2, [2, 6, 411], [7, 12, 24]));
def(302, note('Olvar is berserk: subtract one from any damage you do to him.'), atk('kick', 'olvar', OLV, 7, 18, {label:'The Winged Horse kick', dmg:'1D+1', win:344,
  then:[fa(OLV, 8, '1D+1', {id:'olvar'}), ch('Your next attack.', ['Punch', 377], ['Throw', 318], ['Kick again', 302])]}));
def(303, end('dead', 'Trapped in the monastery\'s web. Your adventure ends here.'));
def(304, fn('setFate', {n:1}), item('Healing Herbs'), note('Togawa\'s herbs: use them at any time when you are not being attacked to restore up to 8 Endurance, once only.'), to(70));
def(305, to(101));
def(306, yhit(6, [ch('He is recovering; follow up your attack.', ['The Forked Lightning Strike again', 150], ['The Leaping Tiger kick', 278], ['The Winged Horse kick', 84], ['Kwon\'s Flail', 240, 'f:kwonsFlail'], ['A punch', 266], ['A throw', 401])]));
def(307, ch('The loud young soldier challenges you to a drinking bout.', ['Accept', 194], ['Decline', 186]));
def(308, ep(-10, 'Yaemon\'s flurry'), ch('You circle him and charge in.', ['Punch', 266], ['Kick', 390], ['Throw', 401]));
def(309, ch('The Torturer at work.', ['Hurl a Shuriken and duck back under', 282, 'shur>=2'], ['Leap out and attack him', 291]));
def(310, atk('punch', 'ogre', 'Ogre', 4, 16, {label:'The Iron Fist', win:360, then:[fa('Ogre', 8, '2D', {id:'ogre', note:'His spiked hammer.'}), ch('Your next attack.', ['The Winged Horse kick', 332], ['The Dragon\'s Tail throw', 345], ['The Iron Fist again', 310])]}));
def(311, end('dead', 'The Hobgoblin feeds you to the Floating Mouths.'));
const M1 = 'First Reverencer of Vile';
def(312, atk('throw', 'monk1', M1, 6, 15, {label:'The Teeth of the Tiger throw', hit:[bonus(1, 'he is down'), ch('He tries to roll to his feet.', ['The Tiger\'s Paw chop', 322], ['The Forked Lightning Strike kick', 335])],
  miss:[fa(M1, 6, '1D+1', {id:'monk1', note:'He kicks at your back as you land.'}), ch('Your next attack.', ['The Tiger\'s Paw chop', 322], ['The Forked Lightning Strike kick', 335])]}));
def(313, end('fail', 'The eternal darkness has come and Kwon is imprisoned in Inferno. You have failed.'));
def(314, ch('A monk comes down the street and senses danger.', ['A Poison Needle', 329, NEED], ['Otherwise', 334]));
def(315, {t:'roll', q:'The Leaping Tiger kick at the Cobra Man: his Defence is 6 (more than 6 hits)', n:2, stat:'km', tbl:[[7, 99, A(227)], [-9, 6, A(iff(POIS, [note('His venom cannot harm you.'), to(227)], [end('dead', 'The Cobra Man\'s venom kills you.')]))]]});
const TWO = 'Two-headed Giant';
def(316, atk('kick', 'giant2', TWO, 4, 25, {label:'The Leaping Tiger kick', win:336, then:[fa(TWO, 8, '2D+1', {id:'giant2', noBlock:true, note:'Its tree-trunk club: too heavy to block, but you can dodge.'}), ch('Your next attack.', ['The Iron Fist punch', 325], ['The Whirlpool throw', 295], ['Kick again', 316])]}));
def(317, end('dead', 'Honoric and Yaemon kill you in his chamber.'));
def(318, atk('throw', 'olvar', OLV, 4, 18, {label:'The Dragon\'s Tail throw', hit:[bonus(2, 'he tries to rise'), ch('Olvar tries to rise.', ['Punch', 377], ['Kick', 302])],
  miss:[fa(OLV, 6, '1D+2', {id:'olvar', note:'He tries to cut you in half as you get up.'}), ch('Your next attack.', ['Kick', 302], ['Punch', 377])]}));
def(319, yhit(6, [ch('Ready to counterattack.', ['The Dragon\'s Tail throw again', 245], ['The Whirlpool throw', 367], ['A punch', 266], ['A kick', 390])]));
def(320, ch('A heavy oak door, and a crawl space above it.', ['Oil the hinges and open the door', 274], ['Examine the attic', 265]));
const ELDER = 'The Elder God';
def(321, fn('initFoe', {k:'elder'}), atk('punch', 'elder', ELDER, 5, 22, {label:'The Iron Fist', win:309, then:[fa(ELDER, 6, '2D+2', {id:'elder', note:'It tries to disembowel you with a flick of its head.'}), ch('Your next attack.', ['The Winged Horse kick', 333], ['The Dragon\'s Tail throw', 349], ['The Iron Fist again', 321])]}));
def(322, fn('initFoe', {k:'monk1'}), atk('punch', 'monk1', M1, 6, 16, {label:'The double Tiger\'s Paw chop', win:279, then:[fa(M1, 6, '1D', {id:'monk1', noBlock:true, note:'He counters so swiftly that you may not block: a Cobra Strike kick at your solar plexus.'}), ch('Your next attack.', ['The Teeth of the Tiger throw', 312], ['The Forked Lightning Strike kick', 335], ['Punch again', 322])]}));
def(323, ch('The Hall of Webs has only one trap: the witch\'s webs.', ['Climb in', 414, CLIMB], ['Go another way', 314]));
def(324, to(289));
const GIANT2NEXT = (a, self) => ch('Your next attack.', a, ['The Whirlpool throw', 295], self);
def(325, atk('punch', 'giant2', TWO, 3, 25, {label:'The Iron Fist punch', win:336, then:[fa(TWO, 8, '2D+1', {id:'giant2', noBlock:true, note:'Its colossal club: too heavy to block, but you can dodge.'}), ch('Your next attack.', ['The Leaping Tiger kick', 316], ['The Whirlpool throw', 295], ['Punch again', 325])]}));
def(326, {t:'roll', q:'Your punch at the magician through his field of force: his Defence is 6 (more than 6 hits)', n:2, stat:'pm', tbl:[[7, 99, A(253)], [-9, 6, A(311)]]});
def(327, end('dead', 'The Shaggoth drags you down into the swamp.'));
def(328, ch('Honoric sleeps below, his mouth open.', ['Pour the Blood of Nil down a waxed string into his mouth', 158, 'has:Blood of Nil'], ['Go back down, oil the hinges and go in by the door', 274]));
def(329, to(368));
def(330, ep(-4, 'Yaemon\'s fist in your midriff'), ch('You can attack again.', ['The Cobra Strike punch', 340], ['The Tiger\'s Paw chop', 410], ['A throw', 401], ['A kick', 390]));
def(331, end('dead', 'Manse\'s spell holds you, and Honoric takes your head.'));
def(332, atk('kick', 'ogre', 'Ogre', 5, 16, {label:'The Winged Horse kick', win:360, then:[fa('Ogre', 7, '2D', {id:'ogre', note:'It tries to bludgeon your head with its hammer.'}), ch('Your next attack.', ['The Iron Fist punch', 310], ['The Dragon\'s Tail throw', 345], ['Kick again', 332])]}));
def(333, fn('initFoe', {k:'elder'}), atk('kick', 'elder', ELDER, 5, 26, {label:'The Winged Horse kick', win:309, then:[fa(ELDER, 7, '2D+2', {id:'elder', note:'It tries to impale you on its great horn.'}), ch('Your next attack.', ['The Iron Fist', 321], ['The Dragon\'s Tail throw', 349], ['Kick again', 333])]}));
def(334, ch('"Who are you?"', ['Walk up to him and attack', 359], ['Use a Shuriken', 347, SHUR]));
def(335, fn('initFoe', {k:'monk1'}), atk('kick', 'monk1', M1, 6, 16, {label:'The Forked Lightning Strike kick', win:279, then:[fa(M1, 7, '1D+1', {id:'monk1', note:'He feints a punch and drives his heel at your neck.'}), ch('Your next attack.', ['The Teeth of the Tiger throw', 312], ['The Tiger\'s Paw chop', 322], ['Kick again', 335])]}));
def(336, item('Gauntlet of Striking'), note('The Gauntlet of Striking: +1 to your Punch Modifier when you use the Iron Fist, the Tiger\'s Paw or the Cobra Strike.'), to(93));
def(337, to(300));
def(338, ch('The Hobgoblin whirls round in his tower.', ['The Leaping Tiger kick', 281], ['The Whirlpool throw', 267], ['The Tiger\'s Paw chop', 293]));
def(339, ch('A heavy oak door, and a crawl space above it.', ['Oil the hinges and open the door', 317], ['Examine the attic', 328]));
def(340, yhit(4, [ch('You may attack again.', ['The Cobra Strike punch again', 301], ['The Iron Fist punch', 330], ['The Tiger\'s Paw chop', 410], ['A kick', 390], ['A throw', 401])]));
def(341, ep(99, 'the journey restores what you lost'), ch('A Two-headed Giant swings its club.', ['The Leaping Tiger kick', 316], ['The Iron Fist punch', 325], ['The Whirlpool throw', 295]));
def(342, ep(-4, 'his Iron Fist in your face'), iff(ACRO, [to(298)], [to(287)]));
def(343, stat('ifc', -1, 'the Inner Force leaves you'), ch('Through the fens by sunup.', ['To Ionalbion to take ship to Druath Glennan', 294], ['North toward the City of Far Snows', 313]));
def(344, to(366));
def(345, atk('throw', 'ogre', 'Ogre', 8, 16, {label:'The Dragon\'s Tail throw', hit:[bonus(2, 'it crashes to the deck'), ch('The Ogre is down.', ['A kick', 332], ['A punch', 310])],
  miss:[fa('Ogre', 7, '2D', {id:'ogre', noBlock:true, note:'Its falling hammer: no time to block.'}), ch('Your next attack.', ['The Iron Fist punch', 310], ['The Winged Horse kick', 332])]}));
def(346, to(399));
def(347, stat('shur', -1, 'it stays in the monk\'s arm'), to(254));
def(348, end('dead', 'Yaemon and Honoric together are too much for you. Evil will rule the world.'));
def(349, end('dead', 'The Elder God crushes and impales you.'));
def(350, ch('You have the chance to attack.', ['Punch', 266], ['Throw', 401], ['Kick', 390]));
def(351, ch('The magician begins to chant a spell.', ['A Poison Needle', 389, NEED], ['The Iron Fist punch', 326]));
def(352, fate('Did a Reaver spot you jumping onto their ship?', 107, 97));
def(353, atk('punch', null, null, null, null, {foes:MONKS(7), label:'The Tiger\'s Paw: choose your monk', win:324,
  then:[fa(null, {2:6, 1:8}, '1D+1', {ids:MK, note:'They attack you (your Defence is 6 against both, 8 against one).'}), ch('Your next attack.', ['The Winged Horse kick', 374], ['The Teeth of the Tiger throw', 286], ['Punch again', 353])]}));
def(354, ch('The guard goes to fetch papers.', ['Await his return', 31], ['Leave in case it is a trap', 15]));
def(355, ch('A small locked gate into the Keep.', ['Pick the lock', 346, LOCK], ['Leave the lock alone', 381]));
def(357, ch('A cave overhung by rock above you.', ['Go on along the road', 283], ['Investigate the cave', 275]));
def(358, end('dead', 'The Elder God tears you from the ceiling.'));
def(359, ch('A Flying Winged Horse kick at his throat.', ['Use Inner Force', [stat('ifc', -1, 'Inner Force'), to(395)], 'ifc>=1'], ['Without Inner Force', 403]));
def(360, iff('f:ogreShur', [stat('shur', -1, 'your Shuriken is lost with the Ogre'), unflag('ogreShur')]), ch('The Reavers are more than a match for the crew.', ['Fight your way through to Glaivas', 371], ['Jump to the Reavers\' ship to attack the pirate Captain', 352]));
def(361, ch('A red eye at the top of the turret.', ['Listen at the chamber door', 364], ['Cross to the Black Whirlpool turret', 130]));
def(362, end('dead', 'The swamp closes over you.'));
def(363, ep(-7, 'a shock from his hand'), ch('The Hobgoblin whirls round in his tower.', ['The Leaping Tiger kick', 281], ['The Whirlpool throw', 267], ['The Tiger\'s Paw chop', 293]));
def(364, end('dead', 'Yaemon and the guards pin you to the floor. You have failed your mission.'));
def(365, ep(-6, 'the exploding globe'), to(276));
def(366, ep(3, 'a night in the hut'), gold(5, 'from Olvar'), ch('Down from Fortune Pass.', ['North east to the Sea of the Star and Druath Glennan', 219], ['Due north toward the City of Far Snows', 313], ['East through the Trollfens to Ionalbion and a ship', 59]));
def(367, ep(-10, 'Yaemon\'s Inner Force kick'), iff(ACRO, [to(181)], [roll('Yaemon\'s flurry: you must try to block. Your Defence is 7 (less than 7 blocks)', 2, [2, 6, 118], [7, 12, 308])]));
def(368, stat('pm', 1, 'the Way of the Mantis scroll'), flag('mantisFLS'), note('The monks of Vile have no knowledge of the Forked Lightning Strike.'), to(65));
def(369, stat('ifc', -1, 'Inner Force breaks the lock'), to(399));
def(370, iff('f:usedNil', [to(305)], [to(348)]));
def(371, fn('takeTools'), to(19));
def(372, ch('The magician offers his hand.', ['Accept his hand: to throw him into the moat, or to join him', 363], ['Attack him some other way', 351]));
def(373, ch('The great hairless ape-thing lumbers toward you.', ['The Winged Horse kick', 333], ['The Iron Fist', 321], ['The Dragon\'s Tail throw', 349]));
def(374, atk('kick', null, null, null, null, {foes:[{id:'mk1', n:'First Monk', def:6, end:14}, {id:'mk2', n:'Second Monk', def:7, end:13}], label:'The Winged Horse: choose your monk', win:324,
  then:[fa(null, {2:6, 1:8}, '1D+1', {ids:MK, note:'Their flying kicks (your Defence is 6 against both, 8 against one).'}), ch('Your next attack.', ['The Teeth of the Tiger throw', 286], ['The Tiger\'s Paw chop', 353], ['The Winged Horse again', 374])]}));
def(375, stat('tm', 1, 'the Way of the Mantis scroll'), flag('mantisFLS'), note('The monks of Vile have no knowledge of the Forked Lightning Strike.'), to(65));
def(376, ch('A cave in the hillside above you.', ['Go on along the road to Mortavalon', 283], ['Enter the cave', 275]));
def(377, note('Olvar is berserk: subtract one from any damage you do to him.'), atk('punch', 'olvar', OLV, 6, 18, {label:'The Cobra Strike', dmg:'1D-1', win:344,
  then:[fa(OLV, 8, '1D+2', {id:'olvar'}), ch('Your next attack.', ['Kick', 302], ['Throw', 318], ['Punch again', 377])]}));
def(378, stat('shur', -3, 'your three Shuriken whir away into the night'), ch('Yaemon deflects your stars into the night.', ['A Poison Needle', 69, NEED], ['Run to the attack', 89]));
def(379, end('dead', 'Shrunk inside the green gem: a miniature madman on the Deathmage\'s hand.'));
def(380, ch('The Ogre raises its spiked hammer.', ['The Winged Horse kick', 332], ['The Iron Fist punch', 310], ['Slide across the deck: the Dragon\'s Tail throw', 345]));
def(381, ch('No way in through the gate.', ['Climb the Keep to its roof', 174, CLIMB], ['Climb the Keep and force entry at a lower window', 2, CLIMB], ['Force the lock open with Inner Force', 369, 'ifc>=1'], ['Climb back down the derelict tower to try the grille', 393]));
def(382, to(372));
def(383, ch('One of the Elder Gods, in the light of a single torch.', ['Crawl across the ceiling in the darkness', 358, CLIMB], ['Step forward to give battle', 373]));
def(384, to(368));
def(385, iff('ifc>=1', [to(343)], [to(327)]));
def(386, end('dead', 'Shrunk inside the green gem: a miniature madman on the Deathmage\'s hand.'));
def(387, ch('The riders chant a fell incantation.', ['Spur your horse on faster', 129], ['Vault off and run into the cave', 275]));
def(388, to(398));
def(389, {t:'roll', q:'A Poison Needle at the magician: his Defence is 4 (more than 4 hits)', n:2, tbl:[[5, 12, A(338)], [2, 4, A(311)]]});
def(390, note('You must decide now whether to use Inner Force.'), fn('ifDecide'), ch('Which kick?', ['The Winged Horse', 84], ['The Forked Lightning Strike', 306], ['The Leaping Tiger', 278], ['Kwon\'s Flail', 240, 'f:kwonsFlail']));
def(391, end('dead', 'The cobra\'s venom kills you.'));
def(392, iff('has:Essence of Firenewt', [to(52)], [to(91)]));
def(393, iff(POIS, [to(388)], [end('dead', 'The poison trap locks your muscles, and a guard runs you through. You have failed your mission.')]));
def(394, to(372));
def(395, {t:'roll', q:'The Winged Horse kick with Inner Force: his Defence is 6 (more than 6 hits)', n:2, stat:'km', tbl:[[7, 99, A(384)], [-9, 6, A(403)]]});
def(396, ep(-4, 'an arrow in your thigh'), stat('km', -1, 'the torn muscle'), ch('The Ogre raises its spiked hammer.', ['The Winged Horse kick', 332], ['The Iron Fist punch', 310], ['Slide across the deck: the Dragon\'s Tail throw', 345]));
def(397, ch('A red eye at the top of the turret.', ['Listen at the chamber door', 386], ['Cross to the Black Whirlpool turret', 130]));
def(398, ch('Something roars in the cavern ahead.', ['Go on along the tunnel toward it', 383], ['Leave the tunnel and scale the castle wall', 392, [CLIMB, '!seen:392']]));
def(399, ch('The Captain of the Guard warms himself at the brazier.', ['Wait until he is by the battlements and throw him over', 331], ['A Shuriken at his head', 269, SHUR], ['Creep up behind him with your Garotte', 247, 'has:Garotte'], ['A Poison Needle', 230, NEED]));
def(400, iff(POIS, [to(246)], [to(391)]));
def(401, note('You must decide now whether to use Inner Force.'), fn('ifDecide'), ch('He is too quick for the Teeth of the Tiger.', ['The Whirlpool throw', 367], ['The Dragon\'s Tail throw', 228]));
def(402, ch('Something roars in the cavern ahead.', ['Go on along the tunnel toward it', 383], ['Leave the tunnel and scale the castle wall', 392, CLIMB]));
def(403, to(254));
def(404, iff(CLIMB, [to(385)], [to(362)]));
def(405, ch('Two monks of Vile move in to attack.', ['The Tiger\'s Paw chop', 353], ['The Winged Horse kick', 374], ['The Teeth of the Tiger throw', 286]));
def(406, ch('You leap to the attack.', ['A Cobra Strike jab at his neck', 377], ['The Winged Horse kick', 302], ['The Dragon\'s Tail throw', 318], ['A Poison Needle', 8, NEED]));
def(407, ep(-8, 'the mace in your face'), ch('You are knocked from the horse.', ['Feign Death', 376, FEIGN], ['Pick yourself up and stagger toward the river', 103]));
def(408, ch('A tavern and a monastery of Vile.', ['Try the tavern for gossip', 307], ['Attempt to steal into the monastery', 273]));
def(409, to(289));
def(410, ep(-2, 'a snap-kick to your stomach'), iff(ACRO, [to(167)], [to(159)]));
def(411, ch('He runs at you again: no time to kick.', ['Throw him', 68], ['Punch him', 155]));
def(412, iff(POIS, [note('The venom has no effect on you.'), ep(-2, 'his fangs tear your skin'), ch('Your next attack.', ['The Winged Horse kick', 25], ['The Tiger\'s Paw chop', 42], ['The Teeth of the Tiger throw', 13])], [end('dead', 'The Cobra Man\'s venom kills you. Your adventure is over.')]));
def(413, iff(ACRO, [to(29)], [to(379)]));
def(414, ch('A man\'s hands on your grappling hook above you.', ['Scramble the last yard up the rope', 342], ['Dig your Claws into the flints and climb beside the window', 375]));
def(415, drop('Flash Powder'), to(398));
def(416, ep(-4, 'the cart wheel'), to(289));
def(417, iff('ifc>=1', [to(343)], [to(327)]));
def(418, ch('A still night with a full white moon.', ['Scale the derelict tower', 138], ['Raise the grille and drop to the tunnel', 402], ['Wait to see if the weather changes tomorrow night', 166]));
def(419, ch('A cave overhung with rock.', ['Go straight on to Mortavalon', 283], ['Enter the cave', 275]));
def(420, ep(99, 'Kwon heals your wounds'), fn('kwonGift'));
S.start = {s:[note('Read the opening of the book (Background, Combat and the Skills) in your copy, then begin at section 1.'), to(1)]};
const TOOLS = ['Ninja Costume', 'Iron Sleeves', 'Breathing Tube', 'Garotte', 'Flash Powder', 'Flint and Tinder', 'Spiderfish', 'Blood of Nil'];
const nk = s => String(s || '').toLowerCase();
const fnx = {
  /* the buccaneers take your Ninja tools (45, 371); you take them back from the locker (126) */
  takeTools(c, st, H){ const F = H.F(c), I = H.inv(c); F.stash = I.filter(x => TOOLS.some(t => nk(t) === nk(x))); c.inv = I.filter(x => !F.stash.includes(x)); H.say(c, `Your Ninja tools are taken: ${F.stash.join(', ') || 'none'}.`); },
  retTools(c, st, H){ const F = H.F(c); if(F.stash && F.stash.length){ c.inv = H.inv(c).concat(F.stash); H.say(c, `You take back your Ninja tools: ${F.stash.join(', ')}.`); } delete F.stash; },
  keepGold(c, st, H){ const b = Number(c.gold) || 0; if(b > st.n){ c.gold = st.n; H.say(c, `Your gold is stolen, all but the ${st.n} pieces you had hidden.`); } },
  restoreIF(c, st, H){ const b = Number(c.ifc) || 0, v = Math.min(Math.max(b, 5), b + st.n); if(v !== b){ c.ifc = v; H.say(c, `Inner Force ${b} → ${v}.`); } else H.say(c, 'Your Inner Force is already at its full 5.'); },
  setFate(c, st, H){ const b = Number(c.fate) || 0; c.fate = st.n; H.say(c, `Fate Modifier ${b} → ${st.n}.`); },
  /* Yaemon's fight: the book asks you to choose Inner Force before you pick the move */
  ifDecide(c, st, H){ delete H.F(c).ifNow; if((Number(c.ifc) || 0) < 1) return [note('You have no Inner Force left.')];
    return [{t:'choose', q:'Use Inner Force for this move? It is spent whether or not the move lands; if it lands, its damage is doubled.', o:[['Use Inner Force (1 point)', [stat('ifc', -1, 'Inner Force'), flag('ifNow')]], ['Not this time', []]]}]; },
  /* where the book prints two different Endurance scores for one foe */
  initFoe(c, st, H){ const R = {elder:[22, 'The Elder God', 'rElder'], monk1:[16, 'First Reverencer of Vile', 'rM1']}[st.k]; if(!R || H.foe(c, st.k)) return;
    if(((H.F(c).rul || {})[R[2]] || 'a') === 'b') H.foes(c)[st.k] = {n:R[1], end:R[0], end0:R[0]}; },
  kwonGift(c, st, H){ c.ifc = Math.max(Number(c.ifc) || 0, 5); H.say(c, `Kwon gives you Inner Force (${c.ifc}).`);
    return [{t:'pick', from:'skills', q:'Kwon grants you a skill of the Way of the Tiger that you have not yet mastered.', then:{'*':[flag('kwonRedeem'), note('Once, at a time of great danger, you may say "Kwon, redeem me".'), end('win', 'Yaemon is dead and you have succeeded in your mission. You are Avenger.')]}}]; }
};
/* moves in Yaemon's fight that do not land: Inner Force chosen for them is spent and gone */
for(const id of ['330', '410', '367', '301', '54', '150', '84', '245', '228', '278']) S[id].s.unshift(unflag('ifNow'));
/* once Yaemon has broken your arm (301), no more punches */
const PUNCHES = ['266', '155', '340', '330', '410'];
const noPunch = a => { for(const st of a || []){ if(!st || typeof st !== 'object') continue;
  if(st.t === 'choose') for(const o of st.o){ const g = (o[1] || []).find(x => x && x.t === 'goto'); if(g && PUNCHES.includes(String(g.to))) o[2] = o[2] ? [].concat(o[2], '!f:brokenArm') : '!f:brokenArm'; noPunch(o[1]); }
  for(const k of ['y', 'n', 'win', 'miss', 'hit', 'then']) if(Array.isArray(st[k])) noPunch(st[k]); if(st.tbl) for(const r of st.tbl) noPunch(r[2]); } };
for(const id in S) noPunch(S[id].s);
/* Runeweaver fights beside you against Olvar after 152 or 165; Olvar falls at 47 */
S['47'].s.unshift(unflag('runeweaver'));
const PG = '11 12 12 12 12 12 13 13 13 14 14 14 14 14 15 15 15 15 15 16 16 16 16 17 17 17 19 19 19 19 19 20 20 20 20 20 21 21 22 22 22 22 22 23 23 23 23 23 23 24 24 24 24 25 25 25 25 26 26 26 26 26 26 26 27 27 28 28 28 28 28 29 29 29 29 29 30 30 30 30 31 31 31 32 32 33 33 33 33 33 33 34 34 34 35 35 35 35 35 36 36 36 37 37 37 37 37 37 38 38 38 39 40 40 40 40 40 41 41 41 42 42 42 42 42 42 43 43 43 43 44 44 45 45 45 45 45 46 46 46 46 47 48 48 48 48 48 48 48 49 49 49 50 50 50 50 50 51 51 51 51 51 52 52 52 52 53 53 53 53 53 53 54 54 55 55 56 56 57 57 57 58 58 58 58 58 58 59 59 59 59 61 61 61 61 62 62 62 62 63 63 63 64 64 64 64 65 65 66 66 66 66 67 68 69 69 69 69 69 70 71 71 71 72 72 72 73 73 73 73 74 74 75 75 75 76 76 76 76 76 77 77 77 78 78 78 79 79 79 79 80 80 81 81 82 82 82 82 82 83 83 84 84 84 85 85 86 86 86 86 86 87 87 87 87 88 88 88 89 89 89 89 90 90 90 90 91 91 91 91 91 91 91 91 92 92 92 93 93 93 93 94 94 95 96 96 97 97 97 98 98 99 99 99 99 100 100 100 101 101 101 101 102 102 102 102 103 103 103 103 103 103 103 104 104 105 105 106 106 106 107 107 108 108 108 108 109 109 109 110 110 110 110 110 110 110 111 111 111 111 111 111 112 112 112 112 113 113 114 114 114 115 116 116 116 117 117 117 117 118 118 118 119 119 119 119 120 120 120 120 120 120 121 121 121 121 121 121 122 122 123 123 123 123 123 124 124 124 124 124 124 125 125 125 125 126 126 126 126 126'.split(' ').map(Number);
const book0 = {id:'wot:1', sys:'wot', title:'Avenger', series:'The Way of the Tiger', start:'start', S, fn:fnx,
  startLine:'You are a ninja of Kwon on the Island of Tranquil Dreams. Today you challenge for the title of Grandmaster of the Five Winds.',
  next:'wot2',
  rulings:[
    {k:'rIF', q:'Inner Force doubles "the score you roll" for damage. On a kick (1 Die + 2), is the +2 doubled too?', why:'The rules say to double the score you roll when you work out the damage; the kick\'s +2 is added to the dice, not rolled.', a:'No: double the dice, then add the +2', b:'Yes: double the whole damage'},
    {k:'rShur', q:'When is a Shuriken crossed off your Character Sheet?', why:'The rules say to cross one off each time you lose one, when you cannot retrieve it; most sections do not say whether you pick your throwing star up again.', a:'Only when the book says it is lost', b:'Every time you throw one'},
    {k:'rThrow', q:'When a foe throws you (the Mantis Whirlpool, 244), does the throw itself do damage?', why:'Your own throws do no damage, and the section gives no damage for his throw before his kick; but his Damage is listed for the whole fight.', a:'No: his throw only sets up his kick', b:'Yes: his throw does his listed Damage too'},
    {k:'rElder', q:'The Elder God has Endurance 22 at section 321 but 26 at section 333. Which?', why:'The two sections print different Endurance scores for the same beast.', a:'As printed where you first strike it', b:'22 throughout'},
    {k:'rE244', q:'Section 244 sends the Dragon\'s Tail throw against the second monk of Vile to 326, which is the arena of Mortavalon. Where does it go?', why:'The book prints 326; the Dragon\'s Tail throw against this monk is section 236, which section 264 also sends you to.', a:'To 236, the throw against the monk', b:'To 326, as printed'},
    {k:'rM1', q:'The First Reverencer of Vile has Endurance 15 at section 312 but 16 at 322 and 335. Which?', why:'The sections print different Endurance scores for the same monk.', a:'As printed where you first strike him', b:'16 throughout'}],
  test(c, t){ if(t === 'plainShur'){ const n = Number(c.shur) || 0, e = (c.inv || []).some(x => nk(x) === 'enchanted shuriken'); return n >= (e ? 2 : 1); } },
  atkAdj(c, st){ const out = []; if(st.kind === 'punch' && (c.inv || []).some(x => nk(x) === 'gauntlet of striking')) out.push(['Gauntlet of Striking', 1]); return out; },
  ally(c, st, id){ return (c.sf || {}).runeweaver && id === 'olvar' ? {n:'Runeweaver', def:8, dmg:'1D+1'} : null; },
  use:{'Healing Herbs':{label:'Use Togawa\'s healing herbs (up to 8 Endurance)', ep:8}, 'Potion of Healing':{label:'Drink the Potion of Healing (up to 10 Endurance)', ep:10}},
  statusLines(c){ const F = c.sf || {}, L = [];
    if(F.kwonsFlail) L.push(['Kwon\'s Flail', 'a kick Togawa taught you']);
    if(F.litany) L.push(['The Litany', 'of the Ninja Grandmaster (section 177)']);
    if(F.brokenArm) L.push(['Broken arm', 'no more punches, and no Acrobatics']);
    if(F.runeweaver) L.push(['Runeweaver', 'fights beside you against Olvar']);
    if(F.mantisFLS) L.push(['The Way of the Mantis', 'its monks do not know the Forked Lightning Strike']);
    return L; },
  pdfPage(sec, np){ const n = /^\d+$/.test(String(sec)) ? PG[Number(sec) - 1] : 9; return Math.min(np || 999, n || 9); }
};
window.BOOKS.wot1 = book0;
})();
