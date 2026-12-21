/* Deluxe Goblin Lake (Ken St. Andre, Flying Buffalo 2015), sections 1A to 25C.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by guided.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = id => ({t:'goto', to:id});
const note = x => ({t:'note', x});
const end = kind => ({t:'end', kind});
const ch = (q, ...o) => ({t:'choose', q, o: o.map(x => [x[0], Array.isArray(x[1]) ? x[1] : [to(x[1])], x[2], x[3]])});
const iff = (test, pass, fail) => ({t:'if', test, pass: Array.isArray(pass)?pass:[to(pass)], fail: Array.isArray(fail)?fail:[to(fail)]});
const sr = (lvl, attr, pass, fail) => ({t:'sr', lvl, attr, pass: Array.isArray(pass)?pass:[to(pass)], fail: Array.isArray(fail)?fail:[to(fail)]});
const ap = n => ({t:'ap', n});
const item = (name, value, o) => Object.assign({t:'item', name, value}, o||{});
const flag = (k, v) => ({t:'setFlag', k, v});
const init = (k, v) => ({t:'initFlag', k, v});
const fight = o => Object.assign({t:'fight'}, o);
const cast = (q, o) => Object.assign({t:'cast', q}, o);
const money = (n, unit) => ({t:'money', n, unit});

const hoard = (gazette) => [item('200-year-old gold piece', 1), item('Half a silver piece on a leather thong', 0), money(9,'cp'), item('Broken mirror', 0),
  item('Glowing dagger (1D6+1)', 0, {weapon:{n:'Glowing dagger', d:1, a:1, k:'dagger', magic:true}}), ...(gazette ? [item('3 issues of the Goblin Gazette', 0)] : [])];
/* minor (first-level) spells do not work in this cavern, so the only light is a torch or a flame */
const lightOpt = back => ['Make a light', [note('You light your torch.'), to('5C')], 'any:flame|flag:torch'];
/* the devilfish: MR 80, dice and adds always from its current rating */
const fish = fight({name:'Devilfish', flag:'fish', ap:0, daggerOnly:true, rounds:1, after:{won:[to('4B')], lost:[to('1D')], even:[to('1D')]}, win:[to('4B')],
  note:'Monster rating 80: 9 dice + 40, falling as it is hurt. Only your natural weapons or a dagger.'});
const goblins = (n, adds, cn) => fight({name:`${n} lake goblins`, con:8, n, dice:1, adds, ap:0, daggerOnly:true, rounds:1, killFlag:'gob',
  after:{won:[to('14B')], lost:[to('5A')], even:[to('14B')]}, win:[to('14B')], note:`Each goblin rolls 1D6 + ${adds} and has CON 8. One combat round only.`});
const snork = {name:'Snorkin', conFlag:'snork', dice:2, adds:15, ap:0, forceWpn:{n:'Trident', d:2, a:0}, note:'Both of you fight with tridents (2 dice). Snorkin rolls 2 dice + 15 and has CON 12.'};

const S = {
 'start': {s:[iff('kin:Goblin',
    [note('A sax (2D6+5), sandals, a ragged net, flint and steel, a torch that doubles as a cudgel (1D6+1), fish hooks and line. No money.'),
     {t:'wpn', w:{n:'Sax', d:2, a:5, k:'dagger'}}, item('Torch (cudgel 1D6+1)', 0, {k:'torch', weapon:{n:'Torch cudgel', d:1, a:1, k:'torch'}}), flag('torch', true),
     item('Ragged net', 0), item('Flint and steel', 0), item('Fish hooks and line', 0)],
    [note('A small hero of third level or less can come in too.')]),
   note('Minor (first-level) spells do not work in the cavern of Fishsquish Lake.'), to('14C')]},
 '1A': {s:[note('You take the dagger that glows in the dark down with you.'), to('19B')]},
 '1B': {s:[to('18B')]},
 '1C': {s:[ch('The voice means nothing to you.', ['Speak in your own language', '4A'], ['Keep walking', '23A'], ['Turn back', '6B'], ['Run and dive into the lake', '19C'], lightOpt('1C'))]},
 '1D': {s:[note('You go berserk: matching dice roll again and add. Five rounds at most, then you drown. Do 8 or more hits in a round and you break free.'),
   fight({name:'Devilfish (berserk)', flag:'fish', ap:0, daggerOnly:true, berserk:true, breakFree:'4B', breakAt:8, maxRounds:5, overRounds:'13D', win:[to('4B')]})]},
 '2A': {s:[ch('Snorkin begs for mercy.', ['Accept his surrender', '8C'], ['Keep fighting', '3D'])]},
 '2B': {s:[ch('A pouch of small diamonds (2000 gp outside).', ['Keep them', [item('Pouch of small diamonds', 2000)]], ['Leave them', []]),
   {t:'talAsk', k:'Climbing'}, flag('lvAdd', true),
   iff('tal:Climbing', [note('You climb on your Climbing talent: seven level-1 rolls. Add your level to any miss before you fall. A miss drops you back for the amount you missed by.'),
     {t:'climbSeq', seq:[[1,'Climbing~ST'],[1,'Climbing~ST'],[1,'Climbing~ST'],[1,'Climbing~ST'],[1,'Climbing~ST'],[1,'Climbing~ST'],[1,'Climbing~LK']], then:[flag('lvAdd', false), to('14D')], giveUp:[flag('lvAdd', false), to('25B')]}],
    [note('To climb out: 3 level-1 rolls on ST, 3 on CON, then 1 level-2 roll on LK. Add your level to any miss before you fall. A miss drops you back for the amount you missed by.'),
     {t:'climbSeq', seq:[[1,'ST'],[1,'ST'],[1,'ST'],[1,'CON'],[1,'CON'],[1,'CON'],[2,'LK']], then:[flag('lvAdd', false), to('14D')], giveUp:[flag('lvAdd', false), to('25B')]}])]},
 '2C': {s:[to('6B')]},
 '3A': {s:[ch('Snorkin, King of the Lake Goblins, offers you a place.', ['Join his band', '11E'], ['Take your leave', '6B'], ['Insult him and challenge him for the kingship', '24A'])]},
 '3B': {s:[ch('A ledge too small for you.', ['Leave Goblin Grot', '6B'], ['Climb down to the caves', '8B'], ['Swim to the small caves', '7A'])]},
 '3C': {s:[ch('You paddle with your hands.', ['Continue across the lake', '21A'], ['Go back the way you came', '14D'])]},
 '3D': {s:[fight(Object.assign({}, snork, {win:[to('6C')]}))]},
 '4A': {s:[note('Three level-1 Charisma rolls. Only if you make all three do they count as adventure points.'),
   {t:'srTimes', n:3, lvl:1, attr:'CHR', all:true, apIfAll:true, missFlag:'miss', pass:[to('11C')], fail:[to('7B')]}]},
 '4B': {s:[iff('flag:fish<=0', '10C', [{t:'roll', d:'1d6', q:'Days hiding in the weeds'}, {t:'restoreAll', say:'You hide in the weeds until you feel like your normal self: all your attributes are back to normal.'}, ch('You got away.', ['Leave the grotto', '6B'], ['Keep exploring', '8B'])])]},
 '4C': {s:[note('You find the hoard but drop it as you fall through the wall.'), to('8A')]},
 '5A': {s:[to('12C')]},
 '5B': {s:[sr(3,'LK','16E','18C')]},
 '5C': {s:[{t:'hits', n:2}, note('You throw the torch away and dive for cover.'), {t:'delItem', k:'torch'}, flag('torch', false), ch('A big grotto with 3 groups of goblins.', ['Crawl back into the tunnel', '2C'], ['Charge the nearest group', '13A'])]},
 '5D': {s:[ch("Two ways to get Snorkin's treasure.", ['Challenge him to a duel', '24A'], ['Try to swipe it', '9C'])]},
 '6A': {s:[ch('Snorkin offers you the chance to surrender.', ['Give up', '10A'], ['Defy him and fight on', '3D'])]},
 '6B': {s:[ap(100), end('out')]},
 '6C': {s:[ap(88), flag('king', true), ch("You are king (or queen) and guard the hoard.", ['Run off with the treasure', '13B'], ['Stay and rule', '15A'])]},
 '7A': {s:[sr(2,'CON','10D','14A')]},
 '7B': {s:[note('One die of hits for each roll you missed; armor counts once. Twice the hits you take is adventure points.'), {t:'missHits', k:'miss', apx:2},
   ch('Arrows.', ['Make a hasty retreat', '25C'], ['Attack the group on your right', '13A'], ['Swim for your life', '19C'])]},
 '7C': {s:[ch('A wall full of goblin holes.', ['Enter the large cave', '22A'], ['Swim instead', '25A'])]},
 '7D': {s:[{t:'conTo1', apx:2}, to('25B')]},
 '8A': {s:[ch("Mogul's house in Khazan; he is not home.", ['Burgle the house', '20B'], ['Get out with what you have', '16A'])]},
 '8B': {s:[ch('A steep shaft with goblin handholds.', ['Climb down', '2B'], ['Keep exploring', '3B'])]},
 '8C': {s:[{t:'loseGear', weapon:true}, note('Snorkin tricks you: they take your weapons and throw you down the garbage pit.'), to('21C')]},
 '9A': {s:[ch('"No non-goblins allowed!"', ['Obey and leave', [ap(50), to('6B')]], lightOpt('9A'), ['Charge and attack', '13A'])]},
 '9B': {s:[flag('flunky', true), {t:'apDice', d:'1d6', mult:10, label:'Weeks with the band'}, sr(1,'LK','22C','16C')]},
 '9C': {s:[{t:'talAsk', k:['Dodging','Evasion']}, sr(2,'Dodging/Evasion~DEX','23B','12D')]},
 '10A': {s:[ch('Snorkin repeats his offer.', ['Join the band', '9B'], ['Decline: they take you to the iron door', '22D'])]},
 '10B': {s:[{t:'spd'}, {t:'talAsk', k:['Dodging','Evasion']}, sr(2,'Dodging/Evasion~SPD','16A','16B')]},
 '10C': {s:[ap(4000), to('14D')]},
 '10D': {s:[{t:'apDice', d:'1d6', mult:100, label:'Escape'}, end('out')]},
 '11A': {s:[{t:'stat', a:'CON', op:'sub', v:1}, ch('The goblins wait.', ['Swim across', '16D'], ['Dive to the bottom', '19B'], ['Make a break for the door', '25C'])]},
 '11B': {s:[iff('flag:king', '15A', [iff('flag:flunky', '9B', '16D')])]},
 '11C': {s:[ch('Arrows swish past.', ['Run away', '25C'], ['Dive into the lake', '19C'])]},
 '11D': {s:[goblins(3, 4)]},
 '11E': {s:[to('12A')]},
 '12A': {s:[ch('Snorkin shows you his hoard.', ['Greed takes you', '5D'], ['Stay loyal', '9B'])]},
 '12B': {s:[ch('You dump 3 goblins in the lake.', ['Swim on', '18A'], ['Climb on the raft and paddle', '14E'], ['Attack them in the water', '11D'])]},
 '12C': {s:[sr(1,'CON','22B','1B')]},
 '12D': {s:[{t:'stat', a:'CON', op:'half', v:0}, note('They throw you down the garbage pit.'), to('21C')]},
 '13A': {s:[sr(2,'LK','24C','7D')]},
 '13B': {s:[...hoard(false), ch('You sneak ashore with the hoard.', ['Climb down the unknown shaft', '8B'], ['Leave the way you came', '6B'])]},
 '13C': {s:[ch('"Halt! Only goblins allowed."', ['Join your kindred', '20A', 'kin:Goblin'], ['Try talking to them', '9A', '!kin:Goblin'], ['Run and dive into the lake', '19C'], lightOpt('13C'), ['Scurry off into the dark', '25C'])]},
 '13D': {s:[end('dead')]},
 '13E': {s:[ap(88), {t:'moneyAttr', a:'ST', mul:50, label:'Treasure (half your ST × 100)'}, to('16A')]},
 '14A': {s:[to('18B')]},
 '14B': {s:[{t:'apFlag', k:'gob', per:22}, note('A tentacle drags you under.'), to('24B')]},
 '14C': {s:[to('23E')]},
 '14D': {s:[ch('The marshy shore.', ['Go exploring', '8B'], ['Leave', '6B'])]},
 '14E': {s:[ch('The raft is tied to something.', ['Cut the rope', '3C'], ['Follow the rope', '7C'])]},
 '15A': {s:[ch('Six months as king.', ['Dive for treasure', '1A'], ['Explore the pit', '8B'], ['Leave, with goblin followers', [{t:'roll', d:'2d6', set:'followers', q:'Two dice: how many goblins come with you'}, note('Roll them up with the rules if you want them as followers.'), to('6B')]])]},
 '15B': {s:[ap(5), to('15Bc')]},
 '15Bc': {s:[ch('A large iron door, shut but not locked, at the far end of the landing.', ['Try to push it open', '15Bb'], ['Swim back across the pond', '25A'])]},
 '15Bb': {s:[sr(3,'ST','19A',[note('The door will not budge.'), to('25A')])]},
 '16A': {s:[ap(500), end('out')]},
 '16B': {s:[init('frog', 88), fight({name:'Giant war frog', flag:'frog', ap:0, win:[to('13E')], note:'Monster rating 88 (9 dice + 44); its dice and adds fall as it is hurt.'})]},
 '16C': {s:[ap(100), {t:'talUp', k:['Swimming','Fishing','Boating']}, end('out')]},
 '16D': {s:[ch('A raft with 3 goblins ahead.', ['Come up under it and dump them', '12B'], ['Swim past them', '15B'])]},
 '16E': {s:[item('Enchanted ring', 0, {use:'dbl', k:'ring', note:'Doubles every attribute while you wear it.'}), {t:'wearNow', k:'ring'}, to('17B')]},
 '17A': {s:[ch('A giant guardian frog leaps at you.', ['Flee', '10B'], ['Fight it', '16B'])]},
 '17B': {s:[iff('kin:Goblin', [ch('You reach the surface.', ['Dive again', '23D'], ['Swim to shore', '11B'])],
   [{t:'talAsk', k:['Swimming','Diving']}, iff('tal:Swimming/Diving', [ch('You reach the surface.', ['Dive again', '23D'], ['Swim to shore', '11B', 'tal:Swimming'], ['Swim for the far shore', '16D'])], [note('You swim for the far shore.'), to('16D')])])]},
 '18A': {s:[ap(10), to('15Bc')]},
 '18B': {s:[{t:'conTo1'}, note('You rest in the alcove: each day one die minus 2 CON, until you are back to half.'),
   {t:'recover', frac:0.5, dead:[to('13D')], then:[to('6B')]}]},
 '18C': {s:[to('24B')]},
 '19A': {s:[ch('A stairway to daylight.', ['Walk out', '22D'], ['Go back to the lake', '25A'])]},
 '19B': {s:[ch('Bones and rusty armor on the bottom.', ['Try a corpse at random', '5B'], ['Swim back up', '17B'])]},
 '19C': {s:[ch('Into the icy water.', ['Hide in the weeds to ambush a goblin', '11A'], ['Swim for the far shore', '16D'], ['Dive and explore the bottom', '19B'])]},
 '20A': {s:[to('3A')]},
 '20B': {s:[ch("A dark room, perhaps Mogul's treasury.", ['Try to rob it', '17A'], ['Take the dropped gold piece and go', [money(1,'gp'), to('16A')]])]},
 '21A': {s:[ch('A heavy iron door in the far wall.', ['Try to push it open (third-level saving roll on Strength)', [sr(3,'ST','19A',[note('Something tows the raft away.'), to('25A')])]], ['Leave it', [note('You turn and see something towing the raft away.'), to('25A')]])]},
 '21B': {s:[{t:'talAsk', k:'Swimming'}, sr(2,'Swimming~DEX','16D',[iff('bigWeapon', [{t:'loseGear', weapon:true}, note('Your large weapon is lost in the water.')], []), goblins(5, 3)])]},
 '21C': {s:[{t:'conTo1', apx:2}, to('25B')]},
 '22A': {s:[ch("The Goblin King's cave. The raft drifts away.", ['Search the garbage', '4C'], ['Swim after the raft', '25A'], ['You do not know what to do', '23C'])]},
 '22B': {s:[note('The saving roll you just made is your adventure points (already added).'), to('14D')]},
 '22C': {s:[{t:'heal'}, ch('Bored with flunkyhood.', ['Dive for treasure', '19B'], ['Challenge Snorkin', '24A'], ['Sneak away and leave', '6B'], ['Climb down the garbage pit', '8B'])]},
 '22D': {s:[ap(1000), note('You come out in room 10 (the secret cave) of Buffalo Castle.'), ch('Two doors. Whichever you take, the adventure goes on elsewhere.', ['The left door: up the stairs to room 19 of Buffalo Castle (13C in that book; no way back)', [note('Play on from 13C of Buffalo Castle if you have it.'), end('away')]], ['The right door: the long secret passage to the Wizards\' Quarter of Khosht', [end('out')]])]},
 '23A': {s:[note('Four level-1 Luck rolls; you stop at the first miss and keep the points rolled up to then.'),
   {t:'srTimes', n:4, lvl:1, attr:'LK', missFlag:'miss', pass:[to('11C')], fail:[to('7B')]}]},
 '23B': {s:[ap(100), ...hoard(true), to('6B')]},
 '23C': {s:[ch('Goblins on rafts with torches and arrows.', ['Look through the garbage', '4C'], ['Dive in and elude them', '25A'])]},
 '23D': {s:[to('5B')]},
 '23E': {s:[note('A shrill voice squawks at you in Gobble, the language of the goblins.'), iff('kin:Goblin', '13C', [ch('Do you speak Gobble?', ['Yes', '13C'], ['No', '1C'])])]},
 '24A': {s:[init('snork', 12), fight(Object.assign({}, snork, {rounds:1, tookFlag:'duelHits', after:{won:[to('2A')], lost:[to('6A')], even:[to('3D')]}, win:[to('6C')]}))]},
 '24B': {s:[init('fish', 80), fish]},
 '24C': {s:[ch('They left their weapons behind: a bunch of puny little self bows, but no arrows.', ['Take a self bow', [item('Goblin self bow (no arrows)', 0)]], ['Leave them', []]), ch('The goblins dive into the lake.', ['Explore the shore', '8B'], ['Swim after them', '11D'])]},
 '25A': {s:[init('fish', 80), fish]},
 '25B': {s:[iff('flag:pit2', [note('A second time here: you die of your injuries.'), to('13D')], [flag('pit2', true), note('You rest in the pit: each day one die minus 2 CON, until you are back to half.'),
   {t:'recover', frac:0.5, dead:[to('13D')], then:[to('2B')]}])]},
 '25C': {s:[to('7D')]}
};

window.BOOKS.gld = {
  id:'tt:Pocket Adventure 1: Goblin Lake', deluxe:true, title:'Goblin Lake', sys:'tt', S, start:'start',
  sectionLabel: id => id==='start' ? 'Introduction' : id.replace(/b$/,''),
  sectionNote: id => /b$/.test(id) ? 'skip the line about forbearance and charity' : '',
  pdfPage: id => id==='start' ? 4 : (parseInt(id,10)+5) || 4,
  pdfPages:[38],
  pdfHint:'This guide follows Deluxe Goblin Lake (2015, 38 pages).',
  rules:{ defaultSR:{lvl:1, attr:'LK'}, plus10:false, oneVisit:false, noMinor:true,
    setup:{ steps:['roll','name','class','arm','go'], types:true, readyNote:'A goblin brings no money. A small hero of third level or less may come instead.',
      kinNote:'The book is written for a young goblin. A small humanoid hero of third level or less can go in instead.',
      kins:{Goblin:{label:'3 dice each (triples add and roll over); ST and CON ×3/4, DEX ×1.5, CHR ÷2; no gold',
        rollText:'A goblin rolls three dice for each attribute (triples add and roll over), then Strength and Constitution are × 3/4 (rounded up), Dexterity × 1.5, and Charisma is halved.',
        gold:0, goldNote:'goblins come with none', gen:{ST:{taro:true, d:3, m:0.75, up:true}, CON:{taro:true, d:3, m:0.75, up:true}, DEX:{taro:true, d:3, m:1.5}, CHR:{taro:true, d:3, m:0.5}}}}}},
  placeName: id => ({'2B':'Garbage pit','3A':'Lakeshore','22A':"Goblin King's cave",'23E':'Goblin Grot','19A':'Stairway to daylight','24A':'Dueling ground','25A':'The lake','8A':"Mogul's house"})[id] || '',
  startLine:'You crawl in through the cleft beside the stream.', enterLabel:'Crawl in',
  tips:[
    'Written for a young goblin; any small hero of third level or less can try it.',
    'First-level spells do not work in the cavern.',
    'The devilfish is deadly: only a dagger or your claws work in the water.'
  ]
};
})();
