
/* ---------- helpers ---------- */
const hasC = (c, n) => (c.inv || []).includes(n);
const F_ = c => (c.sf = c.sf || {});
const num = v => +v || 0;
const dropC = (c, n) => { const i = (c.inv || []).indexOf(n); if(i >= 0) c.inv.splice(i, 1); };
const ask = (f, A_) => { f.asks = f.asks || []; if(f.ask) f.asks.push(A_); else f.ask = A_; };
const nextAsk = f => { if(!f.ask && f.asks && f.asks.length) f.ask = f.asks.shift(); };
const liveF = f => f.list.filter(x => !x.dead && x.lp > 5);
const tgtOf = f => { const L_ = liveF(f); return L_.find(y => y.i === f.tgt) || L_[0]; };
const DIRS = (q, L_) => ch(q, ...L_.map(([d, n]) => [`${DIRN[d] || d}, to ${n}`, n]));
const MAGIC = ['Aborigine Pointing Bone', 'Bolt Through Neck Instructions', 'Boots of Speed', 'Crystal Ball', 'Deathbell of Demonic Summoning', 'Egyptian Death Mask', 'Eye of Horus', 'Indian Rope Trick Instructions', 'Laughing Globe', 'Levitation Tablet', 'Lightning Rod', 'Lightning Wand', 'Lucky Coin', 'Magic Fireball', 'Mask of Friendship', 'Orb of Incredible Destruction', 'Portable Decoder', 'Psionic Helm', 'Rainbow Bubble Pipe', 'Resurrection Wand', 'Sanctuary Scroll', 'Seeker Needle', 'Sleep Globe', 'Smarm Oil', 'Vorpal Sword', 'Xerox Copy'];
const MAGIC_K = {'Boots of Speed':'bootsP', 'Laughing Globe':'laugh', 'Magic Fireball':'fireball', 'Sleep Globe':'globe', 'Smarm Oil':'oil'};
const INSTR = {
  'Aborigine Pointing Bone':'Point it at a human or humanoid enemy in plain sight who has not surprised you, and spend 5 LIFE POINTS: he dies. One die tells how many uses it has.',
  'Bolt Through Neck Instructions':'The bolt unscrews safely from the left side. Left in place, touch its right side before a fight (once is enough, for this whole adventure): any 12 your opponent throws strikes the bolt and kills him. Remove the bolt and the effect is gone for good.',
  'Boots of Speed':'Two blows for every one of your opponent\u2019s, and you cannot be surprised. A pair wears out after three combats.',
  'Crystal Ball':'Broken and useless. Con some poor sucker into buying it: two dice, 9 or more, and he pays two dice times 10 Gold Pieces.',
  'Deathbell of Demonic Summoning':'Once: flick it and Fred comes, 66 LIFE POINTS, hits on 4, +7. One die: 3 to 6 he fights to the death for you; 1 or 2 he joins your opponent. He vanishes after one combat; then the bell sells for 500 Gold Pieces.',
  'Egyptian Death Mask':'Put it on and you appear stone dead: go on as if you had won the fight. Each use costs 1 LIFE POINT; one die tells how many uses.',
  'Eye of Horus':'Charged with 10 LIFE POINTS, it puts a human opponent in a trance for six free hacks. Three uses.',
  'Indian Rope Trick Instructions':'\u2018Booga Samblatt\u2019 with a finger on your nose makes a rope rise rigid to climb. Three uses; after that each use costs a PERMANENT LIFE POINT.',
  'Laughing Globe':'Thrown, up to three opponents laugh so much you get three strikes at each before they recover. Once.',
  'Levitation Tablet':'Swallowed with water: straight up, at most 50 feet. Once.',
  'Lightning Rod':'Carried in the left hand, it absorbs any lightning bolt thrown at you. One die tells how many before it breaks.',
  'Lightning Wand':'Lightning bolts that never miss: two dice of damage. Eight charges.',
  'Lucky Coin':'Wins one game of chance; then six times it adds 2 to a roll; then it sells for two dice times 5 Gold Pieces.',
  'Magic Fireball':'Thrown: 6 or more on two dice and it does 75 damage. Once.',
  'Mask of Friendship':'Put on before you enter a section: an automatic Friendly Reaction from anything you meet there. Seven charges.',
  'Orb of Incredible Destruction':'Thrown, one die: 4 to 6 wipes out any group of enemies; 1 to 3 wipes you out as well. Once.',
  'Portable Decoder':'A sort of slide rule with an inscription (page 213 in your book): work it out and it decodes secret messages.',
  'Psionic Helm':'One opponent scores only half damage for seven rounds. One die tells how many uses before it scrambles your brains and sends you to 14.',
  'Rainbow Bubble Pipe':'Rainbow bubbles. No known practical use.',
  'Resurrection Wand':'Charge it with 15 LIFE POINTS; then 9 or more on two dice resurrects you when you are killed. One die tells how many uses.',
  'Sanctuary Scroll':'An invisible bubble: no attack can damage you in a fight, but break it after four rounds or suffocate. Three uses.',
  'Seeker Needle':'Once: it seeks out a named opponent and removes half his LIFE POINTS.',
  'Sleep Globe':'Thrown: one enemy sleeps 12 rounds, 2 sleep 6, 3 sleep 4, 6 sleep 2, 12 sleep 1. Once.',
  'Smarm Oil':'Anointed, you get a Friendly Reaction from any human of the opposite sex. Two anointments.',
  'Vorpal Sword':'No damage bonus, 6 to hit; a natural 11 or 12 kills outright. Each fight with it makes EJ refuse the next one, two, three fights.',
  'Xerox Copy':'A replica of you in a fight: your opponent can strike the real you only every other round. One die tells how many uses.'};
const USES = {'Aborigine Pointing Bone':'boneN', 'Egyptian Death Mask':'maskN', 'Lightning Rod':'lrodN', 'Psionic Helm':'helmN', 'Resurrection Wand':'resN', 'Xerox Copy':'xeroxN'};
const FIXED = {'Eye of Horus':['horusN', 3], 'Lightning Wand':['wandN', 8], 'Lucky Coin':['coinN', 6], 'Mask of Friendship':['friendN', 7], 'Sanctuary Scroll':['sancN', 3], 'Indian Rope Trick Instructions':['ropeN', 3]};
const CITYS = NORTH.concat(SOUTH);

const FN = {
  /* the Dreamtime */
  dreamGo(c, st, H){ return [to('d' + c.g.lastRoll)]; },
  dreamBack(c, st, H){ if(!c.sf.sleptAt) return [to('3')]; const back = c.sf.sleptAt, q = c.sf.dreamQ; delete c.sf.sleptAt; delete c.sf.dreamQ; H.say(c, 'You wake.'); c.g.sec = back; c.g.q = q || []; return []; },
  coffin(c, st, H){ const n = H.num(st.n); if(n > 5) return [die('Your air runs out.')]; return [roll(`Attract their attention: a 6 (try ${n} of 5)`, 1, [[1, 5, [fn('coffin', {n:n + 1})]], [6, 6, [note('They hear you!'), fn('dreamBack')]]])]; },
  bonds(c, st, H){ const b = H.num(c.sf.bonds), e = H.num(c.sf.effort); if(e > b){ H.say(c, `Your effort ${e} beats the bonds\u2019 ${b}: you run.`); return [fn('dreamBack')]; } return [die(`The bonds\u2019 ${b} hold against your ${e}.`)]; },
  leg(c, st, H){ c.sf.legN = 3; H.say(c, 'Your real left leg will be numb for three sections: in a fight you miss every third strike.'); return [fn('dreamBack')]; },
  /* Merlin's House */
  mhGo(c, st, H){ const d = c.g.lastRoll; if(c.sf.mhNeed && d >= 3 && d !== 6) return [note(d === 3 ? 'The magic store: you must ignore it and try again for rations.' : d === 4 ? 'The bedroom: you must ignore it and try again for rations.' : 'The wicker room: nothing. Try again for rations.'), fn('mhRoll')];
    if(c.sf.mhNeed && d === 6) return [half('crashing through the roof'), note('Merlin\u2019s bathroom. Try again for rations.'), fn('mhRoll')];
    return [to('mh' + d)]; },
  mhRoll(c, st, H){ return [roll('Merlin\u2019s House: one die', 1, [[1, 6, [fn('mhGo')]]], {luck:false})]; },
  mhBack(c, st, H){ if(c.sf.mhNeed){ if(!hasC(c, 'Rations (week\u2019s supply)')) return [note('No rations yet: try again.'), fn('mhRoll')]; delete c.sf.mhNeed; }
    const back = c.sf.mhAt, q = c.sf.mhQ; delete c.sf.mhAt; delete c.sf.mhQ; if(!back) return [to('50')]; H.say(c, 'The whirlwind sets you back where you were.'); c.g.sec = back; c.g.q = q || []; return []; },
  magicNew(c, st, H){ const s = F_(c), known = s.known = s.known || {}, out = [];
    for(const n of MAGIC){ const k = MAGIC_K[n]; const have = k ? num(c[k]) > num(known[n] || 0) : hasC(c, n) && !known[n]; if(!have) continue;
      known[n] = k ? num(c[k]) : 1; out.push(note(`${n}: ${INSTR[n]}`));
      if(USES[n]) out.push(roll(`${n}: how many uses? One die`, 1, [], {k:USES[n], luck:false}), fn('usesSet', {k:USES[n]}));
      if(FIXED[n]) c[FIXED[n][0]] = num(c[FIXED[n][0]]) + FIXED[n][1];
      if(n === 'Smarm Oil' && !s.sex) out.push(ch('Smarm Oil works on the opposite sex: is Pip a boy or a girl?', ['A boy', [flag('sex', 'm')]], ['A girl', [flag('sex', 'f')]]));
      if(n === 'Lucky Coin') s.coinWin = 1; if(n === 'Vorpal Sword') s.vorp = 0; }
    return out; },
  usesSet(c, st, H){ c[st.k] = num(c[st.k]) + num(c.sf[st.k]); delete c.sf[st.k]; },
  /* the story */
  door7(c, st, H){ return [roll('Repair the door with Merlin\u2019s magic: 10 or more', 2, [[2, 9, [note('Not yet.'), fn('door7')]], [10, 12, [note('The door is mended.'), to(28)]]])]; },
  peasants70(c, st, H){ const o = [];
    if(hasC(c, 'Right of Passage token')) o.push(['Hand the leader your Right of Passage token', [to(111)]]);
    o.push(['Fight all twenty-five (magic, or EJ in good form)', [fight(Array.from({length:25}, (_, i) => ({n:`peasant ${i + 1}`, lp:30, hit:6, dmg:2, id:'pitch' + (i + 1), hum:true, sex:'m'})), {fr:false, note:'At least twenty-five, each 30 LIFE POINTS, striking on 6, +2 with the pitchforks.', win:111})]]);
    o.push(['Return the way you came', [ch('Back at the fork.', ['North, at 4', 4], ['South, at 37', 37], ['The corpse, at 10', 10])]]);
    return [ch('Twenty-five peasants with pitchforks want your Right of Passage token.', ...o)]; },
  dance(c, st, H){ const s = F_(c), here = String(c.g.sec), o = [];
    for(const [n, w] of [[5, 'the stone'], [16, 'the Slaughter Stone'], [15, 'a mound'], [26, 'a mound'], [56, 'the Gateway'], [72, 'the altar']]) if(String(n) !== here) o.push([`${n}: ${w}`, n]);
    if(s.voice) o.push(['Find a mound by its reversed number', [secret('Which section does the reversed number give?', 51, [fn('dance')], {'62':[to(62)]})]]);
    if(s.fiendOwe) o.push(['Leave the Giant\u2019s Dance for the fork in the road, to look for what you need', [ch('The fork.', ['North, at 4', 4], ['South, at 37', 37], ['South-west, at 70', 70], ['The yarrow, at 18', 18], ['The corpse, at 10', 10])]]);
    return [ch('The plan of the Giant\u2019s Dance: where next?', ...o)]; },
  druids(c, st, H){ return [fight([1, 2, 3].map(i => ({n:`Black Druid ${i}`, lp:20, hit:5, dmg:3, id:'druid' + i, hum:true, sex:'m'})), {bribe:2, bribeEach:true, peace:[note('They let you go.'), fn('dance')], note:'Three Black Druids with sickles: 20 LIFE POINTS, hit on 5, +3. Bribable (500 each); bribe or befriend them and you may go back to your plan.', win:8})]; },
  giant(c, st, H){ const o = [];
    if(hasC(c, 'sprig of cherry blossom')) o.push(['Give him your cherry blossom', [to(132)]]);
    o.push(['Try to pass him without it: a fight', [fight([{n:'the Giant', lp:499, hit:3, dmg:15, id:'giant', hum:true, sex:'m'}], {fr:false, note:'499 LIFE POINTS, strikes on 3, +15 with the club. Even the most potent death spell only renders him briefly unconscious: knock him out, or incapacitate him with magic, and you pass.', killAsKO:true, win:144})]]);
    o.push(['Back to your plan', [fn('dance')]]);
    return [ch('The Guardian of the Gateway asks for his cherry blossom.', ...o)]; },
  fiend(c, st, H){ const s = F_(c), ok = hasC(c, 'golden disc') && hasC(c, 'coded scroll (the Giant)');
    if(ok && s.fiendOwe){ const pay = H.test(c, 'rul:r120=b') ? [{t:'gold', n:-500, why:'the Fiend\u2019s bribe'}, roll('The bribe: 8 or more', 2, [[2, 7, [note('Refused; the gold is gone.'), fn('dance')]], [8, 12, [unflag('fiendOwe'), to(6)]]])] : [{t:'gold', n:-500, why:'the Fiend\u2019s bribe'}, unflag('fiendOwe'), to(6)];
      return [note('The Poetic Fiend: you have the coin and the instructions, and now he wants his 500 Gold Pieces as well.'), ch('Pay the Fiend?', ['Pay him 500 Gold Pieces', pay, num(c.gold) >= 500 ? undefined : 'f:never'], ['Back to your plan', [fn('dance')]])]; }
    if(ok) return [note('The Poetic Fiend checks your small gold coin and the coded instructions.'), to(6)];
    s.fiendOwe = 1; return [note('The Poetic Fiend: without the coin and the coded instructions you must go back and look, and he will want 500 Gold Pieces as well when you return.'), ch('Off to look.', ['To the fork: north, at 4', 4], ['To the fork: south, at 37', 37], ['To the fork: south-west, at 70', 70], ['The yarrow, at 18', 18], ['The smelly corpse, at 10', 10])]; },
  ghoul(c, st, H){ return [fight([{n:'Ghastly Guardian Ghoul', lp:Math.max(1, num(c.lp)), hit:4, dmg:5, id:'ghoul', ghoulP:true, hum:true, sex:'m'}], {fr:false, bribe:false, note:'It has exactly your LIFE POINTS, strikes on 4, +5 with the mace; its first hit poisons you: 3 LIFE POINTS every round until the fight is over. Never a Friendly Reaction from a ghoul.', win:22})]; },
  rations11(c, st, H){ const R = 'Rations (week\u2019s supply)', go = DIRS('Fed, you go on.', [['N', 19], ['S', 58]]);
    if(hasC(c, R)) return [note('You munch some rations.'), go];
    return [note('You have to eat: no rations, so you must try Merlin\u2019s House for them, again and again, until you get them or are killed.'), {t:'fn', f:'mhNeed'}, go]; },
  mhNeed(c, st, H){ c.sf.mhNeed = 1; c.sf.mhAt = c.g.sec; c.sf.mhQ = H.clone(c.g.q); c.g.q = []; return [fn('mhRoll')]; },
  confuse(c, st, H){ c.sf.conf = 3; H.say(c, 'Mental confusion: you will miss every second blow in your next three combats.'); },
  barbs(c, st, H){ const R = 'Rations (week\u2019s supply)', fo = [1, 2, 3].map(i => ({n:`Barbarian ${i}`, lp:12, hit:5, dmg:3, id:'barb' + i, hum:true, sex:'m'}));
    return [ch('Fight, run or surrender?', ['Run', [RUN]], ['Surrender: they take all your equipment but your magic and your sword', [fn('surrender'), DIRS('The Barbarians ride off.', [['N', 87], ['S', 58]])]],
      ['Fight', [fight(fo, {bribe:1, bribeAmt:300, bribeEach:true, bribeNeed:R, note:'Weak from hunger: 12 LIFE POINTS each, but they hit on 5, +3. Bribery: 300 Gold Pieces each, and all your rations. A Friendly Reaction is possible, rolled for each.', frEach:true, peace:[DIRS('They let you go.', [['N', 87], ['S', 58]])], win:65})]])]; },
  surrender(c, st, H){ const keep = c.inv.filter(n => MAGIC.includes(n) || ['Sphere of Warning', 'small ruby', 'ebony rod', 'Vron tooth', 'golden disc'].includes(n)); c.inv = keep; H.say(c, 'They take your equipment, but leave your magic and Excalibur Junior.'); },
  bgold(c, st, H){ const n = (num(c.sf.bg1) + num(c.sf.bg2) + num(c.sf.bg3)) * 10; c.gold = num(c.gold) + n; H.say(c, `+${n} Gold Pieces in the three bags.`); },
  cube89(c, st, H){ const v = c.sf.cube; delete c.sf.cube; return [to({Y:29, O:50, V:87, I:13}[v] || 58)]; },
  witches(c, st, H){ const W = [{n:'Minnie', lp:20, id:'minnie', minnie:true, sex:'f', hum:true}, {n:'Aggie', lp:20, id:'aggie', aggie:true, sex:'f', hum:true}, {n:'Scrog', lp:20, id:'scrog', scrog:true, auto:35, pills:6, sex:'f', hum:true}];
    const left = W.filter(x => !c.sf['frW_' + x.id]), tried = c.sf.frWtried;
    const f = fight(left, {fr:false, bribe:false, note:`The witches have 20 LIFE POINTS each, and magic coming out of their ears. Minnie\u2019s Jovian thunderbolt (6 or more: half your LIFE POINTS, once); Aggie\u2019s Kangling (6 or more: a jelly cube eats 10 of yours every round); Scrog swallows a Dragonfire pill each turn: 35 damage. None will take a bribe.`, win:97});
    if(tried) return [f];
    return [ch('A Friendly Reaction is possible with only one of the three: your choice.', ...left.map(x => [`Try for a Friendly Reaction with ${x.n}`, [flag('frWtried'), {t:'fr', y:[flag('frW_' + x.id), note(`${x.n} is friendly, and stands aside.`), fn('witches')], n:[fn('witches')], q:`A Friendly Reaction from ${x.n}`}]]), ['Just fight them', [flag('frWtried'), f]])]; },
  bog(c, st, H){ const go = DIRS('Out of the bog.', [['N', 87], ['E', 29], ['W', 11], ['SW', 17], ['S', 67]]);
    if(!hasC(c, 'Rope (50 feet coil)')) return [die('No rope: you sink all the way.')];
    return [roll('Lasso the rock with your rope: 4 or more', 2, [[2, 3, [die('You miss, and sink.')]], [4, 12, [go]]])]; },
  borfax(c, st, H){ if(hasC(c, 'Quartz Crystal')) return [note('The Borfax senses your quartz crystal and stops, transfixed.'), to(42)];
    return [fight([{n:'Borfax', lp:70, hit:5, dmg:4, borfax:true, id:'borfax'}], {fr:false, lossTo:65, note:'70 LIFE POINTS, strikes on 5: claws +4, then fangs +5 on its next hit, and so on. Take 65 of its LIFE POINTS and it rolls over and submits; kill it (to 0) and Ben goes berserk. Ben leaves the whole job to you.', win:[fn('borfaxEnd')]})]; },
  borfaxEnd(c, st, H){ if(!c.sf.borfaxKilled) return [to(42)]; delete c.sf.borfaxKilled;
    return [note('You have killed the Borfax: Ben goes berserk.'), fight([{n:'Ben the Warrior Dwarf', lp:30, hit:5, dmg:3, id:'ben', hum:true, sex:'m'}], {fr:false, note:'To the death: 30 LIFE POINTS, hits on 5, +3.', win:[DIRS('Walk away from the whole sorry mess.', [['W', 17], ['SW', 38], ['S', 53], ['E', 59], ['N', 24]])]})]; },
  vron(c, st, H){ const go = DIRS('The way on.', st.to);
    if(hasC(c, 'Vron tooth')) return [note('A pack of hunting Vron; your Vron tooth keeps them off.'), go];
    return [note('A pack of hunting Vron: three, and one die more.'), roll('How many more Vron? One die', 1, [], {k:'vronN', luck:false}), fn('vronF', {to:st.to})]; },
  vronF(c, st, H){ const n = 3 + num(c.sf.vronN), fo = Array.from({length:n}, (_, i) => ({n:`Vron ${i + 1}`, lp:20, hit:5, dmg:3, id:'vron' + c.g.sec + '_' + (i + 1)}));
    return [fight(fo, {fr:false, bribe:false, note:`${n} Vron, each 20 LIFE POINTS, hitting on 5, +3.`, win:[iff('!has:Vron tooth', [item('Vron tooth'), note('You take a Vron tooth, as protection.')], []), DIRS('The way on.', st.to)]})]; },
  raft(c, st, H){ const ok = ['Axe', 'Saw'].every(x => hasC(c, x)) && (hasC(c, 'Hammer') || hasC(c, 'Mallet')) && (hasC(c, 'Nails (half pound)') || hasC(c, 'Spikes (one dozen)'));
    const o = []; if(ok) o.push(['Build your raft and launch it', [st.set ? flag(st.set) : null, to(st.to)].filter(Boolean)]);
    for(const [d, n] of st.alt) o.push([`${DIRN[d]}, to ${n}`, [to(n)]]);
    return [ch(ok ? 'You have an axe, a saw, a hammer or mallet, and nails or spikes.' : 'A raft needs an axe, a saw, a hammer (or mallet) and nails (or spikes): from Merlin\u2019s House, if you like.', ...o)]; },
  swim(c, st, H){ return [roll('Swim for it: 3 or more', 1, [[1, 2, [die('You drown.')]], [3, 6, [DIRS('Ashore.', [['N', 40], ['E', 13]])]]])]; },
  tower86(c, st, H){ return [note('The bolted door crashes open: a Demonspawn, escaped from another reality.'), ch('It blinks at the light.', ['Fight it', [fight([{n:'Demonspawn', lp:80, hit:3, dmg:2, id:'demonspawn'}], {fr:false, bribe:false, note:'Weakened by 768 years: 80 LIFE POINTS, hits on 3, +2. Never friendly, and its bribe is 20 million.', win:106})]], ['Run like the clappers: swim', [fn('swim')]])]; },
  edge(c, st, H){ return [roll('The energies at the end of the world: one die', 1, [[1, 1, [to(29)]], [2, 2, [to(76)]], [3, 3, [to(13)]], [4, 4, [to(99)]], [5, 5, [to(58)]], [6, 6, [die('Turbulence rips you apart.')]]])]; },
  bridge54(c, st, H){ const back = c.g.prev && c.g.prev !== '54' ? String(c.g.prev) : '40', o = [];
    o.push(['Pay the toll, 500 Gold Pieces', [{t:'gold', n:-500, why:'the toll'}, to(76)], num(c.gold) >= 500 ? undefined : 'f:never']);
    o.push(['Hack them to pieces', [fight([1, 2].map(i => ({n:`dwarven Man at Arms ${i}`, lp:25, hit:5, dmg:3, arm:2, id:'maa' + i, hum:true, sex:'m'})), {note:'25 LIFE POINTS each, hit on 5, +3; armor takes 2 off.', win:76})]]);
    o.push([`Back to the section you just left (${back})`, [to(back)]]);
    return [ch('A toll bridge guarded by two dwarven Men at Arms: 500 gold.', ...o)]; },
  run(c, st, H){ return [roll('Running: one die', 1, [[1, 1, [die('They catch up and kill you from behind.')]], [2, 2, [to(87)]], [3, 3, [to(29)]], [4, 4, [to(76)]], [5, 5, [to(99)]], [6, 6, [to(38)]]])]; },
  r38(c, st, H){ return [to(H.test(c, 'rul:r38=b') ? 153 : 53)]; },
  /* the city */
  nude85(c, st, H){ if(hasC(c, 'False Beard and Moustache')){ c.sf.beard = 1; H.say(c, 'You whip out your false beard and moustache.'); return; }
    if(!c.sf.nudeSaid){ c.sf.nudeSaid = 1; H.say(c, 'A nude face: before each section in the city, one die; under 4 and a Wandering Dwarf Police Patrol stops you.'); } },
  city(c, st, H){ const here = String(c.g.sec), ban = c.sf.ban;
    const o = CITYS.filter(([n]) => String(n) !== here && String(n) !== ban).map(([n, w]) => [`${n}: ${w}`, [fn('cgo', {to:n})]]);
    if(here !== '85') o.push(['85: the bridge', [to(85)]]);
    return [ch('The City Plan: where next?', ...o)]; },
  cgo(c, st, H){ if(c.sf.ban && String(st.to) !== c.sf.ban) delete c.sf.ban;
    if(c.sf.beard || hasC(c, 'False Beard and Moustache')) return [to(st.to)];
    return [roll('A nude face in the city: one die, 4 or more and you go safely', 1, [[1, 3, [note('A Wandering Dwarf Police Patrol.'), roll('Patrol strength: one die', 1, [], {k:'patN', luck:false}), fn('patrol', {to:st.to})]], [4, 6, [to(st.to)]]], {luck:false})]; },
  patrol(c, st, H){ const n = Math.max(1, num(c.sf.patN)), o = [];
    o.push([`Fight the ${n} dwarves to the death`, [fight(Array.from({length:n}, (_, i) => ({n:`patrol dwarf ${i + 1}`, lp:15, hit:5, dmg:2, hum:true, sex:'m'})), {fr:false, note:'Patrol dwarves, like the constables: 15 LIFE POINTS, hit on 5, +2 with truncheons.', win:[to(st.to)]})]]);
    o.push(['Pay the fine of 200 Gold Pieces on the spot', [{t:'gold', n:-200, why:'the fine'}, to(st.to)], num(c.gold) >= 200 ? undefined : 'f:never']);
    o.push(['Go to Court', [roll('The Court', 2, [[2, 6, [die('You are hanged.')]], [7, 9, [flag('ban', String(st.to)), note(`Banned from ${st.to} for now: pick another section to visit first.`), CITY]], [10, 12, [note('Released with a caution.'), to(st.to)]]])]]);
    return [ch(`A patrol of ${n} challenges you.`, ...o)]; },
  guards(c, st, H){ const k = 'gN' + st.at; if(!c.sf[k]) return [roll('How many guards are in residence? Two dice', 2, [], {k, luck:false}), fn('guards', {at:st.at, a:st.a, b:st.b})];
    return [note(`A Guard Tower with ${c.sf[k]} guards: Blagwort or Blogwort? Answer at once!`), ch('Your answer?', ['Blagwort', st.a], ['Blogwort', st.b])]; },
  guardFight(c, st, H){ const n = Math.max(1, num(c.sf['gN' + st.at])); return [fight(Array.from({length:n}, (_, i) => ({n:`Guard ${i + 1}`, lp:15, hit:5, dmg:3, id:'guard' + st.at + '_' + (i + 1), hum:true, sex:'m'})), {first:'foe', fr:false, note:`A traitor! ${n} guards, 15 LIFE POINTS each, hit on 5, +3 with swords; you submit to one blow before EJ is out of his scabbard.`, win:[CITY]})]; },
  police(c, st, H){ const o = [];
    o.push(['Hand over all your gold', [{t:'fn', f:'allGold'}, CITY]]);
    o.push(['Go to Court', [roll('The Court', 2, [[2, 6, [die('You are hanged.')]], [7, 9, [fn('takeMagic'), CITY]], [10, 12, [note('Released with a caution.'), CITY]]])]]);
    o.push(['Fight the constable', [roll('He blows his whistle: how many more constables? One die', 1, [], {k:'copN', luck:false}), fn('copFight')]]);
    return [ch('The fine is all your gold; the alternative is Court.', ...o)]; },
  allGold(c, st, H){ H.say(c, `You hand over ${num(c.gold)} Gold Pieces.`); c.gold = 0; },
  takeMagic(c, st, H){ c.inv = c.inv.filter(n => !MAGIC.includes(n)); for(const k of Object.values(MAGIC_K)) c[k] = 0; for(const k of ['bolt', 'kang', 'pills', 'cryst']) c[k] = 0; H.say(c, 'All your magical equipment (except EJ) is taken from you.'); },
  copFight(c, st, H){ const n = 1 + num(c.sf.copN); return [fight(Array.from({length:n}, (_, i) => ({n:`constable ${i + 1}`, lp:15, hit:5, dmg:2, hum:true, sex:'m', whistle:i === 0})), {fr:false, note:`${n} dwarven constables, 15 LIFE POINTS each, hit on 5, +2; the first uses his first strike to blow his whistle.`, win:[CITY]})]; },
  alf(c, st, H){ c.sf.alfR = 1; return [note('Alf: bare hands, four rounds. You need 6, dice damage; Alf hits at +10, less what you scored on him that round. Still 10 or more LIFE POINTS after four rounds, and you are in.'), fn('alfR', {win:st.win})]; },
  alfR(c, st, H){ return [roll(`Round ${c.sf.alfR}: your punch, 6 or more`, 2, [], {k:'alfMe', luck:false}), roll(`Round ${c.sf.alfR}: Alf\u2019s punch, 6 or more`, 2, [], {k:'alfHim', luck:false}), fn('alfDo', {win:st.win})]; },
  alfDo(c, st, H){ const me = num(c.sf.alfMe), him = num(c.sf.alfHim), mine = me >= 6 ? me - 6 : 0, his = him >= 6 ? him - 6 + 10 : 0, d = Math.max(0, his - mine);
    if(d) H.chgLP(c, -Math.min(d, Math.max(0, num(c.lp) - 1)), {why:'Alf'}); H.say(c, `You score ${mine}, Alf ${his}: you lose ${d}.`);
    if(c.sf.alfR >= 4){ delete c.sf.alfR; if(num(c.lp) >= 10) return st.win; return [note('You cannot stand up to four rounds with Alf.'), CITY]; }
    c.sf.alfR++; return [fn('alfR', {win:st.win})]; },
  pay(c, st, H){ const n = num(c.sf.pay) * st.x; c.gold = num(c.gold) + n; H.say(c, `+${n} Gold Pieces in pay.`); },
  toss(c, st, H){ if(c.sf.got_toss) return [note('You already have the barman\u2019s token.'), CITY]; const o = [];
    if(c.sf.coinWin && hasC(c, 'Lucky Coin')) o.push(['Use the Lucky Coin: win this game of chance', [{t:'fn', f:'coinWin'}, flag('got_toss'), count('pewter', 1), CITY]]);
    o.push(['Toss for it', [roll('The barman\u2019s roll', 2, [], {k:'tossB', luck:false}), roll('Your roll: higher wins', 2, [], {k:'tossM'}), fn('tossDo')]]);
    return [ch('Toss for the pewter token?', ...o)]; },
  coinWin(c, st, H){ delete c.sf.coinWin; H.say(c, 'The Lucky Coin wins the toss.'); },
  tossDo(c, st, H){ if(num(c.sf.tossM) > num(c.sf.tossB)){ c.sf.got_toss = 1; c.pewter = num(c.pewter) + 1; H.say(c, 'You win the pewter token.'); } else H.say(c, 'You lose: buy him a drink.'); return [CITY]; },
  pickpocket(c, st, H){ if(num(c.pewter) > 0){ c.pewter--; H.say(c, 'A pickpocket steals one of your pewter tokens.'); } },
  rod(c, st, H){ if(c.sf.rodUsed || !hasC(c, 'ebony rod') || !hasC(c, 'small ruby')) return; return [ch('You have the Ebony Rod of Kraal and the ruby.', ['Use the rod now: 50 off the Berkwaddle before the fight starts', [flag('rodUsed'), flag('rodOn')]], ['Keep it', []])]; },
  berk(c, st, H){ const lp0 = c.sf.rodOn ? 50 : 100; delete c.sf.rodOn;
    return [fight([{n:'Giant Berkwaddle', lp:lp0, lp0:100, hit:4, dmg:5, arm:4, id:'berk'}], {fr:false, bribe:false, magic7:true, third:!!st.third, note:`100 LIFE POINTS${lp0 < 100 ? ' (50 gone to the rod)' : ''}, strikes on 4, +5; its scales take 4 off every blow, and you need 7 or more to use any magic on it.${st.third ? ' One hand tied: you miss every third strike.' : ''}`, win:171})]; }
};
