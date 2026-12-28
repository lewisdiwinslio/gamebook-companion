/* Jonathan Green, Knights of Doom (Fighting Fantasy 56, Puffin, 1994). Sections 1 to 400.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by sorg.js in Fighting Fantasy mode. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.flat(9).map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const st = (n, why) => ({t:'st', n, why}), lk = (n, why, o) => Object.assign({t:'lk', n, why}, o||{}), sk = (n, why, o) => Object.assign({t:'sk', n, why}, o||{});
const gold = (n, q) => ({t:'gold', n, q});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const fn = (f, o) => Object.assign({t:'fn'}, o||{}, {f});
const K = (f, o) => fn(f, o);
const luck = (y, n, q) => fn('lkT', {y:A(y), n:A(n), q});
const SK = (y, n, q, mod) => fn('skT', {y:A(y), n:A(n), q, mod:mod||0});
const SK2 = (y, n, q, add) => fn('skLt', {y:A(y), n:A(n), q, add:add||0});
const foe = (n, sk, st, o) => Object.assign({n, sk, st}, o||{});
const fight0 = (foes, o) => { const f = Object.assign({t:'fight', foes: Array.isArray(foes) ? foes : [foes]}, o||{}); for(const k of ['win','lose','after','lowTo','loseRowTo','winRowTo','lowFoeTo','noLossTo']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee && f.flee.to!=null) f.flee.to = A(f.flee.to); if(f.winBy) f.winBy.late = A(f.winBy.late); return f; };
const fight = (foes, o) => fight0(foes, o);
const end = (k, x) => ({t:'end', k, x});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const F0 = c => (c.sf = c.sf || {});
const inv = c => c.inv || [];
const num = v => +v || 0;
const roll = (d, tbl, q) => ({t:'roll', d, q, tbl:tbl.map(([a, b, s]) => [a, b, A(s)])});
const R6 = (tbl, q) => roll('1d6', tbl, q);
const prov = n => ({t:'prov', n});
const stDieS = (why, plus) => ({t:'stD', d:'1d6' + (plus ? '+' + plus : ''), why});
const callTo = n => ({t:'call', to:String(n)}), ret = {t:'ret'};
const hasI = (c, n) => inv(c).includes(n);
const cnt = (c, n) => inv(c).filter(x => x === n).length;
const dz = (k, d, q) => ({t:'dice', d, k, q});
def(1, luck(57, 145, 'The phantom knight’s horse rears: Test your Luck'));
def(2, ch('How many days have you taken?', ['More than six days', 159, 'n:day>6'], ['Six days or fewer', 338, 'n:day<=6']));
def(3, ch('Calthrops in Firemane’s path!', ['You have the Ride Special Skill', 156, 'sk:Ride'], ['Test your Skill', SK(156, 170, 'Keep Firemane on his feet: Test your Skill'), '!sk:Ride']));
def(4, end('dead', 'The boiler explodes: Juggernaut is blown apart, and so are you.'));
def(5, K('gauntlet5'), to(31));
def(6, ch('Savant’s book is written in a strange magical short-hand.', ['You have the Arcane Lore Special Skill', 70, 'sk:Arcane Lore'], ['Test your Luck', luck(70, 189, 'Read the short-hand: Test your Luck'), '!sk:Arcane Lore']));
def(7, end('dead', 'The Necromancer’s undead overwhelm you: you return to the sepulchre as his servant.'));
def(8, luck(291, 216, 'The bracken at the edge of the clearing: Test your Luck'));
def(9, item('Paladin’s Lance'), note('The Paladin’s Lance: in a joust, Test your Skill (adding 2 without the Lance Weapon skill); success costs your opponent 2 Stamina. It cannot be used hand-to-hand.'), to(356));
def(10, fight(foe('Hill Giant', 9, 11), {win:173}));
def(11, K('elfSpear11'));
def(12, ch('You have the Banshee’s tooth.', ['Go back to the crone’s cave for your potion', 217], ['Go elsewhere', 202]));
def(13, K('magicOnly', {to:fight(foe('Demonic Slayer', 10, 8), {noArmor:1, note:'Only a magical weapon can harm it, and no armor bonus helps you.', win:128}), dead:'Without a magical weapon you meet the same fate as Herluin.'}));
def(14, ch('The spectre of Morgwyn, Belgaroth’s fiend-like queen!', ['Use Banish Spirit to dispel her', 204, 'sk:Banish Spirit'], ['Fight her', 29]));
def(15, to(49));
def(16, ch('Runes over the archways: the Swordbearer (south), Enkala (north), Death (west).', ['South', 361], ['West', 391], ['North', 109]));
def(17, K('hon', {n:1}), ch('Lord Varen offers a service for killing the boar. Ask him:', ['If you can recruit some of his soldiers', 288], ['If he knows anything about recent goings-on in the forest', 158], ['What he knows about the Elf-Spear Aelgar', 206]));
def(18, fight([foe('First Wodewose', 9, 7), foe('Second Wodewose', 9, 8)], {mode:'all', win:[flag('wodeKill'), to(368)]}));
def(19, luck(310, 375, 'The forge is barred: Test your Luck'));
def(20, st(-5, 'the warlord’s bolt of energy'), to(162));
def(21, iff('has:Moon shield', [], st(-2, 'the marrow-freezing cold')), ch('An ancient sword lies on the central sarcophagus.', ['Risk taking it', 231], ['Leave the dead in peace and quit the tumulus', [iff('has:Moon shield', [], [st(-2, 'the pool of darkness'), sk(-1, 'the pool of darkness')]), to(316)]]));
def(22, to(314));
def(23, note('The Hill Giant kicks a pile of tree-trunks down at you.'), K('skN', {n:4, ride:-2, y:10, n2:88, q:'Jump the rolling logs'}));
def(24, K('day'), lk(1, 'surviving the demonic pack'), prov(3), ch('Hostile villagers in Ennox.', ['Ride on through and leave them in peace', 332], ['Stop and argue in defence of your order', 150]));
def(25, st(-1, 'the crate, though your helmet takes most of it'), fight(foe('Hooded Attacker', 8, 8), {onWound:'ball25', spare:{at:2, say:'You stop the fight.', to:[ch('The man is at your mercy.', ['Question him', 235], ['Finish him off', 354])]}, win:354, note:'When he wins a round, roll one die: 5–6, the spiked ball does 3 Stamina. Bring him to 2 Stamina or less and you can stop.'}));
def(26, ch('Herluin the Sage lies dead; a tawny owl watches you.', ['You have the Commune Special Skill', 99, 'sk:Commune'], ['Test your Luck', luck(99, 166, 'Test your Luck'), '!sk:Commune']));
def(27, ch('The Cockatrice!', ['You have read of it in a bestiary or have Arcane Lore', 90, 'bestiary|sk:Arcane Lore'], ['Fight it', fight(foe('Cockatrice', 7, 7), {onWound:'breath27', note:'When it wins a round, roll one die for its poisonous breath: 1–2 nothing; 3, −1 Skill; 4, −2 Skill; 5, −3 Skill; 6, death.', win:ch('The Cockatrice is dead.', ['You have the word Enorc', 221, 'cw:Enorc'], ['You have not', 168, '!cw:Enorc'])})]));
def(28, end('dead', 'The talisman draws the Darkthorn’s roots: you are torn limb from limb.'));
def(29, K('magicOnly', {to:fight(foe('Morgwyn', 9, 9), {holy:1, fightStart:'morg29', postRound:'morg29', note:'In the first two rounds she uses her black arts if she wins: a bolt of black lightning (−4 Stamina), then phantasmal fiends (−6 Stamina). Holy Strike: −2 Stamina and −1 Skill to her.', win:[K('morgWin'), to(290)]}), dead:'Without a magical weapon Morgwyn drains the life-force from your body.'}));
def(30, ch('Something glints in a ray of sunlight.', ['Investigate it', 112], ['Continue through the forest', 353]));
def(31, ch('Myrton: the meeting house, the lock-up, the bell-tower and the graveyard.', ['The meeting house', 215], ['The lock-up', 44], ['The bell-tower', 195], ['The graveyard', 381]));
def(32, note('The Griffin Shield: while you carry it, an enemy’s Attack Strength is 1 less.'), to(356));
def(33, st(2, 'a night’s sleep'), K('day'), ch('A shield with the image of a flame lies against a tree.', ['Take the Flame shield', K('shield', {n:'Flame shield'})], ['Leave it', []]), ch('A narrow stone bridge spans the gorge. Do you suffer from the Fear of Heights?', ['You do', 169, 'fearH'], ['You do not', 245, '!fearH']));
def(34, K('potRefund'), note('Pyritees knows the Ballad of Sir Rhyaddan the Crusader: a clue to the whereabouts of Aelgar.'), flag('ballad'), ch('Where now?', ['Try to recruit a small army', 139], ['Leave Havalok', 314]));
def(35, K('army35'));
def(36, ch('A Wyrd bursts from the scrying pool!', ['Banish it with Banish Spirit', 164, 'sk:Banish Spirit'], ['Fight it', fight(foe('Wyrd', 9, 6), {skMod:-1, holy:1, note:'The chilling vapours: your Attack Strength is 1 less. Holy Strike: −2 Stamina and −1 Skill to it.', win:164}), '!sk:Banish Spirit']));
def(37, dz('ar', '1d6', 'The Wolf-Riders’ arrows: roll one die (half, rounded down, hit you)'), K('arrows37'), fight([foe('First Orc Wolf-Rider', 7, 6), foe('Second Orc Wolf-Rider', 6, 6), foe('Third Orc Wolf-Rider', 7, 5)], {fightStart:'ride37', note:'Without the Ride Special Skill your Attack Strength is 1 less.', win:136}));
def(38, fight([foe('First Murderer', 7, 6), foe('Second Murderer', 6, 8), foe('Third Murderer', 7, 7)], {mode:'all', skMod:1, onRound:'kills2', note:'You are still on horseback: +1 to your Attack Strength. As soon as two are dead, turn to 293.', win:293}));
def(39, end('dead', 'The Beast Men overwhelm you by sheer force of numbers.'));
def(40, ch('Awenydion the soothsayer offers your future for 3 Gold Pieces.', ['Pay him', [gold(-3), to(258)], 'gold>=3'], ['Ignore him', 125]));
def(41, st(-4, 'the Darkthorn’s grip'), K('dropPot'), lk(1, 'destroying the Darkthorn'), note('Bryar the Arch-Cleric escapes through a secret door.'), R6([[1, 4, 157], [5, 6, 287]], 'Roll one die'));
def(42, ch('The great black granite door of skulls.', ['You know how to pass beyond the door', K('pz', {key:'door42', q:'If you know how to pass beyond the door of skulls, the number to turn to', fail:7, need:'cadaver'})], ['You do not', 7]));
def(43, fight(foe('Assassin’s Dagger', 10, 99), {noDmg:1, rounds:4, after:ch('You can try to escape.', ['Run into the copse to hide', 373], ['Flee on Firemane', 211]), winRow:2, winRowTo:ch('You can try to escape.', ['Run into the copse to hide', 373], ['Flee on Firemane', 211]), note:'You cannot destroy it: winning a round only fends it off. Two winning rounds in a row, or four rounds in all, and you can escape.'}));
def(44, luck([], st(-3, 'falling into the lower dungeon'), 'The rotten trapdoor: Test your Luck'), to(31));
def(45, ch('The Clerics of Lein: only the initiated may enter their temple.', ['You have the word Rellim or Nroht', 77, 'cw:Rellim|cw:Nroht'], ['You have neither', 219, ['!cw:Rellim', '!cw:Nroht']]));
def(46, ch('A talisman of plant control.', ['Take the Cleric’s Talisman', [item('Cleric’s Talisman'), to(17)]], ['Leave it', 17]));
def(47, K('skS', {add:{'Commune':2}, y:240, n:155, q:'Resist the whispering voices: Test your Skill'}));
def(48, fight(foe('Troll', 9, 9), {win:98}));
def(49, ch('A horse and rider gallop to intercept you.', ['Meet the rider', 147], ['Spur Firemane to avoid the stranger', 191]));
def(50, luck(220, 146, 'The ladder to the Juggernaut’s trapdoor: Test your Luck'));
def(51, flag('cw:Enorc'), K('day'), note('You have the first ingredient for the crone; at dawn you set off after the Cockatrice.'), ch('A T-junction in the caves.', ['Go left', 182], ['Go right', 126]));
def(52, item('Glass prism'), to(274));
def(53, fight(foe('Mercenary Champion', 10, 11), {onWound:'blade53', foeAt:{v:22, to:[to(22)]}, lowSt:4, lowTo:[to(22)], onRound:'merc53', note:'When he wins a round, roll one die: 4–6, his jagged blade does 3 Stamina. A double 6 on your roll that wins the round knocks him down (117); bring him to 4 Stamina or less and you win (117). If his Attack Strength is ever 22, or he brings you to 4 Stamina or less, turn to 22.', win:117}));
def(54, ch('Under attack in the dark.', ['You have the Commune Special Skill', 122, 'sk:Commune'], ['Test your Luck', luck(122, 14, 'Test your Luck'), '!sk:Commune']));
def(55, K('shield', {n:'Dragon shield'}), to(353));
def(56, dz('fg', '1d6', 'The Flesh Grubs: roll one die and add 1'), K('grubs56'), to(116));
def(57, ch('The ghostly knight rides at the king!', ['Use Banish Spirit', 105, 'sk:Banish Spirit'], ['Use Holy Strike', 303, 'sk:Holy Strike'], ['Attack the ghost', 255]));
def(58, ch('Your double raises its weapon and advances.', ['Defend yourself', 113], ['Stay as you are', 286]));
def(59, note('Tied to a stone slab before the Clerics of Lein; the Arch-Cleric summons the Darkthorn.'), dz('r4', '4d6', 'Struggle with your bonds: roll four dice against your Stamina'), K('r4st', {y:279, n:108}));
def(60, fight([foe('First Chaos Centaur', 10, 9), foe('Second Chaos Centaur', 9, 10), foe('Third Chaos Centaur', 10, 10), foe('Fourth Chaos Centaur', 9, 11)], {mode:'all', bow:1, lance:1, fightStart:'centaur60', onWound:'cent60w', onHit:'cent60h', note:'All four at once. Without the Ride Special Skill your Attack Strength is 2 less. When a Centaur hits you, roll one die: odd, its chaotic weapon does 3. When you hit one, roll one die: odd, its armor takes 1 off your blow.', win:332}));
def(61, note('A great iron steam-engine powers the Juggernaut.'), fight(foe('Weaponmaster', 10, 12), {win:178}));
def(62, fight([foe('Knight', 7, 2), foe('Witch', 6, 2), foe('Horsehead', 6, 2), foe('Pickpocket', 6, 2), foe('Oddfellow', 7, 2)], {mode:'all', front:2, dmg:1, skMod:-1, rounds:16, after:152, note:'You only mean to disarm the mummers: two winning rounds against one puts him out of the fight (each counts as 1 Stamina here). Your Attack Strength is 1 less; two fight you at a time; after sixteen rounds, turn to 152.', win:152}));
def(63, to(243));
def(64, K('famine64'), to(114));
def(65, dz('hs', '1d6', 'The holy blast: roll one die (doubled, taken from the Lich)'), iff('n:hs>=5', [note('The holy blast destroys the Lich outright.'), to(181)], [flag('lich65'), to(283)]));
def(66, ch('A Demonic Slayer forms from the page!', ['Use Holy Strike', 223, 'sk:Holy Strike'], ['Use Banish Spirit', 237, 'sk:Banish Spirit'], ['Try to reverse the spell', 321], ['Attack it with your weapon', 13]));
def(67, fight(foe('Chaos Steed', 9, 12), {win:[K('bsAdj', {beast:-1}), K('battle', {adv:149, dis:254})]}));
def(68, to(40));
def(69, fight([foe('First branch', 8, 8), foe('Second branch', 8, 8)], {mode:'all', note:'The Tree Man is too strong to kill: sever both its branches and it retreats.', win:324}));
def(70, flag('words70'), note('Savant’s five Words of Power: “Xi Syte Nind Naderd Nuheno”, spoken before anything tainted with Chaos, would destroy it, and could be as dangerous to the speaker.'), to(212));
def(71, K('weapon', {n:'Lothar’s axe', kind:'axe'}), to(356));
def(72, flag('cw:Ronnoc'), ch('Connor is dead. Take his sword and lion shield?', ['Take Connor’s Magic Sword and the lion shield', [K('weapon', {n:'Connor’s Magic Sword', kind:'sword', magic:1}), K('shield', {n:'Lion shield'})]], ['Leave them', []]), K('skS', {add:{'Tracking':-2}, y:37, n:397, q:'Pursue the murderers: Test your Skill'}));
def(73, ch('A T-junction in the Cockatrice’s caves.', ['Go left', 182], ['Go right', 126]));
def(74, ch('The empty mill by the River Wende.', ['Enter and explore', 187], ['Leave Wendeford', 49]));
def(75, ch('A ghostly hand holding a dagger hovers over you!', ['Use Banish Spirit', 141, 'sk:Banish Spirit'], ['Fight it', 43]));
def(76, ch('“You must come with us.”', ['Go with the strange creatures', 368], ['Attack them now', 297]));
def(77, ch('The Clerics of Lein are hardly charitable.', ['Investigate further', 93], ['Waste no more time in Havalok', 219]));
def(78, flag('unhorsed'), st(-3, 'the fall from your mount'), sk(-1, 'the fall from your mount'), to(205));
def(79, st(-2, 'the clash of the two blasts'), to(162));
def(80, item('Backpack', 'Lantern', 'Tinderbox'), prov(5), gold(20), K('restPot', {n:2}), note('The flask with the Rune of Healing holds two tots of Restorative Potion: each restores your Stamina to its Initial level.'), ch('The Prophets of Doom and their mob block the road.', ['Ride through the mob', 114], ['Attack the prophets', 154], ['Talk your way out', 197]));
def(81, st(99, 'the blessing at the altar'), sk(99, 'the blessing at the altar'), to(23));
def(82, prov(3), luck(38, 346, 'A dark shape drops from the branches: Test your Luck'));
def(83, flag('grayeCap'), to(59));
def(84, luck(st(-2, 'the jump'), [st(-4, 'the jump'), sk(-1, 'a twisted ankle')], 'Jump from the burning Wicker Man: Test your Luck'), K('hon', {n:1}), ch('A Beast Men stockade in a ransacked village; one guard at its entrance.', ['Sneak into the camp', 340], ['Ride on', 296]));
def(85, st(4, 'Torrin’s rabbit stew'), K('armor', {n:'Silvered chainmail'}), lk(1, 'the silvered chainmail'), note('Torrin’s silvered chainmail: while you wear it, take 1 off any damage done to you in battle.'), ch('A blood-curdling howl in the night.', ['Leave the forge and investigate', 295], ['Wait and see', 19]));
def(86, ch('Distant chanting in the west.', ['Investigate the chanting', 365], ['Do not', 17]));
def(87, ch('Orange Ironbane fungi: their spores corrode metal.', ['Gather some Ironbane', 250], ['Ride round the clearing', 8]));
def(88, st(-2, 'the tree-trunk smashes into Firemane'), fight(foe('Hill Giant', 9, 11), {onWound:'giant88', note:'When the Giant wins a round, roll one die: a 5 does 3 Stamina; a 6 knocks you down and he gets a free strike (−2 more).', win:173}));
def(89, fight(foe('Bryar', 9, 9), {win:185}));
def(90, ch('A Cockatrice dies if it sees its reflection in a mirror.', ['Try it with a mirror: Test your Luck twice', [luck(luck(K('mirror90'), [flag('cock1'), to(27)], 'Test your Luck again'), [flag('cock1'), to(27)], 'Hold up the mirror: Test your Luck')], 'mirror'], ['Return to the fight', 27]));
def(91, item('Eagle helmet'), note('The splendid helmet with the eagle crest, taken at the sacking of Ventarc in 1805 Old Time.'), to(356));
def(92, end('dead', 'The Lord of the Forest gives you to the forest: the Wodewose dispense justice.'));
def(93, ch('The locked doors of the temple, wrapped in thick roots.', ['Knock on the doors (disguised, if you can)', 172], ['Leave the temple and Havalok', 219]));
def(94, ch('A spectre in its burial shroud howls a warning: the Haunt!', ['Use Banish Spirit', 190, 'sk:Banish Spirit'], ['Fight the apparition', 376]));
def(95, ch('A pool of darkness the lantern cannot pierce.', ['Risk entering it', 21], ['Leave the cairn', 316]));
def(96, end('dead', 'Surrounded by Chaos Knights, Belgaroth himself deals the death-blow.'));
def(97, note('Bryar the Arch-Cleric addresses the sect of the Darkthorn.'), ch('The Darkthorn rises from the roots!', ['Draw your weapon and do battle', 143], ['Use Holy Strike', 239, 'sk:Holy Strike'], ['Use Banish Spirit', 260, 'sk:Banish Spirit'], ['Use a Cleric’s Talisman', 28, 'has:Cleric’s Talisman'], ['Use the potion Witherwell', 41, 'has:Witherwell']));
def(98, ch('Carass: you plan to break through the enemy lines and board the Juggernaut.', ['Use Battle Tactics', 201, 'sk:Battle Tactics'], ['Otherwise', 382]));
def(99, note('Herluin’s spirit: the clerics are in league with the Usurping Serpent; he was foully slain by a Demon.'), to(166));
def(100, ch('The feast-hall of Caer Skaal; steps lead up.', ['You have the word Ronnoc', 54, 'cw:Ronnoc'], ['You have not', 14, '!cw:Ronnoc']));
def(101, note('The Juggernaut explodes and Belgaroth’s troops flee.'), lk(1, 'saving Carass'), K('hon', {n:1}), K('newSword'), prov(5), gold(20), st(5, 'a physician'), ch('The militia are willing to fight for you.', ['Take them with you (write down Ecrof)', [flag('cw:Ecrof'), flag('carass')]], ['Do not', []]), ch('You head south towards Caer Skaal.', ['You have the word Ecrof', 306, 'cw:Ecrof'], ['You have not', 2, '!cw:Ecrof']));
def(102, ch('Herluin’s cell: no smoke from the chimney, and the door is unlocked.', ['Enter the cell', 26], ['Leave the wood and Wendeford', 49]));
def(103, flag('cw:Eehsnab'), ch('Where did you come from?', ['From 175', 316, 'from:175'], ['From 163', 202, 'from:163']));
def(104, ch('You climb the Wicker Man to free the villagers.', ['You suffer from the Fear of Heights', K('skS', {add:2, y:192, n:265, q:'Climb the Wicker Man: Test your Skill, adding 2'}), 'fearH'], ['You do not', 192, '!fearH']));
def(105, to(356));
def(106, fight(foe('Hooded Attacker', 8, 8), {skMod:-1, onWound:'ball25', spare:{at:2, say:'You stop the fight.', to:[ch('The man is at your mercy.', ['Question him', 235], ['Finish him off', 354])]}, win:354, note:'Your Attack Strength is 1 less. When he wins a round, roll one die: 5–6, the spiked ball does 3 Stamina. Bring him to 2 Stamina or less and you can stop.'}));
def(107, end('dead', 'The Chaos Rune corrupts you: you become Belgaroth’s new champion.'));
def(108, end('dead', 'Your blood gives the Darkthorn new strength.'));
def(109, ch('A ghostly shape materializes among the desecrated coffins.', ['Use Banish Spirit', 63, 'sk:Banish Spirit'], ['Flee from the chamber', 243], ['Prepare to fight', 304]));
def(110, fight(foe('Murgrim', 10, 11), {win:242}));
def(111, note('Herluin’s note: the clerics weaken the forest’s elemental forces; their temple is near Havalok; Master Graye the miller in Wendeford is their spy.'), ch('Another line of enquiry.', ['Look for the miller', 74], ['Keep searching the cell', 274]));
def(112, flag('statue'), note('A moss-covered statue of an armored warrior holds a shield painted with a Dragon; the inscription honors Candraz.'), ch('Take the shield?', ['Try to take the shield', 55], ['Leave it', 353]));
def(113, end('dead', 'Your double beats you to the ground: the last thing you see is your own face.'));
def(114, st(-2, 'a pike'), K('hon', {n:-1}), to(200));
def(115, K('hounds115'));
def(116, fight(foe('Cadaver', 10, 12), {fightStart:'cadaver116', onRound:'cadKeep', loseRow:2, loseRowTo:56, note:'If you have the Fear of Spiders, your Attack Strength is 1 less. If he wins two rounds in a row, turn to 56.', win:199}));
def(117, flag('cw:Ecrof'), flag('stronn'), note('Stronn’s mercenaries will meet you at the deserted outpost of Harnwatch in one day’s time.'), to(314));
def(118, end('dead', 'The Crystal Orb amplifies Belgaroth’s bolt: it chars the flesh from your bones.'));
def(119, ch('A book in a language you do not understand.', ['You have the Arcane Lore Special Skill', 203, 'sk:Arcane Lore'], ['You do not', 66, '!sk:Arcane Lore']));
def(120, note('Belgaroth flies off on his winged steed to lead his army against the Citadel.'), ch('How will you pursue him?', ['You have a Golden Feather and know what to do', K('pz', {key:'feather120', q:'Turn the name into a number (A = 1 … Z = 26), multiply by the times you say it, and turn there', fail:210, need:'feather'}), 'has:Golden Feather'], ['You do not', 210]));
def(121, item('Raven charm'), gold(3), note('A small charm carved from dark wood in the shape of a raven.'), to(241));
def(122, flag('cw:Rotiart'), lk(1, 'Connor’s warning'), note('Connor’s ghost: a traitor called the Raven is among those who claim fealty to the king. Speak the traitor’s true name to reveal the truth.'), to(14));
def(123, gold(-5), note('The Mistress of the Sight.'), ch('The Mistress offers her scrying pool or the cards.', ['Spy on Belgaroth', 36], ['See your own future in the cards', 277]));
def(124, fight(foe('Ogre Overseer', 9, 10), {dmgAdj:-1, onWound:'whip124', note:'Its armor takes 1 off the damage your weapon does. When it wins a round, roll one die: on a 6 its whip pulls your weapon from your grasp (Skill −3 for the rest of the fight).', win:[K('whipEnd'), to(311)]}));
def(125, flag('boarHunt'), st(4, 'a night’s rest'), K('day'), ch('A fork in the overgrown track.', ['You have the Tracking Special Skill', 309, 'sk:Tracking'], ['Take the left fork', 385, '!sk:Tracking'], ['Take the right fork', 291, '!sk:Tracking']));
def(126, ch('A cavern full of snakes. Do you suffer from the Fear of Snakes?', ['You do', 252, 'fearSn'], ['You do not', 300, '!fearSn']));
def(127, note('Lord Taris Varen is the Raven! Belgaroth escapes through the archway.'), fight(foe('Raven', 7, 8), {win:176}));
def(128, to(166));
def(129, note('The sap of Lein renews the doors: the way into Belgaroth’s throne room opens. Belgaroth and the Elite Order of the Knights of Chaos advance on you.'), ch('Do you know five Words of Power?', ['Speak them backwards now', K('pz', {key:'words129', q:'The five Words of Power spoken backwards give a number: turn to it', fail:276, need:'words70'}), 'words70'], ['You do not, or will not use them', 276]));
def(130, K('skS', {add:{'!Ride':2}, y:205, n:78, q:'Duck under the rope: Test your Skill'}));
def(131, K('skS', {y:[], n:[iff('cw:Eugalp', st(-4, 'the spore-cloud'), st(-2, 'the spore-cloud'))], q:'Take the ring without disturbing the mould: Test your Skill'}), item('Shield Ring'), to(243));
def(132, st(-2, 'the Ironbane spores'), dz('ib', '1d6', 'Ironbane: roll one die for the pieces of armor and metal that rust'), K('rust132'), to(8));
def(133, K('hon', {n:-1}), to(332));
def(134, ch('The landlady of the Bristling Boar tells you of the great boar.', ['Ask where to find Herluin the Sage', 362], ['Ask about local rumors', 268], ['Leave the Bristling Boar and Wendeford', 49]));
def(135, st(3, 'the crone’s spit-roast rabbit'), note('The crone could cure your worst fears with special ingredients: the moss from a dead man’s scalp taken by moonlight, the tongue of a Cockatrice and a Banshee’s tooth.'), ch('Will you take up her offer?', ['You suffer from a fear and want her cure', 51, 'anyFear'], ['Turn in for the night and leave at dawn', [K('day'), to(379)]]));
def(136, K('hon', {n:1}), note('The Guardian Elves of Lein lead you to Elaina, Sorceress-Priestess of the Guardian Elves.'), ch('“We must know that you intend the forest only good.”', ['You have a twisted staff', 315, 'has:Twisted staff'], ['You do not', 194, '!has:Twisted staff']));
def(137, ch('The southern mound has been used recently. Which way?', ['North', 95], ['South', 175], ['East', 339], ['West', 350]));
def(138, note('Belgaroth: “Will you turn from Telak and join my Knights of Chaos?” You have strayed into the Chaos Rune in the flagstones.'), dz('hr', '1d6', 'The Chaos Rune: roll one die and add 7 (2 more with a moon shield), against your Honor'), K('rune138'));
def(139, ch('Stronn the Guildmaster: best our champion and we join your crusade.', ['Fight the champion', 53], ['Leave the Mercenaries’ Guild and Havalok', 314]));
def(140, to(18));
def(141, ch('The ghostly hand drops its dagger.', ['Take the Assassin’s Dagger', item('Assassin’s Dagger')], ['Leave it', []]), lk(1, 'halting the evil scheme'), K('day'), st(2, 'the rest of the night'), to(285));
def(142, ch('A small cave mouth below the castle’s eastern escarpment.', ['Explore the passageway', 167], ['Return to the gatehouse', 363]));
def(143, dz('th', '1d6', 'The Darkthorn’s thorns: roll one die and add 2'), K('thorns143'), ch('Your weapon is useless. Will you use:', ['Holy Strike', 239, 'sk:Holy Strike'], ['Banish Spirit', 260, 'sk:Banish Spirit'], ['A Cleric’s Talisman', 28, 'has:Cleric’s Talisman'], ['The potion Witherwell', 41, 'has:Witherwell'], ['None of these', end('dead', 'The Darkthorn crushes the life out of you.'), 'noDark']));
def(144, end('dead', 'The silver-tipped spear sails past Belgaroth’s head; his bolt knocks you into oblivion.'));
def(145, st(-3, 'the phantom horse’s hoofs'), ch('The ghostly knight rides at the king!', ['Use Banish Spirit', 105, 'sk:Banish Spirit'], ['Use Holy Strike', 303, 'sk:Holy Strike'], ['Attack the ghost', 255]));
def(146, st(-5, 'red-hot ash from the chute'), to(220));
def(147, ch('A messenger from Cleeve Manor asks your aid against a rogue boar.', ['Go with him to Cleeve Manor', 325], ['Press on to reach Havalok by nightfall', 191]));
def(148, ch('The villagers of Assart cheer.', ['Use Battle Tactics to organize a small fighting force', 224, 'sk:Battle Tactics'], ['Otherwise', 5]));
def(149, fight(foe('Beast Man Champion', 12, 14), {foeDmg:3, note:'His sickle-blade does 3 Stamina when it hits you.', win:236}));
def(150, ch('A terrible monster has blighted Ennox; its breath paralyzes or kills.', ['Agree to help them', 73], ['Leave Ennox and press on', 133]));
def(151, K('skS', {y:247, n:386, q:'Creep past the guard: Test your Skill'}));
def(152, K('hon', {n:1}), gold(8), note('The Captain of the Watch thanks you: you will always be welcome in Havalok.'), to(45));
def(153, K('sepSk'), to(243));
def(154, R6([[1, 2, 183], [3, 4, 298], [5, 6, 64]], 'You charge the prophets: roll one die'));
def(155, end('dead', 'The Throne of Agony: hidden blades close in on you.'));
def(156, to(121));
def(157, fight(foe('Initiate', 7, 6), {rounds:6, after:364, note:'If the fight lasts more than six Attack Rounds, turn to 364.', win:287}));
def(158, to(82));
def(159, end('dead', 'Belgaroth’s army sweeps over you: Ruddlestone is crushed beneath the Iron Fist.'));
def(160, st(4, 'the healing liquid'), ch('What now?', ['Read the letter', 377], ['Leave the mill', 49]));
def(161, ch('A locked iron box in the debris.', ['Open it with a small iron key', 232, 'has:Small iron key'], ['Leave it for now (note this section: 161)', [flag('box161'), to(274)]]));
def(162, fight(foe('Belgaroth', 12, 17), {foeDmg:3, dmgAdj:-1, onWound:'rune162', onRound:'bel162', note:'His Runesword does 3 Stamina and drains 1 Honor (at 0 Honor you are his). His plate armor takes 1 off your blows. At 7 Stamina or less, the fight turns.'}));
def(163, st(-2, 'the spectre’s claw'), sk(-1, 'the spectre’s claw'), flag('from163'), unflag('from175'), note('The Cailleach, the Banshee of the Cairns of Dunar.'), ch('The Banshee howls.', ['Use Banish Spirit', 103, 'sk:Banish Spirit'], ['You cannot', 345]));
def(164, to(248));
def(165, fight([foe('First Fire Imp', 9, 4), foe('Second Fire Imp', 8, 4), foe('Third Fire Imp', 7, 5)], {mode:'all', skMod:-2, note:'All three at once; your vertigo costs 2 from your Attack Strength.', win:222}));
def(166, K('owl166'));
def(167, K('gate167'));
def(168, item('Cockatrice claw'), K('hon', {n:1}), prov(2), note('Legend tells of Aelgar in one of the burial mounds of the ancient kings, the Cairns of Dunar, half a day’s ride south-west — haunted by the Cailleach.'), ch('Where now?', ['Ride to the burial mounds', 323], ['Stay on the road south', 332]));
def(169, K('skS', {add:2, y:245, n:end('dead', 'Vertigo topples you from the bridge onto the rocks below.'), q:'Control your vertigo: Test your Skill, adding 2'}));
def(170, st(-2, 'the calthrops'), gold(3), to(241));
def(171, note('A wall of burning oil traps the furious shaman with you.'), fight(foe('Beast Man Shaman', 8, 7), {onWound:'shaman171', note:'If he wins the first Attack Round, his bolt of dark energy does 5 Stamina.', win:104}));
def(172, ch('The doors open a crack. Are you wearing a green cloak and hood?', ['Yes', 307, 'has:Green cloak and hood'], ['No', 225, '!has:Green cloak and hood']));
def(173, ch('Nothing of value on the Giant.', ['You have the word Ecrof', 306, 'cw:Ecrof'], ['You have not', 2, '!cw:Ecrof']));
def(174, dz('ib', '1d6', 'The Ironbane spores: roll one die (half, rounded up, of your metal pieces rust)'), K('rust174'), to(8));
def(175, flag('from175'), unflag('from163'), note('The Cailleach, the Banshee of the Cairns of Dunar (note this section: 175).'), ch('The Banshee wails.', ['Use Banish Spirit', 103, 'sk:Banish Spirit'], ['You cannot', 345]));
def(176, fight(foe('Night-mare', 10, 11), {bow:1, holy:1, onRound:'mare176', note:'Bring the Night-mare to 6 Stamina or less and turn to 120. Holy Strike: −2 Stamina and −1 Skill to it.', win:120}));
def(177, K('armor', {n:'Breastplate', ac:1, sk:-1}), note('The breastplate takes 1 off any damage done to you, but your Attack Strength is 1 less in combat.'), to(356));
def(178, luck(101, 233, 'The Juggernaut is breaking apart: Test your Luck'));
def(179, to(354));
def(180, end('dead', 'Elemental Chaos surges through your charm: your adventure ends here.'));
def(181, ch('Exhausted, in the torrential rain.', ['Find shelter in the hills', 327], ['Push on to your destination', 85]));
def(182, st(-1, 'a dead-end and back'), to(126));
def(183, st(-2, 'the prophet’s scythe'), to(114));
def(184, note('A Beast Men horde charges your small force.'), K('bsInit', {beast:10, early:4}), K('battle', {adv:149, dis:67}));
def(185, note('Bryar: “From this moment onwards, fear and dread shall rule your life!”'), R6([[1, 2, flag('fearSp')], [3, 4, flag('fearSn')], [5, 6, flag('fearH')]], 'A chill of irrational fear: roll one die (1–2 Spiders, 3–4 Snakes, 5–6 Heights)'), K('hon', {n:1}), ch('Bryar’s twisted staff lies by his body.', ['Take the twisted staff', item('Twisted staff')], ['Leave it', []]), ch('Were you captured by Master Graye the Miller?', ['Yes', 213, 'grayeCap'], ['No', 219, '!grayeCap']));
def(186, st(4, 'Telak’s altar'), sk(1, 'Telak’s altar'), lk(1, 'Telak’s altar'), flag('khrizat'), note('Khrizat’s Gift: once, you may conjure a small ball of fire that does 4 Stamina to an enemy.'), to(23));
def(187, ch('Something hard and heavy hits you on the head. Are you wearing a helmet?', ['Yes', 25, 'helmet'], ['No', 370, '!helmet']));
def(188, luck(328, 208, 'The mummers’ dragon breathes fire: Test your Luck'));
def(189, to(212));
def(190, to(289));
def(191, luck(38, 346, 'A dark shape drops from the branches: Test your Luck'));
def(192, R6([[1, 3, 265], [4, 6, 84]], 'A volley of spears: roll one die'));
def(193, K('shop193'), ch('“Could you help me with a problem I’m having?”', ['Help the alchemist', 227], ['Try to recruit a small army', 139], ['Leave Havalok', 314]));
def(194, to(278));
def(195, ch('A great bell tolls in the bell-tower among roosting bats.', ['Try to stop the bell tolling', 234], ['Leave and search elsewhere', 31]));
def(196, dz('r3', '3d6', 'Control the Words of Power: roll three dice against your Stamina'), K('r3st', {y:229, n:180}));
def(197, K('skS', {add:1, y:348, n:261, q:'Deter the mob: Test your Skill, adding 1'}));
def(198, ch('A T-junction: a dead-end to the left, a portcullis to the right.', ['Investigate the dead-end', 335], ['Inspect the portcullis', 212]));
def(199, lk(2, 'freeing Assart'), K('hon', {n:1}), ch('Return to Assart.', ['You have the word Reggad', 249, 'cw:Reggad'], ['You have not', 374, '!cw:Reggad']));
def(200, K('day0'), ch('Night by a copse off the road.', ['You have the Commune Special Skill', 75, 'sk:Commune'], ['Test your Luck', luck(75, 228, 'Test your Luck'), '!sk:Commune']));
def(201, fight(foe('Chaos Warrior', 10, 9), {foeDmg:3, skMod:-1, foeAt:{v:22, to:[end('dead', 'The Chaos Warrior’s blow knocks you off the battlements to your doom.')]}, note:'His two-handed sword does 3 Stamina; on the battlements your Attack Strength is 1 less. If his Attack Strength is ever 22, you fall to your doom.', win:50}));
def(202, ch('Dusk at the burial mounds.', ['You do not have the word Eehsnab', 163, '!cw:Eehsnab'], ['You have it', [st(2, 'a peaceful night'), K('day'), to(60)], 'cw:Eehsnab']));
def(203, ch('A spell for summoning assistance.', ['Keep reading', 66], ['Stop', 166]));
def(204, st(-4, 'Morgwyn’s bolt of black lightning'), to(29));
def(205, iff('unhorsed', fight([foe('Cut-throat', 6, 5), foe('Bandit', 7, 6), foe('Renegade Monk', 6, 7), foe('Wolfshead', 8, 7)], {mode:'all', note:'Unhorsed, you must fight them all at once.', win:246}), fight([foe('Cut-throat', 6, 5), foe('Bandit', 7, 6), foe('Renegade Monk', 6, 7), foe('Wolfshead', 8, 7)], {skMod:1, note:'Still mounted: one at a time, with 1 added to your Attack Strength.', win:246})));
def(206, to(82));
def(207, end('dead', 'Your brave fighters fall one by one; you die heroically, but Ruddlestone is still doomed.'));
def(208, st(-4, 'the dragon’s flames'), to(328));
def(209, st(-2, 'thrown from the saddle'), to(256));
def(210, end('dead', 'Belgaroth vanishes into the night; his army hurls you from the battlements.'));
def(211, K('skS', {y:[], n:st(-2, 'the dagger in your back'), q:'Parry the ghostly attacker’s lunge: Test your Skill'}), K('day'), flag('cw:Reggad'), to(285));
def(212, ch('The portcullis is not locked in position.', ['Use Ironbane on it', 372, 'has:Ironbane'], ['Raise it with your bare hands', 259]));
def(213, note('Firemane has followed you to the clerics’ temple.'), ch('Two roads lead from Havalok.', ['Make the detour to Torrin’s forge near Ennox', 283], ['Head directly south, skirting the Forest of Lein', 130]));
def(214, iff('cw:Eugalp', [st(-6, 'the spore-cloud and the leper’s disease'), sk(-1, 'the spore-cloud and the leper’s disease')], st(-3, 'the spore-cloud')), ch('A gold ring inscribed with a shield on the dead knight’s finger.', ['Take the ring', 131], ['Leave the crypt', 243]));
def(215, flag('cadaver'), note('An old journal in the Elders’ Meeting House, dated two months after the Necromage Cadaver was laid to rest: the Great Bell has begun to toll again.'), to(31));
def(216, st(-3, 'the forester’s trap'), sk(-1, 'the forester’s trap'), to(291));
def(217, st(2, 'a peaceful night'), K('day'), st(-2, 'the crone’s foul potion'), lk(1, 'renewed confidence'), sk(1, 'renewed confidence'), K('noFear'), to(332));
def(218, note('Belgaroth hesitates: what is he preparing?'), ch('Attack him with:', ['A Black Crystal Orb', 118, 'has:Black Crystal Orb'], ['Aelgar, the Elf-Spear', 262, 'has:Aelgar'], ['A crossbow', 299, 'has:Crossbow'], ['Holy Strike', 79, 'sk:Holy Strike'], ['Your weapon', 20]));
def(219, ch('Two roads lead from Havalok’s South Gate.', ['Make the detour to Torrin’s forge near Ennox', 283], ['Head directly south, skirting the Forest of Lein', 130]));
def(220, ch('A dark chamber at the base of the tower: an iron-bound door and a spiral staircase.', ['Open the door', 124], ['Climb the staircase', 311]));
def(221, item('Cockatrice tongue'), note('The last ingredient is the tooth of the Cailleach, the Banshee of the Cairns of Dunar.'), ch('What now?', ['Go after the Banshee and its tooth', 323], ['Forget the whole idea and head south', 332]));
def(222, ch('Your double transforms into a decaying horror.', ['Attack it', 113], ['Wait and see what happens', 58]));
def(223, K('magicOnly', {to:fight(foe('Demonic Slayer', 9, 6), {noArmor:1, note:'Only a magical weapon can harm it, and no armor bonus helps you.', win:128}), dead:'Without a magical weapon you meet the same fate as Herluin.'}));
def(224, note('Your makeshift army of villagers follows you to Myrton.'), R6([[1, 1, 358], [2, 2, 275], [3, 3, 358], [4, 4, 275], [5, 5, 358], [6, 6, 275]], 'Break through the undead lines: roll one die (odd 358, even 275)'));
def(225, to(59));
def(226, flag('noBow386'), to(386));
def(227, note('Pyritees’ grid of alchemical weights: work out the weight of each element and the two missing column numbers.'), ch('Can you solve the problem?', ['Add the two missing weights and turn there', K('pz', {key:'grid227', q:'The sum of the two missing weights', fail:ch('You cannot solve it.', ['Try to recruit a small army', 139], ['Leave Havalok', 314])})], ['Try to recruit a small army', 139], ['Leave Havalok', 314]));
def(228, st(-2, 'the floating dagger'), ch('A ghostly hand holds a bloody dagger over you!', ['Use Banish Spirit', 141, 'sk:Banish Spirit'], ['Fight it', 43]));
def(229, dz('kn', '1d6', 'The charm: roll one die and add 5 (6 with Holy Strike) — the Chaos Knights destroyed'), K('knights229'));
def(230, K('crossbow230'), note('Shamar’s crossbow, with six bolts (three blessed, harming undead and Demons): when you may use it, Test your Skill (adding 2 without Target); a hit does 2 Stamina.'), to(356));
def(231, K('weapon', {n:'Shadowbane', kind:'sword', magic:1, undead:1}), lk(1, 'finding Shadowbane'), note('Shadowbane: against the undead, +1 to your Attack Strength and 3 Stamina a hit.'), to(316));
def(232, item('Black Crystal Orb'), to(274));
def(233, fight(foe('Hobgoblin Fanatic', 7, 6), {rounds:4, after:4, note:'If the fight lasts more than four Attack Rounds, turn to 4.', win:101}));
def(234, flag('bell234'), lk(1, 'silencing the bell'), note('While you are in Myrton, the Skill of any undead you face is 1 less.'), fight(foe('Vampire Bat', 7, 6), {win:[K('lantern234'), to(31)]}));
def(235, luck(179, 83, 'Sleeping Grass pollen: Test your Luck'));
def(236, ch('Your men can win.', ['You have Lord Varen’s soldiers in your force', 35, 'varenSoldiers'], ['You have not', 302, '!varenSoldiers']));
def(237, st(-3, 'the Demon’s talons'), to(13));
def(238, end('dead', 'The Assassin’s Dagger has caught up with you at last.'));
def(239, ch('The beast reels.', ['Attack it with your weapon', 143], ['Use Banish Spirit', 260, 'sk:Banish Spirit'], ['Use a Cleric’s Talisman', 28, 'has:Cleric’s Talisman'], ['Use the potion Witherwell', 41, 'has:Witherwell']));
def(240, ch('A Poltergeist attacks!', ['Send it away with Banish Spirit', 198, 'sk:Banish Spirit'], ['Fend it off for five Attack Rounds', fight(foe('Poltergeist', 9, 99), {noDmg:1, rounds:5, after:198, note:'It cannot be hit: fend it off for five Attack Rounds to reach the door.', win:198})]));
def(241, K('payInn', {n:3}), note('A comet in the night sky: a portent of impending disaster.'), st(2, 'an untroubled night'), K('day'), ch('Havalok in the morning.', ['Visit the markets', 334], ['Try to recruit an army', 139]));
def(242, note('The Celastrix, messenger of the gods, is caged here.'), item('Golden Feather'), flag('feather'), note('“When you need my help, simply burn this feather and call my name three times.”'), lk(1, 'releasing the Celastrix'), K('hon', {n:1}), to(296));
def(243, ch('A square chamber with three archways; you entered from the east.', ['You have the Arcane Lore Special Skill', 16, 'sk:Arcane Lore'], ['South', 361, '!sk:Arcane Lore'], ['West', 391, '!sk:Arcane Lore'], ['North', 109, '!sk:Arcane Lore']));
def(244, ch('The man-at-arms offers a game of Dragon’s Hoard for a stake of 6 Gold Pieces.', ['Play', [gold(-6), K('hoard')], 'gold>=6'], ['Do not play', 40]));
def(245, ch('The Shrine of the Templars: “Who seeks entrance?”', ['Your Honor is 11 or more', 330, 'n:hon>=11'], ['It is less', 257, 'n:hon<11']));
def(246, gold(8), item('Silver locket'), ch('The outlaws’ weapons are not magical.', ['Take a quarterstaff', K('weapon', {n:'Quarterstaff', kind:'staff', spare:1})], ['Take a dagger', K('weapon', {n:'Dagger', kind:'dagger', spare:1})], ['Take a sword', K('weapon', {n:'Sword', kind:'sword', spare:1})], ['Take nothing', []]), to(332));
def(251, ch('Belgaroth weakens; the black bird flaps towards an archway.', ['You have the word Rotiart', 360, 'cw:Rotiart'], ['You have not', 96, '!cw:Rotiart']));
def(252, K('skS', {add:2, y:[flag('snake300'), to(300)], n:[K('hon', {n:-1}), lk(-1, 'cowardice'), to(332)], q:'Overcome your phobia: Test your Skill, adding 2'}));
def(253, lk(1, 'a clean shot'), to(121));
def(254, fight(foe('Gorehorn', 8, 9), {fightStart:'gore254', note:'If he wins two rounds in a row, roll one die: odd, his horn gores you for 4 Stamina.', win:[K('bsAdj', {beast:-1}), K('battle', {adv:149, dis:207})]}));
def(255, fight(foe('Spectral Knight', 9, 8), {win:356}));
def(256, fight(foe('Great Boar', 8, 8), {bow:1, lance:1, fightStart:'missileDmg', win:86}));
def(257, lk(-1, 'turned away from the shrine'), to(23));
def(258, note('Awenydion in a trance: beware the beasts that are men, and heed well the words of the warrior of stone. Hurry to the Fortress of the Skull.'), lk(1, 'the warning'), to(125));
def(259, end('dead', 'The rattling portcullis brings the guards: you die quickly but valiantly.'));
def(260, st(-2, 'the Darkthorn’s vine'), ch('What next?', ['Attack with your weapon', 143], ['Use Holy Strike', 239, 'sk:Holy Strike'], ['Use a Cleric’s Talisman', 28, 'has:Cleric’s Talisman'], ['Use the potion Witherwell', 41, 'has:Witherwell']));
def(261, st(-2, 'a pike'), K('hon', {n:-1}), to(200));
def(262, st(-5, 'Belgaroth’s bolt'), to(162));
def(263, ch('The Cairns of Dunar: four tumuli round a ring of stones.', ['Leave the Cairns', 202], ['You have the Tracking Special Skill', 137, 'sk:Tracking'], ['North mound', 95, ['!sk:Tracking', 'has:Lantern']], ['South mound', 175, ['!sk:Tracking', 'has:Lantern']], ['East mound', 339, ['!sk:Tracking', 'has:Lantern']], ['West mound', 350, ['!sk:Tracking', 'has:Lantern']]));
def(264, st(-1, 'the vines'), to(17));
def(247, ch('A two-headed, wolf-like creature is chained before the hall.', ['Throw it some food', 342, 'prov>=1'], ['Attack it', 331]));
def(248, K('shop248'), ch('Aureus Pyritees, Alchemist.', ['Enter the building', 193], ['Try to recruit an army', 139], ['Leave Havalok', 314]));
def(249, note('The Assassin’s Dagger has tracked you down.'), ch('The spectral hand hovers at the top of the steps.', ['Cast Holy Oil over it', [K('useOil'), unflag('cw:Reggad'), ch('The dagger drops.', ['Take the dagger', item('Assassin’s Dagger')], ['Leave it', []]), to(374)], 'oil'], ['Fight it once again', fight(foe('Assassin’s Dagger', 10, 99), {noDmg:1, rounds:4, after:374, winRow:2, winRowTo:374, note:'You cannot destroy it: two winning rounds in a row, or four rounds in all, and you escape.'})]));
def(250, K('skS', {y:266, n:174, q:'Gather the Ironbane gingerly: Test your Skill'}));
def(265, end('dead', 'The Beast Men cut you down and fire the Wicker Man.'));
def(266, item('Ironbane'), note('Ironbane: before a fight with an armored opponent, roll one die — 1–2 destroys its armor, 3–4 its metal weapon (its Skill −3), 5–6 both. Usable once.'), to(8));
def(267, note('Connor: Belgaroth has the support of Murgrim the Cruel and his Chaos Beast Men, who have captured the Bird of Light.'), to(72));
def(268, note('Rumors: Serlo the gravedigger saw a priest’s ghost; the moon turned the color of blood; druids and robber bands roam.'), ch('Ask the landlady:', ['Where to find the sage', 362], ['About the inn’s name', 134], ['Leave Wendeford', 49]));
def(269, drop('Ironbane'), note('The Iron Golem rusts into a heap of red powder.'), R6([[1, 2, 347], [3, 6, 50]], 'Roll one die'));
def(270, note('Cadaver the Necromage climbs from his sarcophagus; his servant Deathshead flies at you.'), fight(foe('Deathshead', 9, 5), {holy:1, note:'Holy Strike: −2 Stamina and −1 Skill to it.', win:116}));
def(271, end('dead', 'A Chaos Warrior patrol raises the alarm: you are overwhelmed.'));
def(272, fight(foe('Bryar', 9, 9), {skMod:-2, note:'The weeds hamper you: your Attack Strength is 2 less.', win:185}));
def(273, fight(foe('Horned Serpent', 8, 13), {skMod:-2, note:'Your phobia costs you 2 from your Attack Strength.', win:222}));
def(274, K('search274'));
def(275, fight([foe('First Horseman', 7, 7), foe('Second Horseman', 6, 7), foe('Third Horseman', 7, 6)], {mode:'all', fightStart:'ride275', note:'All three at once. Without the Ride Special Skill your Attack Strength is 2 less.', win:31}));
def(276, end('dead', 'The Chaos Knights surround you and smash you to the floor.'));
def(277, note('The Cards of Divination: the Lord of the Forest awaits you, and the prisoners of the Wicker Man need your aid. The Dread Lord grows stronger every day.'), to(248));
def(278, ch('Something large moves among the trees to your left.', ['Discover what is making the noise', 69], ['Ignore it and continue', 324]));
def(279, ch('You break free and snatch your backpack; the Darkthorn rises!', ['Draw your weapon and do battle', 143], ['Use Holy Strike', 239, 'sk:Holy Strike'], ['Use Banish Spirit', 260, 'sk:Banish Spirit'], ['Use a Cleric’s Talisman', 28, 'has:Cleric’s Talisman'], ['Use the potion Witherwell', 41, 'has:Witherwell']));
def(280, note('The Lord of the Forest lets you pass freely in search of the Elf-Spear.'), fight(foe('Knight of the Flame', 12, 12), {foeDmg:3, note:'His fire-sword does 3 Stamina when it hits you.', win:33}));
def(281, note('The minstrels play the Ballad of Sir Rhyaddan the Crusader.'), flag('ballad2'), to(40));
def(282, end('dead', 'You lose your grip on the Celastrix’s crest and plummet earthwards.'));
def(283, iff('lich65', [], st(-1, 'the falling corpse')), ch('The Lich animated by the corruption attacks!', ['Use Holy Strike', 65, ['sk:Holy Strike', '!lich65']], ['Fight it in the driving rain', fight(foe('Lich', 8, 9), {fightStart:'lich283', onRound:'mud283', note:'After three Attack Rounds the mud costs you 1 from your Attack Strength.', win:181})]));
def(284, K('skN', {n:3, y:171, n2:265, q:'Creep past the Beast Men'}));
def(285, ch('Wendeford in a pleasant valley.', ['Find out more in Wendeford', 317], ['Ride straight through', 49]));
def(286, K('restFight'), note('You face the double, a manifestation of your own dark side: everything in the shrine was an illusion.'), K('weapon', {n:'Aelgar', kind:'spear', magic:1, undead:1}), item('Aelgar'), flag('aelgar'), K('noFear'), lk(1, 'Telak’s blessing'), ch('Do you have a shield?', ['Yes', 344, 'shield'], ['No', 23, '!shield']));
def(287, ch('Bryar raises his twisted staff and the weeds shoot towards you.', ['You have a Cleric’s Talisman', 89, 'has:Cleric’s Talisman'], ['You do not', 272, '!has:Cleric’s Talisman']));
def(288, flag('cw:Ecrof'), flag('varenSoldiers'), note('Lord Varen’s soldiers will meet you at the deserted outpost of Harnwatch in two days.'), to(82));
def(289, ch('The sepulchre’s morbid carvings.', ['You have the Commune Special Skill', 153, 'sk:Commune'], ['Test your Luck', luck(243, 153, 'Test your Luck'), '!sk:Commune']));
def(290, ch('Enchanted double-doors: something magical is needed.', ['Use the sap from the Forest of Lein', 129, 'has:Sap of Lein'], ['You have none', 388, '!has:Sap of Lein']));
def(291, K('skS', {add:{'!Tracking':1, 'has:Hunting Charm':-1}, y:343, n:30, q:'Follow the boar’s trail: Test your Skill'}));
def(292, fight(foe('Crone', 6, 5), {skMod:-1, note:'The dust in your eyes: your Attack Strength is 1 less.', win:[st(2, 'a night’s sleep'), K('day'), prov(2), to(379)]}));
def(293, ch('The third murderer tries to escape.', ['Shoot him with your crossbow', K('bowShot', {y:253, n:3}), 'has:Crossbow'], ['Pursue him on Firemane', 3]));
def(294, ch('A Reptilian emerges in the pit.', ['Run for the far door: Test your Luck', luck(329, [st(-2, 'a great clawed foot'), fight(foe('Reptilian', 10, 15), {win:329})], 'Dash across the pit: Test your Luck')], ['Fight it', fight(foe('Reptilian', 10, 15), {win:329})]));
def(295, dz('d1', '2d6', 'The distance to the forge: roll two dice'), dz('d2', '2d6', 'How far you get: roll two dice again'), K('race295'));
def(296, st(2, 'a night’s sleep'), K('day'), note('The ancient battlefield before Caer Skaal; a black knight rides out of the mist.'), fight(foe('Chaos Knight Champion', 12, 12), {fightStart:'joust296', postRound:'joust296', note:'A joust: without a lance (or the Lance skill), your Attack Strength is 1 less, and 1 less again without Ride. If he wins two rounds before you do, you are unhorsed (−4 Stamina) and fight on at −2; with a lance, if you win two first, he is unhorsed and you gain +2.', win:351}));
def(297, ch('What will you use against these strange creatures?', ['A Cleric’s Talisman', 140, 'has:Cleric’s Talisman'], ['The potion Witherwell', 349, 'has:Witherwell'], ['Your weapon', 18]));
def(298, st(-3, 'the leper’s wasting disease'), sk(-1, 'the leper’s wasting disease'), lk(-1, 'the leper’s curse'), flag('cw:Eugalp'), to(114));
def(299, drop('Crossbow'), st(-5, 'Belgaroth’s bolt'), to(162));
def(300, fight(foe('Snakes', 8, 11), {fightStart:'snakes300', note:'Unless you drink Antitoxin, each time they bite you, you lose 4 Stamina.', win:27}));
def(301, st(-3, 'the cart’s shaft'), lk(-1, 'losing the thieves'), to(45));
def(302, ch('Chaotic reinforcements are coming.', ['Fight on', 207], ['Command your men to retreat and break through on Firemane', 322]));
def(303, to(255));
def(304, note('The ghost of Guildas, once priest of Myrton: a courageous knight lies to the south with weapons to defeat the undead lord. Speak the Necromage’s name before the Door of Skulls: letters A = 1 … Z = 26, total times five.'), ch('Where now?', ['Go south to the knight’s tomb', 361], ['Follow the western passage', 391]));
def(305, item('Small iron key', 'Hunting Charm'), to(274));
def(306, K('army306'));
def(307, ch('“Password!”', ['You know the password', K('pz', {key:'pass307', q:'Add the letters of the password (A = 1 … Z = 26) and turn there', fail:225, need:'password'})], ['You do not', 225]));
def(308, ch('Do you know how to get to Aelfgar’s resting-place?', ['You have all three clues', K('pz', {key:'aelfgar308', q:'Put the three numbers hidden in the clues together, in the order found, and turn there', fail:48, need:'clue3'})], ['Abandon the quest for Aelfgar and head south', 48]));
def(309, ch('A large animal took the right-hand path; humanoid footprints the left.', ['Take the left track', 385], ['Take the right track', 291]));
def(310, fight(foe('Hellhound', 7, 6), {postRound:'flame310', note:'After each Attack Round, roll one die: 1–2, its fiery breath burns you for 1 Stamina.', win:115}));
def(311, ch('Another iron-bound door with rhythmic clanking behind it.', ['Open the door', 61], ['Climb to the next level', 357]));
def(312, luck(394, 264, 'Chase the panicking priest: Test your Luck'));
def(313, note('A spell-lock: decode the number hidden in the symbol.'), ch('Can you work out the number?', ['Turn to the number you have worked out', K('pz', {key:'lock313', q:'The number hidden in the symbol', fail:212})], ['Return to the portcullis', 212]));
def(314, ch('Oddfellow’s Mummers perform in the square.', ['Watch the mummers', 188], ['Make for the South Gate', 45]));
def(315, item('Sap of Lein', 'Elven Amulet'), note('Elaina gives you the life-blood of Lein in an ornate bottle, and an Elven Amulet.'), to(278));
def(316, ch('Which mound now?', ['The northern', 95], ['The southern', 175], ['The eastern', 339], ['The western', 350], ['Leave the Cairns of Dunar', 202]));
def(317, ch('The Bristling Boar. A tankard of ale costs 1 Gold Piece (up to 2 Stamina).', ['Buy a drink', [gold(-1), st(2, 'a tankard of ale'), to(317)], ['gold>=1', 'st<stI']], ['Ask where to find Herluin the Sage', 362], ['Ask about local rumors', 268], ['Ask about the inn’s name', 134]));
def(318, end('dead', 'Belgaroth’s dark bolt knocks you from the Celastrix’s back: you plunge to your death.'));
def(319, K('hon', {n:-2}), ch('An abandoned woodman’s hut for the night.', ['You have the word Reggad', 371, 'cw:Reggad'], ['You have not', [st(1, 'a poor night'), K('day'), to(48)], '!cw:Reggad']));
def(320, flag('shieldRing'), note('The Shield Ring: while you wear it, every enemy’s Attack Strength is 1 less.'), lk(1, 'the Shield Ring'), to(391));
def(321, K('reverse321'));
def(322, note('Your soldiers scatter southwards towards Harnwatch; you ride round the Beast Men’s camp.'), ch('A stockade among the ruined houses; one guard.', ['Sneak into the camp', 340], ['Ride on', 296]));
def(323, ch('The Maiden, a single standing stone.', ['You have the Commune Special Skill', 380, 'sk:Commune'], ['Test your Luck', luck(380, 263, 'Test your Luck'), '!sk:Commune']));
def(324, ch('A man of leaves rises from the clearing.', ['Defend yourself', 297], ['Wait for them to move first', 76]));
def(325, note('Cleeve Manor’s great hall before the feast.'), ch('While you wait:', ['Study the tapestries', 341], ['Watch the board game', 244], ['Look at the trophies', 68], ['Listen to the minstrels', 281]));
def(326, ch('A boar-headed guard at the stockade entrance.', ['Attack the guard', 386], ['Distract it and sneak past', 151], ['Bluff your way in', 226]));
def(327, ch('An old hag yells at you from a decorated cave.', ['Attack the crone', 292], ['Speak to her and calm her down', 135]));
def(328, fight(foe('Mummers’ Dragon', 8, 7), {win:387}));
def(329, fight(foe('Iron-Eater', 4, 5), {fightStart:'iron329', note:'If it wins a round it eats one piece of your armor; once it lands on you, each round you lose, another goes.', win:47}));
def(330, note('The shrine of the Templars: something stirs in the centre of the room.'), ch('Which fear do you suffer from?', ['The Fear of Spiders', 366, 'fearSp'], ['The Fear of Snakes', 273, ['fearSn', '!fearSp']], ['The Fear of Heights', 165, ['fearH', '!fearSp', '!fearSn']], ['None', 222, 'noFears']));
def(331, fight([foe('Rabid Chaos Hound (left head)', 7, 7), foe('Rabid Chaos Hound (right head)', 7, 7)], {mode:'all', shared:1, rounds:4, after:39, note:'Both heads attack each round: treat it as two opponents sharing one Stamina of 7. On the fifth round, turn to 39. If you win, and it bit you, lose 2 more Stamina (4 with the word Eugalp).', onWound:'bit331', fightStart:'hound331', win:[K('rabid331'), to(110)]}));
def(332, note('Assart: the dead of Myrton rise each night; a Necromancer is building an army of the undead.'), ch('Will you help the people of Assart?', ['Help them', 148], ['Go directly for the root of the problem', 319]));
def(333, note('You burn the feather and call the Celastrix three times; it carries you up into the wind.'), K('skS', {add:{'fearH':2, 'sk:Ride':-2}, y:396, n:282, q:'Hold on to the Celastrix: Test your Skill'}));
def(334, ch('The Mind’s Eye, a shop of esoteric symbols.', ['Enter it', 367], ['Go to the market', 248]));
def(335, K('skS', {add:{'sk:Tracking':-2}, y:313, n:212, q:'Search the dead-end: Test your Skill'}));
def(336, K('weapon', {n:'Havgar’s mace', kind:'mace', dmg:3}), note('Havgar’s mace does 3 Stamina a hit; without the Mace Weapon skill your Attack Strength is 1 less.'), to(356));
def(337, note('The epitaph: Guildas, Priest of Myrton, left this life aged 75 years.'), fight(foe('Grave-Worm', 8, 6), {win:94}));
def(338, ch('Beast Men are about to burn the prisoners in the Wicker Man.', ['Try to rescue the villagers', 284], ['Ride on towards Caer Skaal', 399]));
def(339, dz('sp', '1d6', 'The Spiderlings’ poison: roll one die and add 2'), K('spider339'), ch('The Spiderlings drop on you.', ['You have the Fear of Spiders', 202, 'fearSp'], ['You do not', 316, '!fearSp']));
def(340, luck(326, 393, 'Make for the stockade unseen: Test your Luck'));
def(341, note('The tapestry of the Great Boar of Lein: among the embroidered trees, men and women covered in leaves.'), to(40));
def(342, prov(-2), to(110));
def(343, K('missile343'), ch('The Great Boar flees into the forest.', ['You have the Ride Special Skill', 256, 'sk:Ride'], ['Test your Skill', SK(256, 209, 'Keep up with the boar: Test your Skill'), '!sk:Ride']));
def(344, ch('What design does your shield carry?', ['A Griffin', 369, 'has:Griffin Shield'], ['A Golden Dragon', 395, 'has:Dragon shield'], ['A Rampant Lion', 81, 'has:Lion shield'], ['A Flame', 186, 'has:Flame shield'], ['None of these', 23]));
def(345, fight(foe('Cailleach', 12, 12), {preRoll:'shriek345', note:'At the start of each round Test your Skill: if you fail, its shrieks transfix you and you lose the round.', win:383}));
def(346, st(-2, 'knocked from the saddle'), fight([foe('First Murderer', 7, 6), foe('Second Murderer', 6, 8), foe('Third Murderer', 7, 7)], {mode:'all', onRound:'kills2', note:'All three at once. As soon as two are dead, turn to 293.', win:293}));
def(347, fight(foe('War-horse', 8, 9), {win:50}));
def(348, to(200));
def(349, drop('Witherwell'), flag('wodeKill'), to(368));
def(350, luck([], st(-2, 'the exposed ribcage'), 'The tunnel of graves: Test your Luck'), ch('A black shield with a white crescent moon.', ['Take the Moon shield', K('shield', {n:'Moon shield'})], ['Leave it', []]), to(316));
def(351, lk(1, 'defeating Belgaroth’s champion'), note('The gate of Caer Skaal stands wide open; a half-filled ditch runs almost to it.'), ch('How will you enter the fortress?', ['Use the ditch as cover', 363], ['Look for another way in', 142]));
def(352, fight(foe('Thornbeast', 8, 10), {win:[flag('cw:Nroht'), to(312)]}));
def(353, ch('The Great Boar!', ['You have the Ride Special Skill', 256, 'sk:Ride'], ['Test your Skill', SK(256, 209, 'Keep up with the boar: Test your Skill'), '!sk:Ride']));
def(354, prov(2), gold(6), item('Bottle of yellow liquid', 'Letter with a green seal', 'Green cloak and hood'), flag('cw:Rellim'), ch('Master Graye’s living quarters.', ['Read the letter', 377], ['Drink some of the liquid', 160, 'has:Bottle of yellow liquid'], ['Leave the Wendemill and the village', 49]));
def(355, end('dead', 'Belgaroth’s army sweeps over your small force: Ruddlestone is crushed beneath the Iron Fist.'));
def(356, K('armory356'));
def(357, fight([foe('First Chaos Warrior', 9, 8), foe('Second Chaos Warrior', 8, 9)], {mode:'all', win:ch('The guardroom: a wooden door, and steps to a trapdoor in the ceiling.', ['Descend the spiral staircase to the door below', 61], ['Open the plain wooden door', 390])}));
def(358, fight(foe('Undead Champion', 9, 7), {fightStart:'skel358', note:'An edged or pointed weapon does only 1 Stamina a hit; a smashing weapon (axe, mace, war-hammer) does normal damage.', win:31}));
def(359, end('dead', 'The Hellhounds leap on you and pull you to the ground.'));
def(360, ch('“The Raven will betray you.” Speak the traitor’s true name.', ['You know the Raven’s identity', K('pz', {key:'raven360', q:'Total the letters of the traitor’s first and last names (A = 1 … Z = 26) and turn there', fail:96})], ['You have no idea', 96]));
def(361, ch('A desecrated crypt; one sarcophagus remains closed.', ['Open and search it', 214], ['Search elsewhere in the sepulchre', 243]));
def(362, ch('Herluin has his cell in the woods to the west.', ['Go in search of the sage', 102], ['Ask about local rumors', 268], ['Ask about the inn’s name', 134], ['Leave Wendeford and continue south', 49]));
def(363, note('The gatehouse of Caer Skaal: its gargoyles come to life!'), K('magicOnly', {to:fight([foe('First Gargoyle', 9, 10), foe('Second Gargoyle', 9, 11), foe('Third Gargoyle', 10, 9), foe('Fourth Gargoyle', 9, 10)], {mode:'all', front:2, skMod:-1, note:'Two at a time; they fly out of reach, so your Attack Strength is 1 less.', win:384}), dead:'Without a magical weapon you cannot harm their stony hides.'}));
def(364, end('dead', 'The temple roof caves in, burying you alive.'));
def(365, ch('A green-robed priest drains the life from the soil.', ['Burst in and interrupt him', 352], ['Leave the forest and head back to Cleeve Manor', 17]));
def(366, fight(foe('Veracna', 9, 10), {skMod:-2, note:'Terror of the Giant Spider: your Attack Strength is 2 less.', win:222}));
def(367, ch('“Five Gold Pieces for a consultation with the Mistress of the Sight.”', ['Pay the fee', 123, 'gold>=5'], ['Leave for the market', 248]));
def(368, note('The Lord of the Forest sits in judgement: total the points for your deeds in the forest.'), K('judge368'));
def(369, st(99, 'the blessing at the altar'), to(23));
def(370, st(-2, 'the crack on your skull'), dz('r4', '4d6', 'Roll four dice against your Stamina'), K('r4st', {y:106, n:59}));
def(371, note('The spectral Assassin’s Dagger again!'), ch('How will you face it?', ['Cast Holy Oil over it', [K('useOil'), unflag('cw:Reggad'), ch('The dagger drops.', ['Take the dagger', item('Assassin’s Dagger')], ['Leave it', []]), K('day'), to(48)], 'oil'], ['Fight it once more', fight(foe('Assassin’s Dagger', 10, 99), {noDmg:1, rounds:4, after:[K('day'), to(48)], winRow:2, winRowTo:[K('day'), to(48)], note:'You cannot destroy it: two winning rounds in a row, or four rounds in all, and you escape.'})]));
def(372, drop('Ironbane'), note('The portcullis rusts away: you are inside the keep.'), luck(luck(100, 271, 'Test your Luck again'), 271, 'Move quickly: Test your Luck'));
def(373, st(-2, 'the dagger in your sword-arm'), sk(-1, 'the dagger in your sword-arm'), fight(foe('Assassin’s Dagger', 10, 99), {noDmg:1, rounds:4, after:[K('day'), flag('cw:Reggad'), to(285)], winRow:2, winRowTo:[K('day'), flag('cw:Reggad'), to(285)], note:'You cannot destroy it: two winning rounds in a row, or four rounds in all, and you reach Firemane.'}));
def(374, gold(5), prov(3), K('halfSt'), K('day'), ch('Ben the forester offers the villagers’ help.', ['Recruit some villagers (write Ecrof)', [flag('cw:Ecrof'), flag('assartArmy')]], ['Do not', []]), ch('Where now?', ['Follow the road south to Caer Skaal', 48], ['Search for Aelfgar', 308]));
def(375, st(-2, 'the Hellhound’s fiery breath'), sk(-1, 'the Hellhound’s fiery breath'), fight(foe('Hellhound', 7, 6), {postRound:'flame310', note:'After each Attack Round, roll one die: 1–2, its fiery breath burns you for 1 Stamina.', win:115}));
def(376, K('magicOnly', {to:fight(foe('Haunt', 9, 8), {noArmor:1, holy:1, note:'Your armor gives no protection unless it is magical. Holy Strike: −2 Stamina and −1 Skill to it.', win:289}), dead:'Without a magical weapon the Haunt drains away your life-force.'}));
def(377, flag('password'), note('Bryar’s letter to Master Graye: an Assassin’s Dagger has been sent after you; the sect’s word of entry is now “Wolfsbane”.'), ch('What now?', ['Drink some of the liquid', 160, 'has:Bottle of yellow liquid'], ['Leave the mill and Wendeford', 49]));
def(378, note('The Ballad: Aelfgar rests in the Shrine of the Templars, beyond the Forest of Lein, high upon a barren peak in the hills at the eastern edge of the Banarask Hills. Sir Connor of Achenbury lies dying, shot by Orc Wolf-Riders.'), ch('Can you help Connor?', ['Give him a Healing Draught or a tot of Restorative Potion', [K('healConnor'), to(267)], 'healItem'], ['You cannot', 72]));
def(379, ch('Hostile villagers in Ennox.', ['Ride on through and leave them in peace', 332], ['Stop and argue in defence of your order', 150]));
def(380, note('A Fey Sorceress imprisoned in the stone: the Bird of Light must be freed to defeat the Usurping Serpent, and the Champion of the Templars must be overcome.'), to(263));
def(381, ch('The graveyard and the Necromancer’s sepulchre.', ['You have no lantern: go back to the village to find one', 31, '!has:Lantern'], ['Enter the sepulchre', 94, 'has:Lantern'], ['Examine the opened graves first', 337, 'has:Lantern']));
def(382, note('A gigantic Iron Golem smashes through a wall!'), ch('Do you have Ironbane?', ['Use the Ironbane', 269, 'has:Ironbane'], ['Fight it', fight(foe('Iron Golem', 10, 16), {foeDmg:3, dmgAdj:-1, onRound:'golem382', note:'Its sturdy body takes 1 off your blows; its fists do 3. A double on your Attack Strength roll breaks your weapon (−3 Attack Strength). Two rounds in a row to it and it throws you against a wall (one die of Stamina).', win:R6([[1, 2, 347], [3, 6, 50]], 'Roll one die')})]));
def(383, flag('cw:Eehsnab'), ch('The Banshee is gone.', ['You have the word Enorc', 12, 'cw:Enorc'], ['You came here from 175', 316, ['!cw:Enorc', 'from175']], ['You came here from 163', 202, ['!cw:Enorc', 'from163']]));
def(384, luck(luck(100, 271, 'Test your Luck again'), 271, 'Into the keep: Test your Luck'));
def(385, ch('Orange mushrooms in a small clearing.', ['You have the Arcane Lore Special Skill', 87, 'sk:Arcane Lore'], ['Test your Luck', luck(87, ch('Will you go on?', ['Ride round the edge of the clearing', 8], ['Ride straight across it', 132]), 'Test your Luck'), '!sk:Arcane Lore']));
def(386, fight(foe('Chaos Beast Man', 8, 8), {bow386:1, rounds:6, after:39, note:'If the fight lasts more than six Attack Rounds, turn to 39.', win:247}));
def(387, K('skS', {y:62, n:301, q:'Dodge the runaway cart: Test your Skill'}));
def(388, end('dead', 'The guards of Caer Skaal trap you in the antechamber: at the last stage you have failed.'));
def(389, item('Iron Gauntlets'), note('Iron gauntlets by the armorer Rastin: they do not restrict movement in any way.'), to(356));
def(390, K('grenades390'), note('Grenades: light one with your tinderbox and hurl it; roll one die — 1 a dud, 2–5 one die of damage to your target, 6 it explodes on you for one die.'), to(61));
def(391, note('A huge door of black granite carved with skulls; the bones on the floor form a skeletal dog.'), iff('has:Shield Ring', iff('shieldRing', [], to(320)), []), fight(foe('Skeletal Dog', 7, 6), {holy:1, fightStart:'skel391', note:'Edged weapons do only 1 Stamina a hit; smashing weapons do normal damage. Holy Strike: −2 Stamina and −1 Skill to it.', win:42}));
def(392, flag('bestiary'), note('A bestiary: the Cockatrice dies if it catches sight of its own reflection in a mirror.'), to(166));
def(393, fight([foe('First Rat Man', 5, 6), foe('Second Rat Man', 6, 5)], {mode:'all', win:326}));
def(394, fight(foe('Cleric', 6, 6), {win:46}));
def(395, st(99, 'Telak’s Blessing'), sk(99, 'Telak’s Blessing'), lk(99, 'Telak’s Blessing'), K('hon', {n:1}), to(23));
def(396, note('Belgaroth on his Night-mare prepares another bolt.'), ch('Do you have the Elf-Spear, Aelgar?', ['Turn to the number of bands of runes on its shaft', K('pz', {key:'bands396', q:'The number of bands of runes on the spear’s shaft', fail:318, need:'aelgar'}), 'has:Aelgar'], ['You do not', 318]));
def(397, lk(-1, 'losing the Wolf-Riders’ trail'), to(278));
def(398, luck(310, 375, 'Torrin bars the door: Test your Luck'));
def(399, K('hon', {n:-2}), lk(-2, 'consigning the villagers to their fate'), ch('A Beast Men stockade in a ransacked village; one guard.', ['Sneak into the camp', 340], ['Ride on', 296]));
def(400, end('win', 'Aelgar pierces the Dread Lord’s black heart; the fortress is dragged into the vortex as the Celastrix carries you away. The prophecy is fulfilled, and King Rannor will live.'));
const PG0 = 5, PGN = 147;
const PG = [0,  16,  16,  16,  16,  17,  17,  17,  18,  18,  18,  18,  18,  18,  19,  19,  20,  20,  20,  20,  20,  22,  22,  22,  22,  21,  21,  23,  23,  24,  24,  24,  25,  25,  25,  26,  26,  28,  28,  28,  27,  29,  29,  29,  30,  30,  30,  30,  31,  31,  32,  32,  32,  33,  34,  34,  34,  34,  34,  34,  35,  35,  36,  36,  36,  36,  37,  37,  38,  38,  38,  39,  39,  39,  39,  40,  40,  40,  40,  40,  41,  42,  42,  42,  42,  43,  43,  44,  44,  44,  44,  44,  44,  45,  45,  45,  45,  46,  47,  48,  48,  48,  49,  49,  49,  49,  50,  50,  50,  50,  51,  51,  52,  52,  52,  53,  53,  53,  53,  54,  54,  54,  54,  55,  56,  56,  56,  57,  57,  57,  58,  58,  58,  59,  59,  59,  61,  60,  60,  60,  62,  62,  62,  62,  63,  63,  63,  63,  63,  64,  64,  65,  65,  65,  65,  65,  66,  66,  66,  66,  66,  66,  67,  67,  68,  68,  68,  68,  69,  69,  69,  70,  70,  70,  70,  71,  71,  72,  72,  72,  73,  73,  73,  73,  73,  74,  74,  74,  75,  75,  76,  76,  76,  76,  77,  77,  77,  77,  77,  78,  78,  79,  79,  80,  80,  80,  81,  81,  81,  81,  81,  82,  82,  82,  83,  83,  84,  84,  84,  85,  85,  85,  85,  86,  86,  86,  86,  87,  88,  88,  88,  89,  89,  89,  89,  90,  90,  90,  90,  90,  91,  91,  92,  93,  93,  94,  94,  95,  95,  95,  96,  96,  97,  97,  97,  97,  98,  98,  98,  99,  99,  99,  99,  99,  100,  100,  100,  101,  101,  101,  102,  103,  103,  103,  103,  103,  104,  104,  104,  104,  105,  105,  105,  106,  107,  107,  107,  108,  108,  109,  109,  109,  109,  109,  110,  110,  111,  112,  112,  112,  112,  112,  113,  113,  113,  113,  113,  114,  114,  114,  115,  115,  115,  116,  116,  116,  117,  117,  117,  117,  118,  118,  118,  118,  119,  119,  120,  120,  120,  120,  121,  121,  122,  122,  123,  123,  123,  123,  124,  124,  125,  125,  125,  125,  125,  125,  126,  126,  126,  126,  127,  127,  128,  128,  129,  129,  129,  130,  131,  131,  131,  131,  132,  132,  132,  133,  133,  133,  134,  135,  135,  135,  136,  136,  136,  137,  137,  138,  138,  139,  139,  139,  140,  141,  141,  141,  141,  141,  141,  142,  142,  142,  142,  143,  143,  143,  144,  144,  144,  145,  145];
const PE = [0,  16,  16,  16,  17,  17,  17,  18,  18,  18,  18,  18,  18,  19,  19,  20,  20,  20,  20,  20,  22,  22,  22,  22,  21,  21,  23,  23,  24,  24,  24,  25,  25,  25,  26,  26,  28,  28,  28,  27,  29,  29,  29,  30,  30,  30,  30,  31,  31,  32,  32,  32,  33,  34,  34,  34,  34,  34,  34,  35,  35,  36,  36,  36,  36,  37,  37,  38,  38,  38,  39,  39,  39,  39,  40,  40,  40,  40,  40,  41,  42,  42,  42,  42,  43,  43,  44,  44,  44,  44,  44,  44,  45,  45,  45,  45,  46,  47,  48,  48,  48,  49,  49,  49,  49,  50,  50,  50,  50,  51,  51,  52,  52,  52,  53,  53,  53,  53,  54,  54,  54,  54,  55,  56,  56,  56,  57,  57,  57,  58,  58,  58,  59,  59,  59,  61,  60,  60,  60,  62,  62,  62,  62,  63,  63,  63,  63,  63,  64,  64,  65,  65,  65,  65,  65,  66,  66,  66,  66,  66,  66,  67,  67,  68,  68,  68,  68,  69,  69,  69,  70,  70,  70,  70,  71,  71,  72,  72,  72,  73,  73,  73,  73,  73,  74,  74,  74,  75,  75,  76,  76,  76,  76,  77,  77,  77,  77,  77,  78,  78,  79,  79,  80,  80,  80,  81,  81,  81,  81,  81,  82,  82,  82,  83,  83,  84,  84,  84,  85,  85,  85,  85,  86,  86,  86,  86,  87,  88,  88,  88,  89,  89,  89,  89,  90,  90,  90,  90,  90,  91,  91,  92,  93,  93,  94,  94,  95,  95,  95,  96,  96,  97,  97,  97,  97,  98,  98,  98,  99,  99,  99,  99,  99,  100,  100,  100,  101,  101,  101,  102,  103,  103,  103,  103,  103,  104,  104,  104,  104,  105,  105,  105,  106,  107,  107,  107,  108,  108,  109,  109,  109,  109,  109,  110,  110,  111,  112,  112,  112,  112,  112,  113,  113,  113,  113,  113,  114,  114,  114,  115,  115,  115,  116,  116,  116,  117,  117,  117,  117,  118,  118,  118,  118,  119,  119,  120,  120,  120,  120,  121,  121,  122,  122,  123,  123,  123,  123,  124,  124,  125,  125,  125,  125,  125,  125,  126,  126,  126,  126,  127,  127,  128,  128,  129,  129,  129,  130,  131,  131,  131,  131,  132,  132,  132,  133,  133,  133,  134,  135,  135,  135,  136,  136,  136,  137,  137,  138,  138,  139,  139,  139,  140,  141,  141,  141,  141,  141,  141,  142,  142,  142,  142,  143,  143,  143,  144,  144,  144,  145,  145,  145];
const RULINGS = [
  ['Special Skills', 'You choose four Special Skills in the first steps, at least one Warrior Skill and one Priest Skill. If you choose Weapon, you also choose the axe, lance, mace or spear. The guide checks your skills wherever the book asks.'],
  ['Honor and time', 'Your Honor starts at 6 and the guide changes it where the book says. The Time Elapsed starts at 0 days; the guide adds a day where the book says and checks it where the book asks.'],
  ['Eating and potions', 'You start with no Provisions or gold. Out of a fight you may eat a meal (up to 4 Stamina) or use the potions and salves you carry: they are offered among your choices.'],
  ['Weapons and armor', 'You fight with one weapon at a time; others ride on Firemane. Fighting unarmed costs 2 from your Attack Strength. Lothar’s axe and Havgar’s mace cost 1 unless you have that Weapon skill; the war-hammer costs 1; the spear and Aelgar can be used hand-to-hand only with the Spear Weapon skill (Aelgar then adds 1). Silvered chainmail and the breastplate take 1 off the damage you take (the breastplate also costs 1 Attack Strength). One shield at a time takes 1 off your enemy’s Attack Strength, and the Shield Ring 1 more.'],
  ['Holy Strike, Holy Oil, crossbow, lance and grenades', 'Where the book lets you use them in a fight, the guide offers them as actions in the fight: Holy Strike once (2 Stamina and 1 Skill off an undead or Demon), a dose of Holy Oil the same, a crossbow bolt or the lance once before you close (Test your Skill, adding 2 without Target or the Lance skill; a hit does 2), a grenade at any time (one die: 1 a dud, 2–5 one die of damage, 6 it hurts you) and Khrizat’s Gift once (4 Stamina).'],
  ['Engage in Battle', 'Each time the book says Engage in Battle, the guide rolls two dice for each side and adds its Battle Strength. A tie costs both sides 1 and you roll again; otherwise the side with the lower total loses 2. If your Battle Strength reaches 0 you turn to 207; if the enemy’s reaches 2 or less you turn to 149; otherwise the guide turns where the book says for the side that had the advantage.'],
  ['Turning to a number you work out', 'Where the book has you work out a number (the Necromage’s name, the password, the spell-lock, the Raven, the Celastrix, the Words of Power, Aelgar’s clues, the bands of runes, the alchemist’s grid), the guide asks you for it and turns there. A wrong number takes you where not knowing leads.'],
  ['Dragon’s Hoard', 'The guide plays the board game with you on the board shown in the book: you move the warrior one square at a time, the dragon moves straight towards you, and escaping to your corner wins back your stake plus every Gold Piece you picked up.']
];
const PZA = {door42:270, feather120:333, words129:196, pass307:97, aelfgar308:378, lock313:6, raven360:127, bands396:11, grid227:34};
const H2 = {drop:(c, n) => { const i = inv(c).indexOf(n); if(i >= 0) c.inv.splice(i, 1); }};
const fT = (f, o, t) => Object.assign(fn(f, o), {to2:t});
const rulOf2 = (c, k) => ((c.sf || {}).rul || {})[k] || 'a';
const WSK = ['Battle Tactics', 'Ride', 'Target', 'Tracking', 'Weapon'], PSK = ['Arcane Lore', 'Banish Spirit', 'Commune', 'Holy Strike'];
const hasSk = (c, n) => !!F0(c)['sk_' + n] || (n === 'Commune' && !!F0(c).revel);
const wsk = (c, k) => F0(c).wsk === k;
const UNDEAD = /Morgwyn|Wyrd|Spectral|Haunt|Deathshead|Cadaver|Lich|Undead|Skeletal|Assassin|Cailleach|Horseman|Chaos Knight|Belgaroth|Spectre|Ghost|Poltergeist/;
const DEMON = /Demonic|Hellhound|Night-mare|Demon/;
const isUnd = x => UNDEAD.test(x.n), isDem = x => DEMON.test(x.n);
const SHIELDS = ['Flame shield', 'Dragon shield', 'Lion shield', 'Moon shield', 'Griffin Shield'];
const shieldOf = c => SHIELDS.find(x => hasI(c, x)) || '';
const W = c => c.sorW || null;
const magicW = c => { const w = W(c); return !!(w && w.magic && !(w.kind === 'spear' && !wsk(c, 'spear'))); };
const MYRTON = ['31', '44', '195', '234', '215', '381', '94', '337', '376', '190', '289', '153', '243', '16', '361', '391', '109', '304', '63', '42', '214', '131', '320', '270', '116', '56', '199', '358', '275', '5', '224', '249'];
const ARMORS = ['Chainmail coat', 'Silvered chainmail', 'Breastplate', 'Eagle helmet', 'Iron Gauntlets'];
const metalItems = c => { const o = []; for(const x of ARMORS.concat(SHIELDS, ['Lantern', 'Small iron key', 'Paladin’s Lance', 'Assassin’s Dagger'])) if(hasI(c, x)) o.push(x); if(W(c)) o.push('Weapon: ' + W(c).n); for(const w of (c.sorWs || [])) o.push('Spare weapon: ' + w.n); if(num(F0(c).gren) > 0) o.push('A grenade'); return o; };
const dropMetal = (c, x) => { const F = F0(c); if(x.startsWith('Weapon: ')) { c.sorW = (c.sorWs || []).length ? c.sorWs.shift() : null; return; } if(x.startsWith('Spare weapon: ')){ const n = x.slice(14); const i = (c.sorWs || []).findIndex(w => w.n === n); if(i >= 0) c.sorWs.splice(i, 1); return; } if(x === 'A grenade'){ F.gren = num(F.gren) - 1; return; } H2.drop(c, x); };
const fnx = {
  lkT(c, s, h){ const F = F0(c); if(num(F.zir) > 0){ F.zir--; h.say(c, `The Ziridian Charm: you are Lucky without losing Luck (${F.zir} left).`); return s.y; }
    const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1); h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? s.y : s.n; },
  skT(c, s, h){ return [fn('skR', s)]; },
  skR(c, s, h){ const mod = num(s.mod), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure'); h.say(c, `Test your Skill: ${t} against ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? s.y : s.n; },
  skLt(c, s, h){ return fnx.skR(c, s, h); },
  /* Test your Skill with adds that depend on what you have: add is a number or {test: n} */
  skS(c, s, h){ let m = 0; if(typeof s.add === 'number') m = s.add; else if(s.add) for(const [k, v] of Object.entries(s.add)) if(h.test(c, k.startsWith('has:') || k.startsWith('!') ? k : (WSK.concat(PSK).includes(k) ? 'sk:' + k : k))) m += v; return [fn('skR', {y:A(s.y), n:A(s.n), mod:m, q:s.q + (m ? ` (${m > 0 ? '+' : ''}${m} to the roll)` : '')})]; },
  skN(c, s, h){ F0(c).skn = 0; return [fn('skN2', s)]; },
  skN2(c, s, h){ const F = F0(c); if(num(F.skn) >= s.n) return [to(s.y)]; F.skn = num(F.skn) + 1; const m = s.ride && hasSk(c, 'Ride') ? s.ride : 0; return [fn('skR', {y:[fn('skN2', s)], n:[to(s.n2)], mod:m, q:`${s.q}: Test your Skill (${F.skn} of ${s.n})${m ? `, ${m} for Ride` : ''}`})]; },
  pz(c, s, h){ const F = F0(c), a = PZA[s.key], known = !s.need || F[s.need] || (s.need === 'clue3' && F.ballad && F.ballad2); return [{t:'num', q:s.q, k:'pzv', min:1, max:400, btn:'Turn to it', simAns:known && a ? a : 1}, fT('pz2', s, [String(a)].concat(typeof s.fail === 'number' ? [String(s.fail)] : []))]; },
  pz2(c, s, h){ const v = num(F0(c).pzv), a = PZA[s.key]; if(v === a && a) return [to(a)]; h.say(c, `${v} is not the number.`); return A(s.fail); },
  r3st(c, s, h){ const t = num(F0(c).r3); h.say(c, `${t} against your Stamina of ${num(c.st)}.`); return A(t <= num(c.st) ? s.y : s.n); },
  r4st(c, s, h){ const t = num(F0(c).r4); h.say(c, `${t} against your Stamina of ${num(c.st)}.`); return A(t <= num(c.st) ? s.y : s.n); },
  /* the hero */
  kit0(c, s, h){ c.sorW = {n:'Magic sword', atk:0, dmg:2, sword:true, edge:true, magic:true}; c.sorWs = []; const F = F0(c); F.hon = 6; F.day = 0; return []; },
  pickSk(c, s, h){ const F = F0(c), got = WSK.concat(PSK).filter(k => F['sk_' + k]), n = got.length; if(n >= 4) return [fn('pickW')];
    const needW = !WSK.some(k => F['sk_' + k]) && n === 3, needP = !PSK.some(k => F['sk_' + k]) && n === 3;
    const o = []; for(const k of WSK) if(!F['sk_' + k] && !needP) o.push([`Warrior Skill: ${k}`, [flag('sk_' + k), fn('pickSk')]]); for(const k of PSK) if(!F['sk_' + k] && !needW) o.push([`Priest Skill: ${k}`, [flag('sk_' + k), fn('pickSk')]]);
    return [ch(`Choose a Special Skill (${n + 1} of 4; at least one Warrior and one Priest Skill)${n ? '. So far: ' + got.join(', ') : ''}.`, ...o)]; },
  pickW(c, s, h){ if(!F0(c).sk_Weapon || F0(c).wsk) return []; return [ch('Weapon Skill: which weapon have you specialized in?', ...['axe', 'lance', 'mace', 'spear'].map(k => [k[0].toUpperCase() + k.slice(1), [flag('wsk', k)]]))]; },
  hon(c, s, h){ const F = F0(c); F.hon = num(F.hon) + num(s.n); h.say(c, `Honor ${s.n > 0 ? '+' : ''}${s.n}: ${F.hon}.`); return []; },
  day(c, s, h){ const F = F0(c); F.day = num(F.day) + 1; h.say(c, `Time Elapsed: ${F.day} day${F.day > 1 ? 's' : ''}.`); return []; },
  day0(c, s, h){ return []; },
  halfSt(c, s, h){ const n = Math.ceil(num(c.stI) / 2); c.st = Math.min(num(c.stI), num(c.st) + n); h.say(c, `Stamina +${n}: ${c.st}.`); return []; },
  restFight(c, s, h){ const F = F0(c); if(F._st286 != null){ c.st = Math.max(num(c.st), num(F._st286)); delete F._st286; h.say(c, `Your wounds in the shrine were illusions: Stamina ${c.st}.`); } return []; },
  noFear(c, s, h){ const F = F0(c); delete F.fearSp; delete F.fearSn; delete F.fearH; h.say(c, 'You are free of your fear.'); return []; },
  payInn(c, s, h){ c.gold = Math.max(0, num(c.gold) - s.n); h.say(c, `You pay ${s.n} Gold Pieces: ${c.gold}.`); return []; },
  /* equipment */
  weapon(c, s, h){ const w = {n:s.n, kind:s.kind, magic:!!s.magic, undead:!!s.undead, dmg:num(s.dmg) || 2, atk:0, sword:s.kind === 'sword', edge:['sword', 'axe', 'dagger', 'spear'].includes(s.kind), blunt:0};
    c.sorWs = c.sorWs || []; c.sorWs.push(w); h.say(c, `You carry ${s.n} (on Firemane if you are not using it).`); fnx.wFix(c); return []; },
  wFix(c){ for(const w of [W(c)].concat(c.sorWs || [])){ if(!w) continue; let a = 0, d = num(w.dmg) || 2;
      if(w.n === 'Lothar’s axe' && !wsk(c, 'axe')) a -= 1; if(w.n === 'Havgar’s mace'){ d = 3; if(!wsk(c, 'mace')) a -= 1; } if(w.n === 'War-hammer'){ d = 3; a -= 1; }
      if((w.n === 'Spear' || w.n === 'Aelgar') && !wsk(c, 'spear')) a -= 2; if(w.n === 'Aelgar' && wsk(c, 'spear')) a += 1; w.atk = a; w.dmg = d; } },
  newSword(c, s, h){ if(!W(c) && !(c.sorWs || []).length){ c.sorW = {n:'Sword', atk:0, dmg:2, sword:true, edge:true}; h.say(c, 'The townspeople give you a new sword.'); } return []; },
  armor(c, s, h){ if(s.n === 'Silvered chainmail') H2.drop(c, 'Chainmail coat'); c.inv.push(s.n); h.say(c, `You wear the ${s.n}.`); return []; },
  shield(c, s, h){ const old = shieldOf(c); if(old) H2.drop(c, old); c.inv.push(s.n); h.say(c, old ? `You leave the ${old} and take the ${s.n}.` : `You take the ${s.n}.`); return []; },
  restPot(c, s, h){ F0(c).tots = num(F0(c).tots) + s.n; return []; },
  crossbow230(c, s, h){ const F = F0(c); c.inv.push('Crossbow'); F.bolts = num(F.bolts) + 6; F.blessed = num(F.blessed) + 3; return []; },
  grenades390(c, s, h){ const n = Math.max(0, 4 - num(F0(c).gren)); return [ch('Take grenades (up to four in all).', ...[0, 1, 2, 3, 4].filter(k => k <= n).map(k => [k ? `Take ${k}` : 'Take none', [flag('gren', num(F0(c).gren) + k)]]))]; },
  lantern234(c, s, h){ if(!hasI(c, 'Lantern')) return [ch('A battered but usable lantern.', ['Take it', item('Lantern')], ['Leave it', []])]; return []; },
  useOil(c, s, h){ const F = F0(c); F.oil = Math.max(0, num(F.oil) - 1); h.say(c, `You use a dose of Holy Oil (${F.oil} left).`); return []; },
  dropPot(c, s, h){ const o = ['Witherwell']; for(const x of o) H2.drop(c, x); return []; },
  potRefund(c, s, h){ const F = F0(c); if(num(F.potPaid)){ c.gold = num(c.gold) + F.potPaid; h.say(c, `Pyritees gives you back ${F.potPaid} Gold Pieces.`); F.potPaid = 0; } return []; },
  healConnor(c, s, h){ const F = F0(c); if(hasI(c, 'Healing Draught')) H2.drop(c, 'Healing Draught'); else F.tots = num(F.tots) - 1; return []; },
  shop248(c, s, h){ const F = F0(c), o = [], L = [['Rope', 1, () => item('Rope')], ['Lantern', 1, () => item('Lantern')], ['6 Crossbow bolts', 3, () => flag('bolts', num(F.bolts) + 6)], ['Extra Provisions (one meal)', 1, () => prov(1)], ['Breastplate', 5, () => fn('armor', {n:'Breastplate'})], ['Mirror', 2, () => item('Mirror')], ['Healing Salve', 4, () => item('Healing Salve')], ['War-hammer', 6, () => fn('weapon', {n:'War-hammer', kind:'hammer', dmg:3})], ['Flask of Holy Oil (2 doses)', 7, () => flag('oil', num(F.oil) + 2)], ['Spear', 3, () => fn('weapon', {n:'Spear', kind:'spear'})], ['Ziridian Charm', 4, () => flag('zir', num(F.zir) + 2)]];
    F.b248 = F.b248 || {}; for(const [n, p, it] of L) if(num(c.gold) >= p && (n.startsWith('Extra') || !F.b248[n])) o.push([`${n} (${p} Gold Piece${p > 1 ? 's' : ''})`, [gold(-p), it(), fn('mark248', {n}), fn('shop248')]]);
    if(!hasI(c, 'Lantern') && !F.b248.Lantern) return [ch(`You must buy a lantern here if you have none. Gold ${num(c.gold)}.`, ...o.filter(x => /^Lantern/.test(x[0])), ...(num(c.gold) < 1 ? [['You cannot afford one', []]] : []))];
    o.push(['Finish shopping', []]); return [ch(`The market of Havalok. Gold ${num(c.gold)}.`, ...o)]; },
  mark248(c, s, h){ F0(c).b248[s.n] = 1; return []; },
  shop193(c, s, h){ const F = F0(c), o = [], L = [['Witherwell', 4], ['Antitoxin (two doses)', 3], ['Healing Draught', 3], ['Revelation', 6]]; F.b193 = F.b193 || {};
    for(const [n, p] of L) if(num(c.gold) >= p && !F.b193[n]) o.push([`${n} (${p} Gold Pieces)`, [gold(-p), n.startsWith('Antitoxin') ? flag('anti', num(F.anti) + 2) : item(n), fn('mark193', {n, p}), fn('shop193')]]);
    o.push(['Finish', []]); return [ch(`Pyritees’ potions. Gold ${num(c.gold)}.`, ...o)]; },
  mark193(c, s, h){ const F = F0(c); F.b193[s.n] = 1; F.potPaid = num(F.potPaid) + s.p; return []; },
  armory356(c, s, h){ const F = F0(c), L = [['Havgar’s Mace', 336], ['Paladin’s Lance', 9], ['The Crossbow of Shamar the Shield-Maiden', 230], ['The Axe of Lothar of Crun', 71], ['The Griffin Shield', 32], ['Dwarven Breastplate', 177], ['The Helmet of Ventarc', 91], ['Iron Gauntlets', 389]];
    F.arm = F.arm || {}; const n = Object.keys(F.arm).length; const o = n >= 2 ? [] : L.filter(([k]) => !F.arm[k]).map(([k, t]) => [k, [fn('mark356', {k}), to(t)]]);
    o.push(['Finish choosing your equipment', [fn('two356'), to(80)]]); return [ch(`Werne’s vault: choose up to two items (${2 - n} left).`, ...o)]; },
  mark356(c, s, h){ F0(c).arm[s.k] = 1; return []; },
  two356(c, s, h){ const ws = (c.sorWs || []).filter(w => ['Havgar’s mace', 'Lothar’s axe'].includes(w.n)); if(ws.length >= 2 && W(c) && W(c).n === 'Magic sword'){ c.sorW = c.sorWs.shift(); h.say(c, 'To take two weapons from the armory you leave your magic sword behind.'); } return []; },
  /* the hunt, the army and the battle */
  army306(c, s, h){ const F = F0(c); let bs = 0; if(F.varenSoldiers) bs += 4; if(F.stronn) bs += 5; if(F.assartArmy) bs += 3; if(F.carass) bs += 4; if(hasSk(c, 'Battle Tactics')) bs += 2; F.bsYou = bs; h.say(c, `Your army’s Battle Strength: ${bs}.`); return [to(num(F.day) > 6 ? 355 : 184)]; },
  bsInit(c, s, h){ const F = F0(c); F.bsThem = s.beast - (num(F.day) <= s.early ? 2 : 0); h.say(c, `The Beast Men’s Battle Strength: ${F.bsThem}.`); return []; },
  bsAdj(c, s, h){ const F = F0(c); F.bsThem = num(F.bsThem) + num(s.beast); h.say(c, `The Beast Men’s Battle Strength: ${F.bsThem}.`); return []; },
  battle(c, s, h){ return [dz('b1', '2d6', `Engage in Battle: roll two dice for your army (Battle Strength ${num(F0(c).bsYou)})`), dz('b2', '2d6', `Roll two dice for the Beast Men (Battle Strength ${num(F0(c).bsThem)})`), fT('battle2', s, ['207', '149', String(s.adv), String(s.dis)])]; },
  battle2(c, s, h){ const F = F0(c), a = num(F.b1) + num(F.bsYou), b = num(F.b2) + num(F.bsThem); h.say(c, `Your army ${a}, the Beast Men ${b}.`);
    if(a === b){ F.bsYou = num(F.bsYou) - 1; F.bsThem = num(F.bsThem) - 1; h.say(c, 'A tie: both sides lose 1.'); if(F.bsYou <= 0) return [to(207)]; if(F.bsThem <= 2) return [to(149)]; return [fn('battle', s)]; }
    if(a > b) F.bsThem = num(F.bsThem) - 2; else F.bsYou = num(F.bsYou) - 2; h.say(c, `Battle Strength: yours ${num(F.bsYou)}, theirs ${num(F.bsThem)}.`);
    if(F.bsYou <= 0) return [to(207)]; if(F.bsThem <= 2) return [to(149)]; return [to(a > b ? s.adv : s.dis)]; },
  army35(c, s, h){ const F = F0(c); delete F.varenSoldiers; F.bsYou = num(F.bsYou) - 4; if(!F.stronn && !F.assartArmy && !F.carass) return [end('dead', 'Lord Varen’s soldiers turn on you: greatly outnumbered, you soon fall.')];
    return [fight0(foe('Soldier', 7, 7), {rounds:4, after:[to(207)], win:[to(302)], note:'If the battle lasts more than four Attack Rounds, turn to 207.'})]; },
  judge368(c, s, h){ const F = F0(c); let p = 3; if(F.boarHunt) p += 2; if(hasI(c, 'Ironbane')) p += 2; if(hasI(c, 'Cleric’s Talisman')) p -= 1; if(hasI(c, 'Twisted staff')) p -= 1; if(hasI(c, 'Witherwell')) p += 4; if(hasI(c, 'Elven Amulet')) p -= 1; if(F.v37) p -= 1; if(F.v69) p += 4; if(F.wodeKill) p += 5;
    F.judge = p; h.say(c, `Your points in the forest: ${p}.`); return [dz('jg', '2d6', 'The Lord of the Forest’s judgement: roll two dice'), fT('judge2', {}, ['92', '280'])]; },
  judge2(c, s, h){ const F = F0(c); h.say(c, `${F.jg} against ${F.judge}.`); return [to(num(F.jg) <= num(F.judge) ? 92 : 280)]; },
  race295(c, s, h){ const F = F0(c), a = num(F.d1), b = num(F.d2); h.say(c, `The distance ${a}; you cover ${b}.`); if(b < a) return [to(359)]; if(b > a) return [to(398)]; return [fn('lkT', {y:[to(398)], n:[to(359)], q:'Neck and neck: Test your Luck'})]; },
  rune138(c, s, h){ const F = F0(c), t = num(F.hr) + 7 + (hasI(c, 'Moon shield') ? 2 : 0); h.say(c, `${t} against your Honor of ${num(F.hon)}.`); return [to(t <= num(F.hon) ? 218 : 107)]; },
  knights229(c, s, h){ const F = F0(c), k = Math.min(12, num(F.kn) + 5 + (hasSk(c, 'Holy Strike') ? 1 : 0)), left = 12 - k; h.say(c, `${k} Chaos Knights succumb; ${left} remain.`); if(!left) return [to(138)];
    return [fight0(Array.from({length:left}, (_, i) => foe(`Chaos Knight ${i + 1}`, 10, 12)), {dmgAdj:-1, onWound:'knight229', note:'One at a time. Their black armor takes 1 off your blows; when a knight hits you, roll one die: odd, its weapon does 3.', win:[to(138)]})]; },
  gauntlet5(c, s, h){ return [dz('gn', '2d6', 'Run the gauntlet: roll two dice for the undead that strike you'), fn('gaunt2')]; },
  gaunt2(c, s, h){ let n = num(F0(c).gn); if(hasSk(c, 'Holy Strike')) n -= 2; if(hasI(c, 'Paladin’s Lance')) n -= 2; n = Math.max(0, n); return [st(-2 * n, `${n} undead strike you`), iff('st<=0', end('dead', 'The undead villagers drag you down.'), [])]; },
  arrows37(c, s, h){ const n = Math.floor(num(F0(c).ar) / 2); return [st(-2 * n, `${n} arrow${n === 1 ? '' : 's'}`), iff('st<=0', end('dead', 'The Wolf-Riders’ arrows bring you down.'), [])]; },
  grubs56(c, s, h){ const n = num(F0(c).fg) + 1; return [st(-n, `${n} Flesh Grubs`), iff('st<=0', end('dead', 'The Flesh Grubs devour you.'), [])]; },
  spider339(c, s, h){ const F = F0(c); let n = num(F.sp) + 2; if(num(F.anti) > 0){ F.anti--; n = Math.floor(n / 2); h.say(c, 'You take a dose of Antitoxin.'); } return [st(-n, 'the Spiderlings’ poison'), iff('st<=0', end('dead', 'The Spiderlings’ venom kills you.'), [])]; },
  thorns143(c, s, h){ const n = num(F0(c).th) + 2; return [st(-n, `${n} thorns`), iff('st<=0', end('dead', 'The Darkthorn’s thorns kill you.'), [])]; },
  famine64(c, s, h){ const F = F0(c); if(num(c.prov) >= 3){ c.prov -= 3; h.say(c, 'You eat three meals without gaining Stamina.'); } else if(num(F.tots) > 0){ F.tots--; h.say(c, 'You drink a tot of Restorative Potion without gaining Stamina.'); } else { c.prov = 0; h.say(c, 'You eat all you have.'); } return []; },
  sepSk(c, s, h){ F0(c).sep = 1; h.say(c, 'While you remain in the Sepulchre your Skill counts 1 less.'); return []; },
  elfSpear11(c, s, h){ return [fn('skR', {y:[to(400)], n:[to(144)], mod:hasSk(c, 'Target') ? -2 : 0, q:'Hurl Aelgar: Test your Skill'})]; },
  magicOnly(c, s, h){ if(magicW(c)) return A(s.to); return [end('dead', s.dead)]; },
  morgWin(c, s, h){ if(!num(F0(c).morgHit)) return []; return [dz('mw', '1d6', 'Morgwyn’s life-draining touch: roll one die (a 6 costs 1 Skill)'), fn('morgW2')]; },
  morgW2(c, s, h){ if(num(F0(c).mw) === 6){ c.skI = num(c.skI) - 1; c.sk = Math.min(num(c.sk), num(c.skI)); h.say(c, 'Morgwyn’s touch: −1 Skill.'); } return []; },
  rabid331(c, s, h){ if(!F0(c).bit331) return []; const n = h.test(c, 'cw:Eugalp') ? 4 : 2; return [st(-n, 'the rabid bite'), iff('st<=0', end('dead', 'The rabid bite kills you.'), [])]; },
  whipEnd(c, s, h){ return []; },
  bowShot(c, s, h){ return [fn('shoot', {y:[to(s.y)], n:[to(s.n)]})]; },
  shoot(c, s, h){ const F = F0(c); F.bolts = Math.max(0, num(F.bolts) - 1); return [fn('skR', {y:A(s.y), n:A(s.n), mod:hasSk(c, 'Target') ? 0 : 2, q:'Fire the crossbow: Test your Skill' + (hasSk(c, 'Target') ? '' : ', adding 2')})]; },
  missile343(c, s, h){ if(!hasI(c, 'Crossbow') || num(F0(c).bolts) <= 0) return []; return [ch('The boar flees: fire your crossbow once?', ['Fire', [fn('shoot', {y:[flag('preDmg', 2)], n:[]})]], ['Do not', []])]; },
  reverse321(c, s, h){ F0(c).rv = 0; F0(c).rvF = 0; return [fn('rev2')]; },
  rev2(c, s, h){ const F = F0(c); if(num(F.rv) >= 3) return [to(128)]; if(num(F.rvF) >= 2) return [to(13)];
    return [ch(`Reverse the spell (${F.rv} of 3 read).`, ['Read on: Test your Skill, adding 1', [fn('skR', {y:[flag('rv', num(F.rv) + 1), flag('rvF', 0), fn('rev2')], n:[st(-3, 'the Slayer strikes while your guard is down'), iff('st<=0', end('dead', 'The Demonic Slayer cuts you down.'), []), flag('rvF', num(F.rvF) + 1), fn('rev2')], mod:1, q:'Read the spell backwards: Test your Skill, adding 1'})]], ['Abandon it and fight', [to(13)]])]; },
  search274(c, s, h){ const F = F0(c); F.s274 = F.s274 || {n:0, got:{}}; if(F.s274.n >= 3) return [to(166)]; return [dz('sr', '1d6', `Search the debris (roll ${F.s274.n + 1} of 3)`), fT('search2', {}, ['305', '52', '111', '161', '166'])]; },
  search2(c, s, h){ const F = F0(c), r = num(F.sr), S0 = F.s274; S0.n++; const T = {1:305, 2:52, 3:111, 4:161}[r]; if(T && !S0.got[r]){ S0.got[r] = 1; return [to(T)]; } h.say(c, 'You find nothing of value.'); return [fn('search274')]; },
  owl166(c, s, h){ const F = F0(c); F.o166 = num(F.o166) + (F.o166go ? 1 : 0); F.o166go = 0; if(num(F.o166) >= 2) return [to(15)];
    return [ch(`Herluin’s cell: carry out two of these (${2 - F.o166} left).`, ['Read the large open book', [flag('o166go'), to(119)]], ['Look at the red book', [flag('o166go'), to(392)]], ['Search through the wreckage', [flag('o166go'), to(274)]], ['Leave immediately', [to(49)]])]; },
  gate167(c, s, h){ const o = [];
    if(hasI(c, 'Ironbane')) o.push(['Rust the lock with Ironbane', [drop('Ironbane'), to(294)]]);
    if(num(F0(c).gren) > 0) o.push(['Use a grenade', [flag('gren', num(F0(c).gren) - 1), dz('gr', '1d6', 'The grenade: roll one die (1 a dud, 6 it explodes on you)'), fT('gren167', {}, ['294'])]]);
    const w = W(c); if(w && ['mace', 'hammer'].includes(w.kind)) o.push(['Smash the gate with your ' + w.n, [to(294)]]); else if(w) o.push(['Break the lock with your ' + w.n + ' (−1 Stamina)', [st(-1, 'breaking the lock'), to(294)]]);
    o.push(['Decide against this route', [to(363)]]); return [ch('A padlocked iron gate.', ...o)]; },
  gren167(c, s, h){ const r = num(F0(c).gr); if(r === 1){ h.say(c, 'A dud.'); return [fn('gate167')]; } if(r === 6) return [dz('gd', '1d6', 'It explodes on you: roll one die for the damage'), fn('grenSelf'), fn('gate167')]; return [to(294)]; },
  grenSelf(c, s, h){ const n = num(F0(c).gd); return [st(-n, 'your own grenade'), iff('st<=0', end('dead', 'Your grenade explodes in your hand.'), [])]; },
  rust132(c, s, h){ F0(c).rustN = num(F0(c).ib); return [fn('rustPick')]; },
  rust174(c, s, h){ F0(c).rustN = Math.ceil(num(F0(c).ib) / 2); return [fn('rustPick')]; },
  rustPick(c, s, h){ const F = F0(c), L = metalItems(c); if(num(F.rustN) <= 0 || !L.length) return []; return [ch(`Ironbane: cross off ${F.rustN} piece${F.rustN > 1 ? 's' : ''} of metal.`, ...L.map(x => [x, [fn('rustOne', {x})]]))]; },
  rustOne(c, s, h){ const F = F0(c); dropMetal(c, s.x); F.rustN--; h.say(c, `${s.x} rusts away.`); return [fn('rustPick')]; },
  hounds115(c, s, h){ return [dz('hn', '1d6', 'The Hellhounds: roll one die and add 1'), fn('hound2')]; },
  hound2(c, s, h){ const n = num(F0(c).hn) + 1; h.say(c, `${n} Hellhounds try to enter through your window.`); return [fight0(Array.from({length:n}, (_, i) => foe(`Hellhound ${i + 1}`, 7, 6)), {skMod:1, holy:1, bow:1, dagger:1, hounds:1, postRound:'flame310', note:'One at a time at the window: +1 to your Attack Strength. After each round, 1–2 on one die and its breath burns you for 1. Before each dog you may use one Holy Strike, a dose of Holy Oil, a crossbow bolt or a thrown dagger.', win:[to(24)]})]; },
  /* Dragon’s Hoard */
  hoard(c, s, h){ const F = F0(c); F.hd = {w:[4, 0], d:[0, 3], coins:['0,1', '0,3', '1,0', '1,2', '1,4', '2,1', '2,3', '3,0', '3,2', '3,4', '4,1', '4,3'], got:0, moved:0}; return [fn('hdTurn')]; },
  hdTurn(c, s, h){ return [dz('hr', '2d6', `Dragon’s Hoard: roll two dice (you have ${F0(c).hd.got} Gold Pieces)`), fn('hdMove')]; },
  hdMove(c, s, h){ const F = F0(c), r = num(F.hr), T = r === 2 ? [2, 0] : r <= 4 ? [2, 1] : r <= 6 ? [1, 2] : r === 7 ? [1, 1] : r <= 9 ? [2, 1] : r <= 11 ? [1, 2] : [0, 2]; F.hd.mw = T[0]; F.hd.md = T[1]; return [fn('hdStep')]; },
  hdStep(c, s, h){ const F = F0(c), D = F.hd; if(num(D.mw) <= 0) return [fn('hdDrag')]; const [y, x] = D.w, o = [];
    for(const [nm, dy, dx] of [['North', -1, 0], ['South', 1, 0], ['West', 0, -1], ['East', 0, 1]]) { const ny = y + dy, nx = x + dx; if(ny >= 0 && ny < 5 && nx >= 0 && nx < 5) o.push([`Move ${nm}${D.coins.includes(ny + ',' + nx) ? ' (a Gold Piece)' : ''}${ny === 4 && nx === 0 ? ' (your start: escape)' : ''}`, [fn('hdGo', {y:ny, x:nx})]]); }
    o.push(['Stay where you are', [flag('hdStop'), fn('hdGo', {y, x})]]); return [ch(`Your warrior is at row ${y + 1}, column ${x + 1}; the dragon at row ${D.d[0] + 1}, column ${D.d[1] + 1}. ${D.mw} move${D.mw > 1 ? 's' : ''} left.`, ...o)]; },
  hdGo(c, s, h){ const F = F0(c), D = F.hd; if(F.hdStop){ delete F.hdStop; D.mw = 0; return [fn('hdDrag')]; } D.w = [s.y, s.x]; D.mw--; D.moved = 1; const k = s.y + ',' + s.x, i = D.coins.indexOf(k); if(i >= 0){ D.coins.splice(i, 1); D.got++; h.say(c, `A Gold Piece (${D.got}).`); }
    if(s.y === 4 && s.x === 0 && D.moved && D.got > 0) return [ch('You are back at your start.', ['Escape with your winnings', [fn('hdEnd', {win:1})]], ['Play on', [fn('hdStep')]])]; return [fn('hdStep')]; },
  hdDrag(c, s, h){ const F = F0(c), D = F.hd; for(let i = 0; i < num(D.md); i++){ const [y, x] = D.d, [wy, wx] = D.w; if(y === wy && x === wx) break; if(Math.abs(wy - y) >= Math.abs(wx - x)) D.d = [y + Math.sign(wy - y), x]; else D.d = [y, x + Math.sign(wx - x)]; }
    if(D.d[0] === D.w[0] && D.d[1] === D.w[1]) return [fn('hdEnd', {win:0})]; if(!D.coins.length) return [ch('The board is bare.', ['Head for your start', [fn('hdTurn')]])]; return [fn('hdTurn')]; },
  hdEnd(c, s, h){ const F = F0(c), D = F.hd; delete F.hd; if(s.win){ c.gold = num(c.gold) + 6 + D.got; h.say(c, `You escape: your stake back and ${D.got} Gold Pieces.`); } else h.say(c, 'The dragon lands on your warrior: you lose your stake.'); return [to(40)]; },
  /* fight hooks */
  ball25(c, st, f, r, h){ if(!r) return {label:'The spiked ball: roll one die (5–6 does 3)', n:1}; if(r[0] >= 5){ h.chg(c, 'st', -1, {why:'the spiked ball'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  breath27(c, st, f, r, h){ if(!r) return {label:'The Cockatrice’s breath: roll one die', n:1}; const v = r[0]; if(v === 6) return {end:[end('dead', 'The Cockatrice’s poisonous breath paralyzes you: it is fatal.')]}; const n = v >= 3 ? v - 2 : 0; if(n){ c.sk = num(c.sk) - n; h.say(c, `Its breath: −${n} Skill (${c.sk}).`); } return null; },
  giant88(c, st, f, r, h){ if(!r) return {label:'The Giant’s club: roll one die (5 does 3; 6 knocks you down)', n:1}; if(r[0] === 5) h.chg(c, 'st', -1, {why:'a heavy blow'}); if(r[0] === 6) h.chg(c, 'st', -2, {why:'knocked off your feet: his unopposed strike'}); return num(c.st) <= 0 ? 'dead' : null; },
  blade53(c, st, f, r, h){ if(!r) return {label:'His jagged blade: roll one die (4–6 does 3)', n:1}; if(r[0] >= 4){ h.chg(c, 'st', -1, {why:'the jagged blade'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  merc53(c, st, f, h){ const x = f.foes[0]; if(f.yd && f.yd.length === 2 && f.yd[0] === 6 && f.yd[1] === 6 && f.as && f.as.rnd === f.rnd && f.as.you > (f.as.them[x.id] || 0)) return [to(117)]; if(x.st <= 4) return [to(117)]; return null; },
  cent60w(c, st, f, r, h){ if(!r) return {label:'The Centaur’s chaotic weapon: roll one die (odd does 3)', n:1}; if(r[0] % 2){ h.chg(c, 'st', -1, {why:'the chaotic weapon'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  cent60h(c, st, f, r, h){ if(!r) return {label:'The Centaur’s armor: roll one die (odd takes 1 off your blow)', n:1}; if(r[0] % 2){ const x = f.foes.find(y => String(y.id) === String(f.pend && f.pend.to)); if(x){ x.st += 1; h.say(c, `${x.n}’s armor takes 1 off your blow.`); } } return null; },
  shaman171(c, st, f, r, h){ if(f.rnd === 1){ h.chg(c, 'st', -3, {why:'the shaman’s bolt of dark energy'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  whip124(c, st, f, r, h){ if(st._whip) return null; if(!r) return {label:'The Ogre’s bullwhip: roll one die (a 6 pulls your weapon away)', n:1}; if(r[0] === 6){ st._whip = 1; st._m = num(st._m) - 3; h.say(c, 'The whip pulls your weapon from your grasp: −3 to your Skill for this fight.'); } return null; },
  bit331(c, st, f, r, h){ F0(c).bit331 = 1; return null; },
  rune162(c, st, f, r, h){ const F = F0(c); F.hon = num(F.hon) - 1; h.say(c, `The Runesword drains your Honor: ${F.hon}.`); if(F.hon <= 0) return {end:[end('dead', 'Your Honor is gone: you come under Belgaroth’s control as his new champion.')]}; return null; },
  knight229(c, st, f, r, h){ if(!r) return {label:'The Chaos Knight’s weapon: roll one die (odd does 3)', n:1}; if(r[0] % 2){ h.chg(c, 'st', -1, {why:'the Chaos Knight’s weapon'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  flame310(c, st, f, r, h){ if(!f.foes.some(x => x.st > 0)) return null; if(!r) return {label:'Its fiery breath: roll one die (1–2 burns you for 1)', n:1}; if(r[0] <= 2){ h.chg(c, 'st', -1, {why:'the Hellhound’s fiery breath'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  morg29(c, st, f, r, h){ if(f.rnd > 2 || !(f.as && f.as.rnd === f.rnd)) return null; const x = f.foes[0]; if(!(f.as.them[x.id] > f.as.you)) return null; F0(c).morgHit = 1; const n = f.rnd === 1 ? 2 : 4; h.chg(c, 'st', -n, {why:f.rnd === 1 ? 'a bolt of black lightning' : 'the phantasmal fiends'}); return num(c.st) <= 0 ? 'dead' : null; },
  joust296(c, st, f, r, h){ if(!(f.as && f.as.rnd === f.rnd) || st._jdone) return null; const x = f.foes[0], th = f.as.them[x.id]; if(th > f.as.you) st._hw = num(st._hw) + 1; else if(f.as.you > th) st._yw = num(st._yw) + 1;
    if(num(st._hw) >= 2){ st._jdone = 1; h.chg(c, 'st', -2, {why:'unhorsed: the lance hits for 4'}); st._m = -2; h.say(c, 'You are unhorsed: you fight on with your weapon at −2.'); return num(c.st) <= 0 ? 'dead' : null; }
    if(num(st._yw) >= 2){ st._jdone = 1; if(hasI(c, 'Paladin’s Lance')){ st._m = num(st._m) + 2 + (st._lpen || 0); h.say(c, 'You unhorse him: +2 to your Attack Strength.'); } else st._jdone = 1; } return null; },
  semerle(){ return null; },
  golem382(c, st, f, h){ if(f.yd && f.yd.length === 2 && f.yd[0] === f.yd[1] && !st._broke){ st._broke = 1; st._m = num(st._m) - 3; h.say(c, 'A double: your weapon breaks against the Golem (−3 for the rest of the fight).'); } if(f.lostRow >= 2 && !st._thrown){ st._thrown = f.rnd; const d = 1 + Math.floor(Math.random() * 6); h.chg(c, 'st', -d, {why:'the Golem throws you against a wall'}); f.lostRow = 0; st._thrown = 0; if(num(c.st) <= 0) return [end('dead', 'The Iron Golem crushes you.')]; } return null; },
  kills2(c, st, f, h){ if(f.foes.filter(x => x.st <= 0).length >= 2) return [to(293)]; return null; },
  mare176(c, st, f, h){ if(f.foes[0].st <= 6) return [to(120)]; return null; },
  bel162(c, st, f, h){ if(f.foes[0].st <= 7) return [ch('Belgaroth is weakening.', ['You have the word Reggad', [to(238)], 'cw:Reggad'], ['You have not', [to(251)], '!cw:Reggad'])]; return null; },
  mud283(c, st, f, h){ if(f.rnd === 3){ st._m = num(st._m) - 1; h.say(c, 'The road has turned to mud: −1 to your Attack Strength.'); } return null; },
  dbl206(){ return null; },
  mirror90(c, s, h){ h.say(c, 'The Cockatrice sees its reflection and drops dead.'); return [ch('The Cockatrice is dead.', ['You have the word Enorc', [to(221)], 'cw:Enorc'], ['You have not', [to(168)], '!cw:Enorc'])]; },
  cadKeep(c, st, f, h){ F0(c).cad = f.foes[0].st; return null; },
  shriek345(c, st, f, r, h){ if(!r) return {label:'The Banshee’s shriek: Test your Skill (fail and you lose this round)', n:2}; const ok = r[0] + r[1] <= num(c.sk); h.say(c, ok ? 'You steel yourself against the shriek.' : 'The shriek transfixes you: you lose this round.'); f._trans = ok ? 0 : f.rnd + 1; return null; }
};
const book0 = {id:'ff:56', sys:'ff', title:'Knights of Doom', series:'Fighting Fantasy', start:'start', S, fn:fnx, potion:false, gold0:0, prov0:0,
  rulings:[{k:'r64', q:'Section 64 says you must eat three meals or drink one tot of Restorative Potion before the day is out, but not what happens if you cannot.', why:'The book gives no penalty.', a:'The guide takes what you have and nothing more', b:'The guide takes what you have and nothing more'}],
  kit:['Chainmail coat', 'Templar tunic', 'Firemane'], weapon:'Magic sword', bareLabel:'none <small>(−2 to your Attack Strength until you find one)</small>',
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, '']},
  kitText:'A fine chainmail coat, the white tunic of the Templars, your magic sword and your steed Firemane. No backpack, Provisions or gold yet; you choose your four Special Skills in the first steps.',
  startLine:'The court of King Rannor of Ruddlestone.',
  onRoll(c){ const F = F0(c); F.hon = 6; F.day = 0; c.gold = 0; c.prov = 0; c.sorW = {n:'Magic sword', atk:0, dmg:2, sword:true, edge:true, magic:true}; },
  noWeapon(c){ return -2; },
  test(c, t){ const F = F0(c), m = t.match(/^sk:(.+)$/); if(m) return hasSk(c, m[1]); const cw = t.match(/^cw:(.+)$/); if(cw) return !!F['cw:' + cw[1]];
    if(t === 'helmet') return hasI(c, 'Eagle helmet'); if(t === 'shield') return !!shieldOf(c); if(t === 'oil') return num(F.oil) > 0; if(t === 'mirror') return hasI(c, 'Mirror');
    if(t === 'healItem') return hasI(c, 'Healing Draught') || num(F.tots) > 0; if(t === 'anyFear') return !!(F.fearSp || F.fearSn || F.fearH); if(t === 'noFears') return !(F.fearSp || F.fearSn || F.fearH);
    if(t === 'noDark') return !(hasSk(c, 'Holy Strike') || hasSk(c, 'Banish Spirit') || hasI(c, 'Cleric’s Talisman') || hasI(c, 'Witherwell'));
    if(/^[a-zA-Z]\w*$/.test(t)) return !!F[t]; },
  fightStart(c, st, f, h){ const F = F0(c), sec = String(c.g.sec); if(st._init) return; st._init = 1; st._m = num(st._m); fnx.wFix(c);
    if(F._st286 == null && ['165', '273', '366', '222', '113', '58'].includes(sec)) F._st286 = num(c.st);
    if(num(F.preDmg) && f.foes[0]){ f.foes[0].st -= F.preDmg; h.say(c, `Your earlier hit: ${f.foes[0].n} −${F.preDmg}.`); delete F.preDmg; }
    if(st.fightStart === 'ride37' && !hasSk(c, 'Ride')) st._m -= 1; if((st.fightStart === 'centaur60' || st.fightStart === 'ride275') && !hasSk(c, 'Ride')) st._m -= 2;
    if(st.fightStart === 'cadaver116'){ if(F.fearSp) st._m -= 1; if(F.cad != null) f.foes[0].st = F.cad; }
    if(st.fightStart === 'lich283' && F.lich65){ const n = 2 * num(F.hs); f.foes[0].st -= n; h.say(c, `The holy blast took ${n} from the Lich.`); delete F.lich65; }
    if(st.fightStart === 'joust296'){ if(!hasI(c, 'Paladin’s Lance') || !wsk(c, 'lance')){ st._m -= 1; st._lpen = 1; } if(!hasSk(c, 'Ride')) st._m -= 1; }
    if(st.fightStart === 'snakes300'){ if(F.snake300){ st._m -= 2; } if(num(F.anti) > 0){ F.anti--; h.say(c, 'You drink a dose of Antitoxin.'); } else st._snk = 1; }
    if(st.fightStart === 'iron329') st._iron = 1;
    if(st.fightStart === 'hound331') st.shared = 1;
    if(st.fightStart === 'gore254') st._gore = 1;
    if(st.cock1 || F.cock1){ delete F.cock1; c.st = num(c.st) - 2; h.say(c, 'The Cockatrice has already won the first round: −2 Stamina.'); }
    if(st.fightStart === 'morg29') F.morgHit = 0;
    if(st.preRoll === undefined && String(c.g.sec) === '345') st.preRoll = 'shriek345';
    if(st.bow386 && hasI(c, 'Crossbow') && num(F.bolts) > 0 && !F.noBow386) st.bow = 1; delete F.noBow386; },
  fightWon(c, st, h){ const F = F0(c); if(String(c.g.sec) === '116') delete F.cad; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c), sec = String(c.g.sec);
    if(kind === 'sk'){ let k = v + num(st._m); if(f && f._trans === f.rnd + 1) k -= 99; if(F.sep) k -= 1; if(hasI(c, 'Breastplate')) k -= 1; const w = W(c); if(w && w.undead && x && isUnd(x)) k += 1; return k; }
    if(kind === 'foe'){ let k = v; if(shieldOf(c)) k -= 1; if(hasI(c, 'Shield Ring') && F.shieldRing) k -= 1; if(F.bell234 && MYRTON.includes(sec) && x && isUnd(x)) k -= 1; return k; }
    if(kind === 'dmg'){ let d = v; const w = W(c); if(w && w.undead && x && isUnd(x)) d = 3; if(st.dmgAdj) d += st.dmgAdj; if((sec === '358' || sec === '391') && w && w.edge) d = 1; return Math.max(0, d); }
    if(kind === 'foeDmg'){ let d = v; if(st._snk) d = 4; if(!st.noArmor && hasI(c, 'Silvered chainmail')) d -= 1; if(!st.noArmor && hasI(c, 'Breastplate')) d -= 1;
      if(st._iron){ const a = ARMORS.find(z => hasI(c, z)); if(a){ H2.drop(c, a); } }
      if(st._gore && f && f.lostRow >= 1 && f.lostRow % 2 === 1){ d += 0; }
      return Math.max(1, d); }
    return v; },
  fightActs(c, st, f){ const F = F0(c), A2 = [], x0 = f.foes.find(y => y.st > 0); if(!x0) return A2; const N = (label, run, hint) => A2.push({label, noRoll:true, run, hint:hint || ''}), R = (label, n, run, hint) => A2.push({label, n, run, hint:hint || ''});
    const unholy = isUnd(x0) || isDem(x0);
    if(st.holy && hasSk(c, 'Holy Strike') && !st._holy && unholy) N(`Use Holy Strike on ${x0.n} (−2 Stamina, −1 Skill)`, (c, f, r, h) => { st._holy = 1; x0.st -= 2; x0.sk -= 1; h.say(c, `Holy Strike: ${x0.n} Stamina ${Math.max(0, x0.st)}, Skill ${x0.sk}.`); return null; });
    if(num(F.oil) > 0 && unholy && (st.holy || st.hounds) && !st._oil) N(`Use a dose of Holy Oil on ${x0.n} (${F.oil} left)`, (c, f, r, h) => { F.oil--; st._oil = 1; x0.st -= 2; x0.sk -= 1; h.say(c, `The Holy Oil burns ${x0.n}.`); return null; });
    if((st.bow || st.hounds) && f.rnd === 0 && hasI(c, 'Crossbow') && num(F.bolts) > 0 && !st._bow) R(`Fire your crossbow at ${x0.n} (Test your Skill${hasSk(c, 'Target') ? '' : ', adding 2'})`, 2, (c, f, r, h) => { st._bow = 1; F.bolts--; const t = r[0] + r[1] + (hasSk(c, 'Target') ? 0 : 2); if(t <= num(c.sk)){ x0.st -= 2; h.say(c, `Your bolt hits ${x0.n}: −2.`); } else h.say(c, 'Your bolt misses.'); return null; });
    if(st.lance && f.rnd === 0 && hasI(c, 'Paladin’s Lance') && !st._bow) R(`Charge ${x0.n} with the Paladin’s Lance (Test your Skill${wsk(c, 'lance') ? '' : ', adding 2'})`, 2, (c, f, r, h) => { st._bow = 1; const t = r[0] + r[1] + (wsk(c, 'lance') ? 0 : 2); if(t <= num(c.sk)){ x0.st -= 2; h.say(c, `The lance strikes ${x0.n}: −2.`); } else h.say(c, 'The lance misses.'); return null; });
    if(st.hounds && hasI(c, 'Assassin’s Dagger') && !st._dag) R(`Throw the dagger at ${x0.n} (Test your Skill${hasSk(c, 'Target') ? '' : ', −2 from your Skill'})`, 2, (c, f, r, h) => { st._dag = 1; H2.drop(c, 'Assassin’s Dagger'); const t = r[0] + r[1]; if(t <= num(c.sk) - (hasSk(c, 'Target') ? 0 : 2)){ x0.st -= 2; h.say(c, `The dagger hits ${x0.n}: −2.`); } else h.say(c, 'The dagger misses.'); return null; });
    if(num(F.gren) > 0 && (hasI(c, 'Tinderbox') || hasI(c, 'Lantern'))) R(`Light and hurl a grenade at ${x0.n} (${F.gren} left)`, 2, (c, f, r, h) => { F.gren--; const a = r[0], b = r[1]; if(a === 1) h.say(c, 'A dud.'); else if(a === 6){ h.chg(c, 'st', -b, {why:'your grenade explodes too soon'}); if(num(c.st) <= 0) return 'dead'; } else { x0.st -= b; h.say(c, `The grenade hits ${x0.n}: −${b}.`); } return null; }, 'First die: 1 a dud, 2–5 a hit, 6 it explodes on you. Second die: the damage.');
    if(F.khrizat && !F.khrizatUsed) N(`Conjure Khrizat’s Gift at ${x0.n} (−4 Stamina, once)`, (c, f, r, h) => { F.khrizatUsed = 1; x0.st -= 4; h.say(c, `A ball of fire strikes ${x0.n}: −4.`); return null; });
    return A2; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const F = F0(c), o = [], low = num(c.st) < num(c.stI);
    if(low && num(c.prov) > 0) o.push([`Eat a meal (up to 4 Stamina; ${num(c.prov)} left)`, [prov(-1), st(4, 'a meal')]]);
    if(low && num(F.tots) > 0) o.push([`Drink a tot of Restorative Potion (Stamina to its Initial level; ${F.tots} left)`, [flag('tots', num(F.tots) - 1), st(99, 'the Restorative Potion')]]);
    if(low && hasI(c, 'Healing Draught')) o.push(['Drink the Healing Draught (half your Initial Stamina)', [drop('Healing Draught'), fn('halfSt')]]);
    if(low && hasI(c, 'Healing Salve')) o.push(['Use the Healing Salve (up to 6 Stamina)', [drop('Healing Salve'), st(6, 'the Healing Salve')]]);
    if(hasI(c, 'Revelation') && !F.revel) o.push(['Drink Revelation (as if you had the Commune skill, for a while)', [drop('Revelation'), flag('revel')]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), sk = WSK.concat(PSK).filter(k => F['sk_' + k]).map(k => k === 'Weapon' && F.wsk ? `Weapon (${F.wsk})` : k); const r = [['Honor', String(num(F.hon))], ['Time Elapsed', `${num(F.day)} days`]]; if(sk.length) r.push(['Special Skills', sk.join(', ')]);
    const fe = [F.fearSp && 'Spiders', F.fearSn && 'Snakes', F.fearH && 'Heights'].filter(Boolean); if(fe.length) r.push(['Fear of', fe.join(', ')]);
    const w = Object.keys(F).filter(k => k.startsWith('cw:') && F[k]).map(k => k.slice(3)); if(w.length) r.push(['Words', w.join(', ')]);
    if(num(F.tots)) r.push(['Restorative Potion', `${F.tots} tot${F.tots > 1 ? 's' : ''}`]); if(num(F.oil)) r.push(['Holy Oil', `${F.oil} dose${F.oil > 1 ? 's' : ''}`]); if(num(F.anti)) r.push(['Antitoxin', `${F.anti} dose${F.anti > 1 ? 's' : ''}`]); if(num(F.bolts)) r.push(['Crossbow bolts', String(F.bolts)]); if(num(F.gren)) r.push(['Grenades', String(F.gren)]);
    if(F.bsYou != null) r.push(['Battle Strength', `${num(F.bsYou)}${F.bsThem != null ? ` against ${num(F.bsThem)}` : ''}`]); return r; }
};
for(const k of Object.keys(S)) S[k].s.unshift(flag('v' + k));
S['199'].s.unshift(unflag('sep')); S['7'].s.unshift(unflag('sep')); S['249'].s.unshift(unflag('sep')); S['374'].s.unshift(unflag('sep'));
S['56'].s.unshift(fn('cadSave')); fnx.cadSave = (c, s, h) => { return []; };
const T2M = {army306:['355', '184'], battle:['207', '149'], race295:['359', '398'], rune138:['218', '107'], knights229:['138'], search274:['305', '52', '111', '161', '166'], owl166:['119', '392', '274', '49', '15'], gate167:['294', '363'], judge368:['92', '280'], hoard:['40'], armory356:['336', '9', '230', '71', '32', '177', '91', '389', '80'], reverse321:['128', '13'], army35:['207', '302'], hounds115:['24'], mirror90:['221', '168'], elfSpear11:['400', '144'], skN:[], magicOnly:[]};
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = [...(T2M[x.f] || [])];
    for(const k of ['y', 'n', 'n2', 'win', 'to', 'fail', 'adv', 'dis']){ const v = x[k]; if(typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); else if(Array.isArray(v)) v.forEach(z => { if(z && z.t === 'goto') o.push(String(z.to)); }); else if(v && v.t === 'goto') o.push(String(v.to)); }
    if(x.f === 'pz' && PZA[x.key]) o.push(String(PZA[x.key])); if(o.length) x.to2 = [...new Set(o)]; }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
window.BOOKS.ff56 = book0;
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), fn('kit0'), fn('pickSk'), to(1));
})();
