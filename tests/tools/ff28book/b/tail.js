const hasI = (c, n) => inv(c).includes(n);
const RULINGS = [
  ['Power', 'Rolled at the start: two dice plus 6. It may rise above its Initial score. Each spell costs 1 Power, and spells are offered only where the book offers them; after you enter the blighted forest (259) you can cast none.'],
  ['Dream combat', 'Roll two dice each round: 2-7 and the foe takes 2 from your Power, 8-12 and you take 2 from its Power, until one of you reaches zero. Where the book says to restore your Power afterwards, the guide does so.'],
  ['Flipping between worlds', 'Inside Ishtra\u2019s domain a real-world paragraph marked * lets you flip to the dream world (the paragraph number less 20), and a dream paragraph marked # lets you flip to the real world (the number plus 50). The guide offers these flips beside the book\u2019s own choices.'],
  ['Two paragraphs numbered 2', 'The book prints two paragraphs numbered 2. The second, the Goblin and the rumour about the ale, is the one reached from 170; the guide calls it 2b.'],
  ['Provisions', 'You start with none. When the book tells you to note a paragraph and go to 50 to forage, the guide returns you to that paragraph afterwards.'],
  ['The Pixies\u2019 net (109)', 'If you chose the net, you may use it once in any fight to win it outright.']
];
const pwNow = c => num(F0(c).pw);
const say = (h, c, x) => h.say(c, x);
const fnx = {
  pwRoll(c, s, h){ return [{t:'dice', d:'2d6', k:'pwr', q:'Roll two dice for your Power (add 6)'}, fn('pwSet')]; },
  pwSet(c, s, h){ const F = F0(c); F.pw = F.pwI = 6 + num(F.pwr); h.say(c, `Power ${F.pw}.`); return []; },
  pwChg(c, s, h){ const F = F0(c); F.pw = Math.max(0, pwNow(c) + num(s.n)); h.say(c, `Power ${num(s.n) >= 0 ? '+' : ''}${s.n}${s.why ? ' (' + s.why + ')' : ''}: ${F.pw}.`); return []; },
  dream(c, s, h){ const F = F0(c); if(F.dPre == null) F.dPre = pwNow(c); F.dFoe = s.p === 'same' ? pwNow(c) : num(s.p); h.say(c, `Dream combat with the ${s.foe}: its Power ${F.dFoe}, yours ${pwNow(c)}.`); return [fn('dream1', s)]; },
  dream1(c, s, h){ return [{t:'dice', d:'2d6', k:'dr', q:`Dream combat with the ${s.foe} (its Power ${num(F0(c).dFoe)}, yours ${pwNow(c)}): 2-7 it hurts you, 8-12 you hurt it`}, fn('dream2', s)]; },
  dream2(c, s, h){ const F = F0(c); if(num(F.dr) <= 7){ F.pw = Math.max(0, pwNow(c) - 2); h.say(c, `The ${s.foe} takes 2 of your Power: ${F.pw}.`); } else { F.dFoe = num(F.dFoe) - 2; h.say(c, `You take 2 of its Power: ${Math.max(0, F.dFoe)}.`); }
    if(num(F.dFoe) <= 0) return [to(s.y)]; if(pwNow(c) <= 0) return [to(s.n)]; return [fn('dream1', s)]; },
  dreamEnd(c, s, h){ const F = F0(c); if(F.dPre == null) return []; const pre = num(F.dPre), cur = pwNow(c); delete F.dPre;
    F.pw = s.half ? cur + Math.floor((pre - cur) / 2) : pre + (s.win ? 1 : 0) - (s.minus ? 1 : 0); h.say(c, `Your Power returns to ${F.pw}.`); return []; },
  morpheus(c, s, h){ const F = F0(c); F.mI = 0; F.mWon = 0; F.mStart = pwNow(c); return [fn('morph1')]; },
  morph1(c, s, h){ const F = F0(c), M = [['Harpy', 10], ['Clawbeast', 12], ['Wraith', 14]], i = num(F.mI);
    if(i >= 3){ return [to(num(F.mWon) ? 364 : '73d')]; } F.mPre = pwNow(c); F.dFoe = M[i][1]; return [fn('dream1', {foe:M[i][0], y:'morphW', n:'morphL'})]; },
  morph2(c, s, h){ const F = F0(c); if(s.w) F.mWon = num(F.mWon) + 1; F.pw = Math.max(0, num(F.mPre) - 1); F.mI = num(F.mI) + 1; h.say(c, `Your Power is restored to 1 less than before that fight: ${F.pw}.`); return [fn('morph1')]; },
  morph(c, s, h){ const F = F0(c); F.dPre = F.mStart != null ? F.mStart : pwNow(c); delete F.mStart; F.dFoe = MORPH_P; return [fn('duel1', {foe:'Morpheus', sk:MORPH_SK, y:343, n:'364d', stop:250})]; },
  duel(c, s, h){ const F = F0(c); F.dFoe = num(s.p); return [fn('duel1', s)]; },
  duel1(c, s, h){ const F = F0(c); const o = [{t:'dice', d:'2d6', k:'dA', q:`${s.foe} (Skill ${s.sk}, Power ${num(F.dFoe)}): roll for its Attack Strength`}, {t:'dice', d:'2d6', k:'dB', q:`Your Attack Strength (Skill ${num(c.sk)}, Power ${pwNow(c)})`}, fn('duel2', s)];
    if(s.stop && num(F.dFoe) <= 2 && num(F.dFoe) > 0) return [ch(`${s.foe} is down to ${num(F.dFoe)} Power.`, ['Stop fighting him now', [to(s.stop)]], ['Finish him off', o])]; return o; },
  duel2(c, s, h){ const F = F0(c), a = num(F.dA) + num(s.sk), b = num(F.dB) + num(c.sk);
    if(b > a){ F.dFoe = num(F.dFoe) - 2; h.say(c, `${b} beats ${a}: ${s.foe} loses 2 Power (${Math.max(0, F.dFoe)}).`); } else if(a > b){ F.pw = Math.max(0, pwNow(c) - 2); h.say(c, `${a} beats ${b}: you lose 2 Power (${F.pw}).`); } else h.say(c, `${a} each: no blow lands.`);
    if(num(F.dFoe) <= 0) return [to(s.y)]; if(pwNow(c) <= 0) return [to(s.n)]; return [fn('duel1', s)]; },
  angaroc(c, s, h){ F0(c).ang = 0; return [fn('ang1', s)]; },
  ang1(c, s, h){ return [{t:'dice', d:'2d6', k:'ag', q:`The Angaroc drains you (Power ${pwNow(c)}): 2-7 lose 2 Power; 8-12 three times running and you may escape`}, fn('ang2', s)]; },
  ang2(c, s, h){ const F = F0(c); if(num(F.ag) <= 7){ F.ang = 0; F.pw = Math.max(0, pwNow(c) - 2); h.say(c, `Power ${F.pw}.`); if(F.pw <= 0) return [to('85d')]; } else { F.ang = num(F.ang) + 1; h.say(c, `${F.ang} in a row.`); if(F.ang >= 3) return [to(s.y)]; } return [fn('ang1', s)]; },
  chasms(c, s, h){ F0(c).chI = 1; return [fn('ch1', s)]; },
  ch1(c, s, h){ const i = num(F0(c).chI); if(i > 6) return [to(s.y)]; return [{t:'dice', d:'1d6', k:'chr', q:`Chasm ${i} of 6: a ${i} and you fall`}, fn('ch2', s)]; },
  ch2(c, s, h){ const F = F0(c); if(num(F.chr) === num(F.chI)) return [to(s.n)]; F.chI = num(F.chI) + 1; return [fn('ch1', s)]; },
  eagle(c, s, h){ F0(c).eg = 0; return [fn('eg1', s)]; },
  eg1(c, s, h){ return [{t:'dice', d:'1d6', k:'egr', q:`The eagle swoops (Power ${pwNow(c)}): 1-2 lose 3 Power, 3-4 dodge, 5-6 flames (twice running and it gives up)`}, fn('eg2', s)]; },
  eg2(c, s, h){ const F = F0(c), r = num(F.egr); if(r <= 2){ F.eg = 0; F.pw = Math.max(0, pwNow(c) - 3); h.say(c, `Power ${F.pw}.`); if(F.pw <= 0) return [to('213d')]; } else if(r <= 4){ F.eg = 0; } else { F.eg = num(F.eg) + 1; if(F.eg >= 2) return [to(s.y)]; } return [fn('eg1', s)]; },
  parasites(c, s, h){ return [{t:'dice', d:'2d6', k:'paA', q:'Roll two dice for the parasites'}, {t:'dice', d:'2d6', k:'paB', q:'Roll two dice for yourself'}, fn('pa2', s)]; },
  pa2(c, s, h){ const F = F0(c), a = num(F.paA), b = num(F.paB); if(a === b){ h.say(c, 'Equal: roll again.'); return [fn('parasites', s)]; } return [to(a > b ? s.n : s.y)]; },
  dbl(c, s, h){ return [{t:'dice', d:'1d6', k:'d1', q:'Roll two dice until you roll a double: first die'}, {t:'dice', d:'1d6', k:'d2', q:'Second die'}, fn('dbl2')]; },
  dbl2(c, s, h){ const F = F0(c); if(num(F.d1) === num(F.d2)) return [to(11 * num(F.d1))]; h.say(c, 'Not a double: roll again.'); return [fn('dbl')]; },
  foodAdd(c, s, h){ c.prov = num(c.prov) + num(F0(c).food); h.say(c, `You gather ${num(F0(c).food)} meals of Provisions.`); return []; },
  wetFood(c, s, h){ const n = num(F0(c).wet) <= 3 ? 1 : 2; c.prov = Math.max(0, num(c.prov) - n); h.say(c, `The dunking ruins ${n} meal${n > 1 ? 's' : ''} of Provisions.`); return []; },
  pixieItem(c, s, h){ return []; },
  scorpions(c, s, h){ const n = num(F0(c).lost); F0(c).lost = 0; const o = []; for(let i = 0; i < n; i++) o.push(ch(`Poison from lost round ${i + 1} of ${n}.`, ['Cut it out with your blade (2 Stamina)', [st(-2, 'cutting out the poison')]], ['Search for Alaba root (1 Luck)', [lk(-1, 'searching for Alaba root')]])); return o; },
  running(c, s, h){ F0(c).runI = 0; return [fight([foe('First Dark Elf', 8, 6), foe('Second Dark Elf', 7, 6), foe('Third Dark Elf', 7, 8), foe('Fourth Dark Elf', 8, 7), foe('Fifth Dark Elf', 6, 6), foe('Sixth Dark Elf', 6, 8)], {onRound:'runHook', win:s.y, note:'If a fight lasts longer than four Attack Rounds, the next Dark Elf arrives and strikes you for 2 Stamina each further round.'})]; },
  artefacts(c, s, h){ const tot = inv(c).reduce((a, x) => { const m = String(x).match(/\((\d+)\)/); return a + (m ? +m[1] : 0); }, 0) + (hasI(c, 'Lump of Ice') && F0(c).ice33 ? 33 : 0);
    F0(c).artTot = tot; return [{t:'num', q:'Add the numbers of all your numbered artefacts and turn to that paragraph', min:1, max:400, k:'artA', btn:'Turn to it', simAns:tot}, fn('art2', s)]; },
  art2(c, s, h){ const F = F0(c); return num(F.artA) === s.y && num(F.artTot) === s.y ? [to(s.y)] : [note('That paragraph does not make sense here.'), to(s.n)]; },
  riddle(c, s, h){ return [{t:'num', q:s.q, min:1, max:400, k:s.k, btn:'Turn to it', simAns:s.ok}, fn('riddle2', {k:s.k, ok:s.ok, bad:s.bad})]; },
  riddle2(c, s, h){ return num(F0(c)[s.k]) === s.ok ? [to(s.ok)] : [to(s.bad)]; },
  robbed(c, s, h){ c.prov = 0; c.gold = 0; c.inv = inv(c).filter(x => !/Crystal Ball|Talisman|Emerald|Green Globe/.test(x)); h.say(c, 'She takes your food, your gold, and anything of value she finds.'); return []; },
  bhorket(c, st, f, h){ const F = F0(c); if(f.last && f.last.t === 'wound'){ F.bh = num(F.bh) + 1; if(F.bh === 2){ c.st = num(c.st) - 1; h.say(c, 'Two rounds running: you tumble down the slope, 1 extra Stamina.'); } } else F.bh = 0; },
  lostCount(c, st, f, h){ if(f.last && f.last.t === 'wound') F0(c).lost = num(F0(c).lost) + 1; },
  ogreDbl6(c, st, f, h){ const x = f.foes[0], r = f.fd && f.fd[x.id]; if(r && r.length === 2 && r[0] === 6 && r[1] === 6){ h.say(c, 'The Ogre rolls a double 6 and knocks you off the boat.'); return [to(262)]; } },
  weevil(c, st, f, h){ if(f.last && f.last.t === 'hit'){ const r = 1 + Math.floor(Math.random() * 6); if(r <= 3){ f.foes[0].st += 1; h.say(c, `His armour takes the blow (${r}): only 1 Stamina.`); } } },
};
const MORPH_SK = 8, MORPH_P = 20;
const fightRun = {
  running(c, st, f, h){ const F = F0(c), i = f.foes.findIndex(y => y.st > 0); if(i !== F.runI){ F.runI = i; F.runR = 0; } F.runR = num(F.runR) + 1; if(F.runR > 4 && i >= 0 && i < f.foes.length - 1){ c.st = num(c.st) - 2; h.say(c, 'The next Dark Elf strikes you: 2 Stamina.'); } }
};
const hooks = {runHook:fightRun.running};
const HERB = 4;
def('morphW', fn('morph2', {w:1}));
def('morphL', fn('morph2', {w:0}));
def('73d', end('dead', 'Your Power drains away in the cave of nightmares.'));
def('364d', end('dead', 'Morpheus absorbs you.'));
def('85d', end('dead', 'The Angaroc drains the last of your Power.'));
def('213d', end('dead', 'The eagle carries off the salamander.'));
def(73, ch('Your Power drains away in the cave of nightmares.', ['Struggle on in the real world', '73d']));
const FLIP = {};
for(const k of [54, 68, 73, 78, 84, 100, 179, 228, 237, 317, 333, 348, 351, 362, 381, 388]) FLIP[k] = k - 20;
for(const k of [80, 134, 139, 205, 208, 224, 231, 238]) FLIP[k] = k + 50;
for(const k in FLIP){ const sec = S[k]; if(!sec || !S[FLIP[k]]) continue; const dream = FLIP[k] < k; const opt = [dream ? `Flip to the dream world (turn to ${FLIP[k]})` : `Flip to the real world (turn to ${FLIP[k]})`, [to(FLIP[k])]];
  const last = sec.s[sec.s.length - 1]; if(last && last.t === 'choose') last.o.push(opt); else if(last && last.t === 'end'){ sec.s[sec.s.length - 1] = ch(last.x, ['Accept your fate', [last]], opt); } else sec.s.push(ch('You may flip between worlds here.', ['Go on', []], opt)); }
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), note('You have your sword Telessa, leather armor and a backpack, no Provisions, and one potion. Roll for your Power. You go back to sleep, to see what the dream holds.'), fn('pwRoll'), to(1));
const book0 = {id:'ff:28', sys:'ff', title:'Phantoms of Fear', series:'Fighting Fantasy', start:'start', S, fn:Object.assign(fnx, hooks), fnDice:{}, rulings:[], eatAny:4, potDoses:1,
  prov0:0, kit:['Leather Armor', 'Backpack'], kitText:'Your sword Telessa, leather armor and a backpack; no Provisions. Choose one potion. Roll for Power when you begin (two dice plus 6).',
  startLine:'A dream wakes you in your hut deep in Affen Forest: the Demon Prince Ishtra is gathering an army beneath the forest.',
  use:{'Pouch of Herbs':{fight:false, x:'You take one dose of the medicinal herbs', st:3, keep:'Pouch of Herbs (last dose)'}, 'Pouch of Herbs (last dose)':{fight:false, x:'You take the last dose of the herbs', st:3}},
  test(c, t){ const F = F0(c); if(t === 'fbHit') return num(F.fb) < num(c.sk); if(t === 'r3st') return num(F.r3) <= num(c.st); if(t === 'pwUp') return pwNow(c) > num(F.pwI); },
  fightActs(c, st, f){ return hasI(c, 'Net') ? [{label:'Throw the Pixies\u2019 net (wins this fight; the net is then spent)', noRoll:true, run:(c, f, r, H) => { H.dropItem(c, 'Net'); f.foes.forEach(x => { x.st = 0; }); return st.win || []; }}] : []; },
  fightStart(c, st, f, h){ if(st.firstSk) f._firstSk = st.firstSk; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk'){ if(F.blunt && !F.axe) v -= 1; if(st && st.hatchet && hasI(c, 'Hatchet')) v += 1; }
    if(kind === 'foe' && f && f._firstSk && num(f.rnd) <= 1) v = f._firstSk;
    return v; },
  pdfPage:(s) => s==='start' ? PG0 : PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => s==='start' ? PG0 : PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [];
    r.push(['Power', `${pwNow(c)} (Initial ${num(F.pwI)})`]);
    if(F.noSpells) r.push(['Spells', 'none can be cast here']);
    if(F.eric) r.push(['Companion', 'Eric Rune-axe']);
    return r; }
};
window.BOOKS.ff28 = book0;
})();
