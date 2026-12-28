const CAVE = {flute:[74, 'Blow the flute'], stick:[345, 'Read the runes on the stick'], rose:[317, 'Smell the rose'], book:[356, 'Read the book']};
const dsum = r => r.reduce((a, b) => a + b, 0);
const fnx = {
  /* two dice (plus any add) against your current Skill */
  skRoll(c, s, h){ const r = h.roll(2), t = dsum(r) + num(s.add), k = num(c.sk), ok = t <= k;
    h.rec(s.q || 'Roll two dice against your Skill', r, 6, num(s.add), ok ? 'not over your Skill' : 'over your Skill'); return [to(ok ? s.y : s.n)]; },
  ashRoll(c, s, h){ const r = h.roll(2), t = dsum(r); h.rec('Ash shoots: two dice against his Skill of 9', r, 6, 0, t <= 9 ? 'a hit' : 'a miss'); return [to(t <= 9 ? s.y : s.n)]; },
  /* frostbite: Skill lost to it is restored by the Snow Witch's warming potion (24) */
  frost(c, s, h){ const F = F0(c); F.frost = num(F.frost) + s.n; if(s.n >= 3) F.frostArm = 1; return []; },
  cureFrost(c, s, h){ const F = F0(c), n = num(F.frost); delete F.frost; delete F.frostArm; if(n){ h.chg(c, 'sk', n, {why:'your frostbite is cured'}); } return []; },
  losePack(c, s, h){ const keep = []; const lost = inv(c).filter(x => !/^(Leather Armor)$/.test(x)); c.inv = inv(c).filter(x => /^(Leather Armor)$/.test(x));
    h.say(c, `Gone with your backpack: ${lost.join(', ') || 'nothing'}, all your gold (${num(c.gold)}) and your Provisions (${num(c.prov)}).`); c.gold = 0; c.prov = 0; if(c.ffPot) c.ffPot = ''; return []; },
  /* the Gnome's cupboard: the flute, the rune stick, the rose and the book, each once */
  cave74(c, s, h){ const F = F0(c), D = F.cave = F.cave || {}; if(s.done) D[s.done] = 1;
    const o = Object.entries(CAVE).filter(([k]) => !D[k]).map(([k, [n, l]]) => [l, n]);
    if(s.book && !D.bookOpen) o.unshift(['Open the book', 97]);
    return [ch('What next?', ...o, ['Leave the cave and turn left into the tunnel', 198])]; },
  goblinDaggers(c, s, h){ const r = h.roll(1)[0]; h.rec('The Goblins throw their daggers', [r], 6, 0, r <= 2 ? '1 or 2' : r <= 4 ? '3 or 4' : '5 or 6'); return [to(r <= 2 ? 140 : r <= 4 ? 330 : 245)]; },
  /* the Ice Demon's freezing gas and the White Dragon's breath: one die after each Attack Round, tapped */
  gas(c, st, f, r, h){ if(f.foes[0].st <= 0) return;
    if(r == null) return {label:'Roll one die for the Ice Demon\'s freezing gas', n:1, hint:'1, 2 or 3: the gas hits you for 1 Stamina'};
    if(r[0] <= 3){ h.chg(c, 'st', -1, {why:'the freezing gas'}); if(num(c.st) <= 0) return 'dead'; } else h.say(c, 'The freezing gas misses.'); },
  breath(c, st, f, r, h){ if(f.foes[0].st <= 0 || (f.champs || []).some(x => x.st > 0)) return;
    if(h.F(c).ringCold){ if(r == null) h.say(c, 'Your gold ring guards you from the Dragon\'s freezing breath.'); return; }
    if(r == null) return {label:'Roll one die for the White Dragon\'s freezing breath', n:1, hint:'1 or 2: you lose 2 more Stamina'};
    if(r[0] <= 2){ h.chg(c, 'st', -2, {why:'the freezing breath'}); if(num(c.st) <= 0) return 'dead'; } else h.say(c, 'The icy blast misses you.'); },
  /* the Banshee: before each Attack Round, two dice against your Skill or you lose that round */
  fear185(c, st, f, r, h){ if(r == null) return {label:'Roll two dice against your Skill: are you paralysed by fear?', n:2, hint:`Over your Skill of ${num(c.sk)}: you lose this Attack Round`};
    const t = r[0] + r[1]; f._fail = t > num(c.sk); h.say(c, f._fail ? `You roll ${t}: paralysed by fear, you lose this Attack Round.` : `You roll ${t}: you master your fear.`); },
  drain159(c, s, h){ const F = F0(c), a = num(F.r159); delete F.r159; return [sk(-a, 'the cursed ring'), {t:'stD', d:'2d6', q:'Roll two dice: Stamina drained by the ring'}]; },
  breakEggs(c, s, h){ let n = 0; while(inv(c).includes(I.egg)){ inv(c).splice(inv(c).indexOf(I.egg), 1); n++; } if(n) h.say(c, `Your dragon egg${n > 1 ? 's are' : ' is'} broken.`); return []; },
  newSword(c, s, h){ const F = F0(c); const add = !F.goodSword || F.broken; delete F.broken; F.goodSword = 1; return add ? [sk(1, s.n || 'the new sword')] : [sk(1, s.n || 'the new sword')]; },
  /* 171: up to 600 Gold Pieces; for each 50 you take, leave one item behind */
  treasure171(c, s, h){ const items = inv(c).filter(x => !/^(Leather Armor|Backpack)$/.test(x)), max = Math.min(12, items.length);
    const o = []; for(let k = 0; k <= max; k++) o.push([`Take ${k * 50} Gold Pieces${k ? ` (leave ${k} item${k > 1 ? 's' : ''} behind)` : ''}`, [fn('take171', {k})]]);
    return [ch('How much gold will you take?', ...o)]; },
  take171(c, s, h){ if(!s.k) return [fn('after171')]; return [ch(`Choose an item to leave behind (${s.k} to go):`, ...inv(c).filter(x => !/^(Leather Armor|Backpack)$/.test(x)).map(x => [x, [drop(x), gold(50, 'the Snow Witch\'s treasure'), fn('take171', {k:s.k - 1})]]))]; },
  after171(c, s, h){ return [ch('A junction in the escape tunnel.', ['Turn left', 61], ['Turn right', 388])]; },
  /* 200: take any three of the five finds */
  store200(c, s, h){ const F = F0(c), got = F.s200 = F.s200 || [];
    const all = [['Ground minotaur horn', I.horn], ['Garlic', I.garlic], ['A box full of teeth', I.teeth], ['A jar of pickled lizards\' tails', I.lizard], ['Four dragon eggs', [I.egg, I.egg, I.egg, I.egg]]].filter(([n]) => !got.includes(n));
    if(got.length >= 3 || F.s200done){ delete F.s200; delete F.s200done; return [to(150)]; }
    return [ch(`You may take three items${got.length ? ' (taken: ' + got.join(', ') + ')' : ''}:`, ...all.map(([n, it]) => [n, [item(...[].concat(it)), fn('pick200', {n}), fn('store200')]]), ['That is all', [fn('done200'), fn('store200')]])]; },
  pick200(c, s, h){ (F0(c).s200 = F0(c).s200 || []).push(s.n); return []; },
  done200(c, s, h){ F0(c).s200done = 1; return []; },
  sneeze(c, s, h){ const r = h.roll(1)[0]; h.rec('Stubb sneezes', [r], 6, 0, r <= 2 ? 'stumble left' : r <= 4 ? 'stumble right' : 'keep your balance'); return [to(r <= 2 ? 94 : r <= 4 ? 326 : 107)]; },
  lots259(c, s, h){ const r = h.roll(1)[0]; h.rec('Draw lots for the casket', [r], 6, 0, r <= 2 ? 'you' : r <= 4 ? 'Stubb' : 'Redswift'); return [to(r <= 2 ? 73 : r <= 4 ? 196 : 353)]; },
  lots353(c, s, h){ const r = h.roll(1)[0]; h.rec('Draw lots for the boots', [r], 6, 0, r <= 2 ? 'Stubb' : r <= 4 ? 'Redswift' : 'you'); return [to(r <= 2 ? 203 : r <= 4 ? 265 : 379)]; },
  rocks268(c, s, h){ const r = h.roll(1)[0]; h.rec('Leap from rock to rock', [r], 6, 0, r <= 3 ? 'you slip' : 'safely across'); return [to(r <= 3 ? 124 : 162)]; },
  spear249(c, s, h){ const r = h.roll(1)[0]; h.rec('Hurl the spear', [r], 6, 0, r === 1 ? 'it slips' : 'it strikes'); return [drop(I.spear), to(r === 1 ? 157 : 219)]; },
  igloo(c, s, h){ const n = Math.min(2, num(c.prov)); c.prov = num(c.prov) - n; h.say(c, n ? `You eat ${n} portion${n > 1 ? 's' : ''} of your Provisions (no Stamina gained).` : 'You have no Provisions to eat.'); return []; },
  share285(c, s, h){ if(num(c.prov) >= 3){ c.prov = num(c.prov) - 3; h.say(c, 'You share three portions of Provisions: one for you, one each for Redswift and Stubb.'); return []; } return []; },
  warrior313(c, s, h){ const r = h.roll(1)[0], W = [['Knight', 9, 10], ['Barbarian', 8, 8], ['Dwarf', 7, 6], ['Elf', 7, 5], ['Ninja', 6, 6], ['Axeman', 6, 7]][r - 1];
    h.rec('Which warrior does the copper ring summon?', [r], 6, 0, W[0]);
    return [fight(foe('White Dragon', 12, 14), {champs:[foe(W[0], W[1], W[2])], win:139, postRound:'breath', note:'Your summoned warrior fights first; if he falls, you fight on.'})]; },
  /* 340: the number you rolled testing your Luck at 33 */
  luck33(c, s, h){ const r = h.roll(2), t = dsum(r), ok = t <= num(c.lk); F0(c).luck33 = t; h.rec('Test your Luck: the whip and the dart', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); h.chg(c, 'lk', -1, {why:'testing your Luck'}); return [to(ok ? 226 : 340)]; },
  odd340(c, s, h){ const t = num(F0(c).luck33); if(t % 2) return [to(108)]; return [st(-3, 'the dart in your arm'), to(177)]; }
};
const fnDice = {
  luck33:(c) => ['Test your Luck: the whip and the dart', 2, `Luck ${num(c.lk)}`],
  skRoll:(c, s) => [s.q || 'Roll two dice against your Skill', 2, `Skill ${num(c.sk)}${s.add ? ` (the book adds ${s.add} to the roll)` : ''}`],
  ashRoll:() => ['Ash fires at the Death Hawk: roll two dice', 2, 'Ash\'s Skill is 9'],
  goblinDaggers:() => ['Roll one die for the Goblins\' daggers', 1, '1–2, 3–4 or 5–6'],
  sneeze:() => ['Stubb sneezes: roll one die', 1, ''],
  lots259:() => ['Draw lots: roll one die', 1, '1–2 you, 3–4 Stubb, 5–6 Redswift'],
  lots353:() => ['Draw lots for the boots: roll one die', 1, '1–2 Stubb, 3–4 Redswift, 5–6 you'],
  rocks268:() => ['Leap the rocks: roll one die', 1, '1–3 you slip'],
  spear249:() => ['Hurl the spear: roll one die', 1, 'A 1 misses'],
  warrior313:() => ['Rub the copper ring: roll one die', 1, 'Which warrior appears']
};
const book0 = {id:'ff:9', sys:'ff', title:'Caverns of the Snow Witch', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice, rulings:[], eatAny:4, potDoses:1, kit:['Leather Armor', 'Backpack'],
  kitText:'You start with a sword, leather armor, a backpack and 10 Provisions (no lantern), and one potion of your choice.',
  test(c, t){
    if(t === 'silver') return [I.flute, I.arrows].some(x => inv(c).includes(x));
    if(t === 'disc') return [I.discSq, I.discCi, I.discSt].some(x => inv(c).includes(x));
    if(t === 'shield') return inv(c).includes(I.shield);
    if(t === 'light') return inv(c).includes(I.candle) && inv(c).includes(I.tinder); },
  fightAdj(c, st, kind, x, v, f){
    if(kind === 'sk' && st.preRoll === 'fear185' && f && f._fail) return -99;
    return v; },
  sectionLabel:id => String(id),
  pdfPage:(s) => s==='start' ? PG0 : PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => s==='start' ? PG0 : PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [];
    if(num(F.frost)) r.push(['Frostbite', `−${F.frost} Skill${F.frostArm ? ', in your sword arm' : ''}`]);
    const k = []; if(F.genie) k.push('the Genie will make you invisible once'); if(F.airSpell) k.push('"Gul Sang Abi Daar" stops an Air Elemental'); if(F.ringCold) k.push('the gold ring guards you from cold'); if(F.ringCopper) k.push('the copper ring can summon a warrior once'); if(F.egg) k.push('you drank the dragon\'s egg concoction'); if(F.health) k.push('you drank the Potion of Health');
    if(k.length) r.push(['You know', k.join('; ')]);
    return r; }
};
window.BOOKS.ff9 = book0;
})();
