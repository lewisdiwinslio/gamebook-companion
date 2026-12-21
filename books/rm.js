/* Khara Khang's Random Rainbow Maze (Ken St. Andre, Trollhalla Press): the 2010 original (rm) and the Deluxe T&T version (rmd, 2011, revised 2020).
   Game mechanics only: no text from the book is reproduced here; read each lettered section in your copy.
   The two editions share their rooms, but the Deluxe version swaps <B> and <GG>, sends the olive corridor's far door to a misprinted "<j>",
   raises the trap's level with every pass, lets you carry only one diamond shard, has its own treasure tables, and offers Deadly Combat.
   Going round again after <AA> doubles monsters, saving rolls, traps and treasure each time. Step types are run by guided.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = id => ({t:'goto', to:String(id)});
const note = x => ({t:'note', x});
const end = kind => ({t:'end', kind});
const A = x => Array.isArray(x) ? x.map(y => typeof y==='string' ? to(y) : y) : (x && typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o: o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const iff = (test, pass, fail) => ({t:'if', test, pass: A(pass), fail: fail==null ? [] : A(fail)});
const sr = (lvl, attr, pass, fail) => ({t:'sr', lvl, attr, pass: A(pass), fail: A(fail)});
const flag = (k, v) => ({t:'setFlag', k, v: v===undefined ? true : v});
const item = (name, value, o) => Object.assign({t:'item', name, value}, o||{});
const fight = o => Object.assign({t:'fight'}, o);
const tr = (ed, n) => ({t:'rmTr', ed, n: n||1});
const door = (sym, target) => [`The door marked ${sym}`, target];

function build(ed){
  const D = ed==='d';
  const CREATURE = D ? 'GG' : 'B', SEARCH = D ? 'B' : 'GG';
  const S = {
   'start': {s:[
     note('Enter the maze, kill what you meet, and come out the far end. The maze is a magic-free zone. If you have a talent that fits a saving roll, roll on it at the same level.'),
     ...(D ? [iff('any:kin:human|kin:elf|kin:dwarf|kin:hobb', [], [note('This Deluxe version is only for humans, elves, dwarves and hobbs. Monster kindreds face Khara Khang\'s Random Rainbow Monster Maze instead.'), end('out')]),
       ch('Which combat rules will you use?', ['Regular Deluxe T&T combat (compare totals, spite applies)', [flag('deadly', false), to('A')]], ['Deadly Combat: saving rolls on your Combat Essence decide who hits', [flag('deadly', true), note('Deadly Combat: your Essence is the average of your 8 attributes; a monster\'s is half its rating. Each round you make a saving roll on Essence to hit for full damage, and so does each foe. When a foe hits, the guide makes your stunting roll on your best attribute to dodge it.'), to('A')]])] : [to('A')])]},
   'A': {s:[ch('Two doors face you.', door(D ? 'W' : '@', CREATURE), door(D ? 'Y' : '#', 'F'), ['Exit right now', 'E'])]},
   [CREATURE]: {s:[iff('flag:rmB', [note('The creature lies dead; you already took its pouch.'), to('C')], [fight({name:'Eagle-headed spider-lobster', mr:10, ar:1, noFlee:true, note:'Monster rating 10 (2 dice + 5). The first point of damage bounces off its light armor.', win:[flag('rmB'), to('C')]})])]},
   'C': {s:[iff('flag:rmC', note('No pouch this time.'), [flag('rmC'), {t:'money', d:'1d6', unit:'gp', label:'A small pouch'}]), note('After a few minutes the door clicks open.'), to('A')]},
   'D': {s:[iff('flag:rmD', [note('The froglin is still dead.'), to('H')], [fight({name:'Froglin', mr:22, noFlee:true, note:'Monster rating 22 (3 dice + 11).', win:[flag('rmD'), to('H')]})])]},
   'E': {s:[ch('"This is the beginning, not the end."', ['Leave the adventure', end('out')], ['Go back into the maze', 'A'])]},
   'F': {s:[ch('An orange corridor turning at right angles.', door(D ? 'Q' : '$', 'A'), door(D ? '§' : '%', 'D'), door(D ? '$' : '^', 'G'))]},
   'G': {s:[ch('A long straight corridor with four doors.', door(D ? '$' : '^', 'F'), door('&', 'I'), door(D ? 'J' : '*', 'J'), door(D ? '£' : '{', 'K'))]},
   'H': {s:[iff('flag:rmH', note('You have already searched the froglin.'), [ch('The froglin\'s bronze dagger (2 dice + 1) and a small pouch.', ['Take them', [flag('rmH'), item('Bronze dagger (2 dice + 1)', 0, {weapon:{n:'Bronze dagger', d:2, a:1, k:'dagger'}}), {t:'money', d:'2d6', unit:'gp', label:'A small pouch'}]], ['Leave them for now', []])]), note('After about ten minutes the door clicks open.'), to('F')]},
   'I': {s:[ch('A small green room with three doors.', door(D ? '£' : '{', 'G'), door(D ? 'Ð' : '}', 'L'), door(D ? 'ç' : '+', 'M'))]},
   'J': {s:[ch('An L-shaped hallway with four doors in its gray walls.', door(D ? 'J' : '*', 'G'), door(D ? 'Y' : '[]', 'N'), door(D ? '&' : '!!', 'Q'), door(D ? 'S' : '@@', 'P'))]},
   'K': {s:[iff('flag:rmK', [note('The Lion-Man is dead.'), to('T')], [fight({name:'Lion-Man', mr:58, ar:6, noFlee:true, note:'Monster rating 58 (6 dice + 29); his leather armor takes 6 hits. To the death.', win:[flag('rmK'), to('T')]})])]},
   'L': {s:[iff('flag:rmL', [note('The Urookin lies dead.'), to('O')], [fight({name:'Urookin', mr:34, ar:7, noFlee:true, note:'Monster rating 34 (4 dice + 17); leather armor and a small shield take 7 hits. To the death.', win:[flag('rmL'), to('O')]})])]},
   'M': {s:[...(D ? [{t:'aoAddN', k:'rmM'}, note('Put a dot by M: the trap\'s saving roll is at the level of the dots.'), {t:'rmTrapFlag', k:'rmM'}] : [{t:'rmTrap', lvl:2}]),
     ch('The long olive-green corridor.', door(D ? 'ç' : '+', 'I'), D ? ['The door marked þ (the Deluxe book prints <j> here; nothing else leads to the spider\'s room, so the guide follows the original\'s <U>)', 'U'] : door('##', 'U'))]},
   'N': {s:[{t:'rmTroll'}, fight({name:'Jungle troll', mrFlag:'rmTrollMR', mrMul:1, fdFix:7, regen:'tenthCur', noFlee:true, note:'It always rolls 7 dice, and regenerates a tenth of its current rating each turn. Beat it down to zero and it looks dead and stops attacking.', win:[to('V')]})]},
   'O': {s:[iff('flag:rmOtr', [], [flag('rmOtr'), note('He had something else too: the Random Treasure Generator.'), tr(ed)]), iff('flag:rmO', note('You already have his tulwar and shield.'), [ch('The Urookin\'s iron tulwar (4 dice) and a shield that takes 3 hits.', ['Take them', [flag('rmO'), item('Iron tulwar (4 dice)', 0, {weapon:{n:'Iron tulwar', d:4, a:0}}), item('Small shield (takes 3 hits)', 0, {use:'wear', wear:{sh:3}})]], ['Leave them', []])]), note('Back through the mirrored passage.'), to('I')]},
   'P': {s:[ch('A long twisty corridor, purple on one side and chartreuse on the other.', door(D ? 'S' : '@@', 'J'), door(D ? 'X' : '#%', 'R'), door(D ? 'F' : '$#', 'Q'))]},
   'Q': {s:[iff('flag:rmQ', [note('Nothing but diamond dust.'), to('S')], [fight({name:'Jewel-Ogre', mr:80, ar:10, noFlee:true, note:'Monster rating 80 (9 dice + 40); its diamond skin takes the first 10 points of damage each round.', win:[flag('rmQ'), to('S')]})])]},
   'R': {s:[ch('Tall grass full of serpents. Are you wearing metal leg armor?', ['Yes', [flag('rmLegs'), 'Rs']], ['No', [flag('rmLegs', false), 'Rs']])]},
   'Rs': {s:[iff('flag:rmLegs', {t:'rmSnakes', lvl:3, metal:true}, {t:'rmSnakes', lvl:3}), ch('Through the grass.', door(D ? 'X' : '#%', 'P'), door(D ? 'D' : '&*', 'V'))], pass:true},
   'S': {s:[iff('flag:rmS', note('Only dust and splinters are left.'), [flag('rmS'), ...(D ? [note('The shards are large and sharp: you can only carry one safely. Its worth (100 dice of gold) is rolled when you escape the maze.'), flag('rmShard')] : [{t:'rmShards'}])]), note('After about 10 minutes the door unlocks.'), to('P')]},
   'T': {s:[iff('flag:rmT', note('You find nothing new.'), [flag('rmT'), ch('His armor is ruined, but the broad-bladed spear (6 dice) is useful.', ['Take the spear', [item('Lion-Man\'s spear (6 dice)', 0, {weapon:{n:'Broad-bladed spear', d:6, a:0}})]], ['Leave it', []]), note('A pouch beneath his beard: the Random Treasure Generator.'), tr(ed)]), note('After about ten minutes the door unlocks.'), to('G')]},
   'U': {s:[iff('flag:rmU', [note('The spider is dead.'), sr(2,'LK', 'X', 'M')], [fight({name:'Giant red spider', mr:44, noFlee:true, ao:{venomAdds:true}, note:'Monster rating 44 (5 dice + 22). Its venom costs you 1 combat add for each hit you take.', win:[flag('rmU'), to('X')]})])]},
   'V': {s:[ch('A passage of black and white stripes.', door(D ? 'D' : '&*', 'R'), door(D ? 'Œ' : '***', 'Y'), door(D ? '€' : '&&&', 'Z'))]},
   'W': {s:[{t:'money', n:500, unit:'gp', label:'Khang\'s recruitment bonus'}, note('You have joined the Goddess\'s Elite Guard: Khang will call on you magically when he needs you.'), end('out')]},
   'X': {s:[iff('flag:rmX', note('You have already taken the pouch.'), [flag('rmX'), tr(ed)]), to('M')]},
   'Y': {s:[sr(2,'IQ', 'CC', 'DD')]},
   'Z': {s:[ch('A corridor, yellow to the north and blue to the south.', door(D ? '€' : '&&&', 'V'), door(D ? '¥' : '%%%', 'EE'))]},
   'AA': {s:[ch('You have completed the Random Rainbow Maze.', ['Walk away with your winnings', end('out')], ['Take Khang\'s offer: try the maze again at double the difficulty', [{t:'rmAgain'}, note('Next time you enter, monsters, saving rolls, traps and treasure are all doubled. Spend your adventure points first if you like.'), end('out')]])]},
   'BB': {s:[iff('flag:rmBB', [note('The medusa lies dead.'), to('FF')], [fight({name:'Medusa warrioress', fixedMR:90, con:20, noFlee:true, preSR:{lvl:2, attr:'DEX', say:'You catch a glimpse of her in full.', fail:'BBx'}, note:'Monster rating 90 (10 dice + 45), but 20 hits bring her down. A L2 saving roll on DEX each round to fight her in the mirror; miss and you turn to stone. No escape.', win:[flag('rmBB'), to('FF')]})])]},
   'BBx': {s:[note('You turn to stone.'), end('stone')], pass:true},
   'CC': {s:[flag('rmMirror'), item('Mirror shield', 0, {note:'Lets you fight a creature by its reflection.'}), ch('What if the creature behind the next door turns you to stone with a look?', ['Too hard: back to the striped passage', 'V'], ['Open the next door', 'BB'])]},
   'DD': {s:[note('A medusa, and no mirror. You turn to stone.'), end('stone')]},
   'EE': {s:[note('Sunlight: you have navigated the whole maze. Khang presses a bag from the Pocket That Is Never Empty into your hand.'), tr(ed), ...(D ? [iff('flag:rmShard', [note('Now you can see what your diamond shard is worth.'), {t:'rmShard1'}])] : []), {t:'apDice', d:'1d6', mult:100, label:'For solving and surviving the maze'}, ch('Khang offers you a place in an adventuring group he is forming.', ['Accept', 'W'], ['Turn him down', 'AA'])]},
   'FF': {s:[iff('flag:rmFF', [], [ch('You have slain a medusa woman: her magical green sword (10 dice) and a light shield that takes 10 hits.', ['Take them', [flag('rmFF'), item('Medusa\'s magical sword (10 dice)', 0, {weapon:{n:'Medusa\'s green sword', d:10, a:0, magic:true}}), item('Medusa\'s shield (takes 10 hits)', 0, {use:'wear', wear:{sh:10}, note:'Incredibly light.'})]], ['Leave them', []])]), note('The way on is to search her body.'), to(SEARCH)]},
   [SEARCH]: {s:[sr(3,'IQ', [tr(ed), to('V')], [note('You glimpse her face and are petrified.'), end('stone')])]}
  };
  return S;
}

/* double everything on each new trip after Khang's offer */
const prep = (c, steps) => { const m = Math.pow(2, num(c.rmRuns)); if(m===1) return;
  const walk = x => { if(!x || typeof x!=='object') return; if(Array.isArray(x)) return x.forEach(walk);
    if(x.t==='fight'){ if(x.mr!=null) x.mr *= m; if(x.fixedMR) x.fixedMR *= m; if(x.con!=null) x.con *= m; if(x.mrMul) x.mrMul *= m; if(x.fdFix) x.fdFix *= m; if(x.preSR) x.preSR.lvl *= m; }
    if((x.t==='sr' || x.t==='rmTrap' || x.t==='rmSnakes') && typeof x.lvl==='number') x.lvl *= m;
    if(x.t==='rmTrap' || x.t==='rmSnakes') x.mul = (x.mul||1) * m;
    if(x.t==='rmTrapFlag') x.mul = (x.mul||1) * m;
    if(x.t==='rmTr') x.n = (x.n||1) * m;
    if(x.t==='money'){ x.mult = (x.mult||1) * m; if(x.n!=null && !x.d) x.n *= m; }
    if(x.t==='rmShards' || x.t==='rmShard1') x.mul = (x.mul||1) * m;
    for(const k in x) walk(x[k]); };
  walk(steps); };
const num = v => +v || 0;

const common = {
  sys:'tt', start:'start',
  sectionLabel: id => id==='start' ? 'Introduction' : `<${String(id).replace(/(s|x)$/,'').replace(/^BBx$/,'BB')}>`,
  prep,
  placeName: id => ({A:'The entrance', EE:'The way out', BB:'The medusa', N:'The jungle troll', Q:'The Jewel-Ogre'})[id] || '',
  rules:{ plus10:false, oneVisit:false },
  startLine:'The Maze Master grins through his gray beard.', enterLabel:'Enter the maze',
  tips:['Rooms stay as you left them on this trip: dead foes stay dead and searched pouches stay empty.', 'The maze is magic-free.', 'Find the mirror before you open the medusa\'s door.']
};
window.BOOKS.rm = Object.assign({}, common, { id:"ttm:Khara Khang's Random Rainbow Maze", title:"Khara Khang's Random Rainbow Maze", S: build('o'),
  pdfPage: () => 3, pdfPages:[15], pdfHint:'This guide follows the 2010 Trollhalla Press original (15 pages).' });
window.BOOKS.rmd = Object.assign({}, common, { id:"ttm:Khara Khang's Random Rainbow Maze", deluxe:true, title:"Khara Khang's Random Rainbow Maze", S: build('d'),
  rules:{ ed:'d', plus10:false, oneVisit:false },
  pdfPage: () => 15, pdfPages:[38], pdfHint:'This guide follows the Deluxe T&T version (38 pages), with its Deadly Combat option.' });
})();
