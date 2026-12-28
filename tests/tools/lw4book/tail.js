const ARMOURY = {pick:6, title:'Equipment from Holmgard', hint:'Take up to six, as well as what you already carry (you may carry only two weapons: hand one in to take another). Leave a choice unused if you want fewer.', hintNew:'Take up to six. Leave a choice unused if you want fewer.', items:[
  ['Warhammer', 'weapon'], ['Dagger', 'weapon'], ['2 Potions of Laumspur', 'pack', 0, 'each restores 4 Endurance after a fight'], ['Sword', 'weapon'], ['Spear', 'weapon'],
  ['5 Special Rations', 'meals', 5, 'five Meals'], ['Mace', 'weapon'], ['Chainmail Waistcoat', 'special', 4, '+4 Endurance'], ['Shield', 'special', 0, '+2 Combat Skill in combat'],
  ['Leave one choice unused', 'gold', 0], ['Leave another choice unused', 'gold', 0]]};
const SWORDS = ['Sword', 'Short Sword', 'Broadsword'];
const rul = (c, h, k) => ((h.F(c).rul || {})[k]) || 'a';
const fnx = {
  /* 22: the Torch you light comes out of your Backpack, and one other thing falls into the crevasse (a Weapon if the Torch was all you had) */
  drop22(c, s, h){ if(h.has(c, 'Torch') && !h.has(c, 'Firesphere')) h.dropAny(c, 'Torch');
    const left = h.inv(c).length + (+c.meals || 0);
    return left ? [lose(1, 'pack', 'You drop one Backpack Item into the crevasse: which?')] : [lose(1, 'weapon', 'You carried nothing else: you drop a Weapon instead. Which?')]; },
  /* 143: once the first guard is dead you may evade the second */
  g143(c, st, f, h){ const a = f.foes[0], b = f.foes[1]; if(a.end > 0 || b.end < b.end0) return;
    return [ch('The first guard is dead.', ['Evade the second and run on', [to(87)]], ['Fight the second guard', [fight(foe('Tunnel Guard 2', 15, 21), {win:230})]])]; },
  /* 194, 234: past the rounds you can hold your breath, 2 more Endurance each round */
  air194(c, st, f, h){ const n = +h.F(c).p194 || 0; if(f.rnd <= n) return;
    c.end = Math.max(0, +c.end - 2); h.say(c, `No air: −2 Endurance (${c.end}).`);
    if(c.end <= 0) return [end('dead', 'You drown in the black river.')]; },
  /* 333: one round only; whoever loses more */
  cmp333(c, st, f, h){ const v = x => typeof x === 'number' ? x : 99, e = v(f.last.eL), y = v(f.last.yL);
    return [to(y > e ? 209 : e > y ? 220 : 344)]; }
};
const WLIKE = ['Sommerswerd', 'Magic Spear', 'Bone Sword'];
const book0 = {id:'lw:4', sys:'lw', aon:'04tcod', title:'The Chasm of Doom', series:'Lone Wolf', start:'start', S, fn:fnx, discCount:5,
  kit:{wpns:[], special:['Map of the Southlands', 'Badge of Rank'], inv:[], meals:0, gold0:10}, armoury:ARMOURY,
  carry:{pack:'reset', note:'Your Combat Skill, Endurance, Kai Disciplines, Weapons and Special Items carry over (not Backpack Items or Meals). In Holmgard you are given a Map of the Southlands, a Badge of Rank and a pouch of gold.'},
  oneOf:['Onyx Medallion', 'Scroll', 'Dagger of Vashna', 'Badge of Rank', 'Map of the Southlands'],
  stay:['342'],
  itemSize:{'pickaxe':2, 'shovel':2, 'rope':1},
  alether:{item:'Potion of Alether', cs:2},
  rulings:[
    {k:'r12', q:'Section 12: Captain D\'Val offers you "the choice of" food, a Rope, a Potion of Laumspur, a Sword and a Spear. How many may you take?', why:'The book does not say whether you choose one of them or may take any of them.', a:'Any of them, as many as you can carry', b:'One of them'}],
  startLine:'Find Captain D\'Val and the missing gold convoy, and lift the veil of mystery that hangs over Ruanon.',
  next:'lw5',
  test(c, t){ const has = n => [].concat(c.inv || [], c.special || [], c.wpns || []).some(x => String(x).toLowerCase() === n.toLowerCase()), D = c.disc || [], F = c.sf || {};
    if(t === 'r12one') return ((F.rul || {}).r12) === 'b';
    if(t === 'notHW') return !(D.includes('Healing') && F.warmarn);
    if(t === 'n70') return !has('Onyx Medallion') && !(D.includes('Camouflage') && F.guardian);
    if(t === 'tt') return has('Torch') && has('Tinderbox');
    if(t === 'light') return has('Firesphere') || (has('Torch') && has('Tinderbox'));
    if(t === 'gorn') return !!F.gorn; },
  begin(c){ const F = (c.sf = c.sf || {}), D = (c.disc || []).length, M = c.maps || {};
    if(D >= 8) F.warmarn = 1; if(D >= 7) F.guardian = 1; if(D >= 6) F.aspirant = 1;
    if(((M.lw2 || {}).n || {})['168']) F.gorn = 1;
    /* the armoury's two potions are two Backpack Items */
    const I = c.inv || [], i = I.indexOf('2 Potions of Laumspur'); if(i >= 0) I.splice(i, 1, 'Potion of Laumspur', 'Potion of Laumspur');
    /* one Chainmail Waistcoat and one Shield is all a body can wear: a second taken from the armoury is not added */
    const Sp = c.special || []; for(const [n, e] of [['Chainmail Waistcoat', 4], ['Shield', 0]]){ while(Sp.filter(x => x === n).length > 1){ Sp.splice(Sp.lastIndexOf(n), 1); if(e){ c.endI = Math.max(1, +c.endI - e); c.end = Math.min(+c.end, c.endI); } } } },
  extraWeapons(c){ return WLIKE.filter(w => (c.special || []).includes(w)); },
  wsAlias(c, w){ if((w === 'Sommerswerd' || w === 'Captain D\'Val\'s Sword') && SWORDS.includes(c.wsW)) return w === 'Sommerswerd' ? c.wsW : 'Sword'; if(w === 'Magic Spear' && c.wsW === 'Spear') return 'Spear'; return null; },
  fightAdj(c, st, f, x, w){ const out = [], S = c.special || [];
    if(w === 'Sommerswerd') out.push(['Sommerswerd', 8]);
    if(S.includes('Silver Helm')) out.push(['Silver Helm', 2]);
    if(S.includes('Shield') && w) out.push(['Shield', 2]);
    if(st.dn && f && f.rnd < st.dn[0]) out.push([st.dn[2], -st.dn[1]]);
    return out; },
  foeMul(c, st, x, w){ return x && x.undead && w === 'Sommerswerd' ? 2 : 1; },
  use:{'Potion of Laumspur':{label:'Drink the Potion of Laumspur (+4 Endurance)', fight:false, ep:4}, 'Potion of Red Liquid':{label:'Drink the Potion of Red Liquid (Laumspur: +4 Endurance)', fight:false, ep:4}},
  statusLines(c){ const L = []; if((c.special || []).includes('Sommerswerd')) L.push(['Sommerswerd', '+8 Combat Skill when you fight with it']); return L; }
};
window.BOOKS.lw4 = book0;
})();
