const RULINGS = [
  ['Provisions', 'You may eat only where the book offers it. One Provision restores up to 4 Stamina, and you can carry at most 4 Provisions; where the book tops you up to 4, the guide sets your Provisions to 4.'],
  ['The healing balm (388)', 'While you carry it, every choice offers to use it. The guide turns to 42 and brings you back, as the book asks you to note your place. It works twice; each use restores one die plus 2 Stamina, never above your Initial Stamina.'],
  ['The silvered arrows (13)', 'You start with three. Each shot the book offers crosses one off, and the option is offered only while you have one left.'],
  ['Gems for the Arm of Telak', 'Where the book asks for "whatever gemstones you found", the gems you carry (diamond, emeralds, jets, ruby) are thrown down and marked; at 46 you may take back only one you threw.'],
  ['Lizard Men who escaped (240)', 'The book asks you to note how many of the eight pursuers escaped but does not say how many the Sabre-toothed Tiger takes. The guide counts one for the tiger: after 98, five escape; after 284, five less one for each arrow you shot.'],
  ['The battle in the copse (36)', 'The Lizard Men who escaped plus six more attack in twos against Snag, Lecarte and you. The guide has you fight a third of them (rounded up), two at a time; Snag and Lecarte deal with the rest. Before each round a die is rolled for the stray arrows: on a 6 one hits you for 1 Stamina; on a 1 it hits a Lizard Man you face.'],
  ['Two attacks (26, 207, 208)', 'A creature with two attacks is shown as two opponents sharing one Stamina, with the same Skill, as the book says.'],
  ['Mind combat (285)', 'The Guardian Spirit fights as normal, but each side adds two dice to its current Stamina instead of Skill; the lower loses 2 Stamina.'],
  ['The six rounds (99)', 'The Pterodactyl and its rider fight you together as separate opponents; if they have not killed you after six rounds, they fly away and you turn to 164.'],
  ['The symbol [**] (161)', 'The 2 Skill lost at 161 come back when you next pass the marked point in 94.']
];
const GEMS = ['Diamond', 'Emeralds', 'Jets', 'Ruby'];
const gemsHeld = c => GEMS.filter(g => hasI(c, g));
const capSt = c => { if(num(c.st) > num(c.stI)) c.st = c.stI; };
const fnx = {
  obj2(c, s, h){ const F = F0(c), n = ['o13', 'o31', 'o388'].filter(k => F[k]).length; return n >= 2 ? [to(361)] : [to(1)]; },
  eat(c, s, h){ if(num(c.prov) <= 0){ h.say(c, 'You have no Provisions to eat.'); return []; } c.prov = num(c.prov) - 1; const b = num(c.st); c.st = Math.min(num(c.stI), b + 4); h.say(c, `You eat a Provision: +${num(c.st) - b} Stamina (${c.prov} left).`); return []; },
  eatOpt(c, s, h){ return num(c.prov) > 0 ? [ch('You may rest here and eat a Provision.', ['Eat a Provision', [fn('eat')]], ['Do not eat', []])] : []; },
  provTo4(c, s, h){ if(num(c.prov) < 4){ h.say(c, `You gather Provisions: ${4 - num(c.prov)} more, up to 4.`); c.prov = 4; } return []; },
  provCap(c, s, h){ if(num(c.prov) > 4){ h.say(c, 'You can carry only 4 Provisions.'); c.prov = 4; } return []; },
  noProv(c, s, h){ if(num(c.prov) > 0) h.say(c, 'Your Provisions are lost.'); c.prov = 0; return []; },
  kit48(c, s, h){ const got = []; for(const x of ['Sword', 'Lantern, Oil and Flints', 'Rope']) if(!hasI(c, x)){ c.inv = inv(c).concat([x]); got.push(x); } if(num(c.prov) < 4){ got.push(`${4 - num(c.prov)} Provisions`); c.prov = 4; } h.say(c, got.length ? `Laskar equips you: ${got.join(', ')}.` : 'You already have everything Laskar offers.'); return []; },
  throwGems(c, s, h){ const F = F0(c), g = gemsHeld(c); g.forEach(x => { F['jw_' + x.toLowerCase()] = 1; }); c.inv = inv(c).filter(x => !GEMS.includes(x)); h.say(c, `You scatter the ${g.join(', ').toLowerCase()} across the floor.`); return []; },
  heal156(c, s, h){ const t = Math.max(num(c.st), num(c.stI) - 2); if(t > num(c.st)){ h.say(c, `You recover: Stamina ${t}.`); c.st = t; } return []; },
  balmUse(c, s, h){ const F = F0(c); F.balm = num(F.balm) + 1; capSt(c); if(F.balm >= 2){ c.inv = inv(c).filter(x => x !== 'Healing Balm'); h.say(c, 'The healing balm is used up.'); } else h.say(c, 'One use of the healing balm is left.'); return []; },
  arrows135(c, s, h){ F0(c).a135 = 0; return [fn('arr1', {i:1})]; },
  arr1(c, s, h){ const i = num(s.i); if(i > 20) return [to(89)]; return [{t:'dice', d:'1d6', k:'ar', q:`Round ${i} of 20 to reach Capra: roll one die, a 6 and an arrow hits you`}, fn('arr2', {i})]; },
  arr2(c, s, h){ if(num(F0(c).ar) === 6){ c.st = num(c.st) - 2; h.say(c, 'An arrow hits you: \u22122 Stamina.'); if(num(c.st) <= 0) return [end('dead', 'Shot down short of Capra.')]; } return [fn('arr1', {i:num(s.i) + 1})]; },
  ambush284(c, s, h){ const n = inv(c).filter(x => x === 'Silvered Arrow').length; const o = []; for(let k = 0; k <= n; k++) o.push([k ? `Shoot ${k} arrow${k > 1 ? 's' : ''}` : 'Shoot none of your arrows', [fn('amb2', {k})]]); return [ch('How many of your silvered arrows will you use, killing one Lizard Man with each?', ...o)]; },
  amb2(c, s, h){ const F = F0(c), k = num(s.k); for(let i = 0; i < k; i++){ const j = inv(c).indexOf('Silvered Arrow'); if(j >= 0) c.inv = inv(c).filter((x, n) => n !== j); } F.esc = Math.max(0, 5 - k); h.say(c, `${F.esc} of the eight Lizard Men escape.`); return []; },
  esc98(c, s, h){ F0(c).esc = 5; h.say(c, '5 of the eight Lizard Men escape.'); return []; },
  lm36(c, s, h){ const F = F0(c), n = (F.esc == null ? 5 : num(F.esc)) + 6, mine = Math.ceil(n / 3); h.say(c, `${n} Lizard Men attack: you face ${mine} of them, two at a time.`);
    const foes = []; for(let i = 1; i <= mine; i++) foes.push(foe(`Lizard Man ${i}`, 8, 7)); return [fight(foes, {mode:'all', front:2, preRoll:'arrows36', win:89, note:'Two at a time. Before each round a die for the stray arrows: a 6 hits you for 1 Stamina, a 1 hits a Lizard Man you face.'})]; },
  spiders346(c, s, h){ const n = num(F0(c).sp); c.st = num(c.st) - n; h.say(c, `${n} spider bite${n > 1 ? 's' : ''}: \u2212${n} Stamina.`); return num(c.st) <= 0 ? [end('dead', 'The hairy spiders\u2019 bites finish you.')] : []; },
  flytrap(c, s, h){ F0(c).ft = 0; return [fn('ft1', {i:1})]; },
  ft1(c, s, h){ const F = F0(c), i = num(s.i); if(i > 6){ h.say(c, `You score ${num(F.ft)} in six rounds.`); return num(F.ft) >= 20 ? [to(194)] : [end('dead', 'The Venus Fly-Trap digests you.')]; } return [{t:'dice', d:'1d6', k:'fr', q:`Round ${i} of 6: hack at the plant (${num(F.ft)} so far, 20 needed)`}, fn('ft2', {i})]; },
  ft2(c, s, h){ const F = F0(c); F.ft = num(F.ft) + num(F.fr); return [fn('ft1', {i:num(s.i) + 1})]; },
  /* fight hooks */
  wasp(c, st, f, r, h){ if(!r) return {label:'The Wasp Spider bites: roll one die for the Stamina you lose', n:1}; if(r === 'skip') return; const n = r[0]; h.chg(c, 'st', -n, {why:'the Wasp Spider\u2019s poison'}); h.say(c, `Its poison costs you ${n} Stamina.`); if(num(c.st) <= 0) return 'dead'; },
  sling(c, st, f, r, h){ if(!r) return {label:'Before the round, a die for the sling-stones: a 6 hits you', n:1}; if(r[0] === 6){ h.chg(c, 'st', -1, {why:'a sling-stone'}); h.say(c, 'A sling-stone hits you: \u22121 Stamina.'); if(num(c.st) <= 0) return 'dead'; } },
  javelin(c, st, f, r, h){ if(!r) return {label:'Before the round, a die for the rider\u2019s javelin: a 1 hits you', n:1}; if(r[0] === 1){ h.chg(c, 'st', -1, {why:'the javelin'}); h.say(c, 'The javelin hits you: \u22121 Stamina.'); if(num(c.st) <= 0) return 'dead'; } },
  arrows36(c, st, f, r, h){ if(!r) return {label:'Before the round, a die for the stray arrows: 6 hits you, 1 hits a Lizard Man', n:1};
    if(r[0] === 6){ h.chg(c, 'st', -1, {why:'a stray arrow'}); h.say(c, 'A stray arrow hits you: \u22121 Stamina.'); if(num(c.st) <= 0) return 'dead'; }
    else if(r[0] === 1){ const x = f.foes.find(z => z.st > 0); if(x){ x.st -= 1; h.say(c, `A stray arrow hits ${x.n}: \u22121 Stamina.`); if(!f.foes.some(z => z.st > 0)) return [to(89)]; } } }
};
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), note('You have your sword, hunting-knife, a strong cloak and a rucksack with 4 Provisions. There is no potion.'), to(1));
const book0 = {id:'ff:31', sys:'ff', title:'Battleblade Warrior', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice:{}, rulings:[], potion:false, prov0:4,
  kit:['Sword', 'Hunting-knife', 'Cloak', 'Rucksack'], weapon:c => hasI(c, 'Sword') || hasI(c, 'Arm of Telak') ? 'Sword' : 'Hunting-knife',
  kitText:'Your sword and hunting-knife, minimal armor, a strong cloak and a rucksack with 4 Provisions. No potion.',
  startLine:'Vymorna is falling to the Lizard Men. Your father\u2019s dream sends you east to find a weapon of Telak Swordbearer, and the book never tells you exactly what it is.',
  anyOpts(c){ if(c.g && c.g.fight) return []; const F = F0(c); return hasI(c, 'Healing Balm') && num(F.balm) < 2 ? [[`Use the healing balm (${2 - num(F.balm)} use${2 - num(F.balm) > 1 ? 's' : ''} left)`, [callTo(42)]]] : []; },
  test(c, t){ if(t === 'gems') return gemsHeld(c).length > 0; if(t === 'lightOK') return hasI(c, 'Glow-worm Globe'); },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(st && st.mental){ if(kind === 'sk') return num(c.st); if(kind === 'foe') return num(x.st); }
    if(kind === 'foeDmg' && st && st.wasp) return 0;
    if(kind === 'sk' && F.notched) return v - 1;
    return v; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = []; const a = inv(c).filter(x => x === 'Silvered Arrow').length;
    if(hasI(c, 'Father\u2019s Bow')) r.push(['Silvered arrows', String(a)]);
    if(hasI(c, 'Healing Balm')) r.push(['Healing balm', `${2 - num(F.balm)} uses left`]);
    if(F.ill161) r.push(['Headache', '\u22122 Skill until the symbol [**]']);
    if(F.notched) r.push(['Notched sword', '\u22121 Attack Strength']);
    if(F.esc != null) r.push(['Lizard Men escaped', String(F.esc)]);
    return r; }
};
window.BOOKS.ff31 = book0;
})();
