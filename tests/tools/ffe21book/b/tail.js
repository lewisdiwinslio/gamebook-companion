const RULINGS = [
  ['Your equipment', 'You start with a sword, a backpack with Provisions for ten meals and Henry Delacor’s leather pouch holding one emerald eye. The book gives you no gold, no shield and no potion.'],
  ['Eating', 'You may eat a meal (4 Stamina) at any time except in a fight: it is offered among your choices.'],
  ['Littlebig', 'Where the book says Littlebig fights beside you, the battle card shows him on your side with his Skill of 8; the foe attacks only you.'],
  ['Keys and boxes', 'Each key carries a paragraph number. Where the book tells you to turn to the number on a key, the guide offers each key you hold.'],
  ['The poison', 'Henry Delacor gives you fourteen days. The book never counts the days, so neither does the guide.']
];
const shop = (c, L, key, q) => [ch(q, ...L.filter(([n]) => !hasI(c, n)).map(([n, p]) => [`Buy ${n} (${p} Gold ${p > 1 ? 'Pieces' : 'Piece'})`, [gold(-p), item(n), fn(key)], 'gold>=' + p]), ['Buy nothing more', []])];
const fnx = {
  lkT(c, s, h){ const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1); h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? A(s.y) : A(s.n); },
  skT(c, s, h){ return [fn('skR', s)]; },
  skR(c, s, h){ const mod = num(s.mod), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure'); h.say(c, `${t} against your Skill of ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? A(s.y) : A(s.n); },
  /* take what you want from a find */
  pick(c, s){ const L = (s.items || []).filter(n => !hasI(c, n)); if(!L.length) return []; return [ch('Which of these do you take?', ...L.map(n => [`Take the ${n.charAt(0).toLowerCase() + n.slice(1)}`, [item(n), fn('pick', {items:L.filter(x => x !== n)})]]), ['Take nothing more', []])]; },
  shop329(c){ return shop(c, SHOP329, 'shop329', 'Today’s Specials: buy what you want before you leave.'); },
  shop11(c){ return shop(c, SHOP11, 'shop11', 'Pia’s potions, 5 Gold Pieces each.'); },
  /* the sleeping chair: gold gone and a blunt sword in place of yours */
  blunt5(c, s, h){ c.gold = 0; c.sorW = {n:'Blunt short sword', atk:-2, dmg:2, sword:true, edge:true}; h.say(c, 'All your gold is gone, and your sword is now a blunt short sword: −2 Skill while you use it.'); return []; },
  newSword(c, s, h){ c.sorW = Object.assign({}, SWORD, {n:s.n || 'Sword'}); return []; },
  vigdis39(c, s, h){ c.gold = 0; const lost = h.rul(c, 'r39') === 'b' ? ['Gold nugget', 'Dragon coin', 'Gold ring', 'Gold bracelet'].filter(n => hasI(c, n)) : []; lost.forEach(n => h.dropItem(c, n)); h.say(c, `You hand over all your gold${lost.length ? ' and ' + lost.join(', ') : ''}.`); return []; },
  /* the teleport home: everything you took from the labyrinth is gone */
  tele302(c, s, h){ const keep = ['Emerald eye'].concat(SHIELDS); c.inv = inv(c).filter(n => keep.includes(n)); c.gold = 0; c.prov = 0; h.say(c, 'Back in the woodcutter’s hut with your sword and an empty backpack.'); return []; },
  collar316(c, s, h){ if(hasI(c, 'Bronze shield')){ h.dropItem(c, 'Bronze shield'); h.chg(c, 'sk', -1, {why:'leaving the bronze shield behind'}); } if(hasI(c, 'Polished shield')) h.dropItem(c, 'Polished shield'); F0(c).collar = 1; return []; },
  /* keys and the five boxes */
  keys(c){ const L = keysHeld(c).filter(([n, k]) => !F0(c)['v' + k]); return [ch('Which key do you try? Turn to the number stamped on it.', ...L.map(([n, k]) => [`The ${n.replace(/ \(\d+\)/, '').toLowerCase()}: turn to ${k}`, [to(k)]]), ['You have no more keys to try', [to(390)]])]; },
  keyBreak276(c){ const L = keysHeld(c); if(!L.length) return []; return [ch('One key breaks off in the lock. Which one did you jam in?', ...L.map(([n]) => [`The ${n.replace(/ \(\d+\)/, '').toLowerCase()}`, [drop(n)]]))]; },
  /* the Flesh Grubs */
  grubs143(c, s, h){ const r = h.roll(1); h.rec('How many Flesh Grubs: one die and 6', r, 6, 6); F0(c).grubs = r[0] + 6; h.say(c, `${F0(c).grubs} Flesh Grubs crawl on to you.`); return [fn('grubKill', {n:[to(102)], y:[to(271)]})]; },
  grubKill(c, s, h){ const F = F0(c); F.grubs = num(F.grubs); const r = h.roll(2), k = r[0] + r[1]; h.rec(`Grubs you kill (${F.grubs} on you)`, r, 6, 0, k >= F.grubs ? 'All of them' : 'Some are left'); if(k >= F.grubs){ F.grubs = 0; h.say(c, 'You kill them all.'); return A(s.n); } F.grubs -= k; h.say(c, `You kill ${k}; ${F.grubs} are left.`); return A(s.y); },
  grubHurt(c, s, h){ const n = num(F0(c).grubs); if(n > 0) h.chg(c, 'st', -n, {why:`${n} Flesh Grub${n > 1 ? 's' : ''}`}); if(num(c.st) <= 0) return [end('dead', 'The Flesh Grubs eat into your flesh.')]; return []; },
  /* the Plague Rats */
  rats182(c, s, h){ const F = F0(c); if(F.rats == null) F.rats = 37; const r = h.roll(1), k = r[0] + num(c.sk); h.rec(`Plague Rats killed: one die and your Skill (${F.rats} left)`, r, 6, num(c.sk)); F.rats = Math.max(0, F.rats - k); h.say(c, `You kill ${k}. ${F.rats} left.`); if(F.rats > 0){ h.chg(c, 'st', -1, {why:'rat bites'}); if(num(c.st) <= 0) return [end('dead', 'The Plague Rats overwhelm you.')]; return [fn('rats182')]; } delete F.rats; return []; },
  lose264(c, s, h){ const r = h.roll(1); h.rec('How many items the wizard takes: one die', r, 6, 0); h.say(c, `The wizard takes ${r[0]} item${r[0] > 1 ? 's' : ''}.`); return [{t:'lose', n:r[0], q:'The wizard takes an item into his dimension'}]; },
  vamp107b(c){ return [fight(foe('Vampire', 10, Math.max(1, num(F0(c)._foeSt) || 12)), {win:83})]; },
  /* fights */
  bat95(c, st, f, h){ if(f.foes[0].st > 0 && f.foes[1].st > 0){ h.chg(c, 'st', -1, {why:'the second Vampire Bat at your neck'}); } },
  kris195(c, st, f, r, h){ const x = f.foes[0]; if(x && x.st > 0){ x.sk = Math.max(0, num(x.sk) - 2); h.say(c, `The kris knife: the Hell Demon’s Skill drops to ${x.sk}.`); } },
  gas137(c, st, f, r, h){ if(f.rnd !== 1 || f.gas) return null; if(!r) return {label:'The poison gas: Test your Luck', n:2}; f.gas = 1; const t = r[0] + r[1], ok = t <= num(c.lk); c.lk = Math.max(0, num(c.lk) - 1); if(ok) h.say(c, `Lucky (${t}): the gas misses. Luck ${c.lk}.`); else { h.chg(c, 'st', -4, {why:'the dragon’s poison gas'}); h.say(c, `Unlucky (${t}). Luck ${c.lk}.`); } return null; }
};
const book0 = {id:'ff:Eye of the Dragon', sys:'ff', title:'Eye of the Dragon', series:'Fighting Fantasy', start:'start', S, fn:fnx, potion:false, gold0:0, prov0:10,
  rulings:[
    {k:'r39', q:'Paragraph 39: you “pick out all the gold coins and items” for Vigdis.', why:'The words can mean your gold coins and gold items, or your gold and all your items.', a:'All your Gold Pieces', b:'All your Gold Pieces and your gold things (nugget, coin, ring, bracelet)'},
    {k:'r135', q:'Paragraphs 135 and 247 ask for Stinger Leaves, which the book never names when you find them.', why:'The only leaves you can carry are the foul-smelling dried leaves in the room of breastplates (37).', a:'Those dried leaves are the Stinger Leaves', b:'No leaves you carry count'},
    {k:'r313', q:'Paragraph 313: “if you are still alive after three Attack Rounds”, turn to 161.', why:'The book does not say what happens if you kill the Orc in fewer rounds.', a:'You still turn to 161 when the Orc falls', b:'You still turn to 161 when the Orc falls'}],
  kit:['Backpack', 'Emerald eye'], weapon:'Sword',
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, ''],
    grubs143:() => ['How many Flesh Grubs: one die and 6', 1, ''], grubKill:() => ['How many grubs you kill: two dice', 2, ''], rats182:() => ['Plague Rats killed: one die and your Skill', 1, ''], lose264:() => ['How many items the wizard takes: one die', 1, '']},
  kitText:'Your sword, a backpack with Provisions for ten meals, and a leather pouch with one emerald eye. No gold.',
  startLine:'The woodcutter’s hut in Darkwood Forest.',
  onRoll(c){ c.gold = 0; c.prov = 10; c.sorW = Object.assign({}, SWORD); },
  test(c, t){ const F = F0(c);
    if(t === 'anyKey') return keysHeld(c).length > 0;
    if(t === 'eyes2') return cnt(c, 'Emerald eye') >= 2;
    if(t === 'shield') return SHIELDS.some(n => hasI(c, n));
    if(t === 'stinger') return hasI(c, 'Dried leaves') && !(c.sf && c.sf.rul && c.sf.rul.r135 === 'b');
    if(/^[a-zA-Z]\w*$/.test(t)) return !!F[t]; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const o = [];
    if(num(c.st) < num(c.stI) && num(c.prov) > 0) o.push([`Eat a meal (4 Stamina; ${num(c.prov)} left)`, [prov(-1), st(4, 'a meal')]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN]
};
for(const k of Object.keys(S)) S[k].s.unshift(flag('v' + k));
const T2M = {keys:['14', '34', '85', '192', '325', '390'], grubs143:['102', '271'], vamp107b:['83']};
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = [...(T2M[x.f] || [])];
    for(const k of ['y', 'n', 'to']){ if(k === 'n' && x.y === undefined) continue; const v = x[k]; if(typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); else if(Array.isArray(v)) v.forEach(z => { if(z && z.t === 'goto') o.push(String(z.to)); }); else if(v && v.t === 'goto') o.push(String(v.to)); }
    if(o.length) x.to2 = [...new Set(o)]; }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
window.BOOKS.ffe21 = book0;
})();
