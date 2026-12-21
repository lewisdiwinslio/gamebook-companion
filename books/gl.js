/* Goblin Lake (Pocket Adventure 1, Ken St. Andre, Flying Buffalo 1979), sections 1A to 12E.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   The scan's section numbers are often misread (5D shows as 50, 8D as BO, 10B as 108); this map uses the real numbers.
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
const wpn = (w, note) => ({t:'wpn', w, note});
const flag = (k, v) => ({t:'setFlag', k, v});
const init = (k, v) => ({t:'initFlag', k, v});
const fight = o => Object.assign({t:'fight'}, o);
const cast = (q, o) => Object.assign({t:'cast', q}, o);
const money = (n, unit) => ({t:'money', n, unit});

/* the Goblin hoard: 1 gp, half a silver piece, 9 bent coppers, a broken mirror, the glowing dagger (1 die), 3 Goblin Gazettes */
const hoard = (gazette) => [money(1,'gp'), item('Half a silver piece', 0), money(9,'cp'), item('Broken mirror', 0),
  item('Glowing dagger (1 die)', 0, {weapon:{n:'Glowing dagger', d:1, a:0, k:'dagger', magic:true}}), ...(gazette ? [item('3 issues of the Goblin Gazette', 0)] : [])];
const lightOpt = (back, dest) => ['Make a light', [iff('flame', [note('You light your torch.'), to(dest||'4C')], [cast('Make a light.', {only:['WOW'], map:{WOW:[to(dest||'4C')]}, opts:[['Never mind', [to(back)]]]})])], 'light'];
const fish = (after) => fight({name:'Devilfish', conFlag:'fish', dice:8, adds:50, ap:0, daggerOnly:true, rounds:1, after, win:[to('10E')],
  note:'Only your natural weapons or a dagger. It always rolls 8 dice + 50 (eight tentacles); its rating is 100.'});
const goblins = (n) => fight({name:`${n} lake goblins`, con:8, n, dice:1, adds:3, ap:0, daggerOnly:true, rounds:1, killFlag:'gob',
  after:{won:[to('4G')], lost:[to('4A')], even:[to('4G')]}, win:[to('4G')], note:'Each goblin rolls 1 die + 3 and has CON 8. One combat round only.'});
const snorkin = (first) => fight({name:'Snorkin', conFlag:'snork', dice:2, adds:15, ap:0, forceWpn:{n:'Trident', d:2, a:0}, tookFlag:'duelHits',
  ...(first ? {rounds:1, after:{won:[to('1D')], lost:[to('5A')], even:[to('7B')]}} : {}), win:[to('5E')], note:'Both of you fight with tridents (2 dice). Snorkin rolls 2 dice + 15 and has CON 12.'});

const S = {
 'start': {s:[iff('kin:Goblin',
    [note('You are a goblin: a flint dagger worth 2 dice, a lizard-skin loincloth, a ragged net, and no money.'),
     {t:'wpn', w:{n:'Flint dagger', d:2, a:0, k:'dagger'}}, item('Ragged net', 0)],
    [note('You are not a goblin, so you come in through the little cave anyway. Ignore the part of 2E about your sense of smell.')]), to('2E')]},
 '1A': {s:[note('You take the dagger that glows in the dark down with you.'), to('7G')]},
 '1B': {s:[to('12E')]},
 '1C': {s:[ch('The voice means nothing to you.', ['Speak in your own language', '9A'], ['Keep walking', '4F'], ['Turn back', '5D'], ['Run and dive into the lake', '9G'], lightOpt('1C'))]},
 '1D': {s:[ch('Snorkin begs for mercy.', ['Accept his surrender', '12C'], ['Keep fighting', '7B'])]},
 '1E': {s:[cast('A locked iron door. Only a Knock-Knock spell opens it.', {only:['KK'], map:{KK:[to('6G')]}, opts:[['You cannot open it', [note('Something tows the raft away.'), to('11F')]]]})]},
 '1F': {s:[goblins(5)]},
 '1G': {s:[to('12E')]},
 '1H': {s:[ch('A raft with 3 goblins ahead. You dive beneath it.', ['Come up under it and dump them', '10B'], ['Swim past them', '10G'])]},
 '2A': {s:[note('You go berserk: matching dice roll again and add. Five rounds at most, then you drown. Hurt it at all and it lets you go.'),
   fight({name:'Devilfish (berserk)', conFlag:'fish', dice:8, adds:50, ap:0, daggerOnly:true, berserk:true, breakFree:'10E', maxRounds:5, overRounds:'12E', win:[to('10E')]})]},
 '2B': {s:[to('5D')]},
 '2C': {s:[ch('A pouch of small diamonds on a skeleton (2000 gp outside).', ['Keep them', [item('Pouch of small diamonds', 2000)]], ['Leave them', []]),
   note('To climb out: 3 level-1 rolls on ST, 3 on CON, then 1 level-2 roll on LK. A miss drops you back for the amount you missed by, and you start again.'),
   {t:'climbSeq', seq:[[1,'ST'],[1,'ST'],[1,'ST'],[1,'CON'],[1,'CON'],[1,'CON'],[2,'LK']], then:[to('8C')]}]},
 '2D': {s:[to('5D')]},
 '2E': {s:[to('6E')]},
 '2F': {s:[item('Enchanted ring', 0, {use:'dbl', k:'ring', note:'Doubles every attribute while you wear it.'}), {t:'wearNow', k:'ring'}, to('3F')]},
 '3A': {s:[ch('Snorkin, King of the Lake Goblins, offers you a place.', ['Join his band', '11E'], ['Take your leave', '5D'], ['Challenge him for the kingship', '8D'])]},
 '3B': {s:[ch('A ledge too small for you.', ['Leave Goblin Grot', '5D'], ['Go down to the caves', '6D'], ['Start swimming', '6A'])]},
 '3C': {s:[ch('You paddle with your hands.', ['Continue across the lake', '1E'], ['Go back the way you came', '8C'])]},
 '3D': {s:[ch("The Goblin King's cave. The raft drifts away.", ['Search the garbage at the back', '9D'], ['Swim after the raft', '11F'], ['You do not know what to do', '5B'])]},
 '3E': {s:[note('The saving roll you just made is your adventure points (already added).'), to('8C')]},
 '3F': {s:[iff('kin:Goblin', [ch('You reach the surface.', ['Dive again', '5C'], ['Swim to shore', '11B'])], [note('Not a goblin: you swim for the far shore.'), to('1H')])]},
 '3G': {s:[ap(10), to('10Gb')]},
 '4A': {s:[to('10C')]},
 '4B': {s:[sr(3,'LK','2F','6F')]},
 '4C': {s:[{t:'hits', n:'13d6', halfArmor:true}, ch('A big grotto, mostly pond, with 3 groups of goblins.', ['Slip back into the tunnel', '2D'], ['Charge the nearest group', '12A'])]},
 '4D': {s:[ch("Two ways to get Snorkin's treasure.", ['Challenge him to a duel', '8D'], ['Try to swipe it', '5F'])]},
 '4E': {s:[ch('Bored with flunkyhood.', ['Dive for treasure', '7G'], ['Challenge Snorkin', '8D'], ['Sneak away and leave', '5D'], ['Climb down the garbage pit', '6D'])]},
 '4F': {s:[note('Four level-1 Luck rolls. Only if you make all four do the rolls count as adventure points.'),
   {t:'srTimes', n:4, lvl:1, attr:'LK', all:true, apIfAll:true, missFlag:'miss', pass:[to('11C')], fail:[to('6B')]}]},
 '4G': {s:[{t:'apFlag', k:'gob', per:22}, note('A tentacle wraps around your legs.'), to('11Fb')]},
 '4H': {s:[to('12E')]},
 '5A': {s:[ch('Snorkin offers you the chance to surrender.', ['Give up', '9C'], ['Fight on', '7B'])]},
 '5B': {s:[ch('Goblins on rafts besiege you.', ['Look through the garbage', '9D'], ['Dive in and try to elude them', '11F'])]},
 '5C': {s:[to('4B')]},
 '5D': {s:[note('You squeeze back out into the world.'), end('out')]},
 '5E': {s:[ap(88), flag('king', true), note("You are King of the Fishsquish Goblins and guard Snorkin's hoard."),
   ch('Your decision.', ['Run off with the treasure', '12B'], ['Stay and rule', '7E'])]},
 '5F': {s:[sr(2,'DEX','7F','10D')]},
 '6A': {s:[sr(2,'CON','9F','4H')]},
 '6B': {s:[note('One die of hits for each roll you missed; armor counts once. Twice the hits you take is adventure points.'), {t:'missHits', k:'miss', apx:2},
   ch('Arrows.', ['Make a hasty retreat', '2B'], ['Attack the group on your right', '12A'], ['Throw yourself into the lake', '9G'])]},
 '6C': {s:[ch('A wall full of goblin holes.', ['Enter the large cave', '3D'], ['Swim instead', '11F'])]},
 '6D': {s:[ch('A steep shaft with goblin handholds.', ['Climb down', '2C'], ['Keep exploring', '3B'])]},
 '6E': {s:[note('A shrill voice squawks at you in the goblin language.'), iff('kin:Goblin', '12D', [ch('Do you speak Goblin?', ['Yes', '12D'], ['No', '1C'])])]},
 '6F': {s:[to('11Fb')]},
 '6G': {s:[ch('A hallway, a stairway over a pool, daylight under bronze doors.', ['Walk out', '11G'], ['Go back to the lake', '11F'])]},
 '7A': {s:[ap(500), note('You sneak out of Mogul\'s house in Khosht.'), end('out')]},
 '7B': {s:[snorkin(false)]},
 '7C': {s:[ch('The raft is tied to something.', ['Cut the rope', '3C'], ['Pull yourself along it', '6C'])]},
 '7D': {s:[{t:'hits', n:'10d6'}, to('2C')]},
 '7E': {s:[ap(120), ch('Six months as king.', ['Dive for treasure', '1A'], ['Explore the pit', '6D'], ['Leave', '5D'])]},
 '7F': {s:[ap(100), ...hoard(true), to('5D')]},
 '7G': {s:[ch('Bones and rusty armor on the bottom.', ['Try a corpse at random', '4B'], ['Swim back up', '3F'])]},
 '8A': {s:[ch('"No non-goblins allowed!"', ['Leave them alone', '5D'], lightOpt('8A'), ['Charge and attack', '12A'])]},
 '8B': {s:[flag('flunky', true), {t:'apDice', d:'1d6', mult:10, label:'Months with the band'}, sr(1,'LK','4E','1G')]},
 '8C': {s:[ch('The marshy shore.', ['Go exploring', '6D'], ['Leave', '5D'])]},
 '8D': {s:[init('snork', 12), snorkin(true)]},
 '9A': {s:[note('Three level-1 Luck rolls. Only if you make all three do they count as adventure points.'),
   {t:'srTimes', n:3, lvl:1, attr:'LK', all:true, apIfAll:true, missFlag:'miss', pass:[to('11C')], fail:[to('6B')]}]},
 '9B': {s:[ch('They left their weapons behind: a bunch of puny little self bows, but no arrows.', ['Take a self bow', [item('Goblin self bow (no arrows)', 0)]], ['Leave them', []]), ch('The goblins dive into the lake.', ['Explore the shore', '6D'], ['Swim after them', '1F'])]},
 '9C': {s:[{t:'apFlag', k:'duelHits', per:2}, to('5D')]},
 '9D': {s:[note('You find the treasure but drop it as you fall through the wall.'), to('7A')]},
 '9E': {s:[ap(1000), {t:'num', q:'You also earn a level bonus on the attribute of your choice. How many points does your rulebook give for it?', k:'lvb', min:1, max:50, quick:[1,2,3,5], btn:'Next', say:'Level bonus:',
   then:[{t:'choose', q:'Add the level bonus to which attribute?', o:['ST','IQ','LK','CON','DEX','CHR'].map(a => [a, [{t:'statFlag', a, k:'lvb'}]])}]}, to('8C')]},
 '9F': {s:[ap(100), end('out')]},
 '9G': {s:[ch('Into the icy water.', ['Hide in the weeds to ambush a goblin', '11A'], ['Swim for the other shore', '1H'], ['Dive and explore the bottom', '7G'])]},
 '10A': {s:[ch("Snorkin shows you his hoard.", ['Greed takes you', '4D'], ['Stay loyal', '8B'])]},
 '10B': {s:[ch('You dump 3 goblins in the lake.', ['Ignore them and swim on', '3G'], ['Climb on the raft and paddle', '7C'], ['Attack them in the water', '11D'])]},
 '10C': {s:[sr(1,'CON','3E','1B')]},
 '10D': {s:[{t:'stat', a:'CON', op:'half', v:0}, note('They throw you down the garbage pit.'), to('7D')]},
 '10E': {s:[iff('flag:fish<=0', '9E', [ap(50), note('You swim ashore where you came in.'), to('5D')])]},
 '10F': {s:[ch('"Come down to the lake and get acquainted."', ['Go down', '3A'], ['Do not bother', '5D'])]},
 '10G': {s:[ap(5), to('10Gb')]},
 '10Gb': {s:[cast('A stone landing and a locked iron door. Only a Knock-Knock spell opens it.', {only:['KK'], map:{KK:[to('6G')]}, opts:[['Swim back across', [to('11F')]]]})]},
 '11A': {s:[ch('Cold, and the goblins wait.', ['Swim across', '1H'], ['Dive to the bottom', '7G'], ['Make a break for the door', '2B'])]},
 '11B': {s:[iff('flag:king', '7E', [iff('flag:flunky', '8B', '1H')])]},
 '11C': {s:[ch('Arrows swish past in the dark.', ['Run away', '5D'], ['Dive into the lake', '9G'])]},
 '11D': {s:[goblins(3)]},
 '11E': {s:[to('10A')]},
 '11F': {s:[init('fish', 100), fish({won:[to('10E')], lost:[to('2A')], even:[to('2A')]})]},
 '11Fb': {s:[init('fish', 100), fish({won:[to('10E')], lost:[to('2A')], even:[to('2A')]})]},
 '11G': {s:[ch('Max the Magic Ogre offers you a job as a dungeon monster.', ['Keep your hero and walk out', [ap(1000), end('out')]], ['Become one of his monsters (you lose the hero)', [end('monster')]])]},
 '12A': {s:[sr(2,'LK','9B','7D')]},
 '12B': {s:[ap(15), ...hoard(false), ch('You sneak ashore with the hoard.', ['Go out the way you came', '5D'], ['Climb down the unknown shaft', '6D'])]},
 '12C': {s:[{t:'loseGear', weapon:true}, note('Snorkin tricks you: they take your weapons and throw you down the garbage pit.'), to('7D')]},
 '12D': {s:[ch('"Halt! Only goblins allowed."', ['Turn back', '5D'], ['Join your kindred', '10F', 'kin:Goblin'], ['Try talking to them', '8A', '!kin:Goblin'], ['Run and dive into the lake', '9G'], lightOpt('12D'))]},
 '12E': {s:[end('dead')]}
};

window.BOOKS.gl = {
  id:'tt:Pocket Adventure 1: Goblin Lake', title:'Goblin Lake', sys:'tt', S, start:'start',
  sectionLabel: id => id==='start' ? 'Introduction' : id.replace(/b$/,''),
  sectionNote: id => /b$/.test(id) ? 'read on from the second sentence' : '',
  pdfPage: id => id==='start' ? 3 : (parseInt(id,10)+3) || 3,
  pdfPages:[16],
  pdfHint:'This guide follows the 1979 Pocket Adventure (16 pages): choose "Pocket Adventure 1 - Goblin Lake.pdf".',
  rules:{ defaultSR:{lvl:1, attr:'LK'}, plus10:false, oneVisit:false,
    setup:{ steps:['roll','name','class','arm','go'], types:true, readyNote:'A goblin brings no money. Any other hero may buy gear first.',
      kinNote:'The book is written for a goblin. A hobbit, dwarf or small human can go in instead if you have played it before.',
      kins:{Goblin:{label:'ST and CON 3 dice ×3/4, IQ best 3 of 4 dice, LK 4 dice, DEX 3 dice ×3/2, CHR 2 dice; no gold',
        rollText:'A goblin rolls differently: Strength and Constitution are three dice × 3/4 (rounded up), Intelligence is the best three of four dice, Luck is four dice, Dexterity is three dice × 3/2, and Charisma is just two dice.',
        gold:0, goldNote:'goblins come with none', gen:{ST:{d:3, m:0.75, up:true}, IQ:{d:4, best:3}, LK:{d:4}, CON:{d:3, m:0.75, up:true}, DEX:{d:3, m:1.5}, CHR:{d:2}}}}}},
  placeName: id => ({'2C':'Garbage pit','3A':'Lakeshore','3D':"Goblin King's cave",'6E':'Goblin Grot','6G':'Stairway to daylight','8D':'Dueling ground','11F':'The lake'})[id] || '',
  startLine:'You crawl in through the cleft beside the stream.', enterLabel:'Crawl in',
  tips:[
    'Written for a goblin hero; warriors are best, but a rogue or magic-user works.',
    'The devilfish in the lake is close to unbeatable: only a dagger or your claws work in the water.',
    'A Will-o-Wisp or a torch makes light; a Knock-Knock spell opens the iron door.'
  ]
};
})();
