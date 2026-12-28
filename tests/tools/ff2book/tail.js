const SPELL = s => s + ' Spell';
const DRINK = new Set(['24', '92', '105', '267', '385', '397']);
const canCast = (c, s) => { const F = F0(c); if(F.mute && F.muteHere === (c.g && c.g.sec)) return false; return inv(c).includes(SPELL(s)) || (s === 'Fire' && inv(c).includes(I.fireWine)); };
const spellsHeld = c => inv(c).filter(x => / Spell$/.test(x));
const hasSpellOpt = id => { const sec = S[String(id)]; return !!sec && JSON.stringify(sec.s).includes('spell:'); };
const sellBack = (c, h) => [];
const fnx = {
  /* casting a spell crosses it off; the Fire Wine can stand in for a Fire Spell; the Potion of Magic lets you keep the spell */
  cast(c, s, h){ const F = F0(c);
    if(inv(c).includes(SPELL(s.s))){ h.dropItem(c, SPELL(s.s)); }
    else if(s.s === 'Fire' && inv(c).includes(I.fireWine)){ h.dropItem(c, I.fireWine); h.say(c, 'You use the Fire Wine in place of a Fire Spell.'); return []; }
    else { h.say(c, `You have no ${SPELL(s.s)} to cast.`); return []; }
    if(+F.potDoses > 0) return [ch(`You may drink a dose of the Potion of Magic so that you need not cross off the ${SPELL(s.s)} (${F.potDoses} dose${+F.potDoses === 1 ? '' : 's'} left).`, ['Drink a dose and keep the spell', [fn('potKeep', {s:s.s})]], ['Do not drink it now', []])];
    return []; },
  potKeep(c, s, h){ const F = F0(c); F.potDoses = +F.potDoses - 1; h.addItem(c, SPELL(s.s)); h.say(c, `You drink a dose of the Potion of Magic and keep your ${SPELL(s.s)}.`);
    if(F.potDoses <= 0){ h.dropItem(c, I.potion); delete F.potDoses; } return []; },
  loseSpell(c, s, h){ const L = spellsHeld(c); if(!L.length){ h.say(c, 'You have no spells left to cross off.'); return []; }
    return [ch('Cross one spell (of your choice) off your list:', ...[...new Set(L)].map(x => [x, [drop(x)]]))]; },
  allGold(c, s, h){ return [{t:'goldAll'}]; },
  thirst(c, s, h){ const F = F0(c); if(F.thirst) return []; F.thirst = 1; return [sk(-1, 'your raging thirst, until you drink something')]; },
  quench(c, s, h){ const F = F0(c); if(!F.thirst) return []; delete F.thirst; h.say(c, 'You quench your thirst.'); return [sk(1, 'your thirst is quenched')]; },
  charge88(c, s, h){ const r = h.roll(1)[0]; h.rec('Charge the door: a six breaks it', [r], 6, 0, r === 6 ? 'it breaks' : 'it holds');
    if(r === 6) return [to(292)];
    return [st(-1, 'charging the door'), ch('The door holds.', ['Charge it again', [fn('charge88')]], sp('Strength', 'Use a Strength Spell', 170), ['Try the middle door', 64], ['Try the door at the far end of the balcony', 304])]; },
  charge170(c, s, h){ const r = h.roll(1)[0]; h.rec('Charge with your Strength Spell: 4, 5 or 6 breaks it', [r], 6, 0, r >= 4 ? 'it breaks' : 'it holds');
    if(r >= 4) return [to(292)];
    return [st(-2, 'charging the door'), ch('The door holds.', ['Charge it again', [fn('charge170')]], ['Try the middle door', 64], ['Try the far door', 304])]; },
  fleece91(c, s, h){ return [luck([item(I.fleece), to(140)], [ch('The Fleece will not come.', ['Test your Luck again', [fn('fleece91')]], ['Leave it and go through the door', 140])], 'Test your Luck: snatching the Golden Fleece')]; },
  giveGold(c, s, h){ return [{t:'num', q:'How many Gold Pieces will you give him?', hint:`You have ${+c.gold || 0}.`, min:1, max:+c.gold || 1, k:'give', btn:'Give them'}, fn('give2')]; },
  give2(c, s, h){ const n = Math.min(+F0(c).give || 0, +c.gold || 0); delete F0(c).give; return [{t:'pay', n}]; },
  giveItem(c, s, h){ const L = inv(c).filter(x => !/ Spell$/.test(x) && !/^(Leather Armor|Lantern|Backpack)$/.test(x));
    if(!L.length){ h.say(c, 'You have no artefact to give.'); return [ch('Give nothing, then', ['Leave the room', 270])]; }
    return [ch('Which artefact will you give him?', ...L.map(x => [x, [drop(x)]]))]; },
  meat(c, s, h){ const F = F0(c), r = h.roll(2), t = r[0] + r[1], hit = t > +c.sk; F.meatN = (+F.meatN || 0) + 1; if(hit) F.meatHit = (+F.meatHit || 0) + 1;
    h.rec(`The meat attacks your stomach (${F.meatN} of 3)`, r, 6, 0, hit ? 'over your Skill' : 'not over your Skill');
    const out = []; if(hit) out.push(st(-2, 'the meat fights its way out'));
    if(F.meatN < 3){ out.push(fn('meat')); return out; }
    const all = +F.meatHit === 3; delete F.meatN; delete F.meatHit;
    if(all) return [end('dead', 'All three attacks beat your Skill: the meat does fatal damage.')];
    out.push(ch('You survive. Leave the room.', ['The door in the left-hand wall', 13], ['The door opposite the one you came in by', 281])); return out; },
  meat166(c, s, h){ return [fn('meat')]; },
  /* Six Pick: stake gold on any numbers from 1 to 6, then roll one die */
  sixPick(c, s, h){ const F = F0(c), B = F.bets = F.bets || {}, staked = Object.values(B).reduce((a, b) => a + b, 0), free = (+c.gold || 0) - staked;
    const played = F.played171, can = (+c.gold || 0) > 0 || canCast(c, 'Fool\'s Gold');
    const o = [];
    if((+c.gold || 0) <= 0 && canCast(c, 'Fool\'s Gold')) o.push(['Cast a Fool\'s Gold Spell: the Games Master gives you 10 Gold Pieces for it', [fn('cast', {s:'Fool\'s Gold'}), gold(10, 'the Fool\'s Gold'), fn('sixPick')]]);
    if(free > 0) for(let k = 1; k <= 6; k++) o.push([`Stake on ${k}${B[k] ? ' (now ' + B[k] + ')' : ''}`, [{t:'num', q:`How many Gold Pieces on ${k}? (${free} free)`, min:1, max:free, k:'stake', btn:'Stake them'}, fn('stake', {k})]]);
    if(staked > 0) o.push(['Roll the die', [fn('sixRoll')]]);
    if(played || !can){ o.push(['Play Knifey-Knifey', 365], ['Play Runestones', 278], ['Stop playing and leave', 31]); }
    const bt = Object.keys(B).map(k => `${B[k]} on ${k}`).join(', ');
    return [ch(bt ? `Your stakes: ${bt}.` : (can ? 'Place your stakes.' : 'You have no gold and no Fool\'s Gold Spell: you cannot play.'), ...o)]; },
  stake(c, s, h){ const F = F0(c); F.bets = F.bets || {}; F.bets[s.k] = (F.bets[s.k] || 0) + (+F.stake || 0); delete F.stake; return [fn('sixPick')]; },
  sixRoll(c, s, h){ const F = F0(c), B = F.bets || {}, r = h.roll(1)[0], staked = Object.values(B).reduce((a, b) => a + b, 0), w = B[r] || 0;
    h.rec('Six Pick', [r], 6, 0, w ? 'you win' : 'no win'); F.played171 = 1; delete F.bets;
    const rul = (F.rul || {}).six || 'a', back = w ? (rul === 'a' ? w * 6 : w * 5) : 0, net = back - staked;
    h.say(c, `You roll ${r}. ${w ? `You staked ${w} on it and win five times the stake.` : 'Nothing was staked on it.'}`);
    return [gold(net, 'Six Pick'), fn('sixPick')]; },
  /* Knifey-Knifey: your opponent picks first; whoever rolls a 6 has the real dagger */
  knifey(c, s, h){ const F = F0(c), o = [['Play a game (tap to roll for him, then for yourself)', [fn('knife')]]];
    if(!F.played365 && canCast(c, 'Illusion')) o.push(['Cast an Illusion Spell to get out of playing', [fn('cast', {s:'Illusion'}), to(9)]]);
    if(F.played365) o.push(['Play Six Pick', 171], ['Play Runestones', 278], ['Bid your "friends" farewell and leave', 31]);
    return [ch(F.played365 ? 'Play again?' : 'You must play at least one game.', ...o)]; },
  knife(c, s, h){ for(let i = 0; i < 60; i++){ const a = h.roll(1)[0]; h.rec('Your opponent picks a dagger', [a], 6, 0, a === 6 ? 'the real one' : 'a dummy');
      if(a === 6){ F0(c).played365 = 1; h.say(c, 'Your opponent picks the real dagger. You survive and claim a prize.');
        return [ch('Choose your prize:', ['Two extra spells', [fn('extraSpell'), fn('extraSpell'), fn('knifey')]], ['50 Gold Pieces', [gold(50, 'the prize'), fn('knifey')]], ['An Enchanted Breastplate (2 off a creature\'s roll for its Attack Strength)', [item(I.plate), fn('knifey')]])]; }
      const b = h.roll(1)[0]; h.rec('You pick a dagger', [b], 6, 0, b === 6 ? 'the real one' : 'a dummy');
      if(b === 6) return [end('dead', 'You pick the real dagger and stab yourself through the heart.')]; }
    return [fn('knifey')]; },
  extraSpell(c, s, h){ return [ch('Choose a spell from the list:', ...SPELLS.map(([k]) => [k, [item(SPELL(k))]]))]; },
  /* Runestones: the app plays the other players' throws; each game is one tap */
  runestones(c, s, h){ const F = F0(c), o = [['Play a game', [fn('rune')]]];
    if(F.played278) o.push(['Play Six Pick', 171], ['Play Knifey-Knifey', 365], ['Leave the gaming room', 31]);
    return [ch(F.played278 ? 'Play again?' : 'You must play at least once.', ...o)]; },
  rune(c, s, h){ const F = F0(c); F.played278 = 1; const n = h.roll(1)[0]; let pl = ['you'].concat([...Array(n)].map((_, i) => 'player ' + 'BCDEFG'[i]));
    h.rec('How many other players join you', [n], 6, 0, n + ' other' + (n === 1 ? '' : 's'));
    let start = 0, best = 0; for(let i = 0; i < pl.length; i++){ const d = 1 + Math.floor(Math.random() * 6); if(d > best){ best = d; start = i; } }
    let at = start, guard = 0;
    while(pl.length > 1 && guard++ < 500){ let target = 12;
      while(guard++ < 500){ const r = h.roll(2), t = r[0] + r[1];
        if(pl[at] === 'you') h.rec(`You throw: under ${target} to pass it on`, r, 6, 0, t < target ? 'safe' : t === target ? 'it explodes in mid air' : 'it explodes');
        if(t === target){ target = 12; continue; }
        if(t > target){ const out = pl[at]; pl.splice(at, 1); h.say(c, out === 'you' ? 'The Runestone explodes in your hands.' : `The Runestone explodes on ${out}.`);
          if(out === 'you') return [sk(-2, 'your burned hands'), st(-4, 'your burned hands'), fn('runestones')];
          if(at >= pl.length) at = 0; break; }
        at = (at + 1) % pl.length; target--; } }
    h.say(c, 'You are the last player left.'); return [gold(36, 'the prize'), fn('runestones')]; },
  /* 205: you and the short man against the tall man; a die before each round says whom he attacks */
  dealers(c, s, h){ const F = F0(c); if(F.tall == null){ F.tall = 8; F.short = 6; }
    if(F.tall <= 0){ const sh = F.short > 0; delete F.tall; delete F.short; return [to(sh ? 309 : 368)]; }
    if(F.short <= 0) return [fight(foe('Tall man', 8, F.tall), {win:[fn('dealWon')], onRound:'keepTall'})];
    return [fn('dealDie')]; },
  dealDie(c, s, h){ const r = h.roll(1)[0], odd = r % 2 === 1; h.rec('Whom does the tall man attack?', [r], 6, 0, odd ? 'odd: the short man' : 'even: you');
    if(!odd) return [fight(foe('Tall man', 8, F0(c).tall), {rounds:1, after:[fn('dealers')], win:[fn('dealWon')], onRound:'keepTall', note:'One Attack Round against the tall man, then roll the die again.'})];
    return [fn('shortRound')]; },
  shortRound(c, s, h){ const F = F0(c), r = h.roll(2), t = r[0] + r[1] + 7, e = h.roll(2), u = e[0] + e[1] + 8;
    h.rec('You roll for the short man (Skill 7)', r, 6, 7, `${t} against the tall man's ${u}`);
    if(t > u){ F.tall -= 2; h.say(c, `The short man wounds the tall man (tall man Stamina ${Math.max(0, F.tall)}).`); }
    else if(u > t){ F.short -= 2; h.say(c, `The tall man wounds the short man (short man Stamina ${Math.max(0, F.short)}).`); }
    else h.say(c, 'They parry each other\'s blows.');
    if(F.short <= 0) h.say(c, 'The short man is dead: the tall man turns on you.');
    return [fn('dealers')]; },
  keepTall(c, st, f){ const x = f.foes[0]; if(x) F0(c).tall = Math.max(0, x.st); },
  dealWon(c, s, h){ F0(c).tall = 0; return [fn('dealers')]; },
  barge231(c, s, h){ return [luck([to(196)], [st(-1, 'your bruised shoulder'), ch('The door holds.', ['Test your Luck again', [fn('barge231')]], ['Go back to the first fork and take the other passage', 243])], 'Test your Luck: barging the door')]; },
  /* 235: take any two of the three finds; the Potion of Magic as well */
  loot235(c, s, h){ const F = F0(c), got = F.l235 = F.l235 || [];
    const all = [['8 Gold Pieces', gold(8, 'their pockets')], [I.copper, item(I.copper)], [I.ointment, item(I.ointment)]].filter(([n]) => !got.includes(n));
    if(got.length >= 2 || F.l235done){ delete F.l235; delete F.l235done; return [ch('Take the Potion of Magic (two doses)?', ['Take it', [item(I.potion), fn('potGot')]], ['Leave it', []]), ch('Where now?', ['Towards the Citadel', 245], ['Over to the two men talking by torchlight', 269])]; }
    return [ch(`You may take any two of these${got.length ? ' (taken: ' + got.join(', ') + ')' : ''}:`, ...all.map(([n, step]) => [n, [step, fn('pick235', {n}), fn('loot235')]]), ['That is all', [fn('done235'), fn('loot235')]])]; },
  pick235(c, s, h){ (F0(c).l235 = F0(c).l235 || []).push(s.n); return []; },
  done235(c, s, h){ F0(c).l235done = 1; return []; },
  potGot(c, s, h){ F0(c).potDoses = 2; return []; },
  /* 241: the Clawbeast knocks your sword away */
  claw241(c, s, h){ const F = F0(c), v = F.fs_claw == null ? 6 : +F.fs_claw; delete F.fs_claw;
    if(v <= 0) return [note('Your blow has taken the last of the Clawbeast\'s Stamina: it is dead.'), to(77)];
    F.clawSword = c.sorW; c.sorW = null;
    const win = [fn('clawWin')];
    return [ch('You are defenseless.', ['Fight on with your bare hands (−3 Skill for the rest of the fight)', [fight(foe('Clawbeast', 9, v), {win})]], ['Cast a Strength Spell and fight on at your normal Skill', [fn('cast', {s:'Strength'}), flag('strong', 1), fight(foe('Clawbeast', 9, v), {win})], 'spell:Strength'])]; },
  clawWin(c, s, h){ const F = F0(c); if(F.clawSword){ c.sorW = F.clawSword; h.say(c, `You pick up your ${c.sorW.n}.`); } delete F.clawSword; delete F.strong; delete F.fs_claw; return [to(77)]; },
  keep(c, st, f){ const x = f.foes[0]; if(x) F0(c)['fs_' + st.keepK] = Math.max(0, x.st); },
  knives300(c, s, h){ const r = h.roll(1)[0], n = r <= 3 ? r : 0; h.rec('How many knives hit you', [r], 6, 0, n ? n + ' hit' + (n === 1 ? 's' : '') : 'they miss');
    const out = n ? [st(-2 * n, n + ' knife wound' + (n === 1 ? '' : 's'))] : [];
    return out.concat([ch('Counter-attack.', sp('Illusion', 'With an Illusion Spell', 244), ['Draw your sword', 346])]); },
  dagger309(c, s, h){ const r = h.roll(1)[0], heads = r <= 3; h.rec('Toss for the dagger (1–3 heads, 4–6 tails)', [r], 6, 0, heads ? 'heads: you get it' : 'tails: he does');
    return [gold(10, 'your half of the 20 Gold Pieces'), to(heads ? 15 : 245)]; },
  balthus(c, s, h){ const o = {win:400};
    if(s.why === '337' && inv(c).includes(I.ring)){ o.foeSkMod = -2; o.note = 'You wear his Ring of Swordsmanship: his Skill is 2 lower.'; }
    const out = [];
    if(s.why === '353'){ out.push({t:'wpn', w:{n:'Enchanted Sword', atk:2}, keep:true}); o.note = 'Your enchanted sword adds 2 to your dice roll for your Attack Strength.'; }
    out.push(fight(foe('Balthus Dire', 12, 19), o)); return out; },
  hydra360(c, s, h){ if(!canCast(c, 'Creature Copy')) return [note('You do not have a third Creature Copy Spell.'), to(184)];
    return [ch('Cast the third Creature Copy Spell?', ['Cast it and let the Hydras fight to the death', [fn('cast', {s:'Creature Copy'}), fight(foe('Hydra', 10, 17), {champs:[foe('Your Hydra', 10, 17)], champLose:[to(184)], win:229})]], ['Do not', 184])]; },
  myriad384(c, s, h){ const r = h.roll(1)[0]; h.rec('Cast the line at the heads', [r], 6, 0, r >= 5 ? 'snared' : 'missed'); return [to(r >= 5 ? 252 : 107)]; },
  arm(c, s, h){ const b = {[I.sun]:4, [I.battle]:1}[s.w] || 0; return [{t:'wpn', w:{n:s.w, atk:b}, keep:s.w === I.sun}]; },
  /* 191: your twin has your scores as they are now */
  twin(c, s, h){ const w = c.sorW, k = (+c.sk || 0) + (w ? +w.atk || 0 : 0);
    return [fight(foe('Your twin', k, +c.st || 1), {win:119, note:'Your twin has your Skill, Stamina and Luck, armed as you are; it does not use its Luck.'})]; }
};
const fnDice = {
  charge88:() => ['Charge the door: roll one die (a six breaks it)', 1, 'Each failure costs 1 Stamina'],
  charge170:() => ['Charge the door: roll one die (4, 5 or 6 breaks it)', 1, 'Each failure costs 2 Stamina'],
  meat:(c) => [`The meat attacks (${(+F0(c).meatN || 0) + 1} of 3): roll two dice`, 2, `Over your Skill of ${+c.sk} costs 2 Stamina`],
  sixRoll:() => ['Roll the die for Six Pick', 1, ''],
  knife:() => ['Play Knifey-Knifey: roll for him, then for you, until someone rolls a 6', 1, 'A 6 is the real dagger'],
  rune:() => ['Play a game of Runestones', 2, 'One die for the number of players; then two dice for each throw: over the target, the stone explodes'],
  dealDie:() => ['Roll one die: odd, he attacks the short man; even, he attacks you', 1, ''],
  shortRound:() => ['Roll two dice for the short man', 2, 'The app rolls the tall man\'s'],
  knives300:() => ['Roll one die for the knives', 1, '1, 2 or 3: that many knives hit (2 Stamina each)'],
  dagger309:() => ['Toss a coin for the dagger (one die: 1–3 heads)', 1, 'Heads you get it'],
  myriad384:() => ['Throw one die', 1, '5 or 6 snares the heads']
};
const RULINGS = [
  {k:'six', q:'What a win at Six Pick pays', a:'Your winning stake comes back, and you win five times it on top', b:'You are paid five times your winning stake in all (the stake is part of it)', why:'Section 171 says you "win five times the stake" without saying whether the stake itself is returned.'}
];
const book0 = {id:'ff:2', sys:'ff', title:'The Citadel of Chaos', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice, rulings:RULINGS,
  prov0:0, gold0:0, kit:['Leather Armor', 'Lantern', 'Backpack'], potion:false,
  noWeapon:c => F0(c).strong ? 0 : -3, bareLabel:'your bare hands',
  kitText:'You start with a sword, leather armor, a lantern and a backpack. You have no Provisions and no potion: your magic must see you through.',
  setupText:'Roll your Skill, Stamina and Luck as the book\'s rules say: Skill is one die + 6, Stamina two dice + 12, Luck one die + 6. You also roll two dice + 6 for your MAGIC: that is how many spells you may take.',
  startLine:'You set off up Craggen Rock towards the Citadel of Balthus Dire.',
  spellPick:{list:SPELLS, count:c => +F0(c).magic || 0, note:'Choose your spells from the list; you may take the same spell more than once. Each spell can be cast once.'},
  onRoll(c){ const F = F0(c); F.magic = 2 + Math.floor(Math.random() * 6) + Math.floor(Math.random() * 6) + 6; c.ffSpells = {}; },
  begin(c){ const F = F0(c); if(!F.magic) F.magic = 2 + Math.floor(Math.random() * 6) + Math.floor(Math.random() * 6) + 6;
    if(!F.spellsGiven){ F.spellsGiven = 1; for(const [k, n] of Object.entries(c.ffSpells || {})) for(let i = 0; i < +n; i++) inv(c).push(SPELL(k)); } },
  setupRows(c){ const F = F0(c); return F.magic ? [['Magic', F.magic + ' (the number of spells you may take)']] : []; },
  test(c, t){ let m;
    if((m = t.match(/^spell:(.+)$/))) return canCast(c, m[1]);
    if((m = t.match(/^nosp:(.+)$/))) return !m[1].split(',').some(s => canCast(c, s));
    if(t === 'anyspell') return SPELLS.some(([k]) => canCast(c, k)); },
  onEnter(c, id){ const F = F0(c), out = [];
    if(F.muteHere && F.muteHere !== id){ delete F.mute; delete F.muteHere; }
    if(F.mute && !F.muteHere && id !== '313' && hasSpellOpt(id)){ F.muteHere = id; out.push(note('You still cannot speak: you cannot cast a spell here.')); }
    if(F.thirst && DRINK.has(id)) out.push(fn('quench'));
    return out; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start' || !F0(c).thirst) return [];
    return [['Drink something described in this section (it ends your thirst)', [fn('quench')]]]; },
  use:{
    'Luck Spell':{fight:false, x:'You cast a Luck Spell', fn:(c, H) => H.chg(c, 'lk', Math.floor(+c.lkI / 2), {why:'the Luck Spell'})},
    'Skill Spell':{fight:false, x:'You cast a Skill Spell', fn:(c, H) => H.chg(c, 'sk', Math.floor(+c.skI / 2), {why:'the Skill Spell'})},
    'Stamina Spell':{fight:false, x:'You cast a Stamina Spell', fn:(c, H) => H.chg(c, 'st', Math.floor(+c.stI / 2), {why:'the Stamina Spell'})},
    'Bottle of Wine':{x:'You drink the wine', fn:(c, H) => { if(F0(c).thirst){ delete F0(c).thirst; H.chg(c, 'sk', 1, {why:'your thirst is quenched'}); } }}
  },
  fightActs(c, st, f){ if(!inv(c).includes(I.dagger) || f.champs && f.champs.length) return [];
    return [{label:'Throw the enchanted dagger (2 Stamina damage, no roll; once only)', noRoll:true, run:(c, f, r, h) => { const x = f.foes.find(y => y.st > 0); if(!x) return; x.st = Math.max(0, x.st - 2); h.dropItem(c, I.dagger); h.say(c, `The dagger strikes ${x.n}: Stamina ${x.st}.`); }}]; },
  fightAdj(c, st, kind, x, v, f){
    if(kind === 'foe' && inv(c).includes(I.plate)) return v - 2;
    return v; },
  sectionLabel:id => String(id).replace(/[a-z]+$/, ''),
  pdfPage:(s) => s==='start' ? PG0 : PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => s==='start' ? PG0 : PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [];
    const L = spellsHeld(c), cnt = {}; for(const x of L) cnt[x] = (cnt[x] || 0) + 1;
    r.push(['Spells left', L.length ? Object.entries(cnt).map(([k, n]) => n > 1 ? `${k.replace(/ Spell$/, '')} ×${n}` : k.replace(/ Spell$/, '')).join(', ') : 'none']);
    if(+F.potDoses > 0) r.push(['Potion of Magic', `${F.potDoses} dose${+F.potDoses === 1 ? '' : 's'}: drink one after casting to keep the spell`]);
    if(F.thirst) r.push(['Thirst', '−1 Skill until you drink something']);
    if(F.mute) r.push(['Mute', 'you cannot speak: the next time spells are offered, you cannot cast one']);
    const m = []; if(F.combo) m.push('the sorcerer\'s door combination is 217'); if(F.password) m.push('the password is Scimitar');
    if(m.length) r.push(['You know', m.join('; ')]);
    return r; }
};
window.BOOKS.ff2 = book0;
})();
