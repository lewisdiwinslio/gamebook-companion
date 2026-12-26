const RULINGS = [
  ['Presence', 'Your Presence is rolled with your other scores: one die, halved and rounded up, plus 4. It can rise above its Initial value but never above 12. Where the book says to roll two dice against your Presence, the guide asks you to roll.'],
  ['Knife and shield', 'You begin with only a knife. Until you have a sword, each time you hit an enemy the guide asks you to roll one die: 5 or 6 does the usual 2 Stamina, 1–4 only 1. Without a shield you have −1 to your Attack Strength.'],
  ['Meals you must eat', 'Where the book says you must eat a meal, the guide takes a Provision (or a bottle of slime) without giving Stamina. With nothing to eat you lose 2 Stamina instead. You may also eat at any time out of a fight for 4 Stamina; you can carry at most 12 Provisions.'],
  ['Lung Rot', 'While you have Lung Rot, the guide takes 2 Stamina at the start of each fight, as 315 says, and adds the extra losses the book gives for it.'],
  ['Turning to a number you work out', 'Where the book has you work out a number (the facets of your gems, a name turned into a number, a page in the herbiary, the links of a chain), the guide asks you for the number and turns there. A wrong number takes you wherever it leads, as in the book.'],
  ['Gems with numbers', 'The guide keeps the facets and carats the book gives your gems: the Sapphire 50, the Topaz 24, the Ruby 36 (60 once it becomes a Fire Ruby), the Tiger Eye (the book never gives it facets, so it counts as none) and the Diamond of 280 carats.'],
  ['Fights where only the highest Attack Strength wounds', 'Against the Hydra-Snake, the two-headed Lizard Men and the Giant Skeletons, you roll for each Attack Strength in turn and only the highest of all does damage. The guide does not offer Luck in these fights.'],
  ['Potions and drinks', 'The Potion of Stamina, the Potion of Luck, Monks’ Herbal Liqueur, the grog, the Rat’s Tail potion, Blade Venom and Spectrebane are offered among your choices at any time out of a fight. The Blue Potion can be drunk out of a fight too: its effect (237) then lasts for your next fight.'],
  ['Parraine', 'If you accept Parraine, the guide offers its three services: curing a disease or healing up to 8 Stamina among your choices, and making a hit do 6 Stamina in a fight right after you wound an enemy.'],
  ['Hermit and apprentice', 'When the hermit or Vesperen tells you about a subject, the guide brings you back and offers the subjects you have not yet chosen.'],
  ['The Black Skeleton’s fire', 'In the fight at 224 the guide asks you to roll for the fire breath after each round. Before the round you may choose to spend 1 Luck to add 2 to that roll.']
];
const RUBY = c => hasI(c, 'Fire Ruby (60 facets)') ? 60 : hasI(c, 'Ruby (36 facets)') ? 36 : 0;
const hasRuby = c => RUBY(c) > 0;
const hasSword = c => inv(c).some(x => /^(Sword|Rusty sword|Captain’s cutlass)$/.test(x));
const magicSword = c => hasI(c, 'Captain’s cutlass');
const hasLiq = c => inv(c).some(x => /^Monks’ Herbal Liqueur/.test(x));
const emptyB = c => inv(c).filter(x => /^(Empty potion bottle|Glass bottle|Decanter)$/.test(x));
const anyPotion = c => inv(c).filter(x => /^(Potion of Stamina|Potion of Luck|Blue Potion|Rat’s Tail potion)$/.test(x));
const PZA = {ruby:c => RUBY(c) * 2 + 30, hermit:() => 94, rubyF:c => RUBY(c), topaz:() => 240, diamond:() => 10, sapph7:() => 350, four:c => 2 * (50 + 24 + RUBY(c)), half4:c => Math.floor((50 + 24 + RUBY(c)) / 2), carats:() => 280, runes:() => 256};
const meal = c => { if(num(c.prov) > 0){ c.prov = num(c.prov) - 1; return 'a Provision'; } if(hasI(c, 'Bottle of slime')){ H2.drop(c, 'Bottle of slime'); c.inv.push('Glass bottle'); return 'a bottle of slime'; } return ''; };
const dz2 = (k, q) => dz(k, '2d6', q);
const skNow = c => num(c.sk);
const fnx = {
  lkT(c, s, h){ const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1);
    h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? s.y : s.n; },
  skT(c, s, h){ return [fn('skR', s)]; },
  skR(c, s, h){ const mod = num(s.mod), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure');
    h.say(c, `Test your Skill: ${t} against ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? s.y : s.n; },
  pz(c, s, h){ const a = s.a || (s.key && PZA[s.key] ? PZA[s.key](c) : 1); return [{t:'num', q:s.q, k:'pz', min:1, max:400, goto:true, btn:'Turn to it', simAns:a || 1}]; },
  pzFound(c, s, h){ return [{t:'num', q:s.q, k:'pz', min:1, max:400, goto:true, btn:'Turn to it', simAns:290}]; },
  mustEat(c, s, h){ const m = meal(c); if(m) h.say(c, `You must eat: ${m} goes, with no Stamina gained.`); else { c.st = num(c.st) - 2; h.say(c, `You have nothing to eat: −2 Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return [end('dead', 'You collapse from hunger.')]; } return []; },
  provUp(c, s, h){ const n = Math.max(0, Math.min(num(s.n), 12 - num(c.prov))); c.prov = num(c.prov) + n; h.say(c, `Provisions: ${c.prov}.`); return []; },
  pres(c, s, h){ const F = F0(c); F.pres = Math.max(0, Math.min(12, num(F.pres) + num(s.by))); h.say(c, `Presence ${s.by > 0 ? '+' : ''}${s.by}: ${F.pres}.`); if(F.pres <= 0) return [end('dead', 'Your Presence is gone: your soul is extinguished.')]; return []; },
  presT(c, s, h){ return [dz2('pr', s.q || 'Roll two dice against your Presence'), fn('presT2', s)]; },
  presT2(c, s, h){ const F = F0(c), t = num(F.pr) + num(s.add); h.say(c, `${t} against your Presence of ${num(F.pres)}.`); return A(t <= num(F.pres) ? s.y : s.n); },
  race(c, s, h){ return [dz2('ra', s.q || 'Your Attack Strength: two dice'), dz2('rb', 'Your opponent’s: two dice'), fn('race2', s)]; },
  race2(c, s, h){ const F = F0(c), a = num(F.ra) + skNow(c), b = num(F.rb) + num(s.sk); h.say(c, `${a} against ${b}.`); if(a === b){ h.say(c, 'A draw: roll again.'); return [fn('race', s)]; } return A(a > b ? s.y : s.n); },
  dropRe(c, s, h){ const re = new RegExp(s.re), i = inv(c).findIndex(x => re.test(x)); if(i >= 0){ h.say(c, `You give up the ${c.inv[i]}.`); c.inv.splice(i, 1); } return []; },
  back(c, s, h){ return [to(s.hub)]; },
  ask(c, s, h){ const F = F0(c), k = 'ask' + s.hub, got = F[k] = F[k] || []; if(got.length >= s.n) return [to(s.done)];
    return [ch(`${s.q} (${s.n - got.length} left)`, ...s.o.filter(o => !got.includes(o[1])).map(o => [o[0], [fn('askPick', {k, v:o[1]}), to(o[1])]]))]; },
  askPick(c, s, h){ const F = F0(c); F[s.k] = (F[s.k] || []).concat([s.v]); return []; },
  initUp(c, s, h){ const k = s.k; c[k + 'I'] = Math.min(12, num(c[k + 'I']) + 1); c[k] = s.full ? c[k + 'I'] : Math.min(c[k + 'I'], num(c[k]) + 1); h.say(c, `Initial ${k === 'lk' ? 'Luck' : 'Skill'} ${c[k + 'I']}, now ${c[k]}.`); return []; },
  initDown(c, s, h){ const k = s.k; c[k + 'I'] = Math.max(1, num(c[k + 'I']) - 1); c[k] = Math.max(0, num(c[k]) - 1); h.say(c, `You give 1 point of current and Initial ${k === 'lk' ? 'Luck' : 'Skill'}.`); return []; },
  stInitUp(c, s, h){ c.stI = Math.min(24, num(c.stI) + 1); c.st = c.stI; h.say(c, `Initial Stamina ${c.stI}.`); return []; },
  cureAll(c, s, h){ const F = F0(c); if(F.lungRot){ F.lungRot = 0; h.say(c, 'Your Lung Rot is cured.'); } return []; },
  nextMinus(c, s, h){ F0(c).nextMinus = num(F0(c).nextMinus) + 1; return []; },
  nextSkMinus(c, s, h){ F0(c).nextMinus = num(F0(c).nextMinus) + 1; return []; },
  phase(c, s, h){ F0(c).ph235 = {r:s.r, m:s.m}; return []; },
  liquid3(c, s, h){ const o = []; if(hasI(c, 'Olive oil')) o.push(['Pour out the olive oil', [drop('Olive oil'), to(116)]]); if(hasI(c, 'Grog')) o.push(['Pour out the grog', [drop('Grog'), to(116)]]);
    if(hasI(c, 'Monks’ Herbal Liqueur (full bottle)')) o.push(['Pour out a whole bottle of Monks’ Herbal Liqueur', [drop('Monks’ Herbal Liqueur (full bottle)'), to(116)]]);
    o.push(['Choose another course of action', [to(302)]]); return [ch('Pour a liquid over the pentagram?', ...o)]; },
  liqDose(c, s, h){ if(hasI(c, 'Monks’ Herbal Liqueur (half bottle)')) H2.drop(c, 'Monks’ Herbal Liqueur (half bottle)'); else { H2.drop(c, 'Monks’ Herbal Liqueur (full bottle)'); c.inv.push('Monks’ Herbal Liqueur (half bottle)'); } return []; },
  useLiquid195(c, s, h){ H2.drop(c, 'Pot of glue'); for(const x of ['Olive oil', 'Grog', 'Monks’ Herbal Liqueur (full bottle)', 'Potion of Stamina', 'Potion of Luck', 'Blue Potion']) if(hasI(c, x)){ H2.drop(c, x); h.say(c, `You use the glue and the ${x}.`); break; } return []; },
  give204(c, s, h){ const F = F0(c), need = F.twoGifts ? 2 : 1, L = ['Monks’ Herbal Liqueur (full bottle)', 'Potion of Stamina', 'Potion of Luck', 'Blue Potion', 'Rat’s Tail potion', 'Gold Key (40)', 'Grog', 'Gold Chain'];
    const have = [...new Set(inv(c).filter(x => L.includes(x)))], o = [];
    if(have.length >= need - num(F.given)) for(const x of have) o.push([`Give him the ${x}`, [drop(x), fn('give204b')]]);
    o.push(['Give him nothing', [to(168)]], ['Attack the old lunatic', [to(16)]]);
    return [ch(need > 1 ? `The hermit wants two gifts (${num(F.given)} given).` : 'The hermit wants one gift.', ...o)]; },
  give204b(c, s, h){ const F = F0(c); F.given = num(F.given) + 1; if(num(F.given) >= (F.twoGifts ? 2 : 1)) return [to(394)]; return [fn('give204')]; },
  sk194(c, s, h){ return [dz2('s194', 'Force the door open: two dice + 2 against your Skill'), fn('sk194b', s)]; },
  sk194b(c, s, h){ const t = num(F0(c).s194) + 2; h.say(c, `${t} against your Skill of ${num(c.sk)}.`); if(t <= num(c.sk)) return [to(s.to)]; return [st(-1, 'a fiery missile'), fn('sk194', s)]; },
  force385(c, s, h){ const F = F0(c); F.tries = 0; return [fn('f385', s)]; },
  f385(c, s, h){ return [dz2('f3', 'Force the door: two dice + 2 against your Skill'), fn('f385b', s)]; },
  f385b(c, s, h){ const F = F0(c), t = num(F.f3) + 2; F.tries = num(F.tries) + 1; h.say(c, `${t} against your Skill of ${num(c.sk)} (try ${F.tries}).`); if(t <= num(c.sk)) return [to(s.to)]; return [ch('The door holds.', ['Try again', [fn('f385', s)]], ['Give up: open the other door along the passage', [to(15)], '!f:d15'], ['Give up: descend the steps', [to(56)]], ['Give up: try the screen of blue light', [to(37)]])]; },
  missiles250(c, s, h){ const F = F0(c); F.mis = Math.max(1, num(F.tries)); return [fn('mis2')]; },
  mis2(c, s, h){ const F = F0(c); if(num(F.mis) <= 0) return []; F.mis = num(F.mis) - 1; return [SK([], [st(-1, 'a thrown missile')], 'Duck the missile: Test your Skill'), fn('mis2')]; },
  lid324(c, s, h){ F0(c).lid = 0; return [fn('lid2')]; },
  lid2(c, s, h){ return [SK([to(58)], [st(-2, 'the gas'), fn('lid3')], 'Close the lid: Test your Skill, adding 2', 2)]; },
  lid3(c, s, h){ const F = F0(c); F.lid = num(F.lid) + 1; if(F.lid >= 3) return [to(106)]; return [fn('lid2')]; },
  hitsChk(c, s, h){ const n = num(F0(c).hits); h.say(c, `The Stonewight struck you ${n} time${n === 1 ? '' : 's'}.`); return A(n <= s.max ? s.y : s.n); },
  wightSkill(c, s, h){ const n = Math.floor(num(F0(c).hits) / 3); if(n){ c.skI = num(c.skI) - n; c.sk = num(c.sk) - n; h.say(c, `You lose ${n} Skill permanently.`); } return []; },
  spec32(c, s, h){ const F = F0(c); if(num(F.hits) >= 1) return [dz('s32', '1d6', 'The Spectre struck you: roll one die (anything but a 6 costs 1 Skill)'), fn('spec32b')]; return [fn('pres', {by:1})]; },
  spec32b(c, s, h){ if(num(F0(c).s32) !== 6){ c.sk = num(c.sk) - 1; c.skI = num(c.skI) - 1; h.say(c, 'The life-draining chill costs you 1 Skill.'); } return [fn('pres', {by:1})]; },
  guard137(c, s, h){ const F = F0(c), st0 = F.g59 ? 10 : 12, o = F.skel102 ? {skMod:-2} : {}; delete F.g59;
    return [fight0(foe('Barrow Guardian', 9, st0), Object.assign({guard:1, postRound:'breath137', note:'If its Attack Strength dice show 10 or more, its breath costs you 1 more from your Attack Strength for the rest of the combat.', win:[unflag('skel102'), flag('lungRot'), note('The Guardian’s breath has given you Lung Rot.'), to(307)]}, o))]; },
  breath137(c, st, f, r, h){ const d = f.fd && f.fd[(f.foes[0] || {}).id]; if(d && d[0] + d[1] >= 10){ f._br = num(f._br) + 1; h.say(c, 'Its foul breath weakens you: −1 to your Attack Strength for the rest of the fight.'); } return null; },
  octo(c, s, h){ const F = F0(c), o = {win:s.win}; if(F.gunk) o.skMod = -1; if(F.netSnare) o.foeSkMod = -2; delete F.gunk; delete F.netSnare; return [fight0(foe('Squirting Octopus', 7, 9), o)]; },
  homun184(c, s, h){ const F = F0(c), left = F._foeSt != null ? num(F._foeSt) : 5; return [fight0(foe('Homunculus', 8, left), {skMod:-1, win:[ch('The Homunculus is dead.', ['Attack the young man', 395], ['Try talking to him', 262])]})]; },
  tri164(c, s, h){ return [fight0(foe('First Giant Skeleton', 8, 9), {rounds:4, after:[fn('tri164b', s)], win:[fight0(foe('Second Giant Skeleton', 8, 8), {win:s.win})]})]; },
  tri164b(c, s, h){ const F = F0(c); return [fn('tri', {foes:[['First Giant Skeleton', 8, num(F._foeSt) || 9], ['Second Giant Skeleton', 8, 8]], win:s.win})]; },
  tri(c, s, h){ const F = F0(c); F.tri = s.att ? {heads:s.att.map(a => a[0]), hsk:s.att[0][1], body:11, head:0, tgt:s.tgt} : {foes:s.foes.map(x => ({n:x[0], sk:x[1], st:x[2]}))}; F.triS = s; return [fn('triR')]; },
  triR(c, s, h){ const F = F0(c), T = F.tri, n = T.heads ? (T.tgt === 'First head' && T.head >= 6 ? 0 : T.heads.length) : T.foes.filter(x => x.st > 0).length;
    const steps = [dz2('tY', `Your Attack Strength: two dice + Skill ${skNow(c) + adjSk(c)}`)];
    if(T.heads) T.heads.forEach((x, i) => steps.push(dz2('tF' + i, `The Hydra-Snake’s ${x.toLowerCase()}: two dice + Skill 8`)));
    else T.foes.forEach((x, i) => { if(x.st > 0) steps.push(dz2('tF' + i, `${x.n}: two dice + Skill ${x.sk}`)); });
    return [...steps, fn('triX')]; },
  triX(c, s, h){ const F = F0(c), T = F.tri, S2 = F.triS, you = num(F.tY) + skNow(c) + adjSk(c), them = [];
    if(T.heads) T.heads.forEach((x, i) => them.push([num(F['tF' + i]) + T.hsk, i])); else T.foes.forEach((x, i) => { if(x.st > 0) them.push([num(F['tF' + i]) + x.sk, i]); });
    const top = Math.max(...them.map(x => x[0]));
    h.say(c, `You ${you}; ${them.map(([v, i]) => `${T.heads ? T.heads[i] : T.foes[i].n} ${v}`).join(', ')}.`);
    if(you > top){ const d = hasSword(c) ? 2 : 2; const steps = [];
      if(T.heads){ if(T.tgt === 'First head'){ T.head += d; h.say(c, `You wound the first head: ${T.head} of 6.`); if(T.head >= 6){ h.say(c, 'You sever the head: it has one attack now.'); delete F.tri; return [...(hasSword(c) ? [] : []), ...A(S2.then)]; } }
        else { T.body -= d; h.say(c, `You wound the Hydra-Snake: Stamina ${Math.max(0, T.body)}.`); if(T.body <= 0){ delete F.tri; return A(S2.win); } } }
      else { const x = T.foes.find(y => y.st > 0); x.st -= d; h.say(c, `You wound ${x.n}: Stamina ${Math.max(0, x.st)}.`); if(!T.foes.some(y => y.st > 0)){ delete F.tri; return A(S2.win); } }
      if(!hasSword(c)) return [dz('kn', '1d6', 'Knife: roll one die (5–6 does the full 2)'), fn('triKn'), fn('triR')];
      return [fn('triR')]; }
    if(top > you){ c.st = num(c.st) - 2; h.say(c, `You are wounded: −2, Stamina ${c.st}.`); if(num(c.st) <= 0) return [end('dead', 'You fall in the fight.')]; }
    else h.say(c, 'Nobody lands a blow.');
    return [fn('triR')]; },
  triKn(c, s, h){ const F = F0(c), T = F.tri; if(!T || num(F.kn) >= 5) return []; h.say(c, 'Your knife does only 1.'); if(T.heads){ if(T.tgt === 'First head') T.head -= 1; else T.body += 1; } else { const x = T.foes.find(y => y.st > 0) || T.foes[T.foes.length - 1]; x.st += 1; } return []; },
  zombie222(c, s, h){ const F = F0(c), z = F.slam206 ? 5 : 7; delete F.slam206; return [fight0(foe('Zombie Monk', 9, z), {win:[ch('Doors to left and right, and a junction beyond.', ['Open the left-hand door', 180, '!f:d180'], ['Open the right-hand door', 398, '!f:d398'], ['Continue to the passageway junction', 154])]})]; },
  skel353(c, s, h){ const o = {edgeRes:1, win:[ch('The Skeleton falls.', ['Open the first tomb you examined', 223], ['Leave the crypt', 277])]}; if(!(hasI(c, 'Lantern') && (hasI(c, 'Olive oil') || !F0(c).lanternDry))) o.skMod = -2; return [fight0(foe('Skeleton', 6, 6), o)]; },
  redSkel(c, s, h){ const F = F0(c), st0 = 10 + Math.floor(num(F.pres) / 2), o = {edgeRes:1, win:260}; if(F.winded){ o.youPhase = {rounds:3, mod:-1}; delete F.winded; } return [fight0(foe('Red Skeleton group', 8, st0), o)]; },
  spectreFight(c, s, h){ if(!magicSword(c)) return [end('dead', 'Without a magic sword you cannot harm the Dire Spectre.')]; return [fight0(foe('Dire Spectre', 11, 19), {spectre:1, onWound:'specW', win:400})]; },
  specW(c, st, f, r, h){ const F = F0(c); F.pres = num(F.pres) - 1; h.say(c, `The Spectre drains 1 Presence: ${F.pres}.`); return F.pres <= 0 ? 'dead' : null; },
  fireFight(c, s, h){ const F = F0(c); let st0 = 17; if(F.acid199) st0 -= 4; if(F.diam136) st0 -= 3; const o = {win:326}; if(F.redGlue) o.foeSkMod = -1; return [fight0(foe('Master of Fire', 11, st0), o)]; },
  bskelCont(c, s, h){ const F = F0(c); return [fight0(foe('Black Skeleton', 9, num(F.bsSt) || 3), {bskel:1, postRound:'bskelFire', win:s.win})]; },
  bskelFire(c, st, f, r, h){ if(!r) return {label:`Fire breath: roll one die${f._lkFire ? ' (+2 for the Luck you spent)' : ''}${hasI(c, 'Fire Ruby (60 facets)') ? ' (+1 for the Fire Ruby)' : ''}: 1–3 burns you for 2`, n:1};
    const t = r[0] + (f._lkFire ? 2 : 0) + (hasI(c, 'Fire Ruby (60 facets)') ? 1 : 0); f._lkFire = 0; if(t <= 3){ h.chg(c, 'st', -2, {why:'fire breath'}); if(num(c.st) <= 0) return 'dead'; } else h.say(c, 'You evade the fiery breath.'); return null; },
  bskelEnd(c, st, f, h){ const x = f.foes[0]; if(!x) return; if(x.st <= 0) return [to(346)]; if(x.st <= 3){ F0(c).bsSt = x.st; return [to(301)]; } },
  countHit(c, st, f, r, h){ F0(c).hits = num(F0(c).hits) + 1; return null; },
  manikinW(c, st, f, r, h){ if(!r) return {label:'The manikin hits you: roll one die (5–6 does 3)', n:1}; if(r[0] >= 5){ h.chg(c, 'st', -1, {why:'its heavy fist'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  manikinR(c, st, f, r, h){ const x = f.foes[0], v = f.as && x && f.as.them[x.id]; if(v >= 18){ h.chg(c, 'st', -1, {why:'a fiery missile'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  amoebaW(c, st, f, r, h){ if(!r) return {label:'The Amoeba hits you: roll one die (half, rounded up, is the loss; a 6 costs 4)', n:1}; const want = r[0] === 6 ? 4 : Math.ceil(r[0] / 2), d = num(f.pend && f.pend.d) || 2; h.chg(c, 'st', d - want, {quiet:true}); h.say(c, `The Amoeba’s attack costs you ${want}.`); return num(c.st) <= 0 ? 'dead' : null; },
  app395(c, st, f, r, h){ return null; },
  pneumo(c, st, f, r, h){ const x = f.foes[0], v = f.as && x && f.as.them[x.id]; if(v >= 21){ h.say(c, 'The Pneumozone knocks you down: its next blow lands at once.'); h.chg(c, 'st', -2, {why:'the Pneumozone’s free blow'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  vortex21(c, st, f, r, h){ const x = f.foes[0], v = f.as && x && f.as.them[x.id]; if(v >= 21){ f._swept = f.rnd + 1; h.say(c, 'You are swept off your feet: −2 to your Attack Strength next round.'); } return null; },
  heat269(c, st, f, r, h){ if(f.rnd > 5){ h.chg(c, 'st', -1, {why:'the heated metal'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  air265(c, st, f, r, h){ return null; },
  knifeHit(c, st, f, r, h){ if(!r) return {label:'Your knife: roll one die (5–6 does the full 2, else 1)', n:1}; if(r[0] <= 4){ const x = f.foes.find(y => String(y.id) === String(f.pend && f.pend.to)) || f.foes[0]; if(x){ x.st += 1; h.say(c, `Your knife does only 1: ${x.n} Stamina ${x.st}.`); } } return null; },
  dive221(c, s, h){ const F = F0(c), o = []; F.dives = num(F.dives);
    if(F.dives < 3) for(const [k, n] of [['dChest', 'the small chest'], ['dNet', 'the fishing net'], ['dBottle', 'the large glass bottle']]) if(!F[k]) o.push([`Dive for ${n}`, [fn('dive2', {k, n})]]);
    o.push([F.dives ? 'Stop diving' : 'Don’t dive', [to(F.dives ? 152 : 387)]]); return [ch(`Dive (dive ${F.dives + 1}: four dice${F.dives ? ' + ' + 2 * F.dives : ''} against your Stamina of ${num(c.st)}).`, ...o)]; },
  dive2(c, s, h){ return [dz('dv', '4d6', `Dive for ${s.n}: roll four dice`), fn('dive3', s)]; },
  dive3(c, s, h){ const F = F0(c), t = num(F.dv) + 2 * num(F.dives); F[s.k] = 1; F.dives = num(F.dives) + 1; h.say(c, `${t} against your Stamina of ${num(c.st)}.`);
    if(t <= num(c.st)){ if(s.k === 'dChest') c.inv.push('Chest'); if(s.k === 'dNet') c.inv.push('Fishing net'); if(s.k === 'dBottle'){ c.inv.push('Large glass bottle'); F.bottleDive = 1; } h.say(c, `You bring up ${s.n}.`); } else h.say(c, `You fail to reach ${s.n}.`);
    return [fn('dive221')]; },
  lab58(c, s, h){ const F = F0(c), L = [['The green glass globes', 72, 'l72'], ['The red glass globes', 88, 'l88'], ['The potions and bottles', 140, 'l140'], ['The oils and unguents', 259, 'l259'], ['The vat', 273, 'l273'], ['The chest', 284, 'l284']];
    const o = F.fire58 === 2 ? [] : L.filter(x => !F[x[2]]).map(x => [x[0], [...(F.fire58 === 1 ? [flag('fire58', 2)] : []), to(x[1])]]);
    o.push(['Leave the laboratory and search elsewhere', [to(106)]]); return [ch(F.fire58 === 2 ? 'Smoke and fire force you out of the laboratory.' : 'What will you inspect in the laboratory?', ...o)]; },
  swordIfNone(c, s, h){ if(!hasSword(c)){ c.inv.push(s.n); h.say(c, `You take the ${s.n}.`); } return []; },
  shieldIfNone(c, s, h){ if(!hasI(c, 'Shield')) c.inv.push('Shield'); return []; },
  useOil270(c, s, h){ if(hasI(c, 'Olive oil')) H2.drop(c, 'Olive oil'); else { F0(c).lanternDry = 1; h.say(c, 'Your lantern cannot be lit until you find more oil.'); } return []; },
  acid273(c, s, h){ const n = Math.min(4, emptyB(c).length); if(!n) return []; return [ch('Fill empty containers with acid (up to four)?', ...Array.from({length:n + 1}, (_, i) => [i ? `Fill ${i}` : 'Take none', [fn('acid2', {n:i})]]))]; },
  acid2(c, s, h){ for(let i = 0; i < num(s.n); i++){ const b = emptyB(c)[0]; if(!b) break; H2.drop(c, b); c.inv.push('Bottle of acid'); } return []; },
  fillSlime(c, s, h){ let n = 0; for(const b of emptyB(c)){ H2.drop(c, b); c.inv.push('Bottle of slime'); n++; } h.say(c, n ? `You fill ${n} vessel${n > 1 ? 's' : ''} with nutritious slime (one meal each).` : 'You have no empty vessel to fill.'); return []; },
  emptyFor(c, s, h){ if(hasI(c, 'Monks’ Herbal Liqueur (half bottle)')) H2.drop(c, 'Monks’ Herbal Liqueur (half bottle)'); else if(hasI(c, 'Monks’ Herbal Liqueur (full bottle)')) H2.drop(c, 'Monks’ Herbal Liqueur (full bottle)'); else H2.drop(c, 'Olive oil'); return []; },
  ratTail(c, s, h){ if(!hasI(c, 'Olive oil')){ h.say(c, 'Without olive oil you cannot make the potion.'); return []; } if(emptyB(c).length) H2.drop(c, emptyB(c)[0]); else H2.drop(c, 'Olive oil'); c.inv.push('Rat’s Tail potion'); h.say(c, 'You make a Rat’s Tail potion: it works as a Potion of Stamina.'); return []; },
  dropMagicSword(c, s, h){ H2.drop(c, 'Captain’s cutlass'); F0(c).thrown = 1; return []; },
  getMagicSword(c, s, h){ if(F0(c).thrown){ c.inv.push('Captain’s cutlass'); F0(c).thrown = 0; } return []; },
  flee379(c, s, h){ return [dz('fl', '1d6', 'Roll one die: half, rounded up, is the number of hits you take (2 Stamina each)'), fn('flee2')]; },
  flee2(c, s, h){ const n = Math.ceil(num(F0(c).fl) / 2); c.st = num(c.st) - 2 * n; h.say(c, `${n} hit${n > 1 ? 's' : ''}: −${2 * n}, Stamina ${c.st}.`); if(num(c.st) <= 0) return [end('dead', 'The Elemental’s blows kill you as you flee.')]; return []; },
  prep260(c, s, h){ return [ch('One preparatory action:', ...prepOpts(c), ['No action after all', []])]; },
  actions326(c, s, h){ const F = F0(c); F.act = num(F.act); if(F.act >= 5) return []; return [ch(`Up to five actions (${5 - F.act} left; at most two meals).`, ...prepOpts(c, true).map(o => [o[0], [...o[1], fn('act2')]]), ['Done', []])]; },
  act2(c, s, h){ const F = F0(c); F.act = num(F.act) + 1; return [fn('actions326')]; }
};
const prepOpts = (c, many) => { const F = F0(c), o = [];
  if(num(c.prov) > 0 && (!many || num(F.meals326) < 2)) o.push(['Eat a meal (+4 Stamina)', [{t:'prov', n:-1}, st(4, 'a meal'), ...(many ? [flag('meals326', num(F.meals326) + 1)] : [])]]);
  for(const p of ['Potion of Stamina', 'Rat’s Tail potion']) if(hasI(c, p)) o.push([`Drink the ${p}`, [drop(p), item('Empty potion bottle'), st(Math.ceil(num(c.stI) / 2), p)]]);
  if(hasI(c, 'Blue Potion')) o.push(['Drink the Blue Potion', [drop('Blue Potion'), item('Empty potion bottle'), flag('blueNext'), flag('bluePot')]]);
  if(hasLiq(c)) o.push(['Drink a dose of Monks’ Herbal Liqueur (+4 Stamina)', [fn('liqDose'), st(4, 'the liqueur')]]);
  if(hasI(c, 'Grog')) o.push(['Drink the grog (+4 Stamina, +1 next fight)', [drop('Grog'), st(4, 'the grog'), flag('grogNext')]]);
  if(hasI(c, 'Blade Venom')) o.push(['Coat your sword with Blade Venom', [drop('Blade Venom'), flag('venomOn')]]);
  if(hasI(c, 'Spectrebane')) o.push(['Coat your sword with Spectrebane', [drop('Spectrebane'), flag('bane')]]);
  if(many && hasI(c, 'Ethereal Oil (2 doses)')) o.push(['Coat yourself with Ethereal Oil', [drop('Ethereal Oil (2 doses)'), item('Ethereal Oil (1 dose)'), flag('etherOil')]]);
  if(many && hasI(c, 'Ethereal Oil (1 dose)')) o.push(['Coat yourself with Ethereal Oil', [drop('Ethereal Oil (1 dose)'), flag('etherOil')]]);
  return o; };
const adjSk = c => { const F = F0(c); let m = 0; if(!hasI(c, 'Shield')) m -= 1; if(magicSword(c)) m += 1; if(F.bonusAS) m += 1; return m; };
const H2 = {drop:(c, n) => { const i = inv(c).indexOf(n); if(i >= 0) c.inv.splice(i, 1); }};
const book0 = {id:'ff:51', sys:'ff', title:'Island of the Undead', series:'Fighting Fantasy', start:'start', S, fn:fnx, rulings:[{k:'r79', q:'Section 79 sends “the door to your right” to 46, which is a flight from the manikin; 397 sends the same right-hand door of the same room to 146.', why:'The printed 46 looks like a misprint for 146.', a:'Go to 146, the spider-web door, as 397 does', b:'Follow the printed 46'}], prov0:12, gold0:0, potion:false, eatAny:4,
  kit:['Knife', 'Waterskin', 'Leather jerkin', 'Backpack'],
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, '']},
  kitText:'A simple knife, a waterskin, fisherman’s clothes and a stout leather jerkin (as good as leather armor), and a backpack with Provisions for 12 meals. No sword and no shield.',
  startLine:'Washed up on the shore of Solani Island after the storm.',
  begin(c){ const F = F0(c), r = 1 + Math.floor(Math.random() * 6); F.pres = Math.ceil(r / 2) + 4; F.presI = F.pres; },
  test(c, t){ const F = F0(c);
    if(t === 'magicSword') return magicSword(c);
    if(t === 'ruby') return hasRuby(c);
    if(t === 'acid') return hasI(c, 'Bottle of acid');
    if(t === 'slime') return hasI(c, 'Bottle of slime');
    if(t === 'liqueur') return hasLiq(c);
    if(t === 'oil') return hasI(c, 'Olive oil') || inv(c).some(x => /^Ethereal Oil/.test(x)) || (hasI(c, 'Lantern') && !F.lanternDry);
    if(t === 'lanternOil') return hasI(c, 'Lantern') && (hasI(c, 'Olive oil') || !F.lanternDry);
    if(t === 'venom') return hasI(c, 'Pestle and mortar') && (hasI(c, 'Olive oil') || (hasI(c, 'Lantern') && !F.lanternDry));
    if(t === 'bottle') return emptyB(c).length > 0;
    if(t === 'liqOrOil') return hasLiq(c) || hasI(c, 'Olive oil');
    if(t === 'bottleNoChest') return !!F.bottleDive && !hasI(c, 'Chest');
    if(t === 'fourGems') return hasI(c, 'Sapphire (50 facets)') && hasI(c, 'Topaz (24 facets)') && hasI(c, 'Tiger Eye') && hasRuby(c);
    if(t === 'tigerRuby') return hasI(c, 'Tiger Eye') && hasRuby(c);
    if(t === 'tigerTopaz') return hasI(c, 'Tiger Eye') && hasI(c, 'Topaz (24 facets)');
    if(t === 'stone100') return hasI(c, 'Magic Stone (100 specks)') && !!F.v376;
    if(t === 'shrine195') return hasI(c, 'Pot of glue') && (hasI(c, 'Olive oil') || hasI(c, 'Grog') || hasI(c, 'Monks’ Herbal Liqueur (full bottle)') || anyPotion(c).length > 0);
    if(t === 'nosword') return !hasSword(c);
    if(t === 'none66') return !hasI(c, 'Garlic') && !hasI(c, 'Mirror') && !hasI(c, 'Whistle'); },
  fightStart(c, st, f, h){ const F = F0(c);
    if(F.lungRot && !st._lr){ st._lr = 1; c.st = num(c.st) - 2; h.say(c, `Lung Rot weakens you: −2 Stamina, ${c.st}.`); }
    if(!st._init){ st._init = 1;
      st._m = 0; if(num(F.nextMinus)){ st._m -= 1; F.nextMinus = num(F.nextMinus) - 1; h.say(c, '−1 to your Attack Strength this fight.'); }
      if(num(F.courage) > 0){ st._m += 1; F.courage = num(F.courage) - 1; h.say(c, 'The port’s courage: +1 to your Attack Strength.'); }
      if(F.grogNext){ st._m += 1; delete F.grogNext; h.say(c, 'The grog: +1 to your Attack Strength.'); }
      if(F.dark || F.dark322) st._m -= F.dark ? 2 : 1;
      if(F.ph235){ st._ph = F.ph235; delete F.ph235; }
      if(F.winded && !st.youPhase){ st._ph = {r:3, m:-1}; delete F.winded; }
      if(F.wave191){ st._w1 = 1; delete F.wave191; }
      if(F.blueNext){ st._blue = 1; delete F.blueNext; F.thirdArm = 1; h.say(c, 'The Blue Potion: you strike twice in each of the first four rounds.'); }
      if(F.venomOn){ st._venom = 1; delete F.venomOn; }
      if(F.vortex){ st._vortex = 1; delete F.vortex; }
      if(st.freeHit && f && f.foes[0]){ f.foes[0].st -= 2; h.say(c, `You strike first: ${f.foes[0].n} Stamina ${f.foes[0].st}.`); } }
    if(!hasSword(c) && !st.onHit && !st.amoebaShield){ st.onHit = 'knifeHit'; st._kn = 1; } else if(hasSword(c) && st._kn){ delete st.onHit; delete st._kn; } },
  fightWon(c, st, h){ const F = F0(c); F.thirdArm = 0; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk'){ let k = v + adjSk(c) + num(st._m); const r = f ? f.rnd + 1 : 1;
      if(st._ph && r <= st._ph.r) k += st._ph.m;
      if(st._w1 && r === 1) k -= 2;
      if(f && f._swept === r) k -= 2;
      if(f && num(f._br)) k -= num(f._br);
      if(st.air265 && f && f._bola === r) k -= 2;
      if(st._vortex) k += 2;
      if(st._blue && r > 4) F.thirdArm = 0;
      return k; }
    if(kind === 'dmg'){ let d = v;
      if(st.myDmg1) return 1;
      if(st.amoeba) return 1;
      if(st.amoebaShield) return 2;
      if(st.edgeRes) d = hasI(c, 'Stone axe') ? 2 : 1;
      if(st.bskel) d = (magicSword(c) || hasI(c, 'Stone axe')) ? 2 : 1;
      if(st._venom) d += 1;
      if(st.spectre && F.bane && f && f.rnd <= 5) d += 1;
      return d; }
    if(kind === 'foeDmg'){ let d = v; const rnd = f ? f.rnd : 1;
      if(st.spec32 && rnd === 1) d = 5;
      if(st.first2 && rnd <= 2) d = 5;
      if(st.air265){ if(rnd === 1) d = 3; if(rnd === 2) f._bola = 3; }
      if(st.app395) d = rnd <= 2 ? 3 : 1;
      if(F.stoneskin && f && x){ const a = f.as && f.as.them[x.id]; if(a >= 21){ F.stoneskin = 0; f._ssGone = 1; } else if(!f._ss){ f._ss = 1; return 0; } }
      return d; }
    return v; },
  fightActs(c, st, f){ const F = F0(c), a = [];
    if(num(F.parraine) > 0 && f && f.last && f.last.t === 'hit' && f._p6 !== f.rnd) a.push({label:`Parraine’s service: make that hit do 6 Stamina (${F.parraine} left)`, noRoll:true, run:(c, f, r, h) => { const x = f.foes.find(y => String(y.id) === String(f.last.id)) || f.foes[0]; x.st -= 6 - num(f.last.d); F.parraine = num(F.parraine) - 1; f._p6 = f.rnd; h.say(c, `Parraine strengthens your blow: ${x.n} Stamina ${Math.max(0, x.st)}.`); }});
    if(st.bskel && num(c.lk) > 0 && !f._lkFire && !f.pend) a.push({label:'Spend 1 Luck: +2 to this round’s fire-breath roll', noRoll:true, run:(c, f, r, h) => { c.lk = num(c.lk) - 1; f._lkFire = 1; h.say(c, `You spend 1 Luck: ${c.lk}.`); }});
    return a; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const F = F0(c), o = [];
    if(num(c.prov) < 12 || true){}
    for(const p of ['Potion of Stamina', 'Rat’s Tail potion']) if(hasI(c, p) && num(c.st) < num(c.stI)) o.push([`Drink the ${p} (up to ${Math.ceil(num(c.stI) / 2)} Stamina)`, [drop(p), item('Empty potion bottle'), st(Math.ceil(num(c.stI) / 2), p)]]);
    if(hasI(c, 'Potion of Luck') && num(c.lk) < num(c.lkI)) o.push(['Drink the Potion of Luck', [drop('Potion of Luck'), item('Empty potion bottle'), dz('pl', '1d6', 'Roll one die: half, rounded up, is the Luck restored'), fn('potLuck')]]);
    if(hasLiq(c) && num(c.st) < num(c.stI)) o.push(['Drink a dose of Monks’ Herbal Liqueur (+4 Stamina)', [fn('liqDose'), st(4, 'the liqueur')]]);
    if(hasI(c, 'Grog')) o.push(['Drink the grog (+4 Stamina, +1 to your next fight)', [drop('Grog'), st(4, 'the grog'), flag('grogNext')]]);
    if(hasI(c, 'Bottle of slime') && num(c.st) < num(c.stI)) o.push(['Eat a bottle of slime (+4 Stamina)', [drop('Bottle of slime'), item('Glass bottle'), st(4, 'the slime')]]);
    if(hasI(c, 'Blue Potion')) o.push(['Drink the Blue Potion', [drop('Blue Potion'), item('Empty potion bottle'), callTo(237)]]);
    if(hasI(c, 'Tomb Dust') && inv(c).some(x => /^Ethereal Oil/.test(x))) o.push(['Mix Tomb Dust with Ethereal Oil to make Spectrebane', [drop('Tomb Dust'), fn('etherUse'), item('Spectrebane')]]);
    if(hasI(c, 'Blade Venom') && !F.venomOn) o.push(['Apply Blade Venom to your sword for the next fight', [drop('Blade Venom'), flag('venomOn')]]);
    if(num(F.parraine) > 0 && F.lungRot) o.push(['Parraine’s service: cure your Lung Rot', [flag('parraine', num(F.parraine) - 1), unflag('lungRot')]]);
    if(num(F.parraine) > 0 && num(c.st) < num(c.stI)) o.push(['Parraine’s service: heal up to 8 Stamina', [flag('parraine', num(F.parraine) - 1), st(8, 'Parraine')]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['Presence', String(num(F.pres))]]; if(F.lungRot) r.push(['Disease', 'Lung Rot']); if(!hasSword(c)) r.push(['Weapon', 'knife only']); if(!hasI(c, 'Shield')) r.push(['Shield', 'none (−1)']); if(num(F.parraine) > 0) r.push(['Parraine’s services', String(F.parraine)]); if(F.stoneskin) r.push(['Stoneskin', 'on']); return r; }
};
fnx.orbUse = (c, s, h) => { const F = F0(c); F.orbShield = num(F.orbShield) - 1; h.say(c, `The aura of the Brass Orb takes the spell (${F.orbShield} more).`); return []; };
fnx.potLuck = (c, s, h) => { const n = Math.ceil(num(F0(c).pl) / 2); c.lk = Math.min(num(c.lkI), num(c.lk) + n); h.say(c, `Luck ${c.lk}.`); return []; };
fnx.etherUse = (c, s, h) => { if(hasI(c, 'Ethereal Oil (2 doses)')){ H2.drop(c, 'Ethereal Oil (2 doses)'); c.inv.push('Ethereal Oil (1 dose)'); } else H2.drop(c, 'Ethereal Oil (1 dose)'); return []; };
const T2M = {lab58:['72','88','140','259','273','284','106'], give204:['394','168','16'], dive221:['152','387'], liquid3:['116','302'], force385:['250','15','56','37'], lid324:['58','106'], sk194:['355'], bskelEnd:['346','301'], guard137:['307'], octo:[], homun184:['395','262'], zombie222:['180','398','154'], skel353:['223','277'], redSkel:['260'], spectreFight:['400'], fireFight:['326'], tri164:['286'], prep260:[], actions326:[], presT:[], race:[], hitsChk:[]};
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = [...(T2M[x.f] || [])]; if(x.f === 'ask'){ x.o.forEach(q => o.push(String(q[1]))); o.push(String(x.done)); }
    for(const k of ['y', 'n', 'win', 'b', 'no', 'a', 'to', 'then', 'done', 'hub']){ if(k === 'n' && ['provUp', 'ask', 'acid2', 'actions326'].includes(x.f)) continue; const v = x[k]; if(typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); else if(Array.isArray(v)) v.forEach(z => { if(z && z.t === 'goto') o.push(String(z.to)); }); }
    if(x.f === 'pz' && x.key) o.push(...({ruby:['150'], hermit:['94'], rubyF:['36'], topaz:['240'], diamond:['10'], sapph7:['350'], four:['220'], half4:['67'], carats:['280'], runes:['256']}[x.key] || [])); if(o.length) x.to2 = [...new Set(o)].filter(v => v !== '0' && v !== '1' || x.f !== 'pz'); }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
window.BOOKS.ff51 = book0;
})();
