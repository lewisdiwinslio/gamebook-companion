const RULINGS = [
  ['Special Skills', 'You choose three of the seven at the start. A rope and grapnel lets you climb as if you had Climb, the footpads\u2019 rags let you move as if you had Sneak, the black hooded cloak lets you hide as if you had Hide, and the lock-picks give you Pick Lock, except where a paragraph says otherwise.'],
  ['Backpack', 'Your backpack holds six items; your Provisions count as one and your potion as another. Your sword, clothing, money, the hand-lamp, torch and tinder-box you start with, and anything the book says is not a backpack item do not count. When you pick up a seventh, the guide asks you to leave one behind.'],
  ['Brass\u2019s house', 'Where the book offers Brass\u2019s house \u201cif you haven\u2019t been there before\u201d, the guide offers it until you have been there, or when the book has told you to note an entry for going back (7, 276). After you have fled the house (60, 261, 272, 281) it is not offered again.'],
  ['The three clues (284)', 'The book asks you to put together the first figures of three noted paragraphs. The guide does this from the clues you have noted; without all three you have failed the test.'],
  ['The Giant Spider (235)', 'If you resume the fight after its bite, killing it takes you to 353, the only way on the book gives.']
];
const NOTPACK = ['Shortsword', 'Leather Jerkin and Leggings', 'Backpack', 'Hand-lamp', 'Torch', 'Tinder-box', 'Silver Whistle', 'Black Hooded Cloak', 'Lock-picks', 'Key marked R', 'Bronze Helmet', 'Throwing Knife', 'Skeleton Lord\u2019s Sword'];
const packItems = c => inv(c).filter(x => !NOTPACK.includes(x));
const packCount = c => packItems(c).length + (num(c.prov) > 0 ? 1 : 0) + (c.ffPot && num(c.ffDoses) > 0 ? 1 : 0);
const sneakOK = c => !!F0(c).sk_sn || hasI(c, 'Footpads\u2019 Rags');
const hideOK = c => !!F0(c).sk_hi || hasI(c, 'Black Hooded Cloak');
const climbOK = c => !!F0(c).sk_cl || hasI(c, 'Rope and Grapnel');
const pickOK = c => !!F0(c).sk_pl || hasI(c, 'Lock-picks');
const houseOK = c => { const F = F0(c); return !F.houseShut && (!F.houseVisit || !!F.house); };
const magicW = c => hasI(c, 'Skeleton Lord\u2019s Sword');
const shadowFoe = (c, s) => fight(foe('Your shadow', num(c.sk), num(c.st)), Object.assign({win:s.w}, s.rounds ? {rounds:s.rounds, after:s.w, noDmg:true, note:'Three rounds: you are running, so a round you win does not wound your shadow; a round it wins wounds you as normal.'} : {note:'Your shadow has your own Skill and Stamina.'}));
const fnx = {
  toHouse(c, s, h){ const F = F0(c); return [to(F.house || 156)]; },
  shadow(c, s, h){ return [shadowFoe(c, s)]; },
  darts(c, s, h){ return [{t:'dice', d:'1d6', k:'dart', q:'Roll one die: the darts that hit you'}, ch('Halve the damage with a Test of your Luck?', ['Test your Luck', [luck([fn('dart2', Object.assign({}, s, {half:1}))], [fn('dart2', s)])]], ['Take the full damage', [fn('dart2', s)]])]; },
  dart2(c, s, h){ const F = F0(c); let d = num(F.dart); if(s.half) d = s.down ? Math.floor(d / 2) : Math.ceil(d / 2); c.st = num(c.st) - d; h.say(c, `The darts cost you ${d} Stamina.`); return num(c.st) <= 0 ? [end('dead', 'The darts finish you.')] : [to(s.w)]; },
  grubs(c, s, h){ return fnx.darts(c, s, h); },
  vsSt(c, s, h){ return [{t:'dice', d:s.d, k:'vs', q:s.q}, fn('vsSt2', s)]; },
  vsSt2(c, s, h){ return num(F0(c).vs) <= num(c.st) ? A(s.y) : A(s.n); },
  allGold(c, s, h){ if(num(c.gold)) h.say(c, `You lose your ${num(c.gold)} gold pieces.`); c.gold = 0; return []; },
  bribe(c, s, h){ return [{t:'num', k:'offer', q:`How many gold pieces will you offer? (You have ${num(c.gold)}.)`, min:1, max:Math.max(1, num(c.gold))}, fn('bribe2', s)]; },
  bribe2(c, s, h){ const F = F0(c), n = Math.max(0, Math.min(num(c.gold), num(F.offer))); c.gold = num(c.gold) - n; h.say(c, `You offer ${n} gold piece${n === 1 ? '' : 's'}.`); return [{t:'dice', d:'1d6', k:'br', q:`Roll one die: ${n} or less and the offer works`}, fn('bribe3', {yes:s.y, no:s.n, amt:n})]; },
  bribe3(c, s, h){ return num(F0(c).br) <= num(s.amt) ? [to(s.yes)] : [to(s.no)]; },
  loot196(c, s, h){ return [ch('The footpads\u2019 shortsword (a backpack item, and a weapon if yours was broken).', ['Take it', [pack('Spare Shortsword'), fn('rearm')]], ['Leave it', []]),
    ch('A chair-leg (a backpack item).', ['Take it', pack('Chair-leg')], ['Leave it', []]),
    ch('Two lengths of heavy chain (one backpack item).', ['Take them', pack('Heavy Chain')], ['Leave them', []]),
    ch('The rags the footpads tie round their feet (not a backpack item): you move as if you had Sneak.', ['Take them', [item('Footpads\u2019 Rags')]], ['Leave them', []])]; },
  rearm(c, s, h){ const F = F0(c); if(F.swordBroken){ delete F.swordBroken; h.say(c, 'You have a sword again.'); } return []; },
  throwW(c, s, h){ const o = [['Throw your sword', [drop('Shortsword'), flag('swordBroken')], has('Shortsword')], ['Throw your dagger', [drop('Dagger')], has('Dagger')], ['Throw your throwing knife', [drop('Throwing Knife')], has('Throwing Knife')], ['Throw the spare shortsword', [drop('Spare Shortsword')], has('Spare Shortsword')]];
    return [ch('Which weapon do you throw? Cross it off.', ...o)]; },
  footpadResume(c, s, h){ const n = num(F0(c)._foeSt) || 6; return [fight(foe('Footpad', 8, n), {onRound:'footpad', win:218, note:'You fight on with the Footpad\u2019s Stamina as it was.'})]; },
  spiderResume(c, s, h){ const n = num(F0(c)._foeSt) || 8; return [fight(foe('Giant Spider', 7, n), {win:353, note:'You carry on fighting the Giant Spider.'})]; },
  slSword(c, s, h){ return [ch('The Skeleton Lord\u2019s sword: magic, and when you wound a foe you add 1 to your Attack Strength for the next round.', ['Take it', [item('Skeleton Lord\u2019s Sword')]], ['Leave it', []])]; },
  givePotion(c, s, h){ c.ffDoses = 0; h.say(c, 'You hand over your potion.'); return []; },
  clues(c, s, h){ const F = F0(c); if(F.clueHouse && F.clue90 && F.clueNoose){ const n = String(F.clueHouse)[0] + '9' + String(F.clueNoose)[0]; h.say(c, `House ${F.clueHouse}, Guild 90, Noose ${F.clueNoose}: you turn to ${n}.`); return [to(n)]; }
    return [end('dead', 'You do not have all three clues: you have failed your test.')]; },
  packCheck(c, s, h){ const over = packCount(c) - 6; if(over <= 0) return []; return [{t:'lose', n:over, only:packItems(c), q:'Your backpack holds only six items: leave something behind'}]; },
  chooseSk(c, s, h){ const F = F0(c), n = SKL.filter(([k]) => F[k]).length; if(n >= 3) return [];
    return [ch(`Choose your Special Skills (${3 - n} more to choose).`, ...SKL.filter(([k]) => !F[k]).map(([k, lab]) => [lab, [flag(k), fn('chooseSk')]]))]; },
  /* fight hooks */
  slord(c, st, f, h){ const x = f.foes[0]; x.skNow = f.last && f.last.t === 'wound' ? num(x.sk) + 1 : null; },
  coil(c, st, f, h){ const F = F0(c); if(!F.coilFree && f.last && f.last.t === 'hit'){ f.foes[0].st += num(f.last.d); F.coilFree = 1; h.say(c, 'You break free of its coils, but have not wounded it.'); } },
  firstFend(c, st, f, h){ if(f.rnd === 1 && f.last && f.last.t === 'hit'){ f.foes[0].st += num(f.last.d); h.say(c, 'You only fend off its first attack.'); } },
  possessor(c, st, f, h){ if(f.last && f.last.t === 'wound'){ c.lk = Math.max(0, num(c.lk) - 1); h.say(c, 'It drains 1 Luck.'); } },
  footpad(c, st, f, h){ const y = f.yd || []; if(y.length === 2 && y[0] === 1 && y[1] === 1 && !F0(c).swordBroken){ h.say(c, 'A double 1: the Footpad\u2019s chain catches your sword.'); return [luck([fn('footpadResume')], [to(166)])]; } },
  trackLoss(c, st, f, h){ const F = F0(c); F.noLoss = !(f.last && f.last.t === 'wound'); F.noLossR = f.rnd; },
};
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), note('You have a shortsword, a leather jerkin and leggings, a backpack, a hand-lamp, a torch, a tinder-box, 5 gold pieces, Provisions for ten meals and your potion. Choose three Special Skills.'), gold(5), fn('chooseSk'), fn('packCheck'), to(1));
const book0 = {id:'ff:29', sys:'ff', title:'Midnight Rogue', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice:{}, rulings:[], eatAny:4, potDoses:1,
  kit:['Shortsword', 'Leather Jerkin and Leggings', 'Backpack', 'Hand-lamp', 'Torch', 'Tinder-box'], weapon:c => hasI(c, 'Skeleton Lord\u2019s Sword') ? 'The Skeleton Lord\u2019s sword' : hasI(c, 'Shortsword') ? 'Shortsword' : hasI(c, 'Spare Shortsword') ? 'Shortsword' : 'Broken sword',
  kitText:'A shortsword, leather jerkin and leggings, a backpack, a hand-lamp, a torch, a tinder-box, 5 gold pieces and Provisions for ten meals. Choose one potion, then three Special Skills when you set out.',
  startLine:'The Test of Apprentices: before dawn you must find and steal the Eye of the Basilisk from the merchant Brass.',
  use:{'Bottle of Brandy (3 drinks)':{fight:false, x:'You take a drink of the brandy', st:2, keep:'Bottle of Brandy (2 drinks)'}, 'Bottle of Brandy (2 drinks)':{fight:false, x:'You take a drink of the brandy', st:2, keep:'Bottle of Brandy (1 drink)'}, 'Bottle of Brandy (1 drink)':{fight:false, x:'You take the last drink of the brandy', st:2}},
  test(c, t){ if(t === 'sneakOK') return sneakOK(c); if(t === 'hideOK') return hideOK(c); if(t === 'climbOK') return climbOK(c); if(t === 'pickOK') return pickOK(c); if(t === 'houseOK') return houseOK(c); if(t === 'magicW') return magicW(c);
    if(t === 'clothOK') return hasI(c, 'Black Hooded Cloak') || hasI(c, 'Footpads\u2019 Rags'); if(t === 'hasPotion') return !!c.ffPot && num(c.ffDoses) > 0; },
  fightActs(c, st, f){ const F = F0(c); return st.escapeNoLoss && f.rnd > 0 && F.noLossR === f.rnd && F.noLoss ? [{label:`Escape (turn to ${st.escapeNoLoss}): you lost no Stamina this round`, noRoll:true, run:(c, f, r, H) => [to(st.escapeNoLoss)]}] : []; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk'){ if(F.swordBroken && !['Spare Shortsword', 'Dagger', 'Skeleton Lord\u2019s Sword', 'Stone Axe'].some(n => hasI(c, n))) v -= 3;
      if(magicW(c) && f && f.last && f.last.t === 'hit' && num(f.wonRow) > 0) v += 1; }
    return v; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [];
    r.push(['Special Skills', SKL.filter(([k]) => F[k]).map(([, l]) => l).join(', ') || 'none chosen yet']);
    r.push(['Backpack', `${packCount(c)} of 6 items`]);
    const cl = [F.clueHouse && 'house ' + F.clueHouse, F.clue90 && 'Guild 90', F.clueNoose && 'Noose ' + F.clueNoose].filter(Boolean); if(cl.length) r.push(['Clues noted', cl.join(', ')]);
    if(F.swordBroken) r.push(['Weapon', 'sword broken: \u22123 Attack Strength']);
    return r; }
};
window.BOOKS.ff29 = book0;
})();
