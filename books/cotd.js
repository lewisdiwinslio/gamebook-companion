/* Deluxe City of Terrors (Michael A. Stackpole, Deluxe upgrades by Ken St. Andre, Flying Buffalo 2013), sections 1A to 57F.
   Built on books/cot.js (load it first): the same map with every Deluxe change applied.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Deluxe notes: spells cost WIZ; a roll of 3 always fails; NPCs without SPD have 11, without WIZ 12.
   In any fight to the death you may flee with a saving roll on Luck or Speed at a level equal to the number of foes: 57C.
   56B sends a successful jump to "12B", which does not exist; this map uses 25A, as the original does.
   Talent options: 56B offers Acrobatics for the jump (the app asks for your Talent). */
window.BOOKS = window.BOOKS || {};
(function(){
const base = window.BOOKS.cot;
const S = JSON.parse(JSON.stringify(base.S)), WP = JSON.parse(JSON.stringify(base.WP));
const to = id => ({t:'goto', to:id});
const note = x => ({t:'note', x});
const end = kind => ({t:'end', kind});
const dead = [end('dead')];
const ch = (q, ...o) => ({t:'choose', q, o: o.map(x => [x[0], Array.isArray(x[1]) ? x[1] : [to(x[1])], x[2], x[3]])});
const iff = (test, pass, fail) => ({t:'if', test, pass: Array.isArray(pass)?pass:[to(pass)], fail: Array.isArray(fail)?fail:[to(fail)]});
const sr = (lvl, attr, pass, fail) => ({t:'sr', lvl, attr, pass: Array.isArray(pass)?pass:[to(pass)], fail: Array.isArray(fail)?fail:[to(fail)]});
const hits = (n, armor, o) => Object.assign({t:'hits', n, armor: !!armor}, o||{});
const ap = n => ({t:'ap', n});
const stat = (a, op, v, o) => Object.assign({t:'stat', a, op, v, perm:true}, o||{});
const item = (name, value, o) => Object.assign({t:'item', name, value}, o||{});
const gadget = (name, k, note, value) => ({t:'item', name, value: value||0, k, note, gadget:true});
const flag = (k, v) => ({t:'setFlag', k, v});
const fight = o => Object.assign({t:'fight'}, o);
const perk = (k, name, note) => ({t:'perk', k, name, note});
const own = 'own';
const npc = (name, con, dice, adds, o) => fight(Object.assign({name, foes:[{con, dice, adds, ar:(o&&o.ar)||0, drop:o&&o.drop}]}, o||{}));
const crn = [note('A missed saving roll has killed you, so Cronus, the Steward of Time, plucks you from your death-moment.'), to('4E')];
const srD = (lvl, attr, pass, why) => sr(lvl, attr, pass, [note(why), ...crn]);
const otherSp = (label, then) => [label, [{t:'num', q:`What does ${label} cost you? (see your rulebook)`, k:'sc', min:0, max:999, btn:'Pay it', say:'Cost', then:[{t:'payN', k:'sc'}, ...then]}], 'wizard'];
const stalker = (o) => npc('The Stalker', 20, 6, 48, o);
const set = (id, s) => { S[id] = Object.assign({}, S[id] || {}, {s}); };
const swap = (id, from, toId) => { const w = x => { if(Array.isArray(x)) return x.forEach(w); if(x && typeof x==='object'){ if(x.t==='goto' && x.to===from) x.to = toId; for(const k in x) w(x[k]); } }; w(S[id]); };

/* the start: the Deluxe notes */
set('start', [note('Saving rolls are on Luck at your own level unless a section says otherwise; a roll of 3 always fails. If a missed saving roll kills you, Cronus gives you one more chance (4E). Devices you bring out are worth 100 AP each. At every intersection you meet a Wandering Person. In a fight to the death you may try to flee (57C).'),
  iff('gold>=20', [note('You tip the hotel clerk 20 gp to keep your room safe.'), {t:'lose', n:20}], []), to('33C')]);
/* 2B: gills are explained at 57B; tiger's eyes add CHR and Cateyes; 100 AP */
S['2B'].s[0].tbl[5] = [to('57B')];
S['2B'].s[0].tbl[10] = [perk('tigereyes', 'A tiger\'s eyes', 'Night vision six times a human\'s, eyes that glow at night, and a natural Cateyes at all times.'), stat('CHR','add',1)];
S['2B'].s = S['2B'].s.map(x => x.t==='ap' ? ap(100) : x);
set('57B', [perk('gills', 'Gills', 'Breathe underwater. More than an hour without wetting them costs 1 ST and 1 CON a combat turn until immersed; ST 0 and you cannot move; CON −10 and you die. They recover 1 a turn after.'), ap(100), to('33C')]);
/* 4B, 4F */
set('4F', [ch('The rope ends 20 feet above the ground.', ['Use 3rd-level magic or higher', '37D', ['wizard','lvl>=3']], ['Drop the last 20 feet', [{t:'srMiss', lvl:3, attr:'LK|DEX', or:'4E', fumble:[note('A roll of 3: the fall kills you.'), ...crn]}, to('33C')]])]);
set('37D', [note('You cast a spell on yourself, drift out of the window and float down to the ground.'), to('33C')]);
/* 5A: Marek is protected from magic */
set('5A', [note('Any spell you threw at him failed, and the WIZ is gone anyway. He is protected from magic: enchant your own weapon now if you can, then fight.'), npc('Marek the Master Rogue', 11, 6, 33, {note:'A bec-de-corbin (6 dice), combat adds 33, no armor.', win:[to('22C')]})]);
/* 5B and 10A: one die each, and spite knocks a point off the loser level */
for(const id of ['5B','10A']){ const w = x => { if(Array.isArray(x)) return x.forEach(w); if(x && typeof x==='object'){ if(x.t==='custom' && x.fn==='cotWrestle'){ x.dice = 1; x.spite = true; } for(const k in x) w(x[k]); } }; w(S[id]); }
/* 6B, 6E */
set('6B', [perk('bowpb', 'Bow lessons', 'One level easier on every saving roll for a bow shot.'), to('35C')]);
set('6E', [ap(68), note('Three small rubies from his belt buckle: one die × 10 gp each.'), {t:'money', d:'1d6', mult:10, unit:'gp', label:'The first ruby'}, {t:'money', d:'1d6', mult:10, unit:'gp', label:'The second ruby'}, {t:'money', d:'1d6', mult:10, unit:'gp', label:'The third ruby'}, note('You may keep any weapon you picked up in this fight.'), to('48B')]);
/* 7C: the Sheik's guards */
set('7C', [note('"Murderer!" The Sheik\'s guards rush in: one die + 1 of them, each with a 4-dice scimitar, 15 adds and CON 15. No time for magic.'), {t:'setRoll', k:'gd', d:'1d6+1', label:'How many guards'}, ch('The guards charge.', ['Fight them', '57D'], ['Shout that the Sheik\'s brother tried to kill you', '57E'])]);
/* 13C: magic first */
set('13C', [ch('The Stalker leaps from ambush.', ['Cast Hold That Pose or Take That You Fiend', [{t:'cast', q:'Cast before he lands.', only:['HTP','TTYF'], map:{HTP:[to('57A')], TTYF:[flag('stalkSpell','TTYF'), to('57A')]}, else:[to('13Cf')], noneLabel:'I cannot'}], 'canCast'], ['Take his first strike', '13Cf'])]);
set('13Cf', [stalker({foeFree1:true, firstMinus:'stalkT', note:'He strikes before you clear leather: his first roll lands before you can fight.', win:[to('55F')]})]); S['13Cf'].pass = true;
set('57A', [iff('flag:stalkSpell', [{t:'spellTo', k:'stalkT', over:20, win:[note('More than 20: the Stalker is dead.'), to('55F')], under:[note('You take that much off his first strike.'), to('13Cf')]}],
  [note('Hold That Pose: he forgets himself and misses his leap.'), ch('Run, or draw and fight?', ['Run: a level 1 saving roll on Speed', [sr(1, 'SPD', '57C', '57Af')]], ['Draw your weapon and fight', '57Af'])])]);
set('57Af', [stalker({win:[to('55F')]})]); S['57Af'].pass = true;
/* 13D: man-tiger to 45D (both editions) */
/* 14C: you cut a cord; your roll each round is level 3 on Luck or DEX */
set('14C', [note('You cut one of the cords. Each round he makes a level 3 Luck roll, then you a level 3 roll on Luck or DEX; whoever misses falls onto the spikes.'),
  fight({name:'The Netmaster', foes:[{con:20, dice:5, adds:63}], noPoison:true, noFlee:true, foeSR:{lvl:3, val:25, label:'The Netmaster\'s Luck roll (level 3)', say:'He falls through the net onto the spikes!'}, youSR:{lvl:3, attr:'LK|DEX', fail:[note('You fall through the net onto the poisoned spikes.'), ...crn]}, win:[to('17B')]})]);
/* 15B: the CHR roll's level is one die */
set('15B', [note('The slavers take your weapons and treasure and chain you.'), {t:'loseLoot', weapons:true}, {t:'setRoll', k:'chl', d:'1d6', label:'The level of your CHR roll', intoNext:'lvl'}, sr(1, 'CHR', '43B', '27C')]);
/* 16E: sells for 500; ruins non-magical armor */
S['16E'].s[0] = gadget('Sonic sword (3 dice + 5)', 'sonic', 'No ST needed. After two combat rounds it destroys your foe\'s non-magical armor. Sells for 500 gp.');
/* 24A: level 2 DEX each round; combat spells allowed */
set('24A', [note('The Room of No Gravity: only a dagger will do.'), fight({name:'The weightless warrior', foes:[{con:25, dice:2, adds:20}], daggerOnly:true, magic:true, forceIfNone:{n:'Misericorde', d:2, a:0}, youSR:{lvl:2, attr:'DEX', halve:true, say:'You cannot get the hang of no gravity: your attack is halved this round.'}, note:'A sax (2 dice + 5), combat adds 15. Each round a level 2 roll on DEX, or your attack is halved. Combat spells may help.', win:[to('19B')]})]);
/* 32D, 34A, 37B, 39F */
set('32D', [sr(1, 'LK', '27B', '53B')]);
set('34A', [srD(1, 'CHR', [note('They let you train them. Any ogre you meet will follow your orders unless it would get them killed.'), perk('ogrelord', 'Lord of the ogres', 'Ogres follow your orders, unless an order is likely to get them killed.'), ap(500), stat('CHR','sub',3), note('This character must leave Gull and never come back.'), end('out')], 'Three or four of the big ones rip you apart.')]);
set('37B', [ap(200), ch('Cronus lets you live: you will remember him as a dream.', ['To the city square', '33C'], ['Attack Cronus', '55A'])]);
set('39F', [sr(3, 'IQ', '8A', '56C')]);
/* 41B: every attribute −1 until you go after Marek */
set('41B', [note('The gods are saddened: every attribute drops by 1.'), {t:'allAttr', op:'add', v:-1}, ch('Win them back?', ['Go after Marek', [{t:'allAttr', op:'add', v:1}, to('21D')]], ['Back to the city square as an inferior copy of yourself', '33C'])]);
/* 43D: the Steward's powers cost WIZ */
S['43D'].s[1] = perk('steward', 'Steward of Time', 'For 8 WIZ rust any metal weapon; for 40 WIZ kill any single foe; for 15 WIZ a combat turn faster than your foe. WIZ comes back at 1 a turn. Avoid paradoxes.');
/* 45F: any spell wins; pay its WIZ */
set('45F', [{t:'cast', q:'Any magic spell will beat the man on the ledge.', any:[to('19B')], opts:[otherSp('Another spell', [to('19B')])], else:[to('18A')], noneLabel:'I cannot cast one'}]);
/* 49A: a level 1 Luck roll; by 5 or more, by 10 or more */
set('49A', [{t:'srLv', lvl:1, attr:'LK', fail:[to('13C')], tbl:[[0,[to('48A')]], [1,[to('8D')]], [2,[to('37F')]]]}]);
/* 50A: a prudent retreat */
set('50A', [ch('They run when you draw.', ['Chase them and fight', '49E'], ['Follow them', '56A'], ['Make a prudent retreat', '33C'])]);
/* 56B: a level 4 ST jump, or Fly Me back to the square */
set('56B', [note('The wall pushes you to the edge.'), ch('Jump for the far ledge, or fly?', ['Jump: a level 4 saving roll on ST (or an Acrobatics Talent)', [srD(4, 'Acrobatics~ST', [note('The book sends a good jump to "12B", which does not exist; you go to 25A, as in the original.'), to('25A')], 'You fall onto the stakes.')]], ['Cast Fly Me and float back to the city square', [{t:'cast', q:'Cast Fly Me.', only:['FLY'], map:{FLY:[to('33C')]}, else:[to('56B')]}], 'wizard'])]);
/* the new sections */
set('57C', [note('You got away. It takes a while to find your way back, and you spend a quarter of your money on food and supplies.'), {t:'spendQ'}, to('33C')]);
set('57D', [fight({name:'The Sheik\'s guards', foes:[{con:15, dice:4, adds:15, nFlag:'gd'}], noFlee:true, dodgeTal:'Acrobatics/Dodge/Evade/Agility/Tumbling', note:'One die + 1 guards, each a 4-dice scimitar and 15 adds, CON 15.', win:[note('You escape, find a horse and sell it in Gull.'), {t:'money', d:'5d6', mult:5, unit:'gp', label:'The horse'}, to('33C')]})]);
set('57E', [note('You throw down your weapon and shout for Justice.'), srD(3, 'CHR', '57F', 'They cut you to pieces.')]);
set('57F', [note('The Sheik questions you and the girl.'), sr(3, 'IQ', [note('He believes his brother got what he deserved. He keeps all your weapons and armor.'), {t:'loseGear', weapon:true, armor:true}, to('33C')], [note('You must die to atone for his brother.'), ...dead])]);

/* Wandering People: the Deluxe levels (and Inram, WIZ 35 at level 3) change nothing the app tracks */
WP.forEach(w => { if(/Inram/.test(w.name)) w.s[0].q = 'Inram the Wizard (level 3, WIZ 35) will cast any spell he knows for 100 gp times its cost to him.'; });

window.BOOKS.cotd = Object.assign({}, base, {
  deluxe:true, title:'City of Terrors', S, WP,
  pdfPage: id => { if(id==='start') return 7; return (parseInt(id,10) || 33) + 7; },
  pdfPages:[68],
  pdfHint:'This guide follows the Deluxe edition (68 pages): choose "09 - City of Terrors - Deluxe edition.pdf".',
  rules: Object.assign({}, base.rules, {gadgetAP:100, fleeTo:'57C', setup:{ steps:['roll','name','class','arm','go'], types:true, readyNote:'Made for a well-rounded, mid-level hero. Spells cost WIZ, and magic works only where a section says so.' }}),
  tips:[
    'Saving rolls are at your own level unless a section says otherwise.',
    'In a fight to the death you may try to flee: Luck or Speed, one level per foe.',
    'Every intersection turns over a Wandering Person card.'
  ]
});
})();
