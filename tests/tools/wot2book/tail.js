S.start = {s:[note('Read the opening of the book (Background, Combat, the Skills and the Special Rules for Book 2) in your copy, then begin at section 1.'), to(1)]};
const nk = s => String(s || '').toLowerCase();
const POISONS = ['Spiderfish', 'Blood of Nil'];
const fnx = {
  /* the undead Warlord's chill: two off your next two attack rolls */
  cold(c, st, H){ H.F(c).cold = 2; H.say(c, 'A numbing cold slows you: 2 off your next two attack rolls.'); },
  /* a new round: you may block again */
  unblock(c){ if(c.g) c.g.blockUsed = 0; },
  /* the two wardogs (268, 284): from the second round the second dog has your arm in its grip */
  dogs(c, st, H){ const F = H.F(c); if(st.first) F.dogR = 0;
    return [{t:'atk', kind:'kick', id:st.foes[0].id, n:'the wardogs', def:6, end:st.foes[0].end, foes:st.foes, win:[{t:'goto', to:String(st.win)}], then:[{t:'fn', f:'dogsB', foes:st.foes, win:st.win}]}]; },
  dogsB(c, st, H){ const F = H.F(c), [d1, d2] = st.foes, a1 = H.foe(c, d1.id), a2 = H.foe(c, d2.id), up = x => x && x.end > 0, out = [];
    const grip = up(a2) && num(F.dogR) >= 1;
    if(up(a1)) out.push({t:'fa', n:a1.n, id:d1.id, def:grip ? 6 : 8, dmg:'1D+1', note:grip ? 'The other dog has your arm in its grip.' : ''});
    if(up(a2)) out.push(grip ? {t:'ep', n:-2, why:'the second wardog drags at your arm'} : {t:'fa', n:a2.n, id:d2.id, def:7, dmg:'1D+1', note:'It leaps to grab your arm.'});
    F.dogR = num(F.dogR) + 1; out.push({t:'fn', f:'dogs', foes:st.foes, win:st.win}); return out; },
  /* 299: is the first goblin out of the fight whatever happens? */
  gobOut(c, st, H){ if(((H.F(c).rul || {}).rGob || 'a') === 'b'){ const x = H.foe(c, 'gr1'); if(x && x.end > 0){ x.end = 0; H.say(c, 'The first goblin is out of the fight.'); } } },
  /* 393: your poisons stay in the monastery while you visit Mandrake */
  leavePoison(c, st, H){ const F = H.F(c), I = H.inv(c); F.poisons = I.filter(x => POISONS.some(p => nk(p) === nk(x))); c.inv = I.filter(x => !F.poisons.includes(x)); if(F.poisons.length) H.say(c, `You leave in the monastery: ${F.poisons.join(', ')}.`); },
  retPoison(c, st, H){ const F = H.F(c); if(F.poisons && F.poisons.length){ c.inv = H.inv(c).concat(F.poisons); H.say(c, `You take back: ${F.poisons.join(', ')}.`); } delete F.poisons; },
  /* the Elder God's Endurance: 22 at 321, 26 at 333 */
  initFoe(c, st, H){ if(st.k !== 'elder' || H.foe(c, 'elder')) return; if(((H.F(c).rul || {}).rElder || 'a') === 'b') H.foes(c).elder = {n:'The Elder God', end:22, end0:22}; }
};
const num = v => Number(v) || 0;
const PG = '13 13 13 14 14 14 14 15 15 15 15 16 16 16 17 17 17 17 17 17 18 19 19 20 20 20 21 21 21 22 23 23 23 23 23 24 24 25 26 26 26 26 27 28 28 28 29 29 29 29 30 30 30 31 31 31 31 31 31 32 32 32 33 33 33 34 35 35 35 35 35 36 36 36 36 37 37 37 37 37 38 38 38 38 39 39 39 39 40 40 40 41 42 42 42 42 42 43 44 44 44 44 44 44 45 45 46 46 46 46 46 47 47 48 48 48 48 48 49 49 49 50 50 50 50 51 51 51 51 52 52 53 53 53 53 54 54 55 55 55 55 56 56 56 56 57 57 57 58 58 58 58 59 59 59 59 60 60 60 60 60 61 61 61 61 61 61 62 62 62 62 63 63 63 64 64 64 64 65 65 65 65 65 65 66 66 66 66 67 67 67 68 68 68 68 69 69 69 69 69 69 69 70 70 70 70 70 71 71 71 71 72 72 72 72 73 73 73 73 73 73 74 74 74 74 74 74 75 75 75 75 75 75 76 76 76 76 77 77 77 77 77 77 78 78 78 78 79 79 79 79 79 79 80 80 80 80 80 81 81 81 81 82 82 83 83 83 83 83 84 84 85 85 85 85 86 86 86 87 87 87 87 87 88 88 88 89 89 90 90 90 90 91 91 91 91 92 92 92 92 92 93 93 93 94 94 94 95 95 95 95 96 96 97 97 97 97 97 97 98 99 99 99 99 99 100 100 100 100 100 101 101 101 101 102 102 102 102 103 103 104 104 104 104 104 104 105 105 105 106 107 107 107 107 108 108 108 109 109 109 109 110 110 111 111 111 111 112 112 112 112 113 113 113 113 113 114 114 115 115 115 115 115 116 116 116 116 116 117 117 117 117 117 118 118 118 118 119 119 119 120 120 121 121 121 122 122 122 123 123 123 124 124 125 125 125 126 126 126 126'.split(' ').map(Number);
const TOOLS2 = ['Ninja Costume', 'Iron Sleeves', 'Breathing Tube', 'Garotte', 'Flint and Tinder', 'Spiderfish'];
const book = {id:'wot:2', sys:'wot', title:'Assassin', series:'The Way of the Tiger', start:'start', S, fn:fnx,
  startLine:'On the roof of Quench-heart Keep, with the Scrolls of Kettsuin, as soldiers run up the stair.',
  prev:'wot1', next:'wot3',
  hero:{shur:3, tools:TOOLS2, inv:['Scrolls of Kettsuin'], note:'You begin with three Shuriken (you have lost two), the Ninja tools less the Flash Powder and the Blood of Nil, which you have used, and the Scrolls of Kettsuin.'},
  carryIn(c, H){ c.end = num(c.endI) || 20; c.ifc = Math.max(5, num(c.ifcI)); c.inv = (c.inv || []).filter(x => nk(x) !== 'blood of nil'); if(!(c.inv || []).some(x => nk(x) === 'scrolls of kettsuin')) c.inv.push('Scrolls of Kettsuin');
    return 'Kwon has restored your Endurance and Inner Force. You keep your Shuriken, skills, items and Modifiers; the Blood of Nil was spent on Honoric.'; },
  rulings:[
    {k:'rIF', q:'Inner Force doubles "the score you roll" for damage. On a kick (1 Die + 2), is the +2 doubled too?', why:'The rules say to double the score you roll when you work out the damage; the kick\'s +2 is added to the dice, not rolled.', a:'No: double the dice, then add the +2', b:'Yes: double the whole damage'},
    {k:'rShur', q:'When is a Shuriken crossed off your Character Sheet?', why:'The rules say to cross one off each time you lose one, when you cannot retrieve it; most sections do not say whether you pick your throwing star up again.', a:'Only when the book says it is lost', b:'Every time you throw one'},
    {k:'rElder', q:'The Elder God has Endurance 22 at section 321 but 26 at section 333. Which?', why:'The two sections print different Endurance scores for the same beast.', a:'As printed where you first strike it', b:'22 throughout'},
    {k:'rHalf', q:'You must halve the damage you do to the undead Warlord (30). Does that include the first blow that showed you it?', why:'Section 30 is read after your first blow lands; it says to halve your damage but not whether that blow is halved too.', a:'No: from the next blow on', b:'Yes: the first blow too'},
    {k:'rGob', q:'At 299, is the first goblin out of the fight even if your throw or chop fails?', why:'The section ends "you may also note that the first goblin is out of the fight" after "whether you succeed or fail".', a:'Only if your chop knocks him senseless', b:'Yes, whatever happens'}],
  test(c, t){ if(t === 'tortDead'){ const M = ((c.maps || {}).wot1 || {n:{}}).n; return !!((c.sf || {}).killedTorturer || M['224']); } },
  dmgMul(c, st, A){ if(!st.wl) return 1; const F = c.sf || {}; let m = 1;
    if(F.wlThrown){ m *= 2; delete F.wlThrown; }
    if(F.wlHalf || ((F.rul || {}).rHalf === 'b')) m *= 0.5;
    return m; },
  afterAtk(c, st){ const F = c.sf || {}; if(num(F.cold) > 0) F.cold = num(F.cold) - 1; },
  atkAdj(c, st){ const out = [], F = c.sf || {}; if(st.kind === 'punch' && (c.inv || []).some(x => nk(x) === 'gauntlet of striking')) out.push(['Gauntlet of Striking', 1]); if(num(F.cold) > 0) out.push(['The Warlord\'s chill', -2]); return out; },
  use:{'Healing Herbs':{label:'Use Togawa\'s healing herbs (up to 8 Endurance)', ep:8}, 'Potion of Healing':{label:'Drink the Potion of Healing (up to 10 Endurance)', ep:10}},
  statusLines(c){ const F = c.sf || {}, L = [];
    if(F.kwonsFlail) L.push(['Kwon\'s Flail', 'a kick Togawa taught you']);
    if(F.plague) L.push(['The plague', 'caught in the caves of the goblins']);
    if(num(F.cold) > 0) L.push(['The Warlord\'s chill', `2 off your next ${F.cold} attack roll${F.cold > 1 ? 's' : ''}`]);
    if(F.wlHalf) L.push(['The undead Warlord', 'halve the damage you do to it']);
    if(F.kwonUsed) L.push(['Kwon the Redeemer', 'has saved you; not again until the Island of Tranquil Dreams']);
    return L; },
  pdfPage(sec, np){ const n = /^\d+$/.test(String(sec)) ? PG[Number(sec) - 1] : 12; return Math.min(np || 999, n || 12); }
};
window.BOOKS.wot2 = book;
})();
