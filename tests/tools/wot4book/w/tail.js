S.start = {s:[{t:'fn', f:'init'},
  iff(['!skill:ShinRen', '!skill:Yubi-Jutsu'], [ch('Special Rules for Book 4: you may also have learned just one of the two superior skills taught by the Grandmaster of the Dawn.', ['Shin-Ren, Heart Training', [skill('Shin-Ren')]], ['Yubi-Jutsu, Nerve Striking', [skill('Yubi-Jutsu')]], ['Neither', []])]),
  note('Read the opening of the book (Background, The New Overlord and the Special Rules for Book 4) in your copy. Your Popularity Rating begins at 2, as the Charter of Rulership shows.'), to(1)]};
const nk = s => String(s || '').toLowerCase();
const num = v => Number(v) || 0;
const g = n => ({t:'goto', to:String(n)});
const rulOf = (c, k) => (((c.sf || {}).rul || {})[k]) || 'a';
const CN = {LHS:'the Lord High Steward', Gwy:'Force-Lady Gwyneth', Gol:'Golspiel', Dem:'the Demagogue', Grey:'Greystaff', Fox:'Foxglove', Sol:'Solstice', Par:'Parsifal'};
const WATCH = {gwy:'Force-Lady Gwyneth and the shieldmaidens of Dama', merc:'Antocidas the One-Eyed and Golspiel\'s mercenaries', nem:'the Temple to Nemesis', fox:'Foxglove and the Order of the Yellow Lotus', people:'the people'};
const GUARD = {monks:'the monks of Kwon', dama:'the shieldmaidens of Dama', samurai:'Onikaba and the Samurai'};
const council = F => Object.keys(CN).filter(k => F['c' + k]);
/* the costs facing the Crown (385) */
function costs(c){ const F = c.sf || {}, L = [];
  if(F.armyU) L.push(['the Usurper\'s army', 3]);
  if(F.armyD) L.push(['the shieldmaidens of Dama in the army', 2]);
  if(F.watch === 'gwy' && !F.exempt) L.push(['the shieldmaidens of Dama as City Watch', 1]);
  if(!F.lotusGone && (F.watch === 'fox' || rulOf(c, 'rLotus') === 'b')) L.push(['the Order of the Yellow Lotus', 1]);
  if(F.extraT) L.push(['the mercenaries\' Watch, now that Golspiel will not pay for it', 1]);
  L.push(['Palace servants and messengers', 1], ['living in state in the Palace', 1], ['returning property confiscated by the Usurper', 1]);
  return L; }
const treasury = F => F.golBan ? 25 : F.golBribe ? 10 : 0;
const fnx = {
  init(c, st, H){ const F = H.F(c); F.pop = 2; F.nC = 0; F.armyU = 1; },
  pen(c){ c.g.blockPen = 1; },
  pop(c, st, H){ const F = H.F(c); F.pop = num(F.pop) + num(st.n); H.say(c, `Popularity ${st.n > 0 ? '+' : '−'}${Math.abs(st.n)}${st.why ? ' · ' + st.why : ''} (now ${F.pop}).`); },
  appoint(c, st, H){ const F = H.F(c); if(F['c' + st.k]) return; F['c' + st.k] = 1; F.nC = council(F).length; H.say(c, `${st.name} is one of your Privy Councillors (${F.nC} of 4).`); },
  watch(c, st, H){ const F = H.F(c); F.watch = st.w; H.say(c, `The Watch is kept by ${WATCH[st.w]}.`); },
  /* 153: recall an earlier supplicant (not Parsifal, nor anyone imprisoned or killed, nor Golspiel if he is to stand trial) */
  recall(c, st, H){ const F = H.F(c), o = [];
    const ok = {LHS:!F.lhsJail && !F.lhsDead, Gwy:true, Gol:!F.golJail && !F.golTrial, Dem:true, Grey:true, Fox:true, Sol:true};
    for(const k of Object.keys(ok)) if(ok[k] && !F['c' + k]) o.push([`Recall ${CN[k]}`, k === 'Fox' ? [g(173)] : [{t:'fn', f:'appoint', k, name:CN[k][0].toUpperCase() + CN[k].slice(1)}, {t:'if', c:'n:nC>=4', y:[g(163)], n:[g(153)]}]]);
    if(!o.length) return [{t:'note', x:'There is no-one left to recall.'}, g(163)];
    return [{t:'choose', q:`Send a royal messenger to recall an earlier supplicant (${num(F.nC)} of 4 seats filled). Foxglove's recall takes you straight to the Star Chamber.`, o:o.map(x => [x[0], x[1]])}]; },
  /* 385: the treasury and the costs of the Crown */
  t385(c, st, H){ const F = H.F(c), L = costs(c), need = L.reduce((a, x) => a + x[1], 0), t = treasury(F); F.treas = t; F.need = need;
    H.say(c, `The costs of the Crown: ${L.map(x => `${x[0]} ${x[1]}`).join(', ')}: ${need} talents in all. The treasury holds ${t} talent${t === 1 ? '' : 's'}.`);
    return [g(t >= need ? 415 : 395)]; },
  tax(c, st, H){ const F = H.F(c), need = num(F.need) || costs(c).reduce((a, x) => a + x[1], 0), have = num(F.treas) + num(st.n), short = Math.max(0, need - have); F.taxes = num(st.n);
    H.say(c, `You raise ${st.n} talents${st.why ? ' (' + st.why + ')' : ''}: with the treasury, ${have} against costs of ${need}.`);
    if(short){ F.pop = num(F.pop) - short; H.say(c, `${short} talent${short > 1 ? 's' : ''} you cannot pay: Popularity −${short} (now ${F.pop}).`); } else H.say(c, 'You have raised enough to meet the costs of the Crown.');
    return [g(num(F.pop) <= 0 ? 167 : 415)]; },
  /* 285 when the Temple to Nemesis keeps the Watch: the book gives no way on (ruling rNem) */
  nemWatch(c){ return [g(rulOf(c, 'rNem') === 'b' ? 305 : 3)]; },
  /* the Ninja Sentinel (52, 64, 76): 1 off his Defense and his attack once disarmed (184) */
  sen(c, st, H){ const F = H.F(c), dis = F.senDis ? 1 : 0, aa = dis ? -1 : 0, Y = H.hasS(c, 'Yubi-Jutsu');
    const SF = (d, why) => ({t:'fa', n:SEN, def:d, dmg:'1D+1', id:'sen', note:why, atkAdd:aa});
    const nx = (...o) => ({t:'choose', q:'Your next attack on the Ninja Sentinel.', o:o.filter(x => !x[2] || !dis).map(x => [x[0], [g(x[1])]])});
    const opts = (self) => nx(...[['The Dragon\'s Tail throw', 52], ['The Winged Horse kick', 64], ['The Cobra Strike punch', 76], ['Try to relieve him of his sword', 160, 1]].map(x => x[1] === self ? [x[1] === 64 ? 'Another Winged Horse kick' : 'Another Cobra Strike punch', x[1], x[2]] : x));
    if(st.k === 52){ const d = (F.thr52 ? 8 : 7) - dis; F.thr52 = 1;
      return [{t:'atk', kind:'throw', id:'sen', n:SEN, def:d, end:13, label:'The Dragon\'s Tail throw' + (d + dis > 7 ? ' (your second try: his Defense is 1 higher)' : ''), hit:[{t:'bonus', n:1, why:'he is off balance'}, g(76)], miss:[SF(7, 'He hops back and cuts down at your head.'), nx(['Another Cobra Strike punch', 76], ['The Winged Horse kick', 64])]}]; }
    if(st.k === 64) return [{t:'atk', kind:'kick', id:'sen', n:SEN, def:8 - dis, end:13, label:'The Winged Horse kick' + (Y ? ' (Yubi-Jutsu: +1 damage)' : ''), dmg:Y ? '1D+3' : '1D+2', win:[g(148)], hit:[opts(64)], miss:[{t:'ep', n:-4, why:'He slices open your calf.'}, opts(64)]}];
    return [{t:'atk', kind:'punch', id:'sen', n:SEN, def:8 - dis, end:13, label:'The Cobra Strike punch' + (Y ? ' (Yubi-Jutsu: +1 damage)' : ''), dmg:Y ? '1D+1' : '1D', win:[g(148)], then:[SF(7, 'He tries to gut you.'), opts(76)]}]; },
  eye(c, st, H){ const F = H.F(c); F.eye = 1; const ks = rulOf(c, 'rEye') === 'b' ? ['pm', 'km', 'tm'] : ['pm', 'km', 'tm', 'fate']; for(const k of ks) c[k] = num(c[k]) - 1;
    H.say(c, `You have lost the sight of your left eye: ${rulOf(c, 'rEye') === 'b' ? 'your Punch, Kick and Throw Modifiers are' : 'all your Modifiers (Punch, Kick, Throw and Fate) are'} reduced by 1.`); },
  tired(c, st, H){ const F = H.F(c); if(F.tired) return; F.tired = 1; for(const k of ['pm', 'km', 'tm', 'fate']) c[k] = num(c[k]) - 2; H.say(c, 'The priest\'s spell: 2 off all your Modifiers for this fight.'); },
  untired(c, st, H){ const F = H.F(c); if(!F.tired) return; delete F.tired; for(const k of ['pm', 'km', 'tm', 'fate']) c[k] = num(c[k]) + 2; H.say(c, 'The priest is dead and his spell dissipates: your Modifiers are restored.'); },
  nullaq(c, st, H){ const F = H.F(c); F.nullaq = 1; c.ifc = Math.min(4, Math.max(0, num(c.ifc) - 1)); c.ifcI = Math.min(num(c.ifcI) || 5, 4); H.say(c, `The Amulet of Nullaq taints you: 1 Inner Force lost for good, and never more than 4 until you find redemption (${c.ifc}).`); }
};

const PG = '13 13 14 14 14 14 15 15 15 17 17 18 18 18 19 19 19 19 20 20 20 20 21 22 22 22 22 23 23 23 23 24 24 24 25 25 25 26 26 26 27 27 28 28 28 29 29 29 29 30 30 30 30 30 31 32 32 32 32 33 33 33 34 34 34 34 34 35 35 36 36 36 36 37 37 38 38 38 38 39 39 39 39 39 39 39 40 40 40 40 41 41 41 41 41 41 43 43 43 43 44 44 44 44 45 45 45 45 46 46 46 46 47 47 47 47 48 48 48 48 49 49 49 50 50 50 50 50 51 51 52 52 52 53 53 53 53 53 54 55 56 56 56 56 56 57 57 57 57 58 58 58 58 58 59 59 59 60 60 60 60 61 61 61 61 61 61 62 62 62 62 62 62 62 63 63 63 63 64 64 64 65 65 65 65 65 66 66 66 66 66 67 67 68 68 68 68 69 69 69 70 70 70 70 70 71 71 72 72 72 72 73 74 74 74 74 74 75 75 75 76 76 76 76 77 77 77 77 77 78 78 78 79 79 79 80 80 80 80 80 80 81 81 81 81 81 82 82 83 83 83 83 84 84 85 85 85 85 85 86 86 86 86 86 87 87 87 87 88 88 88 88 89 89 89 90 90 90 91 91 91 92 92 92 93 93 93 93 94 94 95 95 96 96 96 96 96 96 96 96 97 97 97 97 98 98 98 98 99 99 99 99 100 100 100 101 101 101 101 102 102 102 102 102 103 103 103 103 103 104 104 105 105 105 105 106 106 106 107 107 107 107 108 108 108 108 109 109 109 109 109 109 110 110 110 110 110 111 111 111 112 112 112 112 113 113 113 113 113 114 114 114 114 114 115 115 115 115 116 116 116 116 117 117 117 117 118 118 118 118 119 119 119 119 119 119 120 120 120 120 121 121 121 121 121 122 122 122 122 123 123 124 124 124 124 125 125 125 125 125'.split(' ').map(Number);
const book = {id:'wot:4', sys:'wot', title:'Overlord', series:'The Way of the Tiger', start:'start', S, fn:fnx,
  startLine:'In the royal bedroom of the Palace of Irsmuncast, on the night of your crowning.',
  prev:'wot3', next:'wot5',
  carryFlags:['pop', 'cLHS', 'cGwy', 'cGol', 'cDem', 'cGrey', 'cFox', 'cSol', 'cPar', 'watch', 'guard', 'armyU', 'armyD', 'golBan', 'lhsDead', 'lhsJail', 'lotusGone', 'elfFriend', 'nullaq', 'eye', 'samurai', 'hadDama', 'b3', 'lycanthropy'],
  hero:{shur:5},
  carryIn(c, H){ c.end = num(c.endI) || 20; c.ifc = Math.max(5, num(c.ifcI)); const r = rulOf(c, 'rShur4');
    c.shur = r === 'b' ? num(c.shur) + 5 : Math.max(5, num(c.shur)); const F = (c.sf = c.sf || {}); F.b3 = 1;
    return `Your Endurance and Inner Force are restored by rest and the court surgeon, and you have ${c.shur} Shuriken.`; },
  rulings:[
    {k:'rIF', q:'Inner Force doubles "the score you roll" for damage. On a kick (1 Die + 2), is the +2 doubled too?', why:'The rules say to double the score you roll when you work out the damage; the kick\'s +2 is added to the dice, not rolled.', a:'No: double the dice, then add the +2', b:'Yes: double the whole damage'},
    {k:'rShur', q:'When is a Shuriken crossed off your Character Sheet?', why:'The rules say to cross one off each time you lose one, when you cannot retrieve it; most sections do not say whether you pick your throwing star up again.', a:'Only when the book says it is lost', b:'Every time you throw one'},
    {k:'rShur4', q:'A ninja carried on from Usurper! "will have regained five Shuriken". How many is that?', why:'The Special Rules can be read as five in all, or five more than you had.', a:'Five in all (or more, if you had more)', b:'Five more than you had'},
    {k:'rAdv', q:'Whose advice may you follow when the Privy Council decides (on taxes, the army, the Watch and the Yellow Lotus)?', why:'Only those at the table who place their fists on it give advice, but the lists of whose advice to follow name everyone.', a:'Only your Privy Councillors\' (and Foxglove\'s, on her Order)', b:'Anyone the list names'},
    {k:'rLotus', q:'"Cost of maintaining the Order of the Yellow Lotus: one talent." When must you pay it?', why:'It is listed among the costs of the Watch, but the Order exists whatever Watch you choose until its fate is decided.', a:'Only when the Yellow Lotus keeps the Watch', b:'Always, while the Order exists'},
    {k:'rNem', q:'At 285, the book says where to turn if the shieldmaidens, the mercenaries or the Yellow Lotus keep the Watch, but not if the Temple to Nemesis does.', why:'No section is given for the Watch of Nemesis.', a:'Its Watch keeps order: turn to 3', b:'It betrays you like the Yellow Lotus: turn to 305'},
    {k:'rDev', q:'At 324, a successful throw lets you "kick (314) or punch the beast as it rises (354)". Section 354 begins once the Devil-Beast is badly wounded. Where does the punch lead?', why:'354 is where you go once the Devil-Beast is down to 4 Endurance or less; 338 is the punch (the Tiger\'s Paw chop).', a:'To 338, the chop, with the thrown bonus', b:'As printed, to 354'},
    {k:'rEye', q:'At 42 you lose an eye: "All your Modifiers are reduced by 1". Which?', why:'Your Character Sheet has Punch, Kick, Throw and Fate Modifiers.', a:'All four, Fate as well', b:'Punch, Kick and Throw only'}],
  test(c, t){ const F = c.sf || {}; let m;
    if((m = t.match(/^adv:(\w+)$/))) return rulOf(c, 'rAdv') === 'b' || !!F[m[1]];
    if((m = t.match(/^watch:(\w+)$/))) return F.watch === m[1];
    if((m = t.match(/^guard:(\w+)$/))) return F.guard === m[1]; },
  use:{'Healing Potion':{label:'Drink the healing potion (up to 5 Endurance)', ep:5}},
  statusLines(c){ const F = c.sf || {}, L = [];
    L.push(['Popularity Rating', String(num(F.pop))]);
    const cc = council(F); if(cc.length) L.push(['Privy Councillors', cc.map(k => CN[k]).join(', ')]);
    if(F.watch) L.push(['The Watch', WATCH[F.watch]]);
    if(F.guard) L.push(['Your bodyguard', GUARD[F.guard]]);
    if(F.armyU || F.armyD) L.push(['The army', [F.armyU ? 'the Usurper\'s army' : '', F.armyD ? 'the shieldmaidens of Dama' : ''].filter(Boolean).join(' and ')]);
    if(F.treas != null) L.push(['The treasury', `${num(F.treas)} talents; the Crown's costs ${num(F.need)}`]);
    if(F.golBan) L.push(['Golspiel', 'exiled, his wealth seized']); else if(F.golTrial) L.push(['Golspiel', 'to stand trial for treason']); else if(F.golJail) L.push(['Golspiel', 'in the dungeons']);
    if(F.eye) L.push(['Your left eye', 'blind: your Modifiers are 1 lower']);
    if(F.nullaq) L.push(['The Amulet of Nullaq', 'Inner Force never more than 4']);
    if(F.elfFriend) L.push(['Elf-Friend', 'named by Lithuel']);
    if(F.tired) L.push(['The priest\'s spell', '2 off all your Modifiers for this fight']);
    return L; },
  pdfPage(sec, np){ const n = /^\d+$/.test(String(sec)) ? PG[Number(sec) - 1] : 13; return Math.min(np || 999, n || 13); }
};
window.BOOKS.wot4 = book;
})();
