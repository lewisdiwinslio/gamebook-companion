const ARMOURY = {pick:2, title:'Equipment at Anskaven', hint:'Take any two, as well as what you already carry (you may carry only two weapons: hand one in to take another).', hintNew:'Take any two.', items:[
  ['Sword', 'weapon'], ['Short Sword', 'weapon'], ['Padded Leather Waistcoat', 'special', 2, '+2 Endurance'], ['Spear', 'weapon'], ['Mace', 'weapon'], ['Warhammer', 'weapon'], ['Axe', 'weapon'],
  ['Potion of Laumspur', 'pack', 0, 'restores 4 Endurance after a fight'], ['Quarterstaff', 'weapon'], ['Special Rations', 'meals', 1, 'one Meal'], ['Broadsword', 'weapon']]};
const SWORDS = ['Sword', 'Short Sword', 'Broadsword'];
const rul = (c, h, k) => ((h.F(c).rul || {})[k]) || 'a';
const fnx = {
  /* 132: hungry unless you have just eaten (309, 295); the Mongoose edition lets you eat a Meal instead (ruling r132) */
  hunger132(c, s, h){ const F = h.F(c); if(F.ate){ delete F.ate; h.say(c, 'You have just eaten: no loss from hunger.'); return []; }
    if(rul(c, h, 'r132') === 'b' && +c.meals > 0) return [ch('You are hungry.', ['Eat a Meal now', [fn('eat1')]], ['Go hungry: lose 3 Endurance', [ep(-3, 'hunger')]])];
    return [ep(-3, 'hunger')]; },
  eat1(c, s, h){ c.meals = Math.max(0, +c.meals - 1); h.say(c, `You eat a Meal (${c.meals} left).`); return []; },
  eat2(c, s, h){ c.meals = Math.max(0, +c.meals - 2); h.say(c, `You eat two Meals (${c.meals} left).`); return []; },
  /* 152: write down how many Gold Crowns you throw, then pick a number (0 counts as 10): up to that number, the trick works */
  throw152(c, s, h){ const g = +c.gold || 0; if(g < 1) return [to(208)];
    return [{t:'num', q:'How many Gold Crowns do you throw?', hint:`You have ${g}.`, k:'t152', min:1, max:g, btn:'Throw them'}, fn('pick152')]; },
  pick152(c, s, h){ const F = h.F(c), n = Math.min(+F.t152 || 1, +c.gold || 0); F.t152 = n;
    return [{t:'rn', q:`Pick a number: you throw ${n} Gold Crown${n === 1 ? '' : 's'} (0 counts as 10)`, zero10:true, k:'p152', tbl:[[0, 10, [fn('res152')]]]}]; },
  res152(c, s, h){ const F = h.F(c), n = +F.t152, ok = +F.p152 <= n, gone = ok || rul(c, h, 'r152') === 'a';
    if(gone){ c.gold = Math.max(0, +c.gold - n); h.say(c, `${n} Gold Crown${n === 1 ? '' : 's'} gone (${c.gold} left).`); }
    return [to(ok ? 319 : 181)]; },
  /* 158: one round only; whoever loses more */
  cmp158(c, st, f, h){ const v = x => typeof x === 'number' ? x : 99, e = v(f.last.eL), y = v(f.last.yL);
    return [to(y > e ? 165 : e > y ? 271 : 337)]; },
  /* 180: Fenor stabs the Kalkoth from behind: 3 more each round */
  fenor(c, st, f, h){ const x = f.foes[f.cur] || f.foes.find(q => q.end > 0); if(!x || x.end <= 0) return; x.end = Math.max(0, x.end - 3); h.say(c, `Fenor strikes: ${x.n} −3 (${x.end}).`); if(x.end <= 0){ f.won++; h.say(c, `${x.n} is dead.`); } },
  /* 196: every weapon is torn from your grasp, weapon-like Special Items too */
  noWeapons(c, s, h){ const lost = (c.wpns || []).concat((c.special || []).filter(x => WLIKE.includes(x))); c.wpns = []; c.special = (c.special || []).filter(x => !WLIKE.includes(x)); if(lost.length) h.say(c, `Lost: ${lost.join(', ')}.`); return []; },
  /* 258: the number picked (0 = 10), less 2 with Hunting or Sixth Sense, is the Endurance you lose */
  lose258(c, s, h){ const n = Math.max(0, +h.F(c).b258 || 0); return n ? [ep(-n, 'the cursed Bracelet')] : [note('You lose no Endurance.')]; }
};
const WLIKE = ['Sommerswerd', 'Magic Spear', 'Bone Sword'];
const book0 = {id:'lw:3', sys:'lw', aon:'03tcok', title:'The Caverns of Kalte', series:'Lone Wolf', start:'start', S, fn:fnx, discCount:5,
  kit:{wpns:[], special:['Map of Kalte'], inv:[], meals:0, gold0:10}, armoury:ARMOURY,
  carry:{pack:'reset', note:'Your Combat Skill, Endurance, Kai Disciplines, Weapons and Special Items carry over (not Backpack Items or Meals). At Anskaven you are given winter clothes, a Map of Kalte and a pouch of gold.'},
  /* one of each is enough to carry */
  oneOf:['Blue Stone Triangle', 'Blue Stone Disc', 'Firesphere', 'Diamond', 'Glowing Crystal', 'Gold Bracelet', 'Silver Helm', 'Effigy', 'Ornate Silver Key'],
  /* deaths and harms that strike wherever you are (the Kalkoth's venom 66, the Helghast 175, the Doomstone 139 and 239): the map shows them where you were */
  stay:['66', '175', '139', '239'],
  itemSize:{'sleeping furs':2, 'rope':2, 'long rope':2, 'tent':3},
  alether:{item:'Potion of Alether', cs:4},
  rulings:[
    {k:'r132', q:'Section 132: you are hungry and have not just eaten. May you eat a Meal to avoid losing 3 Endurance?', why:'The Project Aon text says to lose 3 unless you have just eaten; the Mongoose edition lets you eat a Meal instead.', a:'No: lose 3 Endurance (Project Aon text)', b:'Yes: you may eat a Meal (Mongoose edition)'},
    {k:'r152', q:'Section 152: the Gold Crowns you throw do not distract the guard. Are they lost?', why:'Section 319 tells you to adjust your Gold Crowns when the trick works; section 181 says the gold lies on the floor near the guard but does not tell you to erase it.', a:'Yes: thrown Crowns are gone either way', b:'No: you lose them only when the trick works'},
    {k:'r4', q:'Section 4: does the Bone Sword found there add 1 to your Combat Skill?', why:'The Project Aon text makes it a Special Item with no bonus; the Mongoose edition says it is a Kalkoth rib blade that adds 1 when used in Kalte.', a:'No (Project Aon text)', b:'Yes: +1 Combat Skill when you fight with it (Mongoose edition)'}],
  startLine:'Vonotar the Traitor has fled to Ikaya, the ice fortress of Kalte. Bring him back to Sommerlund within thirty days.',
  next:'lw4',
  /* the vials (10) may be looked at one by one; going back to 10 between them is the book's own design */
  test(c, t){ if(t === 'ws86'){ const F = c.sf || {}; return (c.disc || []).includes('Weaponskill') && c.wsW && c.wsW === F.pick86; } },
  begin(c){ const F = (c.sf = c.sf || {}), D = (c.disc || []).length, M = c.maps || {}, seen = (k, L) => { const n = (M[k] || {}).n || {}; return L.some(s => n[s]); };
    if(D >= 7) F.guardian = 1; if(D >= 6) F.aspirant = 1;
    if(M.lw2 || (c.done || {}).lw2){ F.knowR = 1; if(seen('lw2', RAG)) F.ragadorn = 1; }
    if(M.lw1 || (c.done || {}).lw1){ F.knowG = 1; if(seen('lw1', GRAVE)) F.graveyard = 1; } },
  extraWeapons(c){ return WLIKE.filter(w => (c.special || []).includes(w)); },
  wsAlias(c, w){ if(w === 'Sommerswerd' && SWORDS.includes(c.wsW)) return c.wsW; if(w === 'Magic Spear' && c.wsW === 'Spear') return 'Spear'; return null; },
  fightAdj(c, st, f, x, w){ const out = [], S = c.special || [];
    if(w === 'Sommerswerd') out.push(['Sommerswerd', 8]);
    if(w === 'Bone Sword' && S.includes('Bone Sword') && !(c.wpns || []).includes('Bone Sword') && ((c.sf || {}).rul || {}).r4 === 'b') out.push(['Kalkoth rib blade', 1]);
    if(S.includes('Silver Helm')) out.push(['Silver Helm', 2]);
    if(S.includes('Shield') && w) out.push(['Shield', 2]);
    return out; },
  foeMul(c, st, x, w){ return x && x.undead && w === 'Sommerswerd' ? 2 : 1; },
  use:{'Potion of Laumspur':{label:'Drink the Potion of Laumspur (+4 Endurance)', fight:false, ep:4}, 'Red Potion of Laumspur':{label:'Drink the Red Potion of Laumspur (+5 Endurance)', fight:false, ep:5}},
  statusLines(c){ const L = []; if((c.sf || {}).oil) L.push(['Baknar oil', 'in your skin: it keeps out the cold']); if((c.special || []).includes('Sommerswerd')) L.push(['Sommerswerd', '+8 Combat Skill when you fight with it; doubles undead foes\' losses']); return L; }
};
/* sections of the earlier books that the book asks about: Ragadorn (Fire on the Water) and the Graveyard of the Ancients (Flight from the Dark) */
const RAG = '37 148 122 96 46 112 214 230 93 137 259 335 61 161 181 257 323 131 298 301 20 121 194 86 215 4 104 342 72 226 56 177 276 14 305 192 127 217 199 83 227 297 303 173 91 6 283 18 245 266 310 129 231 24 182 65 253 319 271 151 157 110 262 331 143 289 165 32 186 136 10 169 238'.split(' ');
const GRAVE = '284 71 65 242 166 9 236 292 104 26 249 169 107 137 100 257 133 266 161 209 23 326 151 87 337 219 317'.split(' ');
window.BOOKS.lw3 = book0;
})();
