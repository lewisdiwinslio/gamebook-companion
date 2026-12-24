const SPELLSEC = [['od', 12], ['sleep', 58], ['arrow', 136], ['lang', 194], ['read', 391], ['light', 223], ['fire', 264], ['jump', 301], ['trap', 342], ['water', 367]];
const WARES = [['Sealing-wax', 2], ['Onyx Egg', 3], ['Ivory Beetle Charm', 2], [I.bracelet, 4], [I.mirror, 4], ['Crystal Key', 3], [I.mask, 3], ['Bone Flute', 2]];
const DRAGONS = [I.silver, I.bone, I.crystal, I.gold, I.ebony];
const has = (c, n) => inv(c).includes(n);
const nSpells = c => Object.values(SP).filter(s => has(c, s)).length;
const RULINGS = [
  {k:'para', q:'Malbordus\u2019s cursed sword (section 103)', a:'You are paralyzed if he wins any three Attack Rounds', b:'You are paralyzed only if he wins the first three Attack Rounds', why:'The section says both \u201cif you lose the first three Attack Rounds\u201d and \u201cif you win without losing three Attack Rounds\u201d.'}
];
const rul = (c, k) => ((F0(c).rul || {})[k]) || 'a';
const fnx = {
  spells(c, s, h){ if(nSpells(c) >= 4) return [note('You have learned four spells.'), to(180)];
    return [ch(`Choose a spell to learn (${nSpells(c)} of 4 so far).`, ...SPELLSEC.filter(([k]) => !has(c, SP[k])).map(([k, n]) => [SP[k].replace(/ Spell$/, ''), n]))]; },
  clock(c, st, f, h){ if(f._lim == null) f._lim = num(c.sk); if(f.foes.some(x => x.st > 0) && f.rnd >= f._lim - 1) return st.clockTo; },
  horror(c, st, f, r, h){ if(!r) return {label:'You struck the Night Horror: roll one die (1 to 3 and the blow does it no harm)', n:1};
    if(r[0] <= 3){ const p = f.pend, x = f.foes.find(y => y.id === p.to); if(x){ x.st += num(p.d); h.say(c, 'The blow does not harm its undead flesh.'); } } },
  drain(c, st, f, r, h){ if(r) return; h.chg(c, 'sk', -1, {why:'the life-draining bolt'}); },
  skill0(c, st, f, h){ if(num(c.sk) <= 0) return [end('dead', 'Your life is drained away. Your adventure ends here.')]; },
  breath(c, st, f, r, h){ if(!f.foes.some(x => x.st > 0)) return; if(!r) return {label:'Roll one die for the Fiend\u2019s fiery breath (1 or 2 burns you)', n:1};
    if(r[0] <= 2) h.chg(c, 'st', -1, {why:'the fiery breath'}); },
  spark(c, st, f, r, h){ if(!r) return {label:'The Firefly may discharge: roll one die (1 to 3 costs 2 more Stamina)', n:1};
    if(r[0] <= 3) h.chg(c, 'st', -2, {why:'the electric shock'}); },
  para(c, st, f, h){ if(!f.foes.some(x => x.st > 0)) return;
    if(rul(c, 'para') === 'b'){ if(f.rnd === 3 && f.lost >= 3 && f.won === 0) return st.paraTo; } else if(f.lost >= 3) return st.paraTo; },
  snap(c, st, f, h){ f._sw = f._sw || {}; f._sk = f._sk || {};
    for(const x of f.foes){ const w0 = num(f._sw[x.id]); f._sk[x.id] = x.wins > w0 ? num(f._sk[x.id]) + 1 : 0; f._sw[x.id] = x.wins; if(f._sk[x.id] >= 2 && f.foes.some(y => y.st > 0)) return st.snapTo; } },
  arrows(c, s, h){ F0(c).arrows = s.n; return []; },
  useArrow(c, s, h){ const F = F0(c); F.arrows = Math.max(0, num(F.arrows) - 1); return []; },
  prov10(c, s, h){ c.prov = 10; h.say(c, 'Your Provisions are back to ten meals.'); return []; },
  gift(c, s, h){ const L = inv(c).filter(x => !['Leather Armor', 'Backpack', 'Lantern'].includes(x));
    if(!L.length) return [note('You have nothing to give them.')];
    return [ch('Which item do they take for Leesha?', ...[...new Set(L)].map(x => [x, [drop(x)]]))]; },
  shop(c, s, h){ const T = F0(c).bought = F0(c).bought || {};
    return [ch('Abjul\u2019s goods:', ...WARES.filter(w => !T[w[0]]).map(([n, p]) => [`${n} for ${p} Gold Pieces`, [pay(p), item(n), fn('bought', {w:n}), fn('shop')], 'gold>=' + p]), ['Thank Abjul and set off south', 389])]; },
  bought(c, s, h){ (F0(c).bought = F0(c).bought || {})[s.w] = 1; return []; }
};
const fnDice = {};
const book0 = {id:'ff:14', sys:'ff', title:'Temple of Terror', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice, rulings:RULINGS, eatAny:4, potion:false,
  kit:['Leather Armor', 'Backpack', 'Lantern'], gold0:0,
  kitText:'You start with a sword, leather armor, a backpack, a lantern and Provisions for ten meals. There is no potion in this book.',
  startLine:'You are resting in Stonebridge.',
  test(c, t){ const F = F0(c);
    if(t === 'noWater') return !has(c, I.canister) && !has(c, SP.water);
    if(t === 'noMissile') return !(has(c, I.bow) && num(F.arrows) > 0) && !has(c, SP.arrow);
    if(t === 'arrows') return has(c, I.bow) && num(F.arrows) > 0;
    if(t === 'aim3') return num(F.aim) + 3 <= num(c.sk);
    if(t === 'death5') return ['D', 'E', 'A', 'T', 'H'].every(L => F['l' + L]);
    if(t === 'dragons5') return DRAGONS.every(d => has(c, d));
    if(t === 'noOpen') return !has(c, 'Crystal Key') && !has(c, SP.od);
    if(t === 'noOpen2') return !has(c, SP.od) && !has(c, I.ikey);
    if(t === 'basFire') return !has(c, I.mirror) && has(c, SP.fire);
    if(t === 'basNone') return !has(c, I.mirror) && !has(c, SP.fire); },
  fightAdj(c, st, kind, x, v, f){
    if(st.orc && kind === 'sk' && !has(c, I.knife) && !has(c, I.dagger)) return v - 2;
    return v; },
  pdfPage:(s) => s==='start' ? PG0 : PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => s==='start' ? PG0 : PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [];
    const sp = Object.values(SP).filter(s => has(c, s)).map(s => s.replace(/ Spell$/, ''));
    if(sp.length) r.push(['Spells', sp.join(', ')]);
    const L = ['D', 'E', 'A', 'T', 'H'].filter(L => F['l' + L]); if(L.length) r.push(['Letters seen', L.join(' ')]);
    if(has(c, I.bow)) r.push(['Arrows', String(num(F.arrows))]);
    if(F.rain) r.push(['Magic', 'drained by the golden rain']);
    return r; }
};
window.BOOKS.ff14 = book0;
})();
