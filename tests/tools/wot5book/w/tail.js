S.start = {s:[{t:'fn', f:'init'},
  iff(['!skill:Shin-Ren', '!skill:Yubi-Jutsu'], [ch('You may have learned one of the two superior skills taught by the Grandmaster of the Dawn: Shin-Ren or Yubi-Jutsu (the book asks about both).', ['Shin-Ren, Heart Training', [skill('Shin-Ren')]], ['Yubi-Jutsu, Nerve Striking', [skill('Yubi-Jutsu')]], ['Neither', []])]),
  note('Read the opening of the book (the Background) in your copy. The book takes it that you, Avenger, Overlord of Irsmuncast, lost your left eye in Overlord!'), to(1)]};
const nk = s => String(s || '').toLowerCase();
const num = v => Number(v) || 0;
const rulOf = (c, k) => (((c.sf || {}).rul || {})[k]) || 'a';
const ALLYN = {spires:'the Spires of Foreshadowing and Fiendil', serakub:'Serakub and Aveneg', greydawn:'Greydawn', wargrave:'Wargrave Abbas'};
const PLANN = {gwy:'Force-Lady Gwyneth\'s', dore:'Doré le Jeune\'s', hick:'General Hickling\'s', obuda:'Obuda Varhegyen\'s', hiv:'Swordsmistress Hivatala\'s'};
const fnx = {
  init(){},
  /* 33: Greystaff's Hands of Excellent Health restore your Endurance to 20 */
  end20(c, st, H){ const was = num(c.end); if(was < 20){ c.end = 20; H.say(c, `Endurance restored to 20 · ${st.why || 'healing'}.`); } else H.say(c, `Your Endurance is already ${was}.`); }
};
const PG = '6 6 7 7 7 7 8 8 8 9 9 9 10 10 10 11 11 11 11 11 12 12 12 13 13 14 14 14 15 15 15 16 16 17 17 17 18 18 19 19 19 19 19 20 20 20 20 20 21 21 21 22 22 22 22 22 23 23 23 23 24 24 24 24 24 24 25 26 26 26 26 27 27 28 28 28 28 28 29 29 29 30 30 30 30 30 31 31 32 32 32 32 33 33 33 34 34 34 34 34 34 35 35 35 36 36 36 37 37 37 37 38 38 39 39 39 39 40 40 40 40 41 41 41 42 42 42 42 42 42 43 43 44 44 44 44 45 45 45 45 46 46 46 46 47 47 47 47 48 48 48 48 48 48 49 49 49 49 51 51 51 51 52 52 52 53 53 53 54 54 54 55 55 55 55 56 56 57 57 57 58 58 58 59 59 59 60 60 60 60 61 61 61 62 62 62 62 62 63 63 63 64 64 65 65 65 66 66 66 66 67 68 68 68 68 68 69 69 69 69 69 70 70 70 70 70 71 72 72 72 72 73 73 73 74 74 75 75 75 75 76 76 76 76 77 77 77 77 77 78 79 79 79 80 80 81 81 81 81 81 82 82 82 82 82 83 83 84 84 84 85 85 85 85 86 86 87 87 87 87 88 88 88 88 88 89 89 89 89 90 90 91 91 91 91 91 92 92 92 92 93 93 93 94 94 94 94 95 95 95 95 96 96 97 97 97 97 97 98 98 98 98 98 99 99 99 99 99 100 100 100 101 101 101 101 101 102 102 102 102 102 103 103 104 104 105 105 105 107 107 107 107 107 108 108 108 108 109 109 109 109 110 110 110 110 110 111 111 111 112 112 113 113 113 113 114 114 115 115 115 115 115 116 116 116 116 117 117 117 117 117 117 118 118 119 119 119 120 120 120 120 121 121 122 122 122 123 123 123 123 124 125 125 126 126 126 126 126 127 127'.split(' ').map(Number);
const book = {id:'wot:5', sys:'wot', title:'Warbringer', series:'The Way of the Tiger', start:'start', S, fn:fnx,
  startLine:'On the battlements of the Palace of Irsmuncast, the Orb and Sceptre in your hands, as the city burns.',
  prev:'wot4', next:'wot6',
  carryFlags:['pop', 'guard', 'watch', 'eye', 'samurai', 'hadDama', 'nullaq', 'lycanthropy', 'scarred', 'orbEye', 'ally'],
  hero:{shur:5},
  carryIn(c, H){ const r = rulOf(c, 'rCarry5');
    if(r === 'a'){ c.end = num(c.endI) || 20; c.ifc = Math.max(num(c.ifc), num(c.ifcI) || 5); }
    c.shur = Math.max(5, num(c.shur));
    return r === 'a' ? `Your Endurance and Inner Force are restored, and you have ${c.shur} Shuriken.` : `You go on as Overlord! left you, with ${c.shur} Shuriken.`; },
  rulings:[
    {k:'rIF', q:'Inner Force doubles "the score you roll" for damage. On a kick (1 Die + 2), is the +2 doubled too?', why:'The rules say to double the score you roll when you work out the damage; the kick\'s +2 is added to the dice, not rolled.', a:'No: double the dice, then add the +2', b:'Yes: double the whole damage'},
    {k:'rShur', q:'When is a Shuriken crossed off your Character Sheet?', why:'The rules say to cross one off each time you lose one, when you cannot retrieve it; most sections do not say whether you pick your throwing star up again.', a:'Only when the book says it is lost', b:'Every time you throw one'},
    {k:'rMis361', q:'Section 361 (Gwyneth\'s counsel to seek Serakub) ends "Turn to 371", which is a Fate Roll in the battle for the Palace. Its twin, section 321, ends "Turn to 271".', why:'371 cannot follow from the war council; 271, on the Temple to Kwon, is where 321 goes.', a:'Turn to 271, as 321 does', b:'As printed, turn to 371'},
    {k:'rSpawn', q:'When you slay the invisible Spawn of the Rift in a fight (213, 263, 283), the book says "If you win, turn to 303". Section 303 is your death on the Palace turret, weeks earlier.', why:'303 cannot follow; 323, where the Spawn dies to a nerve strike, goes on to 343.', a:'Go on to 343, as 323 does', b:'As printed, turn to 303'},
    {k:'rShin129', q:'At 395 anyone may "tell the truth about the forces from the Rift" (129), but 129 begins "Using your skill of Shin-Ren".', why:'The choice at 395 does not ask for the skill; the section it leads to takes it for granted.', a:'Anyone may take it, as printed', b:'Only a ninja with Shin-Ren'},
    {k:'rCarry5', q:'This copy of Warbringer! has no Special Rules for a ninja carried on from Overlord! Do your Endurance and Inner Force come back?', why:'Each earlier book restores them between adventures, but no page here says so.', a:'Yes: restored, as in the other books, with at least five Shuriken', b:'No: as Overlord! left you (at least five Shuriken)'}],
  test(c, t){ const F = c.sf || {}; let m;
    if((m = t.match(/^ally:(\w+)$/))) return F.ally === m[1];
    if((m = t.match(/^plan:(\w+)$/))) return F.plan === m[1];
    if((m = t.match(/^guard:(\w+)$/))) return F.guard === m[1];
    if((m = t.match(/^dest:(\w+)$/))) return F.dest === m[1]; },
  atkAdj(c, st){ const F = c.sf || {}; return F.fear && st.id === 'hon' ? [['The fear of Sorcerak', -1]] : []; },
  statusLines(c){ const F = c.sf || {}, L = [];
    if(F.ally) L.push(['Your ally', ALLYN[F.ally] || F.ally]);
    if(F.plan) L.push(['Battle plan', `${PLANN[F.plan]} counsel`]);
    if(F.orbEye) L.push(['The Orb', 'set in your eye socket']);
    if(F.scarred) L.push(['Your face', 'horribly scarred']);
    if(F.boxes) L.push(['Honoric\'s three boxes', 'you know what they hold']);
    if(F.duel) L.push(['Honoric\'s challenge', 'accepted']);
    if(F.pursuit) L.push(['Pursuit', 'you are able to pursue']);
    if(F.fear) L.push(['The fear of Sorcerak', '1 off your Modifiers in this fight']);
    return L; },
  pdfPage(sec, np){ const n = /^\d+$/.test(String(sec)) ? PG[Number(sec) - 1] : 5; return Math.min(np || 999, n || 5); }
};
window.BOOKS.wot5 = book;
})();
