/* "return to where the tunnels crossed and choose again": the crossing's choices, without lighting another torch */
S['42a'] = {s: S['42'].s.slice(1)};
const WARES = [['Elixir of Life', 12, 360], ['Barkskin', 7, 306], ['Fortunate Luckstone', 10, 266], ['Vapours of Speed', 10, 233]];
const RULINGS = [
  {k:'ring', q:'The Ring of Skill at Arms (section 98)', a:'It raises your Skill and your Initial Skill by 1 while you have it', b:'It adds 1 to your Attack Strength in fights only', why:'The section says to add 1 to your Skill while you wear the ring; the rules say Skill never goes past its Initial value.'},
  {k:'reborn', q:'Going back in time to the lip of the Rift (section 109)', a:'You keep no gold: it is not equipment you began with', b:'You keep your gold', why:'The section takes away everything you picked up on the way, and gold is not named either way.'}
];
const fnx = {
  torch(c, s, h){ const F = F0(c); if(num(F.torch) > 0){ F.torch = num(F.torch) - 1; h.say(c, `You light a torch: ${F.torch} left.`); } else h.say(c, 'You have no torches left.'); return []; },
  skUp(c, s, h){ c.skI = num(c.skI) + s.n; return [sk(s.n, s.why)]; },
  ringSkill(c, s, h){ h.addItem(c, I.ringSkill); if(h.rul(c, 'ring') === 'b'){ h.say(c, 'The ring adds 1 to your Attack Strength in fights.'); return []; } F0(c).ringOn = 1; c.skI = num(c.skI) + 1; return [sk(1, 'the Ring of Skill at Arms')]; },
  drain1(c, s, h){ F0(c).lifeDrain = num(F0(c).lifeDrain) + 1; return [sk(-1, 'the chill of its touch')]; },
  drain(c, st, f, r, h){ if(r) return; F0(c).lifeDrain = num(F0(c).lifeDrain) + 1; h.chg(c, 'sk', -1, {why:'your life-force is drained'}); },
  undrain(c, s, h){ const F = F0(c), n = Math.max(0, num(F.lifeDrain) - 1); F.lifeDrain = 0; return n ? [sk(n, 'the shock wears off')] : []; },
  roc(c, st, f, r, h){ if(!r) return {label:'You wounded the Roc: roll one die (a 1 drives your sword into its eye)', n:1}; if(r[0] === 1) return {end:[to(55)]}; },
  monk(c, st, f, r, h){ if(!r) return {label:'The monk won the round: roll one die (5 or 6 and he disarms you)', n:1}; if(r[0] >= 5) return {end:[to(366)]}; },
  th(c, st, f, h){ f._w = f._w || {};
    for(const rule of st.th || []){ const x = f.foes.find(y => y.n === rule.n); if(!x) continue;
      if(rule.woundAt != null){ const w0 = num(f._w[x.id]); if(x.wins > w0 && f.as && f.as.rnd === f.rnd && num(f.as.them[x.id]) >= rule.woundAt) return rule.end; continue; }
      if((rule.after || []).some(n => { const y = f.foes.find(z => z.n === n); return y && y.st > 0; })) continue;
      if(x.st <= rule.at){ if(rule.out){ if(x.st > 0){ x.st = 0; h.say(c, rule.say || `${x.n} drops out of the fight.`); } continue; } return rule.end; } }
    for(const x of f.foes) f._w[x.id] = x.wins; },
  reborn(c, s, h){ c.st = 15; for(const x of [I.gum, I.feather, I.spear, I.scales, I.shield]) h.dropItem(c, x); c.sorWs = (c.sorWs || []).filter(w => !/Dragonsbane/.test(w.n)); if(c.sorW && /Dragonsbane/.test(c.sorW.n)) c.sorW = (c.sorWs || []).shift() || null; h.say(c, 'You are alive again, with 15 Stamina.'); return []; },
  reborn2(c, s, h){ const F = F0(c);
    c.inv = ['Leather Armor', 'Backpack', I.flint, I.talisman]; c.prov = 10; F.torch = 5; F.ringOn = 0; F.lifeDrain = 0;
    if(h.rul(c, 'reborn') !== 'b') c.gold = 0;
    c.skI = num(F.skI0) || c.skI; c.stI = num(F.stI0) || c.stI; c.lkI = (num(F.lkI0) || c.lkI) + num(F.fortI);
    c.sk = c.skI; c.st = c.stI; c.lk = c.lkI; c.sorW = {n:'Sword', atk:0, dmg:2, sword:true, edge:true}; c.sorWs = [];
    if(c.ffPot0) { c.ffPot = c.ffPot0; c.ffDoses = 1; }
    h.say(c, 'You are alive again, at the lip of the Rift, with only the equipment you began with.'); return []; },
  spiritMark(c, s, h){ F0(c).spiritSt = num(c.st); return []; },
  spiritBack(c, s, h){ const v = num(F0(c).spiritSt); if(v > num(c.st)){ const d = v - num(c.st); return [st(d, 'waking from the spirit world')]; } return []; },
  elixir(c, s, h){ c.stI = num(c.stI) + 2; h.say(c, `Your Initial Stamina is now ${c.stI}.`); return []; },
  shop(c, s, h){ const F = F0(c), T = F.tried = F.tried || {};
    return [ch('Alembic\u2019s wares:', ...WARES.filter(w => !T[w[0]]).map(w => [`${w[0]} for ${w[1]} gold pieces`, [{t:'pay', n:w[1]}, fn('tried', {w:w[0]}), to(w[2])], 'gold>=' + w[1]]), ['Leave and go on your way', 28])]; },
  tried(c, s, h){ (F0(c).tried = F0(c).tried || {})[s.w] = 1; return []; }
};
const fnDice = {};
const book0 = {id:'ff:11', sys:'ff', title:'Talisman of Death', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice, rulings:RULINGS, eatAny:4, potDoses:1,
  kit:['Leather Armor', 'Backpack', I.flint], gold0:0,
  kitText:'You start with a sword, leather armor, a backpack, Provisions for ten meals, five torches with flint and tinder, and one potion of your choice.',
  startLine:'You wake in the world of Orb.',
  noWeapon:c => -2, bareLabel:'your dagger <small>(\u22122 Skill until you have another sword)</small>',
  begin(c){ const F = F0(c); if(F.torch == null) F.torch = 5; if(F.skI0 == null){ F.skI0 = c.skI; F.stI0 = c.stI; F.lkI0 = c.lkI; c.ffPot0 = c.ffPot; } },
  test(c, t){
    if(t === 'torch') return num(F0(c).torch) > 0; },
  use:{
    'Golden Apple':{fight:false, x:'You eat the golden apple', st:4},
    'Sap of the Willow':{fight:false, x:'You use the Sap of the Willow', st:4}
  },
  onEnter(c, id){ const F = F0(c);
    if(F.ringOn && !inv(c).includes(I.ringSkill)){ F.ringOn = 0; c.skI = num(c.skI) - 1; c.sk = Math.min(num(c.sk), c.skI); }
    return []; },
  fightActs(c, st, f){ if(!st.appeal || F0(c).appealed) return [];
    return [{label:'Appeal to the scholars for help (section 158)', noRoll:true, run:(c, f, r, h) => { F0(c).appealed = 1; h.say(c, 'Section 158: the spell does not work. You must fight the beast to the death.'); }}]; },
  fightAdj(c, st, kind, x, v, f){
    if(kind === 'sk' && inv(c).includes(I.ringSkill) && !F0(c).ringOn) return v + 1;
    return v; },
  sectionLabel:id => String(id).replace(/[a-z]+$/, ''),
  pdfPage:(s) => s==='start' ? PG0 : PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => s==='start' ? PG0 : PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [];
    r.push(['Torches', String(num(F.torch))]);
    const k = []; if(F.allMother) k.push('the words to call on the All-Mother'); if(F.drain) k.push('the way into the Thieves\u2019 Guild by the storm-drain'); if(F.coalHole) k.push('the coal-hole in Hornbeam Road');
    if(k.length) r.push(['You know', k.join('; ')]);
    return r; }
};
window.BOOKS.ff11 = book0;
})();
