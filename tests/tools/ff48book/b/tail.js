const RULINGS = [
  ['Special Skills', 'you choose four of the nine before you set out. Where the book offers you a Special Skill you have, the guide shows it as a choice; where a paragraph lists several, you may use only one'],
  ['Hours', 'the guide keeps count of the Hours from Professor Van Heldenghast’s lodgings. When they reach nine or more, it takes you to 75'],
  ['Reminders', 'the paragraphs the book tells you to note (Lugosh’s forge, Weathern Mill, the Shocker’s sewer) are offered as choices once you have them'],
  ['The Blood of Baron Milescu', 'after each battle you win while you carry it, the guide asks for the free Luck test and, if you are Unlucky, takes you to 49 and back'],
  ['The Skull of Mora Tao', 'once it has asked for your spirit and you have refused, you may not eat Provisions until you feed it the next time it asks'],
  ['Puzzles', 'where the book hides a paragraph number in a picture, the guide asks you for the number and takes you there']];
const FOGW = 'Fogwalker';
const MH = [[393, 'Craven Asylum'], [207, 'Malt Lane'], [64, 'Priestsgate: Alcham Lugosh’s forge', 'lugosh'], [93, 'Weathern Mill: Conrad Zaar', 'mill']];
const WARD = [[340, 'Kiennar’s Curiosity Shop'], [61, 'The Three Broken Fingers Tavern'], [334, 'The Shrine of Belthegor'], [10, 'Gustav Hollmann’s Chamber of Horrors'], [385, 'The Olde Gaol'], [245, 'Gallows Square']];
const SPELL = {1:335, 2:67, 3:242, 4:257, 5:356, 6:273};
const CABAL = [['Eviron the Landlady', 7, 7], ['Rat Man', 5, 6], ['Brician Warlord', 6, 5], ['Orc Stoat-Strangler', 8, 6], ['Dark Elf Warrior', 7, 6], ['Lizard Man', 8, 8]];
const SWORD = n => ({n:n || 'Sword', atk:0, dmg:2, sword:true, edge:true});
const sum = r => r.reduce((a, b) => a + b, 0);
const after300 = () => iff('f:wEsproc', to(188), to(300));
const fnx = {
  skPick(c){ const F = F0(c), have = SKK.filter(k => F[k]); if(have.length >= 4) return [note('Your Special Skills: ' + have.map(k => SKL[k]).join(', ') + '.')];
    return [ch(`Choose your Special Skills: ${4 - have.length} more to pick${have.length ? ' (so far: ' + have.map(k => SKL[k]).join(', ') + ')' : ''}.`, ...SKK.filter(k => !F[k]).map(k => [`${SKL[k]}: ${SKD[k]}`, [flag(k), fn('skPick')]]))]; },
  skGain(c){ const F = F0(c), L = SKK.filter(k => !F[k]); if(!L.length) return [note('You already have every Special Skill.')]; return [ch('Belthegor’s Gift: choose one more Special Skill.', ...L.map(k => [SKL[k], [flag(k), note(`You now have the ${SKL[k]} Special Skill.`)]]))]; },
  loseSk(c){ const F = F0(c), L = SKK.filter(k => F[k]); if(!L.length) return [note('You have no Special Skills left to lose.')]; return [ch('Cross one Special Skill of your choice off your Adventure Sheet.', ...L.map(k => [SKL[k], [unflag(k), note(`You can no longer use ${SKL[k]}.`)]]))]; },
  loseSkills(c, s, h){ const F = F0(c), L = SKK.filter(k => F[k]); for(const k of L) delete F[k]; h.say(c, L.length ? `You forget how to use your Special Skills: ${L.map(k => SKL[k]).join(', ')}.` : 'You have no Special Skills left.'); return []; },
  back(c, s, h){ const F = F0(c); F.hrs = num(F.hrs) + num(s.n); h.say(c, `Add ${s.n} Hour${num(s.n) === 1 ? '' : 's'}: ${F.hrs} in all.`); if(F.hrs >= 9) return [note(`Your Hours total ${F.hrs}: nine or more.`), to(75)]; return [to(200)]; },
  vh200(c, s, h){ const F = F0(c), o = [];
    if(!F.vh){ F.vh = 1; o.push(st(4, 'a sleep at Harbour Row'), prov(2), gold(30)); if(!c.sorW) o.push(fn('newSword')); o.push(note('Visit the six Ward locations, each once. Whenever you leave one, the guide adds its Hours and brings you back here; at nine Hours or more it takes you to 75.')); }
    else o.push(note(`Hours so far: ${num(F.hrs)} of 9.`));
    const L = WARD.filter(([n]) => !(c.path || []).includes(String(n)) && !(c.path || []).includes(n));
    if(!L.length) return o.concat([note('You have visited all six Ward locations.'), to(75)]);
    return o.concat([ch('Which Ward location will you visit?', ...L.map(([n, nm]) => [nm, n, '!seen:' + n]))]); },
  newSword(c, s, h){ if(!c.sorW){ c.sorW = SWORD('Sword'); h.say(c, 'You are given a sword.'); } return []; },
  hall(c){ const o = [['Big Laffs', 220, '!seen:220'], ['Nosh', 275, '!seen:275'], ['Big Trubbull', 287, '!seen:287'], ['Big Trubbull again, with the Brass Key', 287, ['seen:287', 'f:brass193', 'has:Brass Key', '!seen:77']], ['Fat Maggots', 117, '!seen:117'], ['Wipefeet', 58, '!seen:58']];
    return [ch('Five doors lead off the hall. Which will you open?', ...o)]; },
  mh(c, s){ const P = c.path || [], seen = n => P.includes(String(n)) || P.includes(n), F = F0(c), o = [];
    o.push(['Craven Asylum', 393, '!seen:393']);
    if(num(s.oct) === 23) o.push(['The Last Octopus', 23, ['!seen:23', '!seen:57']]);
    else if(num(s.oct) === 57) o.push(['The Last Octopus', 57, '!seen:57']);
    o.push(['Malt Lane', 207, '!seen:207'], ['Priestsgate: Alcham Lugosh’s forge (64, from your notes)', 64, ['f:lugosh', '!seen:64']], ['Weathern Mill (93, from your notes)', 93, ['f:mill', '!seen:93']]);
    const ok = o.filter(x => { const cs = [].concat(x[2]); return cs.every(k => { if(k.startsWith('!seen:')) return !seen(k.slice(6)); if(k.startsWith('f:')) return !!F[k.slice(2)]; return true; }); });
    if(!ok.length) return [note('There is nowhere left to go but the docks.'), to(57)];
    return [ch('Where will you go?', ...o)]; },
  cur(c, s){ const F = F0(c); if(!F.curse) return []; return [LK([note('Lucky: you choose as you please.')], [note('Unlucky: Belthegor’s Curse drives you to fight.'), to(s.to)], 'Belthegor’s Curse: Test your Luck')]; },
  plague(c){ return [fn('plagueR')]; },
  plagueR(c, s, h){ const r = h.roll(1); h.rec('The plague: one die (a 6 and you have caught it)', r, 6, 0, r[0] === 6 ? 'the plague' : 'safe'); if(r[0] === 6) return [end('dead', 'You have caught the plague from the Fogwalker.')]; h.say(c, `You roll ${r[0]}: you have not caught the plague.`); return []; },
  stDn(c, s, h){ const n = num(s.dn), r = h.roll(n), t = sum(r), ok = t <= num(c.st); h.rec(s.q || `${n} dice against your Stamina`, r, 6, 0, ok ? 'not over your Stamina' : 'over your Stamina'); h.say(c, `You roll ${t} against your Stamina of ${num(c.st)}.`); const p = ok ? s.y : s.n; if(p == null) return [end('dead', s.die || 'Your adventure ends here.')]; return Array.isArray(p) ? p : [to(p)]; },
  st2d(c, s, h){ return fnx.stDn(c, Object.assign({dn:2}, s), h); }, st3d(c, s, h){ return fnx.stDn(c, Object.assign({dn:3}, s), h); }, st4d(c, s, h){ return fnx.stDn(c, Object.assign({dn:4}, s), h); },
  brave(c, s, h){ const F = F0(c), r = h.roll(1); F.brave = r[0]; h.rec('One die: how many brave townsfolk go with you', r, 6, 0); h.say(c, `${r[0]} townsfolk follow you down the right-hand tunnel.`); return [to(144)]; },
  shock144(c){ return [fn('shockR')]; },
  shockR(c, s, h){ const F = F0(c), r = h.roll(1), n = r[0] + 1, b = num(F.brave), died = Math.min(b, n), left = n - died, alive = b - died; h.rec('One die plus 1: the shocks that assail your party', r, 6, 1); h.say(c, `${n} shocks: ${died} of your companions ${died === 1 ? 'is' : 'are'} frightened to death.`);
    const o = []; if(left){ o.push(lk(-left, `${left} shock${left === 1 ? '' : 's'}`), st(-3 * left, `${left} shock${left === 1 ? '' : 's'}`)); }
    o.push(note(alive ? `${alive} companion${alive === 1 ? '' : 's'} survive: +${alive} Skill for this battle.` : 'None of your companions survive.'), fight(foe('The Shocker', 9, 13), {skMod:alive, win:[fn('bloodChk'), to(156)]})); return o; },
  rob11(c, s, h){ const F = F0(c); F.rob = {inv:(c.inv || []).slice(), gold:num(c.gold), prov:num(c.prov), w:c.sorW}; c.inv = []; c.gold = 0; c.prov = 0; c.sorW = null; h.say(c, 'The rogues have taken everything: gold, Provisions, weapon and every item.'); return []; },
  fee(c, s){ const F = F0(c); F.fee = num(F.fee) + num(s.n); return []; },
  back85(c, s, h){ const F = F0(c); if(F.rob){ c.inv = (c.inv || []).concat(F.rob.inv); c.gold = num(c.gold) + F.rob.gold; c.prov = num(c.prov) + F.rob.prov; if(F.rob.w && !c.sorW) c.sorW = F.rob.w; delete F.rob; h.say(c, 'You take back everything they stole.'); }
    else if(num(F.fee)){ c.gold = num(c.gold) + num(F.fee); h.say(c, `You take back the ${F.fee} Gold Pieces they took from you.`); }
    delete F.fee; c.gold = num(c.gold) + 5; h.say(c, `Plus 5 Gold Pieces of their own. Gold ${c.gold}.`); return []; },
  bribe14(c, s, h){ const F = F0(c); F.bribe = Math.max(0, Math.min(num(F.bribe), num(c.gold))); h.say(c, `You offer ${F.bribe} Gold Piece${F.bribe === 1 ? '' : 's'}.`); return [to(37)]; },
  bribe37(c){ const F = F0(c); return [to(num(F.bribe) >= 14 ? 329 : 26)]; },
  payBribe(c, s, h){ const F = F0(c), n = Math.min(num(F.bribe), num(c.gold)); c.gold = num(c.gold) - n; delete F.bribe; h.say(c, `They take your ${n} Gold Pieces. Gold ${c.gold}.`); return []; },
  goldAll(c, s, h){ if(num(c.gold)) h.say(c, `You lose all your gold (${c.gold}).`); c.gold = 0; return []; },
  axe39(c, s, h){ if(!c.sorW){ c.sorW = {n:'Axe', atk:0, dmg:2, edge:true}; h.say(c, 'You have no weapon, so you take the axe.'); } return []; },
  words57(c){ const F = F0(c), n = ['wDarnoc', 'wKehsil', 'wRetsam', 'wRotkod'].filter(k => F[k]).length; return [note(`You have ${n} of the words ‘Darnoc’, ‘Kehsil’, ‘Retsam’ and ‘Rotkod’.`), to(n === 0 ? 399 : n <= 2 ? 343 : 8)]; },
  fog21(c){ const F = F0(c); if(F.bell) return [note('The bell keeps the Fogwalkers away: you face none.'), fn('fogDone')]; return [{t:'roll', d:'1d6', k:'fogN', q:'Roll one die: how many Fogwalkers stand in your way', tbl:[[1, 6, [fn('fogF')]]]}]; },
  fogF(c){ const F = F0(c); if(num(F.fogN) <= 0){ delete F.fogN; return [fn('fogDone')]; } const n = num(F.fogN); F.fogN = n - 1; return [note(`${n} Fogwalker${n === 1 ? '' : 's'} still stand${n === 1 ? 's' : ''} in your way.`), fight(foe(FOGW, 7, 8), {win:[fn('bloodChk'), fn('plague'), fn('fogF')], _p:1})]; },
  fogDone(c){ return [ch('You are through.', ['The bell-tower', 397], ['The door with the red cross', 48], ['The door with the rose-shaped handle', 158], ['The door beneath the wooden sign', 286])]; },
  price78(c){ return [fn('price78r')]; },
  price78r(c, s, h){ const F = F0(c), r = h.roll(1), n = r[0] + 1; F.p78 = n; h.rec('One die plus 1: Hollmann’s price', r, 6, 1); h.say(c, `Hollmann wants ${n} Gold Pieces for the shroud.`); const lv = iff('f:wCainam', to(295), [fn('back', {n:1})]);
    return [ch(`‘${n} Gold Pieces and it’s yours.’`, [`Pay ${n} Gold Pieces`, [{t:'pay', n}, to(198)], 'gold>=' + n], ['You cannot or will not pay: leave', [lv]])]; },
  win82(c, s, h){ const F = F0(c), n = F.allIn ? 22 : 12; delete F.allIn; c.gold = num(c.gold) + n; h.say(c, `You win ${n} Gold Pieces (your stake of two back and ${n - 2} more). Gold ${c.gold}.`); return []; },
  kiennar258(c){ return [ch('‘A Silver Cross for three Gold, a wooden stake for eight, or the pair for ten.’', ['Buy the pair for 10 Gold Pieces', [{t:'pay', n:10}, item('Silver Cross', 'Stake')], 'gold>=10'], ['Buy the Silver Cross for 3', [{t:'pay', n:3}, item('Silver Cross')], 'gold>=3'], ['Buy the stake for 8', [{t:'pay', n:8}, item('Stake')], 'gold>=8'], ['Buy nothing', []])]; },
  costume291(c){ return [ch('Room in your pack for one costume.', ['A Brician noble', item('Brician noble costume')], ['An Orc rogue', item('Orc rogue costume')], ['A Vampire', item('Vampire costume')])]; },
  oct399(c){ const o = []; if(hasI(c, 'Brician noble costume') && F0(c).sDisg) o.push(ch('Disguise yourself as a Brician noble before you go in?', ['Yes', [flag('disgBrician'), note('You are disguised as a Brician noble.')]], ['No', []]));
    o.push(ch('A heart-warming measure of Koszak for 2 Gold Pieces?', ['Buy one (4 Stamina)', [{t:'pay', n:2}, st(4, 'the Koszak')], 'gold>=2'], ['No', []])); return o; },
  lose309(c){ return [fn('lose309r')]; },
  lose309r(c, s, h){ const L = []; if(c.sorW && h.rul(c, 'r309') !== 'b') L.push(['w', c.sorW.n]); for(const x of inv(c)) L.push(['i', x]); if(num(c.prov)) L.push(['p', 'your Provisions']); if(num(c.gold)) L.push(['g', 'your gold']);
    if(!L.length){ h.say(c, 'You have nothing to lose.'); return []; } const r = h.roll(L.length); h.rec('One die for each item (a 5 or 6 and it is lost)', r, 6, 0); const lost = [];
    L.forEach(([k, n], i) => { if(r[i] >= 5){ lost.push(n); if(k === 'w') c.sorW = null; else if(k === 'i') h.dropItem(c, n); else if(k === 'p') c.prov = 0; else c.gold = 0; } });
    h.say(c, lost.length ? `Lost in the river: ${lost.join(', ')}.` : 'You have lost nothing.'); return []; },
  dummy119(c){ const u = F0(c).u375; delete F0(c).u375; if(u === 'c') return [note('You used Combat: you drop short of the dummy.'), to(399)]; if(u === 'a') return [{t:'stD', d:'1d6', q:'You used Acrobatics: one die from your Stamina', why:'the dummy’s blast'}, to(399)]; return [{t:'stD', d:'2d6', q:'You were Lucky: two dice from your Stamina', why:'the dummy’s blast'}, to(399)]; },
  st377(c, s, h){ const F = F0(c); if(F.j377){ delete F.j377; return [st(-2, 'the bruising drop')]; } return [note('Your Acrobatics land you without injury.')]; },
  pred91(c){ const o = {foeDmg:3, noDmg:1, rounds:2, after:43}; return [iff('f:sCombat', [note('Combat: +2 Skill on the narrow obelisk.'), fight(foe('Obisian Predator', 11, 99), Object.assign({skMod:2}, o))], fight(foe('Obisian Predator', 11, 99), o))]; },
  pred279(c){ return [note('Its metal skin cannot be hurt: rounds you win only parry its blows. Each round you lose costs 3 Stamina. At the end of each round the guide asks you to Test your Luck: Lucky, and the lightning comes.'), fight(foe('Obisian Predator', 11, 99), {foeDmg:3, noDmg:1, postRound:'pr279', win:[fn('bloodChk'), to(43)]})]; },
  pr279(c, st, f, r, H){ if(!r) return {label:'End of the round: Test your Luck', n:2}; const t = sum(r), ok = t <= num(c.lk); c.lk = Math.max(0, num(c.lk) - 1); H.say(c, `${ok ? 'Lucky' : 'Unlucky'} (${t}). Luck ${c.lk}.`); if(ok) return {end:[to(43)]}; return null; },
  vbl(c){ return []; },
  gruul300(c, s, h){ const F = F0(c); if(F.nt == null){ F.noEat = 1; return [note('Gruul’s magic: you may not eat Provisions or restore your scores until he is done.'), fn('gN')]; } if(num(F.nt) <= 0){ delete F.noEat; delete F.nt; return [note('Gruul has no Notura left.'), to(30)]; } return [fn('gS')]; },
  gN(c, s, h){ const F = F0(c), r = h.roll(1); F.nt = r[0] + 6; h.rec('One die plus 6: Gruul’s Notura', r, 6, 6); h.say(c, `Gruul has ${F.nt} Notura.`); return [fn('gS')]; },
  gS(c, s, h){ const F = F0(c), r = h.roll(1); h.rec(`Gruul casts a spell (Notura ${num(F.nt)})`, r, 6, 0); return [to(SPELL[r[0]])]; },
  nt(c, s, h){ const F = F0(c); F.nt = num(F.nt) - num(s.n); h.say(c, `Gruul’s Notura −${s.n}: ${Math.max(0, F.nt)} left.`); return []; },
  notura0(c){ F0(c).nt = 0; return [note('Gruul’s remaining Notura is gone.')]; },
  spell67(c){ const o = [fn('nt', {n:5})]; if(hasI(c, 'Hand of Glory')) return o.concat([note('The Hand of Glory protects you from Gruul’s magic.'), after300()]); if(hasI(c, 'Wooden Hand')) return o.concat([to(217)]); return o.concat([flag('wRennur'), note('Write down ‘Rennur’.'), after300()]); },
  spell242(c){ const F = F0(c), o = [fn('nt', {n:4})]; if(!hasI(c, 'Blood of Baron Milescu')) return o.concat([fn('loseSkills'), after300()]); if(F.wRanneik) return o.concat([to(321)]); return o.concat([note('The Blood of Baron Milescu: the Skein of Undoing dissipates.'), after300()]); },
  spell257(c){ const o = [fn('nt', {n:3})]; if(hasI(c, 'Angevin Shroud')) return o.concat([note('The Angevin Shroud turns the lightning away.'), after300()]); return o.concat([st(-3, 'the bolt of energy'), after300()]); },
  spell273(c){ const o = [fn('nt', {n:1})]; if(hasI(c, 'Mask of Belthegor')) return o.concat([note('The Mask of Belthegor: the burning stops.'), after300()]); return o.concat([sk(-1, 'the Force Wall'), after300()]); },
  spell335(c){ const o = [fn('nt', {n:6})]; if(hasI(c, 'Skull of Mora Tao')) return o.concat([note('The Skull of Mora Tao: the black gel backs off.'), after300()]); return o.concat([end('dead', 'The black gel absorbs you.')]); },
  spell356(c){ const o = [fn('nt', {n:2})]; if(hasI(c, 'Chain of Argolis')) return o.concat([note('The Chain of Argolis: the Evil Eye has no effect.'), after300()]); return o.concat([lk(-1, 'the Evil Eye'), after300()]); },
  cabal237(c){ return [{t:'roll', d:'1d6', k:'cab', q:'Roll one die: how many Cabal members stand in your way', tbl:[[1, 6, [fn('cabF', {i:0})]]]}]; },
  cabF(c, s){ const F = F0(c), i = num(s.i), n = num(F.cab); if(i >= n){ delete F.cab; return [to(105)]; } const [nm, a, b] = CABAL[i]; return [note(`Opponent ${i + 1} of ${n}.`), fight(foe(nm, a, b), {win:[fn('bloodChk'), fn('cabF', {i:i + 1})]})]; },
  sheet361(c){ return [note('The printed sheet: look at the picture opposite paragraph 39 in your book (not the paragraph itself).')]; },
  pz(c, s){ if(s.key === 159) return [ch('The runes on the slab.', ['Turn to the paragraph the runes give you', [{t:'num', q:'Which paragraph do the runes give?', min:1, max:400, k:'_pz', goto:true, btn:'Turn to it', simAns:323}]], ['Remove the mask by force', 31], ['Go to meet your contact at Sanger’s Beacon', 380], ['Give up this part of the quest', [fn('back', {n:2})]])];
    return []; },
  pz345(c){ return [iff('f:p378', ch('Where to look for the Shocker?', ['Lead them to the sewer (378, from your notes)', 378], ['You aren’t sure', 73]), to(73))]; },
  lkBack104(c, s, h){ const F = F0(c); if(F._lk104){ delete F._lk104; c.lk = num(c.lk) + 1; h.say(c, `The curse lifts: Luck back to ${c.lk}.`); } return []; },
  rats104(c, st, f, H){ c.st = num(c.st) - 1; H.say(c, `The rats bite: −1 Stamina, ${Math.max(0, c.st)}.`); if(num(c.st) <= 0){ c.st = 0; return [end('dead', 'The rats and the Corpse Master finish you.')]; } },
  up270(c, st, f, H){ if(f._u === f.rnd) return; f._u = f.rnd; const L = f.last, x = f.foes[0]; if(L && L.t === 'wound' && x.st > 0){ x.skNow = (x.skNow != null ? x.skNow : num(x.sk)) + 1; H.say(c, `The skull feeds the warrior: Skill ${x.skNow}.`); } },
  brk302(c, st, f, H){ if(f._b === f.rnd) return; f._b = f.rnd; const x = f.foes[0], d = f.fd && f.fd[x.id]; if(d && d.length === 2 && d[0] === d[1] && c.sorW){ H.say(c, `A double ${d[0]}: the monster breaks your ${c.sorW.n}. −1 Skill when fighting without a weapon.`); c.sorW = null; } },
  drain(c, st, f, H){ if(f._d === f.rnd) return; f._d = f.rnd; const L = f.last; if(L && L.t === 'hit' && num(L.d) > 0){ c.st = num(c.st) + num(L.d); H.say(c, `The Notura flows into you: +${L.d} Stamina, ${c.st}.`); } },
  x3(c, st, f, r, H){ if(!r) return {label:'Roll the Jai-Hulud’s third die', n:1}; F0(c)._x3 = r[0]; H.say(c, `The Jai-Hulud’s third die: ${r[0]}.`); },
  x3fix(c, st, f, H){ if(f._x === f.rnd) return; f._x = f.rnd; const F = F0(c), x = f.foes[0], d = f.fd && f.fd[x.id], e = num(F._x3); delete F._x3; if(!d || !e || !f.as) return; const lo = Math.min(...d); if(e <= lo) return;
    const you = num(f.as.you), fa = num(f.as.them[x.id]), fa2 = fa - lo + e; f.as.them[x.id] = fa2; H.say(c, `Using his two highest dice, the Jai-Hulud’s Attack Strength is ${fa2}.`);
    const L = f.last; if(you > fa && fa2 >= you && L && L.t === 'hit'){ x.st += num(L.d); x.hits--; f.won--; f.wonRow = Math.max(0, f.wonRow - 1); f.last = null; if(fa2 === you){ H.say(c, `No harm done: your blow is parried. Jai-Hulud Stamina ${x.st}.`); return; } }
    if(fa2 > you && !(fa > you)){ c.st = num(c.st) - 2; x.wins++; f.lost++; f.lostRow++; f.wonRow = 0; f.last = {t:'wound', id:x.id, d:2}; H.say(c, `The Jai-Hulud wounds you: −2, Stamina ${Math.max(0, c.st)}.`); } },
  xv353(c, st, f, r, H){ if(!r) return {label:'Start of the round: Test your Luck (no Luck lost); Unlucky, the Xen-Viper escapes', n:2}; const t = sum(r); if(t > num(c.lk)){ H.say(c, `Unlucky (${t}): the Xen-Viper escapes.`); return [to(9)]; } H.say(c, `Lucky (${t}): she cannot get away.`); },
  mAll(c, st, f, H){ if(!F0(c).sCombat || f._m === f.rnd || !f.as || f.as.rnd !== f.rnd) return; f._m = f.rnd; const L = f.last, you = num(f.as.you), hit = [];
    for(const x of f.foes) if(x.st > 0 && f.as.them[x.id] != null && num(f.as.them[x.id]) < you && !(L && L.t === 'hit' && String(L.id) === String(x.id))){ x.st -= 2; hit.push(`${x.n} −2, Stamina ${Math.max(0, x.st)}`); }
    if(hit.length) H.say(c, `Combat: you also wound ${hit.join('; ')}.`); },
  bloodChk(c){ return hasI(c, 'Blood of Baron Milescu') ? [fn('bloodR')] : []; },
  bloodR(c, s, h){ const r = h.roll(2), t = sum(r), ok = t <= num(c.lk); h.rec('The Blood of Baron Milescu: Test your Luck (no Luck lost)', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); if(ok){ h.say(c, `Lucky (${t}): the phial is safe.`); return []; } h.say(c, `Unlucky (${t}): note this paragraph and turn to 49.`); return [{t:'call', to:'49'}]; },
  jewel(c, s, h){ const r = h.roll(2), t = sum(r), ok = t <= num(c.lk); c.lk = Math.max(0, num(c.lk) - 1); h.rec('The Trephen Jewel: Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); if(ok) return [st(2, 'the Trephen Jewel')]; h.say(c, 'Unlucky: the jewel disappears.'); return [drop('Trephen Jewel')]; }
};
const fnDice = {plagueR:() => ['Roll one die: a 6 and you have caught the plague', 1, ''], stDn:(c, s) => [s.q || 'Roll against your Stamina', num(s.dn), `Stamina ${num(c.st)}`],
  st2d:(c, s) => [s.q || 'Two dice against your Stamina', 2, `Stamina ${num(c.st)}`], st3d:(c, s) => [s.q || 'Three dice against your Stamina', 3, `Stamina ${num(c.st)}`], st4d:(c, s) => [s.q || 'Four dice against your Stamina', 4, `Stamina ${num(c.st)}`],
  brave:() => ['One die: how many brave townsfolk go with you', 1, ''], shockR:() => ['One die plus 1: the shocks that assail your party', 1, ''], price78r:() => ['One die plus 1: Hollmann’s price for the shroud', 1, ''],
  lose309r:(c) => ['One die for each item: a 5 or 6 and it is lost', Math.max(1, (c.sorW ? 1 : 0) + inv(c).length + (num(c.prov) ? 1 : 0) + (num(c.gold) ? 1 : 0)), ''],
  gN:() => ['One die plus 6: Gruul’s Notura', 1, ''], gS:(c) => [`Gruul casts a spell (Notura ${num(F0(c).nt)})`, 1, '1: 335, 2: 67, 3: 242, 4: 257, 5: 356, 6: 273'],
  bloodR:(c) => ['The Blood of Baron Milescu: Test your Luck (no Luck lost)', 2, `Luck ${num(c.lk)}`], jewel:(c) => ['The Trephen Jewel: Test your Luck', 2, `Luck ${num(c.lk)}`]};
const NOEAT = c => { const F = F0(c); return F.noEat || F.hungry; };
const book0 = {id:'ff:48', sys:'ff', title:'Moonrunner', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice, potion:false, gold0:0, prov0:5,
  rulings:[
    {k:'r190', q:'Paragraph 190: the Hand of Glory lowers your opponent’s Skill by 1, but “if fighting more than one opponent, you need deduct only the 1 Stamina point”.', why:'This can be read as: against several foes their Skill is not lowered.', a:'Against several foes, only your 1 Stamina is lost', b:'Against several foes, each foe is also at −1 Skill'},
    {k:'r309', q:'Paragraph 309: roll for each item on your Adventure Sheet.', why:'The book does not say whether your weapon counts as an item.', a:'Your weapon counts as an item', b:'Your weapon is not at risk'}],
  kit:[], weapon:'Sword',
  kitText:'A sword of finest steel; no armor; 2 dice + 12 Gold Pieces; a backpack with Provisions for 5 meals. You choose four Special Skills before you set out.',
  startLine:'Blackhaven, the dead of night: Guard Marshal Bennet’s room.',
  onRoll(c){ c.gold = 2 + Math.floor(Math.random() * 6) + Math.floor(Math.random() * 6) + 12; c.prov = 5; c.inv = []; c.sorW = SWORD('Sword'); F0(c); },
  setupRows(c){ return [['Gold', String(num(c.gold))], ['Special Skills', 'you choose four at the start']]; },
  noWeapon(c){ return -1; },
  test(c, t){ const F = F0(c); if(/^[a-zA-Z]\w*$/.test(t)) return !!F[t]; },
  fightStart(c, st, f, h){ const F = F0(c);
    if(st.key === 'k104'){ F._lk104 = 1; c.lk = num(c.lk) - 1; h.say(c, `The Corpse Master’s curse: add 1 to each Luck roll in this battle (the guide shows your Luck 1 lower, ${c.lk}, until it is over).`); }
    if(hasI(c, 'Hand of Glory')){ c.st = num(c.st) - 1; h.say(c, `The Hand of Glory’s aura of sleep: −1 Stamina, ${c.st}${f.foes.length === 1 || (F.rul || {}).r190 === 'b' ? '; your opponent fights at −1 Skill' : ''}.`); } },
  fightAdj(c, st, kind, x, v, f){ if(kind === 'foe' && hasI(c, 'Hand of Glory') && f && (f.foes.length === 1 || ((c.sf || {}).rul || {}).r190 === 'b')) return v - 1; return v; },
  fightActs(c, st, f){ const A2 = [];
    if(f.rnd === 0 && hasI(c, 'Chain of Argolis') && !st.noChain){ const live = f.foes.filter(x => x.st > 0);
      for(const x of live) A2.push({label:`Bind ${x.n} with the Chain of Argolis (the chain is then gone)`, noRoll:1, run:(c, f, r, h) => { h.dropItem(c, 'Chain of Argolis'); x.st = 0; h.say(c, `The Chain of Argolis binds ${x.n}.`); if(!f.foes.some(y => y.st > 0)) return [].concat(st.win || st.after || []); return null; }}); }
    return A2; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const o = [];
    if(num(c.st) < num(c.stI) && num(c.prov) > 0 && !NOEAT(c)) o.push([`Eat a meal (up to 4 Stamina; ${num(c.prov)} left)`, [prov(-1), st(4, 'a meal')]]);
    if(F0(c).noEat) return o;
    if(hasI(c, 'Curative Potion') && (num(c.st) < num(c.stI) || num(c.lk) < num(c.lkI))) o.push(['Drink the Curative Potion (3 Stamina, 1 Luck)', [drop('Curative Potion'), st(3, 'the Curative Potion'), lk(1, 'the Curative Potion')]]);
    if(hasI(c, 'Restorative Fluid')) o.push(['Drink the Restorative Fluid (+1 Skill, current and Initial)', [drop('Restorative Fluid'), sk(1, 'the Restorative Fluid', {init:true})]]);
    if(hasI(c, 'Trephen Jewel') && num(c.st) < num(c.stI)) o.push(['Use the Trephen Jewel: Test your Luck (Lucky, 2 Stamina; Unlucky, it disappears)', [fn('jewel')]]);
    if(hasI(c, 'Angevin Shroud') && num(c.st) < num(c.stI)) o.push(['Drape the Angevin Shroud over yourself (Stamina to its Initial score; the shroud is then used up)', [drop('Angevin Shroud'), st(99, 'the Angevin Shroud')]]);
    if(hasI(c, 'Mask of Belthegor')) o.push(['Wear the Mask of Belthegor and claim Belthegor’s Gift (one more Special Skill; the mask is then gone)', [drop('Mask of Belthegor'), fn('skGain')]]);
    if(hasI(c, 'Hand of Glory')) o.push(['Get rid of the Hand of Glory', [drop('Hand of Glory')]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = []; const t = SKK.filter(k => F[k]).map(k => SKL[k]); r.push(['Special Skills', t.length ? t.join(', ') : 'none yet']);
    if(F.vh) r.push(['Hours', `${num(F.hrs)} of 9`]); if(F.nt != null) r.push(['Gruul’s Notura', String(Math.max(0, num(F.nt)))]);
    const w = [['wCainam', 'Cainam'], ['wDaednu', 'Daednu'], ['wDarnoc', 'Darnoc'], ['wEsproc', 'Esproc'], ['wKehsil', 'Kehsil'], ['wQyann', 'Q’yann'], ['wRanneik', 'Ranneik'], ['wRednel', 'Rednel'], ['wRennur', 'Rennur'], ['wRetsam', 'Retsam'], ['wRotkod', 'Rotkod']].filter(([k]) => F[k]).map(([, n]) => n);
    if(w.length) r.push(['Words', w.join(', ')]);
    const n = []; if(F.lugosh) n.push('Lugosh’s forge, Priestsgate (64)'); if(F.mill) n.push('Weathern Mill (93)'); if(F.p378) n.push('the Shocker’s sewer (378)'); if(F.curse) n.push('Belthegor’s Curse'); if(F.warden) n.push('disguised as a warden'); if(F.disgBrician) n.push('disguised as a Brician noble'); if(F.disgOZ) n.push('disguised for Hope’s End'); if(F.freed) n.push('the inmates are freed'); if(F.bell) n.push('the bell keeps the Fogwalkers away'); if(F.millFire) n.push('the mill is on fire'); if(F.hungry) n.push('the skull is hungry: no meals until you feed it');
    if(n.length) r.push(['Notes', n.join('; ')]); if(!c.sorW) r.push(['No weapon', '−1 in battle']); return r; }
};
for(const k of Object.keys(S)) S[k].s.unshift(flag('v' + k));
/* the hungry Skull of Mora Tao: refusing it sets the hunger, feeding it clears it */
for(const [n, ref] of [[106, 50], [206, 191], [263, 160], [288, 221]]){ const s = S[String(n)].s; const c0 = s.find(x => x && x.t === 'choose'); if(c0) for(const o of c0.o){ if(o[1].some(x => x && x.t === 'goto' && x.to === String(ref))) o[1].unshift(flag('hungry')); else o[1].unshift(unflag('hungry')); } }
/* every battle: Fogwalkers stay away once the bell has rung; Combat wounds every weaker foe; the Blood of Baron Milescu is checked after each battle won */
const walk = (arr, f) => { if(!Array.isArray(arr)) return; for(let i = 0; i < arr.length; i++){ const x = arr[i]; if(!x || typeof x !== 'object') continue; const r = f(x); if(r){ arr[i] = r; continue; } for(const k of ['y', 'n', 'win', 'lose', 'after', 'loseRowTo']) if(Array.isArray(x[k])) walk(x[k], f); if(x.t === 'choose') for(const o of x.o) walk(o[1], f); } };
for(const k of Object.keys(S)) walk(S[k].s, x => { if(x.t !== 'fight' || x._p) return null; x._p = 1;
  if(x.mode === 'all' && x.foes.length > 1 && !x.onRound) x.onRound = 'mAll';
  if(x.win && !['24', '187'].includes(k)) x.win.unshift(fn('bloodChk'));
  if(x.foes.length === 1 && x.foes[0].n === FOGW) return iff('f:bell', [note('The bell keeps the Fogwalker away: you face nothing.')].concat(x.win.filter(y => !(y.t === 'fn' && (y.f === 'bloodChk' || y.f === 'plague')))), [x]);
  return null; });
const T2M = {back:['200', '75'], vh200:['340', '61', '334', '10', '385', '245', '75'], hall:['220', '275', '287', '117', '58'], mh:['393', '23', '57', '207', '64', '93'], words57:['399', '343', '8'], bribe14:['37'], bribe37:['329', '26'],
  fog21:['397', '48', '158', '286'], fogF:['397', '48', '158', '286'], fogDone:['397', '48', '158', '286'], price78:['198', '295', '200', '75'], price78r:['198', '295', '200', '75'], dummy119:['399'], gruul300:['30', '335', '67', '242', '257', '356', '273'], gN:['335', '67', '242', '257', '356', '273'], gS:['335', '67', '242', '257', '356', '273'],
  spell67:['188', '300', '217'], spell242:['188', '300', '321'], spell257:['188', '300'], spell273:['188', '300'], spell335:['188', '300'], spell356:['188', '300'], cabal237:['105'], cabF:['105'], pz:['323', '31', '380', '200', '75'], pz345:['378', '73'], brave:['144'], shock144:['156'], shockR:['156'], pred91:['43'], pred279:['43'], bloodR:['49']};
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = [...(T2M[x.f] || [])];
    for(const k of ['y', 'n', 'to']){ if(k === 'n' && x.y === undefined) continue; const v = x[k]; if(typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); }
    if(x.f === 'mh' && x.oct === 0) o.splice(o.indexOf('23'), 2); if(o.length) x.to2 = [...new Set(o)]; }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
window.BOOKS.ff48 = book0;
})();
