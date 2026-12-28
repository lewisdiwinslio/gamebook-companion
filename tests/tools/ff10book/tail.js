const FOODS = [['Bread', 2], ['Cakes', 2], ['Dried meats', 1], ['Dried fish', 1], ['Cheese', 1], ['Fruit', 0], ['Red wine', 0], ['White wine', 0]];
const SUB10 = {61:51, 320:310};
const fnx = {
  /* FEAR goes up toward the most you can bear; at that number you are frightened to death. It never goes below 0. */
  fear(c, s, h){ const F = h.F(c), max = +F.fearMax || 12, old = +F.fear || 0, v = Math.max(0, old + s.n);
    if(s.n < 0 && old === 0){ h.say(c, 'Your Fear is already 0.'); return []; }
    F.fear = v; h.say(c, `Fear ${old} → ${v} of ${max}${s.why ? ' · ' + s.why : ''}.`);
    return v >= max ? [end('dead', 'Your Fear has reached ' + max + ': you are frightened to death.')] : []; },
  /* a WEAPON adds its points to your Starting Skill (Initial − 3), never above your Initial Skill */
  arm(c, s, h){ const atk = Math.min(0, -3 + s.b); h.say(c, `${s.w}: a WEAPON worth +${s.b} Skill${atk === 0 ? ', which brings your Skill up to its Initial level' : ''}.`);
    return [{t:'wpnAdd', w:{n:s.w, atk}}]; },
  skTest(c, s, h){ const r = h.roll(2), t = r[0] + r[1], k = +c.skI || +c.sk; h.rec(s.q || 'Two dice against your Skill', r, 6, 0, t <= k ? 'not over your Skill' : 'over your Skill'); h.say(c, `You roll ${t} against your Initial Skill of ${k}.`); return [to(t <= k ? s.y : s.n)]; },
  slow(c, s, h){ return [ch(`Orville's letter is ${s.letter}. Write down the first word it brings to mind that has to do with the house, straight away.`, ['You wrote it at once', [to(s.next)]], ['You were slow: Dirk tightens the rack (lose 1 Stamina)', [st(-1, 'the rack'), to(s.next)]])]; },
  word(c, s, h){ const F = h.F(c); if(s.first) F.score = 0;
    return [ch(s.q + ` (score so far: ${+F.score || 0})`, ...s.w.map(([w, p]) => [`${w}: ${p} points`, [{t:'count', k:'score', n:p}, to(s.next)]]), ['Some other word: no points', [to(s.next)]])]; },
  wordTotal(c, s, h){ const n = +h.F(c).score || 0; h.say(c, `Your score: ${n} points.`); return [to(n >= 12 ? 265 : n >= 8 ? 157 : 176)]; },
  pantry(c, s, h){ const F = h.F(c), got = F.food || (F.food = []);
    const left = FOODS.filter(([n]) => !got.includes(n));
    return [ch(got.length ? 'Taken so far: ' + got.join(', ') + '. Anything else?' : 'What will you take?', ...left.map(([n]) => [n, [fn('pick', {x:n}), fn('pantry')]]), got.length ? ['That is all', [to(227)]] : null)]; },
  pick(c, s, h){ const F = h.F(c); (F.food = F.food || []).push(s.x); return []; },
  food(c, s, h){ const F = h.F(c), got = F.food || [], out = []; let g = 0;
    for(const [n, v] of FOODS) if(got.includes(n)) g += v;
    if(g) out.push(st(g, 'the food you ate'));
    if(got.some(n => /wine/i.test(n))) out.push(sk(-1, 'the wine'), fn('fear', {n:-2, why:'Dutch courage'}));
    if(got.includes('Cheese') || got.includes('White wine')) out.push(to(172));
    else if(got.includes('Dried fish') || got.includes('Red wine')) out.push(to(84));
    else out.push(to(36));
    delete F.food; return out; },
  dogs78(c, s, h){ const F = h.F(c), o = {win:383}; if(F.fallen){ o.youPhase = {rounds:4, mod:-2}; o.note = 'You have fallen: −2 to your Attack Strength for the first four Attack Rounds.'; } delete F.fallen;
    return [fight([foe('Second Great Dane', 6, 6), foe('Third Great Dane', 6, 5)], o)]; },
  hunch56(c, s, h){ const F = h.F(c), v = 7 - (F.surprise ? 2 : 0); if(F.surprise) h.say(c, 'Your surprise attack: the Hunchback starts on 5 Stamina.'); delete F.surprise;
    return [fight(foe('Hunchback', 7, v), {rounds:3, after:72, win:72, onRound:'keep', keepK:'hunch', note:'After three Attack Rounds, turn to 72.'})]; },
  resume(c, s, h){ const F = h.F(c); let v = F['fs_' + s.k]; v = v == null ? s.st : +v;
    if(s.hit){ v -= s.hit; h.say(c, `${s.n} −${s.hit} for ${s.why}: Stamina ${Math.max(0, v)}.`); }
    const win = s.after || [to(s.win)];
    if(v <= 0){ h.say(c, `${s.n} is beaten.`); return win; }
    return [fight(foe(s.n, s.sk, v), {win, onRound:'keep', keepK:s.k})]; },
  keep(c, st, f){ const x = f.foes[0]; if(x) F0(c)['fs_' + st.keepK] = Math.max(0, x.st); },
  ghoul2(c, s, h){ const v = F0(c).fs_ghoul == null ? 7 : +F0(c).fs_ghoul;
    if(v <= 0) return [to(29)];
    return [fight(foe('Ghoul', 8, v), {loseWounds:2, lose:[end('dead', 'The Ghoul wounds you a fourth time and you are paralysed.')], win:29, note:'Two more wounds from the Ghoul and you are paralysed and die.'})]; },
  /* Section 9: each Fire Sprite wound costs 3 Stamina in all, or you may Test your Luck (Lucky: no damage; Unlucky: 4 in all) */
  sprite(c, st, f, r, h){
    if(r == null){ if(f.last) f.last.luck = true; return {label:'Test your Luck: is the Sprite\'s flame put out?', n:2, hint:'Lucky: no Stamina lost for this wound. Unlucky: 4 lost in all.', skip:'Do not test: the flame burns you (3 lost in all)'}; }
    if(r === 'skip'){ h.chg(c, 'st', -1, {why:'the Sprite\'s flame'}); return num(c.st) <= 0 ? 'dead' : null; }
    const t = r[0] + r[1], ok = t <= +c.lk; h.chg(c, 'lk', -1, {why:'testing your Luck'});
    if(ok){ h.chg(c, 'st', 2, {why:'Lucky: you put out the flame'}); return null; }
    h.chg(c, 'st', -2, {why:'Unlucky: the flame burns you'}); return num(c.st) <= 0 ? 'dead' : null; },
  /* the old woman's hint: under the cellar stairs, deduct 10 from the section you are on */
  sub10(c, s, h){ const n = parseInt(c.g.sec, 10), t = SUB10[n];
    if(t) return [call(t)];
    return [note(`Section ${n - 10} does not follow on from here: you find no secret door.`)]; }
};
const num = v => +v || 0;
const fnDice = { skTest:(c, s) => [s.q || 'Roll two dice against your Skill', 2, 'Initial Skill ' + (+c.skI || +c.sk)] };
const RULINGS = [
  {k:'kris', q:'What the Kris knife adds in a fight', a:'It is a blade like the other knives (Skill back up to Initial), and a fight\'s own Kris bonus (+3 against the Earl and Franklins, +6 against the Demon) comes on top', b:'It adds only the fight\'s own bonus, counted from your unarmed Starting Skill', why:'Section 35 does not call the Kris a WEAPON or give it points; sections 30, 336 and 109 add 3 or 6 to your Skill when you use it.'}
];
const book0 = {id:'ff:10', sys:'ff', title:'House of Hell', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice, rulings:RULINGS,
  w0:null, prov0:0, gold0:0, kit:[], potion:false,
  noWeapon:c => -3, bareLabel:'your bare hands',
  weapon:c => wield(c) || 'None: you are unarmed (Skill −3)',
  kitText:'You start with no weapon, no Provisions and no potion. Unarmed, your Skill in a fight is your Initial Skill − 3 (your Starting Skill). Rolls against your Skill use your Initial Skill.',
  setupText:'Roll your Skill, Stamina and Luck as the book\'s rules say: Skill is one die + 6, Stamina two dice + 12, Luck one die + 6. You also roll one die + 6 for the most Fear you can bear.',
  startLine:'Your car is in a ditch in the storm; you climb the steps of the old house.',
  onRoll(c){ const F = F0(c); F.fearMax = 1 + Math.floor(Math.random() * 6) + 6; F.fear = 0; },
  begin(c){ const F = F0(c); if(!F.fearMax){ F.fearMax = 1 + Math.floor(Math.random() * 6) + 6; } if(F.fear == null) F.fear = 0; },
  setupRows(c){ const F = F0(c); return F.fearMax ? [['Most Fear', F.fearMax + ' (Fear starts at 0; you are frightened to death if it reaches ' + F.fearMax + ')']] : []; },
  test(c, t){ if(t === 'key') return inv(c).includes(I.golden) || inv(c).includes(I.iron27);
    if(t === 'kris') return wield(c) === I.kris;
    if(t === 'blade') return [c.sorW].concat(c.sorWs || []).some(w => w && w.n !== I.branch); },
  onEnter(c, id){ const F = F0(c), p = c.g.prev;
    if(id === '353') F.drawFromStudy = p === '54' ? 1 : 0;
    if(id === '195') F.studyFromDraw = p === '218' ? 1 : 0;
    return []; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start' || !F0(c).sub10) return [];
    return [['Deduct 10 from this section, as the old woman told you…', [fn('sub10')]]]; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk'){ const k = wield(c) === I.kris; let d = 0;
      if(k && ((F.rul || {}).kris || 'a') === 'b') d -= 3;
      if(k && st.kris) d += st.kris;
      return v + d; }
    if(kind === 'foeDmg' && v > 0 && +F.heal > 0){ F.heal = +F.heal - 1; return 0; }
    return v; },
  sectionLabel:id => String(id).replace(/[a-z]+$/, ''),
  pdfPage:(s) => s==='start' ? 17 : PG[parseInt(s, 10)] || 22,
  pdfEnd:(s) => s==='start' ? 20 : PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || 22,
  pdfPages:[222],
  statusLines(c){ const F = F0(c), r = [];
    if(F.fearMax) r.push(['Fear', `${+F.fear || 0} of ${F.fearMax}`]);
    if(+F.heal > 0) r.push(['Healing liquid', `the next ${F.heal} wound${+F.heal === 1 ? '' : 's'} cost no Stamina`]);
    const m = []; if(F.mordana) m.push('"Mordana in Abaddon" (her name: turn to 88 when asked)'); if(F.sub10) m.push('under the cellar stairs, deduct 10 from the section'); if(F.goathead) m.push('the old password was Goathead'); if(F.pwHint) m.push('the new password is the house\'s name, mixed up'); if(F.pravemi) m.push('Shekou says the password is Pravemi');
    if(m.length) r.push(['You know', m.join('; ')]);
    return r; }
};
window.BOOKS.ff10 = book0;
})();
