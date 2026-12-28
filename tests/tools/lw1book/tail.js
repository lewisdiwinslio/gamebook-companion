const FIND = {1:['Sword', 'weapon'], 2:['Helmet', 'special', 2], 3:['Two Meals', 'meals', 2], 4:['Chainmail Waistcoat', 'special', 4], 5:['Mace', 'weapon'], 6:['Healing Potion', 'pack'], 7:['Quarterstaff', 'weapon'], 8:['Spear', 'weapon'], 9:['12 Gold Crowns', 'gold', 12], 0:['Broadsword', 'weapon']};
const fnx = {
  /* 162: they take your Backpack and Weapons but not your gold */
  captured162(c, s, h){ return [{t:'dropAll', what:'pack'}, {t:'dropAll', what:'weapons'}]; },
  fullHeal(c, s, h){ if(+c.end < +c.endI){ h.chg(c, 'end', +c.endI - +c.end, {why:'your long rest'}); } return []; },
  swap307(c, s, h){ return [lose(1, 'weapon', 'Which weapon will you give the hermit?'), {t:'weapon', n:'Warhammer', _ok:1}]; },
  /* 347: as many Torches as you can carry, one Backpack place each */
  torches(c, s, h){ return [ch('Torches in the chest (each takes one Backpack place).', ['Take a Torch', [item('Torch'), fn('torches')]], ['That is enough', []])]; }
};
const book0 = {id:'lw:1', sys:'lw', aon:'01fftd', title:'Flight from the Dark', series:'Lone Wolf', start:'start', S, fn:fnx, rulings:[], discCount:5,
  kit:{wpns:['Axe'], special:['Map of Sommerlund'], inv:[], meals:1, gold0:0}, findTable:FIND,
  startLine:'The monastery lies in ruins. You set out for Holmgard.',
  next:'lw2',
  onEnter(c, id){ if(id === '147') { const F = c.sf = c.sf || {}; if(c.g.prev === '42') F.from42_147 = 1; else delete F.from42_147; } return []; },
  fightAdj(c, st, f, x, w){ const out = []; if(st.torch && !((c.inv || []).includes('Torch') && (c.inv || []).includes('Tinderbox'))) out.push(['No lit Torch', -3]); return out; },
  statusLines(c){ return []; }
};
window.BOOKS.lw1 = book0;
})();
