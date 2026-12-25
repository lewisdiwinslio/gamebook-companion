const hasI = (c, n) => inv(c).includes(n);
const WPN = {trident:{n:'Trident of Skarlos', sk:2}, mace:{n:'Silver-spiked Mace', sk:-1, dmg:4}, ice:{n:'Ice Sword', sk:2}, axe:{n:'Runic Axe', sk:2}};
const HUMAN = /Swordsman|Guard|Cernic|Senyakhaz|Urchin|Grocer|Thief|Girl|Woman|Maiden/;
const RULINGS = [
  ['Willpower', 'Rolled at the start: one die plus 6. A test is two dice against your Willpower, which then drops by 1, like Luck. If your Willpower is below 6 and you fail a test, you lose your sanity: the adventure ends.'],
  ['The Talisman of Loth', 'Where the book lets you reveal it in a fight, the guide reveals it at once and lowers the foe\u2019s Skill as the section says.'],
  ['Special weapons', 'You fight with the last special weapon you took (it replaces your sword): Trident +2 Skill and 2 extra Stamina damage to humans, 4 to anything else; mace -1 Skill and 4 damage; Ice Sword +2 Skill and 1 Stamina each fight; Runic Axe +2 Skill, and you may never escape (do not take the Escape button).'],
  ['The Vitriol Essence (224)', 'His Stamina is half lost in the binding of this copy; it looks like a 4 (he is weaker than at first), and the guide uses 4.'],
  ['The Giant Spiders (204)', 'Their Stamina is half lost in the binding of this copy; it looks like an 8, and the guide uses 8.'],
  ['The Angry Grocer (186)', 'His Stamina is lost in the binding of this copy: the guide uses 7.'],
  ['The Luminous Warrior (241)', 'His Stamina is lost in the binding of this copy (a 1 and one more figure): the guide uses 14.'],
  ['Wine (84)', 'Your Skill is 2 lower until you next eat a portion of food.']
];
const F_ = c => F0(c);
const wpNow = c => num(F0(c).wp);
const fnx = {
  wpRoll(c, s, h){ return [{t:'dice', d:'1d6', k:'wpr', q:'Roll one die for your Willpower (add 6)'}, fn('wpSet')]; },
  wpSet(c, s, h){ const F = F0(c); F.wp = F.wpI = 6 + num(F.wpr); h.say(c, `Willpower ${F.wp}.`); return []; },
  wpTest(c, s, h){ return [{t:'dice', d:'2d6', k:'wr', q:`Test your Willpower: ${wpNow(c) + (s.bonus && hasI(c, 'Talisman of Loth') ? 2 : 0)} or less succeeds`}, fn('wp2', {y:s.y, n:s.n, bonus:s.bonus})]; },
  wp2(c, s, h){ const F = F0(c), before = wpNow(c), lim = before + (s.bonus && hasI(c, 'Talisman of Loth') ? 2 : 0), ok = num(F.wr) <= lim; F.wp = Math.max(0, before - 1);
    h.say(c, `${ok ? 'Successful' : 'Unsuccessful'}. Willpower now ${F.wp}.`);
    if(!ok && before < 6) return [end('dead', 'Your Willpower was below 6: you lose your grip on sanity.')];
    return [to(ok ? s.y : s.n)]; },
  wpLose(c, s, h){ const F = F0(c); F.wp = Math.max(0, wpNow(c) - s.n); h.say(c, `Willpower ${F.wp}.`); return []; },
  wpGain(c, s, h){ const F = F0(c); F.wp = Math.min(num(F.wpI), wpNow(c) + s.n); h.say(c, `Willpower ${F.wp}.`); return []; },
  ordealReward(c, s, h){ const F = F0(c); c.stI = num(c.stI) + 1; F.wpI = num(F.wpI) + 1; c.st = Math.min(c.stI, num(c.st) + 2); F.wp = Math.min(F.wpI, wpNow(c) + 2); h.say(c, `Initial Stamina ${c.stI}, Initial Willpower ${F.wpI}; Stamina ${c.st}, Willpower ${F.wp}.`); return []; },
  initDown(c, s, h){ const k = s && s.sk ? s.sk : 1; c.skI = num(c.skI) - k; c.sk = Math.min(num(c.sk), c.skI); if(!(s && s.sk)){ c.stI = num(c.stI) - 1; c.st = Math.min(num(c.st), c.stI); } h.say(c, 'Your Initial scores are lowered.'); return []; },
  eight(c, s, h){ return [{t:'dice', d:'8d6', k:'e8', q:'Roll one die eight times'}, fn('eight2', s)]; },
  eight2(c, s, h){ const v = x => x === 'wp' ? wpNow(c) : num(c[x]); const tot = v(s.a) + v(s.b), r = num(F0(c).e8); h.say(c, `You rolled ${r} against ${tot}.`); return [to(r < tot ? s.y : s.n)]; },
  climb(c, s, h){ return [fn('eight', {a:'wp', b:'st', y:298, n:219})]; },
  five(c, s, h){ return [{t:'dice', d:'5d6', k:'e5', q:'Roll five dice'}, fn('five2', s)]; },
  five2(c, s, h){ const tot = num(c.sk) + num(c.lk), r = num(F0(c).e5); h.say(c, `You rolled ${r} against ${tot}.`); return [to(r < tot ? s.y : s.n)]; },
  kick(c, s, h){ F0(c).kk = 0; F0(c).kn = 0; return [fn('kick1')]; },
  kick1(c, s, h){ const F = F0(c); if(num(F.kn) >= 3) return [to(num(F.kk) >= 2 ? 291 : 15)]; return [{t:'dice', d:'2d6', k:'kr', q:`Kick ${num(F.kn) + 1} of 3: roll two dice (less than your Skill counts)`}, fn('kick2')]; },
  kick2(c, s, h){ const F = F0(c); F.kn = num(F.kn) + 1; if(num(F.kr) < num(c.sk)) F.kk = num(F.kk) + 1; return [fn('kick1')]; },
  dwarfMeal(c, s, h){ const p = num(c.prov); const o = [['Do not eat or give food', [to(396)]]];
    if(p >= 1) o.push(['Eat a meal yourself only', [prov(-1), st(4, 'a meal'), to(396)]], ['Give food to the Dwarf only', [prov(-1), to(334)]]);
    if(p >= 2) o.push(['Eat and give the Dwarf a meal', [prov(-2), st(4, 'a meal'), to(334)]]);
    if(p === 1) o.push(['Share your one portion with him', [prov(-1), st(2, 'half a meal'), to(334)]]);
    return [ch('Eat, and feed the Dwarf?', ...o)]; },
  shoutName(c, s, h){ return [ch('Which name did you call out?', ['Oiden', [to(356)]], ['Xakhaz', [to(258)]], ['Tholdur, or another name', [to(379)]])]; },
  eatQ(c, s, h){ if(F0(c).noFood || num(c.prov) < 1) return []; return [ch('Eat a meal of Provisions now?', ['Eat (+4 Stamina)', [prov(-1), st(4, 'a meal')]], ['Not now', []])]; },
  noGold(c, s, h){ c.gold = 0; return []; },
  setGold(c, s, h){ c.gold = s.n; h.say(c, `You have ${s.n} Gold Pieces.`); return []; },
  weapon(c, s, h){ const F = F0(c), w = WPN[s.w]; F.wpn = s.w; if(!hasI(c, w.n)) c.inv = inv(c).concat([w.n]); h.say(c, `You fight with the ${w.n} now.`); return []; },
  globeToEmerald(c, s, h){ const out = [prov(-2)]; if(hasI(c, 'Green Globe')) out.push(drop('Green Globe'), item('Emerald')); return out; },
  robbed(c, s, h){ c.prov = 0; c.gold = 0; c.inv = inv(c).filter(x => !['Green Globe', 'Talisman of Loth', 'Emerald'].includes(x)); h.say(c, 'She takes your food, your gold, and any globe, Talisman and emerald.'); return []; },
  steal(c, s, h){ return [luck([prov(1), to(280)], [to(75)])]; },
  bribe(c, s, h){ const o = []; if(hasI(c, 'Jeweled Ring')) o.push(['The jeweled ring', [drop('Jeweled Ring'), to(97)]]); if(hasI(c, 'Emerald')) o.push(['The emerald', [drop('Emerald'), to(97)]]); if(num(c.gold)) o.push(['Your Gold Pieces', [fn('noGold'), to(97)]]);
    o.push(['Fight instead', [to(239)]], ['Surrender', [to(49)]]); return [ch('What will you offer?', ...o)]; },
  stewTray(c, s, h){ const o = [['Leave the stew and the tray', [to(267)]], ['Eat the stew', [st(4, 'the stew'), to(267)]], ['Carry the tray and pot', [item('Tray and Pot'), to(267)]]];
    if(hasI(c, 'Orcsbane')) o.push(['Season it with Orcsbane and carry it', [drop('Orcsbane'), item('Tray and Pot'), flag('orcsbane'), to(267)]]); return [ch('The stew.', ...o)]; },
  /* fight hooks */
  vitriol(c, st, f, h){ const x = f.foes[0], F = F0(c); if(x.st <= 2){ return [to(112)]; } if(f.last && f.last.t === 'wound'){ F.k_vit = x.st; return [to(st.vitTo || 230)]; } },
  vlod(c, st, f, h){ const x = f.foes[0]; if(x.st > 0 && !(f.last && f.last.t === 'hit')){ x.sk += 2; h.say(c, `The Vlodblad grows limbs: Skill ${x.sk}.`); } },
  drain1(c, st, f, h){ const x = f.foes[0]; if(x.st > 0 && hasI(c, 'Talisman of Loth')){ x.st -= 1; h.say(c, `The Talisman saps the warrior: Stamina ${x.st}.`); } },
  gap6(c, st, f, h){ const x = f.foes[0]; if(x.st > 0 && x.st - num(c.st) >= 6) return [to(74)]; }
};
const fnDice = {};
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), note('You have your armor, your sword and your backpack, no food and very little money; a jeweled gold ring from Baron Tholdur is hidden in your belt.'), fn('wpRoll'), to(1));
const book0 = {id:'ff:25', sys:'ff', title:'Beneath Nightmare Castle', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice, rulings:[], eatAny:4, potion:false,
  prov0:0, gold0:0, kit:['Jeweled Ring'],
  kitText:'Armor, sword and backpack; no food, no potion. A jeweled ring from Baron Tholdur is hidden in your belt. Roll for Willpower when you begin.',
  startLine:'You come down from the hills to Neuburg, where your old friend Baron Tholdur is Margrave.',
  use:{'Potion of Skill (one fight)':{fight:false, x:'You drink Huw\u2019s potion: +4 Skill for your next fight', fn:(c) => { F0(c).pot4 = 1; }}},
  onEnter(c, id){ const F = F0(c); if(F.drunk && F.provD != null && num(c.prov) < F.provD){ delete F.drunk; delete F.provD; } if(F.drunk && F.provD == null) F.provD = num(c.prov); return []; },
  fightStart(c, st, f, h){ const F = F0(c);
    if(st.kept && F['k_' + st.kept] != null){ f.foes[0].st = F['k_' + st.kept]; delete F['k_' + st.kept]; }
    if(st.nakhaz && F.nakhazHurt){ f.foes[0].st = 10; f.foes[0].sk = 9; }
    if(st.onRound === 'vitriol' && F.k_vit != null){ f.foes[0].st = F.k_vit; delete F.k_vit; }
    if(F.wpn === 'ice'){ c.st = num(c.st) - 1; h.say(c, 'The Ice Sword\u2019s blade costs you 1 Stamina.'); }
    if(F.pot4){ f._pot4 = 1; delete F.pot4; }
    if(hasI(c, 'Talisman of Loth') && (st.talisman || st.talisman1 || st.nakhaz)){ const d = st.talisman ? 2 : 1; f.foes.forEach(x => { x.sk -= d; }); h.say(c, `You reveal the Talisman of Loth: Skill -${d}.`); } },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c), w = WPN[F.wpn];
    if(kind === 'sk'){ if(w) v += w.sk; if(F.drunk) v -= 2; if(F.weak4 && /Senyakhaz/.test(x && x.n || '')) v -= 4; if(f && f._pot4) v += 4; if(st && st.yman && f && num(f.rnd) >= 1) v -= 2; }
    if(kind === 'dmg' && w){ if(F.wpn === 'mace') v = 4; if(F.wpn === 'trident'){ const fo = f && f.foes.find(y => y.st > 0); v += fo && HUMAN.test(fo.n) && !/Skarlos/.test(fo.n) ? 2 : 4; if(st.nakhaz) v += 1; } }
    if(kind === 'dmg' && st && st.zombie) v = Math.max(1, Math.floor(v / 2));
    return v; },
  pdfPage:(s) => s==='start' ? PG0 : PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => s==='start' ? PG0 : PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [];
    r.push(['Willpower', `${wpNow(c)} / ${num(F.wpI)}`]);
    if(F.wpn) r.push(['Weapon', WPN[F.wpn].n]);
    if(F.drunk) r.push(['Wine', 'Skill -2 until you eat']);
    if(F.noFood) r.push(['Potion of appetite', 'you cannot eat']);
    return r; }
};
window.BOOKS.ff25 = book0;
})();
