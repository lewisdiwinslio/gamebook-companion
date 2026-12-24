/* ---------- the book's own procedures ---------- */
const PG = __PG__;
const zeusTo = to => ({t:'die', x:'You are dying.', zeus:String(to)});
const FN = {
  /* a hint that is not there: Athena spares the Honor (not the Shame), Apollo spares all */
  nohint(c, st, H){ const F = H.F(c), p = H.patron(c); let h = H.num(st.h), s = H.num(st.s);
    if(F.hintFrom){ if(p === 'Apollo' && !F.patronLost){ if(h || s) H.say(c, 'Apollo\u2019s gift: you pay no penalty for this hint.'); h = 0; s = 0; }
      else if(p === 'Athena' && !F.noAthena && !F.patronLost){ if(h) H.say(c, 'Athena spares you the Honor penalty.'); h = 0; } }
    delete F.hintFrom; if(h) H.setHon(c, -h, st.why || 'a hint that was not there'); if(s) H.setSh(c, s, st.why || 'a hint that was not there');
    return [{t:'goto', to:String(st.back)}]; },
  hintPay(c, st, H){ return FN.nohint(c, Object.assign({}, st, {back:null}), H).slice(0, 0); },
  serpentFight(c, st, H){ const S = H.F(c).serpent || {m:20, p:12}, w = st.where === 'water';
    return [{t:'fight', foes:[{n:'the sea serpent', m:S.m, p:S.p}], atSW1:st.atSW1, retreat:st.retreat, zeus:st.zeus, carry:true, belly:w ? 6 : undefined, refs:[st.atSW1, st.retreat, st.zeus].filter(Boolean),
      note:w ? 'In the water you strike at its soft belly (Protection 6). No retreat.' : ''}]; },
  zeusSave(c, st, H){ return [zeusTo(st.to)]; },
  zeusExtra(c, st, H){ const F = H.F(c); F.zeusExtra = H.num(F.zeusExtra) + 1; H.say(c, 'Zeus will hear you one extra time.'); },
  zeus512(c, st, H){ c.wd = 0; c.hon = 1; H.say(c, 'You face the hound again, unwounded, with 1 Honor.'); },
  lastCoins(c, st, H){ H.F(c).coinsLow = true; },
  pay480(c, st, H){ H.F(c).coinsLow = true; },
  plagueSet(c, st, H){ H.F(c).plague = true; c.wd = Math.max(1, H.num(c.wd)); H.say(c, 'The plague: you stay Wounded until you reach Athens.'); },
  shRoll(c, st, H){ H.setSh(c, H.num(c.g.lastRoll), 'not knowing why the Amazons attack'); },
  divineArms(c, st, H){ for(const x of H.weap(c).concat(H.arm(c))) if(/Hephaestus/.test(x.n)) x.div = 6; H.say(c, 'Against divine or god-made foes (marked *), these arms count 6 each.'); },
  dropArmor(c, st, H){ if(H.arm(c).length){ c.arm = []; H.say(c, 'You throw off your armor.'); } },
  leaveArms(c, st, H){ const F = H.F(c); F.stash = {w:H.weap(c), a:H.arm(c), wield:c.wield}; c.weap = []; c.arm = []; H.say(c, 'You leave your weapons and armor at the door.'); },
  returnArms(c, st, H){ const F = H.F(c); if(F.stash){ c.weap = H.weap(c).concat(F.stash.w); c.arm = H.arm(c).concat(F.stash.a); c.wield = F.stash.wield; delete F.stash; H.say(c, 'You collect your weapons and armor.'); } },
  trap421(c, st, H){ H.setSh(c, 15, 'reading a paragraph you cannot have been sent to'); const back = H.F(c).hintFrom || c.g.prev; delete H.F(c).hintFrom; return back ? [{t:'goto', to:String(back)}] : []; },
  bull136(c, st, H){ const F = H.F(c), m = (F.bullMinus ? -1 : 0) + (F.bullPlus ? 2 : 0); delete F.bullMinus; delete F.bullPlus;
    return [{t:'fight', foes:[{n:'the Marathonian bull', m:10, p:18}], win:[{t:'goto', to:'282'}], retreat:'515', zeus:'335', mMod:m, refs:['282','515','335'],
      note:m ? `For this fight your Might is ${m > 0 ? 'raised by ' + m : 'lowered by ' + (-m)}.` : ''}]; },
  brigands462(c, st, H){ const F = H.F(c), first = F.brigandWd ? 1 : 0; delete F.brigandWd;
    return [{t:'fight', foes:[{n:'First bandit', m:6, p:10, human:true, wd:first}, {n:'Second bandit', m:6, p:10, human:true}], atSW:'600', surrender:'374', zeus:'536', retreat:'536', refs:['600','374','536']}]; },
  poseidonPray125(c, st, H){ const d = H.num(c.g.lastRoll);
    return [{t:'choose', q:`Spend ${d} Honor in prayer to Poseidon?`, o:[[`Pray: spend ${d} Honor`, [{t:'hon', n:-d, why:'a prayer to Poseidon'}, {t:'goto', to:'424'}], 'hon>=' + d], ['Face the sea without a prayer', [{t:'goto', to:'257'}]]]}]; },
  roll298(c, st, H){ const diff = Math.abs(H.num(c.hon) - H.num(c.sh));
    return [{t:'roll', q:`Roll two dice: ${diff} or more and the serpent finds you`, n:2, tbl:[[Math.max(2, diff), 99, [{t:'goto', to:'453'}]], [0, Math.max(1, diff - 1), [{t:'goto', to:'477'}]]].filter(r => r[0] <= r[1])}]; },
  pry365(c, st, H){ return [{t:'roll', q:'Pry the plug: one die (4, 5 or 6 succeeds; +1 for every 5 Honor you spend)', n:1, addSpend:'five', tbl:[[4, 99, [{t:'goto', to:'540'}]], [0, 3, [{t:'goto', to:'48'}]]]}]; },
  wrestle565(c, st, H){ const m = H.num(c.mN) + (H.F(c).ares && !H.F(c).aresOff ? 2 : 0);
    return [{t:'roll', q:`Wrestle the cow: two dice, less than your unarmed Might (${m}, +1 for each Honor you spend)`, n:2, addSpend:'neg', tbl:[[-99, m - 1, [{t:'goto', to:'487'}]], [m, 99, [{t:'sh', n:1}, {t:'choose', q:'The cow throws you off.', o:[['Give up and return to the ship', [{t:'goto', to:'323'}]], ['Try to spear a cow', [{t:'goto', to:'535'}]], ['Wrestle another cow', [{t:'goto', to:'565'}]]]}]]]}]; },
  /* lose possessions in the storm: keep one weapon, one piece of armor and one other item (33); or lose one of each (619) */
  storm33(c, st, H){ return FN.storm(c, 'keep', H); },
  storm619(c, st, H){ return FN.storm(c, 'lose', H); },
  storm(c, mode, H){ const safe = n => /documents for Minos|Antiope/i.test(n), W = H.weap(c), A_ = H.arm(c), I = H.inv(c).filter(n => !safe(n));
    const steps = [];
    const pickW = W.length > 1 || (mode === 'lose' && W.length > 1), pickA = A_.length > 1, pickI = mode === 'keep' ? I.length > 1 : I.length > 1;
    if(mode === 'keep'){
      if(W.length > 1) steps.push({t:'pick', q:'The storm: which weapon do you keep?', o:W.map(w => [w.n, [{t:'fn', f:'keepOnly', k:'w', n:w.n}]])});
      if(A_.length > 1) steps.push({t:'pick', q:'Which piece of armor do you keep?', o:A_.map(a => [a.n, [{t:'fn', f:'keepOnly', k:'a', n:a.n}]])});
      if(I.length > 1) steps.push({t:'pick', q:'Which one other possession do you keep?', o:I.map(n => [n, [{t:'fn', f:'keepOnly', k:'i', n}]])});
      else if(I.length <= 1) {}
    } else {
      if(W.length > 1) steps.push({t:'pick', q:'The storm: which weapon do you lose?', o:W.map(w => [w.n, [{t:'fn', f:'loseOne', k:'w', n:w.n}]])});
      if(A_.length > 1) steps.push({t:'pick', q:'Which piece of armor do you lose?', o:A_.map(a => [a.n, [{t:'fn', f:'loseOne', k:'a', n:a.n}]])});
      if(I.length > 1) steps.push({t:'pick', q:'Which other possession do you lose?', o:I.map(n => [n, [{t:'fn', f:'loseOne', k:'i', n}]])});
    }
    if(!steps.length) H.say(c, mode === 'keep' ? 'You have little to lose: you keep it all.' : 'You have only one of each: you keep them.');
    return steps; },
  keepOnly(c, st, H){ const safe = n => /documents for Minos|Antiope/i.test(n);
    if(st.k === 'w'){ c.weap = H.weap(c).filter(w => w.n === st.n); c.wield = st.n; }
    if(st.k === 'a'){ c.arm = H.arm(c).filter(a => a.n === st.n); }
    if(st.k === 'i'){ c.inv = H.inv(c).filter(n => safe(n) || n === st.n); }
    H.say(c, `You keep the ${st.n}.`); },
  loseOne(c, st, H){ if(st.k === 'w') c.weap = H.weap(c).filter(w => w.n !== st.n); if(st.k === 'a') c.arm = H.arm(c).filter(a => a.n !== st.n);
    if(st.k === 'i'){ const I = H.inv(c), j = I.indexOf(st.n); if(j >= 0) I.splice(j, 1); } H.say(c, `The ${st.n} is lost overboard.`); },
  /* fight extras */
  go365(c){ return [{t:'goto', to:'365'}]; },
  go242(c){ return [{t:'goto', to:'242'}]; },
  go606(c, st, H){ const f = c.g.fight; f.turn = 'foe'; f.last = 'You try to explain, and lose your strike: the Amazon attacks.'; H.say(c, f.last); H.visit(c, '606'); },
  /* the chariot races (391: you bet; 169: you drive the red chariot) */
  raceView(c, st, K){ const R = FN.raceState(c, st), names = ['Blue', 'Red', 'Yellow', 'Green'];
    const rows = names.map((n, i) => `<div class="crow"><span class="ck">${i + 1}. ${n}${i === R.me ? (st.mode === 'drive' ? ' (you)' : ' (your bet)') : ''}</span><span class="cv">${R.out[i] ? 'crashed' : R.pos[i] + ' of ' + R.need}</span></div>`).join('');
    const head = K.L(st.mode === 'drive' ? 'You drive the red chariot: two laps, 20 segments' : 'The race: 10 segments', 'Each die 1 to 4 moves that chariot on; a 6 moves them all; a 5 moves no one; double 6 is a crash. A double 1 to 4 moves that chariot two.');
    if(R.ask5) return `${head}<div class="gsum">${rows}</div><p class="gq">A 5 came up. Spend 1 Honor for Poseidon to move ${st.mode === 'drive' ? 'you' : 'your chariot'} one space?</p><div class="gopts"><button data-a="xrace" data-v="p5y"><span>Spend 1 Honor</span></button><button data-a="xrace" data-v="p5n"><span>No</span></button></div>`;
    if(R.crash) return `${head}<div class="gsum">${rows}</div>${K.diceBtn('xrace', 'A crash! Which chariot?', 1, 'crash', '1 to 4: that chariot crashes; 5: a near miss; 6: they all crash')}`;
    return `${head}<div class="gsum">${rows}</div>${K.diceBtn('xrace', 'Roll for the race', 2, 'roll')}`; },
  raceState(c, st){ const F = c.sf; if(!F.race || F.race.sec !== c.g.sec){ const me = st.mode === 'drive' ? 1 : F.betBlue ? 0 : F.betGreen ? 3 : 1;
      F.race = {sec:c.g.sec, pos:[0,0,0,0], out:[false,false,false,false], me, need:st.mode === 'drive' ? 20 : 10}; delete F.betBlue; delete F.betGreen; delete F.betRed; } return F.race; },
  raceAct(c, v, H){ const st = c.g.q[0]; if(!st || st.t !== 'race') return; const R = FN.raceState(c, st), F = H.F(c), pat = H.patron(c), gd = H.godOf(c, 'Poseidon');
    const poseidonPat = pat === 'Poseidon', favor = !poseidonPat && gd === 'F', disfavor = !poseidonPat && gd === 'D' && st.mode === 'drive';
    const adv = (i, n) => { if(!R.out[i]) R.pos[i] += n; };
    if(v === 'p5y' || v === 'p5n'){ if(!R.ask5) return; R.ask5 = false; if(v === 'p5y' && H.num(c.hon) >= 1){ H.setHon(c, -1, 'Poseidon\u2019s help in the race'); adv(R.me, 1); } return FN.raceCheck(c, st, R, H); }
    if(v === 'crash'){ if(!R.crash) return; const d = H.roll(1); H.rec('The crash', d, 6, 0, ''); R.crash = false;
      if(d[0] <= 4){ R.out[d[0] - 1] = true; H.say(c, `A crash: the ${['blue','red','yellow','green'][d[0]-1]} chariot is out.`); }
      else if(d[0] === 5) H.say(c, 'A near miss: no one crashes.'); else { R.out = [true,true,true,true]; H.say(c, 'Every chariot crashes!'); }
      return FN.raceCheck(c, st, R, H); }
    if(v !== 'roll' || R.crash || R.ask5) return;
    const d = H.roll(2); H.rec('The race', d, 6, 0, ''); H.say(c, `You roll ${d.join(' and ')}.`);
    if(d[0] === 6 && d[1] === 6){ R.crash = true; return; }
    if(d[0] === d[1] && d[0] <= 4){ adv(d[0] - 1, 2); }
    else for(const x of d){ if(x <= 4) adv(x - 1, 1); else if(x === 6){ for(let i = 0; i < 4; i++) if(!(disfavor && i === R.me)) adv(i, 1); } else if(x === 5){ if(poseidonPat) adv(R.me, 1); else if(favor) R.ask5 = (R.ask5 || 0) + 1; } }
    if(R.ask5 && H.num(c.hon) < 1) R.ask5 = false;
    if(R.ask5) { R.ask5 = true; return; }
    return FN.raceCheck(c, st, R, H); },
  raceCheck(c, st, R, H){ const live = [0,1,2,3].filter(i => !R.out[i]);
    const go = to => { delete c.sf.race; c.g.q.shift(); H.enter(c, String(to)); };
    if(!live.length) return go(st.all);
    if(st.mode === 'drive' && R.out[R.me]) return go(st.crash);
    if(live.length === 1 && st.mode !== 'drive'){ return go(live[0] === R.me ? st.win : st.lose); }
    const top = Math.max(...live.map(i => R.pos[i])); if(top < R.need) return;
    const lead = live.filter(i => R.pos[i] === top); if(lead.length > 1){ H.say(c, 'A tie at the line: the leaders race on.'); return; }
    return go(lead[0] === R.me ? st.win : st.lose); }
};
const RULINGS = [
  {k:'rStatue', q:'At 260 the pilgrims "readily give up a small effigy of the god", and then you "desist". Do you keep the effigy?', a:'You keep it (you may offer it to the priest at Delphi)', b:'You leave it with them'},
  {k:'rFood', q:'At 418 the wild man asks for a gift, and "some food" is offered. May you give food without having carried any?', a:'Only if you carry food (the farmer\u2019s cheese)', b:'Always: your rations will do'}
];
window.BOOKS['cr1'] = {id:'cr:1', sys:'cr', title:'Bloodfeud of Altheus', series:'The Cretan Chronicles', start:'1', kit:['mother\u2019s gem'], S, fn:FN, rulings:RULINGS,
  italic:__ITALIC__, unreachable:['311', '421'],
  begin(c){ },
  test(c, t){ if(t === 'armor') return (c.arm || []).length > 0; if(t === 'rulfood') return ((c.sf.rul || {}).rFood || 'a') === 'b'; return undefined; },
  startLine:'You begin Bloodfeud of Altheus at paragraph 1.',
  pdfPage(sec, np){ const n = PG[String(sec)] || 4; return Math.min(np || 999, n); }};
})();
