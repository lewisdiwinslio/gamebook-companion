
/* ---------- companions: Clarence, the Green Dragon, Lizard Men out of the Dreamtime ---------- */
const allyList = f => f.allies || (f.allies = []);
const stopAt = a => a.k === 'dog' ? 5 : 0;
const fighting = a => a.lp > stopAt(a);
const pickTank = (c, f, H) => { f.tank = H.test(c, 'rul:rAlly=b') ? null : (allyList(f).find(fighting) || null); };
const syncAllies = (c, f) => { for(const a of allyList(f)){ if(a.k === 'dog') c.dogLP = a.lp; if(/^liz/.test(a.k)){ const i = +a.k.slice(3); if(c.liz && c.liz[i] != null) c.liz[i] = a.lp; } } if(c.liz) c.liz = c.liz.filter(v => v > 0); };
const ITEMS2 = ['Axe', 'Ant Farm', 'Boots', 'Cobweb spray', 'Fishing rod', 'Glitter powder', 'Hammer', 'Handkerchief', 'Knife', 'Mallet', 'Rope (50\u2019 coil)', 'Rations (week\u2019s supply)', 'Razor', 'Salt (1lb pack)', 'Saw', 'Slide trombone', 'Spikes', 'Stake (wooden, suitable for Vampires)', 'Talking Head (brass)', 'Toothbrush', 'Twine (200\u2019 ball)'];
const joinNow = (f, k) => { const i = f.queue.indexOf('you'); f.queue.splice(i >= 0 ? i + 1 : f.queue.length, 0, 'ally:' + k); };
const lastSum = f => f && f.atkD ? f.atkD.reduce((a, b) => a + b, 0) : 0;

const FA = {
  dog(c, st, f, H){ if(allyList(f).some(a => a.k === 'dog')) return; allyList(f).push({k:'dog', n:'Clarence', lp:num(c.dogLP), hit:5, dmg:4}); joinNow(f, 'dog'); pickTank(c, f, H); f.last = 'You set Clarence on them.'; H.say(c, f.last); },
  liz(c, st, f, H){ (c.liz || []).forEach((v, i) => { if(v > 0 && !allyList(f).some(a => a.k === 'liz' + i)) { allyList(f).push({k:'liz' + i, n:`Lizard Man ${i + 1}`, lp:v, hit:6, dmg:2}); joinNow(f, 'liz' + i); } }); pickTank(c, f, H); f.last = 'Your Lizard Men join the fight.'; H.say(c, f.last); },
  rub(c, st, f, H){ c.stone = Math.max(0, num(c.stone) - 1); ask(f, {k:'gd1', q:'The green stone: one die for the Green Dragon, and note it', n:1, hint:'Then one die again: higher and it fights for you'}); },
  gem(c, st, f, H){ dropC(c, 'horrorgem'); ask(f, {k:'gem', q:'Throw the horrorgem: one die, 5 or 6', n:1, hint:'Under 5 and it blows up in your face'}); },
  basher(c, st, f, H){ if(!hasC(c, 'Spook Basher')) c.inv.push('Spook Basher'); ask(f, {k:'basher', q:'Three quick cracks of the Spook Basher, then two dice: 6 or more', n:2, hint:'6 or more demolishes all three Spooks'}); }
};
const SA = {
  wand(c, H){ return [roll('The Healing Wand: one die first; a 6 blows your head off', 1, [[1, 5, [roll('Two dice of LIFE POINTS back', 2, [], {heal:true, why:'the Healing Wand', luck:false})]], [6, 6, [die('The faulty Healing Wand blows your head off.')]]], {luck:false})]; },
  pill(c, H){ return [to(183)]; },
  amuletOn(c, H){ c.sf.amuletOn = 1; H.say(c, 'You put on the Amulet of Sarabanda.'); },
  amuletOff(c, H){ delete c.sf.amuletOn; H.say(c, 'You take off the Amulet of Sarabanda, and carry it.'); },
  basher(c, H){ c.inv.push('Spook Basher'); H.say(c, 'You have made a Spook Basher from the plans on page 206.'); },
  creep(c, H){ c.inv.push('Prehistoric Creep Machine'); H.say(c, 'You have made a Prehistoric Creep Machine from the plans on page 207.'); },
  rub(c, H){ return [fn('stoneUse'), roll('The Green Dragon: one die, and note it', 1, [], {k:'gd1', luck:false}), roll('Again: higher than the first, and it fights for you', 1, [], {k:'gd2', luck:false}), fn('gdOutside')]; },
  dogPot(c, H){ c.pot = num(c.pot) - 1; return [roll('A dose of Healing Potion for Clarence: two dice', 2, [], {k:'dogH', luck:false}), fn('dogHeal')]; },
  gemsSay(c, H){}
};
FN.dogHeal = (c, st, H) => { c.dogLP = Math.min(25, num(c.dogLP) + num(c.sf.dogH)); H.say(c, `Clarence is back to ${c.dogLP} LIFE POINTS.`); return []; };

const book = {id:'gq:6', sys:'gq', title:'Realm of Chaos', series:'GrailQuest', start:'start', death:'14', S, fn:FN, FA, SA, freeShop:true, firstDefault:'roll2', bribeNoKill:true, noMagicRows:true,
  startLine:'Merlin calls you to Avalon: a curse on Camelot.',
  kit0:{inv:['Excalibur Junior', 'Dragonskin jacket'], ff:0, fb:0, pot:0, salve:0}, kit:{inv:['Excalibur Junior', 'Dragonskin jacket'], ff:0, fb:0, pot:0, salve:0},
  newNote:'Excalibur Junior is with you, and Merlin has found your old Dragonskin Jacket (armor 4). Magic will not work: it is part of the Curse.',
  secTitle(id){ return id === '16b' ? 'Section 16' : id === 'win' ? 'Pip Triumphant' : null; },
  ghostMsg(list){ return `${list.map(x => x.n).join(', ')}: already dead. Enemies you have killed stay dead.`; },
  shop:[['Merlin\u2019s inventory', ITEMS2.map(x => [x, 0, {one:true}])]],
  shopNote(c){ return 'Anything over six rots.'; },
  test(c, t){ let m; if((m = t.match(/^lp<(\d+)$/))) return num(c.lp) < +m[1]; },
  onEnter(c, id, H){ const s = F_(c), out = []; if(id === '14' || id === '12' || /^d\d/.test(id)) return out;
    const q = seqOf(id); if(q) s.seq = q;
    if(PLACES.some(p => String(p[0]) === id)){ s.seen = s.seen || {}; s.seen[id] = 1; }
    if(ADJ[id] && id !== '185') s.room = id; if(id === '216' || id === '208' || id === '212') s.room = '118'; if(id === '217' || id === '221') s.room = '172';
    if(s.fungoidD) out.push(lp(-1, 'the fungoid disease'));
    return out; },
  fightStart(c, st, f, H){ const s = F_(c), dream = !!(st.you || {}).noMagic && /^d\d/.test(c.g.sec);
    if(s.rot){ if(num(c.perm) > 0){ c.perm--; if(num(c.lp) > num(c.lpS) + num(c.perm)) c.lp = num(c.lpS) + num(c.perm); H.say(c, `Fungoid Rot: a PERMANENT LIFE POINT gone (${c.perm} left).`); } else { H.chgLP(c, -1, {why:'Fungoid Rot'}); } }
    if(!dream && hasC(c, 'Minor Amulet of Destruction') && num(c.madN) > 0){ c.madN--; f.mad = 1; H.say(c, `The Minor Amulet of Destruction: +5 on your first blow (${c.madN} more ${c.madN === 1 ? 'fight' : 'fights'}).`); } },
  roundAdj(c, st, f, q, H){ const nr = num(f.rnd) + 1;
    if(f.para){ f.para = 0; const i = q.indexOf('you'); if(i >= 0){ q.splice(i, 1); H.say(c, 'Paralysed: you miss a hit this round.'); } }
    if(st.merv && nr % 3 === 0){ H.chgLP(c, -10, {why:'the Mervillion\u2019s breath'}); H.say(c, 'The Mervillion\u2019s breath: 10 LIFE POINTS.'); }
    if(f.ratBit && nr > num(f.ratFrom)){ H.chgLP(c, -5, {why:'the rat\u2019s poison'}); H.say(c, 'The rat\u2019s poison: 5 LIFE POINTS.'); }
    for(const a of allyList(f)) if(fighting(a)){ const i = q.lastIndexOf('you'); q.splice(i >= 0 ? i + 1 : q.length, 0, 'ally:' + a.k); }
    if(!q.length) q.push('you'); },
  myDmg(c, st, x, dm, raw, H){ const f = c.g.fight; let d = dm; const notes = [];
    if(f.mad && dm > 0 && !f.madUsed){ f.madUsed = 1; d += 5; notes.push('The Minor Amulet of Destruction adds 5.'); }
    if(x.oneShot){ d = x.lp; notes.push('One savage is enough.'); }
    if(x.staked){ d = x.lp; notes.push('The stake puts paid to him.'); }
    if(x.pm){ d = -d; notes.push(`It adds to his LIFE POINTS instead (now ${x.lp - d}).`); }
    if(x.monk && x.lp - d <= 0){ f.monkKill = 1; notes.push('You have killed a monk: a bolt of lightning from Heaven.'); }
    return {dm:d, note:notes.join(' ')}; },
  foeHit(c, st, x, tot, H){ const f = c.g.fight;
    if(x.strangle && tot === 12){ c.lp = 0; return 'a natural 12: it strangles you to death.'; }
    if(x.vorpal && (tot === 6 || tot === 12)){ c.lp = 0; return `a ${tot}: it rips your brain out.`; }
    if(x.swallow && tot === 12){ c.lp = 0; return 'a 12: it swallows you whole.'; }
    if(x.kill12 && tot === 12){ c.lp = 0; return 'a 12: she kills you outright.'; }
    if(x.gold12 && tot === 12){ c.lp = 0; return 'a 12: you are transmuted into solid gold.'; }
    if(x.vamp && tot === 12){ F_(c).vampNext = 1; c.lp = 0; return 'a 12: he fangs you in the throat. You will lose 15 LIFE POINTS from your next incarnation.'; }
    if(x.spook && tot === 12){ f.para = 1; }
    if(x.rat && !f.ratBit){ f.ratBit = 1; f.ratFrom = num(f.rnd); }
    return null; },
  afterStrike(c, st, f, who, H){
    if(who === 'you' && f.atkD){ const v = lastSum(f); delete f.atkD;
      if(st.edge && (v === 5 || v === 7)){ c.lp = 0; H.say(c, `You roll ${v}: you lose your footing and fall over the edge.`); return; }
      const missed = /a miss/.test(f.last || '');
      if(liveF(f).some(x => x.hoop)){ f.mrow = missed ? num(f.mrow) + 1 : 0; if(f.mrow >= 3 && !f.egg){ f.egg = 1; f.list.push({i:f.list.length, n:'second Hoopberk', lp:35, lp0:35, hit:5, dmg:3, arm:0, hits:0, row:0}); H.say(c, 'Three misses in a row: the Hoopberk lays an egg, and a second Hoopberk hatches.'); } }
      if(f.monkKill){ c.lp = 0; H.say(c, 'Struck down by a bolt of lightning.'); return; } }
    for(const x of f.list) if(x.pm && !x.dead && x.lp >= 30){ x.dead = true; H.say(c, `The Pondifilous Maximus has ${x.lp} LIFE POINTS: like a good sport, he calls off the fight.`); }
    if(allyList(f).length){ syncAllies(c, f); if(f.tank && !fighting(f.tank)) pickTank(c, f, H); } },
  tankGone(c, f, H){ syncAllies(c, f); pickTank(c, f, H); },
  fightActs(c, st, f, H){ const o = [], dream = /^d\d/.test(c.g.sec);
    if(!dream && F_(c).dog && num(c.dogLP) > 5 && !allyList(f).some(a => a.k === 'dog')) o.push([`Set Clarence on them (${c.dogLP} LIFE POINTS)`, 'dog']);
    if(!dream && (c.liz || []).some(v => v > 0) && !allyList(f).some(a => /^liz/.test(a.k))) o.push([`Call your Lizard Men (${c.liz.filter(v => v > 0).length})`, 'liz']);
    if(!dream && hasC(c, 'green stone') && num(c.stone) > 0 && !f.ask && !allyList(f).some(a => a.k === 'dragon')) o.push([`Rub the green stone (${c.stone} ${c.stone === 1 ? 'call' : 'calls'} left)`, 'rub']);
    if(!dream && hasC(c, 'horrorgem')) o.push(['Throw the horrorgem', 'gem']);
    if(!dream && st.spooks) o.push(['If you have made a Spook Basher (the plans on page 206): three quick cracks', 'basher']);
    return o; },
  askRes(c, st, f, A_, v, d, H){ let r;
    if(A_.k === 'gd1'){ f.gd1 = v; ask(f, {k:'gd2', q:`The green stone: one die again, higher than ${v}`, n:1, hint:'Higher and it fights for you; otherwise it attacks you'}); H.say(c, `First die: ${v}.`); return; }
    if(A_.k === 'gd2'){ if(v > num(f.gd1)){ allyList(f).push({k:'dragon', n:'Green Dragon', lp:40, hit:6, flat:10, gold12:true}); joinNow(f, 'dragon'); pickTank(c, f, H); H.say(c, `${v} beats ${f.gd1}: the Green Dragon fights for you.`); }
      else { f.list.push({i:f.list.length, n:'Green Dragon', lp:40, lp0:40, hit:6, dmg:0, flat:10, gold12:true, arm:0, hits:0, row:0}); H.say(c, `${v} against ${f.gd1}: the Green Dragon attacks you, to the death.`); } }
    if(A_.k === 'gem'){ if(v >= 5){ for(const y of f.list){ y.lp = 0; y.dead = true; } H.say(c, `You roll ${v}: the horrorgem zaps everything you face.`); r = 'win'; } else { c.lp = 0; H.say(c, `You roll ${v}: the horrorgem blows up in your face.`); r = 'dead'; } }
    if(A_.k === 'basher'){ if(v >= 6){ for(const y of f.list) if(y.spook){ y.lp = 0; y.dead = true; } H.say(c, `You roll ${v}: the Spook Basher demolishes the Spooks.`); r = 'win'; } else { H.say(c, `You roll ${v}: not enough noise.`); r = 'turn'; } }
    nextAsk(f); return r; },
  allyOf(c, f, t){ const k = String(t).slice(5); return allyList(f).find(a => a.k === k && fighting(a)) || null; },
  allyStrike(c, st, f, t, x, H){ const a = book.allyOf(c, f, t); if(!a) return; const d = H.roll(2), v = H.sum(d); H.rec(a.n, d, 6, 0, `${a.hit} or more hits`);
    if(v < a.hit){ f.last = `${a.n} rolls ${v}: a miss.`; return; }
    if(a.gold12 && v === 12){ x.lp = 0; x.dead = true; f.last = `${a.n} rolls 12: ${x.n} is transmuted into solid gold.`; return; }
    const dm = a.flat ? a.flat : Math.max(0, v - a.hit + num(a.dmg) - num(x.arm)); x.lp = x.pm ? x.lp + dm : Math.max(0, x.lp - dm); f.last = `${a.n} rolls ${v}: ${x.n} ${x.pm ? 'gains' : 'loses'} ${dm} (${x.lp} ${x.pm ? 'now' : 'left'}).`; },
  sheetActs(c, fi, H){ const s = F_(c), o = [], idle = !fi && c.g && c.g.q[0] && c.g.q[0].t === 'choose';
    if(idle && hasC(c, 'Healing Wand')) o.push(['Use the Healing Wand (one die first: a 6 is fatal)', 'wand']);
    if(idle && hasC(c, 'white pill')) o.push(['Swallow the white pill (183)', 'pill']);
    if(!fi && hasC(c, 'Amulet of Sarabanda')) o.push(s.amuletOn ? ['Take off the Amulet of Sarabanda (carry it)', 'amuletOff'] : ['Wear the Amulet of Sarabanda', 'amuletOn']);
    if(!fi && hasC(c, 'plans for a Prehistoric Creep Machine') && !hasC(c, 'Prehistoric Creep Machine')) o.push(['I have made the Prehistoric Creep Machine (plans on page 207)', 'creep']);
    if(idle && hasC(c, 'green stone') && num(c.stone) > 0) o.push([`Rub the green stone, at 12 (${c.stone} ${c.stone === 1 ? 'call' : 'calls'} left)`, 'rub']);
    if(!fi && s.dog && num(c.dogLP) < 25 && num(c.pot) > 0) o.push(['Give Clarence a dose of Healing Potion', 'dogPot']);
    return o; },
  sheetRows(c){ const s = F_(c), r = [];
    if(s.dog) r.push(['Clarence', `${num(c.dogLP)} of 25 LIFE POINTS${num(c.dogLP) <= 5 ? ' (will not fight until healed above 5)' : ''}`]);
    if((c.liz || []).length) r.push(['Lizard Men', c.liz.map(v => `${v} LP`).join(', ')]);
    const M = []; if(num(c.stone) > 0 && hasC(c, 'green stone')) M.push(`green stone: ${c.stone} calls`); if(num(c.madN) > 0 && hasC(c, 'Minor Amulet of Destruction')) M.push(`MAD: ${c.madN} fights`); if(hasC(c, 'Amulet of Sarabanda')) M.push(s.amuletOn ? 'Amulet of Sarabanda worn' : 'Amulet of Sarabanda carried'); if(M.length) r.push(['Magic', M.join(', ')]);
    const st = []; if(s.rot) st.push('Fungoid Rot (a PERMANENT LIFE POINT each fight)'); if(s.fungoidD) st.push('fungoid disease (1 a section)'); if(s.astral) st.push(`Pathwalking: ${num(s.pw)} ${num(s.pw) === 1 ? 'path' : 'paths'}`); if(s.vampNext) st.push('the vampire\u2019s bite (15 less next incarnation)');
    if(st.length) r.push(['You', st.join(', ')]); return r; },
  fnTargets(x){ const SPH = ['120', '122', '124', '127', '129', '132', '137', '143'];
    const T = {village:PLACES.map(p => String(p[0])).concat(['60', '32', '17']), c163:['148', '110', '154', '111', '180', '189', '119'], acton:['9', '17', '60', '5', '7', '20', '30', '38', '42', '47', '51', '54', '58', '62', '67', '32'],
      gdOut:PLACES.map(p => String(p[0])).concat(['60', '32', '17']), wyrm32:['55', '99'], shield216:['118'], vamp149:['204'], keyRoll:SPH, keyGo:SPH, keyRoll2:SPH, keyGo2:SPH, astral:SPH, ast178:SPH.concat(['132', '215', '164', '205']), ast168:SPH.concat(['122', '120', '156']),
      ast125:SPH.concat(['144', '152', '120', '146']), force202:SPH.concat(['210', '192', '151']), koot:SPH.concat(['138', '133', '146']), dreamGo:['d2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9', 'd10', 'd11', 'd12'], dead14:Object.values(SEQ).map(v => v[0]).concat(['2']), restart:Object.values(SEQ).map(v => v[0]).concat(['2']), lizKeep:[], pill:['183']};
    if(x.f === 'plan') return ADJ[x.at] || Object.keys(ROOMS);
    if((x.f === 'astral' || x.f === 'keyGo') && x.p) return SPH.concat(x.p.map(p => String(p[1])));
    return T[x.f] || []; },
  rulings:[{k:'r14', q:'After a death, when you start again at the start of a sequence, what do you keep?', why:'Section 14 lets you restart where the sequence began, but does not say what you carry; the rules for a repeat journey say treasure is lost unless you are told otherwise.', a:'Everything you carried', b:'Only EJ and your Dragonskin Jacket (treasure is lost)'},
    {k:'r16', q:'Honest Albert\u2019s numbers are not printed at 16. How does his fight go?', why:'16 gives the rules of the fight (he leaves if you fall below 15, runs if he falls to 15) but no LIFE POINTS, hit number or damage.', a:'30 LIFE POINTS, hits on 6, +3 with his club', b:'No fight: he storms off'},
    {k:'r34', q:'Can you leave Glastonbury from the map?', why:'The map on page 202 shows the Road to Tor, and the village sections say only to return to your map.', a:'Yes: by the Road to the Tor (32), or up Cadbury Hill to Camelot (17)', b:'Only where a section sends you'},
    {k:'r149', q:'The vampire butler\u2019s damage is printed as a bare \u2018+\u2019 at 149. What does he add?', why:'The number after the plus sign is missing in the book.', a:'Nothing: dice damage only', b:'+3'},
    {k:'r124', q:'At 124, where do the Kootbraker\u2019s paths go?', why:'124 prints south-east to 138 or more or less east to 133, but the picture on page 203 joins sphere C only to 138 and to 146 (and 146 says its path east goes to 124).', a:'South-east to 138, or west to 146, as the picture shows', b:'South-east to 138, or east to 133, as printed'},
    {k:'r163', q:'At 163, where does the northernmost door in the west wall go?', why:'The book prints 189, which is the brass figure on the Astral Plane; 154 says the door opposite the branch corridor is 180.', a:'To 180, the room with the purse', b:'To 189, as printed'},
    {k:'r178', q:'At 178, where does the path west go?', why:'The book prints 164, which is the Waiting Room in Camelot; the sphere at 215 has the path east to 178.', a:'To 215', b:'To 164, as printed'},
    {k:'r216', q:'At 216, do you need the Universal Key to open Uther\u2019s case?', why:'Kran says at 174 that you cannot open Pendragon\u2019s box without the Universal Key, but 216 never asks for it.', a:'No: 216 as printed', b:'Yes: without the Key the case stays shut'},
    {k:'rAlly', q:'When Clarence, the Green Dragon or your Lizard Men fight for you, whom do your enemies strike?', why:'9 says Clarence may be killed in a fight, but the book does not say how enemies divide their blows.', a:'The first companion still fighting, while it lasts', b:'Only you'},
    {k:'rD5', q:'The dragon\u2019s egg in the Dreamtime doubles your LIFE POINTS. Past your starting total?', why:'The rules say LIFE POINTS cannot be restored above your starting total except through EXPERIENCE.', a:'No: doubled, up to your starting total', b:'Yes: doubled, whatever the total'}],
  pdfPage(sec, np){ const k = String(sec); const n = PG[k] || PG[k.replace(/b$/, '')] || (/^d/.test(k) ? 99 : k === 'win' ? 95 : PG.start); return Math.min(np || 999, n); }
};
window.BOOKS.gq6 = book;
})();
