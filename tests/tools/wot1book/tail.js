S.start = {s:[note('Read the opening of the book (Background, Combat and the Skills) in your copy, then begin at section 1.'), to(1)]};
const TOOLS = ['Ninja Costume', 'Iron Sleeves', 'Breathing Tube', 'Garotte', 'Flash Powder', 'Flint and Tinder', 'Spiderfish', 'Blood of Nil'];
const nk = s => String(s || '').toLowerCase();
const fnx = {
  /* the buccaneers take your Ninja tools (45, 371); you take them back from the locker (126) */
  takeTools(c, st, H){ const F = H.F(c), I = H.inv(c); F.stash = I.filter(x => TOOLS.some(t => nk(t) === nk(x))); c.inv = I.filter(x => !F.stash.includes(x)); H.say(c, `Your Ninja tools are taken: ${F.stash.join(', ') || 'none'}.`); },
  retTools(c, st, H){ const F = H.F(c); if(F.stash && F.stash.length){ c.inv = H.inv(c).concat(F.stash); H.say(c, `You take back your Ninja tools: ${F.stash.join(', ')}.`); } delete F.stash; },
  keepGold(c, st, H){ const b = Number(c.gold) || 0; if(b > st.n){ c.gold = st.n; H.say(c, `Your gold is stolen, all but the ${st.n} pieces you had hidden.`); } },
  restoreIF(c, st, H){ const b = Number(c.ifc) || 0, v = Math.min(Math.max(b, 5), b + st.n); if(v !== b){ c.ifc = v; H.say(c, `Inner Force ${b} → ${v}.`); } else H.say(c, 'Your Inner Force is already at its full 5.'); },
  setFate(c, st, H){ const b = Number(c.fate) || 0; c.fate = st.n; H.say(c, `Fate Modifier ${b} → ${st.n}.`); },
  /* Yaemon's fight: the book asks you to choose Inner Force before you pick the move */
  ifDecide(c, st, H){ delete H.F(c).ifNow; if((Number(c.ifc) || 0) < 1) return [note('You have no Inner Force left.')];
    return [{t:'choose', q:'Use Inner Force for this move? It is spent whether or not the move lands; if it lands, its damage is doubled.', o:[['Use Inner Force (1 point)', [stat('ifc', -1, 'Inner Force'), flag('ifNow')]], ['Not this time', []]]}]; },
  /* where the book prints two different Endurance scores for one foe */
  initFoe(c, st, H){ const R = {elder:[22, 'The Elder God', 'rElder'], monk1:[16, 'First Reverencer of Vile', 'rM1']}[st.k]; if(!R || H.foe(c, st.k)) return;
    if(((H.F(c).rul || {})[R[2]] || 'a') === 'b') H.foes(c)[st.k] = {n:R[1], end:R[0], end0:R[0]}; },
  kwonGift(c, st, H){ c.ifc = Math.max(Number(c.ifc) || 0, 5); H.say(c, `Kwon gives you Inner Force (${c.ifc}).`);
    return [{t:'pick', from:'skills', q:'Kwon grants you a skill of the Way of the Tiger that you have not yet mastered.', then:{'*':[flag('kwonRedeem'), note('Once, at a time of great danger, you may say "Kwon, redeem me".'), end('win', 'Yaemon is dead and you have succeeded in your mission. You are Avenger.')]}}]; }
};
/* moves in Yaemon's fight that do not land: Inner Force chosen for them is spent and gone */
for(const id of ['330', '410', '367', '301', '54', '150', '84', '245', '228', '278']) S[id].s.unshift(unflag('ifNow'));
/* once Yaemon has broken your arm (301), no more punches */
const PUNCHES = ['266', '155', '340', '330', '410'];
const noPunch = a => { for(const st of a || []){ if(!st || typeof st !== 'object') continue;
  if(st.t === 'choose') for(const o of st.o){ const g = (o[1] || []).find(x => x && x.t === 'goto'); if(g && PUNCHES.includes(String(g.to))) o[2] = o[2] ? [].concat(o[2], '!f:brokenArm') : '!f:brokenArm'; noPunch(o[1]); }
  for(const k of ['y', 'n', 'win', 'miss', 'hit', 'then']) if(Array.isArray(st[k])) noPunch(st[k]); if(st.tbl) for(const r of st.tbl) noPunch(r[2]); } };
for(const id in S) noPunch(S[id].s);
/* Runeweaver fights beside you against Olvar after 152 or 165; Olvar falls at 47 */
S['47'].s.unshift(unflag('runeweaver'));
const PG = '11 12 12 12 12 12 13 13 13 14 14 14 14 14 15 15 15 15 15 16 16 16 16 17 17 17 19 19 19 19 19 20 20 20 20 20 21 21 22 22 22 22 22 23 23 23 23 23 23 24 24 24 24 25 25 25 25 26 26 26 26 26 26 26 27 27 28 28 28 28 28 29 29 29 29 29 30 30 30 30 31 31 31 32 32 33 33 33 33 33 33 34 34 34 35 35 35 35 35 36 36 36 37 37 37 37 37 37 38 38 38 39 40 40 40 40 40 41 41 41 42 42 42 42 42 42 43 43 43 43 44 44 45 45 45 45 45 46 46 46 46 47 48 48 48 48 48 48 48 49 49 49 50 50 50 50 50 51 51 51 51 51 52 52 52 52 53 53 53 53 53 53 54 54 55 55 56 56 57 57 57 58 58 58 58 58 58 59 59 59 59 61 61 61 61 62 62 62 62 63 63 63 64 64 64 64 65 65 66 66 66 66 67 68 69 69 69 69 69 70 71 71 71 72 72 72 73 73 73 73 74 74 75 75 75 76 76 76 76 76 77 77 77 78 78 78 79 79 79 79 80 80 81 81 82 82 82 82 82 83 83 84 84 84 85 85 86 86 86 86 86 87 87 87 87 88 88 88 89 89 89 89 90 90 90 90 91 91 91 91 91 91 91 91 92 92 92 93 93 93 93 94 94 95 96 96 97 97 97 98 98 99 99 99 99 100 100 100 101 101 101 101 102 102 102 102 103 103 103 103 103 103 103 104 104 105 105 106 106 106 107 107 108 108 108 108 109 109 109 110 110 110 110 110 110 110 111 111 111 111 111 111 112 112 112 112 113 113 114 114 114 115 116 116 116 117 117 117 117 118 118 118 119 119 119 119 120 120 120 120 120 120 121 121 121 121 121 121 122 122 123 123 123 123 123 124 124 124 124 124 124 125 125 125 125 126 126 126 126 126'.split(' ').map(Number);
const book0 = {id:'wot:1', sys:'wot', title:'Avenger', series:'The Way of the Tiger', start:'start', S, fn:fnx,
  startLine:'You are a ninja of Kwon on the Island of Tranquil Dreams. Today you challenge for the title of Grandmaster of the Five Winds.',
  next:'wot2',
  rulings:[
    {k:'rIF', q:'Inner Force doubles "the score you roll" for damage. On a kick (1 Die + 2), is the +2 doubled too?', why:'The rules say to double the score you roll when you work out the damage; the kick\'s +2 is added to the dice, not rolled.', a:'No: double the dice, then add the +2', b:'Yes: double the whole damage'},
    {k:'rShur', q:'When is a Shuriken crossed off your Character Sheet?', why:'The rules say to cross one off each time you lose one, when you cannot retrieve it; most sections do not say whether you pick your throwing star up again.', a:'Only when the book says it is lost', b:'Every time you throw one'},
    {k:'rThrow', q:'When a foe throws you (the Mantis Whirlpool, 244), does the throw itself do damage?', why:'Your own throws do no damage, and the section gives no damage for his throw before his kick; but his Damage is listed for the whole fight.', a:'No: his throw only sets up his kick', b:'Yes: his throw does his listed Damage too'},
    {k:'rElder', q:'The Elder God has Endurance 22 at section 321 but 26 at section 333. Which?', why:'The two sections print different Endurance scores for the same beast.', a:'As printed where you first strike it', b:'22 throughout'},
    {k:'rE244', q:'Section 244 sends the Dragon\'s Tail throw against the second monk of Vile to 326, which is the arena of Mortavalon. Where does it go?', why:'The book prints 326; the Dragon\'s Tail throw against this monk is section 236, which section 264 also sends you to.', a:'To 236, the throw against the monk', b:'To 326, as printed'},
    {k:'rM1', q:'The First Reverencer of Vile has Endurance 15 at section 312 but 16 at 322 and 335. Which?', why:'The sections print different Endurance scores for the same monk.', a:'As printed where you first strike him', b:'16 throughout'}],
  test(c, t){ if(t === 'plainShur'){ const n = Number(c.shur) || 0, e = (c.inv || []).some(x => nk(x) === 'enchanted shuriken'); return n >= (e ? 2 : 1); } },
  atkAdj(c, st){ const out = []; if(st.kind === 'punch' && (c.inv || []).some(x => nk(x) === 'gauntlet of striking')) out.push(['Gauntlet of Striking', 1]); return out; },
  ally(c, st, id){ return (c.sf || {}).runeweaver && id === 'olvar' ? {n:'Runeweaver', def:8, dmg:'1D+1'} : null; },
  use:{'Healing Herbs':{label:'Use Togawa\'s healing herbs (up to 8 Endurance)', ep:8}, 'Potion of Healing':{label:'Drink the Potion of Healing (up to 10 Endurance)', ep:10}},
  statusLines(c){ const F = c.sf || {}, L = [];
    if(F.kwonsFlail) L.push(['Kwon\'s Flail', 'a kick Togawa taught you']);
    if(F.litany) L.push(['The Litany', 'of the Ninja Grandmaster (section 177)']);
    if(F.brokenArm) L.push(['Broken arm', 'no more punches, and no Acrobatics']);
    if(F.runeweaver) L.push(['Runeweaver', 'fights beside you against Olvar']);
    if(F.mantisFLS) L.push(['The Way of the Mantis', 'its monks do not know the Forked Lightning Strike']);
    return L; },
  pdfPage(sec, np){ const n = /^\d+$/.test(String(sec)) ? PG[Number(sec) - 1] : 9; return Math.min(np || 999, n || 9); }
};
window.BOOKS.wot1 = book0;
})();
