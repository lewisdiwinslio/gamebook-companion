S.start = {s:[{t:'fn', f:'init'},
  iff(['!skill:Shin-Ren', '!skill:Yubi-Jutsu'], [ch('Rules for Book 6: you may also have learned just one of the two superior skills taught by the Grandmaster of the Dawn.', ['Shin-Ren, Heart Training', [skill('Shin-Ren')]], ['Yubi-Jutsu, Nerve Striking', [skill('Yubi-Jutsu')]], ['Neither', []])]),
  note('Read the opening of the book (Background, Peace in the Manmarch and the Rules for Book 6) in your copy. The emerald Orb is in your eye, as Warbringer! left it.'), to(1)]};
const nk = s => String(s || '').toLowerCase();
const num = v => Number(v) || 0;
const rulOf = (c, k) => (((c.sf || {}).rul || {})[k]) || 'a';
const fnx = {
  init(c, st, H){ const F = H.F(c); if(F.orbEye === undefined) F.orbEye = true; },
  /* the daughters of Nullaq: tiny spiders inside your head (two, and the goddess takes your mind) */
  spider(c, st, H){ const F = H.F(c); F.spiders = num(F.spiders) + 1; H.say(c, `A daughter of Nullaq is inside your head (${F.spiders}).`); },
  unspider(c, st, H){ const F = H.F(c); F.spiders = Math.max(0, num(F.spiders) - 1); H.say(c, `One spider fewer inside your head (${F.spiders}).`); },
  /* Cassandra gouges out the emerald Orb: 1 off all your Modifiers until you regain it */
  orbLost(c, st, H){ const F = H.F(c); if(F.orbGone) return; F.orbGone = 1; delete F.orbEye; for(const k of ['pm', 'km', 'tm', 'fate']) c[k] = num(c[k]) - 1; H.say(c, 'You have lost the emerald Orb: your Punch, Kick, Throw and Fate Modifiers are 1 lower until you regain it.'); },
  /* 100: the Throwing Stars turn white hot: 2 Endurance for each, and they are all useless */
  meltShur(c, st, H){ const n = num(c.shur); c.shur = 0; if(n){ if(H.hurt(c, 2 * n, `${n} Shuriken melt through your clothing`)) return 'stop'; } else H.say(c, 'You carry no other Shuriken.'); H.say(c, 'You have no Shuriken.'); },
  setEnd(c, st, H){ c.end = num(st.n); H.say(c, `Endurance ${st.n}${st.why ? ' · ' + st.why : ''}.`); },
  /* a wound from Cassandra on the pinnacle: at 3 Endurance or less she spares you (191) */
  cass(c, st, H){ const e = num(c.end) - num(st.n); if(e <= 0){ c.end = 1; H.say(c, `${st.why}: you fall at her feet.`); return; } H.chg(c, 'end', -num(st.n), {why:st.why}); },
  tyuw(c, st, H){ const F = H.F(c); F.tyuw = num(F.tyuw) + 1; H.say(c, `You have wounded Tyutchev ${F.tyuw === 1 ? 'once' : 'twice'}.`); }
};
const PG = '13 13 14 14 14 14 14 14 14 15 15 15 15 15 16 16 16 16 17 17 17 17 18 18 18 18 18 18 19 19 19 19 19 19 20 21 21 21 21 21 21 21 22 22 22 23 23 23 23 23 24 24 25 25 25 25 25 25 26 26 26 26 27 27 28 28 28 28 28 28 29 29 30 30 30 30 30 30 31 31 31 31 31 32 32 32 33 33 33 33 34 34 34 34 34 35 36 36 36 36 37 37 37 37 37 38 38 38 38 39 39 39 39 39 40 40 41 41 41 41 41 41 41 42 42 42 42 42 43 43 43 43 43 43 44 44 44 45 45 45 45 45 46 46 47 47 47 48 48 48 48 49 49 49 49 50 50 50 50 51 51 51 51 51 52 52 52 52 53 53 53 53 54 54 55 55 55 55 55 56 56 56 56 56 56 57 57 57 58 58 58 58 58 58 59 59 60 60 60 60 60 61 61 62 62 62 62 62 62 63 63 63 63 63 64 64 64 64 65 65 65 66 66 66 67 67 67 67 68 68 68 68 68 68 69 69 69 70 70 70 71 71 71 71 71 72 72 73 73 73 73 73 74 74 74 74 75 75 75 75 75 75 76 76 77 77 77 77 78 78 78 78 79 79 79 79 79 79 80 80 80 80 80 81 81 81 82 82 82 82 83 83 83 83 83 83 84 84 85 85 85 85 85 86 86 86 86 87 87 87 87 87 87 87 87 88 88 88 88 88 88 89 89 89 89 90 90 90 90 90 91 91 91 91 92 92 92 92 93 93 93 94 94 94 94 94 94 95 95 95 96 96 96 96 96 96 96 97 97 97 97 97 98 98 98 98 98 99 99 99 99 99 100 100 100 100 100 100 101 101 101 101 101 102 102 102 102 102 103 104 104 104 104 104 105 105 106 106 106 106 106 106 106 107 107 107 107 108 108 108 108 108 108 109 109 109 110 110 110 110 110 111 111 111'.split(' ').map(Number);
const book = {id:'wot:6', sys:'wot', title:'Inferno', series:'The Way of the Tiger', start:'start', S, fn:fnx,
  startLine:'In the Throne Room of Irsmuncast, on the fifth day of Pantheos.',
  prev:'wot5', next:null,
  stay:['43','73','88','108'],
  carryFlags:['eye', 'orbEye', 'scarred', 'samurai', 'hadDama', 'nullaq', 'lycanthropy'],
  hero:{shur:5},
  carryIn(c, H){ c.end = num(c.endI) || 20; c.ifc = Math.max(5, num(c.ifcI)); const r = rulOf(c, 'rShur6');
    c.shur = r === 'b' ? num(c.shur) + 5 : Math.max(5, num(c.shur));
    return `Your Endurance and Inner Force are restored, and you have ${c.shur} Shuriken.`; },
  rulings:[
    {k:'rIF', q:'Inner Force doubles "the score you roll" for damage. On a kick (1 Die + 2), is the +2 doubled too?', why:'The rules say to double the score you roll when you work out the damage; the kick\'s +2 is added to the dice, not rolled.', a:'No: double the dice, then add the +2', b:'Yes: double the whole damage'},
    {k:'rShur', q:'When is a Shuriken crossed off your Character Sheet?', why:'The rules say to cross one off each time you lose one, when you cannot retrieve it; most sections do not say whether you pick your throwing star up again.', a:'Only when the book says it is lost', b:'Every time you throw one'},
    {k:'rShur6', q:'A ninja carried on from Warbringer! "will have regained five Shuriken". How many is that?', why:'The Rules for Book 6 can be read as five in all, or five more than you had.', a:'Five in all (or more, if you had more)', b:'Five more than you had'},
    {k:'rWorm', q:'At 420, if Cassandra still has her sword, the book says "turn to 423", which is the sister of Nullaq teleporting away, far above.', why:'423 cannot follow the Worldworm\'s jaws; 424 is the fall from the Worldworm\'s maw.', a:'Turn to 424', b:'As printed, turn to 423'}],
  test(c, t){ const F = c.sf || {}; let m;
    if((m = t.match(/^two:(.+)$/))) return m[1].split(',').filter(id => { const x = ((c.g || {}).foes || {})[id]; return x && num(x.end) <= 0; }).length >= 2; },
  use:{'Elixir of Health':{label:'Drink the elixir of health (Endurance to its maximum)', ep:99}, 'Healing Potion':{label:'Drink the healing potion (Endurance to its maximum)', ep:99}},
  statusLines(c){ const F = c.sf || {}, L = [];
    if(num(F.spiders)) L.push(['Daughters of Nullaq', `${F.spiders} inside your head`]);
    if(F.orbGone) L.push(['The emerald Orb', 'lost: your Modifiers are 1 lower']);
    if(F.fox) L.push(['Foxglove', 'with you']); if(F.enchanted) L.push(['Foxglove\'s enchantment', 'you must protect her']);
    if(F.foxCass) L.push(['Foxglove', 'Cassandra\'s prisoner']);
    if(F.road) L.push(['Spotted', 'on the roadway']); if(F.vault) L.push(['Spotted', 'in the Sacred Vault']); if(F.giants) L.push(['Spotted', 'on the Fire Giants\' Stairway']);
    if(F.shambler) L.push(['Disguise', F.slave ? 'a shambler, Foxglove your slave' : 'a shambler']); if(F.elfRobes) L.push(['Disguise', 'Dark Elf robes']);
    if(F.vesEnch) L.push(['Vespers', 'enchanted by Foxglove']); if(F.tafEnch) L.push(['Taflur', 'enchanted by Foxglove']);
    return L; },
  pdfPage(sec, np){ const n = /^\d+$/.test(String(sec)) ? PG[Number(sec) - 1] : 13; return Math.min(np || 999, n || 13); }
};
window.BOOKS.wot6 = book;
})();
