
const FN = {
  /* 86: stake up to 5 Gold Pieces on one die; a 6 wins twice the stake */
  gamble(c, st, H){ const g = H.num(c.gold); if(g < 1){ H.say(c, 'You have no gold to stake.'); return; }
    return [{t:'num', q:'Your stake (up to 5 Gold Pieces)', k:'stake', min:1, max:Math.min(5, g), btn:'Stake it'},
      roll('One die: a 6 wins twice your stake; 1 to 5 loses it', 1, [[1, 5, [fn('stake', {w:0})]], [6, 6, [fn('stake', {w:1})]]])]; },
  stake(c, st, H){ const n = Math.max(0, Math.min(H.num(c.sf.stake), H.num(c.gold))); if(st.w){ c.gold = H.num(c.gold) + 2 * n; H.say(c, `You win ${2 * n} Gold Pieces (${c.gold}).`); }
    else { c.gold = H.num(c.gold) - n; H.say(c, `You lose your stake of ${n} Gold Pieces (${c.gold} left).`); } },
  /* 50: the toll box; 120: your gold back from it */
  toll(c, st, H){ c.sf.toll = H.num(c.gold); c.gold = 0; H.say(c, `You put ${c.sf.toll} Gold Pieces in the box.`); },
  tollBack(c, st, H){ const n = H.num(c.sf.toll); if(n > 0){ return [ch(`Your ${n} Gold Pieces are in the toll box.`, ['Take them back', [gold(n, 'the toll box'), fn('tollDone')]], ['Leave them', [fn('tollDone')]])]; } },
  tollDone(c){ delete c.sf.toll; },
  /* 221: Charon leaves you one coin */
  charon(c, st, H){ const g = H.num(c.gold); if(g > 1){ c.gold = 1; H.say(c, `All your gold but one coin is gone (${g - 1} Gold Pieces lost).`); } },
  /* 113: the golden egg (1000 Gold Pieces) costs everything in the backpack and 1 AGILITY */
  egg(c, st, H){ const keep = ['sword', 'armour', 'backpack', 'silver ring with a blue gem', 'Gauntlet of Weakness', 'Basilisk\u2019s head'];
    const gone = c.inv.filter(x => !keep.includes(x)); c.inv = c.inv.filter(x => keep.includes(x)); c.inv.push('golden egg (worth 1000 Gold Pieces)');
    H.say(c, gone.length ? `You leave behind: ${gone.join(', ')}.` : 'Your backpack was empty.'); H.chg(c, 'agi', -1, {why:'the weight of the egg'}); },
  /* 182: the password the Lizard Man let slip */
  pw(c, st, H){ c.sf.pw = true; H.say(c, 'You note the password: Shadows.'); },
  /* 185: a bite from the Giant Rat poisons you (297) */
  mark(c, st, H){ c.sf.vigMark = H.num(c.vig); },
  rat(c, st, H){ const hurt = H.num(c.vig) < H.num(c.sf.vigMark); delete c.sf.vigMark; return [to(hurt ? 297 : 91)]; },
  /* fight rows that do two things */
  shock(c, st, H, f){ const x = f.list.find(y => y.vig > 0); x.vig -= 3; H.chg(c, 'vig', -1, {why:'the electric shock'}); f.last = `${x.n} loses 3 VIGOR; the shock costs you 1 VIGOR.`; H.say(c, f.last); },
  asp(c, st, H, f){ const x = f.list.find(y => y.vig > 0); x.vig -= 3; c.sf.asp = H.num(c.sf.asp) + 1;
    if(c.sf.asp >= 2){ return [die('A second asp bite: the venom kills you.')]; } f.last = `${x.n} loses 3 VIGOR, but an asp bites you: a second bite will kill you.`; H.say(c, f.last); },
  ghoul(c, st, H, f){ H.chg(c, 'vig', -3, {why:'the Ghoul'}); c.sf.ghoul = H.num(c.sf.ghoul) + 1; f.last = `The Ghoul wounds you (${c.sf.ghoul} of 4): you lose 3 VIGOR.`; H.say(c, f.last);
    if(c.sf.ghoul >= 4){ H.say(c, 'Four wounds: you are paralyzed.'); return 'dead'; } }
};
const book = {id:'gd:3', sys:'gd', title:'The Lord of Shadow Keep', series:'Golden Dragon', start:'1', S, fn:FN,
  startLine:'Night on the road to Shadow Keep, with King Valafor\u2019s sword.',
  kit:['sword', 'armour', 'backpack', 'silver ring with a blue gem'], gold:8,
  pregens:[{name:'Lucas Starkiller', vig:29, agi:7, psi:6}, {name:'Sir Bergan the Bold', vig:31, agi:6, psi:5}, {name:'Lady Angela Centuri', vig:27, agi:8, psi:7}, {name:'Li Chun the Black Dragon', vig:28, agi:7, psi:8}],
  /* no sword penalty in this book; the Gauntlet of Weakness takes 2 off every combat roll */
  fmod(c, st){ return c.inv.includes('Gauntlet of Weakness') ? -2 : 0; },
  rulings:[
    {k:'r136', q:'At 136, did you wax your armor in the previous room?', why:'No section of the book lets you wax your armor, so the question can only be answered no.', a:'No: go to 142', b:'Treat it as waxed: go to 129'},
    {k:'r199', q:'At 199, does your free blow at the Dwarf cost him VIGOR?', why:'The book gives the free blow but no damage, then lists his VIGOR as 6.', a:'No: he starts at 6 as listed', b:'Yes: 3 off his 6 first'}],
  /* the healing scroll (70): between fights, once */
  uses:[{item:'healing scroll', label:'Read the healing scroll', ok:c => +c.vig < +c.vigN, run:(c, H) => H.chg(c, 'vig', H.num(c.vigN) - H.num(c.vig), {why:'the healing scroll'})}],
  simPool:['ball of string', 'copper key', 'thighbone', 'bronze key', 'Throwing Dagger', 'Potion of Invisibility', 'Rat Poison Antidote', 'jar of Werewolf wine', 'Troll\u2019s bowling ball', 'locket with a strand of golden hair', 'skeletal rider\u2019s parchment', 'Shambol Eyehawk\u2019s staff', 'acorn', 'bull\u2019s horns', 'clay doll of a Dwarf', 'Basilisk\u2019s head', 'healing scroll', 'Gauntlet of Weakness'],
  test(c, t){ return undefined; },
  pdfPage(sec, np){ const n = PG[String(sec)] || 10; return Math.min(np || 999, n); }
};
window.BOOKS.gd3 = book;
})();
