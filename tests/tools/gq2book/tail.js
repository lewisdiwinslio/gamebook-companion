const MAPV = [
 [79, 'The building by the west gate, where you entered (79)'], [20, 'The long stables (20)'], [28, 'The stone garden (28)'], [61, 'Cottage 61'], [52, 'Cottage 52'],
 [44, 'Cottage 44'], [50, 'Cottage 50'], [39, 'Cottage 39'], [24, 'The church (its number is blotted in this copy)'], [57, 'The Abbey (its number is blotted in this copy)'],
 [40, 'Cottage 40'], [66, 'Cottage 66'], [30, 'The ruined watchtower (30)'], [34, 'The graveyard (34)'], [47, 'The pink marble crypt (47)'], [60, 'The well (60)'],
 [54, 'The great barn (54)'], [72, 'Cottage 72'], [38, 'Cottage 38, against the east stockade'], [51, 'Cottage 51'], [63, 'Cottage 63'], [69, 'Cottage 69'], [33, 'Cottage 33'],
 [43, 'Cottage 43'], [45, 'Cottage 45'],
 [55, 'The cottage north of the stables (number blotted; the app guesses 55)'], [48, 'The cottage by the wall south of 39 (number blotted; the app guesses 48)'],
 [74, 'The cottage between 63 and 72 (number blotted; the app guesses 74)'], [83, 'The gatehouse in the south-west stockade (number blotted; the app guesses 83)'],
 [89, 'The gatehouse in the south stockade (number blotted; the app guesses 89)']];
const FN = {
  village(c, st, H){ return [{t:'choose', q:'The map of Stonemarten Village: where will you go?', sub:'Five numbers on the map are blotted in this copy (one of them is the church\u2019s, one the Abbey\u2019s, and five are cottages and gatehouses). The book\u2019s unplaced Sections 48, 55, 74, 83 and 89 are put on them in a guessed order; their choices say so.',
    o:MAPV.map(([n, lbl]) => [lbl, [to(n)]])}]; },
  gp(c, st, H){ const v = H.num(c.sf.gp); c.gold = H.num(c.gold) + v; H.say(c, `${v} Gold Pieces (${v * 10} Silver Pieces).`); },
  globs(c, st, H){ c.glob = H.num(c.sf.globs); H.say(c, `The globule wand holds ${c.glob} globules.`); },
  silver(c, st, H){ c.sp = H.num(c.sp) + st.n; H.say(c, `+${st.n} Silver Pieces${st.why ? ' · ' + st.why : ''}.`); if(c.sp >= 10){ c.gold = H.num(c.gold) + Math.floor(c.sp / 10); c.sp = c.sp % 10; } },
  lolly(c){ c.lolly = 3; },
  freshRabbit(c){ const FL = c.sf.flp || {}; delete FL.rabbit; c.sf.flp = FL; },
  dropFood(c, st, H){ const i = c.inv.indexOf('Food pack'); if(i >= 0) c.inv.splice(i, 1); },
  back81(c){ return [to(c.g.prev && c.g.prev !== '81' ? c.g.prev : 'village')]; },
  cure61(c, st, H){ if(c.sf.disease && H.test(c, 'rul:rDis=a')){ delete c.sf.disease; H.say(c, 'The cottage heals the Wolfrat\u2019s disease.'); } },
  cureStew(c, st, H){ if(c.sf.disease){ delete c.sf.disease; H.say(c, 'The stew cures the Wolfrat\u2019s disease.'); } },
  leaveVillage(c, st, H){ if(c.sf.disease) return [die('The Wolfrat\u2019s disease was never healed: it kills you as you leave the village.')]; },
  troll73(c, st, H){ if(H.has(c, 'Waterbag')){ H.say(c, 'You drown the Wood Troll in your waterbag.'); return; } if(H.has(c, 'Change of boots')){ H.say(c, 'You hit the Wood Troll on the head with your spare boots.'); return; }
    if(H.has(c, 'Lute') || H.has(c, 'Harp')){ H.say(c, `You charm the Wood Troll with your ${H.has(c, 'Lute') ? 'lute' : 'harp'}.`); return; }
    const W = window.BOOKS.gq2, keep = c.inv.filter(x => x === 'Excalibur Junior' || x === 'Dragonskin jacket' || W.weapons[x] != null || W.armour[x] != null);
    c.inv = keep; c.gold = 0; c.sp = 0; c.pot = 0; H.say(c, 'The Wood Troll steals everything you carry but your weapons and armor.'); },
  gnome(c, st, H){ const q1 = H.num(c.sf.q1) * 10, q2 = H.num(c.sf.q2) * 10, m = H.num(c.gold) + H.num(c.sp) / 10;
    return [{t:'choose', q:`The Gnome\u2019s prices: Question 1 (the way to Dragon Cavern) ${q1} Gold Pieces; Question 2 (a way out of the village) ${q2}.`, sub:`You have ${H.num(c.gold)} Gold Pieces.`,
      o:[['Pay for Question 1', [{t:'gold', n:-q1, why:'the Gnome'}, to(93)], m >= q1 ? undefined : '!f:never'], ['Pay for Question 2', [{t:'gold', n:-q2, why:'the Gnome'}, to(113)]], ['Pay for both', [{t:'gold', n:-(q1 + q2), why:'the Gnome'}, flag('gnome2'), to(93)]], ['Pay nothing: back to your map', [to('village')]]]
        .filter((o, i) => i === 3 || m >= [q1, q2, q1 + q2][i]).map(o => o.slice(0, 2))}]; },
  fireball(c, st, H){ if(H.num(c.fb) < 1) return st.n; c.fb--; return [{t:'roll', q:'Fireball Away! 6 or more hits', n:2, tbl:[[2, 5, [note('The Fireball misses.'), ...st.n]], [6, 12, st.y]]}]; },
  sink(c, st, H){ const opts = [];
    if(H.test(c, 'spl:panic') && !c.sf.sink1) opts.push(['Throw P.A.N.I.C. for a bubble of air', [flag('sink1'), {t:'cast', k:'panic', q:'Throw P.A.N.I.C.', y:[to(124)], n:[fn('sink')]}]]);
    if(!c.sf.sink2) opts.push(['Learn to swim, terribly quickly: roll as for your LIFE POINTS all over again', [flag('sink2'), {t:'roll', q:'Two dice times four: better than your old score and you can swim', n:2, luck:false, tbl:[[2, 12, [fn('swimTry')]]]}]]);
    if(!c.sf.sink3) opts.push(['Trust to luck: 11 or 12', [flag('sink3'), {t:'roll', q:'11 or 12 and you have made it', n:2, tbl:[[2, 10, [fn('sink')]], [11, 12, [to(124)]]]}]]);
    if(!opts.length){ delete c.sf.sink1; delete c.sf.sink2; delete c.sf.sink3; return [die('The boat sinks and you drown.')]; }
    return [{t:'choose', q:'The boat has sunk and you are drowning!', o:opts}]; },
  swimTry(c, st, H){ const v = c.g.lastRoll * 4; if(v > H.num(c.lpS)){ H.say(c, `${v} beats your old ${c.lpS}: it is your new maximum, and you can swim.`); c.lp = H.num(c.lp) + (v - H.num(c.lpS)); c.lpS = v; c.sf.swim = true; delete c.sf.sink1; delete c.sf.sink2; delete c.sf.sink3; return [to(124)]; }
    H.say(c, `${v} is no better than your ${c.lpS}.`); return [fn('sink')]; },
  boulder151(c, st, H){ return [{t:'roll', q:'One try to move the boulder by brute force: 10, 11 or 12', n:2, tbl:[[2, 9, [fn('boulder151b')]], [10, 12, [to(153)]]]}]; },
  boulder151b(c, st, H){ const o = [];
    if(H.num(c.fb) > 0) o.push(['Hurl a Fireball at it', [{t:'count', k:'fb', n:-1}, note('The Fireball clears the way.'), to(153)]]);
    if(H.has(c, 'ebony wand')) o.push(['Use the wand (it costs 25 LIFE POINTS)', [lp(-25, 'the wand'), to(153)]]);
    if(!o.length) return [die('The boulder will not move, and there is no way back.')];
    return [{t:'choose', q:'The boulder blocks the only way on.', o}]; },
  shapes(c, st, H){ c.sf.shapes = st.n; return [fn('shapeNext')]; },
  shapeNext(c, st, H){ const n = H.num(c.sf.shapes); if(n <= 0){ H.addExp(c, 1, 'the Shapes'); return [to(162)]; }
    const need = H.test(c, 'has:Excalibur Junior') ? 4 : 6;
    return [{t:'roll', q:`Shape ${7 - n} of 6: strike at it (any hit kills it; a miss and it blends into you for 15)`, n:2, tbl:[[2, need - 1, [lp(-15, 'a Shape blends into you'), fn('shapeGone')]], [need, 12, [note('The Shape vanishes.'), fn('shapeGone')]]]}]; },
  shapeGone(c, st, H){ c.sf.shapes = H.num(c.sf.shapes) - 1; return [fn('shapeNext')]; },
  webs(c, st, H){ const asPrinted = H.test(c, 'rul:r169=b');
    if(st.w) return [to(asPrinted ? 158 : 167)];
    if(H.num(c.fb) > 0) c.fb--; else c.ff = Math.max(0, H.num(c.ff) - 1);
    return [to(asPrinted ? 167 : 159)]; },
  loseWeapon(c, st, H){ const W = window.BOOKS.gq2.weapons, w = c.inv.find(x => W[x] != null); if(w){ c.inv.splice(c.inv.indexOf(w), 1); H.say(c, `Your ${w} is held fast in the webs.`); } else H.say(c, 'Whatever you used is held fast in the webs.'); },
  dead14(c, st, H){ return [{t:'choose', q:'Merlin: \u2018Gone and gotten yourself killed. You\u2019ll just have to start again.\u2019 The foes you killed stay dead.', o:[['Roll new LIFE POINTS and money, buy equipment, and start again from the X', [fn('restart')]]]}]; },
  restart(c, st, H){ const bk = window.BOOKS.gq2, keepAll = H.test(c, 'rul:rDeath=b'); H.rollLP(c);
    const castle = c.gqCarried === 'gq2' ? (c.gqCarry ? (bk.carryItems || []).filter(([f]) => c.gqCarry.inv.includes(f)).map(x => x[1]) : []) : [];
    const keepInv = keepAll ? c.inv.filter(x => !bk.treasure.includes(x)) : ['Excalibur Junior'].concat(c.sf.carried ? ['Dragonskin jacket'] : [], castle, c.inv.filter(x => x === 'the Minotaur\u2019s casket'));
    const sf0 = {rul:c.sf.rul, carried:c.sf.carried};
    if(keepAll) Object.assign(sf0, {pip:c.sf.pip});
    c.inv = keepInv; c.gold = 0; c.sp = 0; if(!keepAll){ c.pot = 0; c.lolly = 0; c.spl = {}; for(const z of bk.spells) c.spl[z.k] = z.max || 3; }
    c.sf = sf0; H.say(c, `New LIFE POINTS: ${c.lpS} (best of ${c.lpTries.join(', ')}).`);
    const out = [];
    if(c.pp.minoCasket && c.inv.includes('the Minotaur\u2019s casket')){ c.inv.splice(c.inv.indexOf('the Minotaur\u2019s casket'), 1); delete c.pp.minoCasket;
      if(H.test(c, 'rul:r133=a')){ out.push(item('large key'), note('You tell Merlin about the Minotaur\u2019s head, and the casket opens: inside is a large key.')); } else out.push(note('You tell Merlin about the Minotaur\u2019s head, and the casket opens; Section 135 describes a chest, not the casket, so you find nothing you can use.')); }
    return [...out, roll('Merlin\u2019s magic dice: every point is a Gold Piece', 2, [], {k:'gp', luck:false}), fn('gp'), {t:'shop', q:'Buy your equipment from Merlin\u2019s lists', done:'Back to the map'}, to('route')]; },
  dreamGo(c, st, H){ const v = c.g.lastRoll; return [to('d' + v)]; },
  dreamBack(c, st, H){ if(!c.sf.sleptAt) return [to('route')]; const back = c.sf.sleptAt, q = c.sf.dreamQ; delete c.sf.sleptAt; delete c.sf.dreamQ; H.say(c, 'You wake.'); c.g.sec = back; c.g.q = q || []; return []; },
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
};
const book = {id:'gq:2', sys:'gq', title:'The Den of Dragons', series:'GrailQuest', start:'start', restart:'route', death:'14', S, fn:FN, silver:true, teleAny:true,
  startLine:'Merlin calls you once more, Pip: a Brass Dragon is loose in Avalon.',
  kit0:{inv:[], ff:0, fb:0, pot:0, salve:0}, kit:{inv:[], ff:0, fb:0, pot:0, salve:0},
  carryFrom:'gq1',
  carryItems:[['Luckstone', 'Luckstone'], ['double-headed copper coin', 'double-headed copper coin'], ['silver ring with hieroglyphs', 'Tinglering'], ['globule wand', 'globule wand'], ['magic duck', 'magic duck'],
    ['Healing Spell scroll', 'Healing Spell scroll'], ['Teleportation Spell scroll', 'Teleportation Spell scroll'], ['Death Spell scroll', 'Death Spell scroll'], ['Hypnotism Spell scroll', 'Hypnotism Spell scroll'], ['Antidote Spell scroll', 'Antidote Spell scroll']],
  treasure:['part of a map of Dragon Cavern', 'Ethelbert\u2019s scroll of the route', 'Ethelbert\u2019s scroll about the Cavern', 'horseshoe', 'snuffbox of healing snuff', 'magic lollipop', 'bowl of Residenter stew', 'large key', 'Snake Venom Antidote', 'ebony wand', 'the Orb of the Dragonmaster', 'Dagger'],
  weapons:{'Battleaxe':4, 'Dagger':2, 'Flail':2, 'War Hammer':3, 'Lance':5, 'Mace':4, 'Sword':3},
  armour:{'Chainmail':3, 'Leather armor':2, 'Plate armor':4},
  spells:[
    {k:'panic', n:'P.A.N.I.C.', cost:3, fight:true, d:'takes 4 more off every blow against you'},
    {k:'pow', n:'P.O.W.', cost:3, fight:true, d:'your next blow does 10 more'},
    {k:'pill', n:'P.I.L.L.', cost:3, fight:true, d:'your foe misses three turns, laughing'},
    {k:'pad', n:'P.A.D.', cost:3, fight:true, d:'a dart for 10 damage'},
    {k:'pir', n:'Pi R Squared', cost:3, fight:true, d:'two strikes each turn for the rest of the fight'},
    {k:'pip', n:'P.I.P.', cost:3, out:true, d:'immune to the next poison'},
    {k:'pin', n:'P.I.N.', cost:3, d:'neutralizes a spell on an object'},
    {k:'invis', n:'Invisibility', cost:15, max:1, fight:true, d:'only where the book allows it'},
    {k:'ffs', n:'the Firefinger spell', cost:3, fight:true, out:true, once:true, d:'ten Lightning Bolts of 10'},
    {k:'fbs', n:'the Fireball spell', cost:3, fight:true, out:true, once:true, d:'two Fireballs of 75'}],
  shop:[['Pip\u2019s Shopping List', [['Backpack', 1], ['Carpentry hammer', 1], ['Axe', 1], ['Rope', 2, {note:'15 m coil'}], ['Torches', 1, {note:'a dozen'}], ['Waterbag', 1], ['Tent', 10], ['Sacks', 0.5, {note:'six'}], ['Blanket', 1],
      ['Lamp', 2], ['Container of oil', 1], ['Climbing spikes', 0.5, {note:'a dozen'}], ['Fish-hooks', 1, {note:'a dozen'}], ['Harp', 5], ['Lute', 4], ['Horn', 3], ['Bandages', 0.5, {note:'15 m roll'}], ['Knife', 1],
      ['Tinderbox', 0.5], ['Stakes', 0.5, {note:'a dozen'}], ['Change of clothes', 10], ['Change of boots', 5], ['Parchment', 0.5, {note:'a sheet'}], ['Quill and powdered ink', 1], ['Food pack', 5, {note:'five days\u2019 rations'}],
      ['Cooking utensils', 10], ['Healing Potion', 3, {note:'a dozen doses', k:'pot', n:12}]]],
    ['Available Weapons and Armour', [['Battleaxe', 20, {note:'+4 damage'}], ['Dagger', 5, {note:'+2'}], ['Flail', 5, {note:'+2'}], ['War Hammer', 15, {note:'+3'}], ['Lance', 40, {note:'+5'}], ['Mace', 20, {note:'+4'}], ['Sword', 20, {note:'+3'}],
      ['Chainmail', 100, {note:'takes 3 off'}], ['Leather armor', 50, {note:'takes 2 off'}], ['Plate armor', 120, {note:'takes 4 off'}]]]],
  next:'gq3',
  test(c, t){ let m;
    if((m = t.match(/^spl:(\w+)$/))) return ((c.spl || {})[m[1]] || 0) > 0;
    if((m = t.match(/^food>=(\d+)$/))) return (c.inv || []).filter(x => x === 'Food pack').length >= +m[1]; },
  rulings:[
    {k:'rKO', q:'When you fall to 5 LIFE POINTS or less in a fight, what happens?', why:'The Rules of Combat say an enemy is knocked out at 5; most Sections only say what happens if you are killed.', a:'You are knocked out: the fight is lost', b:'You fight on until you reach 0'},
    {k:'rFR', q:'How do you test for a Friendly Reaction?', why:'One die once for your enemy and one die three times for yourself, and he is Friendly if you score less: three tries, or the three added together?', a:'Three tries: any one lower than his', b:'The three added together must be lower'},
    {k:'rFRexp', q:'Does a Friendly Reaction earn the EXPERIENCE POINT of a fight won?', why:'The card says to proceed as if you had won the fight.', a:'No: no fight was fought', b:'Yes: as if you had won'},
    {k:'rDeath', q:'When you die and start again from the X, what do you keep?', why:'Merlin has you roll money and buy equipment again; the Rules say killed enemies stay dead and treasure collected is lost unless you are told otherwise.', a:'Only Excalibur Junior, the jacket and what you brought from the Castle: new money, new equipment, fresh spells', b:'All your equipment except the treasure, your spells as they stand, and new money too'},
    {k:'r169', q:'At the webs in the chest (169), where do your other weapons and magic fire take you?', why:'The book sends other weapons to 158 (webs cleared) and fire to 167 (you lose your weapon). Ethelbert\u2019s scroll says only a magic blade or magic fire can cut them, and 159 (cleared) is otherwise never used.', a:'Other weapons to 167, fire to 159', b:'As printed: other weapons 158, fire 167'},
    {k:'r133', q:'What is in the Minotaur\u2019s casket once you have seen Merlin (133)?', why:'133 sends you to 135, which describes Chests 1 and 3, not the casket; every other Section that opens the casket finds a large key.', a:'The large key', b:'Nothing you can use'},
    {k:'rDis', q:'Does the cottage at 61 cure the Wolfrat\u2019s disease (104)?', why:'104 says you must obtain healing; 61 restores you to full strength. The stew and Healing Potions plainly heal illness.', a:'Yes: it heals you', b:'No: only the stew, a Healing Potion or a Healing Spell'}],
  begin(c){ c.sf = c.sf || {}; },
  pdfPage(sec, np){ const n = PG[String(sec)] || 14; return Math.min(np || 999, n); }
};
window.BOOKS.gq2 = book;
})();
