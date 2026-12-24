/* ---------- the book's own procedures ---------- */
const PG = __PG__;
/* where the labyrinth ends: once you are out, the dark no longer counts against you */
const EXITS = ['36', '65', '74', '224', '254', '322', '362', '413', '199', '216'];
const BOX = {1:{att:'head', def:'body'}, 2:{att:'groin', def:'groin'}, 3:{att:'groin', def:'groin'}, 4:{att:'body', def:'head'}, 5:{att:'body', def:'head'}, 6:{att:'body', def:'head'}};
const DMG = {body:1, groin:2, head:3};
const rul = (c, k) => ((c.sf.rul || {})[k] || 'a');
const FN = {
  /* a hint that is not there: Athena spares the Honor (not the Shame), Apollo spares all */
  nohint(c, st, H){ const F = H.F(c), p = H.patron(c); let h = H.num(st.h), s = H.num(st.s);
    if(F.hintFrom){ if(F.noHintPen){ if(h || s) H.say(c, 'You pay no penalty for hints.'); h = 0; s = 0; }
      else if(p === 'Apollo' && !F.patronLost){ if(h || s) H.say(c, 'Apollo\u2019s gift: you pay no penalty for this hint.'); h = 0; s = 0; }
      else if(p === 'Athena' && !F.noAthena && !F.patronLost){ if(h) H.say(c, 'Athena spares you the Honor penalty.'); h = 0; } }
    delete F.hintFrom; if(h) H.setHon(c, -h, st.why || 'a hint that was not there'); if(s) H.setSh(c, s, st.why || 'a hint that was not there');
    return st.back == null ? [] : [{t:'goto', to:String(st.back)}]; },
  hintPay(c, st, H){ return FN.nohint(c, Object.assign({}, st, {back:null}), H); },
  /* Endurance and Intelligence: this book's two extra values */
  endu(c, st, H){ const b = H.num(c.endu); c.endu = b + H.num(st.n); H.say(c, `Endurance ${b} \u2192 ${c.endu}${st.why ? ' \u00b7 ' + st.why : ''}.`); },
  intel(c, st, H){ const b = H.num(c.intel); c.intel = b + H.num(st.n); H.say(c, `Intelligence ${b} \u2192 ${c.intel}${st.why ? ' \u00b7 ' + st.why : ''}: you may trade it for Honor in Athens.`); },
  mBon(c, st, H){ const F = H.F(c); F.mBonus = H.num(F.mBonus) + H.num(st.n); H.say(c, `Your Might is ${st.n < 0 ? 'lowered' : 'raised'} by ${Math.abs(st.n)}${st.k ? ': ' + st.k : ''}.`); },
  waterOff(c, st, H){ const F = H.F(c); if(F.water){ delete F.water; F.mBonus = H.num(F.mBonus) + 1; H.say(c, 'The foul water no longer weakens you.'); } },
  /* arms taken from you, kept in your room or the guardhouse; Demeter has them brought back (200) */
  stashAll(c, st, H){ const F = H.F(c); F.stash = F.stash || {w:[], a:[]}; F.stash.w.push(...H.weap(c)); F.stash.a.push(...H.arm(c)); if(H.weap(c).length || H.arm(c).length) H.say(c, 'Your weapons and armor are taken from you.'); c.weap = []; c.arm = []; c.wield = ''; },
  unstash(c, st, H){ const F = H.F(c); if(F.stash && (F.stash.w.length || F.stash.a.length)){ c.weap = H.weap(c).concat(F.stash.w); c.arm = H.arm(c).concat(F.stash.a); F.stash = {w:[], a:[]}; H.say(c, 'All your weapons and armor are brought to you.'); } },
  jail(c, st, H){ const F = H.F(c); F.jailed = true; FN.stashAll(c, st, H); },
  conceal(c, st, H){ const W = H.weap(c), A = H.arm(c), steps = [];
    if(W.length) steps.push({t:'pick', q:'Which one weapon do you hide about you?', o:W.map(w => [w.n, [{t:'fn', f:'hideKeep', k:'w', n:w.n}]]).concat([['None', [{t:'fn', f:'hideKeep', k:'w', n:''}]]])});
    if(A.length) steps.push({t:'pick', q:'Which one piece of armor do you hide about you?', o:A.map(a => [a.n, [{t:'fn', f:'hideKeep', k:'a', n:a.n}]]).concat([['None', [{t:'fn', f:'hideKeep', k:'a', n:''}]]])});
    if(!steps.length) H.say(c, 'You have no arms to hide.'); return steps; },
  hideKeep(c, st, H){ const F = H.F(c); F.stash = F.stash || {w:[], a:[]};
    if(st.k === 'w'){ F.stash.w.push(...H.weap(c).filter(w => w.n !== st.n)); c.weap = H.weap(c).filter(w => w.n === st.n); c.wield = st.n || ''; }
    else { F.stash.a.push(...H.arm(c).filter(a => a.n !== st.n)); c.arm = H.arm(c).filter(a => a.n === st.n); }
    H.say(c, st.n ? `You hide the ${st.n}; the rest stays in your room.` : `You leave all your ${st.k === 'w' ? 'weapons' : 'armor'} in your room.`); },
  stripW(c, st, H){ const W = H.weap(c).slice().sort((a, b) => (b.m + b.p) - (a.m + a.p))[0]; if(W){ c.weap = H.weap(c).filter(x => x !== W); if(c.wield === W.n) c.wield = ''; H.say(c, `The Amazon takes your ${W.n}.`); } },
  torch(c, st, H){ const F = H.F(c); F.torch = 40; delete F.dark; },
  torchWeapon(c, st, H){ if(H.has(c, 'torch') && !H.weap(c).some(w => w.n === 'torch')){ H.weap(c).push({n:'torch', m:2, p:0}); c.wield = 'torch'; H.say(c, 'You fight with the torch (Might 2).'); } },
  freeHits(c, st, H){ H.F(c).freeHits = H.num(st.n); H.say(c, `You have ${st.n} free attacks.`); },
  zeusExtra(c, st, H){ const F = H.F(c); F.zeusExtra = H.num(F.zeusExtra) + 1; },
  /* a new Altheus: the Chronicle Sheet the book gives for each patron */
  sheet(c, st, H){ const F = H.F(c); c.hon = st.hon; c.sh = st.sh; c.endu = st.endu; c.intel = 0; F.enduSet = true; c.wd = 0;
    c.weap = st.weap.map(([n, m, p]) => ({n, m, p})); c.arm = st.arm.map(([n, m, p]) => ({n, m, p, k:n})); c.inv = (st.inv || []).slice(); c.wield = '';
    c.gods = Object.assign({}, st.gods); c.patron = st.patron; if(st.patron === 'Ares') F.ares = true; if(st.patron === 'Athena') F.athena = true;
    H.say(c, `Your Chronicle Sheet: Honor ${st.hon}, Shame ${st.sh}, Endurance ${st.endu}; ${st.patron} is your patron.`); },
  /* 467: the two rules of this book, and Zeus once more */
  rules2(c, st, H){ const F = H.F(c);
    if(!F.enduSet){ c.endu = 30 + (H.patron(c) === 'Ares' && rul(c, 'rAresEnd') === 'a' ? 10 : 0); F.enduSet = true; H.say(c, `Your Endurance is ${c.endu}.`); }
    c.intel = H.num(c.intel);
    if(F.carried && H.patron(c) === 'Hera' && rul(c, 'rHeraZeus') === 'a' && !H.num(F.zeusExtra)) F.zeusExtra = 1;
    H.say(c, 'You may call on Zeus once in this book' + (H.num(F.zeusExtra) ? `, and ${F.zeusExtra} more time${F.zeusExtra > 1 ? 's' : ''}` : '') + '.'); },
  /* 445: bluff the guard with Honor */
  bluff(c, st, H){ return [{t:'bluff'}]; },
  bluffAct(c, H){ const st = c.g.q[0]; if(!st || st.t !== 'bluff') return; const el = typeof document !== 'undefined' && document.getElementById('xspend');
    const v = Math.max(0, Math.min(H.num(c.hon), H.num(el ? el.value : c._spend))); c._spend = 0;
    if(v) H.setHon(c, -v, 'spent on the bluff'); const d = H.roll(2), t = H.sum(d); H.rec('The bluff', d, 6, 0, `more than ${v} and he sees through you`);
    H.say(c, `You spend ${v} Honor and roll ${d.join(' + ')} = ${t}.`); c.g.q.shift(); H.enter(c, t > v ? '264' : '153'); },
  /* 355: the pankration */
  boxStart(c, st, H){ H.F(c).box = {k:50, turn:'you', area:''}; H.say(c, `The pankration: your Endurance ${H.num(c.endu)}, Kremton\u2019s 50.`); },
  boxAct(c, v, H){ const st = c.g.q[0], B = H.F(c).box; if(!st || st.t !== 'box' || !B) return;
    if(/^(head|groin|body)$/.test(v)){ B.area = v; return; }
    if(v !== 'roll' || !B.area) return;
    const d = H.roll(1)[0], row = BOX[d];
    if(B.turn === 'you'){ H.rec(`Kremton guards`, [d], 6, 0, `1 body, 2\u20133 groin, 4\u20136 head`);
      if(row.def === B.area){ B.last = `You punch at the ${B.area}; he rolls ${d} and blocks it. His turn.`; B.turn = 'him'; }
      else { B.k -= DMG[B.area]; B.last = `You punch at the ${B.area}; he rolls ${d} and guards his ${row.def}: ${DMG[B.area]} to Kremton (now ${B.k}).`; } }
    else { H.rec(`Kremton strikes`, [d], 6, 0, `1 head, 2\u20133 groin, 4\u20136 body`);
      if(row.att === B.area){ B.last = `He swings at your ${row.att}, and you block it. Your turn.`; B.turn = 'you'; }
      else { const n = rul(c, 'rBox') === 'a' ? DMG[row.att] : 1; c.endu = H.num(c.endu) - n; B.last = `He swings at your ${row.att} and lands it: ${n} off your Endurance (now ${c.endu}).`; } }
    H.say(c, B.last); B.area = '';
    if(H.num(c.endu) <= 0){ c.g.q = []; return H.finish(c, 'dead', 'Kremton beats you to death in the ring; Zeus will not save you.'); }
    if(B.k <= 0){ c.g.q.shift(); delete H.F(c).box; return H.enter(c, B.k === 0 ? st.win0 : st.winDead); } },
  bookAct(c, v, H){ if(v === 'crabia'){ const to = {'100':'80', '171':'151'}[String(c.g.sec)]; if(!to || !H.F(c).crabia || (c.g.q[0] && !['goto','choose'].includes(c.g.q[0].t))) return; H.say(c, 'You go to Crabia instead.'); c.g.q = []; return H.enter(c, to); }
    if(v === 'bluff') return FN.bluffAct(c, H);
    if(v.startsWith('box:')) return FN.boxAct(c, v.slice(4), H); }
};
const VIEWS = {
  box(c, st, K){ const B = c.sf.box || {k:50, turn:'you'}; const me = K.num(c.endu);
    const head = `<div class="gsum"><div class="crow"><span class="ck">Your Endurance</span><span class="cv">${me}</span></div><div class="crow"><span class="ck">Kremton\u2019s Endurance</span><span class="cv">${B.k}</span></div></div>${B.last ? `<p class="hint">${K.esc(B.last)}</p>` : ''}`;
    const areas = a => ['head','groin','body'].map(x => `<button class="chip${B.area === x ? ' on' : ''}" data-a="xbook" data-v="box:${x}" aria-pressed="${B.area === x}">${x[0].toUpperCase() + x.slice(1)}${a ? ` (${DMG[x]})` : ''}</button>`).join('');
    if(B.turn === 'you') return `${K.L('Your punch: choose a target', 'Body 1, groin 2, head 3. If he guards the place you strike, he takes over.')}${head}<div class="chips">${areas(true)}</div>${B.area ? K.diceBtn('xbook', 'Roll: is he guarding it?', 1, 'box:roll', '1 body, 2\u20133 groin, 4\u20136 head') : ''}`;
    return `${K.L('Kremton punches: choose what to block', 'If you block the place he strikes, you take over.')}${head}<div class="chips">${areas(false)}</div>${B.area ? K.diceBtn('xbook', 'Roll: where does he strike?', 1, 'box:roll', '1 head, 2\u20133 groin, 4\u20136 body') : ''}`; },
  bluff(c, st, K){ return `${K.L('Bluff your way past', 'Spend as much Honor as you dare, then roll two dice: more than the Honor you spent, and he sees through you. The Honor is lost either way.')}${K.num(c.hon) > 0 ? `<div class="acts"><label class="fld" style="max-width:16em"><span>Honor to spend</span><input type="number" id="xspend" min="0" max="${K.num(c.hon)}" value="0" inputmode="numeric"></label></div>` : ''}${K.diceBtn('xbook', 'Roll two dice', 2, 'bluff')}`; }
};
const RULINGS = [
  {k:'rBox', q:'The pankration (355) gives the damage of your punches (body 1, groin 2, head 3) but not of Kremton\u2019s. What do his punches cost you?', a:'The same as yours: body 1, groin 2, head 3', b:'1 Endurance for every punch that lands'},
  {k:'rEndHit', q:'In the fight with Kremton and Miktros (49), \u201ceach time you are hit, subtract 4 points from your Endurance\u201d. Do the hits also wound you?', a:'Yes: a hit wounds you as usual and costs 4 Endurance', b:'No: a hit costs 4 Endurance only'},
  {k:'rHeraZeus', q:'\u201cAs a client of Hera, you can pray to Zeus one extra time\u201d is printed on the new hero\u2019s sheet (499). Does an Altheus carried on from the first book, with Hera as patron, have it too?', a:'Yes, every client of Hera', b:'No, only the new Altheus of 499'},
  {k:'rBrooch', q:'At 248 Lembra \u201cunpins the brooch from your shoulder\u201d and becomes friendly. Does she keep Antiope\u2019s brooch?', a:'She keeps it', b:'She gives it back'},
  {k:'rAresEnd', q:'\u201cAs a client of Ares, you are entitled to +2 Might and +10 Endurance\u201d is printed on the new hero\u2019s sheet (397). Does an Altheus carried on from the first book, with Ares as patron, start with 40 Endurance?', a:'Yes, 40 Endurance', b:'No, 30 like everyone else'}
];
window.BOOKS['cr2'] = {id:'cr:2', sys:'cr', title:'At the Court of King Minos', series:'The Cretan Chronicles', start:'1', kit:[], S, fn:FN, views:VIEWS, rulings:RULINGS,
  italic:__ITALIC__, unreachable:[],
  begin(c){ c.endu = 0; c.intel = c.intel || 0; },
  test(c, t){ if(t === 'honEven') return (+c.hon || 0) % 2 === 0; return undefined; },
  onEnter(c, id, H){ const F = H.F(c);
    if(EXITS.includes(String(id)) && F.inLab){ delete F.inLab; }
    if(F.inLab && H.num(F.torch) > 0 && String(id) !== '115'){ F.torch--; if(F.torch === 0){ F.dark = true; H.say(c, 'Your torch gutters and goes out: from now on you fight at \u22122 Might and \u22122 Protection in the labyrinth.'); } } },
  fightMod(c, st){ const F = c.sf; if(F.inLab && F.dark) return {m:-2, p:-2}; return null; },
  sheetRows(c){ const F = c.sf, R = [['Endurance', String(+c.endu || 0)], ['Intelligence', String(+c.intel || 0)]];
    if(F.inLab) R.push(['Light', F.dark ? 'none: \u22122 Might, \u22122 Protection in combat' : F.torch > 0 ? `your torch: ${F.torch} of 40 paragraphs left` : 'your lamp']);
    if(F.stash && (F.stash.w.length || F.stash.a.length)) R.push(['Left behind', [...F.stash.w, ...F.stash.a].map(x => x.n).join(', ')]);
    return R; },
  extraBtn(c){ const to = {'100':'80', '171':'151'}[String(c.g.sec)]; if(!to || !c.sf.crabia) return ''; return `<div class="gopts"><button data-a="xbook" data-v="crabia"><span>Go to Crabia (turn to ${to})</span></button></div>`; },
  startLine:'You begin At the Court of King Minos at paragraph 1.',
  pdfPage(sec, np){ const n = PG[String(sec)] || 4; return Math.min(np || 999, n); }};
})();
