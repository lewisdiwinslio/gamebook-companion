
const COMP = [BALL, CLOVER, TEAR, FRAG, ASHES, HAIR];
const hasSword = c => c.inv.includes('sword') || c.inv.includes(ENCH);
const FN = {
  /* 158, 30: the mists take the quest items, then return them */
  mistTake(c, st, H){ const L_ = c.inv.filter(x => COMP.includes(x)); c.sf.mist = L_; c.inv = c.inv.filter(x => !COMP.includes(x)); H.say(c, L_.length ? `Gone: ${L_.join(', ')}.` : 'You had none of the items yet.'); },
  stashBack(c, st, H){ const L_ = c.sf.mist || []; c.inv.push(...L_); delete c.sf.mist; if(L_.length) H.say(c, `You gather up: ${L_.join(', ')}.`); },
  /* dice against your VIGOR */
  vig53(c, st, H){ return [to(H.num(c.sf.v53) <= H.num(c.vig) ? 163 : 71)]; },
  vig250(c, st, H){ return [to(H.num(c.sf.v250) > H.num(c.vig) ? 94 : 226)]; },
  vig268(c, st, H){ return [to(H.num(c.sf.v268) <= H.num(c.vig) ? 29 : 218)]; },
  /* 76: one of the quest items left behind, and the money pouch */
  lose76(c, st, H){ c.gold = 0; H.say(c, 'You have lost your money pouch.'); const L_ = [HAIR, TEAR, ASHES, CLOVER, FRAG].filter(x => c.inv.includes(x)); if(!L_.length) return; return [ch('Which item did you leave behind?', ...L_.map(x => [x, [drop(x)]]))]; },
  /* 77, 99, 247: the cock fight */
  cockfight(c){ const m = Math.min(3, +c.gold || 0); if(m < 1) return [note('You have no money to wager.'), to(129)];
    return [{t:'num', q:`Your wager (up to ${m} Gold Pieces)`, k:'wager', min:1, max:m, btn:'Wager it'}, fn('cockPay'), ch('Which bird?', ['The proudly strutting bantam', 99], ['The larger bird with the tattered comb', 247])]; },
  cockPay(c, st, H){ const w = Math.max(1, Math.min(H.num(c.sf.wager), 3, H.num(c.gold))); c.sf.wager = w; c.gold = H.num(c.gold) - w; H.say(c, `You wager ${w} Gold Pieces.`); },
  cockWin(c, st, H){ const w = H.num(c.sf.wager); c.gold = H.num(c.gold) + 2 * w - 1; H.say(c, `You get back ${2 * w - 1} Gold Pieces.`); delete c.sf.wager; },
  cockLose(c){ delete c.sf.wager; },
  /* 33: the Undine saps your PSI */
  undine(c, st, H){ H.chg(c, 'psi', -1, {why:'the Undine'}); if(H.num(c.psi) <= 0) return [to(116)]; },
  /* 182: the genie's stamina */
  wishVig(c, st, H){ if(H.num(c.vig) < H.num(c.vigN)){ H.chg(c, 'vig', H.num(c.vigN) - H.num(c.vig), {why:'the genie'}); } else { c.vigN = H.num(c.vigN) + 1; c.vig = c.vigN; H.say(c, `Your normal VIGOR rises to ${c.vigN}.`); } },
  /* 193: the fat man */
  cutpurse(c, st, H){ if(c.inv.includes(CHARM)){ c.inv.splice(c.inv.indexOf(CHARM), 1); delete c.sf.charm; H.say(c, 'Your Luck Charm is gone.'); } else { c.gold = 0; H.say(c, 'Your money pouch has been stolen.'); } },
  /* 198: five arrows */
  volley(){ const r = () => roll('An arrow: one die, 3 or more hits', 1, [[1, 2, []], [3, 6, [fn('arrowHit')]]]); return [fn('volley0'), r(), r(), r(), r(), r(), fn('volleyEnd')]; },
  volley0(c){ c.sf.hits = 0; },
  arrowHit(c){ c.sf.hits = (+c.sf.hits || 0) + 1; },
  volleyEnd(c, st, H){ const h = H.num(c.sf.hits); H.say(c, `${h} of your five arrows hit.`); return [to(h >= 3 ? 233 : 184)]; },
  /* 148, 174, 280: swords */
  newSword(c, st, H){ if(hasSword(c)) return; if(H.num(c.gold) >= 15){ c.gold -= 15; c.inv.push('sword'); H.say(c, 'You buy a fine sword for 15 Gold Pieces.'); }
    else if(H.num(c.sf.salve) > 0){ c.sf.salve -= 1; if(!c.sf.salve) c.inv.splice(c.inv.indexOf(SALVE), 1); c.inv.push('sword'); H.say(c, 'The weaponsmith takes a dose of your Salve for the sword.'); }
    else H.say(c, 'You cannot pay for a sword: you go on with your dagger.'); },
  loseSword(c, st, H){ const i = c.inv.indexOf('sword'); if(i >= 0) c.inv.splice(i, 1); H.say(c, 'Your sword is gone: with your dagger, 1 off every combat roll.'); if(H.num(c.gold) >= 15 && st.buy !== false) return [ch('Buy another sword for fifteen Gold Pieces?', ['Buy one', [gold(-15), item('sword')]], ['Fight on with your dagger', []])]; },
  knifeBreak(c, st, H){ const i = c.inv.indexOf('dagger'); if(i >= 0) c.inv.splice(i, 1); H.say(c, hasSword(c) ? 'Your knife breaks.' : 'Your knife breaks: with no weapon, your wounds cost only 2 VIGOR.'); },
  loseGold(c, st, H){ H.say(c, 'All your money is gone.'); c.gold = 0; },
  salveGone(c){ c.sf.salve = 0; },
  /* 228: the catskin pouch */
  pouch(c, st, H){ c.psiN = H.num(c.psiN) + 2; c.psi = H.num(c.psi) + 2; H.say(c, `The catskin pouch: PSI ${c.psi} while you wear it.`); },
  /* 261, 49: the bribe */
  bribe(c, st, H){ const n = Math.max(0, Math.min(H.num(c.sf.bribe), H.num(c.gold))); c.gold = H.num(c.gold) - n; if(n >= 3) c.sf.bribe3 = true; H.say(c, `You offer the armourer ${n} Gold Pieces.`); }
};
const book = {id:'gd:6', sys:'gd', title:'Castle of Lost Souls', series:'Golden Dragon', start:'1', S, fn:FN,
  startLine:'Lynton, with Elvira\u2019s tear in a phial and five more things to find.',
  kit:['sword', LANTERN, 'tinderbox', 'dagger', 'bow and seven arrows', TEAR], gold:30,
  pregens:[{name:'Lucas Starkiller', vig:28, agi:8, psi:7}, {name:'Sir Bergan the Bold', vig:31, agi:6, psi:6}, {name:'Lady Angela Centuri', vig:27, agi:7, psi:8}, {name:'Li Chun the Black Dragon', vig:29, agi:8, psi:6}],
  test(c, t){ return undefined; },
  /* a dagger: 1 off; Gayl's curse: 1 off; Dazzling Speed against the Undine: 1 on */
  smod(c){ const st = c.g && c.g.q[0]; let m = 0; if(!hasSword(c) && c.inv.includes('dagger')) m -= 1; if(c.sf.cursed1) m -= 1; if(c.sf.dazzNext && st && st.t === 'fight' && st.foes[0].n === 'Undine') m += 1; return m; },
  foeDmg(c, st, f, n){ if(n !== 3) return n; if(f.str || (hasSword(c) && c.inv.includes(ENCH))) return 4; if(!hasSword(c) && !c.inv.includes('dagger')) return 2; return n; },
  afterFight(c, st, f){ return c.sf.bleed && f.hurt ? [roll('Your thinned blood: one die from your VIGOR', 1, [], {hurt:1, why:'the bleeding'})] : []; },
  passWhy:'you use the Luck Charm',
  acts(c, where, st, f){ const L_ = [], ch_ = +c.sf.charm || 0;
    if(where === 'fight' && f && !f.rnd){ if(c.inv.includes(STR) && !f.str) L_.push({id:'str', label:'Drink the Potion of Strength', hint:'4 VIGOR for each wound you inflict, this fight'}); if(c.inv.includes(DAZZ) && !f.plus) L_.push({id:'dazz', label:'Drink the Potion of Dazzling Speed', hint:'+1 to your rolls, this fight'}); }
    if(ch_ > 0 && c.inv.includes(CHARM)){ if(where === 'fight') L_.push({id:'charm', label:`Use the Luck Charm (${ch_} left)`, hint:'take a 12 for this round instead of rolling'}); if(where === 'test') L_.push({id:'charm', label:`Use the Luck Charm (${ch_} left)`, hint:'succeed without rolling'});
      if(where === 'roll' && st && (st.tbl || []).length) st.tbl.forEach((r, i) => L_.push({id:'charm' + i, label:`Luck Charm: take ${r[0] === r[1] ? r[0] : r[0] + ' to ' + r[1]}`, hint:`${ch_} left`})); }
    return L_; },
  act(c, where, id, st, f, H){
    if(id === 'str'){ c.inv.splice(c.inv.indexOf(STR), 1); f.str = true; H.say(c, 'You drink the Potion of Strength.'); return; }
    if(id === 'dazz'){ c.inv.splice(c.inv.indexOf(DAZZ), 1); f.plus = 1; H.say(c, 'You drink the Potion of Dazzling Speed.'); return; }
    if(id.startsWith('charm')){ c.sf.charm = (+c.sf.charm || 0) - 1; if(c.sf.charm <= 0){ c.inv.splice(c.inv.indexOf(CHARM), 1); } H.say(c, 'You use the Luck Charm.');
      if(where === 'fight') return {roll:12}; if(where === 'test') return 'pass'; if(where === 'roll'){ const r = st.tbl[+id.slice(5)]; return {set:r[0]}; } } },
  uses:[{label:'Apply the Salve of Healing (+4 VIGOR)', ok:c => (+c.sf.salve || 0) > 0 && +c.vig < +c.vigN && c.inv.includes(SALVE), drop:false, run:(c, H) => { c.sf.salve -= 1; if(c.sf.salve <= 0) c.inv.splice(c.inv.indexOf(SALVE), 1); H.chg(c, 'vig', 4, {why:'the Salve of Healing'}); }},
    {item:'blue potion', label:'Drink the blue potion', run:(c, H) => H.chg(c, 'vig', 6, {why:'the blue potion'})}],
  rulings:[{k:'r62', q:'At 62, what if you have none of the clover, the teardrop or the crystal ball?', why:'Sections 9, 55 and 69 send you to 62 with no other way on, and 62 lists only those three items. The clover and the tear both lead to 84.', a:'Trudge on to 84', b:'You are lost in the mists: the adventure ends'}],
  simPool:[BALL, CLOVER, FRAG, ASHES, HAIR, BRASS, WRIST, RUG, STR, DAZZ, JADE, ROPE6, RINGL, CHARM, COINS, SALVE, ENCH, 'jar of salt', 'jar of newts\u2019 eyes', 'blue potion'],
  pdfPage(sec, np){ const n = PG[String(sec)] || 10; return Math.min(np || 999, n); }
};
window.BOOKS.gd6 = book;
})();
