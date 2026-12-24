  dreamGo(c, st, H){ const v = c.g.lastRoll; return [to('d' + v)]; },
  dreamBack(c, st, H){ if(!c.sf.sleptAt) return [to('forest')]; const back = c.sf.sleptAt, q = c.sf.dreamQ; delete c.sf.sleptAt; delete c.sf.dreamQ; H.say(c, 'You wake.'); c.g.sec = back; c.g.q = q || []; return []; },
  sleepAgain(c, st, H){ return [roll('Sleep again: 5 or 6 to rest safely', 1, [[1, 4, [roll('Back into the Dreamtime: two dice', 2, [[2, 12, [fn('dreamGo')]]], {luck:false})]], [5, 6, [roll('A safe sleep at last: two dice of LIFE POINTS back', 2, [], {heal:true, why:'a safe sleep', luck:false}), fn('dreamBack')]]], {luck:false})]; },
  vampChase(c, st, H){ const v = H.num(c.sf.vstr), m = H.num(c.sf.mstr); if(v > m + 5) return [die(`The Vampire's ${v} beats your ${m} by more than 5: he catches you.`)]; H.say(c, `The Vampire's ${v} against your ${m}: you escape.`); return [fn('dreamBack')]; },
  waves(c, st, H){ const s = H.num(c.sf.swaves), m = H.num(c.sf.mwaves);
    if(s > m){ const l = Math.floor(H.num(c.lp) / 2); return [{t:'lp', n:-(H.num(c.lp) - l), why:'the Sorcerer has more waves'}, fn('dreamBack')]; }
    H.say(c, m > s ? 'You have more waves: you win the battle.' : 'You run out together: no harm done.'); return [fn('dreamBack')]; },
  ogre(c, st, H){ c.sf.ogre = 40; c.sf.arrows = 7; return [fn('ogreShot')]; },
  ogreShot(c, st, H){ const left = H.num(c.sf.arrows);
    if(H.num(c.sf.ogre) <= 0){ H.say(c, 'The Ogre falls dead before he reaches you.'); return [fn('dreamBack')]; }
    if(left > 0) return [{t:'roll', q:`Loose an arrow (${left} left): more than 6 hits for 10`, n:2, tbl:[[2, 6, [fn('ogreHit', {d:0})]], [7, 12, [fn('ogreHit', {d:10})]]]}];
    if(left === 0){ c.sf.arrows = -1; return [{t:'roll', q:'One last chance with your bare hands', n:2, tbl:[[2, 12, [fn('ogreFist')]]]}]; }
    return [fight([{n:'Ogre', lp:H.num(c.sf.ogre), lp0:40, dmg:15}], {first:'foe', fr:false, you:{noArmour:true, noWeapons:true}, win:[fn('dreamBack')]})]; },
  ogreHit(c, st, H){ c.sf.arrows = H.num(c.sf.arrows) - 1; if(st.d){ c.sf.ogre = H.num(c.sf.ogre) - st.d; H.say(c, `The arrow hits: the Ogre has ${Math.max(0, c.sf.ogre)} LIFE POINTS left.`); } else H.say(c, 'The arrow misses.'); return [fn('ogreShot')]; },
  ogreFist(c, st, H){ const v = c.g.lastRoll, need = c.sf.rul && c.sf.rul.rHit === 'b' ? 7 : 6; if(v >= need){ c.sf.ogre = H.num(c.sf.ogre) - (v - 6); H.say(c, `Your fist lands for ${v - 6}.`); } else H.say(c, 'Your fist misses.'); return [fn('ogreShot')]; }
