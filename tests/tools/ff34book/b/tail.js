const RULINGS = [
  ['Spells (188)', 'You learn three of Alsander\u2019s seven spells, each usable once. Healing, Luck and Restore Skill can be cast at any choice outside a fight; Fire Globe and Speed are offered in the first round of a fight; Dispel Fear is offered whenever you are afraid, and in a fight it costs you a free hit. Where the book names a spell in a choice, the guide offers it only if you still have it. With the Platinum Amulet you may cast Dispel Illusion twice.'],
  ['Fear', 'Where the book says fear lowers your Skill for a fight, the guide carries the penalty into your next fight and clears it afterwards, unless you dispel it.'],
  ['Counting letters (372)', 'You choose a spell you still have; the guide counts its letters and turns to that paragraph if a spell is described there (only Speed, at 5), and to 298 otherwise.'],
  ['Fighting several at once (87, 185, 310)', 'The book has every combatant roll and only the highest Attack Strength land a blow. The guide resolves these fights with its usual rule for several opponents (you strike the one you choose; any other with a higher Attack Strength hits you), two at a time where the book says so.'],
  ['The Magical Sword (334)', 'It adds 1 to your Skill in fights, even above Initial; after a fight in which you were wounded it restores 1 Stamina.'],
  ['Chain-mail (91, 163)', 'It adds 1 to your Skill and Initial Skill, unless your Initial Skill was already 11 or 12; the guide adds it once.'],
  ['Items used at any time', 'The Potions of Healing, the Luck Powder, and the blocks of incense with their burner are offered at every choice outside a fight while you carry them.'],
  ['The bronze ring', 'Taking the Bronze Ring at 153 counts as wearing it, since the book only ever asks whether you wear it.'],
  ['Your silver medallion', 'Once its power is spent (95, 170), the guide no longer counts it at 365 and 397.'],
  ['Shopping with Alkandi (329)', 'The rose pearl buys up to 8 Gold Pieces\u2019 worth of goods; the guide spends it before your gold.']
];
const SPN = {fear:['Dispel Fear', 11], illusion:['Dispel Illusion', 15], globe:['Fire Globe', 9], healing:['Healing', 7], luck:['Luck', 4], restore:['Restore Skill', 12], speed:['Speed', 5]};
const fnx = {
  heal(c, s, h){ const b = num(c.st); c.st = Math.min(num(c.stI), b + num(s.n)); if(c.st > b) h.say(c, `+${num(c.st) - b} Stamina.`); return []; },
  st1(c, s, h){ if(num(c.st) > 1){ c.st = 1; h.say(c, 'You are left with 1 Stamina.'); } return []; },
  eat(c, s, h){ if(num(c.prov) <= 0){ c.st = num(c.st) - 2; h.say(c, 'You have no Provisions: \u22122 Stamina.'); return num(c.st) <= 0 ? [end('dead', 'Hunger and exhaustion.')] : []; } c.prov = num(c.prov) - 1; h.say(c, `You eat a meal (${c.prov} left).`); return [fn('heal', {n:4})]; },
  eatOrLose(c, s, h){ if(num(c.prov) <= 0) return [st(-2, 'hunger')]; return [ch('You must eat a meal or lose 2 Stamina.', ['Eat a meal', [prov(-1), fn('heal', {n:4})]], ['Lose 2 Stamina', [st(-2, 'hunger')]])]; },
  feed44(c, s, h){ const o = []; if(num(c.prov) > 0) o.push(['Give him a meal of Provisions', [prov(-1)]]); if(hasI(c, 'Potion of Healing (2 doses)')) o.push(['Give him a dose of the Potion of Healing', [fn('potion', {give:true})]]); if(hasI(c, 'Potion of Healing (1 dose)')) o.push(['Give him the Potion of Healing', [drop('Potion of Healing (1 dose)')]]); return o.length ? [ch('He must have food or a healing potion.', ...o)] : [note('You have nothing to give him.')]; },
  potion(c, s, h){ const F = F0(c); if(hasI(c, 'Potion of Healing (2 doses)')){ c.inv = inv(c).filter(x => x !== 'Potion of Healing (2 doses)').concat(['Potion of Healing (1 dose)']); } else c.inv = inv(c).filter(x => x !== 'Potion of Healing (1 dose)'); return s.give ? [] : [fn('heal', {n:4})]; },
  chainmail(c, s, h){ const F = F0(c); if(F.chain) return []; F.chain = 1; if(num(c.skI) <= 10){ c.skI = num(c.skI) + 1; c.sk = num(c.sk) + 1; h.say(c, 'The chain-mail: +1 Skill.'); } return []; },
  lkOver(c, s, h){ c.lk = num(c.lk) + 1; if(c.lk > num(c.lkI)) c.lkI = c.lk; h.say(c, `+1 Luck: ${c.lk}.`); return []; },
  vsSk(c, s, h){ return num(F0(c)[s.k]) <= num(c.sk) ? [to(s.y)] : [to(s.n)]; },
  climb206(c, s, h){ if(num(F0(c).climb) <= num(c.sk)) return [to(368)]; c.st = num(c.st) - 2; h.say(c, 'You fall back: \u22122 Stamina.'); if(num(c.st) <= 0) return [end('dead', 'You fall from the rock face.')]; return [ch('You fell.', ['Try to climb again', [to(206)]], ['Abandon the climb and return south', 119])]; },
  fear(c, s, h){ const F = F0(c); const apply = [fn('fear2', s)]; return F.sp_fear ? [ch('Fear grips you.', ['Cast Dispel Fear', [fn('useSp', {s:'fear'})]], ['Do not', apply])] : apply; },
  fear2(c, s, h){ const F = F0(c); F.fearN = num(s.n); if(num(s.st)){ c.st = num(c.st) - num(s.st); h.say(c, `Fear: \u2212${s.st} Stamina, and \u2212${s.n} Skill in your next fight.`); if(num(c.st) <= 0) return [end('dead', 'Fear stops your heart.')]; } else h.say(c, `Fear: \u2212${s.n} Skill in your next fight.`); return []; },
  useSp(c, s, h){ const F = F0(c); if(s.s === 'illusion' && hasI(c, 'Platinum Amulet') && !F.ill2){ F.ill2 = 1; h.say(c, 'The Platinum Amulet: you may cast Dispel Illusion once more.'); return []; } F['sp_' + s.s] = 0; if(s.s === 'fear') F.fearN = 0; h.say(c, `You cast ${SPN[s.s][0]}.`); return []; },
  spells188(c, s, h){ const F = F0(c), n = Object.keys(SPN).filter(k => F['sp_' + k]).length; if(n >= 3) return [to(61)];
    const R = {fear:2, illusion:295, globe:16, healing:336, luck:176, restore:133, speed:213};
    return [ch(`Choose a spell to learn (${n} of 3 chosen), or read about one first.`, ...Object.keys(SPN).filter(k => !F['sp_' + k]).map(k => [`Learn ${SPN[k][0]}`, [flag('sp_' + k, 1), fn('spells188')]]), ...Object.keys(SPN).filter(k => !F['sp_' + k] && !F['rd_' + k]).map(k => [`Read about ${SPN[k][0]}`, [flag('rd_' + k, 1), to(R[k])]]))]; },
  spellCount(c, s, h){ const F = F0(c), o = Object.keys(SPN).filter(k => F['sp_' + k]).map(k => [`${SPN[k][0]} (${SPN[k][1]} letters)`, [fn('useSp', {s:k}), to(k === 'speed' ? 5 : 298)]]); return o.length ? [ch('Choose the spell you\u2019re going to cast.', ...o)] : [note('You have no spell left to cast.'), to(298)]; },
  globeDuel(c, s, h){ return [{t:'dice', d:'2d6', k:'gA', q:'Roll two dice for yourself (plus your Skill)'}, {t:'dice', d:'2d6', k:'gB', q:'Roll two dice for Mordraneth (plus his Skill of 10)'}, fn('globe2', s)]; },
  globe2(c, s, h){ const F = F0(c), a = num(F.gA) + num(c.sk), b = num(F.gB) + 10; h.say(c, `You ${a}, Mordraneth ${b}.`); if(a === b) return [fn('globeDuel', s)]; return a > b ? [to(s.y)] : [to(s.n)]; },
  mord46(c, s, h){ const F = F0(c), d = (F.mordHurt ? 2 : 0) + (F.mordHurt6 ? 6 : 0); return [fight(foe('Mordraneth', 10, 17 - d), {win:400, note:d ? `He has already taken ${d} damage.` : ''})]; },
  melee(c, s, h){ const F = F0(c), foes = s.foes.map((x, i) => foe(x[0], x[1], x[2] - (i === 0 && s.first && F[s.first] ? 2 : 0))); if(s.first) F[s.first] = 0; return [fight(foes, {mode:'all', front:s.front || 2, win:s.w, onWound:s.poison ? 'poison' : undefined, note:s.poison ? 'Two at a time. Each time a spear hits you, roll one die: on 4 to 6 its poison costs 1 more Stamina.' : 'Two at a time.'})]; },
  gamble(c, s, h){ return [{t:'dice', d:'2d6', k:'gm', q:'Roll two dice: equal to or less than your Skill and you win'}, fn('vsSk', {k:'gm', y:89, n:217})]; },
  lose217(c, s, h){ return [{t:'dice', d:'1d6', k:'lz', q:'Roll one die: the Gold Pieces you lose'}, fn('lose2')]; },
  lose2(c, s, h){ const F = F0(c), n = num(F.lz), g = num(c.gold); c.gold = Math.max(0, g - n); F.lost217 = Math.min(n, g); h.say(c, `You lose ${Math.min(n, g)} Gold Pieces.`); if(n > g && hasI(c, 'Bone Dice')){ c.inv = inv(c).filter(x => x !== 'Bone Dice'); F.lostDice = 1; h.say(c, 'The Orcs take your bone dice as well.'); } return []; },
  regain137(c, s, h){ const F = F0(c); if(F.lost217){ c.gold = num(c.gold) + num(F.lost217); h.say(c, `You take back the ${F.lost217} Gold Pieces you lost.`); F.lost217 = 0; } if(F.lostDice){ c.inv = inv(c).concat(['Bone Dice']); F.lostDice = 0; } return []; },
  scrollNum(c, s, h){ return [{t:'num', k:'sc', q:'Turn to the paragraph with the number written on the scroll', min:1, max:400, goto:true, simAns:350}]; },
  sprite338(c, s, h){ const g = num(c.gold); if(g > 0 && g <= 5){ c.gold = 0; h.say(c, 'The Sprite has stolen all your gold.'); } else if(g === 0 && hasI(c, 'Rose Pearl')){ c.inv = inv(c).filter(x => x !== 'Rose Pearl'); h.say(c, 'The Sprite has stolen your rose pearl.'); } else if(g > 5) h.say(c, 'The Sprite has generously left you your gold.'); return []; },
  strip309(c, s, h){ const keep = ['Sword', 'Magical Sword', 'Leather Armor', 'Bronze Ring', 'Silver Ring', 'Spider Headband']; c.inv = inv(c).filter(x => keep.includes(x)); c.gold = 0; c.prov = 0; h.say(c, 'You throw away everything else.'); return []; },
  shop(c, s, h){ const F = F0(c); const W = [['Silver Feather', 2], ['Ebony Key', 4], ['Ivory Statuette', 3], ['Rope', 2], ['White Gem', 3], ['Phial of White Oil', 2]];
    const cr = () => num(c.gold) + (hasI(c, 'Rose Pearl') || F.pearlCr != null ? (F.pearlCr != null ? num(F.pearlCr) : 8) : 0);
    const o = W.filter(w => !hasI(c, w[0]) && cr() >= w[1]).map(w => [`${w[0]} (${w[1]} Gold Pieces)`, [fn('buy', {n:w[0], p:w[1]}), fn('shop')]]);
    if(!F.boughtProv && num(c.gold) >= 1) o.push(['Provisions for two meals (1 Gold Piece)', [fn('buy', {n:'prov', p:1}), fn('shop')]]);
    o.push(['Finish shopping', [fn('shopEnd')]]); return [ch(`Alkandi\u2019s wares: you can spend ${cr()} Gold Pieces\u2019 worth.`, ...o)]; },
  buy(c, s, h){ const F = F0(c); let p = num(s.p); F.bought = 1; if(s.n === 'prov'){ c.gold = num(c.gold) - 1; c.prov = num(c.prov) + 2; F.boughtProv = 1; return []; }
    if(hasI(c, 'Rose Pearl') || F.pearlCr != null){ if(F.pearlCr == null){ F.pearlCr = 8; c.inv = inv(c).filter(x => x !== 'Rose Pearl'); } const u = Math.min(p, num(F.pearlCr)); F.pearlCr = num(F.pearlCr) - u; p -= u; }
    c.gold = num(c.gold) - p; c.inv = inv(c).concat([s.n]); h.say(c, `You buy the ${s.n}.`); return []; },
  shopEnd(c, s, h){ return F0(c).bought ? [to(101)] : [to(144)]; },
  /* fight hooks */
  spectre(c, st, f, r, h){ c.sk = Math.max(1, num(c.sk) - 1); h.say(c, 'The Spectre\u2019s touch: \u22121 Skill.'); },
  beetle(c, st, f, r, h){ if(!r) return {label:'The Beetle\u2019s acid: roll one die, 1 to 3 and you lose 1 more Stamina', n:1}; if(r === 'skip') return; if(r[0] <= 3){ h.chg(c, 'st', -1, {why:'acid'}); if(num(c.st) <= 0) return 'dead'; } },
  poison(c, st, f, r, h){ if(!r) return {label:'The spear\u2019s poison: roll one die, 4 to 6 and you lose 1 more Stamina', n:1}; if(r === 'skip') return; if(r[0] >= 4){ h.chg(c, 'st', -1, {why:'poison'}); if(num(c.st) <= 0) return 'dead'; } },
  golem(c, st, f, r, h){ if(!r) return {label:'Your blow on the Stone Golem: roll one die, 1 or 2 and it does no damage', n:1}; if(r === 'skip') return; if(r[0] <= 2){ const x = f.foes.find(z => z.id === (f.pend && f.pend.to)) || f.foes[0]; x.st += num(f.pend && f.pend.d) || 2; h.say(c, 'Your blow is ineffective.'); } }
};
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), note('You carry a sword, leather armor, a shield, a lantern and a backpack with Provisions for ten meals. There is no potion.'), to(1));
const book0 = {id:'ff:34', sys:'ff', title:'Stealer of Souls', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice:{}, rulings:[], eatAny:4, potion:false, prov0:10,
  kit:['Sword', 'Leather Armor', 'Shield', 'Lantern', 'Backpack'], weapon:c => hasI(c, 'Magical Sword') ? 'Magical Sword' : 'Sword',
  kitText:'A sword, leather armor, a shield, a lantern and a backpack with Provisions for ten meals. No potion.',
  startLine:'The mage Vanestin sends you to the Isle of Despair to rescue the wizard Alsander from the Iron Crypts of Mordraneth.',
  anyOpts(c){ if(c.g && c.g.fight) return []; const F = F0(c), o = [];
    if(F.sp_healing) o.push(['Cast the Healing spell', [fn('useSp', {s:'healing'}), fn('heal', {n:Math.floor(num(c.stI) / 2)})]]);
    if(F.sp_luck) o.push(['Cast the Luck spell', [fn('useSp', {s:'luck'}), restore(['lk'])]]);
    if(F.sp_restore) o.push(['Cast the Restore Skill spell', [fn('useSp', {s:'restore'}), {t:'sk', n:3, why:'the Restore Skill spell'}]]);
    if(F.sp_fear && num(F.fearN)) o.push(['Cast Dispel Fear', [fn('useSp', {s:'fear'})]]);
    if(hasI(c, 'Potion of Healing (2 doses)') || hasI(c, 'Potion of Healing (1 dose)')) o.push(['Drink a dose of the Potion of Healing (+4 Stamina)', [fn('potion')]]);
    if(num(F.powder) > 0) o.push([`Shake a bag of Luck Powder on your hands (${F.powder} left)`, [fn('powder')]]);
    if(hasI(c, 'Incense Burner') && hasI(c, 'Block of Incense')) o.push(['Burn a block of incense (+3 Stamina)', [drop('Block of Incense'), fn('heal', {n:3})]]);
    return o; },
  test(c, t){},
  fightActs(c, st, f){ const F = F0(c), a = [];
    if(f.rnd === 0 && F.sp_globe && !F.noGlobe) a.push({label:'Cast Fire Globe: 6 damage to your opponent', noRoll:true, run:(c, f, r, H) => { F0(c).sp_globe = 0; const x = f.foes.find(z => z.st > 0); if(x){ x.st -= 6; H.say(c, `The Fire Globe hits ${x.n}: \u22126 Stamina.`); } }});
    if(f.rnd === 0 && F.sp_speed && !f._speed) a.push({label:'Cast Speed: your opponents fight at 2 less Skill', noRoll:true, run:(c, f, r, H) => { F0(c).sp_speed = 0; f._speed = 1; H.say(c, 'Speed: you are hard to hit.'); }});
    if(F.sp_fear && num(F.fearN)) a.push({label:'Cast Dispel Fear (your opponent gets a free hit)', noRoll:true, run:(c, f, r, H) => { F0(c).sp_fear = 0; F0(c).fearN = 0; H.chg(c, 'st', -2, {why:'the free hit'}); H.say(c, 'Your fear is dispelled, but you take a free hit.'); if(num(c.st) <= 0) return 'dead'; }});
    return a; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk'){ let k = v; if(hasI(c, 'Magical Sword')) k += 1; k -= num(F.fearN); return k; }
    if(kind === 'foe' && f && f._speed) return v - 2;
    return v; },
  fightWon(c, st, H){ const F = F0(c), f = c.g.fight; F.fearN = 0; if(hasI(c, 'Magical Sword') && f && f.lost > 0 && num(c.st) < num(c.stI)){ c.st = num(c.st) + 1; H.say(c, 'The Magical Sword heals you: +1 Stamina.'); } },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = []; const sp = Object.keys(SPN).filter(k => F['sp_' + k]).map(k => SPN[k][0]);
    if(sp.length) r.push(['Spells', sp.join(', ')]);
    if(num(F.fearN)) r.push(['Fear', `\u2212${F.fearN} Skill in your next fight`]);
    if(F.pearlCr != null && num(F.pearlCr)) r.push(['Rose pearl credit', String(F.pearlCr)]);
    return r; }
};
fnx.powder = (c, s, h) => { const F = F0(c); F.powder = num(F.powder) - 1; if(F.powder <= 0) c.inv = inv(c).filter(x => x !== 'Luck Powder (3 bags)'); if(num(c.lk) < num(c.lkI)){ c.lk = num(c.lk) + 1; h.say(c, '+1 Luck.'); } return []; };
window.BOOKS.ff34 = book0;
})();
