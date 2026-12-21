/* City of Terrors (Michael A. Stackpole, Flying Buffalo 1978; second edition, fourth printing 1983), sections 1A to 56D.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Unless a section says otherwise, saving rolls are on Luck at your own level ('own').
   Dying from a missed saving roll sends you to Cronus at 4E (the introduction misprints it as 4D).
   The scan misreads many references (380 is 38D, 168 is 16B, 50 is 5D, 90 is 9D); this map uses the real numbers.
   13D: a man-tiger who kills the tiger goes to 45D (the scan reads 430; the Deluxe edition prints 45D).
   39D: two climbing rolls for DEX 18 to 30 (the scan reads 29 to 30; the Deluxe edition says 19 to 30).
   Step types are run by guided.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = id => ({t:'goto', to:id});
const note = x => ({t:'note', x});
const end = kind => ({t:'end', kind});
const dead = [end('dead')];
const ch = (q, ...o) => ({t:'choose', q, o: o.map(x => [x[0], Array.isArray(x[1]) ? x[1] : [to(x[1])], x[2], x[3]])});
const go = (...o) => ({t:'go', o});
const iff = (test, pass, fail) => ({t:'if', test, pass: Array.isArray(pass)?pass:[to(pass)], fail: Array.isArray(fail)?fail:[to(fail)]});
const sr = (lvl, attr, pass, fail) => ({t:'sr', lvl, attr, pass: Array.isArray(pass)?pass:[to(pass)], fail: Array.isArray(fail)?fail:[to(fail)]});
const hits = (n, armor, o) => Object.assign({t:'hits', n, armor: !!armor}, o||{});
const ap = n => ({t:'ap', n});
const stat = (a, op, v, o) => Object.assign({t:'stat', a, op, v, perm:true}, o||{});
const trip = (a, op, v, tag) => ({t:'stat', a, op, v, trip:true, tag});
const item = (name, value, o) => Object.assign({t:'item', name, value}, o||{});
const gadget = (name, k, note, value) => ({t:'item', name, value: value||0, k, note, gadget:true});
const flag = (k, v) => ({t:'setFlag', k, v});
const fight = o => Object.assign({t:'fight'}, o);
const money = (n, unit) => ({t:'money', n, unit});
const gold = n => money(n, 'gp');
const perk = (k, name, note) => ({t:'perk', k, name, note});
const jewels = n => ({t:'jewels', n});
const tgems = n => ({t:'tgems', n});
const roll = (d, q, tbl, o) => Object.assign({t:'roll', d, q, tbl}, o||{});
const wp = {t:'wp'};
const own = 'own';
/* a character with attributes: CON, dice and combat adds */
const npc = (name, con, dice, adds, o) => fight(Object.assign({name, foes:[{con, dice, adds, ar:(o&&o.ar)||0, drop:o&&o.drop}]}, o||{}));
/* death by a missed saving roll: Cronus */
const crn = [note('A missed saving roll has killed you, so Cronus, the Steward of Time, plucks you from your death-moment.'), to('4E')];
const srD = (lvl, attr, pass, why) => sr(lvl, attr, pass, [note(why), ...crn]);
/* a spell the app's spell list does not hold: you pay its cost from your rulebook */
const otherSp = (label, then) => [label, [{t:'num', q:`What does ${label} cost you? (see your rulebook)`, k:'sc', min:0, max:999, btn:'Pay it', say:'Cost', then:[{t:'payN', k:'sc'}, ...then]}], 'wizard'];
const anySp = (q, map, other, o) => Object.assign({t:'cast', q, map, opts:[otherSp('A spell not on this list', other)]}, o||{});
const bet = (then) => ({t:'num', q:'Write down your bet in gold pieces (it cannot be more than you carry).', k:'bet', min:0, max:100000, btn:'Bet', say:'You bet', then:[{t:'if', test:'gold>=1', pass:[], fail:[flag('bet', 0)]}, ...then]});
const capBet = {t:'capBet'};
const scycorCure = [{t:'untrip', tag:'sting', say:'The scorpion venom is cured'}, flag('vampSick', false)];
const climbN = n => ({t:'srTimes', n, lvl:2, attr:'DEX', pass:[to('1E')], fail:[note('You knock a stone loose; it lands with a thud.'), to('19C')]});
const ralf = (o) => npc('Ralf the ogre', 26, 10, 14, o);
const stalker = (o) => npc('The Stalker', 20, 6, 48, o);
const achmed = (win) => fight({name:'Achmed, the Sheik\'s brother', foes:[{con:15, dice:6, adds:32}], note:'Scimitar (4 dice) and sax (2 dice + 5), combat adds 27.', win});
const beetle = (win) => fight({name:'The Blue Beetle God', mr:200, free1:true, magicImmune:true, note:'Immune to magic, but not to enchanted weapons. Your first combat roll comes straight off its rating.', win});
const orcs = (n, o) => fight(Object.assign({name: n>1 ? `${n} orcs` : 'An orc', mr:40, n}, o||{}));

/* the Wandering People: a shuffled deck; every intersection turns over the top card, which then goes to the bottom */
const MINGOR_ = () => npc('Mingor Diamondfist', 20, 9, 150, {ar:11, note:'His diamond hand (4 dice) and a pilum (5 dice); mail (11).', win:[item("Mingor's diamond hand (a 4-die weapon)", 5000, {weapon:{n:'Diamond fist', d:4, a:0}})]});
const WP = [
  {name:'Nathan the Tax Collector', foe:{con:15, dice:1, adds:2, ap:25}, s:[ch('Nathan the Tax Collector (monster fodder) wants 10% of all the treasure you carry.', ['Pay him', [{t:'tax10'}]], ['Kill him instead', [npc('Nathan the Tax Collector', 15, 1, 2, {ap:25, note:'Unarmed. Monster fodder: worth 25 AP.'})]])]},
  {name:'Mardoc the Medic', foe:{con:12, dice:1, adds:2, ap:25}, s:[ch('Mardoc the Medic will restore 2 CON for 10 gp.', ['Pay him 10 gp', [iff('gold>=10', [{t:'lose', n:10}, {t:'setCon', add:2}], [note('You cannot pay him.')])]], ['Send him on his way', []], ['Kill him', [npc('Mardoc the Medic', 12, 1, 2, {ap:25, note:'Unarmed. Monster fodder: worth 25 AP.'})]])]},
  {name:'Dar the Bully', foe:{con:10, dice:5, adds:3, ap:20}, s:[roll('1d6', 'Does Dar have a friend with him? (1 to 4)', {
     1:[note('A friend rated at 40 is with him, so he attacks.'), fight({name:'Dar the Bully and his friend', foes:[{con:10, dice:5, adds:3}, {mr:40}], ap:60, note:'Dar: CON 10, a pilum (5 dice). His friend: MR 40.', win:[gold(100)]})]}, {else:[ch('Dar the Bully is alone, and only picks on people when he has a friend along.', ['Let him go', []], ['Attack him', [npc('Dar the Bully', 10, 5, 3, {ap:20, note:'A pilum (5 dice).', win:[gold(100)]})]])]})]},
  {name:'Uriah the Trader', foe:{con:13, dice:1, adds:0, ap:25}, s:[ch('Uriah the Trader will buy any treasure for 10% less than it is worth.', ['Sell him all your treasure', [{t:'sellAll', rate:0.9}]], ['Keep it', []], ['Kill him', [npc('Uriah the Trader', 13, 1, 0, {ap:25, note:'Monster fodder: worth 25 AP.'})]])]},
  {name:'Pietr the Pickpocket', foe:{con:15, dice:5, adds:32, ar:1, ap:27}, s:[roll('1d6', 'Do you notice Pietr lifting your gold? (1 or 2)', {
     1:[note('You catch him at it.'), npc('Pietr the Pickpocket', 15, 5, 32, {ar:1, ap:27, note:'A falchion (4 dice + 4) and a madu (1 die + 3, takes 1 hit). Combat adds 25.'})]}, {else:[{t:'loseAll'}]})]},
  {name:'Seth the Slaver', foe:{con:12, dice:5, adds:11, ar:11}, s:[note('Slavers are loathsome: kill him on sight.'), npc('Seth the Slaver', 12, 5, 11, {ar:11, note:'A war hammer (5 dice + 1), leather armor (6) and a knight\'s shield (5).', win:[note('The reward for a dead slaver.'), gold(500)]})]},
  {name:'Mingor Diamondfist', foe:{con:20, dice:9, adds:150, ar:11}, s:[roll('2d6', 'Does Mingor Diamondfist pick a fight? (2 or 12)', {2:[MINGOR_()], 12:[MINGOR_()]}, {else:[ch('Mingor Diamondfist passes by. He will fight if you want.', ['Let him pass', []], ['Challenge him', [MINGOR_()]])]})]},
  {name:'Zaarg the vampire', foe:{con:8, dice:3, adds:27}, s:[npc('Zaarg the vampire', 8, 3, 27, {noPoison:true, ap:52, note:'Immune to poison. If he kills you, you become his vampire.'})]},
  {name:'Inram the Wizard', foe:{con:8, dice:2, adds:50}, s:[ch('Inram the Wizard will cast any spell he knows for 100 gp times its cost to him.', ['Buy a Poor Baby: 100 gp for each CON point', [{t:'num', q:'How many CON points do you want back?', k:'pb', min:0, max:999, btn:'Buy', say:'Points', then:[{t:'buyN', k:'pb', per:100, heal:true}]}]],
     ['Buy another spell (you play out its effect)', [{t:'num', q:'Its cost to him, from your rulebook?', k:'ic', min:0, max:999, btn:'Pay him', say:'Cost', then:[{t:'buyN', k:'ic', per:100, all:true}]}]], ['Leave him be', []],
     ['Attack him', [note('He answers with a higher-level Take That You Fiend. The book does not give the level; the app uses twice his IQ of 42.'), hits(84), npc('Inram the Wizard', 8, 2, 50, {note:'A deluxe staff; combat adds from ST 40, LK 30, DEX 16.'})]])]},
  {name:'Jokar the Small', foe:{con:7, dice:6, adds:12, ar:17, ap:25}, s:[{t:'dbl', label:'Two dice: on doubles Jokar thinks you are laughing at him', yes:[npc('Jokar the Small', 7, 6, 12, {ar:17, ap:25, note:'A bec de corbin (6 dice), mail (11) and a tower shield (6).'})], no:[ch('Jokar the Small goes on his way.', ['Let him go', []], ['Pick a fight with him', [npc('Jokar the Small', 7, 6, 12, {ar:17, ap:25})]])]}]}
];

const S = {
 'start': {s:[note('Saving rolls are on Luck at your own level unless a section says otherwise. If a missed saving roll kills you, Cronus gives you one more chance. Devices you bring out are worth 1000 AP each. At every intersection you meet a Wandering Person.'),
   iff('gold>=20', [note('You tip the hotel clerk 20 gp to keep your room safe.'), {t:'lose', n:20}], []), to('33C')]},
 '1A': {s:[ch('A man hails you in the alley.', ['Go to meet him', '8C'], ['Ignore him', '38C'], ['Attack him', '14A'])]},
 '1B': {s:[ch('An ancient, dark building with its door open.', ['Go round to the back (rogues)', '11B', 'rogue'], ['Call it a night', '39A'], ['Go in the front door', '51B', '!rogue'])]},
 '1C': {s:[perk('vampcurse', 'A vampire\'s bite', 'Cured only by Born Again from a 17th-level wizard, or by killing every vampire you meet from now on; let one escape and you become one.'), to('33C')]},
 '1D': {s:[ch('Biorom: you are his slaves.', ['Fight him', '21C'], ['Say nothing and stay where you are', '46D'], ['Run for the gate', '39F'])]},
 '1E': {s:[ch('You have slain the orc leader under a thousand orcs\' eyes.', ['I am an orc: take command', '54C', 'orc'], ['Fight your way out', '51D', '!orc'], ['Kill yourself before they torture you', '40D', '!orc'])]},
 '2A': {s:[item('Wombat Venom', 0, {k:'wombat', note:'Coat your weapon in a fight: 5 hits on a man-sized foe freeze it for that round and one more round for every 2 hits over 5.'}), to('33C')]},
 '2B': {s:[roll('2d6', 'Biorom\'s operation: two dice for what he changes', {
    2:[perk('tail', 'A prehensile tail', 'It holds a weapon of up to 2 dice, or strikes or strangles for 3 dice.'), {t:'bodyDice', n:3}],
    3:[perk('bathear', 'A bat\'s hearing', 'Hear a monster breathe through a foot of oak; talk with bats.')],
    4:[perk('dognose', 'A dog\'s nose', 'Smell any monster and tell its kind from 100 yards.')],
    5:[perk('gills', 'Gills', 'Breathe underwater, but bathe every 6 turns or you have 12 turns to live, at half strength.')],
    6:[perk('spider', 'A giant spider\'s body', 'Each leg is a die in combat; the web works like a bola.'), stat('CHR','set',1), {t:'wpn', w:{n:'Spider legs', d:8, a:0, k:'natural'}, keep:true}],
    7:[perk('lobster', 'A lobster claw for a right hand', 'It holds no weapon, but is worth 3 dice in combat.'), stat('CHR','set',3), {t:'bodyDice', n:3}],
    8:[perk('ape', 'Half an ape\'s brain', 'At the start of every fight the app rolls two dice: 2, 3, 11 or 12 and you go berserk until subdued.')],
    9:[perk('tentacles', 'Two 10-foot tentacles', 'Worth 2 dice in combat, or each holds a 2-die weapon; climb smooth, sheer walls.'), {t:'bodyDice', n:2}],
    10:[perk('tigereyes', 'A tiger\'s eyes', 'See clearly in the dark for 50 feet without a light.')],
    11:[perk('talons', 'A giant bird\'s talons for hands', 'They hold a weapon of up to 3 dice, and are worth 8 dice themselves.'), stat('CHR','set',3), {t:'bodyDice', n:8}],
    12:[perk('wings', 'Wings', 'A 14-foot span that lifts you and your own weight in gear.')]}),
   note('The change is permanent unless someone casts Curses Foiled (level 9) on you.'), ap(1000), to('33C')]},
 '4A': {s:[ch('Madame Chayalla gives you a chance: two doors behind her.', ['The left door', '49D'], ['The right door', '13D'], ['Make love to her', '50E'])]},
 '4B': {s:[ap(50), ch('Ralf falls dead.', ['Into the cave', '42A'], ['Keep out of the cave', '25B'])]},
 '4C': {s:[note('The Anti-Slavery League puts a noose around your neck.'), {t:'srLv', lvl:4, attr:'LK', fail:[note('They hang you.'), ...crn], tbl:[
    [0, [ch('You are shipped to Khazan for the Naked Doom dungeon.', ['I have Naked Doom: go to its Prologue', [end('away')]], ['I do not have it', [note('They string you up themselves.'), ...dead]])]],
    [2, [note('Made at 6th level: they haul you up anyway.'), to('52B')]]]}]},
 '4D': {s:[ch('One of Scycor the Healer\'s aides sees you.', ['I lost a hand on this trip', '43A', 'onehand'], ['Other problems or injuries: the Clinic', '16C'], ['I need no healer', '47E'])]},
 '4E': {s:[iff('CON<1', [stat('CON','set',1,{perm:false})], []), ch('Cronus, the Steward of Time: defeat a Champion of Time and live.', ['The Past', '52C'], ['The Future', '36A'], ['The Present', '47A'], ['Attack Cronus', '33E'], ['Refuse his boon and die', '24C'])]},
 '4F': {s:[ch('The rope ends 20 feet above the ground.', ['Cast Bigger is Better on the rope (11th-level magic)', '37D', ['wizard','lvl>=11']], ['Drop the last 20 feet', [{t:'srMiss', lvl:own, attr:'LK', or:'4E'}, ap(500), to('33C')]])]},
 '5A': {s:[note('He dodges, laughing, and casts a Dum-Dum spell on you.'), npc('Marek the Master Rogue', 11, 6, 33, {note:'A bec-de-corbin (6 dice), combat adds 33.', win:[to('22C')]})]},
 '5B': {s:[bet([{t:'custom', fn:'cotWrestle', name:'d\'Icsta', him:20, adds:31, win:[{t:'goldFlag', k:'bet', mul:1}, to('26B')], lose:[{t:'goldFlag', k:'bet', mul:-1}, to('32A')]}])]},
 '5C': {s:[note('They break your bow, then your hands: you can never hold a bow again.'), {t:'loseBow'}, perk('nobow', 'Broken hands', 'You can never hold a bow again.'),
   roll('1d6', 'One die: hits to both your CON and DEX', {1:[hits(1), stat('DEX','sub',1)], 2:[hits(2), stat('DEX','sub',2)], 3:[hits(3), stat('DEX','sub',3)], 4:[hits(4), stat('DEX','sub',4)], 5:[hits(5), stat('DEX','sub',5)], 6:[hits(6), stat('DEX','sub',6)]}), to('35C')]},
 '5D': {s:[note('You are Biorom\'s aide. The book gives no roll for an operation, so the app uses its default: a saving roll on Luck at your own level.'), flag('ops', 0), to('5Dop')]},
 '5Dop': {pass:true, s:[ch('Biorom has another patient.', ['Operate', [sr(own, 'LK', [{t:'addFlag', k:'ops', v:1}, ch('A success: add 1 to IQ or DEX.', ['IQ', [stat('IQ','add',1)]], ['DEX', [stat('DEX','add',1)]]), to('5Dop')],
     [note('The operation fails.'), ch('What now?', ['Have an operation yourself', '16B'], ['Run for the gate', '39F'], ['Back out of the deal', '21C'])])]],
   ['Leave for the city square (after five successes)', '33C', 'flag:ops>=5'], ['Back out of the deal with Biorom', '21C'])]},
 '5E': {s:[{t:'wpn', w:{n:'Vampire sword', d:3, a:4, vamp:true, magic:true}, keep:true, note:'The book gives no dice; the app uses a broadsword\'s 3 dice + 4. After you first draw blood it drains 1 CON a round (5 from a monster rating); if you are wounded it drains you too while you fight, until you are cured.'},
   fight({name:'Five guards', foes:[{mr:40, n:2, w:1}, {mr:40, n:1, w:2}, {mr:40, n:2, w:3}], note:'Two in the room, one in the hall, two at the gate.', win:[to('33C')]})]},
 '6A': {s:[{t:'custom', fn:'cotPoker', then:[to('9A')]}]},
 '6B': {s:[perk('bowpb', 'Bow lessons', 'You always hit at point-blank range, and need at worst 1 to 4 on a die at near range.'), to('35C')]},
 '6C': {s:[ch('You run into Ralf the ogre.', ['Fight him with magic', '39B', 'wizard'], ['Fight him with weapons', '35D'])]},
 '6D': {s:[ch('Two orcs at the bar insult you.', ['Fight them', '50A'], ['Hit them with Oh Go Away', [{t:'cast', q:'Cast Oh Go Away.', only:['OGA'], map:{OGA:[to('17C')]}, else:[to('6D')]}], 'wizard'], ['Ignore them and finish your drink', '15E'])]},
 '6E': {s:[ap(68), note('Three gems from his belt buckle.'), tgems(3), note('You may keep any weapon you picked up in this fight.'), to('48B')]},
 '7A': {s:[{t:'cast', q:'The spell you wrote down:', map:{OMNI:[to('21B')]}, opts:[otherSp('ESP', [to('21B')]), otherSp('Another spell', [note('It does not take effect.'), to('40C')])], else:[to('40C')], noneLabel:'Never mind'}]},
 '7B': {s:[note('The gods are appalled by your cowardice.'), trip('CHR','half',0,'gods'), note('Refuse another fight or challenge and the cut is for good.'), flag('cowardCHR', true), to('15D')]},
 '7C': {s:[note('The Sheik\'s guards cut you down.'), ...dead]},
 '7D': {s:[note('He copies your most valuable piece of treasure, without its magic.'), {t:'copyTop'}, ch('Where now?', ['On to the Master Rogue\'s house', '11C'], ['Back to the city square', '33C'])]},
 '7E': {s:[note('The gem is no use to anyone but a warrior. Its demon kills your killer.'), ...dead]},
 '8A': {s:[note('You grab a blanket and run for the gate.'), srD(2, 'DEX', [ap(100), to('33C')], 'You slip and freeze in the cold zone.')]},
 '8B': {s:[flag('slaves', 0), to('8Bw')]},
 '8Bw': {pass:true, s:[ch(`You wait at 16F for anyone who comes along.`, ['Fight the next one to come along', [{t:'wp', q:'Someone comes along the road.', mode:'fight', ko:3, note:'Beat him down to CON 3 to take him as a slave.', win:[{t:'addFlag', k:'slaves', v:1}, note('He is your slave: you take his weapons and treasure.'), to('8Bs')]}]],
   ['Take your five slaves on a caravan', '10C', 'flag:slaves>=5'], ['Tire of the game: back to the city square', '33C'])]},
 '8Bs': {pass:true, s:[ch('A new slave.', ['Sell him now (250 AP)', [{t:'addFlag', k:'slaves', v:-1}, ap(250), to('8Bw')]], ['Keep him for a caravan (up to five)', '8Bw'])]},
 '8C': {s:[note('Barth Bladehand stabs you in the stomach as you shake hands.'), hits('3d6'), to('14Ab')]},
 '8D': {s:[note('The Stalker lets you pick the weapons: you both fight with the same kind.'), {t:'num', q:'How many dice is the weapon you choose?', k:'sw', min:1, max:20, btn:'Choose', say:'Dice', then:[{t:'num', q:'And its adds (0 if none)?', k:'sa', min:0, max:99, btn:'OK', say:'Adds', then:[to('48Aw')]}]}]},
 '9A': {s:[iff('flag:gamb<0', '32A', [iff('flag:gamb>0', [note('Rough hands grab you as you leave, and they take your winnings.'), {t:'mug'}, flag('gamb', 0), ch('You wake up remembering the name Marek.', ['Get directions to his place', '21D'], ['Play it safe: back to the tavern', '41B'])], '32A')])]},
 '9B': {s:[fight({name:'Two acolytes', mr:20, n:2, magic:true, note:'If magic cannot kill them, finish them with a weapon.', win:[ch('A door behind them; more people are coming.', ['Through the door', '42B'], ['Grab the 250 gp pouch and run back down the corridor', [gold(250), to('33C')]])]})]},
 '9C': {s:[note('You cast a Hidey Soul into a bird and leave this adventure. Your experience, IQ and magic go with you into any body you find.'), end('away')]},
 '9D': {s:[note('You fall into the Cial River and a slave galley picks you up.'), iff('gold>=100', [note('You buy your freedom for 100 gp.'), {t:'lose', n:100}, to('33C')], [note('You will learn to enjoy rowing.'), end('slave')])]},
 '9E': {s:[note('Scycor grafts on a gremlin\'s fist: three sheathed talons, worth 3 dice in a bare-handed fight.'), perk('gremlin', 'A gremlin\'s fist', 'Worth 3 dice in a bare-handed fight.'), flag('onehand', false), {t:'unOneHand'}, to('36D')]},
 '10A': {s:[note('Two scorpions on the table where the loser\'s wrist will land: a sting costs 3 CON and halves your ST in this adventure unless Scycor cures you.'),
   {t:'custom', fn:'cotWrestle', name:'d\'Icsta', him:20, adds:31, win:[flag('dStung', true), to('26B')], lose:[note('Your wrist comes down on the scorpions.'), hits(3), trip('ST','half',0,'sting'), to('32A')]}]},
 '10B': {s:[sr(1, 'CHR', '15C', '32B')]},
 '10C': {s:[ch('Three men ask whether you are a slaver.', ['Yes', '4C'], ['No', '37A'])]},
 '10D': {s:[note('The orc at the window lops off your head.'), ...dead]},
 '11A': {s:[fight({name:'Two acolytes', mr:20, n:2, win:[note('A 100 gp gem from the fat one.'), item('Gem', 100), to('47G')]})]},
 '11B': {s:[ch('Marek the Master Rogue laughs at you at the back door.', ['Attack him', '5A'], ['Speak to him', '32C'])]},
 '11C': {s:[ch('Three men by the road are trying to hide.', ['Attack them', '16F'], ['Talk to them', '19A'], ['Ignore them', '15B'])]},
 '11D': {s:[note('The gods are dismayed that you will not help.'), trip('DEX','half',0,'gods'), note('Refuse another fight and the cut is for good.'), to('36E')]},
 '11E': {s:[note('The Netmaster: ST 25, IQ 20, LK 25, CON 20, DEX 40. Five dice and 63 adds. No poison.'),
   iff('DEX<30', [ch('Your DEX is under 30.', ['Cut the net cords (you need a bladed weapon)', '14C', 'bladed'], ['Fight him', '11Ef'])], '11Ef')]},
 '11Ef': {pass:true, s:[iff('DEX<=12', [fight({name:'The Netmaster', foes:[{con:20, dice:5, adds:63}], noPoison:true, foeTot2:true, note:'Your DEX is 12 or less: he gets double hits on you.', win:[to('15A')]})],
     [iff('DEX<30', [fight({name:'The Netmaster', foes:[{con:20, dice:5, adds:63}], noPoison:true, half:true, note:'Your DEX is 13 to 29: your hits on him are halved.', win:[to('15A')]})],
       [fight({name:'The Netmaster', foes:[{con:20, dice:5, adds:63}], noPoison:true, note:'Your DEX is 30 or more: even terms.', win:[to('15A')]})])])]},
 '11F': {s:[note('Ralf\'s twin brother Flar smells the blood and comes berserk.'), npc('Flar the ogre', 26, 10, 14, {foeBerserk:true, note:'Berserk: his matching dice add and roll again.', win:[ch('Flar is dead.', ['Into the cave', '42A'], ['Back towards town', '25B'])]})]},
 '13A': {s:[note('You and Ran finish Rinth.'), iff('magicUser', [note('Ran invites you into his spaceship. You are a magic-user.'), to('54D')], [to('13Ab')])]},
 '13Ab': {pass:true, s:[ch('Ran invites you into his spaceship.', ['Beg off', '34C'], ['Go with him', '55E'])]},
 '13B': {s:[ch('She forbids you to look at her; a lamp stands by the bed.', ['Light the lamp', '35E'], ['Leave her', '16D'])]},
 '13C': {s:[stalker({foeFree1:true, note:'He strikes before you clear leather: his first roll lands before you can fight.', win:[to('55F')]})]},
 '13D': {s:[ch('A tiger rated at 100 guards a sunlit door.', ['Use magic: write down a spell', '39E', 'wizard'], ['Fight it', '13Df'])]},
 '13Df': {pass:true, s:[fight({name:'Tiger', mr:100, win:[iff('tiger', [iff('rul:m13D:b', [note('You follow the printed 43D.'), to('43D')], [note('The book prints 43D here, which is the Steward of Time; you go to 45D, the man-tiger paragraph (see the rulings to change this).'), to('45D')])], '35C')]})]},
 '14A': {s:[note('Barth Bladehand. Each blade-hand is worth 3 dice; one is out of action once his CON reaches 15.'), to('14Ab')]},
 '14Ab': {pass:true, s:[ch('Barth Bladehand: ST 18, CON 25, DEX 25, combat adds 19.', ['Fight him with magic', '43E', 'wizard'], ['Close and fight', [npc('Barth Bladehand', 25, 6, 19, {drop:{at:15, dice:3}, win:[to('51A')]})]])]},
 '14B': {s:[gadget('The Sacred Scarab amulet', 'scarab', 'Marks you a friend of the Blue Beetle God; once a day you may ask him one question.'), to('33C')]},
 '14D': {s:[note('The torch makes you a target for the Sheik\'s archers; an arrow grazes your shoulder.'), ch('You toss the torch aside and run.', ['Towards the archers', '50C'], ['Back into the wilderness', '47B'])]},
 '14C': {s:[note('You try to cut the cords: a saving roll at your own level on ST.'), sr(own, 'ST', [note('The cord parts. Each round now he makes a level 3 Luck roll, and you a Luck roll at your own level; whoever misses falls onto the spikes.'),
     fight({name:'The Netmaster', foes:[{con:20, dice:5, adds:63}], noPoison:true, foeSR:{lvl:3, val:25, label:'The Netmaster\'s Luck roll (level 3)', say:'He falls through the net onto the spikes!'}, youSR:{lvl:own, attr:'LK', fail:[note('You fall through the net onto the poisoned spikes.'), ...crn]}, win:[to('17B')]})], [note('The cord holds.'), to('11Ef')])]},
 '15A': {s:[note('The 1000 gp gem is yours.'), item('Netmaster\'s gem', 1000), ch('The barker asks if you would like to be the new Netmaster: 250 gp for each challenger you beat.', ['Take the job', '15Aj'], ['Leave', '36B'])]},
 '15Aj': {pass:true, s:[ch('A challenger steps onto the net.', ['Fight him as the Netmaster (5 dice + 63)', [{t:'wp', q:'Who comes to challenge the Netmaster?', mode:'fight', note:'You fight with the Netmaster\'s flail, sax and attributes: 5 dice + 63.', win:[gold(250), to('15Aj')]}]], ['Quit the job', '36B'])], asNet:true},
 '15B': {s:[note('The slavers take your weapons and treasure and chain you.'), {t:'loseLoot', weapons:true}, sr(own, 'CHR', '43B', '27C')]},
 '15C': {s:[note('She is keeping you in the cells for later.'), to('53A')]},
 '15D': {s:[ch('A dying man at the cave mouth: "Beware the Stalker!"', ['Enter the cave', '49A'], ['Leave it', '7B'])]},
 '15E': {s:[note('The orcs drugged your drink.'), stat('CON','half',0,{perm:false}), fight({name:'Two orcs', mr:80, note:'Combined rating 80.', win:[to('2A')]})]},
 '15F': {s:[beetle([to('14B')])]},
 '16A': {s:[ch('The Archer\'s Guild.', ['Go in', '34B'], ['Leave', '56D'], ['Sneak round the back and break in', '51C'])]},
 '16B': {s:[note('Biorom operates on you.'), {t:'dbl', label:'Two dice: doubles and the operation works', yes:[to('2B')], no:[note('You die on the operating table.'), ...dead]}]},
 '16C': {s:[note('A mysterious fluid: CON to full and any poison countered.'), {t:'setCon', full:true}, ...scycorCure, iff('gold>=1000', [{t:'lose', n:1000}], [note('Scycor bills you the 1000 gp; send it when you have it.')]), to('47E')]},
 '16D': {s:[note('You end up in the Sheik\'s brother\'s bedroom.'), to('37C')]},
 '16E': {s:[gadget('Sonic sword (3 dice + 5)', 'sonic', 'No ST needed. After two combat rounds it destroys your foe\'s armor. Sells for 100 gp.'), {t:'wpn', w:{n:'Sonic sword', d:3, a:5, sonic:true}, keep:true}, ch('Where now?', ['On to the Master Rogue\'s house', '1B'], ['Back to the city square', '33C'])]},
 '16F': {s:[fight({name:'Three slavers', mr:40, n:3, koAt:3, lose:[note('They knock you down to CON 3 and take you as a slave, with all your weapons and treasure.'), {t:'loseLoot', weapons:true}, sr(own, 'CHR', '43B', '27C')],
   note:'If the fight goes against you, they take you alive at CON 3.', win:[setRollGold(), ch('Where now?', ['Towards the Master Rogue\'s house', '1B'], ['Back to the city square', '33C'])]})]},
 '17A': {s:[note('A gem above the far door fires lightning: it sights in 10 − (ST + DEX)/10 times, one die of hits each.'), {t:'lightning'}, ch('You reach the door.', ['Go through', '19B'], ['Try to pry the gem out', '20B'])]},
 '17B': {s:[note('The fans say you fought unfairly.'), srD(3, 'LK', '36B', 'You get flustered and fall through the net.')]},
 '17C': {s:[{t:'if', test:'sum:IQ+LK+CHR>80', pass:[note('Your spell works: they sail out through the doors.'), ch('Where now?', ['Back to the tavern', '32A'], ['Back to the bar for another drink', '42E'])],
   fail:[note('Your IQ, LK and CHR are not more than 80 together: the spell fails.'), orcs(2, {win:[to('33B')]})]}]},
 '18A': {s:[note('You kill him, but your arm and shoulder are shattered: your weight possible is halved.'), ch('Can you still pull yourself up with what you carry?', ['Yes: I carry no more than half my weight possible', '19B'], ['No', [note('Your good hand fails and you fall onto the spikes.'), ...dead]])]},
 '18B': {s:[{t:'custom', fn:'cotSlot', then:[to('9A')]}]},
 '18C': {s:[ch('He will match any bet, or make it more interesting.', ['Place a bet', '5B'], ['Something more interesting', '10A'])]},
 '18D': {s:[note('You are unarmed.'), fight({name:'Jackal-headed guard', mr:80, magicImmune:true, forceWpn:{n:'Bare hands', d:1, a:0}, note:'Immune to all magic; you have no weapon.', win:[to('33C')]})]},
 '18E': {s:[note('The gem is no use to anyone but a magician. Its demon kills your killer.'), ...dead]},
 '18F': {s:[stat('LK','add',3), note('Your light blinds two orcs; you kill one outright.'), orcs(1, {escape:{label:'Jump into the hole in the floor', to:'9D', after:0}, win:[to('25C')]})]},
 '19A': {s:[ch('They are slavers, and ask if you would care to become one.', ['Yes', '8B'], ['No', '55D'])]},
 '19B': {s:[note('Marek casts a Poor Baby: half the hits you have taken in Gull come back, and broken bones mend. He returns your winnings.'), {t:'setCon', half:true}, flag('vampSick', false), {t:'unmug'}, note('No rogue will bother you again in Gull.'), to('33C')]},
 '19C': {s:[ch('Halfway up the wall; two orcs come looking below.', ['Jump them', '22A'], ['Stay where you are', '47C'], ['Keep climbing to the window', '10D'])]},
 '19D': {s:[gadget('D\'Icsta\'s charm', 'dcharm', 'Dispels any first-level magic cast on you and shows who cast it.'), gadget('Warning ruby (1000 gp)', 'orcruby', 'Grows warm when orcs are near.', 1000), to('9A')]},
 '20A': {s:[iff('gold>=100', [note('100 gp gets you into the game.'), {t:'lose', n:100}, {t:'addFlag', k:'gamb', v:-100}, to('6A')], [note('They toss you back into the main room.'), to('32A')])]},
 '20B': {s:[note('The gem electrocutes you.'), ...dead]},
 '21A': {s:[gadget('Wristlets', 'wristlets', 'Grappling hooks with 50 feet of cord; tap them together to step into the fourth dimension, where you cannot fight or be reached.'), ch('Where now?', ['On to the Master Rogue\'s house', '11C'], ['To the city square', '33C'])]},
 '21B': {s:[note('The cats are men Madame Chayalla changed. Choose the right door.'), to('4A')]},
 '21C': {s:[iff('all:wizard|lvl>=18', [note('You are an 18th-level wizard yourself.'), to('9C')], [note('Biorom, a 17th-level wizard, burns you to ash.'), ...dead])]},
 '21D': {s:[note('They point you towards the Master Rogue\'s home.'), to('45C')]},
 '22A': {s:[orcs(2, {free1:true, note:'Your attack from above lands before they can roll.', win:[note('More orcs pour out after you.'), srD(own, 'LK', '47G', 'They drag you back for the Orc High Torture.')]})]},
 '22B': {s:[note('She detects your charm. You are drawn and quartered.'), ...dead]},
 '22C': {s:[iff('diamondHand', [note('They cut off your living diamond hand, and that kills you.'), ...dead], []), note('A dozen rogues slice up your face and take all your treasure.'), stat('CHR','half',0), {t:'loseLoot'}, hits('1d6'), to('33C')]},
 '22D': {s:[achmed([ap(70), note('The ring you fought for.'), {t:'treasure', n:1}, to('48B')])]},
 '22E': {s:[{t:'custom', fn:'cotSlot', then:[to('9A')]}]},
 '24A': {s:[note('The Room of No Gravity: only a dagger will do.'), fight({name:'The weightless warrior', foes:[{con:25, dice:2, adds:20}], daggerOnly:true, forceIfNone:{n:'Misericorde', d:2, a:0}, youSR:{lvl:own, attr:'LK', halve:true, say:'You cannot get the hang of no gravity: your attack is halved this round.'}, note:'A sax (2 dice + 5), combat adds 15. Each round a Luck roll at your own level, or your attack is halved.', win:[to('19B')]})]},
 '24B': {s:[sr(2, 'DEX', '50D', '47D')]},
 '24C': {s:[note('Cronus puts you back where you died.'), ...dead]},
 '24D': {s:[npc('Ran', 5, 3, 42, {sonicFoe:true, note:'A sonic sword (3 dice + 5), combat adds 37. It shatters your armor after two rounds.', win:[to('26D')]})]},
 '25A': {s:[iff('warrior', '18A', '45F')]},
 '25B': {s:[wp, go(['South: the wilderness path', '27E'], ['East: Ranger Road to the direction sign', '47G'])]},
 '25C': {s:[note('The gods rescue you: your lowest attribute doubles.'), {t:'lowest', op:'double', v:0}, ap(500), gold(1000), ch('Where to?', ['The city square', '33C'], ['The Master Rogue\'s house', '1B'])]},
 '25D': {s:[ch('Biorom offers to make you his aide.', ['Accept', '5D'], ['Refuse', '16B'])]},
 '26A': {s:[note('Hand-crafted bows: 5 gp over the list price, and you hit at point-blank range on 1 to 5 on one die.'), {t:'num', q:'The price of the bow on your weapons list (0 to buy none)?', k:'bp', min:0, max:10000, btn:'OK', say:'Price', then:[iff('flag:bp>0', [{t:'num', q:'How many dice does that bow get?', k:'bd', min:1, max:12, btn:'Buy it', say:'Dice', then:[{t:'buyBow'}]}], [])]}, to('35C')]},
 '26B': {s:[roll('2d6', 'Two dice: does d\'Icsta accuse you of cheating? (2 to 4, or 10 to 12)', {2:[to('26Bf')], 3:[to('26Bf')], 4:[to('26Bf')], 10:[to('26Bf')], 11:[to('26Bf')], 12:[to('26Bf')]}, {else:[to('32A')]})]},
 '26Bf': {pass:true, s:[note('He throws the table aside and draws his flamberge.'), npc('d\'Icsta', 40, 6, 32, {ar:6, note:'A flamberge (6 dice + 1), leather armor (6), combat adds 31. If he was stung, he isn\'t hurt by it.', win:[to('19D')]})]},
 '26C': {s:[item('Orc ring', 150), item('Golden buckle', 200), to('47G')]},
 '26D': {s:[note('Rinth will reward you: a saving roll on IQ at your own level.'), {t:'srLv', lvl:own, attr:'IQ', fail:[to('7D')], tbl:[[0,[to('16E')]], [1,[to('21A')]], [2,[to('46B')]]]}]},
 '27A': {s:[note('The gods blast the ship, and you with it. Never use this name again.'), ...dead]},
 '27B': {s:[ch('Nothing on the altar, but movement at both doors behind it.', ['The left door', '24B'], ['The right door', '44A'])]},
 '27C': {s:[ch('The slavers sell you at the Magetower gate.', ['Go in', '1D'], ['Run', '18D'])]},
 '27D': {s:[note('The sliver becomes a black javelin and kills her.'), gadget('Ring of easy casting', 'easyring', 'Spells cost you 2 less.'), gold(1000), ch('Where now?', ['The city square', '33C'], ['On to the Master Rogue\'s house', '1B'])]},
 '27E': {s:[ch('A man bumps you in the Sheik\'s tent, hand in your money belt.', ['Attack him', '49C'], ['Accuse him of theft', '48C'], ['Let it go', '42C'])]},
 '32A': {s:[ch('The Black Dragon Tavern.', ['The one-armed bandit', '22E'], ['Arm-wrestle the man on your left', '18C'], ['Poker in the back room', '20A'], ['Have a drink', '6D'], ['Back to the city square', '33C'])]},
 '32B': {s:[note('She breaks your arms and legs and impales you.'), to('4E')]},
 '32C': {s:[note('A fellow rogue! A feast restores your Strength (but not what poison took), he returns your winnings and casts a Poor Baby: half your lost CON back.'), {t:'restoreST'}, {t:'unmug'}, {t:'setCon', half:true}, flag('vampSick', false), ap(2000),
   perk('poorbaby', 'Marek\'s Poor Baby', 'You can cast Poor Baby if you have the IQ and DEX for level 2 magic.'), {t:'learnPB'}, to('33C')]},
 '32D': {s:[sr(own, 'LK', '27B', '53B')]},
 '33A': {s:[ch('The Temple of the Blue Beetle.', ['Approach the altar', '32D'], ['Move towards the orcs', '41C'], ['Trail the ogre through the secret panel', '49F'])]},
 '33B': {s:[stat('CHR','add',3), stat('LK','add',4), gadget('Gold-finding diamond ring', 'goldring', 'Glows near more than 100 gp of gold.'), to('32A')]},
 '33C': {s:[flag('gamb', 0), go(['To the ship (leave Gull)', '38D'], ['East: the Dark Way', '40C'], ['South: the wilderness', '48B'], ['North: the Rogue Route to the Black Dragon Tavern', '32A'], ['West: the Ranger Road to the Temple', '33A'])]},
 '33D': {s:[ch('A slaver presses something into your hand.', ['Cast Omnipotent Eye on it', [{t:'cast', q:'Cast Omnipotent Eye.', only:['OMNI'], map:{OMNI:[to('48D')]}, else:[to('35B')]}], 'wizard'], ['Leave it alone', '35B'])]},
 '33E': {s:[note('Cronus ages you to dust.'), ...dead]},
 '33F': {s:[note('The Sheik orders you to fight his brother to the death for the ring.'), to('22D')]},
 '34A': {s:[srD(own, 'CHR', [note('They let you train them. Any ogre you meet will follow your orders.'), perk('ogrelord', 'Lord of the ogres', 'Any ogre you meet follows your orders.'), ap(5000), stat('CHR','sub',3), note('This character must leave Gull and never come back.'), end('out')], 'Three or four of the big ones rip you apart.')]},
 '34B': {s:[iff('bow', '6B', '26A')]},
 '34C': {s:[note('He blasts you with the sonic sword as you turn.'), hits('3d6+5', true), ch('His ship rises and explodes.', ['Back to the city square', '33C'], ['On to the Master Rogue\'s house', '11C'])]},
 '34D': {s:[item('Gold chain', 550), item('Emerald ring', 1000), item('A slave of the opposite sex', 500), to('48B')]},
 '35A': {s:[stat('IQ','add',3), note('You tell the ogres their king says to let you pass.'), srD(own, 'CON', [item('The royal baton', 500), jewels(7), ch('Where now?', ['The wilderness', '48B'], ['Back into town', '25B'])], 'The ogres spill your guts.')]},
 '35B': {s:[note('You toss it away.'), to('51E')]},
 '35C': {s:[wp, go(['East: the Dark Way', '16A'], ['West: the Dark Way to the city square', '33C'], ['North: a dark alley', '1A'], ['South: the Range Sea Road', '36B'])]},
 '35D': {s:[ralf({note:'An ogre pilum (10 dice), combat adds 14.', win:[to('11F')]})]},
 '35E': {s:[note('You made love to a gorgon: one look turns you to stone.'), end('stone')]},
 '36A': {s:[fight({name:'Champion of the Future', foes:[{con:25, dice:0, adds:0}], foeFixed:150, note:'A mental blast of 150 a round; your armor stops its usual amount. Your combat roll comes off his 150 first.', win:[to('37B')]})]},
 '36B': {s:[wp, go(['East: your ship', '38D'], ['North: the Range Sea Road', '35C'], ['West: Peril Street', '48B'], ['South: the Range Sea Road', '40B'])]},
 '36C': {s:[note('You join 300 warriors attacking the house. Two Luck rolls one level above your own against the orc archers.'), {t:'srN2', lvl:'own+1', attr:'LK', one:[hits(5, false, {sr:true, or:'4E'})], two:[hits(12, false, {sr:true, or:'4E'})]},
   orcs(3, {note:'Outnumbered three to one inside.', win:[{t:'dbl', label:'Two dice: anything but doubles and two more orcs come at you', yes:[to('49G')], no:[orcs(2, {win:[to('49G')]})]}]})]},
 '36D': {s:[ch('You wait in the wilderness until dark, near the Sheik\'s tent.', ['Light a torch', '14D', 'light'], ['Go on in the dark', '50B'])]},
 '36E': {s:[ch('Two men with sonic swords fight beside a ship; one calls for help in your head.', ['Help the man in black', '24D'], ['Help the man in white', '13A'], ['Leave', '11D'])]},
 '36F': {s:[note('You surprise him.'), stalker({free1:true, note:'Kill him in the ambush (he does not roll in it) and go to 54E; otherwise fight on.', win:[iff('flag:ambushKill', '54E', '6E')], ambushFlag:'ambushKill'})]},
 '37A': {s:[note('They buy your slaves at 300 gp each.'), {t:'slaveSale', per:300}, stat('CHR','sub',3), to('33C')]},
 '37B': {s:[ap(2000), ch('Cronus grants you your life and 2000 AP.', ['To the city square, back into this adventure', '33C'], ['Go on to another adventure altogether', [end('out')]], ['Attack Cronus', '55A'])]},
 '37C': {s:[ch('The Sheik\'s brother lunges for his scimitar; you pin his arm.', ['Cut off his hand', '40E'], ['Kill him', '7C'])]},
 '37D': {s:[gadget('Enchanted rope', 'rope', 'Grows to any length up to 60 feet and fastens into any crack. Cannot be destroyed.'), to('33C')]},
 '37E': {s:[note('The faithful break your fall; you dive into the hole in the altar.'), to('42B')]},
 '37F': {s:[ch('You look down on the Stalker in the lit cave.', ['Speak to him', '42D'], ['Attack him outright', '36F'])]},
 '38A': {s:[note('Carnivorous plants grow in the light.'), ...dead]},
 '38B': {s:[ch('A voice whispers from the brush: "Not that way."', ['Go to the voice', '36C'], ['Go to the door', '48E'])]},
 '38C': {s:[note('Barth Bladehand stabs you in the back and cuts your throat.'), ...dead]},
 '38D': {s:[note('Your ship. One last Wandering Person on the dock.'), {t:'wp', q:'One last Wandering Person on the dock.'}, ap(250), end('out')]},
 '39A': {s:[ch('The gods do not understand letting the robbers keep their loot.', ['Go in after all', '51B'], ['Be cursed instead, forever', [perk('cursed39', 'Cursed by the gods', 'Impotence, terminal acne, or both.'), to('33C')]])]},
 '39B': {s:[note('Ralf, a young ogre: your spell hits him before he gets his pilum into play.'), ralf({magic:true, freeCasts:1, note:'Kill him with magic alone and go to 4B. If you must use weapons, Flar comes next.', spellWin:'4B', win:[to('11F')]})]},
 '39C': {s:[note('The Beetle\'s blood changes you into the next Blue Beetle God.'), end('monster')]},
 '39D': {s:[note('Climbing the worn stonework: saving rolls on DEX at level 2, more of them the clumsier you are.'), iff('DEX>=45', [note('You scale the wall like a fly.'), to('1E')], [iff('DEX>=31', [climbN(1)], [iff('DEX>=29', [climbN(2)], [iff('DEX>=18', [iff('rul:dex39D:b', [climbN(3)], [climbN(2)])], [climbN(3)])])])])]},
 '39E': {s:[{t:'cast', q:'The spell you wrote down:', map:{BP:[to('35C')], TTYF:[to('35C')]}, opts:[otherSp('Little Feets', [to('35C')]), otherSp('Another spell', [note('It does not take effect.'), to('13Df')])], any:[note('That spell does not take effect.'), to('13Df')], else:[to('13Df')], noneLabel:'Never mind'}]},
 '39F': {s:[sr(own, 'IQ', '8A', '56C')]},
 '40A': {s:[ch('You are chief of the restless ogres of Phoron.', ['Do nothing and see', '44C'], ['Whip them into a fighting force', '34A'], ['Give up the throne', '35A'])]},
 '40B': {s:[ch('"A 1000 gp gem to anyone who can beat the Netmaster!"', ['Fight for the gem', '11E'], ['Not interested', '36B'])]},
 '40C': {s:[ch('An old woman among a crowd of cats.', ['Speak with her', '4A'], ['Make love to her', '50E'], ['Cast a spell (write it down)', '7A', 'wizard'], ['I am a man-tiger', '49B', 'tiger'])]},
 '40D': {s:[note('No god whisks you away.'), ...dead]},
 '40E': {s:[note('The Sheik sees you are honest.'), item('Chain of gold', 500), to('48B')]},
 '41A': {s:[ch('Two acolytes draw their weapons and attack in silence.', ['Fight with weapons', '11A'], ['Battle them with magic', '9B', 'wizard'])]},
 '41B': {s:[note('The gods curse you: you go berserk in your next fight.'), flag('berserkNext', true), note('Go after Marek now, or the berserkergang lasts forever.'), to('21D')]},
 '41C': {s:[ch('You trail the orcs to an old house in the woods.', ['Climb the stonework to a window', '39D'], ['The front door', '38B'], ['A basement window', '44B'])]},
 '42A': {s:[note('An ogre meeting: Ogara wins the Chief Challenge. Then hands seize you.'), sr(own, 'IQ', '54A', '45A')]},
 '42B': {s:[note('A giant Blue Beetle closes on you.'), fight({name:'The Blue Beetle God', mr:200, magicImmune:true, note:'Immune to magic, but not to enchanted weapons.', win:[to('39C')]})]},
 '42C': {s:[note('The Sheik\'s ring is found in your belt. They cut off your hand.'), stat('DEX','sub',3), flag('onehand', true), perk('onehand', 'One hand', 'One one-handed weapon at a time; no bows. Scycor the Healer may help.'), {t:'oneHand'}, to('47E')]},
 '42D': {s:[note('The Stalker wheels and tears out your throat.'), ...dead]},
 '42E': {s:[note('The orcs catch you outside the tavern.'), srD(3, 'LK', [hits(3), to('33C')], 'The orcs knife you.')]},
 '43A': {s:[ch('Scycor offers to replace the hand so you can avenge everyone.', ['Take a new hand', '9E'], ['Leave without one', [{t:'setCon', full:true}, to('47E')]])]},
 '43B': {s:[iff('magicUser', '33D', '51E')]},
 '43C': {s:[note('Achmed plants his sword in your chest.'), ...dead]},
 '43D': {s:[note('You are the new Steward of Time: the Helm of Time, the chain and medallion, and his weapon, the sare.'), perk('steward', 'Steward of Time', 'For 8 ST rust any metal weapon; for 40 ST kill any single foe; for 15 ST a combat turn faster than your foe. ST comes back at 1 a turn. Avoid paradoxes.'),
   gadget('The Helm of Time', 'helm', 'Taken from Cronus, with his chain and medallion of office: the mark of the Steward of Time.'), gadget('Chain and medallion of the Steward', 'medallion', 'The token of your office as Steward of Time.'), {t:'wpn', w:{n:'Sare', d:5, a:5, magic:true}, keep:true}, ap(9999), jewels(12), note('You must defend the title hereafter; leave a copy of this hero at 55A.'), end('out')]},
 '43E': {s:[{t:'cast', q:'Cast an attack spell at Barth (he is protected against Oh Go Away).', map:{TTYF:[{t:'spellKill', con:25, to:'51A', fail:'43Ex'}], BP:[{t:'spellKill', con:25, to:'51A', fail:'43Ex'}], FP:[{t:'spellKill', con:25, to:'51A', fail:'43Ex'}]}, any:[to('43Ex')], else:[to('43Ex')], noneLabel:'No attack spell'}]},
 '43Ex': {pass:true, s:[note('He gives your throat a new grin as you finish the spell.'), ...dead]},
 '44A': {s:[ch('A balcony behind the altar; the faithful are coming in.', ['Climb the carved column', '55B'], ['Wait and get out later', '54B'])]},
 '44B': {s:[note('A tight fit: plate armor and any shield bigger than a buckler stay outside.'), {t:'bigArmorOff'}, ch('The basement is very dark.', ['Make a light', '18F', 'light'], ['Go on without a light', '9D'])]},
 '44C': {s:[gadget('Amulet of the Red Ogre', 'redogre', 'Ogres let you and your party pass if they do not outnumber you.'), ch('You hand the crown to another ogre.', ['Head for the city', '47G'], ['Into the wilderness', '25B'])]},
 '45A': {s:[note('Struggling was a mistake.'), srD(own, 'IQ', '54A', 'Ogara gives you a crude lobotomy.')]},
 '45B': {s:[ch('Up three flights in the dark to a door; someone is coming.', ['Slip through the door', '42B'], ['Wait and see who comes', '41A'])]},
 '45C': {s:[ch('A strange glow in the glen to your left.', ['Investigate', '36E'], ['Keep going', '11C'])]},
 '45D': {s:[{t:'roll', d:'2d6', q:'Two dice: on 2 or 12 Madame Chayalla keeps you as her tiger', tbl:{2:[end('tiger')], 12:[end('tiger')]}, else:[note('You leave a new person.'), to('35C')]}]},
 '45E': {s:[note('The Sheik\'s archers make a pincushion of you.'), ...dead]},
 '45F': {s:[{t:'cast', q:'Any combat spell will beat the man on the ledge.', map:{TTYF:[to('45Fu')], BP:[to('45Fu')], FP:[to('45Fu')]}, opts:[otherSp('Another combat spell', [to('45Fu')])], else:[to('18A')], noneLabel:'I cannot cast one'}]},
 '45Fu': {pass:true, s:[ch('Can you hold on with what you carry, after the ST the spell cost you?', ['Yes', '19B'], ['No: I am overloaded', [note('Your grip slips.'), ...dead]])]},
 '46A': {s:[ch('She reaches for you in the dark and calls you to her bed.', ['Make love to her', '13B'], ['Go on your way', '16D'])]},
 '46B': {s:[gadget('War Gauntlet', 'gauntlet', 'Punch for half your ST in dice (up to 10); dart for 2 dice at 30 feet; flame for 3 dice straight off a foe. The punch works once every five turns; the dart and the flame once every ten combat turns.'), perk('gauntlet', 'The War Gauntlet', 'A punch of half your ST in dice (up to 10) once every five turns; a 2-die dart and a 3-die flame, each once every ten combat turns.'), ch('He blasts off.', ['On to the Master Rogue\'s house', '1B'], ['Back to the city square', '33C'])]},
 '46C': {s:[note('Fifty orcs getting ready to raze the city.'), srD('own+3', 'LK', [note('You see them first and withdraw.'), to('33C')], 'You become monster fodder.')]},
 '46D': {s:[sr(2, 'IQ', '25D', '16B')]},
 '47A': {s:[fight({name:'Two copies of yourself', copyYou:2, note:'They arm and cast as you do; an uncommonly enchanted weapon becomes plain in their hands.', win:[to('37B')]})]},
 '47B': {s:[note('A lion snaps your neck.'), ...dead]},
 '47C': {s:[note('The orcs never look up. You climb on.'), to('1E')]},
 '47D': {s:[note('A blade from the ceiling splits you.'), ...dead]},
 '47E': {s:[wp, go(['East: Peril Street', '36B'], ['West: Peril Street', '27E'], ['North: the Wilderness Road', '33C'], ['South: the Wilderness Road', '15D'])]},
 '47F': {s:[achmed([to('34D')])]},
 '47G': {s:[go(['East: the Ranger Road', '33C'], ['West: the Ranger Road', '25B'])]},
 '48A': {s:[note('The Stalker: ST 30, IQ 30, LK 24, CON 20, DEX 30. Claws and teeth for 6 dice, combat adds 48.'), stalker({win:[to('6E')]})]},
 '48Aw': {pass:true, s:[note('The Stalker uses the same weapon you chose.'), {t:'stalkerWpn'}, fight({name:'The Stalker', foes:[{con:20, diceFlag:'sw', adds:48, addsFlag:'sa'}], win:[to('6E')]})]},
 '48B': {s:[wp, go(['East: Peril Street', '36B'], ['West: Peril Street', '27E'], ['North: the Wilderness Road', '33C'], ['South: the Wilderness Road', '15D'], ['Southeast: a path into the brush', '4D'])]},
 '48C': {s:[note('No one accuses the Sheik\'s brother.'), to('42C')]},
 '48D': {s:[gadget('Runed sliver of wood', 'sliver', 'Fatal to a vampire.'), note('Your new master must be a vampire.'), to('49H')]},
 '48E': {s:[note('A tulwar in the chest.'), ...dead]},
 '48F': {s:[note('He is unharmed by magic and stuffs you into his overspace drive.'), to('4E')]},
 '48G': {s:[iff('magicUser', '7E', '18E')]},
 '49A': {s:[{t:'srLv', lvl:own, attr:'LK', fail:[to('13C')], tbl:[[0,[to('48A')]], [1,[to('8D')]], [2,[to('37F')]]]}]},
 '49B': {s:[ch('Madame Chayalla knows of a tiger you can fight.', ['Win back your human form', '13D'], ['Stay as you are and leave', [end('out')]])]},
 '49C': {s:[ch('You knock him sprawling; he rises, sword in hand.', ['Explain your attack', '33F'], ['Sheathe your weapon', '43C'])]},
 '49D': {s:[note('Madame Chayalla\'s treasure: take one piece.'), jewels(1), iff('jewel:necklace', '52A', '35C')]},
 '49E': {s:[orcs(2, {win:[note('Each carried one die × 50 gp.'), {t:'money', d:'1d6', mult:50, unit:'gp', label:'The first orc\'s purse'}, {t:'money', d:'1d6', mult:50, unit:'gp', label:'The second orc\'s purse'}, to('33C')]})]},
 '49F': {s:[ch('You follow the ogre to a cave full of sound.', ['Follow him in', '42A'], ['Turn and run', '6C'])]},
 '49G': {s:[note('Adventure points for every orc you slew, 250 for bravery, and 500 gp from Ardop the banker.'), ap(250), gold(500), to('33C')]},
 '49H': {s:[ch('The vampire queen picks one slave.', ['Break the line and attack her with the sliver', '27D'], ['Wait for a better chance', '22B'])]},
 '50A': {s:[ch('They run when you draw.', ['Chase them and fight', '49E'], ['Follow them', '56A'])]},
 '50B': {s:[ch('A giggle; the light goes out.', ['Cut through the tent wall', '46A'], ['Go through the tent flap', '37C'])]},
 '50C': {s:[ch('Torches; the Sheik\'s brother comes with his scimitar.', ['Attack him at once', '47F'], ['Explain to the Sheik', '45E'])]},
 '50D': {s:[note('You are too quick for the trap: the Temple treasure room.'), ch('Take your fill:', ['Gold up to your weight possible', [{t:'num', q:'How many gold pieces can you still carry?', k:'wg', min:0, max:100000, btn:'Take them', say:'You take', money:true}]], ['One jeweled piece', [jewels(1)]]), to('33C')]},
 '50E': {s:[note('The best offer she has had all day.'), stat('CHR','add',3), to('35C')]},
 '51A': {s:[note('The lawman thanks you for ridding the city of Barth.'), gold(100), to('35C')]},
 '51B': {s:[ch('"Choose one of the three doors."', ['The first door', '56B'], ['The second door', '17A'], ['The third door', '24A'])]},
 '51C': {s:[iff('bow', [note('You carry a bow, so they do not shoot.'), to('5C')], [fight({name:'Four master archers', foes:[{con:5, dice:2, adds:5, n:4}], archers:true, note:'One at a time; 5 hits kill an archer. Each archer still shooting takes 1 straight off your CON each round; every fifth round a fresh archer replaces a dead one.', win:[to('55C')]})])]},
 '51D': {s:[fight({name:'Ten orcs in three waves', foes:[{mr:40, n:3, w:1}, {mr:40, n:3, w:2}, {mr:40, n:4, w:3}], win:[to('49G')]})]},
 '51E': {s:[iff('female', [note('You are led away with the other female slaves.'), to('53A')], [ch('She singles you out: "Come, let us make love."', ['Yes', '1C'], ['No', '10B'])])]},
 '52A': {s:[note('An enchanted necklace: she turns you into a cat, and it is your collar.'), end('caged')]},
 '52B': {s:[note('The rope snaps; by old custom you go free, but they break your knees.'), stat('ST','half',0), stat('LK','half',0), stat('DEX','half',0), stat('IQ','add',2), ch('Where now?', ['On to the Master Rogue\'s house', '1B'], ['Crawl back to town', '33C'], ['Commit suicide', dead])]},
 '52C': {s:[fight({name:'Tyrannosaurus Rex', mr:300, magic:true, poisonHalf:true, note:'Magic works on it; poison does only half.', win:[to('37B')]})]},
 '52D': {s:[gadget('Palantir', 'palantir', 'Every five turns, two dice: doubles and the GM must truly answer one yes-or-no question.'), to('48B')]},
 '53A': {s:[ch('The door is giving way. Take one thing from the table.', ['The gem', '48G'], ['The rope', '4F'], ['The sword', '5E'])]},
 '53B': {s:[ch('A trap door drops you 200 feet into the dark.', ['Strike a light and explore', '38A', 'light'], ['Explore in the dark', '45B'])]},
 '54A': {s:[note('You challenge Ogara for chief: bare hands, his 3 dice against your 2.'), fight({name:'Ogara', foes:[{con:20, dice:3, adds:45}], forceWpn:{n:'Bare hands', d:2, a:0}, note:'ST 60, combat adds 45.', win:[to('40A')]})]},
 '54B': {s:[ch('A huge Blue Beetle closes on a figure strapped to the altar.', ['Watch, then leave', '47G'], ['Attack the Beetle', '15F'])]},
 '54C': {s:[note('You command a thousand orcs (MR 40 each) for a game of Monsters! Monsters!'), perk('orcarmy', 'Commander of a thousand orcs', 'For a Monsters! Monsters! game.'), to('38D')]},
 '54D': {s:[ch('Bad vibes from him.', ['Attack him with magic', '48F'], ['Return to 13A', '13Ab'])]},
 '54E': {s:[note('A chest of gold.'), {t:'money', d:'1d6', mult:1000, unit:'gp', label:'The chest'}, iff('IQ>=25', [note('You take the round glass.'), to('52D')], '48B')]},
 '55A': {s:[fight({name:'Cronus', foes:[{con:25, dice:5, adds:305}], note:'His telescoping blade (5 dice + 5); combat adds 300.', win:[to('43D')]})]},
 '55B': {s:[note('The carvings crumble and you fall.'), iff('rul:l55B:b', [srD(1, 'LK', '37E', 'You are killed in the fall.')], [srD(3, 'LK', '37E', 'You are killed in the fall.')])]},
 '55C': {s:[perk('archerbrand', 'The broken A rune', 'Each time you meet a man with a bow, a Luck roll at his level or he knows you killed an archer.'), to('35C')]},
 '55D': {s:[note('A knife between your shoulder blades.'), ...dead]},
 '55E': {s:[ch('He is a criminal and will destroy Phoron from his ship.', ['Sit back and watch', '27A'], ['Jam a knife in the controls', '25C'])]},
 '55F': {s:[{t:'setCon', full:true}, perk('srCharm', 'Charm against missed saving rolls', 'Prevents 20 hits from each missed saving roll (instant death is unlimited hits).'), gadget('Stalker\'s charm', 'srcharmitem', 'Prevents 20 hits from each missed saving roll, here and in other adventures where the GM allows it. It passes to someone else only when its owner dies.'), to('48B')]},
 '56A': {s:[ch('They go into a dismal old building by the sea.', ['Call it a night', '33C'], ['Go adventuring', '46C'])]},
 '56B': {s:[note('The wall pushes you to the edge: jump for the far ledge.'), srD(own, 'DEX', '25A', 'You fall onto the stakes.')]},
 '56C': {s:[note('You freeze in the cold zone.'), ...dead]},
 '56D': {s:[ch('The gods demand you go in the back way.', ['Sneak round the back', '51C'], ['Refuse', [note('You are rooted to the spot and shot full of arrows.'), to('4E')]])]}
};

function setRollGold(){ return {t:'money', d:'1d6', mult:100, unit:'gp', label:'Their treasure (take it as weapons, armor or gold)'}; }

window.BOOKS.cot = {
  id:'tt:9', title:'City of Terrors', sys:'tt', S, WP, start:'start',
  rulings:[{k:'l55B', q:'Section 55B says "third-level saving roll on LK (20 - LK)": 20 is the target of a first-level roll', a:'Third level, as the words say', b:'First level, as the (20 - LK) says', why:'The level and the number in brackets disagree.'}, {k:'dex39D', q:'Section 39D gives no number of climbing rolls for a DEX of 18 to 28', a:'Two rolls, as for a DEX of 29 or 30', b:'Three rolls, as for a DEX under 18', why:'The book lists under 18, 29 to 30, 31 to 44 and 45 or more, and skips 18 to 28.'}, {k:'m13D', q:'Section 13D: a man-tiger who kills the tiger is sent to "43D"', a:'Go to 45D, where Madame Chayalla may keep you as her new tiger', b:'Follow the printed 43D (the Steward of Time)', why:'43D is the reward for killing Cronus; 45D is the paragraph about man-tigers.'}],
  sectionLabel: id => id==='start' ? 'Introduction' : id.replace(/[a-z]+$/,''),
  sectionNote: id => /[a-z]$/.test(id) && id!=='start' ? 'read on' : '',
  pdfPage: id => { if(id==='start') return 6; const n = parseInt(id,10) || 33; return n <= 30 ? n + 6 : n + 5; },
  pdfPages:[70],
  pdfHint:'This guide follows the second edition (70 pages): choose "09 - City of Terrors - 2nd edition.pdf".',
  rules:{ defaultSR:{lvl:'own', attr:'LK'}, plus10:false, oneVisit:false, gadgetAP:1000,
    setup:{ steps:['roll','name','class','arm','go'], types:true, readyNote:'Made for a well-rounded, mid-level hero. Magic works only where a section says so.' } },
  placeName: id => ({'33C':'City square','32A':'Black Dragon Tavern','33A':'Temple of the Blue Beetle','35C':'Dark Way crossing','36B':'Peril Street crossing','47E':'Peril Street crossing','48B':'Wilderness crossing','25B':'Ranger Road crossing','47G':'Direction sign','16A':"Archer's Guild",'40C':"Madame Chayalla's",'4E':'Cronus','38D':'The ship','4D':'Scycor the Healer'})[id] || '',
  startLine:'You disembark on Phoron and take a room in Gull.', enterLabel:'Into Gull',
  tips:[
    'Saving rolls are at your own level unless a section says otherwise.',
    'A missed saving roll that kills you sends you to Cronus for one more chance.',
    'Every intersection turns over a Wandering Person card.'
  ]
};
})();
