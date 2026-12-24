/* "turn to … and choose again": back to the choices of a clearing, not to its "been here before" line */
for(const [from, t] of [[34, 209], [102, 11], [137, 336], [168, 209], [74, 144], [80, 204], [119, 320], [145, 275], [188, 336], [191, 398], [374, 11], [380, 336], [387, 65], [400, 336]]){
  const s0 = S[String(t)].s[0]; if(!s0 || s0.t !== 'if') throw new Error('choose again: ' + t);
  S[t + 'a'] = {s: s0.n.slice(1)};
  const fix = a => { for(const x of a){ if(x && x.t === 'goto' && x.to === String(t)) x.to = t + 'a'; if(x && typeof x === 'object') for(const v of Object.values(x)) if(Array.isArray(v)) fix(v.flat ? v.flat(3) : v); } };
  fix(S[String(from)].s); }
const RULINGS = [
  {k:'magsw', q:'What a Magic Sword\'s Skill bonus does', a:'It adds to your Attack Strength while you fight with it (your Skill score itself never goes past its Initial value)', b:'It raises your Skill score itself', why:'The rules say Skill can never exceed its Initial value, but that a Magic Weapon may increase your Skill; sections 140, 241 and 340 give such swords.'},
  {k:'helm', q:'The Ranger\'s helmet (section 219)', a:'It raises your Initial Skill and your Skill by 1', b:'It raises only your Skill, up to its Initial value', why:'The section says it adds 1 to your Skill; the rules say Skill never goes past its Initial value. Section 87, for losing your armor, lowers the Initial score, so armor counts toward it.'},
  {k:'robbed', q:'What the Thief takes at section 17', a:'Every Spell Gem, every Amulet, the Golden Magnet, the Unicorn\'s horn and any potion; the Violet Jewel and Gold Chain stay', b:'Every Spell Gem and every item but the Brass Ring', why:'The section says your spell gems and other magic items; it does not say which items are magic.'}
];
const fnx = {
  cast(c, s, h){ if(inv(c).includes(SPELL(s.s))) h.dropItem(c, SPELL(s.s)); else h.say(c, `You have no ${SPELL(s.s)} to cast.`); return []; },
  visit(){ return []; },
  /* choose Spell Gems from the lists a wizard can give; the same spell may be chosen more than once */
  gems(c, s, h){ const k = num(s.k) || 1, L = [...s.kinds].flatMap(x => KINDS[x]);
    if(k > s.n) return [];
    return [ch(`Choose Spell Gem ${k} of ${s.n}:`, ...L.map(x => [x, [item(SPELL(x)), fn('gems', {n:s.n, kinds:s.kinds, k:k + 1})]]))]; },
  initUp(c, s, h){ const a = s.a;
    if(a === 'sk' && h.rul(c, 'helm') === 'b') return [sk(s.n, 'the Ranger\u2019s helmet')];
    c[a + 'I'] = num(c[a + 'I']) + s.n; h.say(c, `Your Initial ${a === 'sk' ? 'Skill' : a === 'lk' ? 'Luck' : 'Stamina'} is now ${c[a + 'I']}.`);
    return [{t:a, n:s.n, why:'a higher Initial score'}]; },
  loseArmour(c, s, h){ h.dropItem(c, I.chainmail); c.skI = Math.max(1, num(c.skI) - 2); h.say(c, `Without your armor your Initial Skill is ${c.skI}.`); return [sk(-2, 'shedding your armor')]; },
  skNext(c, s, h){ F0(c)._skNext = num(F0(c)._skNext) + s.n; h.say(c, `Your Skill is ${s.n} for your next fight only.`); return []; },
  curse(c, s, h){ return [{t:'stD', d:'1d6', why:'the Curse on yourself', q:'The Curse: roll one die for the Stamina you lose'}]; },
  halfSt(c, s, h){ const n = Math.floor(num(c.st) / 2); return [st(-n, 'Grimslade\u2019s spell of weakness')]; },
  leeches(c, s, h){ const r = h.roll(2), n = Math.min(r[0], r[1]); h.rec('Leeches: you lose the lower of two dice', r, 6, 0, `−${n} Stamina`); return [st(-n, 'the Leeches')]; },
  jump(c, s, h){ const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.st); h.rec(s.q, r, 6, 0, ok ? 'you make it' : 'you fall short'); return ok ? s.y : s.n; },
  robbed(c, s, h){ const L = h.rul(c, 'robbed') === 'b' ? inv(c).filter(x => x !== 'Brass Ring') : MAGIC(c); for(const x of L) h.dropItem(c, x); h.say(c, L.length ? `Gone: ${L.join(', ')}.` : 'You had nothing magic for him to take.'); return []; },
  /* lose any two items but the Brass Ring */
  lose2(c, s, h){ const k = num(s.k) || 1, L = [...new Set(inv(c).filter(x => x !== 'Brass Ring'))]; if(k > 2 || !L.length) return [];
    return [ch(`The Thief took two of your things: choose ${k === 1 ? 'the first' : 'the second'}.`, ...L.map(x => [x, [drop(x), fn('lose2', {k:k + 1})]]))]; },
  wager(c, s, h){ const L = [...new Set(TRADE(c).concat(inv(c).includes(I.chain) ? [] : []))]; if(!L.length) return [to(180)];
    return [ch('Give the Brigand Leader one gem, jewel or magical artifact:', ...L.map(x => [x, [drop(x), flag('brigandFriends'), to(19)]]))]; },
  halicar(c, s, h){ const k = num(s.k), L = [...new Set(inv(c).filter(x => [I.jewel, I.chain, I.magnet, I.horn, ...AMULETS].includes(x)))];
    if(k >= 3 || !L.length) return [to(343)];
    return [ch(`Halicar will trade a Neutral Spell Gem for each of these (${3 - k} more at most):`, ...L.map(x => [`Trade the ${x}`, [drop(x), ch('Which Neutral spell?', ...KINDS.N.map(y => [y, [item(SPELL(y)), fn('halicar', {k:k + 1})]]))]]), ['Trade nothing more and leave', 343])]; },
  restoreOne(c, s, h){ return [ch('The potion restores one score to its Initial value. Which one will it be?', ['Skill', [item('Potion of Skill')]], ['Stamina', [item('Potion of Stamina')]], ['Luck', [item('Potion of Luck')]])]; },
  payAmulets(c, s, h){ const L = AMULETS.filter(x => inv(c).includes(x)); for(const x of L) h.dropItem(c, x); return [gold(500 * L.length, 'Grimslade\u2019s payment')]; },
  keep(c, s, h){ const F = F0(c); F.kept = F.kept || {}; F.kept[s.k] = (F._foeSts || []).slice(); return []; },
  bearAgain(c, s, h){ const F = F0(c); if(F.kept && F.kept.bear) F.kept.bear = F.kept.bear.map(x => Math.min(8, x + 1)); return []; },
  statueAfter(c, s, h){ const lost = num(F0(c).statueSt) - num(c.st); h.say(c, lost <= 0 ? 'You were not wounded in the fight.' : `You lost ${lost} Stamina in the fight.`); return [to(lost <= 0 ? 241 : lost <= 5 ? 193 : 326)]; }
};
const fnDice = {
  leeches:() => ['Leeches: roll two dice', 2, 'You lose the lower of the two'],
  jump:(c, s) => [s.q, 2, `Stamina ${num(c.st)}`]
};
const book0 = {id:'ff:8', sys:'ff', title:'Scorpion Swamp', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice, rulings:RULINGS,
  prov0:0, gold0:0, kit:['Chainmail', 'Backpack', 'Brass Ring'], potion:false,
  kitText:'You start with a sword, chainmail, a backpack and the Brass Ring. No Provisions, no potion and no gold: the wizards of the book give you Spell Gems.',
  startLine:'You set off west towards Scorpion Swamp.',
  test(c, t){ let m;
    if((m = t.match(/^spell:(.+)$/))) return inv(c).includes(SPELL(m[1]));
    if(t === 'anyspell') return inv(c).some(x => / Spell$/.test(x));
    if((m = t.match(/^(e320|e144|e28):(\w+)$/))) return m[2] === 'any' ? !!F0(c)[m[1]] : F0(c)[m[1]] === m[2];
    if(t === 'amulet') return amCount(c) > 0;
    if(t === 'am0') return amCount(c) === 0;
    if(t === 'am12') return amCount(c) >= 1 && amCount(c) <= 2;
    if(t === 'am3') return amCount(c) >= 3; },
  use:{
    'Skill Spell':{fight:false, x:'You cast a Skill Spell', fn:(c, H) => H.chg(c, 'sk', Math.ceil(+c.skI / 2), {why:'the Skill Spell'})},
    'Stamina Spell':{fight:false, x:'You cast a Stamina Spell', fn:(c, H) => H.chg(c, 'st', Math.ceil(+c.stI / 2), {why:'the Stamina Spell'})},
    'Luck Spell':{fight:false, x:'You cast a Luck Spell', fn:(c, H) => H.chg(c, 'lk', Math.ceil(+c.lkI / 2), {why:'the Luck Spell'})},
    'Potion of Skill':{fight:false, x:'You drink the Mistress of Birds\u2019 potion', fn:(c, H) => H.chg(c, 'sk', Math.max(0, +c.skI - +c.sk), {why:'the potion'})},
    'Potion of Stamina':{fight:false, x:'You drink the Mistress of Birds\u2019 potion', fn:(c, H) => H.chg(c, 'st', Math.max(0, +c.stI - +c.st), {why:'the potion'})},
    'Potion of Luck':{fight:false, x:'You drink the Mistress of Birds\u2019 potion', fn:(c, H) => H.chg(c, 'lk', Math.max(0, +c.lkI - +c.lk), {why:'the potion'})}
  },
  fightStart(c, st, f, h){ const F = F0(c);
    if(st.kept && F.kept && F.kept[st.kept]) f.foes.forEach((x, i) => { const v = F.kept[st.kept][i]; if(v != null) x.st = v; });
    if(st.track) F[st.track] = num(c.st);
    for(const x of f.foes){
      if(x.n === 'Master of Wolves' && F.mwSlash){ x.st = Math.max(1, x.st - 2); delete F.mwSlash; h.say(c, 'Your first slash took 2 from his Stamina.'); }
      if(x.n === 'Grimslade' && F.gWound){ x.st = Math.max(1, x.st - 2); delete F.gWound; h.say(c, 'Your quick blow took 2 from his Stamina.'); } } },
  fightAdj(c, st, kind, x, v, f){ return v; },
  sectionLabel:id => String(id).replace(/[a-z]+$/, ''),
  pdfPage:(s) => s==='start' ? PG0 : PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => s==='start' ? PG0 : PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [];
    const L = inv(c).filter(x => / Spell$/.test(x)), cnt = {}; for(const x of L) cnt[x] = (cnt[x] || 0) + 1;
    r.push(['Spell Gems', L.length ? Object.entries(cnt).map(([k, n]) => n > 1 ? `${k.replace(/ Spell$/, '')} ×${n}` : k.replace(/ Spell$/, '')).join(', ') : 'none']);
    r.push(['Patron', F.pSel ? 'Selator: bring back an Antherica berry' : F.pGrim ? 'Grimslade: bring back three or more Amulets' : F.pPoom ? 'Poomchukker: find the way north to Willowbend' : 'none yet']);
    return r; }
};
window.BOOKS.ff8 = book0;
})();
