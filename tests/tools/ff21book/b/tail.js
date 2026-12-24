const hasI = (c, n) => inv(c).includes(n);
/* what the leather pouch on your belt holds, besides the gold rings (the Black Imp takes it all at 199) */
const POUCH = ['Bottle of Blue Dye', 'Brass Clock Hands', 'Glass Balls', 'Iron Key', 'Phial of Red Dust', 'Phial of Anti-poison', 'Mirror', 'Wooden Whistle', 'Nuts and Berries'];
const RULINGS = [];
const fnx = {
  ring(c, s, h){ const F = F0(c); F.rings = Math.max(0, num(F.rings) + s.n); h.say(c, `${s.n > 0 ? 'A gold ring' : 'One gold ring gone'}${s.why ? ' (' + s.why + ')' : ''}: you hold ${F.rings} gold ring${F.rings === 1 ? '' : 's'}.`); return []; },
  noGold(c, s, h){ const F = F0(c); if(num(F.rings)) h.say(c, `He takes all ${F.rings} of your gold rings.`); F.rings = 0; return []; },
  oddEven(c, s, h){ const n = num(F0(c).rings); h.say(c, `You hold ${n} gold ring${n === 1 ? '' : 's'}: an ${n % 2 ? 'odd' : 'even'} number.`); return [to(n % 2 ? s.odd : s.even)]; },
  rings11(c, s, h){ const n = num(F0(c).rings); h.say(c, `You hold ${n} gold ring${n === 1 ? '' : 's'}.`); return [to(n <= 3 ? 278 : n <= 7 ? 92 : 345)]; },
  /* a number the book asks you to work out and turn to: a wrong number would send you to a paragraph that makes no sense */
  riddle(c, s, h){ return [{t:'num', q:s.q, min:1, max:400, k:s.k, btn:'Turn to it', simAns:s.ok}, fn('riddle2', {k:s.k, ok:s.ok, bad:s.bad})]; },
  riddle2(c, s, h){ return num(F0(c)[s.k]) === s.ok ? [to(s.ok)] : [note('That paragraph would not make sense: the book sends you to ' + s.bad + '.'), to(s.bad)]; },
  stDie(c, s, h){ return [{t:'dice', d:'1d6', k:'sd', q:`Roll one die and lose that many Stamina (${s.why})`}, fn('stDie2', {why:s.why})]; },
  stDie2(c, s, h){ const d = num(F0(c).sd); h.chg(c, 'st', -d, {why:s.why}); return []; },
  vs3(c, s, h){ return [{t:'dice', d:'3d6', k:'d3', q:`Roll three dice: ${num(c.sk)} or less (your Skill) succeeds`}, fn('vs3b', {y:s.y, n:s.n})]; },
  vs3b(c, s, h){ const ok = num(F0(c).d3) <= num(c.sk); h.say(c, ok ? 'Success.' : 'Failure.'); return [to(ok ? s.y : s.n)]; },
  imp(c, s, h){ const F = F0(c); const gone = inv(c).filter(x => POUCH.includes(x)); c.inv = inv(c).filter(x => !POUCH.includes(x));
    h.say(c, 'The Black Imp has emptied your pouch' + (num(F.rings) ? `: ${F.rings} gold ring${F.rings === 1 ? '' : 's'}` : '') + (gone.length ? (num(F.rings) ? ', ' : ': ') + gone.join(', ') : '') + '.'); F.rings = 0; return []; },
  magicSword(c, s, h){ const F = F0(c); F.magicSword = 1; c.inv = inv(c).concat(['Magic Broadsword']); c.sorW = {n:'Magic Broadsword', atk:0, dmg:2, sword:true, edge:true, magic:true}; h.say(c, 'You fight with the magic broadsword now.'); return []; },
  /* fight hooks */
  boneDevil(c, st, f, r, h){ if(!r) return {label:'The Bone Devil\u2019s mind attack: roll one die (1 or 2, its fear paralyses you)', n:1}; if(r[0] <= 2) return [to(265)]; h.say(c, 'You resist its mental attack.'); },
  spider5(c, st, f, h){ const x = f.foes[0]; if(x && x.st > 0 && f.rnd >= 5){ F0(c).k_spider = x.st; return [note(`Note the Giant Spider: Skill 7, Stamina ${x.st}.`), to(64)]; } },
  fireDemon(c, st, f, r, h){ if(f.foes[0].st <= 0) return; if(!r) return {label:'The Fire Demon\u2019s flame and whip: roll one die', n:1};
    if(r[0] <= 2){ h.chg(c, 'st', -2, {why:'the flame from its nostrils'}); } else if(r[0] <= 4){ h.chg(c, 'st', -1, {why:'its whip'}); } else h.say(c, 'Flame and whip both miss.'); if(num(c.st) <= 0) return 'dead'; },
  hellhound(c, st, f, r, h){ if(f.foes[0].st <= 0) return; if(!r) return {label:'The Hellhound\u2019s flame: roll one die (1 or 2 burns you)', n:1}; if(r[0] <= 2){ h.chg(c, 'st', -1, {why:'the Hellhound\u2019s flame'}); if(num(c.st) <= 0) return 'dead'; } else h.say(c, 'The flame misses.'); },
  bats(c, st, f, h){ if(f.foes[0].st > 0 && f.foes[1] && f.foes[1].st > 0){ h.chg(c, 'st', -1, {why:'the second bat sucks your blood'}); if(num(c.st) <= 0) return [end('dead', 'The Vampire Bats drain you.')]; } },
  bleed(c, st, f, h){ if(f._bleed && f.rnd > f._bleed){ h.chg(c, 'st', -2, {why:'loss of blood'}); if(num(c.st) <= 0) return [end('dead', 'You bleed to death.')]; } if(!f._bleed && f.lost > 0) f._bleed = f.rnd; },
  bleedAll(c, st, f, h){ if(f.foes[0].st > 0){ h.chg(c, 'st', -2, {why:'loss of blood'}); if(num(c.st) <= 0) return [end('dead', 'You bleed to death.')]; } },
  drown3(c, st, f, h){ if(f.last && f.last.t === 'hit') f._won = f.rnd; if(f.foes[0].st > 0 && f.rnd - num(f._won) >= 3) return [end('dead', 'You drown in the Tentallus\u2019s grip.')]; },
  rats(c, st, f, h){ if(f.lost > 0 && f.foes.some(x => x.st > 0)){ F0(c).k_rats = f.foes.map(x => x.st); return [to(165)]; } },
  tug(c, st, f, h){ if(!f.as || f.as.rnd !== f.rnd || f._tug === f.rnd) return; f._tug = f.rnd; const you = f.as.you, them = Object.values(f.as.them)[0];
    if(you > them) f._tw = num(f._tw) + 1; else if(them > you) f._tl = num(f._tl) + 1;
    h.say(c, `Tug-of-war: you have won ${num(f._tw)} round${num(f._tw) === 1 ? '' : 's'}, the caveman ${num(f._tl)}.`);
    if(num(f._tw) >= 4) return [to(352)]; if(num(f._tl) >= 4) return [to(99)]; }
};
const fnDice = {};
def('start', note('You have nothing but the rags you wear. There are no Provisions in this book; you will find ways to restore Stamina on the way.'), to(1));
const book0 = {id:'ff:21', sys:'ff', title:'Trial of Champions', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice, rulings:RULINGS, potion:false,
  kit:[], gold0:0,
  kitText:'A galley-slave in the Arena of Death: you carry nothing. There are no Provisions and no potion in this book.',
  startLine:'You are a slave of Lord Carnuss on Blood Island.',
  noWeapon:c => 0,
  test(c, t){ if(t === 'phials2') return inv(c).filter(x => /^Phial/.test(x)).length >= 2; },
  onEnter(c, id){ const F = F0(c); if(F.grubs && /^\d+$/.test(String(id)) && id !== '201') return [st(-1, 'the Flesh Grubs')]; return []; },
  fightStart(c, st, f, h){ const F = F0(c);
    if(st.kept && F['k_' + st.kept] != null){ f.foes[0].st = F['k_' + st.kept]; delete F['k_' + st.kept]; }
    if(st.keptAll && Array.isArray(F['k_' + st.keptAll])){ F['k_' + st.keptAll].forEach((v, i) => { if(f.foes[i]) f.foes[i].st = v; }); delete F['k_' + st.keptAll]; } },
  fightAdj(c, st, kind, x, v, f){
    if(kind === 'dmg' && st.skel && hasI(c, 'Hammer')) v = 2;
    if(kind === 'dmg' && st.dog && f && f.as && f.as.rnd === f.rnd && Object.values(f.as.them).some(a => a >= f.as.you)) v = 0;
    if(kind === 'foeDmg' && st.tugOfWar) v = 0;
    return v; },
  pdfPage:(s) => s==='start' ? PG0 : PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => s==='start' ? PG0 : PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [];
    r.push(['Gold rings', String(num(F.rings))]);
    if(F.grubs) r.push(['Flesh Grubs', '\u22121 Stamina each new section']);
    if(F.flog) r.push(['Flogged', 'add 3 to the race rolls']);
    return r; }
};
window.BOOKS.ff21 = book0;
})();
