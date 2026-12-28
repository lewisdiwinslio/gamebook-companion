const ARMOURY = {pick:4, title:'Equipment from Holmgard', hint:'Take up to four, as well as what you already carry (you may carry only two weapons: hand one in to take another). Leave a choice unused if you want fewer.', hintNew:'Take up to four. Leave a choice unused if you want fewer.', items:[
  ['Dagger', 'weapon'], ['Potion of Laumspur', 'pack', 0, 'restores 4 Endurance after a fight'], ['Sword', 'weapon'], ['Spear', 'weapon'], ['2 Special Rations', 'meals', 2, 'two Meals'], ['Mace', 'weapon'], ['Shield', 'special', 0, '+2 Combat Skill in combat'],
  ['Leave one choice unused', 'gold', 0], ['Leave another choice unused', 'gold', 0]]};
const SWORDS = ['Sword', 'Short Sword', 'Broadsword'];
const rul = (c, h, k) => ((h.F(c).rul || {})[k]) || 'a';
const packN = c => (c.inv || []).length + (+c.meals || 0);
const fnx = {
  track(c, st, f, h){ h.F(c).fl = f.yLost; },
  /* 20, 135: you win or evade: half the Endurance lost comes back (the contest rule has already given it all back on a win) */
  winHalf(c, s, h){ const l = +h.F(c).fl || 0; c.end = Math.max(1, +c.end - Math.ceil(l / 2)); h.say(c, `Half the Endurance you lost comes back (${c.end}).`); return []; },
  evHalf(c, s, h){ const l = +h.F(c).fl || 0, b = Math.floor(l / 2); if(b) h.chg(c, 'end', b, {why:'half the Endurance you lost'}); return []; },
  /* 161: they only meant to knock you out: half of what you lost comes back */
  half161(c, s, h){ c.end = Math.max(1, Math.floor(+c.end / 2)); h.say(c, `Half the Endurance you lost comes back (${c.end}).`); return []; },
  /* 19: two Backpack Items, not Meals */
  give2(c, s, h){ return fnx.giveN(c, 2); },
  give1(c, s, h){ return fnx.giveN(c, 1); },
  giveN(c, n){ if(n <= 0 || !(c.inv || []).length) return []; const L = [...new Set(c.inv)];
    return [ch(`Give the guards a Backpack Item (${n} to give)`, ...L.map(x => [x, n > 1 ? [drop(x), fn('give1')] : [drop(x)]]))]; },
  /* 40: one Backpack Item and all your gold */
  lose40(c, s, h){ if(+c.gold){ h.say(c, `Your pouch of ${c.gold} Gold Crowns is lost.`); c.gold = 0; } return packN(c) ? [lose(1, 'pack', 'One Backpack Item is lost: which?')] : []; },
  /* 58: the right number opens the door; any other sets off the alarm (98) */
  lock58(c, s, h){ return [to(+h.F(c).n58 === 67 ? 67 : 98)]; },
  /* 127: a pick + 10, no more than your Combat Skill, bursts the lock */
  door127(c, s, h){ const v = (+h.F(c).p127 || 0) + 10; h.say(c, `${v} against your Combat Skill of ${c.cs}.`); return v <= +c.cs ? [to(159)] : [ep(-1, 'a bruised shoulder'), to(93)]; },
  spid162(c, s, h){ const n = +h.F(c).p162 || 10; return [ep(-n, 'the Steamspiders\' bites'), to(114)]; },
  /* 69: all your Weapons, Special Items, gold and your Backpack are taken; 14 gives them back */
  confiscate(c, s, h){ const F = h.F(c); if(!F.conf){ F.conf = {w:(c.wpns || []).slice(), sp:(c.special || []).slice(), inv:(c.inv || []).slice(), m:+c.meals || 0, g:+c.gold || 0, pack:!F.noPack}; }
    c.wpns = []; c.special = []; c.inv = []; c.meals = 0; c.gold = 0; F.noPack = 1; h.say(c, 'Your Weapons, Special Items, Gold Crowns and Backpack are taken from you. They are noted, in case you find them.'); return []; },
  restore(c, s, h){ const F = h.F(c), K = F.conf; if(!K) return [note('Nothing of yours is here.')]; delete F.conf;
    const out = []; if(K.pack) out.push({t:'getPack'}); for(const w of K.w) out.push(weapon(w)); for(const x of K.sp) out.push(special(x)); for(const x of K.inv) out.push(item(x)); if(K.m) out.push(meals(K.m)); if(K.g) out.push(gold(K.g, 'your own pouch'));
    return [note('You find all your confiscated equipment.'), ...out]; },
  /* 331: the three numbers make a section; only the right one bears the footnote */
  code331(c, s, h){ const n = +h.F(c).n331; if(n === 373) return [to(373)];
    return [note(`Section ${n} bears no footnote: that is not the answer. Look at the map again.`), {t:'num', q:'The three numbers, in order (a section number)', k:'n331', min:1, max:400, btn:'Turn to it'}, fn('code331')]; },
  cmp244(c, st, f, h){ const v = x => typeof x === 'number' ? x : 99, e = v(f.last.eL), y = v(f.last.yL);
    return [to(y > e ? 347 : e > y ? 327 : 271)]; },
  fall357(c, st, f, h){ if(f.last && f.last.n === 1){ h.say(c, 'You picked a 1: you lose your balance.'); return [to(293)]; } },
  duel360(c, s, h){ const F = h.F(c), a = +F.p360a, b = +F.p360b; h.say(c, `Your number ${a}, theirs ${b}.`); return [to(b < a ? 226 : b > a ? 297 : 334)]; },
  /* 270: two Backpack Items; with none, a Weapon and a Special Item */
  lose270(c, s, h){ return packN(c) ? [lose(Math.min(2, packN(c)), 'pack', 'You lose two Backpack Items: which?')] : [lose(1, 'weapon', 'You lose a Weapon: which?'), lose(1, 'special', 'You lose a Special Item: which?')]; },
  loseSomm(c, s, h){ const S_ = c.special || [], i = S_.indexOf('Sommerswerd'); if(i >= 0){ S_.splice(i, 1); h.F(c).lostSomm = 1; h.say(c, 'The Sommerswerd is buried under the fallen stone.'); } return []; },
  backSomm(c, s, h){ if(h.F(c).lostSomm){ delete h.F(c).lostSomm; return [note('You dig the Sommerswerd out of the rubble.'), special('Sommerswerd')]; } return []; },
  /* a shop: buy what you can afford, then go on */
  shop(c, st, h){ const W = c.wpns || [], o = [];
    for(const [n, p, kind] of st.items){ const k = kind || 'weapon'; if(+c.gold < p) continue; if(k === 'weapon' && W.length >= 2) continue;
      const got = k === 'weapon' ? weapon(n) : k === 'special' ? special(n) : item(n);
      o.push([`Buy ${/^[AEIOU]/.test(n) ? 'an' : 'a'} ${n} for ${p} Gold Crown${p === 1 ? '' : 's'}`, [pay(p), got, fn('shop', {items:st.items, out:st.out, q:st.q, then:st.then})]]); }
    o.push(['That is all', st.then ? st.then : [to(st.out)]]);
    return [ch(st.q || 'What will you buy?', ...o)]; }
};
const WLIKE = ['Sommerswerd', 'Magic Spear', 'Bone Sword', 'Jewelled Mace'];
const book0 = {id:'lw:5', sys:'lw', aon:'05sots', title:'Shadow on the Sand', series:'Lone Wolf', start:'start', S, fn:fnx, discCount:5,
  kit:{wpns:[], special:['Map of Vassagonia'], inv:[], meals:0, gold0:10}, armoury:ARMOURY,
  carry:{pack:'reset', note:'Your Combat Skill, Endurance, Kai Disciplines, Weapons and Special Items carry over (not Backpack Items or Meals). In Holmgard you are given a map of the desert empire and a pouch of gold.'},
  oneOf:['Map of Vassagonia', 'Copper Key', 'Gaoler\'s Keys', 'Herb Pad', 'Black Sash', 'Brass Whistle', 'Black Crystal Cube', 'Book of the Magnakai'],
  stay:['25', '36', '60', '124', '161', '176'],
  itemSize:{'towel':2},
  alether:{item:'Potion of Alether', cs:2},
  rulings:[],
  startLine:'Sign the treaty of peace with the Zakhan of Vassagonia in Barrakeesh.',
  test(c, t){ const has = n => [].concat(c.inv || [], c.special || [], c.wpns || []).some(x => String(x).toLowerCase() === n.toLowerCase()), D = c.disc || [], F = c.sf || {};
    if(t === 'inv2') return (c.inv || []).length >= 2;
    if(t === 'notMS') return !(D.includes('Mind Over Matter') && D.includes('Sixth Sense'));
    if(t === 'n224') return !D.includes('Animal Kinship') && !has('Onyx Medallion');
    if(t === 'noBD') return !(has('Blowpipe') && has('Sleep Dart'));
    if(t === 'elix') return !!F.elix; },
  begin(c){ const F = (c.sf = c.sf || {}), D = (c.disc || []).length, M = c.maps || {};
    if(D >= 9) F.savant = 1; if(D >= 8) F.warmarn = 1; if(D >= 7) F.guardian = 1; if(D >= 6) F.aspirant = 1;
    if(((M.lw4 || {}).n || {})['308']) F.elix = 1;
    const Sp = c.special || []; while(Sp.filter(x => x === 'Shield').length > 1) Sp.splice(Sp.lastIndexOf('Shield'), 1); },
  /* 63: the wound bleeds until you swallow a Potion of Laumspur */
  onEnter(c, id){ const F = c.sf || {}; if(F.bleed && id !== '63') return [ep(-2, 'the poisoned wound')]; },
  extraWeapons(c){ return WLIKE.filter(w => (c.special || []).includes(w)); },
  wsAlias(c, w){ if(w === 'Sommerswerd' && SWORDS.includes(c.wsW)) return c.wsW; if(w === 'Magic Spear' && c.wsW === 'Spear') return 'Spear'; if(w === 'Jewelled Mace' && c.wsW === 'Mace') return 'Mace'; return null; },
  fightAdj(c, st, f, x, w){ const out = [], S_ = c.special || [], F = c.sf || {}, D = c.disc || [];
    if(w === 'Sommerswerd') out.push(['Sommerswerd', 8]);
    if(w === 'Jakan') out.push(['A bow is no use hand to hand', -4]);
    if(S_.includes('Silver Helm')) out.push(['Silver Helm', 2]);
    if(S_.includes('Shield') && w && !F.arm) out.push(['Shield', 2]);
    if(F.arm) out.push(['Limbdeath', -3]);
    if(st.mb4 && D.includes('Mindblast')) out.push(['The Kwaraz and Mindblast', 2]);
    if(st.jmace && S_.includes('Jewelled Mace')) out.push(['Jewelled Mace', 5]);
    if(st.dn && f && f.rnd < st.dn[0]) out.push([st.dn[2], -st.dn[1]]);
    return out; },
  foeMul(c, st, x, w){ if(st.parry1 && c.g && c.g.fight && c.g.fight.rnd === 1) return 0; return x && x.undead && w === 'Sommerswerd' ? 2 : 1; },
  use:{'Potion of Laumspur':{label:'Drink the Potion of Laumspur (+4 Endurance)', fight:false, ep:4, fn:(c, H) => { if((c.sf || {}).bleed){ delete c.sf.bleed; H.say(c, 'The Laumspur stops the poison in your wound.'); } }},
    'Larnuma Oil':{label:'Use the Larnuma Oil (+2 Endurance)', fight:false, ep:2}, 'Rendalim\'s Elixir':{label:'Drink Rendalim\'s Elixir (+6 Endurance)', fight:false, ep:6},
    'Oede Herb':{label:'Swallow the Oede herb (+10 Endurance)', fight:false, ep:10}, 'Bottle of Kourshah':{label:'Drink the Kourshah (+4 Endurance)', fight:false, ep:4}},
  statusLines(c){ const L = [], F = c.sf || {}; if((c.special || []).includes('Sommerswerd')) L.push(['Sommerswerd', '+8 Combat Skill when you fight with it']); if(F.arm) L.push(['Limbdeath', 'one arm is useless: −3 Combat Skill, no shield, until you find Oede']); if(F.bleed) L.push(['Wound', 'you lose 2 Endurance in each section until you swallow a Potion of Laumspur']); if(F.conf) L.push(['Confiscated', 'your equipment was taken from you']); return L; }
};
window.BOOKS.lw5 = book0;
})();
