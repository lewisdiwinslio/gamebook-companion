
S.start = {s:[iff('f:exp3', [unflag('exp3'), roll('Experience in the Way of the Tiger: one die (Special Rules for Book 3).', 1, [1, 1, [note('No change to your Modifiers.')]], [2, 3, [stat('pm', 1, 'experience')]], [4, 5, [stat('tm', 1, 'experience'), stat('km', 1, 'experience')]], [6, 6, [stat('tm', 2, 'experience')]])]),
  note('Read the opening of the book (Background, Combat, the Skills and the Special Rules for Book 3) in your copy, then begin at section 1.'), to(1)]};
const nk = s => String(s || '').toLowerCase();
const num = v => Number(v) || 0;
const g = n => ({t:'goto', to:String(n)});
const DEV = [['Hazarbol', 6], ['Mazarbol', 6], ['Scourge', 8], ['Astaroth', 10]];
const HV = [1, 2, 3, 4].map(i => ({id:'hv' + i, n:'Halvorc ' + i, end:9, def:5}));
const fnx = {
  inc(c, st, H){ const F = H.F(c); F[st.k] = num(F[st.k]) + 1; },
  /* 121, 101, 112: the rune-carved dagger against the four devils, by Fate */
  devilStart(c, st, H){ H.F(c).devil = 0; },
  devilFate(c, st, H){ const F = H.F(c), i = num(F.devil), ast = i === 3 && ((F.rul || {}).rAst || 'a') === 'a' || (i === 3 && st.from101);
    return [{t:'fate', q:`Stab ${DEV[i][0]} with the rune-carved dagger.`, add:ast ? -1 : 0, addWhy:'Fate cannot fully control Astaroth\'s destiny', y:[g(101)], n:[g(112)]}]; },
  devilWin(c, st, H){ const F = H.F(c); H.say(c, `${DEV[num(F.devil)][0]} is banished back to hell.`); F.devil = num(F.devil) + 1;
    if(F.devil >= 4) return [g(189)];
    return fnx.devilFate(c, {from101:true}, H); },
  devilLose(c, st, H){ const F = H.F(c), d = DEV[num(F.devil)];
    return [{t:'stat', k:'end', n:-d[1], why:`${d[0]} strikes you`}].concat(fnx.devilFate(c, {}, H)); },
  /* 187: four halvorcs jab with their spears; you cannot block */
  halv(c, st, H){ return [{t:'atk', kind:'kick', id:'hv1', n:'the halvorcs', def:5, end:9, foes:HV, label:'Kick a halvorc', win:[g(95)], then:[{t:'fn', f:'halvHit'}]}]; },
  halvHit(c, st, H){ const r = ((H.F(c).rul || {}).rHalv || 'a'), hit = [{t:'fa', n:'A halvorc\'s spear', def:0, dmg:'1D', sure:true, noBlock:true}], back = {t:'fn', f:'halv'};
    if(r === 'b') return [{t:'fate', q:'The halvorcs jab at you: make a Fate Roll.', y:[back], n:hit.concat([back])}];
    return [{t:'roll', q:'The halvorcs jab at you: one die, 1 or 2 and you are hit.', n:1, tbl:[[1, 2, hit.concat([back])], [3, 6, [back]]]}]; },
  /* 408: your double has your Modifiers, Endurance and Inner Force, and answers each attack with the same move */
  dblStart(c, st, H){ const x = H.foes(c); x.dbl = {n:'Your double', end:num(c.end), end0:num(c.end)}; H.say(c, `Your double has your ${num(c.end)} Endurance.`); },
  dbl(c, st, H){ const k = st.k, L = {punch:'A punch', kick:'A kick', throw:'A throw'}[k];
    return [{t:'atk', kind:k, id:'dbl', n:'Your double', def:7, end:num(c.end), noDmg:true, noIF:true, label:L + ' at your double', hit:[{t:'fn', f:'dblHit', k}], miss:[{t:'fn', f:'dblBack', k}]}]; },
  dblHit(c, st, H){ const k = st.k;
    if(k === 'throw') return [{t:'bonus', n:1, why:'your double is thrown'}, {t:'fn', f:'dblBack', k}];
    return [{t:'roll', q:'Your double tries to block: two dice under 7 and it takes nothing.', n:2, tbl:[[2, 6, [{t:'note', x:'Your double blocks the blow.'}, {t:'fn', f:'dblBack', k}]], [7, 12, [{t:'roll', q:`Your ${k} lands: roll the damage${k === 'kick' ? ' (1 Die + 2)' : ' (1 Die)'}.`, n:1, add:k === 'kick' ? 2 : 0, addWhy:'a kick', hurt:{id:'dbl', n:'Your double', end:num(c.end)}, tbl:[[1, 99, [{t:'fn', f:'dblChk', k}]]]}]]]}]; },
  dblChk(c, st, H){ const x = H.foes(c).dbl; if(x && x.end <= 0) return [g(390)]; return [{t:'fn', f:'dblBack', k:st.k}]; },
  dblBack(c, st, H){ const k = st.k, m = num(c[{punch:'pm', kick:'km', throw:'tm'}[k]]);
    if(k === 'throw') return [{t:'roll', q:'Your double tries to throw you: two dice and your Throw Modifier, more than 7 and you are thrown.', n:2, add:m, addWhy:'its Throw Modifier', tbl:[[-99, 7, [g('408.5')]], [8, 99, [{t:'note', x:'You are thrown: its follow-up punch is 1 better.'}, {t:'fa', n:'Your double', def:7, atkAdd:num(c.pm) + 1, dmg:'1D+2'}, g('408.5')]]]}];
    return [{t:'fa', n:'Your double', def:7, atkAdd:m, dmg:k === 'kick' ? '1D+2' : '1D', note:'It answers with the same move.'}, g('408.5')]; }
};

const PG = '13 14 14 14 14 15 16 16 16 17 17 17 17 18 18 19 19 19 20 20 21 21 21 21 21 22 22 22 23 23 24 24 24 24 25 25 25 25 25 25 26 26 26 27 27 28 28 28 28 28 28 29 29 29 30 30 31 31 31 32 32 32 33 33 33 33 33 34 34 34 35 36 36 36 36 37 37 37 37 37 38 38 38 38 38 39 39 39 39 39 40 41 41 41 41 41 42 42 42 42 44 44 44 44 44 45 45 45 45 46 46 46 47 47 47 48 48 49 49 49 49 49 50 50 50 50 51 51 51 51 51 51 52 52 52 52 52 53 53 54 54 54 54 54 54 55 55 55 55 55 55 56 56 56 57 57 57 57 58 58 58 59 59 59 59 60 60 60 60 61 61 61 62 62 62 62 62 63 63 64 64 65 65 65 66 66 66 66 66 67 67 67 67 68 68 68 68 68 69 69 69 69 70 70 70 70 70 71 72 72 72 72 72 73 73 73 73 73 74 74 74 74 74 75 75 75 75 76 76 76 76 76 77 77 77 77 78 78 78 78 79 79 80 80 80 80 81 81 81 81 82 83 83 83 83 83 84 84 84 84 85 85 85 85 86 86 86 86 87 88 88 89 89 89 89 89 90 90 90 90 91 91 91 92 92 93 93 93 93 94 94 95 95 95 95 96 97 97 97 98 98 98 99 99 99 99 99 100 100 100 100 101 101 101 101 102 102 102 102 103 103 104 104 104 104 104 105 105 105 105 106 107 107 107 107 107 107 108 108 108 109 109 109 109 110 110 110 110 110 111 111 111 111 112 112 112 113 113 114 114 114 115 115 115 116 116 116 116 117 117 118 118 118 118 119 119 119 119 119 119 120 121 121 121 121 122 122 122 122 123 123 123 123 123 124 125 125 125 125 125 126 126 126 127 127 128 128 128 129 129 129 129 130 130 130 131 131 131 131 132'.split(' ').map(Number);
const TOOLS3 = ['Ninja Costume', 'Iron Sleeves', 'Breathing Tube', 'Garotte', 'Flash Powder', 'Flint and Tinder', 'Spiderfish'];
const ASTIDS = /^(ast|as30|as198|sc30|sc198|sc251)$/;
const book = {id:'wot:3', sys:'wot', title:'Usurper', series:'The Way of the Tiger', start:'start', S, fn:fnx,
  startLine:'On the Island of Tranquil Dreams, as the Grandmaster of the Dawn tells you who you are.',
  prev:'wot2', next:'wot4',
  hero:{shur:5, tools:TOOLS3, inv:[], note:'You begin with five Shuriken and the Ninja tools; the Blood of Nil was used in Assassin!'},
  carryIn(c, H){ c.end = num(c.endI) || 20; c.ifc = Math.max(5, num(c.ifcI)); const r = ((c.sf || {}).rul || {}).rShur3 || 'a';
    c.shur = r === 'b' ? num(c.shur) + 5 : Math.max(5, num(c.shur)); c.inv = (c.inv || []).filter(x => nk(x) !== 'blood of nil'); (c.sf = c.sf || {}).exp3 = 1;
    return `Your Endurance and Inner Force are restored after your rest at the Temple of the Rock, and you have ${c.shur} Shuriken. Before you begin, roll one die for the experience of your earlier adventures.`; },
  rulings:[
    {k:'rIF', q:'Inner Force doubles "the score you roll" for damage. On a kick (1 Die + 2), is the +2 doubled too?', why:'The rules say to double the score you roll when you work out the damage; the kick\'s +2 is added to the dice, not rolled.', a:'No: double the dice, then add the +2', b:'Yes: double the whole damage'},
    {k:'rShur', q:'When is a Shuriken crossed off your Character Sheet?', why:'The rules say to cross one off each time you lose one, when you cannot retrieve it; most sections do not say whether you pick your throwing star up again.', a:'Only when the book says it is lost', b:'Every time you throw one'},
    {k:'rShur3', q:'A ninja carried on from Assassin! "will have regained five Shuriken". How many is that?', why:'The Special Rules can be read as five in all, or five more than you had.', a:'Five in all (or more, if you had more)', b:'Five more than you had'},
    {k:'rArrow', q:'At 63 the book prints: block the arrow and turn to 103 (you are hit), fail and turn to 113 (you snatch it from the air). Which way round?', why:'The two numbers lead to the opposite of what the roll says.', a:'Swap them: a good block snatches the arrow (113)', b:'As printed'},
    {k:'rAst', q:'Fate cannot fully control Astaroth\'s destiny: 1 off the Fate Roll against him. Only when you banish a devil (101), or every roll against him (112 too)?', why:'Section 101 gives the −1; 112 sends you to "make another Fate Roll" without saying.', a:'Every roll against Astaroth', b:'Only at 101'},
    {k:'rHalv', q:'At 187: "Every time you attack, you must make a Fate Roll. If you score 1 or 2 on one die, you have been hit." Which roll?', why:'A Fate Roll is two dice; the section then speaks of one die.', a:'One die each attack: 1 or 2 and you are hit', b:'A Fate Roll each attack: if Fate turns her back you are hit'}],
  test(c, t){ if(t === 'jikkyuDead'){ const M = ((c.maps || {}).wot2 || {n:{}}).n; return !!M['376']; } },
  dmgMul(c, st, A){ return /^as/.test(String(st.id || '')) ? 0.5 : 1; },
  faLess(c, st){ const out = []; if(!ASTIDS.test(String(st.id || ''))) return out; const I = (c.inv || []).map(nk);
    if(I.includes('locket')) out.push(['The locket with the hair of a saint', 3]); if(I.includes('ruby circlet')) out.push(['The ruby circlet', 4]); return out; },
  fateForce(c){ const F = c.sf || {}; if(num(F.fateCurse) > 0){ F.fateCurse = num(F.fateCurse) - 1; return false; } return null; },
  fateNote(c){ const F = c.sf || {}; return num(F.fateCurse) > 0 ? `Fate has cursed you: this roll fails (${F.fateCurse} cursed roll${F.fateCurse > 1 ? 's' : ''} left).` : ''; },
  atkAdj(c, st){ const out = [], F = c.sf || {}; if(F.honFear && st.id === 'hon') out.push(['The fear of Sorcerak', -1]); if(F.eyeHurt && st.kind === 'shuriken') out.push(['Your torn eye', -1]); return out; },
  use:{'Potion of Healing':{label:'Drink the Potion of Healing (up to 10 Endurance)', ep:10}, 'Healing Potion':{label:'Drink the green Healing Potion (up to 8 Endurance)', ep:8}},
  statusLines(c){ const F = c.sf || {}, L = [];
    if(num(F.fateCurse) > 0) L.push(['Cursed by Fate', `your next ${F.fateCurse} Fate Roll${F.fateCurse > 1 ? 's' : ''} will fail`]);
    if(F.lycanthropy) L.push(['Lycanthropy', 'bitten by a werewolf']);
    if(num(F.knell) > 0) L.push(['The Death-Knell', `heard ${F.knell} time${F.knell > 1 ? 's' : ''}`]);
    if(F.samurai) L.push(['Onikaba\'s hundred Samurai', F.samuraiManmarch ? 'marching across the Manmarch' : 'marching through the Valley of the Lich-Kings']);
    const sup = [['temple', 'the Temple to Kwon'], ['dama', 'the swordswomen of Dama'], ['time', 'the priests of Time'], ['merchants', 'the merchants'], ['rabble', 'the rabble']].filter(x => F[x[0]]).map(x => x[1]);
    if(sup.length) L.push(['Support in Irsmuncast', sup.join(', ')]);
    if(F.honFear) L.push(['The fear of Sorcerak', '1 off your attacks on Honoric']);
    if(F.eyeHurt) L.push(['Your torn eye', '1 off your Shuriken Rolls']);
    if(F.noSleeves) L.push(['No iron rods in your sleeves', 'you cannot block weapons']);
    return L; },
  pdfPage(sec, np){ const n = /^\d+$/.test(String(sec)) ? PG[Number(sec) - 1] : 13; return Math.min(np || 999, n || 13); }
};
window.BOOKS.wot3 = book;
})();
