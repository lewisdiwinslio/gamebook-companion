/* Steve Jackson's Sorcery! 4: The Crown of Kings (Penguin, 1985). Sections 1 to 800.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by sorg.js. Spell choices list the book's own three-letter codes, real and false alike. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const spl = row => { const a = row.trim().split(/\s+/), r = []; for(let i=0;i<a.length;i+=2) r.push([a[i], a[i+1]]); return r; };
const chs = (q, row, ...o) => Object.assign(ch(q, ...o), {sp: spl(row)});
const note = x => ({t:'note', x});
const st = (n, why) => ({t:'st', n, why}), lk = (n, why) => ({t:'lk', n, why}), sk = (n, why) => ({t:'sk', n, why});
const stD = (d, why, o) => Object.assign({t:'stD', d, why}, o||{});
const gold = (n, q) => ({t:'gold', n, q});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const luck = (y, n, q) => ({t:'luck', y:A(y), n:A(n), q});
const skill = (y, n, q, mod) => ({t:'skill', y:A(y), n:A(n), q, mod});
const roll = (d, q, ...tbl) => ({t:'roll', d, q, tbl: tbl.map(([lo,hi,s]) => [lo,hi,A(s)])});
const dice = (d, k, q) => ({t:'dice', d, k, q});
const foe = (n, sk, st, o) => Object.assign({n, sk, st}, o||{});
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes: Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','lose','after','lowTo','winRowTo','loseRowTo']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); return f; };
const eat = (n, n2, q) => ({t:'eat', n, n2: n2==null ? n : n2, q});
const ate = (n, n2) => ({t:'ate', n, n2});
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const DEAD = end('dead');
const lose = (n, o) => Object.assign({t:'lose', n}, o||{});
const libra = {t:'libraUse'};
const call = to => ({t:'call', to:String(to)}), ret = {t:'ret'};
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const cost = n => ({t:'st', n:-n, spell:true, why:'the spell'});
const again = (n, x) => ({t:'again', to:String(n), x});
const pay = n => ({t:'pay', n});
/* sections 1 to 60 */
const TAKE = (...n) => [item(...n)];
def('start', note('Libra will answer you once in this book.'), iff('f:crown237', [note('All seven Serpents are dead: read 237 first.'), call(237)]), to(1));
def(1, ch('Three caves in the rock.', ['The smallest cave', 222], ['The middle cave', 136], ['The far cave, with hoof-prints', [flag('cave534'), to(534)]]));
def(2, st(-1, 'a hidden blade'), ch('Choose your next few steps.', ['349', 349], ['180', 180], ['249', 249]));
def(3, {t:'restore', a:['sk','st']}, to(375));
def(4, ch('Jann the Minimite, in the prison tower.', ['Tell him Farren Whyde\'s story', 69], ['Plan an escape', 98]));
def(5, ch('"Come to our village."', ['Accept their invitation', 545], ['Say you must reach the Fortress by nightfall', 260]));
def(6, fn('useKey', {or:[['Knock on the door', [to(178)]]]}));
def(7, to(79));
def(8, ch('Three ways across the courtyard.', ['Towards the off-duty guards, ahead left', 532], ['Towards the familiar-looking creatures, ahead right', 325], ['Straight ahead, avoiding both', 135]));
def(9, ch('Think quickly.', ['Ask if they would like food while they wait', 275], ['Ask them for news of the Fortress', 166], ['Ask politely after them and their families', 200]));
def(10, iff('f:goatCave', [to(247)], [to(113)]));
def(11, ch('A slimy flask with a little liquid in it.', ['Prepare to fight the creature', 516], ['Drop the flask and leave the room', 96]));
def(12, chs('The Red-Eyes attack.', 'YAZ 664 KIN 748 RES 708 TEL 639 DOZ 720', ['Your weapon', 159]));
def(13, ch('Which candle will you light your way with?', ['The blood candle', 38, 'has:Blood Candle'], ['An ordinary candle', 72, 'has:Candle']));
def(14, ch('A dirty old bottle, stoppered tight.', ['Open it', 318], ['Leave it', 99]));
def(15, DEAD);
def(16, ch('Wedge something to hold the floor down?', ['A sword', 55, 'sword'], ['A spear', 134, 'spear'], ['Don\'t risk breaking either', 269]));
def(17, st(-4, 'five guards'), to(392));
def(18, ch('A creature the size of a bear, a hand to its ear.', ['Ignore it and rush for a door', 515], ['Pause and talk to it', 480]));
def(19, ch('"What is the name of my wife?"', ['Let him have his way with you', 285], ['Put up a fight', 270]));
def(20, flag('pw_throben'), note('The password for the Throben Doors to the inner keep: "Alaralamalatana". A mistake with it and your mind is lost.'), to(141));
def(21, to(296));
def(22, flag('noAlt'), note('Your secret is out: you may no longer turn to the "less 40" references when you are recognized as the Analander.'), to(171));
def(23, chs('The Birdmen draw their weapons.', 'GOD 707 NAP 647 DUM 790 YAZ 758 MUD 605', ['Face them with your weapon', 462]));
def(24, {t:'cure', only:['trembling','noHeal'], x:'Colletus lifts the trembling disease from you.'}, ch('What next?', ['Ask him about the Fortress', 103], ['Ask his help as a holy man', 283]));
def(25, st(-4, 'the statue\'s blow'), to(224));
def(26, to(137));
def(27, ch('Will you take up the old woman\'s offer?', ['Take it up', [flag('beggarDeal'), note('The beggar woman\'s tormentors: kill all three. When you search the last bodies, turn to that reference less 100 to return to her.'), to(8)]], ['Leave her', 8]));
def(28, to(182));
def(29, fight(foe('Wolf', 7, 7), {win:209}));
def(30, to(539));
def(31, st(-2, 'the needles'), stD('1d6', 'the needles'), to(63));
def(32, to(538));
def(33, ch('Cartoum, Captain of the Guards, at his papers.', ['Face the captain', 508], ['Make a break for it before the door shuts', 154]));
def(34, flag('heatSeen'), note('Red-Eye heat vision: the first time, a die under 6 and it misses; the second time under 5; then under 4, and so on. A burn costs a die of Stamina; two burns kill you.'), again(225));
def(35, to(301));
def(36, ch('A Birdman watches you.', ['Hide behind a shrub', 513], ['Hail it and talk', 338]));
def(37, ch('A crescent room stinking of decay.', ['Enter and look round', 114], ['Try the other door', 465]));
def(38, ch('Blades stick up through the floor. Choose your next few steps.', ['288', 288], ['367', 367]));
def(39, st(-2, 'being sick'), to(8));
def(40, fight([foe('First Guard', 7, 7), foe('Second Guard', 6, 7), foe('Third Guard', 7, 8), foe('Fourth Guard', 8, 7)], {mode:'all', front:2, note:'They come at you two at a time; as one dies, the next steps up.', win:129}));
def(41, ch('You find a length of Oak Sapling lying in the hallway.', ['Keep it', [item('Staff of Oak Sapling')]], ['Leave it', []]), ch('The door opens on an inferno.', ['Let it close and try the ornate door', 54], ['Run through the inferno', 541], ['Plunge straight in, as Naggamanteh told you (turn to 399)', 399, 'f:fireSecret']));
def(42, ch('Valignya wants a Gold Piece.', ['Give it to him', 542, 'afford:1'], ['Keep refusing', 132]));
def(43, ch('"Do not try to hoax me."', ['Admit you have come to destroy Mampang', 122], ['Go on with your lie', 243]));
def(44, ...TAKE('Large Key'), to(467));
def(45, gold(-3), flag('gave3sm'), to(90));
def(46, ch('Your leg is through the rope.', ['Climb back and try the other path', 339], ['Go on: two dice against your Skill', [skill(117, 151, 'Two dice: your Skill or less and you cross')]]));
def(47, to(256));
def(48, iff('f:crown237', [to(22)], [to(171)]));
def(49, ch('Darkness: the Hydra advances.', ['Run for the door', 250], ['Stand and prepare for battle', 324]));
def(50, skill(273, 133, 'Two dice: more than your Skill and your grip fails'));
def(51, ch('A flask of cooking oil.', ['Take it', [...TAKE('Flask of Oil'), fn('cap10'), to(96)]], ['Leave it', 96]));
def(52, to(33));
def(53, fn('door53'));
def(54, ch('A brass and iron machine stands still.', ['Try to work it out: Test your Luck', [luck(460, 514)]], ['Don\'t waste your time', 81]));
def(55, {t:'wDrop', n:'Sword'}, unflag('noW2'), note('Your sword snaps in two.'), to(269));
def(56, luck(235, 299));
def(57, end('dead', 'Your arm is burnt off: you live, but your mission is over.'));
def(58, ch('The statue comes for you.', ['Use something you have against it', 152, 'items'], ['Run for the double doors', 363]));
def(59, ch('A wooden bridge over a crevasse.', ['Cross the bridge', 183], ['Go on along the trail', 257]));
def(60, drop('Hardwood Spear'), {t:'wDrop', n:'Spear'}, to(479));
/* sections 61 to 100 */
def(61, pay(1), ch('Javinne will answer a question.', ['Ask about the mongrels with more than their share', 302], ['Ask about her friends from Schinn', 372], ['Ask how she lost her sight', 388]));
def(62, ch('A dead goat-woman in the cave.', ['Bed down here for the night', [flag('goatCave'), to(293)]], ['Try one of the other caves', 419]));
def(63, end('dead', 'The needles were poisoned: there is no antidote.'));
def(64, st(-3, 'the morning star'), to(251));
def(65, st(-1, 'the water god\'s torrent'), note('The God-headed Hydra: Skill 17, Stamina 24.'), fn('hydra65'));
def(66, ch('Valignya will take something ornamental.', ['Offer him something (a medallion, a jewel...)', [lose(1, {q:'Choose what you offer him'}), to(276)], 'items'], ['You have nothing: choose again', [again(160)]]));
def(67, ch('Two drunken guards asleep at their posts.', ['Run on through the pass', 342], ['Run them through first', 289]));
def(68, to(479));
def(69, flag('knowFarren'), note('Farren Whyde is the Archmage himself. If you meet him again, turn to that reference less 111 to expose him.'), to(98));
def(70, ch('The hallway.', ['The door at the end of the passage (if you have not tried it)', 144, '!f:tried144'], ['The large double doors, to the left', 253], ['The door across the archway', 493]));
def(71, to(296));
def(72, ch('Blades stick up through the floor. Choose your next few steps.', ['87', 87], ['239', 239]));
def(73, st(-1, 'the stench'), ch('The guards\' latrine.', ['Search the room', 186], ['Step back and try the other door (if you have not tried it)', 144, '!f:tried144']));
def(74, to(333));
def(75, to(102));
def(76, end('dead', 'You end your days in the dungeons of Mampang.'));
def(77, flag('metShadrack4'), ch('Shadrack fades away.', ['Storm back out to the courtyard', 141], ['Head for the room with the message over the door', 428]));
def(78, iff('f:goatCave', [to(24)], [note('You did not sleep in the dead goat-woman\'s cave: choose again.'), again(153)]));
def(79, chs('The Archmage\'s tower appears.', 'DOC 587 YOB 626 FAR 742 SAP 774 HUF 658', ['Ask the man\'s advice', 245]));
def(80, to(42));
def(81, ch('The main hallway.', ['The large double doors', 256], ['Look for another way', 47]));
def(82, ...TAKE('Silver Whistle'), flag('schinnWhistle'), lk(2, 'the Samaritans of Schinn'), to(479));
def(83, luck(441, 314));
def(84, to(305));
def(85, drop('Cutlass (from the merchant)'), {t:'wpnAdd', w:{n:'Rusty Cutlass', atk:-1, dmg:2, sword:true, edge:true}}, to(473));
def(86, st(-1, 'being sick'), to(70));
def(87, ch('Choose your next few steps.', ['488', 488], ['341', 341], ['359', 359]));
def(88, chs('Four guards surround you.', 'FOG 766 WOK 636 TEL 599 DUM 718 DIM 656', ['Attack them', 40]));
def(89, to(333));
def(90, chs('Three Sightmasters with swords drawn.', 'FOG 739 SIX 657 MAG 699 TEL 588 NIP 627', ['Draw your weapon', 110], ['Use your blessed hardwood spear', 313, ['f:spearBlessed', 'has:Hardwood Spear']]));
def(91, ch('A merchant\'s shelves of trinkets.', ['Buy something', 494, 'gold>=1'], ['Steal something: Test your Luck', [luck(116, 267)]], ['Leave and try the door at the end of the passage', 310]));
def(92, ch('How did you come by this vial?', ['A woman gave it to you', 241], ['A man gave it to you', 278], ['You found it yourself', 491]));
def(93, ch('Dirty living-quarters.', ['Step inside and look around', 272], ['Try the other door from the torture-chamber', 236]));
def(94, fight(foe('Jaguar', 8, 7), {spare:{at:2, label:'Spare its life', to:A(80)}, win:146}));
def(95, ch('Voices: the creaking door has been heard.', ['Try the large double doors', 253], ['Try the other door across the archway', 493]));
def(96, to(124));
def(97, st(2, 'the ale'), ch('"We charge 2 Gold Pieces for our ale!"', ['Pay them', [gold(-2), to(425)], 'gold>=2'], ['You can\'t, or you won\'t', 12]));
def(98, chs('The prison tower.', 'NIP 673 WAL 767 ZEN 696 FAL 604 ZIP 725', ['Try to break the door', 120], ['Ask Jann\'s opinion', 414], ['Use something from your pack', 259]));
def(99, eat(2, 1), to(384));
def(100, ch('Choose your next few steps.', ['52', 52], ['227', 227], ['2', 2]));
/* sections 101 to 140 */
def(101, to(392));
def(102, ch('A bare chamber with two doors.', ['The door on the left', 37], ['The door on the right', 465]));
def(103, ...TAKE('Medicinal Potion', 'Holy Water', 'Cloth Skullcap'), {t:'lk', n:1, init:true, why:'Colletus\'s blessing'}, fn('lk8'), to(411));
def(104, ch('The tunic fits tight.', ['Ask them not to draw it so tight', 282], ['Joke about losing some weight', 231]));
def(105, fn('initSk', {n:-3}), note('Your right leg is now a tail.'), to(448));
def(106, chs('The Black Elves want to teach you manners.', 'MAG 793 HOW 614 POP 775 NAP 727 NIF 671', ['Use your weapon', 510]));
def(107, fight(foe('Netherworld Demon', 7, 7), {rounds:5, after:172, win:351}));
def(108, to(473));
def(109, ch('Three Red-Eyes call you over.', ['Approach them', 242], ['Ignore their taunts and go on', 216]));
def(110, fight([foe('First Sightmaster', 7, 4), foe('Second Sightmaster', 6, 4), foe('Third Sightmaster', 6, 5)], {mode:'all', onRound:'tel110', win:340}));
def(111, to(251));
def(112, chs('Shuffling in the dark.', 'DOZ 682 SIX 594 ROK 672 LAW 783 KID 644', ['Arm yourself, if you can', 15]));
def(113, st(2, 'a night\'s rest'), fn('hungry'), chs('The small door in the great gate.', 'MUD 791 DOP 643 ZEN 736 YAP 749 YAZ 667', ['Knock on the door', 304]));
def(114, ch('A large bulky shape at the far end.', ['Step over to investigate', 369], ['Ignore it and make for the door', 470]));
def(115, ate(2, 1), to(8));
def(116, sk(-1, 'the spikes'), st(-2, 'the spikes'), dice('1d6', 'r116', 'Roll one die: what have you stolen?'), iff(c => c.sf.r116 % 2, [to(382)], [to(417)]));
def(117, to(380));
def(118, fn('dropRe', {re:'talisman|lucky charm'}), to(479));
def(119, st(-1, 'the flies\' disease'), flag('flies'), note('The flies\' disease: −1 Skill in battles for now; when you first meet the Archmage, −1 Stamina and −1 Skill more. Find a doctor.'), to(70));
def(120, st(-4, 'your shoulder'), sk(-3, 'your shoulder'), flag('shoulder'), to(476));
def(121, ch('They are insulted.', ['Reconsider and take the ale', 97], ['Back off and move away', 57], ['Wait and see', 12]));
def(122, end('dead', 'You spend the rest of your short life in the dungeons of Mampang.'));
def(123, chs('The beast howls inside.', 'DOC 635 FAR 607 HOW 782 YAP 697 KIN 669', ['Enter with your weapon drawn', 286]));
def(124, ch('An open hallway: two ways on.', ['The great double doors, one ajar', 41], ['The smaller ornate door', 54]));
def(125, ch('"You are no more from Kristatanti than we are."', ['Admit your home is Analand', 48], ['Insist you are from Kristatanti', 291]));
def(126, eat(2, 1), to(358));
def(127, ch('A creature wakes and grabs an axe.', ['Strike first', 360], ['Apologize and calm it', 466], ['Yell back that you didn\'t know he was asleep', 506]));
def(128, DEAD);
def(129, ch('Inside the archway.', ['The door to your left', 206], ['The door to your right', 493], ['The double doors ahead', 253]));
def(130, end('dead', 'You are thrown into the dungeons beneath Mampang.'));
def(131, to(90));
def(132, ch('Strike a bargain with Valignya?', ['Offer 1 Gold Piece: he takes it on 5 or 6', [fn('deal132', {n:1})], 'gold>=1'], ['Offer 2 Gold Pieces: 3 to 6', [fn('deal132', {n:2})], 'gold>=2'], ['Offer 3 Gold Pieces: 2 to 6', [fn('deal132', {n:3})], 'gold>=3'], ['Offer nothing', 160]));
def(133, fight([foe('First Guard', 7, 7), foe('Second Guard', 6, 7), foe('Third Guard', 7, 8), foe('Fourth Guard', 8, 7)], {mode:'seq', win:129}));
def(134, {t:'wDrop', n:'Spear'}, flag('noW2'), note('The spear breaks in two. If it was your only weapon, you fight at −2 Skill until you find another.'), to(269));
def(135, ch('The far side of the courtyard.', ['Step up to the double doors', 397], ['Look at the metal pole', 502], ['The door in the corner of the wall', 519]));
def(136, ch('A deep cave.', ['The smallest cave instead', 222], ['The far cave instead', [flag('cave534'), to(534)]], ['Venture inside', 507]));
def(137, ch('"Help yourself!"', ['Try some of her food', 3], ['Insist you want to leave', 297]));
def(138, chs('The Crown of Kings in his hand!', 'WOK 650 FIX 786 MAG 687 KID 706 GOB 730', ['Agree to leave your weapon', 234], ['Draw your weapon and attack', 162]));
def(139, luck(342, 264, 'Creep past the drunken guards: Test your Luck'));
def(140, to(357));
/* sections 141 to 180 */
def(141, ch('Ridd the Gnome has called the guards!', ['Use your blessed hardwood spear', 17, ['f:spearBlessed', 'has:Hardwood Spear']], ['You have no such spear', 266, c => !((c.sf||{}).spearBlessed && (c.inv||[]).some(x => /^Hardwood Spear/.test(String(x))))]));
def(142, DEAD);
def(143, to(19));
def(144, flag('tried144'), ch('Three Black Elves mock your skin.', ['Laugh with them and befriend them', 295], ['Challenge them for the insult', 536], ['Run from the room', 335]));
def(145, fight([foe('First Guard', 8, 7), foe('Second Guard', 7, 7)], {mode:'all', win:[fight(foe('Captain of the Guards', 8, 9), {downAt:6, win:[ch('The captain is down to 6 Stamina.', ['Spare his life', 347], ['Fight on', 391])]})]}));
def(146, flag('pw146'), note('The fat man\'s password for the keep doors: "Alaralaramalana".'), to(141));
def(147, note('Libra warns you: you shared the cave with a carrier of the trembling disease.'), to(247));
def(148, ch('A silver whistle, or holy water from the Tinpang River?', ['Blow the silver whistle', 800, 'has:Silver Whistle'], ['Use the holy water', 537, 'has:Tinpang Holy Water'], ['Neither: choose again', [again(351)]]));
def(149, ch('"What is the holy man\'s name?"', ['Courga', 195], ['Salen', 570], ['Vangorn', 549], ['Tristan', 327], ['You do not know', 457]));
def(150, ch('The Chamber of Night.', ['Light a candle', 13, 'candle'], ['You have no candle', 308]));
def(151, DEAD);
def(152, ch('What will you try?', ['A Yellowfruit skin', 21, 'has:Yellowfruit Skin'], ['A parchment scroll', 71, 'has:Parchment Scroll'], ['An Enchanted Compass', 252, 'has:Enchanted Compass'], ['A glass vial of liquid', 92, 'vial'], ['None of these', 363]));
def(153, ch('"What do you want of a priest with the black-eye curse?"', ['Ask about the Mampang Fortress', 103], ['Call on his skills as a holy man', 283], ['Ask if he can heal', 78]));
def(154, luck(412, 529));
def(155, to(441));
def(156, ch('The floor is still rising.', ['Search the floor for something', 168], ['Look through your belongings', 16]));
def(157, to(344));
def(158, again(198));
def(159, fn('fight159'));
def(160, chs('"Something else to offer?"', 'DUD 652 SAP 693 NAP 621 NIF 763 FAR 735', ['Offer something else from your pack', 66], ['Leap across the table at him and the Jaguar', 205]));
def(161, ch('Three more Birdmen!', ['Talk to them', 9], ['Make an excuse and leave', 258], ['Race out into the passage', 74]));
def(162, {t:'wDrop', n:''}, unflag('noW2'), note('Your weapon is gone.'), to(4));
def(163, ch('What now?', ['Leave the room', 96], ['Search for something useful', 51]));
def(164, ch('They will lend you 2 Gold Pieces: pay back 4 if you win.', ['Agree', [flag('loan164'), gold(2), to(481)]], ['Not interested', 397]));
def(165, DEAD);
def(166, luck(68, 370));
def(167, eat(2, 1), iff('metShadrack', [to(77)], [to(306)]));
def(168, to(16));
def(169, ch('The other caves.', ['The smallest cave', 222, '!seen:222'], ['The middle cave', 136, '!seen:136'], ['Settle for this one: back to 534', [again(534)]]));
def(170, ch('"I have just the seeker you need."', ['Follow him into the back room', 203], ['Ask him to bring it out', 23]));
def(171, chs('His companions bar your way.', 'SUN 745 ZIP 584 ZAP 695 FOF 660 POP 590', ['Your weapon', 225]));
def(172, DEAD);
def(173, to(377));
def(174, flag('colletusCall'), note('The She-Satyrs\' whistle summons Colletus: where you think he is, turn to that reference less 30.'), iff('war', [to(564)], [to(435)]));
def(175, ch('Choose your next few steps.', ['349', 349], ['554', 554], ['2', 2]));
def(176, ch('The doors are bolted.', ['Go back and try the door on the right', 206], ['Try another plan', 193]));
def(177, ate(2, 1), to(214));
def(178, luck(190, 64, 'The morning star swings at you: Test your Luck'));
def(179, ch('The kitchen.', ['Announce yourself', 422], ['Creep through unnoticed', 437]));
def(180, st(-1, 'a hidden blade'), ch('Choose your next few steps.', ['249', 249], ['227', 227], ['349', 349]));
/* sections 181 to 220 */
def(181, to(90));
def(182, end('dead', 'You are a prisoner of Mampang: your journey is over.'));
def(183, ch('The Groaning Bridge moans under you.', ['Cross it', 424], ['Go back and try the swing-rope', 323], ['Follow the trail further', 257]));
def(184, flag('horn184'), note('A horn grows from your forehead: fighting without a weapon costs you only 1 Skill, in place of any other penalty.'), to(448));
def(185, to(344));
def(186, luck(119, 86));
def(187, chs('The Hobgoblin grabs a meat-cleaver.', 'DOC 602 DUD 726 KIN 755 MAG 690 KID 668', ['Fight her with your weapon', 281]));
def(188, ch('"Follow us to our village."', ['Go along with them', 545], ['Go, but run off at the first chance', 456]));
def(189, to(430));
def(190, st(-1, 'a graze'), to(251));
def(191, ch('They calm down.', ['Ask how to get further into the Fortress', 377], ['Ask what will help you find the Crown', 213]));
def(192, to(79));
def(193, chs('The bolted doors.', 'DOC 776 HOW 649 ZIP 741 FAR 640 RAP 761', ['Hold something you found against the door', 31, 'items']));
def(194, ch('A greasy, dim room.', ['Head straight for the far door', 96], ['Investigate the room', 523]));
def(195, to(12));
def(196, ch('Locked!', ['Face the creature', 296], ['Try a key in the lock', [again(224)], 'key']));
def(197, to(479));
def(198, chs('"What say I give it to you now and you be gone?"', 'MAG 687 KID 706 GOB 730 FIX 786 WOK 650', ['Accept and ask him for the Crown', 138], ['Draw your weapon and fight him', 162]));
def(199, to(19));
def(200, ch('"What business is this of yours?"', ['Apologize and ask to leave', 527], ['Apologize and keep talking', 429]));
def(201, skill(35, 423, 'Two dice against your Skill: will the captain believe you?'));
def(202, to(62));
def(203, to(333));
def(204, flag('spearBlessed'), note('Colletus blesses the hardwood spear.'), to(103));
def(205, to(276));
def(206, ch('The rusty door creaks.', ['Burst through, weapon ready', 416], ['Keep inching it open quietly', 311]));
def(207, to(321));
def(208, drop('Silver Pieces'), fn('lose3rd'), to(473));
def(209, ch('"Now, what was it you wanted to tell me?"', ['Tell her of your journey across Kakhabad', 371], ['Tell her of Sh\'himbli, if you know who that is', 354, 'f:knowShimbli']));
def(210, fn('flies1'), chs('A Netherworld Demon is forming!', 'ZEN 798 RES 628 ZAP 683 GAK 717 HOT 582', ['Draw your weapon and attack', 107]));
def(211, ch('Naggamanteh offers a bargain.', ['Accept', 361], ['Refuse', 557]));
def(212, fn('dropRe', {re:'collar'}), to(479));
def(213, chs('"So you are the Analander!"', 'HOW 614 NIF 671 NAP 727 POP 775 MAG 793', ['Draw your weapon', 510]));
def(214, DEAD);
def(215, flag('fireSecret'), note('Naggamanteh\'s secret: the fire beyond the open Throben Door is an illusion. Plunge in at once.'), to(230));
def(216, ch('A flash of fire sears the ground ahead of you.', ['Change direction and approach them', 242], ['Go on regardless', 57]));
def(217, iff(c => +c.st > 8 || (+c.st === 8 && (((c.sf||{}).rul||{}).st217==='b')), [to(115)], [to(320)]));
def(218, ch('"Save your lies."', ['Try to walk away', 57], ['Wait and see what happens', 12]));
def(219, ch('A long alarm horn on the wall.', ['Take it, leaving three things behind', [lose(3, {q:'Choose three things to leave'}), item('Alarm Horn')], c => (c.inv||[]).length >= 3], ['Leave it', []]), gold(2), ch('A meal of Provisions.', ['Eat it now', [ate(2, 1)]], ['Take it with you', [{t:'prov', n:1}]]), to(342));
def(220, to(198));
/* sections 221 to 260 */
def(221, chs('A locked door at the end of the passage.', 'RAZ 630 YAP 795 DOP 702 ZAP 662 RAP 750', ['Break down the door', 53], ['Go back and take the other door', 18]));
def(222, ch('Something growls in the small cave.', ['Enter and face it', 123], ['Try the middle cave', 136], ['Try the far cave', [flag('cave534'), to(534)]]));
def(223, st(-1, 'a blade'), ch('Choose your next steps.', ['367', 367], ['484', 484]));
def(224, ch('The ramming statue picks up speed.', ['Turn the handle and step through', 196], ['Try to dodge it', 415]));
def(225, fight([foe('First Red-Eye', 6, 3), foe('Second Red-Eye', 5, 2)], {mode:'all', onHit:'heat', note:'Each time you wound a Red-Eye, its heat vision may burn you (section 34).', win:425}));
def(226, fn('shop226'));
def(227, st(-1, 'a hidden blade'), ch('Choose your next few steps.', ['410', 410], ['349', 349], ['249', 249]));
def(228, st(-1, 'a twisted ankle'), to(551));
def(229, fn('book1'));
def(230, ch('Two doors from the torture-room.', ['The door in the left corner', 236], ['The door to its right', 93]));
def(231, to(282));
def(232, ch('What can you offer the captain?', ['3 Gold Pieces', 76, 'gold>=3'], ['A locket', 290, 'locket'], ['Borrinskin Boots', 130, 'has:Fur Boots of Borrinskin'], ['None of these', 385]));
def(233, ch('A blind beggar woman.', ['Toss her a Gold Piece and chat', 61, 'gold>=1'], ['Chat, but give her nothing', 287], ['Ignore her and cross the courtyard', 8]));
def(234, {t:'wDrop', n:''}, unflag('noW2'), note('Your weapon is gone.'), to(4));
def(235, to(426));
def(236, ch('An arched cloister.', ['The earlier right-hand door', 140], ['Nylock the merchant', 91], ['The door at the end of the passage', 310]));
def(237, flag('crown237'), note('If you are recognized as "the Analander", you may turn to that reference less 40, where you are not recognized.'), iff(c => (c.g.stack||[]).length > 0, [ret], [to(1)]));
def(238, DEAD);
def(239, ch('Your next steps are safe. Choose more.', ['262', 262], ['359', 359], ['488', 488]));
def(240, unflag('beggarDeal'), item('Javinne\'s Pendant'), {t:'lk', n:1, init:true, why:'Javinne\'s pendant'}, {t:'restore', a:['lk']}, ...TAKE('Tinpang Holy Water'), to(135));
def(241, fn('dropVial'), to(224));
def(242, ch('"Where are you from, fathead?"', ['From Analand', 48], ['From Kristatanti', 125], ['From Kharé', 149], ['Ignore them and go on', 57]));
def(243, chs('Your arms are free!', 'GOD 747 FAR 722 DIM 679 ZIP 593 JIG 642', ['Draw your weapon and fight', 145]));
def(244, ch('"Are you not of Kakhabad?"', ['Say you are from Analand, to the south', 5], ['Better not tell them', 155]));
def(245, flag('knowEscape'), ch('A secret door in the wall outside.', ['Investigate the stone wall', 546], ['Go back down through the Fortress', 486]));
def(246, gold(-3), flag('gave3sm'), ch('"Wise to ask our advice."', ['Demand your money back', 90], ['Leave them alone', 322]));
def(247, flag('trembling'), flag('noHeal'), note('The trembling disease: you regain no Stamina, and to cast a spell you must roll a die for which one (a 6 gives a free choice). Seek a cure.'), to(113));
def(248, to(182));
def(249, st(-1, 'a hidden blade'), ch('Choose your next few steps.', ['175', 175], ['227', 227], ['410', 410]));
def(250, st(-2, 'a fall'), ch('A circular room, empty, with a staircase.', ['Look around', 355], ['Cross to the staircase', 381]));
def(251, chs('Naggamanteh the torture-master.', 'TEL 592 ZIP 619 POP 794 SUN 752 NIF 709', ['Draw your weapon', 270], ['Offer him a rich reward to help you', 373]));
def(252, to(296));
def(253, ch('The doors are bolted.', ['Go back to the door on the right for the key', 206], ['Go back to the door on the left', 493], ['Another plan', 193]));
def(254, to(397));
def(255, st(-2, 'the ram\'s butt'), to(58));
def(256, ch('The door opens on an inferno.', ['Let it close and try the ornate door', 336], ['Run through the inferno', 541], ['Plunge straight in, as Naggamanteh told you (turn to 399)', 399, 'f:fireSecret']));
def(257, ch('A rock fall blocks the trail.', ['Climb over it', 228], ['Go back to the swing-rope', 323], ['Go back to the wooden bridge', 59]));
def(258, ch('Your excuse?', ['Ask if they would like food while they wait', 275], ['Tell them to look lively: the captain is inspecting', 197]));
def(259, ch('Something from your pack.', ['Blow the silver whistle', 274, 'has:Silver Whistle'], ['Ask the Minimite\'s advice', 414], ['Try breaking down the door', 120], ['Plan an ambush', 476]));
def(260, ch('They are offended.', ['Bid them farewell and go', 314], ['Test your Luck and leave it to fortune', 83]));
/* sections 261 to 300 */
def(261, flag('disguise'), note('You look like one of the guards now: when you are recognized as "the Analander", turn to that reference less 40.'), to(448));
def(262, ch('Choose your next few steps.', ['87', 87], ['488', 488], ['52', 52]));
def(263, ch('Two ways on.', ['The empty room, to rest', 167], ['The door: "Enter Only Those Who Will Pay the Price"', 428]));
def(264, fight(foe('Drunken Guard', 7, 2), {rounds:2, after:487, win:387}));
def(265, to(499));
def(266, end('dead', 'You are captured: your mission will not succeed now.'));
def(267, sk(-1, 'the spikes'), st(-2, 'the spikes'), to(310));
def(268, st(-2, 'a blow in the dark'), chs('A great Skunkbear!', 'DOZ 638 KIN 611 ZEN 686 DUD 788 YAP 757', ['Run from the cave', 469], ['Draw your weapon and attack', 490]));
def(269, to(561));
def(270, fight(foe('Ogre', 9, 11), {preRoll:'whip', note:'Before each round, a die for his whip: a 1 and you are snared, −3 Skill for three rounds.', win:230}));
def(271, ch('"Perhaps you\'d like a swig of this!"', ['Accept the ale', 97], ['Say you have given up that tradition', 121]));
def(272, ch('A box under the bed.', ['Check the walls for secret passages', 28], ['Pull out the box and open it', 248]));
def(273, end('dead', 'Perched above the door, you are taken and imprisoned for ever.'));
def(274, ch('Peewit Croo carries you to the secret exit.', ['Enter the tower again', 358], ['Rest and eat', 126]));
def(275, chs('They have just eaten. A sword comes out.', 'NAP 647 GOD 707 MUD 605 DUM 790 YAZ 758', ['Your weapon', 462]));
def(276, flag('pw276'), note('Valignya\'s password, shown in his book: "Alaralatanalara".'), gold(10), lk(2, 'the snatch'), to(141));
def(277, iff('war', [to(564)], [to(435)]));
def(278, to(296));
def(279, ch('Offer the Birdmen something.', ['A wooden spear', 60, 'spear'], ['A studded dog-collar', 212, 'collar'], ['A lucky talisman', 118, 'talisman'], ['None of these: choose again', [again(511)]]));
def(280, ch('A short passage.', ['The door on the right', 307], ['The door at the end (if you have not tried it)', 144, '!f:tried144']));
def(281, fn('cook281'));
def(282, DEAD);
def(283, ch('"What can I do for you?"', ['Show him the hardwood spear', 204, 'spear'], ['Ask him about the Mampang Fortress', 103]));
def(284, ch('The floor is rising!', ['Search the straw for something', 168], ['Wait in case it stops', 156], ['Search your own equipment', 16]));
def(285, DEAD);
def(286, ch('A good cave for the night.', ['Eat a meal', 99], ['Make sure the back of the cave is empty', 14], ['Settle down to sleep', 384]));
def(287, ch('"A beggar\'s banquet."', ['Refuse', 8], ['Sit and eat with her', 217]));
def(288, ch('Your next steps are safe. Choose more.', ['440', 440], ['352', 352]));
def(289, luck(219, 264, 'Kill both guards before they wake: Test your Luck'));
def(290, drop('Locket'), ...TAKE('Key (17)'), note('Key 17 opens the next Throben Doors, at the foot of the Archmage\'s tower: there, turn to that reference less 17.'), to(463));
def(291, luck(271, 218));
def(292, DEAD);
def(293, eat(2, 1), to(384));
def(294, chs('"Guards! Help me capture the slippery worm!"', 'TEL 670 POP 784 HOW 711 FOG 613 RAZ 732', ['Fight them with your weapon', 449]));
def(295, ch('They do not laugh at that one.', ['Back off to the door', 335], ['Keep the talk going: Test your Luck', [luck(191, 106)]]));
def(296, DEAD);
def(297, ch('"Or face the consequences!"', ['Change your mind and eat something', 3], ['Face the consequences', 187]));
def(298, luck(117, 46));
def(299, to(332));
def(300, to(344));
/* sections 301 to 340 */
def(301, ...TAKE('Key (17)'), note('Key 17 opens the Throben Doors at the foot of the Archmage\'s tower: there, turn to that reference less 17.'), to(580));
def(302, ch('Her tormentors, the Sightmasters.', ['Offer to rid her of them', 27], ['Ask about her accident', 388], ['Ask how best to enter the keep', 535]));
def(303, drop('Candles (from the merchant)'), item('Blood Candle', 'Candle'), note('Both candles light themselves; the blood candle lasts longer.'), to(473));
def(304, ch('The guard steps out to look at a bush.', ['Drop from your perch and nip inside', 88], ['Wait and see what he does', 496]));
def(305, to(220));
def(306, ch('Which way?', ['Right, back towards the courtyard', 141], ['Left, to the door with the sign', 428]));
def(307, ch('A foul smell behind the door.', ['Open it and investigate', 73], ['Try the door at the end of the hallway (if you have not tried it)', 144, '!f:tried144']));
def(308, ch('Grope your way across the dark room.', ['175', 175], ['227', 227], ['410', 410]));
def(309, to(62));
def(310, to(124));
def(311, luck(280, 95));
def(312, to(344));
def(313, to(340));
def(314, ch('Spears are hurled at you.', ['Roll for the first spear', [fn('spears314', {who:'first'})]]));
def(315, DEAD);
def(316, again(159));
def(317, to(430));
def(318, ch('A small piece of parchment in a language you do not understand.', ['Take it with you', [...TAKE('Parchment in a strange tongue'), flag('parch'), note('The parchment: when you first meet someone you would like to ask about it, turn to that reference less 20.')]], ['Leave it', []]), to(99));
def(319, ch('A door and a bell-pull.', ['Step through the door', 127], ['Tug the bell-pull', 560]));
def(320, luck(115, 39));
def(321, ch('A balding man with a brass pot.', ['Calm him and talk', 7], ['Threaten him', 192]));
def(322, to(135));
def(323, chs('The swing-rope.', 'PEP 612 HOW 785 DOC 704 KIN 797 HUF 724', ['Swing across', 165]));
def(324, to(220));
def(325, ch('Sightmasters beckon you.', ['Approach them', 568], ['Ignore them and walk on', 322]));
def(326, ate(2, 1), to(479));
def(327, to(12));
def(328, chs('A hungry Skunkbear!', 'KIN 611 DUD 788 DOZ 638 YAP 757 ZEN 686', ['Face it with your weapon', 490], ['Throw it your food and run', [{t:'prov', n:-1}, to(469)], 'prov']));
def(329, to(58));
def(330, ch('Footsteps come towards the door.', ['Smash the door into whoever comes', 446], ['Leap into the room to surprise them', 553], ['Hide quickly', 396]));
def(331, to(451));
def(332, fight(foe('Goblin Mutant', 8, 8), {rounds:6, after:128, win:497}));
def(333, end('dead', 'Bound and thrown into a cell, you have failed in your mission.'));
def(334, unflag('genie'), drop('Genie in a Bottle'), to(631));
def(335, flag('_skNext', -1), note('Ashamed: −1 Skill in your next battle.'), to(566));
def(336, to(541));
def(337, iff('st>=8', [to(356)], [to(389)]));
def(338, st(-2, 'the Birdman\'s talons'), chs('The Birdman attacks.', 'YAP 661 HOT 598 FIX 701 ZEN 778 SAP 716', ['Draw your weapon', 450]));
def(339, iff('seen:62', [to(378)], [to(522)]));
def(340, gold(20), iff('f:gave3sm', [gold(3), unflag('gave3sm'), note('Your own 3 Gold Pieces are among it.')], []), ch('Their backpack: a pouch of sand, a vial of glue and Provisions for 3 meals; a Ring of Green Metal on a finger.', ['Take everything', [...TAKE('Sand', 'Vial of Glue', 'Ring of Green Metal'), {t:'prov', n:3}]], ['Take the Provisions and the ring', [...TAKE('Ring of Green Metal'), {t:'prov', n:3}]], ['Take the Provisions only', [{t:'prov', n:3}]], ['Take only the gold', []]), to(135));
/* sections 341 to 380 */
def(341, ch('No blade touched yet. Choose your next steps.', ['262', 262], ['239', 239], ['52', 52]));
def(342, eat(2, 1), iff('f:noLibra', [to(10)], [to(439)]));
def(343, to(430));
def(344, end('dead', 'The Throben Door wipes your mind blank: your quest is over.'));
def(345, ate(2, 1), ch('Which way now?', ['The door just inside its room', 573], ['The door in the right-hand wall, back along the corridor', 517]));
def(346, fn('skunk346'));
def(347, DEAD);
def(348, to(418));
def(349, st(-1, 'a hidden blade'), ch('Choose your next few steps.', ['249', 249], ['410', 410], ['227', 227]));
def(350, ate(2, 2), flag('colletusMsg'), note('Colletus\'s message: if you will not turn back, find him at the Groaning Bridge.'), to(539));
def(351, flag('haveCrown'), item('The Crown of Kings'), chs('The Crown of Kings is in your pack!', 'ROK 637 RES 743 NAP 591 LAW 781 SIX 703', ['Leave and go carefully down the stairs', 434], ['Look in your pack for something to use', 148]));
def(352, st(-1, 'a blade'), ch('Choose your next steps.', ['223', 223], ['484', 484]));
def(353, iff(c => ['flies','trembling','shoulder','pneu','yplague','venom'].some(k => c.sf && c.sf[k]), [to(489)], [to(436)]));
def(354, iff('f:goatCave', [to(174)], [to(277)]));
def(355, ...TAKE('Black Facemask'), to(284));
def(356, ch('"You know the ZED spell!"', ['Listen to his story', 374], ['Cast your spell', 427]));
def(357, ch('Dirty living-quarters.', ['Check the walls for secret passages', 28], ['Pull out the box and open it', 248]));
def(358, to(189));
def(359, ch('Safely across. Choose your next steps.', ['52', 52], ['488', 488], ['262', 262]));
def(360, gold(4), ch('Which way on?', ['The door back along the corridor', 517], ['The door just inside its room, on the left', 573]));
def(361, ch('Your first question?', ['His favourite tortures, then where the Archmage is', 143], ['His favourite weapon, then the Crown of Kings', 199], ['Compliment his chamber, then ask about the Throben Doors', 215]));
def(362, chs('The pillory lock.', 'FAR 645 PEP 700 KID 729 DOC 768 ZAP 674', ['Smash it with your weapon', 505]));
def(363, luck(512, 296));
def(364, ch('The guards are distracted.', ['Sneak through the doorway now', 474], ['Wait', 432]));
def(365, fn('birdSwords'), gold(6), ch('Bread for two meals.', ['Eat a meal now', [ate(2, 1), {t:'prov', n:1}]], ['Take it all', [{t:'prov', n:2}]], ['Leave it', []]), to(479));
def(366, ch('Inside the cave.', ['Prepare a meal', 328, 'prov'], ['Settle down for the night', 574]));
def(367, ch('Safely across. Choose your next steps.', ['440', 440], ['223', 223]));
def(368, DEAD);
def(369, to(499));
def(370, chs('"This fellow is an impostor!"', 'MUD 605 NAP 647 DUM 790 YAZ 758 GOD 707', ['Draw your weapon', 462]));
def(371, {t:'wpnAdd', w:{n:'Hardwood Spear', atk:0, dmg:2, spear:true}}, item('Hardwood Spear'), flag('colletusCall'), note('The hardwood spear is twice as good if Colletus blesses it. The She-Satyrs\' whistle summons Colletus: where you think he is, turn to that reference less 30.'), iff('war', [to(564)], [to(435)]));
def(372, ch('She wants to lay her hands on you.', ['Let her', 353], ['Ask how she lost her sight', 388], ['Ask how to enter the keep', 535]));
def(373, ch('How much will you offer him?', ['5 Gold Pieces', 452, 'gold>=5'], ['10 Gold Pieces', 531, 'gold>=10'], ['13 Gold Pieces', 478, 'gold>=13'], ['You can offer none of these: draw your weapon', 270, 'gold<5']));
def(374, to(402));
def(375, roll('2d6', 'Roll two dice: how will the Ant Meatballs change you?', [2,2,562],[3,3,544],[4,4,524],[5,5,501],[6,6,455],[7,7,433],[8,8,409],[9,9,105],[10,10,261],[11,11,184],[12,12,315]));
def(376, ch('"Nothing in my room."', ['Believe it and leave', 550], ['Threaten it with your weapon', 482]));
def(377, to(566));
def(378, ch('These are like the dead creature in the cave.', ['Tell them of your find', 413], ['Keep quiet and see how they react', 522]));
def(379, to(344));
def(380, ch('A huge nest on a ledge.', ['Climb up to it', 530], ['Ignore it and go on', 36]));
/* sections 381 to 420 */
def(381, to(284));
def(382, ch('A small bird\'s-nest with a golden egg inside.', ['Take it with you', [...TAKE('Nest with a Golden Egg')]], ['Leave it', []]), to(310));
def(383, ch('The metal pole.', ['Reach for a sword', 331], ['Reach for an axe', 509]));
def(384, st(2, 'a night\'s rest'), fn('hungry'), ch('Stone dust and three small pebbles lie in the cave.', ['Take them', [item('Stone Dust'), fn('addPeb', {n:3})]], ['Leave them', []]), ch('The trail splits.', ['To the right, up the mountainside', 339], ['To the left, over the rope bridge', 298]));
def(385, end('dead', 'Taken to the dungeons, you will never escape.'));
def(386, DEAD);
def(387, fight(foe('Second Guard', 8, 6), {win:219}));
def(388, ch('Javinne\'s sad story.', ['Ask how best to enter the keep', 535], ['Leave her and go on', 8], ['Ask about the mongrels', 302]));
def(389, ch('"Leave magic well alone!"', ['Plan an ambush on the guard', 476], ['Wait to see if anyone wants you', 214], ['Try some magic anyway', 427]));
def(390, ch('Through the metal door to a Throben Door.', ['Follow his directions', 6], ['The door by the entrance to his room', 573]));
def(391, fight(foe('Captain of the Guards', 8, 6), {downAt:3, win:[ch('The captain is down to 3 Stamina.', ['Spare his life', 445], ['Fight to the death', [fn('capt391')]])]}));
def(392, ch('The large double doors.', ['Try a key', 185, 'key'], ['Try a password', 498]));
def(393, ch('A prisoner in the pillory begs for food.', ['Offer it some nourishment', 408, 'prov'], ['Smash the lock to free it', 362], ['Leave it and go on', 485], ['Taunt it', 431]));
def(394, ch('A guard bars your way.', ['Kill him at once with your blessed spear', 495, ['f:spearBlessed', 'has:Hardwood Spear']], ['Fight him', [fight(foe('Guard', 8, 6), {win:495})]]));
def(395, ch('It lifts its snout and speaks faintly.', ['Step closer to listen', 405], ['Leave the room', 96]));
def(396, fight(foe('Guard', 8, 6), {win:563}));
def(397, chs('A creature presses its mouth to the handle and the door opens.', 'POP 737 HUF 618 ZAP 596 BIG 773 DOP 632', ['Press your mouth to the door as it did', 483], ['Follow the right-hand wall to the corner', 529]));
def(398, st(-2, 'Pangara\'s gale'), ch('The Hydra strikes.', ['Roll for this Attack Round', [fn('hydraR', {win:84})]]));
def(399, to(150));
def(400, DEAD);
def(401, end('dead', 'Guards pour across the courtyard: you are captured.'));
def(402, flag('zedSecret'), note('You know how to control the ZED spell: when you cast it, turn to 631 in place of the reference given.'), to(427));
def(403, ch('Which way?', ['The door in the wall you passed', 517], ['Back to the crossroads and the metal door', 6]));
def(404, ch('Something roars in the small cave.', ['Enter and face it', 123], ['Try the far cave', [flag('cave534'), to(534)]]));
def(405, DEAD);
def(406, to(344));
def(407, fn('book1', {to:'1'}));
def(408, {t:'prov', n:-1}, ch('"I would sell my soul for a mouthful."', ['Talk to him', 555], ['Demand information for the food', 444], ['Join him in a meal', 520, 'prov']));
def(409, {t:'st', n:-2, init:true, why:'your trunk of a nose'}, to(448));
def(410, ch('Choose your next few steps.', ['180', 180], ['2', 2], ['175', 175]));
def(411, flag('awe411'), sk(-1, 'the sight of Mampang'), ch('The pass into Mampang.', ['Creep forwards, watching for guards', 139], ['Run through before you are seen', 67]));
def(412, st(-2, 'hairy fists'), to(508));
def(413, flag('metSatyrs'), flag('knowShimbli'), note('The dead goat-woman was Sh\'himbli.'), ch('"We thank you for this news."', ['Go with them to their village', 545], ['Decline and go on', 441]));
def(414, ch('Jann\'s advice.', ['Plan to ambush the guard', 476], ['Consider a spell to cast', 337], ['Wait to see if anyone sends for you', 214]));
def(415, to(296));
def(416, st(-2, 'a fall'), ch('A hallway.', ['The door on the right', 307], ['The door at the end (if you have not tried it)', 144, '!f:tried144'], ['Back to the archway: the double doors', 253], ['Back to the archway: the door opposite', 493]));
def(417, ...TAKE('Blood Candle', 'Candle'), to(310));
def(418, end('dead', 'Locked in the pillory, you will die in his place.'));
def(419, ch('The other caves.', ['The smallest cave', 222, '!seen:222'], ['The middle cave', 136, '!seen:136'], ['Settle for this one', [flag('goatCave'), to(293)]]));
def(420, DEAD);
/* sections 421 to 460 */
def(421, ch('"Ten-up": 2 Gold Pieces each into the kitty.', ['Play', 481, 'gold>=2'], ['You can\'t, or won\'t', 164]));
def(422, ch('"You asked for the cook. What do you want?"', ['Ask for something to eat', 26], ['Say the guards will soon need feeding, and leave', 448]));
def(423, to(385));
def(424, DEAD);
def(425, ch('Across the courtyard.', ['The bundle of rags to your left', 233], ['The familiar creatures to your right', 325], ['Straight ahead', 135]));
def(426, to(124));
def(427, chs('Choose your spell.', 'ZEN 710 NIP 666 FAL 694 ZED 753 DUM 601', ['You know none of these: plan the ambush', 476], ['You know none of these: wait', 214]));
def(428, ch('Valignya the miser and his Jaguar.', ['Throw him 1 Gold Piece for information', 542, 'gold>=1'], ['Ask his name and business', 42], ['Say he needs a hired sword', 94]));
def(429, ch('"Where is your home?"', ['Analand', 578], ['Kharé', 326]));
def(430, chs('Guards!', 'FAL 712 GOB 646 YOB 789 YAZ 721 FIX 655', ['Face them with your weapon', 394]));
def(431, to(485));
def(432, ch('Four guards look out at the pass.', ['Drop to the ground now', 572], ['Another plan', 50]));
def(433, to(448));
def(434, to(430));
def(435, fn('bag435'), to(441));
def(436, flag('knowSchinn'), note('Loyalist Birdmen talk only of their fathers; Samaritans of Schinn honour their mothers.'), lk(2), ch('What next?', ['Ask about her and how she became a beggar', 388], ['Ask how to enter the keep', 535]));
def(437, to(137));
def(438, roll('2d6', 'The ZED spell: roll two dice', [2,2,447],[3,3,518],[4,4,733],[5,5,30],[6,6,75],[7,7,229],[8,8,631],[9,9,579],[10,10,407],[11,11,500],[12,12,420]));
def(439, flag('pw92'), note('Libra\'s password for a secret door: when you wish to use it, turn to that reference less 92.'), iff('f:goatCave', [to(147)], [to(113)]));
def(440, ch('No blade touched yet. Choose your next steps.', ['484', 484], ['223', 223]));
def(441, ch('A sheltered alcove.', ['Rest and eat', 350, 'prov'], ['Go on', 539]));
def(442, fight(foe('Mucalytic', 8, 9), {loseWounds:3, lose:576, win:163}));
def(443, fn('debris443'), gold(5), ch('Which way?', ['The door opposite the one you came in by', 263], ['The door in the other wall', 547]));
def(444, ch('"Release me from this pillory."', ['Offer to release him', 362], ['Leave him where he is', 485]));
def(445, ...TAKE('Key (17)'), note('Key 17 opens the Throben Doors at the foot of the Archmage\'s tower: there, turn to that reference less 17.'), to(463));
def(446, flag('adv446'), chs('You smash the door into a guard.', 'YAZ 688 RAP 738 GUM 756 RAZ 765 RES 641', ['Fight the guards', 453]));
def(447, DEAD);
def(448, to(236));
def(449, fight([foe('First Guard', 7, 8), foe('Second Guard', 7, 7)], {mode:'seq', win:401}));
def(450, fight(foe('Birdman', 9, 11), {win:543}));
def(451, st(-2, 'the magnet'), fn('magnet451'), to(397));
def(452, chs('"I think I will kill you first."', 'POP 651 ZIP 619 NIF 709 TEL 592 SUN 691', ['Draw your weapon', 270]));
def(453, fn('guards453'));
def(454, fn('door454'));
def(455, flag('reptile'), note('A deadly fear of reptiles: meet one, and you drop dead on sight.'), to(448));
def(456, luck(441, 545));
def(457, to(425));
def(458, st(-2, 'Glantanka\'s light'), ch('The Hydra strikes.', ['Roll for this Attack Round', [fn('hydraR', {win:398})]]));
def(459, iff(c => +c.gold > 5 || (+c.gold === 5 && (((c.sf||{}).rul||{}).g459==='b')), [to(45)], [to(246)]));
def(460, fn('sharpen'), to(81));
/* sections 461 to 500 */
def(461, chs('"The Analander! Capture the cockroach!"', 'FOG 613 HOW 711 RAZ 732 TEL 670 POP 784', ['Face them with your weapon', 449]));
def(462, fight([foe('First Birdman', 8, 10), foe('Second Birdman', 9, 8), foe('Third Birdman', 8, 9)], {mode:'seq', win:365}));
def(463, to(580));
def(464, ch('A blubbery creature cups its ear.', ['Try to talk to it', 395], ['Prepare to fight it', 516], ['Look at the flask at your foot', 11]));
def(465, ch('A round empty room, with a staircase.', ['Look around', 355], ['Cross to the staircase', 381], ['Try the other door', 37]));
def(466, ch('"Leave without delay!"', ['Go back down the corridor', 403], ['Draw your weapon', 360]));
def(467, ch('The courtyard comes to life.', ['Go on towards the group that points at you', 325], ['Bear left towards a pillory', 393], ['Pass on their left, towards another group', 109]));
def(468, note('The room is drawn facing 375 in the book: there may be a clue in it.'), ch('"Have you lost your tongue?"', ['Say you have a message for the Archmage', 201], ['Say you have sworn to destroy the evil here', 122], ['Offer him something from your pack', 232]));
def(469, ch('The Skunkbear stays in its cave.', ['Try the smallest cave', 404], ['Try the other cave', [flag('cave534'), to(534)]]));
def(470, ch('"Touch not that handle!"', ['Try the handle regardless', 220], ['Step back and think', 265]));
def(471, ch('"What are you doing in the Fortress?"', ['Tell them of your mission', 170], ['Say you need an escort further into the keep', 89]));
def(472, ch('Bolted fast.', ['Try the other door in the wall', 493], ['Another plan', 193]));
def(473, fn('nylock473'));
def(474, chs('Four guards surround you.', 'DUM 718 WOK 636 DIM 656 FOG 766 TEL 599', ['Attack them', 40]));
def(475, fight(foe('Mucalytic', 8, 9), {loseWounds:3, lose:576, win:443}));
def(476, ch('A guard brings your meal.', ['Attack the guard', 142], ['Eat and wait', 177]));
def(477, DEAD);
def(478, to(270));
def(479, ch('A T-junction.', ['Left, to the metal door under the noose', 6], ['Right: the wooden door on the left', 517], ['Right: the half-open door with the bell-pull', 319]));
def(480, ch('It wants to whisper in your ear.', ['Let it come close', 386], ['Warn it off and cross the room', 515]));
def(481, fn('tenup'));
def(482, to(360));
def(483, end('dead', 'The Throben Door wipes your mind blank: your quest is over.'));
def(484, DEAD);
def(485, ch('Four guards throw things at the wall.', ['Head towards them', 532], ['Walk out towards a ragged shape on the ground', 233]));
def(486, to(430));
def(487, fn('guards487'));
def(488, ch('Choose your next few steps.', ['52', 52], ['341', 341]));
def(489, {t:'cure', x:'Javinne draws the disease out of you.'}, fn('cureAll'), to(436));
def(490, fight(foe('Skunkbear', 7, 6), {winWounds:1, win:[ch('You have hit it once.', ['Escape from the cave', 469], ['Fight on', [fn('skunk490')]])]}));
def(491, to(296));
def(492, ch('Kitchen noises.', ['Enter the room', 179], ['Try the door on the left', 565]));
def(493, ch('Guards talking behind the door.', ['Burst in to surprise them', 553], ['Listen at the doorway', 330], ['Hide in the doorway opposite', 206], ['Go for the large double doors', 253]));
def(494, fn('nylock494'));
def(495, end('dead', 'There is always another guard: your strength runs out at last.'));
def(496, ch('A second guard comes out.', ['Drop quietly and step through the doorway', 556], ['Wait for more', 364]));
def(497, to(426));
def(498, ch('Which password will you whisper?', ['Alaralatanalara', 32], ['Alaralamalatana', 312], ['Alaralaramalana', 157], ['None of these', 379]));
def(499, chs('The god-headed Hydra rises.', 'GOD 603 ZEN 777 MUD 734 HOT 623 BIG 689', ['Pull out your weapon and attack', 65], ['Wait for the other heads to form', 49]));
def(500, fn('book1', {book:'sor2', to:'254'}));
/* sections 501 to 540 */
def(501, flag('noSpells'), {t:'flag', k:'mageLost', v:true}, fn('forgetSpells'), to(448));
def(502, chs('Two swords and an axe at the foot of the pole.', 'SUS 754 DOC 653 TEL 616 HUF 779 PEP 723', ['Step forwards to look at the weapons', 383], ['Ignore them and go to the double doors', 397]));
def(503, ch('Sh\'houri offers you the genie\'s bottle without payment.', ['Take it', [...TAKE('Genie in a Bottle'), flag('genie'), note('The genie: once only, at the place marked ** in the book, turn to that reference less 80.')]], ['Leave it', []]), to(441));
def(504, iff('f:quick681', [ch('The statue charges into your quicksand.', ['It is slowed: as if Lucky (turn to 329)', 329])], [luck(329, 255, 'The statue charges: Test your Luck')]));
def(505, fn('lock505'));
def(506, ch('It bows its head, waiting.', ['Order it to show you the best way into the inner keep', 390], ['Order it to find you food', 345], ['Ask what it has in its room', 376]));
def(507, ch('A roomy cave.', ['Explore its dark depths', 268], ['Settle down, perhaps to eat', 366], ['Stretch out and sleep', 574]));
def(508, note('The room is drawn facing 375 in the book: study it, there may be a clue.'), ch('"We must question our prisoner."', ['Say you have a private message for the Archmage', 43], ['Say you have come to destroy the evil here', 122], ['Offer him something from your pack as a bribe', 232]));
def(509, to(451));
def(510, fight([foe('First Black Elf', 7, 6), foe('Second Black Elf', 7, 7), foe('Third Black Elf', 6, 6)], {mode:'seq', win:566}));
def(511, ch('Three Birdmen step towards you.', ['Rush back out into the passage', 74], ['Joke that their mothers must be proud of them', 567], ['Offer them something from your pack', 279]));
def(512, st(-4, 'a strained ankle'), luck(25, 296, 'Test your Luck again'));
def(513, chs('The Birdman wheels to attack again.', 'FIX 701 ZEN 778 HOT 598 SAP 716 YAP 661', ['Fight with your weapon', 450]));
def(514, to(81));
def(515, chs('It swipes at you.', 'KIN 744 DIM 609 DOZ 715 RAP 780 NIF 665', ['Draw your sword and attack', 475]));
def(516, chs('It senses you mean harm.', 'DUD 633 PEP 606 ROK 675 SUN 740 SAP 762', ['Draw your weapon', 442]));
def(517, chs('A dozen mutant Goblins.', 'TEL 728 NIP 622 FOG 677 KID 698 SUN 799', ['Draw your weapon and march across', 56], ['Race for the far door', 571]));
def(518, fn('book1', {book:'sor2', to:'110'}));
def(519, ch('"What do you want here?"', ['The door on the left', 18], ['Make him let you through the door on the right', 221]));
def(520, ate(2, 1), to(485));
def(521, again(561));
def(522, chs('"Step forwards, puny human."', 'PEP 746 DIM 772 GAK 685 JIG 760 SUS 620', ['Do as she says', 244], ['Draw your weapon and trade insults', 188]));
def(523, ch('Something blubbery stirs.', ['Wait and see what it is', 464], ['Leave the room quickly', 96]));
def(524, fn('initSk', {n:-2, both:true}), st(-3, 'your bulk'), to(448));
def(525, drop('Parchment in a strange tongue'), unflag('parch'), flag('bagFree'), to(371));
def(526, ...TAKE('Silver Whistle'), to(800));
def(527, to(479));
def(528, ch('"Our good advice will cost you 3 Gold Pieces."', ['Accept', 459], ['Say you need no help', 181]));
def(529, to(508));
def(530, ch('A huge eyrie.', ['Search its hiding-places', 477], ['Climb back down and go on', 36]));
def(531, ch('"What do you want to know?"', ['Compliment his chamber, then ask about the Throben Doors', [gold(-10), to(215)]], ['His favourite torture, then where the Archmage is', [gold(-10), to(143)]]));
def(532, ch('Three guards want you to make up the numbers.', ['See what they are playing', 461], ['Say you are too busy', 294]));
def(533, to(15));
def(534, ch('A still figure inside, with a long mane.', ['Call out to it', 309], ['Rush in and attack', 202], ['Leave it and look elsewhere', 169]));
def(535, to(8));
def(536, chs('They spring up to attack.', 'NAP 727 MAG 793 HOW 614 NIF 671 POP 775', ['Draw your sword', 510]));
def(537, iff('has:Tinpang Holy Water', [drop('Tinpang Holy Water')], [drop('Holy Water')]), to(526));
def(538, ch('The inner keep.', ['Left, past the Birdmen', 565], ['Right, to the steaming door', 492]));
def(539, ch('Two ways on.', ['Follow the trail', 59], ['The swing-rope over the crevasse', 323]));
def(540, DEAD);
/* sections 541 to 581 */
def(541, DEAD);
def(542, pay(1), ch('"Perhaps a little tea?"', ['Drink tea with him', 238], ['Say you are not thirsty', 292]));
def(543, to(441));
def(544, st(-2, 'the growing arm'), flag('thirdArm'), note('A third arm: you fight with two weapons now. Each round your second weapon may strike too.'), to(448));
def(545, ch('Sh\'houri\'s cave.', ['Tell her of your journey and the world outside', 371], ['Tell her of Sh\'himbli, if you know who that is', 354, 'f:knowShimbli'], ['Wait to see what she asks', 29]));
def(546, ch('Try a password on the wall?', ['Alaralatanalara', 317], ['Ganthankamonta', 343], ['Neither', 486]));
def(547, to(263));
def(548, fight(foe('Jaguar', 8, 7), {spare:{at:2, label:'Hold it off without killing it', to:A(205)}, win:146}));
def(549, to(12));
def(550, ch('The creature watches you.', ['Back to the door along the passage', 517], ['The door just inside its room', 573]));
def(551, chs('A landslide is coming!', 'NIF 624 HUF 731 ZIP 654 WAL 751 ROK 617', ['Rush ahead to beat it', 368], ['Leap the crevasse back to the old trail', 400]));
def(552, to(4));
def(553, flag('adv553'), chs('Two guards stumble to their feet.', 'RAP 738 RES 641 YAZ 688 RAZ 765 GUM 756', ['Fight the guards', 453]));
def(554, ch('Choose your next few steps.', ['249', 249], ['227', 227], ['100', 100]));
def(555, ch('He will say no more.', ['Offer to release him', 362], ['Threaten him', 444]));
def(556, chs('Four guards surround you.', 'WOK 636 DUM 718 FOG 766 TEL 599 DIM 656', ['Attack them', 40]));
def(557, chs('The Ogre cracks his whip.', 'POP 676 ZIP 619 SUN 770 TEL 592 NIF 709', ['Draw your weapon', 270]));
def(558, to(384));
def(559, ch('The creature lies still.', ['Search the room', 51], ['Leave straight away', 96]));
def(560, ch('A hairless face snaps at you.', ['Apologize', 466], ['Snarl back', 506]));
def(561, chs('"What say I give it to you now and you be gone?"', 'GOB 730 MAG 687 FIX 786 KID 706 WOK 650', ['Accept and ask for the Crown', 138], ['Draw your weapon and fight him', 162]));
def(562, DEAD);
def(563, fight(foe('Second Guard', 7, 7), {win:[ch('Which way?', ['Look round the room', 44], ['Head for the double doors', 176])]}));
def(564, fn('fruit564'));
def(565, fn('swordStand'), ch('Voices: someone is coming!', ['Hide behind the nearest door on the left', 161], ['The nearest door on the right', 511]));
def(566, ch('Out into the archway.', ['The double doors ahead', 472], ['The door across the way', 493]));
def(567, chs('"We were taught by our fathers."', 'YAZ 758 MUD 605 DUM 790 GOD 707 NAP 647', ['Keep talking', 471], ['Draw your weapon', 462]));
def(568, ch('"Put on this tunic."', ['Put it on', 104], ['Your caution forbids it', 131], ['Attack them quickly', 90]));
def(569, to(215));
def(570, to(12));
def(571, to(332));
def(572, to(129));
def(573, ch('A tower across a courtyard.', ['The door in the left-hand wall', 517], ['The door at the end of the corridor', 194]));
def(574, DEAD);
def(575, DEAD);
def(576, DEAD);
def(577, end('dead', 'Birdmen and portcullises close in: you have failed.'));
def(578, ch('"Have you any interest in this treasure?"', ['Say no, and ask for news of the Archmage', 68], ['Admit your interest and ask why', 82]));
def(579, fn('book1', {book:'sor3', to:'136'}));
def(580, chs('A marble chamber with a statue on a plinth.', 'SUN 705 FAL 595 SAP 659 MUD 719 ROK 771', ['Walk carefully across to the double doors', 504]));
def(581, to(552));
/* sections 582 to 640 */
def(582, cost(4), to(351));
def(583, to(18));
def(584, cost(1), iff('has:Ring of Green Metal', [to(12)], [to(769)]));
def(585, again(98));
def(586, ch('What next?', ['Investigate the weapons at the pole', 383], ['Advance to the double doors', 397], ['The door in the corner of the wall', 519]));
def(587, cost(1), iff('heal', [fn('potUse'), {t:'restore', a:['st']}]), to(245));
def(588, cost(1), iff('has:Cloth Skullcap', [to(787)], [st(-2, 'a Sightmaster\'s blow'), to(110)]));
def(589, ch('Two Jib-Jibs scurry away. The cave is yours.', ['Eat a meal', 99], ['Explore the back of the cave', 14], ['Settle down to sleep', 384]));
def(590, cost(1), iff('has:Pebbles', [to(769)], [st(-2, 'the Red-Eyes'), to(225)]));
def(591, cost(1), again(351));
def(592, cost(1), iff('has:Cloth Skullcap', [to(569)], [st(-2, 'the Ogre'), to(270)]));
def(593, cost(1), iff('has:Ring of Green Metal', [to(463)], [st(-2, 'the guards'), to(145)]));
def(594, cost(2), dice('1d6', 'r594', 'Roll one die'), iff('n:r594=6', [to(533)], [to(583)]));
def(595, cost(2), to(504));
def(596, cost(4), again(397));
def(597, cost(1), drop('Sand'), to(65));
def(598, cost(4), to(543));
def(599, cost(1), iff('has:Cloth Skullcap', [], [st(-2, 'the guards')]), to(40));
def(600, to(425));
def(601, cost(2), again(427));
def(602, cost(1), iff('has:Medicinal Potion', [drop('Medicinal Potion'), st(2, 'a sip of the potion'), flag('cook602')], [st(-2, 'the cleaver')]), to(281));
def(603, cost(1), to(65));
def(604, cost(2), ch('Safe from a fall.', ['Jump out of the window', 575], ['Think again', [again(98)]]));
def(605, cost(1), iff('has:Sand', [end('dead', 'The Birdmen drop you into your own quicksand.')], [st(-2, 'the Birdmen'), to(462)]));
def(606, cost(1), iff('has:Potion of Fire Water', [drop('Potion of Fire Water'), to(442)], [again(516)]));
def(607, cost(1), iff('has:Orb of Crystal', [to(796)], [again(123)]));
def(608, to(172));
def(609, cost(2), st(-1, 'an arm in the chest'), to(386));
def(610, drop('Bamboo Flute'), to(145));
def(611, cost(1), iff('has:Gold-Backed Mirror', [to(663)], [st(-2, 'the Skunkbear'), to(490)]));
def(612, cost(1), iff('has:Potion of Fire Water', [to(678)], [again(323)]));
def(613, cost(2), st(-2, 'the first guard'), to(449));
def(614, cost(2), to(510));
def(615, ch('The Orb shows the metal pole in the courtyard.', ['Try the door on the left', 493], ['Try the door on the right', 206], ['Try something else from your pack on the doors', 31]));
def(616, cost(1), to(383));
def(617, cost(1), st(-2, 'falling rocks'), to(368));
def(618, cost(1), ch('The doors will not budge.', ['Copy the creature at the doors', 483], ['The door in the corner of the courtyard', 519]));
def(619, cost(1), iff('has:Ring of Green Metal', [], [st(-2, 'the Ogre')]), to(270));
def(620, cost(2), ch('They grow impatient.', ['Step forwards with your hands raised', 244], ['Bluff it out', 188]));
def(621, cost(1), iff('has:Brass Pendulum', [to(759)], [again(160)]));
def(622, cost(1), iff('has:Yellow Powder', [to(332)], [to(571)]));
def(623, cost(4), to(305));
def(624, cost(1), iff('has:Nose Plugs', [to(368)], [st(-2, 'the stench'), to(400)]));
def(625, ch('The Jib-Jib flees. The cave is yours.', ['Eat a meal', 99], ['Explore the back of the cave', 14], ['Settle down to sleep', 384]));
def(626, cost(1), iff('has:Giant\'s Tooth', [drop('Giant\'s Tooth'), to(245)], [again(79)]));
def(627, cost(1), iff('has:Yellow Powder', [ch('You move at incredible speed.', ['Escape from the Sightmasters', 135], ['Fight them, +3 to your Attack Strength', [flag('fast627'), to(110)]])], [st(-2, 'the leading Sightmaster'), to(110)]));
def(628, cost(1), iff('has:Holy Water', [drop('Holy Water'), to(608)], [to(172)]));
def(629, DEAD);
def(630, cost(1), iff('has:Beeswax', [flag('wax630'), fn('wax630')]), again(221));
def(631, to(321));
def(632, cost(2), ch('Did the spell work?', ['Try the handle', 344], ['Choose again', [again(397)]]));
def(633, cost(2), ch('Your illusory treasure.', ['Give up: choose again', [again(516)]], ['Listen to what it says', 405]));
def(634, to(301));
def(635, cost(1), iff('has:Medicinal Potion', [drop('Medicinal Potion'), {t:'restore', a:['st']}]), again(123));
def(636, cost(1), iff('gold>=1', [gold(-1), note('The Gold Piece becomes an invisible shield.'), flag('shield636'), to(40)], [st(-2, 'the guards'), to(40)]));
def(637, cost(1), again(351));
def(638, cost(2), ch('The Skunkbear moves very slowly.', ['Escape', 469], ['Fight it, at 3 less Skill', [flag('slow638'), to(490)]]));
def(639, cost(1), iff('has:Cloth Skullcap', [to(600)], [st(-2, 'the Red-Eyes'), to(769)]));
def(640, cost(1), iff('has:Orb of Crystal', [to(615)], [again(193)]));
/* sections 641 to 700 */
def(641, cost(1), st(-3, 'the guards attack'), to(453));
def(642, cost(1), iff('has:Bamboo Flute', [to(610)], [st(-2, 'the guards'), to(145)]));
def(643, cost(2), to(304));
def(644, cost(1), to(15));
def(645, cost(1), iff('has:Orb of Crystal', [to(792)], [again(362)]));
def(646, iff('teeth', [fn('teeth646')], [st(-2, 'the guard\'s sword'), to(394)]));
def(647, cost(1), iff('has:Brass Pendulum', [to(462)], [to(74)]));
def(648, to(586));
def(649, cost(2), ch('The spell turns you from these doors.', ['Follow its advice', 493], ['Hold something against the door', 31], ['Try the other door', 206]));
def(650, cost(1), iff('gold>=1', [gold(-1), note('The Gold Piece becomes an invisible shield.'), flag('shield650')]), to(162));
def(651, cost(1), iff('has:Pebbles', [fn('pebOgre', {back:'452'})], [again(452)]));
def(652, cost(2), lose(1, {only:'spell', q:'Choose the artefact you turn into false treasure'}), to(20));
def(653, cost(1), iff('has:Medicinal Potion', [drop('Medicinal Potion'), {t:'restore', a:['st']}]), again(502));
def(654, cost(1), iff('has:Ring of Green Metal', [to(400)], [st(-3, 'the rock shower'), to(368)]));
def(655, cost(1), iff('staff', [to(495)], [st(-2, 'the guard'), to(394)]));
def(656, cost(2), ch('Which guard will you cast your spell on?', ['The first (Skill 7, Stamina 7)', [fn('g656', {k:0})]], ['The second (Skill 6, Stamina 7)', [fn('g656', {k:1})]], ['The third (Skill 7, Stamina 8)', [fn('g656', {k:2})]], ['The fourth (Skill 8, Stamina 7)', [fn('g656', {k:3})]]));
def(657, cost(2), st(-2, 'a graze'), to(110));
def(658, cost(1), iff('has:Galehorn', [to(245)], [again(79)]));
def(659, cost(2), flag('demor659'), to(504));
def(660, cost(4), to(425));
def(661, cost(1), iff('has:Green-Haired Wig', [], [st(-3, 'the Birdman')]), to(450));
def(662, cost(4), to(112));
def(663, st(-4, 'a double dose of stench'), to(469));
def(664, cost(1), iff('has:Pearl Ring', [to(159)], [st(-2, 'the Red-Eyes'), to(769)]));
def(665, cost(1), iff('has:Nose Plugs', [], [st(-3, 'the stench')]), to(443));
def(666, cost(1), iff('has:Yellow Powder', [to(714)], [again(427)]));
def(667, cost(1), to(304));
def(668, cost(1), iff('has:Bracelet of Bone', [to(448)], [st(-2, 'the Hobgoblin'), to(281)]));
def(669, cost(1), iff('has:Gold-Backed Mirror', [to(589)], [again(123)]));
def(670, cost(1), iff('has:Cloth Skullcap', [], [st(-2, 'the guards')]), to(449));
def(671, cost(1), iff('has:Nose Plugs', [to(566)], [st(-3, 'the stench'), to(510)]));
def(672, cost(1), to(15));
def(673, cost(1), iff('has:Yellow Powder', [to(585)], [again(98)]));
def(674, cost(4), to(348));
def(675, cost(1), iff('has:Stone Dust', [drop('Stone Dust'), ch('It turns to stone.', ['Search the room', 51], ['Leave quickly', 96])], [to(442)]));
def(676, cost(1), iff('has:Pebbles', [fn('pebOgre', {back:'557'})], [again(557)]));
def(677, cost(2), to(426));
def(678, drop('Potion of Fire Water'), note('The rope snaps in your hand.'), to(59));
def(679, cost(2), ch('Which of your captors will you confuse?', ['The first guard', [fight(foe('Second Guard', 7, 7), {win:[fight(foe('Captain of the Guards', 8, 9), {downAt:6, win:[ch('The captain is down to 6 Stamina.', ['Spare his life', 347], ['Fight on', 391])]})]})]], ['The second guard', [fight(foe('First Guard', 8, 7), {win:[fight(foe('Captain of the Guards', 8, 9), {downAt:6, win:[ch('The captain is down to 6 Stamina.', ['Spare his life', 347], ['Fight on', 391])]})]})]], ['The captain', [fight([foe('First Guard', 8, 7), foe('Second Guard', 7, 7)], {mode:'all', win:[note('With his guards dead, the captain comes to his senses.'), fight(foe('Captain of the Guards', 8, 9), {downAt:6, win:[ch('The captain is down to 6 Stamina.', ['Spare his life', 347], ['Fight on', 391])]})]})]]));
def(680, ch('The Orb shows a candle carried safely across a dark room.', ['Offer him something from your pack', 66], ['Leap across the table at him', 205]));
def(681, drop('Sand'), flag('quick681'), note('Your quicksand slows the statue: when you are told to Test your Luck as it charges, you may turn to 329 as if Lucky.'), to(504));
def(682, cost(2), to(15));
def(683, cost(4), to(351));
def(684, to(56));
def(685, cost(1), iff('has:Black Facemask', [to(441)], [st(-2, 'a spear'), again(522)]));
def(686, cost(1), iff('has:Jewel-Studded Medallion', [st(-2, 'the Skunkbear\'s claw'), to(469)], [st(-3, 'the Skunkbear'), to(490)]));
def(687, cost(2), to(552));
def(688, cost(1), iff('has:Pearl Ring', [to(176)], [st(-2, 'a guard\'s blow'), to(453)]));
def(689, cost(2), flag('big689'), to(65));
def(690, cost(2), to(281));
def(691, cost(1), iff('has:Sun Jewel', [again(452)], [st(-2, 'the Ogre'), to(270)]));
def(692, to(172));
def(693, cost(2), again(160));
def(694, cost(2), ch('Safe from a fall.', ['Jump out of the window', 575], ['Think again', [again(427)]]));
def(695, cost(4), to(769));
def(696, cost(1), iff('has:Jewel-Studded Medallion', [to(585)], [again(98)]));
def(697, cost(1), iff('has:Green-Haired Wig', [to(625)], [again(123)]));
def(698, cost(1), to(332));
def(699, cost(2), st(-2, 'a Sightmaster\'s blow'), to(110));
def(700, cost(1), iff('has:Potion of Fire Water', [drop('Potion of Fire Water'), to(348)], [to(505)]));
/* sections 701 to 760 */
def(701, cost(1), iff('staff', [], [st(-2, 'the Birdman\'s talons')]), to(450));
def(702, cost(2), to(112));
def(703, cost(2), again(351));
def(704, cost(1), iff('heal', [fn('potUse'), {t:'restore', a:['st']}]), again(323));
def(705, cost(1), iff('has:Sun Jewel', [to(504)], [again(580)]));
def(706, cost(1), to(552));
def(707, cost(1), iff('has:Jewel of Gold', [to(479)], [st(-3, 'the Birdmen'), to(462)]));
def(708, cost(1), to(769));
def(709, cost(1), iff('has:Nose Plugs', [], [st(-3, 'the stench')]), flag('fireSecret'), note('The Ogre\'s secret: the fire beyond the double doors is an illusion.'), to(230));
def(710, cost(1), iff('has:Jewel-Studded Medallion', [to(714)], [again(427)]));
def(711, cost(2), to(449));
def(712, cost(2), to(394));
def(713, to(245));
def(714, ch('Nothing happens.', ['Plan an ambush for the guard with the food', 476], ['Wait to be summoned', 214]));
def(715, cost(2), fight(foe('Mucalytic', 4, 9), {loseWounds:3, lose:576, win:443}));
def(716, cost(2), to(441));
def(717, cost(1), iff('has:Black Facemask', [to(692)], [to(172)]));
def(718, cost(4), ch('Which guard will you cast your spell on?', ['The first (Skill 7, Stamina 7)', [fn('g656', {k:0, no:1})]], ['The second (Skill 6, Stamina 7)', [fn('g656', {k:1, no:1})]], ['The third (Skill 7, Stamina 8)', [fn('g656', {k:2, no:1})]], ['The fourth (Skill 8, Stamina 7)', [fn('g656', {k:3, no:1})]]));
def(719, cost(1), iff('has:Sand', [to(681)], [again(580)]));
def(720, DEAD);
def(721, cost(1), iff('has:Pearl Ring', [to(495)], [st(-2, 'the guard'), to(394)]));
def(722, cost(1), to(145));
def(723, cost(1), iff('has:Potion of Fire Water', [drop('Potion of Fire Water'), to(586)], [to(383)]));
def(724, cost(1), iff('has:Galehorn', [ch('The rope seems safe.', ['Swing across', 165], ['Go on down the path', 59])], [to(165)]));
def(725, cost(1), iff('has:Ring of Green Metal', [to(585)], [again(98)]));
def(726, cost(2), lose(1, {q:'Choose what you turn into false treasure'}), to(281));
def(727, cost(1), st(-2, 'the first blow'), to(510));
def(728, cost(1), iff('has:Cloth Skullcap', [to(684)], [to(571)]));
def(729, cost(1), again(362));
def(730, iff('teeth', [fn('teeth730')], [to(552)]));
def(731, cost(1), iff('has:Galehorn', [to(400)], [st(-2, 'falling rocks'), to(368)]));
def(732, cost(1), iff('has:Beeswax', [flag('wax732'), to(449)], [st(-2, 'the first guard'), to(449)]));
def(733, fn('book1', {book:'sor3', to:'48'}));
def(734, cost(1), iff('has:Sand', [to(597)], [again(499)]));
def(735, cost(1), iff('has:Orb of Crystal', [to(680)], [again(160)]));
def(736, cost(1), to(304));
def(737, cost(1), iff('has:Pebbles', [fn('peb737'), to(519)], [to(483)]));
def(738, cost(1), iff('has:Green-Haired Wig', [ch('They will let you go to the double doors.', ['Go to the double doors', 176], ['Fight them', 453])], [st(-2, 'the guards'), to(453)]));
def(739, cost(2), st(-2, 'the Sightmasters'), to(110));
def(740, cost(1), iff('has:Sun Jewel', [ch('The creature whimpers in the corner.', ['Step over and listen', 405], ['Stay still, holding up the Jewel', 559])], [to(442)]));
def(741, cost(1), iff('has:Ring of Green Metal', [ch('You are by the door you passed on the left.', ['Open it and enter', 206], ['Go back to the doors', 253])], [to(31)]));
def(742, cost(1), iff('has:Orb of Crystal', [to(713)], [again(79)]));
def(743, iff('has:Holy Water|has:Tinpang Holy Water', [to(537)], [again(351)]));
def(744, cost(1), iff('has:Gold-Backed Mirror', [drop('Gold-Backed Mirror'), to(475)], [st(-2, 'a blow in the side'), again(515)]));
def(745, cost(1), iff('has:Sun Jewel', [to(225)], [to(769)]));
def(746, cost(1), iff('has:Potion of Fire Water', [drop('Potion of Fire Water'), to(441)], [st(-2, 'a spear'), again(522)]));
def(747, cost(1), iff('has:Jewel of Gold', [to(634)], [to(145)]));
def(748, cost(1), iff('has:Gold-Backed Mirror', [fn('mirror748')], [to(769)]));
def(749, cost(1), to(304));
def(750, cost(1), to(53));
def(751, cost(4), to(411));
def(752, cost(1), iff('has:Sun Jewel', [again(251)], [st(-2, 'the Ogre'), to(270)]));
def(753, cost(7), note('Jann dies as the ZED spell breaks his defences.'), iff('f:zedSecret', [to(631)], [to(438)]));
def(754, cost(2), to(586));
def(755, cost(1), iff('has:Gold-Backed Mirror', [to(629)], [st(-2, 'the cleaver'), to(281)]));
def(756, cost(1), iff('has:Vial of Glue', [drop('Vial of Glue')], [st(-2, 'the guards')]), to(453));
def(757, cost(1), iff('has:Green-Haired Wig', [ch('It wants you out of its home.', ['Leave it in peace', 469], ['Fight it', 490])], [st(-2, 'the Skunkbear'), to(490)]));
def(758, cost(1), iff('has:Pearl Ring', [luck(479, 462)], [st(-2, 'the Birdmen'), to(462)]));
def(759, gold(10), flag('pw276'), note('Valignya\'s book shows the password by the double doors: "Alaralatanalara".'), to(141));
def(760, cost(1), iff('has:Bamboo Flute', [to(441)], [st(-3, 'a spear'), again(522)]));
/* sections 761 to 800 */
def(761, cost(1), to(31));
def(762, cost(2), to(442));
def(763, cost(1), iff('has:Nose Plugs', [], [st(-3, 'the stench')]), ch('He holds a scented handkerchief to his nose.', ['Leap across the table and attack', 205], ['Offer him something from your pack', 66]));
def(764, to(426));
def(765, cost(1), iff('has:Beeswax', [flag('wax765'), to(453)], [st(-2, 'a guard\'s blow'), to(453)]));
def(766, cost(2), st(-2, 'a guard\'s sword'), to(40));
def(767, cost(4), again(98));
def(768, cost(1), iff('has:Medicinal Potion', [drop('Medicinal Potion'), {t:'restore', a:['st']}]), again(362));
def(769, DEAD);
def(770, cost(1), iff('has:Sun Jewel', [again(557)], [st(-2, 'the Ogre'), to(270)]));
def(771, cost(1), iff('has:Stone Dust', [drop('Stone Dust'), to(504)], [again(580)]));
def(772, cost(2), st(-2, 'a shower of pebbles'), to(441));
def(773, cost(2), ch('You are Giant-sized.', ['Grip the handle and shove', 344], ['Imitate the creature you saw', 483]));
def(774, cost(2), to(486));
def(775, cost(1), iff('has:Pebbles', [fn('pebElves')], [st(-2, 'the Elves'), to(510)]));
def(776, cost(1), iff('has:Medicinal Potion', [drop('Medicinal Potion'), {t:'restore', a:['st']}]), again(193));
def(777, cost(1), iff('has:Jewel-Studded Medallion', [to(65)], [again(499)]));
def(778, cost(1), iff('has:Jewel-Studded Medallion', [], [st(-2, 'the Birdman')]), to(450));
def(779, cost(1), iff('has:Galehorn', [to(648)], [to(383)]));
def(780, cost(1), iff('has:Green-Haired Wig', [to(386)], [st(-2, 'its blow'), again(515)]));
def(781, cost(4), again(351));
def(782, cost(2), again(123));
def(783, cost(4), st(-2, 'something prickly'), to(18));
def(784, cost(1), iff('has:Pebbles', [fn('pebGuards')], [to(449)]));
def(785, cost(2), ch('Your hand glows hot on the rope.', ['Swing across', 165], ['Go on along the trail', 59]));
def(786, cost(1), iff('staff', [to(552)], [to(162)]));
def(787, flag('tel787'), note('You read the first Sightmaster\'s mind: he cannot hit you. When he falls you may cast again on the next (1 Stamina each time).'), ch('When each Sightmaster falls, will you cast the spell again on the next?', ['Yes, each time (1 Stamina each)', [flag('tel787all'), to(110)]], ['No, only the first', [to(110)]]));
def(788, cost(2), lose(1, {q:'Choose what you turn into false treasure'}), st(-1, 'the Skunkbear\'s paw'), ch('It wants you out.', ['Draw your weapon and face it', 490], ['Run from the cave', 469]));
def(789, cost(1), iff('has:Giant\'s Tooth', [drop('Giant\'s Tooth'), fight(foe('Guard', 8, 6), {champs:[foe('Your Giant', 8, 9)], win:495})], [st(-2, 'the first guard'), to(394)]));
def(790, cost(4), fight([foe('Second Birdman', 9, 8), foe('Third Birdman', 8, 9)], {mode:'seq', win:365}));
def(791, cost(1), to(304));
def(792, again(362));
def(793, cost(2), to(510));
def(794, cost(1), iff('has:Pebbles', [fn('pebOgre', {back:'251'})], [again(251)]));
def(795, cost(1), to(53));
def(796, again(123));
def(797, cost(1), to(165));
def(798, cost(1), iff('has:Jewel-Studded Medallion', [to(540)], [to(172)]));
def(799, cost(1), iff('has:Sun Jewel', [to(764)], [to(56)]));
def(800, iff('f:haveCrown', [end('win', 'The Samaritans of Schinn fly you home with the Crown of Kings. Your journey is over: you have earned your rest.')], [ch('Peewit Croo asks: "Do you have the Crown?"', ['You do not have it', [end('dead', 'Without the Crown, your mission has failed.')]]) ]));
const PG = [14,14,14,15,15,15,16,16,16,16,16,16,16,17,17,17,17,17,18,18,18,18,18,19,19,19,19,20,20,20,20,20,21,21,21,21,22,22,22,22,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,25,25,26,26,26,26,26,27,27,27,27,27,27,27,28,28,28,28,29,29,29,30,30,30,31,31,31,31,32,32,32,32,32,32,32,32,33,33,33,34,34,34,34,34,35,35,35,35,35,36,36,36,36,36,37,37,38,38,38,38,38,38,39,39,39,39,39,40,40,40,40,40,41,41,41,42,42,42,42,42,43,43,43,43,43,44,44,44,44,45,45,46,46,46,46,46,46,47,47,47,47,47,48,48,48,48,49,49,50,50,50,50,50,50,50,51,51,51,51,51,51,52,52,52,52,53,53,54,54,54,54,54,54,54,55,55,55,55,55,55,55,55,55,56,57,57,57,57,57,58,58,58,58,58,58,59,60,60,60,60,60,61,61,61,61,61,61,62,62,62,62,62,62,63,63,63,63,63,63,64,65,65,65,65,65,66,66,66,66,66,67,67,67,67,67,67,68,68,69,69,69,69,69,69,70,70,70,70,70,71,71,71,71,72,72,73,73,73,73,73,73,74,74,74,75,75,75,75,75,75,75,76,76,77,77,77,77,77,77,78,78,78,78,78,79,79,79,79,79,80,80,81,81,81,81,81,81,81,81,81,82,82,82,82,82,82,83,83,84,84,84,84,85,85,85,85,85,85,86,86,86,86,86,86,87,87,88,88,88,88,88,88,89,89,89,89,89,89,90,90,90,90,91,91,91,92,92,92,92,92,92,92,92,93,93,93,93,94,94,94,95,95,95,95,96,96,96,96,97,97,97,97,98,98,98,98,98,98,99,99,99,100,100,100,100,101,101,101,101,102,102,102,102,102,102,102,103,104,104,104,104,105,105,105,105,105,106,106,106,106,106,106,106,107,107,107,108,108,108,108,108,109,109,109,109,110,110,110,110,110,110,111,111,112,112,112,112,112,112,112,113,113,113,114,114,114,114,114,114,115,115,115,116,116,116,116,116,116,116,117,117,117,117,117,117,117,118,118,119,119,119,119,119,120,120,120,120,120,120,121,121,121,121,121,122,122,123,123,123,123,123,123,124,124,124,124,124,125,125,125,125,125,126,126,127,127,127,127,127,128,128,128,128,129,129,129,129,129,129,130,130,131,131,131,131,131,131,131,131,131,132,132,132,132,132,132,132,133,134,134,134,134,134,134,134,134,135,135,135,135,135,135,135,136,136,136,136,137,137,137,137,137,138,138,138,139,139,140,140,140,140,140,140,140,140,141,141,141,141,141,141,141,141,141,142,142,142,142,143,143,143,143,143,143,144,144,144,144,144,144,145,145,145,146,146,146,146,146,146,147,147,147,147,147,148,148,148,148,148,148,149,149,149,149,149,149,149,149,149,149,149,150,150,150,150,151,151,151,151,151,152,152,152,152,152,152,152,153,153,153,153,153,153,154,154,154,154,154,154,155,155,155,155,156,156,156,156,156,157,157,157,157,157,157,157,157,158,158,158,158,158,158,158,158,159,159,159,159,159,159,159,160,160,161,161,161,161,161,161,162,162,162,162,162,162,163,163,163,163,163,163,164,164,164,164,164,164,164,164,164,164,165,165,166,166,166,166,166,166,166,166,166,166,166,168,168,168,168,168,168,168,169,169,169,169,169,169,169,169,169,170,170,171,171,171,171,171,171,171,172,172,172,172,172,172,172,173,173,173,173,173,174,174,174,174,174,174,175,175,175,175,175,175,175,175,176];
/* ---------- the book's own rules ---------- */
const F0 = c => (c.sf = c.sf || {});
const INV = c => (c.inv = c.inv || []);
const hasRe = (c, re) => INV(c).some(x => re.test(x));
const nGob = c => INV(c).includes('Goblin Teeth') ? (+F0(c).nGob || 0) : 0;
function setGob(c, h, n){ F0(c).nGob = Math.max(0, n); const has = h.has(c, 'Goblin Teeth'); if(n > 0 && !has) c.inv.push('Goblin Teeth'); if(n <= 0 && has) h.dropItem(c, 'Goblin Teeth'); }
const nPeb = c => h0has(c, 'Pebbles') ? (F0(c).nPeb==null ? 5 : +F0(c).nPeb) : 0;
const h0has = (c, n) => INV(c).some(x => String(x).replace(/\s*\(.*\)$/,'').toLowerCase()===n.toLowerCase());
function usePeb(c, h, n){ const F = F0(c); F.nPeb = Math.max(0, nPeb(c) - n); if(F.nPeb <= 0){ h.dropItem(c, 'Pebbles'); delete F.nPeb; } }
const weapons = c => [c.sorW === undefined ? {n:'Sword'} : c.sorW].concat(c.sorWs || []).filter(Boolean);
const BOARD = [[4,8,9,2,3,7,5,1],[3,1,4,6,6,2,4,8],[9,8,5,5,4,3,7,2],[1,3,9,7,4,1,5,6],[9,4,2,6,9,1,8,8],[2,6,9,3,8,7,9,3],[7,3,1,7,8,5,5,6],[4,5,2,4,6,2,7,1]];
const NYLOCK = [['A rusty cutlass, "enchanted"', 3, 85, 'Cutlass (from the merchant)'], ['Two candles bound together', 2, 303, 'Candles (from the merchant)'], ['Spell artefacts', 5, 226, null], ['A bird\'s-nest with a golden egg', 2, 108, 'Nest with a Golden Egg'], ['Ancient silver pieces', 4, 208, 'Silver Pieces']];
const ARTE226 = ['Jewel of Gold', 'Yellow Powder', 'Gold-Backed Mirror', 'Orb of Crystal', 'Jewel-Studded Medallion'];
const fnx = {
  noop:() => [],
  hungry(c, st, h){ const F = h.F(c); if(!F.ate){ h.say(c, 'You did not eat yesterday.'); h.chg(c, 'st', -3, {why:'hunger'}); } F.ate = false; if(+c.st <= 0){ h.finish(c, 'dead', 'Hunger finishes you.'); return 'stop'; } return []; },
  wake(c, st, h){ h.F(c).ate = false; return []; },
  cap10(c, st, h){ if(INV(c).length > 10) return [lose(1, {q:'You may carry no more than ten things: leave one behind'})]; return []; },
  lk8(c, st, h){ if(+c.lk < 8){ const b = +c.lk; c.lk = Math.min(8, Math.max(+c.lkI, 8)); h.say(c, 'Luck ' + b + ' → ' + c.lk + '.'); } return []; },
  initSk(c, st, h){ c.skI = Math.max(0, +c.skI + st.n); const b = +c.sk; c.sk = Math.max(0, Math.min(+c.sk + (st.both ? st.n : 0), +c.skI)); h.say(c, 'Initial Skill now ' + c.skI + '; Skill ' + b + ' → ' + c.sk + '.'); return []; },
  useKey(c, st, h){ const ks = INV(c).filter(x => /key/i.test(x) && /\((\d+)\)/.test(x));
    return [ch('Which key will you try?', ...ks.map(k => { const n = +k.match(/\((\d+)\)/)[1]; return [k + ': turn to ' + n, [to(n)]]; }), ...(st.or||[]).map(o => [o[0], A(o[1])]))]; },
  door53(c, st, h){ return [ch('The locked door.', ['Throw yourself at it: two dice, your Skill or less (1 Stamina each try)', [fn('door53r')]], ['Give up: go back and try the other door', [to(18)]])]; },
  door53r(c, st, h){ const r = h.roll(2), t = r[0]+r[1], ok = t <= +c.sk; h.rec('Burst the door', r, 6, 0, ok ? 'it bursts open' : 'it holds'); if(h.hurt(c, 1, 'bruises')) return 'stop'; return ok ? [to(112)] : [fn('door53')]; },
  door454(c, st, h){ return [ch('The tower door is locked.', ['Charge it: two dice under your Skill (1 Stamina each try)', [fn('door454r')]])]; },
  door454r(c, st, h){ const r = h.roll(2), t = r[0]+r[1], ok = t < +c.sk; h.rec('Force the tower door', r, 6, 0, ok ? 'it opens' : 'it holds'); if(h.hurt(c, 1, 'bruises')) return 'stop'; return ok ? [to(102)] : [fn('door454')]; },
  deal132(c, st, h){ const v = h.d6(), need = {1:5, 2:3, 3:2}[st.n]; h.rec('Your final offer of ' + st.n + ': will he take it?', [v], 6, 0, v >= need ? 'he accepts' : 'he refuses');
    if(v >= need){ c.gold = +c.gold - st.n; h.say(c, 'He takes ' + st.n + ' Gold Piece' + (st.n>1?'s':'') + '.'); return [to(20)]; } return [to(160)]; },
  heat(c, st, f, r, h){ const F = h.F(c), p = f.pend;
    if(!r){ if(p.stage===2) return {label:'Heat vision burns you: roll one die for the Stamina', n:1}; const k = (+F._heatN||0) + 1; return {label:'You wound a Red-Eye: it opens its eyes (heat vision, use ' + k + '). Under ' + Math.max(1, 7-k) + ' on a die and it misses', n:1}; }
    if(p.stage===2){ h.chg(c, 'st', -r[0], {why:'heat vision'}); return +c.st <= 0 ? 'dead' : null; }
    F._heatN = (+F._heatN||0) + 1; const need = 7 - F._heatN; if(r[0] < need){ h.say(c, r[0] + ': the heat beam misses you.'); return null; }
    F._burns = (+F._burns||0) + 1; if(F._burns >= 2){ h.say(c, 'A second burn from the heat vision: it kills you.'); return 'dead'; }
    h.say(c, r[0] + ': the heat beam burns you.'); return {label:'Heat vision burns you: roll one die for the Stamina', n:1, stage:2}; },
  fight159(c, st, h){ const F = h.F(c), n = +F._kin748 || 0; delete F._kin748;
    const foes = [foe('First Red-Eye', 6, 3), foe('Second Red-Eye', 5, 2), foe('Third Red-Eye', 5, 3)], allies = foes.slice(0, n).map(x => foe('Mirror ' + x.n, x.sk, x.st));
    return [fight(foes, {mode:'all', allies, onHit:'heat', note:'Each time you wound a Red-Eye, its heat vision may burn you (section 316).' + (n ? ' Your mirror doubles fight their models.' : ''), win:425})]; },
  mirror748(c, st, h){ return [ch('How many Red-Eyes will you copy? (1 Stamina for each beyond the first)', ['One', [fn('kin748', {n:1})]], ['Two', [fn('kin748', {n:2})]], ['All three', [fn('kin748', {n:3})]])]; },
  kin748(c, st, h){ if(st.n > 1){ h.chg(c, 'st', -(st.n - 1), {spell:true, why:'the extra spells'}); if(+c.st <= 0){ h.finish(c, 'dead'); return 'stop'; } } h.F(c)._kin748 = st.n; return [to(159)]; },
  shop226(c, st, h){ const F = h.F(c), got = F._art || [], cost = k => k===0 ? 5 : k===1 ? 3 : k===2 ? 2 : 1, next = cost(got.length);
    const left = ARTE226.filter(x => !got.includes(x));
    return [ch('Spell artefacts: two for 8 Gold Pieces, three for 10, and 1 each after that.' + (got.length ? ' (' + got.length + ' bought)' : ''), ...left.map(x => [x + ' (' + next + ' more)', [fn('buy226', {x, p:next})], 'gold>=' + next]), ['That is all', [fn('end226')]])]; },
  buy226(c, st, h){ const F = h.F(c); c.gold = +c.gold - st.p; (F._art = F._art || []).push(st.x); h.addItem(c, st.x); return [fn('shop226')]; },
  end226(c, st, h){ delete h.F(c)._art; return [to(473)]; },
  nylock494(c, st, h){ const F = h.F(c), B = F.nyBought = F.nyBought || [];
    const o = NYLOCK.filter(x => !B.includes(x[2])).map(x => [x[0] + ' (' + (x[2]===226 ? 'from 5' : x[1]) + ' Gold Pieces)', [fn('nyBuy', {k:x[2]})], 'gold>=' + x[1]]);
    return [ch('Nylock\'s wares.', ...o, [B.length ? 'Done buying' : 'Buy nothing', [B.length ? to(473) : to(310)]])]; },
  nyBuy(c, st, h){ const F = h.F(c), x = NYLOCK.find(y => y[2]===st.k); F.nyBought.push(st.k); (F.nyRead = F.nyRead || []).push(st.k); if(st.k!==226){ c.gold = +c.gold - x[1]; h.say(c, 'You pay ' + x[1] + ' Gold Pieces.'); if(x[3]) h.addItem(c, x[3]); } return [fn('nylock494')]; },
  nylock473(c, st, h){ const F = h.F(c); if((F.nyRead||[]).length){ const k = F.nyRead.shift(); return [note('Find out what you bought: turn to ' + k + '.'), to(k)]; } delete F.nyBought; return [to(310)]; },
  book1(c, st, h){ const key = st.book || 'sor1', to2 = st.to || '195', b = window.BOOKS[key]; h.say(c, 'The spell carries you to ' + b.title + ', section ' + to2 + '.'); c.book = b.title; c.g.book = key; c.g.q = []; h.enter(c, String(to2)); return 'stop'; },
  dropVial(c, st, h){ const v = INV(c).find(x => /vial/i.test(x)); if(v) h.dropItem(c, v); return []; },
  lose3rd(c, st, h){ const x = INV(c)[2]; if(x){ INV(c).splice(2, 1); h.say(c, 'The coins burn through your pack: you lose the ' + x + '.'); } return []; },
  flies1(c, st, h){ const F = h.F(c); if(F.flies && !F.flies2){ F.flies2 = true; h.chg(c, 'st', -1, {why:'the flies\' disease'}); h.chg(c, 'sk', -1, {why:'the flies\' disease'}); } return []; },
  /* the Hydra of the gods: one round at a time */
  hydra65(c, st, h){ return [ch('The Hydra of the gods.', ['Roll for the first Attack Round', [fn('hydraR', {first:true})]])]; },
  hydraR(c, st, h){ const F = h.F(c), sk = +c.sk + (F.big689 ? 4 : 0) + (F.flies ? -1 : 0) + wAtk(c), yr = h.roll(2), you = yr[0]+yr[1]+sk, fr = h.roll(2), fa = fr[0]+fr[1]+17;
    h.rec('The god-headed Hydra', yr, 6, sk, '', {you, name:'Hydra', dice:fr, adds:17, tot:fa});
    if(you > fa){ h.say(c, 'You wound the Hydra (' + you + ' to ' + fa + ').'); return [to(st.first ? 458 : st.win)]; }
    if(fa > you){ h.say(c, 'The Hydra strikes at you (' + fa + ' to ' + you + ').'); return [to(305)]; }
    h.say(c, 'Neither strikes home.'); return [ch('The fight goes on.', ['Roll for the next Attack Round', [fn('hydraR', st)]])]; },
  whip(c, st, f, r, h){ const F = h.F(c); if(!r) return {label:'Before the round, a die for the Ogre\'s whip: a 1 snares you', n:1};
    if(+F._whipLeft > 0){ F._whipLeft--; F._whipNow = true; h.say(c, 'You are still caught in the whip: −3 Skill this round.'); return null; }
    if(r[0]===1){ F._whipLeft = 2; F._whipNow = true; h.say(c, '1: the whip snares you: −3 Skill for three rounds.'); } else { F._whipNow = false; h.say(c, r[0] + ': the whip misses.'); } return null; },
  spears314(c, st, h){ const who = st.who || 'first', r = h.roll(2), t = r[0]+r[1]; h.rec('The ' + who + ' She-Satyr\'s spear', r, 6, 0, r[0]===r[1] ? 'double: through your chest' : t <= 6 ? 'hit' : 'miss');
      if(r[0]===r[1]){ h.finish(c, 'dead', 'A spear drives through your back and chest.'); return 'stop'; } if(t <= 6 && h.hurt(c, 3, 'a spear')) return 'stop';
      return who==='first' ? [ch('The second She-Satyr throws.', ['Roll for the second spear', [fn('spears314', {who:'second'})]])] : [to(441)]; },
  g656(c, st, h){ const G = [['First Guard', 7, 7], ['Second Guard', 6, 7], ['Third Guard', 7, 8], ['Fourth Guard', 8, 7]].filter((x, i) => i !== st.k); return [fight(G.map(x => foe(x[0], x[1], x[2])), st.no ? {mode:'all', front:2, note:'Your spellbound guard is helpless: you kill him easily afterwards.', win:129} : {mode:'all', front:2, onRound:'lucky656', note:'Your spellbound guard stands aside; after four rounds he gets in one lucky hit (−2 Stamina).', win:129})]; },
  peb737(c, st, h){ usePeb(c, h, nPeb(c)); h.say(c, 'You throw your charged pebbles at the lock.'); return []; },
  wax630(c, st, h){ h.F(c)._fRounds = 0; return []; },
  potUse(c, st, h){ const x = (c.inv||[]).find(i => /Medicinal|Blimberry/i.test(String(i))); if(x) h.dropItem(c, x); return []; },
  capt391(c, st, h){ const s = +h.F(c)._foeSt || 3; return [fight(foe('Captain of the Guards', 8, s), {win:463})]; },
  skunk490(c, st, h){ const s = +h.F(c)._foeSt || 4; return [fight(foe('Skunkbear', 7, s), {winWounds:1, win:346})]; },
  skunk346(c, st, h){ const s = +h.F(c)._foeSt || 2; return [fight(foe('Skunkbear', 7, s), {skMod:-2, winWounds:1, note:'Its stench: −2 to your Attack Strength. After a hit you may escape.', win:[fn('skunk346b')]})]; },
  skunk346b(c, st, h){ const s = +h.F(c)._foeSt; if(s <= 0) return [to(558)]; return [ch('You hit the Skunkbear.', ['Escape from the cave', [to(469)]], ['Fight on', [fight(foe('Skunkbear', 7, s), {skMod:-2, win:558})]])]; },
  cook281(c, st, h){ const F = h.F(c), b = F.cook602 ? 4 : 0; delete F.cook602; return [fight(foe('Hobgoblin Cook', 7, 7 + b), {downAt:3, note:b ? 'She drank your healing potion: +4 Stamina.' : '', win:448})]; },
  bag435(c, st, h){ const F = h.F(c), L = ['Potion of Fire Water', 'Brass Pendulum', 'Sun Jewel', 'Orb of Crystal', 'Pearl Ring', 'Orange Powder', 'Nose Plugs'].filter(x => !(c.g._b435||[]).includes(x));
    const can = F.bagFree || (c.inv||[]).some(x => !/fruit|provision|meal|bread|food|vittles|berries|meatball/i.test(String(x))); return [ch(F.bagFree ? 'Take what you like from the bag: a reward for the parchment.' : 'Take what you like; for each, leave one thing of yours (not food or gold).', ...(can ? L : []).map(x => [x, [fn('take435', {x})]]), ['That is all', []])]; },
  take435(c, st, h){ (c.g._b435 = c.g._b435 || []).push(st.x); const s = [item(st.x), fn('bag435')]; return h.F(c).bagFree ? s : [lose(1, {q:'Choose what you leave in the bag', notFood:true}), ...s]; },
  fruit564(c, st, h){ const F = h.F(c), n = +(c.g._f564||0);
    const o = []; const can = F.bagFree || (c.inv||[]).some(x => !/fruit|provision|meal|bread|food|vittles|berries|meatball/i.test(String(x))); if(n < 4 && can) o.push(['Take a healing fruit (' + n + ' of 4 taken)', [fn('take564')]]); if(!c.g._b564) o.push(['Ask about the stoppered bottle (turn to 503)', [fn('bottle564')]]); o.push(['That is all', [fn('end564')]]);
    return [ch(F.bagFree ? 'Healing fruits and a bottle: take them as your reward.' : 'Healing fruits and a bottle: leave one thing of yours (not food or gold) for each.', ...o)]; },
  take564(c, st, h){ c.g._f564 = +(c.g._f564||0) + 1; const s = [item('Healing Fruit'), fn('fruit564')]; return h.F(c).bagFree ? s : [lose(1, {q:'Choose what you leave in the bag', notFood:true}), ...s]; },
  bottle564(c, st, h){ c.g._b564 = 1; delete c.g._f564; return [to(503)]; },
  end564(c, st, h){ delete c.g._f564; delete c.g._b564; return [to(441)]; },
  birdSwords(c, st, h){ if(!weapons(c).length || c.sorW===null){ return [ch('The Birdmen\'s swords.', ['Take one', [{t:'wpnAdd', w:{n:'Birdman\'s Sword', atk:0, dmg:2, sword:true, edge:true}}]], ['Leave them', []])]; } return []; },
  swordStand(c, st, h){ if(c.sorW===null || !weapons(c).some(w => w.sword)) return [ch('A weapon-stand with swords.', ['Take a sword', [{t:'wpnAdd', w:{n:'Sword', atk:0, dmg:2, sword:true, edge:true}}]], ['Leave them', []])]; return []; },
  cureAll(c, st, h){ for(const k of ['trembling','noHeal','flies','shoulder']) if(h.F(c)[k]){ if(k==='shoulder') c.sk = +c.sk + 3; delete h.F(c)[k]; } return []; },
  debris443(c, st, h){ const s = []; if(!c.sorW) s.push({t:'wpnAdd', w:{n:'Rusty Sword', atk:-1, dmg:2, sword:true, edge:true}});
    else s.push(ch('A rusty sword (−1 to fight with).', ['Take it, leaving one of your things', [lose(1, {q:'Choose what you leave'}), {t:'wpnAdd', w:{n:'Rusty Sword', atk:-1, dmg:2, sword:true, edge:true}}]], ['Leave it', []]));
    s.push(item('Bracelet of Bone')); s.push(fn('teeth', {n:2})); return s; },
  addPeb(c, st, h){ const F = h.F(c), had = h0has(c, 'Pebbles'); if(!had) h.addItem(c, 'Pebbles'); F.nPeb = (had ? nPeb(c) : 0) + st.n; h.say(c, 'You have ' + F.nPeb + ' pebbles.'); return []; },
  dropRe(c, st, h){ const re = new RegExp(st.re, 'i'), x = INV(c).find(y => re.test(y)); if(x) h.dropItem(c, x); return []; },
  teeth(c, st, h){ setGob(c, h, nGob(c) + st.n); h.say(c, 'You have ' + nGob(c) + ' Goblin teeth.'); return []; },
  guards453(c, st, h){ const F = h.F(c), a = !!F.adv446, b = !!(F.adv446 || F.adv553); delete F.adv446; delete F.adv553;
    return [fight([foe('First Guard', a ? 5 : 8, 6), foe('Second Guard', 7, 7)], {mode:'all', tieWin:b, note:(a ? 'The first guard is hurt: −3 Skill. ' : '') + (b ? 'Surprise: a tie counts as your wound.' : ''), win:44})]; },
  guards487(c, st, h){ const s = +h.F(c)._foeSt || 2; return [fight([foe('First Guard', 7, s), foe('Second Guard', 8, 6)], {mode:'seq', win:577})]; },
  lock505(c, st, h){ return [ch('Smash the pillory lock.', ['Strike: two dice, your Skill or less', [fn('lock505r')]], ['Give up', [to(485)]])]; },
  lock505r(c, st, h){ const F = h.F(c), r = h.roll(2), t = r[0]+r[1], ok = t <= +c.sk; h.rec('Smash the lock', r, 6, 0, ok ? 'it breaks' : 'it holds');
    if(ok){ delete F._lk505; return [to(348)]; } F._lk505 = (+F._lk505||0) + 1; if(F._lk505 >= 2){ F._lk505 = 0; h.chg(c, 'sk', -1, {why:'your weapon is damaged'}); } return [fn('lock505')]; },
  tel110(c, st, f){ const F = c.sf || {}; if(!F.tel787all) return; const k = f.foes.filter(y => y.st > 0).length; f._tk = f._tk == null ? 3 : f._tk; if(k < f._tk && k > 0){ const n = f._tk - k; f._tk = k; c.st = +c.st - n; c.g.log.unshift('You cast the mind-reading spell on the next Sightmaster: −' + n + ' Stamina (' + c.st + ').'); } },
  lucky656(c, st, f){ if(f.rnd===4 && !f.l656){ f.l656 = true; c.st = +c.st - 2; c.g.log.unshift('The spellbound guard gets in a lucky hit: −2 Stamina (' + c.st + ').'); } },
  magnet451(c, st, h){ const MET = /key|sword|axe|cutlass|mirror|coin|medallion|pendulum|ring|jewel|whistle|flask|chain|gauntlet|armour|chainmail|helm|crown|piece|locket|pendant|tinderbox|horn/i;
    const lost = INV(c).filter(x => MET.test(x) && !/wooden|bone|cloth/i.test(x)); c.inv = INV(c).filter(x => !lost.includes(x));
    const keepW = weapons(c).filter(w => /spear|staff|club/i.test(w.n)); c.sorW = keepW.shift() || null; c.sorWs = keepW;
    if(+c.gold){ h.say(c, 'Your ' + c.gold + ' Gold Pieces stay stuck to the pole.'); c.gold = 0; }
    h.say(c, 'Left on the pole: ' + (lost.length ? lost.join(', ') : 'no other metal things') + ', and every metal weapon.'); if(!c.sorW) h.say(c, 'You have no weapon now: −3 Skill in battle until you find one.'); h.F(c).noWpn3 = !c.sorW; return []; },
  pebOgre(c, st, h){ const n = nPeb(c); return [{t:'num', q:'How many pebbles will you charge? You have ' + n + '.', min:1, max:n, k:'_np', btn:'Charge them'}, fn('pebOgreGo', st)]; },
  pebOgreGo(c, st, h){ const F = h.F(c), n = Math.min(nPeb(c), +F._np || 1); delete F._np; usePeb(c, h, n); c.g._po = {left:n, hits:0, miss:0}; return [fn('pebOgreT')]; },
  pebOgreT(c, st, h){ const P = c.g._po; if(P.left <= 0 || P.miss >= 2){ const hits = P.hits; delete c.g._po; return [fight(foe('Ogre', 9, 11 - hits), {preRoll:'whip', note:'Before each round, a die for his whip: a 1 and you are snared, −3 Skill for three rounds.', win:230})]; }
    return [ch('Throw a pebble? (' + P.left + ' left; ' + P.miss + ' missed)', ['Throw: two dice, your Skill or less hits', [fn('pebOgreR')]], ['Stop throwing', [fn('pebOgreStop')]])]; },
  pebOgreR(c, st, h){ const P = c.g._po, r = h.roll(2), t = r[0]+r[1], ok = t <= +c.sk; P.left--; h.rec('Exploding pebble at the Ogre', r, 6, 0, ok ? 'hit' : 'miss'); if(ok) P.hits++; else P.miss++; return [fn('pebOgreT')]; },
  pebOgreStop(c){ c.g._po.left = 0; return [fn('pebOgreT')]; },
  pebElves(c, st, h){ const n = nPeb(c); return [{t:'num', q:'How many pebbles will you charge? You have ' + n + '.', min:1, max:n, k:'_np', btn:'Charge them'}, fn('pebElvesGo')]; },
  pebElvesGo(c, st, h){ const F = h.F(c), n = Math.min(nPeb(c), +F._np || 1); delete F._np; usePeb(c, h, n); c.g._pe = {left:n, st:[6, 7, 6]}; return [fn('pebElvesT')]; },
  pebElvesT(c, st, h){ const P = c.g._pe, nm = ['First Black Elf', 'Second Black Elf', 'Third Black Elf'];
    if(P.left <= 0 || P.st.every(s => s <= 0)){ const s = P.st; delete c.g._pe; const foes = [foe(nm[0], 7, s[0]), foe(nm[1], 7, s[1]), foe(nm[2], 6, s[2])].filter(x => x.st > 0); return foes.length ? [fight(foes, {mode:'seq', win:566})] : [to(566)]; }
    return [ch('Throw a pebble (' + P.left + ' left). At which Elf?', ...nm.map((n, i) => P.st[i] > 0 ? [n + ' (Stamina ' + P.st[i] + ')', [fn('pebElvesR', {i})]] : null).filter(Boolean), ['Stop and fight', [fn('pebElvesStop')]])]; },
  pebElvesR(c, st, h){ const P = c.g._pe, r = h.roll(2), t = r[0]+r[1], ok = t <= +c.sk; P.left--; h.rec('Exploding pebble', r, 6, 0, ok ? 'hit: −3' : 'miss'); if(ok) P.st[st.i] -= 3; return [fn('pebElvesT')]; },
  pebElvesStop(c){ c.g._pe.left = 0; return [fn('pebElvesT')]; },
  pebGuards(c, st, h){ const n = nPeb(c); return [{t:'num', q:'How many pebbles will you charge? You have ' + n + '.', min:1, max:n, k:'_np', btn:'Throw them'}, fn('pebGuardsGo')]; },
  pebGuardsGo(c, st, h){ const F = h.F(c), n = Math.min(nPeb(c), +F._np || 1); delete F._np; usePeb(c, h, n); c.g._pg = {left:n, off:0}; return [fn('pebGuardsT')]; },
  pebGuardsT(c, st, h){ const P = c.g._pg; if(P.left <= 0 || P.off >= 3){ const off = Math.min(3, P.off); delete c.g._pg; h.say(c, off + ' guard' + (off===1?'':'s') + ' frightened off.');
      if(off >= 3) return [to(397)]; if(off === 2) return [to(401)]; if(off === 1) return [fight([foe('Second Guard', 7, 7)], {win:401})]; return [to(449)]; }
    return [ch('Exploding pebbles: ' + P.left + ' left, ' + P.off + ' guard' + (P.off===1?'':'s') + ' frightened off.', ['Throw a pebble: two dice, your Skill or less frightens a guard', [fn('pebGuardsR')]])]; },
  pebGuardsR(c, st, h){ const P = c.g._pg, r = h.roll(2), t = r[0]+r[1], ok = t <= +c.sk; P.left--; if(ok) P.off++; h.rec('Exploding pebble at the guards', r, 6, 0, ok ? 'a guard flees' : 'no effect'); return [fn('pebGuardsT')]; },
  teeth646(c, st, h){ const n = nGob(c); return [{t:'num', q:'How many Goblin teeth will you throw? (1 Stamina each; you have ' + n + ')', min:1, max:n, k:'_ng', btn:'Cast the spell'}, fn('go646')]; },
  go646(c, st, h){ const F = h.F(c), n = Math.min(nGob(c), +F._ng || 1); delete F._ng; setGob(c, h, nGob(c) - n); h.chg(c, 'st', -n, {spell:true, why:'one Stamina a Goblin'}); if(+c.st <= 0){ h.finish(c, 'dead'); return 'stop'; }
    const allies = []; for(let i=0;i<n;i++) allies.push(foe('Your Goblin ' + (i+1), 5, 5)); return [fight(foe('Guard', 8, 6), {allies, win:495})]; },
  teeth730(c, st, h){ const n = nGob(c); return [{t:'num', q:'How many Goblin teeth will you throw? (1 Stamina each; you have ' + n + ')', min:1, max:n, k:'_ng', btn:'Cast the spell'}, fn('go730')]; },
  go730(c, st, h){ const F = h.F(c), n = Math.min(nGob(c), +F._ng || 1); delete F._ng; setGob(c, h, nGob(c) - n); h.chg(c, 'st', -n, {spell:true, why:'one Stamina a Goblin'}); if(+c.st <= 0){ h.finish(c, 'dead'); return 'stop'; } return [to(581)]; },
  sharpen(c, st, h){ const ws = weapons(c).filter(w => w.edge !== false); for(const w of ws) w.atk = (+w.atk||0) + 1; if(c.sorW===undefined){ c.sorW = {n:'Sword', atk:1, dmg:2, sword:true, edge:true}; } h.say(c, ws.length ? 'You sharpen ' + ws.map(w => w.n).join(', ') + ': +1 to your Attack Strength from now on.' : 'You have nothing to sharpen.'); return []; },
  forgetSpells(c, st, h){ h.say(c, 'You can remember none of your spells.'); return []; },
  /* Ten-up: the guards' dart game */
  tenup(c, st, h){ const F = h.F(c); F._tu = {tot:0, who:0, games:(F._tu && F._tu.games) || 0, paid:false}; return [fn('tenupStake')]; },
  tenupStake(c, st, h){ const T = h.F(c)._tu; if(T.games >= 2 || +c.gold < 2){ delete h.F(c)._tu; return [note('The guards must go.'), to(397)]; }
    if(T.games >= 1) return [ch('Play another game of Ten-up?', ['Play again (2 Gold Pieces)', [fn('tenupPay')]], ['Stop', [fn('tenupEnd')]])]; return [fn('tenupPay')]; },
  tenupPay(c, st, h){ const T = h.F(c)._tu; c.gold = +c.gold - 2; T.tot = 0; T.who = 0; h.say(c, 'Each player puts 2 Gold Pieces in the kitty (8 in all).'); return [fn('tenupThrow')]; },
  tenupThrow(c, st, h){ const T = h.F(c)._tu, nm = ['You', 'The first guard', 'The second guard', 'The third guard'][T.who];
    return [ch('Ten-up: the running total is ' + T.tot + '. ' + nm + (T.who ? ' throws' : ' throw') + ' next (you throw for everyone).', [T.who ? 'Throw for ' + nm.toLowerCase() : 'Throw your dart', [fn('tenupDart')]])]; },
  tenupDart(c, st, h){ const T = h.F(c)._tu, nm = ['You', 'The first guard', 'The second guard', 'The third guard'][T.who];
    const miss = h.rnd(100) <= 18; let msg;
    if(miss){ msg = nm + ' miss' + (T.who ? 'es' : '') + ' the board.'; h.rec('Ten-up dart', [], 6, 0, 'off the board'); }
    else { const r = h.rnd(8) - 1, k = h.rnd(8) - 1, v = BOARD[r][k], black = (r + k) % 2 === 0; T.tot += black ? v : -v; msg = nm + ' hit' + (T.who ? 's' : '') + ' ' + (black ? 'a black ' : 'a white ') + v + ' (row ' + (r+1) + ', column ' + (k+1) + '): the total is ' + T.tot + '.'; h.rec('Ten-up dart', [], 6, 0, (black ? '+' : '−') + v + ' → ' + T.tot); }
    h.say(c, msg);
    if(T.tot === 10 || T.tot === -10){ T.games++; if(T.who === 0){ c.gold = +c.gold + 8; h.say(c, 'You win the kitty: 8 Gold Pieces!'); if(h.F(c).loan164){ delete h.F(c).loan164; c.gold = +c.gold - 4; h.say(c, 'You pay back the guards\' loan: 4 Gold Pieces.'); } } else h.say(c, nm + ' wins the kitty.'); return [fn('tenupStake')]; }
    T.who = (T.who + 1) % 4; return [fn('tenupThrow')]; },
  tenupEnd(c, st, h){ delete h.F(c)._tu; return [to(397)]; },
  tricks(c, st, h){ const F = h.F(c), s = +c.g.sec, o = [], add = (l, n, extra) => { if(n >= 1 && n <= 800) o.push([l + ' (turn to ' + n + ')', [...(extra||[]), to(n)]]); };
    if((F.crown237 || F.disguise) && !F.noAlt) add('You are recognized as the Analander: the reference less 40', s - 40);
    if(F.parch && h.has(c, 'Parchment in a strange tongue')) add('Ask about the parchment: the reference less 20', s - 20);
    if(F.pw92) add('Speak Libra\'s password: the reference less 92', s - 92);
    if(F.genie && h.has(c, 'Genie in a Bottle')) add('Call on the genie at the ** mark: the reference less 80', s - 80);
    if(F.beggarDeal) add('Return to Javinne, the tormentors dead: the reference less 100', s - 100);
    if(F.knowFarren) add('Expose Farren Whyde: the reference less 111', s - 111);
    if(F.colletusCall) add('Whistle for Colletus: the reference less 30', s - 30);
    if(h.has(c, 'Key (17)')) add('Use key 17 at the Throben Doors: the reference less 17', s - 17);
    o.push(['Never mind', [again(s)]]);
    return [ch('Which of the book\'s rules will you use here?', ...o)]; }
};
const wAtk = c => { const w = c.sorW === undefined ? {atk:0} : c.sorW; return w ? (+w.atk||0) : -4; };
const fnDice = {
  door53r:c => ['Throw yourself at the door: two dice, your Skill of ' + c.sk + ' or less', 2, ''],
  door454r:c => ['Charge the tower door: two dice under your Skill of ' + c.sk, 2, ''],
  deal132:() => ['Roll one die: will Valignya accept?', 1, ''],
  hydraR:c => ['Fight a round against the God-headed Hydra (Skill 17)', 2, ''],
  spears314:() => ['Roll two dice for this spear: 6 or less hits, a double kills', 2, ''],
  lock505r:c => ['Strike the lock: two dice, your Skill of ' + c.sk + ' or less', 2, ''],
  pebOgreR:c => ['Throw the pebble: two dice, your Skill or less', 2, ''],
  pebElvesR:c => ['Throw the pebble: two dice, your Skill or less', 2, ''],
  pebGuardsR:c => ['Two dice: ' + c.sk + ' or less frightens a guard', 2, ''],
  tenupDart:() => ['Throw the dart at the board', 1, 'Black numbers add, white numbers take away; exactly 10 or −10 wins'],
  deal:() => ['', 1, '']
};
delete fnDice.deal;
const MODS = {
  110:{sk:c => c.sf.fast627 ? 3 : 0},
  40:{foe:c => c.sf.shield636 ? -2 : 0},
  490:{foe:c => c.sf.slow638 ? -3 : 0}, 346:{foe:c => c.sf.slow638 ? -3 : 0},
  449:{dmg:c => c.sf.wax732 ? 4 : 0},
  453:{dmg:c => c.sf.wax765 ? 4 : 0},
  270:{sk:c => c.sf._whipNow ? -3 : 0},
  162:{foe:c => c.sf.shield650 ? -2 : 0}
};
const TEMP = {fast627:[110], shield636:[40], slow638:[490,346], wax732:[449], wax765:[453], shield650:[162], big689:[65,458,398,84,305], demor659:[504], quick681:[504], tel787:[110], tel787all:[110], adv446:[453], adv553:[453], _whipNow:[270,230]};
const INSIDE = ['88','129','474','556','572','40','133'];
window.BOOKS.sor4 = {id:'sor:4', sys:'sor', title:'The Crown of Kings', series:'Sorcery!', start:'start', prev:'sor3', S, rulings:[{k:'g459', q:'Carrying exactly 5 Gold Pieces when the Sightmasters ask (section 459)', a:'Exactly 5 is not "more than 5": turn to 246', b:'Exactly 5 is not "less than 5": turn to 45', why:'The book sends more than 5 to 45 and less than 5 to 246, and says nothing of exactly 5.'}, {k:'st217', q:'Stamina of exactly 8 at the meal with Javinne (section 217)', a:'Exactly 8 is not "greater than 8": turn to 320', b:'Exactly 8 is not "less than 8": turn to 115', why:'The book sends Stamina greater than 8 to 115 and less than 8 to 320, and says nothing of exactly 8.'}], fn:fnx, fnDice, curses:['trembling','noHeal','flies','shoulder','pneu','yplague','venom'],
  curseFx:{shoulder:c => { c.sk = +c.sk + 3; }, trembling:c => { delete F0(c).noHeal; }},
  magicItems:['Bamboo Flute','Beeswax','Black Facemask','Bracelet of Bone','Brass Pendulum','Cloth Skullcap','Galehorn','Goblin Teeth','Gold-Backed Mirror','Green-Haired Wig','Holy Water','Jewel of Gold','Jewel-Studded Medallion','Medicinal Potion','Orb of Crystal','Pearl Ring','Pebbles','Potion of Fire Water','Ring of Green Metal','Sand','Staff of Oak Sapling','Stone Dust','Sun Jewel','Vial of Glue','Yellow Powder',"Giant's Tooth",'Nose Plugs','Blimberry Juice','Orange Powder'],
  startLine:'You climb into Low Xamen, towards the Mampang Fortress.',
  begin(c){ const F = F0(c); for(const k of ['nyBought','nyRead','_heatN','_burns','_tu','tried144']) delete F[k]; },
  test(c, t){ const F = F0(c);
    if(t==='candle') return hasRe(c, /candle/i);
    if(t==='collar') return hasRe(c, /collar/i);
    if(t==='key') return hasRe(c, /key/i);
    if(t==='locket') return hasRe(c, /locket/i);
    if(t==='spear') return hasRe(c, /spear/i) || weapons(c).some(w => /spear/i.test(w.n));
    if(t==='talisman') return hasRe(c, /talisman|lucky charm/i);
    if(t==='vial') return hasRe(c, /vial/i);
    if(t==='heal') return h0has(c, 'Medicinal Potion') || h0has(c, 'Blimberry Juice');
    if(t==='teeth') return nGob(c) > 0;
    if(t==='staff') return h0has(c, 'Staff of Oak Sapling') || h0has(c, 'Serpent Staff');
    if(t==='metShadrack') return !!(F.know_air || (c.maps && c.maps.sor3 && c.maps.sor3.n && c.maps.sor3.n['150'])); },
  onEnter(c, id){ const F = F0(c), n = +id;
    for(const k in TEMP) if(F[k] && !TEMP[k].includes(n)) delete F[k];
    if(F.wax630 && +F._fRounds > 0){ delete F.wax630; c.g.log.unshift('The beeswax on your weapon has worn off.'); }
    if(F.awe411 && INSIDE.includes(id)){ delete F.awe411; c.sk = +c.sk + 1; c.g.log.unshift('Inside the Fortress, the awe of it passes: Skill ' + c.sk + '.'); }
    if(id==='159' || id==='225'){ delete F._heatN; delete F._burns; }
    if((id==='321' || id==='210') && F.flies && !F.flies2){ F.flies2 = true; c.st = +c.st - 1; c.sk = +c.sk - 1; c.g.log.unshift('The flies\' disease grips you as you meet the Archmage: −1 Stamina, −1 Skill.'); }
    if(F.reptile && ['49','65','499'].includes(id)) return [end('dead', 'Your deadly fear of reptiles: the Hydra\'s snake heads stop your heart.')];
    return []; },
  anyOpts(c){ const F = F0(c); if(!c.g || c.g.fight || c.g.sec==='start') return [];
    const any = ((F.crown237 || F.disguise) && !F.noAlt) || F.parch || F.pw92 || (F.genie) || F.beggarDeal || F.knowFarren || F.colletusCall || INV(c).includes('Key (17)');
    return any ? [['Use one of the book\'s rules that changes the reference…', [fn('tricks')]]] : []; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c), M = MODS[+c.g.sec] || {};
    if(kind==='sk'){ let k = v; if(M.sk) k += M.sk(c, f); if(F.flies) k -= 1; return k; }
    if(kind==='foe'){ let k = v; if(M.foe) k += M.foe(c, f); return k; }
    if(kind==='dmg'){ if(M.dmg && M.dmg(c)) return M.dmg(c); if(F.wax630){ return 4; } return v; }
    if(kind==='foeDmg'){ if(F.tel787 && f && x && (F.tel787all ? x===f.foes.filter(y => y.st > 0)[0] : x===f.foes[0] && x.st > 0)) return 0; return v; }
    return v; },
  noWeapon(c){ const F = F0(c); return F.horn184 ? -1 : F.noW2 ? -2 : -3; },
  use:{'Healing Fruit':{x:'You eat a healing fruit', st:4, fight:false}},
  sectionLabel:id => String(id).replace(/[a-z]+$/, ''),
  pdfPage:(s, np) => s==='start' ? 14 : PG[parseInt(s, 10)] || 14,
  statusLines(c){ const F = F0(c), r = [];
    if(nGob(c)) r.push(['Goblin teeth', String(nGob(c))]); if(h0has(c, 'Pebbles')) r.push(['Pebbles', String(nPeb(c))]);
    const pw = []; if(F.pw_throben) pw.push('Alaralamalatana'); if(F.pw146) pw.push('Alaralaramalana'); if(F.pw276) pw.push('Alaralatanalara'); if(pw.length) r.push(['Passwords heard', pw.join(', ')]);
    const tr = []; if((F.crown237 || F.disguise) && !F.noAlt) tr.push('recognized as the Analander: −40'); if(F.parch) tr.push('the parchment: −20'); if(F.pw92) tr.push('Libra\'s password: −92'); if(F.genie) tr.push('the genie at **: −80'); if(F.beggarDeal) tr.push('Javinne\'s tormentors: −100'); if(F.knowFarren) tr.push('Farren Whyde: −111'); if(F.colletusCall) tr.push('Colletus: −30'); if(F.fireSecret) tr.push('the fire is an illusion: 399');
    if(tr.length) r.push(['Rules you hold', tr.join('; ')]);
    if(F.trembling) r.push(['Trembling disease', 'no Stamina regained; spells by the die']); if(F.flies) r.push(['The flies\' disease', '−1 Skill in battle']); if(F.shoulder) r.push(['Your shoulder', '−3 Skill until healed']); if(F.awe411) r.push(['The sight of Mampang', '−1 Skill until you are inside']);
    if(F.reptile) r.push(['Fear of reptiles', 'meet one and you die']); if(F.thirdArm) r.push(['A third arm', 'a second weapon strikes each round']); if(F.noSpells) r.push(['Your memory', 'you have forgotten every spell']);
    r.push(['Today', F.ate ? 'you have eaten' : 'you have not eaten yet']); return r; }
};
})();
